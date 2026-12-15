// Export model-library/st-charles-air-line/st-charles-air-line.js as model-library/st-charles-air-line/stills/st-charles-air-line-v3b.glb with its .json sidecar
// (headless Chrome on Linux).   node model-library/st-charles-air-line/refs/export-glb.mjs
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "../../../brag-output/2026-11-24-cab-ride-hyde-rogers");
const OUT = path.join(ROOT, "previews/st-charles-air-line");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript" };
const server = http.createServer((req, res) => {
  const file = path.join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.statusCode = 404; return res.end(); }
  res.setHeader("Content-Type", TYPES[path.extname(file)] || "application/octet-stream");
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const browser = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox"] });
const page = await browser.newPage();
page.on("pageerror", (e) => console.error("page error:", e.message));
await page.goto(`http://127.0.0.1:${server.address().port}/refs/st-charles-air-line/export-glb.html`, { waitUntil: "load" });
await page.waitForFunction(() => window.ready, { timeout: 60000 });
const r = await page.evaluate(() => window.run());
fs.mkdirSync(OUT, { recursive: true });
const buf = Buffer.from(r.glb, "base64");
fs.writeFileSync(path.join(OUT, "st-charles-air-line-v3b.glb"), buf);   // v3; v1's and v2's GLBs are kept
const side = {
  name: "st-charles-air-line", title: "St. Charles Air Line at 16th St, its bascule, and the B&OCT viaduct and bascule (south leaf down, north leaf up)",
  origin: [-87.6315, 41.8608], groundNAVD88_m: 179.05, groundNote: "y = 0 is 179.05 m NAVD88 (2022 Cook County LiDAR; the yard bed 179.2 m sits at y = 0.15); the river 175.6 m is y = -3.45",
  axes: "x east, y up, z south, metres (glTF: the same, so -z is north)", bbox: r.box,
  counts: { built: r.built, loadedBack: r.loaded }, buildMs: r.ms, bytes: buf.length,
};
fs.writeFileSync(path.join(OUT, "st-charles-air-line-v3b.json"), JSON.stringify(side, null, 2));
console.log(JSON.stringify(side));
await browser.close();
server.close();
