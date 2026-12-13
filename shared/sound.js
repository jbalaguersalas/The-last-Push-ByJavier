// Optional sound effects, OFF by default. They are synthesised with the Web Audio API:
// no audio files, no downloads, nothing outside this site.
// Efectos de sonido opcionales, APAGADOS por defecto. Se sintetizan con la Web Audio API:
// sin archivos de audio, sin descargas, nada fuera de esta web.
import { safeStorage } from "./utils.js";

const PREFERENCE_KEY = "jv-sound";
const MASTER_VOLUME = 0.12;

// Each sound is a list of notes. f = frequency (Hz), to = slide to (Hz), d = duration (s),
// at = start delay (s), v = volume (0-1), noise = white noise instead of a tone.
// Cada sonido es una lista de notas. f = frecuencia, to = deslizar hasta, d = duración,
// at = retraso, v = volumen, noise = ruido blanco en vez de un tono.
export const SOUNDS = {
  // Game / Juego
  start: [
    { f: 440, d: 0.08 },
    { f: 660, d: 0.08, at: 0.09 },
    { f: 880, d: 0.12, at: 0.18 },
  ],
  catch: [{ f: 660, to: 990, d: 0.09 }],
  push: [{ f: 140, to: 70, d: 0.25, type: "sawtooth", v: 0.6 }],
  wrong: [
    { f: 300, d: 0.12 },
    { f: 200, d: 0.18, at: 0.13 },
  ],
  tick: [{ f: 1200, d: 0.03, type: "sine", v: 0.4 }],
  win: [
    { f: 523, d: 0.1, type: "triangle" },
    { f: 659, d: 0.1, type: "triangle", at: 0.1 },
    { f: 784, d: 0.1, type: "triangle", at: 0.2 },
    { f: 1047, d: 0.3, type: "triangle", at: 0.3 },
  ],
  end: [
    { f: 523, d: 0.1, type: "triangle" },
    { f: 392, d: 0.18, type: "triangle", at: 0.12 },
  ],
  down: [{ f: 440, to: 110, d: 0.9, type: "sawtooth", v: 0.6 }],
  // Demo
  force: [
    { f: 220, to: 55, d: 0.45, type: "sawtooth", v: 0.7 },
    { noise: true, d: 0.2, v: 0.3 },
  ],
  alarm: [
    { f: 600, to: 1000, d: 0.25, type: "sawtooth", v: 0.35 },
    { f: 1000, to: 600, d: 0.25, type: "sawtooth", v: 0.35, at: 0.25 },
    { f: 600, to: 1000, d: 0.25, type: "sawtooth", v: 0.35, at: 0.5 },
    { f: 1000, to: 600, d: 0.25, type: "sawtooth", v: 0.35, at: 0.75 },
  ],
  popup: [
    { f: 587, d: 0.12, type: "triangle" },
    { f: 440, d: 0.2, type: "triangle", at: 0.1 },
  ],
  glitch: [{ noise: true, d: 0.08, v: 0.5 }],
  bluescreen: [
    { f: 220, to: 40, d: 1.6, type: "sawtooth", v: 0.6 },
    { noise: true, d: 0.4, v: 0.3 },
  ],
  // Fatality-push memes / Memes del Fatality-push
  hitmarker: [{ f: 1800, to: 1200, d: 0.05, type: "square", v: 0.5 }],
  airhorn: [
    { f: 440, d: 0.18, type: "sawtooth", v: 0.7 },
    { f: 440, d: 0.18, type: "sawtooth", v: 0.7, at: 0.22 },
    { f: 440, d: 0.5, type: "sawtooth", v: 0.7, at: 0.44 },
  ],
  achievement: [
    { f: 784, d: 0.08, type: "triangle" },
    { f: 1047, d: 0.18, type: "triangle", at: 0.09 },
  ],
  wasted: [{ f: 180, to: 60, d: 1.4, type: "sine", v: 0.7 }],
  ok: [
    { f: 523, d: 0.08, type: "triangle" },
    { f: 784, d: 0.14, type: "triangle", at: 0.08 },
  ],
};

