// v2: build the module in node (no browser), print triangle and material counts for both leaf states. Writes nothing.
//   node model-library/st-charles-air-line/refs/v2-count.mjs
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
import { buildStCharlesAirLine, ST_CHARLES_AIR_LINE_CENTRE, stCharlesAirLineSite } from "../st-charles-air-line.js";
for (const opts of [{}, { southUp: true, northUp: false }]) {
  const t0 = performance.now();
  const g = buildStCharlesAirLine({ THREE, origin: ST_CHARLES_AIR_LINE_CENTRE, ...opts });
  const ms = Math.round(performance.now() - t0);
  let tris = 0; const mats = new Set(), per = {};
  g.updateMatrixWorld(true);
  g.traverse((o) => { if (!o.isMesh) return; const n = o.geometry.attributes.position.count / 3; tris += n; mats.add(o.material.uuid); const k = o.name.split("-").pop(); per[k] = (per[k] || 0) + n; });
  const box = new THREE.Box3().setFromObject(g);
  console.log(JSON.stringify({ opts, tris, mats: mats.size, ms, box: [box.min.toArray(), box.max.toArray()].map((v) => v.map((x) => +x.toFixed(1))), per }));
}
console.log("site rings", stCharlesAirLineSite().length);
