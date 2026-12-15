#!/usr/bin/env node
// Read the film's alignment round Clybourn for model-library/clybourn-station-house/clybourn-station-house.js: the station's numbers, the GAPS (streets
// under the embankment) near it, UPNW_END and the line (x, y, z, tangent) every 2 m from CLY.d - 900 to CLY.d + 700.
//   node model-library/clybourn-station-house/refs/film-probe.mjs > model-library/clybourn-station-house/refs/film-probe.json
import fs from "node:fs"; import http from "node:http"; import path from "node:path"; import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "../../../brag-output/2026-11-24-cab-ride-hyde-rogers");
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
  const R = window.__cabRide, { at } = R.debug, I = R.info;
  const C = I.stations.find((s) => s.name === "Clybourn");
  const pts = [];
  for (let d = Math.round(C.d) - 900; d <= Math.round(C.d) + 700; d += 2) { const q = at(d, 0, 0), r = at(d, 1, 0).p; pts.push([d, +q.p.x.toFixed(3), +q.p.y.toFixed(3), +q.p.z.toFixed(3), +(r.x - q.p.x).toFixed(5), +(r.z - q.p.z).toFixed(5)]); }
  return { cly: C, gaps: I.gaps.filter(([a, b]) => Math.abs((a + b) / 2 - C.d) < 1000), upnwEnd: I.upnwEnd, bridge: I.bridge, streets: I.streets.filter((s) => Math.abs(s[1] - C.d) < 1000), pts };
});
const city = (await import(path.join(ROOT, "assets/city.js"))).default;
console.log(JSON.stringify({ origin: city.origin, ...out }));
await browser.close(); server.close();
