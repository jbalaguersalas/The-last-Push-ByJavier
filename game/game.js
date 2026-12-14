// "Catch Javier": DOM, timers and effects. The rules live in game-logic.js (tested).
// "Atrapa a Javier": DOM, temporizadores y efectos. Las reglas están en game-logic.js (con tests).
import { JAVIER_FACES, TEAMMATE_FACES, drawFace } from "./faces.js";
import {
  GAME_SECONDS,
  HOLES,
  MAX_DAMAGE,
  CERTIFICATE_POINTS,
  CERTIFICATE_SCORE_KEY,
  catchJavier,
  challengeResult,
  corruptRate,
  corruptText,
  createGame,
  damageAlert,
  extraPopupChance,
  FLASH_LEVEL,
  glitchLevel,
  hitResult,
  hitTeammate,
  holeForKey,
  isCalm,
  javierEscaped,
  lookalikeChance,
  nextCharacter,
  cssOffMs,
  parseChallenge,
  parseRecord,
  piecesPerFail,
  popupsToSpawn,
  rank,
  RECORD_KEY,
  secondExtraPopupChance,
  shareText,
  showTime,
  tick,
} from "./game-logic.js";
import { bindSoundToggle, createSound } from "../shared/sound.js";
import { $, createScheduler, el, pick, rand, safeStorage } from "../shared/utils.js";

// Short burst of chaos, then the results. / Estallido corto de caos y después los resultados.
const FATALITY_DURATION_MS = 3_000;
const WATCH_EFFECTS = "✨ Watch the effects / Ver los efectos";
const WATCH_FATALITY = "💀 Watch the fatality / Ver el fatality";
const CAUGHT_VISIBLE_MS = 250;
const FEED_LINES = 4;

// Each character has a different face, tag and border, so colour is never the only cue.
// Cada personaje tiene cara, etiqueta y borde distintos: el color nunca es la única pista.
const CHARACTERS = {
  javier: {
    tag: "JAVIER",
    label: "Javier!",
    lines: [
      "git push --force",
      "small fix 😎",
      "!important",
      "Friday deploy 🚀",
      "rm -rf tests/",
      "works on my machine",
      "it's just a typo 🙈",
      "I didn't touch prod 🫣",
    ],
  },
  teammate: {
    tag: "TEAM",
    label: "teammate / compañero",
    lines: ["Writing tests ✅", "Code review 👀", "Fixing Javier's bug", "Reading the docs 📚", "Asking for review 🙏"],
  },
};
const CAUGHT_LINES = [
  "Caught! / ¡Pillado!",
  "Blocked! / ¡Bloqueado!",
  "PR rejected / PR rechazada",
  "Not today / Hoy no",
  "Force push denied / Force push denegado",
];

const RANKS = {
  legend: {
    title: "🏆 Javier hunter / Cazador de Javieres",
    text: "Production is safe. The team owes you a coffee. / Producción está a salvo. El equipo te debe un café.",
  },
  senior: { title: "🛡️ Senior reviewer", text: "Javier barely got through. / Javier casi no ha pasado." },
  junior: {
    title: "🐣 Junior reviewer",
    text: "Some pushes got through. Check main. / Algunos push han pasado. Revisa main.",
  },
  intern: {
    title: "☕ Intern / Becario",
    text: "Javier deployed while you were getting coffee. / Javier desplegó mientras ibas a por café.",
  },
  down: {
    title: "💀 PRODUCTION IS DOWN / PRODUCCIÓN CAÍDA",
    text: "Javier won. 500 Internal Server Error. / Javier ha ganado.",
  },
};

const ui = {
  board: $("#board"),
  score: $("#score"),
  time: $("#time"),
  damage: $("#damage"),
  damageBar: $("#damage-bar"),
  damagePanel: $(".damage"),
  combo: $("#combo"),
  status: $("#status"),
  record: $("#record"),
  start: $("#start"),
  overlay: $("#overlay"),
  result: $("#result"),
  feed: $("#feed"),
  alert: $("#alert"),
  share: $("#share"),
  shareHint: $("#share-hint"),
  challenge: $("#challenge"),
  fatalityDialog: $("#fatality-dialog"),
  fatalityCountdown: $("#fatality-countdown"),
};

