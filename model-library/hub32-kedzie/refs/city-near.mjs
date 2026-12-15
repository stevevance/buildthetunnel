// List what the city layer (assets/city-wide.js) and tracks.js draw near Lake St and Kedzie Ave, with their indices.
//   node model-library/hub32-kedzie/refs/city-near.mjs
import city from "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/city-wide.js";
const LON = -87.7063, LAT = 41.8847;
const [lon0, lat0] = city.origin;
const kx = 111320 * Math.cos(lat0 * Math.PI / 180), kz = 111070;
const cx = (LON - lon0) * kx, cz = (lat0 - LAT) * kz;
console.log("keys", Object.keys(city).map((k) => k + ":" + (Array.isArray(city[k]) ? city[k].length : typeof city[k])).join(" "));
console.log("site local", cx.toFixed(1), cz.toFixed(1));
for (const k of Object.keys(city)) {
  const arr = city[k];
  if (!Array.isArray(arr) || k === "route") continue;
  console.log("sample", k, JSON.stringify(arr[0]).slice(0, 300));
  arr.forEach((e, i) => {
    const s = JSON.stringify(e);
    const nums = s.match(/-?\d+(\.\d+)?/g)?.map(Number) || [];
    // find any x,z pair within 220 m of the site
    for (let j = 0; j + 1 < nums.length; j++) {
      if (Math.abs(nums[j] - cx) < 220 && Math.abs(nums[j + 1] - cz) < 220) { console.log(k, i, s.slice(0, 260)); break; }
    }
  });
}
