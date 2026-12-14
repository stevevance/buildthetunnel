#!/usr/bin/env node
/*
 * Write into cabride/index.html, from the page's own data (so search engines and readers without JavaScript or sound
 * get the ride too):
 *  - between its <!-- build:videoobject --> markers, the schema.org VideoObject: the video, its length and its
 *    "key moments";
 *  - between its <!-- build:ridetext --> markers, the transcript (Steven, 2026-12-14: not "The ride in words"): every stop with its time (a ?t= link), the story
 *    cards' notes and the announcements (from captions.vtt), in order, in a <details> under the video.
 *
 *   node cabride/build.mjs
 *
 * Run it after every new video or re-export of cabride/data/ (tools/export-web.mjs, tools/chapters.mjs --page), and
 * when UPLOAD_DATE below changes. Each station is a Clip, from its chapter's time to the next station's, linked as
 * ?t=<seconds> (app.js starts the film there). (SEO audit, 2026-12-13.)
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DIR = path.dirname(fileURLToPath(import.meta.url));
const SITE = "https://explore.buildthetunnelchicago.org", PAGE = `${SITE}/cabride/`;
const UPLOAD_DATE = "2026-12-14T01:13:00-06:00";   // when this video (cabride-v6, from v17) went on the page

const film = JSON.parse(fs.readFileSync(path.join(DIR, "data/film.json"), "utf8"));
const { chapters } = JSON.parse(fs.readFileSync(path.join(DIR, "data/chapters.json"), "utf8"));
const config = fs.readFileSync(path.join(DIR, "config.js"), "utf8");
const media = config.match(/MEDIA_BASE = "([^"]+)"/)[1], file = config.match(/r2: MEDIA_BASE \+ "([^"]+)"/)[1];

const length = film.clipEnd - film.clipStart, iso = (s) => `PT${Math.floor(s / 60)}M${Math.round(s % 60)}S`;
const stations = chapters.filter((c) => c.kind === "station").sort((a, b) => a.t - b.t);
const clips = stations.map((c, i) => {
  const start = Math.max(0, Math.round(c.t - film.clipStart)), end = Math.round((stations[i + 1]?.t ?? film.clipEnd) - film.clipStart);
  return { "@type": "Clip", name: c.name, startOffset: start, endOffset: Math.max(end, start + 1), url: `${PAGE}?t=${start}` };
});
const ld = {
  "@context": "https://schema.org", "@type": "VideoObject",
  name: "CrossTowner cab ride: Woodlawn to Rogers Park",
  description: "A rendered cab ride on the proposed CrossTowner X1, from 63rd St in Woodlawn to Howard/Clark in Rogers Park: "
    + "up the Metra Electric, through a new tunnel under downtown Chicago (the Clinton–Roosevelt Connector) and out along "
    + "the Union Pacific North line, sped up, with a stop for a 360-degree view over Chicago/Halsted.",
  thumbnailUrl: [`${PAGE}img/poster.jpg`, `${PAGE}img/og.jpg`],
  uploadDate: UPLOAD_DATE,
  duration: iso(length),
  contentUrl: media + file,
  inLanguage: "en",
  isFamilyFriendly: true,
  creator: { "@type": "Person", name: "Steven Vance", url: "https://stevevance.net/", sameAs: ["https://www.stevencanplan.com/"] },
  hasPart: clips,
};
const block = `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>`;

// ---- the transcript ----
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const story = JSON.parse(fs.readFileSync(path.join(DIR, "data/story.json"), "utf8"));
const vtt = fs.readFileSync(path.join(DIR, "data/captions.vtt"), "utf8");
const secs = (h) => { const [a, b, c] = h.split(":"); return +a * 3600 + +b * 60 + +c; };
const cues = [...vtt.matchAll(/(\d\d:\d\d:\d\d\.\d+) --> [^\n]+\n([\s\S]*?)(?:\n\n|$)/g)]
  .map(([, from, text]) => ({ t: secs(from) + film.clipStart, text: text.trim().replace(/\n/g, " ") }));
const cardText = (c) => c.trip
  ? `${c.trip.from} to ${c.trip.to}: ${c.trip.today} minutes today, ${c.trip.with} with CrossTowner, ${c.trip.today - c.trip.with} minutes faster.${c.note ? ` (${c.note})` : ""}`
  : c.cta ? "Plan your own trip with the trip planner." : c.text;
const stops = stations.map((c, i) => {
  const t0 = i ? c.t : -Infinity, t1 = stations[i + 1]?.t ?? Infinity;
  const cards = story.filter((q) => q.from >= t0 && q.from < t1 && (q.text || q.trip || q.cta));
  const said = cues.filter((q) => q.t >= t0 && q.t < t1);
  const start = Math.max(0, Math.round(c.t - film.clipStart));
  return `<li><h3 class="rt-stop"><a href="?t=${start}">${esc(c.name)}</a> <span class="rt-time">${clock(start)}</span></h3>
${cards.map((q) => `<p class="rt-card">${q.kicker ? `<b class="rt-kicker">${esc(q.kicker)}</b> ` : ""}${esc(cardText(q))}</p>`).join("\n")}
${said.length ? `<ul class="rt-said">${said.map((q) => `<li>“${esc(q.text)}”</li>`).join("")}</ul>` : ""}</li>`;
}).join("\n");
const rideText = `<details class="ride-text" id="ride-text">
  <summary><h2 class="h6 d-inline">Transcript</h2> <span class="text-secondary small">each stop, with its notes and announcements</span></summary>
  <ol class="rt-stops">
${stops}
  </ol>
</details>`;

const htmlPath = path.join(DIR, "index.html");
let html = fs.readFileSync(htmlPath, "utf8");
const put = (name, inner) => {
  const re = new RegExp(`(<!-- build:${name}[^>]*-->)[\\s\\S]*?(<!-- \\/build:${name} -->)`);
  if (!re.test(html)) throw new Error(`no <!-- build:${name} --> markers in cabride/index.html`);
  html = html.replace(re, `$1\n${inner}\n$2`);
};
put("videoobject", block);
put("ridetext", rideText);
fs.writeFileSync(htmlPath, html);
console.log(`VideoObject: ${iso(length)}, ${clips.length} clips, ${file}; transcript: ${stations.length} stops, ${cues.length} announcements`);
