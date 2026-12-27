#!/usr/bin/env node
/*
 * Build driving.html: the CrossTowner trips that beat driving at 8 AM by the
 * widest margin, with how many people make each commute today.
 *
 *   node analysis/build_vs_driving.js
 *
 * Reads analysis/results/x_vs_driving.csv and x_vs_driving_summary.json, made
 * by the pipeline in analysis/vs_driving/ (see its README.md): planner travel
 * times, Mapbox 8 AM drive times + parking, and LODES commuters. The page is
 * static HTML with an inline SVG map: rerun this script to refresh it. It also
 * writes the full table's data, which the page loads when a reader gets to it
 * (DataTables): data/driving-trips.json, and data/crosstowner-vs-driving-trips.csv
 * for the download button.
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const DATA = path.join(ROOT, "planner", "data");
const RESULTS = path.join(__dirname, "results");
const SITE = "https://explore.buildthetunnelchicago.org/";
const TOP_N = 25, PEOPLE_N = 12;

const readJSON = (p) => JSON.parse(fs.readFileSync(p, "utf8"));
function readCSV(file) {
  const row = (l) => { const o = []; let c = "", q = false; for (let i = 0; i < l.length; i++) { const ch = l[i]; if (q && ch === '"' && l[i + 1] === '"') { c += '"'; i++; } else if (ch === '"') q = !q; else if (ch === "," && !q) { o.push(c); c = ""; } else c += ch; } o.push(c); return o; };
  const lines = fs.readFileSync(file, "utf8").trim().split("\n"), H = row(lines[0]);
  return lines.slice(1).map((l) => Object.fromEntries(row(l).map((v, i) => [H[i], v])));
}
const ROWS = readCSV(path.join(RESULTS, "x_vs_driving.csv")).map((r) => {
  for (const k of ["miles", "today_min", "crosstowner_min", "drive_min", "drive_park_min", "drive_mi", "saved_min", "commuters", "olat", "olon", "dlat", "dlon"])
    r[k] = r[k] === "" ? null : +r[k];
  return r;
});
const SUM = readJSON(path.join(RESULTS, "x_vs_driving_summary.json"));
const LINES = readJSON(path.join(DATA, "lines.json"));
const STATIONS = Object.fromEntries(readJSON(path.join(DATA, "stations.json")).map((s) => [s.id, s]));

/* ---- labels (kept in step with planner/app.js and build_popular_routes.js) ---- */
const METRA_LINES = { "ME": "Metra Electric", "UP-N": "Union Pacific North", "UP-NW": "Union Pacific Northwest", "UP-W": "Union Pacific West",
  "BNSF": "BNSF", "RI": "Rock Island", "MD-N": "Milwaukee District North", "MD-W": "Milwaukee District West",
  "NCS": "North Central Service", "SWS": "SouthWest Service", "HC": "Heritage Corridor" };
const CTA_LINES = { "Red": "Red Line", "Blue": "Blue Line", "G": "Green Line", "Brn": "Brown Line", "Org": "Orange Line",
  "P": "Purple Line", "Pink": "Pink Line", "Y": "Yellow Line" };
const CROSSTOWNER_RENAME = { "UP-N": "A Line", "UP-NW": "C Line", "MD-N": "E Line", "NCS": "G Line", "MD-W": "J Line",
  "UP-W": "K Line", "BNSF": "M Line", "HC": "P Line", "SWS": "Q Line", "RI": "R Line", "ME": "U Line" };
function routeLabel(tok) {   // scenario network names
  if (CROSSTOWNER_RENAME[tok]) return CROSSTOWNER_RENAME[tok];
  if (/^X[1-6]$/.test(tok)) return tok;
  if (/^rle$/i.test(tok)) return "Red Line Extension";
  if (METRA_LINES[tok]) return METRA_LINES[tok];
  if (CTA_LINES[tok]) return CTA_LINES[tok];
  if (/^\d+[A-Za-z]?$/.test(tok) || /^[A-Za-z]\d+$/.test(tok)) return "Bus " + tok;
  return tok;
}
const isX = (code) => /^X[1-6]$/.test(code);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fmt = (n) => Math.round(n).toLocaleString("en-US");

