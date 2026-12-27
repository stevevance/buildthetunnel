#!/usr/bin/env node
/*
 * The sound: train rumble, door chimes and stop announcements (macOS voice Zoe), placed by the film's own timing.
 *   node tools/place-audio.mjs          (needs ffmpeg; run again whenever the timing in assets/scene.js changes)
 * Writes assets/audio/*.m4a and the <audio> list in index.html, which tools/direct-render.mjs mixes under the video.
 */
import fs from "node:fs"; import path from "node:path"; import { execFileSync } from "node:child_process"; import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), A = path.join(ROOT, "assets/audio");
const out = execFileSync("node", ["tools/stills.mjs", path.join(ROOT, ".info"), "info:duration,stations,ride"], { cwd: ROOT, encoding: "utf8" });
const info = JSON.parse(out.split("\n").find((l) => l.startsWith("{"))); fs.rmSync(path.join(ROOT, ".info"), { recursive: true, force: true });
const voices = execFileSync("say", ["-v", "?"], { encoding: "utf8" }), voice = ["Zoe (Premium)", "Zoe (Enhanced)", "Zoe", "Samantha"].find((v) => voices.includes(v));
const SAY = { "Main St": "Main Street", "Davis St": "Davis Street" };
const len = (f) => +execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], { encoding: "utf8" });
const speak = (id, text) => { const w = path.join(A, id + ".aiff"), m = path.join(A, id + ".m4a"); execFileSync("say", ["-v", voice, "-r", "178", "-o", w, text]); execFileSync("ffmpeg", ["-v", "error", "-y", "-i", w, "-c:a", "aac", "-b:a", "128k", "-ar", "48000", m]); fs.unlinkSync(w); return len(m); };
execFileSync("ffmpeg", ["-v", "error", "-y", "-i", path.join(A, "rumble.m4a"), "-t", String(info.ride + 2), "-af", `afade=t=out:st=${info.ride}:d=2`, "-c:a", "aac", "-b:a", "192k", path.join(A, "rumble-ride.m4a")]);   // the train fades with the picture
const clips = [["rumble", "rumble-ride", 0, info.ride + 2, 0.4]], put = (id, f, t, d, v) => clips.push([id, f, Math.max(0, t), d, v]);
const S = info.stations, last = S.length - 1;
S.forEach(([name, , arrive, leave], i) => {
  put("closechime" + i, "closechime", leave - 1.2, len(path.join(A, "closechime.m4a")), 0.6); if (i === last) clips.pop();
  if (!i) return; const from = S[i - 1][3], n = SAY[name] || name, d = speak("stop" + i, "Next stop: " + n + ".");
  put("stop" + i, "stop" + i, from + 1, d, 1);                       // as the train pulls out, well before the platform it names (Steven, 2026-12-26)
  put("chime" + i, "chime", arrive + 0.15, len(path.join(A, "chime.m4a")), 0.7);
});
// No music yet: it is chosen when the three parts of the ride are joined.
const html = path.join(ROOT, "index.html"), s = fs.readFileSync(html, "utf8"), list = clips.map(([id, f, t, d, v]) => `    <audio id="${id}" src="assets/audio/${f}.m4a" data-start="${t.toFixed(2)}" data-duration="${d.toFixed(2)}" data-volume="${v}"></audio>`).join("\n");
fs.writeFileSync(html, s.replace(/<!-- audio:start[^]*?<!-- audio:end -->/, () => "<!-- audio:start: placed by tools/place-audio.mjs -->\n" + list + "\n    <!-- audio:end -->"));
console.log(voice, clips.length, "clips");
