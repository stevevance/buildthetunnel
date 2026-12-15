// node model-library/clybourn-station-house/refs/export-glb.mjs <project root> <out.glb>: builds the Clybourn station house, UP-NW fill and viaducts
// in headless Chrome, counts it (instances counted), exports a GLB, loads it back, counts again, and prints JSON.
// Adapted from model-library/roosevelt-road-bridge/refs/export-glb.mjs.
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { createRequire } from "node:module";
const [ROOT, OUT, WATER = "0", PREVIEW = "0"] = process.argv.slice(2);
const require = createRequire(path.join(ROOT, "tools/x.js"));
const puppeteer = require("puppeteer-core");
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (u === "/__blank.html") { res.setHeader("Content-Type", "text/html"); return res.end("<!doctype html><title>x</title>"); }
  const file = path.join(ROOT, u);
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.statusCode = 404; return res.end(); }
  res.setHeader("Content-Type", file.endsWith(".js") ? "text/javascript" : "application/octet-stream");
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const browser = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true });
const page = await browser.newPage();
page.on("pageerror", (e) => console.error("page error:", e.message));
await page.goto(`http://127.0.0.1:${server.address().port}/__blank.html`);
const r = await page.evaluate(async (waterY, previewWater) => {
  const THREE = await import("/assets/vendor/three.module.js");
  const { GLTFExporter } = await import("/assets/vendor/addons/GLTFExporter.js");
  const { GLTFLoader } = await import("/assets/vendor/addons/GLTFLoader.js");
  const m = await import("/assets/clybourn-station-house.js");
  const count = (o) => { let t = 0, inst = 0; const mats = new Set(); o.traverse((x) => { if (x.isMesh) { const g = x.geometry, n = x.isInstancedMesh ? x.count : 1; if (x.isInstancedMesh) inst += x.count; t += n * (g.index ? g.index.count : g.attributes.position.count) / 3; mats.add(x.material.name || x.material.uuid); } }); return { triangles: Math.round(t), materials: mats.size, instances: inst }; };
  const t0 = performance.now(); const g = m.buildClybournStationHouse({ THREE, origin: m.CLYBOURN_STATION_HOUSE_CENTRE }); const ms = performance.now() - t0;
  const built = count(g); const box = new THREE.Box3().setFromObject(g);
  const buf = await new GLTFExporter().parseAsync(g, { binary: true, maxTextureSize: 1024 });
  const back = await new Promise((res, rej) => new GLTFLoader().parse(buf, "", (x) => res(x), rej));
  let b64 = ""; const u8 = new Uint8Array(buf); for (let i = 0; i < u8.length; i += 32768) b64 += String.fromCharCode(...u8.subarray(i, i + 32768));
  return { built, own: g.userData.counts, loaded: count(back.scene), ms: Math.round(ms), box: { min: box.min.toArray().map((v) => +v.toFixed(2)), max: box.max.toArray().map((v) => +v.toFixed(2)) }, centre: m.CLYBOURN_STATION_HOUSE_CENTRE, ground: m.CLYBOURN_STATION_HOUSE_GROUND_NAVD88, siteRings: m.clybournStationHouseSite().length, glb: btoa(b64) };
}, +WATER, PREVIEW === "1");
fs.writeFileSync(OUT, Buffer.from(r.glb, "base64")); delete r.glb;
console.log(JSON.stringify(r)); fs.writeFileSync(OUT.replace(/\.glb$/, ".json"), JSON.stringify({ slug: "clybourn-station-house", origin: r.centre, groundNAVD88: r.ground, axes: "x east, y up, z south (GLB: y up, -z north), metres from the origin; y 0 = the film ground", counts: r.loaded, built: r.built, box: r.box, buildMs: r.ms }, null, 1));
await browser.close(); server.close();
