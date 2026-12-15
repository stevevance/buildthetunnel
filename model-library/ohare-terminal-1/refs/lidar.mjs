// Sample the 2022 Cook County LiDAR (ISGS DSM and DTM, NAVD88 ftUS -> m) along sections given in local metres about
// [-87.9060, 41.9790] (x east, z south): node model-library/ohare-terminal-1/refs/lidar.mjs <sections.json> <out.csv> [service-year]
// sections.json: [{ name, a: [x, z], b: [x, z], step }]. Prints, per section, the ground (DTM 10th-percentile) and the
// DSM above it every ~3 m, so the vault and ridge profiles can be read off; writes every sample to out.csv.
import fs from "node:fs";
const [secFile, outCsv, which] = process.argv.slice(2);
const LON0 = -87.9060, LAT0 = 41.9790, KX = 111320 * Math.cos(LAT0 * Math.PI / 180), KZ = 111070, FT = 0.3048006096;
const ll = ([x, z]) => [LON0 + x / KX, LAT0 - z / KZ];
const BASE = "https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/";
const SVC = which === "2018" ? { dsm: "IL_Cook_DEM_2018", dtm: "IL_Cook_DTM_2022" } : { dsm: "IL_Cook_DSM_2022", dtm: "IL_Cook_DTM_2022" };
async function samples(svc, pts) {
  const out = new Array(pts.length).fill(NaN);
  for (let i = 0; i < pts.length; i += 80) {
    const chunk = pts.slice(i, i + 80);
    const body = new URLSearchParams({ geometry: JSON.stringify({ points: chunk, spatialReference: { wkid: 4326 } }),
      geometryType: "esriGeometryMultipoint", returnFirstValueOnly: "true", f: "json" });
    for (let tries = 0; tries < 3; tries++) {
      try {
        const r = await fetch(`${BASE}${svc}/ImageServer/getSamples`, { method: "POST", body });
        const j = await r.json();
        for (const s of j.samples || []) out[i + s.locationId] = parseFloat(s.value) * FT;
        break;
      } catch (e) { if (tries === 2) console.error("failed", svc, e.message); }
    }
  }
  return out;
}
const secs = JSON.parse(fs.readFileSync(secFile, "utf8"));
const rows = ["section,d_m,x,z,lon,lat,dtm_m,dsm_m"];
for (const s of secs) {
  const L = Math.hypot(s.b[0] - s.a[0], s.b[1] - s.a[1]), n = Math.round(L / (s.step || 1.5));
  const xz = Array.from({ length: n + 1 }, (_, i) => [s.a[0] + (s.b[0] - s.a[0]) * i / n, s.a[1] + (s.b[1] - s.a[1]) * i / n]);
  const pts = xz.map(ll);
  const [dsm, dtm] = await Promise.all([samples(SVC.dsm, pts), samples(SVC.dtm, pts)]);
  xz.forEach((p, i) => rows.push([s.name, (L * i / n).toFixed(1), p[0].toFixed(1), p[1].toFixed(1), pts[i][0].toFixed(7), pts[i][1].toFixed(7), dtm[i].toFixed(2), dsm[i].toFixed(2)].join(",")));
  const g = dtm.filter(Number.isFinite).sort((a, b) => a - b);
  const g10 = g[Math.floor(g.length * 0.1)];
  const every = Math.max(1, Math.round(3 / (L / n)));
  const prof = xz.map((p, i) => i % every ? null : `${(L * i / n).toFixed(0)}:${(dsm[i] - g10).toFixed(1)}${dtm[i] - g10 > 1.5 ? "^" + (dtm[i] - g10).toFixed(1) : ""}`).filter(Boolean);
  console.log(`${s.name} (${s.a} -> ${s.b}, ${L.toFixed(0)} m) ground ${g10.toFixed(2)} m NAVD88; DSM above ground [^DTM if raised]:`);
  console.log("  " + prof.join(" "));
}
fs.writeFileSync(outCsv, rows.join("\n") + "\n");
