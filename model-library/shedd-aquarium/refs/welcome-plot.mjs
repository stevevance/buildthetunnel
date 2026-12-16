// Draws the OSM Welcome Garden features over the 2025 orthophoto (private/) and prints the LiDAR over the garden
import fs from "node:fs"; import { execFileSync } from "node:child_process";
const C = [-87.6137, 41.8676], KX = 111320 * Math.cos(C[1] * Math.PI / 180), KZ = 111070;
const L = (p) => [(p.lon - C[0]) * KX, (C[1] - p.lat) * KZ];
const els = JSON.parse(fs.readFileSync(new URL("./osm-welcome.json", import.meta.url))).elements;
const W = [-64.0, 9.1], Z = [82.2, 157.7];
const P = ([x, z]) => [((x - W[0]) / (W[1] - W[0]) * 1000).toFixed(0), ((z - Z[0]) / (Z[1] - Z[0]) * 1000).toFixed(0)];
const draw = [];
const ring = (id, col) => { const e = els.find((q) => q.id === id); draw.push("-stroke", col, "-strokewidth", "3", "-fill", "none", "-draw", "polyline " + e.geometry.map(L).map(P).map((p) => p.join(",")).join(" ")); };
ring(502757049, "yellow"); ring(766396248, "cyan"); ring(766396249, "magenta"); ring(766396250, "magenta"); ring(766536493, "orange"); ring(951489677, "red"); ring(766536492, "white");
for (const e of els) if (e.tags?.natural === "tree" || e.tags?.waterway) { const [a, b] = P(L(e)); draw.push("-stroke", "lime", "-fill", "none", "-draw", `circle ${a},${b} ${+a + 8},${b}`); }
const dir = new URL("../private/", import.meta.url).pathname;
execFileSync("magick", [dir + "cookortho2025-welcome.jpg", ...draw, "-resize", "700x700", dir + "welcome-overlay.jpg"]);
// LiDAR over the garden, 4 m cells: DTM - 186.0 (grade) and DSM - DTM (canopy), in decimetres
const rows = fs.readFileSync(new URL("./lidar-welcome.csv", import.meta.url), "utf8").trim().split("\n").slice(1).map((l) => l.split(",").map(Number));
const at = new Map(rows.map(([x, z, t, s]) => [x + "," + z, [t, s]]));
for (const k of [0, 1]) {
  console.log(k ? "canopy dm (DSM-DTM)" : "grade dm (DTM-186.0)");
  for (let z = 92; z <= 150; z += 4) { let s = String(z).padStart(4); for (let x = -60; x <= 4; x += 4) { const v = at.get(x + "," + z); s += v ? String(Math.round(k ? (v[1] - v[0]) * 10 : (v[0] - 186) * 10)).padStart(4) : "   ."; } console.log(s); }
}
