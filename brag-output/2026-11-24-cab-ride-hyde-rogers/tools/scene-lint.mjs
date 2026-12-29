#!/usr/bin/env node
/*
 * Check the film's scene for defects that are easy to miss until they show up in a render: sign text cut into or hidden
 * by a structure, people standing in each other, in a structure or off the floor, and small unintended steps where two
 * walking surfaces meet.
 *
 *   node tools/scene-lint.mjs [--json] [--shots <dir>] [--only signs,people,floors] [--station <name>] [--step 0.25]
 *
 *   --json        print the issues as JSON instead of the readable report
 *   --shots dir   save a still of each issue (window.__cabRide.view(), 1280 x 720) as <dir>/<n>-<type>.jpg
 *   --only        run only some of the three checks (default: all)
 *   --station s   floors and people at the stations whose name contains s (case-insensitive; signs: within 200 m)
 *   --step m      the floors check's grid spacing (default 0.25 m)
 *   --min-step m  the smallest step reported (default 0.01 m); --min-cut m: the least a sign is cut into (default 0.03 m)
 *
 * It opens index.html in Google Chrome (CHROME=..., CHROME_ARGS adds flags, as for tools/direct-render.mjs), waits for
 * window.__cabRide, and reads window.__cabRide.debug ({ THREE, scene, peopleSpots, at, stations }, assets/cab-ride.js).
 * Only one headless Chrome at a time on a 16 GB Mac: if another one is busy, it waits for it, up to 20 min (--no-wait
 * goes ahead; an idle one is ignored). The scene is as view() leaves it (daylight, the train hidden); the people are the merged meshes of those
 * waiting (their matcap material), which the floor and sign checks leave out. Rays are cast against the scene's own
 * triangles, gathered into a grid near the stations and the signs (three.js's Raycaster would test every triangle of
 * the city's merged meshes on every ray).
 *
 * The checks and their thresholds:
 *   signs   every twoSided() sign (group.userData.sign = { w, h }), each of its two faces in its own plane. (a) sign-cut:
 *           another object inside a slab 1 cm either side of a face and within its rectangle shrunk by 1 cm, at least
 *           --min-cut in from the edge, that reaches more than 1 cm out on both sides (a post or wall through the sign);
 *           sign-flush: the same but on one side only (lying in the sign's plane: z-fighting). (b) sign-blocked: rays
 *           0.5 m straight out from 14 x 5 points on each face; a face blocked at every point faces a wall or is inside
 *           a sign box (fine, unless every face is); one blocked at some points is reported, with the share.
 *   people  window.__cabRide.debug.peopleSpots. Overlap: two at one station closer than the sum of their radii
 *           (standing 0.3, traveller 0.5, couple 0.7, family 0.8, wheelchair 0.6, stroller 0.7, bike 0.9 m); confirmed
 *           when one's vertices fall inside the other's outline. In a structure: rays from the body's centre at three
 *           heights in 12 directions, each as long as the body reaches that way (its own vertices); a hit 3 cm or more
 *           short of that. Off the floor: the floor straight below more than 3 cm from their feet.
 *   floors  at each station (platform ends +-15 m, 25 m either side of the line; Chicago/Halsted's mezzanine too) a
 *           grid of vertical rays every --step metres (offset 13.7 mm, off the models' round numbers). Walking surfaces
 *           are near-horizontal hits with 1.9 m clear above, reached from where people stand (and the mezzanine) by
 *           steps of 30 cm or less. A step is two neighbours whose surfaces (normal y > 0.95) differ by --min-step to
 *           30 cm, measured on the two triangles' planes at the midpoint between them (so ramps and canted floors are
 *           not steps). Not reported: stair treads (an InstancedMesh, or the same step again within 0.6 m), a decal or
 *           overlay (a layer on one side lines up with the other side), ledges narrower than two samples, and curbs
 *           (a run of steps whose median is 13 or 15 cm +-7 mm: the decks' 15 cm curbs over a roadway laid 2 cm up, and
 *           the streets'). Neighbouring step edges of about the same height are joined into one issue.
 *   tracks  window.__cabRide.debug.paths, each track's middle. track-blocked: something solid inside the train's outline (the
 *           loading gauge, AAR Plate C: 3.25 m wide, 4.72 m high, from 25 cm above the rail); track-too-close: something solid
 *           within 2.44 m (8 ft) of the middle, but for what is under 1.3 m high (platforms). In the tunnel only the outline.
 *           A point's fourth number is the track's lean there (bankAt), so on a curve the outline leans as the train does.
 *           (Steven, 2026-12-25: a brick building stood on a track by the south portal.)
 *   surfaces  track-color, road-color: a track's bed, or a road (debug.roads), that changes color all at once: the 10 m before
 *           a place against the 10 m after it, 12 or more apart (--surface-diff, CIE Lab), but not if it changes back within 35 m
 *           (--surface-patch: a crossing). Where a bed's materials change, pictures from a low angle are compared too.
 *           (Steven, 2026-12-26: 63rd St's flat painted bed against the real ties beyond it.)
 *   wires   window.__cabRide.debug.wires, and every Line with userData.wire. wire-gap: an overhead wire stops, and starts again
 *           within 150 m, in line; wire-end: one ends in mid-air, more than 30 cm from anything solid. Ends that are meant to be there
 *           are in debug.wireEnds. (Steven, 2026-12-28: two gaps in the wires at 67th St.)
 *   --probe "d,lat0,lat1;..." lists the surfaces found along those rows (y; * walkable, ~ sloped, ^ under 1.9 m clear).
 *
 * Areas off the line: any object in the scene with userData.lintArea = { name, min: [x, y, z], max: [x, y, z], seeds?:
 * [[x, y, z], ...], people?: [{ position: [x, y, z], kind }] }, all in that object's own frame (it may be moved, not turned),
 * is checked like a station: its signs, its people, the floors in its box (a grid along x and z, walked from its seeds and
 * its people) and flicker. --station matches its name too. (assets/division-orleans.js declares one, 2026-12-11.)
 *   --query q     added to the page's address (index.html?size=...&web&q), e.g. --query walkthrough for the
 *                 Division/Orleans walkthrough's people
 *
 * Exits 1 when it finds anything, 0 when the scene is clean, 2 when it couldn't check (a model that didn't load, say).
 */
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const EXTRA_ARGS = (process.env.CHROME_ARGS || "").split(" ").filter(Boolean);
const arg = (name, fallback) => { const i = process.argv.indexOf("--" + name); return i > 0 ? process.argv[i + 1] : fallback; };
const JSON_OUT = process.argv.includes("--json"), SHOTS = arg("shots", null), QUERY = arg("query", null);
const ONLY = (arg("only", "signs,people,floors,sky,flicker,tracks,surfaces,wires")).split(",");
const opts = { only: ONLY, station: arg("station", null), step: +arg("step", 0.25), minCut: +arg("min-cut", 0.03), minStep: +arg("min-step", 0.01), flickerGap: +arg("flicker-gap", 0.005), flickerMinArea: +arg("flicker-min-area", 0.0025), confirmFlicker: process.argv.includes("--confirm-flicker"), confirmMix: +arg("confirm-mix", 0.05), confirmDistances: [3, 15, 60], surfaceDiff: +arg("surface-diff", 12), surfacePatch: +arg("surface-patch", 35), probe: arg("probe", null) };
const T0 = Date.now(), log = (...a) => console.error(...a);

/* ---- one headless Chrome at a time: wait for another job's to finish ---- */
// (one that's busy: 10% of a core or more with its child processes; one left open and idle isn't worth waiting for)
const otherChrome = () => {
  try {
    const all = execFileSync("ps", ["-axo", "pid=,ppid=,%cpu=,command="], { maxBuffer: 1 << 26 }).toString().trim().split("\n").map((l) => l.trim().match(/^(\d+)\s+(\d+)\s+([\d.,]+)\s+(.*)$/)).filter(Boolean);
    const heads = new Set(all.filter((p) => /chrom/i.test(p[4]) && p[4].includes("--headless")).map((p) => p[1]));
    return all.reduce((s, p) => s + (heads.has(p[1]) || heads.has(p[2]) ? parseFloat(p[3].replace(",", ".")) : 0), 0) >= 10;
  } catch { return false; }
};
for (let waited = 0; !process.argv.includes("--no-wait") && otherChrome(); waited += 10) {   // (--no-wait: go ahead beside an idle one left by another project)
  if (waited >= 1200) { console.error("scene-lint: another headless Chrome has been busy for 20 min; giving up"); process.exit(2); }
  if (waited % 30 === 0) log(`scene-lint: another headless Chrome is busy; waiting (${waited} s so far)`);
  await new Promise((r) => setTimeout(r, 10000));
}

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json",
  ".png": "image/png", ".jpg": "image/jpeg", ".wav": "audio/wav", ".m4a": "audio/mp4", ".gltf": "model/gltf+json", ".bin": "application/octet-stream" };
const server = http.createServer((req, res) => {
  const file = path.join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.statusCode = 404; return res.end(); }
  res.setHeader("Content-Type", TYPES[path.extname(file)] || "application/octet-stream");
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, protocolTimeout: 0,
  args: ["--ignore-gpu-blocklist", "--use-angle=metal", ...EXTRA_ARGS] });
let code = 0;
try {
  const page = await browser.newPage();
  page.on("pageerror", (e) => console.error("page error:", e.message));
  const size = SHOTS ? "1280x720" : "640x360";
  await page.goto(`http://127.0.0.1:${server.address().port}/index.html?size=${size}&web${QUERY ? "&" + QUERY : ""}`, { waitUntil: "load", timeout: 180000 });
  log("scene-lint: building the scene ...");
  await page.waitForFunction(() => !!window.__cabRide, { timeout: 300000, polling: 1000 });
  log(`scene-lint: built in ${((Date.now() - T0) / 1000).toFixed(0)} s; checking ...`);
  // A model asked for with --query devmap-models=... that didn't load would leave nothing to find: not a pass
  const failed = await page.evaluate(() => window.__cabRide.devmapFailed || []);
  if (failed.length) throw new Error(`these models didn't load, so nothing was checked:\n  ${failed.join("\n  ")}`);
  const result = await page.evaluate(lint, opts);
  const issues = result.issues;
  if (SHOTS) {
    fs.mkdirSync(SHOTS, { recursive: true });
    for (const [n, is] of issues.entries()) {
      const data = await page.evaluate((c) => { if (Array.isArray(c)) window.__cabRide.view(...c); else window.__lintShoot(c.from, c.to); return document.getElementById("cab").toDataURL("image/jpeg", 0.85); }, is.cam);
      is.shot = path.join(SHOTS, `${String(n + 1).padStart(3, "0")}-${is.type}.jpg`);
      fs.writeFileSync(is.shot, Buffer.from(data.split(",")[1], "base64"));
    }
  }
  const secs = (Date.now() - T0) / 1000;
  if (JSON_OUT) console.log(JSON.stringify({ seconds: +secs.toFixed(0), stats: result.stats, issues }, null, 1));
  else report(issues, result.stats, secs);
  code = issues.length ? 1 : 0;
} catch (e) { console.error(`scene-lint: ${e.message}`); code = 2;
} finally { await browser.close(); server.close(); }
process.exit(code);

