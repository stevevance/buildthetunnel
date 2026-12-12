#!/usr/bin/env node
// The Division/Orleans walkthrough (TODO.md, "Walkthrough video"): a partial orbit round the station and tower, a swoop
// down to Division St's north sidewalk, in through the CTA door, past the coffee bar and the Ventra machines, through the
// fare gates, along the passage under the L and up the west stair to the southbound platform. Drawn in the cab-ride
// film's own scene (city layer and all), one JPEG per frame, as refs/division-orleans/orbit.mjs does.
//   node walkthrough.mjs <film-dir> <out-dir> [--size 1280x720] [--fps 30] [--length 75] [--at 3,12.5,40] [--from s] [--to s]
// --length: the film's seconds; the whole path is sped up or slowed evenly to fit (v2: 75 s, Steven; v1 ran 92.5 s).
// --at: only frames at these seconds (stills, named by the second), for checking the path. --cam x,y,z,yaw,pitch[,fov][;...]:
// stills from those cameras instead (site frame, as the keys; cam0.jpg, cam1.jpg...), for checking the model off the path.
// Then: ffmpeg (see NOTES.md) to join the frames and add the music.
// The path: keys in the site's frame (assets/division-orleans.js: metres from DIVISION_ORLEANS_CENTRE, x east, z south, y
// up, street level 0) with the camera's bearing (yaw, degrees clockwise from north, unwrapped), pitch and fov, each
// eased with a monotone cubic through time (Fritsch-Carlson, per component: no overshoot, so the camera never swings
// wide of a key into a wall). A key's time is given (`t`) or comes from its distance from the last at `speed` m/s.
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { createRequire } from "node:module";

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i < 0 ? d : args[i + 1]; };
const [ROOT, OUT] = args.filter((a, i) => !a.startsWith("--") && !(i > 0 && args[i - 1].startsWith("--"))).map((p) => path.resolve(p));
const SIZE = opt("--size", "1280x720"), FPS = +opt("--fps", 30), AT = opt("--at", null), CAMS = opt("--cam", null), LENGTH = +opt("--length", 75);

// ------------------------------------------------------------------ the path
const C = [0, 30, -22.2];                  // the orbit's centre (refs/division-orleans/orbit.mjs: -87.6368, 41.9040, 30 m up)
const E = 1.65, P = 6.7 + 1.6;             // eye height on the street; on the platform (assets/division-orleans.js PLAT)
const look = (p, q) => {                   // bearing and pitch from p toward q
  const dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2];
  return { yaw: Math.atan2(dx, -dz) * 180 / Math.PI, pitch: Math.atan2(dy, Math.hypot(dx, dz)) * 180 / Math.PI };
};
const KEYS = [];
// 1. A partial orbit: 270 m out and 230 m up, a third of a turn clockwise, from the east-south-east round to the south-west
for (let k = 0; k <= 8; k++) {
  const b = (105 + 15 * k) * Math.PI / 180, p = [C[0] + Math.sin(b) * 270, 230, C[2] - Math.cos(b) * 270];
  KEYS.push({ t: k * 1.25, p, ...look(p, C), fov: 40 });
}
// 2. Down to the street: in over Division St from the west, landing by the north curb (south of the street tree at x -38,
// under its crown) and stepping up onto the sidewalk west of the el
{
  const d = [[13.5, [-150, 120, 70], [-15, 10, -14], 44], [16.5, [-100, 36, 6], [-8, 4, -11], 50], [19.0, [-62, 8, -3.5], [0, 3, -11], 56],
    [21.0, [-45, 2.2, -5.0], [0, 2.0, -10.5], 58]];
  for (const [t, p, q, fov] of d) KEYS.push({ t, p, ...look(p, q), fov });
}
// 3. Along the sidewalk, under the el (a look up at its deck), to the CTA door; in, past the coffee bar and the Ventra machines;
// through the fare gates (between the third and fourth turnstiles, z -17.2) and west across the paid side to the passage
const walk = (speed, list) => { for (const [x, y, z, yaw, pitch = 0, fov = 60] of list) KEYS.push({ speed, p: [x, y, z], yaw, pitch, fov }); };
walk(2.8, [[-36, E, -6.6, 88, 5, 59]]);
walk(2.2, [[-30, E, -9.6, 86, 12], [-26, E, -10.3, 84, 16], [-20, E, -10.3, 80, 22], [-13, E, -10.3, 70, 6], [-6.5, E, -10.3, 50, 2], [-2.6, E, -10.8, 18, 0]]);
walk(1.6, [[-1.4, E, -12.6, 58, 0], [-0.9, E, -15.0, 30, -3],   // (v3: a glance right, through the glass to the library's doors)
  [-1.6, E, -17.0, -20, -2], [-3.2, E, -17.25, -82, -2], [-4.6, E, -17.18, -90, -1],
  [-6.4, E, -16.9, -96, 0], [-9.2, E, -15.8, -100, 0]]);
