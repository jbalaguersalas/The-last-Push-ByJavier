// Pure game rules: no DOM, no timers, so they can be tested with Node.
// Reglas del juego puras: sin DOM ni temporizadores, así se pueden testear con Node.

export const GAME_SECONDS = 30;
export const MAX_DAMAGE = 100;
export const HOLES = 9;

// Keys laid out like a numeric keypad: 7 8 9 on top, 1 2 3 at the bottom.
// Teclas como en un teclado numérico: 7 8 9 arriba, 1 2 3 abajo.
const KEYPAD = { 7: 0, 8: 1, 9: 2, 4: 3, 5: 4, 6: 5, 1: 6, 2: 7, 3: 8 };

/** Hole index for a key, or null. / Índice del hueco para una tecla, o null. */
export const holeForKey = (key) => (Object.hasOwn(KEYPAD, key) ? KEYPAD[key] : null);

const DAMAGE_PER_ESCAPE = 12;
const POINTS_PER_CATCH = 10;
const POINTS_PER_TEAMMATE = -15;
const DAMAGE_PER_TEAMMATE = 8;
const MIN_SHOW_MS = 650;
const START_SHOW_MS = 1400;
// Teammates get more common, and some wear Javier's face, as the game goes on.
// Los compañeros son más frecuentes, y algunos llevan la cara de Javier, según avanza la partida.
const TEAMMATE_CHANCE_START = 0.2;
const TEAMMATE_CHANCE_END = 0.4;
const LOOKALIKE_CHANCE = 0.5;

export function createGame() {
  return {
    score: 0,
    damage: 0,
    combo: 0,
    bestCombo: 0,
    caught: 0,
    escaped: 0,
    testsHit: 0,
    brokenLevel: 0,
    maxBroken: 0,
    timeLeft: GAME_SECONDS,
    over: false,
  };
}

// ----- The page breaks / La página se rompe -----
// Hitting a test breaks the page one level. Catching Javier repairs it one level.
// Golpear un test rompe la página un nivel. Pillar a Javier la repara un nivel.

export const MAX_GLITCH = 11;
// Score needed to unlock the certificate. The game saves it under the same key the certificate page reads.
// Puntos necesarios para desbloquear el certificado. El juego guarda la puntuación con la clave que lee la página del certificado.
export const CERTIFICATE_POINTS = 500;
export const CERTIFICATE_SCORE_KEY = "jv-cert-score";
export const RECORD_KEY = "jv-catch-record";

/** Points still missing to unlock the certificate. / Puntos que faltan para desbloquear el certificado. */
export const pointsNeeded = (best) => Math.max(0, CERTIFICATE_POINTS - best);

/** How broken the page is, from 0 (clean) to MAX_GLITCH. / Cuánto se ha roto la página, de 0 a MAX_GLITCH. */
export function glitchLevel(game) {
  return game.brokenLevel;
}

/** More broken page, more extra popups. / Página más rota, más avisos extra. */
export const extraPopupChance = (brokenLevel) => 0.25 + brokenLevel * 0.05;

/** Second extra popup, only when the page is very broken. / Segundo aviso extra, solo con la página muy rota. */
export const secondExtraPopupChance = (brokenLevel) => Math.max(0, (brokenLevel - 7) * 0.1);

/** Damage urgency for the HUD: "" | "critical" | "max". / Urgencia del daño en el marcador. */
export function damageAlert(damage) {
  if (damage >= 90) return "max";
  return damage >= 70 ? "critical" : "";
}

const CORRUPT_FROM_LEVEL = 8;
const CORRUPT_CHARS = ["Ж", "Ø", "∂", "Δ", "ß", "Ω", "▓", "░", "▄", "╗", "═", "║", "▀"];

/** Share of letters that get corrupted: 0 until level 8, then 10 % per level. / Parte de letras corrompidas: 0 hasta el nivel 8, luego 10 % por nivel. */
export const corruptRate = (brokenLevel) => (brokenLevel < CORRUPT_FROM_LEVEL ? 0 : (brokenLevel - 7) * 0.1);

