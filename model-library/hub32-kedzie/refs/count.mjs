// Build assets/hub32-kedzie.js in Node (no DOM, so no textures) and print its counts: node refs/hub32-kedzie/count.mjs
import * as THREE from "../../assets/vendor/three.module.js";
import { buildHub32Kedzie, HUB32_KEDZIE_CENTRE } from "../../assets/hub32-kedzie.js";
const t0 = performance.now();
const g = buildHub32Kedzie({ THREE, origin: HUB32_KEDZIE_CENTRE });
const box = new THREE.Box3().setFromObject(g);
console.log(JSON.stringify(g.userData), Math.round(performance.now() - t0) + " ms", box.min.toArray().map(Math.round), box.max.toArray().map(Math.round));
