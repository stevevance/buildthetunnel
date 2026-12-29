#!/usr/bin/env node
/*
 * The joined ride, 93rd St to Davis St: the three films' parts, rendered with --joined into parts/, dissolved into one another, with one
 * soundtrack placed by the films' own timing.
 *   node tools/place-sounds.mjs, sh tools/render-parts.sh, then: node tools/join.mjs cab-ride-joined-rough-v1.mp4       (needs ffmpeg)
 * Dissolves: short of 63rd St, from the South Chicago film's cab to the climb out of it, which the Rogers Park film draws (parts/rise.mp4, its -7.9 s to 0:00,
 * running straight on into parts/main.mp4: 2026-12-28); at Howard/Clark, the train standing at the same spot in both.
 */
import fs from "node:fs"; import os from "node:os"; import path from "node:path"; import { execFileSync } from "node:child_process"; import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), BRAG = path.join(ROOT, ".."), output = path.resolve(process.argv[2] || path.join(ROOT, "cab-ride-joined.mp4"));
const FILM = { south: "2026-12-24-cab-ride-south-chicago", main: "2026-11-24-cab-ride-hyde-rogers", evanston: "2026-12-26-cab-ride-evanston" }, dir = (k) => path.join(BRAG, FILM[k]);
const RISE = 7.9, CUT1 = 0.45;                                     // the climb's length, and the dissolve into it from the cab (it must be over 7.3 s before main's 0:00, where the South Chicago film leaves its cab)
const FADE1 = 1.2, FADE2 = 1.0, IN3 = 2.0;                         // seconds: the dissolves, and where in the Evanston part it comes in (its train stands 5 s at Howard/Clark)
const info = (k, what) => { const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "join-")), out = execFileSync("node", ["tools/stills.mjs", tmp, "info:" + what], { cwd: dir(k), encoding: "utf8", env: { ...process.env, PARAMS: "joined&size=1280x720" } }); fs.rmSync(tmp, { recursive: true, force: true }); return JSON.parse(out.split("\n").find((l) => l.startsWith("{"))); };
const S = info("south", "duration,stations"), M = info("main", "duration,arrivals"), E = info("evanston", "duration,stations,ride");
const AT2 = S.duration - FADE1, AT3 = AT2 + M.duration - FADE2 - IN3, END = AT3 + E.duration, HOWARD = AT2 + M.duration - FADE2;      // when each film's own 0:00 falls in the joined one
console.log("63rd St at " + AT2.toFixed(2) + " s, Howard/Clark's dissolve at " + HOWARD.toFixed(2) + " s, " + END.toFixed(2) + " s in all");

/* ---- the sounds: [file, start, volume, spoken, fade in, fade out at] ---- */
const len = (f) => +execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], { encoding: "utf8" });
const clips = [], put = (k, file, t, v, spoken = false, more = {}) => clips.push({ file: path.join(dir(k), "assets/audio", file + ".m4a"), t, v, spoken, ...more });
put("south", "rumble", 0, 0.4, false, { out: AT2, over: FADE1 + 0.3 });
put("main", "rumble", AT2, 0.45, false, { in: FADE1, out: HOWARD, over: FADE2 });
put("evanston", "rumble", HOWARD, 0.4, false, { in: FADE2, out: AT3 + E.ride, over: 2 });
for (const [k, f, t, v, spoken] of JSON.parse(fs.readFileSync(path.join(ROOT, "sounds.json"), "utf8"))) { const at = { south: 0, main: AT2, evanston: AT3 }[k] + t; put(k, f, at, v, spoken); }   // (tools/place-sounds.mjs)
for (const c of clips) c.d = len(c.file);

/* ---- the music: "Warm Vacuum Tube" (Admiral Bob feat. starfrosch, CC BY 3.0) to 63rd St, a 16 s phrase played twice as in the South Chicago
   film, crossfaded into "This Time With Soul!" (laerlooper, CC BY 2.5), twice over, to the end; both dip under every announcement ---- */
