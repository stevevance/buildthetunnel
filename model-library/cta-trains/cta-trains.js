/*
 * CTA 'L' trains for the films and the model library: the 5000-series here (the user's Green Line train from the Kennedy Cap
 * bike ride video, rebuilt so every line can use it), the 7000-series in cta-7000.js,
 * and the 3200-series (the Brown Line's) in cta-3200.js.
 *
 *   const t = buildCta5000Train({ THREE, line: "Purple", cars: 6, number: 5405, dest: "Loop", run: "515", detail: "near" });
 *   scene.add(t);                          // or placeCtaTrain(t, at, s) every frame, on a curved track
 *
 * Conventions: metres, y up, y = 0 at the top of rail, on the track's centreline, centred on x = 0 and facing +x, with a cab at
 * each end. userData.length is end to end; userData.cars is the car groups, front first, each with userData.offset, its
 * centre's place along the train. A train isn't a place, so there's no _CENTRE or Site export.
 *
 * Measured (published): 48 ft a car (eight are 384 ft), 9 ft 4 in wide, 12 ft tall. By eye from photos: the rest.
 * detail "near" uses pictures up to 2048 px wide, over MODELING.md's 1024 px, because films pass close to the train;
 * "far" stays within 1024 px. Nothing is random. Sources, assumptions, triangle and material counts: cta-trains.md.
 */
import { buildTrain, steel, fluting, glass, rr, geometryBag, partsMaterial } from "./parts/car-kit.js";
import { CTA_LINES, lineOf } from "./parts/lines.js";
import { buildCta7000Train, chains } from "./cta-7000.js";
import { buildCta3200Train } from "./cta-3200.js";
export { CTA_CAR, placeCtaTrain } from "./parts/car-kit.js";
export { geometryBag, canvasTexture, partsMaterial, rr, steel, fluting, glass, seeded } from "./parts/car-kit.js";   // (metra-up-train builds with these)
export { CTA_LINES, buildCta7000Train, buildCta3200Train };

