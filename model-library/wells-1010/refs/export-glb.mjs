// node model-library/wells-1010/refs/export-glb.mjs <out-dir>: writes wells-1010.glb and its wells-1010.json sidecar
import fs from "node:fs"; import http from "node:http"; import path from "node:path"; import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "../../../brag-output/2026-11-24-cab-ride-hyde-rogers");
const OUT = process.argv[2]; fs.mkdirSync(OUT, { recursive: true });
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript" };
const server = http.createServer((req, res) => {
  const file = path.join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.statusCode = 404; return res.end(); }
  res.setHeader("Content-Type", TYPES[path.extname(file)] || "application/octet-stream"); fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const browser = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true });
const page = await browser.newPage(); page.on("pageerror", (e) => console.error("page error:", e.message));
await page.goto(`http://127.0.0.1:${server.address().port}/refs/wells-1010/export.html`, { waitUntil: "load" });
await page.waitForFunction(() => window.ready, { timeout: 30000 });
const { built, back, glb } = await page.evaluate(() => window.run());
const glbPath = path.join(OUT, "wells-1010.glb"); fs.writeFileSync(glbPath, Buffer.from(glb, "base64"));
const { WELLS_1010_CENTRE } = await import(path.join(ROOT, "model-library/wells-1010/wells-1010.js"));
fs.writeFileSync(path.join(OUT, "wells-1010.json"), JSON.stringify({
  model: "1010 S. Wells at Riverline (CMK Companies, Gensler), as designed; under construction December 2026",
  module: "model-library/wells-1010/wells-1010.js", builder: "buildWells1010", origin: WELLS_1010_CENTRE, origin_note: "lon, lat of the tower's middle; the GLB is built round it",
  ground_elevation_navd88_m: 180.5, ground_elevation_note: "assumed: street grade near Wells and 10th, about 13 ft Chicago City Datum; not measured",
  axes: "metres; glTF +x east, +y up, +z south", triangles: back.triangles, materials: back.materials, built_counts: built,
  license: "CC0 (Steven Vance's contribution); building footprint from OpenStreetMap (c) OpenStreetMap contributors, ODbL",
  sources: "model-library/wells-1010/wells-1010.md",
}, null, 2));
console.log("built", JSON.stringify(built), "loaded back", JSON.stringify(back), glbPath, fs.statSync(glbPath).size, "bytes");
await browser.close(); server.close();
