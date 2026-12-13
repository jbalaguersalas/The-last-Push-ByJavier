// Fills every [data-support] block with the donation buttons.
// Rellena cada bloque [data-support] con los botones de donación.
import { TIERS, kofiUrl } from "./support.js";
import { el } from "./utils.js";

const url = kofiUrl();

for (const block of document.querySelectorAll("[data-support]")) {
  const tiers = el(
    "ul",
    { class: "support-tiers" },
    ...TIERS.map((tier) =>
      el(
        "li",
        {},
        el("span", { class: "support-emoji", "aria-hidden": "true" }, tier.emoji),
        el("b", {}, el("span", { lang: "en" }, tier.en), el("span", { lang: "es" }, tier.es), ` · ${tier.amount} €`),
        el("small", { lang: "en" }, tier.note.en),
        el("small", { lang: "es" }, tier.note.es),
      ),
    ),
  );

  const action = url
    ? el(
        "a",
        { class: "btn", href: url, target: "_blank", rel: "noopener noreferrer" },
        "☕ ",
        el("span", { lang: "en" }, "Support on Ko-fi"),
        el("span", { lang: "es" }, "Apoya en Ko-fi"),
      )
    : el(
        "p",
        { class: "support-soon" },
        "🚧 Donations open soon. Meanwhile, the best support is a ⭐ on GitHub. / Las donaciones abren pronto. Mientras tanto, el mejor apoyo es una ⭐ en GitHub.",
      );

  const star = el(
    "a",
    {
      class: "btn secondary",
      href: "https://github.com/jbalaguersalas/The-last-Push-ByJavier",
      target: "_blank",
      rel: "noopener noreferrer",
    },
    "⭐ ",
    el("span", { lang: "en" }, "Star on GitHub"),
    el("span", { lang: "es" }, "Dale una estrella"),
  );

  block.replaceChildren(tiers, el("div", { class: "support-actions" }, action, star));
}
