// List (and optionally fetch at 1600 px) the files in Wikimedia Commons categories, with author, license and date:
//   node model-library/ohare-terminal-1/refs/commons.mjs list "Category:..." [...]
//   node model-library/ohare-terminal-1/refs/commons.mjs get <outdir> "File:..." [...]
import fs from "node:fs";
import path from "node:path";
const API = "https://commons.wikimedia.org/w/api.php";
const UA = { "User-Agent": "ChicagoCityscapeModelRefs/1.0 (models droplet; contact via chicagocityscape.com)" };
const [cmd, ...rest] = process.argv.slice(2);
const strip = (s) => (s || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
async function info(titles) {
  const u = `${API}?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=1600&titles=${encodeURIComponent(titles.join("|"))}`;
  const r = await fetch(u, { headers: UA });
  if (r.status !== 200) throw new Error("HTTP " + r.status);
  return Object.values((await r.json()).query.pages);
}
if (cmd === "list") {
  for (const cat of rest) {
    const u = `${API}?action=query&format=json&list=categorymembers&cmtype=file&cmlimit=200&cmtitle=${encodeURIComponent(cat)}`;
    const r = await fetch(u, { headers: UA });
    if (r.status !== 200) { console.log(cat, "HTTP", r.status); continue; }
    const files = (await r.json()).query.categorymembers.map((m) => m.title);
    console.log(cat, files.length);
    for (let i = 0; i < files.length; i += 40) {
      for (const p of await info(files.slice(i, i + 40))) {
        const ii = p.imageinfo?.[0], m = ii?.extmetadata || {};
        console.log(` ${p.title} | ${ii?.width}x${ii?.height} | ${strip(m.LicenseShortName?.value)} | ${strip(m.Artist?.value).slice(0, 40)} | ${strip(m.DateTimeOriginal?.value).slice(0, 10)} | ${strip(m.ImageDescription?.value).slice(0, 90)}`);
      }
    }
  }
} else if (cmd === "get") {
  const [outDir, ...titles] = rest;
  fs.mkdirSync(outDir, { recursive: true });
  for (const p of await info(titles)) {
    const ii = p.imageinfo?.[0], m = ii?.extmetadata || {};
    const r = await fetch(ii.thumburl, { headers: UA });
    if (r.status !== 200) { console.log(p.title, "HTTP", r.status); continue; }
    const name = p.title.replace(/^File:/, "").replace(/[^\w.-]+/g, "_");
    fs.writeFileSync(path.join(outDir, name), Buffer.from(await r.arrayBuffer()));
    console.log(JSON.stringify({ file: name, url: ii.descriptionurl, author: strip(m.Artist?.value), license: strip(m.LicenseShortName?.value), date: strip(m.DateTimeOriginal?.value), desc: strip(m.ImageDescription?.value).slice(0, 200) }));
    await new Promise((res) => setTimeout(res, 1500));
  }
}
