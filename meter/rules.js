// Javierómetro rules: like a code-quality score, but upside down.
// 0% javierized = perfect. 100% = Javier was here.
// Pure functions (no DOM), so they can be tested with Node.
//
// Reglas del Javierómetro: como una nota de calidad, pero al revés.
// 0 % javierizado = perfecto. 100 % = Javier estuvo aquí.
// Funciones puras (sin DOM), así se pueden testear con Node.

/**
 * Facts collected from a page. Every field is a count.
 * Datos recogidos de una página. Cada campo es un número.
 *
 * @typedef {object} PageFacts
 * @property {number} images            <img> on the page
 * @property {number} imagesWithoutAlt  <img> without an alt attribute
 * @property {number} buttons           buttons and links
 * @property {number} unnamedControls   buttons/links with no text or label
 * @property {number} inputs            form fields
 * @property {number} unlabelledInputs  form fields with no label
 * @property {number} h1                <h1> count
 * @property {number} headingSkips      jumps like h2 -> h4
 * @property {number} hasLang           1 if <html lang> is set
 * @property {number} hasTitle          1 if <title> is set
 * @property {number} hasViewport       1 if <meta name=viewport> is set
 * @property {number} importantRules    `!important` in this site's CSS
 * @property {number} inlineStyles      elements with style="..."
 * @property {number} comicSans         elements in Comic Sans
 * @property {number} blankTargetsUnsafe  target=_blank links without rel=noopener
 * @property {number} httpResources     http:// resources on an https page
 * @property {number} consoleErrors     errors seen while the page was open
 */

