// "Meanwhile, Javier...": status line + his phone (𝕏, À Punt Motor, Slack).
// "Mientras tanto, Javier...": línea de estado + su móvil (𝕏, À Punt Motor, Slack).
import { RACE_EVENTS, SLACK, STATUS, TWEETS } from "./content.js";
import { $, el, formatNumber, pick, rand } from "../../shared/utils.js";
import { t } from "../../shared/lang.js";

const TICK_MS = 3000;
const LAPS = 10;

const ui = {
  status: $("#jv-now"),
  phone: $("#jv-phone"),
  screen: $("#jv-screen"),
  spy: $("#jv-spy"),
  close: $("#jv-phone-close"),
  unread: $("#jv-unread"),
  clock: $("#jv-clock"),
  tabs: [...document.querySelectorAll("#jv-phone [role=tab]")],
};

const state = { tab: "x", lap: 0, events: [], unread: 47, feedOffset: 0 };

const card = (className, ...children) => el("div", { class: className }, ...children);
const muted = (text) => el("span", { class: "jv-muted" }, text);
const statusText = (disaster) =>
  `👀 ${t({ en: "Javier now", es: "Javier ahora" })}: ${t(pick(disaster ? STATUS.disaster : STATUS.calm))}`;

// ----- Views / Vistas -----

function tweetCard(tweet, isNew) {
  return card(
    isNew ? "jv-card new" : "jv-card",
    el("span", { class: "jv-who" }, el("b", {}, tweet.who), ` ${tweet.at}`),
    el("br"),
    t(tweet),
    el(
      "span",
      { class: "jv-meta" },
      `♡ ${formatNumber(tweet.likes)} · 🔁 ${formatNumber(Math.floor(tweet.likes / 3))}`,
    ),
  );
}

function feedView(disaster) {
  const feed = disaster ? [...TWEETS.disaster, ...TWEETS.calm] : TWEETS.calm;
  const start = state.feedOffset % feed.length;
  return [...feed.slice(start), ...feed.slice(0, start)].slice(0, 5).map((tweet, i) => tweetCard(tweet, i === 0));
}

// À Punt Motor, live: a drift race with a car that drifts across. / À Punt Motor en directo: una carrera de derrapes.
function raceView() {
  const header = el(
    "div",
    { class: "jv-score jv-race" },
    el("span", { class: "jv-live" }, `● À PUNT MOTOR · ${t({ en: "LIVE", es: "EN DIRECTE" })}`),
    el(
      "span",
      { class: "jv-track", "aria-hidden": "true" },
      el("img", { class: "jv-car", src: "../assets/emoji/race-car.webp", alt: "", width: "48", height: "48" }),
    ),
    el("span", { class: "jv-goals" }, `${t({ en: "Lap", es: "Vuelta" })} ${state.lap}/${LAPS}`),
    el("span", { class: "jv-teams" }, el("span", {}, "Circuit Ricardo Tormo"), el("span", {}, "Cheste")),
  );
  const events = [...state.events].reverse().map((event) => card("jv-card", t(event)));
  return [
    header,
    ...(events.length
      ? events
      : [muted(t({ en: "Engines on. Javier stops working.", es: "Motores en marcha. Javier deja de trabajar." }))]),
  ];
}

function slackView() {
  return [
    muted(t({ en: "🔕 Notifications muted until Monday", es: "🔕 Notificaciones silenciadas hasta el lunes" })),
    ...SLACK.map((msg) => card("jv-card", el("span", { class: "jv-who" }, el("b", {}, msg.who)), el("br"), t(msg))),
    muted(t({ en: "Seen: never", es: "Visto: nunca" })),
  ];
}

const VIEWS = { x: feedView, race: raceView, slack: slackView };
// Slack never changes: redrawing it would only reset the scroll. / Slack no cambia: redibujarlo solo reinicia el scroll.
const LIVE_TABS = new Set(["x", "race"]);

// ----- Rendering / Dibujo -----

function renderTabs() {
  ui.phone.dataset.tab = state.tab;
  for (const tab of ui.tabs) {
    const selected = tab.dataset.tab === state.tab;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    if (selected) ui.screen.setAttribute("aria-labelledby", tab.id);
  }
}

function renderScreen(disaster) {
  ui.screen.replaceChildren(...VIEWS[state.tab](disaster));
}

function renderUnread() {
  ui.unread.textContent = state.unread > 999 ? "999+" : String(state.unread);
}

// ----- State / Estado -----

function advanceRace() {
  state.lap = Math.min(LAPS, state.lap + 1);
  const next = RACE_EVENTS[state.events.length];
  if (next && state.lap >= next.lap) state.events.push(next);
  if (state.lap === LAPS && Math.random() < 0.3) Object.assign(state, { lap: 0, events: [] });
}

/** @param {() => boolean} isDisaster */
export function initPhone(isDisaster) {
  const isOpen = () => !ui.phone.hidden;

  function tick() {
    const disaster = isDisaster();
    ui.status.replaceChildren(statusText(disaster));
    advanceRace();
    state.unread += disaster ? rand(5, 40) : rand(0, 2);
    state.feedOffset += 1;
    ui.clock.textContent = new Date().toTimeString().slice(0, 5);
    renderUnread();
    if (isOpen() && LIVE_TABS.has(state.tab)) renderScreen(disaster);
  }

  function selectTab(name, { focus = false } = {}) {
    state.tab = name;
    renderTabs();
    renderScreen(isDisaster());
    if (focus) ui.tabs.find((tab) => tab.dataset.tab === name).focus();
  }

  function toggle(open = !isOpen()) {
    ui.phone.hidden = !open;
    ui.spy.setAttribute("aria-expanded", String(open));
    if (open) {
      renderTabs();
      renderScreen(isDisaster());
      ui.tabs.find((tab) => tab.dataset.tab === state.tab).focus();
    } else {
      ui.spy.focus();
    }
  }

  // Tabs keyboard pattern: arrows move, Home/End jump. / Patrón de pestañas: flechas mueven, Inicio/Fin saltan.
  function onTabKey(event) {
    const index = ui.tabs.findIndex((tab) => tab.dataset.tab === state.tab);
    const moves = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: ui.tabs.length - 1 };
    if (!(event.key in moves)) return;
    event.preventDefault();
    const next = (moves[event.key] + ui.tabs.length) % ui.tabs.length;
    selectTab(ui.tabs[next].dataset.tab, { focus: true });
  }

  ui.spy.addEventListener("click", () => toggle());
  ui.close.addEventListener("click", () => toggle(false));
  ui.phone.addEventListener("keydown", (event) => {
    if (event.key === "Escape") toggle(false);
  });
  for (const tab of ui.tabs) {
    tab.addEventListener("click", () => selectTab(tab.dataset.tab));
    tab.addEventListener("keydown", onTabKey);
  }
  document.addEventListener("langchange", () => isOpen() && renderScreen(isDisaster()));

  renderTabs();
  tick();
  setInterval(tick, TICK_MS);

  // Redraw only, without advancing the race. / Solo redibuja, sin adelantar la carrera.
  return {
    refresh() {
      ui.status.replaceChildren(statusText(isDisaster()));
      if (isOpen()) renderScreen(isDisaster());
    },
  };
}
