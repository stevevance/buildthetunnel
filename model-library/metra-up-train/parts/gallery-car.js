/*
 * Metra's stainless gallery cars, coach and cab car, as seen on the Union Pacific lines: four windows a deck on one side of the
 * middle door and six on the other. The front (the cab end) is at local +x. d is metres back from the front corner, y is up
 * from the rail. Sources and assumptions: ../metra-up-train.md.
 */
import { canvasTexture, seeded, steel, fluting, glass } from "../kit.js";
import { once, std, shared, bagOf, rowPicture, sideSign, mesh, rr } from "./common.js";

export const GALLERY_CAR = { pitch: 25.908, body: 25.35, halfWidth: 1.48, height: 4.836, truckCentres: 18.14, wheelbase: 2.59, wheelRadius: 0.457 };
const L = GALLERY_CAR.body, l = L / 2, W = GALLERY_CAR.halfWidth, TOP = GALLERY_CAR.height, FLOOR = 1.0, EAVE = 4.3, SKIRT = 0.48, CUT = [8.45, 16.9];
const ARCH = [[EAVE, W], [4.4, 1.455], [4.49, 1.39], [4.57, 1.27], [4.65, 1.05], [4.73, 0.75], [4.79, 0.42], [TOP, 0]], ARCH_FAR = [ARCH[0], ARCH[2], ARCH[4], ARCH[7]];
const WIN = 1.39, LOW = [1.68, 2.38], HIGH = [3.35, 4.08], REAR = [14.74, 16.54, 18.34, 20.14, 21.94, 23.74], FRONT = [0.17, 2.0, 3.81, 5.6];

