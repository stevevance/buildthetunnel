#!/usr/bin/env node
/*
 * Render the film straight from three.js to MP4, without HyperFrames' screenshot capture.
 *
 *   node tools/direct-render.mjs [--size 720|1080|2k|4k] [--output file.mp4] [--start 0] [--end 157] [--bitrate 30]
 *                                [--web | --no-cards --no-minimap --no-captions]
 *                                [--hq | --draft | --blur N|old] [--workers N] [--parts N] [--patch old.mp4]
 *
 * Every frame of the film is a pure function of time (assets/cab-ride.js: render(t)), so this opens
 * index.html in Google Chrome (new headless mode, which draws on the GPU), steps t through the film a
 * frame at a time, and hands each frame of the canvas to the browser's own H.264 encoder (WebCodecs).
 * The encoded video streams back to this script, which writes it to disk, then lays the film's sound
 * under it with ffmpeg: the same clips, start times and volumes as the <audio> elements in index.html
 * (written by tools/place-audio.mjs).
 *
 * The frame size is --size: 720 (1280 x 720, the default), 1080 (1920 x 1080), 2k (2560 x 1440) or 4k (3840 x 2160).
 * It reaches the page as index.html?size=WxH and leaves index.html as it is (build.py --size sets that, for
 * HyperFrames). The bitrate defaults to suit the size: 8, 12, 20 or 30 Mbit/s. HyperFrames still does the previews
 * and the check; this only replaces its render.
 *
 * --web renders the cut for the web page (tunnel.stevevance.net/cabride/): no story cards, captions or minimap, which
 * the page shows beside the video instead (index.html?web). --no-cards, --no-minimap and --no-captions leave out one each.
 *
 * --hq renders the high-quality look (index.html?hq): the sky's light and reflections, shadows from everything near the
 * camera, and ambient occlusion (HQ in assets/cab-ride.js). Slower; without it the film looks as it always has.
 *
 * --draft renders with 2 motion-blur samples a frame instead of 8 or more (index.html?draft): for checking timing, cards and
 * shots, not the look. Fast-moving things show as double images.
 *
 * --patch old.mp4 renders only --start to --end again (widened to the old video's keyframes, every 2 s) and puts it in place in
 * a copy of the old video, the rest of whose picture is not touched; the sound is laid under it afresh. For a change seen only
 * in those seconds. The old video must be the same size and length: a change to the timing needs a whole render.
 *   node tools/direct-render.mjs --patch v21.mp4 --start 220 --end 250 --output v22.mp4
 *
 * The motion blur is made from 3 pictures a frame, each spread along the motion (assets/motion-blur.js; the default since
 * 2026-12-22): about twice as fast as averaging 8 or more, as before. --blur N takes N pictures; --blur old averages (--hq
 * always does).
 *
 * --workers N renders the film in N parts at once, each in its own Chrome, and joins them. One Chrome keeps only one CPU
 * core busy (three.js's work per object, not the GPU, sets the pace), so this helps on a server with cores to spare. Each
 * Chrome takes several GB: on the 16 GB Mac, leave it at 1. --parts N cuts the film into more parts than workers:
 * `--parts 4` alone renders four parts one after another, each in a fresh Chrome, for a film too long for one Chrome's memory.
 *
 * Where Chrome has no H.264 encoder for the frame size (Linux has none at 4K), or with RAW=1, each frame is sent back
 * as a JPEG (quality 0.97: raw pixels are 33 MB a frame at 4K, far too slow to send) and ffmpeg encodes them: on an
 * NVIDIA GPU with NVENC (h264_nvenc), else with x264.
 * On a Linux GPU droplet, see tools/droplet-render.sh.
 */
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { execFileSync, spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
// Google Chrome: the Mac's, or CHROME=... (on a Linux GPU droplet, /usr/bin/google-chrome); CHROME_ARGS adds flags (space-separated)
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const EXTRA_ARGS = (process.env.CHROME_ARGS || "").split(" ").filter(Boolean);
const FPS = 30;
const arg = (name, fallback) => { const i = process.argv.indexOf("--" + name); return i > 0 ? process.argv[i + 1] : fallback; };
const output = path.resolve(arg("output", path.join(ROOT, "cab-ride-direct.mp4")));
const SIZES = { 720: [1280, 720, 8], 1080: [1920, 1080, 12], "2k": [2560, 1440, 20], "4k": [3840, 2160, 30] };   // width, height, default Mbit/s
const sizeArg = String(arg("size", "720")).toLowerCase().replace(/p$/, "");
if (!SIZES[sizeArg]) { console.error(`--size must be one of: ${Object.keys(SIZES).join(", ")}`); process.exit(1); }
const [frameW, frameH, defaultMbps] = SIZES[sizeArg];
let startT = +arg("start", 0), endArg = arg("end", null); const bitrate = +arg("bitrate", defaultMbps) * 1e6;
const videoOnly = output.replace(/\.mp4$/, "") + ".video.mp4";
if (["hq", "draft", "blur"].filter((k) => process.argv.includes("--" + k)).length > 1) { console.error("--hq, --draft and --blur don't go together"); process.exit(1); }
if (process.argv.includes("--blur") && !/^([1-9]\d*|old)$/.test(arg("blur", ""))) { console.error("--blur takes a number of pictures, or old"); process.exit(1); }
const count = (name, fallback) => { const v = arg(name, fallback); if (!/^[1-9]\d*$/.test(String(v))) { console.error(`--${name} must be a whole number, 1 or more`); process.exit(1); } return +v; };
const workers = count("workers", 1); let parts = Math.max(count("parts", workers), workers);
const part = arg("part", null)?.split("/").map(Number) ?? null;    // (internal: [k, n], this process renders only part k of n, without sound)
const patch = arg("patch", null) && !part ? readPatch(path.resolve(arg("patch"))) : null;
if (parts > 1 && !part) { await renderParts(); process.exit(0); }

/* ---- a small server: the project's files, and a place for the browser to send the encoded video ---- */
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json",
  ".png": "image/png", ".jpg": "image/jpeg", ".wav": "audio/wav", ".m4a": "audio/mp4", ".gltf": "model/gltf+json", ".bin": "application/octet-stream" };