// What Javier says each time the page breaks a bit more (level 1 to 11).
// Lo que dice Javier cada vez que la página se rompe un poco más (nivel 1 a 11).
const GLITCH_MESSAGES = [
  "🔤 Javier: “Comic Sans is more readable.” / “La Comic Sans se lee mejor.”",
  "🙃 Javier: “It's not crooked, it's dynamic.” / “No está torcido, es dinámico.”",
  "🌈 Javier: “I've improved the colours.” / “He mejorado los colores.”",
  "📳 Javier: “It's a responsive animation.” / “Es una animación responsive.”",
  "💀 Javier: “Tests are optional. I've deleted them.” / “Los tests son opcionales. Los he borrado.”",
  "🌊 Javier: “Deleting the CSS is a refactor.” / “Borrar el CSS es un refactor.”",
  "📺 Javier: “The noise is a feature.” / “El ruido es una función.”",
  "👑 Javier: “Production is my test environment.” / “Producción es mi entorno de pruebas.”",
  "🧑‍💻 Javier: “I'm in. Don't worry, I'm a professional.” / “Estoy dentro. Tranquilo, soy profesional.”",
  "🌧️ Javier: “It's not a bug, it's the Matrix.” / “No es un bug, es la Matrix.”",
  "☠️ Javier: “I've hacked myself. Again.” / “Me he hackeado a mí mismo. Otra vez.”",
];

// Name of each level, shown on screen. Index = level (0 = clean).
// Nombre de cada nivel, en pantalla. Índice = nivel (0 = limpio).
const GLITCH_NAMES = [
  "🟢 Stable / Estable",
  "🟡 Odd / Raro",
  "🟠 Crooked / Torcido",
  "🟣 Psychedelic / Psicodélico",
  "🔴 Shaking / Temblando",
  "🌀 Broken / Roto",
  "🌊 Melting / Derritiéndose",
  "📺 Interference / Interferencias",
  "💀 Full Javier / Javier total",
  "🧑‍💻 Hacked / Hackeado",
  "🌧️ Matrix / Matrix",
  "☠️ Total hack / Hackeo total",
];

// What we say when Javier is caught and the page gets repaired (one message per level repaired).
// Lo que decimos cuando pillamos a Javier y la página se repara (un mensaje por nivel reparado).
const REPAIR_MESSAGES = [
  "🔧 Javier captured! One level repaired. / ¡Javier pillado! Un nivel reparado.",
  "✅ Nice catch! Page recovering. / ¡Buen atrape! La página se recupera.",
  "🛡️ Javier stopped! Reverting damage. / ¡Javier detenido! Daño revertido.",
  "💪 Combo power! Fixing Javier's mess. / ¡Fuerza del combo! Arreglando el desastre.",
  "🏆 Outstanding! Full repair. / ¡Excepcional! Reparación total.",
];

const CHALLENGE_VERDICTS = {
  beaten: "🏆 Challenge beaten! / ¡Reto superado!",
  tie: "🤝 Exact tie. Rematch? / Empate exacto. ¿Revancha?",
  lost: "😤 Not this time. Try again? / Esta vez no. ¿Otra?",
};

const store = safeStorage(() => localStorage);
const timers = createScheduler();
const fatalityTimers = createScheduler();
const holes = [];

// Fake error windows that cover the page when you fail (after the warning). / Falsas ventanas de error que tapan la página al fallar (tras el aviso).
const FAIL_POPUPS = [
  "Javier.exe has stopped working / Javier.exe ha dejado de funcionar",
  "Your CSS has been deleted / Tu CSS ha sido borrado",
  "Are you sure you want to push to main? [Yes] [Yes] / ¿Seguro que quieres hacer push a main? [Sí] [Sí]",
  "rm -rf node_modules · 0 files deleted (just kidding) / rm -rf node_modules · 0 archivos borrados (broma)",
  "404: stylesheet not found / 404: hoja de estilos no encontrada",
  "!important applied 2847 times / !important aplicado 2847 veces",
  "Error: tests passed. Rolling back. / Error: los tests pasan. Revirtiendo.",
  "Friday 16:59 · deploy in progress · good luck / Viernes 16:59 · deploy en curso · suerte",
  "Merge conflict in: your whole page / Conflicto de merge en: toda tu página",
  "Warning: Comic Sans detected / Aviso: Comic Sans detectada",
];

