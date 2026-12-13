// One language at a time. Text is written twice, as <span lang="en"> and <span lang="es">;
// CSS shows only the chosen one (see theme.css). No text is generated here.
// Un idioma cada vez. El texto se escribe dos veces, como <span lang="en"> y <span lang="es">;
// el CSS muestra solo el elegido (ver theme.css). Aquí no se genera texto.
import { safeStorage } from "./utils.js";

const KEY = "jv-lang";
const LANGS = ["en", "es"];
const store = safeStorage(() => localStorage);

/** Saved choice, or the browser language, or English. / Elección guardada, o idioma del navegador, o inglés. */
export function preferredLang(saved = store.get(KEY), browser = globalThis.navigator?.language ?? "en") {
  if (LANGS.includes(saved)) return saved;
  return String(browser).toLowerCase().startsWith("es") ? "es" : "en";
}

export function applyLang(lang) {
  const root = document.documentElement;
  root.lang = lang;
  root.dataset.lang = lang;
  for (const button of document.querySelectorAll("[data-set-lang]")) {
    button.setAttribute("aria-pressed", String(button.dataset.setLang === lang));
  }
  for (const element of document.querySelectorAll("[data-label-en][data-label-es]")) {
    element.setAttribute("aria-label", element.dataset[`label${lang === "es" ? "Es" : "En"}`]);
  }
  for (const element of document.querySelectorAll(".lang-switch")) {
    element.setAttribute("aria-label", lang === "es" ? "Idioma" : "Language");
  }
  document.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
}

/** Text for the current language: t({ en: "Hi", es: "Hola" }). / Texto en el idioma actual. */
export const t = (texts) => texts[document.documentElement.dataset.lang] ?? texts.en;

export function initLang() {
  applyLang(preferredLang());
  for (const button of document.querySelectorAll("[data-set-lang]")) {
    button.addEventListener("click", () => {
      store.set(KEY, button.dataset.setLang);
      applyLang(button.dataset.setLang);
    });
  }
}
