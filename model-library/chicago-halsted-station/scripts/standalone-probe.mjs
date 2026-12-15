#!/usr/bin/env node
// Read the film's alignment at Chicago/Halsted (debug.at) for assets/chicago-halsted-station.js: the centreline every
// metre over the platforms, its right vector (bank included), and where lines at given laterals meet the viaduct's edge.
//   node model-library/chicago-halsted-station/scripts/standalone-probe.mjs > model-library/chicago-halsted-station/data/standalone-probe.json
import fs from "node:fs"; import http from "node:http"; import path from "node:path"; import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "../../../brag-output/2026-11-24-cab-ride-hyde-rogers");   // the film folder
const puppeteer = createRequire(path.join(ROOT, "tools/x.js"))("puppeteer-core");   // the film's (there's no node_modules here)
const server = http.createServer((req, res) => {
  const file = path.join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.statusCode = 404; return res.end(); }
  res.setHeader("Content-Type", { ".html": "text/html", ".js": "text/javascript", ".json": "application/json" }[path.extname(file)] || "application/octet-stream");
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const browser = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, protocolTimeout: 0, args: ["--ignore-gpu-blocklist", "--use-angle=metal"] });
const page = await browser.newPage();
await page.goto(`http://127.0.0.1:${server.address().port}/index.html?nocards&nominimap`, { waitUntil: "load" });
await page.waitForFunction(() => !!window.__cabRide, { timeout: 180000 });
const out = await page.evaluate(() => {
  const R = window.__cabRide, { at } = R.debug, st = R.info.stations.find((s) => s.name === "Chicago/Halsted");
  const pts = [];
  for (let d = Math.floor(st.platFrom) - 6; d <= Math.ceil(st.platTo) + 6; d += 1) {
    const q = at(d, 0, 0), r = at(d, 1, 0).p.sub(q.p), u = at(d, 0, 1).p.sub(q.p);
    pts.push([d, +q.p.x.toFixed(3), +q.p.y.toFixed(3), +q.p.z.toFixed(3), +r.x.toFixed(4), +r.y.toFixed(4), +r.z.toFixed(4), +u.x.toFixed(4), +u.y.toFixed(4), +u.z.toFixed(4)]);
  }
  return { station: st, mezz: R.info.chMezz, pts };
});
const city = (await import(path.join(ROOT, "assets/city.js"))).default;
console.log(JSON.stringify({ origin: city.origin, ...out }));
await browser.close(); server.close();
