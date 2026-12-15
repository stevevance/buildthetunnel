// List the city layer's OSM buildings round Union Station (local metres, the film's origin), with their keys.
// node model-library/union-station-chicago/refs/city-boxes.mjs [x0 z0 x1 z1] [--full name]
import city from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/city-wide.js";
const a = process.argv.slice(2);
const full = a.includes("--full") ? a[a.indexOf("--full") + 1] : null;
const [x0, z0, x1, z1] = a.length >= 4 && !a[0].startsWith("--") ? a.slice(0, 4).map(Number) : [-1900, -2050, -1450, -1350];
const K = 111320 * Math.cos(city.origin[1] * Math.PI / 180);
console.log("keys", Object.keys(city.buildings[0]));
city.buildings.forEach((b, k) => {
  let cx = 0, cz = 0;
  const n = b.p.length / 2;
  for (let i = 0; i < b.p.length; i += 2) { cx += b.p[i]; cz += b.p[i + 1]; }
  cx /= n; cz /= n;
  if (cx < x0 || cx > x1 || cz < z0 || cz > z1) return;
  const xs = b.p.filter((_, i) => i % 2 === 0), zs = b.p.filter((_, i) => i % 2 === 1);
  const rest = Object.fromEntries(Object.entries(b).filter(([q]) => q !== "p"));
  console.log(k, JSON.stringify(rest), "c", cx.toFixed(0), cz.toFixed(0), "x", Math.min(...xs).toFixed(0), Math.max(...xs).toFixed(0), "z", Math.min(...zs).toFixed(0), Math.max(...zs).toFixed(0),
    "lonlat", (city.origin[0] + cx / K).toFixed(5), (city.origin[1] - cz / 111070).toFixed(5));
  if (full && b.n === full) console.log("  p", JSON.stringify(b.p));
});
