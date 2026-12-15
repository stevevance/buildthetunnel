// v3: build the module in node (no browser), print triangle and material counts (instances counted) for both leaf
// states, the bascules' share, and where the leaves and counterweight trunnions stand (for cameras). Writes nothing.
//   node model-library/st-charles-air-line/refs/v3-count.mjs
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
import { buildStCharlesAirLine, ST_CHARLES_AIR_LINE_CENTRE } from "../st-charles-air-line.js";
for (const opts of [{}, { southUp: true, northUp: false }]) {
  const t0 = performance.now();
  const g = buildStCharlesAirLine({ THREE, origin: ST_CHARLES_AIR_LINE_CENTRE, ...opts });
  const ms = Math.round(performance.now() - t0);
  let tris = 0, bas = 0, bars = 0; const mats = new Set();
  g.updateMatrixWorld(true);
  g.traverse((o) => {
    if (!o.isMesh) return;
    const n = o.geometry.attributes.position.count / 3 * (o.isInstancedMesh ? o.count : 1);
    tris += n; mats.add(o.material.uuid);
    if (o.isInstancedMesh) bars += o.count;
    if (/air-line-|boct-/.test(o.name) || o.isInstancedMesh) bas += n;
  });
  const where = g.children.filter((c) => /leaf|truss/.test(c.name)).map((c) => `${c.name} ${c.position.toArray().map((v) => v.toFixed(1)).join(",")}`);
  console.log(JSON.stringify({ opts, tris, mats: mats.size, ms, movingAndLacing: bas, bars }), "\n ", where.join("\n  "));
}