// One side, d metres back from the cab. glow draws only what gives off light
const paintSide = (x, glow, rand) => {
  if (!glow) steel(x, -0.2, 14.6, 0.9, 3.3, rand);
  const pane = (d, wide, y0, y1, vent) => {
    if (!glow) { x.fillStyle = "#d9dbdb"; rr(x, d - 0.045, d + wide + 0.045, y0 - 0.045, y1 + 0.045, 0.12); x.fill(); x.strokeStyle = "rgba(30,30,30,0.55)"; x.lineWidth = 0.014; x.stroke(); }
    glass(x, d, d + wide, y0, y1, 0.085, glow);
    if (!glow) { x.save(); rr(x, d, d + wide, y0, y1, 0.085); x.clip(); x.fillStyle = "rgba(20,42,86,0.75)"; for (let q = 0.12; q < wide - 0.2; q += 0.52) { rr(x, d + q, d + q + 0.38, y0 - 0.1, y0 + 0.2, 0.057); x.fill(); } x.restore(); }   // seat backs
    if (vent && !glow) { x.fillStyle = "#c9cbcb"; x.fillRect(d, y1 - 0.32, wide, 0.025); }
  };
  if (!glow) {
    for (const [a, b] of [[1.45, 3.08], [4.78, 9.86], [11.56, 14.2]]) fluting(x, a, b, 1.17, 1.92, 0.075);
    for (const y of [1.14, 1.95, 3.14]) { x.fillStyle = "rgba(40,40,38,0.4)"; x.fillRect(0, y, 14.6, 0.011); x.fillStyle = "rgba(255,255,255,0.4)"; x.fillRect(0, y - 0.008, 14.6, 0.007); }
    x.fillStyle = "rgba(40,40,38,0.35)"; for (const d of [1.32, 3.12, 4.72, 9.92, 11.5]) x.fillRect(d, 1.15, 0.011, 1.99);
    x.fillStyle = "#dcddd8"; x.fillRect(-0.3, 0.8, 0.52, 2.6);                                                            // the cab end's fiberglass, round the corner
  }
  pane(0.42, 0.62, 2.0, 2.95); pane(1.5, 1.35, 2.05, 2.98, true);
  for (const d of [3.2, 10.02]) {                                      // two leaves, each with a tall window, and black edges
    if (!glow) { x.fillStyle = "#3a3c3c"; rr(x, d - 0.05, d + 1.45, 1.05, 3.08, 0.03); x.fill(); }
    for (const e of [0, 0.71]) {
      if (!glow) { const g = x.createLinearGradient(d + e, 0, d + e + 0.69, 0); g.addColorStop(0, "#a5a7a7"); g.addColorStop(0.5, "#bfc1c1"); g.addColorStop(1, "#a2a4a4"); x.fillStyle = g; rr(x, d + e, d + e + 0.69, 1.08, 3.05, 0.014); x.fill(); }
      pane(d + e + 0.16, 0.37, 1.95, 2.9);
    }
    if (!glow) { x.fillStyle = "#161717"; x.fillRect(d + 0.684, 1.08, 0.032, 1.97); x.fillStyle = "#d8a92a"; x.fillRect(d - 0.02, 1.03, 1.44, 0.04); }
  }
  for (const i of [0, 1, 2]) pane(5.29 + i * 1.38, 1.26, 2.05, 2.98, i !== 1);
  pane(11.8, 1.0, 2.05, 2.98, true); pane(13.05, 1.0, 2.05, 2.98, true);
  if (!glow) { const g = x.createLinearGradient(0, 1.27, 0, 0.95); g.addColorStop(0, "rgba(70,60,48,0)"); g.addColorStop(1, "rgba(70,60,48,0.4)"); x.fillStyle = g; x.fillRect(0, 0.9, 14.6, 0.37); }   // road dirt
};
// The cab end: white fiberglass, two big black windows, the steel door between them with its chains, marker lamps and the sign above
const paintFace = (x) => {
  x.fillStyle = "#dcddd8"; x.fillRect(-2, 0.8, 4, 3);
  let g = x.createLinearGradient(0, 1.75, 0, 0.95); g.addColorStop(0, "rgba(120,110,95,0)"); g.addColorStop(1, "rgba(110,98,80,0.35)"); x.fillStyle = g; x.fillRect(-2, 0.8, 4, 0.95);
  for (const s of [-1, 1]) {
    const box = (a, b, y0, y1, r) => rr(x, ...(s > 0 ? [a, b] : [-b, -a]), y0, y1, r);
    x.fillStyle = "#111313"; box(0.53, 1.29, 1.98, 3.1, 0.13); x.fill(); g = x.createLinearGradient(-s * 1.2, 3.1, s * 1.2, 2.0); g.addColorStop(0, "#74838b"); g.addColorStop(0.45, "#3d484e"); g.addColorStop(1, "#22292d"); x.fillStyle = g; box(0.575, 1.245, 2.025, 3.055, 0.1); x.fill();
    x.fillStyle = "#94989a"; box(0.35, 0.47, 1.35, 2.45, 0.01); x.fill();                                                  // steel plates the chains hang from
    x.strokeStyle = "#2a2c2c"; x.lineWidth = 0.022; x.beginPath(); x.moveTo(s * 0.62, 1.87); x.lineTo(s * 1.16, 1.87); x.stroke();     // grab iron
    for (const [z, c] of [[0.73, "#b9bcbb"], [1.03, "#3a2a2a"]]) { x.fillStyle = "#c3c5c4"; x.beginPath(); x.arc(s * z, 1.62, 0.135, 0, 7); x.fill(); x.fillStyle = "#2a2c2c"; x.beginPath(); x.arc(s * z, 1.62, 0.115, 0, 7); x.fill(); x.fillStyle = c; x.beginPath(); x.arc(s * z, 1.62, 0.08, 0, 7); x.fill(); }
    MARKERS.forEach(([z, c]) => { x.fillStyle = "#2b2d2d"; x.beginPath(); x.arc(s * z, 3.29, 0.07, 0, 7); x.fill(); x.fillStyle = c; x.beginPath(); x.arc(s * z, 3.29, 0.05, 0, 7); x.fill(); });
    g = x.createLinearGradient(0, 1.3, 0, 0.95); g.addColorStop(0, "rgba(140,78,40,0)"); g.addColorStop(1, "rgba(140,78,40,0.5)"); x.fillStyle = g; x.fillRect(s * 0.86 - 0.05, 0.95, 0.1, 0.35);        // a rust run
  }
  x.fillStyle = "#83868a"; rr(x, -0.36, 0.36, 0.95, 3.1, 0.05); x.fill(); x.fillStyle = "#c4c7c7"; rr(x, -0.32, 0.32, 0.97, 3.07, 0.05); x.fill();
  x.fillStyle = "#16191a"; rr(x, -0.255, 0.255, 2.25, 3.0, 0.12); x.fill(); x.fillStyle = "#c9cccc"; rr(x, -0.185, 0.185, 2.54, 2.95, 0.08); x.fill(); x.fillStyle = "#1c2225"; rr(x, -0.15, 0.15, 2.575, 2.915, 0.06); x.fill();
  x.fillStyle = "#e9e9e6"; x.fillRect(-0.07, 2.28, 0.14, 0.23); x.strokeStyle = "#c02a2a"; x.lineWidth = 0.014; x.beginPath(); x.arc(0, 2.43, 0.042, 0, 7); x.stroke();
  { const d = x.createLinearGradient(0, 2.2, 0, 0.97); d.addColorStop(0, "rgba(96,92,84,0.12)"); d.addColorStop(0.6, "rgba(96,92,84,0.3)"); d.addColorStop(1, "rgba(70,62,52,0.6)"); x.fillStyle = d; x.fillRect(-0.32, 0.97, 0.64, 1.23);          // the steel door, dull and dirty toward the sill
    let n = 5; const r = () => (n = (n * 16807) % 2147483647) / 2147483647;                                               // road grime: soft streaks, thick at the bottom, over all but the glass
    for (let i = 0; i < 260; i++) { const z = -1.4 + 2.8 * r(), y = 0.95 + r() * r() * 0.6, l = 0.1 + 0.35 * r(), f = x.createLinearGradient(0, y + l, 0, y); f.addColorStop(0, "rgba(92,84,72,0)"); f.addColorStop(1, "rgba(92,84,72," + (0.03 + 0.06 * r()) + ")"); x.fillStyle = f; x.fillRect(z, y, 0.008 + 0.02 * r(), l); }
    for (const s of [-1, 1]) { const u = x.createLinearGradient(0, 1.42, 0, 0.95); u.addColorStop(0, "rgba(132,70,32,0)"); u.addColorStop(1, "rgba(120,62,28,0.55)"); x.fillStyle = u; x.beginPath(); x.moveTo(s * 0.86 - 0.03, 1.42); x.lineTo(s * 0.86 + 0.03, 1.42); x.lineTo(s * 0.86 + 0.06, 0.95); x.lineTo(s * 0.86 - 0.06, 0.95); x.fill(); } }
  chains(x, "#5c5f60", 2.32, 0.27); x.fillStyle = "#0b0d0c"; rr(x, -0.34, 0.34, 3.19, 3.45, 0.03); x.fill();
};
const MARKERS = [[0.55, "#9a9d9b"], [0.73, "#1c5a54"], [0.91, "#8a5a18"], [1.09, "#6a1a1c"]];        // from the sign outward: clear, green, amber, red
const STYLE = {
  name: "5000", plow: 0x5a3d2c, cover: 0xc8571f, paintSide, paintFace, numberY: 1.6,
  sideSign: [6.73, 1.14, 2.64, 2.93], frontSign: [-0.31, 0.31, 3.215, 3.425], runSign: [0.62, 0.89, 2.83, 2.99], sideNumber: [2.72, 0.42, 3.0, 3.14], roundel: [0.52, 0.42, 1.32, 1.74],
  lamps: (B, disc, s, tail, marker) => {
    if (tail) { disc(s * 1.03, 1.62, 0.095, 0xff2436); disc(s * 1.09, 3.29, 0.05, 0xff2a3a); return; }
    disc(s * 0.73, 1.62, 0.09, 0xfff3d6); disc(s * (marker === 0xfff6e0 ? 0.55 : 0.73), 3.29, 0.05, marker);
  },
};