/** Swaps some letters for glitch characters. Spaces stay. / Cambia algunas letras por símbolos. Los espacios se quedan. */
export function corruptText(text, rate, random = Math.random) {
  return [...text]
    .map((char) => (char.trim() && random() < rate ? CORRUPT_CHARS[Math.floor(random() * CORRUPT_CHARS.length)] : char))
    .join("");
}

/** The fatality goes calm (no popups) with reduced motion or after a skipped warning. / El fatality va tranquilo (sin avisos) con movimiento reducido o tras saltar el aviso. */
export const isCalm = ({ reducedMotion, skipped }) => reducedMotion || skipped;

// ----- Failing destroys the page / Fallar destruye la página -----

// Level where the flashing effects start (the player must accept the warning first).
// Nivel en que empiezan los efectos con destellos (el jugador debe aceptar antes el aviso).
export const FLASH_LEVEL = 6;
// Most fake windows on screen at once. / Máximo de ventanas falsas a la vez en pantalla.
export const MAX_FAIL_POPUPS = 8;

/** Pieces of the page that break on each fail: more as the page is more broken. / Piezas que se rompen en cada fallo: más con la página más rota. */
export const piecesPerFail = (brokenLevel) => 1 + Math.floor(brokenLevel / 3);

/** How long the page stylesheets stay off: 300 ms at level 6 up to 1200 ms at level 11 (0 before). / Cuánto se apagan los estilos: 300 ms en el nivel 6 hasta 1200 ms en el 11 (0 antes). */
export const cssOffMs = (brokenLevel) => (brokenLevel < FLASH_LEVEL ? 0 : 300 + (brokenLevel - FLASH_LEVEL) * 180);

/** Fake windows per fail: 1 at level 6 up to 4 at level 11 (0 before). / Ventanas falsas por fallo: 1 en el nivel 6 hasta 4 en el 11 (0 antes). */
export const popupsPerFail = (brokenLevel) =>
  brokenLevel < FLASH_LEVEL ? 0 : 1 + Math.floor(((brokenLevel - FLASH_LEVEL) * 3) / 5);

/** How many new windows fit without passing MAX_FAIL_POPUPS. / Cuántas ventanas nuevas caben sin pasar de MAX_FAIL_POPUPS. */
export const popupsToSpawn = (brokenLevel, onScreen) =>
  Math.max(0, Math.min(popupsPerFail(brokenLevel), MAX_FAIL_POPUPS - onScreen));

/** How far the game has gone, from 0 (start) to 1 (time up). / Cuánto ha avanzado la partida, de 0 a 1. */
const progressOf = (timeLeft) => 1 - timeLeft / GAME_SECONDS;

/** How long Javier stays visible: shorter as time runs out. / Cuánto se ve a Javier: menos según pasa el tiempo. */
export function showTime(timeLeft) {
  const progress = progressOf(timeLeft);
  return Math.round(START_SHOW_MS - (START_SHOW_MS - MIN_SHOW_MS) * progress);
}

/** Chance that a popup is a teammate: grows as time runs out. / Probabilidad de compañero: sube según pasa el tiempo. */
export function teammateChance(timeLeft) {
  return TEAMMATE_CHANCE_START + (TEAMMATE_CHANCE_END - TEAMMATE_CHANCE_START) * progressOf(timeLeft);
}

/** Decides who pops up: Javier most of the time, sometimes a teammate. / Decide quién sale: casi siempre Javier. */
export const nextCharacter = (random = Math.random(), timeLeft = GAME_SECONDS) =>
  random < teammateChance(timeLeft) ? "teammate" : "javier";

/**
 * In the second half, some teammates wear a Javier face. Their tag and border still say TEAM.
 * En la segunda mitad, algunos compañeros llevan cara de Javier. Su etiqueta y borde siguen diciendo TEAM.
 */
export const lookalikeChance = (timeLeft) => (progressOf(timeLeft) >= 0.5 ? LOOKALIKE_CHANCE : 0);

function finish(game) {
  return { ...game, over: game.timeLeft <= 0 || game.damage >= MAX_DAMAGE };
}

/**
 * What a hit does depending on who is in the hole. A Javier who was just caught, or an empty hole,
 * does nothing (a double click must never count as hitting a teammate).
 * Qué hace un golpe según quién esté en el hueco. Un Javier recién pillado, o un hueco vacío,
 * no hace nada (un doble clic nunca debe contar como golpear a un compañero).
 *
 * @param {"javier" | "teammate" | "caught" | null} who
 * @returns {"catch" | "penalty" | "ignore"}
 */
