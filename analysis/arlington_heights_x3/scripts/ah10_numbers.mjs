// Arlington Heights 10-min walkshed: population, workers living there, commuters to Union Station's 10-min walkshed,
// and an estimate of workers in 1-2 unit and 1-4 unit buildings from ACS 2023 B25024 shares by block group.
import fs from "node:fs"; import zlib from "node:zlib";
const S = process.argv[2];
const env = Object.fromEntries(fs.readFileSync("/Users/stevevance/Sites/BuildTheTunnel/.env", "utf8").split("\n").filter(l => /^\w+=/.test(l)).map(l => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1).trim()]));
const K = env.CENSUS_API_KEY;
const home = new Set(JSON.parse(fs.readFileSync(S + "/ah_blocks738.json"))["Arlington Heights"].map(b => b[0]));
const work = new Set(JSON.parse(fs.readFileSync(S + "/us_blocks738.json"))["Chicago Union Station"].map(b => b[0]));
const tracts = [...new Set([...home].map(g => g.slice(5, 11)))];
let pop = 0; const bgShare = {};
for (const t of tracts) {
  const j = await (await fetch(`https://api.census.gov/data/2020/dec/pl?get=P1_001N&for=block:*&in=state:17&in=county:031&in=tract:${t}&key=${K}`)).json();
  for (const [p, s, c, tr, b] of j.slice(1)) if (home.has(s + c + tr + b)) pop += +p;
  // B25024: 001 total, 002 1 detached, 003 1 attached, 004 2 units, 005 3-4 units
  const a = await (await fetch(`https://api.census.gov/data/2023/acs/acs5?get=B25024_001E,B25024_002E,B25024_003E,B25024_004E,B25024_005E&for=block%20group:*&in=state:17&in=county:031&in=tract:${t}&key=${K}`)).json();
  for (const [tot, d1, a1, u2, u34, s, c, tr, bg] of a.slice(1)) bgShare[s + c + tr + bg] = { tot: +tot, s12: (+d1 + +a1 + +u2) / +tot, s14: (+d1 + +a1 + +u2 + +u34) / +tot };
}
let liv = 0, toUS = 0, w12 = 0, w14 = 0, units = 0, u12 = 0, u14 = 0;
for (const l of zlib.gunzipSync(fs.readFileSync(S + "/lodes/il_od_main_JT00_2023.csv.gz")).toString().split("\n")) {
  const f = l.split(","); if (!f[1] || !home.has(f[1])) continue; const n = +f[2], sh = bgShare[f[1].slice(0, 12)];
  liv += n; if (work.has(f[0])) toUS += n; if (sh && sh.tot) { w12 += n * sh.s12; w14 += n * sh.s14; }
}
const bgs = new Set([...home].map(g => g.slice(0, 12)));
for (const b of bgs) { const s = bgShare[b]; if (s) { units += s.tot; u12 += s.tot * s.s12; u14 += s.tot * s.s14; } }
console.log(JSON.stringify({ blocks: home.size, blockGroups: bgs.size, population2020: pop, workersLiving: liv, toUnionStation10: toUS,
  estWorkers_1to2units: Math.round(w12), estWorkers_1to4units: Math.round(w14),
  bgUnits: units, bgShare1to2: +(u12 / units).toFixed(3), bgShare1to4: +(u14 / units).toFixed(3) }));
