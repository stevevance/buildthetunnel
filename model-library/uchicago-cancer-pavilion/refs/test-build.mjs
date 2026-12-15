// node model-library/uchicago-cancer-pavilion/refs/test-build.mjs: builds the module in Node (no canvas textures) and prints the
// counts, the bounding box, the footprints and the bbox check
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
import * as m from "../uchicago-cancer-pavilion.js";
const g = m.buildUchicagoCancerPavilion({ THREE });
const box = new THREE.Box3().setFromObject(g);
console.log("counts", g.userData.counts);
console.log("box", box.min.toArray().map((v) => +v.toFixed(2)), box.max.toArray().map((v) => +v.toFixed(2)));
const meshes = []; g.traverse((o) => { if (o.isMesh) meshes.push(`${o.name}:${o.isInstancedMesh ? o.count + "x" : ""}${(o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3}`); });
console.log(meshes.join("  "));
const fp = m.uchicagoCancerPavilionBuildingFootprints(m.UCHICAGO_CANCER_PAVILION_CENTRE);
console.log("footprints", fp.length, fp.map((r) => r.length / 2));
const site = m.uchicagoCancerPavilionSite(m.UCHICAGO_CANCER_PAVILION_CENTRE);
const [lon0, lat0] = m.UCHICAGO_CANCER_PAVILION_CENTRE, k = 111320 * Math.cos(lat0 * Math.PI / 180);
const ll = site.map(([x, z]) => [lon0 + x / k, lat0 - z / 111070]);
console.log("site lon/lat extent", Math.min(...ll.map((p) => p[0])).toFixed(5), Math.min(...ll.map((p) => p[1])).toFixed(5), Math.max(...ll.map((p) => p[0])).toFixed(5), Math.max(...ll.map((p) => p[1])).toFixed(5), "bbox", m.UCHICAGO_CANCER_PAVILION_BBOX);
