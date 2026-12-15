#!/usr/bin/env node
// Stills, counts and GLBs of the Rock Island line and its Metra train, and the clearances to the neighbours:
//   node model-library/rock-island-line/refs/views.mjs <out-dir> [--glb]
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import puppeteer from "puppeteer-core";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "../../../brag-output/2026-11-24-cab-ride-hyde-rogers");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const outDir = process.argv[2], wantGlb = process.argv.includes("--glb"), FILM = [-87.620063, 41.863968];
fs.mkdirSync(outDir, { recursive: true });
const A = (f) => pathToFileURL(path.join(ROOT, "assets", f)).href;

// ---- clearances (pure geometry, no browser) ----
const RI = await import(A("rock-island-line.js"));
const pairs = (r) => { const p = []; for (let i = 0; i < r.length; i += 2) p.push([r[i], r[i + 1]]); return p; };
const segDist = (p, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], l2 = dx * dx + dz * dz, t = l2 ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / l2)) : 0; return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dz); };
const dense = (poly, step = 0.5) => poly.flatMap((a, i) => { if (i + 1 >= poly.length) return [a]; const b = poly[i + 1], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step)); return Array.from({ length: n }, (_, k) => [a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]); });
const inside = (p, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) if ((poly[i][1] > p[1]) !== (poly[j][1] > p[1]) && p[0] < ((poly[j][0] - poly[i][0]) * (p[1] - poly[i][1])) / (poly[j][1] - poly[i][1]) + poly[i][0]) c = !c; return c; };
const lineDist = (pts, poly) => Math.min(...pts.map((p) => Math.min(...poly.slice(0, -1).map((a, i) => segDist(p, a, poly[i + 1])))));
const bed = pairs(RI.rockIslandLineSite(FILM)[0]), bedD = dense(bed);
const report = [];
for (const [name, file, fn] of [["Roosevelt Collection", "roosevelt-collection.js", "rooseveltCollectionSite"], ["Target", "target-clark.js", "targetClarkSite"], ["Fire stadium (The 78)", "fire-stadium-78.js", "fireStadium78Site"], ["Roosevelt Rd bridge", "roosevelt-road-bridge.js", "rooseveltRoadBridgeSite"]]) {
  const m = await import(A(file));
  const got = m[fn](FILM), rings = got[0].length > 2 ? got : [got.flat()];   // (the stadium's site is one ring of [x, z] pairs)
  rings.forEach((r, i) => {
    const poly = pairs(r); if (poly[0][0] !== poly[poly.length - 1][0] || poly[0][1] !== poly[poly.length - 1][1]) poly.push(poly[0]);
    const near = poly.some((p) => p[0] > -1200 && p[0] < -700); if (!near) return;
    const over = bedD.filter((p) => inside(p, poly)), gap = lineDist(bedD, poly);
    if (over.length || gap < 12) report.push(`${name} ring ${i}: ${over.length ? `OVERLAP, bed edge inside for z ${Math.min(...over.map((p) => p[1])).toFixed(0)} to ${Math.max(...over.map((p) => p[1])).toFixed(0)}` : `clear by ${gap.toFixed(1)} m`}`);
  });
  if (m.rooseveltRoadBents) {
    const bents = m.rooseveltRoadBents(FILM).slice(-3);
    for (const which of ["southbound", "northbound", "east"]) { const t = RI.rockIslandTrack(FILM, which).map((p) => [p[0], p[2]]); report.push(`${which} track centre to ${bents.map((b) => `${b.kind} x=${b.a[0].toFixed(1)}: ${lineDist(dense([b.a, b.b]), t).toFixed(1)} m`).join(", ")}`); }
  }
}
for (const which of ["southbound", "northbound", "east"]) {
  const t = RI.rockIslandTrack(FILM, which); let kink = 0, len = 0;
  for (let i = 1; i + 1 < t.length; i++) { const h = (a, b) => Math.atan2(b[0] - a[0], b[2] - a[2]); kink = Math.max(kink, Math.abs(h(t[i], t[i + 1]) - h(t[i - 1], t[i]))); }
  for (let i = 1; i < t.length; i++) len += Math.hypot(t[i][0] - t[i - 1][0], t[i][2] - t[i - 1][2]);
  report.push(`${which}: ${t.length} points, ${len.toFixed(0)} m, z ${t[0][2].toFixed(0)} to ${t[t.length - 1][2].toFixed(0)}, sharpest turn ${(kink * 180 / Math.PI).toFixed(2)} deg per 5 m`);
}
report.push(`bbox ${JSON.stringify(RI.ROCK_ISLAND_LINE_BBOX)}, site ring ${bed.length} points`);
console.log(report.join("\n"));
fs.writeFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "clearances.txt"), report.join("\n") + "\n");
if (process.argv.includes("--check")) process.exit(0);