// Fake error popups shown during the fatality. / Falsos avisos de error durante el fatality.
const FATALITY_POPUPS = [
  "JAVIER_PUSHED_TO_MAIN · 500 Internal Server Error",
  "Merge conflict in: EVERYTHING",
  "git reset --hard HEAD~47 · 47 commits deleted",
  "FATAL: !important !important !important",
  "Segmentation fault · Source: Javier",
  "Warning: Comic Sans detected in production",
  "Critical: 2847 !important rules active",
  "ERROR: Tests deleted by rm -rf tests/",
  "Database: DROP TABLE users · by Javier (accidental)",
  "Friday 16:59 · deploy started · no rollback plan",
];
let game = createGame();
let record = parseRecord(store.get(RECORD_KEY));
const challenge = parseChallenge(location.search);
const sound = createSound();

// ----- Board / Tablero -----

function buildBoard() {
  for (let i = 0; i < HOLES; i++) {
    const name = `prod-0${i + 1}`;
    const label = `Server ${name} / Servidor ${name}`;
    const face = el("span", { class: "who", "aria-hidden": "true" });
    const tag = el("span", { class: "tag", "aria-hidden": "true" });
    const bubble = el("span", { class: "bubble", "aria-hidden": "true" });
    const button = el(
      "button",
      { type: "button", class: "hole", "aria-label": label },
      tag,
      face,
      bubble,
      el("span", { class: "server", "aria-hidden": "true" }, name),
    );
    button.disabled = true;
    button.addEventListener("click", () => hit(i));
    ui.board.append(button);
    holes.push({ button, face, tag, bubble, label, name, who: null, timer: null });
  }
}

function hide(hole) {
  clearTimeout(hole.timer);
  hole.who = null;
  hole.button.classList.remove("up", "javier", "teammate", "caught");
  hole.button.setAttribute("aria-label", hole.label);
}

/**
 * Picks the face to draw. Late in the game a teammate may wear a Javier face (a decoy).
 * Elige la cara. Al final, un compañero puede llevar cara de Javier (un señuelo).
 */
function faceFor(who) {
  if (who === "javier") return pick(JAVIER_FACES);
  return Math.random() < lookalikeChance(game.timeLeft) ? pick(JAVIER_FACES) : pick(TEAMMATE_FACES);
}

function popUp() {
  const free = holes.filter((hole) => !hole.who);
  if (!free.length || game.over) return;
  const hole = pick(free);
  const who = nextCharacter(Math.random(), game.timeLeft);
  const character = CHARACTERS[who];

  hole.who = who;
  hole.face.replaceChildren(drawFace(faceFor(who)));
  hole.tag.textContent = character.tag;
  hole.bubble.textContent = corruptText(pick(character.lines), corruptRate(glitchLevel(game)));
  hole.button.classList.add("up", who);
  hole.button.setAttribute("aria-label", `${hole.label} · ${character.label}`);
  if (who === "javier") ui.alert.textContent = `Javier: ${hole.name}`;

  hole.timer = setTimeout(() => {
    if (hole.who === "javier") {
      sound.play("push");
      apply(javierEscaped(game));
      say(`💥 Javier pushed to ${hole.name}! / ¡Javier ha hecho push!`);
      flash();
    }
    hide(hole);
  }, showTime(game.timeLeft));
}

function hit(index) {
  const hole = holes[index];
  if (game.over) return;

  const result = hitResult(hole.who);
  if (result === "catch") {
    apply(catchJavier(game));
    repairPiece();
    // Each combo step sounds a little higher. / Cada paso del combo suena un poco más agudo.
    sound.play("catch", { pitch: 1 + Math.min(game.combo - 1, 8) * 0.06 });
    hole.who = "caught";
    hole.bubble.textContent = pick(CAUGHT_LINES);
    hole.button.classList.add("caught");
    clearTimeout(hole.timer);
    hole.timer = setTimeout(() => hide(hole), CAUGHT_VISIBLE_MS);
  } else if (result === "penalty") {
    sound.play("wrong");
    // Said first, so Javier's glitch message (from apply) ends up on top.
    // Se dice antes, para que el mensaje de Javier (de apply) quede encima.
    say("😬 That was a teammate! / ¡Era un compañero!");
    apply(hitTeammate(game));
    flash();
    hide(hole);
  }
}

