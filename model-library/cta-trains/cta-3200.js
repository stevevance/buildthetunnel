/*
 * CTA's 3200-series cars (Morrison-Knudsen, 1992-94), the Brown Line's: bold fluted stainless sides under the windows, windows
 * whose top third flips open, a gray fiberglass cab end, and a body that narrows at both ends. Only what differs from the
 * 5000- and 7000-series is here; the rest is in parts/car-kit.js. As the cars look since their 2015-18 overhaul, with color signs.
 *
 *   const t = buildCta3200Train({ THREE, line: "Brown", cars: 8, number: 3433, dest: "Kimball", run: "414", detail: "near" });
 *
 * Published: 48 ft long, 9 ft 4 in wide, 12 ft tall. By eye from the photos in refs/: the order, size and place of everything
 * on the sides and the cab end. Assumed: how much the ends narrow. Cars 3441-3457 also have walkways along the roof
 * (refs/3200-brown-kimball.jpg), which aren't modeled, so keep to numbers under 3441. Sources and counts: cta-trains.md.
 */
import { buildTrain, steel, glass, rr } from "./parts/car-kit.js";
import { lineOf } from "./parts/lines.js";

const END = 14.33, GRAY = "#abb1ad";
const DOORS = [3.1, 9.8], DOOR = 1.35, WINDOWS = [[1.12, 1.04], [5.35, 1.12], [6.68, 1.12], [8.01, 1.12], [12.02, 1.1]], GRILLES = [[2.26, 0.24], [9.2, 0.24], [11.62, 0.24]];
const LAMPS = [2.76, 11.4], SPEAKERS = [4.74, 9.62], POCKETS = [4.56, 9.68];
// Square-shouldered ribs, much bolder than the 5000's: a bright crown, a shaded underside and a dark groove
const ribs = (x, a, b, y0, y1, n) => {
  const h = (y1 - y0) / n; x.fillStyle = "#b9bcbb"; x.fillRect(a, y0, b - a, y1 - y0);
  for (let i = 0; i < n; i++) {
    const y = y0 + i * h, g = x.createLinearGradient(0, y + h, 0, y);
    g.addColorStop(0, "#8d9190"); g.addColorStop(0.16, "#eceeed"); g.addColorStop(0.42, "#d3d6d5"); g.addColorStop(0.62, "#a3a7a6"); g.addColorStop(0.78, "#5f6362"); g.addColorStop(0.9, "#474b4a"); g.addColorStop(1, "#7f8382");
    x.fillStyle = g; x.fillRect(a, y, b - a, h);
  }
  x.fillStyle = "rgba(40,42,42,0.55)"; for (const d of [a, b - 0.012]) x.fillRect(d, y0, 0.012, y1 - y0);
};
// One side, d metres back from the cab. glow draws only what gives off light
const paintSide = (x, glow, rand) => {
  const box = (a, b, y0, y1, r, c) => { x.fillStyle = c; rr(x, a, b, y0, y1, r); x.fill(); };
  const pane = (d, wide, y0, y1, r, frame, rail) => {
    if (!glow) { box(d - 0.062, d + wide + 0.062, y0 - 0.062, y1 + 0.062, r + 0.055, "#3a3e3f"); box(d - 0.05, d + wide + 0.05, y0 - 0.05, y1 + 0.05, r + 0.045, frame); box(d - 0.012, d + wide + 0.012, y0 - 0.012, y1 + 0.012, r + 0.01, "#1a1d1e"); }
    glass(x, d, d + wide, y0, y1, r, glow);
    if (rail && !glow) { x.fillStyle = "#23282a"; x.fillRect(d, rail - 0.034, wide, 0.068); x.fillStyle = frame; x.fillRect(d, rail - 0.022, wide, 0.044); }
  };
  if (!glow) {
    steel(x, -0.2, 14.6, 0.9, 3.3, rand);
    for (const [a, b] of [[1.02, 3.03], [4.66, 9.6], [11.22, 13.28]]) ribs(x, a, b, 1.12, 1.925, 11);
    x.fillStyle = "rgba(40,40,38,0.4)"; x.fillRect(0, 3.13, 14.6, 0.012); x.fillRect(0, 1.095, 14.6, 0.014); x.fillStyle = "rgba(255,255,255,0.45)"; x.fillRect(0, 3.118, 14.6, 0.01);
    for (const d of [1.0, END - 1.0]) { x.fillStyle = "rgba(40,42,42,0.5)"; x.fillRect(d - 0.007, 0.9, 0.014, 2.4); }                  // where the ends start to narrow
    x.fillStyle = "rgba(40,40,38,0.25)"; for (const d of [3.03, 4.62, 9.64, 11.22]) x.fillRect(d, 1.1, 0.01, 2.03);
    x.fillStyle = "rgba(74,80,82,0.24)"; x.fillRect(-0.3, 0.8, 15, 2.6);                                                          // duller than the newer cars
    x.fillStyle = GRAY; x.fillRect(-0.3, 0.8, 0.68, 2.6); x.fillRect(END - 0.09, 0.8, 0.4, 2.6);                                    // the fiberglass ends, round the corners
    x.fillStyle = "#4b5050"; x.fillRect(0.38, 0.9, 0.012, 2.4); x.fillRect(END - 0.1, 0.9, 0.01, 2.4);
    for (const [d, w] of GRILLES) { box(d - 0.025, d + w + 0.025, 2.33, 3.0, 0.01, "#c6c9c8"); box(d, d + w, 2.36, 2.97, 0.005, "#6e7473"); x.fillStyle = "rgba(25,28,28,0.5)"; for (let y = 2.37; y < 2.96; y += 0.026) x.fillRect(d, y, w, 0.012); }
    for (const d of LAMPS) { box(d - 0.045, d + 0.045, 2.55, 2.84, 0.045, "#202324"); [["#c2282c", 2.79], ["#a8541f", 2.695], ["#27509c", 2.6]].forEach(([c, y]) => { x.fillStyle = c; x.beginPath(); x.arc(d, y, 0.033, 0, 7); x.fill(); }); }   // door and trouble lamps, unlit
    for (const d of POCKETS) box(d - 0.03, d + 0.03, 1.12, 2.36, 0.03, "#1b1e1f");                                                // the black grips beside the doors
    x.fillStyle = "#d6d8d6"; x.fillRect(2.66, 2.2, 0.2, 0.11); x.fillStyle = "#a8434a"; for (let i = 0; i < 4; i++) x.fillRect(2.66, 2.205 + i * 0.028, 0.2, 0.013); x.fillStyle = "#33487c"; x.fillRect(2.66, 2.255, 0.085, 0.055);   // a small flag decal
  }
  pane(0.47, 0.37, 1.97, 3.0, 0.07, "#565b5c", 2.47);                     // the cab's own window, in two halves
  pane(END - 0.84, 0.62, 1.95, 3.02, 0.1, "#565b5c");                     // and a tall fixed one at the other end
  for (const d of DOORS) {
    if (!glow) box(d - 0.045, d + DOOR + 0.045, 1.02, 3.1, 0.07, "#2c2f30");
    for (const e of [0, DOOR / 2]) {
      const w = DOOR / 2;
      if (!glow) { const g = x.createLinearGradient(d + e, 0, d + e + w, 0); g.addColorStop(0, "#9da1a1"); g.addColorStop(0.5, "#c3c6c5"); g.addColorStop(1, "#9a9e9e"); x.fillStyle = g; rr(x, d + e, d + e + w, 1.05, 3.07, 0.03); x.fill(); }
      pane(d + e + 0.145, w - 0.29, 1.96, 2.97, 0.13, "#d4d7d6");
      if (!glow) { x.fillStyle = "#e4e2dd"; x.fillRect(d + e + 0.19, 2.17, w - 0.38, 0.055); x.fillStyle = "#b8393b"; x.fillRect(d + e + 0.19, 2.2, w - 0.38, 0.025); }
    }
    if (!glow) { x.fillStyle = "#121415"; x.fillRect(d + DOOR / 2 - 0.028, 1.05, 0.056, 2.02); x.fillStyle = "#8a8d8b"; x.fillRect(d - 0.04, 1.015, DOOR + 0.08, 0.035); }
  }
  WINDOWS.forEach(([d, w], i) => {
    pane(d, w, 2.02, 2.96, 0.09, "#d4d7d6", i === 2 ? 0 : 2.66);
    if (glow) return;
    if (i === 2) { x.fillStyle = "#101314"; x.fillRect(d + 0.02, 2.68, w - 0.04, 0.25); }                                            // the sign's dark box
    x.save(); rr(x, d, d + w, 2.02, 2.96, 0.09); x.clip(); x.fillStyle = "rgba(24,46,88,0.6)"; for (let q = 0.1; q < w - 0.3; q += 0.5) { rr(x, d + q, d + q + 0.38, 1.9, 2.2, 0.06); x.fill(); } x.restore();   // seat backs
  });
  if (!glow) { const g = x.createLinearGradient(0, 1.25, 0, 0.95); g.addColorStop(0, "rgba(70,60,48,0)"); g.addColorStop(1, "rgba(70,60,48,0.45)"); x.fillStyle = g; x.fillRect(0, 0.9, 14.6, 0.35); }
};
// The cab end: gray fiberglass, two big windows in black gaskets, a recessed steel door with two panes, and eight small marker lamps
const MARKERS = [[0.67, "#aeb2af"], [0.84, "#1c5f72"], [1.0, "#b0701c"], [1.16, "#8a1f26"]];          // from the sign outward: clear, blue-green, amber, red
const paintFace = (x, _, rand) => {
  let g = x.createLinearGradient(0, 3.66, 0, 0.95); g.addColorStop(0, "#b4bab6"); g.addColorStop(0.5, GRAY); g.addColorStop(1, "#9a9e98"); x.fillStyle = g; x.fillRect(-2, 0.8, 4, 3);
  const dot = (z, y, r, c) => { x.fillStyle = c; x.beginPath(); x.arc(z, y, r, 0, 7); x.fill(); };
  for (let i = 0; i < 220; i++) { x.fillStyle = "rgba(88,84,74," + (0.02 + 0.04 * rand()) + ")"; x.fillRect(-1.4 + 2.8 * rand(), 0.95 + rand() * rand() * 1.1, 0.008 + 0.02 * rand(), 0.1 + 0.35 * rand()); }
  for (const s of [-1, 1]) {
    const box = (a, b, y0, y1, r, c) => { x.fillStyle = c; rr(x, ...(s > 0 ? [a, b] : [-b, -a]), y0, y1, r); x.fill(); };
    box(0.545, 1.315, 1.945, 3.125, 0.15, "#d2d7d3"); box(0.57, 1.29, 1.97, 3.1, 0.13, "#101213");
    g = x.createLinearGradient(-s * 1.2, 3.1, s * 1.2, 2.0); g.addColorStop(0, "#7c8b92"); g.addColorStop(0.45, "#435056"); g.addColorStop(1, "#242b2f"); box(0.61, 1.25, 2.01, 3.06, 0.1, g);
    box(0.68, 1.14, 1.825, 1.865, 0.01, "#4d5352"); x.strokeStyle = "#24282a"; x.lineWidth = 0.022; x.beginPath(); x.moveTo(s * 0.62, 1.79); x.lineTo(s * 1.2, 1.79); x.stroke();      // step plate and grab iron
    for (const [z, c] of [[0.73, "#c3c7c5"], [1.03, "#7c1c20"]]) { dot(s * z, 1.58, 0.135, "#7e8482"); dot(s * z, 1.58, 0.122, "#dfe2e0"); dot(s * z, 1.58, 0.095, "#2f3434"); dot(s * z, 1.58, 0.08, c); dot(s * z - 0.02, 1.6, 0.03, "rgba(255,255,255,0.45)"); }
    for (const [z, c] of MARKERS) { dot(s * z, 3.3, 0.072, "#e3e6e3"); dot(s * z, 3.3, 0.064, "#1e2122"); dot(s * z, 3.3, 0.048, c); dot(s * z - 0.012, 3.315, 0.014, "rgba(255,255,255,0.5)"); }
    x.strokeStyle = "#25292a"; x.lineWidth = 0.024; for (const [z, a, b] of [[1.27, 1.12, 1.62], [0.43, 1.45, 2.3]]) { x.beginPath(); x.moveTo(s * z, a); x.lineTo(s * z, b); x.stroke(); }                       // handrails
    g = x.createLinearGradient(0, 1.35, 0, 0.95); g.addColorStop(0, "rgba(140,84,40,0)"); g.addColorStop(1, "rgba(140,80,36,0.6)"); x.fillStyle = g; x.beginPath(); x.moveTo(s * 0.84 - 0.02, 1.35); x.lineTo(s * 0.84 + 0.02, 1.35); x.lineTo(s * 0.84 + 0.07, 0.95); x.lineTo(s * 0.84 - 0.07, 0.95); x.fill();     // rust runs
  }
  x.strokeStyle = "#1a1c1d"; x.lineWidth = 0.02; x.beginPath(); x.moveTo(-0.86, 3.13); x.lineTo(-1.12, 2.5); x.stroke();                                                     // one wiper, on the operator's side
  x.fillStyle = "#4b4f4f"; rr(x, -0.375, 0.375, 0.95, 3.13, 0.02); x.fill();
  g = x.createLinearGradient(-0.33, 0, 0.35, 0); g.addColorStop(0, "#94928c"); g.addColorStop(0.3, "#bcbab4"); g.addColorStop(1, "#aaa8a2"); x.fillStyle = g; x.fillRect(-0.31, 0.97, 0.66, 2.1);
  g = x.createLinearGradient(0, 2.0, 0, 0.97); g.addColorStop(0, "rgba(90,84,72,0)"); g.addColorStop(1, "rgba(80,72,60,0.4)"); x.fillStyle = g; x.fillRect(-0.31, 0.97, 0.66, 1.03);
  const d = (a, b, y0, y1, r, c) => { x.fillStyle = c; rr(x, a, b, y0, y1, r); x.fill(); };
  d(-0.235, 0.245, 2.13, 2.98, 0.14, "#25292a"); d(-0.215, 0.225, 2.15, 2.96, 0.12, "#dadddb"); d(-0.175, 0.185, 2.19, 2.92, 0.09, "#15181a"); d(-0.215, 0.225, 2.5, 2.56, 0.01, "#dadddb"); d(-0.16, 0.17, 2.575, 2.905, 0.08, "#2b3338");
  x.fillStyle = "#eeeeea"; x.fillRect(-0.06, 2.22, 0.14, 0.23); x.strokeStyle = "#c02a2a"; x.lineWidth = 0.014; x.beginPath(); x.arc(0.01, 2.375, 0.044, 0, 7); x.stroke();
  for (const y of [3.3, 2.78, 2.34, 1.84, 1.34]) { d(0.4, 0.475, y - 0.055, y + 0.055, 0.02, "#d5d8d5"); d(0.415, 0.46, y - 0.02, y + 0.03, 0.01, "#3c4141"); }                                                   // the latches right of the door
  x.strokeStyle = "#4c5052"; x.lineWidth = 0.024; x.setLineDash([0.034, 0.013]);                                                           // four swags of chain, joined down the middle
  for (let k = 0; k < 4; k++) { const y = 2.24 - k * 0.24; x.beginPath(); x.moveTo(-0.4, y); x.quadraticCurveTo(-0.16, y - 0.36, 0.01, y - 0.4); x.quadraticCurveTo(0.18, y - 0.36, 0.42, y); x.stroke(); }
  x.beginPath(); x.moveTo(0.01, 1.84); x.lineTo(0.01, 1.1); x.stroke(); x.setLineDash([]);
  d(-0.345, 0.345, 3.205, 3.475, 0.035, "#8e9492"); d(-0.325, 0.325, 3.22, 3.46, 0.025, "#0b0d0e");
};
const STYLE = {
  name: "3200", plow: 0x8d7159, cover: 0x6e6660, paintSide, paintFace, numberY: 1.56, taper: { length: 1.0, by: 0.065 },
  sideSign: [6.85, 0.78, 2.705, 2.905], frontSign: [-0.3, 0.3, 3.24, 3.44], runSign: [0.64, 0.92, 2.87, 3.03], sideNumber: [2.6, 0.38, 2.94, 3.08], sideNumber2: [11.26, 0.38, 2.94, 3.08], roundel: [0.5, 0.38, 1.36, 1.74],
  lamps: (B, disc, s, tail, marker) => {
    if (tail) { disc(s * 1.03, 1.58, 0.088, 0xff2a30); disc(s * 1.16, 3.3, 0.05, 0xff2a3a); return; }
    disc(s * 0.73, 1.58, 0.088, 0xfff0cc); disc(s * (marker === 0xfff6e0 ? 0.67 : 0.84), 3.3, 0.05, marker);
  },
  // Speakers beside the doors, a folding step under each, and the pale boxes, louvers and ribbed steel beam under the floor
  extras: (B, { l, half, far }) => {
    for (const s of [-1, 1]) {
      const out = (a, b) => (s > 0 ? [a, b] : [-b, -a]), at = (d) => l - d;
      for (const [d, w, y0, y1, c] of [[5.0, 1.1, 0.5, 0.86, 0x8b8c86], [6.35, 1.5, 0.52, 0.86, 0x3b3c3a], [8.2, 0.8, 0.56, 0.84, 0xa09c8c]]) B.box(at(d + w), at(d), y0, y1, ...out(1.17, 1.235), c);
      if (far) continue;
      for (const d of SPEAKERS) {
        const h = half(2.88), r = 0.1, rim = [], lip = [], n = 14; for (let i = 0; i <= n; i++) { const a = i / n * 2 * Math.PI; rim.push([at(d) + r * Math.cos(a), 2.88 + r * Math.sin(a), s * (h - 0.03)]); lip.push([at(d) + r * Math.cos(a), 2.88 + r * Math.sin(a), s * (h + 0.065)]); }
        B.sheet([rim, lip], 0x6f7473); B.fan([[at(d), 2.88, s * (h + 0.07)], ...lip], 0xb4b8b6);
      }
      for (const d of [4.95, 9.3]) { for (const e of [0, 0.34]) B.box(at(d + e) - 0.014, at(d + e) + 0.014, 0.42, 0.9, ...out(1.25, 1.28), 0xa9aca8); for (const y of [0.42, 0.62]) B.box(at(d + 0.34), at(d), y, y + 0.028, ...out(1.25, 1.28), 0xa9aca8); }
      for (let i = 0; i < 6; i++) B.box(at(7.8), at(6.4), 0.55 + i * 0.05, 0.57 + i * 0.05, ...out(1.235, 1.245), 0x6a6c68);
    }
    for (const y of [0.86, 0.915, 0.97]) B.box(l + 0.05, l + 0.075, y - 0.012, y + 0.012, -0.92, 0.92, 0x3d4040);                       // the beam's ribs
  },
};

export function buildCta3200Train({ THREE, line = "Brown", cars, number = 3433, dest, run, detail = "near" } = {}) {
  const L = lineOf(line);
  return buildTrain(THREE, STYLE, { line, color: line === "Brown" ? "#4f2b17" : L.sign, ink: L.ink, cars: cars ?? L.cars, number: +number, dest: dest ?? L.signs[0], run: run ?? (line === "Brown" ? "414" : L.run), marker: L.marker, detail });
}
