// Export model-library/ogilvie-500-west-madison/ogilvie-500-west-madison.js as model-library/ogilvie-500-west-madison/stills/ogilvie-500-west-madison.glb with its
// .json sidecar, after loading the .glb back to check the counts:  node model-library/ogilvie-500-west-madison/refs/export-glb.mjs
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const OUT = path.join(ROOT, "previews", "ogilvie-500-west-madison");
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
await page.goto(`http://127.0.0.1:${server.address().port}/refs/ogilvie-500-west-madison/export-glb.html`, { waitUntil: "load" });
await page.waitForFunction(() => window.ready, { timeout: 60000 });
const r = await page.evaluate(() => window.run());
const buf = Buffer.from(r.glb, "base64");
fs.writeFileSync(path.join(OUT, "ogilvie-500-west-madison.glb"), buf);
const side = {
  name: "ogilvie-500-west-madison",
  title: "Ogilvie Transportation Center and 500 W Madison St",
  origin: r.centre, groundElevationNAVD88_m: 180.6,
  axes: "glTF: x east, y up, z south (metres), origin at `origin` [lon, lat], y = 0 at street level",
  triangles: r.built.triangles, materials: r.built.materials, bbox: r.built.bbox,
  reloaded: r.back, buildMs: r.buildMs, bytes: buf.length,
  sources: "model-library/ogilvie-500-west-madison/ogilvie-500-west-madison.md",
};
fs.writeFileSync(path.join(OUT, "ogilvie-500-west-madison.json"), JSON.stringify(side, null, 2) + "\n");
console.log(JSON.stringify({ built: r.built, back: r.back, buildMs: r.buildMs, MB: +(buf.length / 1e6).toFixed(2) }));
await browser.close();
server.close();
