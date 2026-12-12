import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { GRADES, RULES, analyse, badgeSvg, gradeFor, normaliseFacts } from "../meter/rules.js";

// A clean page: everything labelled, one h1, nothing Javier-like.
// Una página limpia: todo etiquetado, un h1, nada al estilo Javier.
const CLEAN = {
  images: 10,
  imagesWithoutAlt: 0,
  buttons: 20,
  unnamedControls: 0,
  inputs: 3,
  unlabelledInputs: 0,
  h1: 1,
  headingSkips: 0,
  hasLang: 1,
  hasTitle: 1,
  hasViewport: 1,
};

test("a clean page is 0% javierized (A+) / una página limpia es 0 % javierizada", () => {
  const result = analyse(CLEAN);
  assert.equal(result.score, 0);
  assert.equal(result.grade.letter, "A+");
  assert.deepEqual(result.issues, []);
});

test("the worst page is 100% javierized (F) / la peor página es 100 % javierizada", () => {
  const worst = {
    images: 5,
    imagesWithoutAlt: 5,
    buttons: 5,
    unnamedControls: 5,
    inputs: 2,
    unlabelledInputs: 2,
    h1: 3,
    headingSkips: 9,
    importantRules: 400,
    inlineStyles: 99,
    comicSans: 50,
    blankTargetsUnsafe: 9,
    httpResources: 9,
    consoleErrors: 9,
  };
  const result = analyse(worst);
  assert.equal(result.score, 100);
  assert.equal(result.grade.letter, "F");
  assert.equal(result.issues.length, RULES.length);
});

test("issues are sorted from worst to least bad / los fallos van del peor al menos malo", () => {
  const { issues } = analyse({ ...CLEAN, imagesWithoutAlt: 10, comicSans: 1 });
  assert.deepEqual(
    issues.map((issue) => issue.id),
    ["alt", "comic"],
  );
  assert.ok(issues[0].penalty >= issues[1].penalty);
});

test("every rule has a fix tip in English and Spanish / cada regla tiene un consejo en inglés y español", () => {
  for (const rule of RULES) {
    assert.ok(rule.fix.en.length > 0, `${rule.id} needs an English fix`);
    assert.ok(rule.fix.es.length > 0, `${rule.id} needs a Spanish fix`);
  }
});

test("partial problems give a partial score / los fallos parciales dan una nota parcial", () => {
  const { score } = analyse({ ...CLEAN, imagesWithoutAlt: 5 });
  assert.ok(score > 0 && score < 25, String(score));
});

test("strange input never breaks the score / los datos raros nunca rompen la nota", () => {
  assert.deepEqual(normaliseFacts({ images: "-3", h1: "abc", inputs: 2.9, __proto__: { x: 1 } }).images, 0);
  assert.equal(normaliseFacts({ inputs: 2.9 }).inputs, 2);
  const { score } = analyse({ images: Infinity, imagesWithoutAlt: NaN });
  assert.ok(score >= 0 && score <= 100);
});

test("grades cover 0 to 100 without gaps / las notas cubren de 0 a 100 sin huecos", () => {
  for (let score = 0; score <= 100; score++) assert.ok(gradeFor(score), String(score));
  assert.equal(gradeFor(-10).letter, "A+");
  assert.equal(gradeFor(500).letter, "F");
  assert.equal(GRADES.at(-1).max, 100);
});

test("grade colours in meter.css match rules.js / los colores de meter.css coinciden con rules.js", () => {
  const css = readFileSync(new URL("../meter/meter.css", import.meta.url), "utf8");
  for (const grade of GRADES) {
    const name = grade.letter.replace("+", "plus").toLowerCase();
    assert.match(css, new RegExp(`\\.grade-${name} \\{\\s*background: ${grade.colour};`), grade.letter);
  }
});

test("the badge is a safe SVG with the score / la insignia es un SVG seguro con la nota", () => {
  const svg = badgeSvg(0);
  assert.match(svg, /^<svg /);
  assert.match(svg, />0%</);
  assert.match(svg, /#22c55e/);
  const evil = badgeSvg('"><script>alert(1)</script>', '"><img src=x onerror=alert(1)>');
  // No new tags and no attributes can be injected: <, =, " and > are stripped from the label.
  // No se pueden meter etiquetas ni atributos: <, =, " y > se quitan de la etiqueta.
  assert.ok(!/<script|<img|\bon\w+\s*=/i.test(evil), evil);
  assert.match(
    evil,
    /aria-label="[a-z0-9 ._-]+: 0%"/i,
    "the label stays one plain attribute / la etiqueta queda en un solo atributo",
  );
  assert.equal((evil.match(/<text/g) ?? []).length, 2);
  assert.match(evil, />0%</);
});
