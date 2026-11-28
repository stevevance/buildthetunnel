#!/usr/bin/env node
/*
 * Chapters for the film, from its own timing (assets/cab-ride.js, read through tools/stills.mjs's info:): one per stop,
 * starting LEAD seconds before the train arrives (the first at 0, over the opening), one for each place the film models
 * (when it's in view: see below), one where the train goes into the tunnel (the aerial shot over the south portal), and
 * one for the credits. Chapters starting within MERGE seconds of each other are one, their titles joined.
 *
 *   node tools/chapters.mjs <film.mp4>          # writes <film>.chapters.txt (ffmpeg's FFMETADATA) and <film>.chapters.vtt
 *   ffmpeg -i film.mp4 -i film.chapters.txt -map_metadata 1 -map_chapters 1 -codec copy film-chapters.mp4
 *   node tools/chapters.mjs --page ../../cabride/data   # the web page's chapter list, chapters.json (see below)
 *
 * The .vtt is the same list as a WebVTT chapters track, for a web page's own chapter menu (browsers don't show one).
 *
 * The page's list (Steven, 2026-11-27: every station and every modelled place) is the stops, and the places the film
 * models (cab-ride.js's POIS), each when it's in view: as the train passes it, if it's within PLACE_NEAR of the line
 * outside the tunnel, or passes during a shot from outside; otherwise from the top of the aerial shot over
 * Chicago/Halsted (pullTo), where the page's 360 view turns to it if it has a label there (`place`). Times are film
 * seconds; the page keeps those inside the cut it plays.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const LEAD = 4, END_CREDITS = 9, FADE = 1.9;                     // (END_CREDITS, and the fade before them, as in cab-ride.js)
const PLACE_NEAR = 1000, PLACE_LEAD = 2;
const HERE = path.dirname(fileURLToPath(import.meta.url)), args = process.argv.slice(2);
const page = args[0] === "--page" ? args[1] : null, film = page ? null : args[0];
if (!film && !page) { console.error("usage: node tools/chapters.mjs <film.mp4> | --page <data dir>"); process.exit(1); }
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "chapters-"));
const out = execFileSync("node", [path.join(HERE, "stills.mjs"), tmp, "info:arrivals,overhead,duration,pois,shots,pullTo"], { env: { ...process.env, PARAMS: "nocards" } }).toString();
const info = JSON.parse(out.trim().split("\n").pop());
const stations = info.arrivals.map((a, i) => ({ kind: "station", name: a.name, t: +(i ? a.t - LEAD : 0).toFixed(2) }));
const inShot = (t) => info.shots.some(([a, b, dark]) => !dark && t > a && t < b);   // (not the one in the tunnel)
const places = info.pois.filter((p) => !info.arrivals.some((a) => a.name === p.name)).map((p) => {
  if ((!p.tunnel && p.off <= PLACE_NEAR) || inShot(p.t)) return { kind: "place", name: p.name, t: +Math.max(0, p.t - PLACE_LEAD).toFixed(2) };
  return { kind: "place", name: p.name, t: info.pullTo, view: "hero", lonlat: p.lonlat, ...(p.place ? { place: p.place } : {}) };
});
if (page) {
  const list = [...stations, ...places].sort((a, b) => a.t - b.t);
  fs.writeFileSync(path.join(page, "chapters.json"), JSON.stringify({ chapters: list }, null, 1) + "\n");
  console.log(list.map((c) => `${c.t.toFixed(1).padStart(6)}  ${c.kind.padEnd(8)}${c.name}${c.view ? ` (360 view: ${c.place})` : ""}`).join("\n"));
  process.exit(0);
}
const MERGE = 1.5;
// the places seen only from above, one chapter at the top of the aerial shot; the rest merged where they start together
const above = places.filter((p) => p.view).map((p) => p.name);
const items = [...stations, ...places.filter((p) => !p.view), { t: info.overhead[0], name: "Into the tunnel" },
  { t: info.duration - END_CREDITS - FADE, name: "Credits" }].sort((a, b) => a.t - b.t);
const ch = [];
for (const c of items) {
  const last = ch[ch.length - 1];
  if (last && c.t - last.t < MERGE) last.title += " · " + c.name; else ch.push({ t: c.t, title: c.name });
}
if (above.length) ch.push({ t: info.pullTo, title: `From above Chicago/Halsted: ${above.join(", ")}` });
ch.sort((a, b) => a.t - b.t);
const ms = (t) => Math.round(t * 1000), vt = (t) => new Date(ms(t)).toISOString().slice(11, 23);
const base = film.replace(/\.mp4$/, "");
fs.writeFileSync(base + ".chapters.txt", ";FFMETADATA1\n" + ch.map((c, i) => `[CHAPTER]\nTIMEBASE=1/1000\nSTART=${ms(c.t)}\nEND=${ms(i + 1 < ch.length ? ch[i + 1].t : info.duration)}\ntitle=${c.title}\n`).join(""));
fs.writeFileSync(base + ".chapters.vtt", "WEBVTT\n\n" + ch.map((c, i) => `${vt(c.t)} --> ${vt(i + 1 < ch.length ? ch[i + 1].t : info.duration)}\n${c.title}\n`).join("\n"));
console.log(ch.map((c) => `${String(Math.floor(c.t / 60))}:${String(Math.floor(c.t % 60)).padStart(2, "0")}  ${c.title}`).join("\n"));