/* ---- map: X lines, water, and dots where the wins start and end ---------- */
// Local equirectangular projection in km (x east, y south), as in build_popular_routes.js.
const LAT0 = 41.85, LON0 = -87.65;
const KX = 111.32 * Math.cos(LAT0 * Math.PI / 180), KY = 111.07;
const proj = (lon, lat) => [(lon - LON0) * KX, -(lat - LAT0) * KY];
const n2 = (v) => (Math.round(v * 100) / 100).toString();
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const pathD = (pts) => "M" + pts.map((p) => n2(p[0]) + " " + n2(p[1])).join("L");
function thin(pts, km) {
  const out = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) if (dist(pts[i], out[out.length - 1]) > km) out.push(pts[i]);
  out.push(pts[pts.length - 1]);
  return out;
}
function hydroD() {   // City of Chicago "Hydro" layer: Lake Michigan, rivers, lagoons
  let d = "";
  readJSON(path.join(__dirname, "data", "hydro.geojson")).features.forEach((f) => {
    const g = f.geometry; if (!g) return;
    const polys = g.type === "Polygon" ? [g.coordinates] : g.type === "MultiPolygon" ? g.coordinates : [];
    polys.forEach((rings) => rings.forEach((ring) => {
      const pts = thin(ring.map((c) => proj(c[0], c[1])), 0.12);
      if (pts.length >= 4) d += pathD(pts) + "Z";
    }));
  });
  return d;
}
const WINS = ROWS.filter((r) => r.saved_min >= 10);
function mapSvg() {
  // how many 10+ minute wins start or end at each station
  const n = {};
  WINS.forEach((r) => { n[r.o] = (n[r.o] || 0) + 1; n[r.d] = (n[r.d] || 0) + 1; });
  const ids = Object.keys(n);
  // frame every station in a 10+ minute win, so the smaller South Side ones show too
  const pts = ids.map((id) => proj(STATIONS[id].lon, STATIONS[id].lat));
  const pad = 2.5, x0 = Math.min(...pts.map((p) => p[0])) - pad, x1 = Math.max(...pts.map((p) => p[0])) + pad;
  const y0 = Math.min(...pts.map((p) => p[1])) - pad, y1 = Math.max(...pts.map((p) => p[1])) + pad;
  const w = x1 - x0, h = y1 - y0, u = w / 100;
  const lineD = (pred) => Object.entries(LINES).filter(([c]) => pred(c))
    .map(([, parts]) => parts.map((p) => pathD(thin(p.map((c) => proj(c[0], c[1])), 0.08))).join("")).join("");
  let s = `<svg viewBox="${[x0, y0, w, h].map(n2).join(" ")}" role="img" aria-label="Map of the stations where CrossTowner trips that beat driving by 10 or more minutes start and end">`;
  s += `<rect x="${n2(x0)}" y="${n2(y0)}" width="${n2(w)}" height="${n2(h)}" style="fill:#f4f6f7"/>`;
  s += `<path d="${hydroD()}" style="fill:#c9dfec;fill-rule:evenodd;stroke:none"/>`;
  s += `<path d="${lineD((c) => !isX(c) && c !== "RLE")}" class="net"/>`;
  s += `<path d="${lineD(isX)}" class="xline"/>`;
  const order = ids.slice().sort((a, b) => n[a] - n[b]);   // big dots on top
  order.forEach((id) => {
    const p = proj(STATIONS[id].lon, STATIONS[id].lat);
    s += `<circle cx="${n2(p[0])}" cy="${n2(p[1])}" r="${n2((0.55 + 0.32 * Math.sqrt(n[id])) * u)}" class="dot"><title>${esc(STATIONS[id].name)}: ${n[id]} ${n[id] === 1 ? "trip" : "trips"}</title></circle>`;
  });
  // Label the busiest stations, greedily: each tries right, left, above and
  // below its dot and takes the first spot that overlaps no placed label, dot
  // of a labeled station, or the map edge; a station with no free spot goes unlabeled.
  const fs_ = 2.7 * u, placed = [];
  const hit = (a, b) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
  ids.slice().sort((a, b) => n[b] - n[a]).slice(0, 14).forEach((id) => {
    const p = proj(STATIONS[id].lon, STATIONS[id].lat), r = (0.55 + 0.32 * Math.sqrt(n[id])) * u;
    const name = STATIONS[id].name.replace(/ \(Bally's\)$/, ""), tw = name.length * fs_ * 0.56, gap = r + 0.6 * u;
    const spots = [
      { x: p[0] + gap, y: p[1] + fs_ * 0.35, a: "start", b: { x0: p[0] + gap, x1: p[0] + gap + tw } },
      { x: p[0] - gap, y: p[1] + fs_ * 0.35, a: "end", b: { x0: p[0] - gap - tw, x1: p[0] - gap } },
      { x: p[0], y: p[1] - gap - fs_ * 0.15, a: "middle", b: { x0: p[0] - tw / 2, x1: p[0] + tw / 2 } },
      { x: p[0], y: p[1] + gap + fs_ * 0.8, a: "middle", b: { x0: p[0] - tw / 2, x1: p[0] + tw / 2 } },
    ];
    for (const sp of spots) {
      const box = { ...sp.b, y0: sp.y - fs_ * 0.85, y1: sp.y + fs_ * 0.2 };
      if (box.x0 < x0 || box.x1 > x1 || box.y0 < y0 || box.y1 > y1) continue;
      if (placed.some((q) => hit(box, q))) continue;
      placed.push(box, { x0: p[0] - r, x1: p[0] + r, y0: p[1] - r, y1: p[1] + r });
      s += `<text x="${n2(sp.x)}" y="${n2(sp.y)}" text-anchor="${sp.a}" font-size="${n2(fs_)}" stroke-width="${n2(0.8 * u)}">${esc(name)}</text>`;
      break;
    }
  });
  return s + "</svg>";
}

/* ---- trip rows --------------------------------------------------------- */
const plannerLink = (r) => "planner/?" + new URLSearchParams({ ol: r.origin, olat: r.olat.toFixed(5), olon: r.olon.toFixed(5),
  dl: r.destination, dlat: r.dlat.toFixed(5), dlon: r.dlon.toFixed(5), sl: "0800" }).toString();
const chips = (routes) => routes.split("|").filter(Boolean).map((t) =>
  `<span class="chip${isX(t) ? " chip-x" : ""}">${esc(routeLabel(t))}</span>`).join('<span class="arr">→</span>');
const people = (n) => n === 0 ? "No one makes this commute today" : n === 1 ? "1 person makes this commute today" : `${fmt(n)} people make this commute today`;

function tripRow(r, i, scale) {
  const pct = (m) => (m / scale * 100).toFixed(2) + "%";
  return `<li class="trip">
    <div class="rank">${i}</div>
    <div class="body">
      <div class="names">${esc(r.origin)} <span class="arr">→</span> ${esc(r.destination)}</div>
      <div class="meta"><span class="routes">${chips(r.routes)}</span> <span class="sep">·</span> ${r.miles} mi apart <span class="sep">·</span> ${people(r.commuters)} <span class="sep">·</span> <a href="${esc(plannerLink(r))}">Plan this trip</a></div>
      <div class="bars" aria-label="CrossTowner ${r.crosstowner_min} minutes; drive and park ${Math.round(r.drive_park_min)} minutes">
        <div class="bar"><span class="seg x" style="width:${pct(r.crosstowner_min)}"></span><b>${r.crosstowner_min} min</b><em>CrossTowner</em></div>
        <div class="bar"><span class="seg car" style="width:${pct(r.drive_min)}"></span><span class="seg park" style="width:${pct(SUM.park_min)}"></span><b>${Math.round(r.drive_park_min)} min</b><em>drive + park</em></div>
      </div>
    </div>
    <div class="saved"><b>${Math.round(r.saved_min)}</b><span>min faster</span></div>
  </li>`;
}

const top = ROWS.slice(0, TOP_N);
const scale = Math.max(...top.map((r) => r.drive_park_min)) * 1.35;   // room for the minutes label, even on a phone
const busiest = WINS.slice().sort((a, b) => b.commuters - a.commuters || b.saved_min - a.saved_min).slice(0, PEOPLE_N);
// name the destination most of them share, if one does
const destCount = {};
busiest.forEach((r) => { destCount[r.destination] = (destCount[r.destination] || 0) + 1; });
const [mainDest, mainN] = Object.entries(destCount).sort((a, b) => b[1] - a[1])[0];
const busiestNote = mainN > busiest.length / 2 ? ` ${mainN} of these ${busiest.length} end at ${esc(mainDest)}, the region's biggest job center.` : "";

/* ---- the full table: JSON for the page, CSV to download ---------------- */
const TABLE_JSON = "data/driving-trips.json", TABLE_CSV = "data/crosstowner-vs-driving-trips.csv";
fs.mkdirSync(path.join(ROOT, "data"), { recursive: true });
// one row per trip, in the page's column order: from, to, miles, today, CrossTowner, drive + park, faster by, people today
fs.writeFileSync(path.join(ROOT, TABLE_JSON), JSON.stringify({ data: ROWS.map((r) =>
  [r.origin, r.destination, r.miles, r.today_min, r.crosstowner_min, Math.round(r.drive_park_min), Math.round(r.saved_min), r.commuters]) }) + "\n");
const CSV_COLS = [["From", "origin"], ["To", "destination"], ["Miles apart", "miles"], ["Transit today (min)", "today_min"], ["CrossTowner (min)", "crosstowner_min"],
  ["CrossTowner routes", (r) => r.routes.split("|").filter(Boolean).map(routeLabel).join(" > ")], ["Drive (min)", "drive_min"], ["Drive + park (min)", "drive_park_min"],
  ["CrossTowner faster by (min)", "saved_min"], ["People making this commute today", "commuters"], ["In the random sample", (r) => +r.random_sample ? "yes" : "no"]];
const cell = (v) => v === null || v === undefined ? "" : /[",\n]/.test(v) ? `"${String(v).replace(/"/g, '""')}"` : String(v);
fs.writeFileSync(path.join(ROOT, TABLE_CSV), [CSV_COLS.map(([h]) => cell(h)), ...ROWS.map((r) => CSV_COLS.map(([, k]) => cell(typeof k === "function" ? k(r) : r[k])))]
  .map((l) => l.join(",")).join("\n") + "\n");
const departDate = new Date(SUM.depart + ":00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });

const TITLE = "Chicago train trips that would beat driving";
const DESC = `A proposed Chicago rail tunnel would beat rush-hour driving on hundreds of trips, by up to ${Math.round(top[0].saved_min)} minutes. See the top ${TOP_N}, with drive times and commuters.`;
const PUBLISHED = "2026-12-10", UPDATED = "2026-12-27";   // change UPDATED by hand when the numbers or the text change
const longDate = (d) => new Date(d + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

/* ---- the link-preview card, img/og-driving.png (needs rsvg-convert: brew install librsvg) ---- */
const CARD = "img/og-driving.png";
{
  const t = top[0], x = 64, full = 690, w = (m) => (m / t.drive_park_min * full).toFixed(1), drive = Math.round(t.drive_park_min);
  const place = (s) => s.replace(/ \(Bally's\)$/, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" font-family="Helvetica Neue, Helvetica, Arial, sans-serif">
<rect width="1200" height="630" fill="#f4f7f8"/><rect width="14" height="630" fill="#0B7285"/>
<g font-weight="700" font-size="64" letter-spacing="-1.5" fill="#12343b"><text x="${x}" y="112">Chicago train trips that</text><text x="${x}" y="184">would beat driving</text></g>
<text x="${x}" y="258" font-size="32" fill="#3d4f55">${esc(place(t.origin))} to ${esc(place(t.destination))}, weekday 8 AM</text>
<rect x="${x}" y="296" width="${w(t.crosstowner_min)}" height="76" rx="8" fill="#0B7285"/><text x="${(x + +w(t.crosstowner_min) + 20).toFixed(1)}" y="347" font-size="38" fill="#12343b"><tspan font-weight="700">${t.crosstowner_min} min</tspan> by CrossTowner</text>
<rect x="${x}" y="392" width="${full}" height="76" rx="8" fill="#c8591f"/><text x="${x + full + 20}" y="443" font-size="38" fill="#12343b"><tspan font-weight="700">${drive} min</tspan> drive + park</text>
<text x="${x}" y="566" font-size="26" fill="#5b6770">CrossTowner is a proposed regional-rail tunnel · explore.buildthetunnelchicago.org</text>
</svg>`;
  const made = require("child_process").spawnSync("rsvg-convert", ["-o", path.join(ROOT, CARD)], { input: svg });
  if (made.status !== 0) console.warn(`${CARD} was not redrawn: ${made.error ? made.error.message : made.stderr}`);
}

/* ---- drive times looked up on the Google Maps website, next to Mapbox's ---- */
const GOOGLE = readJSON(path.join(ROOT, "analysis", "vs_driving", "google_checks.json")).trips.map((g) => {
  const r = ROWS.find((r) => r.origin === g.origin && r.destination === g.destination);
  if (!r) throw new Error(`google_checks.json: no trip ${g.origin} -> ${g.destination}`);
  return { ...g, r, inside: r.drive_min >= g.google_low && r.drive_min <= g.google_high, below: r.drive_min < (g.google_low + g.google_high) / 2 };
});
const NUM = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const gFaster = GOOGLE.filter((g) => g.r.saved_min > 0), gRandom = GOOGLE.filter((g) => +g.r.random_sample);
// the text below says these things, so stop if new checks make them untrue
if (!GOOGLE.every((g) => g.inside)) throw new Error("A Mapbox time is outside Google's range: rewrite the Google Maps paragraph");
if (!gFaster.every((g) => g.r.crosstowner_min < g.google_low + SUM.park_min)) throw new Error("CrossTowner no longer beats the low end of Google's range: rewrite the paragraph");
const googleHtml = `<p>Mapbox isn't the only one predicting traffic, so I looked up ${NUM[GOOGLE.length]} of these trips manually on the Google Maps website, for the same departure time. I chose them to cover different parts of the region before seeing Google's times (except for the top trip, which I'd already looked up), and ${NUM[gRandom.length]} of them came from my random sample.</p>
    <p>Google gives a range instead of a single number. Mapbox's time was inside that range on all ${NUM[GOOGLE.length]}, and below the middle of it on ${NUM[GOOGLE.filter((g) => g.below).length]}, so I don't think Mapbox is exaggerating the traffic. On the ${NUM[gFaster.length]} trips where I found CrossTowner would be faster, it would still be faster at the quickest end of Google's range, plus the ${SUM.park_min} minutes to park.</p>
    <div class="tbl"><table class="table table-sm">
      <thead><tr><th>Drive, before parking</th><th class="text-end">Google Maps</th><th class="text-end">Mapbox</th></tr></thead>
      <tbody>
${GOOGLE.map((g) => `<tr><td>${esc(g.origin)} → ${esc(g.destination)}</td><td class="text-end text-nowrap">${g.google_low}–${g.google_high} min</td><td class="text-end text-nowrap">${Math.round(g.r.drive_min)} min</td></tr>`).join("\n")}
      </tbody>
    </table></div>`;

/* ---- structured data ---- */
const person = { "@type": "Person", name: "Steven Vance" };
const LD = JSON.stringify([
  { "@context": "https://schema.org", "@type": "Article", headline: TITLE, description: DESC, image: SITE + CARD, url: SITE + "driving.html", mainEntityOfPage: SITE + "driving.html",
    datePublished: PUBLISHED, dateModified: UPDATED, author: person, inLanguage: "en" },
  { "@context": "https://schema.org", "@type": "Dataset", name: "CrossTowner and driving times for " + fmt(SUM.checked) + " Chicago-area trips", url: SITE + "driving.html#all",
    description: `Station-to-station times at 8 AM on a weekday for ${fmt(SUM.checked)} trips in the Chicago area: transit today, transit with the proposed CrossTowner rail tunnel, and driving with ${SUM.park_min} minutes to park, with the number of people who make each commute today.`,
    creator: person, datePublished: PUBLISHED, dateModified: UPDATED, spatialCoverage: "Chicago metropolitan area", isAccessibleForFree: true,
    variableMeasured: ["Transit time today (minutes)", "CrossTowner time (minutes)", "Driving time (minutes)", "People making the commute today"],
    distribution: { "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: SITE + TABLE_CSV } },
], null, 1).split("</").join("<\\/");

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<!-- Generated by analysis/build_vs_driving.js. Rerun it to refresh; don't edit by hand. -->
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${TITLE} | CrossTowner</title>
<meta name="description" content="${esc(DESC)}">
<link rel="canonical" href="${SITE}driving.html">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Build the Tunnel">
<meta property="og:title" content="${TITLE}">
<meta property="og:description" content="${esc(DESC)}">
<meta property="og:url" content="${SITE}driving.html">
<meta property="og:image" content="${SITE}${CARD}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="article:published_time" content="${PUBLISHED}">
<meta property="article:modified_time" content="${UPDATED}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">
${LD}
</script>
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet"
      integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous">
<style>
  :root{ --crcl:#0B7285; --car:#c8591f; }
  body{ padding-bottom:3rem; color:#1c2427; }
  .bg-crcl{ background:var(--crcl)!important; }
  header h1{ letter-spacing:-.01em; }
  main{ max-width:780px; }
  h2{ color:var(--crcl); font-size:1.3rem; margin:2.6rem 0 .4rem; padding-top:1.6rem; border-top:1px solid #d7dee2; }
  .lead-sm{ font-size:1.06rem; }
  a{ color:#095c6c; }
  .box{ background:#f4f6f7; border:1px solid #d7dee2; border-radius:8px; padding:1rem 1.15rem; }
  .stats{ display:grid; grid-template-columns:repeat(3,1fr); gap:.7rem; margin:1rem 0; }
  .stat{ background:#fff; border:1px solid #d7dee2; border-radius:10px; padding:.8rem .9rem; }
  .stat .n{ font-size:1.55rem; font-weight:800; color:var(--crcl); line-height:1.05; white-space:nowrap; font-variant-numeric:tabular-nums; }
  .stat .l{ font-size:.8rem; color:#5b6770; margin-top:.25rem; }
  /* map */
  figure.map{ margin:1rem 0 0; }
  figure.map svg{ display:block; width:100%; height:auto; border:1px solid #d7dee2; border-radius:8px; }
  figure.map figcaption{ font-size:.85rem; color:#5b6770; margin-top:.4rem; }
  svg path{ fill:none; stroke-linecap:round; stroke-linejoin:round; }
  svg .net{ stroke:#cfd7db; stroke-width:1.1px; vector-effect:non-scaling-stroke; }
  svg .xline{ stroke:#0B7285; stroke-width:2.4px; vector-effect:non-scaling-stroke; opacity:.75; }
  svg .dot{ fill:#f4a300; stroke:#fff; stroke-width:1.2px; vector-effect:non-scaling-stroke; }
  svg text{ font-family:system-ui,-apple-system,"Segoe UI",sans-serif; font-weight:700; fill:#1c2427; stroke:#f4f6f7; paint-order:stroke; stroke-linejoin:round; }
  /* trip list */
  ol.trips{ list-style:none; padding:0; margin:1rem 0 0; }
  .trip{ display:grid; grid-template-columns:2rem 1fr 4.6rem; gap:.75rem; padding:.9rem 0; border-top:1px solid #e3e8ea; align-items:start; }
  .trip .rank{ font-weight:800; color:#8B979E; font-variant-numeric:tabular-nums; padding-top:.1rem; }
  .trip .body{ min-width:0; }
  .trip .names{ font-weight:700; font-size:1.02rem; }
  .meta{ font-size:.82rem; color:#5b6770; margin:.25rem 0 .45rem; display:flex; flex-wrap:wrap; align-items:center; gap:.25rem .35rem; }
  .sep{ color:#b6c0c5; }
  .chip{ border:1px solid #cfd7da; border-radius:999px; padding:.02rem .5rem; background:#fff; white-space:nowrap; color:#1c2427; }
  .chip-x{ background:var(--crcl); border-color:var(--crcl); color:#fff; font-weight:600; }
  .arr{ color:#8B979E; }
  .bars{ display:grid; gap:.25rem; }
  .bar{ display:flex; align-items:center; height:18px; font-size:.8rem; white-space:nowrap; }
  .bar .seg{ display:block; height:100%; flex:none; }
  .bar .seg.x{ background:var(--crcl); border-radius:3px; }
  .bar .seg.car{ background:var(--car); border-radius:3px 0 0 3px; }
  .bar .seg.park{ background:repeating-linear-gradient(135deg,var(--car) 0 3px,#fff 3px 6px); box-sizing:border-box; border:1px solid var(--car); border-left:0; border-radius:0 3px 3px 0; }
  .bar b{ margin-left:.5rem; font-variant-numeric:tabular-nums; }
  .bar em{ font-style:normal; color:#5b6770; margin-left:.35rem; }
  .saved{ text-align:right; }
  .saved b{ display:block; font-size:1.7rem; font-weight:800; color:#1a7f37; line-height:1; font-variant-numeric:tabular-nums; }
  .saved span{ font-size:.75rem; color:#5b6770; }
  /* tables */
  .tbl{ overflow-x:auto; }
  table{ font-size:.85rem; font-variant-numeric:tabular-nums; }
  th{ white-space:nowrap; }
  #all-wrap{ min-height:41rem; overflow-x:auto; }
  #all-wrap .page-link{ color:#095c6c; }
  #all-wrap .active > .page-link{ background:var(--crcl); border-color:var(--crcl); color:#fff; }
  .method h3{ font-size:1.02rem; font-weight:700; margin:1.4rem 0 .4rem; }
  .method p, .method li{ font-size:.95rem; }
  @media(max-width:560px){
    .stats{ grid-template-columns:1fr 1fr; }
    .stats .stat:last-child{ grid-column:1 / -1; }
    .trip{ grid-template-columns:1.4rem 1fr 3.6rem; gap:.5rem; }
    .saved b{ font-size:1.35rem; }
    .bar em{ display:none; }
  }
  /* the menu: an underline on hover and keyboard focus, like the current page's */
  header nav a{ border-bottom:2px solid transparent; padding-bottom:1px; }
  header nav a:hover, header nav a:focus-visible{ border-bottom-color:#fff; }
</style>
</head>
<body>
<header class="bg-crcl text-white px-3 py-3">
  <div class="mx-auto" style="max-width:780px">
    <h1 class="h4 mb-0">${TITLE}</h1>
    <div class="small">Where a CrossTowner ride would get you to work faster than driving at 8 AM</div>
    <nav class="small mt-2 d-flex flex-wrap gap-3">
      <a href="./" class="text-white text-decoration-none">Home</a>
      <a href="planner/" class="text-white text-decoration-none">Trip planner</a>
      <a href="popular.html" class="text-white text-decoration-none">Popular trips</a>
      <a href="driving.html" class="text-white text-decoration-none fw-semibold" style="border-bottom:2px solid #fff;padding-bottom:1px" aria-current="page">Faster than driving</a>
      <a href="analysis.html" class="text-white text-decoration-none">Analysis</a>
      <a href="videos.html" class="text-white text-decoration-none">Videos</a>
      <a href="models/" class="text-white text-decoration-none">Models</a>
      <a href="signup.html" class="text-white text-decoration-none">Get updates</a>
    </nav>
  </div>
</header>

<main class="mx-auto px-3 mt-4">
  <p class="small text-secondary mb-2">By Steven Vance · Updated <time datetime="${UPDATED}">${longDate(UPDATED)}</time></p>
  <p class="lead-sm"><b>CrossTowner</b> is a <a href="./">proposed regional-rail tunnel for Chicago</a>.
  On some trips across the region, a one-seat CrossTowner ride would beat driving and parking at 8 AM by half an hour or more.
  I checked ${fmt(SUM.checked)} trips against predicted rush-hour drive times, most of them chosen <a href="#method">because they looked promising</a>. These are the ones where the train would save the most time.</p>

  <div class="stats">
    <div class="stat"><div class="n">${fmt(SUM.beat)} trips</div><div class="l">I found where CrossTowner would beat driving and parking</div></div>
    <div class="stat"><div class="n">${fmt(SUM.beat15)} trips</div><div class="l">where it would save 15 minutes or more</div></div>
    <div class="stat"><div class="n">${Math.round(top[0].saved_min)} minutes</div><div class="l">the most time saved: ${esc(top[0].origin)} to ${esc(top[0].destination.replace(/ \(Bally's\)$/, ""))}</div></div>
  </div>

  <div class="box">
    <b>How to read this page</b>
    <ul class="mb-0 mt-1">
      <li>Times are for a weekday 8 AM trip, from one station to another, at least 3 miles apart.</li>
      <li>CrossTowner times come from the <a href="planner/">trip planner</a>, including the wait for a train. Drive times are Mapbox's rush-hour prediction for ${departDate}, plus ${SUM.park_min} minutes to park.</li>
      <li>"People make this commute today" counts workers who live within a 20-minute walk of the first station and work within a 10-minute walk of the second (Census LODES, 2023).</li>
    </ul>
  </div>

  <figure class="map">${mapSvg()}
    <figcaption>Orange dots: stations where the ${fmt(WINS.length)} trips that beat driving by 10 or more minutes start or end. Bigger dots are in more of those trips. Teal lines are the CrossTowner X routes.</figcaption>
  </figure>

  <h2 id="top">${TOP_N} Chicago commutes where the train would beat driving</h2>
  <p>Ranked by minutes saved compared with driving and parking. Teal bars are the CrossTowner trip; orange bars are the drive, with the ${SUM.park_min} minutes to park hatched.</p>
  <ol class="trips">
${top.map((r, i) => tripRow(r, i + 1, scale)).join("\n")}
  </ol>

  <h2 id="people">The busiest commutes where the train would be faster</h2>
  <p>Among trips where CrossTowner beats driving by 10 or more minutes, these have the most people making the commute today.${busiestNote} Downtown stations are only a few blocks apart, so their 10-minute walks overlap and the same workers can count toward several rows.</p>
  <div class="tbl"><table class="table table-sm">
    <thead><tr><th>Trip</th><th class="text-end">People today</th><th class="text-end">CrossTowner</th><th class="text-end">Drive + park</th><th class="text-end">Faster by</th></tr></thead>
    <tbody>
${busiest.map((r) => `<tr><td>${esc(r.origin)} → ${esc(r.destination)}</td><td class="text-end">${fmt(r.commuters)}</td><td class="text-end">${r.crosstowner_min} min</td><td class="text-end">${Math.round(r.drive_park_min)} min</td><td class="text-end">${Math.round(r.saved_min)} min</td></tr>`).join("\n")}
    </tbody>
  </table></div>

  <h2 id="all">All ${fmt(SUM.checked)} trips I checked</h2>
  <p>Search for a station, or click a column to sort all ${fmt(SUM.checked)} trips.</p>
  <div id="all-wrap">
    <table class="table table-sm w-100" id="all-trips" aria-label="Every trip I checked">
      <thead><tr><th>From</th><th>To</th><th>Miles</th><th>Today</th><th>CrossTowner</th><th>Drive + park</th><th>Faster by</th><th>People today</th></tr></thead>
      <tbody><tr><td colspan="8" class="text-secondary" id="all-status" role="status">Loading the trips…</td></tr></tbody>
    </table>
    <noscript><p>The table needs JavaScript. You can <a href="${TABLE_CSV}" download>download the trips as a CSV</a> instead.</p></noscript>
  </div>
  <p class="small text-secondary">Times are in minutes. "Today" is the same trip on today's transit; a dash means the planner found no trip.</p>

  <h2 id="method">How I got these numbers</h2>
  <div class="method">
    <p>A new train tunnel could get you to work faster than driving. I wanted to know on which trips, and by how much. CrossTowner won't be the fastest choice for every trip: in a random sample of ${SUM.sample}, the train would be faster on ${SUM.sample_beat}. So I went looking for the trips where it would save the most time.</p>

    <h3>Picking the trips</h3>
    <p>The <a href="planner/">trip planner</a> can route ${fmt(SUM.eligible)} trips that use a CrossTowner route (X1 through X6) between stations at least 3 miles apart. That's too many drives to look up, so I narrowed them down:</p>
    <ol>
      <li>I got drive times for 150 trips picked at random.</li>
      <li>I used those results to estimate the drive for every other trip, from its distance and how close each end is to the Loop.</li>
      <li>I looked up real drive times for the ${fmt(SUM.checked - SUM.sample)} trips where the train seemed most likely to be faster.</li>
    </ol>
    <p>I probably missed some good ones (a trip my estimate ranked low never got looked up), so don't read this as a complete list. After I first published this page, I checked 150 more random trips, which makes ${SUM.sample} in the sample above.</p>

    <h3>Timing the drive</h3>
    <p>Drive times come from the <a href="https://docs.mapbox.com/api/navigation/directions/">Mapbox Directions API</a>, a service that apps use to get directions. I asked for a departure at 8:00 AM on ${departDate}. Mapbox predicts traffic that far ahead from past traffic, so think of each time as a typical weekday rush hour, not a measurement of one morning. Each drive goes from the street at one station to the street at the other (Union Station and Ogilvie use their street addresses), and I added ${SUM.park_min} minutes to park.</p>

    <h3>Checking Mapbox against Google Maps</h3>
    ${googleHtml}

    <h3>Timing the train</h3>
    <p>Train times come from the trip planner, which uses <a href="https://github.com/conveyal/r5" target="_blank" rel="noopener">Conveyal R5</a>, an open-source routing engine made for transportation planning. Each one is the median (the middle value) for departures between 8:00 and 8:30 AM on a weekday, and it includes the wait. "Today" uses the current CTA, Metra and Pace schedules, and "CrossTowner" adds the proposed X routes. These are station-to-station times, so you'd still have to get to the first station and from the last one.</p>

    <h3>Counting the commuters</h3>
    <p>The commuter counts come from a Census Bureau dataset with a very long name: the LEHD Origin-Destination Employment Statistics, or LODES. It links the blocks where people live to the blocks where they work, and I used 2023, all jobs. I counted people who live within a 20-minute walk of the first station and work within a 10-minute walk of the last one, at 2.75 mph on real streets. The bureau blurs home locations to protect people's privacy, so treat the small counts as approximate.</p>

    <p>The <a href="https://github.com/stevevance/buildthetunnel/tree/main/analysis/vs_driving">data and code are on GitHub</a> if you want to check my work.</p>
  </div>

  <footer class="text-secondary small mt-5 pt-3 border-top">
    <p>Made by Steven Vance, using the
    <a href="https://buildthetunnelchicago.org/" target="_blank" rel="noopener">Star:Line Chicago CrossTowner</a>
    map and synthetic schedule.
    Drive times from Mapbox. Water on the map is from the City of Chicago.</p>
  </footer>
</main>
<script>
// The full table: DataTables and its data load when the reader gets near it
(function () {
  var CDN = "https://cdn.jsdelivr.net/npm/", box = document.getElementById("all-wrap"), started = false;
  function add(tag, attrs) {
    return new Promise(function (ok, no) {
      var el = document.createElement(tag);
      Object.keys(attrs).forEach(function (k) { el.setAttribute(k, attrs[k]); });
      el.crossOrigin = "anonymous"; el.onload = ok; el.onerror = no; document.head.appendChild(el);
    });
  }
  function failed() {
    var s = document.getElementById("all-status"), p = s || document.createElement("p");
    p.innerHTML = 'The table didn\\'t load. Reload the page to try again, or <a href="${TABLE_CSV}" download>download the trips as a CSV</a>.'; if (!s) box.prepend(p);
  }
  function download() {
    var a = document.createElement("a"); a.href = "${TABLE_CSV}"; a.download = ""; document.body.appendChild(a); a.click(); a.remove();
  }
  function start() {
    if (started) return; started = true;
    add("link", { rel: "stylesheet", href: CDN + "datatables.net-bs5@3.1.8/css/dataTables.bootstrap5.min.css", integrity: "sha384-OZKa6QSlaaq/LGR1sBFkYhC0c/nacIFh1chsblhDUxggC9Zb0XLEEMs95i1Kydnt" }).catch(function () {});
    add("link", { rel: "stylesheet", href: CDN + "datatables.net-buttons-bs5@4.1.4/css/buttons.bootstrap5.min.css", integrity: "sha384-ys2qCyYVNhn8VsCr+WK5mt1Q9u/v8xEwSANgSdv34gDwFq1GjCLL56QiAKzXpzXk" }).catch(function () {});
    var lib = add("script", { src: CDN + "datatables.net@3.1.8/js/dataTables.min.js", integrity: "sha384-db9oumPM423EegB6BjeUhpz9Z4frvJn1awTYn6d+g4tWBZR2yCZJapTLThWOLHCd" })
      .then(function () { return add("script", { src: CDN + "datatables.net-bs5@3.1.8/js/dataTables.bootstrap5.min.js", integrity: "sha384-2JCJ65zPWIsFF9Flk2ZSwukEbtRkZygX6+sTerFFqbL7dwPDVsMf2FR3r3XDAub0" }); })
      .then(function () { return add("script", { src: CDN + "datatables.net-buttons@4.1.4/js/dataTables.buttons.min.js", integrity: "sha384-RlrRYdhbKJjszH4xMfbJwGszbO+bM6ptOYW1lqORYh+g2JZaxA8D+CwxSVq/zyi+" }); })
      .then(function () { return add("script", { src: CDN + "datatables.net-buttons-bs5@4.1.4/js/buttons.bootstrap5.min.js", integrity: "sha384-hHInxvsn5D3K6vnAgjuiSpnXcnLKxNnMDzSqfgEIbLWrwbx+hG5C+wBEGARfUeSU" }); });
    var data = fetch("${TABLE_JSON}").then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
    Promise.all([lib, data]).then(function (got) {
      var num = { type: "num", className: "text-end", searchable: false, orderSequence: ["desc", "asc"],
        render: function (v, how) { return how === "display" ? (v === null ? "–" : v.toLocaleString("en-US")) : v === null ? -1 : v; } };
      var miles = Object.assign({}, num, { render: function (v, how) { return how === "display" ? v.toFixed(1) : v; } });
      document.getElementById("all-trips").tBodies[0].textContent = "";
      new DataTable("#all-trips", {
        data: got[1].data, order: [], pageLength: 25, scrollX: true, scrollY: 480, scrollCollapse: false, autoWidth: false,   // a fixed height, so paging never moves the page
        columns: [{ render: DataTable.render.text() }, { render: DataTable.render.text() }, miles, num, num, num, num, num],
        layout: { topStart: { search: { placeholder: "Station name" } }, topEnd: { pageLength: { menu: [10, 25, 50, 100] } }, bottomStart: "info", bottomEnd: { paging: { buttons: 5 } },
          bottom2Start: { buttons: [{ text: "Download CSV", action: download }] } },
        language: { search: "Find:", lengthMenu: "Show&nbsp; _MENU_", info: "_START_ to _END_ of _TOTAL_ trips", infoEmpty: "No trips", infoFiltered: "(from _MAX_)", zeroRecords: "No trips match that station." }
      });
    }).catch(failed);
  }
  if (!("IntersectionObserver" in window)) return start();
  var io = new IntersectionObserver(function (e) { if (e.some(function (x) { return x.isIntersecting; })) { io.disconnect(); start(); } }, { rootMargin: "800px" });
  io.observe(box);
})();
</script>
<!-- Cloudflare Web Analytics -->
<script type="module" src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "93d751782bcb407ba21711f40e685b08"}'></script>
<!-- End Cloudflare Web Analytics -->
</body></html>
`;

fs.writeFileSync(path.join(ROOT, "driving.html"), html);
console.log(`driving.html: ${ROWS.length} trips, top ${TOP_N} from ${top[0].origin} -> ${top[0].destination} (${Math.round(top[0].saved_min)} min faster)`);
