#!/usr/bin/env node
/*
 * The sound: train rumble, door chimes and stop announcements (macOS voice Zoe), placed by the film's own timing.
 *   node tools/place-audio.mjs          (needs ffmpeg; run again whenever the timing in assets/scene.js changes)
 * The music is copied by hand from ~/Music/CCmixter to assets/music/ (the repo ignores audio).
 * Writes assets/audio/*.m4a and the <audio> list in index.html, which tools/direct-render.mjs mixes under the video.
 */
import fs from "node:fs"; import path from "node:path"; import { execFileSync } from "node:child_process"; import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), A = path.join(ROOT, "assets/audio");
const out = execFileSync("node", ["tools/stills.mjs", path.join(ROOT, ".info"), "info:duration,stations,ride"], { cwd: ROOT, encoding: "utf8" });
const info = JSON.parse(out.split("\n").find((l) => l.startsWith("{"))); fs.rmSync(path.join(ROOT, ".info"), { recursive: true, force: true });
const voices = execFileSync("say", ["-v", "?"], { encoding: "utf8" }), voice = ["Zoe (Premium)", "Zoe (Enhanced)", "Zoe", "Samantha"].find((v) => voices.includes(v));
const SAY = { "67th": "Sixty-seventh", "79th (Cheltenham)": "Seventy-ninth, Cheltenham", "83rd": "Eighty-third", "87th": "Eighty-seventh", "93rd/South Chicago": "Ninety-third, South Chicago" };
const len = (f) => +execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], { encoding: "utf8" });
const speak = (id, text) => { const w = path.join(A, id + ".aiff"), m = path.join(A, id + ".m4a"); execFileSync("say", ["-v", voice, "-r", "178", "-o", w, text]); execFileSync("ffmpeg", ["-v", "error", "-y", "-i", w, "-c:a", "aac", "-b:a", "128k", "-ar", "48000", m]); fs.unlinkSync(w); return len(m); };
execFileSync("ffmpeg", ["-v", "error", "-y", "-i", path.join(A, "rumble.m4a"), "-t", String(info.ride + 2), "-af", `afade=t=out:st=${info.ride}:d=2`, "-c:a", "aac", "-b:a", "192k", path.join(A, "rumble-ride.m4a")]);   // the train fades with the picture
const clips = [["rumble", "rumble-ride", 0, info.ride + 2, 0.4]], put = (id, f, t, d, v) => clips.push([id, f, Math.max(0, t), d, v]);
const S = info.stations, last = S.length - 1;
put("welcome", "welcome-x2", 1.0, speak("welcome-x2", "This is an X two train, to Ninety-third, South Chicago."), 1);
S.forEach(([name, , arrive, leave], i) => {
  put("closechime" + i, "closechime", leave - 1.2, len(path.join(A, "closechime.m4a")), 0.6); if (i === last) clips.pop();
  if (!i) return; const from = S[i - 1][3], n = SAY[name] || name, d = speak("stop" + i, "Next stop: " + n + (i === last ? ", the last stop." : "."));
  put("stop" + i, "stop" + i, from + 1, d, 1);                       // as the train pulls out, well before the platform it names (Steven, 2026-12-26)
  put("chime" + i, "chime", arrive + 0.15, len(path.join(A, "chime.m4a")), 0.7);
});
// The music: "Warm Vacuum Tube" by Admiral Bob, featuring starfrosch (ccmixter.org/files/admiralbob77/59533, CC BY 3.0). It fades in from
// 0:00 like the Rogers Park film's. A 16 s phrase (2:09.5 to 2:25.5; it runs at exactly 120 BPM) plays twice, so the song's own ending
// comes under the final graphic. It dips under every announcement.
const MUSIC = path.join(ROOT, "assets/music/admiralbob77_-_Warm_Vacuum_Tube_.mp3");
if (fs.existsSync(MUSIC)) {
  const RATE = 48000, BED = 0.3, DUCK = 0.11, RAMP = 0.35, AT = 0, FADE_IN = 2.5, CUT = 145.5, BACK = 16, X = 0.03, spoken = clips.filter(([id]) => /^(welcome|stop\d)/.test(id)).map(([, , t, d]) => [t - AT, t + d - AT]);
  const pcm = execFileSync("ffmpeg", ["-v", "error", "-i", MUSIC, "-t", String(info.duration - AT), "-ar", String(RATE), "-ac", "2", "-f", "f32le", "-"], { maxBuffer: 1 << 30 });
  const song = new Float32Array(pcm.buffer, pcm.byteOffset, pcm.length / 4), n = Math.min(song.length / 2 + BACK * RATE, Math.round((info.duration - AT) * RATE)), x = new Float32Array(n * 2), sm = (u) => { u = Math.min(Math.max(u, 0), 1); return u * u * (3 - 2 * u); }, end = n / RATE;
  for (let i = 0; i < n; i++) { const k = Math.min(Math.max((i / RATE - CUT) / X, 0), 1), j = i - BACK * RATE; for (const c of [0, 1]) x[2 * i + c] = (k < 1 ? song[2 * i + c] * Math.cos(k * Math.PI / 2) : 0) + (k ? song[2 * j + c] * Math.sin(k * Math.PI / 2) : 0); }
  for (let i = 0; i < x.length / 2; i++) {
    const t = i / RATE; let d = 0;                                // d: how far into a dip, 1 while someone speaks
    for (const [a, b] of spoken) if (t > a - RAMP && t < b + RAMP) d = Math.max(d, sm((t - a + RAMP) / RAMP) * sm((b + RAMP - t) / RAMP));
    const g = (BED + (DUCK - BED) * d) * sm(t / FADE_IN) * sm((end - t) / 0.5); x[2 * i] *= g; x[2 * i + 1] *= g;
  }
  execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "f32le", "-ar", String(RATE), "-ac", "2", "-i", "-", "-c:a", "aac", "-b:a", "192k", path.join(A, "music.m4a")], { input: Buffer.from(x.buffer, x.byteOffset, x.byteLength) });
  put("music", "music", AT, end, 1);
} else console.warn("no music: copy admiralbob77_-_Warm_Vacuum_Tube_.mp3 to assets/music/");
const html = path.join(ROOT, "index.html"), s = fs.readFileSync(html, "utf8"), list = clips.map(([id, f, t, d, v]) => `    <audio id="${id}" src="assets/audio/${f}.m4a" data-start="${t.toFixed(2)}" data-duration="${d.toFixed(2)}" data-volume="${v}"></audio>`).join("\n");
fs.writeFileSync(html, s.replace(/<!-- audio:start[^]*?<!-- audio:end -->/, () => "<!-- audio:start: placed by tools/place-audio.mjs -->\n" + list + "\n    <!-- audio:end -->"));
console.log(voice, clips.length, "clips");
