// node model-library/michigan-avenue/refs/export-glb.mjs <out-dir>: builds model-library/michigan-avenue/michigan-avenue.js round its centre in Node (no
// browser on the droplet), exports michigan-avenue.glb with GLTFExporter, loads it back with GLTFLoader, counts both,
// and writes the michigan-avenue.json sidecar (origin, ground, axes, counts).
import fs from "node:fs";
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
import { GLTFExporter } from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/addons/GLTFExporter.js";
import { GLTFLoader } from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/addons/GLTFLoader.js";
import * as M from "../michigan-avenue.js";
// GLTFExporter reads its Blob back with FileReader, which Node lacks
globalThis.FileReader ??= class { readAsArrayBuffer(b) { b.arrayBuffer().then((r) => { this.result = r; this.onloadend?.(); }); }
  readAsDataURL(b) { b.arrayBuffer().then((r) => { this.result = `data:${b.type};base64,` + Buffer.from(r).toString("base64"); this.onloadend?.(); }); } };
const out = process.argv[2], NAME = process.argv[3] || "michigan-avenue";   // [name]: e.g. michigan-avenue-run2
const count = (o) => { let t = 0, inst = 0; const mats = new Set(); o.traverse((x) => { if (x.isMesh) { const g = x.geometry, n = x.isInstancedMesh ? x.count : 1; if (x.isInstancedMesh) inst += x.count; t += n * (g.index ? g.index.count : g.attributes.position.count) / 3; mats.add(x.material.name); } }); return { triangles: Math.round(t), materials: mats.size, instances: inst }; };
const t0 = performance.now();
const g = M.buildMichiganAvenue({ THREE });
const ms = Math.round(performance.now() - t0);
const built = count(g), box = new THREE.Box3().setFromObject(g);
const buf = await new GLTFExporter().parseAsync(g, { binary: true });
fs.writeFileSync(`${out}/${NAME}.glb`, Buffer.from(buf));
const back = await new Promise((res, rej) => new GLTFLoader().parse(buf, "", res, rej));
const loaded = count(back.scene);
const side = { model: "michigan-avenue", segments: Object.keys(M.MICHIGAN_AVENUE_SEGMENTS), origin: M.MICHIGAN_AVENUE_CENTRE,
  bbox: M.MICHIGAN_AVENUE_BBOX, groundNAVD88m: 181.2, groundNote: "y = 0 is the Michigan Ave sidewalk, 181.06-181.29 m NAVD88 (2022 Cook County LiDAR DTM)",
  axes: "metres; x east, y up, z south in the module (glTF: +x east, +y up, +z south)", built, own: g.userData.counts, loaded, buildMs: ms,
  box: { min: box.min.toArray().map((v) => +v.toFixed(2)), max: box.max.toArray().map((v) => +v.toFixed(2)) }, bytes: buf.byteLength };
fs.writeFileSync(`${out}/${NAME}.json`, JSON.stringify(side, null, 1));
console.log(JSON.stringify(side));
