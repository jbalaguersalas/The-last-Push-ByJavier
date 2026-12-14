import assert from "node:assert/strict";
import { test } from "node:test";
import {
  cssOffMs,
  FLASH_LEVEL,
  GAME_SECONDS,
  MAX_DAMAGE,
  MAX_FAIL_POPUPS,
  MAX_GLITCH,
  catchJavier,
  challengeResult,
  corruptRate,
  corruptText,
  createGame,
  damageAlert,
  extraPopupChance,
  glitchLevel,
  hitResult,
  hitTeammate,
  holeForKey,
  isCalm,
  javierEscaped,
  lookalikeChance,
  nextCharacter,
  parseChallenge,
  parseRecord,
  piecesPerFail,
  pointsNeeded,
  popupsPerFail,
  popupsToSpawn,
  rank,
  secondExtraPopupChance,
  shareText,
  showTime,
  teammateChance,
  tick,
} from "../game/game-logic.js";

const repeat = (fn, times, game = createGame()) => Array.from({ length: times }).reduce((g) => fn(g), game);

test("catching Javier adds points and builds a combo / pillar a Javier suma puntos y combo", () => {
  const game = repeat(catchJavier, 3);
  assert.equal(game.caught, 3);
  assert.equal(game.combo, 3);
  assert.equal(game.score, 10 + 12 + 14);
});

test("an escape breaks the combo and damages production / una fuga rompe el combo y daña producción", () => {
  const game = javierEscaped(repeat(catchJavier, 2));
  assert.equal(game.combo, 0);
  assert.equal(game.bestCombo, 2);
  assert.equal(game.damage, 12);
});

test("hitting a teammate costs points but never below zero / golpear a un compañero resta, sin bajar de cero", () => {
  assert.equal(hitTeammate(createGame()).score, 0);
  assert.equal(hitTeammate(repeat(catchJavier, 2)).score, 22 - 15);
});

test("production goes down at 100% damage / producción cae al 100 % de daño", () => {
  const game = repeat(javierEscaped, 9);
  assert.equal(game.damage, MAX_DAMAGE);
  assert.equal(game.over, true);
  assert.equal(rank(game), "down");
  assert.deepEqual(catchJavier(game), game, "no moves after game over / sin jugadas tras el final");
});

test("the game ends when time runs out / el juego acaba cuando se agota el tiempo", () => {
  const game = repeat(tick, GAME_SECONDS);
  assert.equal(game.timeLeft, 0);
  assert.equal(game.over, true);
});

test("Javier gets faster over time / Javier se vuelve más rápido", () => {
  assert.ok(showTime(GAME_SECONDS) > showTime(10));
  assert.equal(showTime(0), 650);
});

test("characters and ranks / personajes y rangos", () => {
  assert.equal(nextCharacter(0.1), "teammate");
  assert.equal(nextCharacter(0.9), "javier");
  assert.equal(rank({ ...createGame(), score: 300 }), "legend");
  assert.equal(rank({ ...createGame(), score: 10 }), "intern");
});

test("teammates get more common as time runs out / los compañeros salen más según pasa el tiempo", () => {
  assert.equal(teammateChance(GAME_SECONDS), 0.2);
  assert.equal(teammateChance(0), 0.4);
  // Same roll, different moment: a teammate at the end, Javier at the start.
  // Misma tirada, distinto momento: al final sale un compañero, al principio Javier.
  assert.equal(nextCharacter(0.3, 0), "teammate");
  assert.equal(nextCharacter(0.3, GAME_SECONDS), "javier");
});

test("lookalike teammates only in the second half / compañeros con cara de Javier solo en la segunda mitad", () => {
  assert.equal(lookalikeChance(GAME_SECONDS), 0);
  assert.equal(lookalikeChance(20), 0);
  assert.equal(lookalikeChance(15), 0.5);
  assert.equal(lookalikeChance(0), 0.5);
});

test("a double click on a caught Javier does nothing / un doble clic sobre un Javier pillado no hace nada", () => {
  assert.equal(hitResult("javier"), "catch");
  assert.equal(hitResult("teammate"), "penalty");
  assert.equal(hitResult("caught"), "ignore");
  assert.equal(hitResult(null), "ignore");
});