// ---- stills, counts, GLBs (headless Chrome) ----
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg" };
const server = http.createServer((req, res) => {
  const file = path.join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.statusCode = 404; return res.end(); }
  res.setHeader("Content-Type", TYPES[path.extname(file)] || "application/octet-stream");
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, protocolTimeout: 0, args: ["--ignore-gpu-blocklist", "--use-angle=metal"] });
const page = await browser.newPage();
let failed = false;
page.on("pageerror", (e) => { console.error("page error:", e.message); failed = true; });
page.on("console", (m) => { if (m.type() === "error") console.error("console:", m.text().slice(0, 300)); });
try {
  await page.goto(`http://127.0.0.1:${server.address().port}/refs/rock-island-line/views.html`, { waitUntil: "load" });
  await page.waitForFunction(() => window.ready, { timeout: 60000 });
  const out = await page.evaluate((g) => window.run(g), wantGlb);
  console.log("counts", JSON.stringify(out.counts.line), JSON.stringify(out.counts.train), "build ms", out.counts.buildMs, "train", out.counts.trainLen.toFixed(2), "m", out.log.join("; "));
  for (const [name, png] of Object.entries(out.stills)) fs.writeFileSync(path.join(outDir, `${name}.png`), Buffer.from(png.split(",")[1], "base64"));
  for (const [name, b64] of Object.entries(out.glb)) {
    const buf = Buffer.from(b64, "base64"); fs.writeFileSync(path.join(outDir, `${name}.glb`), buf);
    const json = JSON.parse(buf.subarray(20, 20 + buf.readUInt32LE(12)).toString("utf8"));                       // read it back: triangles per node, materials
    const tris = json.nodes.filter((n) => n.mesh !== undefined).reduce((s, n) => s + json.meshes[n.mesh].primitives.reduce((q, p) => q + json.accessors[p.indices ?? p.attributes.POSITION].count / 3, 0), 0);
    const isLine = name === "rock-island-line", built = isLine ? out.counts.line : out.counts.train;
    console.log(`${name}.glb ${(buf.length / 1024).toFixed(0)} kB: ${tris} triangles, ${json.materials.length} materials (built: ${built.triangles}, ${built.materials})`);
    fs.writeFileSync(path.join(outDir, `${name}.json`), JSON.stringify(isLine
      ? { name, origin_lon_lat: RI.ROCK_ISLAND_LINE_CENTRE, ground_navd88_m: RI.ROCK_ISLAND_LINE_GROUND_NAVD88, axes: "x east, y up, z south; metres; y = 0 is the ground", bbox_wsen: RI.ROCK_ISLAND_LINE_BBOX, triangles: tris, materials: json.materials.length, top_of_rail_m: RI.ROCK_ISLAND_RAIL_Y, license: "CC0; track centrelines (c) OpenStreetMap contributors" }
      : { name, origin: "the locomotive's middle at top of rail; the train runs toward +z, its cars strung out along -z", axes: "x right-to-left across the train, y up, z forward; metres", length_m: +out.counts.trainLen.toFixed(2), vehicles: out.counts.vehicles, triangles: tris, materials: json.materials.length, license: "CC0" }, null, 1));
  }
} catch (e) { console.error(e.message); failed = true; }
await browser.close();
server.close();
process.exit(failed ? 1 : 0);
