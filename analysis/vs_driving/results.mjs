#!/usr/bin/env node
/*
 * Step 5: merge the drive times and commuter counts into the committed results
 * the page is built from, so build_vs_driving.js needs neither Mapbox nor LODES.
 *
 *   node analysis/vs_driving/results.mjs
 *
 * Writes analysis/results/x_vs_driving.csv (one row per checked pair) and
 * analysis/results/x_vs_driving_summary.json (the headline figures, including
 * the random sample's unbiased share of trips that beat driving).
 */
import fs from "node:fs";
import path from "node:path";
import { WORK, RESULTS, stations, readCSV, writeCSV, MILES_3 } from "./lib.mjs";
import { PARK_MIN, DEPART } from "./drive.mjs";

const st = Object.fromEntries(stations().map((s) => [s.id, s]));
const drives = readCSV(path.join(WORK, "drives.csv"));
const people = new Map(readCSV(path.join(WORK, "commuters.csv")).map((r) => [r.o + ">" + r.d, +r.commuters]));

const rows = drives.map((r) => ({
  origin: st[r.o].name, destination: st[r.d].name, o: r.o, d: r.d,
  olat: st[r.o].lat, olon: st[r.o].lon, dlat: st[r.d].lat, dlon: st[r.d].lon,
  miles: (+r.km / 1.609).toFixed(1), today_min: r.today, crosstowner_min: r.scen, routes: r.routes,
  drive_min: r.drive_min, drive_park_min: r.drive_park, drive_mi: r.drive_mi, saved_min: r.saved,
  commuters: people.get(r.o + ">" + r.d) ?? 0, random_sample: r.calib, detour_flag: r.flag,
})).sort((a, b) => b.saved_min - a.saved_min);
writeCSV(path.join(RESULTS, "x_vs_driving.csv"), rows);

const sample = rows.filter((r) => r.random_sample === "1");
const ratio = sample.map((r) => r.crosstowner_min / r.drive_park_min).sort((a, b) => a - b);
const eligible = readCSV(path.join(WORK, "pairs.csv")).filter((r) => r.usesX === "1" && +r.km >= MILES_3).length;
const summary = {
  depart: DEPART, park_min: PARK_MIN, eligible, checked: rows.length,
  beat: rows.filter((r) => +r.saved_min > 0).length,
  beat10: rows.filter((r) => +r.saved_min >= 10).length,
  beat15: rows.filter((r) => +r.saved_min >= 15).length,
  sample: sample.length,
  sample_beat: sample.filter((r) => +r.saved_min > 0).length,
  sample_median_ratio: +ratio[ratio.length >> 1].toFixed(2),
  flagged: rows.filter((r) => r.detour_flag === "1").length,
};
fs.writeFileSync(path.join(RESULTS, "x_vs_driving_summary.json"), JSON.stringify(summary, null, 2) + "\n");
console.log(summary);
