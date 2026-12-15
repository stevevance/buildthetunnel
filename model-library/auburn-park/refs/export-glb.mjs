// node model-library/auburn-park/refs/export-glb.mjs [out dir]: builds model-library/auburn-park/auburn-park.js round its centre in plain Node (no
// canvas, so the name signs are left without lettering), counts it, checks the matte rule
// and the footprints' form, and with an out dir exports auburn-park.glb, loads it back, counts again and writes the
// auburn-park.json sidecar.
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
const m = await import("../auburn-park.js");
const count = (o) => {
  let t = 0, inst = 0; const mats = new Set();
  o.traverse((x) => { if (x.isMesh) { const g = x.geometry, n = x.isInstancedMesh ? x.count : 1; if (x.isInstancedMesh) inst += x.count;
    t += n * (g.index ? g.index.count : g.attributes.position.count) / 3; mats.add(x.material.name); } });
  return { triangles: Math.round(t), materials: mats.size, instances: inst };
};
const t0 = performance.now();
const g = m.buildAuburnPark({ THREE, origin: m.AUBURN_PARK_CENTRE });
const ms = Math.round(performance.now() - t0);
const box = new THREE.Box3().setFromObject(g);
const bad = []; g.traverse((x) => { if (x.isMesh && (x.material.roughness < 0.5 || x.material.metalness > 0.2)) bad.push(x.material.name); });
const fp = m.auburnParkBuildingFootprints(m.AUBURN_PARK_CENTRE);
const fpOk = fp.every((r) => r.length >= 8 && r.length % 2 === 0 && r[0] === r[r.length - 2] && r[1] === r[r.length - 1] && r.every(Number.isFinite));
const site = m.auburnParkSite(m.AUBURN_PARK_CENTRE);
const res = { built: count(g), own: g.userData.counts, ms, box: { min: box.min.toArray().map((v) => +v.toFixed(1)), max: box.max.toArray().map((v) => +v.toFixed(1)) },
  shiny: [...new Set(bad)], footprints: fp.length, footprintsOk: fpOk, site: site.map((p) => p.map((v) => +v.toFixed(1))) };
if (OUT) {
  const buf = await new GLTFExporter().parseAsync(g, { binary: true, maxTextureSize: 1024 });
  const back = await new GLTFLoader().parseAsync(buf, "");
  res.loaded = count(back.scene);
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, "auburn-park.glb"), Buffer.from(buf));
  fs.writeFileSync(path.join(OUT, "auburn-park.json"), JSON.stringify({
    model: "auburn-park", module: "model-library/auburn-park/auburn-park.js", builder: "buildAuburnPark", options: {},
    origin: m.AUBURN_PARK_CENTRE, bbox: m.AUBURN_PARK_BBOX, groundElevationNAVD88: 180.4,
    groundNote: "y = 0 is street grade at 79th St and Lowe Ave, 180.4 m NAVD88 (2022 Cook County LiDAR bare earth); the Rock Island bed is 9.1-10.8 m above it",
    axes: "x east, y up, z south; metres", counts: res.built, loadedBack: res.loaded, glbBytes: buf.byteLength,
    note: "Exported in Node without a canvas: the Auburn Park name signs are plain Metra blue (no lettering)",
  }, null, 1));
  res.glbBytes = buf.byteLength;
}
console.log(JSON.stringify(res));
