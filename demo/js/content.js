// All the jokes live here, separated from the logic.
// Todos los chistes viven aquí, separados de la lógica.

export const POPUPS = [
  "javier.css has stopped responding.\njavier.css ha dejado de responder.",
  "Segmentation fault (core dumped)",
  "undefined is not a function",
  "!important !important !important",
  "Are you sure you want to delete production?\n¿Seguro que quieres borrar producción?\nJavier: yes",
  "Merge conflict in: EVERYTHING",
  "node_modules is now 2.3 GB",
  "CSS has left the chat.\nEl CSS ha abandonado el chat.",
  "It works on my machine.\nEn mi máquina funciona.",
  "Error 418: I'm a teapot (and Javier)",
  "Your tests have been deleted.\nTus tests han sido borrados.",
  "Friday 17:59 detected.\nViernes 17:59 detectado. Deploying…",
];

export const CONSOLE_LINES = [
  "Uncaught TypeError: Cannot read properties of javier",
  "WARN  flexbox replaced with <table>",
  "ERROR 47 commits not found",
  "Uncaught RangeError: Maximum !important exceeded",
  "WARN  font-family: Comic Sans MS everywhere",
  "ERROR CI disabled by javier",
  "FATAL git reset --hard HEAD~47",
  "WARN  z-index: 999999999999",
  "ERROR 500 Internal Server Error",
  "ERROR color: hsl(NaN, javier%, 💀)",
];

export const GLITCH_CHARS = ["█", "▓", "▒", "░", "#", "@", "$", "%", "&", "!", "¿", "?", "☠", "Ж", "∑", "¥"];

export const POPUP_COLORS = ["#ff00ff", "#00ffff", "#ffff00", "#ff3b30", "#00ff00", "#ff8800"];

export const RAIN = ["💀", "🐛", "🔥", "☠️", "🪲", "💥", "🦠", "!important"];

export const STORY = [
  { at: 1500, text: "CI disabled. / CI desactivada." },
  { at: 3500, text: "git reset --hard HEAD~47" },
  { at: 5500, text: "47 commits lost. / 47 commits perdidos." },
];

// ----- Javier's phone / El móvil de Javier -----

export const STATUS = {
  calm: [
    { en: "🏎️ Watching drift videos", es: "🏎️ Viendo vídeos de derrapes" },
    { en: "📺 Watching À Punt Motor", es: "📺 Viendo À Punt Motor" },
    { en: "🔍 Searching 'used Lamborghini cheap'", es: "🔍 Buscando 'Lamborghini segunda mano barato'" },
    { en: "☕ 4th coffee break", es: "☕ 4.º descanso para café" },
    { en: "📱 Liking car memes", es: "📱 Dando like a memes de coches" },
    { en: "🔕 Slack on mute", es: "🔕 Slack silenciado" },
  ],
  disaster: [
    { en: "🏎️ Watching a Lambo drift (production is on fire)", es: "🏎️ Viendo derrapar un Lambo (producción arde)" },
    { en: '🐦 Posting "just shipped 🚀"', es: '🐦 Publicando "recién desplegado 🚀"' },
    { en: "🔕 47 unread messages. Ignoring.", es: "🔕 47 sin leer. Ignorando." },
    { en: "📺 À Punt Motor at full volume. Hasn't noticed.", es: "📺 À Punt Motor a todo volumen. No se ha enterado." },
  ],
};

const JAVIER = { who: "Javier 🏎️", at: "@javier_drift" };

