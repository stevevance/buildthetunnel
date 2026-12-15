// Sample the 2022 Cook County DSM and DTM (ISGS) on a grid; write a JSON and print a height map (m above the ground).
//   node model-library/pickens-kane/refs/lidar-grid.mjs W S E N step out.json
import fs from "node:fs";
const [w, s, e, n, step] = process.argv.slice(2, 7).map(Number);
const out = process.argv[7];
const SVC = (m) => `https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_${m}_2022/ImageServer/getSamples`;
const cos = Math.cos(41.889 * Math.PI / 180), dlon = step / (111320 * cos), dlat = step / 111070;
const pts = [];
const cols = Math.floor((e - w) / dlon + 1e-9) + 1;
for (let lat = n; lat >= s; lat -= dlat) for (let c = 0; c < cols; c++) pts.push([+(w + c * dlon).toFixed(7), +lat.toFixed(7)]);
async function sample(model) {
  const vals = new Array(pts.length).fill(NaN);
  const jobs = [];
  for (let i = 0; i < pts.length; i += 80) jobs.push(i);
  for (let k = 0; k < jobs.length; k += 8) await Promise.all(jobs.slice(k, k + 8).map(async (i) => {
    const body = new URLSearchParams({ geometry: JSON.stringify({ points: pts.slice(i, i + 80), spatialReference: { wkid: 4326 } }),
      geometryType: "esriGeometryMultipoint", returnFirstValueOnly: "true", f: "json" });
    for (let t = 0; t < 3; t++) try {
      const j = await (await fetch(SVC(model), { method: "POST", body })).json();
      for (const sm of j.samples) vals[i + sm.locationId] = +sm.value * 0.3048006096;
      return;
    } catch (err) { if (t == 2) console.error(model, i, err.message); }
  }));
  return vals;
}
const dsm = await sample("DSM"), dtm = await sample("DTM");
fs.writeFileSync(out, JSON.stringify({ w, s, e, n, step, cols, pts, dsm, dtm }));
const g = dtm.filter(Number.isFinite).sort((a, b) => a - b)[Math.floor(dtm.length * 0.1)];
console.log("ground (10th pct DTM, m NAVD88)", g.toFixed(2), "cols", cols, "rows", pts.length / cols);
const ch = (h) => !Number.isFinite(h) ? "?" : h < 2 ? "." : h < 36 ? "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"[Math.floor(h)] : "#";
for (let r = 0; r < pts.length / cols; r++) {
  let line = ""; for (let c = 0; c < cols; c++) line += ch(dsm[r * cols + c] - g); console.log(line);
}
