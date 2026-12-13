// ☠️ Fatality-push: a fake "hack" of the demo website. Pure theatre: no network, no storage,
// nothing outside this page. It always ends with "just kidding", and reloading always fixes it.
// ☠️ Fatality-push: un "hackeo" falso de la web de la demo. Puro teatro: sin red, sin almacenamiento,
// nada fuera de esta página. Siempre acaba con "era broma", y recargar siempre lo arregla.
import { EFFECT_EMOJI, ERROR_MESSAGES, FATALITY_SCRIPT, MEMES, TAUNTS, nextCancelCount } from "./fatality-script.js";
import { createScheduler, el, pick, rand } from "../../shared/utils.js";
import { t } from "../../shared/lang.js";

const root = document.documentElement;
// Animated images can't be paused with CSS, so reduced motion gets the plain emoji.
// Las imágenes animadas no se pueden parar con CSS: con movimiento reducido, el emoji normal.
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const timers = createScheduler();
let stage = null;

// Sounds from shared/sound.js (only if the visitor turned sound on). / Sonidos (solo si se activó el sonido).
const SOUNDS = { jumpscare: "alarm", collapse: "force", fatality: "bluescreen", reveal: "ok" };
const MEME_SOUNDS = { hitmarker: "hitmarker", mlg: "airhorn", achievement: "achievement", wasted: "wasted" };

// How long each meme stays on screen. / Cuánto se queda cada meme en pantalla.
const MEME_MS = {
  hitmarker: 450,
  mlg: 1300,
  achievement: 2600,
  dealwithit: 2800,
  subscribe: 2400,
  wasted: 2400,
  continued: 1500,
};

/** Builds one meme with plain elements and text: no images. / Crea un meme con elementos y texto: sin imágenes. */
function memeElement(meme) {
  const at = { "--x": `${rand(8, 80)}vw`, "--y": `${rand(10, 75)}vh`, "--r": `${rand(-20, 20)}deg` };
  const text = meme.en ? t(meme) : "";
  const kinds = {
    hitmarker: () => el("i", { class: "meme meme-hitmarker", ...at }),
    mlg: () => el("b", { class: "meme meme-mlg", ...at }, text),
    achievement: () =>
      el(
        "div",
        { class: "meme meme-achievement" },
        el("span", { class: "meme-trophy" }, "🏆"),
        el("span", {}, el("small", {}, "Achievement unlocked"), el("br"), text.replace(/^.*?: /, "")),
      ),
    dealwithit: () => el("div", { class: "meme meme-dealwithit" }, el("i"), el("b", {}, "DEAL WITH IT")),
    subscribe: () => el("div", { class: "meme meme-subscribe" }, el("b", {}, "SUBSCRIBE"), el("span", {}, "🔔")),
    wasted: () => el("div", { class: "meme meme-wasted" }, el("b", {}, text)),
    continued: () => el("div", { class: "meme meme-continued" }, el("b", {}, `${text} ⟶`)),
    credits: () => el("div", { class: "meme meme-credits" }, el("b", {}, text)),
  };
  return kinds[meme.kind]();
}

