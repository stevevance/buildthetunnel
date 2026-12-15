// Build the module in Node (no canvas textures) and print counts, bounds and checks:
//   node model-library/ohare-terminal-1/refs/test-build.mjs
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
import * as M from "../ohare-terminal-1.js";
const t0 = Date.now();
const g = M.buildOhareTerminal1({ THREE });
const ms = Date.now() - t0;
g.updateMatrixWorld(true);
const box = new THREE.Box3().setFromObject(g);
const mats = new Set();
let tris = 0, bad = 0;
g.traverse((o) => {
  if (!o.isMesh) return;
  mats.add(o.material);
  const n = (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
  tris += n * (o.isInstancedMesh ? o.count : 1);
  const p = o.geometry.attributes.position.array;
  for (let i = 0; i < p.length; i++) if (!Number.isFinite(p[i])) { bad++; break; }
  const m = o.material;
  if (m.roughness < 0.5 || m.metalness > 0.2) console.log("SHINY", m.name);
});
console.log("build ms", ms, "counts", JSON.stringify(g.userData.counts), "traversed tris", tris, "materials", mats.size, "NaN meshes", bad);
console.log("bounds min", box.min.toArray().map((v) => v.toFixed(1)).join(","), "max", box.max.toArray().map((v) => v.toFixed(1)).join(","));
console.log("children", g.children.map((c) => `${c.name}${c.isInstancedMesh ? "x" + c.count : ""}`).join(" "));
const fp = M.ohareTerminal1BuildingFootprints(M.OHARE_TERMINAL_1_CENTRE);
console.log("footprints", fp.length, fp.map((r) => r.length / 2).join(","), "closed", fp.every((r) => r[0] === r[r.length - 2] && r[1] === r[r.length - 1]));
console.log("site pts", M.ohareTerminal1Site().length);
const off = M.buildOhareTerminal1({ THREE, jetBridges: false });
console.log("no bridges", JSON.stringify(off.userData.counts));
// bbox check against the built bounds (in lon/lat)
const [lon0, lat0] = M.OHARE_TERMINAL_1_CENTRE, k = 111320 * Math.cos(lat0 * Math.PI / 180);
console.log("bounds as lon/lat W,S,E,N", [lon0 + box.min.x / k, lat0 - box.max.z / 111070, lon0 + box.max.x / k, lat0 - box.min.z / 111070].map((v) => v.toFixed(5)).join(","), "BBOX", M.OHARE_TERMINAL_1_BBOX.join(","));
