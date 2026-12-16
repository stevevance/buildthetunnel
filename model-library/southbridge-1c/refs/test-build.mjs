// Build the model in Node and print its counts, bounding box, footprints and site: node model-library/southbridge-1c/refs/test-build.mjs
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
import * as m from "../southbridge-1c.js";
const t = Date.now(), g = m.buildSouthbridge1c({ THREE });
console.log(JSON.stringify(g.userData.counts), Date.now() - t, "ms");
const b = new THREE.Box3().setFromObject(g);
console.log("box", b.min.toArray().map((v) => +v.toFixed(2)), b.max.toArray().map((v) => +v.toFixed(2)));
console.log("footprints", JSON.stringify(m.southbridge1cBuildingFootprints(m.SOUTHBRIDGE_1C_CENTRE).map((r) => r.map((v) => +v.toFixed(2)))));
console.log("site", JSON.stringify(m.southbridge1cSite().map((p) => p.map((v) => +v.toFixed(2)))));
