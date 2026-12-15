// The north portal's clearances to its neighbours: builds the Ohio feeder and Bally's resort in node (a stub canvas for
// the resort's signs) and samples a grid across the portal and ramp (every 2 m along the line, every 0.5 m across, out to
// 30 m) for what of theirs is overhead or underfoot.   node model-library/north-portal/refs/clearance.mjs
// Prints, per 10 m of line: the feeder's lowest point over the trench (and over the cover), the nearest thing of the
// resort's to the line on each side (anything, and anything standing over 0.3 m), and any of the resort above the trench.
import fs from "node:fs";
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
const stubCtx = new Proxy({}, { get: (t, k) => (k === "measureText" ? () => ({ width: 10 }) : k === "createLinearGradient" || k === "createRadialGradient" || k === "createPattern" ? () => ({ addColorStop() {} }) : k === "getImageData" ? () => ({ data: new Uint8ClampedArray(4) }) : () => {}), set: () => true });
globalThis.document = { createElement: () => ({ width: 1, height: 1, getContext: () => stubCtx, style: {} }) };
const { buildOhioFeeder } = await import("../../ohio-feeder/ohio-feeder.js");
const { buildBallysResort } = await import("../../ballys-resort/ballys-resort.js");

// the line, from the module's baked samples [lon, lat, rail] every 2 m from d = 14982.5
const src = fs.readFileSync(new URL("../../../brag-output/2026-11-24-cab-ride-hyde-rogers/model-library/north-portal/north-portal.js", import.meta.url), "utf8");
const LINE = JSON.parse(src.split("/*BAKE-START*/")[1].split("/*BAKE-END*/")[0]);
const O = [-87.620063, 41.863968], KX = 111320 * Math.cos(O[1] * Math.PI / 180), KY = 111070, D0 = 14982.5;
const P = LINE.map(([lo, la, y]) => [(lo - O[0]) * KX, (O[1] - la) * KY, y]);
const at = (d, s) => {
  const f = Math.max(0, Math.min(P.length - 1.001, (d - D0) / 2)), k = Math.floor(f), u = f - k, a = P[k], b = P[k + 1];
  const tx = b[0] - a[0], tz = b[1] - a[1], n = Math.hypot(tx, tz);
  return [a[0] + (b[0] - a[0]) * u - (tz / n) * s, a[1] + (b[1] - a[1]) * u + (tx / n) * s, a[2] + (b[2] - a[2]) * u];
};
const PORTAL2 = 15022.5, RAMP_END = 15219;