// ----- Screen / Pantalla -----

function say(text) {
  ui.feed.prepend(el("li", {}, text));
  while (ui.feed.children.length > FEED_LINES) ui.feed.lastElementChild.remove();
}

function flash() {
  ui.board.classList.remove("flash-bad");
  void ui.board.offsetWidth; // restart the animation / reinicia la animación
  ui.board.classList.add("flash-bad");
  onFail();
}

// ----- Destruction: what happens when the player fails / Qué pasa al fallar -----

// Broken pieces and corrupted texts, so they can be repaired later. / Piezas rotas y textos corrompidos, para poder repararlos luego.
const brokenPieces = [];
const corruptedNodes = [];
const popupTimers = [];
let cssOffTimer = null;

/** True when flashing effects are allowed (warning accepted, not calm). / True si los destellos están permitidos (aviso aceptado, no calm). */
function flashAllowed() {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const skipped = document.documentElement.hasAttribute("data-calm");
  return !isCalm({ reducedMotion, skipped });
}

// Selectors of the page pieces that can break. Queried once at game start; anything inside
// the board, the overlay or the dialog is never a candidate, so the game stays playable.
// Selectores de las piezas que se pueden romper. Se consultan al empezar; nada dentro del
// tablero, el overlay o el diálogo entra, para que el juego siga siendo jugable.
const BREAKABLE_SELECTORS = [
  ".page-title",
  ".page-lead",
  ".challenge",
  ".status",
  ".hud > div",
  ".label",
  ".feed",
  ".links a",
  ".site-nav a",
  "#sound",
  ".site-footer",
];
let breakables = [];

/** Cached list of breakable elements, refreshed at the start of each game. / Lista cacheada de rompibles, renovada al empezar cada partida. */
function breakableElements() {
  return breakables;
}

function cacheBreakables() {
  breakables = BREAKABLE_SELECTORS.flatMap((selector) => [...document.querySelectorAll(selector)]).filter(
    (node) => !node.closest(".board, .overlay, #fatality-dialog, .fail-popup, .fatality-popup"),
  );
}

/** Marks one element as broken: it falls with random tilt, drop and shift. / Marca un elemento como roto: se cae con inclinación, caída y desplazamiento aleatorios. */
function breakPiece(node) {
  node.classList.add("broken");
  node.style.setProperty("--tilt", `${rand(-25, 25)}deg`);
  node.style.setProperty("--drop", `${rand(10, 80)}px`);
  node.style.setProperty("--shift", `${rand(-40, 40)}px`);
  brokenPieces.push(node);
}

/** Corrupts one random text-bearing piece (title, lead, hud...), saving the original. / Corrompe una pieza con texto (título, lead, hud...), guardando el original. */
function corruptOneText() {
  const candidates = breakableElements().filter(
    (node) =>
      !node.classList.contains("broken") &&
      [...node.childNodes].some((c) => c.nodeType === Node.TEXT_NODE && c.textContent.trim()),
  );
  if (!candidates.length) return;
  const node = pick(candidates);
  const textNode = [...node.childNodes].find((c) => c.nodeType === Node.TEXT_NODE && c.textContent.trim());
  corruptedNodes.push({ textNode, original: textNode.textContent });
  textNode.textContent = corruptText(textNode.textContent, corruptRate(glitchLevel(game)) || 0.5);
}

/** Turns the page stylesheets off for cssOffMs(level), then back on. One at a time, never a strobe. / Apaga los estilos cssOffMs(nivel) y los vuelve a poner. Solo uno a la vez, nunca un estroboscopio. */
function deleteCss(level) {
  const ms = cssOffMs(level);
  if (!ms || cssOffTimer) return; // one at a time / solo uno a la vez
  const sheets = [...document.querySelectorAll('link[rel="stylesheet"]')];
  sheets.forEach((link) => (link.disabled = true));
  cssOffTimer = setTimeout(() => {
    sheets.forEach((link) => (link.disabled = false));
    cssOffTimer = null;
  }, ms);
}

