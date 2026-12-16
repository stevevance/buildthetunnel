// Build model-library/quantum-park-south-works/quantum-park-south-works.js in Node and print its counts, its bounding box in lon/lat (for the BBOX
// export), the footprints and how far OSM's footprint corners lie from the drawn parts:
//   node model-library/quantum-park-south-works/refs/test-build.mjs   (from the project folder)
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
import * as Q from "../quantum-park-south-works.js";

const t0 = performance.now();
const g = Q.buildQuantumParkSouthWorks({ THREE });
const ms = performance.now() - t0;
console.log("counts", JSON.stringify(g.userData.counts), `build ${ms.toFixed(0)} ms`);
const mats = new Set();
g.traverse((o) => o.isMesh && mats.add(o.material.name));
console.log("materials", [...mats].join(" "));
g.updateMatrixWorld(true);
const box = new THREE.Box3().setFromObject(g);
const [lon0, lat0] = Q.QUANTUM_PARK_SOUTH_WORKS_CENTRE, kx = 111320 * Math.cos((lat0 * Math.PI) / 180);
const lon = (x) => +(lon0 + x / kx).toFixed(5), lat = (z) => +(lat0 - z / 111070).toFixed(5);
console.log("box (m)", box.min.toArray().map((v) => +v.toFixed(1)), box.max.toArray().map((v) => +v.toFixed(1)));
console.log("bbox [w,s,e,n]", JSON.stringify([lon(box.min.x), lat(box.max.z), lon(box.max.x), lat(box.min.z)]), "exported", JSON.stringify(Q.QUANTUM_PARK_SOUTH_WORKS_BBOX));
const fp = Q.quantumParkSouthWorksBuildingFootprints();
console.log("footprints", fp.map((r) => `${r.length / 2} pts, closed ${r[0] === r[r.length - 2] && r[1] === r[r.length - 1]}`).join("; "));
console.log("site ring", Q.quantumParkSouthWorksSite().length, "pts");
// footprint areas (m2)
const areaOf = (r) => { let a = 0; for (let i = 0; i < r.length - 2; i += 2) a += r[i] * r[i + 3] - r[i + 2] * r[i + 1]; return Math.abs(a / 2); };
console.log("areas m2", fp.map((r) => areaOf(r).toFixed(0)).join(" "), "OSM", areaOf([...Q.quantumParkSouthWorksOsmFootprint(), Q.quantumParkSouthWorksOsmFootprint()[0]].flat()).toFixed(0));
