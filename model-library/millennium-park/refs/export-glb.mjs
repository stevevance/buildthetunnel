// node model-library/millennium-park/refs/export-glb.mjs <out dir> [options JSON]: builds model-library/millennium-park/millennium-park.js round its centre
// in plain Node (no Chrome here; the garden's canvas texture is left out, its plain green used), counts it, exports
// millennium-park.glb, loads it back, counts again, writes the millennium-park.json sidecar and prints the counts.
import fs from "node:fs";
import path from "node:path";
import { register } from "node:module";
register("./three-hooks.mjs", import.meta.url);
const [OUT, OPTS = "{}"] = process.argv.slice(2);
globalThis.FileReader = class {
  _done(r) { this.result = r; this.onload?.({ target: this }); this.onloadend?.({ target: this }); }
  readAsArrayBuffer(b) { b.arrayBuffer().then((r) => this._done(r)); }
  readAsDataURL(b) { b.arrayBuffer().then((r) => this._done(`data:${b.type};base64,` + Buffer.from(r).toString("base64"))); }
};
const THREE = await import("three");
const { GLTFExporter } = await import("../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/addons/GLTFExporter.js");
const { GLTFLoader } = await import("../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/addons/GLTFLoader.js");
const m = await import("../millennium-park.js");
const count = (o) => {
  let t = 0, inst = 0; const mats = new Set();
  o.traverse((x) => { if (x.isMesh) { const g = x.geometry, n = x.isInstancedMesh ? x.count : 1; if (x.isInstancedMesh) inst += x.count;
    t += n * (g.index ? g.index.count : g.attributes.position.count) / 3; mats.add(x.material.name); } });
  return { triangles: Math.round(t), materials: mats.size, instances: inst };
};
const t0 = performance.now();
const g = m.buildMillenniumPark({ THREE, origin: m.MILLENNIUM_PARK_CENTRE, ...JSON.parse(OPTS) });
const ms = Math.round(performance.now() - t0);
const box = new THREE.Box3().setFromObject(g);
const built = count(g);
// check the matte rule and the footprints' form
const bad = []; g.traverse((x) => { if (x.isMesh && (x.material.roughness < 0.5 || x.material.metalness > 0.2)) bad.push(x.material.name); });
const fp = m.millenniumParkBuildingFootprints(m.MILLENNIUM_PARK_CENTRE);
const fpOk = fp.every((r) => r.length >= 8 && r.length % 2 === 0 && r[0] === r[r.length - 2] && r[1] === r[r.length - 1] && r.every(Number.isFinite));
const res = { built, own: g.userData.counts, ms, box: { min: box.min.toArray().map((v) => +v.toFixed(1)), max: box.max.toArray().map((v) => +v.toFixed(1)) },
  shiny: [...new Set(bad)], footprints: fp.length, footprintsOk: fpOk, site: m.millenniumParkSite(m.MILLENNIUM_PARK_CENTRE).length };
if (OUT) {
  const buf = await new GLTFExporter().parseAsync(g, { binary: true, maxTextureSize: 1024 });
  const back = await new GLTFLoader().parseAsync(buf, "");
  res.loaded = count(back.scene);
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, "millennium-park.glb"), Buffer.from(buf));
  fs.writeFileSync(path.join(OUT, "millennium-park.json"), JSON.stringify({
    model: "millennium-park", module: "model-library/millennium-park/millennium-park.js", builder: "buildMillenniumPark", options: JSON.parse(OPTS),
    origin: m.MILLENNIUM_PARK_CENTRE, bbox: m.MILLENNIUM_PARK_BBOX, groundElevationNAVD88: 181.5,
    groundNote: "y = 0 is Michigan Ave's sidewalk by the park; the park's own grade runs from y -3.6 to +14.3 (2022 Cook County LiDAR)",
    axes: "x east, y up, z south; metres", counts: res.built, loadedBack: res.loaded, glbBytes: buf.byteLength,
    note: "Exported in Node without a canvas: the Lurie Garden's 256 px planting texture is replaced by its plain green",
  }, null, 1));
  res.glbBytes = buf.byteLength;
}
console.log(JSON.stringify(res));
