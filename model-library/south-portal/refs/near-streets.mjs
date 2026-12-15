// List the city layer's named streets (assets/streets-named.js, from OSM) near the south ramp, in film-local metres.
import streets from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/streets-named.js";
const [lon0, lat0] = [-87.620063, 41.863968], kx = 111320 * Math.cos((lat0 * Math.PI) / 180);
for (const s of streets) {
  const pts = [];
  for (let i = 0; i < s.p.length; i += 2) {
    const x = (s.p[i] - lon0) * kx, z = (lat0 - s.p[i + 1]) * 111070;
    if (x > -120 && x < 140 && z > -160 && z < 260) pts.push(`${x.toFixed(0)},${z.toFixed(0)}`);
  }
  if (pts.length) console.log(s.n, pts.join(" "));
}
