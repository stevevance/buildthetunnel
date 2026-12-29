/*
 * Metra's F40PH-3 locomotive, nose at local +x. s is metres back from the nose's corners along the side, z is to the viewer's
 * right on a picture of the front, y is up from the rail. Two liveries: "current" (as no. 125) and "blue" (as nos. 133, 161).
 * Sources and assumptions: ../metra-up-train.md.
 */
import { canvasTexture, seeded, glass } from "../kit.js";
import { once, std, shared, bagOf, rowPicture, sideSign, mesh, rr } from "./common.js";

export const F40PH = { length: 17.12, height: 4.76, halfWidth: 1.5, truckCentres: 10.06, wheelbase: 2.743, wheelRadius: 0.508 };
const X0 = 7.55, LEN = 15.4, W = F40PH.halfWidth, SILL = 1.58, WALL = 3.97, ROOF = 4.5, RW = 1.0, SLOPE = Math.hypot(ROOF - WALL, W - RW), DECK = 3.2, BAND = 2.94;
const LIVERY = {
  current: { low: "#2453ab", up: "#1f2328", edge: "#434b54", brow: "#1f2328", frame: "#d9402c", nose: "#1f2328", stripe: true, slant: 3, period: 0.45, shift: 0.08 },
  blue: { low: "#3a76bb", up: "#3a76bb", edge: "#bd4a3e", brow: "#cf3f2c", frame: "#cf3f2c", nose: "#3a76bb", stripe: false, slant: 1.4, period: 0.58, shift: 0 },
};
const RED = "#dd4230", RED2 = "#a92a2b";