test("keys follow the numeric keypad layout / las teclas siguen el teclado numérico", () => {
  assert.equal(holeForKey("7"), 0);
  assert.equal(holeForKey("5"), 4);
  assert.equal(holeForKey("3"), 8);
  for (const key of ["0", "a", "toString", "__proto__", ""]) assert.equal(holeForKey(key), null, key);
});

test("the combo bonus stops growing / el bonus del combo deja de crecer", () => {
  const sixth = repeat(catchJavier, 6);
  const seventh = catchJavier(sixth);
  assert.equal(seventh.score - sixth.score, 20);
  assert.equal(catchJavier(seventh).score - seventh.score, 20);
});

test("hitting teammates can bring production down / golpear compañeros puede tumbar producción", () => {
  const game = repeat(hitTeammate, 13);
  assert.equal(game.damage, MAX_DAMAGE);
  assert.equal(game.over, true);
  assert.equal(rank({ ...game, score: 999 }), "down", "down beats a high score / caída gana a una nota alta");
});

test("no moves after the game is over / sin jugadas tras el final", () => {
  const over = repeat(tick, GAME_SECONDS);
  for (const move of [catchJavier, hitTeammate, javierEscaped, tick]) assert.deepEqual(move(over), over);
});

test("rank boundaries / límites de los rangos", () => {
  const withScore = (score) => rank({ ...createGame(), score });
  assert.deepEqual([59, 60, 149, 150, 249, 250].map(withScore), [
    "intern",
    "junior",
    "junior",
    "senior",
    "senior",
    "legend",
  ]);
});

test("hitting a test breaks the page one level / golpear un test rompe la página un nivel", () => {
  assert.equal(glitchLevel(createGame()), 0);
  assert.equal(glitchLevel(hitTeammate(createGame())), 1);
  assert.equal(glitchLevel(repeat(hitTeammate, 3)), 3);
});

test("catching Javier repairs the page by one level / pillar a Javier repara la página un nivel", () => {
  const broken = repeat(hitTeammate, 3);
  assert.equal(glitchLevel(broken), 3);
  assert.equal(glitchLevel(catchJavier(broken)), 2);
  assert.equal(glitchLevel(repeat(catchJavier, 100)), 0, "cannot repair below zero / no puede bajar de cero");
});

test("the page never breaks beyond the max level / la página nunca pasa del nivel máximo", () => {
  assert.equal(glitchLevel(repeat(hitTeammate, 100)), MAX_GLITCH);
});

test("the worst break is remembered after repairs / la peor rotura se recuerda tras reparar", () => {
  const game = catchJavier(repeat(hitTeammate, 4));
  assert.equal(glitchLevel(game), 3);
  assert.equal(game.maxBroken, 4);
});

test("a broken page sends more extra popups / una página rota manda más avisos extra", () => {
  assert.equal(extraPopupChance(0), 0.25);
  assert.ok(extraPopupChance(MAX_GLITCH) > extraPopupChance(0));
  assert.ok(extraPopupChance(MAX_GLITCH) < 1, "never a sure thing / nunca seguro");
});

