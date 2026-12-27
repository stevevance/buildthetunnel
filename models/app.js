// The models gallery: cards grouped by kind from data/models.json; a card opens a dialog with the model's stills and,
// when it has a GLB, a 3D viewer (<model-viewer>, loaded on demand) and a download link. #<slug> opens a model directly.
// Each card links to the model's own page (<slug>/, made by build.mjs) for search engines and new tabs; a plain click
// opens it here instead, as #<slug>. (Kept in step with build.mjs's card().)
// The search box filters the cards as you type (every word must appear in the model's name, place, description,
// sources, status or kind; case and accents ignored); ?q= in the address fills it.
import { glbUrl, MODEL_VIEWER, AUTOLOAD_BYTES } from "./config.js";

const GROUPS = [
  ["stations", "Stations"],
  ["proposed", "Proposed developments"],
  ["existing", "Existing buildings and landmarks"],
  ["rail", "Rail infrastructure"],
  ["trains", "Trains"],
];
const FILM = { hp: "", standalone: "Standalone model, not in a film", earlier: "Earlier model, no longer in the film" };
const STATUS_CLASS = { "Exists": "st-exists", "Proposed": "st-proposed", "Under construction": "st-building" };

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const mb = (b) => (b / 1e6).toFixed(b < 1e6 ? 2 : 1) + " MB";
const num = (n) => n.toLocaleString("en-US");

let models = [];
const bySlug = new Map();
const dlg = document.getElementById("model-dialog");
const body = document.getElementById("model-body");
let lastFocus = null;

function counts(m) {
  if (!m.triangles) return "";
  return `${num(m.triangles)} triangles · ${num(m.materials)} materials`;
}

function card(m) {
  const s = m.stills[0];
  const film = FILM[m.film] ? `<p class="mc-film">${esc(FILM[m.film])}</p>` : "";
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

// ---- search ----
const fold = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const KIND_TITLE = Object.fromEntries(GROUPS);
const haystack = new Map();   // slug -> folded text to search
function matches(m, words) {
  if (!haystack.has(m.slug)) haystack.set(m.slug, fold([m.name, m.where, m.line, m.sources, m.status, KIND_TITLE[m.kind],
    m.glb ? "3d glb" : "", FILM[m.film], m.slug.replace(/-/g, " ")].join(" ")));
  const h = haystack.get(m.slug);
  return words.every((w) => h.includes(w));
}
const qBox = document.getElementById("q");
let query = "";

function render() {
  const main = document.getElementById("groups");
  const nav = document.getElementById("group-nav");
  const withGlb = models.filter((m) => m.glb).length;
  document.getElementById("summary").textContent =
    `${models.length} models, ${withGlb} with a 3D viewer. Open a card for its stills${withGlb ? ", the 3D model and its download" : ""}.`;
  const words = fold(query).split(/\s+/).filter(Boolean);
  const shown = words.length ? models.filter((m) => matches(m, words)) : models;
  const status = document.getElementById("search-status");
  status.textContent = words.length ? (shown.length ? `${shown.length} of ${models.length} models match.` : "") : "";
  if (!shown.length) {
    main.innerHTML = `<p class="no-match">No models match “${esc(query.trim())}”. Try fewer or shorter words, or
      <a href="#" id="clear-search">show all the models</a>.</p>`;
    document.getElementById("clear-search").addEventListener("click", (e) => { e.preventDefault(); setQuery(""); qBox.focus(); });
    nav.innerHTML = "";
    return;
  }
  main.innerHTML = GROUPS.map(([kind, title]) => {
    // the Hyde Park–Rogers Park film's models first, then the others, each in data order
    const list = shown.filter((m) => m.kind === kind).sort((a, b) => (a.film !== "hp") - (b.film !== "hp"));
    if (!list.length) return "";
    return `<section class="group" id="${kind}" aria-labelledby="${kind}-h">
      <h2 id="${kind}-h">${esc(title)} <span class="group-n">${list.length}</span></h2>
      <ul class="cards-grid">${list.map(card).join("")}</ul>
    </section>`;
  }).join("");
  nav.innerHTML = GROUPS.filter(([k]) => shown.some((m) => m.kind === k))
    .map(([k, t]) => `<a href="#${k}" class="group-link">${esc(t)}</a>`).join("");
}

// The query also goes in the address (?q=), replacing the history entry, so a search can be shared or reloaded
function setQuery(q, fromBox) {
  query = q;
  if (!fromBox) qBox.value = q;
  const u = new URL(location.href);
  if (q.trim()) u.searchParams.set("q", q.trim()); else u.searchParams.delete("q");
  history.replaceState(history.state, "", u);
  render();
}
qBox.addEventListener("input", () => setQuery(qBox.value, true));
document.getElementById("groups").addEventListener("click", (e) => {
  const a = e.target.closest("a.mc");
  if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;   // new tab or window: the page
  e.preventDefault();
  location.hash = a.dataset.slug;
});
qBox.addEventListener("keydown", (e) => { if (e.key === "Escape" && qBox.value) { e.preventDefault(); setQuery(""); } });

let mvLoading = null;
function loadModelViewer() {
  if (!mvLoading) {
    mvLoading = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.type = "module";
      s.src = MODEL_VIEWER;
      s.onload = resolve;
      s.onerror = () => reject(new Error("model-viewer failed to load"));
      document.head.appendChild(s);
    });
  }
  return mvLoading;
}