/* ======== pictures ======== */
// The side wall, and above y = 3.97 the sloping roof edge laid flat
const paintSide = (c) => (x, glow) => {
  const TOP = WALL + SLOPE, line = (d, y0, y1) => { x.fillStyle = "rgba(0,0,0,0.42)"; x.fillRect(d, y0, 0.02, y1 - y0); x.fillStyle = "rgba(255,255,255,0.2)"; x.fillRect(d + 0.02, y0, 0.014, y1 - y0); };
  if (glow) { glass(x, 1.33, 1.93, 3.3, 3.82, 0.07, true); return; }
  const poly = (pts, color) => { x.fillStyle = color; x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.fill(); };
  x.fillStyle = c.up; x.fillRect(-1, 1, 18, 4); x.fillStyle = c.edge; x.fillRect(-1, WALL, 18, 1); x.fillStyle = c.low; x.fillRect(-1, 1, 18, (c.stripe ? BAND : WALL) - 1);
  if (c.stripe) {                                                       // the band runs back, then turns up over the roof edge near the rear
    poly([[13.1, BAND], [14.55, BAND + 1.0], [14.55, 5], [16, 5], [16, BAND]], c.low);
    poly([[-1, BAND], [13.15, BAND], [14.6, 3.85], [14.6, 5], [13.55, 5], [13.55, 3.75], [12.85, DECK], [-1, DECK]], RED);
    x.strokeStyle = RED2; x.lineWidth = 0.055; x.beginPath(); x.moveTo(-1, 3.075); x.lineTo(13.0, 3.075); x.lineTo(14.05, 3.8); x.lineTo(14.05, 5); x.stroke();
  }
  for (let d = 4.0; d < 15.2; d += 0.56) line(d, 1.68, d > 5.1 && d < 7.7 ? 3.9 : 3.36);
  for (const d of [5.15, 7.6, 9.78, 12.4, 14.5]) line(d, WALL, TOP);
  x.fillStyle = "rgba(0,0,0,0.35)"; x.fillRect(3.9, 3.385, 11.5, 0.02); x.fillRect(-0.2, WALL - 0.012, 16, 0.024);
  const grille = (a, b, y0, y1, n) => { x.fillStyle = "#0d0f11"; x.fillRect(a, y0, b - a, y1 - y0); x.fillStyle = "rgba(128,134,138,0.34)"; const step = (b - a) / n; for (let i = 0; i < n; i++) x.fillRect(a + (i + 0.3) * step, y0, step * 0.35, y1 - y0); x.strokeStyle = "rgba(150,155,158,0.4)"; x.lineWidth = 0.022; x.strokeRect(a, y0, b - a, y1 - y0); };
  grille(3.75, 5.0, 3.45, 3.93, 26); grille(3.75, 5.0, WALL + 0.06, TOP - 0.1, 26); grille(7.75, 9.65, 3.45, 3.92, 38);
  for (const a of [9.88, 11.4, 12.92]) { grille(a, a + 1.44, 3.48, WALL - 0.02, 30); grille(a, a + 1.44, WALL + 0.03, TOP - 0.05, 30); if (c.stripe && a > 12) { x.fillStyle = "rgba(200,52,40,0.42)"; x.fillRect(13.5, 3.48, 0.86, 1.2); } }
  x.fillStyle = "#0d0f11"; for (let i = 0; i < 4; i++) x.fillRect(6.15, 3.5 + i * 0.075, 0.34, 0.035);
  // the cab: two windows, the door, and the hatch and lines on the nose
  for (const [a, b] of [[1.33, 1.93], [2.03, 2.52]]) { x.fillStyle = "#0a0c0e"; rr(x, a - 0.05, b + 0.05, 3.25, 3.87, 0.09); x.fill(); glass(x, a, b, 3.3, 3.82, 0.07); }
  x.strokeStyle = "rgba(0,0,0,0.5)"; x.lineWidth = 0.022; x.strokeRect(0.75, 1.75, 1.95, 0.78); line(1.72, 1.77, 2.51); line(1.02, 1.62, 3.3);
  x.fillStyle = "rgba(0,0,0,0.38)"; x.fillRect(2.98, 1.62, 0.06, 2.3); x.fillRect(3.66, 1.62, 0.06, 2.3); x.fillStyle = "rgba(0,0,0,0.16)"; x.fillRect(3.04, 1.62, 0.62, 2.3); x.fillStyle = "#0a0c0e"; rr(x, 3.14, 3.56, 3.27, 3.82, 0.05); x.fill(); glass(x, 3.17, 3.53, 3.3, 3.79, 0.04);
  x.fillStyle = "rgba(0,0,0,0.4)"; for (const y of [1.95, 2.3]) x.fillRect(3.1, y, 0.5, 0.05);
  x.fillStyle = "#e4e6e4"; x.fillRect(-1, 1.5, 18, 0.135);
  const rand = seeded(17), g = x.createLinearGradient(0, 2.3, 0, 1.58); g.addColorStop(0, "rgba(96,84,66,0)"); g.addColorStop(1, "rgba(96,84,66,0.3)"); x.fillStyle = g; x.fillRect(-1, 1.5, 18, 0.8);
  for (let i = 0; i < 200; i++) { x.fillStyle = (rand() < 0.5 ? "rgba(255,255,255," : "rgba(20,18,16,") + (0.02 + rand() * 0.045) + ")"; const h = 0.2 + rand() * 0.9; x.fillRect(rand() * LEN, 1.6 + rand() * 2.6, 0.02 + rand() * 0.1, h); }
};
const FZ = 1.53, FY = [1.56, 4.54];
const frontUV = (z, y) => [(z + FZ) / (2 * FZ), (y - FY[0]) / (FY[1] - FY[0])];
const paintFront = (c) => (x, w, h) => {
  x.setTransform(w / 2 / FZ, 0, 0, -h / (FY[1] - FY[0]), w / 2, h * FY[1] / (FY[1] - FY[0]));
  const both = (pts, color) => { for (const s of [-1, 1]) { x.save(); x.beginPath(); x.rect(s > 0 ? 0 : -2, 0, 2, 6); x.clip(); x.fillStyle = color; x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(s * a, b) : x.moveTo(s * a, b))); x.fill(); x.restore(); } };
  x.fillStyle = "#eceae4"; x.fillRect(-2, 1, 4, 4);
  const back = (y) => (y - 1.72) / c.slant;
  for (let k = -6; k < 5; k++) { const u = c.shift + k * c.period; both([[u + back(1.5), 1.5], [u + c.period / 2 + back(1.5), 1.5], [u + c.period / 2 + back(4), 4], [u + back(4), 4]], "#d0242b"); }
  if (c.stripe) {
    both([[-0.01, 2.44], [0.44, 2.44], [0.54, BAND], [1.6, BAND], [1.6, 5], [-0.01, 5]], RED);
    both([[-0.01, 2.53], [0.38, 2.53], [0.51, 3.05], [1.6, 3.05], [1.6, 5], [-0.01, 5]], RED2); both([[-0.01, 2.58], [0.345, 2.58], [0.475, 3.1], [1.6, 3.1], [1.6, 5], [-0.01, 5]], RED);
    both([[-0.01, 2.66], [0.29, 2.66], [0.46, DECK], [1.6, DECK], [1.6, 5], [-0.01, 5]], c.nose);
  } else both([[-0.01, 3.34], [1.6, 3.19], [1.6, 5], [-0.01, 5]], c.nose);
  x.fillStyle = c.low; x.fillRect(-2, 1, 4, 0.72);
  both([[-0.01, 3.52], [1.6, 3.37], [1.6, 5], [-0.01, 5]], c.stripe ? c.nose : c.low); x.fillStyle = c.brow; x.fillRect(-2, 3.985, 4, 1);
  for (const s of [-1, 1]) {                                            // the two windshields
    const pane = (m) => { x.beginPath(); [[0.1 - m, 3.56 - m], [1.38 + m, 3.47 - m], [1.32 + m, 3.93 + m], [0.1 - m, 3.93 + m]].forEach(([a, b], i) => (i ? x.lineTo(s * a, b) : x.moveTo(s * a, b))); x.closePath(); };
    x.fillStyle = "#0c0e10"; x.lineJoin = "round"; x.strokeStyle = "#0c0e10"; x.lineWidth = 0.05; pane(0.02); x.fill(); x.stroke();
    const g = x.createLinearGradient(0, 3.95, s * 0.5, 3.45); g.addColorStop(0, "#1f282d"); g.addColorStop(0.5, "#3c4a52"); g.addColorStop(1, "#28333a"); x.fillStyle = g; pane(-0.015); x.fill();
    x.fillStyle = "rgba(190,205,212,0.13)"; x.beginPath(); x.moveTo(s * 0.5, 3.93); x.lineTo(s * 0.75, 3.93); x.lineTo(s * 0.5, 3.52); x.lineTo(s * 0.25, 3.53); x.fill();
    x.fillStyle = c.frame; x.fillRect(s > 0 ? 0.2 : -0.96, 4.06, 0.76, 0.36);
  }
  const g = x.createLinearGradient(0, 2.1, 0, 1.6); g.addColorStop(0, "rgba(96,84,66,0)"); g.addColorStop(1, "rgba(96,84,66,0.26)"); x.fillStyle = g; x.fillRect(-2, 1.5, 4, 0.6);
};