test("share text includes the score and a challenge link / el texto incluye la nota y un enlace de reto", () => {
  const game = { ...repeat(catchJavier, 4), timeLeft: 0, over: true };
  const text = shareText(game);
  assert.match(text, /4 of Javier's pushes/);
  assert.match(text, new RegExp(`\\?beat=${game.score}$`));
  assert.match(shareText(repeat(javierEscaped, 9)), /brought production down/);
});

test("challenges are read safely from the URL / los retos se leen de la URL de forma segura", () => {
  assert.equal(parseChallenge("?beat=120"), 120);
  for (const bad of [
    "",
    "?beat=",
    "?beat=0",
    "?beat=-5",
    "?beat=abc",
    "?beat=<script>",
    "?beat=999999999",
    "?other=1",
  ]) {
    assert.equal(parseChallenge(bad), null, bad);
  }
});

test("challenge results / resultados del reto", () => {
  const withScore = (score) => ({ ...createGame(), score });
  assert.equal(challengeResult(withScore(100), null), null);
  assert.equal(challengeResult(withScore(101), 100), "beaten");
  assert.equal(challengeResult(withScore(100), 100), "tie");
  assert.equal(challengeResult(withScore(99), 100), "lost");
});

test("the saved record is read safely / el récord guardado se lee de forma segura", () => {
  assert.equal(parseRecord("100000"), 100_000);
  assert.equal(parseRecord("100001"), 0);
  assert.equal(parseRecord("012"), 12);
  assert.equal(parseRecord("120"), 120);
  for (const bad of [null, "", "abc", "-5", "1e99", "999999999", "<script>"]) assert.equal(parseRecord(bad), 0, bad);
});

test("the fatality goes calm with reduced motion or a skipped warning / el fatality va tranquilo con movimiento reducido o aviso saltado", () => {
  assert.equal(isCalm({ reducedMotion: false, skipped: false }), false);
  assert.equal(isCalm({ reducedMotion: true, skipped: false }), true);
  assert.equal(isCalm({ reducedMotion: false, skipped: true }), true);
  assert.equal(isCalm({ reducedMotion: true, skipped: true }), true);
});

test("points needed for the certificate never go below 0 / los puntos que faltan nunca bajan de 0", () => {
  assert.equal(pointsNeeded(0), 500);
  assert.equal(pointsNeeded(320), 180);
  assert.equal(pointsNeeded(500), 0);
  assert.equal(pointsNeeded(900), 0);
});

test("a very broken page may send a second extra popup / una página muy rota puede mandar un segundo aviso extra", () => {
  assert.equal(secondExtraPopupChance(7), 0);
  assert.ok(secondExtraPopupChance(MAX_GLITCH) > 0);
  assert.ok(secondExtraPopupChance(MAX_GLITCH) < 1);
});

test("damage urgency starts at 70 % and 90 % / la urgencia del daño empieza en 70 % y 90 %", () => {
  assert.equal(damageAlert(69), "");
  assert.equal(damageAlert(70), "critical");
  assert.equal(damageAlert(89), "critical");
  assert.equal(damageAlert(90), "max");
});

test("text only corrupts on a very broken page / el texto solo se corrompe con la página muy rota", () => {
  assert.equal(corruptRate(7), 0);
  assert.ok(corruptRate(MAX_GLITCH) > corruptRate(8));
  assert.equal(corruptText("Writing tests", 0), "Writing tests");
});

test("corrupted text keeps its length and spaces / el texto corrompido mantiene longitud y espacios", () => {
  const corrupted = corruptText("Fixing the bug", 1);
  assert.equal([...corrupted].length, 14);
  assert.equal(corrupted[6], " ");
  assert.notEqual(corrupted, "Fixing the bug");
});

test("each fail breaks more pieces as the page breaks more / cada fallo rompe más piezas según se rompe la página", () => {
  assert.equal(piecesPerFail(0), 1);
  assert.equal(piecesPerFail(2), 1);
  assert.equal(piecesPerFail(3), 2);
  assert.equal(piecesPerFail(MAX_GLITCH), 1 + Math.floor(MAX_GLITCH / 3));
  assert.ok(piecesPerFail(MAX_GLITCH) > piecesPerFail(1));
});

test("stylesheets only go off from the flash level, up to 1200 ms / los estilos solo se apagan desde el nivel de destellos, hasta 1200 ms", () => {
  assert.equal(cssOffMs(0), 0);
  assert.equal(cssOffMs(FLASH_LEVEL - 1), 0);
  assert.equal(cssOffMs(FLASH_LEVEL), 300);
  assert.equal(cssOffMs(MAX_GLITCH), 1200);
  assert.ok(cssOffMs(MAX_GLITCH) > cssOffMs(FLASH_LEVEL));
});

test("fail popups grow from 1 at level 6 to 4 at level 11, and never past the cap / los avisos de fallo crecen de 1 en el nivel 6 a 4 en el 11, sin pasar el tope", () => {
  assert.equal(popupsPerFail(0), 0);
  assert.equal(popupsPerFail(FLASH_LEVEL - 1), 0);
  assert.equal(popupsPerFail(FLASH_LEVEL), 1);
  assert.equal(popupsPerFail(MAX_GLITCH), 4);
  assert.equal(popupsToSpawn(FLASH_LEVEL, 0), 1);
  assert.equal(popupsToSpawn(MAX_GLITCH, MAX_FAIL_POPUPS), 0);
  assert.equal(popupsToSpawn(MAX_GLITCH, MAX_FAIL_POPUPS - 2), 2);
  assert.ok(popupsToSpawn(MAX_GLITCH, 0) <= MAX_FAIL_POPUPS);
});