// 4. The passage under the L (level, 4.1 m to the girders; v2: z -12.0..-16.6, keeping to its north side), into the hall at
// its west end (the elevator in its south-west corner), up the U stair from the hall's north side (lane A north, a landing,
// lane B south: 19 risers each, 0.176 m by 0.28 m), across the upper landing onto the platform's south end, north up the
// platform, and a turn round to look south along it, to the Loop
walk(2.0, [[-11.4, E, -15.1, -92, 2], [-19, E, -15.0, -90, 4], [-26.5, E, -15.0, -88, 2]]);
walk(1.4, [[-29.2, E, -15.7, -50, 6], [-31.2, E, -17.8, 0, 14], [-31.2, E, -19.6, 0, 16]]);
// (on the landing the camera turns round by the east, toward the L, not into the blank wall of the apartments west of it)
walk(1.5, [[-31.2, E + 3.35, -24.92, 0, 14]]);
walk(0.9, [[-31.5, E + 3.35, -25.7, 60, 4], [-32.4, E + 3.35, -26.0, 120, 0], [-33.4, E + 3.35, -25.5, 170, 10],
  [-33.6, E + 3.35, -24.92, 180, 16]]);
walk(1.5, [[-33.6, E + 6.7, -19.6, 180, 8], [-33.4, E + 6.7, -18.6, 135, 0], [-32.4, E + 6.7, -18.4, 85, 0]]);
walk(1.4, [[-30.4, P, -18.3, 62, -2], [-29.0, P, -18.9, 30, -2], [-28.7, P, -20.8, 0, 0]]);
walk(1.6, [[-29.0, P, -26.0, 0, 0], [-29.0, P, -30.0, 0, 0]]);
for (const [dt, z, yaw] of [[1.3, -31.0, 45], [1.5, -31.3, 110], [1.6, -31.4, 160], [3.2, -31.4, 168]]) KEYS.push({ dt, p: [-28.9, P, z], yaw, pitch: yaw > 100 ? 2 : 0, fov: 60 });
// times
for (let i = 1; i < KEYS.length; i++) {
  const k = KEYS[i], a = KEYS[i - 1];
  if (k.t == null) k.t = a.t + (k.dt ?? Math.max(0.6, Math.hypot(k.p[0] - a.p[0], k.p[1] - a.p[1], k.p[2] - a.p[2]) / k.speed));
}
for (const k of KEYS) k.t *= LENGTH / KEYS[KEYS.length - 1].t;   // sped up evenly to fit --length
const DURATION = KEYS[KEYS.length - 1].t;
// monotone cubic (Fritsch-Carlson) through (t, v) pairs
function monotone(ts, vs) {
  const n = ts.length, d = [], m = new Array(n).fill(0);
  for (let i = 0; i < n - 1; i++) d.push((vs[i + 1] - vs[i]) / (ts[i + 1] - ts[i]));
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 3 * (ts[i + 1] - ts[i - 1]) / ((2 * ts[i + 1] - ts[i] - ts[i - 1]) / d[i - 1] + (ts[i + 1] + ts[i] - 2 * ts[i - 1]) / d[i]);
  return (t) => {
    if (t <= ts[0]) return vs[0];
    if (t >= ts[n - 1]) return vs[n - 1];
    let i = 0; while (ts[i + 1] < t) i++;
    const h = ts[i + 1] - ts[i], s = (t - ts[i]) / h, s2 = s * s, s3 = s2 * s;
    return (2 * s3 - 3 * s2 + 1) * vs[i] + (s3 - 2 * s2 + s) * h * m[i] + (-2 * s3 + 3 * s2) * vs[i + 1] + (s3 - s2) * h * m[i + 1];
  };
}
// unwrap the bearings so each step turns the short way (the walk's own keys are already unwrapped)
for (let i = 1; i < KEYS.length; i++) { while (KEYS[i].yaw - KEYS[i - 1].yaw > 180) KEYS[i].yaw -= 360; while (KEYS[i].yaw - KEYS[i - 1].yaw < -180) KEYS[i].yaw += 360; }
const TS = KEYS.map((k) => k.t);
const F = ["x", "y", "z", "yaw", "pitch", "fov"].map((name, j) => monotone(TS, KEYS.map((k) => (j < 3 ? k.p[j] : k[name]))));
const camAt = (t) => F.map((f) => f(t));

