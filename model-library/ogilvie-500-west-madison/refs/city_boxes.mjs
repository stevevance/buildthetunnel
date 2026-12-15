// List the city layer's OSM boxes round Ogilvie / 500 W Madison, in the film frame (x east, z south, m), with lon/lat.
// node model-library/ogilvie-500-west-madison/refs/city_boxes.mjs
import city from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/city-wide.js";
const O = city.origin, KX = 111320 * Math.cos(O[1] * Math.PI / 180), KY = 111070;
const X = (lon) => (lon - O[0]) * KX, Z = (lat) => (O[1] - lat) * KY;
const [x0, x1, z0, z1] = [X(-87.6420), X(-87.6385), Z(41.8862), Z(41.8808)];
console.log("keys", Object.keys(city), "building keys", Object.keys(city.buildings[0]));
city.buildings.forEach((b, i) => {
  const xs = [], zs = [];
  for (let k = 0; k < b.p.length; k += 2) { xs.push(b.p[k]); zs.push(b.p[k + 1]); }
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cz = (Math.min(...zs) + Math.max(...zs)) / 2;
  if (cx < x0 || cx > x1 || cz < z0 || cz > z1) return;
  const { p, ...rest } = b;
  console.log(i, JSON.stringify(rest), "n", b.p.length / 2, "x", Math.min(...xs).toFixed(0), Math.max(...xs).toFixed(0), "z", Math.min(...zs).toFixed(0), Math.max(...zs).toFixed(0),
    "lonlat", (O[0] + cx / KX).toFixed(5), (O[1] - cz / KY).toFixed(5));
});
for (const key of ["railways", "rails", "tracks"]) if (city[key]) console.log(key, city[key].length);