let fd = null, enc = null;                                        // enc: ffmpeg, taking JPEG frames on stdin (raw mode)
const held = new Map(); let nextFrame = 0;                        // frames that arrived ahead of their turn
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  if (req.method === "POST" && url.pathname === "/__frame") {        // raw mode: frame i, a JPEG, into ffmpeg in order
    const parts = [];
    req.on("data", (c) => parts.push(c));
    req.on("end", () => {
      held.set(+url.searchParams.get("i"), Buffer.concat(parts));
      let ok = true;
      while (held.has(nextFrame)) { ok = enc.stdin.write(held.get(nextFrame)) && ok; held.delete(nextFrame++); }
      if (ok) res.end("ok"); else enc.stdin.once("drain", () => res.end("ok"));
    });
    return;
  }
  if (req.method === "POST" && url.pathname === "/__start") {        // raw mode: start ffmpeg for frames W x H
    const W = +url.searchParams.get("w"), H = +url.searchParams.get("h");
    // ffmpeg may list h264_nvenc on a GPU that has no encoder (H100, H200): try a frame before trusting it
    const nvenc = (() => { try { execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-f", "lavfi", "-i", "color=s=256x256", "-frames:v", "1", "-c:v", "h264_nvenc", "-f", "null", "-"]); return true; } catch { return false; } })();
    const codec = nvenc ? ["-c:v", "h264_nvenc", "-preset", "p6", "-rc", "vbr", "-cq", "18", "-b:v", `${bitrate}`, "-maxrate", `${bitrate * 1.5}`]
      : ["-c:v", "libx264", "-preset", "medium", "-crf", "16"];
    enc = spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", `${FPS}`, "-i", "-",
      ...codec, "-pix_fmt", "yuv420p", "-g", `${2 * FPS}`, videoOnly], { stdio: ["pipe", "inherit", "inherit"] });
    console.log(`JPEG frames -> ffmpeg ${nvenc ? "h264_nvenc" : "libx264"} (${W} x ${H})`);
    return res.end("ok");
  }
  if (req.method === "POST" && url.pathname === "/__out") {          // a piece of the MP4, written where the muxer says
    if (fd === null) fd = fs.openSync(videoOnly, "w");
    const parts = [];
    req.on("data", (c) => parts.push(c));
    req.on("end", () => { const buf = Buffer.concat(parts); fs.writeSync(fd, buf, 0, buf.length, +url.searchParams.get("pos")); res.end("ok"); });
    return;
  }
  const file = path.join(ROOT, decodeURIComponent(url.pathname));
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.statusCode = 404; return res.end(); }
  res.setHeader("Content-Type", TYPES[path.extname(file)] || "application/octet-stream");
  fs.createReadStream(file).pipe(res);
});
server.keepAliveTimeout = 120000;                                 // or Chrome may reuse a socket just as it closes ("Failed to fetch")
server.requestTimeout = 0;
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const port = server.address().port;

