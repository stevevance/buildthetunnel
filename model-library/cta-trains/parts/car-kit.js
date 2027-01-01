/*
 * What CTA's 3200-, 5000- and 7000-series cars share: the body's section and length, the curved skins, everything below the
 * floor, the signs, numbers and lamps, and putting cars together as a train. The series differ in their paint (a side
 * and a cab-end picture each) and a few numbers, which they pass in as a "style". Sources and assumptions: ../cta-trains.md.
 *
 * A car is drawn with its cab at local +x. d is metres back from the cab end along the side; y is up from the rail.
 */

// 48 ft a car, coupler to coupler (published); the 0.30 m between bodies is assumed. 9 ft 4 in wide, 12 ft tall (published).
export const CTA_CAR = { pitch: 14.63, body: 14.33, halfWidth: 1.42, height: 3.66, truckCentres: 10.2, wheelbase: 2.0, wheelRadius: 0.355 };
const l = CTA_CAR.body / 2, W = CTA_CAR.halfWidth, TOP = CTA_CAR.height, Y0 = 0.95, Y1 = 3.25, NOSE = 0.34;
const SPLIT = 6.61;                                     // the side's picture is cut here, between two windows, and stacked in two rows
const SIDE = [[Y0, 1.33], [1.3, 1.37], [1.7, 1.405], [2.05, W], [2.45, 1.415], [2.85, 1.385], [3.1, 1.34], [Y1, 1.30]];
const ARCH = [[Y1, 1.30], [3.35, 1.24], [3.445, 1.10], [3.535, 0.86], [3.61, 0.54], [3.65, 0.25], [TOP, 0]];
const SIDE_FAR = [SIDE[0], SIDE[3], SIDE[5], SIDE[7]], ARCH_FAR = [ARCH[0], ARCH[2], ARCH[4], ARCH[6]];
const PROFILE = [...SIDE, ...ARCH.slice(1)];
const half = (y) => { let i = 1; while (i < PROFILE.length - 1 && PROFILE[i][0] < y) i++; const a = PROFILE[i - 1], b = PROFILE[i]; return a[1] + (b[1] - a[1]) * (y - a[0]) / (b[0] - a[0]); };
const nose = (c) => l - 0.06 * c * c - (NOSE - 0.06) * c ** 6;       // the cab end bows out, with rounded corners; c is -1 to 1 across
export const seeded = (seed) => () => (seed = (seed * 16807 + 11) % 2147483647) / 2147483647;

/* ======== geometry, collected and merged ======== */
// warp(x, y, z), when given, returns a new z for every point (a body that narrows toward its ends)
function bag(THREE, warp) {
  const P = [], N = [], U = [], C = [], I = [], col = new THREE.Color();
  const add = (g, color = 0xffffff) => {
    if (warp) { const q = g.attributes.position; for (let i = 0; i < q.count; i++) q.setZ(i, warp(q.getX(i), q.getY(i), q.getZ(i))); g.computeVertexNormals(); }
    const o = P.length / 3, p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv; col.set(color);
    for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); N.push(n.getX(i), n.getY(i), n.getZ(i)); U.push(u ? u.getX(i) : 0, u ? u.getY(i) : 0); C.push(col.r, col.g, col.b); }
    if (g.index) for (let i = 0; i < g.index.count; i++) I.push(o + g.index.getX(i)); else for (let i = 0; i < p.count; i++) I.push(o + i);
    g.dispose();
  };
  return {
    add,
    // a smooth surface through rows of [x, y, z, u, v]
    sheet(rows, color) {
      const p = [], u = [], ix = [], n = rows[0].length;
      rows.forEach((r) => r.forEach((q) => { p.push(q[0], q[1], q[2]); u.push(q[3] ?? 0, q[4] ?? 0); }));
      for (let j = 0; j < rows.length - 1; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i; ix.push(a, a + 1, a + n + 1, a, a + n + 1, a + n); }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); g.computeVertexNormals(); add(g, color);
    },
    box(x0, x1, y0, y1, z0, z1, color) { add(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), color); },
    // a fan of [x, y, z] points round its first
    fan(pts, color) { const p = pts.flat(), ix = []; for (let i = 1; i < pts.length - 1; i++) ix.push(0, i, i + 1); const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); add(g, color); },
    done(colors = false) {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3));
      if (colors) g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); else g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2));
      g.setIndex(I); return g;
    },
  };
}
export { bag as geometryBag };

