#!/usr/bin/env node
/*
 * Save still frames of the film as PNGs, drawn the same way tools/direct-render.mjs draws them (Chrome on the GPU),
 * which is far quicker than HyperFrames' snapshot.
 *
 *   node tools/stills.mjs <out-dir> 12.5 150 186 ...
 *   node tools/stills.mjs <out-dir> p8@7          preview view 8 (see preview() in assets/cab-ride.js) of stop 7
 *   node tools/stills.mjs <out-dir> b0@3.5 b1@3.5
 *                                                the view from the platform at its own second 3.5 (0 to 9.8): riders getting off and on at
 *                                                Union Station (b0) or 59th (b1); see assets/platform-view.js. Not in the film
 *   PARAMS="nocards&nominimap" node tools/stills.mjs ...   with index.html's options (web, nocards, nominimap, nocaptions, hq, draft, blur=old)
 *
 * Loading the film takes 35-40 s. To pay that once, keep it loaded in another terminal or a background task:
 *
 *   node tools/stills.mjs --serve [minutes]       stays until --stop, or after that long unused (default 30)
 *   node tools/stills.mjs --stop
 *
 * While it runs, the commands above use it by themselves. It loads the film again when a file the film uses has changed,
 * or when PARAMS differ from the last call's, so a still is never out of date. It holds a few GB: stop it before a render.
 *
 * Loading the film also saves its camera at every half second (4 s more, only when assets/cab-ride.js has changed since), so
 * tools/model-views.mjs can draw one model from the film's camera (film:<seconds>) without loading the film. To save them alone:
 *
 *   node tools/stills.mjs --cameras
 */
import crypto from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";   // (CHROME / CHROME_ARGS: as tools/direct-render.mjs, for a Linux droplet)
const STATE = path.join(ROOT, "tools/.cache/stills-server.json");     // where a running --serve listens
const CAMERAS = path.join(ROOT, "tools/.cache/film-cameras.json");    // the film's cameras, for tools/model-views.mjs
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg" };

/* ---- where the film's camera is at every half second, taken from what it hands the renderer; nothing is drawn ---- */
async function saveCameras(page) {
  const film = crypto.createHash("sha256").update(fs.readFileSync(path.join(ROOT, "assets/cab-ride.js"))).digest("hex").slice(0, 16);
  try { if (JSON.parse(fs.readFileSync(CAMERAS, "utf8")).film === film) return; } catch { /* none saved yet */ }
  const got = await page.evaluate(() => {
    const ride = window.__cabRide, { renderer, scene, origin } = ride.debug, draw = renderer.render, at = {};
    let cam = null;
    renderer.render = (s, c) => { if (s === scene && c.isPerspectiveCamera) { c.updateMatrixWorld(); cam = { m: c.matrixWorld.toArray().map((v) => +v.toFixed(5)), fov: c.fov, aspect: c.aspect, near: c.near, far: c.far }; } };
    try { for (let t = 0; t < ride.duration; t += 0.5) { cam = null; ride.render(t); if (cam) at[t] = cam; } } finally { renderer.render = draw; }
    return { origin, at };
  });
  fs.mkdirSync(path.dirname(CAMERAS), { recursive: true });
  fs.writeFileSync(CAMERAS, JSON.stringify({ film, ...got }));
}

/* ---- the film in a browser: draw(params, what) gives a PNG (base64), or for info:key,key the values ---- */
async function openFilm() {
  const used = new Map();                                          // the files the loaded film came from, and when each was last changed
  const stamp = (f) => { try { return fs.statSync(f).mtimeMs; } catch { return 0; } };
  const server = http.createServer((req, res) => {
    const file = path.join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname));
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.statusCode = 404; return res.end(); }
    used.set(file, stamp(file));
    res.setHeader("Content-Type", TYPES[path.extname(file)] || "application/octet-stream");
    res.setHeader("Cache-Control", "no-store");
    fs.createReadStream(file).pipe(res);
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, protocolTimeout: 0, args: (process.env.CHROME_ARGS || "--ignore-gpu-blocklist --use-angle=metal").split(" ").filter(Boolean) });
  let page = null, loaded = null, errors = [];
  const load = async (params) => {
    await page?.close().catch(() => {});                           // (it may have crashed)
    used.clear(); loaded = null; errors = [];
    page = await browser.newPage();
    page.on("pageerror", (e) => { errors.push(e.message); console.error("page error:", e.message); });
    await page.goto(`http://127.0.0.1:${server.address().port}/index.html${params ? "?" + params : ""}`, { waitUntil: "load", timeout: 180000 });
    await page.waitForFunction(() => !!window.__cabRide, { timeout: 180000 }).catch((e) => { throw new Error(errors[0] ? `the film didn't load: ${errors[0]}` : e.message); });
    if (/^((size=\d+x\d+|nocards|nominimap|nocaptions)(&|$))*$/.test(params)) await saveCameras(page).catch((e) => console.error("the film's cameras weren't saved:", e.message));
    loaded = params;
    page.on("error", () => { loaded = null; });                    // the page crashed: load it again for the next picture
  };
  const draw = async (params, what) => {
    if (loaded !== params || [...used].some(([f, at]) => stamp(f) !== at)) await load(params);
    if (what.startsWith("info:")) {                                // info:key,key
      const keys = what.slice(5).split(","), got = await page.evaluate((keys) => Object.fromEntries(keys.map((k) => [k, window.__cabRide.info[k]])), keys);
      const missing = keys.filter((k) => got[k] === undefined);    // (JSON.stringify would leave them out without a word)
      if (missing.length) throw new Error(`info: no ${missing.join(", ")} in the film's info (assets/cab-ride.js)`);
      return { info: got };
    }
    const data = await page.evaluate((t) => {
      const m = /^p(\d+)@(\d+)$/.exec(t);
      const v = /^v(.+)$/.exec(t);
      const b = /^b(\d)@([\d.]+)$/.exec(t);
      if (m) window.__cabRide.preview(+m[1], +m[2]); else if (b) window.__cabRide.platform(+b[1], +b[2]); else if (v) window.__cabRide.view(...v[1].split(",").map(Number)); else window.__cabRide.render(+t);
      return document.getElementById("cab").toDataURL("image/png");
    }, what);
    return { png: data.split(",")[1] };
  };
  return { draw, load, browser, close: async () => { await browser.close(); server.close(); } };
}

