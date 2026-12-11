/*
 * Shared helpers for the faster-than-driving pipeline (analysis/vs_driving/).
 * See README.md in this folder for the order the scripts run in.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const HERE = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(HERE, "../..");
export const DATA = path.join(ROOT, "planner", "data");
export const WORK = path.join(HERE, "work");            // gitignored
export const RESULTS = path.join(ROOT, "analysis", "results");
export const LODES = path.join(ROOT, "analysis", "data", "lodes");   // gitignored
fs.mkdirSync(WORK, { recursive: true });

export const readJSON = (p) => JSON.parse(fs.readFileSync(p, "utf8"));
export const stations = () => readJSON(path.join(DATA, "stations.json"));

// Straight-line km, flat-earth at Chicago's latitude (plenty for ranking pairs).
export const km = (a, b) => Math.hypot((a.lon - b.lon) * 83.0, (a.lat - b.lat) * 110.57);
export const MILES_3 = 4.828;   // the minimum trip length, in km

// .env at the repo root (gitignored). Values are never printed.
export function env() {
  const f = path.join(ROOT, ".env");
  if (!fs.existsSync(f)) return {};
  return Object.fromEntries(fs.readFileSync(f, "utf8").split("\n")
    .filter((l) => /^\w+=/.test(l))
    .map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1).trim()]));
}

// Minimal CSV: quotes fields that need it; reads quoted fields back.
const q = (v) => (v == null ? "" : /[",\n]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v));
export function writeCSV(file, rows, cols) {
  cols = cols || Object.keys(rows[0] || {});
  fs.writeFileSync(file, [cols.join(",")].concat(rows.map((r) => cols.map((c) => q(r[c])).join(","))).join("\n") + "\n");
}
export function csvRow(l) {
  const o = []; let c = "", inq = false;
  for (let i = 0; i < l.length; i++) {
    const ch = l[i];
    if (inq && ch === '"' && l[i + 1] === '"') { c += '"'; i++; }
    else if (ch === '"') inq = !inq;
    else if (ch === "," && !inq) { o.push(c); c = ""; }
    else c += ch;
  }
  o.push(c);
  return o;
}
export function readCSV(file) {
  const lines = fs.readFileSync(file, "utf8").trim().split("\n"), H = csvRow(lines[0]);
  return lines.slice(1).map((l) => Object.fromEntries(csvRow(l).map((v, i) => [H[i], v])));
}