// the captions: [from, to, title, line] (seconds)
const T = (i) => KEYS[i].t, KI = (x, z) => KEYS.findIndex((k) => Math.abs(k.p[0] - x) < 0.01 && Math.abs(k.p[2] - z) < 0.01);
const CAPS = [
  [T(0) + 0.6, T(8) - 0.6, "Division/Orleans", "A new Brown Line station, and a 30-story tower over a new library"],
  [T(KI(-36, -6.6)) - 1.5, T(KI(-6.5, -10.3)), "Division St", "Three doors on the street: the CTA, the library, the apartments"],
  [T(KI(-1.4, -12.6)), T(KI(-4.6, -17.18)) + 0.6, "The station house", "Coffee, Ventra machines, the fare gates"],
  [T(KI(-11.4, -15.1)), T(KI(-31.2, -17.8)), "Under the L", "A level passage to the southbound platform"],
  [T(KI(-31.2, -17.8)) + 0.3, T(KI(-32.4, -18.4)), "Up to the platform", "Stairs, and an elevator beside them"],
  [T(KI(-29.0, -30.0)), DURATION, "Southbound, to the Loop", "Mockup"],
];

if (args.includes("--keys")) { console.log(KEYS.map((k) => `${k.t.toFixed(2)}  ${k.p.map((v) => v.toFixed(1)).join(", ")}  yaw ${k.yaw.toFixed(0)}`).join("\n"), "\nduration", DURATION.toFixed(2)); process.exit(0); }

// ------------------------------------------------------------------ the page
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
await page.goto(`http://127.0.0.1:${server.address().port}/index.html?web&walkthrough&size=${SIZE}`, { waitUntil: "load" });
await page.waitForFunction(() => !!window.__cabRide, { timeout: 180000 });
await page.evaluate(async (SIZE) => {
  const ride = window.__cabRide, { THREE, scene } = ride.debug;
  ride.view(0, 0, 10, 10, 0, 10);                                  // daylight and haze, the train hidden (as map-view.mjs)
  const FILM = [-87.620063, 41.863968], SITE = [-87.6368, 41.9038], KX = 111320 * Math.cos(FILM[1] * Math.PI / 180), KY = 111070;
  const [W, H] = SIZE.split("x").map(Number);
  const site = new THREE.Group(); site.position.set((SITE[0] - FILM[0]) * KX, 0, (FILM[1] - SITE[1]) * KY); scene.add(site);
  // (the extra people: assets/division-orleans.js's `walkthrough` option, which ?walkthrough turns on)
  const cam = new THREE.PerspectiveCamera(60, W / H, 0.05, 12000); cam.rotation.order = "YXZ";
  const out = document.createElement("canvas"); out.width = W; out.height = H;
  window.__walk = { W, H, site, cam, out };
}, SIZE);

