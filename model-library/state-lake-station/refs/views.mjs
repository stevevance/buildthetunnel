#!/usr/bin/env node
// Copy of model-library/city-hall/refs/views.mjs (itself tools/model-views.mjs for the droplet: Linux Chrome, software GL; project
// root two levels up). Run from the project root:
//   node model-library/state-lake-station/refs/views.mjs <out-dir> model-library/state-lake-station/state-lake-station.js buildStateLakeStation --centre STATE_LAKE_STATION_CENTRE <view> ...
//   view  name=cx,cy,cz@lx,ly,lz[@fov]  or  name=frame:dx,dy,dz   (local metres, x east, y up, z south)
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../../brag-output/2026-11-24-cab-ride-hyde-rogers");
const puppeteer = createRequire(path.join(ROOT, "tools/x.js"))("puppeteer-core");
const CHROME = fs.existsSync("/usr/bin/google-chrome") ? "/usr/bin/google-chrome" : "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const GL = process.platform === "darwin" ? ["--use-angle=metal"] : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox"];
const args = process.argv.slice(2);
const take = (flag) => { const i = args.indexOf(flag); if (i < 0) return null; const v = args[i + 1]; args.splice(i, 2); return v; };
const centre = take("--centre"), opts = JSON.parse(take("--opts") || "{}"), groundY = +(take("--ground") ?? -0.05);
const [outDir, module, fn, ...views] = args;
if (!views.length) { console.error("usage: node model-library/state-lake-station/refs/views.mjs <out-dir> <module> <builder> [--centre NAME] [--opts JSON] <view> ..."); process.exit(1); }
fs.mkdirSync(outDir, { recursive: true });
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg" };
const server = http.createServer((req, res) => {
  const file = path.join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.statusCode = 404; return res.end(); }
  res.setHeader("Content-Type", TYPES[path.extname(file)] || "application/octet-stream");
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, protocolTimeout: 0, args: ["--ignore-gpu-blocklist", ...GL] });
const page = await browser.newPage();
let failed = false;
page.on("pageerror", (e) => { console.error("page error:", e.message); failed = true; });
page.on("console", (m) => { if (m.type() === "error") console.error("console:", m.text()); });
try {
  await page.goto(`http://127.0.0.1:${server.address().port}/tools/model-views.html`, { waitUntil: "load" });
  await page.waitForFunction(() => window.ready, { timeout: 60000 });
  const box = await page.evaluate((m, f, c, o, gy) => window.build(m, f, c, o, gy), module, fn, centre, opts, groundY);
  console.log("bounding box", JSON.stringify(box));
  for (const spec of views) {
    const [name, rest] = spec.split("=");
    let v;
    if (rest.startsWith("frame:")) v = { frame: rest.slice(6).split(",").map(Number) };
    else { const [c, l, fov] = rest.split("@"); v = { cam: c.split(",").map(Number), look: l.split(",").map(Number), fov: fov ? +fov : undefined }; }
    const png = await page.evaluate((v) => window.view(v), v);
    const file = path.join(outDir, `${name}.png`);
    fs.writeFileSync(file, Buffer.from(png.split(",")[1], "base64"));
    console.log(file);
  }
} catch (e) { console.error(e.message); failed = true; }
await browser.close();
server.close();
process.exit(failed ? 1 : 0);
