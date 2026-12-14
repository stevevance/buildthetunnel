#!/usr/bin/env node
/*
 * Write the cab ride page's schema.org VideoObject into cabride/index.html (between its <!-- build:videoobject -->
 * markers), from the page's own data, so search engines can show the video, its length and its "key moments":
 *
 *   node cabride/build-ld.mjs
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
  creator: { "@type": "Person", name: "Steven Vance" },
  hasPart: clips,
};
const block = `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>`;
const htmlPath = path.join(DIR, "index.html");
const html = fs.readFileSync(htmlPath, "utf8"), re = /(<!-- build:videoobject[^>]*-->)[\s\S]*?(<!-- \/build:videoobject -->)/;
if (!re.test(html)) throw new Error("no <!-- build:videoobject --> markers in cabride/index.html");
fs.writeFileSync(htmlPath, html.replace(re, `$1\n${block}\n$2`));
console.log(`VideoObject: ${iso(length)}, ${clips.length} clips, ${file}`);
