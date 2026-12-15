#!/usr/bin/env node
// Exports model-library/north-portal/stills/north-portal.glb and its .json sidecar (and a preview PNG) through Chrome, then checks the
// GLB's counts against the built model's.   node model-library/north-portal/refs/export-glb.mjs
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const OUT = path.join(ROOT, "previews", "north-portal");
fs.mkdirSync(OUT, { recursive: true });
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json" };
const server = http.createServer((req, res) => {
  const file = path.join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.statusCode = 404; return res.end(); }
  res.setHeader("Content-Type", TYPES[path.extname(file)] || "application/octet-stream");
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const browser = await puppeteer.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome", headless: true, protocolTimeout: 0, args: ["--ignore-gpu-blocklist", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const page = await browser.newPage();
page.on("pageerror", (e) => console.error("page error:", e.message));
let code = 0;
try {
  await page.goto(`http://127.0.0.1:${server.address().port}/refs/north-portal/export-glb.html`, { waitUntil: "load" });
  await page.waitForFunction(() => window.ready, { timeout: 60000 });
  const r = await page.evaluate(() => window.exportModel());
  fs.writeFileSync(path.join(OUT, "north-portal-v2.glb"), Buffer.from(r.glb, "base64"));
  fs.writeFileSync(path.join(OUT, "north-portal-v2-glb-preview.png"),Buffer.from(r.png.split(",")[1], "base64"));
  const side = {
    name: "north-portal", model: "model-library/north-portal/north-portal.js (buildNorthPortal, apron: true)",
    origin: r.centre, originNote: "[lon, lat] at the model's (0, 0, 0): the ramp's middle, d = 15102.5 on the film's line",
    groundNAVD88: 179.5, groundNote: "street grade beside the portal, 2022 Cook County LiDAR DTM (as measured for model-library/ohio-feeder/ohio-feeder.js); y = 0 is this grade",
    axes: "metres; x east, y up, z south", bbox: r.bbox,
    triangles: r.built.triangles, materials: r.built.materials, loadedBack: r.loaded,
    note: "Includes a ground apron and stand-ins for the trench floor and a 38 m stub of the bore, which the film draws itself.",
  };
  fs.writeFileSync(path.join(OUT, "north-portal-v2.json"), JSON.stringify(side, null, 2) + "\n");
  console.log(JSON.stringify({ built: r.built, loaded: r.loaded, bytes: fs.statSync(path.join(OUT, "north-portal-v2.glb")).size }));
  if (r.built.triangles !== r.loaded.triangles || r.built.materials !== r.loaded.materials) { console.error("counts differ"); code = 1; }
} catch (e) { console.error(e.message); code = 1; }
await browser.close(); server.close(); process.exit(code);
