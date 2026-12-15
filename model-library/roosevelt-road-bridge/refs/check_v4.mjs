// v4 check: each yard bent's cap soffit over the film's flat yard (tracks at y = 0.15) against the real clearance (LiDAR,
// measure-v4.csv: deck top - 1.95 m - the DTM under it), the deck's steepest grade, and the build's counts.
// node model-library/roosevelt-road-bridge/refs/check_v4.mjs
import * as THREE from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/vendor/three.module.js";
import { rooseveltRoadBents, rooseveltRoadDeck, buildRooseveltRoadBridge, ROOSEVELT_ROAD_BRIDGE_CENTRE as C } from "../roosevelt-road-bridge.js";
const G = [-2.36, -2.2, -2.17, -2.15, -2.11, -1.99, -1.95, -1.89, -1.76, -1.71, -1.63, -1.59];       // DTM under the deck at each bent
const D = [4.67, 5.43, 5.54, 5.55, 5.59, 5.63, 5.67, 5.68, 5.73, 5.74, 5.79, 5.83];                 // DSM deck top at each bent
const OLD = [4.51, 5.42, 5.51, 5.57, 5.57, 5.63, 5.66, 5.68, 5.72, 5.75, 5.79, 5.84];               // v3's deck top there (PROFILE)
rooseveltRoadBents(C).filter((q) => q.kind === "bent").slice(0, 12).forEach((q, i) => console.log(`bent ${i + 1}\tx ${((q.a[0] + q.b[0]) / 2).toFixed(1)}\tv3 ${(OLD[i] - 1.95 - 0.15).toFixed(2)}\tv4 ${(q.soffit - 0.15).toFixed(2)}\treal ${(D[i] - 1.95 - G[i]).toFixed(2)}\tdeck ${q.top}`));
const d = rooseveltRoadDeck(C); let mx = [0, 0];
for (let i = 1; i < d.length; i++) { const g = (d[i][2] - d[i - 1][2]) / (d[i][0] - d[i - 1][0]); if (Math.abs(g) > Math.abs(mx[0])) mx = [g, d[i][0]]; }
mx[0] = +(100 * mx[0]).toFixed(1);
console.log("steepest grade %", mx, "deck at", d.filter((p) => [-372.6, -361.6, -268, -228.1, -79.1, -45, -39.4, 0].some((x) => Math.abs(p[0] - x) < 0.05)).map((p) => `${p[0]}: ${p[2].toFixed(2)}`).join(", "));
globalThis.document = { createElement: () => ({ getContext: () => new Proxy({}, { get: () => () => {} }) }) };
const t = performance.now(), g = buildRooseveltRoadBridge({ THREE });
console.log(g.userData.counts, (performance.now() - t).toFixed(0), "ms");
