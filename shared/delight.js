// Small jokes shared by every page: Friday detector, "come back" tab title and a DevTools message.
// Pequeños chistes para todas las páginas: detector de viernes, título "vuelve" y mensaje en DevTools.

/**
 * What the Friday detector says for a given date. Pure, so it can be tested.
 * Lo que dice el detector de viernes para una fecha. Pura, para poder testearla.
 * @returns {{ en: string, es: string, alarm: boolean }}
 */
export function fridayStatus(date = new Date()) {
  const day = date.getDay(); // 0 Sunday … 5 Friday
  const minutes = date.getHours() * 60 + date.getMinutes();
  if (day === 5 && minutes === 17 * 60 + 59) {
    return { en: "It's 17:59 on a Friday. It's time.", es: "Viernes, 17:59. Ha llegado la hora.", alarm: true };
  }
  if (day === 5 && minutes >= 15 * 60) {
    return {
      en: "⚠️ It's actually Friday afternoon. Step away from the keyboard.",
      es: "⚠️ Es viernes por la tarde de verdad. Aléjate del teclado.",
      alarm: true,
    };
  }
  if (day === 5) return { en: "Friday. Javier is warming up.", es: "Viernes. Javier está calentando.", alarm: false };
  const days = (5 - day + 7) % 7;
  return {
    en: `Next Friday deploy in ${days} ${days === 1 ? "day" : "days"}.`,
    es: `Próximo deploy de viernes en ${days} ${days === 1 ? "día" : "días"}.`,
    alarm: false,
  };
}

/** Changes the tab title while the visitor is away. / Cambia el título de la pestaña mientras no miras. */
export function comeBackTitle(message = "💀 Come back… Javier is pushing / Vuelve… Javier está haciendo push") {
  const original = document.title;
  document.addEventListener("visibilitychange", () => {
    document.title = document.hidden ? message : original;
  });
}

/** A message for curious developers who open DevTools. / Un mensaje para quien abre DevTools. */
export function devtoolsHello() {
  // console.log (not error), so the Javierómetro still scores 0%. / log y no error: el Javierómetro sigue en 0 %.
  console.log(
    "%c💀 You opened DevTools. Javier opens them in production.\n%cAbriste DevTools. Javier los abre en producción. → https://github.com/jbalaguersalas/The-last-Push-ByJavier",
    "font: 700 16px system-ui; color: #ffd60a",
    "font: 13px system-ui; color: #aeb4c6",
  );
}
