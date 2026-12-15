#!/usr/bin/env node
// A 360-degree orbit round the Division/Orleans model in the film's own scene (city layer and all), one JPEG per frame.
// Based on tools/map-view.mjs: the page loads once, then the camera moves.
//   node orbit.mjs <film-dir> <out-dir> [--size 1280x720] [--frames 720] [--radius 330] [--height 170] [--fov 40]
//                  [--centre lon,lat,y] [--from 200] [--test N]
// --from: the bearing (degrees clockwise from north) of the camera FROM the centre at frame 0; the camera goes
// round clockwise seen from above. --test N: only N frames evenly spread round the circle (for checking framing).
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { createRequire } from "node:module";

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i < 0 ? d : args[i + 1]; };
const [ROOT, OUT] = args.filter((a, i) => !a.startsWith("--") && !(i > 0 && args[i - 1].startsWith("--")));
const SIZE = opt("--size", "1280x720"), FRAMES = +opt("--frames", 720), R = +opt("--radius", 330), HGT = +opt("--height", 170);
const FOV = +opt("--fov", 40), FROM = +opt("--from", 200), TEST = opt("--test", null);
const [CLON, CLAT, CY] = opt("--centre", "-87.6368,41.9040,30").split(",").map(Number);
const puppeteer = createRequire(path.join(ROOT, "package.json"))("puppeteer-core");
fs.mkdirSync(OUT, { recursive: true });

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg" };
const server = http.createServer((req, res) => {
  const file = path.join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.statusCode = 404; return res.end(); }
  res.setHeader("Content-Type", TYPES[path.extname(file)] || "application/octet-stream");
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const browser = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, protocolTimeout: 0, args: ["--ignore-gpu-blocklist", "--use-angle=metal"] });
const page = await browser.newPage();
page.on("pageerror", (e) => console.error("page error:", e.message));
await page.goto(`http://127.0.0.1:${server.address().port}/index.html?web&size=${SIZE}`, { waitUntil: "load" });
await page.waitForFunction(() => !!window.__cabRide, { timeout: 180000 });
await page.evaluate((SIZE, FOV, CLON, CLAT, CY) => {
  const ride = window.__cabRide, { THREE } = ride.debug;
  ride.view(0, 0, 10, 10, 0, 10);                                  // daylight and haze, the train hidden (as map-view.mjs)
  const ORIGIN = [-87.620063, 41.863968], KX = 111320 * Math.cos(ORIGIN[1] * Math.PI / 180), KY = 111070;
  const [W, H] = SIZE.split("x").map(Number);
  window.__orbit = { W, H, centre: new THREE.Vector3((CLON - ORIGIN[0]) * KX, CY, (ORIGIN[1] - CLAT) * KY), cam: new THREE.PerspectiveCamera(FOV, W / H, 1, 12000) };
}, SIZE, FOV, CLON, CLAT, CY);

const list = TEST ? Array.from({ length: +TEST }, (_, k) => Math.round(k * FRAMES / +TEST)) : Array.from({ length: FRAMES }, (_, k) => k);
const t0 = Date.now();
for (const k of list) {
  const bearing = FROM + 360 * k / FRAMES;
  const jpg = await page.evaluate((bearing, R, HGT) => {
    const { debug: { scene, renderer, sky } } = window.__cabRide, { W, H, centre, cam } = window.__orbit;
    const b = bearing * Math.PI / 180;                             // the camera's bearing from the centre (x east, z south)
    cam.position.set(centre.x + Math.sin(b) * R, HGT, centre.z - Math.cos(b) * R);
    cam.lookAt(centre); cam.updateProjectionMatrix();
    sky.position.set(cam.position.x, 0, cam.position.z);
    renderer.render(scene, cam);
    const c2 = document.createElement("canvas"); c2.width = W; c2.height = H;
    c2.getContext("2d").drawImage(renderer.domElement, 0, 0, W, H);
    return c2.toDataURL("image/jpeg", 0.92);
  }, bearing, R, HGT);
  fs.writeFileSync(path.join(OUT, `f${String(k).padStart(4, "0")}.jpg`), Buffer.from(jpg.split(",")[1], "base64"));
  if (k % 60 === 0) console.log(`frame ${k} (bearing ${bearing.toFixed(0)}), ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}
console.log("done", list.length, "frames in", ((Date.now() - t0) / 1000).toFixed(0), "s");
await browser.close();
server.close();
