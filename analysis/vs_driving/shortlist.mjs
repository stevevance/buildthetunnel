#!/usr/bin/env node
/*
 * Step 2: choose which pairs to check with Mapbox. There are ~81,000 X-route
 * pairs 3+ miles apart, too many to drive one by one, so:
 *   1. drive a seeded random sample of CALIB pairs (with EXTRA more, it also gives
 *      the page an unbiased "how often does CrossTowner beat driving" figure);
 *   2. fit drive minutes on that sample: km, sqrt(km), and how close each end
 *      is to the Loop (downtown ends are slow at 8 AM);
 *   3. predict every pair's drive and keep the TOP pairs where CrossTowner looks
 *      furthest ahead of driving + parking.
 *
 *   node analysis/vs_driving/shortlist.mjs
 *
 * Writes work/check.csv (the shortlist plus the sample, `calib` = 1 for the
 * sample) for drive_times.mjs.
 */
import path from "node:path";
import { WORK, stations, km, readCSV, writeCSV, MILES_3 } from "./lib.mjs";
import { driveTime, saveCache, PARK_MIN } from "./drive.mjs";

const CALIB = 150, EXTRA = 150, TOP = 1000, SEED = 42;
const st = Object.fromEntries(stations().map((s) => [s.id, s]));
const LOOP = { lat: 41.8819, lon: -87.6278 };   // State & Madison

const pairs = readCSV(path.join(WORK, "pairs.csv")).filter((r) => r.usesX === "1" && +r.km >= MILES_3);

// seeded sample (mulberry32), so a rerun picks the same pairs and hits the cache
let t = SEED;
const rand = () => { t |= 0; t = (t + 0x6d2b79f5) | 0; let x = Math.imul(t ^ (t >>> 15), 1 | t); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
const sample = [], taken = new Set();
while (sample.length < CALIB) { const i = Math.floor(rand() * pairs.length); if (!taken.has(i)) { taken.add(i); sample.push(pairs[i]); } }
for (const r of sample) r.drive = (await driveTime(r.o, r.d)).min;
saveCache();
// EXTRA more random pairs (added 2026-12-27) make the unbiased figure steadier. The fit below still uses only the first
// CALIB, so the shortlist doesn't change.
const extra = [];
while (extra.length < EXTRA) { const i = Math.floor(rand() * pairs.length); if (!taken.has(i)) { taken.add(i); extra.push(pairs[i]); } }
const random = [...sample, ...extra];

// least squares by the normal equations
const feat = (r) => { const k = +r.km; return [1, k, Math.sqrt(k), Math.exp(-km(st[r.o], LOOP) / 4), Math.exp(-km(st[r.d], LOOP) / 4)]; };
const X = sample.map(feat), y = sample.map((r) => r.drive), p = X[0].length;
const A = Array.from({ length: p }, (_, i) => Array.from({ length: p }, (_, j) => X.reduce((s, x) => s + x[i] * x[j], 0)));
const b = Array.from({ length: p }, (_, i) => X.reduce((s, x, n) => s + x[i] * y[n], 0));
for (let i = 0; i < p; i++) for (let k = i + 1; k < p; k++) { const f = A[k][i] / A[i][i]; for (let j = i; j < p; j++) A[k][j] -= f * A[i][j]; b[k] -= f * b[i]; }
const B = Array(p).fill(0);
for (let i = p - 1; i >= 0; i--) B[i] = (b[i] - A[i].slice(i + 1).reduce((s, a, j) => s + a * B[i + 1 + j], 0)) / A[i][i];
const pred = (r) => feat(r).reduce((s, v, i) => s + v * B[i], 0);
const res = sample.map((r, n) => y[n] - pred(r)), ybar = y.reduce((a, v) => a + v) / y.length;
const sse = res.reduce((s, e) => s + e * e, 0);
console.log(`fit on ${CALIB} drives: R2 ${(1 - sse / y.reduce((s, v) => s + (v - ybar) ** 2, 0)).toFixed(2)}, ` +
  `residual SD ${Math.sqrt(sse / (y.length - p)).toFixed(1)} min`);

for (const r of pairs) r.adv = pred(r) + PARK_MIN - +r.scen;
pairs.sort((a, c) => c.adv - a.adv);
const key = (r) => r.o + ">" + r.d, inSample = new Set(random.map(key));
const check = pairs.slice(0, TOP).map((r) => ({ ...r, calib: inSample.has(key(r)) ? 1 : 0 }));
const have = new Set(check.map(key));
for (const r of random) if (!have.has(key(r))) check.push({ ...r, calib: 1 });
else check.find((c) => key(c) === key(r)).calib = 1;
writeCSV(path.join(WORK, "check.csv"), check, ["o", "d", "km", "scen", "today", "routes", "usesX", "calib"]);
console.log(`check.csv: ${check.length} pairs (top ${TOP} by predicted advantage + ${random.length} random); ` +
  `${pairs.filter((r) => r.adv > 0).length} of ${pairs.length} pairs predicted to beat driving + ${PARK_MIN} min parking`);