/** Starts the show. Returns a function that stops it. / Empieza el show. Devuelve una función que lo para. */
export function startFatality({ log, play = () => {}, onRestore = () => {} }) {
  stopFatality();

  const output = el("p", { class: "fatality-output" });
  const badge = el("span", { class: "fatality-emoji", "aria-hidden": "true" });
  const history = el("ol", { class: "fatality-history", "aria-hidden": "true" });
  const cancels = el("div", { class: "fatality-cancels" });
  const restore = el("button", { type: "button", class: "fatality-restore", hidden: "" });
  const live = el("p", { class: "visually-hidden", "aria-live": "polite" });
  stage = el(
    "section",
    { class: "fatality-story", "aria-label": "Fatality-push" },
    badge,
    history,
    output,
    cancels,
    restore,
  );
  // Eyes and spiders scattered over the website. / Ojos y arañas repartidos por la web.
  const crawlers = el("div", { class: "fatality-crawlers", "aria-hidden": "true" });
  const scatter = (name, count) => {
    for (let i = 0; i < count; i++) {
      const spot = el("span", { "--x": `${rand(2, 92)}vw`, "--y": `${rand(2, 88)}vh`, "--r": `${rand(-40, 40)}deg` });
      showEmoji(spot, EFFECT_EMOJI[name === "eyes" ? "watching" : "infect"]);
      crawlers.append(spot);
    }
  };
  // Fake error windows that keep piling up. / Ventanas de error falsas que se van acumulando.
  const addErrorWindows = (count) => {
    for (let i = 0; i < count; i++) {
      const message = t(pick(ERROR_MESSAGES));
      const box = el(
        "div",
        {
          class: "fatality-window",
          "--x": `${rand(0, 75)}vw`,
          "--y": `${rand(0, 80)}vh`,
          "--r": `${rand(-15, 15)}deg`,
          "--d": `${i * 120}ms`,
        },
        el("b", {}, "⚠️ javier.exe"),
        el("span", {}, message),
      );
      crawlers.append(box);
    }
  };
  // The screen breaks like glass: shards fly out from the centre. / La pantalla se rompe como un cristal.
  const shatter = () => {
    for (let i = 0; i < 14; i++) {
      crawlers.append(
        el("i", {
          class: "fatality-shard",
          "--a": `${i * 26}deg`,
          "--dist": `${rand(35, 60)}vmax`,
          "--s": `${rand(40, 140)}px`,
        }),
      );
    }
  };
  document.body.append(crawlers, stage, live);
  root.classList.add("fatality-active");

  let current = FATALITY_SCRIPT[0];
  const say = (text) => {
    live.textContent = text;
    log(text);
  };

  function showStep(step) {
    current = step;
    if (output.textContent) history.append(el("li", {}, output.textContent));
    output.textContent = t(step);
    stage.dataset.effect = step.effect;
    showEmoji(badge, EFFECT_EMOJI[step.effect]);
    root.dataset.fatality = step.effect;
    say(output.textContent);
    play(SOUNDS[step.effect] ?? "glitch");
    if (step.effect === "watching") scatter("eyes", 6);
    if (step.effect === "infect") {
      scatter("spider", 8);
      addErrorWindows(4);
    }
    if (step.effect === "trapped") addErrorWindows(6);
    if (step.effect === "collapse") {
      shatter();
      addErrorWindows(8);
    }
    if (step.effect === "fatality") crawlers.replaceChildren();
    if (step.effect === "trapped") addCancelButtons(1);
    if (step.effect === "fatality") cancels.replaceChildren();
    if (step.effect === "reveal") showRestore();
  }

  // Each click on Cancel doubles the buttons. / Cada clic en Cancelar duplica los botones.
  function addCancelButtons(total) {
    while (cancels.children.length < total) {
      const button = el("button", { type: "button" }, t(pick(TAUNTS)));
      button.addEventListener("click", () => {
        say(t({ en: "Nice try. Javier added more buttons.", es: "Buen intento. Javier ha añadido más botones." }));
        play("popup");
        addCancelButtons(nextCancelCount(cancels.children.length));
      });
      cancels.append(button);
    }
  }

  function showRestore() {
    history.replaceChildren();
    restore.textContent = t({ en: "♻️ Restore the website", es: "♻️ Restaurar la web" });
    restore.hidden = false;
    restore.focus();
  }

  // Escape does nothing useful, as promised. / Escape no sirve de nada, como prometimos.
  function onKey(event) {
    if (event.key !== "Escape" || current.effect === "reveal") return;
    event.preventDefault();
    say(
      t({
        en: "Escape? git revert: permission denied. Javier owns main now.",
        es: "¿Escape? git revert: permiso denegado. Ahora main es de Javier.",
      }),
    );
  }

  const onLang = () => (output.textContent = t(current));

  restore.addEventListener("click", () => {
    stopFatality();
    onRestore();
  });
  document.addEventListener("keydown", onKey);
  document.addEventListener("langchange", onLang);
  for (const step of FATALITY_SCRIPT) timers.after(step.at, () => showStep(step));

  // Memes pop on top of everything. Some leave by themselves. / Los memes salen encima de todo.
  const memes = el("div", { class: "fatality-memes", "aria-hidden": "true" });
  document.body.append(memes);
  for (const meme of MEMES) {
    timers.after(meme.at, () => {
      const node = memeElement(meme);
      memes.append(node);
      play(MEME_SOUNDS[meme.kind] ?? "popup");
      if (MEME_MS[meme.kind]) timers.after(MEME_MS[meme.kind], () => node.remove());
    });
  }
  timers.after(FATALITY_SCRIPT.at(-1).at, () => memes.replaceChildren());

  cleanup = () => {
    document.removeEventListener("keydown", onKey);
    document.removeEventListener("langchange", onLang);
    live.remove();
    crawlers.remove();
    memes.remove();
  };
  return stopFatality;
}

let cleanup = () => {};

function showEmoji(badge, emoji) {
  if (calm) return (badge.textContent = emoji.text);
  const image = el("img", { src: `../assets/emoji/${emoji.name}.webp`, alt: "", width: "96", height: "96" });
  image.addEventListener("error", () => (badge.textContent = emoji.text));
  badge.replaceChildren(image);
}

export const isFatalityRunning = () => stage !== null;

export function stopFatality() {
  timers.clear();
  cleanup();
  cleanup = () => {};
  stage?.remove();
  stage = null;
  root.classList.remove("fatality-active");
  delete root.dataset.fatality;
}