/* ======== pictures ======== */
export function canvasTexture(THREE, w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t;
}
export const rr = (x, a, b, y0, y1, r) => { x.beginPath(); x.roundRect(a, y0, b - a, y1 - y0, r); };        // in metres, corner to corner
// Brushed, slightly streaky stainless steel over a box in metres
export function steel(x, a, b, y0, y1, rand) {
  const g = x.createLinearGradient(0, y1, 0, y0); g.addColorStop(0, "#d6d8d8"); g.addColorStop(0.45, "#cacccc"); g.addColorStop(1, "#b0b1ae"); x.fillStyle = g; x.fillRect(a, y0, b - a, y1 - y0);
  for (let i = 0; i < 2600; i++) { x.fillStyle = rand() < 0.5 ? "rgba(255,255,255,0.05)" : "rgba(40,40,36,0.045)"; x.fillRect(a + rand() * (b - a), y0 + rand() * (y1 - y0), 0.15 + rand() * 0.9, 0.004 + rand() * 0.007); }
}
export function fluting(x, a, b, y0, y1, step) {
  x.fillStyle = "#c0c2c1"; x.fillRect(a, y0, b - a, y1 - y0);
  for (let y = y0; y < y1 - 0.01; y += step) { x.fillStyle = "rgba(255,255,255,0.45)"; x.fillRect(a, y + step * 0.62, b - a, step * 0.3); x.fillStyle = "rgba(35,35,32,0.5)"; x.fillRect(a, y + step * 0.02, b - a, step * 0.24); x.fillStyle = "rgba(35,35,32,0.16)"; x.fillRect(a, y + step * 0.26, b - a, step * 0.18); }
}
export function glass(x, a, b, y0, y1, r, glow) {
  const g = x.createLinearGradient(0, y1, 0, y0);
  (glow ? [[0, "#5b6468"], [0.35, "#2f3538"], [1, "#111416"]] : [[0, "#4a565c"], [0.5, "#262e33"], [1, "#1b2125"]]).forEach(([k, c]) => g.addColorStop(k, c));
  x.fillStyle = g; rr(x, a, b, y0, y1, r); x.fill();
}
// The side, d = 0 at the cab: two rows, so 2048 px is enough for about 260 px a metre. No lettering, so both sides can use it
const ROWS = (w) => { const k = w / 7.8, pad = Math.round(w / 256), rh = Math.ceil((Y1 - Y0) * k); return { k, pad, rh, h: 2 * rh + 4 * pad }; };
const sidePicture = (THREE, w, paint, glow) => {
  const { k, pad, rh, h } = ROWS(w);
  return canvasTexture(THREE, w, h, (x) => [[0, SPLIT, pad], [SPLIT, CTA_CAR.body, rh + 3 * pad]].forEach(([a, b, top]) => {
    x.save(); x.beginPath(); x.rect(0, top - pad, (b - a) * k + 2 * pad, rh + 2 * pad); x.clip();
    x.setTransform(k, 0, 0, -k, pad - a * k, top + Y1 * k);
    if (glow) { x.fillStyle = "#000"; x.fillRect(-1, 0, 17, 4); }
    paint(x, glow, seeded(77)); x.restore();
  }));
};
const sideUV = (w) => { const { k, pad, rh, h } = ROWS(w); return (d, y, row) => [(pad + (d - (row ? SPLIT : 0)) * k) / w, 1 - ((row ? rh + 3 * pad : pad) + (Y1 - y) * k) / h]; };
// An end, seen from outside: z to the viewer's right, y up, in metres
const endPicture = (THREE, w, paint, glow) => canvasTexture(THREE, w, Math.round(w * 0.955), (x, _, h) => { x.setTransform(w / (2 * W), 0, 0, -h / (TOP - Y0), w / 2, h * TOP / (TOP - Y0)); if (glow) { x.fillStyle = "#000"; x.fillRect(-2, 0, 4, 4); } paint(x, glow, seeded(31)); });