export function buildCta5000Train({ THREE, line = "Green", cars, number = 5101, dest, run, detail = "near" } = {}) {
  const L = lineOf(line);
  return buildTrain(THREE, STYLE, { line, color: L.sign, ink: L.ink, cars: cars ?? L.cars, number: +number, dest: dest ?? L.signs[0], run: run ?? L.run, marker: L.marker, detail });
}

/*
 * The sheet the check draws, and a way to see the set: a pair for each of five trains, side by side on short plain track.
 * Purple Line Express, Red Line and Green Line 5000-series, a Blue Line 7000-series and a Brown Line 3200-series. Not for a film.
 */
export function buildCtaTrains({ THREE, detail = "near", spacing = 6 } = {}) {
  const g = new THREE.Group(), B = geometryBag(THREE); g.name = "cta-trains";
  const trains = [buildCta5000Train({ THREE, line: "Purple", cars: 2, number: 5405, detail }), buildCta5000Train({ THREE, line: "Red", cars: 2, number: 5587, detail }), buildCta5000Train({ THREE, line: "Green", cars: 2, number: 5095, dest: "Ashland/63", detail }), buildCta7000Train({ THREE, line: "Blue", cars: 2, number: 7095, detail }), buildCta3200Train({ THREE, line: "Brown", cars: 2, number: 3433, dest: "Kimball", detail })];
  trains.forEach((t, i) => {
    const z = (i - (trains.length - 1) / 2) * spacing; t.position.z = z; g.add(t);
    B.box(-16.5, 16.5, -0.6, -0.27, z - 1.9, z + 1.9, 0x8d8a84);
    for (let x = -16.2; x <= 16.3; x += 0.6) B.box(x - 0.11, x + 0.11, -0.32, -0.16, z - 1.25, z + 1.25, 0x5b4c3f);
    for (const s of [-1, 1]) B.box(-16.5, 16.5, -0.16, 0, z + s * 0.7525 - 0.035, z + s * 0.7525 + 0.035, 0x77706a);
  });
  const m = new THREE.Mesh(B.done(true), partsMaterial(THREE)); m.name = "plain-track"; m.receiveShadow = true; g.add(m);
  return g;
}
