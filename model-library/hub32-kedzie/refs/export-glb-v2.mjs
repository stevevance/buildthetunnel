// Export assets/hub32-kedzie.js (v2) as previews/hub32-kedzie/hub32-kedzie-v2.glb with its .json sidecar (headless Chrome
// on Linux, as refs/south-portal/export-glb.mjs). Uses refs/hub32-kedzie/export-glb.html, which builds, exports and
// loads the GLB back to count it again.
//   node refs/hub32-kedzie/export-glb-v2.mjs
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "../..");
const OUT = path.join(ROOT, "previews/hub32-kedzie");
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
await page.goto(`http://127.0.0.1:${server.address().port}/refs/hub32-kedzie/export-glb.html`, { waitUntil: "load" });
await page.waitForFunction(() => window.ready, { timeout: 60000 });
const r = await page.evaluate(() => window.run());
fs.mkdirSync(OUT, { recursive: true });
const buf = Buffer.from(r.glb, "base64");
fs.writeFileSync(path.join(OUT, "hub32-kedzie-v2.glb"), buf);
const side = {
  name: "hub32-kedzie", version: 2, title: "Hub32 (132 N Kedzie, proposed) and the CTA Kedzie Green Line station",
  origin: [-87.7063, 41.884367], groundNAVD88_m: 182.9, groundNote: "2022 Cook County LiDAR DTM at Lake and Kedzie; y = 0 is street grade",
  axes: "x east, y up, z south, metres (glTF: the same, so -z is north)", bbox: r.box,
  counts: { built: r.built, loadedBack: r.loaded }, buildMs: r.ms, bytes: buf.length,
};
fs.writeFileSync(path.join(OUT, "hub32-kedzie-v2.json"), JSON.stringify(side, null, 2));
console.log(JSON.stringify(side));
await browser.close();
server.close();
