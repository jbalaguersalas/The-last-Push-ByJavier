// "I survived Javier" certificate, drawn on a <canvas> and downloaded as PNG.
// Certificado "Sobreviví a Javier", dibujado en un <canvas> y descargado como PNG.

import { NAME_MAX, certificateNumber, parseChoice, parseName, toSlug } from "./validation.js";
import { initLang } from "../shared/lang.js";
import {
  CERTIFICATE_POINTS,
  CERTIFICATE_SCORE_KEY,
  RECORD_KEY,
  parseRecord,
  pointsNeeded,
} from "../game/game-logic.js";
import { el, safeStorage } from "../shared/utils.js";

initLang();

const store = safeStorage(() => localStorage);
const certificateScore = parseRecord(store.get(CERTIFICATE_SCORE_KEY));
const unlocked = certificateScore >= CERTIFICATE_POINTS;
document.getElementById("locked").hidden = unlocked;
document.getElementById("certificate-content").hidden = !unlocked;
if (!unlocked) {
  showBestScoreHint();
  console.info("Javier would cheat too…"); // Browser-only joke, not real access control.
}

// Tells the player how close they are. / Dice al jugador cuánto le falta.
function showBestScoreHint() {
  const best = parseRecord(store.get(RECORD_KEY));
  if (best === 0) return;
  const hint = document.getElementById("lock-hint");
  hint.append(
    el("span", { lang: "en" }, `🎯 Your best: ${best} pts. ${pointsNeeded(best)} more to go.`),
    el("span", { lang: "es" }, `🎯 Tu mejor: ${best} pts. Te faltan ${pointsNeeded(best)}.`),
  );
  hint.hidden = false;
}

const SHARE_URL = "https://jbalaguersalas.github.io/The-last-Push-ByJavier/certificate/";

const TEXT = {
  es: {
    top: "CERTIFICADO OFICIAL DE SUPERVIVENCIA",
    title: "Sobreviví a Javier",
    intro: "Se certifica que",
    score: (points) => `con ${points} puntos`,
    anon: "Persona Anónima Muy Valiente",
    survived: "ha sobrevivido, con valor y sin perder la cordura, a:",
    feats: [
      "El Último Push del 31/12/2027",
      "Un git push --force un viernes a las 16:59",
      "2.847 líneas de !important",
      'Una code review de Javier ("LGTM, no lo he leído")',
      'El "pequeño fix de CSS" de Javier',
    ],
    merits: "Méritos: reconoce Comic Sans a 50 metros · sabe hacer git revert bajo presión · protege la rama main",
    date: "Fecha",
    id: "Nº de certificado",
    signatures: [
      { name: "Javier", role: "Causante del incidente" },
      { name: "Shema", role: "Fundador de The-last-Push-ByJavier" },
    ],
    stamp: ["SUPERVIVIENTE", "VERIFICADO", "★ 2026 ★"],
    note: "Válido en todos los equipos que han trabajado con un Javier. No válido en producción.",
    copied: "Enlace copiado. Descarga el PNG para adjuntarlo.",
    hint: "Perfecto para LinkedIn. Javier no saldrá etiquetado.",
    invalid: `Usa solo letras, números, espacios y . ' - (máx. ${NAME_MAX}).`,
  },
  en: {
    top: "OFFICIAL SURVIVAL CERTIFICATE",
    title: "I survived Javier",
    intro: "This is to certify that",
    score: (points) => `with ${points} points`,
    anon: "A Very Brave Anonymous Person",
    survived: "has survived, bravely and without losing their mind:",
    feats: [
      "The Last Push of 31/12/2027",
      "A git push --force on a Friday at 16:59",
      "2,847 lines of !important",
      'A code review from Javier ("LGTM, didn\'t read it")',
      'Javier\'s "small CSS fix"',
    ],
    merits: "Merits: spots Comic Sans from 50 metres · can git revert under pressure · protects the main branch",
    date: "Date",
    id: "Certificate no.",
    signatures: [
      { name: "Javier", role: "Caused the incident" },
      { name: "Shema", role: "Founder of The-last-Push-ByJavier" },
    ],
    stamp: ["SURVIVOR", "VERIFIED", "★ 2026 ★"],
    note: "Valid in every team that has worked with a Javier. Not valid in production.",
    copied: "Link copied. Download the PNG to attach it.",
    hint: "Perfect for LinkedIn. Javier will not be tagged.",
    invalid: `Use only letters, numbers, spaces and . ' - (max. ${NAME_MAX}).`,
  },
};