const paintBlind = (x, _, rand) => {
  steel(x, -W, W, Y0, TOP, rand); x.fillStyle = "#6f7272"; x.fillRect(-0.42, Y0, 0.84, 2.1); x.fillStyle = "#a9acac"; x.fillRect(-0.37, Y0, 0.74, 2.05);
  x.fillStyle = "#1b2023"; for (const [a, b] of [[-0.22, 0.22], [-1.2, -0.62], [0.62, 1.2]]) { rr(x, a, b, 2.05, 2.9, 0.07); x.fill(); }
};
// The roof: pale plain metal with fine ribs along the car, a seam every couple of metres, and a little soot
const paintRoof = (x, w, h) => {
  const rand = seeded(9), q = h / 512; x.fillStyle = "#dcdedd"; x.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 14 * q) { x.fillStyle = "rgba(255,255,255,0.4)"; x.fillRect(0, y, w, 4 * q); x.fillStyle = "rgba(50,52,54,0.16)"; x.fillRect(0, y + 8 * q, w, 3 * q); }
  for (let i = 1; i < 7; i++) { x.fillStyle = "rgba(60,60,58,0.4)"; x.fillRect(i * w / 7, 0, 4 * q, h); x.fillStyle = "rgba(255,255,255,0.4)"; x.fillRect(i * w / 7 + 4 * q, 0, 3 * q, h); }
  for (let i = 0; i < 160; i++) { x.fillStyle = "rgba(84,76,64," + (0.02 + rand() * 0.05) + ")"; x.fillRect(rand() * w, rand() * h, (60 + rand() * 400) * w / 2048, (4 + rand() * 26) * q); }
  const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(80,72,60,0)"); g.addColorStop(0.5, "rgba(80,72,60,0.14)"); g.addColorStop(1, "rgba(80,72,60,0)"); x.fillStyle = g; x.fillRect(0, 0, w, h);
};

/* ======== what every train of a series shares, made once for each three.js and level of detail ======== */
const KITS = new WeakMap();
function kitFor(THREE, style, far) {
  if (!KITS.has(THREE)) KITS.set(THREE, new Map());
  const kits = KITS.get(THREE), once = (key, make) => { if (!kits.has(key)) kits.set(key, make()); return kits.get(key); };
  const px = far ? 1024 : 2048, tag = far ? "far" : "near";
  const std = (name, o) => new THREE.MeshStandardMaterial({ name: "cta-" + name, roughness: 0.5, metalness: 0.03, side: THREE.DoubleSide, ...o });
  const common = once("common-" + tag, () => ({
    roof: std("roof", { map: canvasTexture(THREE, px / 2, px / 8, paintRoof), roughness: 0.6 }),
    blind: std("blind-end", { map: endPicture(THREE, far ? 256 : 512, paintBlind) }),
  }));
  const mats = once("mats", () => ({ parts: partsMaterial(THREE), lamps: new THREE.MeshBasicMaterial({ name: "cta-lamps", vertexColors: true, side: THREE.DoubleSide }) }));
  return once(style.name + tag, () => {
    const MAT = {
      ...common, ...mats,
      side: std(style.name + "-side", { map: sidePicture(THREE, px, style.paintSide), emissiveMap: sidePicture(THREE, px / 2, style.paintSide, true), emissive: 0xffffff, emissiveIntensity: 0.75, roughness: 0.42 }),
      face: std(style.name + "-cab", { map: endPicture(THREE, px / 2, style.paintFace), roughness: 0.42 }),
    };
    return { MAT, GEO: bodyGeometry(THREE, style, far, px) };
  });
}
export const partsMaterial = (THREE) => new THREE.MeshStandardMaterial({ name: "cta-parts", vertexColors: true, roughness: 0.75, metalness: 0.03, side: THREE.DoubleSide });

