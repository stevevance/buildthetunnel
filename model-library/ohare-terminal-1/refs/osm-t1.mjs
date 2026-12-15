// Terminal 1's OSM outlines in local metres: node model-library/ohare-terminal-1/refs/osm-t1.mjs <overpass.json> <out.json> [png]
// Keeps Concourse B (way 163500101), Concourse C (rel 13749364), Terminal 1 (rel 20666733), the unnamed terminal
// way 163500130, Terminal 2 (way 163500141), the E/F link (163500105), the ATS-T1 station, the gates (B*, C*) and jet
// bridges; prints each ring simplified to 1.5 m, and plots them to a PNG (if PIL-free: a PPM written by hand).
import fs from "node:fs";
const [src, out, png] = process.argv.slice(2);
const d = JSON.parse(fs.readFileSync(src, "utf8"));
const LON0 = -87.9060, LAT0 = 41.9790, KX = 111320 * Math.cos(LAT0 * Math.PI / 180), KZ = 111070;
const L = ([lon, lat]) => [+((lon - LON0) * KX).toFixed(2), +((LAT0 - lat) * KZ).toFixed(2)];
const WAYS = { 163500101: "B", 163500130: "unnamed", 163500141: "T2", 163500105: "EF-link", 163500140: "ATS-T1" };
const RELS = { 13749364: "C", 20666733: "T1" };
const res = { origin: [LON0, LAT0], rings: [], gates: [], bridges: [] };
const dp = (pts, eps) => {
  if (pts.length < 3) return pts;
  const [a, b] = [pts[0], pts[pts.length - 1]];
  let im = 0, dm = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const [x, z] = pts[i], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1;
    const dd = Math.abs((x - a[0]) * dz - (z - a[1]) * dx) / l;
    if (dd > dm) { dm = dd; im = i; }
  }
  return dm < eps ? [a, b] : [...dp(pts.slice(0, im + 1), eps).slice(0, -1), ...dp(pts.slice(im), eps)];
};
// join relation member ways into closed rings
const joinRings = (segs) => {
  const rings = [], left = segs.map((s) => s.slice());
  while (left.length) {
    let r = left.shift();
    for (let guard = 0; guard < 500 && (r[0][0] !== r[r.length - 1][0] || r[0][1] !== r[r.length - 1][1]); guard++) {
      const e = r[r.length - 1], i = left.findIndex((s) => (s[0][0] === e[0] && s[0][1] === e[1]) || (s[s.length - 1][0] === e[0] && s[s.length - 1][1] === e[1]));
      if (i < 0) break;
      let s = left.splice(i, 1)[0]; if (!(s[0][0] === e[0] && s[0][1] === e[1])) s = s.reverse();
      r = r.concat(s.slice(1));
    }
    rings.push(r);
  }
  return rings;
};
for (const e of d.elements) {
  const t = e.tags || {};
  if (e.type === "node" && t.aeroway === "gate" && /^[BC]/.test(t.ref || t.name || "")) res.gates.push({ ref: t.ref || t.name, id: e.id, p: L([e.lon, e.lat]) });
  if (e.type === "way" && t.aeroway === "jet_bridge") res.bridges.push({ id: e.id, p: e.geometry.map((g) => L([g.lon, g.lat])) });
  if (e.type === "way" && WAYS[e.id]) res.rings.push({ name: WAYS[e.id], id: "w" + e.id, role: "outer", p: e.geometry.map((g) => L([g.lon, g.lat])) });
  if (e.type === "relation" && RELS[e.id]) {
    for (const role of ["outer", "inner"]) {
      const segs = e.members.filter((m) => m.type === "way" && m.role === role && m.geometry).map((m) => m.geometry.map((g) => [g.lon, g.lat]));
      for (const r of joinRings(segs)) res.rings.push({ name: RELS[e.id], id: "r" + e.id, role, p: r.map(L) });
    }
  }
}
for (const r of res.rings) {
  // a closed ring: split at the point farthest from its start, simplify both halves
  let k = 0, dk = 0; r.p.forEach((p, i) => { const dd = Math.hypot(p[0] - r.p[0][0], p[1] - r.p[0][1]); if (dd > dk) { dk = dd; k = i; } });
  const s = [...dp(r.p.slice(0, k + 1), 1.5).slice(0, -1), ...dp(r.p.slice(k), 1.5)];
  r.s = s;
  const xs = r.p.map((p) => p[0]), zs = r.p.map((p) => p[1]);
  console.log(r.name, r.id, r.role, r.p.length, "->", s.length, "x", Math.min(...xs).toFixed(0), Math.max(...xs).toFixed(0), "z", Math.min(...zs).toFixed(0), Math.max(...zs).toFixed(0));
  console.log("  ", s.map((p) => p.map((v) => v.toFixed(0)).join(",")).join(" "));
}
console.log("gates", res.gates.length, res.gates.map((g) => `${g.ref}@${g.p.map((v) => v.toFixed(0))}`).sort().join(" "));
console.log("jet bridges", res.bridges.length);
fs.writeFileSync(out, JSON.stringify(res));
// plot as a binary PPM (no image libraries needed), 1 px = 1 m, then the caller converts it
if (png) {
  const all = res.rings.flatMap((r) => r.p).concat(res.bridges.flatMap((b) => b.p));
  const x0 = Math.min(...all.map((p) => p[0])) - 20, z0 = Math.min(...all.map((p) => p[1])) - 20;
  const W = Math.ceil(Math.max(...all.map((p) => p[0])) - x0 + 20), H = Math.ceil(Math.max(...all.map((p) => p[1])) - z0 + 20);
  const img = Buffer.alloc(W * H * 3, 255);
  const put = (x, z, c) => { x = Math.round(x - x0); z = Math.round(z - z0); if (x >= 0 && z >= 0 && x < W && z < H) img.set(c, (z * W + x) * 3); };
  const line = (a, b, c) => { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1])) + 1; for (let i = 0; i <= n; i++) put(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, c); };
  const COL = { B: [200, 0, 0], C: [0, 0, 200], T1: [0, 150, 0], unnamed: [200, 0, 200], T2: [120, 120, 120], "EF-link": [160, 160, 160], "ATS-T1": [230, 150, 0] };
  for (const r of res.rings) for (let i = 1; i < r.p.length; i++) line(r.p[i - 1], r.p[i], COL[r.name]);
  for (const b of res.bridges) for (let i = 1; i < b.p.length; i++) line(b.p[i - 1], b.p[i], [0, 160, 160]);
  for (const g of res.gates) for (let k = -2; k <= 2; k++) { put(g.p[0] + k, g.p[1], [0, 0, 0]); put(g.p[0], g.p[1] + k, [0, 0, 0]); }
  for (let x = Math.ceil(x0 / 100) * 100; x < x0 + W; x += 100) for (let z = z0; z < z0 + H; z += 4) put(x, z, [210, 210, 210]);
  for (let z = Math.ceil(z0 / 100) * 100; z < z0 + H; z += 100) for (let x = x0; x < x0 + W; x += 4) put(x, z, [210, 210, 210]);
  fs.writeFileSync(png, Buffer.concat([Buffer.from(`P6 ${W} ${H} 255\n`), img]));
  console.log("plot", png, W, H, "origin px", -x0, -z0);
}