/* ======== pictures ======== */
const paintSide = (cab) => (x, glow) => {
  if (!glow) {
    steel(x, -0.2, L + 0.2, 0.4, 4.4, seeded(4321));
    fluting(x, -0.1, L + 0.1, 1.02, 1.6, 0.0725); fluting(x, -0.1, 11.72, 2.6, 3.22, 0.069); fluting(x, 13.55, L + 0.1, 2.6, 3.22, 0.069); fluting(x, 11.72, 13.55, 2.807, 3.22, 0.069);
    x.fillStyle = "rgba(48,50,50,0.09)"; x.fillRect(-0.2, 1.02, L + 0.4, 0.58); x.fillRect(-0.2, 2.6, L + 0.4, 0.62);
    x.fillStyle = "#bfc1c0"; x.fillRect(10.55, 1.0, 4.1, 0.6);
    for (const y of [1.0, 1.61, 2.59, 3.23, 4.22]) { x.fillStyle = "rgba(40,40,38,0.42)"; x.fillRect(-0.2, y, L + 0.4, 0.012); x.fillStyle = "rgba(255,255,255,0.4)"; x.fillRect(-0.2, y - 0.01, L + 0.4, 0.008); }
    x.fillStyle = "rgba(40,40,38,0.28)"; for (const d of [7.05, 8.9, 10.85, 14.62]) { x.fillRect(d, 1.62, 0.01, 0.96); x.fillRect(d, 3.24, 0.01, 0.97); }
    x.fillStyle = "rgba(40,40,38,0.35)"; for (const d of [0.05, L - 0.05]) x.fillRect(d, 1, 0.012, 3.3);
  }
  const pane = (d, w, [y0, y1], framed, r = 0.15) => {
    if (!glow) {
      if (framed) { x.fillStyle = "#e2e4e3"; rr(x, d - 0.05, d + w + 0.05, y0 - 0.05, y1 + 0.05, r + 0.04); x.fill(); x.strokeStyle = "rgba(28,28,28,0.7)"; x.lineWidth = 0.018; x.stroke(); x.fillStyle = "#1c1e1f"; rr(x, d - 0.012, d + w + 0.012, y0 - 0.012, y1 + 0.012, r + 0.01); x.fill(); }
      else { x.strokeStyle = "rgba(255,255,255,0.4)"; x.lineWidth = 0.03; rr(x, d - 0.045, d + w + 0.045, y0 - 0.045, y1 + 0.045, r + 0.03); x.stroke(); x.fillStyle = "#17191a"; rr(x, d - 0.03, d + w + 0.03, y0 - 0.03, y1 + 0.03, r + 0.02); x.fill(); }
    }
    glass(x, d, d + w, y0, y1, r, glow);
    if (!glow && w > 1) { x.save(); rr(x, d, d + w, y0, y1, r); x.clip(); x.fillStyle = "rgba(70,92,84,0.35)"; for (let q = 0.1; q < w - 0.2; q += 0.62) { rr(x, d + q, d + q + 0.42, y0 - 0.1, y0 + 0.24, 0.07); x.fill(); } x.restore(); }
  };
  FRONT.forEach((d, i) => { pane(d, WIN, LOW, i === 1 || i === 2); if (i || !cab) pane(d, WIN, HIGH, i === 3); });
  if (cab) { pane(0.27, 1.02, [3.42, 4.04], true, 0.06); if (!glow) { x.fillStyle = "#c9cccc"; x.fillRect(0.76, 3.42, 0.05, 0.62); } }
  REAR.forEach((d, i) => { pane(d, WIN, LOW, i === 1 || i === 4); pane(d, WIN, HIGH, i === 0 || i === 3); });
  if (glow) { for (const d of [12.13, 12.8]) glass(x, d, d + 0.42, 1.8, 2.38, 0.09, true); return; }
  // the grille over the door, the two door leaves with their windows, and a drip rail
  x.fillStyle = "#3b3e3f"; x.fillRect(12.08, 3.42, 1.25, 0.6); x.fillStyle = "#8d9191"; for (let y = 3.45; y < 4.0; y += 0.055) x.fillRect(12.1, y, 1.21, 0.022);
  for (const y of [3.6, 3.82]) { x.fillStyle = "#2c2e2f"; x.beginPath(); x.arc(11.55, y, 0.045, 0, 7); x.fill(); }
  x.fillStyle = "#d3d5d4"; rr(x, 11.85, 13.5, 0.4, 2.72, 0.08); x.fill(); x.strokeStyle = "rgba(30,30,30,0.6)"; x.lineWidth = 0.016; x.stroke(); x.fillStyle = "#2b2d2d"; x.fillRect(11.95, 0.55, 1.45, 2.05);
  for (const d of [11.97, 12.69]) {
    const g = x.createLinearGradient(d, 0, d + 0.69, 0); g.addColorStop(0, "#a3a49f"); g.addColorStop(0.5, "#bbbcb7"); g.addColorStop(1, "#a0a19c"); x.fillStyle = g; x.fillRect(d, 0.57, 0.69, 2.01);
    x.fillStyle = "#1b1d1e"; rr(x, d + 0.12, d + 0.57, 1.77, 2.41, 0.11); x.fill(); glass(x, d + 0.15, d + 0.54, 1.8, 2.38, 0.09); x.fillStyle = "#8a8b87"; x.fillRect(d + (d < 12.5 ? 0.53 : 0.09), 1.38, 0.07, 0.13);
  }
  x.fillStyle = "#c9a233"; x.fillRect(11.93, 0.53, 1.49, 0.035); x.fillStyle = "#c8a13a"; x.fillRect(11.58, 1.3, 0.13, 0.17);
  // road dirt: brown low on the sides and in the flutes, streaks under the windows
  const g = x.createLinearGradient(0, 1.75, 0, 0.48); g.addColorStop(0, "rgba(104,86,62,0)"); g.addColorStop(0.6, "rgba(104,86,62,0.24)"); g.addColorStop(1, "rgba(104,80,52,0.5)"); x.fillStyle = g; x.fillRect(-0.2, 0.4, L + 0.4, 1.35);
  const rand = seeded(99); for (let i = 0; i < 260; i++) { x.fillStyle = "rgba(72,62,48," + (0.03 + rand() * 0.06) + ")"; const y = rand() < 0.5 ? 1.66 : 3.33, h = 0.15 + rand() * 0.55; x.fillRect(rand() * L, y - h, 0.015 + rand() * 0.05, h); }
};
const paintRoof = (x, w, h) => {
  const rand = seeded(5); x.fillStyle = "#cfd3d3"; x.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += h / 44) { const mid = Math.abs(y / h - 0.5) < 0.24; x.fillStyle = "rgba(255,255,255," + (mid ? 0.16 : 0.5) + ")"; x.fillRect(0, y, w, h / 130); x.fillStyle = "rgba(48,52,54," + (mid ? 0.08 : 0.3) + ")"; x.fillRect(0, y + h / 80, w, h / 160); }
  for (let i = 1; i < 12; i++) { x.fillStyle = "rgba(60,62,62,0.28)"; x.fillRect(i * w / 12, 0, Math.max(1, w / 900), h); }
  for (let i = 0; i < 220; i++) { x.fillStyle = "rgba(82,76,66," + (0.02 + rand() * 0.05) + ")"; x.fillRect(rand() * w, rand() * h, w * (0.02 + rand() * 0.12), h * (0.006 + rand() * 0.04)); }
  const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0.2, "rgba(80,74,64,0)"); g.addColorStop(0.5, "rgba(80,74,64,0.18)"); g.addColorStop(0.8, "rgba(80,74,64,0)"); x.fillStyle = g; x.fillRect(0, 0, w, h);
};
// The two ends side by side, seen from outside, z to the viewer's right: the plain end, then the cab's
const END = { z: 1.5, y0: 0.95, y1: 4.86 };
const endUV = (z, y, cab) => [((z + END.z) / (2 * END.z) + (cab ? 1 : 0)) / 2 * 0.998 + 0.001, (y - END.y0) / (END.y1 - END.y0)];
const paintEnds = (x, w, h) => {
  for (const cab of [0, 1]) {
    x.save(); x.beginPath(); x.rect(cab * w / 2, 0, w / 2, h); x.clip(); x.setTransform(w / 4 / END.z, 0, 0, -h / (END.y1 - END.y0), w / 4 + cab * w / 2, h * END.y1 / (END.y1 - END.y0));
    if (cab) {
      x.fillStyle = "#eceae4"; x.fillRect(-2, 0, 4, 5); x.fillStyle = "#cf2229";
      for (let y = -1.45; y < 7; y += 0.8) { x.beginPath(); x.moveTo(-1.6, y - 1.6); x.lineTo(1.6, y + 1.6); x.lineTo(1.6, y + 2.0); x.lineTo(-1.6, y - 1.2); x.fill(); }
      for (const s of [-1, 1]) {
        const a = s > 0 ? 0.8 : -1.4, b = a + 0.6; x.fillStyle = "#121414"; rr(x, a - 0.05, b + 0.05, 3.27, 3.98, 0.15); x.fill(); glass(x, a, b, 3.32, 3.93, 0.11);
        const g = x.createLinearGradient(0, 1.7, 0, 1); g.addColorStop(0, "rgba(90,80,64,0)"); g.addColorStop(1, "rgba(90,78,60,0.4)"); x.fillStyle = g; x.fillRect(s > 0 ? 0.6 : -1.5, 0.95, 0.9, 0.75);
      }
      x.fillStyle = "#55575a"; x.fillRect(-0.62, 0.95, 1.24, 2.5);
    } else {
      steel(x, -1.6, 1.6, 0.9, 4.9, seeded(8)); x.fillStyle = "rgba(120,104,78,0.28)"; x.fillRect(-1.6, 0.9, 3.2, 4);
      for (let z = 0.7; z < 1.45; z += 0.09) for (const s of [-1, 1]) { x.fillStyle = "rgba(40,40,38,0.35)"; x.fillRect(s * z, 1, 0.02, 3.5); }
    }
    // the end door, with its window
    x.fillStyle = "#6b6c69"; x.fillRect(-0.45, 0.95, 0.9, 2.12); x.fillStyle = "#8b8c88"; x.fillRect(-0.4, 0.98, 0.8, 2.04); x.fillStyle = "#d0d2d0"; rr(x, -0.26, 0.26, 2.08, 2.9, 0.09); x.fill(); glass(x, -0.22, 0.22, 2.12, 2.86, 0.07); x.fillStyle = "#4a4b49"; x.fillRect(-0.38, 1.96, 0.76, 0.03); x.fillRect(0.24, 1.7, 0.07, 0.2);
    x.restore();
  }
};