/* ---- the browser ---- */
const browser = await puppeteer.launch({
  executablePath: CHROME, headless: true, protocolTimeout: 0,
  args: ["--ignore-gpu-blocklist", "--enable-gpu-rasterization", ...(process.platform === "darwin" ? ["--use-angle=metal"] : []),
    "--autoplay-policy=no-user-gesture-required", ...EXTRA_ARGS],
});
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 720 });
page.on("console", (m) => { const t = m.text(); if (t.startsWith("[direct]")) console.log(t.slice(9)); });
page.on("pageerror", (e) => console.error("page error:", e.message));
const overlays = (process.argv.includes("--blur") ? "&blur=" + arg("blur") : "") + ["web", "nocards", "nominimap", "nocaptions", "hq", "draft", "nolook", "nolight", "nowater", "nomotion", "noplatform", "nokit", "joined"].filter((k) => process.argv.includes("--" + k.replace(/^no/, "no-"))).map((k) => "&" + k).join("");
await page.goto(`http://127.0.0.1:${port}/index.html?size=${frameW}x${frameH}${overlays}`, { waitUntil: "load", timeout: 180000 });
await page.waitForFunction(() => !!window.__cabRide, { timeout: 180000 });
// On the Mac, a film longer than 90 s goes in pieces of 90 s or less unless --parts says otherwise: in one go it runs out of memory and all is lost (Steven, 2026-12-26)
if (process.platform === "darwin" && !part && !patch && !process.argv.includes("--parts")) {
  const seconds = (endArg === null ? await page.evaluate(() => window.__cabRide.duration) : +endArg) - startT;
  if (seconds > 90) { await browser.close(); server.close(); parts = Math.ceil(seconds / 90); console.log(`${seconds.toFixed(1)} s: in ${parts} pieces`); await renderParts(); process.exit(0); }
}

