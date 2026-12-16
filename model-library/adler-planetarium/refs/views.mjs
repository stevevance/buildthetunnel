// Export the GLB and sidecar beside the module (and load it back to check the counts), then render the stills into
// model-library/adler-planetarium/stills/ and a 2x2 contact sheet refs/stills-sheet.jpg. Node only (the droplet has no Chrome):
//   node model-library/adler-planetarium/refs/views.mjs [--glb-only]
// Export adapted from model-library/ohare-hilton/refs/export-glb.mjs.
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
import { GLTFExporter } from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/addons/GLTFExporter.js";
import { GLTFLoader } from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/addons/GLTFLoader.js";
import * as A from "../adler-planetarium.js";

const HERE = new URL(".", import.meta.url).pathname, DIR = HERE + "../", OUT = DIR + "stills/";
fs.mkdirSync(OUT, { recursive: true });
globalThis.FileReader ??= class {
  readAsArrayBuffer(b) { b.arrayBuffer().then((r) => { this.result = r; this.onloadend?.(); this.onload?.({ target: this }); }); }
  readAsDataURL(b) { b.arrayBuffer().then((r) => { this.result = `data:${b.type || "application/octet-stream"};base64,` + Buffer.from(r).toString("base64"); this.onloadend?.(); this.onload?.({ target: this }); }); }
};
const g = A.buildAdlerPlanetarium({ THREE });
const counts = g.userData.counts;
const glb = await new GLTFExporter().parseAsync(g, { binary: true });
fs.writeFileSync(DIR + "adler-planetarium.glb", Buffer.from(glb));
const back = await new Promise((res, rej) => new GLTFLoader().parse(glb, "", res, rej));
let tris = 0; const mats = new Set();
back.scene.traverse((o) => {
  if (!o.isMesh) return;
  mats.add(o.material.name);
  tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3 * (o.isInstancedMesh ? o.count : 1);
});
const sidecar = {
  name: "adler-planetarium", module: "model-library/adler-planetarium/adler-planetarium.js", builder: "buildAdlerPlanetarium",
  origin: A.ADLER_PLANETARIUM_CENTRE, bbox: A.ADLER_PLANETARIUM_BBOX,
  axes: "x east, y up, z south (glTF: y up; the GLB's -z is north)", units: "metres",
  y0: "the lawns round the terrace, 183.6 m NAVD88 (2022 Cook County LiDAR bare earth)",
  ground_navd88_m: 183.6, dome_top_navd88_m: 210.2,
  counts, glb_bytes: glb.byteLength, reloaded: { triangles: Math.round(tris), materials: mats.size },
  textures: "none in the GLB (exported in Node, no canvas; the vertex colours carry the baked shade and wear); in a browser the module paints three canvases (granite 512 px, the dome's copper 1024 x 512 px, paving 256 px)",
};
fs.writeFileSync(DIR + "adler-planetarium.json", JSON.stringify(sidecar, null, 2) + "\n");
console.log(JSON.stringify(counts), "reloaded", JSON.stringify(sidecar.reloaded), (glb.byteLength / 1e6).toFixed(2), "MB");
if (process.argv.includes("--glb-only")) process.exit(0); // the GLB and sidecar only, not the old stills
const fp = A.adlerPlanetariumBuildingFootprints();
console.log("footprints", fp.length, "rings;", fp.map((r) => r.length / 2 + " pts").join(", "), "; site", A.adlerPlanetariumSite().length / 2, "pts");

const VIEWS = [
  ["01-overview-sw", "-120,105,150", "0,6,0", 40],        // from the south-west, about 35 degrees down
  ["02-west-front-stair", "-95,12,-30", "-10,9,0", 42],    // the plaza, the stair and the drum's west faces
  ["03-sky-pavilion-ne", "110,30,-95", "25,6,0", 42],      // the Sky Pavilion from the lake side
  ["04-dome-detail", "-48,30,40", "0,14,0", 40],           // the drum, cornice, plaques and dome
];
for (const [name, cam, look, fov] of VIEWS)
  execFileSync("node", [HERE + "render.mjs", OUT + name + ".png", cam, look, String(fov), "1400", "900"], { stdio: "inherit" });
execFileSync("python3", [HERE + "sheet.py", HERE + "stills-sheet.jpg", "2", "700", "450", ...VIEWS.map(([n]) => OUT + n + ".png")], { stdio: "inherit" });
console.log("sheet", HERE + "stills-sheet.jpg");
