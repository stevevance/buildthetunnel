// Build the module in Node for both phases: counts, NaN check, bounding box in lon/lat, footprints.
//   node model-library/ohare-global-terminal/refs/check.mjs
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
import * as M from "../ohare-global-terminal.js";

const C = M.OHARE_GLOBAL_TERMINAL_CENTRE;
for (const phase of ["today", "built"]) {
  const t0 = Date.now();
  const g = M.buildOhareGlobalTerminal({ THREE, origin: C, phase });
  const ms = Date.now() - t0;
  let nan = 0; const mats = new Set();
  g.traverse((o) => { if (!o.isMesh) return; mats.add(o.material.name);
    const a = o.geometry.attributes.position.array; for (const v of a) if (!Number.isFinite(v)) nan++;
    const n = o.geometry.attributes.normal.array; for (const v of n) if (!Number.isFinite(v)) nan++; });
  g.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(g);
  const k = 111320 * Math.cos(C[1] * Math.PI / 180);
  const lon = (x) => +(C[0] + x / k).toFixed(5), lat = (z) => +(C[1] - z / 111070).toFixed(5);
  console.log(phase, JSON.stringify(g.userData.counts), "materials", mats.size, "nan", nan, "ms", ms);
  console.log("  box", box.min.toArray().map((v) => v.toFixed(1)).join(","), "..", box.max.toArray().map((v) => v.toFixed(1)).join(","));
  console.log("  bbox [w,s,e,n]", [lon(box.min.x), lat(box.max.z), lon(box.max.x), lat(box.min.z)]);
  console.log("  centre", [+(C[0] + (box.min.x + box.max.x) / 2 / k).toFixed(5), +(C[1] - (box.min.z + box.max.z) / 2 / 111070).toFixed(5)]);
  const fp = M.ohareGlobalTerminalBuildingFootprints(C, { phase });
  console.log("  footprints", fp.length, fp.map((r) => r.length / 2 + " pts, closed " + (r[0] === r[r.length - 2] && r[1] === r[r.length - 1])).join("; "));
}
console.log("headhouse pts", M.ohareGlobalTerminalHeadhouseFootprint(C).length / 2, "site pts", M.ohareGlobalTerminalSite(C).length);
