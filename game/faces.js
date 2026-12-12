// Meme faces drawn by hand as SVG shapes (no images from other sites).
// Each shape is [tag, attributes] on a 100 x 100 grid.
// Caras de meme dibujadas a mano como formas SVG (sin imágenes de otras webs).
// Cada forma es [etiqueta, atributos] sobre una cuadrícula de 100 x 100.

const OUTLINE = { stroke: "#222", "stroke-width": 4 };
const LINE = { fill: "none", stroke: "#222", "stroke-width": 4, "stroke-linecap": "round" };

export const FACES = {
  // Troll: half-closed eyes and a huge grin. / Troll: ojos medio cerrados y sonrisa enorme.
  troll: [
    ["circle", { cx: 50, cy: 50, r: 42, fill: "#f2d27a", ...OUTLINE }],
    ["path", { d: "M24 40 Q33 32 42 40", ...LINE }],
    ["path", { d: "M58 40 Q67 32 76 40", ...LINE }],
    ["path", { d: "M24 58 Q50 96 76 58 Z", fill: "#fff", ...OUTLINE, "stroke-linejoin": "round" }],
    ["path", { d: "M38 70 V80 M50 72 V84 M62 70 V80", fill: "none", stroke: "#222", "stroke-width": 2 }],
  ],

  // Rage: angry eyebrows and a screaming mouth. / Rabia: cejas enfadadas y boca gritando.
  rage: [
    ["circle", { cx: 50, cy: 50, r: 42, fill: "#e8483a", ...OUTLINE }],
    [
      "path",
      { d: "M22 36 L44 46 M78 36 L56 46", fill: "none", stroke: "#222", "stroke-width": 6, "stroke-linecap": "round" },
    ],
    ["circle", { cx: 36, cy: 56, r: 5, fill: "#222" }],
    ["circle", { cx: 64, cy: 56, r: 5, fill: "#222" }],
    ["path", { d: "M30 72 H70 L64 86 H36 Z", fill: "#3a0d09", stroke: "#222", "stroke-width": 2 }],
    ["path", { d: "M36 72 V78 M50 72 V80 M64 72 V78", fill: "none", stroke: "#fff", "stroke-width": 3 }],
  ],

  // Derp: eyes looking everywhere and a tongue out. / Derp: ojos mirando a cualquier sitio y lengua fuera.
  derp: [
    ["circle", { cx: 50, cy: 50, r: 42, fill: "#ffc89a", ...OUTLINE }],
    ["circle", { cx: 36, cy: 42, r: 11, fill: "#fff", stroke: "#222", "stroke-width": 3 }],
    ["circle", { cx: 64, cy: 42, r: 11, fill: "#fff", stroke: "#222", "stroke-width": 3 }],
    ["circle", { cx: 42, cy: 46, r: 4, fill: "#222" }],
    ["circle", { cx: 70, cy: 38, r: 4, fill: "#222" }],
    ["path", { d: "M32 68 Q50 78 68 68", ...LINE }],
    ["path", { d: "M44 72 Q50 92 56 72 Z", fill: "#ff6b8a", stroke: "#222", "stroke-width": 2 }],
  ],

  // Shades: sunglasses and a smirk. / Gafas de sol: gafas oscuras y media sonrisa chulesca.
  shades: [
    ["circle", { cx: 50, cy: 50, r: 42, fill: "#ffd9a0", ...OUTLINE }],
    ["rect", { x: 18, y: 36, width: 64, height: 18, rx: 6, fill: "#111" }],
    ["rect", { x: 26, y: 40, width: 10, height: 4, fill: "#666" }],
    ["path", { d: "M34 68 Q56 78 72 62", ...LINE }],
  ],

  // Nerd: round glasses and a small smile. / Empollón: gafas redondas y sonrisa pequeña.
  nerd: [
    ["circle", { cx: 50, cy: 50, r: 42, fill: "#fde7c2", ...OUTLINE }],
    ["circle", { cx: 36, cy: 46, r: 12, fill: "none", stroke: "#222", "stroke-width": 3 }],
    ["circle", { cx: 64, cy: 46, r: 12, fill: "none", stroke: "#222", "stroke-width": 3 }],
    ["path", { d: "M48 46 H52", fill: "none", stroke: "#222", "stroke-width": 3 }],
    ["circle", { cx: 36, cy: 46, r: 3, fill: "#222" }],
    ["circle", { cx: 64, cy: 46, r: 3, fill: "#222" }],
    ["path", { d: "M38 68 Q50 76 62 68", ...LINE, "stroke-width": 3 }],
  ],

  // Poker face: flat mouth and a nervous sweat drop. / Cara de póker: boca plana y una gota de sudor.
  poker: [
    ["circle", { cx: 50, cy: 50, r: 42, fill: "#fff1c9", ...OUTLINE }],
    ["circle", { cx: 36, cy: 44, r: 4, fill: "#222" }],
    ["circle", { cx: 64, cy: 44, r: 4, fill: "#222" }],
    ["path", { d: "M38 68 H62", ...LINE }],
    ["path", { d: "M82 24 Q87 33 82 38 Q77 33 82 24 Z", fill: "#7fd3ff", stroke: "#222", "stroke-width": 2 }],
  ],

  // Happy: closed happy eyes and rosy cheeks. / Feliz: ojos cerrados de alegría y mejillas rosas.
  smile: [
    ["circle", { cx: 50, cy: 50, r: 42, fill: "#c8f7c5", ...OUTLINE }],
    ["path", { d: "M28 42 Q36 34 44 42", ...LINE }],
    ["path", { d: "M56 42 Q64 34 72 42", ...LINE }],
    ["path", { d: "M30 60 Q50 84 70 60", ...LINE }],
    ["circle", { cx: 24, cy: 60, r: 5, fill: "#ff9aa2" }],
    ["circle", { cx: 76, cy: 60, r: 5, fill: "#ff9aa2" }],
  ],
};

// Faces that Javier can wear. / Caras que puede llevar Javier.
export const JAVIER_FACES = ["troll", "rage", "derp", "shades"];
// Faces for teammates, sometimes lookalikes of Javier's. / Caras de compañeros, a veces parecidas a las de Javier.
export const TEAMMATE_FACES = ["nerd", "poker", "smile"];

const SVG_NS = "http://www.w3.org/2000/svg";

/**
 * Builds the SVG for one face. Built with the DOM (no innerHTML, no inline styles).
 * Crea el SVG de una cara. Se crea con el DOM (sin innerHTML ni estilos inline).
 *
 * @param {string} name a key of FACES
 * @returns {SVGSVGElement}
 */
export function drawFace(name) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 100 100");
  svg.setAttribute("class", "face");
  svg.setAttribute("focusable", "false");
  for (const [tag, attrs] of FACES[name]) {
    const shape = document.createElementNS(SVG_NS, tag);
    for (const [key, value] of Object.entries(attrs)) shape.setAttribute(key, value);
    svg.append(shape);
  }
  return svg;
}
