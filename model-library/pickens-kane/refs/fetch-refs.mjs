// Fetch orthophoto crops of the site (Cook County imagery) and search Wikimedia Commons / Flickr for photos.
//   node model-library/pickens-kane/refs/fetch-refs.mjs
import fs from "node:fs";
const DIR = "refs/pickens-kane";
const UA = { "User-Agent": "BuildTheTunnel-modeler/1.0 (cab-ride film)" };
const bbox = "-87.6465,41.8886,-87.6440,41.8902";
async function tryJson(url) { try { const r = await fetch(url, { headers: UA }); const t = await r.text(); try { return JSON.parse(t); } catch { return { status: r.status, text: t.slice(0, 120) }; } } catch (e) { return { err: e.message }; } }
const SERVICES = [["CookOrtho2025", "https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer/exportImage"],
  ["CookOrtho2023", "https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2023/ImageServer/exportImage"],
  ["NAIP", "https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPImagery/ImageServer/exportImage"]];
for (const [year, base] of SERVICES) {
  {
    const kind = "";
    const url = `${base}?bbox=${bbox}&bboxSR=4326&imageSR=3857&size=1200,1000&format=jpg&f=image`;
    try {
      const r = await fetch(url, { headers: UA, signal: AbortSignal.timeout(25000) });
      const buf = Buffer.from(await r.arrayBuffer());
      if (r.ok && buf[0] === 0xff) { fs.writeFileSync(`${DIR}/ortho-${year}.jpg`, buf); console.log("saved", year, kind, buf.length); break; }
      else console.log("no", year, kind, r.status, buf.slice(0, 80).toString());
    } catch (e) { console.log("err", year, kind, e.message); }
  }
}
for (const q of ["Pickens-Kane", "Pickens Kane Chicago", "Milwaukee Kinzie Chicago", "Blommer Chocolate Chicago"]) {
  const c = await tryJson(`https://commons.wikimedia.org/w/api.php?action=query&list=search&srnamespace=6&srlimit=15&format=json&srsearch=${encodeURIComponent(q)}`);
  console.log("commons", q, JSON.stringify(c.query?.search?.map((s) => s.title) ?? c));
}