const t0 = Date.now();
const forceRaw = process.env.RAW === "1";
const info = await page.evaluate(async (startT, endArg, FPS, bitrate, forceRaw, part) => {
  const { Muxer, StreamTarget } = await import("/tools/vendor/mp4-muxer.mjs");
  const ride = window.__cabRide, canvas = document.getElementById("cab");
  const W = canvas.width, H = canvas.height, endT = endArg === null ? ride.duration : +endArg;
  const gl = document.createElement("canvas").getContext("webgl2"), dbg = gl.getExtension("WEBGL_debug_renderer_info");
  console.log(`[direct] ${W} x ${H}, ${startT}-${endT} s, GPU: ${dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : "?"}`);
  // H.264 High profile; level 5.2 covers 4K at 30 fps
  let config = null;
  for (const codec of ["avc1.640034", "avc1.640033", "avc1.64002A"]) {
    const c = { codec, width: W, height: H, bitrate, framerate: FPS, hardwareAcceleration: "prefer-hardware", avc: { format: "avc" } };
    if ((await VideoEncoder.isConfigSupported(c)).supported) { config = c; break; }
  }
  const from = Math.round(startT * FPS), to = Math.round(endT * FPS), cut = (k) => from + Math.round((to - from) * k / part[1]);
  const first = part ? cut(part[0]) : from, last = part ? cut(part[0] + 1) : to, n = last - first, began = performance.now();
  const progress = (k) => {
    if (k % 150 === 0 || k === n) {
      const s = (performance.now() - began) / 1000;
      console.log(`[direct] frame ${k} / ${n}  (${(k / s).toFixed(1)} frames/s, about ${Math.round((n - k) / (k / s) / 60)} min left)`);
    }
  };
  if (!config || forceRaw) {                                       // raw mode: each frame as a JPEG, a few in flight at once
    await fetch(`/__start?w=${W}&h=${H}`, { method: "POST" });
    const flight = [];
    for (let f = first; f < last; f++) {
      ride.render(f / FPS);
      const i = f - first;                                          // toBlob takes the canvas as it is now, so the next frame can be drawn at once
      const send = async (b) => {                                   // a frame is never lost to a dropped connection: try again
        for (let k = 0; ; k++) {
          try { const r = await fetch(`/__frame?i=${i}`, { method: "POST", body: b }); if (r.ok) return; } catch (e) { if (k >= 5) throw e; }
          await new Promise((r) => setTimeout(r, 200));
        }
      };
      // sent as bytes, not the Blob: Chrome's blob store fills up after a few hundred 4K frames and uploads then fail
      flight.push(new Promise((r) => canvas.toBlob(r, "image/jpeg", 0.97)).then((b) => b.arrayBuffer()).then(send));
      if (flight.length >= 4) await flight.shift();
      progress(i + 1);
    }
    await Promise.all(flight);
    return { W, H, endT, codec: "jpeg", frames: n, duration: ride.duration };
  }
  let sends = Promise.resolve();                                   // one after another: the muxer goes back to fill in the header, which must land after the piece it's in
  const muxer = new Muxer({
    target: new StreamTarget({ chunked: true, chunkSize: 8 * 2 ** 20,
      onData: (data, pos) => { const body = data.slice(); sends = sends.then(() => fetch(`/__out?pos=${pos}`, { method: "POST", body })); } }),
    video: { codec: "avc", width: W, height: H, frameRate: FPS }, fastStart: false, firstTimestampBehavior: "offset",
  });
  let failed = null;
  const enc = new VideoEncoder({ output: (chunk, meta) => muxer.addVideoChunk(chunk, meta), error: (e) => { failed = e; } });
  enc.configure(config);
  for (let f = first; f < last; f++) {
    if (failed) throw failed;
    ride.render(f / FPS);
    const vf = new VideoFrame(canvas, { timestamp: Math.round((f - first) * 1e6 / FPS), duration: Math.round(1e6 / FPS) });
    enc.encode(vf, { keyFrame: (f - first) % (2 * FPS) === 0 });
    vf.close();
    while (enc.encodeQueueSize > 4) await new Promise((r) => setTimeout(r, 2));
    progress(f - first + 1);
  }
  await enc.flush();
  muxer.finalize();
  await sends;
  return { W, H, endT, codec: config.codec, frames: n, duration: ride.duration };
}, startT, endArg, FPS, bitrate, forceRaw, part);
await browser.close();
server.close();
if (enc) { enc.stdin.end(); await new Promise((r) => enc.on("close", r)); }
else fs.closeSync(fd);
console.log(`video: ${info.frames} frames (${info.codec}) in ${((Date.now() - t0) / 60000).toFixed(1)} min`);

if (patch) joinPatch(info);
else if (!part) addSound(info.endT);