// Each rule: id, what Javier did (en/es), weight (how much it counts), and how bad the page is (0..1).
// Cada regla: id, qué hizo Javier, peso (cuánto cuenta) y cómo de mal está la página (0..1).
export const RULES = [
  {
    id: "alt",
    weight: 12,
    en: "Images without alt text",
    es: "Imágenes sin texto alternativo",
    javier: "Blind users can imagine them. / Que se las imaginen.",
    fix: {
      en: 'Give every image an alt text (alt="" if it is decorative).',
      es: 'Pon un alt a cada imagen (alt="" si es decorativa).',
    },
    check: (f) => ratio(f.imagesWithoutAlt, f.images),
    count: (f) => f.imagesWithoutAlt,
  },
  {
    id: "names",
    weight: 12,
    en: "Buttons or links with no name",
    es: "Botones o enlaces sin nombre",
    javier: "The icon is self-explanatory. / El icono se explica solo.",
    fix: {
      en: "Give each button or link a visible text or an aria-label.",
      es: "Pon un texto visible o un aria-label a cada botón o enlace.",
    },
    check: (f) => ratio(f.unnamedControls, f.buttons),
    count: (f) => f.unnamedControls,
  },
  {
    id: "labels",
    weight: 10,
    en: "Form fields without a label",
    es: "Campos de formulario sin etiqueta",
    javier: "The placeholder is enough. / Con el placeholder sobra.",
    fix: {
      en: "Add a <label> to each field. A placeholder is not a label.",
      es: "Pon un <label> a cada campo. El placeholder no es una etiqueta.",
    },
    check: (f) => ratio(f.unlabelledInputs, f.inputs),
    count: (f) => f.unlabelledInputs,
  },
  {
    id: "h1",
    weight: 6,
    en: "No <h1>, or more than one",
    es: "Sin <h1>, o más de uno",
    javier: "Everything is important, so everything is h1. / Todo es importante, todo es h1.",
    fix: {
      en: "Use exactly one <h1> for the page title.",
      es: "Usa un único <h1> para el título de la página.",
    },
    check: (f) => (f.h1 === 1 ? 0 : 1),
    count: (f) => (f.h1 === 1 ? 0 : 1),
  },
  {
    id: "headings",
    weight: 5,
    en: "Headings that skip levels",
    es: "Títulos que se saltan niveles",
    javier: "h4 looked nicer. / El h4 quedaba más bonito.",
    fix: {
      en: "Go down one level at a time: h1, h2, h3, not h1, h4.",
      es: "Baja de nivel de uno en uno: h1, h2, h3, no h1, h4.",
    },
    check: (f) => Math.min(1, f.headingSkips / 3),
    count: (f) => f.headingSkips,
  },
  {
    id: "lang",
    weight: 6,
    en: "No page language (<html lang>)",
    es: "Sin idioma de la página (<html lang>)",
    javier: "The page speaks every language. / La página habla todos los idiomas.",
    fix: {
      en: 'Add lang="en" (or your language) to the <html> tag.',
      es: 'Añade lang="es" (o tu idioma) a la etiqueta <html>.',
    },
    check: (f) => (f.hasLang ? 0 : 1),
    count: (f) => (f.hasLang ? 0 : 1),
  },
  {
    id: "title",
    weight: 5,
    en: "No <title>",
    es: "Sin <title>",
    javier: 'Untitled document is a classic. / "Documento sin título" es un clásico.',
    fix: {
      en: "Add a <title> in <head> that says what the page is.",
      es: "Añade un <title> en el <head> que diga qué es la página.",
    },
    check: (f) => (f.hasTitle ? 0 : 1),
    count: (f) => (f.hasTitle ? 0 : 1),
  },
  {
    id: "viewport",
    weight: 6,
    en: "Not ready for mobile (no viewport)",
    es: "No preparada para móvil (sin viewport)",
    javier: "Mobile users can zoom. / En el móvil que hagan zoom.",
    fix: {
      en: 'Add <meta name="viewport" content="width=device-width, initial-scale=1"> in <head>.',
      es: 'Añade <meta name="viewport" content="width=device-width, initial-scale=1"> en el <head>.',
    },
    check: (f) => (f.hasViewport ? 0 : 1),
    count: (f) => (f.hasViewport ? 0 : 1),
  },
  {
    id: "important",
    weight: 12,
    en: "!important in the CSS",
    es: "!important en el CSS",
    javier: "It's punctuation. / Es un signo de puntuación.",
    fix: {
      en: "Fix the selectors or the CSS order instead of adding !important.",
      es: "Arregla los selectores o el orden del CSS en vez de añadir !important.",
    },
    check: (f) => Math.min(1, f.importantRules / 20),
    count: (f) => f.importantRules,
  },
  {
    id: "inline",
    weight: 5,
    en: 'Inline styles (style="...")',
    es: 'Estilos en línea (style="...")',
    javier: "Closer to the element, faster. / Más cerca del elemento, más rápido.",
    fix: {
      en: "Move the styles to your CSS file and give the element a class.",
      es: "Pasa los estilos a tu archivo CSS y ponle una clase al elemento.",
    },
    check: (f) => Math.min(1, f.inlineStyles / 15),
    count: (f) => f.inlineStyles,
  },
  {
    id: "comic",
    weight: 8,
    en: "Comic Sans",
    es: "Comic Sans",
    javier: "It's the most readable font. / Es la fuente más legible.",
    fix: {
      en: "Use a readable font, like system-ui or Georgia.",
      es: "Usa una fuente legible, como system-ui o Georgia.",
    },
    check: (f) => Math.min(1, f.comicSans / 3),
    count: (f) => f.comicSans,
  },
  {
    id: "blank",
    weight: 4,
    en: 'target="_blank" without rel="noopener"',
    es: 'target="_blank" sin rel="noopener"',
    javier: "Security is for seniors. / La seguridad es para seniors.",
    fix: {
      en: 'Add rel="noopener" to every target="_blank" link.',
      es: 'Añade rel="noopener" a cada enlace con target="_blank".',
    },
    check: (f) => Math.min(1, f.blankTargetsUnsafe / 3),
    count: (f) => f.blankTargetsUnsafe,
  },
  {
    id: "http",
    weight: 4,
    en: "Insecure http:// resources",
    es: "Recursos inseguros por http://",
    javier: "The S in HTTPS is optional. / La S de HTTPS es opcional.",
    fix: {
      en: "Load everything over https:// (images, scripts, styles).",
      es: "Carga todo por https:// (imágenes, scripts, estilos).",
    },
    check: (f) => Math.min(1, f.httpResources / 2),
    count: (f) => f.httpResources,
  },
  {
    id: "errors",
    weight: 5,
    en: "Errors in the console",
    es: "Errores en la consola",
    javier: "Red is a nice colour. / El rojo es un color bonito.",
    fix: {
      en: "Open the console (F12) and fix the first red error.",
      es: "Abre la consola (F12) y arregla el primer error en rojo.",
    },
    check: (f) => Math.min(1, f.consoleErrors / 3),
    count: (f) => f.consoleErrors,
  },
];

const TOTAL_WEIGHT = RULES.reduce((sum, rule) => sum + rule.weight, 0);

function ratio(bad, total) {
  return total > 0 ? Math.min(1, bad / total) : 0;
}

/** Cleans facts from an unknown page: missing or strange values count as 0. / Limpia los datos: lo raro cuenta como 0. */
export function normaliseFacts(raw = {}) {
  const facts = {};
  for (const key of FACT_KEYS) {
    const value = Number(raw[key]);
    facts[key] = Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
  }
  return facts;
}