/** Spawns Windows-98 fake error windows. They never catch clicks, so the board stays playable. / Crea falsas ventanas de error estilo Windows 98. Nunca capturan clics, así el tablero sigue jugable. */
function spawnFailPopups(level) {
  const onScreen = document.querySelectorAll(".fail-popup").length;
  const count = popupsToSpawn(level, onScreen);
  // The board keeps its place so random popups leave it clickable. / El tablero guarda su sitio para que los popups aleatorios lo dejen clicable.
  const boardRect = ui.board.getBoundingClientRect();
  for (let i = 0; i < count; i++) {
    // Bigger windows at higher levels (up to ~60vw x 40vh). / Ventanas más grandes en niveles altos (hasta ~60vw x 40vh).
    const big = level >= 9 && Math.random() < 0.5;
    const width = big ? Math.min(window.innerWidth * 0.6, 760) : 260;
    const height = big ? Math.min(window.innerHeight * 0.4, 340) : 0;
    let left = rand(0, Math.max(0, window.innerWidth - width));
    const top = rand(20, Math.max(20, window.innerHeight - 160));
    // If the window would cover the board, push it to the side. / Si la ventana tapara el tablero, se empuja a un lado.
    if (
      left < boardRect.right &&
      left + width > boardRect.left &&
      top < boardRect.bottom &&
      top + 120 > boardRect.top
    ) {
      left = left + width <= boardRect.left ? left : Math.max(0, boardRect.right + 8);
      if (left + width > window.innerWidth) left = Math.max(0, boardRect.left - width - 8);
    }
    const popup = el(
      "div",
      {
        class: "fatality-popup fail-popup",
        "aria-hidden": "true",
        style: {
          left: `${left}px`,
          top: `${top}px`,
          width: `${width}px`,
          maxWidth: "92vw",
          height: height ? `${height}px` : "",
        },
      },
      el("div", { class: "fatality-popup-title" }, el("span", {}, "⚠️ javier.exe"), el("span", {}, "✕")),
      el("div", { class: "fatality-popup-body" }, pick(FAIL_POPUPS)),
    );
    document.body.appendChild(popup);
    // Auto-remove after 2-4 s; the cap in popupsToSpawn keeps the total bounded. / Auto-eliminación en 2-4 s; el tope de popupsToSpawn limita el total.
    popupTimers.push(setTimeout(() => popup.remove(), rand(2000, 4000)));
  }
}

/** Everything a fail does to the page. Called from flash(). / Todo lo que un fallo le hace a la página. Se llama desde flash(). */
function onFail() {
  const level = glitchLevel(game);
  // Broken pieces are motion only (no flashing), so they are safe even before the warning. / Las piezas rotas son solo movimiento (sin destellos), así que son seguras incluso antes del aviso.
  const candidates = breakableElements().filter((node) => !node.classList.contains("broken"));
  const pieces = piecesPerFail(level);
  for (let i = 0; i < pieces && candidates.length; i++) {
    breakPiece(candidates.splice(rand(0, candidates.length - 1), 1)[0]);
  }
  corruptOneText();
  // Flashing effects only after the warning was accepted and never in calm mode. / Efectos con destellos solo tras aceptar el aviso y nunca en modo calm.
  if (warnedFlash && flashAllowed() && level >= FLASH_LEVEL) {
    deleteCss(level);
    spawnFailPopups(level);
  }
}

/** Repairs the most recent broken piece (catching Javier fixes the page). / Repara la pieza rota más reciente (pillar a Javier arregla la página). */
function repairPiece() {
  const node = brokenPieces.pop();
  if (node) {
    node.classList.remove("broken");
    node.style.removeProperty("--tilt");
    node.style.removeProperty("--drop");
    node.style.removeProperty("--shift");
  }
  const corrupted = corruptedNodes.pop();
  if (corrupted) corrupted.textNode.textContent = corrupted.original;
}

/** Restores the whole page: classes, styles, texts, stylesheets and popups. / Restaura la página entera: clases, estilos, textos, hojas de estilo y ventanas. */
function restorePage() {
  clearTimeout(cssOffTimer);
  cssOffTimer = null;
  [...document.querySelectorAll('link[rel="stylesheet"]')].forEach((link) => (link.disabled = false));
  while (brokenPieces.length) repairPiece();
  while (corruptedNodes.length) repairPiece();
  popupTimers.splice(0).forEach((id) => clearTimeout(id));
  document.querySelectorAll(".fail-popup").forEach((node) => node.remove());
}

