#!/usr/bin/env node
// tools/model-views.mjs adapted for the Linux droplet (Chrome path and software GL); same arguments.
//   node model-library/dusable-park/refs/views.mjs <out-dir> <module> <builder> [--centre NAME] [--opts JSON] <view> ...
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "../../../brag-output/2026-11-24-cab-ride-hyde-rogers");
const CHROME = process.env.CHROME || ["/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/snap/bin/chromium"].find((p) => fs.existsSync(p));
const args = process.argv.slice(2);
const take = (flag) => { const i = args.indexOf(flag); if (i < 0) return null; const v = args[i + 1]; args.splice(i, 2); return v; };
const glbOut = take("--glb"); if (glbOut) process.env.GLB = glbOut;
const centre = take("--centre"), opts = JSON.parse(take("--opts") || "{}");
const [outDir, module, fn, ...views] = args;
fs.mkdirSync(outDir, { recursive: true });
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json", ".png": "image/png" };
const server = http.createServer((req, res) => {
  const file = path.join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.statusCode = 404; return res.end(); }
  res.setHeader("Content-Type", TYPES[path.extname(file)] || "application/octet-stream");
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
console.log("chrome", CHROME);
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, protocolTimeout: 0, args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const page = await browser.newPage();
let failed = false;
page.on("pageerror", (e) => { console.error("page error:", e.message); failed = true; });
page.on("console", (m) => { if (m.type() === "error") console.error("console:", m.text()); });
try {
  await page.goto(`http://127.0.0.1:${server.address().port}/tools/model-views.html`, { waitUntil: "load" });
  await page.waitForFunction(() => window.ready, { timeout: 60000 });
  const box = await page.evaluate((m, f, c, o) => window.build(m, f, c, o), module, fn, centre, opts);
  console.log("bounding box", JSON.stringify(box));
  // counts: triangles and materials in the built group
  const counts = await page.evaluate(async (m, f, c, o) => {
    const THREE = await import("/assets/vendor/three.module.js"); const mod = await import(`/${m}`);
    const g = mod[f]({ THREE, origin: c ? mod[c] : undefined, ...o }); let tris = 0; const mats = new Set();
    g.traverse((x) => { if (!x.isMesh || x.name === "preview-water") return; const n = x.geometry.index ? x.geometry.index.count : x.geometry.attributes.position.count; tris += (n / 3) * (x.isInstancedMesh ? x.count : 1); mats.add(x.material.name); });
    return { tris, materials: mats.size, meshes: g.children.length, bbox: mod.DUSABLE_PARK_BBOX, site: mod.dusableParkSite().length };
  }, module, fn, centre, opts);
  console.log("counts", JSON.stringify(counts));
  if (process.env.GLB) { // export the model (default origin, no preview water) and load it back to count
    const b64 = await page.evaluate(async (m, f) => {
      const THREE = await import("/assets/vendor/three.module.js"); const mod = await import(`/${m}`);
      const { GLTFExporter } = await import("/assets/vendor/addons/GLTFExporter.js"); const { GLTFLoader } = await import("/assets/vendor/addons/GLTFLoader.js");
      const g = mod[f]({ THREE }); g.updateMatrixWorld(true);
      const buf = await new GLTFExporter().parseAsync(g, { binary: true });
      const back = await new GLTFLoader().parseAsync(buf, ""); let tris = 0, mats = new Set();
      back.scene.traverse((x) => { if (!x.isMesh) return; const n = x.geometry.index ? x.geometry.index.count : x.geometry.attributes.position.count; tris += (n / 3) * (x.isInstancedMesh ? x.count : 1); mats.add(x.material.name); });
      window.__glbCounts = { tris, materials: mats.size };
      let s = ""; const u = new Uint8Array(buf); for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode(...u.subarray(i, i + 0x8000)); return btoa(s);
    }, module, fn);
    fs.writeFileSync(process.env.GLB, Buffer.from(b64, "base64"));
    console.log("glb", process.env.GLB, fs.statSync(process.env.GLB).size, "bytes, loaded back:", JSON.stringify(await page.evaluate(() => window.__glbCounts)));
  }
  for (const spec of views) {
    const [name, rest] = spec.split("=");
    let v;
    if (rest.startsWith("frame:")) v = { frame: rest.slice(6).split(",").map(Number) };
    else { const [c, l, fov] = rest.split("@"); v = { cam: c.split(",").map(Number), look: l.split(",").map(Number), fov: fov ? +fov : undefined }; }
    const png = await page.evaluate((v) => window.view(v), v);
    const file = path.join(outDir, `${name}.png`);
    fs.writeFileSync(file, Buffer.from(png.split(",")[1], "base64"));
    console.log(file);
  }
} catch (e) { console.error(e.message); failed = true; }
await browser.close(); server.close();
process.exit(failed ? 1 : 0);