async function showViewer(m, box) {
  box.innerHTML = '<p class="viewer-msg">Loading the 3D model…</p>';
  try {
    await loadModelViewer();
  } catch {
    box.innerHTML = '<p class="viewer-msg">The 3D viewer could not load. The GLB can still be downloaded below.</p>';
    return;
  }
  const mv = document.createElement("model-viewer");
  mv.setAttribute("src", glbUrl(m.glb));
  mv.setAttribute("alt", `3D model: ${m.name}`);
  mv.setAttribute("camera-controls", "");
  mv.setAttribute("touch-action", "pan-y");
  mv.setAttribute("shadow-intensity", "0.6");
  mv.setAttribute("exposure", "1");
  mv.setAttribute("interaction-prompt", "none");
  if (m.view) for (const [k, v] of Object.entries({ "camera-target": m.view.target, "camera-orbit": m.view.orbit, "min-camera-orbit": "auto auto 3m" })) mv.setAttribute(k, v);   // where a long model opens, up close
  mv.className = "mv";
  const bar = document.createElement("div");
  bar.className = "mv-progress";
  bar.innerHTML = "<span></span>";
  mv.appendChild(bar);
  mv.addEventListener("progress", (e) => {
    const p = e.detail.totalProgress;
    bar.firstElementChild.style.width = `${Math.round(p * 100)}%`;
    bar.hidden = p >= 1;
  });
  mv.addEventListener("error", () => {
    box.innerHTML = '<p class="viewer-msg">The GLB could not be loaded here. Try the download link below.</p>';
  });
  box.replaceChildren(mv);
}

function viewerBlock(m) {
  if (!m.glb) return '<p class="no-glb small text-secondary">No 3D file has been exported for this model yet; the stills show it.</p>';
  const poster = m.stills[0];
  return `<div class="viewer" id="viewer">
      <img src="${esc(poster.src)}" alt="" class="viewer-poster">
      <button type="button" class="btn btn-crcl viewer-load" id="viewer-load">View in 3D <span>(${mb(m.glbBytes)})</span></button>
    </div>
    <p class="small text-secondary mb-0 mt-1">Drag to turn it, scroll or pinch to zoom, right-drag or two fingers to pan.</p>`;
}

