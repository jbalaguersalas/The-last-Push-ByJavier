import { isMelting, startMeltdown, stopMeltdown } from "./meltdown.js";
import { initPhone } from "./phone.js";
import { bindSoundToggle, createSound } from "../../shared/sound.js";
import { $, el, formatNumber, safeStorage, trapFocus } from "../../shared/utils.js";
import { initLang, t } from "../../shared/lang.js";
import { isFatalityRunning, startFatality } from "./fatality.js";

initLang();

const root = document.documentElement;
const session = safeStorage(() => sessionStorage);
const sound = createSound();

const MAX_BUGS = 999_999;
const BUGS_BY_LEVEL = { 1: 37, 2: 412 };
const REVERT_FAIL_RATE = 0.3;
const WARNED_KEY = "jv-warned";

const ui = {
  bugs: $("#bugs"),
  log: $("#log"),
  modal: $("#jv-modal"),
  modalBox: $("#jv-modal .jv-modal-box"),
  lastPushButton: $('[data-level="3"]'),
  fatalityButton: $("#fatality"),
};

let bugs = 0;
let countTimer = null;
let javierCss = null;
// After The Last Push: the 1st revert always fails and the 2nd always works (as the README says).
// Tras El último push: el 1.er revert siempre falla y el 2.º siempre funciona (como dice el README).
let lastPushReverts = null;
// Which button opened the photosensitivity warning. / Qué botón abrió el aviso de fotosensibilidad.
let pendingAction = "last-push";

// ----- Panel output / Salida del panel -----

function log(text, ok = false) {
  ui.log.textContent = text;
  ui.log.classList.toggle("ok", ok);
}

const showBugs = (n) => (ui.bugs.textContent = n >= MAX_BUGS ? "∞" : formatNumber(n));

function countBugsTo(target) {
  clearInterval(countTimer);
  const from = bugs;
  bugs = Math.min(MAX_BUGS, target);
  let step = 0;
  countTimer = setInterval(() => {
    step += 1;
    showBugs(Math.round(from + ((bugs - from) * step) / 20));
    if (step === 20) clearInterval(countTimer);
  }, 30);
}

function addBugs(n) {
  clearInterval(countTimer);
  bugs = Math.min(MAX_BUGS, bugs + n);
  showBugs(bugs);
}

// ----- Actions / Acciones -----

function loadJavierCss() {
  javierCss ??= document.head.appendChild(
    Object.assign(document.createElement("link"), { rel: "stylesheet", href: "../javier.css" }),
  );
}

function push(level) {
  stopMeltdown();
  lastPushReverts = null;
  loadJavierCss();
  root.classList.add("pushed");
  root.classList.toggle("force", level >= 2);
  countBugsTo(Math.max(bugs, BUGS_BY_LEVEL[level]));
  sound.play(level >= 2 ? "force" : "push");
  log(t(PUSH_LOGS[level]));
  showPushBanner(level);
}

// Each push has its own message and banner, so they never look the same.
// Cada push tiene su propio mensaje y banner, así nunca se ven iguales.
const PUSH_LOGS = {
  1: { en: "Everything up-to-date. (lie)", es: "Todo actualizado. (mentira)" },
  2: {
    en: "+ a1b2c3d...d3c2b1a main -> main (forced update). Your work is gone.",
    es: "+ a1b2c3d...d3c2b1a main -> main (forzado). Tu trabajo ya no está.",
  },
};

const PUSH_BANNERS = {
  1: {
    className: "push-banner",
    en: "⚠️ Javier pushed to main · 37 bugs introduced",
    es: "⚠️ Javier ha hecho push a main · 37 bugs introducidos",
  },
  2: {
    className: "push-banner force-banner",
    en: "🚨 FORCED PUSH · history rewritten · 3 colleagues' commits deleted",
    es: "🚨 PUSH FORZADO · historial reescrito · 3 commits de tus compañeros borrados",
  },
};

function showPushBanner(level) {
  document.querySelector(".push-banner")?.remove();
  const banner = PUSH_BANNERS[level];
  document.body.append(el("div", { class: banner.className, role: "status" }, t(banner)));
}