export function hitResult(who) {
  if (who === "javier") return "catch";
  if (who === "teammate") return "penalty";
  return "ignore";
}

/** The player hit Javier in time. / El jugador ha pillado a Javier a tiempo. */
export function catchJavier(game) {
  if (game.over) return game;
  const combo = game.combo + 1;
  const bonus = Math.min(combo - 1, 5) * 2;
  return finish({
    ...game,
    combo,
    bestCombo: Math.max(game.bestCombo, combo),
    caught: game.caught + 1,
    brokenLevel: Math.max(0, game.brokenLevel - 1),
    score: game.score + POINTS_PER_CATCH + bonus,
  });
}

/** Javier pushed before being caught. / Javier ha hecho push antes de que lo pillaran. */
export function javierEscaped(game) {
  if (game.over) return game;
  return finish({
    ...game,
    combo: 0,
    escaped: game.escaped + 1,
    damage: Math.min(MAX_DAMAGE, game.damage + DAMAGE_PER_ESCAPE),
  });
}

/** The player hit a teammate by mistake. / El jugador ha golpeado a un compañero por error. */
export function hitTeammate(game) {
  if (game.over) return game;
  const brokenLevel = Math.min(MAX_GLITCH, game.brokenLevel + 1);
  return finish({
    ...game,
    combo: 0,
    testsHit: game.testsHit + 1,
    brokenLevel,
    maxBroken: Math.max(game.maxBroken, brokenLevel),
    score: Math.max(0, game.score + POINTS_PER_TEAMMATE),
    damage: Math.min(MAX_DAMAGE, game.damage + DAMAGE_PER_TEAMMATE),
  });
}

export function tick(game) {
  if (game.over) return game;
  return finish({ ...game, timeLeft: Math.max(0, game.timeLeft - 1) });
}

/** Final rank, from best to worst. / Rango final, de mejor a peor. */
export function rank(game) {
  if (game.damage >= MAX_DAMAGE) return "down";
  if (game.score >= 250) return "legend";
  if (game.score >= 150) return "senior";
  if (game.score >= 60) return "junior";
  return "intern";
}

// ----- Sharing and challenges / Compartir y retos -----

export const GAME_URL = "https://jbalaguersalas.github.io/The-last-Push-ByJavier/game/";

/** Link that challenges a friend to beat this score. / Enlace que reta a un amigo a superar esta nota. */
export function challengeUrl(score) {
  return `${GAME_URL}?beat=${score}`;
}

/** Text to share at the end of a game. / Texto para compartir al acabar una partida. */
export function shareText(game) {
  const url = challengeUrl(game.score);
  if (game.damage >= MAX_DAMAGE) {
    return `💀 Javier brought production down on me with ${game.escaped} pushes. Can you stop him? / Javier me tumbó producción con ${game.escaped} push. ¿Tú lo paras? ${url}`;
  }
  return `🎮 I stopped ${game.caught} of Javier's pushes and scored ${game.score} points (combo x${game.bestCombo}). Can you beat me? / He parado ${game.caught} push de Javier y he hecho ${game.score} puntos. ¿Me superas? ${url}`;
}

/** Reads ?beat=123 from the URL safely, or null. / Lee ?beat=123 de la URL de forma segura, o null. */
export function parseChallenge(search) {
  const value = new URLSearchParams(search).get("beat");
  return value === null || parseRecord(value) === 0 ? null : parseRecord(value);
}

/** Result of a challenge, or null if there was none. / Resultado de un reto, o null si no había. */
export function challengeResult(game, target) {
  if (target === null) return null;
  if (game.score > target) return "beaten";
  if (game.score === target) return "tie";
  return "lost";
}

/** Reads the saved record safely: anything strange counts as 0. / Lee el récord guardado de forma segura. */
export function parseRecord(raw) {
  if (!/^\d{1,6}$/.test(String(raw ?? ""))) return 0;
  const value = Number(raw);
  return value <= 100_000 ? value : 0;
}
