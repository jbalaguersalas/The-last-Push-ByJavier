import { comeBackTitle, devtoolsHello, fridayStatus } from "./shared/delight.js";
import { initLang, t } from "./shared/lang.js";
import { pick } from "./shared/utils.js";

initLang();
comeBackTitle();
devtoolsHello();

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ----- Bookmarklet / Marcador -----
// It needs a javascript: URL, which the CSP blocks inline in the HTML. It is set here and is never
// run on this page: clicking it here only shows a hint.
// Necesita una URL javascript:, que la CSP no permite en el HTML. Se pone aquí y nunca se ejecuta
// en esta página: al pulsarlo aquí solo sale un aviso.

const CSS_URL = "https://cdn.jsdelivr.net/gh/jbalaguersalas/The-last-Push-ByJavier@main/javier.css";
const BOOKMARK_SCHEME = ["java", "script:"].join(""); // a bookmarklet is only text here / aquí es solo texto
const BOOKMARKLET = `${BOOKMARK_SCHEME}(()=>{const l=document.createElement('link');l.rel='stylesheet';l.href='${CSS_URL}';document.head.appendChild(l)})()`;

const link = document.getElementById("bookmarklet");
link.setAttribute("href", BOOKMARKLET);
link.addEventListener("click", (event) => {
  event.preventDefault();
  link.textContent = t({ en: "↗ Drag me to your bookmarks", es: "↗ Arrástrame a tus marcadores" });
});

// ----- Hero video / Vídeo de portada -----
// With reduced motion it stays still on the poster. / Con movimiento reducido se queda en la imagen fija.

if (!calm)
  document
    .getElementById("hero-video")
    .play()
    .catch(() => {});

// ----- Friday detector in the eyebrow / Detector de viernes en la cabecera -----

const eyebrow = document.getElementById("eyebrow");
function showFriday() {
  const status = fridayStatus();
  eyebrow.title = t(status);
  eyebrow.classList.toggle("alarm", status.alarm);
}
showFriday();
document.addEventListener("langchange", showFriday);

const fridayNote = document.createElement("p");
fridayNote.className = "friday-note";
fridayNote.setAttribute("aria-live", "polite");
eyebrow.after(fridayNote);
const renderFriday = () => (fridayNote.textContent = t(fridayStatus()));
renderFriday();
document.addEventListener("langchange", renderFriday);

// ----- Live status board / Marcador en directo -----

const QUOTES = [
  { en: "“It works on my machine.”", es: "“En mi máquina funciona.”" },
  { en: "“It's just a small CSS fix.”", es: "“Es solo un pequeño fix de CSS.”" },
  {
    en: "“Tests are for people who don't trust their code.”",
    es: "“Los tests son para quien no confía en su código.”",
  },
  { en: "“It's a cache problem.”", es: "“Es un problema de caché.”" },
  { en: "“Who touched my code?”", es: "“¿Quién me ha tocado el código?”" },
  { en: "“I'll fix it in the next commit.”", es: "“Lo arreglo en el siguiente commit.”" },
  { en: "“Friday is the best day to deploy.”", es: "“El viernes es el mejor día para desplegar.”" },
  { en: "“LGTM 👍” (didn't read it)", es: "“LGTM 👍” (no lo leyó)" },
  { en: "“5 minutes.” (1 sprint)", es: "“5 minutos.” (1 sprint)" },
];

const pushes = document.getElementById("pushes-today");
const quote = document.getElementById("javier-quote");

// Pushes "today": grows with the hour, so it is always believable. / Crece con la hora del día.
const now = new Date();
let count = 3 + now.getHours() * 4 + Math.floor(now.getMinutes() / 15);
pushes.textContent = count;

if (!calm) {
  setInterval(() => {
    count += 1;
    pushes.textContent = count;
    pushes.classList.remove("bump");
    void pushes.offsetWidth; // restart the animation / reinicia la animación
    pushes.classList.add("bump");
  }, 4200);
}

let current = QUOTES[0];
const renderQuote = () => (quote.textContent = t(current));
renderQuote();
document.addEventListener("langchange", renderQuote);
setInterval(() => {
  let next = pick(QUOTES);
  while (next === current) next = pick(QUOTES);
  current = next;
  renderQuote();
}, 3600);

// ----- Easter eggs: type "javier" or "push" / Escribe "javier" o "push" -----

let typed = "";
let busy = false;

function toast(text) {
  const note = Object.assign(document.createElement("p"), { className: "toast", textContent: text });
  note.setAttribute("role", "status");
  document.body.append(note);
  setTimeout(() => note.remove(), 3200);
}

function javierize(ms) {
  busy = true;
  const css = document.head.appendChild(
    Object.assign(document.createElement("link"), { rel: "stylesheet", href: "javier.css" }),
  );
  setTimeout(() => {
    css.remove();
    busy = false;
  }, ms);
}

document.addEventListener("keydown", (event) => {
  if (busy || event.target.closest?.("input, textarea, select")) return;
  typed = (typed + event.key.toLowerCase()).slice(-6);
  if (typed.endsWith("javier")) {
    toast(t({ en: "💀 You summoned Javier.", es: "💀 Has invocado a Javier." }));
    javierize(4000);
  } else if (typed.endsWith("push")) {
    typed = "";
    toast(
      t({
        en: "⛔ Rejected: branch protection is on. Javier is furious.",
        es: "⛔ Rechazado: la rama está protegida. Javier está furioso.",
      }),
    );
  }
});