// Javier's 𝕏 timeline: cars, drifts and Lambos. / El 𝕏 de Javier: coches, derrapes y Lambos.
export const TWEETS = {
  calm: [
    {
      ...JAVIER,
      likes: 3,
      en: "Pushed to main and went to watch drifts. Multitasking 😎",
      es: "Push a main y a ver derrapes. Multitarea 😎",
    },
    {
      who: "Lambo Spotter",
      at: "@lambospotter",
      likes: 48211,
      en: "🟡 Lamborghini Huracán STO spotted in Valencia. V10 sound at 7am.",
      es: "🟡 Lamborghini Huracán STO visto en València. Sonido V10 a las 7 de la mañana.",
    },
    {
      ...JAVIER,
      likes: 1,
      en: "Saving for a Lambo. 2,847 years to go. Tests can wait.",
      es: "Ahorrando para un Lambo. Me faltan 2.847 años. Los tests pueden esperar.",
    },
    {
      who: "Drift Kings",
      at: "@driftkings",
      likes: 120340,
      en: "Full sideways at 140 km/h, one hand on the wheel 🔥 #drift",
      es: "Cruzado entero a 140 km/h con una mano en el volante 🔥 #drift",
    },
    {
      who: "À Punt Motor",
      at: "@apuntmedia",
      likes: 3210,
      en: "📺 Tonight on À Punt: Cheste circuit, drifts and engines. Don't miss it!",
      es: "📺 Esta noche en À Punt: circuito de Cheste, derrapes y motores. ¡No te lo pierdas!",
    },
    {
      ...JAVIER,
      likes: 0,
      en: "My code is like my drifts: nobody knows how, but it ends up sideways.",
      es: "Mi código es como mis derrapes: nadie sabe cómo, pero acaba de lado.",
    },
  ],
  disaster: [
    {
      ...JAVIER,
      likes: 0,
      en: "Why does everyone say the website is down? I'm watching À Punt Motor 🤷",
      es: "¿Por qué dice todo el mundo que la web está caída? Estoy viendo À Punt Motor 🤷",
    },
    {
      who: "Clean Project™",
      at: "@cleanproject",
      likes: 9999,
      en: "We are aware of the issue. The developer is watching a Lamborghini drift.",
      es: "Somos conscientes del problema. El desarrollador está viendo derrapar un Lamborghini.",
    },
  ],
};

export const SLACK = [
  { who: "Laura (Tech Lead)", en: "Javier, did you push to main?", es: "Javier, ¿has hecho push a main?" },
  { who: "Carlos (QA)", en: "Why is everything in Comic Sans?", es: "¿Por qué está todo en Comic Sans?" },
  {
    who: "Ana (Product)",
    en: 'The "Buy" button is running away from the clients.',
    es: 'El botón "Comprar" huye de los clientes.',
  },
  { who: "Laura (Tech Lead)", en: "JAVIER. TURN OFF À PUNT. CALL ME.", es: "JAVIER. APAGA À PUNT. LLÁMAME." },
  {
    who: "CEO",
    en: "Who is Javier? And why is he expensing a Lambo?",
    es: "¿Quién es Javier? ¿Y por qué pasa un Lambo como gasto?",
  },
];

// À Punt Motor, live: a drift championship. / À Punt Motor en directo: un campeonato de derrapes.
export const RACE_EVENTS = [
  { lap: 2, en: "🏎️ Lap 2: the yellow Lambo takes the lead", es: "🏎️ Vuelta 2: el Lambo amarillo se pone primero" },
  {
    lap: 4,
    en: "💨 Lap 4: 90° drift in the Cheste hairpin",
    es: "💨 Vuelta 4: derrape de 90° en la horquilla de Cheste",
  },
  { lap: 6, en: "🔥 Lap 6: tyres on fire. Javier claps.", es: "🔥 Vuelta 6: neumáticos ardiendo. Javier aplaude." },
  {
    lap: 8,
    en: "🟥 Lap 8: red flag. Production Server crashed into the wall.",
    es: "🟥 Vuelta 8: bandera roja. El Servidor de Producción se ha estrellado.",
  },
  {
    lap: 10,
    en: '🏁 Lap 10: Lambo wins. Javier: "best Friday ever"',
    es: '🏁 Vuelta 10: gana el Lambo. Javier: "el mejor viernes"',
  },
];
