// node model-library/target-clark/refs/generator/survey.mjs: the city layer's boxes (assets/city-wide.js) whose center is inside the site
import city from "../../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/city-wide.js";
import { targetClarkSite } from "../../target-clark.js";
const ring = targetClarkSite(city.origin)[0];
const inside = (x, z) => { let c = false; for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2) { const xi = ring[i], zi = ring[i + 1], xj = ring[j], zj = ring[j + 1]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; };
const hit = [];
city.buildings.forEach((b, k) => {
  const xs = [], zs = []; for (let i = 0; i < b.p.length; i += 2) { xs.push(b.p[i]); zs.push(b.p[i + 1]); }
  const c = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...zs) + Math.max(...zs)) / 2];
  if (inside(c[0], c[1])) hit.push({ k, w: +(Math.max(...xs) - Math.min(...xs)).toFixed(0), d: +(Math.max(...zs) - Math.min(...zs)).toFixed(0), h: b.h });
});
console.log("city boxes inside the site:", JSON.stringify(hit), "ring", ring.map((v) => +v.toFixed(0)).join(","));
