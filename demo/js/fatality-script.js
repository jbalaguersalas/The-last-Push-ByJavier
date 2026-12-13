// The Fatality-push script: pure data, so it can be tested. Times in ms from the start.
// El guion del Fatality-push: datos puros, así se puede testear. Tiempos en ms desde el inicio.
//
// Effects / Efectos:
//   terminal  · the fake terminal opens / se abre la terminal falsa
//   watching  · eyes appear: someone is watching / aparecen ojos: alguien te mira
//   infect    · the website breaks and spiders crawl / la web se rompe y salen arañas
//   trapped   · the Cancel button appears and multiplies / aparece Cancelar y se multiplica
//   collapse  · the website falls apart / la web se cae a trozos
//   jumpscare · Javier's face fills the screen / la cara de Javier llena la pantalla
//   countdown · slow shake / temblor lento
//   fatality  · black screen, FATALITY / pantalla negra, FATALITY
//   reveal    · "just kidding" and restore / "era broma" y restaurar

export const FATALITY_EFFECTS = [
  "terminal",
  "watching",
  "infect",
  "trapped",
  "collapse",
  "jumpscare",
  "countdown",
  "fatality",
  "reveal",
];

// Animated emoji for each effect (assets/emoji/, Noto Animated Emoji, CC BY 4.0). `text` is for reduced motion.
// Emoji animado de cada efecto. `text` es para movimiento reducido.
export const EFFECT_EMOJI = {
  terminal: { name: "eye", text: "👁️" },
  watching: { name: "eyes", text: "👀" },
  infect: { name: "spider", text: "🕷️" },
  trapped: { name: "ghost", text: "👻" },
  collapse: { name: "blood", text: "🩸" },
  jumpscare: { name: "ogre-big", text: "👹" },
  countdown: { name: "scream", text: "😱" },
  fatality: { name: "skull-big", text: "💀" },
  reveal: { name: "cool", text: "😎" },
};

export const FATALITY_SCRIPT = [
  { at: 0, effect: "terminal", en: "javier@prod:~$ git push --fatality", es: "javier@prod:~$ git push --fatality" },
  {
    at: 1000,
    effect: "terminal",
    en: "Bypassing branch protection… 100%",
    es: "Saltándose la protección de la rama… 100 %",
  },
  {
    at: 2000,
    effect: "watching",
    en: "Connected from 127.0.0.1 (Javier's house). He can see you.",
    es: "Conectado desde 127.0.0.1 (casa de Javier). Te está viendo.",
  },
  {
    at: 3300,
    effect: "watching",
    en: "Deleting tests… 2,847 deleted. Nobody will notice.",
    es: "Borrando tests… 2.847 borrados. Nadie se dará cuenta.",
  },
  {
    at: 4600,
    effect: "infect",
    en: "Injecting !important into 4,382 rules…",
    es: "Inyectando !important en 4.382 reglas…",
  },
  {
    at: 6000,
    effect: "infect",
    en: "Uploading node_modules to production (2.3 GB)… something is crawling in there.",
    es: "Subiendo node_modules a producción (2,3 GB)… algo se arrastra ahí dentro.",
  },
  {
    at: 7400,
    effect: "trapped",
    en: "⚠️ Something is wrong. Press Cancel. (Go on.)",
    es: "⚠️ Algo va mal. Pulsa Cancelar. (Venga.)",
  },
  {
    at: 10200,
    effect: "collapse",
    en: "git revert: permission denied. Javier owns main now.",
    es: "git revert: permiso denegado. Ahora main es de Javier.",
  },
  {
    at: 12200,
    effect: "jumpscare",
    en: "HE'S HERE.",
    es: "YA ESTÁ AQUÍ.",
  },
  {
    at: 13600,
    effect: "countdown",
    en: "Production self-destruct in 3… 2… 1…",
    es: "Autodestrucción de producción en 3… 2… 1…",
  },
  {
    at: 16600,
    effect: "fatality",
    en: "FATALITY · Javier wins. Flawless deploy.",
    es: "FATALITY · Javier gana. Despliegue impecable.",
  },
  {
    at: 20000,
    effect: "reveal",
    en: "🧯 Just kidding: nothing happened. No server was harmed.",
    es: "🧯 Era broma: no ha pasado nada. Ningún servidor ha sufrido daños.",
  },
];

