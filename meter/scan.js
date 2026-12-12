// Collects facts from a live page for the Javierómetro. Read-only: it never changes the page
// and never sends anything anywhere.
// Recoge datos de una página para el Javierómetro. Solo lee: nunca cambia la página
// ni envía nada a ningún sitio.

const CONTROL_SELECTOR = "button, a[href], [role=button]";
const INPUT_SELECTOR = "input:not([type=hidden]):not([type=submit]):not([type=button]), select, textarea";

/** Text a screen reader would announce for an element (simplified). / Texto que leería un lector de pantalla. */
function accessibleName(el, doc) {
  const labelledBy = el.getAttribute("aria-labelledby");
  if (labelledBy) {
    const text = labelledBy
      .split(/\s+/)
      .map((id) => doc.getElementById(id)?.textContent ?? "")
      .join(" ");
    if (text.trim()) return text;
  }
  return (
    el.getAttribute("aria-label") ||
    el.getAttribute("title") ||
    el.textContent ||
    el.querySelector?.("img[alt]")?.getAttribute("alt") ||
    ""
  ).trim();
}

function hasLabel(input, doc) {
  if (input.getAttribute("aria-label") || input.getAttribute("aria-labelledby")) return true;
  if (input.closest("label")) return true;
  return Boolean(input.id && doc.querySelector(`label[for="${CSS.escape(input.id)}"]`));
}

function headingSkips(doc) {
  let skips = 0;
  let previous = 0;
  for (const heading of doc.querySelectorAll("h1, h2, h3, h4, h5, h6")) {
    const level = Number(heading.tagName[1]);
    if (previous && level > previous + 1) skips++;
    previous = level;
  }
  return skips;
}

/** Counts !important in stylesheets this page can read (other sites' CSS is skipped). / Cuenta !important. */
function importantRules(doc, ignore) {
  let count = 0;
  for (const sheet of doc.styleSheets) {
    if (ignore(sheet.ownerNode)) continue;
    let rules;
    try {
      rules = sheet.cssRules;
    } catch {
      continue; // CSS from another site cannot be read: that's fine. / El CSS de otro sitio no se puede leer.
    }
    for (const rule of rules) count += (rule.cssText.match(/!important/g) ?? []).length;
  }
  return count;
}

/** Elements matching a selector, without the ones the widget ignores. / Elementos que cumplen el selector, sin los del propio widget. */
function select(doc, selector, ignore) {
  return [...doc.querySelectorAll(selector)].filter((el) => !ignore(el));
}

/**
 * The elements that break each rule, so the widget can point at them.
 * Rules with no single element (like a missing <title>) are not listed.
 * Los elementos que rompen cada regla, para señalarlos. Las reglas sin un elemento concreto no salen aquí.
 *
 * @param {Document} doc
 * @param {{ ignore?: (node: Node | null) => boolean }} [options]
 */
export function findProblems(doc = document, { ignore = () => false } = {}) {
  const controls = select(doc, CONTROL_SELECTOR, ignore);
  const inputs = select(doc, INPUT_SELECTOR, ignore);
  const isHttps = doc.location?.protocol === "https:";

  return {
    alt: select(doc, "img", ignore).filter((img) => !img.hasAttribute("alt")),
    names: controls.filter((el) => !accessibleName(el, doc)),
    labels: inputs.filter((input) => !hasLabel(input, doc)),
    inline: select(doc, "[style]", ignore),
    comic: select(doc, "body *", ignore)
      .slice(0, 2000)
      .filter((el) => /comic sans/i.test(getComputedStyle(el).fontFamily)),
    blank: select(doc, 'a[target="_blank"]', ignore).filter((a) => !/noopener|noreferrer/i.test(a.rel)),
    http: isHttps
      ? select(doc, "img[src^='http:'], script[src^='http:'], link[href^='http:'], iframe[src^='http:']", ignore)
      : [],
  };
}

/**
 * @param {Document} doc
 * @param {{ ignore?: (node: Node | null) => boolean, consoleErrors?: number }} [options]
 *   ignore: skip the Javierómetro's own elements. / ignore: salta los elementos del propio Javierómetro.
 */
export function scanPage(doc = document, { ignore = () => false, consoleErrors = 0 } = {}) {
  const images = select(doc, "img", ignore);
  const controls = select(doc, CONTROL_SELECTOR, ignore);
  const inputs = select(doc, INPUT_SELECTOR, ignore);
  const problems = findProblems(doc, { ignore });

  return {
    images: images.length,
    imagesWithoutAlt: problems.alt.length,
    buttons: controls.length,
    unnamedControls: problems.names.length,
    inputs: inputs.length,
    unlabelledInputs: problems.labels.length,
    h1: select(doc, "h1", ignore).length,
    headingSkips: headingSkips(doc),
    hasLang: doc.documentElement.lang ? 1 : 0,
    hasTitle: doc.title.trim() ? 1 : 0,
    hasViewport: doc.querySelector('meta[name="viewport"]') ? 1 : 0,
    importantRules: importantRules(doc, ignore),
    inlineStyles: problems.inline.length,
    comicSans: problems.comic.length,
    blankTargetsUnsafe: problems.blank.length,
    httpResources: problems.http.length,
    consoleErrors,
  };
}
