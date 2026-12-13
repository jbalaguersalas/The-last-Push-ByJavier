import assert from "node:assert/strict";
import { test } from "node:test";
import { preferredLang } from "../shared/lang.js";

test("a saved choice wins / la elección guardada gana", () => {
  assert.equal(preferredLang("es", "en-GB"), "es");
  assert.equal(preferredLang("en", "es-ES"), "en");
});

test("otherwise the browser language decides / si no, decide el idioma del navegador", () => {
  assert.equal(preferredLang(null, "es-ES"), "es");
  assert.equal(preferredLang(null, "es"), "es");
  assert.equal(preferredLang(null, "en-US"), "en");
  assert.equal(preferredLang(null, "fr-FR"), "en", "unknown languages fall back to English");
});

test("strange saved values are ignored / los valores guardados raros se ignoran", () => {
  for (const bad of ["", "fr", "<script>", "ES"]) assert.equal(preferredLang(bad, "en"), "en", bad);
});