/* ---- --patch: the old video's keyframes round the seconds asked for, and the new piece put between them ---- */
function readPatch(old) {
  if (parts > 1) { console.error("--patch renders one piece: leave out --parts and --workers"); process.exit(1); }
  if (!process.argv.includes("--start") || !process.argv.includes("--end")) { console.error("--patch needs --start and --end"); process.exit(1); }
  if (old === output) { console.error("--patch: give the new video another name"); process.exit(1); }
  const probe = (...a) => execFileSync("ffprobe", ["-v", "error", "-select_streams", "v", ...a, "-of", "csv=p=0", old], { maxBuffer: 1 << 28 }).toString().trim();
  const [w, h] = probe("-show_entries", "stream=width,height").split(",").map(Number);
  if (w !== frameW || h !== frameH) { console.error(`--patch: the old video is ${w} x ${h}, not ${frameW} x ${frameH} (--size)`); process.exit(1); }
  const packets = probe("-show_entries", "packet=flags").split("\n"), keys = packets.flatMap((f, i) => (f.startsWith("K") ? [i] : [])), frames = packets.length;
  const from = keys.filter((k) => k <= Math.round(startT * FPS)).pop() ?? 0, to = keys.find((k) => k >= Math.round(+endArg * FPS)) ?? frames;
  startT = from / FPS; endArg = String(to / FPS);
  console.log(`patch: ${startT.toFixed(2)}-${(to / FPS).toFixed(2)} s, ${to - from} of ${frames} frames`);
  return { old, from, to, frames };
}
function joinPatch(info) {
  const { old, from, to, frames } = patch, piece = videoOnly + ".new.mp4", list = videoOnly + ".txt", cuts = [from, to].filter((f) => f > 0 && f < frames), bits = [];
  const whole = Math.round(info.duration * FPS);
  if (whole !== frames) { console.error(`--patch: the film is now ${whole} frames long and the old video ${frames}: render the whole film`); process.exit(1); }
  // (the new piece counts time in other units than the old video, and joining needs one: 15360 a second, ffmpeg's own for 30 fps)
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", videoOnly, "-c", "copy", "-video_track_timescale", "15360", piece], { stdio: "inherit" }); fs.unlinkSync(videoOnly);
  const seg = videoOnly + ".old%d.mp4", old1 = (i) => seg.replace("%d", i);
  if (cuts.length) execFileSync("ffmpeg", ["-v", "error", "-y", "-i", old, "-map", "0:v", "-c", "copy", "-f", "segment", "-segment_frames", cuts.join(","), "-reset_timestamps", "1", "-segment_format_options", "video_track_timescale=15360", seg], { stdio: "inherit" });
  if (from > 0) bits.push(old1(0)); bits.push(piece); if (to < frames) bits.push(old1(from > 0 ? 2 : 1));
  fs.writeFileSync(list, bits.map((p) => `file '${p.replace(/'/g, "'\\''")}'`).join("\n") + "\n");
  execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", list, "-c", "copy", videoOnly], { stdio: "inherit" });
  for (const f of [list, piece, ...Array.from({ length: cuts.length + 1 }, (_, i) => old1(i))]) if (fs.existsSync(f)) fs.unlinkSync(f);
  const at = execFileSync("ffprobe", ["-v", "error", "-select_streams", "v", "-show_entries", "packet=pts_time", "-of", "csv=p=0", videoOnly], { maxBuffer: 1 << 28 }).toString().trim().split("\n").map(parseFloat);
  const off = at.findIndex((t, i) => Math.abs(t - i / FPS) > 0.002);
  if (at.length !== frames || off >= 0) { console.error(`--patch: the joined video is wrong (${at.length} of ${frames} frames, the first out of place: ${off})`); process.exit(1); }
  startT = 0; addSound(frames / FPS);
}

