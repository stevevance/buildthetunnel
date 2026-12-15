// Build the model in Node and print its counts, world bounding box, bbox in lon/lat and footprints:
//   node model-library/larrabee-955/refs/test-build.mjs (from the project folder)
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
import * as H from "../larrabee-955.js";

const t0 = performance.now();
const g = H.buildLarrabee955({ THREE });
const ms = performance.now() - t0;
g.updateMatrixWorld(true);
const box = new THREE.Box3().setFromObject(g);
console.log("counts", JSON.stringify(g.userData.counts), "build ms", ms.toFixed(0));
console.log("box", box.min.toArray().map((v) => v.toFixed(2)), box.max.toArray().map((v) => v.toFixed(2)));
const [lon0, lat0] = H.LARRABEE_955_CENTRE, k = 111320 * Math.cos(lat0 * Math.PI / 180);
const lon = (x) => (lon0 + x / k).toFixed(5), lat = (z) => (lat0 - z / 111070).toFixed(5);
console.log("bbox from model [w,s,e,n]", lon(box.min.x), lat(box.max.z), lon(box.max.x), lat(box.min.z), "declared", H.LARRABEE_955_BBOX);
console.log("footprints", H.larrabee955BuildingFootprints().map((r) => r.map((v) => v.toFixed(1)).join(",")));
console.log("site", H.larrabee955Site().length, "points");
// the pin, in local metres
console.log("pin local", ((-87.64294 - lon0) * k).toFixed(1), ((lat0 - 41.900311) * 111070).toFixed(1));
const mats = new Set(); g.traverse((o) => o.isMesh && mats.add(o.material.name)); console.log([...mats].join(" "));