function tris(group, box) {
  group.updateMatrixWorld(true);
  const out = [], v = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()], im = new THREE.Matrix4(), m = new THREE.Matrix4();
  group.traverse((o) => {
    if (!o.isMesh || !o.geometry?.attributes?.position) return;
    const g = o.geometry, pos = g.attributes.position, idx = g.index, nt = idx ? idx.count / 3 : pos.count / 3, ni = o.isInstancedMesh ? o.count : 1;
    for (let q = 0; q < ni; q++) {
      m.copy(o.matrixWorld); if (o.isInstancedMesh) { o.getMatrixAt(q, im); m.multiply(im); }
      for (let t = 0; t < nt; t++) {
        for (let j = 0; j < 3; j++) v[j].fromBufferAttribute(pos, idx ? idx.getX(t * 3 + j) : t * 3 + j).applyMatrix4(m);
        const x0 = Math.min(v[0].x, v[1].x, v[2].x), x1 = Math.max(v[0].x, v[1].x, v[2].x), z0 = Math.min(v[0].z, v[1].z, v[2].z), z1 = Math.max(v[0].z, v[1].z, v[2].z);
        if (x1 < box[0] || x0 > box[1] || z1 < box[2] || z0 > box[3]) continue;
        out.push([v[0].x, v[0].y, v[0].z, v[1].x, v[1].y, v[1].z, v[2].x, v[2].y, v[2].z, x0, x1, z0, z1, o.name || o.parent?.name || ""]);
      }
    }
  });
  return out;
}
// the heights of every triangle over (x, z)
function hits(T, x, z) {
  const r = [];
  for (const t of T) {
    if (x < t[9] || x > t[10] || z < t[11] || z > t[12]) continue;
    const [ax, ay, az, bx, by, bz, cx, cy, cz] = t, d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz);
    if (Math.abs(d) < 1e-9) { r.push([Math.max(ay, by, cy), t[13]]); continue; }   // (a vertical face: count its top)
    const l1 = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / d, l2 = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / d, l3 = 1 - l1 - l2;
    if (l1 < -1e-6 || l2 < -1e-6 || l3 < -1e-6) continue;
    r.push([l1 * ay + l2 * by + l3 * cy, t[13]]);
  }
  return r;
}
const pts = []; for (let d = PORTAL2 - 25; d <= RAMP_END + 6; d += 10) for (const s of [-30, 30]) pts.push(at(d, s));
const xs = pts.map((p) => p[0]), zs = pts.map((p) => p[1]), BOX = [Math.min(...xs) - 5, Math.max(...xs) + 5, Math.min(...zs) - 5, Math.max(...zs) + 5];
const F = tris(buildOhioFeeder({ THREE }), BOX), B = tris(buildBallysResort({ THREE }), BOX);
console.log(`triangles near the ramp: feeder ${F.length}, resort ${B.length}`);
const rows = [];
for (let d = PORTAL2 - 24; d <= RAMP_END + 4; d += 2) {
  const rail = at(d, 0)[2], row = { d, rail: +rail.toFixed(2), feederOverTrench: null, feederOverCover: null, resort: {}, resortOverTrench: null };
  for (let s = -30; s <= 30; s += 0.5) {
    const [x, z] = at(d, s), a = Math.abs(s);
    if (a <= 9) for (const [y, nm] of hits(F, x, z)) if (y > 0.5) {
      const k = d < PORTAL2 ? "feederOverCover" : "feederOverTrench";
      if (row[k] === null || y < row[k]) { row[k] = +y.toFixed(2); row[k + "What"] = `${nm} s${s}`; }
    }
    for (const [y, nm] of hits(B, x, z)) {
      const side = s < 0 ? "left" : "right", e = (row.resort[side] ||= { any: null, anyWhat: "", standing: null, standingWhat: "" });
      if (e.any === null || a < e.any) { e.any = a; e.anyWhat = `${nm} y${y.toFixed(1)}`; }
      if (y > 0.3 && (e.standing === null || a < e.standing)) { e.standing = a; e.standingWhat = `${nm} y${y.toFixed(1)}`; }
      if (a < 6.8 && d > PORTAL2 && (row.resortOverTrench === null || y > row.resortOverTrench.y)) row.resortOverTrench = { s, y: +y.toFixed(2), nm };
    }
  }
  rows.push(row);
}
for (const r of rows) if ((r.d - PORTAL2 + 24) % 10 === 0 || r.resortOverTrench) console.log(JSON.stringify(r));
const fo = rows.filter((r) => r.feederOverTrench !== null), fc = rows.filter((r) => r.feederOverCover !== null);
console.log("feeder over the trench: d", fo.length ? `${fo[0].d}-${fo.at(-1).d}` : "none", "lowest", Math.min(...fo.map((r) => r.feederOverTrench)), "rail there", fo.length ? Math.min(...fo.map((r) => r.rail)) : "");
console.log("feeder over the cover behind the face: lowest", Math.min(...fc.map((r) => r.feederOverCover)));
for (const side of ["left", "right"]) {
  const v = rows.filter((r) => r.d >= PORTAL2 && r.resort[side]).map((r) => [r.resort[side].any, r.d, r.resort[side].anyWhat, r.resort[side].standing, r.resort[side].standingWhat]);
  v.sort((a, b) => a[0] - b[0]); console.log(side, "nearest resort (any):", JSON.stringify(v[0]));
  const w = v.filter((q) => q[3] !== null).sort((a, b) => a[3] - b[3]); console.log(side, "nearest resort standing >0.3 m:", JSON.stringify(w[0] && [w[0][3], w[0][1], w[0][4]]));
}
