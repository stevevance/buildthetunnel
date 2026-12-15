// node model-library/roosevelt-yards/refs/export-glb.mjs <project root> <out.glb>: builds the Roosevelt Rd yards in headless Chrome round
// their own centre, counts them (instances counted) with and without trains, exports a GLB, loads it back, counts again,
// and prints JSON. Adapted from model-library/lake-shore-drive-bridge/refs/export-glb.mjs.
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { createRequire } from "node:module";
const [ROOT, OUT] = process.argv.slice(2);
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
const r = await page.evaluate(async () => {
  const THREE = await import("/assets/vendor/three.module.js");
  const { GLTFExporter } = await import("/assets/vendor/addons/GLTFExporter.js");
  const { GLTFLoader } = await import("/assets/vendor/addons/GLTFLoader.js");
  const m = await import("/assets/roosevelt-yards.js");
  const count = (o) => { let t = 0, inst = 0; const mats = new Set(); o.traverse((x) => { if (x.isMesh) { const g = x.geometry, n = x.isInstancedMesh ? x.count : 1; if (x.isInstancedMesh) inst += x.count; t += n * (g.index ? g.index.count : g.attributes.position.count) / 3; (Array.isArray(x.material) ? x.material : [x.material]).forEach((q) => mats.add(q.uuid)); } }); return { triangles: Math.round(t), materials: mats.size, instances: inst }; };
  const origin = m.ROOSEVELT_YARDS_CENTRE;
  const t0 = performance.now(); const g = m.buildRooseveltYards({ THREE, origin }); const ms = performance.now() - t0;
  const bare = count(m.buildRooseveltYards({ THREE, origin, trains: false }));
  const built = count(g), box = new THREE.Box3().setFromObject(g);
  const buf = await new GLTFExporter().parseAsync(g, { binary: true, maxTextureSize: 1024 });
  const back = await new Promise((res, rej) => new GLTFLoader().parse(buf, "", (x) => res(x), rej));
  let b64 = ""; const u8 = new Uint8Array(buf); for (let i = 0; i < u8.length; i += 32768) b64 += String.fromCharCode(...u8.subarray(i, i + 32768));
  return { built, bare, own: g.userData.counts, loaded: count(back.scene), ms: Math.round(ms), box: { min: box.min.toArray().map((v) => +v.toFixed(2)), max: box.max.toArray().map((v) => +v.toFixed(2)) }, centre: origin, bbox: m.ROOSEVELT_YARDS_BBOX, site: m.rooseveltYardsSite(origin).map((r) => r.length / 2), footprints: m.rooseveltYardsBuildingFootprints().length, bytes: u8.length, glb: btoa(b64) };
});
fs.writeFileSync(OUT, Buffer.from(r.glb, "base64")); delete r.glb;
console.log(JSON.stringify(r));
await browser.close(); server.close();
