// node model-library/chicago-halsted-area/refs/export-glb.mjs <project root> <out.glb>: builds the Chicago/Halsted area in headless
// Chrome, counts it, exports a GLB, loads it back, counts again, prints JSON. Adapted from model-library/howard-clark-area/refs/.
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { createRequire } from "node:module";
const [ROOT, OUT] = process.argv.slice(2).map((p) => path.resolve(p));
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
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: true, protocolTimeout: 0, args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const page = await browser.newPage();
page.on("pageerror", (e) => console.error("page error:", e.message));
await page.goto(`http://127.0.0.1:${server.address().port}/__blank.html`);
const r = await page.evaluate(async () => {
  const THREE = await import("/assets/vendor/three.module.js");
  const { GLTFExporter } = await import("/assets/vendor/addons/GLTFExporter.js");
  const { GLTFLoader } = await import("/assets/vendor/addons/GLTFLoader.js");
  const m = await import("/assets/chicago-halsted-area.js");
  const count = (o) => { let t = 0, inst = 0; const mats = new Set(); o.traverse((x) => { if (x.isMesh) { const g = x.geometry, n = x.isInstancedMesh ? x.count : 1; if (x.isInstancedMesh) inst += x.count; t += n * (g.index ? g.index.count : g.attributes.position.count) / 3; mats.add(x.material.name || x.material.uuid); } }); return { triangles: Math.round(t), materials: mats.size, instances: inst }; };
  const t0 = performance.now(); const g = m.buildChicagoHalstedArea({ THREE, origin: m.CHICAGO_HALSTED_AREA_CENTRE }); const ms = performance.now() - t0;
  const built = count(g); const box = new THREE.Box3().setFromObject(g);
  const buf = await new GLTFExporter().parseAsync(g, { binary: true, maxTextureSize: 1024 });
  const back = await new Promise((res, rej) => new GLTFLoader().parse(buf, "", (x) => res(x), rej));
  let b64 = ""; const u8 = new Uint8Array(buf); for (let i = 0; i < u8.length; i += 32768) b64 += String.fromCharCode(...u8.subarray(i, i + 32768));
  return { built, loaded: count(back.scene), ms: Math.round(ms), buildings: m.chicagoHalstedAreaBuildings().length, box: { min: box.min.toArray().map((v) => +v.toFixed(2)), max: box.max.toArray().map((v) => +v.toFixed(2)) }, bbox: m.chicagoHalstedAreaBBox(m.CHICAGO_HALSTED_AREA_CENTRE).map((v) => +v.toFixed(1)), glb: btoa(b64) };
});
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, Buffer.from(r.glb, "base64")); delete r.glb;
const side = { slug: "chicago-halsted-area", origin: [-87.647364, 41.895754], groundNAVD88_m: 180.5,
  axes: "x east, y up, z south, metres; origin = CHICAGO_HALSTED_AREA_CENTRE (the Chicago/Halsted stop), y = 0 at 180.5 m NAVD88 (street grade at the viaducts' feet)", ...r };
fs.writeFileSync(OUT.replace(/\.glb$/, ".json"), JSON.stringify(side, null, 2));
console.log(JSON.stringify(r));
await browser.close(); server.close();
