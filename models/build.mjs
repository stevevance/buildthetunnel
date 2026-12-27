#!/usr/bin/env node
/*
 * Build the models gallery's static HTML from data/models.json (run after every change to it, and commit the output):
 *
 *   node models/build.mjs
 *
 * (Run `node models/og-cards.mjs` first for new or renamed models: it makes their link-preview cards.)
 * Writes:
 *  - models/index.html, between its <!-- build:… --> markers: the cards as plain HTML (so search engines and readers
 *    without JavaScript see every model; app.js redraws the same cards and adds search), and a schema.org ItemList.
 *  - models/<slug>/index.html, one page per model: its title and description, stills, the 3D viewer (loaded on
 *    demand, as in the gallery), the GLB download, and schema.org 3DModel data.
 *  - sitemap.xml, between its <!-- build:models --> markers: every model's page; then sitemap-dates.mjs adds each page's <lastmod>.
 * (SEO audit, 2026-12-13: the models were only in JavaScript, and had no pages of their own to be found by.)
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const DIR = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.join(DIR, "..");
const SITE = "https://explore.buildthetunnelchicago.org", MEDIA = "https://buildthetunnel-media.buildthetunnel.workers.dev/models/";
const { models } = JSON.parse(fs.readFileSync(path.join(DIR, "data/models.json"), "utf8"));

// Kept in step with app.js (GROUPS, FILM, STATUS_CLASS, card())
const GROUPS = [["stations", "Stations"], ["proposed", "Proposed developments"], ["existing", "Existing buildings and landmarks"],
  ["rail", "Rail infrastructure"], ["trains", "Trains"]];
const FILM = { hp: "", standalone: "Standalone model, not in a film", earlier: "Earlier model, no longer in the film" };
const STATUS_CLASS = { "Exists": "st-exists", "Proposed": "st-proposed", "Under construction": "st-building" };
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const mb = (b) => (b / 1e6).toFixed(b < 1e6 ? 2 : 1) + " MB";
const num = (n) => n.toLocaleString("en-US");
const counts = (m) => (m.triangles ? `${num(m.triangles)} triangles · ${num(m.materials)} materials` : "");
const cc0 = (m) => !("license" in m);
// A description for search results: the model's own `seo` text (written for the longer ones), or its line, cut at a word
// to about 155 characters
const describe = (m) => {
  if (m.seo) return m.seo;
  const t = `${m.line} ${m.glb ? "3D model with a free GLB download." : "Stills of the model."}`;
  return t.length <= 158 ? t : t.slice(0, 155).replace(/\s+\S*$/, "") + "…";
};
const jsonLd = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;

function card(m) {
  const s = m.stills[0], film = FILM[m.film] ? `<p class="mc-film">${esc(FILM[m.film])}</p>` : "";
  return `<li>
    <a class="mc" href="${esc(m.slug)}/" data-slug="${esc(m.slug)}">
      <img class="mc-img" src="${esc(s.thumb)}" width="480" height="${Math.round(480 * s.h / s.w)}" alt="" loading="lazy" decoding="async">
      <span class="mc-body">
        <span class="mc-chips">
          <span class="chip ${STATUS_CLASS[m.status] || ""}">${esc(m.status)}</span>
          ${m.glb ? '<span class="chip chip-3d">3D</span>' : ""}
        </span>
        <span class="mc-name">${esc(m.name)}</span>
        <span class="mc-line">${esc(m.line)}</span>
        <span class="mc-where">${esc(m.where)}</span>
        ${m.triangles ? `<span class="mc-counts">${counts(m)}</span>` : ""}
        ${film}
      </span>
    </a>
  </li>`;
}

// ---- the gallery page ----
const groupsHtml = GROUPS.map(([kind, title]) => {
  const list = models.filter((m) => m.kind === kind).sort((a, b) => (a.film !== "hp") - (b.film !== "hp"));
  if (!list.length) return "";
  return `<section class="group" id="${kind}" aria-labelledby="${kind}-h">
      <h2 id="${kind}-h">${esc(title)} <span class="group-n">${list.length}</span></h2>
      <ul class="cards-grid">${list.map(card).join("")}</ul>
    </section>`;
}).join("\n");
const itemList = jsonLd({
  "@context": "https://schema.org", "@type": "ItemList", name: "Chicago stations and buildings in 3D",
  numberOfItems: models.length,
  itemListElement: models.map((m, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/models/${m.slug}/`, name: m.name })),
});
const between = (text, name, inner) => {
  const re = new RegExp(`(<!-- build:${name} -->)[\\s\\S]*?(<!-- /build:${name} -->)`);
  if (!re.test(text)) throw new Error(`no <!-- build:${name} --> markers`);
  return text.replace(re, `$1\n${inner}\n$2`);
};
let gallery = fs.readFileSync(path.join(DIR, "index.html"), "utf8");
gallery = between(gallery, "cards", groupsHtml);
gallery = between(gallery, "itemlist", itemList);
fs.writeFileSync(path.join(DIR, "index.html"), gallery);

// ---- one page per model ----
const NAV = [["../../", "Home"], ["../../planner/", "Trip planner"], ["../../popular.html", "Popular trips"],
  ["../../driving.html", "Faster than driving"], ["../../analysis.html", "Analysis"], ["../../videos.html", "Videos"],
  ["../", "Models"], ["../../signup.html", "Get updates"]];
function page(m) {
  // og:image: the link-preview card from og-cards.mjs, or the first still until it has one
  const card = fs.existsSync(path.join(DIR, "img", m.slug, "og.jpg"));
  const s0 = m.stills[0], url = `${SITE}/models/${m.slug}/`, img = card ? `${SITE}/models/img/${m.slug}/og.jpg` : `${SITE}/models/${s0.src}`;
  const [ogW, ogH] = card ? [1200, 630] : [s0.w, s0.h], long = `${m.name}: 3D model | Build the Tunnel`,
    title = long.length > 60 ? `${m.name}: 3D model` : long;   // search results cut titles near 60 characters
  const film = FILM[m.film] ? FILM[m.film] : "In the Hyde Park–Rogers Park cab ride";
  const lic = cc0(m) ? `<a class="lic" href="https://creativecommons.org/publicdomain/zero/1.0/" rel="license">CC0</a>` : (m.license ? `<span class="lic">${esc(m.license)}</span>` : "");
  const glbHref = m.glb ? MEDIA + m.glb : "";
  const stills = m.stills.map((s) => `<figure class="still">
      <a href="../${esc(s.src)}"><img srcset="../${esc(s.thumb)} 480w, ../${esc(s.src)} ${s.w}w" sizes="(max-width: 700px) 92vw, 460px"
        src="../${esc(s.thumb)}" width="${s.w}" height="${s.h}" alt="${esc(m.name)}: ${esc(s.caption)}" loading="lazy" decoding="async"></a>
      <figcaption>${esc(s.caption)}</figcaption>
    </figure>`).join("\n    ");
  const ld = {
    "@context": "https://schema.org", "@type": "3DModel", name: m.name, description: m.line, url,
    image: m.stills.map((s) => `${SITE}/models/${s.src}`),
    contentLocation: { "@type": "Place", name: m.where, address: { "@type": "PostalAddress", addressLocality: "Chicago", addressRegion: "IL", addressCountry: "US" } },
    isPartOf: { "@type": "CollectionPage", name: "Chicago stations and buildings in 3D", url: `${SITE}/models/` },
    ...(m.glb ? { encoding: { "@type": "MediaObject", contentUrl: glbHref, encodingFormat: "model/gltf-binary", contentSize: mb(m.glbBytes) } } : {}),
    ...(cc0(m) ? { license: "https://creativecommons.org/publicdomain/zero/1.0/", creator: { "@type": "Person", name: "Steven Vance" } } : {}),
  };
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<!-- Made by models/build.mjs from data/models.json: don't edit by hand -->
<title>${esc(title)}</title>
<meta name="description" content="${esc(describe(m))}">
<link rel="canonical" href="${url}">
<link rel="icon" href="../../favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="../../apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Build the Tunnel">
<meta property="og:title" content="${esc(m.name)}">
<meta property="og:description" content="${esc(describe(m))}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${img}">
<meta property="og:image:width" content="${ogW}">
<meta property="og:image:height" content="${ogH}">
<meta property="og:image:alt" content="${esc(`A rendering of the 3D model of ${m.name}, with its name and location`)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${img}">
${jsonLd(ld)}
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet"
      integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous">
<link href="../model.css" rel="stylesheet">
</head>
<body>
<header class="site-header bg-crcl text-white px-3 py-2">
  <p class="h5 mb-0">Cab ride models</p>
  <nav class="small mt-2 d-flex flex-wrap column-gap-3 row-gap-1" aria-label="Site">
    ${NAV.map(([h, t]) => `<a href="${h}" class="text-white text-decoration-none${t === "Models" ? ' fw-semibold" style="border-bottom:2px solid #fff;padding-bottom:1px' : ""}">${t}</a>`).join("\n    ")}
  </nav>
</header>
<main class="container-fluid px-3 mt-3 model-page">
  <nav aria-label="Breadcrumb" class="small"><a href="../">All models</a> › ${esc(m.name)}</nav>
  <span class="chip ${STATUS_CLASS[m.status] || ""} mt-3">${esc(m.status)}</span>
  <h1 class="mp-title">${esc(m.name)}</h1>
  <p class="md-where">${esc(m.where)} <span class="text-secondary">· ${esc(film)}</span></p>
  <p class="md-line">${esc(m.line)}</p>
  ${m.credit ? `<p class="md-sources">${esc(m.credit)}</p>` : ""}
  ${m.sources ? `<p class="md-sources">Sources: ${esc(m.sources)}</p>` : ""}${m.videos ? `<p class="md-sources">Reference videos, by their creators on YouTube: ${m.videos.map((v) => `<a href="${esc(v.url)}">${esc(v.name)}</a>`).join(", ")}</p>` : ""}
  ${m.glb ? `<div class="viewer" id="viewer" data-glb="${esc(m.glb)}"${m.view ? ` data-view="${esc(m.view.target + "|" + m.view.orbit)}"` : ""} data-name="${esc(m.name)}">
    <img src="../${esc(m.stills[0].src)}" alt="" class="viewer-poster">
    <button type="button" class="btn btn-crcl viewer-load" id="viewer-load">View in 3D <span>(${mb(m.glbBytes)})</span></button>
  </div>
  <p class="small text-secondary mb-0 mt-1">Drag to turn it, scroll or pinch to zoom, right-drag or two fingers to pan.</p>
  <p class="dl">${m.download === false ? "" : `<a class="btn btn-outline-crcl btn-sm" href="${glbHref}" download="${esc(m.glb)}">Download GLB (${mb(m.glbBytes)})</a>`}
    ${lic} ${m.triangles ? `<span class="mc-counts">${counts(m)}</span>` : ""}</p>`
    : '<p class="no-glb small text-secondary">No 3D file has been exported for this model yet; the stills show it.</p>'}
  <h2 class="md-h">Stills <span class="group-n">${m.stills.length}</span></h2>
  <div class="stills">
    ${stills}
  </div>
  <footer class="page-notes small text-secondary">
    ${cc0(m) ? `<p class="mb-1">Model and images by Steven Vance, dedicated to the public domain under
      <a href="https://creativecommons.org/publicdomain/zero/1.0/" rel="license">CC0 1.0</a>.</p>` : ""}
    <p class="mb-1">Map data &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>.</p>
    <p class="mb-0">Proposed buildings and stations are interpretations of public drawings and renderings, not official designs.
      <a href="../">See all ${models.length} models</a>.</p>
  </footer>
</main>
${m.glb ? `<script type="module">
  // The 3D viewer, loaded only when asked for (or at once for a small GLB), as in the gallery
  import { glbUrl, MODEL_VIEWER, AUTOLOAD_BYTES } from "../config.js";
  const box = document.getElementById("viewer");
  const show = async () => {
    box.innerHTML = '<p class="viewer-msg">Loading the 3D model…</p>';
    try { await import(MODEL_VIEWER); } catch { box.innerHTML = '<p class="viewer-msg">The 3D viewer could not load. The GLB can still be downloaded below.</p>'; return; }
    const mv = document.createElement("model-viewer");
    for (const [k, v] of [["src", glbUrl(box.dataset.glb)], ["alt", "3D model: " + box.dataset.name], ["camera-controls", ""], ["touch-action", "pan-y"],
      ["shadow-intensity", "0.6"], ["exposure", "1"], ["interaction-prompt", "none"],
      ...(box.dataset.view ? [["camera-target", box.dataset.view.split("|")[0]], ["camera-orbit", box.dataset.view.split("|")[1]], ["min-camera-orbit", "auto auto 3m"]] : [])]) mv.setAttribute(k, v);
    mv.className = "mv";
    mv.addEventListener("error", () => { box.innerHTML = '<p class="viewer-msg">The GLB could not be loaded here. Try the download link below.</p>'; });
    box.replaceChildren(mv);
  };
  document.getElementById("viewer-load").addEventListener("click", show);
  if (${m.glbBytes} <= AUTOLOAD_BYTES) show();
</script>` : ""}
<!-- Cloudflare Web Analytics -->
<script type="module" src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "93d751782bcb407ba21711f40e685b08"}'></script>
<!-- End Cloudflare Web Analytics -->
</body>
</html>
`;
}
const RESERVED = new Set(["data", "glb", "img"]);
for (const m of models) {
  if (RESERVED.has(m.slug)) throw new Error(`slug "${m.slug}" would overwrite models/${m.slug}/`);
  fs.mkdirSync(path.join(DIR, m.slug), { recursive: true });
  fs.writeFileSync(path.join(DIR, m.slug, "index.html"), page(m));
}
// pages for slugs no longer in the data
for (const d of fs.readdirSync(DIR, { withFileTypes: true })) {
  if (d.isDirectory() && !RESERVED.has(d.name) && !models.some((m) => m.slug === d.name) && fs.existsSync(path.join(DIR, d.name, "index.html"))
    && fs.readFileSync(path.join(DIR, d.name, "index.html"), "utf8").includes("Made by models/build.mjs")) {
    fs.rmSync(path.join(DIR, d.name), { recursive: true }); console.log("removed", d.name);
  }
}

// ---- the sitemap ----
let sm = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
sm = between(sm, "models", models.map((m) => `  <url><loc>${SITE}/models/${m.slug}/</loc></url>`).join("\n"));
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sm);
execFileSync(process.execPath, [path.join(DIR, "sitemap-dates.mjs")], { stdio: "inherit" });   // each page's <lastmod>
console.log(`${models.length} model pages, the gallery's cards and the sitemap written`);
