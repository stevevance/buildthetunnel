// Stills and the GLB for ohare-terminal-2 on the droplet (after model-library/ohare-global-terminal/refs/views.mjs, Linux Chrome):
//   node model-library/ohare-terminal-2/refs/views.mjs <out-dir> <phase> [--glb file.glb] name=cx,cy,cz@lx,ly,lz[@fov] ...
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "../../../brag-output/2026-11-24-cab-ride-hyde-rogers");
const CHROME = process.env.CHROME || "/usr/bin/google-chrome";
const args = process.argv.slice(2);
const gi = args.indexOf("--glb"); const glbFile = gi >= 0 ? args.splice(gi, 2)[1] : null;
const [outDir, phase, ...views] = args;
fs.mkdirSync(outDir, { recursive: true });
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript" };
const server = http.createServer((req, res) => {
  const file = path.join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.statusCode = 404; return res.end(); }
  res.setHeader("Content-Type", TYPES[path.extname(file)] || "application/octet-stream");
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, protocolTimeout: 0,
  args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const page = await browser.newPage();
await page.setViewport({ width: 1400, height: 788 });
let failed = false;
page.on("pageerror", (e) => { console.error("page error:", e.message); failed = true; });
page.on("console", (m) => { if (m.type() === "error") console.error("console:", m.text()); });
try {
  await page.goto(`http://127.0.0.1:${server.address().port}/refs/ohare-terminal-2/views.html`, { waitUntil: "load" });
  await page.waitForFunction(() => window.ready, { timeout: 60000 });
  console.log("counts", JSON.stringify(await page.evaluate((p) => window.build({ phase: p }), phase)));
  for (const spec of views) {
    const [name, rest] = spec.split("="), [c, l, fov] = rest.split("@");
    const png = await page.evaluate((v) => window.view(v), { cam: c.split(",").map(Number), look: l.split(",").map(Number), fov: fov ? +fov : undefined });
    const file = path.join(outDir, `${name}.png`);
    fs.writeFileSync(file, Buffer.from(png.split(",")[1], "base64")); console.log(file);
  }
  if (glbFile) { fs.writeFileSync(glbFile, Buffer.from(await page.evaluate(() => window.exportGLB()), "base64")); console.log(glbFile); }
} catch (e) { console.error(e.message); failed = true; }
await browser.close(); server.close();
process.exit(failed ? 1 : 0);
