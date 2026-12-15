// Export model-library/south-portal/south-portal.js as model-library/south-portal/stills/south-portal.glb with its .json sidecar (headless Chrome on Linux).
//   node model-library/south-portal/refs/export-glb.mjs
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "../../../brag-output/2026-11-24-cab-ride-hyde-rogers");
const OUT = path.join(ROOT, "previews/south-portal");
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
await page.goto(`http://127.0.0.1:${server.address().port}/refs/south-portal/export-glb.html`, { waitUntil: "load" });
await page.waitForFunction(() => window.ready, { timeout: 60000 });
const r = await page.evaluate(() => window.run());
fs.mkdirSync(OUT, { recursive: true });
const buf = Buffer.from(r.glb, "base64");
fs.writeFileSync(path.join(OUT, "south-portal-v2.glb"), buf);
const side = {
  name: "south-portal", title: "CrossTowner tunnel, south portal and ramp (Clinton–Roosevelt Connector, proposed)",
  origin: [-87.6199, 41.8641], groundNAVD88_m: 179.1, groundNote: "2022 Cook County LiDAR DTM at the line, 14th St latitude; y = 0 is street grade",
  axes: "x east, y up, z south, metres (glTF: the same, so -z is north)", bbox: r.box,
  counts: { built: r.built, loadedBack: r.loaded }, buildMs: r.ms, bytes: buf.length,
};
fs.writeFileSync(path.join(OUT, "south-portal-v2.json"), JSON.stringify(side, null, 2));
console.log(JSON.stringify(side));
await browser.close();
server.close();
