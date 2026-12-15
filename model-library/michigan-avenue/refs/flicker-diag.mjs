// node model-library/michigan-avenue/refs/flicker-diag.mjs [out.json]: builds model-library/michigan-avenue/michigan-avenue.js round its centre and lists every
// pair of same-facing faces (instanced boxes and the merged wall soups) that lie in one plane (within 5 mm) and overlap
// by more than 0.0025 m², like tools/scene-lint.mjs's flicker check, with the building each sits in. Local metres.
import fs from "node:fs";
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
import * as M from "../michigan-avenue.js";

const g = M.buildMichiganAvenue({ THREE });
const faces = [];   // { look, n: [x,y,z], d, pts: [[x,y,z]...] }
const v = new THREE.Vector3();
g.traverse((o) => {
  if (!o.isMesh) return;
  const look = o.name.replace("michigan-avenue-", "");
  if (o.isInstancedMesh && o.name.includes("-box-")) {
    const m = new THREE.Matrix4();
    for (let i = 0; i < o.count; i++) {
      o.getMatrixAt(i, m);
      const P = (x, y, z) => v.set(x, y, z).applyMatrix4(m).toArray();
      for (const ax of [0, 1, 2]) for (const s of [-0.5, 0.5]) {
        const c = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([a, b]) => {
          const p = [0, 0, 0]; p[ax] = s; p[(ax + 1) % 3] = a - 0.5; p[(ax + 2) % 3] = b - 0.5; return P(...p); });
        faces.push({ look, i, pts: c });
      }
    }
  } else if (!o.isInstancedMesh) {
    const a = o.geometry.attributes.position.array;
    for (let k = 0; k < a.length; k += 9) faces.push({ look, i: -1, pts: [[a[k], a[k + 1], a[k + 2]], [a[k + 3], a[k + 4], a[k + 5]], [a[k + 6], a[k + 7], a[k + 8]]] });
  }
});
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
for (const f of faces) {
  let n = cross(sub(f.pts[1], f.pts[0]), sub(f.pts[2], f.pts[0])); const l = Math.hypot(...n); n = n.map((x) => x / l);
  // canonical direction (ignore facing: the linter counts both)
  if (n[1] < -1e-6 || (Math.abs(n[1]) < 1e-6 && (n[0] < -1e-6 || (Math.abs(n[0]) < 1e-6 && n[2] < 0)))) n = n.map((x) => -x);
  f.n = n; f.d = dot(n, f.pts[0]);
}
const buckets = new Map();
for (const f of faces) {
  const key = (q) => `${Math.round(Math.atan2(f.n[2], f.n[0]) * 2000)}|${Math.round(f.n[1] * 2000)}|${q}`;
  f.q = Math.round(f.d / 0.01);
  (buckets.get(key(f.q)) || buckets.set(key(f.q), []).get(key(f.q))).push(f);
  f.key = key;
}
// convex polygon clipping in the plane's 2D frame
function area2(p) { let s = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - a[1] * b[0]; } return s / 2; }
function clip(subj, clipP) {
  if (area2(clipP) < 0) clipP = [...clipP].reverse();
  let out = subj;
  for (let i = 0; i < clipP.length && out.length; i++) {
    const A = clipP[i], B = clipP[(i + 1) % clipP.length], inp = out; out = [];
    const side = (p) => (B[0] - A[0]) * (p[1] - A[1]) - (B[1] - A[1]) * (p[0] - A[0]);
    for (let j = 0; j < inp.length; j++) {
      const P = inp[j], Q = inp[(j + 1) % inp.length], sp = side(P), sq = side(Q);
      if (sp >= 0) out.push(P);
      if ((sp >= 0) !== (sq >= 0)) { const t = sp / (sp - sq); out.push([P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t]); }
    }
  }
  return out;
}
const fp = M.michiganAvenueBuildingFootprints();
const ids = fs.readFileSync(new URL("../../../brag-output/2026-11-24-cab-ride-hyde-rogers/model-library/michigan-avenue/michigan-avenue.js", import.meta.url), "utf8").match(/\{ id: "[^"]+"/g).map((s) => s.slice(7, -1));
const near = (x, z) => { let best = -1, bd = 1e9; fp.forEach((r, bi) => { for (let i = 0; i < r.length; i += 2) { const d = Math.hypot(r[i] - x, r[i + 1] - z); if (d < bd) { bd = d; best = bi; } } }); return ids[best]; };
// a face's extent: [xmin, xmax, ymin, ymax, zmin, zmax], centimetres
const ext = (f) => [0, 1, 2].flatMap((k) => [Math.min(...f.pts.map((p) => p[k])), Math.max(...f.pts.map((p) => p[k]))]).map((x) => Math.round(x * 100));
const pairs = [], seen = new Set();
for (const f of faces) for (const dq of [-1, 0, 1]) for (const h of buckets.get(f.key(f.q + dq)) || []) {
  if (h === f || Math.abs(h.d - f.d) > 0.005) continue;
  const id = [faces.indexOf(f), faces.indexOf(h)].sort((a, b) => a - b).join(); if (seen.has(id)) continue; seen.add(id);
  if (f.look === h.look && f.i === h.i && f.i >= 0) continue;
  let u = Math.abs(f.n[1]) > 0.9 ? [1, 0, 0] : cross([0, 1, 0], f.n); const ul = Math.hypot(...u); u = u.map((x) => x / ul);
  const w = cross(f.n, u), to2 = (p) => [dot(p, u), dot(p, w)];
  const I = clip(f.pts.map(to2), h.pts.map(to2)); if (I.length < 3) continue;
  const A = Math.abs(area2(I)); if (A < 0.0025) continue;
  const c = I.reduce((s, p) => [s[0] + p[0] / I.length, s[1] + p[1] / I.length], [0, 0]);
  const P = [0, 1, 2].map((k) => u[k] * c[0] + w[k] * c[1] + f.n[k] * f.d);
  pairs.push({ at: P.map((x) => +x.toFixed(2)), area: +A.toFixed(3), n: f.n.map((x) => +x.toFixed(2)), a: f.look, b: h.look, sameLook: f.look === h.look, bld: near(P[0], P[2]),
    fa: ext(f), fb: ext(h), ia: f.i, ib: h.i });
}
pairs.sort((a, b) => b.area - a.area);
const own = pairs;
console.log(`${own.length} pairs, ${own.filter((p) => !p.sameLook).length} across looks`);
const byKind = {}; for (const p of own) { const k = `${[p.a, p.b].sort().join("|")} n${p.n.map((x) => Math.round(x)).join(",")}`; byKind[k] = (byKind[k] || 0) + 1; }
console.log(Object.entries(byKind).sort((a, b) => b[1] - a[1]).slice(0, 30).map(([k, n]) => `${n}\t${k}`).join("\n"));
const cross_ = own.filter((p) => !p.sameLook);
for (const p of cross_.slice(0, +process.env.TOP || 40)) console.log(JSON.stringify(p));
// the coordinator's list (model-library/michigan-avenue/refs/lint-remaining.json, world frame): which still has a cross-look pair within
// 1.5 m. The scene's frame is this one moved by T (matched on McCormick's and 1000M's pairs)
const T = [-404.56, 0, -2056.51];
const LR = JSON.parse(fs.readFileSync(new URL("./lint-remaining.json", import.meta.url), "utf8")).issues;
let left = 0;
for (const is of LR) {
  const q = is.at.local.map((x, k) => x - T[k]);
  const hit = cross_.find((p) => Math.hypot(p.at[0] - q[0], p.at[1] - q[1], p.at[2] - q[2]) < 1.5);
  if (hit) left++;
  console.log(`${hit ? "LEFT" : "gone"}\t${q.map((x) => x.toFixed(1)).join(",")}\t${is.objects.map((s) => s.split('"')[1]).join(" | ")}\t${hit ? hit.bld : ""}`);
}
console.log(`${left} of ${LR.length} listed issues left`);
if (process.argv[2]) fs.writeFileSync(process.argv[2], JSON.stringify(own, null, 1));
