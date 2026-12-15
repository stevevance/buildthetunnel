// Export model-library/pickens-kane/pickens-kane.js as model-library/pickens-kane/stills/pickens-kane.glb with its .json sidecar
// (headless Chrome on Linux).   node model-library/pickens-kane/refs/export-glb.mjs
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "../../../brag-output/2026-11-24-cab-ride-hyde-rogers");
const OUT = path.join(ROOT, "previews/pickens-kane");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript" };
const server = http.createServer((req, res) => {
  const file = path.join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.statusCode = 404; return res.end(); }
  res.setHeader("Content-Type", TYPES[path.extname(file)] || "application/octet-stream");
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox"] });
const page = await browser.newPage();
page.on("pageerror", (e) => console.error("page error:", e.message));
await page.goto(`http://127.0.0.1:${server.address().port}/refs/pickens-kane/export-glb.html`, { waitUntil: "load" });
await page.waitForFunction(() => window.ready, { timeout: 60000 });
const r = await page.evaluate(() => window.run());
fs.mkdirSync(OUT, { recursive: true });
const buf = Buffer.from(r.glb, "base64");
fs.writeFileSync(path.join(OUT, "pickens-kane.glb"), buf);
const side = {
  name: "pickens-kane", title: "Pickens-Kane moving and storage building, Milwaukee Ave at Kinzie St (as it stands; signs assumed)",
  origin: [-87.64535, 41.88937], groundNAVD88_m: 180.4, groundNote: "y = 0 is 180.4 m NAVD88 (2022 Cook County LiDAR beside the building); Kinzie St reads 179.8 m, so the walls go down to y = -0.8",
  axes: "x east, y up, z south, metres (glTF: the same, so -z is north)", bbox: r.box,
  counts: { built: r.built, loadedBack: r.loaded }, buildMs: r.ms, bytes: buf.length,
};
fs.writeFileSync(path.join(OUT, "pickens-kane.json"), JSON.stringify(side, null, 2));
console.log(JSON.stringify(side));
await browser.close();
server.close();