let shownGlitch = 0;
// True once the photosensitivity warning has shown for this game. / True si el aviso ya salió en esta partida.
let warnedFlash = false;

/** Breaks the page a bit more when the level goes up. / Rompe un poco más la página al subir de nivel. */
function renderGlitch() {
  const level = glitchLevel(game);
  if (level === shownGlitch) return;
  // Lists every level reached ("1 2 3") so the CSS effects add up. / Lista los niveles alcanzados para que los efectos se sumen.
  if (level === 0) document.documentElement.removeAttribute("data-glitch");
  else document.documentElement.dataset.glitch = Array.from({ length: level }, (_, i) => i + 1).join(" ");
  if (level > shownGlitch) {
    say(GLITCH_MESSAGES[level - 1]);
    sound.play("glitch");
  }
  if (level < shownGlitch) {
    say(REPAIR_MESSAGES[Math.min(shownGlitch - level - 1, REPAIR_MESSAGES.length - 1)]);
    sound.play("catch"); // reuses the catch sound as positive feedback / reutiliza el sonido de catch como feedback positivo
  }
  shownGlitch = level;
}

function render() {
  renderGlitch();
  ui.status.textContent = `Production / Producción: ${GLITCH_NAMES[glitchLevel(game)]}`;
  ui.score.textContent = game.score;
  ui.time.textContent = game.timeLeft;
  ui.damage.textContent = `${game.damage}%`;
  ui.damageBar.value = game.damage;
  ui.damagePanel.dataset.alert = damageAlert(game.damage);
  ui.combo.textContent = game.combo > 1 ? `x${game.combo} combo` : "";
  ui.record.textContent = record;
}

function apply(next) {
  game = next;
  render();
  if (game.over) end();
  else if (!warnedFlash && glitchLevel(game) >= FLASH_LEVEL) showFlashWarning();
}

// ----- Game loop / Bucle de juego -----

function startClock() {
  timers.every(1000, () => {
    apply(tick(game));
    if (!game.over && game.timeLeft <= 5) sound.play("tick");
  });
  scheduleSpawn();
}

function scheduleSpawn() {
  // Faster as time runs out / Más rápido según pasa el tiempo
  const delay = Math.max(320, 900 - (GAME_SECONDS - game.timeLeft) * 18);
  timers.after(delay, () => {
    popUp();
    // A broken page sends more extra Javiers. / Una página rota manda más Javieres extra.
    if (!game.over && Math.random() < extraPopupChance(glitchLevel(game))) popUp();
    if (!game.over && Math.random() < secondExtraPopupChance(glitchLevel(game))) popUp();
    if (!game.over) scheduleSpawn();
  });
}

// ----- Fatality: the page goes down for 3 seconds / Fatality: la página cae 3 segundos -----

function spawnFatalityPopup() {
  const popup = el(
    "div",
    {
      class: "fatality-popup",
      "aria-hidden": "true",
      style: {
        left: `${Math.max(0, Math.floor(Math.random() * (window.innerWidth - 290)))}px`,
        top: `${Math.max(40, Math.floor(Math.random() * (window.innerHeight - 120)))}px`,
      },
    },
    el("div", { class: "fatality-popup-title" }, el("span", {}, "⚠️ javier.exe"), el("span", {}, "✕")),
    el("div", { class: "fatality-popup-body" }, pick(FATALITY_POPUPS)),
  );
  document.body.appendChild(popup);
  // Removed after a while so popups don't pile up. / Se quita al rato para que no se acumulen.
  setTimeout(() => popup.remove(), 3000 + Math.random() * 3000);
}

function stopFatality() {
  fatalityTimers.clear();
  document.documentElement.removeAttribute("data-fatality");
  ui.fatalityCountdown.hidden = true;
  document.querySelectorAll(".fatality-popup").forEach((node) => node.remove());
}

