#!/usr/bin/env node
/*
 * Put a <lastmod> on every page in sitemap.xml: the day the page's own content last changed.
 *
 *   node models/sitemap-dates.mjs      (models/build.mjs runs it too; run it alone after editing any other page)
 *
 * The date comes from Git: the newest commit that changed the page's text or pictures. The shared header and menu, the
 * <head>, scripts and styles don't count, so a new menu link doesn't make every page look new (search engines stop
 * trusting dates that do that). A page with uncommitted changes to its content gets today's date.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), SITE = "https://explore.buildthetunnelchicago.org/";
const git = (...a) => execFileSync("git", ["-C", ROOT, ...a], { encoding: "utf8", maxBuffer: 1 << 26, stdio: ["ignore", "pipe", "ignore"] });
const content = (html) => {
  const body = html.replace(/^[\s\S]*?<body[^>]*>/i, "").replace(/<header[\s\S]*?<\/header>/i, "").replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, "");
  const pics = [...body.matchAll(/<img[^>]*?\ssrc="([^"]+)"/g)].map((m) => m[1].replace(/(-\d+)?\.\w+$/, ""));   // not the format or size
  return body.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() + pics.join();
};
const now = new Date(), today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, "0")).join("-");

function lastChange(file) {
  let next = content(fs.readFileSync(path.join(ROOT, file), "utf8")), date = today;
  for (const row of git("log", "--format=%H %cs", "--", file).trim().split("\n").filter(Boolean)) {
    const [hash, day] = row.split(" ");
    let was; try { was = content(git("show", `${hash}:${file}`)); } catch { break; }
    if (was !== next) return date;     // the commit after this one made the change
    date = day;
  }
  return date;
}

const file = path.join(ROOT, "sitemap.xml");
const out = fs.readFileSync(file, "utf8").replace(/<url><loc>([^<]+)<\/loc>(?:<lastmod>[^<]*<\/lastmod>)?<\/url>/g, (_, loc) => {
  const p = loc.slice(SITE.length), src = p === "" || p.endsWith("/") ? p + "index.html" : p;
  return `<url><loc>${loc}</loc><lastmod>${lastChange(src)}</lastmod></url>`;
});
fs.writeFileSync(file, out);
console.log(`sitemap.xml: ${(out.match(/<lastmod>/g) || []).length} pages dated`);
