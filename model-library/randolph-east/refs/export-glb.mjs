// node model-library/randolph-east/refs/export-glb.mjs [out dir]: builds model-library/randolph-east/randolph-east.js round its centre in plain Node (no
// canvas, so the facade textures are left out and each look's mean colour used), counts it, checks the matte rule
// and the footprints' form, and with an out dir exports randolph-east.glb, loads it back, counts again and writes the
// randolph-east.json sidecar.
import fs from "node:fs";
import path from "node:path";
import { register } from "node:module";
register("./three-hooks.mjs", import.meta.url);
const [OUT] = process.argv.slice(2);
globalThis.FileReader = class {
  _done(r) { this.result = r; this.onload?.({ target: this }); this.onloadend?.({ target: this }); }
  readAsArrayBuffer(b) { b.arrayBuffer().then((r) => this._done(r)); }
  readAsDataURL(b) { b.arrayBuffer().then((r) => this._done(`data:${b.type};base64,` + Buffer.from(r).toString("base64"))); }
};
const THREE = await import("three");
const { GLTFExporter } = await import("../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/addons/GLTFExporter.js");
const { GLTFLoader } = await import("../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/addons/GLTFLoader.js");
const m = await import("../randolph-east.js");
const count = (o) => {
  let t = 0, inst = 0; const mats = new Set();
  o.traverse((x) => { if (x.isMesh) { const g = x.geometry, n = x.isInstancedMesh ? x.count : 1; if (x.isInstancedMesh) inst += x.count;
    t += n * (g.index ? g.index.count : g.attributes.position.count) / 3; mats.add(x.material.name); } });
  return { triangles: Math.round(t), materials: mats.size, instances: inst };
};
const t0 = performance.now();
const g = m.buildRandolphEast({ THREE, origin: m.RANDOLPH_EAST_CENTRE });
const ms = Math.round(performance.now() - t0);
const box = new THREE.Box3().setFromObject(g);
const bad = []; g.traverse((x) => { if (x.isMesh && (x.material.roughness < 0.5 || x.material.metalness > 0.2)) bad.push(x.material.name); });
const fp = m.randolphEastBuildingFootprints(m.RANDOLPH_EAST_CENTRE);
const fpOk = fp.every((r) => r.length >= 8 && r.length % 2 === 0 && r[0] === r[r.length - 2] && r[1] === r[r.length - 1] && r.every(Number.isFinite));
const site = m.randolphEastSite(m.RANDOLPH_EAST_CENTRE);
const res = { built: count(g), own: g.userData.counts, ms, box: { min: box.min.toArray().map((v) => +v.toFixed(1)), max: box.max.toArray().map((v) => +v.toFixed(1)) },
  shiny: [...new Set(bad)], footprints: fp.length, footprintsOk: fpOk, site: site.map((p) => p.map((v) => +v.toFixed(1))) };
if (OUT) {
  const buf = await new GLTFExporter().parseAsync(g, { binary: true, maxTextureSize: 1024 });
  const back = await new GLTFLoader().parseAsync(buf, "");
  res.loaded = count(back.scene);
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, "randolph-east.glb"), Buffer.from(buf));
  fs.writeFileSync(path.join(OUT, "randolph-east.json"), JSON.stringify({
    model: "randolph-east", module: "model-library/randolph-east/randolph-east.js", builder: "buildRandolphEast", options: {},
    origin: m.RANDOLPH_EAST_CENTRE, bbox: m.RANDOLPH_EAST_BBOX, groundElevationNAVD88: 181.0,
    groundNote: "y = 0 is the lower-level grade (Lower Randolph, Field Blvd, Harbor Dr); upper Randolph's deck is 9-12 m above it (2022 Cook County LiDAR)",
    axes: "x east, y up, z south; metres", counts: res.built, loadedBack: res.loaded, glbBytes: buf.byteLength,
    note: "Exported in Node without a canvas: each facade texture is replaced by its look's mean colour",
  }, null, 1));
  res.glbBytes = buf.byteLength;
}
console.log(JSON.stringify(res));
