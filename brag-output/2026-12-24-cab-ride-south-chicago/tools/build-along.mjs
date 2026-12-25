/* What public records say of every building in the film -> assets/along.js
 * cache/records.json (not in the repo) holds three queries over the film's bounding box, December 2026:
 *   cb   City of Chicago Building Footprints (syp8-uezg): stories, year_built
 *   pq   Cook County Assessor Parcel Universe 2024 (nj4t-kc8j): class; ch2  Improvement Characteristics 2024 (x54s-btds): wall, roof
 * A record belongs to a building when its middle is inside the outline, or its parcel's middle is within 11 m. Run: node tools/build-along.mjs */
import fs from "fs";
const at = (f) => new URL("../" + f, import.meta.url);
fs.writeFileSync(at("cache/data.mjs"), fs.readFileSync(at("assets/data.js"), "utf8"));
const D = (await import(at("cache/data.mjs"))).default, { cb, pq, ch2 } = JSON.parse(fs.readFileSync(at("cache/records.json"), "utf8"));
const O = D.origin, K = 111320 * Math.cos(O[1] * Math.PI / 180), xy = (lo, la) => [(lo - O[0]) * K, (O[1] - la) * 111070];
const inside = (x, z, q) => { let c = false; for (let i = 0, j = q.length - 1; i < q.length; j = i++) { const [a, b] = q[i], [e, f] = q[j]; if ((b > z) !== (f > z) && x < (e - a) * (z - b) / (f - b) + a) c = !c; } return c; };
const middle = (q) => { let A = 0, x = 0, z = 0; q.forEach((p, i) => { const n = q[(i + 1) % q.length], k = p[0] * n[1] - n[0] * p[1]; A += k; x += (p[0] + n[0]) * k; z += (p[1] + n[1]) * k; }); return A ? [x / 3 / A, z / 3 / A, Math.abs(A / 2)] : [q[0][0], q[0][1], 0]; };
const grid = () => { const m = new Map(), k = (x, z) => Math.floor(x / 30) + "," + Math.floor(z / 30); return { put: (o) => { const s = k(o.x, o.z); m.has(s) ? m.get(s).push(o) : m.set(s, [o]); }, box: (x0, z0, x1, z1) => { const out = []; for (let x = Math.floor(x0 / 30); x <= Math.floor(x1 / 30); x++) for (let z = Math.floor(z0 / 30); z <= Math.floor(z1 / 30); z++) out.push(...(m.get(x + "," + z) || [])); return out; } }; };
const C = grid(), P = grid(), H = new Map(ch2.map((c) => [c.pin, c]));
for (const r of cb) { const [x, z, A] = middle(r.the_geom.coordinates[0][0].slice(0, -1).map(([a, b]) => xy(a, b))); C.put({ x, z, A, r }); }
for (const p of pq) { const [x, z] = xy(+p.lon, +p.lat); P.put({ x, z, c: p.class || "", pin: p.pin }); }
const rows = []; for (const b of D.buildings) {
  const q = []; for (let i = 0; i < b.p.length; i += 2) q.push([b.p[i], b.p[i + 1]]); const X = q.map((p) => p[0]), Z = q.map((p) => p[1]), bb = [Math.min(...X), Math.min(...Z), Math.max(...X), Math.max(...Z)], [x, z] = middle(q);
  const c = C.box(...bb).filter((c) => inside(c.x, c.z, q)).sort((a, b) => b.A - a.A)[0]?.r, p = P.box(...bb).filter((p) => inside(p.x, p.z, q))[0] || P.box(x - 11, z - 11, x + 11, z + 11).map((p) => [Math.hypot(p.x - x, p.z - z), p]).filter((v) => v[0] < 11).sort((a, b) => a[0] - b[0])[0]?.[1], h = p && H.get(p.pin);
  const st = Math.max(+c?.stories || 0, +c?.no_stories || 0, 0) || b.lv || 0, yr = +c?.year_built || +h?.char_yrblt || 0, w = h?.char_ext_wall; if (!st && !yr && !p) continue;
  rows.push("  " + b.id + ": " + JSON.stringify([st, yr, p?.c || "", w === "Frame" ? "F" : w === "Stucco" ? "S" : w ? "M" : "", /Shingle/.test(h?.char_roof_cnst) ? 1 : 0]));
}
fs.writeFileSync(at("assets/along.js"), "/* made by tools/build-along.mjs: OpenStreetMap way: [stories, year built, Assessor class, wall (F frame, S stucco, M masonry), pitched roof] */\nexport const ALONG = {\n" + rows.join(",\n") + "\n};\n");
console.log(rows.length, "of", D.buildings.length, "buildings");