/** Runs the chaos for a few seconds, then calls onDone. / Ejecuta el caos unos segundos y luego llama a onDone. */
function startFatality(onDone) {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const skipped = document.documentElement.hasAttribute("data-calm");
  const calm = isCalm({ reducedMotion, skipped });
  document.documentElement.setAttribute("data-fatality", "1");
  ui.fatalityCountdown.hidden = false;

  let seconds = Math.round(FATALITY_DURATION_MS / 1000);
  ui.fatalityCountdown.textContent = `💀 JAVIER WAS HERE · ${seconds}s`;

  // Calm (reduced motion or skipped warning): no popups. The CSS stops the flashing. / Tranquilo (movimiento reducido o aviso saltado): sin popups. El CSS para los destellos.
  if (!calm) fatalityTimers.every(350, spawnFatalityPopup);

  fatalityTimers.every(1000, () => {
    seconds -= 1;
    if (seconds <= 0) {
      stopFatality();
      onDone();
      return;
    }
    ui.fatalityCountdown.textContent = `💀 JAVIER WAS HERE · ${seconds}s`;
  });
}

/**
 * Photosensitivity warning. "Watch" runs onWatch, "Skip" runs onSkip.
 * Aviso de fotosensibilidad. "Ver" ejecuta whenWatch y "Saltar" ejecuta whenSkip.
 */
function askPhotosensitivity(watchLabel, whenWatch, whenSkip) {
  const dialog = ui.fatalityDialog;
  const confirm = document.getElementById("fatality-confirm");
  const skip = document.getElementById("fatality-skip");
  let answered = false;
  confirm.textContent = watchLabel;

  function cleanup() {
    confirm.removeEventListener("click", onConfirm);
    skip.removeEventListener("click", onSkipClick);
    dialog.removeEventListener("close", onClose);
  }

  function answer(watch) {
    answered = true;
    cleanup();
    dialog.close();
    if (watch) whenWatch();
    else whenSkip();
  }

  function onConfirm() {
    answer(true);
  }

  function onSkipClick() {
    answer(false);
  }

  // Escape closes the dialog without a button: treat it as skip, or the game would hang.
  // Escape cierra el diálogo sin botón: lo tratamos como saltar, si no la partida se quedaría colgada.
  function onClose() {
    if (!answered) answer(false);
  }

  confirm.addEventListener("click", onConfirm);
  skip.addEventListener("click", onSkipClick);
  dialog.addEventListener("close", onClose);
  dialog.showModal();
  skip.focus();
}

/** Stops the clock and locks the servers while the warning is open. / Para el reloj y bloquea los servidores mientras sale el aviso. */
function pauseGame() {
  timers.clear();
  for (const hole of holes) {
    hide(hole);
    hole.button.disabled = true;
  }
}

function resumeGame() {
  for (const hole of holes) hole.button.disabled = false;
  startClock();
}

/** First flashing effect of the game: warn, pause, then carry on. / Primer efecto con destellos: avisa, pausa y sigue. */
function showFlashWarning() {
  warnedFlash = true;
  pauseGame();
  askPhotosensitivity(WATCH_EFFECTS, resumeGame, () => {
    // Skip: no flashing effects for the rest of the game. / Saltar: sin efectos con destellos el resto de la partida.
    document.documentElement.dataset.calm = "";
    resumeGame();
  });
}

/** Fatality: warning, then the chaos (or straight to the results if skipped). / Fatality: aviso y luego el caos (o directo a resultados). */
function showFatalityWarning(callback) {
  askPhotosensitivity(WATCH_FATALITY, () => startFatality(callback), callback);
}

function start() {
  timers.clear();
  stopFatality();
  restorePage();
  cacheBreakables();
  ui.share.hidden = true;
  ui.shareHint.textContent = "";
  // Remove the certificate button added by the last game. / Quita el botón de certificado de la partida anterior.
  ui.overlay.querySelector(".cert-btn")?.remove();
  game = createGame();
  shownGlitch = 0;
  warnedFlash = false;
  document.documentElement.classList.remove("down");
  document.documentElement.removeAttribute("data-glitch");
  document.documentElement.removeAttribute("data-calm");
  ui.feed.replaceChildren();
  ui.overlay.hidden = true;
  for (const hole of holes) {
    hide(hole);
    hole.button.disabled = false;
  }
  render();
  say("🚨 Javier is online. Stop his pushes! / Javier está conectado. ¡Para sus push!");
  holes[4].button.focus();
  sound.play("start");
  startClock();
}

