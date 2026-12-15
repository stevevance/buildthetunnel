// Builds model-library/north-portal/north-portal.js in node (no textures) and prints its counts, its bounding box, the build time, and the
// highest point within 20 m of the portal (against the Ohio feeder's girders, 5.5 m up).   node model-library/north-portal/refs/check.mjs
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
import { buildNorthPortal, northPortalSite, NORTH_PORTAL_CENTRE } from "../north-portal.js";
const t0 = performance.now();
const g = buildNorthPortal({ THREE, textures: false });
const ms = performance.now() - t0;
const box = new THREE.Box3().setFromObject(g);
const P = [-2014.725, -3170.688];                    // the portal's centre, film origin (portal-geometry.json, d = 15022.5)
let top = -1e9; const v = new THREE.Vector3(), m = new THREE.Matrix4();
g.traverse((o) => {
  if (!o.geometry) return;
  const pos = o.geometry.attributes.position, n = o.isInstancedMesh ? o.count : 1;
  for (let k = 0; k < n; k++) {
    if (o.isInstancedMesh) o.getMatrixAt(k, m); else m.identity();
    for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i).applyMatrix4(m); if (Math.hypot(v.x - P[0], v.z - P[1]) < 20) top = Math.max(top, v.y); }
  }
});
console.log(JSON.stringify({ ...g.userData, meshes: g.children.length, buildMs: Math.round(ms), bboxMin: box.min.toArray().map((x) => +x.toFixed(1)), bboxMax: box.max.toArray().map((x) => +x.toFixed(1)), highestNearPortal: +top.toFixed(2), siteRingPts: northPortalSite()[0].length / 2, centre: NORTH_PORTAL_CENTRE }));