/* ======== geometry ======== */
// Points on the three planes of the front, e metres proud of them
const onNose = (z, y, e = 0) => [X0 + 0.35 - 0.23333 * Math.abs(z) - 0.085 * (y - SILL) + e, y, -z];
const onGlass = (z, y, e = 0) => [X0 - 0.8 - 0.3125 * (y - 3.52) - 0.16667 * Math.abs(z) + e, y, -z];
const onBrow = (z, y, e = 0) => [X0 - 0.95 - 0.2 * (y - 4) - 0.16667 * Math.abs(z) + e, y, -z];
const DARK = 0x272523, IRON = 0x48443f, WHITE = 0xe6e8e6, STEEL = 0xa9acaa;
/*
 * EMD's Blomberg truck, after the photo of no. 173: a cast side frame outside the wheels, arched over each axle box, coil springs either
 * side of the box, the swing hanger with its spring plank at the middle, and a brake cylinder on top of the frame. lead is the end (1 or
 * -1) nearer the locomotive's nose, where the photo shows the cylinder. Sizes by eye but for the wheelbase and wheels.
 */
function wheelset(THREE, B, x, R) {
  // from the back face out: flange, tread, rim, dished web, hub [radius, distance from the track's middle]
  const outline = [[0.1, 0.68], [R - 0.1, 0.68], [R + 0.012, 0.683], [R + 0.026, 0.694], [R + 0.024, 0.704], [R + 0.004, 0.716], [R, 0.73], [R - 0.004, 0.812], [R - 0.014, 0.82], [R - 0.078, 0.82], [R - 0.092, 0.785], [0.2, 0.765], [0.165, 0.83], [0.09, 0.83]];
  for (const s of [-1, 1]) for (const [from, to, color] of [[0, 4, 0x4a4541], [4, 8, 0x9b9893], [8, 10, 0x5b554f], [10, 13, 0x3a3531]]) {
    const g = new THREE.LatheGeometry(outline.slice(from, to + 1).map(([r, z]) => new THREE.Vector2(r, z)), 44);
    g.rotateX(Math.PI / 2); if (s < 0) g.rotateY(Math.PI); g.translate(x, R, 0); B.add(g, color);
  }
  B.cyl(x, R, 0, 0.085, 1.4, "z", 0x4a4541, 10);
}
function truck(THREE, B, tx, far, lead) {
  const R = F40PH.wheelRadius, H = F40PH.wheelbase / 2, CAST = 0x504a44, LIGHT = 0x6a635b, DEEP = 0x35312d;
  if (!far) for (const e of [-1, 1]) wheelset(THREE, B, tx + e * H, R);
  for (const s of [-1, 1]) {
    const z = (a, b) => (s > 0 ? [a, b] : [-b, -a]);
    if (far) { for (const e of [-1, 1]) B.wheel(tx + e * H, s, R, far); B.box(tx - 1.9, tx + 1.9, 0.45, 0.95, ...z(0.98, 1.14), IRON); continue; }
    const half = [[0, 0.98], [0.62, 0.98], [0.98, 1.1], [1.78, 1.1], [2.06, 1.02], [2.06, 0.86], [1.9, 0.84], [1.66, 0.8], [1.64, 0.33], [1.56, 0.33], [1.56, 0.78], [1.18, 0.78], [1.18, 0.33], [1.1, 0.33], [1.08, 0.8], [0.86, 0.78], [0.66, 0.64], [0, 0.64]];
    const frame = [...half, ...half.slice(1, -1).reverse().map(([a, b]) => [-a, b])];
    B.plate(frame.map(([a, b]) => [tx + a, b]), ...z(0.99, 1.13), CAST);
    B.box(tx - 1.78, tx - 0.98, 1.1, 1.125, ...z(0.95, 1.17), LIGHT); B.box(tx + 0.98, tx + 1.78, 1.1, 1.125, ...z(0.95, 1.17), LIGHT);     // the frame's top flange over each axle
    for (const e of [-1, 1]) {
      const x = tx + e * H;
      B.box(x - 0.17, x + 0.17, 0.33, 0.72, ...z(0.94, 1.2), CAST); B.box(x - 0.42, x + 0.42, 0.38, 0.45, ...z(0.97, 1.15), CAST);          // axle box, and the wings its springs stand on
      B.cyl(x, R, s * 1.22, 0.165, 0.06, "z", LIGHT, 16); B.cyl(x, R, s * 1.262, 0.1, 0.04, "z", 0x7b746b, 14);                             // its round cover
      for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + 0.3; B.cyl(x + 0.13 * Math.cos(a), R + 0.13 * Math.sin(a), s * 1.254, 0.014, 0.02, "z", 0x2e2a27, 5); }
      B.box(x - 0.23, x + 0.23, 0.285, 0.33, ...z(1.0, 1.12), DEEP);                                                                       // the tie bar under the box
      for (const k of [-0.345, 0.345]) { B.cyl(x + k, 0.62, s * 1.06, 0.05, 0.34, "y", DEEP, 8); for (let i = 0; i < 5; i++) B.cyl(x + k, 0.482 + i * 0.066, s * 1.06, 0.083, 0.034, "y", LIGHT, 10); }   // coil springs
      B.box(x - e * 0.62, x - e * 0.62 + 0.07, 0.36, 0.7, ...z(0.7, 0.84), 0x2b2725); B.rod([x - e * 0.585, 0.68, s * 0.8], [x - e * 0.585, 1.02, s * 0.9], 0.028, DEEP, 6);   // brake shoe and its hanger
      B.path([[tx + e * 1.98, 1.24, s * 0.86], [tx + e * 2.0, 0.6, s * 0.8], [tx + e * 1.93, 0.13, s * 0.765]], 0.022, DEEP, 6);              // sand pipe to the rail
    }
    // the swing hanger: two links down to the spring plank, the leaf springs on it, and the bolster's end on them
    for (const k of [-1, 1]) { B.box(tx + k * 0.5 - 0.045, tx + k * 0.5 + 0.045, 0.3, 0.92, ...z(1.14, 1.2), LIGHT); B.cyl(tx + k * 0.5, 0.88, s * 1.215, 0.055, 0.05, "z", 0x7b746b, 10); B.cyl(tx + k * 0.5, 0.34, s * 1.215, 0.055, 0.05, "z", 0x7b746b, 10); }
    B.box(tx - 0.6, tx + 0.6, 0.24, 0.3, ...z(0.92, 1.24), CAST);
    for (let i = 0; i < 5; i++) B.box(tx - 0.44 + i * 0.055, tx + 0.44 - i * 0.055, 0.302 + i * 0.05, 0.34 + i * 0.05, ...z(0.98, 1.17), i % 2 ? DEEP : LIGHT);
    B.box(tx - 0.24, tx + 0.24, 0.55, 0.66, ...z(0.9, 1.19), CAST); B.box(tx - 0.3, tx + 0.3, 0.98, 1.06, ...z(0.95, 1.17), CAST);
    // the brake cylinder, held to the frame's top, pushing a lever that hangs beside the wheel
    const cx = tx + lead * 1.32, cz = s * 1.17, cy = 1.255 - 0.02;
    B.box(cx - 0.17, cx + 0.17, 1.12, 1.16, ...z(1.08, 1.26), CAST); B.cyl(cx, cy, cz, 0.105, 0.36, "x", 0x8a837a, 14); for (const k of [-0.19, 0.19]) B.cyl(cx + k, cy, cz, 0.118, 0.025, "x", LIGHT, 14);
    B.rod([cx - lead * 0.2, cy, cz], [cx - lead * 0.52, cy - 0.02, cz], 0.026, 0x9b958c, 7); B.prism([[cx - lead * 0.49, 1.27, cz + s * 0.03], [cx - lead * 0.57, 1.27, cz + s * 0.03], [cx - lead * 0.66, 0.6, cz + s * 0.03], [cx - lead * 0.6, 0.6, cz + s * 0.03]], [[cx - lead * 0.49, 1.27, cz - s * 0.02], [cx - lead * 0.57, 1.27, cz - s * 0.02], [cx - lead * 0.66, 0.6, cz - s * 0.02], [cx - lead * 0.6, 0.6, cz - s * 0.02]], LIGHT);
    // the damper across the other axle
    B.rod([tx - lead * 1.0, 1.13, s * 1.2], [tx - lead * 1.62, 0.6, s * 1.23], 0.026, 0x8a837a, 7); B.rod([tx - lead * 1.0, 1.13, s * 1.2], [tx - lead * 1.32, 0.857, s * 1.215], 0.045, DEEP, 9);
  }
  B.box(tx - 0.3, tx + 0.3, 0.55, 1.3, -0.99, 0.99, DARK);                                                                                  // the bolster, up to the underframe
  if (!far) for (const e of [-1, 1]) { B.box(tx + e * 0.78 - 0.36, tx + e * 0.78 + 0.36, 0.22, 0.86, -0.56, 0.56, 0x2b2826); B.box(tx + e * 2.0 - 0.06, tx + e * 2.0 + 0.06, 0.86, 1.02, -1.0, 1.0, CAST); }   // traction motors, and the frame's end beams
}
function buildGeometry(THREE, far, pic, c) {
  const G = {}, make = (key, fn, colors) => { const B = bagOf(THREE); fn(B); G[key] = B.done(colors); }, hex = (h) => parseInt(h.slice(1), 16);
  make("side", (B) => {
    for (const s of [1, -1]) {
      const at = (row, d, y) => [X0 - d, y, s * W, ...pic.uv(row, d, y)], up = (row, d, t) => [X0 - d, WALL + t * (ROOF - WALL), s * (W - t * (W - RW)), ...pic.uv(row, d, WALL + t * SLOPE)];
      B.sheet([[at(0, 0, SILL), at(0, 1.006, SILL)], [at(0, 0.1377, DECK), at(0, 1.006, 3.38)]]);
      B.sheet([[at(0, 1.006, SILL), at(0, LEN / 2, SILL)], [at(0, 1.006, 3.38), at(0, LEN / 2, 3.38)], [at(0, 1.194, WALL), at(0, LEN / 2, WALL)]]); B.sheet([[at(1, LEN / 2, SILL), at(1, LEN, SILL)], [at(1, LEN / 2, WALL), at(1, LEN, WALL)]]);
      B.sheet([[up(0, 1.194, 0), up(0, LEN / 2, 0)], [up(0, 1.217, 1), up(0, LEN / 2, 1)]]); B.sheet([[up(1, LEN / 2, 0), up(1, LEN, 0)], [up(1, LEN / 2, 1), up(1, LEN, 1)]]);
    }
  });
  make("front", (B) => {
    const p = (f, z, y) => [...f(z, y), ...frontUV(z, y)];
    for (const s of [-1, 1]) {
      B.sheet([[p(onNose, 0, SILL), p(onNose, s * W, SILL)], [p(onNose, 0, 3.34), p(onNose, s * W, DECK)]]);
      B.sheet([[p(onNose, 0, 3.34), p(onNose, s * W, DECK)], [p(onGlass, 0, 3.52), p(onGlass, s * W, 3.38)]]);
      B.sheet([[p(onGlass, 0, 3.52), p(onGlass, s * W, 3.38)], [p(onGlass, 0, 4), p(onGlass, s * W, WALL)]]);
      B.sheet([[p(onBrow, 0, 4), p(onBrow, s * W, WALL)], [p(onBrow, 0, ROOF), p(onBrow, s * RW, ROOF)]]);
    }
  });
  make("parts", (B) => {
    const back = X0 - LEN, roof = c.stripe ? 0x24282d : 0x2a2826;
    B.fan([[X0 - 1.05, ROOF, 0], [X0 - 1.217, ROOF, RW], [back, ROOF, RW], [back, ROOF, -RW], [X0 - 1.217, ROOF, -RW]], roof);
    B.fan([[back, SILL, W], [back, WALL, W], [back, ROOF, RW], [back, ROOF, -RW], [back, WALL, -W], [back, SILL, -W]], hex(c.low));
    B.box(back - 0.03, back, SILL + 0.05, 3.55, -0.42, 0.42, 0x1b2f63); B.box(back - 0.2, back - 0.03, 1.35, 3.4, -0.52, -0.42, 0x3a3936); B.box(back - 0.2, back - 0.03, 1.35, 3.4, 0.42, 0.52, 0x3a3936);
    B.box(back + 0.05, X0 - 0.1, 1.28, SILL - 0.01, -1.42, 1.42, DARK); for (const s of [-1, 1]) B.box(back, X0 - 0.12, 1.47, SILL + 0.002, s > 0 ? 1.4 : -1.51, s > 0 ? 1.51 : -1.4, 0xd5d7d5);
    const T = F40PH.truckCentres / 2; for (const t of [-T, T]) truck(THREE, B, t, far, 1);
    // the fuel tank between the trucks, with tanks over it
    const tank = [[0.35, 0.85], [0.6, 1.25], [0.98, 1.36], [far ? 1.29 : 1.16, 1.3], [far ? 1.29 : 1.16, -1.3], [0.98, -1.36], [0.6, -1.25], [0.35, -0.85]];
    for (const [a, b] of [[-2.35, 2.3]]) { B.fan(tank.map(([y, z]) => [b, y, z]), 0x2e2b29); B.fan(tank.map(([y, z]) => [a, y, z]), 0x2e2b29); tank.forEach((p, i) => { const q = tank[(i + 1) % tank.length]; B.quad([[a, ...p], [b, ...p], [b, ...q], [a, ...q]], 0x322f2c); }); }
    B.box(-7.84, -7.6, 0.6, 1.3, -0.24, 0.24, DARK); B.box(-8.5, -7.7, 0.72, 0.94, -0.11, 0.11, 0x47413c); B.box(X0 - 0.2, X0 + 0.8, 0.72, 0.92, -0.1, 0.1, 0x4b3a30); B.box(X0 + 0.7, X0 + 0.9, 0.66, 0.98, -0.15, 0.13, 0x5a4334); B.box(X0 + 0.86, X0 + 1.01, 0.68, 0.96, -0.15, -0.05, 0x5a4334); B.box(X0 + 0.02, X0 + 0.12, 0.62, 1.06, -0.24, 0.24, 0x4a4643);
    // the pilot: a dark face, the plow in a shallow V, and the steel bar under the nose
    B.box(X0 - 0.25, X0 + 0.06, 0.72, SILL - 0.02, -1.36, 1.36, 0x1f1e1d);
    for (const s of [-1, 1]) {
      B.quad([[X0 + 0.62, 0.16, 0], [X0 + 0.22, 0.16, s * 1.42], [X0 + 0.04, 0.88, s * 1.5], [X0 + 0.3, 0.74, 0]], 0x2f3133);
      B.quad([[X0 + 0.22, 0.16, s * 1.42], [X0 - 0.35, 0.2, s * 1.42], [X0 - 0.35, 0.8, s * 1.46], [X0 + 0.04, 0.88, s * 1.5]], 0x292a2b);
      B.prism([onNose(0, 1.52, 0.16), onNose(s * 0.98, 1.52, 0.1), onNose(s * 1.12, 1.7, 0.08), onNose(0, 1.7, 0.16)], [onNose(0, 1.52, -0.1), onNose(s * 0.98, 1.52, -0.1), onNose(s * 1.12, 1.7, -0.02), onNose(0, 1.7, -0.02)], STEEL);
    }
    // roof: front hoods, exhaust hatch, the big fan and three radiator fans
    const hood = (a, b, z0, z1, y, color) => { const i = Math.min(0.1, (z1 - z0) / 5); B.prism([[a - i, y, z0 + i], [a - i, y, z1 - i], [b + i, y, z1 - i], [b + i, y, z0 + i]], [[a, ROOF, z0], [a, ROOF, z1], [b, ROOF, z1], [b, ROOF, z0]], color); };
    const top = c.stripe ? 0x9a9e9e : 0x2c2b29;
    for (const s of [-1, 1]) hood(X0 - 1.95, X0 - 3.3, s > 0 ? 0.16 : -0.9, s > 0 ? 0.9 : -0.16, 4.755, top);
    hood(X0 - 4.6, X0 - 7.3, -0.72, 0.72, 4.6, 0x2b2c2d); hood(X0 - 5.4, X0 - 6.3, -0.4, 0.4, 4.68, 0x1c1b1a); hood(X0 - 9.0, X0 - 10.2, -0.62, 0.62, 4.58, 0x2b2c2d);
    for (const [d, r] of [[8.15, 0.66], [11.05, 0.62], [12.55, 0.62], [14.05, 0.62]]) {
      const x = X0 - d, m = far ? 10 : 22; B.cyl(x, 4.58, 0, r, 0.2, "y", 0x232425, m); if (far) continue;
      B.cyl(x, 4.688, 0, r * 0.88, 0.012, "y", 0x0f1011, m); B.cyl(x, 4.7, 0, r * 0.2, 0.03, "y", 0x4a4b4c, 10);
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + 0.1, b = a + 0.17; B.quad([[x + r * 0.18 * Math.cos(a), 4.702, r * 0.18 * Math.sin(a)], [x + r * 0.9 * Math.cos(a), 4.702, r * 0.9 * Math.sin(a)], [x + r * 0.9 * Math.cos(b), 4.702, r * 0.9 * Math.sin(b)], [x + r * 0.18 * Math.cos(b), 4.702, r * 0.18 * Math.sin(b)]], 0x4a4d4f); }
    }
    for (const s of [-1, 1]) for (const y of [1.97, 2.73]) B.prism([[-0.15, -0.14], [0.17, -0.14], [0.17, 0.14], [-0.15, 0.14]].map(([a, b]) => { const p = onNose(s * (1.2 + a), y + b, 0); p[0] = onNose(s * 1.0, y, 0.05)[0]; return p; }), [[-0.15, -0.14], [0.17, -0.14], [0.17, 0.14], [-0.15, 0.14]].map(([a, b]) => onNose(s * (1.2 + a), y + b, -0.02)), STEEL);
    B.prism([[-0.13, 2.68], [0.13, 2.68], [0.13, 3.16], [-0.13, 3.16]].map(([z, y]) => { const p = onNose(z, y); p[0] = onNose(0, 2.68, 0.03)[0]; return p; }), [[-0.13, 2.68], [0.13, 2.68], [0.13, 3.16], [-0.13, 3.16]].map(([z, y]) => onNose(z, y, -0.05)), 0x3a3d40);
    // the round-ended housing for the headlight and the red lamp between the number boards
    const pill = (e) => Array.from({ length: far ? 8 : 16 }, (_, i, n = far ? 8 : 16) => { const a = (i + 0.5) / n * 2 * Math.PI; return [onBrow(0, 4.22, e)[0], 4.22 + (Math.sin(a) > 0 ? 0.13 : -0.13) + 0.14 * Math.sin(a), 0.15 * Math.cos(a)]; });
    B.prism(pill(0.12), pill(-0.15), hex(c.frame)); B.fan(pill(0.124).map(([x, y, z]) => [x, 4.22 + (y - 4.22) * 0.88, z * 0.84]), 0x1a1c1e);
    if (far) { B.box(X0 - 1.9, X0 - 1.45, 4.5, 4.72, -0.3, 0.3, 0x1a1c1e); return; }
    // the horn: five trumpets on a bar
    B.box(X0 - 1.72, X0 - 1.64, 4.5, 4.62, -0.42, 0.42, 0x1a1c1e);
    for (const [z, y, dir] of [[-0.36, 4.66, 1], [-0.18, 4.67, 1], [0, 4.655, 1], [0.18, 4.67, -1], [0.36, 4.66, 1]]) { B.cyl(X0 - 1.68, y, z, 0.03, 0.34, "x", 0x1a1c1e, 7, 0.03); B.cyl(X0 - 1.68 + dir * 0.2, y, z, dir > 0 ? 0.04 : 0.085, 0.13, "x", 0x202224, 10, dir > 0 ? 0.085 : 0.04); }
    B.cyl(X0 - 2.2, 4.75, -0.53, 0.07, 0.016, "y", 0x7c2c22, 10); for (const [d, z] of [[4.1, 0.3], [9.4, -0.8]]) { B.cyl(X0 - d, 4.6, z, 0.03, 0.2, "y", 0x3a3c3e, 6); B.cyl(X0 - d, 4.715, z, 0.09, 0.04, "y", 0x1d1f21, 10); }
    // handrails, steps, mirrors, grab irons
    const rail = (s, d, y1) => B.path([[X0 - d, 1.62, s * W], [X0 - d, 1.62, s * (W + 0.085)], [X0 - d, y1, s * (W + 0.085)], [X0 - d, y1, s * W]], 0.02, WHITE, 6);
    const steps = (s, d) => { for (const y of [0.45, 0.8, 1.14]) B.box(X0 - d - 0.27, X0 - d + 0.27, y, y + 0.035, s > 0 ? 1.28 : -1.5, s > 0 ? 1.5 : -1.28, y > 1 ? WHITE : 0x6d6f6e); for (const e of [-0.29, 0.29]) B.box(X0 - d + e - 0.02, X0 - d + e + 0.02, 0.42, 1.3, s > 0 ? 1.4 : -1.46, s > 0 ? 1.46 : -1.4, 0x2b2927); };
    for (const s of [-1, 1]) {
      rail(s, 3.0, 3.86); rail(s, 3.7, 3.86); steps(s, 3.35); if (s < 0) { rail(s, 6.3, 3.6); rail(s, 7.0, 3.6); }        // the second door is on the left side only
      B.box(X0 - 2.6, X0 - 2.54, 3.28, 3.82, s > 0 ? W + 0.03 : -W - 0.2, s > 0 ? W + 0.2 : -W - 0.03, 0xdcdedc);
      const grab = (pts, r = 0.014) => B.path(pts, r, WHITE, 5);
      for (const y of [3.07, 2.55, 2.0, 1.66]) grab([[X0 - 0.22, y, s * W], [X0 - 0.22, y - 0.02, s * (W + 0.07)], [X0 - 0.62, y - 0.02, s * (W + 0.07)], [X0 - 0.62, y, s * W]]);
      grab([onNose(s * 0.62, 3.24, 0), onNose(s * 0.62, 3.24, 0.07), onNose(s * 1.12, 3.2, 0.07), onNose(s * 1.12, 3.2, 0)]); grab([onGlass(s * 1.02, 3.42, 0), onGlass(s * 1.02, 3.52, 0.1), onGlass(s * 1.42, 3.5, 0.1), onGlass(s * 1.42, 3.4, 0)]);
      grab([onBrow(s * 1.42, 4.04, 0.02), onBrow(s * 1.42, 4.04, 0.06), onBrow(s * 1.04, 4.44, 0.06), onBrow(s * 1.04, 4.44, 0.02)], 0.011); B.rod(onGlass(s * 0.55, 3.98, 0.03), onGlass(s * 0.95, 3.68, 0.03), 0.012, 0x111314, 4);
      grab([[X0 + 0.03, 1.28, s * 1.28], [X0 + 0.24, 1.28, s * 1.28], [X0 + 0.26, 1.0, s * 1.2], [X0 + 0.3, 0.96, s * 0.62]], 0.017); B.box(X0 + 0.02, X0 + 0.26, 0.93, 0.97, s > 0 ? 0.6 : -1.36, s > 0 ? 1.36 : -0.6, 0x4a4c4c);
      for (const z of [0.46, 0.55, 0.64]) B.path([[X0 + 0.03, 1.22, s * z], [X0 + 0.16, 1.12, s * z], [X0 + 0.16, 0.86, s * z]], 0.018, 0x111110, 4);
      for (const [z, k] of [[1.32, 0x8c2420], [1.18, 0x8c2420], [1.04, c.stripe ? 0xc4552a : 0x8c2420]]) B.cyl(X0 + 0.1, 1.42, s * z, 0.055, 0.14, "x", k, 8);
      B.path([[X0 + 0.05, 1.05, s * 0.28], [X0 + 0.4, 0.62, s * 0.34], [X0 + 0.55, 0.52, s * 0.2]], 0.03, 0x141312, 5); B.path([[-7.8, 1.12, s * 0.4], [-7.98, 1.08, s * 0.4], [-8.12, 0.66, s * 0.42], [-8.35, 0.55, s * 0.3]], 0.03, 0x141312, 6);
      // the rear end: its plate under the frame, and the steps at the corner
      B.box(-7.84, -7.78, 0.95, 1.3, s > 0 ? 0 : -1.4, s > 0 ? 1.4 : 0, DARK); B.box(-7.82, -7.78, 0.42, 1.3, s > 0 ? 1.36 : -1.44, s > 0 ? 1.44 : -1.36, 0x5d5a56); B.box(-7.4, -7.36, 0.42, 1.3, s > 0 ? 1.36 : -1.44, s > 0 ? 1.44 : -1.36, 0x5d5a56);
      for (const y of [0.42, 0.78, 1.12]) B.box(-7.82, -7.36, y, y + 0.035, s > 0 ? 1.2 : -1.46, s > 0 ? 1.46 : -1.2, y > 1 ? WHITE : 0x8b8d8c);
      B.cyl(0.6, 1.08, s * 1.3, 0.13, 2.6, "x", 0x45413d, 10); for (const x of [-0.4, 1.6]) B.box(x - 0.03, x + 0.03, 0.94, 1.3, s > 0 ? 1.17 : -1.44, s > 0 ? 1.44 : -1.17, 0x35312d);   // (the air tank over the fuel tank, in its straps)
      for (const y of [2.0, 2.4, 2.8, 3.2]) B.path([[X0 - LEN, y, s * 0.95], [X0 - LEN - 0.07, y, s * 0.95], [X0 - LEN - 0.07, y, s * 1.35], [X0 - LEN, y, s * 1.35]], 0.014, WHITE, 4);
    }
    B.box(onNose(0, 2.55, 0.02)[0] - 0.1, onNose(0, 2.55, 0.05)[0], 2.45, 2.62, -0.34, -0.17, 0xb8371f);
  }, true);
  const lamps = (lead) => (B) => {
    const m = far ? 8 : 16, disc = (x, z, y, r, k) => B.fan([[x, y, -z], ...Array.from({ length: m + 1 }, (_, i) => [x, y + r * Math.sin(i / m * 2 * Math.PI), -z + r * Math.cos(i / m * 2 * Math.PI)])], k);
    const f = onNose(0, 2.68, 0.03)[0], b = onBrow(0, 4.22, 0.124)[0];
    for (const y of [2.81, 3.03]) { disc(f + 0.012, 0, y, 0.105, 0xb9bcba); disc(f + 0.022, 0, y, 0.085, lead ? 0xfff4d8 : 0xb3b7b5); }
    disc(b + 0.012, 0, 4.33, 0.105, lead ? 0xffe9b0 : 0x9a927c); disc(b + 0.012, 0, 4.09, 0.095, lead ? 0x5a1416 : 0x7a191c);
    for (const s of [-1, 1]) { const p = (y) => onNose(s, y, 0.05)[0]; disc(p(2.73) + 0.012, s * 1.21, 2.73, 0.1, 0x6f7270); disc(p(2.73) + 0.022, s * 1.21, 2.73, 0.075, lead ? 0x7a1d1a : 0xff2c30); disc(p(1.97) + 0.012, s * 1.21, 1.97, 0.115, 0x24272a); disc(p(1.97) + 0.022, s * 1.21, 1.97, 0.088, lead ? 0xfff6e0 : 0xc6c9c7); }
  };
  make("lampsLead", lamps(true), true); make("lampsTail", lamps(false), true);
  return G;
}