// A point on the cab end at z to the viewer's right, and one on a side; e is how far proud of the skin
const onFace = (zv, y, e) => [nose(Math.min(1, Math.abs(zv) / half(y))) + e, y, -zv];
const onSide = (d, y, s, e) => [l - d, y, s * (half(y) + e)];
const quad = (B, pts, [u0, v0, u1, v1]) => B.sheet([[[...pts[0], u0, v0], [...pts[1], u1, v0]], [[...pts[3], u0, v1], [...pts[2], u1, v1]]]);
const faceQuad = (B, z0, z1, y0, y1, uv, e = 0.016) => quad(B, [onFace(z0, y0, e), onFace(z1, y0, e), onFace(z1, y1, e), onFace(z0, y1, e)], uv);
const sideQuad = (B, s, d, wide, y0, y1, uv, e = 0.014) => { const [a, b] = s > 0 ? [d + wide, d] : [d, d + wide]; quad(B, [onSide(a, y0, s, e), onSide(b, y0, s, e), onSide(b, y1, s, e), onSide(a, y1, s, e)], uv); };

// A style's taper { length, by } narrows the body by that fraction of its width over the last metres at both ends (the 3200-series)
const warpOf = ({ taper }) => taper && ((x, y, z) => (y < 0.86 ? z : z * (1 - taper.by * Math.min(1, Math.max(0, (Math.abs(x) - l + taper.length) / taper.length)))));
function bodyGeometry(THREE, style, far, px) {
  const S = far ? SIDE_FAR : SIDE, A = far ? ARCH_FAR : ARCH, uv = sideUV(px), G = {};
  const xr = l - NOSE, mask = style.mask ? l - style.mask : xr;             // the 7000's blue cab shell runs back over the roof
  const tl = style.taper?.length, sideRows = tl ? [[NOSE, tl, SPLIT], [SPLIT, CTA_CAR.body - tl, CTA_CAR.body]] : [[NOSE, SPLIT], [SPLIT, CTA_CAR.body]];
  const make = (key, fn, colors) => { const B = bag(THREE, warpOf(style)); fn(B); G[key] = B.done(colors); };
  make("side", (B) => { for (const s of [1, -1]) sideRows.forEach((ds, row) => B.sheet(S.map(([y]) => ds.map((d) => [...onSide(d, y, s, 0), ...uv(d, y, row)])))); });
  const arch = [...A, ...A.slice(0, -1).reverse().map(([y, z]) => [y, -z])];
  const crown = (B, x0, x1, color) => { B.sheet(A.map(([y, z]) => [z, -z].map((q) => [x1, y, q, 0.98, 0.5])), color); if (x0 < x1) B.sheet(arch.map(([y, z]) => [x0, x1].map((x) => [x, y, z])), color); };
  make("roof", (B) => { B.sheet(arch.map(([y, z], i) => (tl ? [-l, tl - l, l - tl, mask] : [-l, mask]).map((x) => [x, y, z, (x + l) / CTA_CAR.body, i / (arch.length - 1)]))); if (!style.mask) crown(B, xr, xr); });
  const rows = [...S, ...A.slice(1)].map((p) => p[0]), n = far ? 6 : 24, across = Array.from({ length: n + 1 }, (_, i) => Math.sin((i / n * 2 - 1) * Math.PI / 2));
  make("face", (B) => B.sheet(rows.map((y) => across.map((c) => { const z = c * half(y); return [nose(c), y, z, (1 - z / W) / 2, (y - Y0) / (TOP - Y0)]; }))));
  make("blind", (B) => B.sheet(rows.map((y) => [-1, 1].map((c) => { const z = c * half(y); return [-l, y, z, (1 + z / W) / 2, (y - Y0) / (TOP - Y0)]; }))));
  // Below the floor, the couplers, the steps at the cab, the roof hoods; "end" adds what hangs on a train's own ends
  const DARK = 0x2a2826, IRON = 0x4c4642, STEEL = 0x85898b, T = CTA_CAR.truckCentres / 2;
  const under = (B, end) => {
    B.box(-l + 0.04, l - 0.3, 0.86, 0.965, -1.28, 1.28, DARK);
    for (const b of [[-3.4, -1.4, 0.42, 0.88, -1.2, 1.2], [-1.1, 1.3, 0.48, 0.88, -1.15, 1.18], [1.7, 3.3, 0.44, 0.88, -1.18, 1.18]]) B.box(...b, DARK);
    B.box(l - 0.36, l + 0.05, 0.84, 0.985, -1.1, 1.1, STEEL);                                                   // the anticlimber
    B.box(l - 0.1, l + 0.15, 0.6, 0.8, -0.16, 0.16, IRON); B.box(-l - 0.15, -l + 0.2, 0.6, 0.8, -0.16, 0.16, IRON);
    for (const s of [-1, 1]) for (const t of [-T, T]) {
      const z = (a, b) => (s > 0 ? [a, b] : [-b, -a]);
      B.box(t - 1.35, t + 1.35, 0.42, 0.62, ...z(0.89, 1.07), 0x34302d);
      if (!far) { B.box(t - 0.4, t + 0.4, 0.3, 0.75, ...z(0.88, 1.12), 0x3a3531); B.box(t - 0.3, t + 0.3, 0.16, 0.24, ...z(1.14, 1.34), IRON); B.box(t - 0.09, t + 0.09, 0.2, 0.56, ...z(1.05, 1.2), 0x3a3531); for (const e of [-1, 1]) B.box(t + e - 0.14, t + e + 0.14, 0.24, 0.5, ...z(1.07, 1.12), 0x443b34); }
      for (const e of [-1, 1]) {
        const x = t + e * CTA_CAR.wheelbase / 2, R = CTA_CAR.wheelRadius;
        if (far) B.fan([[x, R, s * 0.82], ...Array.from({ length: 9 }, (_, i) => [x + R * Math.cos(i * Math.PI / 4), R + R * Math.sin(i * Math.PI / 4), s * 0.82])], IRON);
        else { B.add(new THREE.CylinderGeometry(R, R, 0.13, 20).rotateX(Math.PI / 2).translate(x, R, s * 0.75), IRON); B.add(new THREE.CylinderGeometry(R * 0.72, R * 0.72, 0.15, 16).rotateX(Math.PI / 2).translate(x, R, s * 0.75), 0x3b3632); }
      }
    }
    if (!far) for (const s of [-1, 1]) {
      for (const x of [l - 0.55, l - 0.2]) B.box(x, x + 0.04, 0.35, 0.86, s * 1.2 - 0.02, s * 1.2 + 0.02, 0x4a4a48);
      B.box(l - 0.55, l - 0.16, 0.33, 0.38, s * 1.2 - 0.05, s * 1.2 + 0.05, 0x4a4a48);
    }
    for (const e of [-1, 1]) { const x = e * (l - 0.95); B.box(x - 0.38, x + 0.38, 3.6, 3.7, -0.5, 0.5, 0xc9c5ba); if (!far) B.box(x + e * 0.38 - 0.012, x + e * 0.38 + 0.012, 3.665, 3.692, -0.44, 0.44, DARK); }
    if (style.mask) crown(B, mask, xr, style.maskColor);
    style.extras?.(B, { l, half, far, end, add: (g, c) => B.add(g, c) });                                         // parts only this series has
    if (end) { for (const s of [-1, 1]) B.box(l - 0.12, l - 0.021, 0.22, 0.9, s * 0.6 - 0.06, s * 0.6 + 0.06, DARK); B.box(l - 0.02, l + 0.04, 0.2, 0.42, -0.95, 0.95, style.plow); B.box(l + 0.05, l + 0.17, 0.5, 0.72, -0.2, 0.2, style.cover); }
  };
  make("parts", (B) => under(B, false), true); make("partsEnd", (B) => under(B, true), true);
  return G;
}