const FACT_KEYS = [
  "images",
  "imagesWithoutAlt",
  "buttons",
  "unnamedControls",
  "inputs",
  "unlabelledInputs",
  "h1",
  "headingSkips",
  "hasLang",
  "hasTitle",
  "hasViewport",
  "importantRules",
  "inlineStyles",
  "comicSans",
  "blankTargetsUnsafe",
  "httpResources",
  "consoleErrors",
];

/**
 * Javier level of a page. / Nivel Javier de una página.
 * @param {Partial<PageFacts>} rawFacts
 * @returns {{ score: number, grade: object, issues: Array<{ id: string, en: string, es: string, javier: string, fix: { en: string, es: string }, count: number, penalty: number }> }}
 */
export function analyse(rawFacts) {
  const facts = normaliseFacts(rawFacts);
  const issues = [];
  let penalty = 0;
  for (const rule of RULES) {
    const badness = rule.check(facts);
    if (badness <= 0) continue;
    const points = badness * rule.weight;
    penalty += points;
    issues.push({
      id: rule.id,
      en: rule.en,
      es: rule.es,
      javier: rule.javier,
      fix: rule.fix,
      count: rule.count(facts),
      penalty: points,
    });
  }
  issues.sort((a, b) => b.penalty - a.penalty);
  const score = Math.round((penalty / TOTAL_WEIGHT) * 100);
  return { score, grade: gradeFor(score), issues };
}

// Like a code-quality gate, but upside down: lower is better.
// Como una puerta de calidad, pero al revés: cuanto más bajo, mejor.
export const GRADES = [
  {
    max: 0,
    letter: "A+",
    colour: "#22c55e",
    en: "0% javierized. Javier never touched this.",
    es: "0 % javierizado. Javier nunca tocó esto.",
  },
  {
    max: 10,
    letter: "A",
    colour: "#4ade80",
    en: "Almost spotless. Keep Javier away.",
    es: "Casi impecable. Mantén a Javier lejos.",
  },
  { max: 25, letter: "B", colour: "#facc15", en: "Javier walked past.", es: "Javier pasó por aquí." },
  { max: 45, letter: "C", colour: "#fb923c", en: "Javier has commit rights.", es: "Javier tiene permisos de commit." },
  { max: 70, letter: "D", colour: "#f87171", en: "Javier is the tech lead.", es: "Javier es el tech lead." },
  {
    max: 100,
    letter: "F",
    colour: "#ef4444",
    en: "100% Javier. Hide the production keys.",
    es: "100 % Javier. Escondan las claves de producción.",
  },
];

/** Splits a "English / Español" quote into its two languages. / Separa una cita "English / Español" en sus dos idiomas. */
export function splitBilingual(text) {
  const [en, es] = text.split(" / ");
  return { en, es };
}

/** Any input becomes a whole number from 0 to 100 (NaN counts as 0). / Cualquier valor pasa a un entero de 0 a 100. */
export function clampScore(score) {
  const value = Math.round(Number(score));
  return Number.isFinite(value) ? Math.max(0, Math.min(100, value)) : 0;
}

export function gradeFor(score) {
  const clamped = clampScore(score);
  return GRADES.find((grade) => clamped <= grade.max);
}

/**
 * Flat SVG badge, like shields.io: "javierized | 0%". Only numbers and fixed texts go inside.
 * Insignia SVG plana, como shields.io. Dentro solo van números y textos fijos.
 */
export function badgeSvg(score, label = "javierized") {
  const { colour } = gradeFor(score);
  const value = `${clampScore(score)}%`;
  const safeLabel =
    String(label)
      .replace(/[^a-z0-9 ._-]/gi, "")
      .slice(0, 24) || "javierized";
  const left = Math.round(12 + safeLabel.length * 6.6);
  const right = Math.round(12 + value.length * 7.4);
  const width = left + right;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="20" role="img" aria-label="${safeLabel}: ${value}"><title>${safeLabel}: ${value}</title><linearGradient id="s" x2="0" y2="100%"><stop offset="0" stop-color="#bbb" stop-opacity=".1"/><stop offset="1" stop-opacity=".1"/></linearGradient><clipPath id="r"><rect width="${width}" height="20" rx="3" fill="#fff"/></clipPath><g clip-path="url(#r)"><rect width="${left}" height="20" fill="#555"/><rect x="${left}" width="${right}" height="20" fill="${colour}"/><rect width="${width}" height="20" fill="url(#s)"/></g><g fill="#fff" text-anchor="middle" font-family="Verdana,Geneva,DejaVu Sans,sans-serif" font-size="11"><text x="${left / 2}" y="14">${safeLabel}</text><text x="${left + right / 2}" y="14">${value}</text></g></svg>`;
}