const kit = (THREE, far, livery) => once(THREE, "f40-" + livery + far, () => {
  const c = LIVERY[livery], px = far ? 1024 : 2048, paint = paintSide(c), row = (a, b) => ({ a, b, y0: SILL, y1: WALL + SLOPE, paint }), pic = rowPicture(THREE, px, [row(0, LEN / 2), row(LEN / 2, LEN)]);
  return { GEO: buildGeometry(THREE, far, pic, c), MAT: { ...shared(THREE), side: std(THREE, "f40-side-" + livery, { map: pic.map, roughness: 0.38 }), front: std(THREE, "f40-front-" + livery, { map: canvasTexture(THREE, px / 2, px / 2, paintFront(c)), roughness: 0.36 }) } };
});
export const F40_LIVERIES = Object.keys(LIVERY);
export function f40(THREE, { livery, far, letters, number, lead = true }) {
  const { GEO, MAT } = kit(THREE, far, livery), g = new THREE.Group(), add = (geo, mat, name, shadow) => mesh(THREE, g, geo, mat, name, shadow);
  add(GEO.side, MAT.side, "f40-side"); add(GEO.front, MAT.front, "f40-front"); add(GEO.parts, MAT.parts, "f40-parts"); add(lead ? GEO.lampsLead : GEO.lampsTail, MAT.lamps, "f40-lamps", false);
  const B = bagOf(THREE), e = W + 0.012;
  for (const s of [1, -1]) {
    const at = (d0, d1, y0, y1, key) => sideSign(B, X0, e, s, d0, d1, y0, y1, letters.at(key));
    at(8.0, 12.1, 1.76, livery === "blue" ? 3.0 : 2.8, "logo"); at(1.1, 2.5, 2.5, livery === "blue" ? 2.95 : 2.86, "logo");
    if (livery === "blue") { at(1.05, 1.55, 1.95, 2.25, "flag"); at(2.0, 2.6, 1.98, 2.28, "number"); } else { at(14.65, 15.2, 2.3, 2.62, "flag"); at(14.1, 14.55, 2.02, 2.24, "number"); }
    B.quad([[0.29, 4.12], [0.89, 4.12], [0.89, 4.36], [0.29, 4.36]].map(([z, y]) => onBrow(s > 0 ? z : z - 1.18, y, 0.014)), 0xffffff, letters.at("board"));
  }
  add(B.done(), letters.mat, "lettering", false);
  g.name = "metra-f40ph-3-" + number; g.userData = { kind: "locomotive", number, livery, length: F40PH.length, truckCentres: F40PH.truckCentres };
  return g;
}