/* ======== geometry ======== */
const GRIME = 0x8f8b83, DARK = 0x2b2927, FRAME = 0x6b6963;
function truck(B, tx, far) {
  const R = GALLERY_CAR.wheelRadius, H = GALLERY_CAR.wheelbase / 2;
  for (const s of [-1, 1]) {
    const z = (a, b) => (s > 0 ? [a, b] : [-b, -a]);
    for (const e of [-1, 1]) B.wheel(tx + e * H, s, R, far);
    if (far) { B.box(tx - 1.7, tx + 1.7, 0.42, 0.78, ...z(0.98, 1.12), FRAME); continue; }
    // a cast outside frame: high over the axle boxes, low between them
    B.plate([[-1.72, 0.3], [-1.72, 0.8], [-1.6, 0.92], [-1.0, 0.92], [-0.82, 0.62], [-0.62, 0.42], [0.62, 0.42], [0.82, 0.62], [1.0, 0.92], [1.6, 0.92], [1.72, 0.8], [1.72, 0.3], [1.5, 0.22], [1.08, 0.22], [0.92, 0.3], [0.7, 0.2], [-0.7, 0.2], [-0.92, 0.3], [-1.08, 0.22], [-1.5, 0.22]].map(([a, b]) => [tx + a, b]), ...z(1.0, 1.12), GRIME);
    for (const e of [-1, 1]) {
      B.box(tx + e * H - 0.2, tx + e * H + 0.2, 0.3, 0.72, ...z(1.12, 1.17), 0x4b4844); B.cyl(tx + e * H, R, s * 1.19, 0.12, 0.08, "z", 0x77736b, 10);
      B.cyl(tx + e * 0.52, 0.62, s * 1.1, 0.11, 0.4, "y", 0x55514b, 9); B.cyl(tx + e * 0.52, 0.62, s * 1.1, 0.135, 0.05, "y", 0x8a867d, 9);
    }
    B.box(tx - 0.42, tx + 0.42, 0.72, 0.92, ...z(0.9, 1.2), 0x5a564f); B.rod([tx - 0.3, 0.56, s * 1.18], [tx + 0.8, 0.56, s * 1.18], 0.055, 0x77736b, 7);
  }
  B.box(tx - 0.3, tx + 0.3, 0.45, 0.95, -0.95, 0.95, DARK);
}
function buildGeometry(THREE, far, pic) {
  const G = {}, make = (key, fn, colors) => { const B = bagOf(THREE); fn(B); G[key] = B.done(colors); }, A = far ? ARCH_FAR : ARCH;
  const spans = [[0, CUT[0]], [CUT[0], CUT[1]], [CUT[1], L]];
  const side = (cab) => (B) => {
    for (const s of [1, -1]) {
      const at = (row, d, y) => [l - d, y, s * W, ...pic.uv(row, d, y)];
      spans.forEach(([a, b], i) => { const row = i ? i + 1 : cab ? 1 : 0; B.sheet([FLOOR, EAVE].map((y) => [a, b].map((d) => at(row, d, y)))); });
      B.sheet([[at(2, 10.55, SKIRT), at(2, 14.65, SKIRT)], [at(2, 10.2, FLOOR), at(2, 15.0, FLOOR)]]);        // the dropped skirt at the door
    }
  };
  make("sideCoach", side(false)); make("sideCab", side(true));
  const arch = [...A, ...A.slice(0, -1).reverse().map(([y, z]) => [y, -z])], n = arch.length - 1;
  make("roof", (B) => B.sheet(arch.map(([y, z], i) => [-l, l].map((x) => [x, y, z, (x + l) / L, i / n]))));
  const outline = [[FLOOR, W], ...A], end = (B, x, cab) => B.sheet(outline.map(([y, z]) => [-1, 1].map((q) => [x, y, q * z, ...endUV((x > 0 ? -1 : 1) * q * z, y, cab)])));
  make("endsCoach", (B) => { end(B, l, 0); end(B, -l, 0); });
  make("endsCab", (B) => { end(B, l, 1); end(B, -l, 0); const p = (z, y) => [l + 0.13, y, -z, ...endUV(z, y, 1)]; B.sheet([[p(-0.6, 3.5), p(0.6, 3.5)], [p(-0.6, 4.72), p(0.6, 4.72)]]); });
  const T = GALLERY_CAR.truckCentres / 2, STEEL = 0xaeb1af;
  const diaphragm = (B, e) => {                                       // the rubber-faced frame round an end door
    const a = e * (l - 0.03), b = e * (l + 0.24), [x0, x1] = a < b ? [a, b] : [b, a];
    for (const s of [-1, 1]) B.box(x0, x1, 1.0, 3.3, s > 0 ? 0.5 : -0.64, s > 0 ? 0.64 : -0.5, 0x3a3936); B.box(x0, x1, 3.12, 3.34, -0.5, 0.5, 0x3a3936); B.box(x0, x1, 0.96, 1.04, -0.5, 0.5, 0x6d6c68);
  };
  const common = (B) => {
    B.box(-l + 0.06, l - 0.06, 0.86, 1.02, -1.4, 1.4, DARK); B.box(-2.25, 2.05, 0.5, 0.88, -1.42, 1.42, DARK);
    B.quad([[l - 10.2, 1.0, 1.42], [l - 10.55, 0.5, 1.42], [l - 10.55, 0.5, -1.42], [l - 10.2, 1.0, -1.42]], DARK); B.quad([[l - 15, 1.0, 1.42], [l - 14.65, 0.5, 1.42], [l - 14.65, 0.5, -1.42], [l - 15, 1.0, -1.42]], DARK);
    for (const t of [-T, T]) truck(B, t, far);
    for (const [x0, x1, y0, z0, z1, c] of [[5.35, 6.4, 0.5, 0.55, 1.36, 0x55524c], [3.0, 4.2, 0.5, 0.5, 1.36, 0x4a4741], [4.9, 6.5, 0.45, -1.36, -0.5, 0x4a4741], [-5.6, -4.4, 0.48, 0.5, 1.36, 0x55524c], [-6.3, -3.4, 0.55, -1.36, -0.6, 0x4a4741]]) B.box(x0, x1, y0, 0.88, z0, z1, c);
    B.box(-l - 0.28, -l + 0.4, 0.68, 0.94, -0.17, 0.17, 0x47413c); diaphragm(B, -1);
    // the roof's low hood by the door, and its small vents and shoulder grilles
    B.box(-1.9, 1.5, 4.7, 4.88, -0.5, 0.5, 0xb9bcbb);
    if (far) return;
    for (const [x, z] of [[l - 5.2, 0.35], [l - 8, -0.35], [-l + 3, 0.3], [-l + 7.5, -0.3]]) B.cyl(x, 4.84, z, 0.13, 0.12, "y", 0x86898a, 10);
    for (const x of [l - 4.6, l - 9.7, -2.2, -l + 2.2]) for (const s of [-1, 1]) B.prism([[x - 0.18, 4.42, s * 1.475], [x + 0.18, 4.42, s * 1.475], [x + 0.18, 4.6, s * 1.24], [x - 0.18, 4.6, s * 1.24]], [[x - 0.18, 4.4, s * 1.44], [x + 0.18, 4.4, s * 1.44], [x + 0.18, 4.57, s * 1.2], [x - 0.18, 4.57, s * 1.2]], 0x7b7f80);
    B.cyl(-7.0 + 1.9, 0.66, 1.02, 0.24, 0.9, "x", 0x5f5b54, 12); B.cyl(2.45, 0.7, -0.95, 0.2, 0.8, "x", 0x5f5b54, 12);
    for (const s of [-1, 1]) {
      B.box(l - 13.6, l - 11.8, 2.735, 2.775, s > 0 ? W - 0.03 : -W - 0.05, s > 0 ? W + 0.05 : -W + 0.03, STEEL);              // drip rail over the door
      for (const e of [-1, 1]) for (const y of [1.28, 1.54]) B.path([[e * (l - 0.1), y, s * W], [e * (l - 0.1), y, s * (W + 0.07)], [e * (l - 0.6), y, s * (W + 0.07)], [e * (l - 0.6), y, s * W]], 0.013, 0xc4c7c6, 4);
      for (const e of [-1, 1]) for (const x of [0.12, 0.52]) B.rod([e * (l - x), 0.45, s * 1.38], [e * (l - x), 0.95, s * 1.38], 0.018, 0x8d8f8d, 4);
      for (const e of [-1, 1]) B.box(Math.min(e * (l - 0.12), e * (l - 0.52)), Math.max(e * (l - 0.12), e * (l - 0.52)), 0.43, 0.47, s * 1.38 - 0.06, s * 1.38 + 0.06, 0x8d8f8d);
    }
    for (const s of [-1, 1]) B.path([[-l - 0.02, 0.85, s * 0.45], [-l - 0.14, 0.45, s * 0.5], [-l - 0.24, 0.42, s * 0.4]], 0.028, 0x1b1a19, 5);
  };
  make("partsCoach", (B) => { common(B); B.box(l - 0.4, l + 0.28, 0.68, 0.94, -0.17, 0.17, 0x47413c); diaphragm(B, 1); }, true);
  make("partsCab", (B) => {
    common(B); const POST = 0x7d7f7c, F = 0x6a6c69;
    for (const s of [-1, 1]) {
      const z = (a, b) => (s > 0 ? [a, b] : [-b, -a]);
      B.box(l - 0.03, l + 0.3, 0.985, 4.62, ...z(0.6, 0.7), POST);                                                       // tall posts each side of the door
      B.box(l - 0.03, l + 0.5, 0.96, 3.36, ...z(0.46, 0.595), F);                                                 // the door frame, standing out from the end
      B.box(l - 0.03, l + 0.12, 1.5, 1.6, ...z(0.72, 1.46), 0x8a8c89);                                                 // a step across the stripes
    }
    B.prism([[l + 0.5, 3.1, -0.6], [l + 0.5, 3.1, 0.6], [l + 0.5, 3.36, 0.6], [l + 0.5, 3.46, 0], [l + 0.5, 3.36, -0.6]], [[l, 3.1, -0.6], [l, 3.1, 0.6], [l, 3.36, 0.6], [l, 3.46, 0], [l, 3.36, -0.6]], F);
    B.box(l - 0.03, l + 0.62, 0.92, 0.99, -0.58, 0.58, 0x77797a); B.box(l - 0.4, l + 0.28, 0.66, 0.92, -0.19, 0.19, 0x47413c);
    B.box(l - 0.03, l + 0.15, 4.7, 4.78, -0.6, 0.6, POST);
    // the light gray blade under the end
    for (const s of [-1, 1]) B.quad([[l + 0.22, 0.17, 0], [l + 0.02, 0.17, s * 1.36], [l - 0.1, 0.6, s * 1.36], [l + 0.06, 0.6, 0]], 0xa3a39d);
    B.box(l - 0.16, l - 0.05, 0.5, 0.92, -1.2, 1.2, DARK);
    if (far) { B.box(l - 0.75, l - 0.3, 4.68, 4.96, -0.9, -0.5, 0x26282a); return; }
    B.cyl(l - 1.0, 0.72, 1.15, 0.13, 0.22, "y", 0x9c9789, 10, 0.07);
    // the horn, off center on the roof, in its guard
    for (const [x, z, y] of [[0, -0.88, 4.87], [0.04, -0.7, 4.95], [0, -0.52, 4.92]]) { B.cyl(l - 0.42 + x, y, z, 0.035, 0.4, "x", 0x232527, 8, 0.045); B.cyl(l - 0.18 + x, y, z, 0.05, 0.14, "x", 0x2c2f31, 10, 0.1); }
    B.box(l - 0.62, l - 0.5, 4.66, 4.9, -0.92, -0.48, 0x5a5d5d); B.path([[l - 0.05, 4.55, -1.05], [l - 0.15, 5.02, -1.0], [l - 0.7, 5.02, -1.0], [l - 0.8, 4.6, -1.05]], 0.014, 0xa9acab, 4);
    for (const s of [-1, 1]) {                                          // mirrors, wipers, grab irons and hoses
      B.box(l - 0.34, l - 0.27, 3.45, 3.95, s > 0 ? W + 0.03 : -W - 0.27, s > 0 ? W + 0.27 : -W - 0.03, 0xc7cac8); B.rod([l + 0.03, 4.12, s * 1.15], [l + 0.05, 3.55, s * 1.02], 0.012, 0x232527, 4);
      B.path([[l, 2.45, s * 0.76], [l + 0.07, 2.45, s * 0.76], [l + 0.07, 1.75, s * 0.76], [l, 1.75, s * 0.76]], 0.014, 0xcfd1cf, 4);
      B.path([[l + 0.02, 0.9, s * 0.42], [l + 0.2, 0.45, s * 0.52], [l + 0.3, 0.4, s * 0.4]], 0.03, 0x1b1a19, 5);
    }
  }, true);
  const lamps = (lead) => (B) => {
    const m = far ? 8 : 14, disc = (x, z, y, r, c) => B.fan([[x, y, -z], ...Array.from({ length: m + 1 }, (_, i) => [x, y + r * Math.sin(i / m * 2 * Math.PI), -z + r * Math.cos(i / m * 2 * Math.PI)])], c);
    const f = l + 0.13;
    for (const s of [-1, 1]) { disc(f + 0.016, s * 0.1, 4.36, 0.1, 0x1c1e1f); disc(f + 0.026, s * 0.1, 4.36, 0.082, lead ? 0xfff2cf : 0xa7a9a4); disc(l + 0.016, s * 1.02, 1.95, 0.105, 0x55585a); disc(l + 0.026, s * 1.02, 1.95, 0.08, lead ? 0xfff6e0 : 0xc3c6c4); disc(l + 0.016, s * 1.02, 2.95, 0.09, 0xb7b9b6); disc(l + 0.026, s * 1.02, 2.95, 0.068, lead ? 0x74201f : 0xff2a30); }
    disc(f + 0.016, 0, 3.98, 0.1, 0x3a3d3e); disc(f + 0.026, 0, 3.98, 0.07, 0x191b1c);
  };
  make("lampsLead", lamps(true), true); make("lampsTail", lamps(false), true);
  return G;
}