function end() {
  timers.clear();
  restorePage();
  for (const hole of holes) {
    hide(hole);
    hole.button.disabled = true;
  }

  if (game.damage >= MAX_DAMAGE) {
    // Production is down: warning, then the fatality, then the results.
    // Producción caída: aviso, luego el fatality y después los resultados.
    showFatalityWarning(() => {
      document.documentElement.classList.add("down");
      showGameOver();
    });
  } else {
    showGameOver();
  }
}

function showGameOver() {
  const isRecord = game.score > record;
  if (isRecord) {
    record = game.score;
    store.set(RECORD_KEY, String(record));
  }

  // The certificate unlocks at CERTIFICATE_POINTS. / El certificado se desbloquea con CERTIFICATE_POINTS puntos.
  const certUnlocked = game.score >= CERTIFICATE_POINTS;
  if (certUnlocked) store.set(CERTIFICATE_SCORE_KEY, String(game.score));

  const finalRank = rank(game);
  sound.play(finalRank === "down" ? "down" : finalRank === "legend" || isRecord ? "win" : "end");

  const { title, text } = RANKS[finalRank];
  const verdict = CHALLENGE_VERDICTS[challengeResult(game, challenge)];
  const stats = `${game.score} points / puntos · ${game.caught} caught / pillados · ${game.escaped} pushes · best combo / mejor combo x${game.bestCombo}`;
  ui.result.replaceChildren(
    el("h2", {}, title),
    el("p", {}, text),
    el("p", {}, stats),
    el("p", {}, `🧨 Worst break / Peor rotura: ${GLITCH_NAMES[game.maxBroken]}`),
    isRecord && el("p", {}, "⭐ New record! / ¡Nuevo récord!"),
    certUnlocked &&
      el(
        "p",
        { class: "cert-unlock" },
        `🏅 ${CERTIFICATE_POINTS}+ score unlocked your certificate! / ¡Certificado desbloqueado con ${CERTIFICATE_POINTS}+!`,
      ),
    verdict && el("p", { class: "verdict" }, verdict),
  );
  ui.share.hidden = false;
  ui.shareHint.textContent = "";
  ui.start.textContent = "🔁 Play again / Jugar otra vez";
  if (certUnlocked) {
    ui.overlay
      .querySelector(".overlay-actions")
      .append(el("a", { class: "btn cert-btn", href: "../certificate/" }, "🏅 Get your certificate / Tu certificado"));
  }
  ui.overlay.hidden = false;
  ui.start.focus();
  document.documentElement.classList.toggle("down", game.damage >= MAX_DAMAGE);
  render();
}

ui.start.addEventListener("click", start);

// ----- Share and challenge / Compartir y reto -----

async function share() {
  const text = shareText(game);
  try {
    if (navigator.share) {
      await navigator.share({ title: "Catch Javier / Atrapa a Javier", text });
      return;
    }
    await navigator.clipboard.writeText(text);
    ui.shareHint.textContent = "📋 Copied! Paste it to a friend. / ¡Copiado! Pégaselo a un amigo.";
  } catch (error) {
    if (error?.name !== "AbortError") ui.shareHint.textContent = text;
  }
}

ui.share.addEventListener("click", share);

if (challenge !== null) {
  ui.challenge.textContent = `🎯 A friend scored ${challenge} points. Beat them! / Un amigo hizo ${challenge} puntos. ¡Supéralo!`;
  ui.challenge.hidden = false;
}

bindSoundToggle($("#sound"), sound);

document.addEventListener("keydown", (event) => {
  // Don't steal browser shortcuts (Ctrl+1 switches tab) or repeat on a held key.
  // No robar atajos del navegador (Ctrl+1 cambia de pestaña) ni repetir con la tecla pulsada.
  if (event.repeat || event.ctrlKey || event.metaKey || event.altKey || !ui.overlay.hidden) return;
  // Keys do nothing while the warning dialog is open. / Las teclas no hacen nada con el aviso abierto.
  if (ui.fatalityDialog.open) return;
  const index = holeForKey(event.key);
  if (index !== null) hit(index);
});

buildBoard();
cacheBreakables();
render();