function lastPush() {
  if (isMelting()) return;
  loadJavierCss();
  document.querySelector(".push-banner")?.remove();
  root.classList.add("pushed", "force");
  lastPushReverts = 0;
  startMeltdown({ log, addBugs, play: (name) => sound.play(name) });
}

function revertFails() {
  if (lastPushReverts !== null) return lastPushReverts++ === 0;
  return Math.random() < REVERT_FAIL_RATE;
}

function revert() {
  if (isFatalityRunning()) {
    return log(
      t({
        en: "git revert: permission denied. Javier owns main now.",
        es: "git revert: permiso denegado. Ahora main es de Javier.",
      }),
    );
  }
  if (!javierCss) return log(t({ en: "Nothing to revert. Yet.", es: "Nada que revertir. Aún." }), true);

  if (revertFails()) {
    sound.play("wrong");
    if (!isMelting()) countBugsTo(bugs + 3);
    return log(
      t({ en: "error: Javier pushed on top. Try again.", es: "error: Javier ha hecho push encima. Prueba otra vez." }),
    );
  }

  stopMeltdown();
  lastPushReverts = null;
  javierCss.remove();
  document.querySelector(".push-banner")?.remove();
  javierCss = null;
  root.classList.remove("pushed", "force");
  countBugsTo(0);
  sound.play("ok");
  log(t({ en: "Reverted. For now.", es: "Revertido. Por ahora." }), true);
}

// ----- Photosensitivity warning / Aviso de fotosensibilidad -----

// The warning is shown once per session; after that, the action starts straight away.
// El aviso sale una vez por sesión; después, la acción empieza directamente.
function ask(action) {
  pendingAction = action;
  // The Fatality-push has a jumpscare, so it always asks. / El Fatality-push tiene un susto: siempre pregunta.
  if (action !== "fatality" && session.get(WARNED_KEY)) return runPendingAction();
  ui.modal.hidden = false;
  $("#jv-no").focus();
}

function runPendingAction() {
  if (pendingAction === "fatality") fatality();
  else lastPush();
  phone.refresh();
}

function fatality() {
  stopMeltdown();
  document.querySelector(".push-banner")?.remove();
  startFatality({
    log,
    play: (name) => sound.play(name),
    onRestore: () => {
      javierCss?.remove();
      document.querySelector(".push-banner")?.remove();
      javierCss = null;
      lastPushReverts = null;
      root.classList.remove("pushed", "force");
      countBugsTo(0);
      sound.play("ok");
      log(t({ en: "Restored. Nothing happened.", es: "Restaurada. No ha pasado nada." }), true);
      ui.fatalityButton.focus();
    },
  });
  loadJavierCss();
  root.classList.add("pushed", "force");
  countBugsTo(MAX_BUGS);
}

function closeModal() {
  ui.modal.hidden = true;
  (pendingAction === "fatality" ? ui.fatalityButton : ui.lastPushButton).focus();
}

// ----- Wiring / Conexión de eventos -----

const phone = initPhone(() => root.classList.contains("force"));

document.querySelectorAll("[data-level]").forEach((button) =>
  button.addEventListener("click", () => {
    // During the Fatality-push nothing helps. / Durante el Fatality-push nada sirve.
    if (isFatalityRunning()) return log(t({ en: "Javier is busy. Wait for it…", es: "Javier está ocupado. Espera…" }));
    const level = Number(button.dataset.level);
    if (level === 3) ask("last-push");
    else push(level);
    phone.refresh();
  }),
);

$("#revert").addEventListener("click", () => {
  revert();
  phone.refresh();
});

$("#jv-go").addEventListener("click", () => {
  session.set(WARNED_KEY, "1");
  closeModal();
  runPendingAction();
});

$("#jv-no").addEventListener("click", () => {
  closeModal();
  log(t({ en: "Wise choice. Javier disagrees.", es: "Sabia decisión. Javier no opina igual." }), true);
});

bindSoundToggle($("#jv-sound"), sound);
ui.fatalityButton.addEventListener("click", () => !isFatalityRunning() && ask("fatality"));

document.addEventListener("keydown", (event) => {
  if (ui.modal.hidden) return;
  if (event.key === "Escape") closeModal();
  else trapFocus(ui.modalBox, event);
});
