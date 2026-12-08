#!/usr/bin/env node
/*
 * Write the film's alignment around each tunnel portal (the ramp, the portal, the first stretch of bore) as JSON, for
 * modeling the portals outside cab-ride.js.
 *
 *   node tools/portal-geometry.mjs <out-dir>
 *
 * Writes <out-dir>/portal-geometry.json: the bore and trench constants, the landmarks (RAMP_START, PORTAL, PORTAL2,
 * RAMP_END, as distances d along the line) and, for each portal, a sample every 2 m from 120 m beyond the ramp's end
 * to 80 m into the bore: d, local x / y / z (metres, y up, cab-ride.js's frame, origin city.origin), lon / lat, and the
 * unit tangent. y is the rail level relative to the street (0 = grade). It repeats cab-ride.js's `path` and `profile`
 * (keep them in step); the bank is left out, as the line is straight at both portals.
 */
import fs from "node:fs";
import path from "node:path";
import * as THREE from "../assets/vendor/three.module.js";
import city from "../assets/city.js";
import { buildPlan } from "../assets/cab-ride.js";
import { JOIN_SIGMA } from "../assets/tracks.js";

const outDir = process.argv[2] || ".";
// from cab-ride.js (createCabRide), at the time of writing
const LEAD_IN = 1400, RAMP_FROM = -130, RAMP_LEN = 300, DEPTH = 11.5, R = 5.3, CY = 2.7, TRENCH = 5.65, BED = 4.45, OFF = 2.15;

const KX = 111320 * Math.cos(city.origin[1] * Math.PI / 180), KY = 111070;
const { plan, joinIndex, routeEnd } = buildPlan(THREE, city);
let planLen = 0;
const pd = plan.map((p, i) => (planLen += i ? p.distanceTo(plan[i - 1]) : 0));
const D0 = pd[joinIndex] - JOIN_SIGMA;
const RAMP1 = D0 + LEAD_IN + RAMP_FROM, RAMP2 = pd[routeEnd] - 20 - RAMP_LEN;
const smooth = (x) => { x = Math.min(Math.max(x, 0), 1); return x * x * (3 - 2 * x); };
// (the DEEP dip between Union Station and Randolph/Clinton and the embankments are far from both portals: left out)
const profile = (d) => -DEPTH * smooth((d - RAMP1) / RAMP_LEN) * (1 - smooth((d - RAMP2) / RAMP_LEN));
const curve = new THREE.CatmullRomCurve3(plan.map((p, i) => new THREE.Vector3(p.x, profile(pd[i]), p.y)), false, "centripetal");
curve.arcLengthDivisions = Math.ceil(planLen / 0.6);
const LENGTH = curve.getLength();

let PORTAL = 0, PORTAL2 = 0, RAMP_START = 0, RAMP_END = 0;
for (let d = 0; d < LENGTH; d += 0.5) {
  const p = curve.getPointAt(d / LENGTH);
  if (p.y < -0.02) { if (!RAMP_START) RAMP_START = d; RAMP_END = d; }
  if (p.y + CY + R < -0.7) { if (!PORTAL) PORTAL = d; PORTAL2 = d; }
}
const sample = (d0, d1) => {
  const out = [];
  for (let d = d0; d <= d1; d += 2) {
    const u = d / LENGTH, p = curve.getPointAt(u), t = curve.getTangentAt(u);
    out.push({ d: +d.toFixed(1), x: +p.x.toFixed(3), y: +p.y.toFixed(3), z: +p.z.toFixed(3),
      lon: +(city.origin[0] + p.x / KX).toFixed(7), lat: +(city.origin[1] - p.z / KY).toFixed(7),
      tan: [+t.x.toFixed(5), +t.y.toFixed(5), +t.z.toFixed(5)] });
  }
  return out;
};
const data = {
  note: "cab-ride.js's alignment near the two portals. Local metres: x east, y up (rail level; 0 = street grade), z south; origin = city.origin [lon, lat]; x = (lon - lon0) * 111320 * cos(lat0), z = (lat0 - lat) * 111070. The train runs from south (small d) to north (large d). The right of the line is cross(tan, up).",
  origin: city.origin, length: LENGTH,
  constants: { R, CY, TRENCH, BED, OFF, DEPTH, RAMP_LEN,
    meaning: "R bore radius (one bore, two tracks); CY bore centre above the rail; TRENCH half-width between a ramp's retaining walls; BED half-width of the track bed in the bore; OFF each track's centre from the centreline; DEPTH rail depth below grade in the tunnel" },
  landmarks: { RAMP_START, PORTAL, PORTAL2, RAMP_END,
    meaning: "RAMP_START: the south ramp leaves grade; PORTAL: the south portal (bore roof 0.7 m below grade); PORTAL2: the north portal; RAMP_END: the north ramp reaches grade" },
  south: sample(RAMP_START - 120, PORTAL + 80),
  north: sample(PORTAL2 - 80, RAMP_END + 120),
};
fs.writeFileSync(path.join(outDir, "portal-geometry.json"), JSON.stringify(data));
console.log(JSON.stringify(data.landmarks), "south", data.south.length, "north", data.north.length);
