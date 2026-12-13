// Javierómetro page: live samples, install snippets and the README badge maker.
// Página del Javierómetro: ejemplos en directo, código para instalar y creador de insignias.
import { GRADES, RULES, analyse, badgeSvg, gradeFor, splitBilingual } from "./rules.js";
import { $, el } from "../shared/utils.js";
import { initLang, t } from "../shared/lang.js";

initLang();

// One span per language: the CSS hides the one that doesn't match the page language.
// Un span por idioma: el CSS oculta el que no coincide con el idioma de la página.
function bilingualSpan(text) {
  return [el("span", { lang: "en" }, text.en), el("span", { lang: "es" }, text.es)];
}

const SITE = "https://jbalaguersalas.github.io/The-last-Push-ByJavier";
const WIDGET_SNIPPET = `<script type="module" src="${SITE}/meter/widget.js"></script>`;

// Two sample pages, described as facts (what scan.js would collect from them).
// Dos páginas de ejemplo, descritas como datos (lo que scan.js recogería de ellas).
const SAMPLES = {
  clean: {
    name: "✨ portfolio.dev",
    facts: { images: 8, buttons: 14, inputs: 3, h1: 1, hasLang: 1, hasTitle: 1, hasViewport: 1 },
  },
  javier: {
    name: "💀 javier-portfolio-final-v2.html",
    facts: {
      images: 12,
      imagesWithoutAlt: 9,
      buttons: 10,
      unnamedControls: 6,
      inputs: 4,
      unlabelledInputs: 4,
      h1: 4,
      headingSkips: 3,
      hasTitle: 0,
      hasLang: 0,
      hasViewport: 1,
      importantRules: 2847,
      inlineStyles: 40,
      comicSans: 12,
      blankTargetsUnsafe: 5,
      consoleErrors: 7,
    },
  },
};

// CSS class for a grade: A+ -> "aplus", B -> "b". / Clase CSS de una nota.
const gradeClass = (grade) => grade.letter.replace("+", "plus").toLowerCase();

const svgDataUrl = (svg) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

function badgeMarkdown(score) {
  const label = encodeURIComponent("javierized");
  const value = encodeURIComponent(`${score}%`);
  const colour = gradeFor(score).colour.slice(1);
  return `[![javierized](https://img.shields.io/badge/${label}-${value}-${colour})](${SITE}/meter/)`;
}

// ----- Live samples / Ejemplos en directo -----

function showReport(sampleId) {
  const sample = SAMPLES[sampleId];
  const { score, grade, issues } = analyse(sample.facts);
  const gradeTag = el("span", { class: `grade grade-${gradeClass(grade)}` }, grade.letter);
  $("#report").replaceChildren(
    el("p", { class: "site" }, sample.name),
    el(
      "div",
      { class: "score" },
      el("b", {}, `${score}%`),
      gradeTag,
      el("span", {}, t({ en: "javierized", es: "javierizado" })),
    ),
    el("p", { class: "muted" }, t(grade)),
    issues.length
      ? el(
          "ul",
          { class: "issues" },
          ...issues.map((issue) =>
            el(
              "li",
              {},
              el("b", {}, `${issue[document.documentElement.dataset.lang]} · ${issue.count}`),
              el("small", {}, `"${t(splitBilingual(issue.javier))}"`),
            ),
          ),
        )
      : el("p", {}, t({ en: "✅ Nothing to report.", es: "✅ Nada que reportar." })),
  );
  document.querySelectorAll("[data-sample]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.sample === sampleId));
  });
}

// ----- Copy buttons / Botones de copiar -----

async function copy(button) {
  const text = $(`#${button.dataset.copy}`).textContent;
  const original = button.textContent;
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = `📋 ${t({ en: "Copied", es: "Copiado" })}`;
  } catch {
    button.textContent = t({ en: "Select and copy", es: "Selecciona y copia" });
  }
  setTimeout(() => (button.textContent = original), 1800);
}

// ----- Badge maker / Creador de insignias -----

function updateBadge() {
  const score = Number($("#badge-score").value);
  $("#badge-value").textContent = score;
  $("#badge-preview").src = svgDataUrl(badgeSvg(score));
  $("#snippet-badge").textContent = badgeMarkdown(score);
}

// ----- Rules table / Tabla de reglas -----

function renderRules() {
  const total = RULES.reduce((sum, rule) => sum + rule.weight, 0);

  // Render rule rows: Check | Weight | Javier says | How to fix
  $("#rules").replaceChildren(
    ...RULES.map((rule) =>
      el(
        "tr",
        {},
        el("td", {}, bilingualSpan({ en: rule.en, es: rule.es })),
        el("td", {}, `${Math.round((rule.weight / total) * 100)}%`),
        el("td", {}, el("small", {}, `"${t(splitBilingual(rule.javier))}"`)),
        el("td", {}, el("small", {}, t(rule.fix))),
      ),
    ),
  );

  // Render grade list: A+ 0% · A+ 4%, etc.
  let from = 0;
  $("#grades").replaceChildren(
    ...GRADES.map((grade) => {
      const range = grade.max === 0 ? "0%" : `${from}-${grade.max}%`;
      from = grade.max + 1;
      return el(
        "li",
        {},
        el("span", { class: `grade grade-${gradeClass(grade)}` }, grade.letter),
        ` ${range} · ${t(grade)}`,
      );
    }),
  );
}

$("#snippet-widget").textContent = WIDGET_SNIPPET;
document.querySelectorAll("[data-sample]").forEach((button) => {
  button.setAttribute("aria-pressed", "false");
  button.addEventListener("click", () => showReport(button.dataset.sample));
});
document.querySelectorAll("[data-copy]").forEach((button) => button.addEventListener("click", () => copy(button)));
$("#badge-score").addEventListener("input", updateBadge);
renderRules();
updateBadge();
showReport("javier");
document.addEventListener("langchange", () => {
  renderRules();
  showReport(document.querySelector('[data-sample][aria-pressed="true"]')?.dataset.sample ?? "javier");
});