// ----- Drawing / Dibujo -----

const canvas = document.getElementById("cert");
const ctx = canvas.getContext("2d");
const W = canvas.width;
const H = canvas.height;

const COLORS = { ink: "#3b3226", navy: "#1d2a5c", red: "#b3261e", gold: "#c9a227", soft: "#5a4c38", faint: "#7a6a52" };
const IMPACT = "Impact, 'Arial Black', sans-serif";
const SERIF = "Georgia, serif";

function text(value, y, { size, weight = "400", family = SERIF, color = COLORS.ink, maxWidth = W - 320 }) {
  let fontSize = size;
  ctx.font = `${weight} ${fontSize}px ${family}`;
  while (ctx.measureText(value).width > maxWidth && fontSize > 20) {
    fontSize -= 2;
    ctx.font = `${weight} ${fontSize}px ${family}`;
  }
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.fillText(value, W / 2, y);
}

function line(x1, y1, x2, y2, color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function drawPaper() {
  const paper = ctx.createRadialGradient(W / 2, H / 2, 200, W / 2, H / 2, 1000);
  paper.addColorStop(0, "#fbf3df");
  paper.addColorStop(1, "#ead8b0");
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = COLORS.navy;
  ctx.lineWidth = 18;
  ctx.strokeRect(40, 40, W - 80, H - 80);
  ctx.strokeStyle = COLORS.gold;
  ctx.lineWidth = 4;
  ctx.strokeRect(70, 70, W - 140, H - 140);
  ctx.setLineDash([2, 10]);
  ctx.strokeRect(86, 86, W - 172, H - 172);
  ctx.setLineDash([]);

  ctx.font = "44px serif";
  ctx.textAlign = "center";
  for (const [x, y] of [
    [120, 140],
    [W - 120, 140],
    [120, H - 105],
    [W - 120, H - 105],
  ])
    ctx.fillText("🐛", x, y);
}

function drawSignature(x, y, { name, role }, messy) {
  ctx.strokeStyle = COLORS.navy;
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let i = 0; i <= 22; i++) {
    const wave = Math.sin(i * (messy ? 1.7 : 0.9)) * (messy ? 22 : 14);
    ctx.lineTo(x - 110 + i * 10, y - 30 - wave - (i % 4 === 0 ? 8 : 0));
  }
  ctx.stroke();
  line(x - 150, y, x + 150, y, COLORS.ink, 2);

  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = "center";
  ctx.font = `700 28px ${SERIF}`;
  ctx.fillText(name, x, y + 38);
  ctx.font = `italic 22px ${SERIF}`;
  ctx.fillText(role, x, y + 68);
}

function drawStamp(x, y, [big, small, year]) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(0.9, 0.9);
  ctx.rotate(-0.22);
  ctx.globalAlpha = 0.85;
  ctx.strokeStyle = COLORS.red;
  ctx.fillStyle = COLORS.red;
  for (const [radius, width] of [
    [110, 6],
    [96, 2],
  ]) {
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.textAlign = "center";
  ctx.font = "48px serif";
  ctx.fillText("💀", 0, -52);
  ctx.font = `900 30px ${IMPACT}`;
  ctx.fillText(big, 0, -18);
  ctx.font = `900 26px ${IMPACT}`;
  ctx.fillText(small, 0, 18);
  ctx.font = `700 22px ${SERIF}`;
  ctx.fillText(year, 0, 52);
  ctx.restore();
}

