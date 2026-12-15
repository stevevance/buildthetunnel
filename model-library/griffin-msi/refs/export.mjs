// Export model-library/griffin-msi/griffin-msi.js as a GLB (with its JSON sidecar) in headless Chrome, then load it back and count it.
//   node model-library/griffin-msi/refs/export.mjs <out-dir>
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const OUT = process.argv[2]; fs.mkdirSync(OUT, { recursive: true });
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript" };
const server = http.createServer((req, res) => {
  const file = path.join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.statusCode = 404; return res.end(); }
  res.setHeader("Content-Type", TYPES[path.extname(file)] || "application/octet-stream"); fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const browser = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, args: ["--ignore-gpu-blocklist", "--use-angle=metal"] });
const page = await browser.newPage();
page.on("pageerror", (e) => console.error("page error:", e.message));
await page.goto(`http://127.0.0.1:${server.address().port}/tools/export-models.html`, { waitUntil: "load" });
await page.waitForFunction(() => window.ready, { timeout: 60000 });
const r = await page.evaluate(async () => {
  const THREE = await import("/assets/vendor/three.module.js");
  const { GLTFExporter } = await import("/assets/vendor/addons/exporters/GLTFExporter.js").catch(() => import("/assets/vendor/addons/GLTFExporter.js"));
  const { GLTFLoader } = await import("/assets/vendor/addons/loaders/GLTFLoader.js").catch(() => import("/assets/vendor/addons/GLTFLoader.js"));
  const M = await import("/assets/griffin-msi.js");
  const count = (o) => { let tris = 0, inst = 0; const mats = new Set(); o.traverse((m) => { if (!m.isMesh) return; mats.add(m.material.name);
    const n = (m.geometry.index ? m.geometry.index.count : m.geometry.attributes.position.count) / 3; const c = m.isInstancedMesh ? m.count : 1; tris += n * c; if (m.isInstancedMesh) inst += c; }); return { tris, instances: inst, materials: mats.size }; };
  const obj = M.buildGriffinMsi({ THREE, origin: M.GRIFFIN_MSI_CENTRE });
  const before = count(obj);
  const glb = await new GLTFExporter().parseAsync(obj, { binary: true, maxTextureSize: 1024 });
  const back = await new GLTFLoader().parseAsync(glb, "");
  const after = count(back.scene);
  let s = ""; const b = new Uint8Array(glb); for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000));
  return { before, after, glb: btoa(s), centre: M.GRIFFIN_MSI_CENTRE, bbox: M.GRIFFIN_MSI_BBOX };
});
fs.writeFileSync(path.join(OUT, "griffin-msi.glb"), Buffer.from(r.glb, "base64"));
const side = { model: "griffin-msi", module: "model-library/griffin-msi/griffin-msi.js", builder: "buildGriffinMsi", origin_lonlat: r.centre, bbox_wsen: r.bbox,
  ground_navd88_m: 178.7, axes: "x east, y up, z south (glTF -z is north), metres from the origin; y 0 = 178.7 m NAVD88",
  counts: r.before, reloaded_counts: r.after, bytes: Buffer.from(r.glb, "base64").length };
fs.writeFileSync(path.join(OUT, "griffin-msi.json"), JSON.stringify(side, null, 2));
console.log(JSON.stringify({ before: r.before, after: r.after, bytes: side.bytes }));
await browser.close(); server.close();
