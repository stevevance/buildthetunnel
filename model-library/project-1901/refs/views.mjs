#!/usr/bin/env node
/*
 * Stills and GLBs of the 1901 Project, in headless Chrome (CHROME=..., default this droplet's /opt/google/chrome/chrome).
 *
 *   node model-library/project-1901/refs/views.mjs <out-dir> <src> [--nolights] [--glb name.glb] [--flat name.glb] <view> ...
 *
 *   src     "module" (model-library/project-1901/project-1901.js, built about PROJECT_1901_CENTRE) or a GLB's path from the project root
 *   --glb   write the built module as GLB (EXT_mesh_gpu_instancing for the trees) into out-dir
 *   --flat  write it as the bake's input: instances expanded, the module's painted shading dropped
 *   view    name=cx,cy,cz@lx,ly,lz[@fov], local metres about PROJECT_1901_CENTRE (x east, y up, z south)
 *
 * Prints the build's counts and time, then each file written. A copy of tools/model-views.mjs's harness.
 */
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const CHROME = process.env.CHROME || "/opt/google/chrome/chrome";
const args = process.argv.slice(2);
const take = (flag, val = true) => { const i = args.indexOf(flag); if (i < 0) return null; const v = val ? args[i + 1] : true; args.splice(i, val ? 2 : 1); return v; };
const nolights = take("--nolights", false), glbName = take("--glb"), flatName = take("--flat");
const [outDir, src, ...views] = args;
fs.mkdirSync(outDir, { recursive: true });
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".glb": "model/gltf-binary", ".jpg": "image/jpeg", ".png": "image/png" };
const server = http.createServer((req, res) => {
  const file = path.join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.statusCode = 404; return res.end(); }
  res.setHeader("Content-Type", TYPES[path.extname(file)] || "application/octet-stream");
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, protocolTimeout: 0,
  args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const page = await browser.newPage();
let failed = false;
page.on("pageerror", (e) => { console.error("page error:", e.message); failed = true; });
page.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") console.error("console:", m.text()); });
try {
  await page.goto(`http://127.0.0.1:${server.address().port}/refs/project-1901/views.html`, { waitUntil: "load" });
  await page.waitForFunction(() => window.ready, { timeout: 60000 });
  console.log("built", JSON.stringify(await page.evaluate((s, l) => window.build(s, l), src, !nolights)));
  for (const spec of views) {
    const [name, rest] = spec.split("="), [c, l, fov] = rest.split("@");
    const png = await page.evaluate((v) => window.view(v), { cam: c.split(",").map(Number), look: l.split(",").map(Number), fov: fov ? +fov : undefined });
    const file = path.join(outDir, `${name}.png`);
    fs.writeFileSync(file, Buffer.from(png.split(",")[1], "base64"));
    console.log(file);
  }
  for (const [name, flat] of [[glbName, false], [flatName, true]]) {
    if (!name) continue;
    const b64 = await page.evaluate((f) => window.exportGLB(f), flat);
    const file = path.join(outDir, name);
    fs.writeFileSync(file, Buffer.from(b64, "base64"));
    console.log(file, fs.statSync(file).size, "bytes");
  }
} catch (e) { console.error(e.stack || e.message); failed = true; }
await browser.close();
server.close();
process.exit(failed ? 1 : 0);
