// Build the module in Node, print its counts, the site's lon/lat bounds and the footprint rings' sizes:
//   node model-library/ohare-hilton/refs/test-build.mjs
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
import * as H from "../ohare-hilton.js";

const t0 = performance.now();
const g = H.buildOhareHilton({ THREE });
console.log("counts", JSON.stringify(g.userData.counts), "build ms", (performance.now() - t0).toFixed(0));
const mats = new Set();
g.traverse((o) => { if (o.isMesh) { mats.add(o.material.name); const m = o.material; if (m.roughness < 0.5 || m.metalness > 0.2) console.log("SHINY", m.name); } });
console.log([...mats].join(", "));
const box = new THREE.Box3().setFromObject(g);
console.log("box", box.min.toArray().map((v) => v.toFixed(1)).join(","), "|", box.max.toArray().map((v) => v.toFixed(1)).join(","));
const [lon0, lat0] = H.OHARE_HILTON_CENTRE, kx = 111320 * Math.cos(lat0 * Math.PI / 180);
const site = H.ohareHiltonSite();
const lons = site.map(([x]) => lon0 + x / kx), lats = site.map(([, z]) => lat0 - z / 111070);
console.log("site bbox", [Math.min(...lons), Math.min(...lats), Math.max(...lons), Math.max(...lats)].map((v) => v.toFixed(5)).join(", "));
const fp = H.ohareHiltonBuildingFootprints();
console.log("footprints", fp.map((r) => r.length / 2), "closed", fp.every((r) => r[0] === r[r.length - 2] && r[1] === r[r.length - 1]));
console.log("no canopies", H.ohareHiltonBuildingFootprints(undefined, { canopies: false }).length, H.buildOhareHilton({ THREE, canopies: false, rooftop: false }).userData.counts);
const o2 = H.buildOhareHilton({ THREE, origin: [-87.9, 41.98] });
console.log("shifted", o2.position.toArray().map((v) => v.toFixed(1)));