/* ======== one train ======== */
export function buildTrain(THREE, style, { line, color, ink = "#ffffff", cars, number, dest, run, marker, detail }) {
  if (!THREE) throw new Error("cta-trains: pass { THREE }");
  if (!(cars >= 2) || cars % 2) throw new Error("cta-trains: cars run in married pairs, so cars must be 2, 4, 6 or 8");
  if (detail !== "near" && detail !== "far") throw new Error('cta-trains: detail is "near" or "far"');
  const far = detail === "far", { MAT, GEO } = kitFor(THREE, style, far), train = new THREE.Group();
  train.name = "cta-" + style.name + "-" + line.toLowerCase();

  // This train's own lettering, on one picture: the lit signs, the run number, CTA's roundel and the cars' numbers
  const f = far ? 0.5 : 1, AW = 1024, AH = 352 + Math.ceil(cars / 4) * 96, at = (x, y, w, h) => [(x + 1) / AW, 1 - (y + h - 1) / AH, (x + w - 1) / AW, 1 - (y + 1) / AH];
  const plate = (i) => [4 + (i % 4) * 254, 348 + Math.floor(i / 4) * 96, 246, 90], R = { front: [4, 4, 480, 163], side: [4, 176, 640, 163], run: [660, 176, 200, 120], roundel: [500, 4, 160, 160] };
  const map = canvasTexture(THREE, AW * f, AH * f, (x) => {
    x.scale(f, f); x.textAlign = "center"; x.textBaseline = "middle";
    const text = (t, [X, Y, w, h], px, font) => { x.font = font.replace("#", px); x.fillText(t, X + w / 2, Y + h * 0.54, w - 24); };
    for (const r of [R.front, R.side]) { x.fillStyle = "#0b0d0c"; x.fillRect(...r); x.fillStyle = color; x.fillRect(r[0] + 6, r[1] + 6, r[2] - 12, r[3] - 12); x.fillStyle = ink; text(dest, r, 112, "bold #px Helvetica, Arial, sans-serif"); }
    x.fillStyle = "#0c0d0d"; x.fillRect(...R.run); x.fillStyle = "#ffae22"; text(run, R.run, 96, "bold #px Helvetica, Arial, sans-serif");
    const [cx, cy] = [R.roundel[0] + 80, R.roundel[1] + 80]; x.fillStyle = "#fff"; x.beginPath(); x.arc(cx, cy, 78, 0, 7); x.fill(); x.fillStyle = "#1f57a4"; x.beginPath(); x.arc(cx, cy, 71, 0, 7); x.fill();
    x.fillStyle = "#fff"; text("cta", R.roundel, 68, "bold italic #px Helvetica, Arial, sans-serif");
    x.fillStyle = "#1d1f20"; for (let i = 0; i < cars; i++) text(String(number + i), plate(i), 84, "bold #px Helvetica, Arial, sans-serif");
  });
  const signs = new THREE.MeshStandardMaterial({ name: "cta-signs-" + line, color: 0x3a3a3a, map, emissiveMap: map, emissive: 0xffffff, emissiveIntensity: 0.85, roughness: 0.4, side: THREE.DoubleSide });
  const decals = new THREE.MeshStandardMaterial({ name: "cta-lettering-" + line, map, transparent: true, depthWrite: false, roughness: 0.5, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 });

  const warp = warpOf(style), signGeo = (end) => { const B = bag(THREE, warp); for (const s of [1, -1]) sideQuad(B, s, ...style.sideSign, at(...R.side)); if (end) { faceQuad(B, ...style.frontSign, at(...R.front)); faceQuad(B, ...style.runSign, at(...R.run)); } return B.done(); };
  const lampGeo = (tail) => {
    const B = bag(THREE, warp), n = far ? 8 : 16, disc = (z, y, r, c) => B.fan([onFace(z, y, 0.022), ...Array.from({ length: n + 1 }, (_, i) => onFace(z + r * Math.cos(i / n * 2 * Math.PI), y + r * Math.sin(i / n * 2 * Math.PI), 0.018))], c);
    for (const s of [-1, 1]) style.lamps(B, disc, s, tail, marker, (pts, c) => B.sheet(pts.map((r) => r.map(([z, y]) => onFace(z, y, 0.018))), c), far);
    return B.done(true);
  };
  const G = { signs: signGeo(false), signsEnd: signGeo(true), head: lampGeo(false), tail: lampGeo(true) };

  const list = [];
  for (let i = 0; i < cars; i++) {
    const car = new THREE.Group(), body = new THREE.Group(), end = i === 0 || i === cars - 1;       // car 0 leads, at +x
    const add = (geo, mat, name, shadow = true) => { const m = new THREE.Mesh(geo, mat); m.name = "cta-car-" + name; m.castShadow = shadow; m.receiveShadow = true; if (!shadow) m.userData.noShadow = true; body.add(m); };
    add(GEO.side, MAT.side, "side"); add(GEO.roof, MAT.roof, "roof"); add(GEO.face, MAT.face, "cab"); add(GEO.blind, MAT.blind, "blind-end"); add(end ? GEO.partsEnd : GEO.parts, MAT.parts, "parts");
    add(end ? G.signsEnd : G.signs, signs, "signs", false); if (end) add(i === 0 ? G.head : G.tail, MAT.lamps, "lamps", false);
    const B = bag(THREE, warp), no = at(...plate(i)); faceQuad(B, -0.23, 0.23, style.numberY - 0.085, style.numberY + 0.085, no);
    for (const s of [1, -1]) { for (const q of [style.sideNumber, style.sideNumber2]) if (q) sideQuad(B, s, ...q, no); sideQuad(B, s, ...style.roundel, at(...R.roundel)); }
    add(B.done(), decals, "lettering", false);
    body.rotation.y = i % 2 ? Math.PI : 0;                             // married pairs, blind ends together, cabs outward
    const offset = ((cars - 1) / 2 - i) * CTA_CAR.pitch;
    car.add(body); car.name = "cta-car-" + (number + i); car.position.x = offset;
    car.userData = { offset, number: number + i, length: CTA_CAR.pitch, truckCentres: CTA_CAR.truckCentres };
    train.add(car); list.push(car);
  }
  train.userData = { length: cars * CTA_CAR.pitch, pitch: CTA_CAR.pitch, line, series: style.name, dest, detail };
  Object.defineProperty(train.userData, "cars", { value: list });       // (hidden from GLB exports: written out, the cars added 12 MB to the file)
  return train;
}

/*
 * Put a train on a curved track. at(s) gives the top of rail, as { x, y, z }, s metres along the track; the train's middle
 * goes to "s" and its front points toward larger s. Each car sits on its two trucks, so it cuts the inside of a curve as a
 * real one does. Call it once a frame; the train's own position and rotation stay at zero.
 */
export function placeCtaTrain(train, at, s) {
  for (const car of train.userData.cars) {
    const { offset, truckCentres: t } = car.userData, a = at(s + offset - t / 2), b = at(s + offset + t / 2), dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
    car.position.set((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
    car.rotation.set(0, Math.atan2(-dz, dx), Math.atan2(dy, Math.hypot(dx, dz)), "YZX");
  }
  return train;
}