/* ---- the film in parts: this script again for each part, `workers` at a time, then the parts joined without re-encoding ---- */
async function renderParts() {
  const began = Date.now(), name = (k) => output.replace(/\.mp4$/, "") + `.part${k + 1}of${parts}.mp4`, running = new Set();
  const files = Array.from({ length: parts }, (_, k) => name(k)), pieces = files.map((f) => f.replace(/\.mp4$/, "") + ".video.mp4");
  if (workers > 1 && os.totalmem() / workers < 7e9) console.log(`Warning: ${workers} Chromes on ${Math.round(os.totalmem() / 2 ** 30)} GB of memory; each takes several GB`);
  let next = 0, failed = null;
  const rest = process.argv.slice(2);
  for (const k of ["--output", "--workers", "--parts"]) { const i = rest.indexOf(k); if (i >= 0) rest.splice(i, 2); }
  const one = (k) => new Promise((done) => {
    const child = spawn(process.execPath, [fileURLToPath(import.meta.url), ...rest, "--output", files[k], "--part", `${k}/${parts}`], { stdio: ["ignore", "pipe", "pipe"] });
    running.add(child);
    for (const s of [child.stdout, child.stderr]) {              // each line marked with its part
      let held = "";
      s.on("data", (d) => { const lines = (held + d).split("\n"); held = lines.pop(); for (const l of lines) console.log(`[${k + 1}/${parts}] ${l}`); });
      s.on("end", () => { if (held) console.log(`[${k + 1}/${parts}] ${held}`); });
    }
    child.on("close", (code) => {
      running.delete(child);
      if (code !== 0 && !failed) { failed = `part ${k + 1} of ${parts} failed`; for (const c of running) c.kill(); }
      done();
    });
  });
  for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => { for (const c of running) c.kill(); process.exit(1); });
  await Promise.all(Array.from({ length: workers }, async () => { while (next < parts && !failed) { const k = next++; for (let a = 0; a < 3; a++) { failed = null; await one(k); if (!failed) break; console.log(`retrying part ${k + 1}`); } } }));
  if (failed) { for (const p of pieces) fs.rmSync(p, { force: true }); console.error(failed); process.exit(1); }
  const list = videoOnly + ".txt";
  fs.writeFileSync(list, pieces.map((p) => `file '${p.replace(/'/g, "'\\''")}'`).join("\n") + "\n");
  execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", list, "-c", "copy", videoOnly], { stdio: "inherit" });
  for (const f of [list, ...pieces]) fs.unlinkSync(f);
  const frames = +execFileSync("ffprobe", ["-v", "error", "-select_streams", "v", "-count_packets", "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", videoOnly]).toString().replace(/\D/g, "");
  console.log(`video: ${frames} frames in ${parts} parts, ${workers} at a time, in ${((Date.now() - began) / 60000).toFixed(1)} min`);
  addSound((Math.round(startT * FPS) + frames) / FPS);
}

/* ---- the sound: index.html's clips, mixed by ffmpeg at their times and volumes ---- */
function addSound(endT) {
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const clips = [...html.matchAll(/<audio id="([^"]+)"[^>]*src="([^"]+)" data-start="([\d.]+)" data-duration="([\d.]+)"[^>]*data-volume="([\d.]+)"/g)]
  .map(([, id, src, s, d, v]) => ({ id, src, s: +s, d: +d, v: +v }))
  .filter((c) => c.s + c.d > startT && c.s < endT);
const inputs = [], filters = [];
clips.forEach((c, i) => {
  inputs.push("-i", path.join(ROOT, c.src));
  const skip = Math.max(0, startT - c.s), delay = Math.round(Math.max(0, c.s - startT) * 1000);
  filters.push(`[${i + 1}:a]atrim=start=${skip.toFixed(3)},asetpts=PTS-STARTPTS,volume=${c.v},adelay=${delay}:all=1[a${i}]`);
});
const len = (endT - startT).toFixed(3);
const mix = clips.length ? `${filters.join(";")};${clips.map((_, i) => `[a${i}]`).join("")}amix=inputs=${clips.length}:normalize=0:dropout_transition=0[mix]` : null;
execFileSync("ffmpeg", ["-v", "error", "-y", "-i", videoOnly, ...inputs,
  ...(mix ? ["-filter_complex", mix, "-map", "0:v", "-map", "[mix]", "-c:a", "aac", "-b:a", "192k"] : ["-map", "0:v"]),
  "-c:v", "copy", "-t", len, "-movflags", "+faststart", output], { stdio: "inherit" });
fs.unlinkSync(videoOnly);
console.log(`Done: ${output}`);
}