function drawCertificate({ name, feat, lang, score }) {
  const t = TEXT[lang];
  const holder = name || t.anon;
  const date = new Date().toLocaleDateString(lang === "es" ? "es-ES" : "en-GB");

  drawPaper();
  text(t.top, 170, { size: 30, weight: "700", color: COLORS.navy });
  text(t.title, 285, { size: 104, weight: "900", family: IMPACT, color: COLORS.red, maxWidth: W - 300 });
  text(t.intro, 365, { size: 34, weight: "italic" });
  text(holder, 465, { size: 84, weight: "700", color: COLORS.navy, maxWidth: W - 360 });
  line(W / 2 - 420, 490, W / 2 + 420, 490, COLORS.gold, 3);
  text(`${t.survived} ${t.score(score)}`, 560, { size: 34 });
  text(`“${t.feats[feat]}”`, 630, { size: 48, weight: "700", color: COLORS.red });
  text(t.merits, 690, { size: 24, color: COLORS.soft });
  text(`${t.date}: ${date}   ·   ${t.id} ${certificateNumber(holder)}`, 745, { size: 26 });

  drawSignature(380, 900, t.signatures[0], true);
  drawSignature(W - 380, 900, t.signatures[1], false);
  drawStamp(W / 2, 868, t.stamp);

  text(t.note, H - 128, { size: 20, weight: "italic", color: COLORS.faint });
  text("github.com/jbalaguersalas/The-last-Push-ByJavier · © 2026 Shema", H - 102, {
    size: 18,
    family: "Consolas, monospace",
    color: COLORS.faint,
  });
}

// ----- Form / Formulario -----

const form = {
  name: document.getElementById("name"),
  feat: document.getElementById("feat"),
  hint: document.getElementById("hint"),
};
let current = { name: "", feat: 0, lang: document.documentElement.dataset.lang, score: certificateScore };

function readForm() {
  const lang = document.documentElement.dataset.lang;
  const featOptions = TEXT[lang].feats.map((_, i) => String(i));
  const feat = Number(parseChoice(form.feat.value, featOptions));
  const name = parseName(form.name.value);

  form.name.setAttribute("aria-invalid", String(name === null));
  form.hint.textContent = name === null ? TEXT[lang].invalid : TEXT[lang].hint;
  form.hint.classList.toggle("error", name === null);
  if (name !== null) current = { name, feat, lang, score: certificateScore };
  else current = { ...current, feat, lang, score: certificateScore };
}

function update() {
  readForm();
  drawCertificate(current);
  canvas.setAttribute(
    "aria-label",
    `${TEXT[current.lang].title} ${current.lang === "es" ? "para" : "for"} ${current.name || TEXT[current.lang].anon}: ${TEXT[current.lang].feats[current.feat]}`,
  );
  form.feat.querySelectorAll("option").forEach((option, index) => {
    option.textContent = TEXT[current.lang].feats[index];
  });
  preparePng();
}

function fileName() {
  return `i-survived-javier-${toSlug(current.name) || "anonymous"}.png`;
}

function download() {
  const link = document.createElement("a");
  link.download = fileName();
  link.href = canvas.toDataURL("image/png");
  link.click();
}

// The PNG is prepared after every change, so Share can call navigator.share() right
// after the click (Safari cancels the share if the click is followed by slow work).
// El PNG se prepara tras cada cambio, así Compartir llama a navigator.share() justo
// después del clic (Safari cancela si al clic le sigue trabajo lento).
let pngFile = null;
let prepareTimer = null;

function preparePng() {
  clearTimeout(prepareTimer);
  prepareTimer = setTimeout(() => {
    canvas.toBlob((blob) => {
      pngFile = blob ? new File([blob], fileName(), { type: "image/png" }) : null;
    }, "image/png");
  }, 300);
}

async function share() {
  try {
    if (pngFile && navigator.canShare?.({ files: [pngFile] })) {
      await navigator.share({ files: [pngFile], title: TEXT[current.lang].title, text: SHARE_URL });
      return;
    }
    await navigator.clipboard.writeText(SHARE_URL);
    form.hint.textContent = TEXT[current.lang].copied;
  } catch (error) {
    // The user closed the share sheet: nothing went wrong. / El usuario cerró el menú: no es un error.
    if (error?.name !== "AbortError") form.hint.textContent = SHARE_URL;
  }
}

for (const input of [form.name, form.feat]) input.addEventListener("input", update);
document.addEventListener("langchange", update);
document.getElementById("form").addEventListener("submit", (event) => event.preventDefault());
document.getElementById("download").addEventListener("click", download);
document.getElementById("share").addEventListener("click", share);

document.fonts.ready.then(update);
update();
