// node model-library/michigan-avenue/refs/pair-detail.mjs diag.json [n]: for each cross-look pair in a flicker-diag.mjs output (the
// first n by area), prints the two instanced boxes it names (centre, size along/up/out, heading) and the building's
// parts (top, y0), to see which kit rule put two faces in one plane. Local metres. Flicker pass 2, 2026-12-13.
import fs from "node:fs";
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
import * as M from "../michigan-avenue.js";

const pairs = JSON.parse(fs.readFileSync(process.argv[2], "utf8")).filter((p) => !p.sameLook).sort((a, b) => b.area - a.area);
const n = +(process.argv[3] || 999);
const g = M.buildMichiganAvenue({ THREE });
const byLook = {};
g.traverse((o) => { if (o.isInstancedMesh && o.name.includes("-box-")) byLook[o.name.replace("michigan-avenue-", "")] = o; });
const m = new THREE.Matrix4(), p = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3(), e = new THREE.Euler();
const box = (look, i) => {
  if (i < 0 || !byLook[look]) return `${look} (soup)`;
  byLook[look].getMatrixAt(i, m); m.decompose(p, q, s); e.setFromQuaternion(q);
  const f = (v) => v.toFixed(2);
  return `${look}#${i} c=[${f(p.x)},${f(p.y)},${f(p.z)}] y=${f(p.y - s.y / 2)}..${f(p.y + s.y / 2)} along=${f(s.x)} out=${f(s.z)} ry=${(e.y * 180 / Math.PI).toFixed(0)}`;
};
for (const r of pairs.slice(0, n)) {
  console.log(`${r.area} ${r.bld} n=[${r.n.map((v) => v.toFixed(2))}] at=[${r.at}]\n   ${box(r.a, r.ia)}\n   ${box(r.b, r.ib)}`);
}