export const galleryKit = (THREE, far) => once(THREE, "gallery-" + far, () => {
  const px = far ? 1024 : 2048, row = (a, b, y0, cab) => ({ a, b, y0, y1: EAVE, paint: paintSide(cab) });
  const pic = rowPicture(THREE, px, [row(0, CUT[0], FLOOR, false), row(0, CUT[0], FLOOR, true), row(...CUT, SKIRT, false), row(CUT[1], L, FLOOR, false)]);
  return {
    GEO: buildGeometry(THREE, far, pic),
    MAT: {
      ...shared(THREE), side: std(THREE, "car-side", { map: pic.map, emissiveMap: pic.glow(), emissive: 0xffffff, emissiveIntensity: 0.75, roughness: 0.42, color: 0xdcdcd8 }),
      roof: std(THREE, "car-roof", { map: canvasTexture(THREE, px / 2, px / 8, paintRoof), roughness: 0.55, color: 0xe6e6e3 }), ends: std(THREE, "car-ends", { map: canvasTexture(THREE, far ? 768 : 1536, far ? 512 : 1024, paintEnds) }),
    },
  };
});
// One car, its front at +x. letters comes from lettering(); index is the car's place in it
export function galleryCar(THREE, { cab, far, letters, index, number, lead = true }) {
  const { GEO, MAT } = galleryKit(THREE, far), g = new THREE.Group(), kind = cab ? "Cab" : "Coach", add = (geo, mat, name, shadow) => mesh(THREE, g, geo, mat, name, shadow);
  add(GEO["side" + kind], MAT.side, "car-side"); add(GEO.roof, MAT.roof, "car-roof"); add(GEO["ends" + kind], MAT.ends, "car-ends"); add(GEO["parts" + kind], MAT.parts, "car-parts");
  if (cab) add(lead ? GEO.lampsLead : GEO.lampsTail, MAT.lamps, "car-lamps", false);
  const B = bagOf(THREE); for (const s of [1, -1]) { const at = (d0, d1, y0, y1, key) => sideSign(B, l, W + 0.012, s, d0, d1, y0, y1, letters.at(key)); at(7.08, 10.82, 2.6, 3.223, "panel"); at(10.88, 11.5, 1.98, 2.22, index); at(10.95, 11.55, 1.12, 1.305, "plate"); at(13.75, 13.95, 2.0, 2.2, "access"); }
  add(B.done(), letters.mat, "lettering", false);
  g.name = "metra-" + kind.toLowerCase() + "-" + number; g.userData = { kind: cab ? "cab car" : "coach", number, length: GALLERY_CAR.pitch, truckCentres: GALLERY_CAR.truckCentres };
  return g;
}
