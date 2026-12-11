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
 * static HTML with an inline SVG map: rerun this script to refresh it.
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
  // frame the stations in 3+ wins; a few outliers fall off the edge
  const pts = ids.filter((id) => n[id] >= 3).map((id) => proj(STATIONS[id].lon, STATIONS[id].lat));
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
    s += `<circle cx="${n2(p[0])}" cy="${n2(p[1])}" r="${n2((0.55 + 0.32 * Math.sqrt(n[id])) * u)}" class="dot"><title>${esc(STATIONS[id].name)}: ${n[id]} trips</title></circle>`;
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
const allRows = ROWS.map((r) => `<tr><td>${esc(r.origin)}</td><td>${esc(r.destination)}</td><td>${r.miles}</td><td>${r.today_min ?? "–"}</td>` +
  `<td>${r.crosstowner_min}</td><td>${Math.round(r.drive_park_min)}</td><td>${Math.round(r.saved_min)}</td><td>${r.commuters}</td></tr>`).join("\n");
const departDate = new Date(SUM.depart + ":00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });

const TITLE = "CrossTowner trips that beat driving";
const DESC = `The CrossTowner trips that beat driving to work at 8 AM by the widest margin, with drive times from Mapbox and how many people make each commute today.`;

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<!-- Generated by analysis/build_vs_driving.js. Rerun it to refresh; don't edit by hand. -->
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${TITLE} | Build the Tunnel</title>
<meta name="description" content="${esc(DESC)}">
<link rel="canonical" href="${SITE}driving.html">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Build the Tunnel">
<meta property="og:title" content="${TITLE}">
<meta property="og:description" content="${esc(DESC)}">
<meta property="og:url" content="${SITE}driving.html">
<meta property="og:image" content="${SITE}img/og-card.png">
<meta name="twitter:card" content="summary_large_image">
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
  th[data-k]{ cursor:pointer; text-decoration:underline dotted; text-underline-offset:3px; }
  details summary{ cursor:pointer; font-weight:600; color:#095c6c; }
  .method p, .method li{ font-size:.95rem; }
  @media(max-width:560px){
    .stats{ grid-template-columns:1fr 1fr; }
    .stats .stat:last-child{ grid-column:1 / -1; }
    .trip{ grid-template-columns:1.4rem 1fr 3.6rem; gap:.5rem; }
    .saved b{ font-size:1.35rem; }
    .bar em{ display:none; }
  }
</style>
</head>
<body>
<header class="bg-crcl text-white px-3 py-3">
  <div class="mx-auto" style="max-width:780px">
    <h1 class="h4 mb-0">${TITLE}</h1>
    <div class="small opacity-75">Where a CrossTowner ride gets you to work faster than a car at 8 AM</div>
    <nav class="small mt-2 d-flex flex-wrap gap-3">
      <a href="./" class="text-white text-decoration-none opacity-75">Home</a>
      <a href="planner/" class="text-white text-decoration-none opacity-75">Trip planner</a>
      <a href="popular.html" class="text-white text-decoration-none opacity-75">Popular trips</a>
      <a href="driving.html" class="text-white text-decoration-none fw-semibold" style="border-bottom:2px solid #fff;padding-bottom:1px" aria-current="page">Faster than driving</a>
      <a href="analysis.html" class="text-white text-decoration-none opacity-75">Analysis</a>
      <a href="videos.html" class="text-white text-decoration-none opacity-75">Videos</a>
      <a href="models/" class="text-white text-decoration-none opacity-75">Models</a>
      <a href="signup.html" class="text-white text-decoration-none opacity-75">Get updates</a>
    </nav>
  </div>
</header>

<main class="mx-auto px-3 mt-4">
  <p class="lead-sm">Most trips across the Chicago region are still faster by car, even with CrossTowner.
  But on some trips a one-seat CrossTowner ride beats driving and parking at 8 AM by half an hour or more.
  We checked ${fmt(SUM.checked)} trips with real rush-hour drive times. These are the ones where the train wins by the widest margin.</p>

  <div class="stats">
    <div class="stat"><div class="n">${fmt(SUM.beat)}</div><div class="l">of the ${fmt(SUM.checked)} trips we checked beat driving and parking</div></div>
    <div class="stat"><div class="n">${fmt(SUM.beat15)}</div><div class="l">beat it by 15 minutes or more</div></div>
    <div class="stat"><div class="n">${SUM.sample_beat} in ${SUM.sample}</div><div class="l">random CrossTowner trips beat driving; the typical one takes ${SUM.sample_median_ratio}&times; as long</div></div>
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

  <h2 id="top">The ${TOP_N} biggest wins over driving</h2>
  <p>Ranked by minutes saved compared with driving and parking. Teal bars are the CrossTowner trip; orange bars are the drive, with the ${SUM.park_min} minutes to park hatched.</p>
  <ol class="trips">
${top.map((r, i) => tripRow(r, i + 1, scale)).join("\n")}
  </ol>

  <h2 id="people">Where people already make the trip</h2>
  <p>Among trips where CrossTowner beats driving by 10 or more minutes, these have the most people making the commute today.${busiestNote} Downtown stations are only a few blocks apart, so their 10-minute walks overlap and the same workers can count toward several rows.</p>
  <div class="tbl"><table class="table table-sm">
    <thead><tr><th>Trip</th><th class="text-end">People today</th><th class="text-end">CrossTowner</th><th class="text-end">Drive + park</th><th class="text-end">Faster by</th></tr></thead>
    <tbody>
${busiest.map((r) => `<tr><td>${esc(r.origin)} → ${esc(r.destination)}</td><td class="text-end">${fmt(r.commuters)}</td><td class="text-end">${r.crosstowner_min} min</td><td class="text-end">${Math.round(r.drive_park_min)} min</td><td class="text-end">${Math.round(r.saved_min)} min</td></tr>`).join("\n")}
    </tbody>
  </table></div>

  <h2 id="all">Every trip we checked</h2>
  <details>
    <summary>Show all ${fmt(SUM.checked)} trips (click a column to sort)</summary>
    <div class="tbl mt-2"><table class="table table-sm" id="all-trips">
      <thead><tr><th data-k="t">From</th><th data-k="t">To</th><th data-k="n" class="text-end">Miles</th><th data-k="n" class="text-end">Today</th><th data-k="n" class="text-end">CrossTowner</th><th data-k="n" class="text-end">Drive + park</th><th data-k="n" class="text-end">Faster by</th><th data-k="n" class="text-end">People today</th></tr></thead>
      <tbody>
${allRows}
      </tbody>
    </table></div>
  </details>

  <h2 id="method">How we got these numbers</h2>
  <div class="method">
    <p><b>Which trips.</b> The planner can route ${fmt(SUM.eligible)} trips between stations at least 3 miles apart that ride a CrossTowner X route. Asking Mapbox about each one was too many, so we drove a random sample of ${SUM.sample} of them first, fit a drive-time estimate to those results (distance, plus how close each end is to the Loop), and checked the ${fmt(SUM.checked - SUM.sample)} trips the estimate ranked most promising. Trips that rank lower may beat driving too; this list is not exhaustive.</p>
    <p><b>Driving.</b> Drive times come from the <a href="https://docs.mapbox.com/api/navigation/directions/">Mapbox Directions API</a>, <code>driving-traffic</code> profile, leaving at 8:00 AM on ${departDate}. For a future departure Mapbox predicts the time from historical traffic, so it describes a typical weekday rush hour. Each drive starts and ends on the street at the station; Union Station and Ogilvie use their street addresses. We added ${SUM.park_min} minutes to park.</p>
    <p><b>Checking Mapbox against Google Maps.</b> For the same 8 AM departure, Google Maps estimated 65 minutes for each of the top three trips (Gladstone Park to Chicago/Halsted and to Clinton, Norwood Park to Chicago/Halsted), where Mapbox estimated 67 to 73. By Google's numbers those trips save 2 to 8 fewer minutes, and CrossTowner still wins by more than half an hour. For Arlington Heights to the Sears Tower, Google estimated 80 minutes and Mapbox 74. Both services say rush-hour drives vary widely: Google gives a typical range of 50 to 100 minutes for the top trips.</p>
    <p><b>CrossTowner and today.</b> Transit times are the trip planner's: R5 routing on weekday 8 AM schedules, the median trip for departures between 8:00 and 8:30, including the wait. "Today" uses current CTA, Metra and Pace schedules; CrossTowner adds the proposed X routes. Times are station to station, so a rider also needs to get to the first station.</p>
    <p><b>People.</b> Commuters come from the Census Bureau's LEHD Origin-Destination Employment Statistics (LODES) for 2023, all jobs, which links home and work census blocks. The walks use the planner's street network at 2.75 mph. LODES places homes with a statistical model to protect privacy, so small counts are approximate.</p>
    <p>The data and code are in the <a href="https://github.com/stevevance/buildthetunnel/tree/main/analysis/vs_driving">analysis/vs_driving</a> folder.</p>
  </div>

  <footer class="text-secondary small mt-5 pt-3 border-top">
    <p>Made by Steven Vance, using the
    <a href="https://buildthetunnelchicago.org/" target="_blank" rel="noopener">Star:Line Chicago CrossTowner</a>
    map and synthetic schedule.
    Drive times from Mapbox. Water on the map is from the City of Chicago.</p>
  </footer>
</main>
<script>
// sort the full table by clicking a column heading
(function () {
  var t = document.getElementById("all-trips"); if (!t) return;
  t.querySelectorAll("th[data-k]").forEach(function (th, col) {
    var dir = -1;
    th.addEventListener("click", function () {
      dir = -dir;
      var body = t.tBodies[0], rows = Array.prototype.slice.call(body.rows), num = th.dataset.k === "n";
      rows.sort(function (a, b) {
        var x = a.cells[col].textContent, y = b.cells[col].textContent;
        if (num) { x = parseFloat(x); y = parseFloat(y); x = isNaN(x) ? -1e9 : x; y = isNaN(y) ? -1e9 : y; return (x - y) * dir; }
        return x.localeCompare(y) * dir;
      });
      rows.forEach(function (r) { body.appendChild(r); });
    });
  });
})();
</script>
<!-- Cloudflare Web Analytics -->
<script type="module" src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "93d751782bcb407ba21711f40e685b08"}'></script>
<!-- End Cloudflare Web Analytics -->
</body></html>
`;

fs.writeFileSync(path.join(ROOT, "driving.html"), html);
console.log(`driving.html: ${ROWS.length} trips, top ${TOP_N} from ${top[0].origin} -> ${top[0].destination} (${Math.round(top[0].saved_min)} min faster)`);
