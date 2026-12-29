#!/usr/bin/env node
/*
 * Everything in the joined ride that follows from its timing. Run it whenever a film's timing changes, before rendering:
 *   node tools/place-sounds.mjs
 * Writes sounds.json (each announcement and chime: [film, file, seconds into that film's part, volume, spoken]; tools/join.mjs mixes them), each film's
 * assets/captions-joined.js, and the South Chicago film's assets/opening-path.js, the start of the Rogers Park film's opening shot, which its camera rises to meet.
 */
import fs from "node:fs"; import os from "node:os"; import path from "node:path"; import { execFileSync } from "node:child_process"; import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), BRAG = path.join(ROOT, "..");
const FILM = { south: "2026-12-24-cab-ride-south-chicago", main: "2026-11-24-cab-ride-hyde-rogers", evanston: "2026-12-26-cab-ride-evanston" }, dir = (k) => path.join(BRAG, FILM[k]);
const info = (k, what) => { const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "join-")), out = execFileSync("node", ["tools/stills.mjs", tmp, "info:" + what], { cwd: dir(k), encoding: "utf8", env: { ...process.env, PARAMS: "joined&size=1280x720" } }); fs.rmSync(tmp, { recursive: true, force: true }); return JSON.parse(out.split("\n").find((l) => l.startsWith("{"))); };
const len = (k, f) => +execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path.join(dir(k), "assets/audio", f + ".m4a")], { encoding: "utf8" });
execFileSync("node", ["--preserve-symlinks", "--preserve-symlinks-main", "tools/place-audio.mjs", "--joined"], { cwd: dir("main"), stdio: "inherit" });
const M = JSON.parse(fs.readFileSync(path.join(dir("main"), "assets/audio-joined.json"), "utf8")), sounds = M.clips.filter(([f]) => f !== "rumble").map((c) => ["main", ...c]);
fs.writeFileSync(path.join(dir("south"), "assets/opening-path.js"), "// Written by brag-output/2026-12-26-cab-ride-joined/tools/place-sounds.mjs: the Rogers Park film's opening shot, every 0.1 s: its eye, then the point it looks at.\nexport default " + JSON.stringify(M.info.opening) + ";\n");
// (Star:Line, 2026-12-27. The Pulse Dempster Line's Evanston end is at the Davis St stations. Spoken by macOS's Zoe (Enhanced), as the rest: build.py in the Rogers Park film)
const TRANSFER = { evanston: { 1: " Transfer to Purple Line trains.", 2: " Transfer to Purple Line trains, and Pulse Dempster Line buses." } };
const report = { main: M.info };
for (const k of ["south", "evanston"]) {
  const I = info(k, "duration,stations,ride,cards,clock".replace(k === "evanston" ? ",clock" : "-", "")), S = I.stations, captions = []; report[k] = I;
  const put = (f, t, v, text) => { sounds.push([k, f, +t.toFixed(3), v, !!text]); if (text) captions.push({ start: +(t + 0.05).toFixed(2), end: +Math.max(t + len(k, f) + 0.7, t + 2).toFixed(2), text }); };
  if (k === "south") put("welcome-x1", S[0][3] - 6.4, 1, "This is an X1 train to Highland Park.");
  S.forEach(([name, , arrive, leave], i) => { if (i < S.length - 1) put("closechime", leave - 1.2, 0.6); if (i) { put("stop" + i + (TRANSFER[k]?.[i] ? "-joined" : ""), S[i - 1][3] + 1, 1, "Next stop, " + name.replace(/ \((.+)\)/, ", $1") + "." + (TRANSFER[k]?.[i] ?? "")); put("chime", arrive + 0.15, 0.7); } });
  fs.writeFileSync(path.join(dir(k), "assets/captions-joined.js"), "// Written by brag-output/2026-12-26-cab-ride-joined/tools/place-sounds.mjs: the announcements' captions, in film seconds.\nexport default " + JSON.stringify(captions, null, 1) + ";\n");
}
fs.writeFileSync(path.join(ROOT, "sounds.json"), JSON.stringify(sounds)); delete M.info.opening;
if (process.argv.includes("--report")) console.log(JSON.stringify(report)); else console.log(sounds.length + " sounds");
