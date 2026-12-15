#!/usr/bin/env node
// Read the film's alignment past Chicago Ave, where it joins the UP tracks (JOIN_D) and its north portal's end (PORTAL2), for
// the film's viaduct pulled out as assets/chicago-halsted-viaducts.js: d, x, y, z, tangent x and z, every metre.
//   node model-library/chicago-halsted-station/scripts/standalone-probe-viaduct.mjs > model-library/chicago-halsted-station/data/standalone-probe-viaduct.json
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
const out = await page.evaluate(async () => {
  const R = window.__cabRide, { at } = R.debug;
  const { buildPlan } = await import("/assets/cab-ride.js"), city = (await import("/assets/city.js")).default, THREE = R.debug.THREE;
  const { join } = buildPlan(THREE, city);
  let JOIN_D = 0, best = Infinity;
  for (let d = 0; d < R.info.LENGTH; d += 0.5) { const p = at(d).p, k = Math.hypot(p.x - join.x, p.z - join.y); if (k < best) { best = k; JOIN_D = d; } }
  const pts = [];
  for (let d = 15250; d <= 15900; d += 1) { const q = at(d, 0, 0); pts.push([d, +q.p.x.toFixed(3), +q.p.y.toFixed(3), +q.p.z.toFixed(3), +q.tan.x.toFixed(5), +q.tan.z.toFixed(5)]); }
  return { JOIN_D, PORTAL2: R.info.PORTAL2, LENGTH: R.info.LENGTH, pts };
});
const city = (await import(path.join(ROOT, "assets/city.js"))).default;
console.log(JSON.stringify({ origin: city.origin, ...out }));
await browser.close(); server.close();
