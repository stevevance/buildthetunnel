// Compact map layers for the Arlington Heights -> Union Station artifact, written as data.js (window.MAPDATA).
import fs from "node:fs";
const S = process.argv[2], R = "/Users/stevevance/Sites/BuildTheTunnel";
const K = 1e5, q = ([x, y]) => [Math.round(x * K), Math.round(y * K)];
const MX = 82900, MY = 110574;
// Douglas-Peucker in meters
function dp(pts, tol) {
  if (pts.length < 3) return pts;
  const [a, b] = [pts[0], pts.at(-1)]; let md = 0, mi = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const p = pts[i], dx = (b[0] - a[0]) * MX, dy = (b[1] - a[1]) * MY, px = (p[0] - a[0]) * MX, py = (p[1] - a[1]) * MY, L = dx * dx + dy * dy;
    const t = L ? Math.max(0, Math.min(1, (px * dx + py * dy) / L)) : 0, d = Math.hypot(px - t * dx, py - t * dy);
    if (d > md) { md = d; mi = i; }
  }
  return md > tol ? dp(pts.slice(0, mi + 1), tol).slice(0, -1).concat(dp(pts.slice(mi), tol)) : [a, b];
}
// encode a line as flat ints: first point absolute, then deltas
const enc = (pts, tol) => { const p = dp(pts, tol).map(q); const o = [...p[0]]; for (let i = 1; i < p.length; i++) o.push(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return o; };
const inBox = ([x, y], b) => x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3];
const D = {};
// overview layers
const OV = [-88.02, 41.85, -87.58, 42.11];
const lines = JSON.parse(fs.readFileSync(R + "/planner/data/lines.json"));
D.rail = Object.entries(lines).filter(([k]) => !/^X|^Y$|^RLE$/.test(k)).flatMap(([k, ls]) => ls.filter(l => l.some(p => inBox(p, OV))).map(l => enc(l, 40)));
D.upnw = lines["UP-NW"].map(l => enc(l, 15));
D.x3 = lines["X3"].map(l => enc(l, 15));
D.city = JSON.parse(fs.readFileSync("/Users/stevevance/GIS/communityarea.geojson")).features.flatMap(f => f.geometry.coordinates.map(p => enc(p[0], 60)));
D.hydro = JSON.parse(fs.readFileSync(R + "/analysis/data/hydro.geojson")).features.filter(f => f.geometry.type === "Polygon").map(f => enc(f.geometry.coordinates[0], 40)).filter(e => e.length > 6);
const drive = JSON.parse(fs.readFileSync(S + "/ah_drive_house.json")); D.drive = enc(drive.coords, 20);
// X3 stops from Arlington Heights to Union Station
const stops = Object.fromEntries(fs.readFileSync(R + "/analysis/crosstowner_xroutes_gtfs/stops.txt", "utf8").trim().split("\n").slice(1).map(l => l.split(",")).map(f => [f[1], [+f[3], +f[2]]]));
D.stops = ["Arlington Heights", "Mount Prospect", "Cumberland", "Des Plaines", "Dee Road", "Park Ridge", "Edison Park", "Norwood Park", "Gladstone Park", "Jefferson Park", "Montrose (Mayfair)", "Irving Park/Keeler", "Belmont/Kedzie", "Western/Logan", "Clybourn", "Division/Elston", "Chicago/Halsted (Bally's)", "Randolph/Clinton (Ogilvie)", "Union Station"].map(n => [n, ...q(stops[n])]);
// walkshed + context streets
const idx = JSON.parse(fs.readFileSync(R + "/planner/data/walk/index.json")), g = idx.grid;
function streets(b) {
  const out = [], seen = new Set();
  for (const t of idx.tiles) {
    const [ti, tj] = t.split("_").map(Number), bx = g.lon0E6 + ti * g.dLonE6, by = g.lat0E6 + tj * g.dLatE6;
    if (bx / 1e6 > b[2] || (bx + g.dLonE6) / 1e6 < b[0] || by / 1e6 > b[3] || (by + g.dLatE6) / 1e6 < b[1]) continue;
    for (const e of JSON.parse(fs.readFileSync(`${R}/planner/data/walk/t/${t}.json`)).e) {
      if (e[0] && seen.has(e[0])) continue; if (e[0]) seen.add(e[0]);
      const pts = []; let x = bx + e[3], y = by + e[4]; pts.push([x / 1e6, y / 1e6]);
      for (let k = 5; k < e.length; k += 2) { x += e[k]; y += e[k + 1]; pts.push([x / 1e6, y / 1e6]); }
      if (pts.some(p => inBox(p, b))) out.push(enc(pts, 3));
    }
  }
  return out;
}
const ws = f => JSON.parse(fs.readFileSync(f)).features[0].geometry.coordinates;
const box = (ls, m) => { const xs = ls.flat().map(p => p[0]), ys = ls.flat().map(p => p[1]); return [Math.min(...xs) - m * 1.33, Math.min(...ys) - m, Math.max(...xs) + m * 1.33, Math.max(...ys) + m]; };
const ah = ws(S + "/ah_walk738.geojson"), us = ws(S + "/us_walk738.geojson");
// both end maps get the same size and scale: a box centered on each walkshed, sized to fit the larger one
const ext = ls => { const xs = ls.flat().map(p => p[0]), ys = ls.flat().map(p => p[1]); return { cx: (Math.min(...xs) + Math.max(...xs)) / 2, cy: (Math.min(...ys) + Math.max(...ys)) / 2, hx: (Math.max(...xs) - Math.min(...xs)) / 2 * MX, hy: (Math.max(...ys) - Math.min(...ys)) / 2 * MY }; };
const ea = ext(ah), eu = ext(us), H = Math.max(ea.hx, ea.hy, eu.hx, eu.hy) + 120;   // meters, square
const sq = e => [e.cx - H / MX, e.cy - H / MY, e.cx + H / MX, e.cy + H / MY];
D.ahBox = sq(ea); D.usBox = sq(eu);
D.ahWalk = ah.map(l => enc(l, 2)); D.ahStreets = streets(D.ahBox);
D.usWalk = us.map(l => enc(l, 2)); D.usStreets = streets(D.usBox);
D.ahStation = q([-87.9836, 42.0842]); D.usStation = q([-87.6389, 41.8789]); D.otc = q(stops["Randolph/Clinton (Ogilvie)"]); D.sears = q(drive.dest); D.house = q(drive.origin);
D.ov = OV;
const js = "window.MAPDATA=" + JSON.stringify(D) + ";";
fs.writeFileSync(S + "/data.js", js);
console.log("data.js", (js.length / 1024).toFixed(0), "KB;", Object.entries(D).map(([k, v]) => k + ":" + (Array.isArray(v) ? v.length : "")).join(" "));
