/*
 * Round Elston, Ashland, Armitage and Webster, where the UP North leaves Clybourn for the river (Steven, 2026-12-27: "refined with the correct
 * buildings and the correct elevations of Elston"). For the joined ride only, until it's approved for the film.
 * Heights over the streets' usual level there (180.3 m NAVD88), measured on the 2022 Cook County LiDAR (ISGS DTM and DSM):
 *   Elston Ave   level, but down 2.4 m under the railway, easing back over about 100 m each way (ELSTON_DIP)
 *   Ashland Ave  climbs from 41.9200 to its bridge over the river, 4.8 m up at 41.9227, and is down again by 41.9240
 *   Webster Ave  climbs from the railway to Ashland, 3.0 m up, and comes down past its own bridge
 * The bridges' decks between their banks are read off the DSM, through an open grating, so within about half a metre. Their widths, walls and
 * railings are assumed. Buildings: heights, stories and roofs from refined.js (tools/refine-buildings.py); the wall colors here are assumed.
 */
// how much of the dip is left, by metres from the middle of the bridge: the mean of the two sides
export const ELSTON_DIP = [[0, 1], [20, 1], [38, 0.75], [55, 0.52], [75, 0.28], [92, 0.12], [110, 0]];
export const lerpAt = (t, x) => { if (x <= t[0][0]) return t[0][1]; for (let i = 1; i < t.length; i++) if (x <= t[i][0]) { const [a, p] = t[i - 1], [b, q] = t[i]; return p + (q - p) * (x - a) / (b - a); } return t.at(-1)[1]; };
// [lon, lat, height, over the river]
const RAISED = [
  { half: 9.5, pts: [[-87.66840, 41.9200, 0.02], [-87.66843, 41.9203, 0.4], [-87.66847, 41.9205, 0.9], [-87.66851, 41.9207, 1.35], [-87.66853, 41.9209, 1.75], [-87.66856, 41.9211, 2.4], [-87.66860, 41.9214, 2.9], [-87.66860, 41.92163, 3.0], [-87.66858, 41.9218, 3.4, 1], [-87.66852, 41.9221, 4.1, 1], [-87.66846, 41.9224, 4.5, 1], [-87.66841, 41.9227, 4.8], [-87.66835, 41.9230, 4.0], [-87.66828, 41.9232, 3.0], [-87.66825, 41.9234, 2.4], [-87.66820, 41.9236, 1.5], [-87.66817, 41.9238, 0.6], [-87.66815, 41.9240, 0.02]] },
  { half: 6.5, pts: [[-87.66950, 41.92155, 0.02], [-87.66920, 41.92155, 0.9], [-87.66880, 41.92156, 2.6], [-87.66860, 41.92157, 2.96]] },
  { half: 6.5, pts: [[-87.66860, 41.92157, 2.96], [-87.66835, 41.92158, 2.8, 1], [-87.66790, 41.92159, 2.5, 1], [-87.66745, 41.92159, 2.1, 1], [-87.66705, 41.92159, 1.7], [-87.66680, 41.92160, 1.0], [-87.66655, 41.92160, 0.4], [-87.66635, 41.92160, 0.02]] },
];
const lines = (origin) => { const k = 111320 * Math.cos(origin[1] * Math.PI / 180); return RAISED.map((r) => ({ ...r, q: r.pts.map(([lon, lat, h, w]) => ({ x: (lon - origin[0]) * k, z: (origin[1] - lat) * 111070, h, w })) })); };
// Whether a street's piece from a to b is one these replace: along one of them, and close to its middle
export function elstonRaised(origin) {
  const L = lines(origin);
  return (ax, az, bx, bz) => { const x = (ax + bx) / 2, z = (az + bz) / 2, l = Math.hypot(bx - ax, bz - az) || 1; return L.some((r) => r.q.some((p, i) => { const n = r.q[i + 1]; if (!n) return false; const dx = n.x - p.x, dz = n.z - p.z, m = Math.hypot(dx, dz), u = ((x - p.x) * dx + (z - p.z) * dz) / m; return u > -1 && u < m + 1 && Math.abs((x - p.x) * dz - (z - p.z) * dx) / m < r.half + 1 && Math.abs((bx - ax) * dx + (bz - az) * dz) / l / m > 0.9; })); };
}
export function buildElstonStreets({ THREE, origin, asphalt, concrete }) {
  const g = new THREE.Group(); g.name = "elston-area-streets"; const road = [], con = [], steel = [], quad = (a, ...v) => a.push(...v[0], ...v[1], ...v[2], ...v[0], ...v[2], ...v[3]);
  lines(origin).forEach((r, li) => {
    const n = r.q.length, off = r.q.map((p, i) => { const a = r.q[Math.max(0, i - 1)], b = r.q[Math.min(n - 1, i + 1)], m = Math.hypot(b.x - a.x, b.z - a.z); return [-(b.z - a.z) / m, (b.x - a.x) / m]; });
    const P = (i, s, y) => [r.q[i].x + off[i][0] * s, y, r.q[i].z + off[i][1] * s], W = r.half, w = W - 1.8, up = 0.02 + li * 0.012;
    for (let i = 0; i + 1 < n; i++) {
      const a = r.q[i], b = r.q[i + 1], ya = a.h + up, yb = b.h + up, water = a.w || b.w && a.w; quad(road, P(i, -w, ya), P(i, w, ya), P(i + 1, w, yb), P(i + 1, -w, yb));
      for (const s of [-1, 1]) {
        // (where Webster meets Ashland their walks and rails stop at the other street)
        const meets = li ? Math.max(Math.abs(a.h - 2.96), 0) < 0.4 && i === (li === 1 ? n - 2 : 0) : i >= 6 && i <= 7;
        if (!meets) { quad(con, P(i, s * w, ya + 0.15), P(i, s * W, ya + 0.15), P(i + 1, s * W, yb + 0.15), P(i + 1, s * w, yb + 0.15)); quad(con, P(i, s * w, ya), P(i, s * w, ya + 0.15), P(i + 1, s * w, yb + 0.15), P(i + 1, s * w, yb)); }
        const foot = (h) => (water ? h - 1.1 : -0.05); quad(water ? steel : con, P(i, s * W, foot(a.h)), P(i, s * W, ya + 0.15), P(i + 1, s * W, yb + 0.15), P(i + 1, s * W, foot(b.h)));
        if (!meets && Math.max(a.h, b.h) > 0.8) { const m = Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / 2.4), at = (u, y) => { const p = P(i, s * (W - 0.12), 0), q = P(i + 1, s * (W - 0.12), 0); return [p[0] + (q[0] - p[0]) * u, ya + (yb - ya) * u + y, p[2] + (q[2] - p[2]) * u]; };
          for (const y of [0.65, 1.15]) quad(steel, at(0, y), at(0, y + 0.08), at(1, y + 0.08), at(1, y)); for (let k = 0; k < m; k++) quad(steel, at(k / m, 0.15), at(k / m, 1.2), at(k / m + 0.05 / m, 1.2), at(k / m + 0.05 / m, 0.15)); }
      }
      if (water) quad(steel, P(i, -W, a.h - 1.1), P(i, W, a.h - 1.1), P(i + 1, W, b.h - 1.1), P(i + 1, -W, b.h - 1.1));
    }
  });
  for (const [p, m] of [[road, asphalt], [con, concrete], [steel, new THREE.MeshStandardMaterial({ color: 0x5a4038, roughness: 0.8, side: THREE.DoubleSide })]]) { const b = new THREE.BufferGeometry(); b.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); b.computeVertexNormals(); g.add(new THREE.Mesh(b, m)); }
  return g;
}
// The big stores and offices: [lon, lat of the middle, wall color (assumed), stories]. No sign or brand is drawn.
export const ELSTON_WALLS = [
  [-87.66954, 41.91884, 0xc8c1b0, 1], [-87.67178, 41.92035, 0xc9b594, 2], [-87.66914, 41.92114, 0xb08a68, 2], [-87.66653, 41.91892, 0xb9b3a6, 1], [-87.66698, 41.91817, 0xa8694f, 6], [-87.66662, 41.92095, 0x9c5a45, 4],
  [-87.66855, 41.91865, 0x9a6a50, 2], [-87.66911, 41.92174, 0x8c4437, 1], [-87.67399, 41.9211, 0x6f7275, 2], [-87.67227, 41.92199, 0x9a6a50, 4], [-87.66895, 41.92293, 0xa99a86, 2], [-87.67106, 41.91714, 0xd2d0c9, 2], [-87.66998, 41.91665, 0xb7b9b8, 2],
];
