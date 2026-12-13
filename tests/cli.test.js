// Tests for bin/javier. Functions are tested by sourcing the script (it only runs main() when executed).
// Tests de bin/javier. Las funciones se prueban cargando el script (solo ejecuta main() si se lanza).
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, test } from "node:test";
import { fileURLToPath } from "node:url";

const SCRIPT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../bin/javier");
const work = mkdtempSync(path.join(tmpdir(), "javier-test-"));
after(() => rmSync(work, { recursive: true, force: true }));

const bashPath = (p) => p.replaceAll("\\", "/");
const env = { ...process.env, NO_COLOR: "1", JAVIER_STEP_DELAY: "0", LC_ALL: "C.UTF-8" };

/** Runs a bash snippet with the script's functions loaded. / Ejecuta bash con las funciones del script cargadas. */
function bash(snippet, { input, cwd = work } = {}) {
  const result = spawnSync("bash", ["-c", `source "${bashPath(SCRIPT)}"\n${snippet}`], {
    cwd,
    env,
    input,
    encoding: "utf8",
  });
  return { code: result.status, out: result.stdout, err: result.stderr };
}

function javier(...args) {
  const result = spawnSync("bash", [bashPath(SCRIPT), ...args], { cwd: work, env, encoding: "utf8" });
  return { code: result.status, out: result.stdout, err: result.stderr };
}

test("output path only splits the file name / la ruta de salida solo separa el nombre del archivo", () => {
  const cases = {
    "page.html": "./page.javier.html",
    "site/index.html": "site/index.javier.html",
    "v1.2/index": "v1.2/index.javier.html",
    "../page": "../page.javier.html",
    ".hidden": "./.hidden.javier.html",
  };
  for (const [input, expected] of Object.entries(cases)) {
    assert.equal(bash(`javier_output_path ${JSON.stringify(input)}`).out.trim(), expected, input);
  }
});

test("fatality push is a harmless simulation / fatality push es una simulación inocua", () => {
  const result = javier("fatality-push");
  assert.equal(result.code, 0);
  assert.match(result.out, /FATALITY/);
  assert.match(result.out, /nothing happened|no ha pasado nada/i);
  assert.ok(!result.out.includes("\u001b"));
});

test("javier.css is injected before </head>, even on one line / se inyecta antes de </head>, incluso en una línea", () => {
  const file = path.join(work, "one-line.html");
  writeFileSync(file, "<!doctype html><html><head><title>x</title></head><body>hi</body></html>\n");
  const out = bash(`javierize ${JSON.stringify(bashPath(file))}`).out;
  assert.ok(out.startsWith("<!doctype html><html><head><title>x</title>\n<style>"), out.slice(0, 80));
  assert.ok(out.indexOf("</style>") < out.indexOf("</head>"));
  assert.ok(out.includes("javier was here"));
});

test("without <head> the style goes after the doctype / sin <head> el estilo va tras el doctype", () => {
  const file = path.join(work, "no-head.html");
  writeFileSync(file, "<!DOCTYPE html>\n<p>hello</p>\n");
  const lines = bash(`javierize ${JSON.stringify(bashPath(file))}`).out.split("\n");
  assert.equal(lines[0], "<!DOCTYPE html>");
  assert.match(lines[1], /^<style>/);
});

test("javier css never overwrites and never touches the original / nunca sobrescribe ni toca el original", () => {
  const file = path.join(work, "keep.html");
  writeFileSync(file, "<html><head></head></html>\n");
  assert.equal(javier("css", "keep.html").code, 0);
  assert.equal(readFileSync(file, "utf8"), "<html><head></head></html>\n");
  const again = javier("css", "keep.html");
  assert.equal(again.code, 1);
  assert.match(again.err, /Already exists/);
});

test("blame stats count lazy, Friday, night and weekend commits / blame cuenta commits vagos, viernes, noche y finde", () => {
  const log = ["5 18 fix", "5 23 Fix", "6 02 final_final", "1 10 feat: add login", '3 11 Revert "fix"'].join("\n");
  const [counts, top] = bash("blame_stats", { input: `${log}\n` })
    .out.trim()
    .split("\n");
  const [total, lazy, friday, night, weekend, reverts] = counts.split(" ").map(Number);
  assert.deepEqual(
    { total, lazy, friday, night, weekend, reverts },
    { total: 5, lazy: 3, friday: 2, night: 1, weekend: 1, reverts: 1 },
  );
  assert.equal(top, "fix", "keeps the original spelling of the most recent / mantiene la escritura original");
});

test("blame removes terminal escape codes from commit messages / blame quita códigos de escape", () => {
  const evil = "5 18 \u001b]0;HACKED\u0007\u001b[31mfix\n5 19 \u001b]0;HACKED\u0007\u001b[31mfix\n";
  const out = bash("blame_stats", { input: evil }).out;
  assert.ok(!out.includes("\u001b"), JSON.stringify(out));
});

test("biggest commit ignores subjects that look like stats / ignora asuntos que parecen estadísticas", () => {
  const log = [
    "\u0001abc1234 1234abc 3 files changed in refactor",
    "",
    " 2 files changed, 5 insertions(+)",
    "\u0001def5678 small fix",
    "",
    " 31 files changed, 900 insertions(+)",
  ].join("\n");
  const [stats, subject] = bash("biggest_commit", { input: `${log}\n` })
    .out.trim()
    .split("\n");
  assert.equal(stats, "def5678 31");
  assert.equal(subject, "small fix");
});

test("blame badge uses the Javierómetro colours / la insignia usa los colores del Javierómetro", async () => {
  const { GRADES } = await import("../meter/rules.js");
  for (const grade of GRADES) {
    const out = bash(`blame_badge ${grade.max}`).out.trim();
    assert.equal(
      out,
      `[![javierized](https://img.shields.io/badge/javierized-${grade.max}%25-${grade.colour.slice(1)})](https://jbalaguersalas.github.io/The-last-Push-ByJavier/meter/)`,
    );
  }
});

test("blame outside a git repo fails cleanly / blame fuera de un repo falla limpio", () => {
  const result = javier("blame");
  assert.equal(result.code, 1);
  assert.match(result.err, /Not a git repository/);
});

test("unknown commands show help and fail / los comandos desconocidos muestran ayuda y fallan", () => {
  const result = javier("nope");
  assert.equal(result.code, 1);
  assert.match(result.err, /Usage/);
  assert.equal(javier("help").code, 0);
});

test("NO_COLOR and pipes give plain text / NO_COLOR y tuberías dan texto plano", () => {
  const out = javier("bugs").out;
  assert.ok(!out.includes("\u001b["), JSON.stringify(out));
});
