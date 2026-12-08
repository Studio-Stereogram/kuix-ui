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

/** The footer: the house forms in a row along the foot of the screen, large
 *  and bleeding off the bottom edge, alternating the four palettes. */
export const footerRow: SplatScene = {
  ...kuixHeader,
  name: "Footer row",
  count: 150000,
  wind: [-1, 0.3, 0],
  drift: 0.05,
  shapes: [
    { form: "donut", palette: "orange", at: [-0.92, -0.62, -0.6], size: 0.5, rotate: [58, 0, -30], scatter: 0.5 },
    { form: "cube", palette: "green", at: [-0.6, -0.5, 0.2], size: 0.42, rotate: [28, -32, 8], scatter: 0.5 },
    { form: "torus", palette: "blue", at: [-0.28, -0.66, -0.4], size: 0.46, rotate: [62, 0, 20], scatter: 0.5 },
    { form: "pyramid", palette: "ruby", at: [0.02, -0.46, 0.3], size: 0.4, rotate: [22, 30, 0], scatter: 0.5 },
    { form: "cylinder", palette: "orange", at: [0.32, -0.64, -0.2], size: 0.44, rotate: [22, 30, 8], scatter: 0.5 },
    { form: "donut", palette: "green", at: [0.64, -0.5, 0.1], size: 0.48, rotate: [62, 0, 24], scatter: 0.6 },
    { form: "octahedron", palette: "blue", at: [0.94, -0.62, -0.5], size: 0.42, rotate: [30, 35, 10], scatter: 0.5 },
  ],
};
