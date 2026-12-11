#!/usr/bin/env node
/*
 * Step 3: Mapbox 8 AM drive times for every pair in work/check.csv.
 *
 *   node analysis/vs_driving/drive_times.mjs
 *
 * Writes work/drives.csv: the check.csv columns plus drive_min, drive_park
 * (drive + PARK_MIN), drive_mi, saved (drive_park - CrossTowner minutes; > 0
 * means the train is faster) and flag (route much longer than the straight
 * line: check it by hand). Cached, so it is cheap to rerun.
 */
import path from "node:path";
import { WORK, readCSV, writeCSV } from "./lib.mjs";
import { driveTime, saveCache, PARK_MIN, DEPART } from "./drive.mjs";

const rows = readCSV(path.join(WORK, "check.csv"));
let n = 0;
for (const r of rows) {
  const d = await driveTime(r.o, r.d);
  r.drive_min = d.min.toFixed(1);
  r.drive_park = (d.min + PARK_MIN).toFixed(1);
  r.drive_mi = d.miles.toFixed(1);
  r.saved = (d.min + PARK_MIN - +r.scen).toFixed(1);
  r.flag = d.flag ? 1 : 0;
  if (++n % 100 === 0) console.log(n, "of", rows.length);
}
saveCache();
writeCSV(path.join(WORK, "drives.csv"), rows.map((r) => ({ ...r, depart: DEPART })));
console.log(`${rows.length} drives; ${rows.filter((r) => +r.saved > 0).length} beat driving + parking, ` +
  `${rows.filter((r) => +r.saved >= 10).length} by 10+ min, ${rows.filter((r) => +r.saved >= 15).length} by 15+; ` +
  `${rows.filter((r) => r.flag === 1).length} flagged as long detours`);
