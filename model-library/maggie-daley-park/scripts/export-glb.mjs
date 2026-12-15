// node model-library/maggie-daley-park/scripts/export-glb.mjs [summer|winter] [out.glb]
// Builds Maggie Daley Park in headless Chrome, so the ground keeps its painted plan texture (check.mjs exports in Node,
// without it), exports a GLB, loads it back and prints the counts as JSON. This is the GLB for the models gallery.
// The out file defaults to maggie-daley-park.glb (summer) or maggie-daley-park-winter.glb beside the module. Serves the
// cab-ride film's folder, whose model-library link reaches this folder; three.js and puppeteer-core come from the film.
// Adapted from model-library/chicago-halsted-viaducts/scripts/export-glb.mjs.
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
const MODEL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ROOT = process.env.FILM || path.resolve(MODEL, "../../brag-output/2026-11-24-cab-ride-hyde-rogers");
const SEASON = process.argv[2] || "summer";
const OUT = path.resolve(process.argv[3] || path.join(MODEL, SEASON === "winter" ? "maggie-daley-park-winter.glb" : "maggie-daley-park.glb"));
const puppeteer = createRequire(path.join(ROOT, "tools/x.js"))("puppeteer-core");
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
const r = await page.evaluate(async (season) => {
  const THREE = await import("/assets/vendor/three.module.js");
  const { GLTFExporter } = await import("/assets/vendor/addons/GLTFExporter.js");
  const { GLTFLoader } = await import("/assets/vendor/addons/GLTFLoader.js");
  const m = await import("/model-library/maggie-daley-park/maggie-daley-park.js");
  const count = (o) => { let t = 0, inst = 0; const mats = new Set(); o.traverse((x) => { if (x.isMesh) { const g = x.geometry, n = x.isInstancedMesh ? x.count : 1; if (x.isInstancedMesh) inst += x.count; t += n * (g.index ? g.index.count : g.attributes.position.count) / 3; mats.add(x.material.name || x.material.uuid); } }); return { triangles: Math.round(t), materials: mats.size, instances: inst }; };
  const t0 = performance.now(); const g = m.buildMaggieDaleyPark({ THREE, origin: m.MAGGIE_DALEY_PARK_CENTRE, season }); const ms = performance.now() - t0;
  const built = count(g); const box = new THREE.Box3().setFromObject(g);
  const buf = await new GLTFExporter().parseAsync(g, { binary: true, maxTextureSize: 1024 });
  const back = await new Promise((res, rej) => new GLTFLoader().parse(buf, "", (x) => res(x), rej));
  let b64 = ""; const u8 = new Uint8Array(buf); for (let i = 0; i < u8.length; i += 32768) b64 += String.fromCharCode(...u8.subarray(i, i + 32768));
  return { season, built, own: g.userData.counts, loaded: count(back.scene), ms: Math.round(ms), box: { min: box.min.toArray().map((v) => +v.toFixed(2)), max: box.max.toArray().map((v) => +v.toFixed(2)) }, glb: btoa(b64) };
}, SEASON);
fs.writeFileSync(OUT, Buffer.from(r.glb, "base64")); delete r.glb;
console.log(JSON.stringify({ ...r, out: OUT, bytes: fs.statSync(OUT).size }));
await browser.close(); server.close();