const RATE = 48000, N = Math.round(END * RATE), x = new Float32Array(N * 2), sm = (u) => { u = Math.min(Math.max(u, 0), 1); return u * u * (3 - 2 * u); };
const pcm = (args) => { const b = execFileSync("ffmpeg", ["-v", "error", ...args, "-ar", String(RATE), "-ac", "2", "-f", "f32le", "-"], { maxBuffer: 2 ** 30 }); return new Float32Array(b.buffer, b.byteOffset, b.length / 4); };
const one = path.join(dir("south"), "assets/music/admiralbob77_-_Warm_Vacuum_Tube_.mp3"), two = path.join(dir("main"), "assets/music/laerlooper_-_This_Time_With_Soul_.mp3");
const A = pcm(["-i", one]), B = pcm(["-i", two, "-i", two, "-filter_complex", "[0][1]acrossfade=d=4:c1=tri:c2=tri"]);
const BED = 0.3, DUCK = 0.11, RAMP = 0.35, CUT = 145.5, BACK = 16, X = 0.03, X0 = AT2 - 2.5, X1 = AT2 + 3.5, spoken = clips.filter((c) => c.spoken).map((c) => [c.t, c.t + c.d]);
if (B.length / 2 / RATE < END - X0) console.warn("the second song is short by " + (END - X0 - B.length / 2 / RATE).toFixed(1) + " s");
for (let i = 0; i < N; i++) {
  const t = i / RATE, k = Math.min(Math.max((t - CUT) / X, 0), 1), j = i - BACK * RATE, m = Math.min(Math.max((t - X0) / (X1 - X0), 0), 1), n = i - Math.round(X0 * RATE);
  let d = 0; for (const [a, b] of spoken) if (t > a - RAMP && t < b + RAMP) d = Math.max(d, sm((t - a + RAMP) / RAMP) * sm((b + RAMP - t) / RAMP));
  const g = (BED + (DUCK - BED) * d) * sm(t / 2.5) * (1 - sm((t - END + 11) / 10));
  for (const c of [0, 1]) {
    const a = m < 1 ? (k < 1 ? (A[2 * i + c] || 0) * Math.cos(k * Math.PI / 2) : 0) + (k ? (A[2 * j + c] || 0) * Math.sin(k * Math.PI / 2) : 0) : 0, b = m ? B[2 * n + c] || 0 : 0;
    x[2 * i + c] = g * (a * Math.cos(m * Math.PI / 2) + b * Math.sin(m * Math.PI / 2));
  }
}
const music = path.join(ROOT, "parts/music.f32"); fs.writeFileSync(music, Buffer.from(x.buffer));

/* ---- together ---- */
const part = (k) => path.join(ROOT, "parts", k + ".mp4"), inputs = ["south", "main", "evanston", "rise"].flatMap((k) => ["-i", part(k)]).concat(["-f", "f32le", "-ar", String(RATE), "-ac", "2", "-i", music]);
const graph = ["[0:v]settb=1/30,setpts=N[a]", "[3:v]settb=1/30,setpts=N[r]", "[1:v]settb=1/30,setpts=N[m0]", "[r][m0]concat=n=2:v=1,settb=1/30,setpts=N,fps=30,settb=1/30[b]", "[2:v]trim=start=" + IN3 + ",settb=1/30,setpts=N[c]",
  "[a][b]xfade=transition=fade:duration=" + CUT1 + ":offset=" + (AT2 - RISE).toFixed(3) + "[ab]", "[ab][c]xfade=transition=fade:duration=" + FADE2 + ":offset=" + HOWARD.toFixed(3) + "[v]"];
clips.forEach((c, i) => {
  inputs.push("-i", c.file); const f = [];
  if (c.out) f.push("atrim=end=" + (c.out - c.t + c.over).toFixed(3), "afade=t=out:st=" + (c.out - c.t).toFixed(3) + ":d=" + c.over); if (c.in) f.push("afade=t=in:d=" + c.in);
  graph.push("[" + (i + 5) + ":a]aresample=" + RATE + ",aformat=channel_layouts=stereo," + [...f, "volume=" + c.v, "adelay=" + Math.round(Math.max(0, c.t) * 1000) + ":all=1"].join(",") + "[s" + i + "]");
});
graph.push("[4:a]" + clips.map((_, i) => "[s" + i + "]").join("") + "amix=inputs=" + (clips.length + 1) + ":normalize=0:dropout_transition=0,alimiter=limit=0.95:level=0[m]");
execFileSync("ffmpeg", ["-v", "error", "-y", ...inputs, "-filter_complex", graph.join(";"), "-map", "[v]", "-map", "[m]", "-t", END.toFixed(3), "-r", "30", "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", output], { stdio: "inherit" });
fs.unlinkSync(music); console.log("Done: " + output + ", " + clips.length + " sounds");
