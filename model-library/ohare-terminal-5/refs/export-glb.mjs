// node model-library/ohare-terminal-5/refs/export-glb.mjs <project root> <out.glb> <out.json> [options JSON]: builds
// model-library/ohare-terminal-5/ohare-terminal-5.js round its centre in headless Chrome (Linux), counts it (instances counted), exports a GLB,
// loads it back, counts again, and writes the JSON sidecar. Adapted from model-library/ohare-terminal-3/refs/export-glb.mjs.
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { createRequire } from "node:module";
const [ROOT, OUT, SIDE, OPTS = "{}"] = process.argv.slice(2);
const require = createRequire(path.join(ROOT, "tools/x.js"));
const puppeteer = require("puppeteer-core");
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (u === "/__blank.html") { res.setHeader("Content-Type", "text/html"); return res.end("<!doctype html><title>x</title>"); }
  const file = path.join(ROOT, u);
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.statusCode = 404; return res.end(); }
  res.setHeader("Content-Type", file.endsWith(".js") ? "text/javascript" : "application/octet-stream");
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const browser = await puppeteer.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome", headless: true,
  args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox"] });
const page = await browser.newPage();
page.on("pageerror", (e) => console.error("page error:", e.message));
await page.goto(`http://127.0.0.1:${server.address().port}/__blank.html`);
const r = await page.evaluate(async (opts) => {
  const THREE = await import("/assets/vendor/three.module.js");
  const { GLTFExporter } = await import("/assets/vendor/addons/GLTFExporter.js");
  const { GLTFLoader } = await import("/assets/vendor/addons/GLTFLoader.js");
  const m = await import(`/assets/ohare-terminal-5.js`);
  const count = (o) => { let t = 0, inst = 0; const mats = new Set(); o.traverse((x) => { if (x.isMesh) { const g = x.geometry, n = x.isInstancedMesh ? x.count : 1; if (x.isInstancedMesh) inst += x.count; t += n * (g.index ? g.index.count : g.attributes.position.count) / 3; mats.add(x.material.name || x.material.uuid); } }); return { triangles: Math.round(t), materials: mats.size, instances: inst }; };
  const t0 = performance.now(); const g = m.buildOhareTerminal5({ THREE, origin: m.OHARE_TERMINAL_5_CENTRE, ...opts }); const ms = performance.now() - t0;
  const built = count(g); const box = new THREE.Box3().setFromObject(g);
  const buf = await new GLTFExporter().parseAsync(g, { binary: true, maxTextureSize: 1024 });
  const back = await new Promise((res, rej) => new GLTFLoader().parse(buf, "", (x) => res(x), rej));
  let b64 = ""; const u8 = new Uint8Array(buf); for (let i = 0; i < u8.length; i += 32768) b64 += String.fromCharCode(...u8.subarray(i, i + 32768));
  return { built, own: g.userData.counts, loaded: count(back.scene), buildMs: Math.round(ms),
    box: { min: box.min.toArray().map((v) => +v.toFixed(2)), max: box.max.toArray().map((v) => +v.toFixed(2)) },
    centre: m.OHARE_TERMINAL_5_CENTRE, bbox: m.OHARE_TERMINAL_5_BBOX,
    footprints: m.ohareTerminal5BuildingFootprints(m.OHARE_TERMINAL_5_CENTRE).length,
    footprintsNoBridges: m.ohareTerminal5BuildingFootprints(m.OHARE_TERMINAL_5_CENTRE, { jetBridges: false }).length,
    site: m.ohareTerminal5Site(m.OHARE_TERMINAL_5_CENTRE).length, glb: btoa(b64) };
}, JSON.parse(OPTS));
fs.writeFileSync(OUT, Buffer.from(r.glb, "base64")); delete r.glb;
const side = { model: "ohare-terminal-5", glb: path.basename(OUT), origin: r.centre, groundElevationNAVD88_m: 202.72,
  ground: "y = 0 is the departures curb (upper roadway deck along the frontage), 202.72 m NAVD88; apron y -4.53 (198.19 m), landside lower road and ground about y -10.5 (192.2 m)",
  axes: "glTF: x east, y up, z south (local metres about origin)",
  counts: r.own, built: r.built, loadedBack: r.loaded, buildMs: r.buildMs, boundingBox: r.box, bbox: r.bbox,
  footprintRings: { jetBridges: r.footprints, noJetBridges: r.footprintsNoBridges, sitePoints: r.site },
  options: JSON.parse(OPTS), bytes: fs.statSync(OUT).size };
fs.writeFileSync(SIDE, JSON.stringify(side, null, 2) + "\n");
console.log(JSON.stringify(side));
await browser.close(); server.close();
