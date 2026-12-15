// node model-library/chicago-halsted-area/refs/extract.mjs (from the project root): the city layer's OSM buildings (assets/city-wide.js,
// city-corridor.js; Overpass was refused on the droplet) within R m of the Chicago/Halsted stop, less those inside another
// model's site. Writes model-library/chicago-halsted-area/refs/osm-city.json: footprints as flat x,z metres from the stop (film-origin
// scale), with the city layer's height, name and index.
import fs from "node:fs";
const FILM = [-87.620063, 41.863968], STOP = [-87.647364, 41.895754], R = 430;
const KF = 111320 * Math.cos(FILM[1] * Math.PI / 180);
const SX = (STOP[0] - FILM[0]) * KF, SZ = (FILM[1] - STOP[1]) * 111070;
const inside = (x, z, p) => { let c = false; const n = p.length / 2; for (let i = 0, j = n - 1; i < n; j = i++) { const x1 = p[2 * i], z1 = p[2 * i + 1], x2 = p[2 * j], z2 = p[2 * j + 1]; if ((z1 > z) !== (z2 > z) && x < x1 + (z - z1) * (x2 - x1) / (z2 - z1)) c = !c; } return c; };
const flat = (r) => Array.isArray(r[0]) ? r.flat() : r;
const sites = [];
const MODS = [["north-portal", "northPortalSite"], ["ohio-feeder", "ohioFeederSite"], ["chicago-700w", "chicago700wSite"], ["prairie-material", "prairieMaterialSite"],
  ["halsted-pointe", "halstedPointeSite"], ["salt-shed", "saltShedSite"], ["target-division", "targetDivisionSite"], ["elizabeth-410", "elizabeth410Site"],
  ["foundry-park", "foundryParkSite"], ["low-line", "lowLineSite"], ["pickens-kane", "pickensKaneSite"], ["ogilvie-embankment", "ogilvieEmbankmentSite"],
  ["chicago-halsted-viaducts", "chicagoHalstedViaductsSite"], ["chicago-halsted-viaducts", "chicagoHalstedViaductsBuildingFootprints"]];
for (const [f, fn] of MODS) {
  try { const m = await import(fs.existsSync(new URL(`../../../brag-output/2026-11-24-cab-ride-hyde-rogers/model-library/${f}/${f}.js`, import.meta.url)) ? `../../../brag-output/2026-11-24-cab-ride-hyde-rogers/model-library/${f}/${f}.js` : `../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/${f}.js`); const s = m[fn](FILM); const rings = (Array.isArray(s[0]) ? s : [s]).map(flat); sites.push(...rings.map((r) => ({ f, r }))); console.log(f, fn, rings.length, "rings"); }
  catch (e) { console.log("site failed", f, e.message.slice(0, 80)); }
}
{ // Bally's: the casino site and the Phase 1 employee car park, as cab-ride.js clears them (its SITE, from ballysPlan)
  const PLAN = (await import("../../ballys-chicago/ballys-chicago.js")).ballysPlan(FILM);
  sites.push({ f: "ballys", r: [[1003, 15], [520, 15], [520, 300], [490, 300], [490, 470], [560, 470], [626, 402], [1003, 400]].flatMap(([a, b]) => PLAN(a, b)) });
  console.log("ballys site ll:", JSON.stringify(sites.at(-1).r.reduce((o, v, i, r) => i % 2 ? o : [...o, [(FILM[0] + v / KF).toFixed(5), (FILM[1] - r[i + 1] / 111070).toFixed(5)]], [])));
}
const seen = new Set(), out = [], dropped = {};
for (const file of ["city-wide", "city-corridor"]) {
  const C = (await import(`../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/${file}.js`)).default;
  C.buildings.forEach((b, k) => {
    const p = b.p, n = p.length / 2; let cx = 0, cz = 0, a = 0;
    for (let i = 0; i < n - 1; i++) { cx += p[2 * i]; cz += p[2 * i + 1]; a += p[2 * i] * p[2 * i + 3] - p[2 * i + 2] * p[2 * i + 1]; }
    cx /= n - 1; cz /= n - 1;
    if (Math.hypot(cx - SX, cz - SZ) > R) return;
    const key = Math.round(cx) + "," + Math.round(cz) + "," + Math.round(Math.abs(a));
    if (seen.has(key)) return; seen.add(key);
    const hit = sites.find((s) => inside(cx, cz, s.r));
    if (hit) { dropped[hit.f] = (dropped[hit.f] || 0) + 1; return; }
    out.push({ src: file, i: b.i ?? k, n: b.n || "", h: b.h, m: b.m, area: +Math.abs(a / 2).toFixed(0), cx: +(cx - SX).toFixed(1), cz: +(cz - SZ).toFixed(1),
      p: p.map((v, i) => +(i % 2 ? v - SZ : v - SX).toFixed(2)) });
  });
}
fs.writeFileSync("model-library/chicago-halsted-area/refs/osm-city.json", JSON.stringify(out));
console.log("kept", out.length, "dropped", JSON.stringify(dropped), "keys", Object.keys((await import("../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/city-wide.js")).default.buildings[0]).join(","));
// WaterSaver: north of Erie (41.8939), Halsted (-87.6474) to Union (-87.6450)
const ll = (b) => [(STOP[0] + b.cx / KF).toFixed(5), (STOP[1] - b.cz / 111070).toFixed(5)];
console.log("Erie-Huron, Halsted-Union:", JSON.stringify(out.filter((b) => { const [lo, la] = ll(b).map(Number); return la > 41.8935 && la < 41.8950 && lo > -87.6478 && lo < -87.6445; }).map((b) => [b.i, b.n, b.h, b.area, ...ll(b)])));
console.log("named:", JSON.stringify(out.filter((b) => b.n).map((b) => [b.n, b.h, b.area])));
console.log("biggest:", JSON.stringify(out.slice().sort((a, b) => b.area - a.area).slice(0, 25).map((b) => [b.i, b.h, b.area, b.cx, b.cz])));
