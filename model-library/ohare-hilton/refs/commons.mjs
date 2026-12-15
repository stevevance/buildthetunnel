// Search Wikimedia Commons for openly licensed photos of the Hilton Chicago O'Hare and save 1600 px copies.
// node model-library/ohare-hilton/refs/commons.mjs  -> model-library/ohare-hilton/refs/commons.json and wm-N.jpg
import fs from "node:fs";
const DIR = new URL(".", import.meta.url).pathname;
const UA = { "User-Agent": "ChicagoCityscapeModels/1.0 (modeling refs; steven@chicagocityscape.com)" };
const qs = ["Hilton Chicago O'Hare", "O'Hare Hilton", "Hilton O'Hare hotel", "O'Hare airport hotel Hilton"];
const seen = new Map();
for (const q of qs) {
  const u = "https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=20" +
    "&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=1600&gsrsearch=" + encodeURIComponent(q);
  const r = await fetch(u, { headers: UA });
  if (!r.ok) { console.log(q, "HTTP", r.status); continue; }
  const j = await r.json();
  for (const p of Object.values(j.query?.pages || {})) {
    const ii = p.imageinfo?.[0]; if (!ii) continue;
    const m = ii.extmetadata || {};
    seen.set(p.title, { title: p.title, page: ii.descriptionurl, thumb: ii.thumburl, w: ii.width, h: ii.height,
      license: m.LicenseShortName?.value, author: (m.Artist?.value || "").replace(/<[^>]+>/g, "").trim(),
      date: (m.DateTimeOriginal?.value || "").replace(/<[^>]+>/g, "").slice(0, 20),
      desc: (m.ImageDescription?.value || "").replace(/<[^>]+>/g, "").slice(0, 160) });
  }
}
const list = [...seen.values()].filter((x) => /hilton/i.test(x.title + x.desc));
fs.writeFileSync(DIR + "commons.json", JSON.stringify(list, null, 1));
let n = 0;
for (const x of list.slice(0, 10)) {
  if (!/CC0|CC BY|Public domain|PDM/i.test(x.license || "")) { console.log("skip", x.license, x.title); continue; }
  const r = await fetch(x.thumb, { headers: UA });
  if (!r.ok) { console.log("HTTP", r.status, x.title); continue; }
  x.file = `wm-${++n}.jpg`;
  fs.writeFileSync(DIR + x.file, Buffer.from(await r.arrayBuffer()));
  console.log(x.file, "|", x.title, "|", x.license, "|", x.author.slice(0, 40), "|", x.date, "|", x.desc.slice(0, 90));
  await new Promise((s) => setTimeout(s, 1500));
}
fs.writeFileSync(DIR + "commons.json", JSON.stringify(list, null, 1));
console.log(list.length, "matches,", n, "saved");