const args = process.argv.slice(2), params = process.env.PARAMS || "";
const ask = (s, body) => new Promise((resolve, reject) => {          // (node:http, not fetch, which gives up on a slow load)
  const req = http.request({ host: "127.0.0.1", port: s.port, method: "POST", headers: { "x-stills": s.key } }, (res) => {
    const got = []; res.on("data", (c) => got.push(c)); res.on("error", reject);
    res.on("end", () => { try { resolve(JSON.parse(Buffer.concat(got).toString())); } catch { reject(new Error("the stills server stopped part way")); } });
  });
  req.on("error", reject); req.end(JSON.stringify(body));
});
const running = async () => {                                       // the server, if one answers (one that crashed leaves its STATE behind)
  try { const s = JSON.parse(fs.readFileSync(STATE, "utf8")); return (await ask(s, { ping: true })).here ? s : null; } catch { return null; }
};

if (args[0] === "--cameras") {
  const film = await openFilm();
  try { await film.load(""); console.log(CAMERAS); } finally { await film.close(); }
} else if (args[0] === "--stop") {
  const s = await running();
  if (s) { await ask(s, { stop: true }); console.log("stopped"); } else console.log("no stills server is running");
} else if (args[0] === "--serve") {
  if (await running()) { console.error("a stills server is already running (--stop ends it)"); process.exit(1); }
  const minutes = +(args[1] ?? 30); if (!(minutes > 0)) { console.error("--serve takes a number of minutes"); process.exit(1); }
  const key = Math.random().toString(36).slice(2), film = await openFilm();
  let line = Promise.resolve(), timer = null, ended = false;
  const end = async () => { if (ended) return; ended = true; fs.rmSync(STATE, { force: true }); await film.close(); process.exit(0); };
  const idle = () => { clearTimeout(timer); timer = setTimeout(() => { console.log(`unused for ${minutes} min: stopping`); end(); }, minutes * 60000); };
  const door = http.createServer((req, res) => {
    if (req.headers["x-stills"] !== key) { res.statusCode = 403; return res.end(); }   // (so a web page open in a browser can't use it)
    const got = []; req.on("data", (c) => got.push(c));
    req.on("end", () => {
      const q = JSON.parse(Buffer.concat(got).toString());
      if (q.ping) return res.end('{"here":true}');
      if (q.stop) { res.end("{}"); res.on("close", end); return; }
      clearTimeout(timer);
      line = line.then(async () => {                                 // one picture at a time
        let out; try { out = await film.draw(q.params, q.what); } catch (e) { out = { error: e.message }; }
        res.end(JSON.stringify(out)); idle();
      });
    });
  });
  await new Promise((r) => door.listen(0, "127.0.0.1", r));
  for (const sig of ["SIGINT", "SIGTERM", "SIGHUP"]) process.on(sig, end);
  film.browser.on("disconnected", () => { if (!ended) { console.error("Chrome stopped"); end(); } });
  await film.load(params).catch((e) => console.error(e.message, "(it tries again at the next call)"));
  fs.mkdirSync(path.dirname(STATE), { recursive: true });
  fs.writeFileSync(STATE, JSON.stringify({ pid: process.pid, port: door.address().port, key }), { mode: 0o600 });
  console.log("ready"); idle();
} else {
  const [outDir, ...times] = args;
  if (!outDir || outDir.startsWith("--")) { console.error("usage: node tools/stills.mjs <out-dir> <seconds | p<view>@<stop> | b<0|1>@<second> | info:key,...> ..., or --serve [minutes], or --stop, or --cameras"); process.exit(1); }
  fs.mkdirSync(outDir, { recursive: true });
  const s = await running(), film = s ? null : await openFilm();
  try {
    for (const t of times) {
      const got = film ? await film.draw(params, t) : await ask(s, { params, what: t });
      if (got.error) throw new Error(got.error);
      if (got.info) { console.log(JSON.stringify(got.info)); continue; }
      const file = path.join(outDir, `${/^[pb]/.test(t) ? t.replace("@", "-") : t.startsWith("v") ? "v" + t.slice(1).replace(/,/g, "_") : "t" + String(t).padStart(6, "0")}.png`);
      fs.writeFileSync(file, Buffer.from(got.png, "base64"));
      console.log(file);
    }
  } finally { await film?.close(); }
}
