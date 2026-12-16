// Compares the roofs with the 2022 LiDAR (refs/lidar-roofs-3m.csv): DSM - 186.0 m per part, and a text map
import fs from "node:fs";
import { sheddAquariumBuildingFootprints as F } from "../shedd-aquarium.js";
const [outer, main, ocean, phelps, rot] = F().map((f) => { const r = []; for (let i = 0; i < f.length - 2; i += 2) r.push([f[i], f[i + 1]]); return r; });
const inR = (r, x, z) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const [xi, zi] = r[i], [xj, zj] = r[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; };
const pts = fs.readFileSync(new URL("./lidar-roofs-3m.csv", import.meta.url), "utf8").trim().split("\n").slice(1).map((l) => l.split(",").map(Number)).map(([x, z, t, s]) => ({ x, z, h: s - 186, g: t - 186 }));
const rotC = rot.reduce((c, [x, z]) => [c[0] + x / rot.length, c[1] + z / rot.length], [0, 0]);
const parts = {
  "west wing (gable)": (p) => p.x > -78 && p.x < -43 && Math.abs(p.z) < 12,
  "rotunda r<10": (p) => Math.hypot(p.x - rotC[0], p.z - rotC[1]) < 10,
  "rotunda stage r 13-16": (p) => { const d = Math.hypot(p.x - rotC[0], p.z - rotC[1]); return d > 13 && d < 16; },
  "old wings (rest of main)": (p) => inR(main, p.x, p.z) && !(p.x > -78 && p.x < -43 && Math.abs(p.z) < 14) && Math.hypot(p.x - rotC[0], p.z - rotC[1]) > 17,
  "oceanarium": (p) => inR(ocean, p.x, p.z),
  "phelps": (p) => inR(phelps, p.x, p.z),
  "link/north lobe (outer only)": (p) => inR(outer, p.x, p.z) && !inR(main, p.x, p.z) && !inR(ocean, p.x, p.z) && !inR(phelps, p.x, p.z),
};
const q = (a, f) => a[Math.min(a.length - 1, Math.floor(f * a.length))];
for (const [k, f] of Object.entries(parts)) {
  const h = pts.filter(f).map((p) => p.h).filter((v) => v === v).sort((a, b) => a - b);
  console.log(k.padEnd(30), "n", h.length, "p10", q(h, .1).toFixed(1), "p50", q(h, .5).toFixed(1), "p90", q(h, .9).toFixed(1), "max", h[h.length - 1].toFixed(1));
}
console.log("rotunda centre", rotC.map((v) => v.toFixed(1)).join(","));
// Text map of DSM - 186 (m) over the building, 6 m cells
const at = new Map(pts.map((p) => [p.x + "," + p.z, p.h]));
let hdr = "     "; for (let x = -81; x <= 87; x += 6) hdr += String(x).padStart(4); console.log(hdr);
for (let z = -72; z <= 72; z += 6) { let s = String(z).padStart(4) + " "; for (let x = -81; x <= 87; x += 6) { const v = at.get(x + "," + z); s += v === undefined || v !== v ? "   ." : String(Math.round(v)).padStart(4); } console.log(s); }
// Old wings: cells 1.2 m or more above their 3x3 neighbourhood median (rooftop units, skylights)
const ow = pts.filter(parts["old wings (rest of main)"]).concat(pts.filter(parts.oceanarium));
const bumps = ow.filter((p) => { const n = []; for (let dx = -6; dx <= 6; dx += 3) for (let dz = -6; dz <= 6; dz += 3) { const v = at.get((p.x + dx) + "," + (p.z + dz)); if (v === v && v !== undefined) n.push(v); } n.sort((a, b) => a - b); return p.h - n[n.length >> 1] > 1.2 && p.h < 20; });
console.log("bumps", bumps.map((p) => `${p.x},${p.z}:${p.h.toFixed(1)}`).join(" "));