function report(issues, stats, secs) {
  const f = (v, n = 2) => (typeof v === "number" ? v.toFixed(n) : v);
  console.log(`scene-lint: ${issues.length} issue(s) in ${secs.toFixed(0)} s  (${Object.entries(stats).map(([k, v]) => `${k} ${v}`).join(", ")})\n`);
  // issues alike but for their numbers (the same defect repeated along a platform) are listed once, with where the others are
  const key = (is) => [is.type, is.station, is.what.replace(/[-+]?[0-9.]+/g, "#"), (is.objects || []).join("|").replace(/[0-9]+ of/g, "# of")].join("/");
  const groups = new Map();
  issues.forEach((is, n) => { const k = key(is); if (!groups.has(k)) groups.set(k, []); groups.get(k).push([is, n]); });
  let g = 0;
  for (const list of groups.values()) {
    const [is, n] = list[0], p = is.at;
    console.log(`${++g}. ${is.type.toUpperCase()}  ${is.station || "(between stations)"}  —  ${is.what}${list.length > 1 ? `  [x${list.length}]` : ""}`);
    console.log(p.local ? `   at ${f(p.local[0])}, ${f(p.local[1])}, ${f(p.local[2])} in ${is.station}'s own frame; world ${f(p.x)}, ${f(p.y)}, ${f(p.z)}`
      : `   at d ${f(p.d, 1)}, lat ${f(p.lat)}, ${f(p.h)} m above the rail (y ${f(p.y)}); world ${f(p.x)}, ${f(p.y)}, ${f(p.z)}`);
    for (const o of is.objects || []) console.log(`   - ${o}`);
    if (list.length > 1) console.log(`   and ${list.length - 1} more like it: ${list.slice(1).map(([q]) => `${q.at.local ? `x ${f(q.at.local[0], 1)} z ${f(q.at.local[2], 1)}` : `d ${f(q.at.d, 1)} lat ${f(q.at.lat, 1)}`} (${f(q.amount)})`).join(", ")}`);
    if (is.shot) console.log(`   still: ${is.shot}${list.length > 1 ? ` (#${n + 1}; the others are numbered as in --json)` : ""}`);
  }
  if (!issues.length) console.log("No issues found.");
}

/* ======== everything below runs in the page ======== */
function lint(opts) {
  const R = window.__cabRide, { THREE, scene, peopleSpots, at, stations } = R.debug, info = R.info;
  const t0 = performance.now(), stats = {};
  R.view(stations[0].stop, 0, 5, stations[0].stop + 10, 0, 5);        // the scene as view() draws it: the train hidden
  scene.updateMatrixWorld(true);
  const want = (k) => opts.only.includes(k);
  const match = (S) => !opts.station || S.name.toLowerCase().includes(opts.station.toLowerCase());
  const calls = Object.fromEntries((info.stations || []).map((s) => [s.name, s]));
  const STN = stations.map((S, si) => {
    const c = calls[S.name] || {}, mz = S.mezzPlan;
    let d0 = Math.min(c.platFrom ?? S.stop - 100, S.stop - 100) - 15, d1 = Math.max(c.platTo ?? S.stop + 30, S.stop + 30) + 15;
    if (mz) { const ds = [...mz.house.flat().slice(1), ...mz.stairs.flat(), ...mz.M0.map((m) => m[1])].filter((v) => v > 1000); d0 = Math.min(d0, Math.min(...ds) - 15); d1 = Math.max(d1, Math.max(...ds) + 15); }
    return { ...S, si, d0, d1 };
  });

  /* ---- the alignment: world point -> (d, lat) ---- */
  const LENGTH = info.LENGTH, TAB = [];
  for (let d = 0; d <= LENGTH; d += 5) TAB.push([d, at(d).p]);
  const toDL = (p) => {
    let best = TAB[0], bd = Infinity;
    for (const e of TAB) { const q = (e[1].x - p.x) ** 2 + (e[1].z - p.z) ** 2; if (q < bd) { bd = q; best = e; } }
    let d = best[0];
    for (let i = 0; i < 4; i++) { const a = at(d); d += (p.x - a.p.x) * a.tan.x + (p.z - a.p.z) * a.tan.z; d = Math.min(Math.max(d, 0), LENGTH); }
    const a = at(d), r = new THREE.Vector3().crossVectors(a.tan, new THREE.Vector3(0, 1, 0)).normalize();
    return { d, lat: (p.x - a.p.x) * r.x + (p.z - a.p.z) * r.z, h: p.y - at(d, (p.x - a.p.x) * r.x + (p.z - a.p.z) * r.z, 0).p.y };
  };
  const where = (p) => {   // (in a declared area: also `local`, the point in the declaring object's frame)
    const q = toDL(p), A = areaOf(p), out = { d: +q.d.toFixed(2), lat: +q.lat.toFixed(2), h: +q.h.toFixed(2), x: +p.x.toFixed(2), y: +p.y.toFixed(3), z: +p.z.toFixed(2) };
    if (A) out.local = p.clone().applyMatrix4(A.inv).toArray().map((v) => +v.toFixed(2));
    return out;
  };
  const stationOf = (d) => { let b = null; for (const S of STN) if (d >= S.d0 - 40 && d <= S.d1 + 40 && (!b || Math.abs(S.stop - d) < Math.abs(b.stop - d))) b = S; return b; };
  // a camera for view(): `from` and `to` world points -> [d, lat, y, d2, lat2, y2]
  // (in a declared area, far off the line, view()'s (d, lat) can't find its way back: there the camera is world points,
  // { from: [x, y, z], to: [x, y, z] }, drawn by shoot())
  const cam = (from, to) => {
    if (areaOf(from) || areaOf(to)) return { from: from.toArray().map((v) => +v.toFixed(2)), to: to.toArray().map((v) => +v.toFixed(2)) };
    const a = toDL(from), b = toDL(to); return [a.d, a.lat, from.y, b.d, b.lat, to.y].map((v) => +v.toFixed(2));
  };
  // a still from world points, as view() draws (daylight, the train hidden, fov 55, the sky dome round the camera), onto the
  // page's canvas; also for the command line's --shots
  const shoot = window.__lintShoot = (from, to) => {
    R.view(stations[0].stop, 0, 5, stations[0].stop + 10, 0, 5);
    const { renderer, sky, previewCam: pc } = R.debug;
    pc.fov = 55; pc.near = 0.05; pc.position.set(...from); pc.lookAt(...to); pc.updateProjectionMatrix();
    if (sky) sky.position.set(from[0], 0, from[2]);
    renderer.render(scene, pc); document.getElementById("cab").getContext("2d").drawImage(renderer.domElement, 0, 0);
  };
  const camPts = (c) => (Array.isArray(c) ? [at(c[0], c[1]).p.setY(c[2]), at(c[3], c[4]).p.setY(c[5])] : [new THREE.Vector3(...c.from), new THREE.Vector3(...c.to)]);

  /* ---- areas off the line that models declare (userData.lintArea, in the object's frame): world boxes ---- */
  const AREAS = [];
  scene.traverse((o) => {
    const A = o.userData.lintArea; if (!A) return;
    const P = (q) => new THREE.Vector3(...q).applyMatrix4(o.matrixWorld), a = P(A.min), b = P(A.max);
    AREAS.push({ name: A.name, inv: o.matrixWorld.clone().invert(), x0: Math.min(a.x, b.x), x1: Math.max(a.x, b.x), z0: Math.min(a.z, b.z), z1: Math.max(a.z, b.z),
      seeds: (A.seeds || []).map(P), people: (A.people || []).map((q) => ({ pos: P(q.position), kind: q.kind })) });
  });
  const areasChosen = AREAS.filter(match);
  const areaOf = (p) => AREAS.find((A) => p.x >= A.x0 - 1 && p.x <= A.x1 + 1 && p.z >= A.z0 - 1 && p.z <= A.z1 + 1);
  const placeOf = (p) => areaOf(p)?.name ?? stationOf(toDL(p).d)?.name;   // an issue's station, or the area it's in

  /* ---- areas of interest, in 32 m cells: the stations, the declared areas and the signs ---- */
  const CC = 32, ck = (cx, cz) => (cx + 4096) * 8192 + (cz + 4096), interest = new Set();
  const markBox = (x0, z0, x1, z1) => { for (let cx = Math.floor(x0 / CC); cx <= Math.floor(x1 / CC); cx++) for (let cz = Math.floor(z0 / CC); cz <= Math.floor(z1 / CC); cz++) interest.add(ck(cx, cz)); };
  const areaStations = STN.filter(match);
  for (const S of areaStations) for (let d = S.d0; d <= S.d1 + 4; d += 4) for (let lat = -26; lat <= 26; lat += 4) { const p = at(Math.min(d, S.d1), lat).p; markBox(p.x - 2, p.z - 2, p.x + 2, p.z + 2); }
  for (const A of areasChosen) markBox(A.x0 - 2, A.z0 - 2, A.x1 + 2, A.z1 + 2);
  const signs = [];
  scene.traverseVisible((o) => { if (o.userData.sign) signs.push(o); });
  const sel = signs.filter((g) => { if (!opts.station) return true; const p = g.getWorldPosition(new THREE.Vector3()), q = toDL(p);
    return areaStations.some((S) => q.d > S.d0 - 200 && q.d < S.d1 + 200) || areasChosen.some((A) => p.x > A.x0 - 50 && p.x < A.x1 + 50 && p.z > A.z0 - 50 && p.z < A.z1 + 50); });
  if (want("signs")) for (const g of sel) { const p = g.getWorldPosition(new THREE.Vector3()), r = Math.max(g.userData.sign.w, g.userData.sign.h) / 2 + 1; markBox(p.x - r, p.z - r, p.x + r, p.z + r); }

  /* ---- the scene's triangles in those areas, in world space, binned in 1 m cells (bigger ones in their 32 m cell) ---- */
  const owners = [], ownerOf = new Map();
  const signOf = new Map(); signs.forEach((g, i) => g.traverse((o) => signOf.set(o, i)));
  let T = new Float64Array(9 * 65536), TO = new Int32Array(65536), nT = 0;
  const rim = new Map(), RIM = new Set();   // (and the big ones in the cells just outside, for the small triangles that stick out of the edge)
  for (const k of interest) for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const q = k + a * 8192 + b; if (!interest.has(q)) RIM.add(q); }
  const fine = new Map(), big = new Map(), fk = (fx, fz) => (fx + 65536) * 131072 + (fz + 65536);
  const push = (m, k, i) => { const a = m.get(k); if (a) a.push(i); else m.set(k, [i]); };
  const skipMat = (mt) => !mt || mt.visible === false || mt.isShadowMaterial || mt.colorWrite === false || mt.blending === THREE.AdditiveBlending
    || (mt.transparent && (mt.opacity < 0.05 || mt.depthWrite === false)) || mt.side === THREE.BackSide;
  const isPerson = (o) => o.material && o.material.isMeshMatcapMaterial && o.material.vertexColors;
  const v = new THREE.Vector3(), box = new THREE.Box3(), M = new THREE.Matrix4(), IM = new THREE.Matrix4();
  let meshesUsed = 0, peopleMeshes = [];
  const addMesh = (o, mw, owner) => {
    const g = o.geometry, P = g.attributes.position, n = P.count, W = new Float64Array(n * 3), e = mw.elements;
    for (let i = 0; i < n; i++) {
      const x = P.getX(i), y = P.getY(i), z = P.getZ(i), w = 1 / (e[3] * x + e[7] * y + e[11] * z + e[15]);
      W[i * 3] = (e[0] * x + e[4] * y + e[8] * z + e[12]) * w; W[i * 3 + 1] = (e[1] * x + e[5] * y + e[9] * z + e[13]) * w; W[i * 3 + 2] = (e[2] * x + e[6] * y + e[10] * z + e[14]) * w;
    }
    const I = g.index ? g.index.array : null, nt = (I ? I.length : n) / 3;
    const start = g.drawRange ? g.drawRange.start / 3 | 0 : 0, end = Math.min(nt, g.drawRange && isFinite(g.drawRange.count) ? (g.drawRange.start + g.drawRange.count) / 3 | 0 : nt);
    for (let t = start; t < end; t++) {
      const a = I ? I[t * 3] : t * 3, b = I ? I[t * 3 + 1] : t * 3 + 1, c = I ? I[t * 3 + 2] : t * 3 + 2;
      const x0 = Math.min(W[a * 3], W[b * 3], W[c * 3]), x1 = Math.max(W[a * 3], W[b * 3], W[c * 3]);
      const z0 = Math.min(W[a * 3 + 2], W[b * 3 + 2], W[c * 3 + 2]), z1 = Math.max(W[a * 3 + 2], W[b * 3 + 2], W[c * 3 + 2]);
      const cx0 = Math.floor(x0 / CC), cx1 = Math.floor(x1 / CC), cz0 = Math.floor(z0 / CC), cz1 = Math.floor(z1 / CC);
      let hit = false;
      for (let cx = cx0; cx <= cx1 && !hit; cx++) for (let cz = cz0; cz <= cz1; cz++) if (interest.has(ck(cx, cz))) { hit = true; break; }
      if (!hit) continue;
      if (nT >= TO.length) { const T2 = new Float64Array(T.length * 2); T2.set(T); T = T2; const O2 = new Int32Array(TO.length * 2); O2.set(TO); TO = O2; }
      const j = nT * 9;
      for (let k = 0; k < 3; k++) { const vi = k === 0 ? a : k === 1 ? b : c; T[j + k * 3] = W[vi * 3]; T[j + k * 3 + 1] = W[vi * 3 + 1]; T[j + k * 3 + 2] = W[vi * 3 + 2]; }
      TO[nT] = owner;
      if (x1 - x0 > 16 || z1 - z0 > 16) { for (let cx = cx0; cx <= cx1; cx++) for (let cz = cz0; cz <= cz1; cz++) { const k = ck(cx, cz); if (interest.has(k)) push(big, k, nT); else if (RIM.has(k)) push(rim, k, nT); } }
      else for (let fx = Math.floor(x0); fx <= Math.floor(x1); fx++) for (let fz = Math.floor(z0); fz <= Math.floor(z1); fz++) push(fine, fk(fx, fz), nT);
      nT++;
    }
  };
  scene.traverseVisible((o) => {
    if (!o.isMesh || o.isSprite || !o.layers.isEnabled(0) || !o.geometry?.attributes?.position) return;
    const mt = Array.isArray(o.material) ? o.material[0] : o.material;
    if (isPerson(o)) { peopleMeshes.push(o); return; }
    if (skipMat(mt)) return;
    const g = o.geometry; if (!g.boundingBox) g.computeBoundingBox();
    const owner = owners.length;
    owners.push({ o, inst: !!o.isInstancedMesh, sign: signOf.has(o) ? signOf.get(o) : -1, glass: !!(mt.transparent && mt.opacity < 0.9) });
    if (o.isInstancedMesh) {
      for (let i = 0; i < o.count; i++) {
        o.getMatrixAt(i, IM); M.multiplyMatrices(o.matrixWorld, IM);
        box.copy(g.boundingBox).applyMatrix4(M);
        let hit = false;
        for (let cx = Math.floor(box.min.x / CC); cx <= Math.floor(box.max.x / CC) && !hit; cx++) for (let cz = Math.floor(box.min.z / CC); cz <= Math.floor(box.max.z / CC); cz++) if (interest.has(ck(cx, cz))) { hit = true; break; }
        if (hit) addMesh(o, M, owner);
      }
    } else {
      box.copy(g.boundingBox).applyMatrix4(o.matrixWorld);
      let hit = false;
      for (let cx = Math.floor(box.min.x / CC); cx <= Math.floor(box.max.x / CC) && !hit; cx++) for (let cz = Math.floor(box.min.z / CC); cz <= Math.floor(box.max.z / CC); cz++) if (interest.has(ck(cx, cz))) { hit = true; break; }
      if (hit) { addMesh(o, o.matrixWorld, owner); meshesUsed++; }
    }
  });
  stats.triangles = nT; stats.gatherSeconds = +((performance.now() - t0) / 1000).toFixed(1);

  // what an object is, for the report: its name (or its parents'), material and colour
  const describe = (owner) => {
    const { o, inst, glass } = owners[owner];
    let name = ""; for (let p = o; p && !name; p = p.parent) name = p.name;
    const mt = Array.isArray(o.material) ? o.material[0] : o.material, col = mt.color ? "#" + mt.color.getHexString() : "";
    const tex = mt.map?.image?.src ? " " + mt.map.image.src.split("/").pop().slice(0, 40) : mt.map ? " textured" : "";
    return `${name ? `"${name}" ` : ""}${mt.type.replace("Material", "")} ${col}${tex}${inst ? " (instanced)" : ""}${glass ? " (see-through)" : ""}`;
  };
  const NONE = [];
  // the triangles whose cells touch a box (x0..x1, z0..z1), each once
  let stamp = new Int32Array(nT), stampN = 0;
  const near = (x0, z0, x1, z1) => {
    stampN++; const out = [];
    const add = (a) => { if (a) for (const i of a) if (stamp[i] !== stampN) { stamp[i] = stampN; out.push(i); } };
    for (let fx = Math.floor(x0); fx <= Math.floor(x1); fx++) for (let fz = Math.floor(z0); fz <= Math.floor(z1); fz++) add(fine.get(fk(fx, fz)));
    // (of the big ones in those cells, only those whose own bounds come within 4 m of the box)
    const X0 = x0 - 4, X1 = x1 + 4, Z0 = z0 - 4, Z1 = z1 + 4;
    for (let cx = Math.floor(x0 / CC); cx <= Math.floor(x1 / CC); cx++) for (let cz = Math.floor(z0 / CC); cz <= Math.floor(z1 / CC); cz++) for (const i of big.get(ck(cx, cz)) || NONE) {
      if (stamp[i] === stampN) continue; stamp[i] = stampN;
      const j = i * 9;
      if (Math.max(T[j], T[j + 3], T[j + 6]) >= X0 && Math.min(T[j], T[j + 3], T[j + 6]) <= X1 && Math.max(T[j + 2], T[j + 5], T[j + 8]) >= Z0 && Math.min(T[j + 2], T[j + 5], T[j + 8]) <= Z1) out.push(i);
    }
    return out;
  };
  // the big triangles over one 1 m cell: each 32 m cell's are sorted into its 1 m cells the first time one is asked for,
  // by the triangle's own outline (not its bounds) with a little to spare, so a floor point or a small triangle isn't
  // tested against every big triangle within 32 m
  const bigIn = new Map(), SPARE = Math.max(0.02, 4 * opts.flickerGap);
  const bigAt = (fx, fz) => {
    const cx = Math.floor(fx / CC), cz = Math.floor(fz / CC), k = ck(cx, cz), list = big.get(k) || rim.get(k); if (!list) return NONE;
    let cells = bigIn.get(k);
    if (!cells) {
      cells = new Array(CC * CC); bigIn.set(k, cells);
      for (const i of list) {
        const j = i * 9, X = [T[j], T[j + 3], T[j + 6]], Z = [T[j + 2], T[j + 5], T[j + 8]], h = 0.5 + SPARE;
        const x0 = Math.max(0, Math.floor(Math.min(...X) - SPARE) - cx * CC), x1 = Math.min(CC - 1, Math.floor(Math.max(...X) + SPARE) - cx * CC);
        const z0 = Math.max(0, Math.floor(Math.min(...Z) - SPARE) - cz * CC), z1 = Math.min(CC - 1, Math.floor(Math.max(...Z) + SPARE) - cz * CC);
        for (let a = x0; a <= x1; a++) for (let b = z0; b <= z1; b++) {
          const mx = cx * CC + a + 0.5, mz = cz * CC + b + 0.5; let apart = false;
          for (let e = 0; e < 3 && !apart; e++) {             // is one of its edges a line with the whole cell on the far side?
            const f = (e + 1) % 3, g = (e + 2) % 3, nx = Z[f] - Z[e], nz = X[e] - X[f], s = (X[g] - X[e]) * nx + (Z[g] - Z[e]) * nz;
            const at = (mx - X[e]) * nx + (mz - Z[e]) * nz, r = h * (Math.abs(nx) + Math.abs(nz));
            apart = Math.min(0, s) > at + r || Math.max(0, s) < at - r;
          }
          if (!apart) (cells[a * CC + b] ||= []).push(i);
        }
      }
    }
    return cells[(fx - cx * CC) * CC + (fz - cz * CC)] || NONE;
  };
  // every triangle over the 1 m cell that a point is in
  let overKey = NaN, overList = NONE;
  const over = (x, z) => {
    const fx = Math.floor(x), fz = Math.floor(z), k = fk(fx, fz);
    if (k !== overKey) { overKey = k; overList = (fine.get(k) || NONE).concat(bigAt(fx, fz)); }
    return overList;
  };
  // Moller-Trumbore, both faces: distance along the ray (o, unit dir) to triangle i, or Infinity
  const rayTri = (ox, oy, oz, dx, dy, dz, i) => {
    const j = i * 9, ax = T[j], ay = T[j + 1], az = T[j + 2];
    const e1x = T[j + 3] - ax, e1y = T[j + 4] - ay, e1z = T[j + 5] - az, e2x = T[j + 6] - ax, e2y = T[j + 7] - ay, e2z = T[j + 8] - az;
    const px = dy * e2z - dz * e2y, py = dz * e2x - dx * e2z, pz = dx * e2y - dy * e2x, det = e1x * px + e1y * py + e1z * pz;
    if (Math.abs(det) < 1e-12) return Infinity;
    const inv = 1 / det, tx = ox - ax, ty = oy - ay, tz = oz - az, u = (tx * px + ty * py + tz * pz) * inv;
    if (u < 0 || u > 1) return Infinity;
    const qx = ty * e1z - tz * e1y, qy = tz * e1x - tx * e1z, qz = tx * e1y - ty * e1x, w = (dx * qx + dy * qy + dz * qz) * inv;
    if (w < 0 || u + w > 1) return Infinity;
    const t = (e2x * qx + e2y * qy + e2z * qz) * inv;
    return t > 0 ? t : Infinity;
  };
  const triNormal = (i) => {
    const j = i * 9, e1 = [T[j + 3] - T[j], T[j + 4] - T[j + 1], T[j + 5] - T[j + 2]], e2 = [T[j + 6] - T[j], T[j + 7] - T[j + 1], T[j + 8] - T[j + 2]];
    const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]], l = Math.hypot(...n) || 1;
    return n.map((c) => c / l);
  };
  const N = new Float64Array(want("floors") || want("flicker") ? nT * 3 : 0);   // every triangle's normal, for the checks that keep asking
  for (let i = 0; i < N.length / 3; i++) { const n = triNormal(i); N[i * 3] = n[0]; N[i * 3 + 1] = n[1]; N[i * 3 + 2] = n[2]; }
  let lapAt = performance.now();
  const lap = (k) => { const t = performance.now(); stats[k + "Seconds"] = +((t - lapAt) / 1000).toFixed(1); lapAt = t; };
  // first hit along a ray among `cands`, leaving out triangles for which skip(i) is true
  const cast = (o, dir, len, cands, skip) => {
    let best = Infinity, bi = -1;
    for (const i of cands) { if (skip && skip(i)) continue; const t = rayTri(o.x, o.y, o.z, dir.x, dir.y, dir.z, i); if (t < best && t <= len) { best = t; bi = i; } }
    return bi < 0 ? null : { t: best, i: bi, owner: TO[bi] };
  };
  const issues = [];
  // a camera looking at p along -n from up to 3.2 m out, on whichever side (n or -n) is clear the furthest
  const lookAt = (p, n) => {
    const cs = near(p.x - 3.6, p.z - 3.6, p.x + 3.6, p.z + 3.6);
    const room = (dir) => { const hit = cast(p.clone().addScaledVector(dir, 0.01), dir, 3.5, cs); return hit ? hit.t - 0.25 : 3.2; };
    const a = room(n), nb = n.clone().negate(), b = room(nb), [dir, dist] = a >= b - 0.5 ? [n, a] : [nb, b];
    return cam(p.clone().addScaledVector(dir, Math.max(0.6, Math.min(3.2, dist))), p);
  };

  /* ======== 1. signs ======== */
  if (want("signs")) {
    let checked = 0, wallSigns = 0;
    for (const g of sel) {
      const si = signs.indexOf(g), { w, h } = g.userData.sign;
      // each face is its own plane (a child mesh facing its +z: twoSided()'s two planes, which may stand apart, as on the
      // mezzanine's pylon, either side of a box)
      const faces = g.children.filter((f) => f.isMesh);
      const c = new THREE.Vector3().setFromMatrixPosition(g.matrixWorld), r = Math.hypot(w, h) / 2 + 0.7;
      const cands = near(c.x - r, c.z - r, c.x + r, c.z + r).filter((i) => owners[TO[i]].sign !== si);
      checked++;
      const S = { name: placeOf(c) }, cuts = new Map(), covered = [], found = [];
      faces.forEach((f, fi) => {
        const mw = f.matrixWorld, inv = new THREE.Matrix4().copy(mw).invert(), sc = new THREE.Vector3().setFromMatrixScale(mw).x;
        const n = new THREE.Vector3(0, 0, 1).transformDirection(mw), fc = new THREE.Vector3().setFromMatrixPosition(mw);
        // (a) cut: triangles in a slab 1 cm either side of the plane, inside the rectangle shrunk by 1 cm
        const E = 0.01 / sc, X = w / 2 - 0.01 / sc, Y = h / 2 - 0.01 / sc, L = new THREE.Vector3();
        for (const i of cands) {
          const j = i * 9; let poly = [0, 3, 6].map((k) => L.set(T[j + k], T[j + k + 1], T[j + k + 2]).applyMatrix4(inv).toArray());
          const clip = (pts, ax, lim, sgn) => {             // keep sgn * p[ax] <= lim
            const out = [];
            for (let k = 0; k < pts.length; k++) {
              const a = pts[k], b = pts[(k + 1) % pts.length], da = sgn * a[ax] - lim, db = sgn * b[ax] - lim;
              if (da <= 0) out.push(a);
              if ((da < 0 && db > 0) || (da > 0 && db < 0)) { const t = da / (da - db); out.push(a.map((q, m) => q + (b[m] - q) * t)); }
            }
            return out;
          };
          for (const [ax, lim] of [[0, X], [1, Y]]) { poly = clip(poly, ax, lim, 1); poly = clip(poly, ax, lim, -1); if (!poly.length) break; }
          if (!poly.length) continue;
          const zs = poly.map((p) => p[2] * sc);              // how far it reaches either side of the plane, within the rectangle
          poly = clip(clip(poly, 2, E, 1), 2, E, -1);
          if (!poly.length) continue;
          // how far in from the sign's edge it reaches (m): at its vertices, and where its edges cross the sign's centre lines
          // (a post through the whole height of a sign has every vertex on the top or bottom edge; from the public
          // ChicagoCityscape/scene-linter, 2026-12-08)
          const pts = poly.slice();
          for (let k = 0; k < poly.length; k++) { const a = poly[k], b = poly[(k + 1) % poly.length];
            for (const ax of [0, 1]) if ((a[ax] < 0 && b[ax] > 0) || (a[ax] > 0 && b[ax] < 0)) { const t = a[ax] / (a[ax] - b[ax]); pts.push(a.map((q, m) => q + (b[m] - q) * t)); } }
          const depth = Math.max(...pts.map((p) => Math.min(w / 2 - Math.abs(p[0]), h / 2 - Math.abs(p[1])))) * sc;
          const k = TO[i], cur = cuts.get(k) || { depth: 0, zmin: Infinity, zmax: -Infinity, n };
          if (depth > cur.depth) { cur.depth = depth; cur.p = new THREE.Vector3(...poly[0]).applyMatrix4(mw); cur.n = n; }
          // (front/back as seen from this face; the back face's own front is the sign's back)
          const zf = fi ? zs.map((z) => -z) : zs;
          cur.zmin = Math.min(cur.zmin, ...zf); cur.zmax = Math.max(cur.zmax, ...zf); cuts.set(k, cur);
        }
        // (b) blocked: rays straight out from a grid on the face
        const NX = 14, NY = 5; let blocked = 0, dists = [], hitBy = new Map(), first = null;
        for (let a = 0; a < NX; a++) for (let b = 0; b < NY; b++) {
          const p = new THREE.Vector3((((a + 0.5) / NX) - 0.5) * w * 0.97, (((b + 0.5) / NY) - 0.5) * h * 0.97, 0).applyMatrix4(mw).addScaledVector(n, 0.003);
          const hit = cast(p, n, 0.5, cands);
          if (hit) { blocked++; dists.push(hit.t); hitBy.set(hit.owner, (hitBy.get(hit.owner) || 0) + 1); if (!first) first = p; }
        }
        if (!blocked) return;
        if (blocked === NX * NY) { covered.push(fi); return; }   // facing a wall or inside a sign box: fine, if the other face is clear
        const share = blocked / (NX * NY);
        found.push({ type: "sign-blocked", station: S?.name, at: where(first), amount: +share.toFixed(2),
          what: `${fi ? "back" : "front"} of a ${w} x ${h} m sign is ${(share * 100).toFixed(0)}% hidden by something ${(Math.min(...dists) * 100).toFixed(0)}-${(Math.max(...dists) * 100).toFixed(0)} cm in front of it`,
          objects: [...hitBy].sort((p, q) => q[1] - p[1]).map(([k, cnt]) => `${describe(k)}: ${cnt} of ${NX * NY} points`), cam: lookAt(fc, n) });
      });
      for (const [k, cu] of cuts) {
        if (cu.depth < opts.minCut) continue;                // (a hanger rod meeting its top edge reaches 2.5 cm)
        const through = cu.zmin < -0.01 && cu.zmax > 0.01;
        issues.push({ type: through ? "sign-cut" : "sign-flush", station: S?.name, at: where(cu.p), amount: +cu.depth.toFixed(3),
          what: through ? `${w} x ${h} m sign is cut through by another object (it reaches ${(-cu.zmin * 100).toFixed(0)} cm behind and ${(cu.zmax * 100).toFixed(0)} cm in front), ${(cu.depth * 100).toFixed(0)} cm in from the sign's edge`
            : `${w} x ${h} m sign touches another object within 1 cm of its ${cu.zmax > -cu.zmin ? "front" : "back"} face (coplanar: z-fighting risk), ${(cu.depth * 100).toFixed(0)} cm in from its edge; the object reaches ${(Math.max(cu.zmax, -cu.zmin) * 100).toFixed(0)} cm out`,
          objects: [describe(k)], cam: lookAt(cu.p, cu.n) });
      }
      issues.push(...found);
      if (covered.length === 1) wallSigns++;
      if (covered.length === faces.length) issues.push({ type: "sign-blocked", station: S?.name, at: where(c), amount: 1,
        what: `every face of a ${w} x ${h} m sign is covered (something within 50 cm of each)`, objects: [], cam: lookAt(c, new THREE.Vector3(0, 0, 1).transformDirection(g.matrixWorld)) });
    }
    stats.signs = checked; stats.signsOnWalls = wallSigns;
  }

  lap("signs");

  /* ======== 2. people ======== */
  if (want("people")) {
    const RAD = { standing: 0.3, traveller: 0.5, couple: 0.7, family: 0.8, wheelchair: 0.6, stroller: 0.7, bike: 0.9 };
    const spots = peopleSpots.filter((o) => match(STN[o.station]));
    for (const A of areasChosen) for (const q of A.people)            // (a declared area's people: station is its name)
      { const l = q.pos.clone().applyMatrix4(A.inv); spots.push({ kind: q.kind, station: A.name, pos: q.pos, label: `x ${l.x.toFixed(1)}, z ${l.z.toFixed(1)} in its frame` }); }
    const loc = (o) => o.label ?? `d ${o.d.toFixed(1)}, lat ${o.side.toFixed(2)}`;
    // each person's own vertices (from the merged meshes): those nearest their spot
    const verts = spots.map(() => []);
    // (the spots by 1.6 m cell, each in its own and the eight around it: a vertex looks only at the spots near it)
    const spotsAt = new Map(), sk = (a, b) => a * 1048576 + b;
    spots.forEach((o, s) => { const a = Math.floor(o.pos.x / 1.6), b = Math.floor(o.pos.z / 1.6); for (let i = -1; i <= 1; i++) for (let k = -1; k <= 1; k++) push(spotsAt, sk(a + i, b + k), s); });
    for (const m of peopleMeshes) {
      const P = m.geometry.attributes.position, mw = m.matrixWorld;
      for (let i = 0; i < P.count; i++) {
        v.fromBufferAttribute(P, i).applyMatrix4(mw);
        let bi = -1, bd = 1.6 ** 2;
        for (const s of spotsAt.get(sk(Math.floor(v.x / 1.6), Math.floor(v.z / 1.6))) || NONE) { const q = spots[s].pos, dd = (q.x - v.x) ** 2 + (q.z - v.z) ** 2; if (dd < bd && v.y > q.y - 0.2 && v.y < q.y + 2.3) { bd = dd; bi = s; } }
        if (bi >= 0) verts[bi].push(v.x, v.y, v.z);
      }
    }
    const hull = (pts) => {                                   // 2D convex hull (x, z)
      pts = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
      for (const p of pts) { while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
      for (const p of pts.reverse()) { while (up.length >= 2 && cross(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
      return lo.slice(0, -1).concat(up.slice(0, -1));
    };
    const inHull = (H, x, z) => H.length > 2 && H.every((a, k) => { const b = H[(k + 1) % H.length]; return (b[0] - a[0]) * (z - a[1]) - (b[1] - a[1]) * (x - a[0]) >= 0; });
    const hulls = verts.map((V) => { const pts = []; for (let i = 0; i < V.length; i += 3) pts.push([V[i], V[i + 2]]); return pts.length > 2 ? hull(pts) : []; });
    const sname = (o) => (typeof o.station === "string" ? o.station : STN[o.station].name);
    // overlaps
    for (let a = 0; a < spots.length; a++) for (let b = a + 1; b < spots.length; b++) {
      const A = spots[a], B = spots[b]; if (A.station !== B.station) continue;
      const dist = Math.hypot(A.pos.x - B.pos.x, A.pos.z - B.pos.z), need = (RAD[A.kind] ?? 0.5) + (RAD[B.kind] ?? 0.5);
      if (dist >= need) continue;
      let inside = 0; const V = verts[a]; for (let i = 0; i < V.length; i += 3) if (inHull(hulls[b], V[i], V[i + 2])) inside++;
      const V2 = verts[b]; for (let i = 0; i < V2.length; i += 3) if (inHull(hulls[a], V2[i], V2[i + 2])) inside++;
      const mid = A.pos.clone().lerp(B.pos, 0.5);
      issues.push({ type: "people-overlap", station: sname(A), at: where(mid), amount: +(need - dist).toFixed(2),
        what: `${A.kind} and ${B.kind} ${dist.toFixed(2)} m apart (their radii add to ${need.toFixed(2)} m)${inside ? `; ${inside} vertices of one inside the other's outline` : "; outlines do not overlap"}`,
        objects: [`${A.kind} at ${loc(A)}`, `${B.kind} at ${loc(B)}`],
        cam: cam(mid.clone().add(new THREE.Vector3(2.5, 1.4, 2.5)), mid.clone().setY(mid.y + 0.9)) });
    }
    // in a structure, off the floor
    const BANDS = [[0.25, 0.6], [0.6, 1.2], [1.2, 1.9]], COS15 = Math.cos(Math.PI / 12);
    spots.forEach((A, s) => {
      const p = A.pos, cands = near(p.x - 1.7, p.z - 1.7, p.x + 1.7, p.z + 1.7), V = verts[s];
      let worst = null;
      // how far the body reaches in each band and each 30-degree sector, in one pass over its vertices
      const REACH = new Float64Array(BANDS.length * 12).fill(0);
      for (let i = 0; i < V.length; i += 3) {
        const ry = V[i + 1] - p.y, rx = V[i] - p.x, rz = V[i + 2] - p.z, l = Math.sqrt(rx * rx + rz * rz); if (!(l > 0)) continue;
        const k = (Math.round(Math.atan2(rz, rx) / (Math.PI / 6)) + 12) % 12, ang = k * Math.PI / 6;
        if ((rx * Math.cos(ang) + rz * Math.sin(ang)) / l <= COS15) continue;
        for (let b = 0; b < BANDS.length; b++) if (ry >= BANDS[b][0] && ry <= BANDS[b][1] && l > REACH[b * 12 + k]) REACH[b * 12 + k] = l;
      }
      for (const [bi, [y0, y1]] of BANDS.entries()) for (let k = 0; k < 12; k++) {
        const ang = k * Math.PI / 6, dx = Math.cos(ang), dz = Math.sin(ang);
        const reach = REACH[bi * 12 + k];
        if (reach < 0.05) continue;
        const o = new THREE.Vector3(p.x, p.y + (y0 + y1) / 2, p.z), hit = cast(o, new THREE.Vector3(dx, 0, dz), reach, cands);
        if (hit && reach - hit.t >= 0.03 && (!worst || reach - hit.t > worst.depth)) worst = { depth: reach - hit.t, hit, o, dir: [dx, dz] };
      }
      if (worst) {
        const hp = worst.o.clone().add(new THREE.Vector3(worst.dir[0] * worst.hit.t, 0, worst.dir[1] * worst.hit.t));
        issues.push({ type: "person-in-structure", station: sname(A), at: where(hp), amount: +worst.depth.toFixed(2),
          what: `${A.kind} (${loc(A)}) reaches ${(worst.depth * 100).toFixed(0)} cm into something`,
          objects: [describe(worst.hit.owner)], cam: cam(p.clone().add(new THREE.Vector3(2.2, 1.5, 2.2)), p.clone().setY(p.y + 0.9)) });
      }
      // the floor under their feet
      const o = new THREE.Vector3(p.x, p.y + 0.3, p.z), hit = cast(o, new THREE.Vector3(0, -1, 0), 3, cands);
      const gap = hit ? 0.3 - hit.t : -Infinity;              // + : floor above their feet (sunk in); - : below (floating)
      if (Math.abs(gap) > 0.03) {
        issues.push({ type: "person-off-floor", station: sname(A), at: where(p), amount: isFinite(gap) ? +gap.toFixed(3) : null,
          what: `${A.kind} (${loc(A)}): ${!hit ? "no floor within 2.7 m below their feet" : gap > 0 ? `feet ${(gap * 100).toFixed(1)} cm below the surface they stand on` : `floating ${(-gap * 100).toFixed(1)} cm above the floor`}`,
          objects: hit ? [describe(hit.owner)] : [], cam: cam(p.clone().add(new THREE.Vector3(2.2, 1.2, 2.2)), p.clone().setY(p.y + 0.5)) });
      }
    });
    stats.people = spots.length;
  }

  lap("people");

  /* ======== 3. floors: small steps between walking surfaces ======== */
  if (want("floors")) {
    const STEP = opts.step, LAT = 25, CLEAR = 1.9, MAXSTEP = 0.30, MINSTEP = opts.minStep, CURBS = [0.13, 0.15];
    let cols = 0, curbs = 0, walkable = 0;
    // each grid: rows u (d along the line, or x), columns v (lat, or z); row(u) -> v -> [x, z]
    const GRIDS = [
      ...areaStations.map((S) => ({ name: S.name, S, u0: S.d0, v0: -LAT, ND: Math.ceil((S.d1 - S.d0) / STEP) + 1, NL: Math.ceil(2 * LAT / STEP) + 1, U: "d", V: "lat",
        row: (u) => { const q = at(u), r = new THREE.Vector3().crossVectors(q.tan, new THREE.Vector3(0, 1, 0)).normalize(); return (v) => [q.p.x + r.x * v, q.p.z + r.z * v]; } })),
      ...areasChosen.map((A) => ({ name: A.name, A, u0: A.x0, v0: A.z0, ND: Math.ceil((A.x1 - A.x0) / STEP) + 1, NL: Math.ceil((A.z1 - A.z0) / STEP) + 1, U: "x", V: "z",
        row: (u) => (v) => [u, v] })),
    ];
    for (const G of GRIDS) {
      const S = G.S, ND = G.ND, NL = G.NL;
      // each column: the surfaces with headroom: { y, i (triangle), flat, inst }
      const grid = new Array(ND * NL), pos = new Float64Array(ND * NL * 2);
      for (let a = 0; a < ND; a++) {
        const xzAt = G.row(G.u0 + a * STEP + 0.0137);
        for (let b = 0; b < NL; b++) {
          const [x, z] = xzAt(G.v0 + b * STEP + 0.0137), id = a * NL + b;
          pos[id * 2] = x; pos[id * 2 + 1] = z;
          const hits = [];
          for (const i of over(x, z)) {
            const j = i * 9;                                  // a vertical ray: the point in the triangle's xz shadow
            const ax = T[j], az = T[j + 2], bx = T[j + 3], bz = T[j + 5], cx = T[j + 6], cz = T[j + 8];
            const den = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if (Math.abs(den) < 1e-12) continue;
            const l1 = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / den, l2 = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / den, l3 = 1 - l1 - l2;
            if (l1 < -1e-9 || l2 < -1e-9 || l3 < -1e-9) continue;
            hits.push({ y: l1 * T[j + 1] + l2 * T[j + 4] + l3 * T[j + 7], i });
          }
          hits.sort((p, q) => q.y - p.y);                     // top down
          const surf = [];
          for (let k = 0; k < hits.length; k++) {
            const ny = Math.abs(N[hits[k].i * 3 + 1]); if (ny < 0.7) continue;
            const above = k ? hits[k - 1].y - hits[k].y : Infinity;
            if (k && above < 0.005) continue;                 // the same surface twice (two triangles' shared edge, or a double face)
            let room = Infinity; for (let m = k - 1; m >= 0; m--) if (hits[m].y - hits[k].y > 0.005) { room = hits[m].y - hits[k].y; break; }
            surf.push({ y: hits[k].y, i: hits[k].i, flat: ny > 0.95, inst: owners[TO[hits[k].i]].inst, room, reach: false });
          }
          grid[id] = surf;
        }
      }
      cols += ND * NL;
      // the plane of triangle i, at (x, z)
      const planeY = (i, x, z) => { const j = i * 9; return T[j + 1] - (N[i * 3] * (x - T[j]) + N[i * 3 + 2] * (z - T[j + 2])) / N[i * 3 + 1]; };
      // walkable: reached from where people stand (and the mezzanine), across neighbours no more than 30 cm apart
      const seeds = [];
      if (S) {
        for (const o of peopleSpots) if (o.station === S.si) seeds.push([o.pos.x, o.pos.y, o.pos.z]);
        if (S.mezzPlan) for (const [lat, d] of S.mezzPlan.M0) { const p = at(d, lat).p; seeds.push([p.x, S.mezzPlan.Y, p.z]); }
        { const p = at(S.stop, 0, 1.1).p; seeds.push([p.x, p.y, p.z]); }
      } else for (const p of [...G.A.seeds, ...G.A.people.map((q) => q.pos)]) seeds.push([p.x, p.y, p.z]);
      const queue = [];
      for (const [x, y, z] of seeds) {
        let best = -1, bd = Infinity;
        for (let id = 0; id < grid.length; id++) { const dd = (pos[id * 2] - x) ** 2 + (pos[id * 2 + 1] - z) ** 2; if (dd < bd) { bd = dd; best = id; } }
        if (bd > STEP * STEP * 2) continue;
        for (const s of grid[best]) if (Math.abs(s.y - y) < 0.15 && s.room >= CLEAR && !s.reach) { s.reach = true; queue.push([best, s]); }
      }
      const nbrs = (id) => { const a = Math.floor(id / NL), b = id % NL, out = []; if (a > 0) out.push(id - NL); if (a < ND - 1) out.push(id + NL); if (b > 0) out.push(id - 1); if (b < NL - 1) out.push(id + 1); return out; };
      let walk = 0;
      while (queue.length) { walk++;
        const [id, s] = queue.pop();
        for (const n of nbrs(id)) for (const t of grid[n]) if (!t.reach && t.room >= CLEAR && Math.abs(t.y - s.y) <= MAXSTEP + 0.005) { t.reach = true; queue.push([n, t]); }
      }
      walkable += walk;
      if (opts.probe && S) {                                        // --probe "d,lat0,lat1;...": the surfaces along those rows (for checking the check)
        for (const pr of opts.probe.split(";")) {
        const [pd, l0, l1] = pr.split(",").map(Number), a = Math.round((pd - S.d0) / STEP);
        if (a >= 0 && a < ND) for (let b = 0; b < NL; b++) { const lat = -LAT + b * STEP; if (lat >= l0 && lat <= l1) (stats.probe ||= []).push(`${S.name} d ${(S.d0 + a * STEP).toFixed(2)} lat ${lat.toFixed(2)}: ${grid[a * NL + b].map((t) => `${t.y.toFixed(3)}${t.reach ? "*" : ""}${t.flat ? "" : "~"}${t.room < CLEAR ? "^" : ""}`).join(" ")}`); }
        }
      }
      // the steps: between neighbours (A, B), reached surfaces whose planes differ by 1..30 cm at the midpoint
      const edges = [];
      const level = (id, y, i) => grid[id]?.find((t) => t.flat && Math.abs(planeY(t.i, pos[id * 2], pos[id * 2 + 1]) - planeY(i, pos[id * 2], pos[id * 2 + 1])) < 0.01);
      for (let id = 0; id < grid.length; id++) {
        const a = Math.floor(id / NL), b = id % NL;
        for (const [n, da, db] of [[id + 1, 0, 1], [id + NL, 1, 0]]) {
          if ((db && b === NL - 1) || (da && a === ND - 1)) continue;
          const mx = (pos[id * 2] + pos[n * 2]) / 2, mz = (pos[id * 2 + 1] + pos[n * 2 + 1]) / 2;
          for (const s of grid[id]) {
            if (!s.reach || !s.flat) continue;
            for (const t of grid[n]) {
              if (!t.reach || !t.flat) continue;
              const ys = planeY(s.i, mx, mz), yt = planeY(t.i, mx, mz), dh = Math.abs(ys - yt);
              if (dh < MINSTEP || dh > MAXSTEP) continue;
              if (s.inst || t.inst) continue;                                // stair treads
              // a decal or overlay: some surface on one side lines up (within 1 cm) with the other side's
              if (grid[id].some((u) => u.flat && Math.abs(planeY(u.i, mx, mz) - yt) < MINSTEP) || grid[n].some((u) => u.flat && Math.abs(planeY(u.i, mx, mz) - ys) < MINSTEP)) continue;
              // a ledge narrower than two samples, or one tread of a stair: each side must carry on one more sample
              const back = id - (n - id), fwd = n + (n - id);
              const inRange = (k, ref) => k >= 0 && k < grid.length && (Math.floor(k / NL) === Math.floor(ref / NL) || (n - id) === NL);
              if (!inRange(back, id) || !inRange(fwd, n) || !level(back, s.y, s.i) || !level(fwd, t.y, t.i)) continue;
              // a stair: the same step again within 0.6 m either way
              let stair = false;
              for (let k = 1; k <= Math.ceil(0.6 / STEP) && !stair; k++) for (const [p0, p1] of [[id - k * (n - id), n - k * (n - id)], [id + k * (n - id), n + k * (n - id)]]) {
                if (p0 < 0 || p1 < 0 || p0 >= grid.length || p1 >= grid.length) continue;
                const qx = (pos[p0 * 2] + pos[p1 * 2]) / 2, qz = (pos[p0 * 2 + 1] + pos[p1 * 2 + 1]) / 2;
                if (grid[p0].some((u) => u.flat && grid[p1].some((w2) => w2.flat && Math.abs(Math.abs(planeY(u.i, qx, qz) - planeY(w2.i, qx, qz)) - dh) < 0.02 && Math.abs(u.y - s.y) > 0.005 && Math.abs(u.y - t.y) > 0.005))) stair = true;
              }
              if (stair) continue;
              const sg2 = ys < yt ? -1 : 1, ux = (pos[n * 2] - pos[id * 2]) * sg2 / STEP, uz = (pos[n * 2 + 1] - pos[id * 2 + 1]) * sg2 / STEP;   // toward the lower side
              edges.push({ x: mx, z: mz, y: Math.max(ys, yt), dh, ux, uz, lo: ys < yt ? s : t, hi: ys < yt ? t : s, d: G.u0 + (a + da / 2) * STEP, lat: G.v0 + (b + db / 2) * STEP });
            }
          }
        }
      }
      // neighbouring edges of about the same step: one issue
      const seen = new Array(edges.length).fill(false);
      for (let e = 0; e < edges.length; e++) {
        if (seen[e]) continue;
        const group = [e]; seen[e] = true;
        for (let g = 0; g < group.length; g++) {
          const A = edges[group[g]];
          for (let f = 0; f < edges.length; f++) if (!seen[f] && Math.hypot(edges[f].x - A.x, edges[f].z - A.z) < STEP * 2.1 && Math.abs(edges[f].y - A.y) < 0.35 && Math.abs(edges[f].dh - A.dh) < 0.03) { seen[f] = true; group.push(f); }
        }
        const E = group.map((k) => edges[k]), dhs = E.map((q) => q.dh).sort((p, q) => p - q), mid = E[Math.floor(E.length / 2)];
        // a curb: the median step 13 cm (the decks' curbs: 15 cm over a roadway laid 2 cm up) or 15 cm, +-7 mm
        const med = dhs[Math.floor(dhs.length / 2)];
        if (CURBS.some((k) => Math.abs(med - k) <= 0.007)) { curbs++; continue; }
        const p = new THREE.Vector3(mid.x, mid.y, mid.z), los = new Set(E.map((q) => TO[q.lo.i])), his = new Set(E.map((q) => TO[q.hi.i]));
        const span = Math.max(...E.map((q) => Math.hypot(q.x - E[0].x, q.z - E[0].z)));
        issues.push({ type: "floor-step", station: G.name, at: where(p), amount: +dhs[Math.floor(dhs.length / 2)].toFixed(3),
          what: `step of ${(dhs[Math.floor(dhs.length / 2)] * 100).toFixed(1)} cm (${(dhs[0] * 100).toFixed(1)}-${(dhs[dhs.length - 1] * 100).toFixed(1)}) between walking surfaces, along ${(span + STEP).toFixed(2)} m (${E.length} samples), ${G.U} ${Math.min(...E.map((q) => q.d)).toFixed(1)}-${Math.max(...E.map((q) => q.d)).toFixed(1)}, ${G.V} ${Math.min(...E.map((q) => q.lat)).toFixed(2)}-${Math.max(...E.map((q) => q.lat)).toFixed(2)}`,
          objects: [`upper: ${[...his].map(describe).join("; ")}`, `lower: ${[...los].map(describe).join("; ")}`],
          cam: cam(p.clone().add(new THREE.Vector3(mid.ux * 2.2 + mid.uz * 0.8, 1.3 - mid.dh, mid.uz * 2.2 - mid.ux * 0.8)), p) });
      }
      // the known joint, for the record: Chicago/Halsted's mezzanine floor against Halsted's sidewalk
    }
    stats.floorColumns = cols; stats.curbsSkipped = curbs; stats.walkableSamples = walkable;
  }
  lap("floors");
  /* ======== 5. flicker: overlapping surfaces of two objects in the same plane (z-fighting) ======== */
  // Two triangles from different objects, parallel, all three corners of one within
  // flickerGap of the other's plane, overlapping by at least flickerMinArea. The depth buffer can't tell which is in
  // front, so they trade places as the camera moves. Not reported: two one-sided faces never seen from the same side,
  // two solids pressed face to face, a solid standing on
  // a surface (a post's foot on a floor), the usual cures (polygon offset, no depth test, a stencil), and two of the same plain color.
  // Signs are left to the signs check (sign-flush). (From the public ChicagoCityscape/scene-linter, 2026-12-08: Steven
  // asked whether flickering could be scanned for)
  // a small picture from any place: for confirming flicker, and for the surfaces check
  const rc = document.createElement("canvas"); rc.width = 320; rc.height = 180; const rx = rc.getContext("2d", { willReadFrequently: true });
  const render = (from, to) => { const c = cam(new THREE.Vector3(...from), new THREE.Vector3(...to)); if (Array.isArray(c)) R.view(...c); else shoot(c.from, c.to); rx.drawImage(document.getElementById("cab"), 0, 0, 320, 180); return rx.getImageData(0, 0, 320, 180); };
  if (want("flicker")) {
    // the pictures for opts.confirmFlicker: view() (daylight, the train hidden), read back small
    const D = new Float64Array(nT), LO = new Float32Array(nT), HI = new Float32Array(nT), PAD = 2 * opts.flickerGap + 0.001;   // each one's plane, and its lowest and highest point
    for (let i = 0; i < nT; i++) { const j = i * 9; D[i] = N[i * 3] * T[j] + N[i * 3 + 1] * T[j + 1] + N[i * 3 + 2] * T[j + 2]; LO[i] = Math.min(T[j + 1], T[j + 4], T[j + 7]); HI[i] = Math.max(T[j + 1], T[j + 4], T[j + 7]) + PAD; }
    // the area where triangles i and k overlap, both projected onto i's plane (convex clipping)
    const overlap = (i, k) => {
      const nx = N[i * 3], ny = N[i * 3 + 1], nz = N[i * 3 + 2], ax = Math.abs(nx), ay = Math.abs(ny), az = Math.abs(nz);
      const [u, w] = ax >= ay && ax >= az ? [1, 2] : ay >= az ? [0, 2] : [0, 1], scale = 1 / Math.max(ax, ay, az);   // drop the dominant axis
      const tri = (t) => { const j = t * 9; let p = [[T[j + u], T[j + w]], [T[j + 3 + u], T[j + 3 + w]], [T[j + 6 + u], T[j + 6 + w]]];
        const a2 = (p[1][0] - p[0][0]) * (p[2][1] - p[0][1]) - (p[2][0] - p[0][0]) * (p[1][1] - p[0][1]); return a2 < 0 ? p.reverse() : p; };
      let poly = tri(k); const clip = tri(i);
      for (let e = 0; e < 3 && poly.length; e++) {
        const [px, py] = clip[e], [qx, qy] = clip[(e + 1) % 3], side = (x, y) => (qx - px) * (y - py) - (qy - py) * (x - px), out = [];
        for (let m = 0; m < poly.length; m++) {
          const A = poly[m], B = poly[(m + 1) % poly.length], sa = side(...A), sb = side(...B);
          if (sa >= 0) out.push(A);
          if ((sa >= 0) !== (sb >= 0)) { const t = sa / (sa - sb); out.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]); }
        }
        poly = out;
      }
      let a = 0; for (let m = 0; m < poly.length; m++) { const A = poly[m], B = poly[(m + 1) % poly.length]; a += A[0] * B[1] - B[0] * A[1]; }
      return Math.abs(a) / 2 * scale;
    };
    // whether two objects' surfaces could visibly fight: not when either is drawn with a polygon offset, without a depth
    // test, or through a stencil (the usual cures), nor when both are the same plain color (a fight nobody can see)
    const matOf = (w) => { const o = owners[w].o; return Array.isArray(o.material) ? o.material[0] : o.material; };
    const cured = (m) => m.polygonOffset || m.depthTest === false || m.stencilWrite || (m.stencilFunc != null && m.stencilFunc !== THREE.AlwaysStencilFunc);
    const fights = (a, b) => { const A = matOf(a), B = matOf(b);
      if (cured(A) || cured(B)) return false;
      return !(A.color && B.color && !A.map && !B.map && !A.vertexColors && !B.vertexColors && A.color.getHex() === B.color.getHex()); };
    // which side of a plane an object's bulk lies on: +1 or -1 (it rests against the plane from that side), 0 (it crosses
    // it, or it's too big or instanced to say), and whether it's thin (a plane or a decal, under 2 cm through)
    const bulkCache = new Map();
    const bulk = (w, n, D) => {
      const { o, inst } = owners[w]; if (inst) return { side: 0, thin: false };
      let bb = bulkCache.get(w); if (!bb) { bb = new THREE.Box3().setFromObject(o); bulkCache.set(w, bb); }
      if (bb.getSize(new THREE.Vector3()).length() > 60) return { side: 0, thin: false };
      let lo = Infinity, hi = -Infinity;
      for (let c = 0; c < 8; c++) { const x = c & 1 ? bb.max.x : bb.min.x, y = c & 2 ? bb.max.y : bb.min.y, z = c & 4 ? bb.max.z : bb.min.z, d = n.x * x + n.y * y + n.z * z - D; lo = Math.min(lo, d); hi = Math.max(hi, d); }
      const g = 2 * opts.flickerGap;
      return { side: lo > -g ? 1 : hi < g ? -1 : 0, thin: hi - lo < 0.02 };
    };
    // hidden: two solids pressed face to face (each one's bulk on its own side), or a solid standing on a surface (its foot
    // faces down, and nobody looks from underneath)
    const hidden = (i, k) => {
      const n = new THREE.Vector3(N[i * 3], N[i * 3 + 1], N[i * 3 + 2]), A = bulk(TO[i], n, D[i]), B = bulk(TO[k], n, D[i]);
      if (A.side && B.side && A.side === -B.side && !A.thin && !B.thin) return true;
      return [A, B].some((X) => X.side && !X.thin && X.side * n.y > 0.7);
    };
    // confirmFlicker: render the spot from the issue's camera and from 1 cm off it, each four ways: as it is, with only
    // the first object, with only the second, and with neither. The overlap is where each object alone shows something
    // other than the background and the two differ. Each of its pixels in the real picture is closer to one object's
    // color or the other's; a stable pair shows (nearly) only one, a fighting pair a mix, in stripes or specks
    const confirmFlicker = (a, b, cm) => {
      const diff = (P, Q, q) => Math.abs(P[q] - Q[q]) + Math.abs(P[q + 1] - Q[q + 1]) + Math.abs(P[q + 2] - Q[q + 2]);
      const look = (from) => {
        const shot = () => render(from.toArray(), to.toArray()).data;
        const va = a.visible, vb = b.visible;
        const full = shot(); b.visible = false; const onlyA = shot(); a.visible = false; const none = shot(); b.visible = vb; const onlyB = shot(); a.visible = va;
        let n = 0, toA = 0;
        for (let q = 0; q < full.length; q += 4) {
          if (diff(onlyA, none, q) < 24 || diff(onlyB, none, q) < 24 || diff(onlyA, onlyB, q) < 24) continue;
          n++; if (diff(full, onlyA, q) < diff(full, onlyB, q)) toA++;
        }
        return { n, mixed: n ? Math.min(toA, n - toA) / n : 0 };
      };
      // (from the issue's own close-up camera and further back along the same line: flicker shows more with distance)
      const [fromP, to] = camPts(cm), dir = fromP.sub(to).normalize(), runs = [];
      for (const dist of opts.confirmDistances) {
        const f = to.clone().addScaledVector(dir, dist);
        runs.push({ dist, ...look(f) }, { dist, ...look(f.clone().add(new THREE.Vector3(0.01, 0.01, 0.01))) });
      }
      const best = runs.filter((r) => r.n >= 20).sort((p, q) => q.mixed - p.mixed)[0] || { n: 0, mixed: 0, dist: null };
      return { pixels: best.n, mixed: +best.mixed.toFixed(3), from: best.dist, flickers: best.n >= 20 && best.mixed >= opts.confirmMix };
    };
    const pairs = new Map(), seen = new Set();
    const test = (i, k) => {
      const dot = N[i * 3] * N[k * 3] + N[i * 3 + 1] * N[k * 3 + 1] + N[i * 3 + 2] * N[k * 3 + 2];
      if (Math.abs(dot) < 0.999) return;
      const q = i * 9, r = k * 9;                             // (their bounds, apart in x or in z?)
      for (let c = 0; c < 3; c += 2) if (Math.min(T[q + c], T[q + c + 3], T[q + c + 6]) > Math.max(T[r + c], T[r + c + 3], T[r + c + 6]) + PAD || Math.min(T[r + c], T[r + c + 3], T[r + c + 6]) > Math.max(T[q + c], T[q + c + 3], T[q + c + 6]) + PAD) return;
      // a one-sided face is seen only from the side it faces: two that are never seen from the same side can't fight
      const seenFrom = (w, sgn) => { const m = matOf(w); return m.side === THREE.DoubleSide ? 3 : (m.side === THREE.BackSide ? -sgn : sgn) > 0 ? 1 : 2; };
      if (!(seenFrom(TO[i], 1) & seenFrom(TO[k], Math.sign(dot)))) return;
      const j = k * 9;
      for (let c = 0; c < 9; c += 3) if (Math.abs(N[i * 3] * T[j + c] + N[i * 3 + 1] * T[j + c + 1] + N[i * 3 + 2] * T[j + c + 2] - D[i]) > opts.flickerGap) return;
      if (!fights(TO[i], TO[k])) return;
      const key = i < k ? i * nT + k : k * nT + i; if (seen.has(key)) return; seen.add(key);
      const a = overlap(i, k); if (a < 1e-6 || hidden(i, k)) return;
      const pk = TO[i] < TO[k] ? `${TO[i]}/${TO[k]}` : `${TO[k]}/${TO[i]}`, cur = pairs.get(pk) || { area: 0, best: 0, i, k };
      cur.area += a; if (a > cur.best) { cur.best = a; cur.i = i; cur.k = k; } pairs.set(pk, cur);
    };
    // the pairs worth testing in a list: sorted by height, each against those that start below its top. The first `small`
    // of the list are the cell's own triangles, the rest big ones (two big ones are left to their 32 m cell)
    const sweep = (list, small) => {
      const S = []; for (let a = 0; a < list.length; a++) if (owners[TO[list[a]]].sign < 0) S.push(a);
      S.sort((a, b) => LO[list[a]] - LO[list[b]] || a - b);
      for (let a = 0; a < S.length; a++) {
        const p = S[a], i = list[p], top = HI[i], own = TO[i];
        for (let b = a + 1; b < S.length; b++) {
          const q = S[b], k = list[q]; if (LO[k] > top) break;
          if (TO[k] === own || (p >= small && q >= small)) continue;
          if (p < q) test(i, k); else test(k, i);
        }
      }
    };
    for (const [key, list] of fine) sweep(list.concat(bigAt(Math.floor(key / 131072) - 65536, key % 131072 - 65536)), list.length);
    for (const list of big.values()) sweep(list, list.length);
    let tried = 0, kept = 0;
    for (const { area, i, k } of pairs.values()) {
      if (area < opts.flickerMinArea) continue;
      const j = i * 9, p = new THREE.Vector3((T[j] + T[j + 3] + T[j + 6]) / 3, (T[j + 1] + T[j + 4] + T[j + 7]) / 3, (T[j + 2] + T[j + 5] + T[j + 8]) / 3);
      const n = new THREE.Vector3(N[i * 3], N[i * 3 + 1], N[i * 3 + 2]), S = { name: placeOf(p) };
      const issue = { type: "flicker", station: S?.name, at: where(p), amount: +area.toFixed(3),
        what: `two objects overlap in the same plane (within ${(opts.flickerGap * 1000).toFixed(0)} mm) over ${area >= 0.1 ? area.toFixed(2) + " m²" : (area * 1e4).toFixed(0) + " cm²"}: they flicker (z-fighting)`,
        objects: [describe(TO[i]), describe(TO[k])], cam: lookAt(p, n) };
      if (render && opts.confirmFlicker) {
        tried++;
        const c = confirmFlicker(owners[TO[i]].o, owners[TO[k]].o, issue.cam);
        issue.confirm = c;
        if (!c.flickers) continue;
        kept++;
        issue.what += `; seen in pictures from ${c.from} m: ${(c.mixed * 100).toFixed(0)}% of the overlap shows the wrong surface`;
      }
      issues.push(issue);
    }
    if (render && opts.confirmFlicker) { stats.flickerTried = tried; stats.flickerConfirmed = kept; }
    stats.flickerPairs = pairs.size;
  }

  lap("flicker");

  /* ======== 4. sky: the cameras near the middle of the sky dome ======== */
  // (the dome follows the camera; left behind, the camera sees its far side from near its edge or outside it, a pale band
  // across the sky: view() left it kilometres off, Steven 2026-12-08. From the public ChicagoCityscape/scene-linter)
  if (want("sky")) {
    // (only the camera view() has just drawn with, and the film's own sky dome: its other cameras sit idle elsewhere)
    const { sky, previewCam } = R.debug, cams = [[previewCam, previewCam.getWorldPosition(new THREE.Vector3())]], domes = [];
    if (sky) { if (!sky.geometry.boundingSphere) sky.geometry.computeBoundingSphere(); domes.push(sky.geometry.boundingSphere.clone().applyMatrix4(sky.matrixWorld)); }
    for (const sp of domes) for (const [o, c] of cams) {
      const off = Math.hypot(c.x - sp.center.x, c.z - sp.center.z);
      if (off <= sp.radius * 0.25) continue;
      issues.push({ type: "sky-off-center", station: null, at: where(c), amount: +off.toFixed(1),
        what: `a camera (${o.type}${o.name ? ` "${o.name}"` : ""}) is ${off.toFixed(0)} m from the middle of the ${sp.radius.toFixed(0)} m sky dome${off > sp.radius ? " (outside it)" : ""}`,
        objects: [], cam: cam(c, c.clone().add(new THREE.Vector3(sp.center.x - c.x, 0, sp.center.z - c.z).setLength(100))) });
    }
    stats.skyDomes = domes.length;
  }
  /* ======== 5. tracks: nothing solid in the train's way, or too close beside it (as in ChicagoCityscape/scene-linter) ======== */
  // Each path (a track, or any way that must stay open) is a line of points at rail height. Along it, two zones: the train's
  // outline (its loading gauge: nothing solid may be inside) and the clearance beside it (nothing solid but what is below
  // clearanceAbove, as a platform is). A mesh's triangles are cut to each zone, so a wall is found however big it is.
  const GAUGES = { "aar-c": [3.25, 4.72], "aar-f": [3.25, 5.18], "aar-h": [3.25, 6.17] };   // m: width, height above the rail
  const checkPaths = (paths, skipObject, name) => {
    const segs = [], grid = new Map(), C = 16, gk = (x, z) => (x + 65536) * 131072 + (z + 65536);
    const PT = (p) => (Array.isArray(p) ? p : [p.x, p.y, p.z, p.lean]);
    const PATHS = paths.map((P, pi) => {
      const g = typeof P.gauge === "object" ? [P.gauge.width, P.gauge.height] : GAUGES[P.gauge || "aar-c"];
      if (!g) throw new Error(`path "${P.name}": no gauge "${P.gauge}" (${Object.keys(GAUGES).join(", ")}, or { width, height })`);
      const Q = { name: P.name || `path ${pi + 1}`, half: g[0] / 2, low: (P.lowWidth ?? g[0]) / 2, top: g[1], bottom: P.bottom ?? 0.25, side: Math.max(P.clearance ?? 2.44, g[0] / 2), above: P.clearanceAbove ?? 1.3, ignore: P.ignore, hits: [] };
      let s = 0; const pts = P.points.map(PT);
      for (let i = 0; i + 1 < pts.length; i++) {
        const [ax, ay, az, al = 0] = pts[i], [bx, by, bz, bl = 0] = pts[i + 1], len = Math.hypot(bx - ax, bz - az); if (len < 1e-6) continue;
        // a canted track's zones lean with it (radians, its right-hand rail up): the box round them grows by as much
        const lean = (al + bl) / 2, grow = Math.abs(Math.sin(lean)), out = Q.side + grow * Q.top, rise = grow * Q.side;
        const x0 = Math.min(ax, bx) - out, x1 = Math.max(ax, bx) + out, z0 = Math.min(az, bz) - out, z1 = Math.max(az, bz) + out, k = segs.length;
        segs.push({ Q, ax, ay, az, ux: (bx - ax) / len, uz: (bz - az) / len, up: (by - ay) / len, len, s0: s, cl: Math.cos(lean), sl: Math.sin(lean), x0, x1, z0, z1, y0: Math.min(ay, by) + Q.bottom - rise, y1: Math.max(ay, by) + Q.top + rise });
        for (let x = Math.floor(x0 / C); x <= Math.floor(x1 / C); x++) for (let z = Math.floor(z0 / C); z <= Math.floor(z1 / C); z++) { const q = gk(x, z); if (!grid.has(q)) grid.set(q, []); grid.get(q).push(k); }
        s += len;
      }
      return Q;
    });
    const seenSeg = new Int32Array(segs.length); let stampS = 0;
    // the segments a box touches
    const segsIn = (x0, y0, z0, x1, y1, z1) => {
      stampS++; const out = [], add = (k) => { if (seenSeg[k] === stampS) return; seenSeg[k] = stampS; const S = segs[k]; if (S.x0 <= x1 && S.x1 >= x0 && S.z0 <= z1 && S.z1 >= z0 && S.y0 <= y1 && S.y1 >= y0) out.push(k); };
      const a = Math.floor(x0 / C), b = Math.floor(x1 / C), c = Math.floor(z0 / C), d = Math.floor(z1 / C);
      if ((b - a + 1) * (d - c + 1) > 400) for (let k = 0; k < segs.length; k++) add(k);
      else for (let x = a; x <= b; x++) for (let z = c; z <= d; z++) for (const k of grid.get(gk(x, z)) || []) add(k);
      return out;
    };
    // a triangle in a segment's own frame (along, across, up from the rail), cut to a zone: the cut piece's points
    const cut = (tri, lo, hi) => {
      let poly = tri;
      for (let ax = 0; ax < 3 && poly.length; ax++) for (const sg of [1, -1]) {
        const lim = sg > 0 ? lo[ax] : -hi[ax], out = [];
        for (let m = 0; m < poly.length; m++) {
          const A = poly[m], B = poly[(m + 1) % poly.length], a = sg * A[ax] - lim, b = sg * B[ax] - lim;
          if (a >= 0) out.push(A);
          if ((a >= 0) !== (b >= 0)) { const t = a / (a - b); out.push([0, 1, 2].map((c) => A[c] + (B[c] - A[c]) * t)); }
        }
        poly = out;
      }
      return poly;
    };
    const bx = new THREE.Box3(), mw = new THREE.Matrix4(), im = new THREE.Matrix4();
    const scan = (o, mat) => {
      bx.copy(o.geometry.boundingBox).applyMatrix4(mat);
      if (!segsIn(bx.min.x, bx.min.y, bx.min.z, bx.max.x, bx.max.y, bx.max.z).length) return;
      const g = o.geometry, P = g.attributes.position, n = P.count, W = new Float64Array(n * 3), v = new THREE.Vector3();
      for (let i = 0; i < n; i++) { v.fromBufferAttribute(P, i).applyMatrix4(mat); W[i * 3] = v.x; W[i * 3 + 1] = v.y; W[i * 3 + 2] = v.z; }
      const I = g.index ? g.index.array : null, all = I ? I.length : n, st = g.drawRange?.start || 0, en = Math.min(all, st + (g.drawRange && isFinite(g.drawRange.count) ? g.drawRange.count : all));
      for (let t = st; t + 2 < en; t += 3) {
        const V3 = [0, 1, 2].map((c) => { const q = (I ? I[t + c] : t + c) * 3; return [W[q], W[q + 1], W[q + 2]]; }), mn = (c) => Math.min(V3[0][c], V3[1][c], V3[2][c]), mx = (c) => Math.max(V3[0][c], V3[1][c], V3[2][c]);
        for (const k of segsIn(mn(0), mn(1), mn(2), mx(0), mx(1), mx(2))) {
          const S = segs[k], Q = S.Q; if (Q.ignore && Q.ignore(o)) continue;
          const L = V3.map(([x, y, z]) => { const dx = x - S.ax, dz = z - S.az, s = dx * S.ux + dz * S.uz; const u = dz * S.ux - dx * S.uz, h = y - S.ay - S.up * s; return [s, u * S.cl + h * S.sl, h * S.cl - u * S.sl]; });
          const zones = [[true, -Q.low, Q.low, Q.bottom, Math.min(Q.above, Q.top)], [true, -Q.half, Q.half, Q.above, Q.top], [false, Q.half, Q.side, Q.above, Q.top], [false, -Q.side, -Q.half, Q.above, Q.top]];
          for (const [inside, l0, l1, b, t1] of zones) {
            const poly = cut(L, [0, l0, b], [S.len, l1, t1]); if (!poly.length) continue;
            const ss = poly.map((p) => p[0]), uu = poly.map((p) => Math.abs(p[1])), a = poly.reduce((q, p) => [q[0] + p[0] / poly.length, q[1] + p[1] / poly.length, q[2] + p[2] / poly.length], [0, 0, 0]), m = [a[0], a[1] * S.cl - a[2] * S.sl, a[2] * S.cl + a[1] * S.sl];
            const crosses = inside && Math.min(...poly.map((p) => p[1])) <= 0 && Math.max(...poly.map((p) => p[1])) >= 0;
            Q.hits.push({ inside, s0: S.s0 + Math.min(...ss), s1: S.s0 + Math.max(...ss), near: crosses ? 0 : Math.min(...uu), o,
              p: [S.ax + S.ux * m[0] - S.uz * m[1], S.ay + S.up * m[0] + m[2], S.az + S.uz * m[0] + S.ux * m[1]], dir: [S.ux, S.uz], rail: S.ay + S.up * m[0] });
          }
        }
      }
    };
    scene.traverseVisible((o) => {
      if (!o.isMesh || !o.layers.isEnabled(0) || !o.geometry?.attributes?.position || skipObject(o)) return;
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      if (o.isInstancedMesh) for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, im); scan(o, mw.multiplyMatrices(o.matrixWorld, im)); }
      else scan(o, o.matrixWorld);
    });
    // hits within 1 m of each other along a path are one obstruction, with everything it is made of
    const found = [];
    for (const Q of PATHS) for (const inside of [true, false]) {
      let cur = null;
      for (const h of Q.hits.filter((q) => q.inside === inside).sort((a, b) => a.s0 - b.s0)) {
        if (!cur || h.s0 > cur.s1 + 1) found.push(cur = { path: Q.name, inside, side: Q.side, s0: h.s0, s1: h.s1, near: h.near, objects: new Set(), p: h.p, dir: h.dir, rail: h.rail });
        if (h.near < cur.near) { cur.near = h.near; cur.p = h.p; cur.dir = h.dir; cur.rail = h.rail; }
        cur.s1 = Math.max(cur.s1, h.s1); cur.objects.add(h.o);
      }
    }
    // (what stands in the train's outline is reported once, not again for the part of it in the clearance beside)
    return found.filter((f) => f.inside || !found.some((q) => q.inside && q.path === f.path && q.s0 <= f.s1 + 1 && q.s1 >= f.s0 - 1)).map((f) => ({ ...f, objects: [...new Set([...f.objects].map(name))],
      type: f.inside ? "track-blocked" : "track-too-close", amount: +(f.inside ? f.s1 - f.s0 : f.near).toFixed(2),
      what: f.inside ? `something solid stands in the train's way on ${f.path}, along ${Math.max(f.s1 - f.s0, 0.01).toFixed(2)} m of it`
        : `something solid is ${f.near.toFixed(2)} m from the middle of ${f.path} (at least ${f.side.toFixed(2)} m is needed), along ${Math.max(f.s1 - f.s0, 0.01).toFixed(2)} m of it`,
      from: [f.p[0] - f.dir[0] * 14 - f.dir[1] * 5, f.rail + 7, f.p[2] - f.dir[1] * 14 + f.dir[0] * 5] }));
  };
  if (want("tracks") && R.debug.paths) {
    const idx = new Map(owners.map((w, i) => [w.o, i])), t1 = performance.now();
    for (const f of checkPaths(R.debug.paths, (o) => isPerson(o) || skipMat(Array.isArray(o.material) ? o.material[0] : o.material), (o) => (idx.has(o) ? describe(idx.get(o)) : o.name || o.type))) {
      const p = new THREE.Vector3(...f.p), place = placeOf(p); if (opts.station && !match({ name: place || "" })) continue;
      issues.push({ type: f.type, station: place, at: where(p), amount: f.amount, what: f.what, objects: f.objects.slice(0, 8), cam: cam(new THREE.Vector3(...f.from), p) });
    }
    stats.tracks = R.debug.paths.length; stats.tracksSeconds = +((performance.now() - t1) / 1000).toFixed(1);
  }
  /* ======== wires: an overhead wire (or any cable) that stops in mid-air, or stops and starts again farther on ======== */
  // Takes every wire apart into straight pieces, and looks at both ends of each: an end is joined when another piece goes on from
  // it, or passes it, within wireJoin. (A second copy of the same piece doesn't count.) A loose end facing another one, within
  // wireGap and roughly in line, is a gap between the two, even when both hang from something. Any other loose end is reported
  // unless something solid is within wireAnchor of it (the pole or wall it's fixed to) or it's one of the ends given as right.
  const checkWires = (wires, ends, skipObject, opt) => {
    const PT = (p) => (Array.isArray(p) ? p : [p.x, p.y, p.z]), segs = [], CELL = 8, grid = new Map();
    const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = (a) => Math.sqrt(dot(a, a));
    const add = (a, b, w) => { const L = len(sub(b, a)); if (!(L > 1e-4)) return; const s = { a, b, L, w, u: sub(b, a).map((v) => v / L) }, i = segs.push(s) - 1;
      for (let k = 0, n = Math.ceil(L / (CELL / 2)), last = null; k <= n; k++) { const q = Math.floor((a[0] + (b[0] - a[0]) * k / n) / CELL) + "," + Math.floor((a[2] + (b[2] - a[2]) * k / n) / CELL); if (q !== last) { if (!grid.has(q)) grid.set(q, []); grid.get(q).push(i); last = q; } } };
    const v = new THREE.Vector3();
    wires.forEach((W, i) => {
      const w = W.name || (W.object && W.object.name) || "wire " + (i + 1), o = W.object;
      if (W.points) W.points.map(PT).forEach((p, k, l) => { if (k) add(l[k - 1], p, w); });
      for (const [a, b] of W.segments || []) add(PT(a), PT(b), w);
      if (o && o.geometry && o.geometry.attributes.position) {
        const P = o.geometry.attributes.position, I = o.geometry.index, n = I ? I.count : P.count, at = (k) => v.fromBufferAttribute(P, I ? I.getX(k) : k).applyMatrix4(o.matrixWorld).toArray();
        if (o.isLineSegments) for (let k = 0; k + 1 < n; k += 2) add(at(k), at(k + 1), w); else for (let k = 0; k + 1 < n + (o.isLineLoop ? 1 : 0); k++) add(at(k), at((k + 1) % n), w);
      }
    });
    const loose = [];
    segs.forEach((s, i) => { for (const [p, out] of [[s.a, s.u.map((q) => -q)], [s.b, s.u]]) {
      let joined = false; const cx = Math.floor(p[0] / CELL), cz = Math.floor(p[2] / CELL);
      for (let x = cx - 1; x <= cx + 1 && !joined; x++) for (let z = cz - 1; z <= cz + 1 && !joined; z++) for (const j of grid.get(x + "," + z) || []) {
        if (j === i) continue; const t = segs[j], k = Math.min(Math.max(dot(sub(p, t.a), t.u), 0), t.L), near = t.a.map((q, c) => q + t.u[c] * k);
        if (len(sub(p, near)) > opt.join) continue;
        // it goes on when some of it lies ahead of this end, or off to a side of it
        if ([t.a, t.b].some((q) => { const r = sub(q, p), f = dot(r, out), L = len(r); return L > opt.join && (f > opt.join || f > -0.9 * L); })) { joined = true; break; }
      }
      if (!joined && !loose.some((q) => len(sub(q.p, p)) < opt.join && dot(q.out, out) > 0.9)) loose.push({ p, out, w: s.w });
    } });
    // (the ones meant to end there are fine)
    const ok = (ends || []).map((e) => (typeof e === "function" ? (p) => e(new THREE.Vector3(...p)) : ((q, r) => (p) => len(sub(p, q)) <= r)(PT(e), (Array.isArray(e) ? e[3] : e.radius) ?? 3)));
    for (let i = loose.length - 1; i >= 0; i--) if (ok.some((f) => f(loose[i].p))) loose.splice(i, 1);
    // each loose end's nearest partner straight ahead, facing back at it
    const pairs = []; loose.forEach((A, i) => loose.forEach((B, j) => { if (j <= i) return; const r = sub(B.p, A.p), L = len(r); if (L > opt.gap || L < 1e-6) return; if (dot(A.out, r) / L > 0.97 && dot(B.out, r) / L < -0.97) pairs.push([L, A, B]); }));
    const used = new Set(), found = []; for (const [L, A, B] of pairs.sort((a, b) => a[0] - b[0])) { if (used.has(A) || used.has(B)) continue; used.add(A); used.add(B); found.push({ type: "wire-gap", p: A.p.map((q, c) => (q + B.p[c]) / 2), amount: L, w: A.w, dir: A.out }); }
    // of the others, those fixed to something are fine
    const rest = loose.filter((q) => !used.has(q)), tri = new THREE.Triangle(), near = new THREE.Vector3(), bx = new THREE.Box3(), im = new THREE.Matrix4(), mw = new THREE.Matrix4();
    const scan = (o, mat) => {
      bx.copy(o.geometry.boundingBox).applyMatrix4(mat).expandByScalar(opt.anchor); const L = rest.filter((q) => !q.held && bx.containsPoint(v.fromArray(q.p))); if (!L.length) return;
      const P = o.geometry.attributes.position, I = o.geometry.index, n = I ? I.count : P.count;
      for (let k = 0; k + 2 < n; k += 3) { [tri.a, tri.b, tri.c].forEach((c, m) => c.fromBufferAttribute(P, I ? I.getX(k + m) : k + m).applyMatrix4(mat)); for (const q of L) if (!q.held && tri.closestPointToPoint(v.fromArray(q.p), near).distanceTo(v) <= opt.anchor) q.held = true; }
    };
    const own = new Set(wires.flatMap((W) => [W.object, W.mesh]).filter(Boolean));   // (a wire drawn as a mesh isn't what holds itself up)
    if (rest.length) scene.traverseVisible((o) => {
      if (!o.isMesh || own.has(o) || !o.layers.isEnabled(0) || !o.geometry?.attributes?.position || skipObject(o)) return; if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      if (o.isInstancedMesh) for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, im); scan(o, mw.multiplyMatrices(o.matrixWorld, im)); } else scan(o, o.matrixWorld);
    });
    for (const q of rest) if (!q.held) found.push({ type: "wire-end", p: q.p, amount: 0, w: q.w, dir: q.out });
    // wires that stop side by side (a contact wire and the messenger above it) are one issue
    const out = []; for (const f of found) { const g = out.find((q) => q.type === f.type && len(sub(q.p, f.p)) < 3); if (g) g.n++; else out.push({ ...f, n: 1 }); }
    return out.map((f) => ({ type: f.type, p: f.p, amount: +f.amount.toFixed(2), objects: [f.w], from: [f.p[0] - f.dir[0] * 22 - f.dir[2] * 5, f.p[1] + 1, f.p[2] - f.dir[2] * 22 + f.dir[0] * 5],
      what: (f.n > 1 ? f.n + " wires" : "a wire") + (f.type === "wire-gap" ? (f.n > 1 ? " stop and start" : " stops and starts") + " again " + f.amount.toFixed(2) + " m farther on" : (f.n > 1 ? " end" : " ends") + " in mid-air") }));
  };
  if (want("wires")) {
    const t1 = performance.now(), list = [...(R.debug.wires || [])];
    scene.traverseVisible((o) => { if (o.isLine && o.userData.wire) list.push({ name: typeof o.userData.wire === "string" ? o.userData.wire : o.name || "wire", object: o }); });
    for (const f of list.length ? checkWires(list, R.debug.wireEnds, (o) => isPerson(o) || skipMat(Array.isArray(o.material) ? o.material[0] : o.material), { join: 0.25, gap: 150, anchor: 0.3 }) : []) {
      const p = new THREE.Vector3(...f.p), place = placeOf(p); if (opts.station && !match({ name: place || "" })) continue;
      issues.push({ type: f.type, station: place, at: where(p), amount: f.amount, what: f.what, objects: f.objects, cam: cam(new THREE.Vector3(...f.from), p) });
    }
    stats.wires = list.length; stats.wiresSeconds = +((performance.now() - t1) / 1000).toFixed(1);
  }
  /* ======== surfaces: the color of a track's bed, or of a road, that changes all at once along the way ======== */
  // Looks straight down on each way at points across it every half metre and takes the color of the highest surface near the
  // way's own height: material color x vertex colors x instance color x texture. (Colors a custom shader adds aren't seen, nor
  // is the light.) The average of the surfaceWindow before a place is compared with the one after it, in CIE Lab. A change
  // that goes back to the same color within surfacePatch (a grade crossing, a short bridge) isn't reported.
  const checkSurfaces = (tracks, roads, skipObject, name, opt) => {
    const PT = (p) => (Array.isArray(p) ? p : [p.x, p.y, p.z]), STEP = 0.5;
    const ways = tracks.map((P, i) => ({ kind: "track bed", name: P.name || `path ${i + 1}`, pts: P.points.map(PT), half: P.surfaceHalf ?? 1.5, up: 0.12, down: 0.9, ignore: P.ignore }));
    // roads that meet end to end, nearly straight on, are one way: the color often changes where two pieces join
    let R = roads.map((P, i) => ({ kind: "roadway", name: P.name || `road ${i + 1}`, pts: P.points.map(PT), half: Math.max(0.5, (P.width ?? 7) / 2 - 0.6), up: 0.3, down: 0.5, ignore: P.ignore })).filter((w) => w.pts.length > 1);
    const ends = new Map(), ek = (p) => Math.round(p[0] * 2) + "," + Math.round(p[2] * 2), dirAt = (w, end) => { const q = w.pts, n = q.length, [a, b] = end ? [q[n - 1], q[n - 2]] : [q[0], q[1]], l = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1; return [(b[0] - a[0]) / l, (b[2] - a[2]) / l]; };   // (into the road)
    R.forEach((w, i) => { for (const e of [0, 1]) { const k = ek(e ? w.pts[w.pts.length - 1] : w.pts[0]); if (!ends.has(k)) ends.set(k, []); ends.get(k).push([i, e]); } });
    const mate = new Map();
    for (const list of ends.values()) {
      const pairs = [];
      for (let a = 0; a < list.length; a++) for (let b = a + 1; b < list.length; b++) { if (list[a][0] === list[b][0]) continue; const u = dirAt(R[list[a][0]], list[a][1]), v = dirAt(R[list[b][0]], list[b][1]), c = u[0] * v[0] + u[1] * v[1]; if (c < -0.85) pairs.push([c, list[a].join(), list[b].join()]); }
      for (const [, a, b] of pairs.sort((p, q) => p[0] - q[0])) if (!mate.has(a) && !mate.has(b)) { mate.set(a, b); mate.set(b, a); }
    }
    const used = new Set();
    const chain = (i, e) => {                                    // from road i's end e, on through its mates
      const pts = [], names = [], half = [];
      for (let k = i, end = e; !used.has(k);) { used.add(k); const q = end ? [...R[k].pts].reverse() : R[k].pts; pts.push(...(pts.length ? q.slice(1) : q)); if (!names.includes(R[k].name)) names.push(R[k].name); half.push(R[k].half); const m = mate.get(k + "," + (1 - end)); if (!m) break; [k, end] = m.split(",").map(Number); }
      ways.push({ ...R[i], pts, name: names.slice(0, 3).join(", "), half: Math.min(...half) });
    };
    for (let i = 0; i < R.length; i++) for (const e of [0, 1]) if (!used.has(i) && !mate.has(i + "," + e)) chain(i, e);
    for (let i = 0; i < R.length; i++) if (!used.has(i)) chain(i, 0);   // (loops)
    // the points looked at, in 4 m cells
    const X = [], Y = [], Z = [], UP = [], DN = [], cells = new Map(), C = 4, gk = (x, z) => (x + 65536) * 131072 + (z + 65536);
    for (const w of ways) {
      w.rows = []; let s = 0, next = 0; const across = Math.max(5, Math.min(17, Math.round(w.half * 2 / 0.2) + 1)); w.across = across; w.first = X.length;
      for (let i = 0; i + 1 < w.pts.length; i++) {
        const [ax, ay, az] = w.pts[i], [bx, by, bz] = w.pts[i + 1], len = Math.hypot(bx - ax, bz - az); if (len < 1e-6) continue; const ux = (bx - ax) / len, uz = (bz - az) / len;
        for (; next < s + len; next += STEP) {
          const t = next - s; w.rows.push({ s: next, p: [ax + ux * t, ay + (by - ay) * t / len, az + uz * t], dir: [ux, uz] });
          for (let k = 0; k < across; k++) {
            const o = -w.half + 2 * w.half * k / (across - 1), j = t + ((k * 0.618 + w.rows.length * 0.3819) % 1 - 0.5) * STEP;   // (off the grid a little, so evenly spaced ties are neither all hit nor all missed)
            const x = ax + ux * j - uz * o, z = az + uz * j + ux * o, q = gk(Math.floor(x / C), Math.floor(z / C)), n = X.length;
            X.push(x); Y.push(ay + (by - ay) * t / len); Z.push(z); UP.push(w.up); DN.push(w.down); if (!cells.has(q)) cells.set(q, []); cells.get(q).push(n);
          }
        }
        s += len;
      }
      w.len = s;
    }
    const n = X.length, top = new Float64Array(n).fill(-Infinity), col = new Float32Array(n * 3), own = new Int32Array(n).fill(-1), mats = new Int32Array(n).fill(-1), objs = [], matId = new Map();
    const wayOf = new Int32Array(n); ways.forEach((w, i) => wayOf.fill(i, w.first, w.first + w.rows.length * w.across));
    // a texture's color at (u, v), read once at up to 64 x 64 (null: can't be read, or none)
    const maps = new Map(), lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    const pixels = (map) => {
      if (maps.has(map)) return maps.get(map); let out = null;
      try {
        const im = map.image; let W = im?.width, H = im?.height, d = im?.data;
        if (!d && im && typeof document !== "undefined") { const c = document.createElement("canvas"); c.width = Math.min(64, W); c.height = Math.min(64, H); const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(im, 0, 0, c.width, c.height); W = c.width; H = c.height; d = g.getImageData(0, 0, W, H).data; }
        if (d && d.length >= W * H * 4) out = { W, H, d, flip: map.flipY !== false && !im.data, srgb: map.colorSpace === "srgb" };
      } catch { /* (an image from another site) */ }
      maps.set(map, out); return out;
    };
    const texel = (map, u, v) => {
      const P = pixels(map); if (!P) return [1, 1, 1];
      if (map.matrixAutoUpdate) map.updateMatrix(); const e = map.matrix.elements, a = e[0] * u + e[3] * v + e[6], b = e[1] * u + e[4] * v + e[7], f = (t) => t - Math.floor(t);
      const x = Math.min(P.W - 1, Math.floor(f(a) * P.W)), y0 = Math.min(P.H - 1, Math.floor(f(b) * P.H)), y = P.flip ? P.H - 1 - y0 : y0, i = (y * P.W + x) * 4;
      return [0, 1, 2].map((k) => (P.srgb ? lin(P.d[i + k] / 255) : P.d[i + k] / 255));
    };
    const bb = new THREE.Box3(), mw = new THREE.Matrix4(), im = new THREE.Matrix4(), v = new THREE.Vector3(), ic = new THREE.Color();
    const inCells = (x0, z0, x1, z1, f) => {
      const a = Math.floor(x0 / C), b = Math.floor(x1 / C), c = Math.floor(z0 / C), d = Math.floor(z1 / C);
      if ((b - a + 1) * (d - c + 1) > cells.size) { for (const l of cells.values()) if (f(l)) return true; }
      else for (let x = a; x <= b; x++) for (let z = c; z <= d; z++) { const l = cells.get(gk(x, z)); if (l && f(l)) return true; }
      return false;
    };
    const scan = (o, mat, tint) => {
      bb.copy(o.geometry.boundingBox).applyMatrix4(mat);
      if (!inCells(bb.min.x, bb.min.z, bb.max.x, bb.max.z, (l) => l.some((i) => Y[i] + UP[i] >= bb.min.y && Y[i] - DN[i] <= bb.max.y))) return;
      const g = o.geometry, P = g.attributes.position, K = g.attributes.color, U = g.attributes.uv, m = P.count, W = new Float64Array(m * 3), id = objs.length; objs.push(o);
      for (let i = 0; i < m; i++) { v.fromBufferAttribute(P, i).applyMatrix4(mat); W[i * 3] = v.x; W[i * 3 + 1] = v.y; W[i * 3 + 2] = v.z; }
      const I = g.index ? g.index.array : null, all = I ? I.length : m, st = g.drawRange?.start || 0, en = Math.min(all, st + (g.drawRange && isFinite(g.drawRange.count) ? g.drawRange.count : all));
      const matAt = (t) => { if (!Array.isArray(o.material)) return o.material; const G = g.groups.find((q) => t >= q.start && t < q.start + q.count); return o.material[G ? G.materialIndex : 0]; };
      for (let t = st; t + 2 < en; t += 3) {
        const a = I ? I[t] : t, b = I ? I[t + 1] : t + 1, c = I ? I[t + 2] : t + 2, ax = W[a * 3], ay = W[a * 3 + 1], az = W[a * 3 + 2], bx = W[b * 3], by = W[b * 3 + 1], bz = W[b * 3 + 2], cx = W[c * 3], cy = W[c * 3 + 1], cz = W[c * 3 + 2];
        const det = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if (Math.abs(det) < 1e-9) continue;   // (upright: nothing to see from above)
        const y0 = Math.min(ay, by, cy), y1 = Math.max(ay, by, cy); let mt = null;
        inCells(Math.min(ax, bx, cx), Math.min(az, bz, cz), Math.max(ax, bx, cx), Math.max(az, bz, cz), (l) => {
          for (const i of l) {
            if (Y[i] + UP[i] < y0 || Y[i] - DN[i] > y1 || top[i] >= y1) continue;
            const p = ((bz - cz) * (X[i] - cx) + (cx - bx) * (Z[i] - cz)) / det, q = ((cz - az) * (X[i] - cx) + (ax - cx) * (Z[i] - cz)) / det, r = 1 - p - q; if (p < -1e-6 || q < -1e-6 || r < -1e-6) continue;
            const y = p * ay + q * by + r * cy; if (y <= top[i] || y > Y[i] + UP[i] || y < Y[i] - DN[i]) continue;
            const wy = ways[wayOf[i]]; if (wy.ignore && wy.ignore(o)) continue;
            mt ||= matAt(t); if (!mt || !mt.color || mt.visible === false || (mt.transparent && mt.opacity < 0.9)) return true;
            const e = mt.userData?.lintColor ? new THREE.Color(mt.userData.lintColor) : mt.color, rgb = [e.r, e.g, e.b];
            if (tint) { rgb[0] *= tint.r; rgb[1] *= tint.g; rgb[2] *= tint.b; }
            if (mt.vertexColors && K) { rgb[0] *= p * K.getX(a) + q * K.getX(b) + r * K.getX(c); rgb[1] *= p * K.getY(a) + q * K.getY(b) + r * K.getY(c); rgb[2] *= p * K.getZ(a) + q * K.getZ(b) + r * K.getZ(c); }
            if (mt.map && U) { const x = texel(mt.map, p * U.getX(a) + q * U.getX(b) + r * U.getX(c), p * U.getY(a) + q * U.getY(b) + r * U.getY(c)); for (let k = 0; k < 3; k++) rgb[k] *= x[k]; }
            top[i] = y; own[i] = id; if (!matId.has(mt)) matId.set(mt, matId.size); mats[i] = matId.get(mt); col.set(rgb, i * 3);
          }
          return false;
        });
      }
    };
    scene.traverseVisible((o) => {
      if (!o.isMesh || !o.layers.isEnabled(0) || !o.geometry?.attributes?.position || skipObject(o)) return;
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      if (o.isInstancedMesh) for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, im); if (o.instanceColor) o.getColorAt(i, ic); scan(o, mw.multiplyMatrices(o.matrixWorld, im), o.instanceColor ? ic : null); }
      else scan(o, o.matrixWorld, null);
    });
    const lab = ([r, g, b]) => { const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116), x = f((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.9505), y = f(0.2126 * r + 0.7152 * g + 0.0722 * b), z = f((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.089); return [116 * y - 16, 500 * (x - y), 200 * (y - z)]; };
    const hex = (c) => "#" + new THREE.Color(...c).getHexString(), dE = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
    const found = [], seams = [];
    for (const w of ways) {
      const nr = w.rows.length, WIN = Math.round(opt.window / STEP), PATCH = Math.round(opt.patch / STEP);
      // each stretch's color: a track's is the average, ties and all; a road's is the median, so lane lines don't count
      const cum = new Float64Array((nr + 1) * 4);
      for (let i = 0; i < nr; i++) { const a = [0, 0, 0, 0]; for (let k = 0; k < w.across; k++) { const j = w.first + i * w.across + k; if (own[j] < 0) continue; for (let c = 0; c < 3; c++) a[c] += col[j * 3 + c]; a[3]++; } for (let c = 0; c < 4; c++) cum[(i + 1) * 4 + c] = cum[i * 4 + c] + a[c]; }
      const mean = (a, b) => { a = Math.max(0, a); b = Math.min(nr, b); const k = b > a ? cum[b * 4 + 3] - cum[a * 4 + 3] : 0; if (k < 0.75 * WIN * w.across) return null; return [0, 1, 2].map((c) => (cum[b * 4 + c] - cum[a * 4 + c]) / k); };
      const median = (a, b) => { const m = [[], [], []]; for (let i = Math.max(0, a); i < Math.min(nr, b); i++) for (let k = 0; k < w.across; k++) { const j = w.first + i * w.across + k; if (own[j] >= 0) for (let c = 0; c < 3; c++) m[c].push(col[j * 3 + c]); } if (m[0].length < 0.75 * WIN * w.across) return null; return m.map((q) => q.sort((x, y) => x - y)[q.length >> 1]); };
      const tone = w.kind === "roadway" ? median : mean, G = 2, memo = new Map();
      const at = (a, b) => { const k = a * 1e6 + b; if (!memo.has(k)) { const c = tone(a, b); memo.set(k, c && { c, lab: lab(c) }); } return memo.get(k); };
      const jump = new Float64Array(nr);
      for (let i = 4; i < nr - 4; i++) {
        if (w.kind === "roadway") { const a = mean(i - G - WIN, i - G), b = mean(i + G, i + G + WIN); if (!a || !b || dE(lab(a), lab(b)) < opt.min * 0.6) continue; }   // (the quick look first)
        const A = at(i - G - WIN, i - G), B = at(i + G, i + G + WIN);
        if (A && B && !(w.kind === "roadway" && (A.lab[1] < -6 || B.lab[1] < -6))) jump[i] = dE(A.lab, B.lab);   // (green: grass, over a road that isn't drawn there)
      }
      for (let i = 4; i < nr - 4; i++) {
        if (jump[i] < opt.min) continue; let best = i, e = i; for (; e < nr && jump[e] >= opt.min; e++) if (jump[e] > jump[best]) best = e;
        { let a = best, b = best; while (a > i && jump[a - 1] > jump[best] - 0.5) a--; while (b < e - 1 && jump[b + 1] > jump[best] - 0.5) b++; best = (a + b) >> 1; }   // (the middle of the change)
        const A = at(best - G - WIN, best - G), B = at(best + G, best + G + WIN); i = e;
        const back = (C, from, sign) => { for (let k = 6; k <= PATCH; k += 2) { const a = sign > 0 ? from + k : from - k - WIN, q = at(a, a + WIN); if (q && dE(q.lab, C.lab) < opt.min / 2) return true; } return false; };
        if (back(A, best, 1) || back(B, best, -1)) continue;
        const what = (a, b) => { const m = new Map(); for (let j = w.first + Math.max(0, a) * w.across; j < w.first + Math.min(nr, b) * w.across; j++) if (own[j] >= 0) m.set(own[j], (m.get(own[j]) || 0) + 1); return [...m].sort((p, q) => q[1] - p[1]).slice(0, 2).map(([k]) => name(objs[k])); };
        const r = w.rows[best]; found.push({ way: w, r, d: jump[best], a: hex(A.c), b: hex(B.c), wa: what(best - G - WIN, best - G), wb: what(best + G, best + G + WIN) });
      }
    }
    // where what the way is made of changes, whatever its colors: a bed painted flat beside one with real ties can average the
    // same from above and still look nothing alike. Pictures decide, if there is a render(): from 12 m back and 5 m up, three
    // before the place and three after it, each looking at the middle of the way (the middle one of the three, so that one
    // tree's shadow doesn't count); and the middle of the tracks there, up to five.
    if (opt.render) {
      const SH = Math.round(8 / STEP);
      for (const w of ways) {
        if (w.kind === "roadway") continue;                      // (a road's lane lines, crossings and shadows make pictures of it differ anyway)
        const nr = w.rows.length, share = (a, b) => { const m = new Map(); let c = 0; for (let j = w.first + a * w.across; j < w.first + b * w.across; j++) if (own[j] >= 0) { m.set(mats[j], (m.get(mats[j]) || 0) + 1); c++; } return c < 0.5 * (b - a) * w.across ? null : new Map([...m].map(([k, q]) => [k, q / c])); };
        const unlike = (A, B) => { if (!A || !B) return 0; let d = 0; for (const k of new Set([...A.keys(), ...B.keys()])) d += Math.abs((A.get(k) || 0) - (B.get(k) || 0)); return d / 2; }, apart = (i) => unlike(share(i - SH, i), share(i, i + SH));
        // (made of the same again within surfacePatch: a grade crossing, or a street over the tracks)
        const returns = (i) => { const A = share(i - SH, i), B = share(i, i + SH); for (let k = 4; k <= opt.patch / STEP; k += 2) { const a = i + k + SH <= nr ? share(i + k, i + k + SH) : null, b = i - k - SH >= 0 ? share(i - k - SH, i - k) : null; if (a && unlike(A, a) < 0.45 || b && unlike(B, b) < 0.45) return true; } return false; };
        const mine = []; for (let i = SH + 1, hot = null; i < nr - SH; i += 2) { const d = apart(i); if (d > 0.5) { if (!hot || d > hot.d) { if (!hot) mine.push(hot = { way: w }); Object.assign(hot, { d, i, r: w.rows[i] }); } } else hot = null; }
        seams.push(...mine.filter((q) => !returns(q.i)));
      }
      const spots = [];
      for (const q of seams) { const g = spots.find((l) => l[0].way.kind === q.way.kind && Math.hypot(l[0].r.p[0] - q.r.p[0], l[0].r.p[2] - q.r.p[2]) < 25); if (g) g.push(q); else spots.push([q]); }
      opt.stats.surfaceSeams = spots.length;
      const look = (w, i) => {                                   // the average color in the picture's middle
        const r = w.rows[i]; if (!r) return null; const [x, y, z] = r.p, [ux, uz] = r.dir, im = opt.render([x - ux * 12, y + 5, z - uz * 12], [x, y, z]); if (!im) return null;
        const c = [0, 0, 0], hw = Math.max(3, Math.round(im.width * 0.045)), hh = Math.max(3, Math.round(im.height * 0.08)); let m = 0;
        for (let a = (im.width >> 1) - hw; a <= (im.width >> 1) + hw; a++) for (let b = (im.height >> 1) - hh; b <= (im.height >> 1) + hh; b++) { const k = (b * im.width + a) * 4; for (let q = 0; q < 3; q++) c[q] += lin(im.data[k + q] / 255); m++; }
        const v = c.map((q) => q / m); return { c: v, lab: lab(v) };
      };
      const mid3 = (l) => { const q = l.filter(Boolean).sort((a, b) => a.lab[0] - b.lab[0]); return q.length ? q[q.length >> 1] : null; };
      for (const g of spots) {
        const seen = new Set(), tries = [];
        for (const q of g) {
          if (seen.has(q.way) || tries.length >= 5) continue; seen.add(q.way); const m = (v) => Math.round(v / STEP);
          const A = mid3([-8, -14, -20].map((v) => look(q.way, q.i + m(v)))), B = mid3([8, 14, 20].map((v) => look(q.way, q.i + m(v)))); if (!A || !B) continue;
          tries.push({ ...q, d: dE(A.lab, B.lab), A, B });
        }
        tries.sort((a, b) => a.d - b.d); const t = tries[tries.length >> 1]; if (!t || t.d < opt.min) continue;
        const what = (a, b) => { const m = new Map(); for (let j = t.way.first + a * t.way.across; j < t.way.first + b * t.way.across; j++) if (own[j] >= 0) m.set(own[j], (m.get(own[j]) || 0) + 1); return [...m].sort((p, q) => q[1] - p[1]).slice(0, 2).map(([k]) => name(objs[k])); };
        for (const q of tries.filter((x) => x.d >= opt.min).reverse()) found.push({ way: q.way, r: q.r, d: q.d, a: hex(q.A.c), b: hex(q.B.c), wa: what(t.i - SH, t.i), wb: what(t.i, t.i + SH), seen: true });
      }
    }
    // the same change on several tracks side by side is one
    const groups = [];
    for (const f of found.sort((a, b) => b.d - a.d)) { const g = groups.find((q) => q[0].way.kind === f.way.kind && Math.hypot(q[0].r.p[0] - f.r.p[0], q[0].r.p[2] - f.r.p[2]) < 25); if (g) g.push(f); else groups.push([f]); }
    return groups.map((g) => { const f = g[0], [x, y, z] = f.r.p, [ux, uz] = f.r.dir, also = [...new Set(g.slice(1).map((q) => q.way.name))].filter((q) => q !== f.way.name);
      return { type: f.way.kind === "roadway" ? "road-color" : "track-color", p: f.r.p, amount: +f.d.toFixed(1), what: `${f.way.name}: the ${f.way.kind} changes color all at once, from ${f.a} to ${f.b}${f.seen ? " in pictures from a low angle" : ""} (a difference of ${f.d.toFixed(0)}; ${opt.min} or more is reported)${also.length ? "; also " + also.slice(0, 4).join(", ") + (also.length > 4 ? ` and ${also.length - 4} more` : "") : ""}`,
        objects: [...f.wa.map((q) => "before: " + q), ...f.wb.map((q) => "after: " + q)], from: [x - ux * 26, y + 13, z - uz * 26] }; });
  };
  if (want("surfaces") && R.debug.paths) {
    const idx = new Map(owners.map((w, i) => [w.o, i])), t1 = performance.now(), near = new Set();
    // (the streets within about 80 m of a track; the others are too far off to see, and there are thousands)
    for (const P of R.debug.paths) for (const [x, , z] of P.points) for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) near.add((Math.floor(x / 60) + a) + "," + (Math.floor(z / 60) + b));
    const roads = (R.debug.roads || []).filter((r) => r.points.some(([x, , z]) => near.has(Math.floor(x / 60) + "," + Math.floor(z / 60))))
      // (not the ground, which is cut away by a stencil where a street dips under the line, nor the tracks' gravel laid over a street)
      .map((r) => ({ ...r, ignore: (o) => [0x8d928c, 0xb0aaa0].includes((Array.isArray(o.material) ? o.material[0] : o.material).color?.getHex()) }));
    for (const f of checkSurfaces(R.debug.paths, roads, (o) => isPerson(o) || skipMat(Array.isArray(o.material) ? o.material[0] : o.material), (o) => (idx.has(o) ? describe(idx.get(o)) : o.name || o.type), { min: opts.surfaceDiff, window: 10, patch: opts.surfacePatch, render, stats })) {
      const p = new THREE.Vector3(...f.p), place = placeOf(p); if (opts.station && !match({ name: place || "" })) continue;
      issues.push({ type: f.type, station: place, at: where(p), amount: f.amount, what: f.what, objects: f.objects, cam: cam(new THREE.Vector3(...f.from), p) });
    }
    stats.roads = roads.length; stats.surfacesSeconds = +((performance.now() - t1) / 1000).toFixed(1);
  }
  stats.checkSeconds = +((performance.now() - t0) / 1000).toFixed(1);
  return { issues, stats };
}
