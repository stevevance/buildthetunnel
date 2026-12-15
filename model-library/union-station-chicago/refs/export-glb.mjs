// node model-library/union-station-chicago/refs/export-glb.mjs <out-dir>: writes union-station-chicago.glb and .json there
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const OUT = process.argv[2];
fs.mkdirSync(OUT, { recursive: true });
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript" };
const server = http.createServer((req, res) => {
  const file = path.join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.statusCode = 404; return res.end(); }
  res.setHeader("Content-Type", TYPES[path.extname(file)] || "application/octet-stream");
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--ignore-gpu-blocklist", "--use-angle=metal"] });
const page = await browser.newPage();
page.on("pageerror", (e) => console.error("page error:", e.message));
await page.goto(`http://127.0.0.1:${server.address().port}/refs/union-station-chicago/export-glb.html`, { waitUntil: "load" });
await page.waitForFunction(() => window.ready, { timeout: 60000 });
const r = await page.evaluate(() => window.run());
fs.writeFileSync(path.join(OUT, "union-station-chicago.glb"), Buffer.from(r.glb, "base64"));
const meta = {
  model: "union-station-chicago", module: "model-library/union-station-chicago/union-station-chicago.js",
  origin: [-87.640416, 41.878664], originNote: "the headhouse's middle (UNION_STATION_CHICAGO_CENTRE); y = 0 at 183.6 m NAVD88",
  groundNAVD88m: 183.6, axes: "x east, y up, z south; metres", units: "m",
  counts: { built: r.built, loadedBack: r.loaded }, bbox: r.box, buildMs: r.ms,
  sources: "model-library/union-station-chicago/union-station-chicago.md",
};
fs.writeFileSync(path.join(OUT, "union-station-chicago.json"), JSON.stringify(meta, null, 2) + "\n");
console.log(JSON.stringify({ ...meta, bytes: Buffer.from(r.glb, "base64").length }));
await browser.close();
server.close();
