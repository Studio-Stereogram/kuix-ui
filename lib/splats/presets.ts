import type { SplatScene } from "./spec";
import { kuixHeader } from "./generate";

// Extra scenes for the kit. kuixHeader (generate.ts) is the house default;
// scenes saved from the scene builder are JSON in this same shape and can
// sit in /scenes and be imported directly.

/** The seven forms in a row, for specimens and form studies (a wide band, about 420px tall). */
export const formsRow: SplatScene = {
  ...kuixHeader,
  name: "Forms row",
  count: 90000,
  wind: [-1, 0.2, 0],
  drift: 0.05,
  shapes: [
    { form: "cube", palette: "orange", at: [-0.82, -0.22, 0], size: 0.3, rotate: [28, -32, 8], scatter: 0.5 },
    { form: "donut", palette: "green", at: [-0.55, -0.22, 0], size: 0.3, rotate: [62, 0, 24], scatter: 0.5 },
    { form: "torus", palette: "blue", at: [-0.27, -0.22, 0], size: 0.3, rotate: [62, 0, 20], scatter: 0.5 },
    { form: "pyramid", palette: "ruby", at: [0, -0.22, 0], size: 0.3, rotate: [22, 30, 0], scatter: 0.5 },
    { form: "cylinder", palette: "orange", at: [0.27, -0.22, 0], size: 0.3, rotate: [22, 30, 8], scatter: 0.5 },
    { form: "capsule", palette: "green", at: [0.55, -0.22, 0], size: 0.3, rotate: [20, 30, 40], scatter: 0.5 },
    { form: "octahedron", palette: "blue", at: [0.82, -0.22, 0], size: 0.3, rotate: [30, 35, 10], scatter: 0.5 },
  ],
};

/** The footer: a few house forms at hero scale, composed rather than lined up.
 *  Two large forms bleed off the sides, one sits back and higher, a small
 *  one floats far behind, so the band has depth and no common baseline. */
export const footerRow: SplatScene = {
  ...kuixHeader,
  name: "Footer composition",
  count: 170000,
  wind: [-1, 0.3, 0.1],
  drift: 0.06,
  shapes: [
    { form: "donut", palette: "green", at: [-0.74, -0.32, 0], size: 0.95, rotate: [62, 0, 24], scatter: 0.6 },
    { form: "cube", palette: "orange", at: [0.12, 0.28, -1.8], size: 0.56, rotate: [32, 38, 14], scatter: 0.5 },
    { form: "torus", palette: "blue", at: [0.86, -0.5, 0.2], size: 0.86, rotate: [58, 0, -30], scatter: 0.6 },
    { form: "pyramid", palette: "ruby", at: [-0.04, -0.86, 0.5], size: 0.46, rotate: [22, 30, 0], scatter: 0.5 },
    { form: "octahedron", palette: "green", at: [-0.3, 0.62, -3.2], size: 0.3, rotate: [30, 35, 10] },
  ],
};