const NOISE_SECONDS = 0.5;

/**
 * @param {{ AudioContextClass?: typeof AudioContext, storage?: { get(k: string): string | null, set(k: string, v: string): void } }} [options]
 *   Both can be replaced in tests. / Los dos se pueden sustituir en los tests.
 */
export function createSound({
  AudioContextClass = globalThis.AudioContext ?? globalThis.webkitAudioContext,
  storage = safeStorage(() => localStorage),
} = {}) {
  let enabled = storage.get(PREFERENCE_KEY) === "on";
  let ctx = null;
  let master = null;
  let noiseBuffer = null;

  // Created on demand: browsers only allow audio after a click or key press.
  // Se crea cuando hace falta: los navegadores solo permiten audio tras un clic o una tecla.
  function context() {
    if (!AudioContextClass) return null;
    try {
      if (!ctx) {
        ctx = new AudioContextClass();
        master = ctx.createGain();
        master.gain.value = MASTER_VOLUME;
        master.connect(ctx.destination);
      }
      if (ctx.state === "suspended") ctx.resume();
      return ctx;
    } catch {
      return null;
    }
  }

  function noise(ac) {
    if (!noiseBuffer) {
      noiseBuffer = ac.createBuffer(1, Math.floor(ac.sampleRate * NOISE_SECONDS), ac.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    const source = ac.createBufferSource();
    source.buffer = noiseBuffer;
    return source;
  }

  function tone(ac, at, note, pitch) {
    const osc = ac.createOscillator();
    osc.type = note.type ?? "square";
    osc.frequency.setValueAtTime(note.f * pitch, at);
    if (note.to) osc.frequency.exponentialRampToValueAtTime(note.to * pitch, at + note.d);
    return osc;
  }

  function playNote(ac, at, note, pitch) {
    const gain = ac.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(note.v ?? 0.5, at + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + note.d);
    gain.connect(master);

    const source = note.noise ? noise(ac) : tone(ac, at, note, pitch);
    source.connect(gain);
    source.onended = () => gain.disconnect();
    source.start(at);
    source.stop(at + note.d + 0.02);
  }

  return {
    get enabled() {
      return enabled;
    },
    setEnabled(on) {
      enabled = on;
      storage.set(PREFERENCE_KEY, on ? "on" : "off");
      if (on) context();
      else ctx?.suspend();
    },
    /** Call it on the first user gesture. / Llamar en el primer gesto del usuario. */
    unlock() {
      if (enabled) context();
    },
    /** @param {keyof typeof SOUNDS} name @param {{ pitch?: number }} [options] */
    play(name, { pitch = 1 } = {}) {
      if (!enabled || !SOUNDS[name]) return;
      const ac = context();
      if (!ac) return;
      const now = ac.currentTime;
      for (const note of SOUNDS[name]) playNote(ac, now + (note.at ?? 0), note, pitch);
    },
  };
}

/**
 * Connects a toggle button: the label stays the same and aria-pressed says if it is on.
 * Conecta un botón interruptor: el texto no cambia y aria-pressed indica si está encendido.
 * Expected markup / HTML esperado: <button aria-pressed="false"><span class="sound-icon"></span> Sound</button>
 */
export function bindSoundToggle(button, sound) {
  const icon = button.querySelector(".sound-icon");
  const render = () => {
    button.setAttribute("aria-pressed", String(sound.enabled));
    if (icon) icon.textContent = sound.enabled ? "🔊" : "🔇";
  };
  button.addEventListener("click", () => {
    sound.setEnabled(!sound.enabled);
    render();
    sound.play("ok");
  });
  for (const type of ["pointerdown", "keydown"]) {
    document.addEventListener(type, () => sound.unlock(), { once: true, capture: true });
  }
  render();
}