function dialogHtml(m) {
  const film = FILM[m.film] ? ` · ${esc(FILM[m.film])}` : " · In the Hyde Park–Rogers Park cab ride";
  const stills = m.stills.map((s) => `<figure class="still">
      <a href="${esc(s.src)}" target="_blank" rel="noopener">
        <img srcset="${esc(s.thumb)} 480w, ${esc(s.src)} ${s.w}w" sizes="(max-width: 700px) 92vw, 460px"
             src="${esc(s.thumb)}" width="${s.w}" height="${s.h}" alt="${esc(m.name)}: ${esc(s.caption)}" loading="lazy" decoding="async">
      </a>
      <figcaption>${esc(s.caption)}</figcaption>
    </figure>`).join("");
  // (a model made with someone else isn't marked CC0: its `license` text, if any, shows instead; its `credit` names them)
  const lic = "license" in m ? (m.license ? `<span class="lic">${esc(m.license)}</span>` : "")
    : `<a class="lic" href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener">CC0</a>`;
  const dl = m.glb ? `<p class="dl">
      ${m.download === false ? "" : `<a class="btn btn-outline-crcl btn-sm" href="${esc(glbUrl(m.glb))}" download="${esc(m.glb)}">Download GLB (${mb(m.glbBytes)})</a>`}
      ${lic}
      ${m.triangles ? `<span class="mc-counts">${counts(m)}</span>` : ""}
    </p>` : "";
  return `<header class="md-head">
      <div class="md-title">
        <span class="chip ${STATUS_CLASS[m.status] || ""}">${esc(m.status)}</span>
        <h2 id="model-title">${esc(m.name)}</h2>
        <p class="md-where">${esc(m.where)}<span class="text-secondary">${film}</span></p>
      </div>
      <button type="button" class="btn-close" aria-label="Close" id="model-close"></button>
    </header>
    <p class="md-line">${esc(m.line)}</p>
    <p class="md-share small mb-1">
      <button type="button" class="btn btn-outline-crcl btn-sm" id="copy-link">Copy link</button>
      <a href="${esc(m.slug)}/">This model's own page</a> <span class="text-secondary">(its link shows the model in previews)</span>
      <span class="md-copied text-secondary" id="copy-msg" role="status"></span>
    </p>
    ${m.credit ? `<p class="md-sources">${esc(m.credit)}</p>` : ""}
    ${m.sources ? `<p class="md-sources">Sources: ${esc(m.sources)}</p>` : ""}${m.videos ? `<p class="md-sources">Reference videos, by their creators on YouTube: ${m.videos.map((v) => `<a href="${esc(v.url)}">${esc(v.name)}</a>`).join(", ")}</p>` : ""}
    ${viewerBlock(m)}
    ${dl}
    <h3 class="md-h">Stills <span class="group-n">${m.stills.length}</span></h3>
    <div class="stills">${stills}</div>`;
}

function openModel(slug) {
  const m = bySlug.get(slug);
  if (!m) return;
  body.innerHTML = dialogHtml(m);
  document.title = `${m.name} | Cab ride models | Build the Tunnel`;
  document.getElementById("model-close").addEventListener("click", () => closeModel());
  // Copy the model's own page, not this #<slug> address: a link preview never sees the #, so it would show the gallery
  document.getElementById("copy-link").addEventListener("click", async () => {
    const url = new URL(`${m.slug}/`, location.href.split(/[?#]/)[0]).href, msg = document.getElementById("copy-msg");
    try { await navigator.clipboard.writeText(url); msg.textContent = "Copied"; setTimeout(() => { msg.textContent = ""; }, 2500); }
    catch { msg.textContent = url; getSelection().selectAllChildren(msg); }   // no clipboard: show it, selected, to copy by hand
  });
  const load = document.getElementById("viewer-load");
  if (load) {
    const box = document.getElementById("viewer");
    load.addEventListener("click", () => showViewer(m, box));
    if (m.glbBytes <= AUTOLOAD_BYTES) showViewer(m, box);
  }
  if (!dlg.open) { lastFocus = document.activeElement; dlg.showModal(); }
  body.scrollTop = 0;
  dlg.scrollTop = 0;
}

const BASE_TITLE = document.title;
function closeModel(fromHash) {
  if (dlg.open) dlg.close();
  body.innerHTML = "";   // drops the viewer and its WebGL context
  document.title = BASE_TITLE;
  if (!fromHash && bySlug.has(location.hash.slice(1))) history.pushState(null, "", location.pathname + location.search);
  if (lastFocus) lastFocus.focus();
}

dlg.addEventListener("close", () => { if (body.innerHTML) closeModel(); });
dlg.addEventListener("click", (e) => { if (e.target === dlg) closeModel(); });   // a click on the backdrop

function route() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (bySlug.has(h)) openModel(h);
  else if (dlg.open) closeModel(true);
}
window.addEventListener("hashchange", route);
window.addEventListener("popstate", route);

fetch("data/models.json")
  .then((r) => r.json())
  .then((d) => {
    models = d.models;
    models.forEach((m) => bySlug.set(m.slug, m));
    query = new URLSearchParams(location.search).get("q") || "";
    qBox.value = query;
    render();
    route();
  })
  .catch(() => {
    document.getElementById("groups").innerHTML = '<p class="text-danger">The list of models could not be loaded. Reload the page to try again.</p>';
  });