const list = CAMS ? CAMS.split(";").map((c, i) => ({ cam: c.split(",").map(Number), i })) : AT ? AT.split(",").map(Number) : (() => {
  const from = +opt("--from", 0), to = +opt("--to", DURATION), a = [];
  for (let f = Math.round(from * FPS); f <= Math.round(to * FPS); f++) a.push(f / FPS);
  return a;
})();
const t0 = Date.now();
for (const t of list) {
  const [x, y, z, yaw, pitch, fov = 60] = t.cam || camAt(t);
  const caps = t.cam ? [] : CAPS.map(([a, b, title, line]) => ({ title, line, o: Math.max(0, Math.min(1, (t - a) / 0.5, (b - t) / 0.5)) })).filter((c) => c.o > 0);
  const jpg = await page.evaluate((x, y, z, yaw, pitch, fov, caps) => {
    const { debug: { scene, renderer, sky } } = window.__cabRide, { W, H, site, cam, out } = window.__walk;
    cam.position.set(site.position.x + x, y, site.position.z + z);
    cam.rotation.set(pitch * Math.PI / 180, -yaw * Math.PI / 180, 0);   // (yaw: clockwise from north, which is -z)
    cam.fov = fov; cam.near = y > 30 ? 1 : 0.05; cam.updateProjectionMatrix();
    sky.position.set(cam.position.x, 0, cam.position.z);
    renderer.render(scene, cam);
    const c = out.getContext("2d");
    c.drawImage(renderer.domElement, 0, 0, W, H);
    const u = H / 720;                                               // the captions: a dark card at the lower left
    for (const { title, line, o } of caps) {
      c.globalAlpha = o; c.font = `600 ${Math.round(34 * u)}px Helvetica, Arial, sans-serif`;
      const w1 = c.measureText(title).width; c.font = `400 ${Math.round(21 * u)}px Helvetica, Arial, sans-serif`;
      const w = Math.max(w1, c.measureText(line).width) + 52 * u, x0 = 48 * u, y0 = H - 150 * u;
      c.fillStyle = "rgba(20, 22, 24, 0.72)"; c.fillRect(x0, y0, w, 100 * u);
      c.fillStyle = "#62361b"; c.fillRect(x0, y0, 8 * u, 100 * u);
      c.fillStyle = "#fff"; c.textBaseline = "alphabetic"; c.font = `600 ${Math.round(34 * u)}px Helvetica, Arial, sans-serif`; c.fillText(title, x0 + 28 * u, y0 + 44 * u);
      c.fillStyle = "#d8dde0"; c.font = `400 ${Math.round(21 * u)}px Helvetica, Arial, sans-serif`; c.fillText(line, x0 + 28 * u, y0 + 78 * u);
    }
    c.globalAlpha = 1;
    return out.toDataURL("image/jpeg", 0.92);
  }, x, y, z, yaw, pitch, fov, caps);
  const name = t.cam ? `cam${t.i}.jpg` : AT ? `t${t.toFixed(2).padStart(6, "0")}.jpg` : `f${String(Math.round(t * FPS)).padStart(5, "0")}.jpg`;
  fs.writeFileSync(path.join(OUT, name), Buffer.from(jpg.split(",")[1], "base64"));
  if (!AT && !CAMS && Math.round(t * FPS) % 150 === 0) console.log(`t ${t.toFixed(1)} of ${DURATION.toFixed(1)} s, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}
console.log("done", list.length, "frames in", ((Date.now() - t0) / 1000).toFixed(0), "s; duration", DURATION.toFixed(2), "s");
await browser.close();
server.close();
