/*
 * CTA's 7000-series cars (CRRC Sifang America): the paint and lamps that differ from the 5000-series. The rest is in
 * parts/car-kit.js. From the user's own earlier 7000-series model, corrected against the photos listed in cta-trains.md.
 */
import { buildTrain, steel, fluting, glass, rr } from "./parts/car-kit.js";
import { lineOf } from "./parts/lines.js";

const BLUE = "#1d64c8";
const paintSide = (x, glow, rand) => {
  if (!glow) {
    steel(x, -0.2, 14.6, 0.9, 3.3, rand);
    for (const [a, b] of [[1.75, 3.08], [4.78, 9.86], [11.56, 14.2]]) fluting(x, a, b, 1.13, 1.93, 0.08);
    x.fillStyle = "rgba(40,40,38,0.4)"; for (const y of [1.1, 1.96, 3.16]) x.fillRect(0, y, 14.6, 0.011);
    for (const d of [1.72, 3.12, 4.72, 9.92, 11.5]) x.fillRect(d, 1.1, 0.011, 2.06);
    const g = x.createLinearGradient(0, 3.3, 0, 0.9); g.addColorStop(0, "#2d78dc"); g.addColorStop(0.5, BLUE); g.addColorStop(1, "#174f9f"); x.fillStyle = g; x.fillRect(-0.3, 0.8, 0.85, 2.6);   // the cab shell wraps the corner
    x.fillStyle = "#26282a"; x.fillRect(0.55, 0.9, 0.02, 2.4);
    x.fillStyle = "#b9bcbc"; x.fillRect(0.6, 1.25, 0.03, 1.5);                                                            // the handrail behind it
  }
  const pane = (d, wide, y0, y1, bar) => {
    if (!glow) { x.fillStyle = "#121415"; rr(x, d - 0.05, d + wide + 0.05, y0 - 0.05, y1 + 0.05, 0.13); x.fill(); }
    glass(x, d, d + wide, y0, y1, 0.09, glow);
    if (bar && !glow) { x.fillStyle = "#0e1011"; x.fillRect(d, y1 - 0.27, wide, 0.03); x.fillStyle = "rgba(20,42,86,0.7)"; for (let q = 0.1; q < wide - 0.3; q += 0.52) { rr(x, d + q, d + q + 0.38, y0, y0 + 0.2, 0.05); x.fill(); } }
  };
  pane(0.72, 0.68, 1.98, 3.02); pane(1.98, 0.72, 2.05, 2.98, true);
  for (const d of [3.2, 10.02]) {
    if (!glow) { x.fillStyle = "#232526"; rr(x, d - 0.05, d + 1.45, 1.03, 3.1, 0.03); x.fill(); }
    for (const e of [0, 0.71]) {
      if (!glow) { const g = x.createLinearGradient(d + e, 0, d + e + 0.69, 0); g.addColorStop(0, "#b4b7b7"); g.addColorStop(0.5, "#cbcece"); g.addColorStop(1, "#b0b3b3"); x.fillStyle = g; rr(x, d + e, d + e + 0.69, 1.06, 3.07, 0.015); x.fill(); }
      pane(d + e + 0.15, 0.39, 1.92, 2.92);
    }
  }
  for (const i of [0, 1, 2]) pane(5.32 + i * 1.38, 1.18, 2.05, 2.98, true);
  pane(11.85, 0.95, 2.05, 2.98, true); pane(13.05, 0.95, 2.05, 2.98, true);
  if (!glow) { const g = x.createLinearGradient(0, 1.25, 0, 0.95); g.addColorStop(0, "rgba(70,60,48,0)"); g.addColorStop(1, "rgba(70,60,48,0.3)"); x.fillStyle = g; x.fillRect(0, 0.9, 14.6, 0.35); }
};
// The cab end: a blue shell, two tall black surrounds holding windscreen, marker lamps and an oval lamp pod, a blue door between
const paintFace = (x) => {
  const g = x.createLinearGradient(0, 3.66, 0, 0.95); g.addColorStop(0, "#2d78dc"); g.addColorStop(0.45, BLUE); g.addColorStop(1, "#174f9f"); x.fillStyle = g; x.fillRect(-2, 0.8, 4, 3);
  for (const s of [-1, 1]) {
    const box = (a, b, y0, y1, r) => rr(x, ...(s > 0 ? [a, b] : [-b, -a]), y0, y1, r);
    x.fillStyle = "#0d0f11"; x.beginPath(); x.moveTo(s * 0.48, 3.2); x.quadraticCurveTo(s * 0.48, 3.42, s * 0.7, 3.41); x.quadraticCurveTo(s * 1.02, 3.39, s * 1.17, 3.3); x.quadraticCurveTo(s * 1.31, 3.2, s * 1.32, 2.9); x.lineTo(s * 1.35, 1.9); x.quadraticCurveTo(s * 1.35, 1.36, s * 1.0, 1.34); x.quadraticCurveTo(s * 0.5, 1.34, s * 0.48, 1.95); x.closePath(); x.fill();
    const w = x.createLinearGradient(-s * 1.2, 3.1, s * 1.2, 2.0); w.addColorStop(0, "#5d6c74"); w.addColorStop(0.5, "#39454b"); w.addColorStop(1, "#222a2e"); x.fillStyle = w; box(0.56, 1.27, 2.04, 3.1, 0.12); x.fill();
    x.fillStyle = "#c9cccd"; box(0.6, 1.27, 1.42, 1.82, 0.2); x.fill(); x.fillStyle = "#17191b"; box(0.655, 1.215, 1.475, 1.765, 0.145); x.fill();
    for (const z of [0.8, 1.07]) { x.fillStyle = "#6a6e70"; x.beginPath(); x.arc(s * z, 1.62, 0.115, 0, 7); x.fill(); x.fillStyle = z < 1 ? "#a9adae" : "#4a2022"; x.beginPath(); x.arc(s * z, 1.62, 0.09, 0, 7); x.fill(); }
    for (const [z, c] of [[0.94, "#1d4a42"], [1.12, "#5c1718"]]) { x.fillStyle = "#33373a"; x.beginPath(); x.arc(s * z, 3.23, 0.062, 0, 7); x.fill(); x.fillStyle = c; x.beginPath(); x.arc(s * z, 3.23, 0.046, 0, 7); x.fill(); }
    x.fillStyle = "#c4c7c8"; box(0.375, 0.43, 1.55, 2.65, 0.01); x.fill();                                                  // the posts the chains hang from
  }
  x.fillStyle = "#0f2f60"; rr(x, -0.35, 0.35, 0.95, 3.12, 0.05); x.fill(); x.fillStyle = "#1b5cb8"; rr(x, -0.315, 0.315, 0.95, 3.08, 0.05); x.fill();
  x.fillStyle = "#0d0f11"; rr(x, -0.25, 0.25, 2.12, 3.0, 0.13); x.fill(); x.fillStyle = "#4b5960"; rr(x, -0.175, 0.175, 2.52, 2.93, 0.09); x.fill();
  x.fillStyle = "#e9e9e6"; x.fillRect(-0.075, 2.2, 0.15, 0.25); x.strokeStyle = "#c02a2a"; x.lineWidth = 0.014; x.beginPath(); x.arc(0, 2.36, 0.045, 0, 7); x.stroke();
  x.fillStyle = "#b9bcbc"; x.fillRect(-0.315, 0.95, 0.63, 0.32);                                                          // kick plate
  chains(x, "#c3c7c9", 2.55, 0.32); x.fillStyle = "#0b0d0e"; rr(x, -0.33, 0.33, 3.17, 3.41, 0.03); x.fill();
};
export const chains = (x, color, top, drop) => {
  x.strokeStyle = color; x.lineWidth = 0.02; x.setLineDash([0.032, 0.014]);
  for (const k of [0, 1, 2]) { x.beginPath(); x.moveTo(-0.4, top - k * drop); x.quadraticCurveTo(0, top - 0.52 - k * drop, 0.4, top - k * drop); x.stroke(); }
  x.beginPath(); x.moveTo(0, top - 0.26); x.lineTo(0, top - 0.3 - 2 * drop); x.stroke(); x.setLineDash([]);
};
const pill = (z0, z1, y0, y1, n) => { const r = (y1 - y0) / 2, out = []; for (let i = 0; i <= n; i++) { const a = i / n * 2 * Math.PI, c = Math.cos(a); out.push([(c >= 0 ? z1 - r : z0 + r) + r * c, y0 + r + r * Math.sin(a)]); } return out; };
const STYLE = {
  name: "7000", mask: 0.55, maskColor: 0x2a72d4, plow: 0x77736a, cover: 0xb9cc2a, paintSide, paintFace, numberY: 1.5,
  sideSign: [6.79, 1.0, 2.72, 2.955], frontSign: [-0.31, 0.31, 3.185, 3.395], runSign: [0.6, 0.86, 2.84, 3.0], sideNumber: [2.72, 0.42, 3.06, 3.21], roundel: [0.98, 0.42, 1.3, 1.72],
  lamps: (B, disc, s, tail, marker, strip, far) => {
    if (tail) { disc(s * 1.07, 1.62, 0.095, 0xff2436); disc(s * 1.12, 3.23, 0.046, 0xff2a3a); return; }
    disc(s * 0.8, 1.62, 0.09, 0xfff3d6); disc(s * 0.94, 3.23, 0.046, marker);
    const n = far ? 12 : 28, flip = (p) => p.map(([z, y]) => [s * z, y]); strip([flip(pill(0.6, 1.27, 1.42, 1.82, n)), flip(pill(0.655, 1.215, 1.475, 1.765, n))], 0xfffbea);        // the lit ring round the pod
  },
};

export function buildCta7000Train({ THREE, line = "Blue", cars, number = 7121, dest, run, detail = "near" } = {}) {
  const L = lineOf(line);
  return buildTrain(THREE, STYLE, { line, color: L.sign, ink: L.ink, cars: cars ?? L.cars, number: +number, dest: dest ?? L.signs[0], run: run ?? L.run, marker: line === "Blue" ? 0xffb02a : 0x38e8b8, detail });
}
