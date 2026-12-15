#!/usr/bin/env node
/*
 * Make each model's link-preview card (og:image), 1200x630, from its first still (or the still at `ogStill`):
 *
 *   node models/og-cards.mjs            # every model; a card is rewritten only when it changed
 *   node models/og-cards.mjs <slug> …   # just these
 *
 * Writes models/img/<slug>/og.jpg: the still full-bleed, with the model's name, status and place over a dark band, and
 * the site's address. Run it before `node models/build.mjs`, which points each model page's og:image at the card
 * when it exists. Needs Chrome and the puppeteer-core in the cab ride film's folder (brag-output/…/node_modules).
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const DIR = path.dirname(fileURLToPath(import.meta.url));
const FILM = path.join(DIR, "../brag-output/2026-11-24-cab-ride-hyde-rogers/package.json");
const { default: puppeteer } = await import(pathToFileURL(createRequire(FILM).resolve("puppeteer-core")).href);
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const { models } = JSON.parse(fs.readFileSync(path.join(DIR, "data/models.json"), "utf8"));
const only = new Set(process.argv.slice(2));
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// Kept in step with model.css's chips
const CHIP = { "Exists": ["#e7eef0", "#33464c"], "Proposed": ["#fff3d6", "#7a5200"], "Under construction": ["#ffe4cc", "#8a4300"] };

function html(m) {
  const s = m.stills[m.ogStill ?? 0], [bg, fg] = CHIP[m.status] || ["#eef1f2", "#1c2427"];
  const size = m.name.length > 40 ? 50 : m.name.length > 28 ? 58 : 68;
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; overflow: hidden; font-family: -apple-system, "Helvetica Neue", Arial, sans-serif; }
  .card { position: relative; width: 1200px; height: 630px; background: #1c2427 url("${pathToFileURL(path.join(DIR, s.src)).href}") center / cover; }
  .card::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 14px; background: #0b7285; z-index: 2; }
  .band { position: absolute; left: 0; right: 0; bottom: 0; padding: 120px 64px 40px 62px;
    background: linear-gradient(to bottom, rgba(9,40,48,0) 0%, rgba(9,40,48,.78) 38%, rgba(9,40,48,.94) 100%); color: #fff; }
  .chips { display: flex; gap: 10px; margin-bottom: 14px; }
  .chip { font-size: 21px; font-weight: 600; padding: 5px 14px; border-radius: 999px; background: ${bg}; color: ${fg}; }
  .chip.d3 { background: #0b7285; color: #fff; }
  h1 { font-size: ${size}px; line-height: 1.04; font-weight: 800; letter-spacing: -0.01em; text-wrap: balance; }
  .where { margin-top: 12px; font-size: 25px; color: #d3e6ea; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .site { margin-top: 18px; font-size: 21px; color: #9fc6ce; }
  .site b { color: #fff; font-weight: 600; }
  </style></head><body><div class="card"><div class="band">
    <div class="chips"><span class="chip">${esc(m.status)}</span>${m.glb ? '<span class="chip d3">3D model · free download</span>' : ""}</div>
    <h1>${esc(m.name)}</h1>
    <p class="where">${esc(m.where)}</p>
    <p class="site"><b>Build the Tunnel</b> · explore.buildthetunnelchicago.org/models</p>
  </div></div></body></html>`;
}

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
const tmp = path.join(DIR, ".og-card.html");
let wrote = 0;
try {
  for (const m of models) {
    if (only.size && !only.has(m.slug)) continue;
    fs.writeFileSync(tmp, html(m));
    await page.goto(pathToFileURL(tmp).href, { waitUntil: "load" });
    const jpg = await page.screenshot({ type: "jpeg", quality: 86 });
    const out = path.join(DIR, "img", m.slug, "og.jpg");
    if (fs.existsSync(out) && Buffer.compare(fs.readFileSync(out), jpg) === 0) continue;
    fs.writeFileSync(out, jpg); wrote++; console.log("card", m.slug);
  }
} finally {
  await browser.close();
  fs.rmSync(tmp, { force: true });
}
console.log(`${wrote} card(s) written`);
