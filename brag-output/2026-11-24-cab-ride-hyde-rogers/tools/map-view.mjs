#!/usr/bin/env node
/*
 * Draw the film's scene from a web map's camera (MapLibre's #map=zoom/lat/lon/bearing/pitch), with the CrossTowner line,
 * a station's circle and labels on top: a "real" version of a view on Chicago Cityscape's Development Map.
 *
 *   node tools/map-view.mjs <spec.json> <out.png> [--raw]
 *
 * spec: { hash: "16.89/41.91735/-87.66341/-120.5/60", size: "1903x1531", cssHeight: 766,   (the map's height in CSS px,
 *         which with the zoom sets the camera's distance; a 2x screenshot is half its pixel height)
 *         foundryPhases: [1],                         (assets/foundry-park.js's `phases`; omit to keep the film's)
 *         trunk: ["Division/Elston", -200, "Clybourn", 1500],   (the line along the film's alignment, from that station's
 *                                                    d plus metres to the other's)
 *         branches: [{ from: "Clybourn", ll: [[lon, lat], ...] }],   (more line from a station, at its track height)
 *         localLines: [{ module: "/assets/clybourn-station-house/data.js", key: "DATA.nw" }],   (a model's own line,
 *                                                    [x, z, y] points in the film's frame)
 *         station: { name: "Clybourn", ll: [lon, lat], label: ["line 1", "line 2"] },
 *         lineLabel: { x: 0.35, label: ["line 1", "line 2"] },   (above the trunk where it crosses x (0-1) across the frame)
 *         color: "#6a1b9a", lineWidth: 7,                (metres; the white casing is 1.6 times as wide)
 *         lineOnTop: true }                           (drawn over everything: where the tracks' platforms and
 *                                                    canopies would hide it, and nothing stands in front)
 * --raw: the scene alone, no line or labels (for checking the framing).
 */
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const args = process.argv.slice(2), raw = args.includes("--raw");
const [specFile, outFile] = args.filter((a) => !a.startsWith("--"));
const spec = JSON.parse(fs.readFileSync(specFile, "utf8"));
fs.mkdirSync(path.dirname(path.resolve(outFile)), { recursive: true });
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg" };
const server = http.createServer((req, res) => {
  const file = path.join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.statusCode = 404; return res.end(); }
  res.setHeader("Content-Type", TYPES[path.extname(file)] || "application/octet-stream");
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, protocolTimeout: 0, args: (process.env.CHROME_ARGS || "--ignore-gpu-blocklist --use-angle=metal").split(" ").filter(Boolean) });
const page = await browser.newPage();
page.on("pageerror", (e) => console.error("page error:", e.message));
page.on("console", (m) => { if (m.type() === "error") console.error("console:", m.text()); });
await page.goto(`http://127.0.0.1:${server.address().port}/index.html?web&size=${spec.size}`, { waitUntil: "load", timeout: 180000 });
await page.waitForFunction(() => !!window.__cabRide, { timeout: 180000 });
const out = await page.evaluate(async (spec, raw) => {
  const ride = window.__cabRide, { THREE, scene, renderer, at, sky, stations } = ride.debug;
  ride.view(0, 0, 10, 10, 0, 10);                                  // daylight and haze, the train hidden (see view())
  if (spec.foundryPhases) {
    const old = scene.getObjectByName("foundry-park");
    old.parent.remove(old);
    const { buildFoundryPark } = await import("/assets/foundry-park.js");
    scene.add(buildFoundryPark({ THREE, phases: spec.foundryPhases }));
  }
  const ORIGIN = [-87.620063, 41.863968], KX = 111320 * Math.cos(ORIGIN[1] * Math.PI / 180), KY = 111070;   // (city.origin)
  const local = ([lon, lat], y = 0) => new THREE.Vector3((lon - ORIGIN[0]) * KX, y, (ORIGIN[1] - lat) * KY);
  const stationD = (name) => { const s = stations.find((q) => q.name === name); if (!s) throw new Error("no station " + name); return s.d; };
  const [W, H] = spec.size.split("x").map(Number);

  // MapLibre's camera: fov 36.87 degrees; the centre `dist` metres away along the view, `pitch` from straight down
  const [zoom, lat, lon, bearing, pitch] = spec.hash.split("/").map(Number);
  const FOV = 36.8699, mpp = 40075016.686 * Math.cos(lat * Math.PI / 180) / (512 * 2 ** zoom);
  const dist = (spec.cssHeight / 2) / Math.tan(FOV / 2 * Math.PI / 180) * mpp;
  const b = bearing * Math.PI / 180, p = pitch * Math.PI / 180;
  const centre = local([lon, lat], spec.groundY ?? 0);
  const cam = new THREE.PerspectiveCamera(FOV, W / H, 1, 12000);
  cam.position.set(centre.x - Math.sin(b) * dist * Math.sin(p), centre.y + dist * Math.cos(p), centre.z + Math.cos(b) * dist * Math.sin(p));
  cam.lookAt(centre);
  cam.updateProjectionMatrix();

  // the line: a flat ribbon over a wider white casing, a little above the rails
  const added = [];
  const ribbon = (pts, width, color, lift, order) => {
    const pos = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[Math.max(i - 1, 0)], c = pts[Math.min(i + 1, pts.length - 1)];
      const tx = c.x - a.x, tz = c.z - a.z, n = Math.hypot(tx, tz) || 1, nx = -tz / n * width / 2, nz = tx / n * width / 2;
      pos.push(pts[i].x + nx, pts[i].y + lift, pts[i].z + nz, pts[i].x - nx, pts[i].y + lift, pts[i].z - nz);
    }
    const idx = [];
    for (let i = 0; i < pts.length - 1; i++) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, fog: false, toneMapped: false, depthTest: !spec.lineOnTop }));
    m.renderOrder = order; scene.add(m); added.push(m);
  };
  const lines = [];
  if (spec.trunk) {
    const [s0, o0, s1, o1] = spec.trunk, d0 = stationD(s0) + o0, d1 = stationD(s1) + o1, pts = [];
    for (let d = d0; d <= d1; d += 5) pts.push(at(d).p.clone());
    lines.push(pts);
  }
  for (const br of spec.branches || []) {
    const s = at(stationD(br.from)).p, pts = [s.clone()];
    br.ll.forEach((q) => pts.push(local(q, s.y)));
    const fine = [pts[0]];                                         // (every 5 m, so the ribbon's corners stay small)
    for (let i = 1; i < pts.length; i++) { const n = Math.ceil(pts[i - 1].distanceTo(pts[i]) / 5); for (let k = 1; k <= n; k++) fine.push(pts[i - 1].clone().lerp(pts[i], k / n)); }
    lines.push(fine);
  }
  for (const ll of spec.localLines || []) {                        // a model's own line, as [x, z, y] in the film's frame
    const m = await import(ll.module), pts = ll.key.split(".").reduce((o, k) => o[k], m);
    lines.push(pts.map(([x, z, y]) => new THREE.Vector3(x, y, z)));
  }
  if (!raw) for (const pts of lines) { ribbon(pts, spec.lineWidth * 1.6, 0xffffff, 0.6, 1); ribbon(pts, spec.lineWidth, spec.color || "#6a1b9a", 0.7, 2); }

  sky.position.set(cam.position.x, 0, cam.position.z);
  renderer.render(scene, cam);
  const c2 = document.createElement("canvas"); c2.width = W; c2.height = H;
  const g = c2.getContext("2d");
  g.drawImage(renderer.domElement, 0, 0, W, H);
  const screen = (v) => { const q = v.clone().project(cam); return { x: (q.x + 1) / 2 * W, y: (1 - q.y) / 2 * H, front: q.z < 1 }; };

  if (!raw) {
    const K = W / 1903, color = spec.color || "#6a1b9a";
    const label = (lines, x, yBottom) => {
      g.font = `bold ${30 * K}px Helvetica, Arial, sans-serif`; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.lineJoin = "round";
      const wMax = Math.max(...lines.map((t) => g.measureText(t).width)), cx = Math.min(Math.max(x, wMax / 2 + 16 * K), W - wMax / 2 - 16 * K);
      lines.forEach((t, i) => {
        const y = yBottom - (lines.length - 1 - i) * 36 * K;
        g.strokeStyle = "white"; g.lineWidth = 7 * K; g.strokeText(t, cx, y);
        g.fillStyle = color; g.fillText(t, cx, y);
      });
    };
    if (spec.station) {
      const s = screen(local(spec.station.ll, at(stationD(spec.station.name)).p.y + 1));
      g.beginPath(); g.arc(s.x, s.y, 17 * K, 0, Math.PI * 2); g.fillStyle = "white"; g.fill();
      g.lineWidth = 7 * K; g.strokeStyle = color; g.stroke();
      label(spec.station.label, s.x, s.y - 34 * K);
    }
    if (spec.lineLabel && lines[0]) {
      const want = spec.lineLabel.x * W;
      const best = lines[0].map(screen).filter((q) => q.front && q.y > 0 && q.y < H).reduce((m, q) => (Math.abs(q.x - want) < Math.abs(m.x - want) ? q : m));
      label(spec.lineLabel.label, best.x, best.y - 22 * K);
    }
  }
  added.forEach((m) => scene.remove(m));
  return { png: c2.toDataURL("image/png"), cam: cam.position.toArray().map((v) => +v.toFixed(1)), dist: +dist.toFixed(1) };
}, spec, raw);
fs.writeFileSync(outFile, Buffer.from(out.png.split(",")[1], "base64"));
console.log(outFile, "camera", JSON.stringify(out.cam), "distance", out.dist);
await browser.close();
server.close();