// What Cancel says while you are trapped. / Lo que dice Cancelar mientras estás atrapado.
export const TAUNTS = [
  { en: "Cancel (really)", es: "Cancelar (de verdad)" },
  { en: "Cancel (final)", es: "Cancelar (final)" },
  { en: "Cancel (final_final)", es: "Cancelar (final_final)" },
  { en: "Cancel (please)", es: "Cancelar (porfa)" },
  { en: "Cancel (he can hear you)", es: "Cancelar (te está oyendo)" },
  { en: "Cancel (Javier said no)", es: "Cancelar (Javier dice que no)" },
];

// Fake error windows that pile up. / Ventanas de error falsas que se acumulan.
export const ERROR_MESSAGES = [
  { en: "Merge conflict in: EVERYTHING", es: "Conflicto de merge en: TODO" },
  { en: "Segmentation fault (core dumped)", es: "Violación de segmento (core volcado)" },
  { en: "Database deleted. Undo?", es: "Base de datos borrada. ¿Deshacer?" },
  { en: "403: you are not Javier", es: "403: no eres Javier" },
  { en: "Backup not found. Never was.", es: "Copia no encontrada. Nunca la hubo." },
  { en: "CPU at 666%", es: "CPU al 666 %" },
  { en: "He is behind you.", es: "Está detrás de ti." },
  { en: "Production: ☠️ critical", es: "Producción: ☠️ crítico" },
];

// Classic internet memes, recreated with CSS (no copyrighted images). `at` = ms from the start.
// Memes clásicos de internet, recreados con CSS (sin imágenes con derechos). `at` = ms desde el inicio.
//   hitmarker  · the "X" from shooter videos / la "X" de los vídeos de shooters
//   mlg        · "+100", "WOMBO COMBO", "OH BABY A TRIPLE" / el texto de los montajes MLG
//   achievement· "Achievement unlocked" toast / el aviso de logro desbloqueado
//   dealwithit · pixel sunglasses dropping onto the title / gafas de píxeles cayendo
//   subscribe  · the red "SUBSCRIBE" button with a bell / el botón rojo de suscribirse
//   wasted     · grey screen + "WASTED" / pantalla gris + "WASTED"
//   continued  · sepia freeze + "To be continued" arrow / congelado sepia + flecha
//   credits    · "Directed by Javier" / "Dirigido por Javier"
export const MEMES = [
  { at: 2600, kind: "hitmarker" },
  { at: 3000, kind: "mlg", en: "+100", es: "+100" },
  { at: 3500, kind: "hitmarker" },
  { at: 4300, kind: "achievement", en: "Achievement unlocked: Pushed to main", es: "Logro desbloqueado: push a main" },
  { at: 5200, kind: "mlg", en: "WOMBO COMBO", es: "WOMBO COMBO" },
  { at: 5600, kind: "hitmarker" },
  { at: 6200, kind: "dealwithit" },
  { at: 7000, kind: "mlg", en: "OH BABY A TRIPLE", es: "OH BABY A TRIPLE" },
  { at: 8000, kind: "subscribe" },
  { at: 9200, kind: "achievement", en: "Achievement unlocked: 0 tests", es: "Logro desbloqueado: 0 tests" },
  { at: 9700, kind: "hitmarker" },
  { at: 10400, kind: "wasted", en: "WASTED", es: "WASTED" },
  { at: 15000, kind: "continued", en: "To be continued", es: "Continuará" },
  { at: 18200, kind: "credits", en: "Directed by JAVIER", es: "Dirigido por JAVIER" },
];

export const MEME_KINDS = [
  "hitmarker",
  "mlg",
  "achievement",
  "dealwithit",
  "subscribe",
  "wasted",
  "continued",
  "credits",
];

export const MAX_CANCEL_BUTTONS = 16;

/** How many Cancel buttons there are after a click: they double, up to a maximum. / Cuántos hay tras un clic. */
export const nextCancelCount = (count) => Math.min(MAX_CANCEL_BUTTONS, Math.max(1, count) * 2);
