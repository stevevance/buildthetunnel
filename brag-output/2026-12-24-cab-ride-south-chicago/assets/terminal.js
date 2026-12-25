/*
 * 93rd St/South Chicago, the end of the line, as Metra's station stands: an island platform the length of the train sheds' gray
 * steel canopy, a brick house behind a glazed gable at 93rd St, a second house at the north end, a stair and a switchback ramp with
 * blue railings, orange bumpers, and the frame that holds the wires' ends.
 * Outlines: OpenStreetMap. Looks: photos of June 2024 (CC BY 4.0, refs/SOURCES.md). Heights are judged from the photos.
 */
import { METRA_LOT } from "./lots.js";
export function buildTerminal({ THREE, scene, lit, batch, add, flat, S, pairs, hash, peopleKit, TERMINAL, PLAT }) {
  const K = 0.01781, cx = (z) => 5990.5 + (z - 15090) * K, P = (z, s, y) => [cx(z) + s, y, z - s * K], Z0 = 15089, Z1 = 15253.4, HS = 15237.2, HN = 15105.3, E = 2.98;
  const con = batch(), steel = batch(), roof = batch(), brick = batch(), glass = batch(), blue = batch();
  const box = (b, z, s, y, dz, ds, dy, top) => { const p = P(z, s, y); b.box(p[0], p[1], p[2], dz, dy, ds, K, 1, top); }, rod = (b, z0, s0, y0, z1, s1, y1, r) => b.rod(P(z0, s0, y0), P(z1, s1, y1), r);
  const Q = (b, l) => b.quad(...l.map(([z, s, y]) => P(z, s, y)));
  /* the platform; its south-west corner is cut away for the stair */
  for (let z = Z0; z < Z1 - 0.1; z += 4) { const e = Math.min(z + 4, Z1), w = e > 15251 ? -0.05 : -E, m = (z + e) / 2;
    con.paint(0xbdb8ae, 0.96 + 0.07 * hash(z)); box(con, m, (w + E) / 2, PLAT - 0.16, (e - z) / 2, (E - w) / 2, 0.16, true); con.paint(0x9d988e, 0.95 + 0.08 * hash(z + 1)); box(con, m, (w + E) / 2, 0.45, (e - z) / 2, (E - w) / 2 - (z > 15233 ? 0.02 : 0.55), 0.62);
    con.paint(0xdcb040); box(con, m, E - 0.31, PLAT + 0.008, (e - z) / 2, 0.3, 0.012, true); if (w < -1) box(con, m, -E + 0.31, PLAT + 0.008, (e - z) / 2, 0.3, 0.012, true); }
  /* the canopy: a low gable on a row of posts, with braces and purlins under a pale deck */
  const gable = (z0, z1, w, eave, ridge, step) => {
    for (let z = z0; z < z1 - 0.01; z += step) { const e = Math.min(z + step, z1);
      roof.paint(0xaeb3b5, 0.97 + 0.06 * hash(z)); Q(roof, [[z, w, eave + 0.1], [z, 0, ridge + 0.1], [e, 0, ridge + 0.1], [e, w, eave + 0.1]]); Q(roof, [[e, -w, eave + 0.1], [e, 0, ridge + 0.1], [z, 0, ridge + 0.1], [z, -w, eave + 0.1]]);
      roof.paint(0xe6e3da); Q(roof, [[e, w, eave], [e, 0, ridge], [z, 0, ridge], [z, w, eave]]); Q(roof, [[z, -w, eave], [z, 0, ridge], [e, 0, ridge], [e, -w, eave]]);
      steel.paint(0x9ea09c); for (const s of [1, -1]) { rod(steel, z, 0, ridge - 0.08, z, s * w, eave - 0.08, 0.075); for (const k of [0.42, 0.99]) rod(steel, z, s * w * k, ridge + (eave - ridge) * k - 0.06, e, s * w * k, ridge + (eave - ridge) * k - 0.06, 0.055); }
    }
    steel.paint(0x9ea09c); for (const s of [1, -1]) { rod(steel, z1, 0, ridge - 0.08, z1, s * w, eave - 0.08, 0.08); for (const z of [z0, z1]) Q(steel, s > 0 ? [[z, 0, ridge + 0.12], [z, w, eave + 0.12], [z, w, eave - 0.12], [z, 0, ridge - 0.12]] : [[z, -w, eave + 0.12], [z, 0, ridge + 0.12], [z, 0, ridge - 0.12], [z, -w, eave - 0.12]]); }
  };
  const e0 = PLAT + 2.95, r0 = PLAT + 3.75; gable(HN, HS, 2.75, e0, r0, 3);
  for (let z = HN + 3; z < HS - 1; z += 6) { steel.paint(0x9ea09c); box(steel, z, 0, PLAT + 1.85, 0.1, 0.1, 1.85); con.paint(0xa9a59c); box(con, z, 0, PLAT + 0.18, 0.2, 0.2, 0.18); steel.paint(0x9ea09c); for (const s of [1, -1]) { rod(steel, z, 0, PLAT + 2.35, z, s * 1.75, e0 + 0.2, 0.05); rod(steel, z, 0, PLAT + 2.75, z, s * 2.5, PLAT + 2.9, 0.045); }
    const h = hash(z * 1.7); glass.paint(0xfff6df); box(glass, z + 3, 0, r0 - 0.24, 0.6, 0.09, 0.04); if (h < 0.55) { steel.paint(0x8f9290); box(steel, z + 2.4, 0, PLAT + 0.45, 0.9, 0.25, 0.04, true); con.paint(0xa9a59c); for (const o of [-0.6, 0.6]) box(con, z + 2.4 + o, 0, PLAT + 0.2, 0.1, 0.2, 0.2); } if (h > 0.62) { blue.paint(0x1c62b8); box(blue, z + 0.7, 0, PLAT + 0.48, 0.28, 0.28, 0.48, true); blue.paint(0x174f96); box(blue, z + 0.7, 0, PLAT + 1.02, 0.3, 0.3, 0.07, true); } }
  /* two glazed shelters under it (their outlines are on the map) */
  for (const [a, b] of [[15138, 15150.9], [15182.1, 15195]]) { steel.paint(0x8d908e); for (let z = a; z <= b + 0.1; z += (b - a) / 8) for (const s of [1, -1]) box(steel, z, s * 1.2, PLAT + 1.25, 0.04, 0.04, 1.25); for (const s of [1, -1]) { for (const y of [0.1, 0.95, 2.45]) box(steel, (a + b) / 2, s * 1.2, PLAT + y, (b - a) / 2, 0.045, 0.05); glass.paint(0x5d7078); box(glass, (a + b) / 2, s * 1.2, PLAT + 1.3, (b - a) / 2, 0.015, 1.15); } for (const z of [a, b]) { glass.paint(0x5d7078); box(glass, z, -0.55, PLAT + 1.3, 0.015, 0.62, 1.15); } }
  /* the brick houses: the north one, and the one on 93rd St behind its glazed gable */
  const house = (a, b, w) => { const m = (a + b) / 2; brick.paint(0x9a5540); box(brick, m, 0, PLAT + 1.8, (b - a) / 2, w, 1.8); con.paint(0xc9c1b0); box(con, m, 0, PLAT + 0.22, (b - a) / 2 + 0.03, w + 0.03, 0.22); box(con, m, 0, PLAT + 2.62, (b - a) / 2 + 0.03, w + 0.03, 0.07);
    for (let z = a + 1.7; z < b - 1; z += 2.35) for (const s of [1, -1]) { con.paint(0xd6cfbe); box(con, z, s * (w + 0.02), PLAT + 0.92, 0.52, 0.05, 0.05); steel.paint(0x6f7474); box(steel, z, s * (w + 0.015), PLAT + 1.72, 0.47, 0.03, 0.78); glass.paint(0x27343c); for (const k of [-0.22, 0.22]) box(glass, z + k, s * (w + 0.03), PLAT + 1.72, 0.18, 0.03, 0.7); }
    for (const [z, f] of [[a, -1], [b, 1]]) { steel.paint(0x6f7474); box(steel, z + f * 0.03, 0, PLAT + 1.2, 0.03, 0.95, 1.2); glass.paint(0x2c3b44); for (const k of [-0.45, 0.45]) box(glass, z + f * 0.05, k, PLAT + 1.2, 0.03, 0.38, 1.08); steel.paint(0xb9bcb8); box(steel, z + f * 0.04, 0, PLAT + 2.85, 0.03, 0.95, 0.24); } };
  house(15093.6, HN, 1.75); house(HS, 15248.6, 1.85); gable(Z0, HN + 0.4, 2.6, PLAT + 3.62, PLAT + 4.5, 2.2); gable(HS - 0.5, Z1 + 0.5, 3.05, PLAT + 3.75, PLAT + 4.9, 2.1);
  for (const z of [15249.1, 15253.1]) for (const s of [-2.55, 2.55]) { steel.paint(0xc4c7c4); box(steel, z, s, PLAT + 1.85, 0.13, 0.13, 1.9); }
  for (const s of [-2.55, 2.55]) { steel.paint(0xc4c7c4); for (const y of [0.12, 0.75, 1.38, 2.0, 2.62]) box(steel, 15251.1, s, PLAT + y, 1.95, 0.04, 0.035); for (const z of [15250.4, 15251.8]) box(steel, z, s, PLAT + 1.35, 0.035, 0.04, 1.28); glass.paint(0x7f959e); box(glass, 15251.1, s, PLAT + 1.35, 1.9, 0.012, 1.25); }
  con.paint(0x9f9a90); box(con, 15251.1, 2.7, 0.5, 2.3, 0.3, 0.72); box(con, 15251.1, -2.7, 0.5, 2.3, 0.3, 0.72);
  for (const s of [1, -1]) { steel.paint(0xc4c7c4); rod(steel, 15253.7, 0, PLAT + 3.95, 15253.7, s * 2.6, PLAT + 3.55, 0.06); rod(steel, 15253.7, s * 1.3, PLAT + 3.75, 15253.7, s * 1.3, PLAT + 4.35, 0.05); }
  /* the stair, and the ramp: up the middle southward, then back north to the platform */
  const S0 = 15259.6, w0 = -1.85, w1 = -0.1, m1 = 1.05, e1 = 2.4, ramp = (a, b, s0, s1, y0, y1) => { con.paint(0xb9b4aa); Q(con, [[a, s0, y0], [b, s0, y1], [b, s1, y1], [a, s1, y0]].sort(() => 0)); Q(con, [[a, s1, y0], [b, s1, y1], [b, s0, y1], [a, s0, y0]]); con.paint(0x9f9a90); for (const s of [s0, s1]) { Q(con, [[a, s, -0.1], [b, s, -0.1], [b, s, y1], [a, s, y0]]); Q(con, [[a, s, y0], [b, s, y1], [b, s, -0.1], [a, s, -0.1]]); } };
  ramp(S0, 15253.6, w0, w1, 0.06, 0.4); ramp(15253.8, 15258.6, w1, m1, 0.4, 0.8); ramp(15258.6, 15253.4, m1, e1, 0.8, PLAT); con.paint(0xb9b4aa); box(con, 15259.1, (w1 + e1) / 2, 0.35, 0.5, (e1 - w1) / 2, 0.45, true);
  for (let i = 0; i < 5; i++) { con.paint(0xc2bdb2); box(con, 15253.4 - i * 0.42 - 0.21, (w0 + w1) / 2 - 0.4, (0.4 + (i + 1) * 0.164) / 2, 0.21, (w1 - w0) / 2 + 0.4, (0.4 + (i + 1) * 0.164) / 2, true); }
  const rail = (a, b, s, y0, y1) => { blue.paint(0x2f5fa8); const n = Math.max(2, Math.round(Math.abs(b - a) / 0.14)); for (const h of [0.12, 0.92, 1.06]) rod(blue, a, s, y0 + h, b, s, y1 + h, h > 1 ? 0.028 : 0.02); for (let i = 0; i <= n; i++) { const z = a + (b - a) * i / n, y = y0 + (y1 - y0) * i / n, post = i % 12 === 0 || i === n; rod(blue, z, s, y + (post ? 0 : 0.12), z, s, y + (post ? 1.06 : 0.92), post ? 0.03 : 0.009); } };
  rail(S0, 15253.6, w0, 0.06, 0.4); rail(15253.8, 15258.6, w1, 0.4, 0.8); rail(15258.6, 15253.6, m1, 0.8, PLAT); rail(15259.5, 15253.5, e1, 0.8, PLAT);
  /* the ends of the tracks: orange bumpers, and the portal the wires end on */
  for (const o of [4.62, -4.62]) { const z = 15251.6; blue.paint(0xc9552a); for (const s of [-0.75, 0.75]) { rod(blue, z - 1.9, o + s, 0.3, z, o + s * 0.45, 1.25, 0.085); rod(blue, z + 1.5, o + s, 0.3, z, o + s * 0.45, 1.25, 0.085); rod(blue, z - 1.9, o + s, 0.3, z + 1.5, o + s, 0.3, 0.06); } box(blue, z - 0.12, o, 1.2, 0.14, 0.62, 0.17); rod(blue, z - 1.2, o - 0.6, 0.55, z - 1.2, o + 0.6, 0.55, 0.05); con.paint(0xada89d); box(con, 15258.6, o + Math.sign(o) * 1.7, 0.2, 0.9, 0.55, 0.3); }
  steel.paint(0xb3b6b4); for (const s of [-1, 1]) { rod(steel, 15258.7, s * 6.3, 0.4, 15258.7, s * 7.3, 8.6, 0.17); rod(steel, 15258.7, s * 7.1, 7, 15258.7, s * 5, 8.4, 0.09); } rod(steel, 15258.7, -7.5, 8.45, 15258.7, 7.5, 8.45, 0.16); rod(steel, 15258.7, -7.2, 7.7, 15258.7, 7.2, 7.7, 0.08); for (let s = -7; s < 7; s += 2) rod(steel, 15258.7, s, 7.7, 15258.7, s + 1, 8.45, 0.05);
  /* fences: iron pickets by the tracks and along 93rd St, chain link behind */
  for (const [k, id, , p] of TERMINAL) if (k === "fence") { const iron = [822860353, 822860355, 1422758654, 1422758644].includes(id), q = pairs(p); for (let i = 0; i + 1 < q.length; i++) { const [a, c] = [q[i], q[i + 1]], l = Math.hypot(c[0] - a[0], c[1] - a[1]), n = Math.max(1, Math.round(l / 2.4)), front = a[1] > 15259 && c[1] > 15259, ir = iron || front; if ([822860352, 822860366, 822860367, 822860343].includes(id) || a[0] > 5991 && a[0] < 5996 && a[1] > 15250 && !front) continue; const at = (t, y) => [a[0] + (c[0] - a[0]) * t, y, a[1] + (c[1] - a[1]) * t];
    steel.paint(ir ? 0x15171a : 0x9a9f9f); for (let j = 0; j <= n; j++) steel.rod(at(j / n, 0), at(j / n, ir ? 1.5 : 1.8), ir ? 0.035 : 0.03); for (const y of ir ? [0.15, 1.3] : [1.78]) steel.rod(at(0, y), at(1, y), 0.02); if (ir) for (let t = 0.14; t < l; t += 0.14) steel.rod(at(t / l, 0.1), at(t / l, 1.42), 0.009); } }
  /* the ground round it */
  const G = { grass: S.grain(new THREE.MeshStandardMaterial({ color: 0x74905a, roughness: 1 }), "grass"), garden: S.grain(new THREE.MeshStandardMaterial({ color: 0x5f8045, roughness: 1 }), "grass"), parking: S.grain(new THREE.MeshStandardMaterial({ color: 0x8d8c88, roughness: 1 }), "asphalt") }, Yg = { grass: 0.02, garden: 0.024, parking: 0.033 };
  G.metra = S.grain(new THREE.MeshStandardMaterial({ color: 0x63676a, roughness: 1 }), "asphalt");
  for (const [k, id, , p] of TERMINAL) if (Yg[k]) flat(pairs(p), Yg[k], [METRA_LOT, 243977241, 1422758647].includes(id) ? G.metra : G[k]);
  // (the empty lots, the yards and the lots' markings: assets/lots.js)
  /* signs: the name on posts, and over the glazed end */
  const sign = (w, h, bg) => { const c = document.createElement("canvas"); c.width = 1024; c.height = Math.round(1024 * h / w); const g = c.getContext("2d"); g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height); g.fillStyle = "#fff"; g.font = `700 ${Math.round(c.height * 0.56)}px Helvetica, Arial, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("93rd/South Chicago", 512, c.height * 0.53, 960); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.5 }); return (x, y, z, r) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); q.position.set(x, y, z); q.rotation.y = r + K; scene.add(q); }; };
  const post = sign(2.4, 0.42, "#1b5fae"), band = sign(3.9, 0.46, "#1c78b8");
  for (const z of [15118, 15162, 15206, 15226]) { steel.paint(0x17191a); for (const o of [-1.2, 1.2]) rod(steel, z + o, 1.0, PLAT, z + o, 1.0, PLAT + 2.15, 0.04); const p = P(z, 1.0, PLAT + 1.9); post(p[0] + 0.03, p[1], p[2], Math.PI / 2); post(p[0] - 0.03, p[1], p[2], -Math.PI / 2); }
  for (const s of [1, -1]) { const p = P(15251.1, s * 2.72, PLAT + 2.98); band(p[0], p[1], p[2], s * Math.PI / 2); steel.paint(0x1c78b8); box(steel, 15251.1, s * 2.66, PLAT + 2.98, 1.97, 0.04, 0.24); } { const p = P(15253.98, 0, PLAT + 3.45); band(p[0], p[1], p[2], 0); steel.paint(0x1c78b8); box(steel, 15253.92, 0, PLAT + 3.45, 0.04, 1.97, 0.24); }
  /* riders waiting, and a few on the walk outside */
  const kit = peopleKit({ THREE, fine: true }), kinds = ["commuter", "nurse", "student", "trades", "elder", "dress", "commuter", "student"], people = [];
  for (let i = 0; i < 26; i++) { const out = i > 20, z = out ? 15261 + 1.2 * hash(i) : 15112 + 134 * hash(i * 3.1), s = out ? -9 + 18 * hash(i * 7.7) : (hash(i * 5.3) < 0.5 ? -1 : 1) * (0.75 + 1.1 * hash(i * 2.3)); if (!out && z > 15235) continue; if (!out && [15144.5, 15188.5].some((c) => Math.abs(z - c) < 7.2) && Math.abs(s) < 1.6) continue; const g = kit.person(kinds[i % 8], 300 + i), p = P(z, s, out ? 0.06 : PLAT); g.position.set(...p); g.rotation.y = out ? (hash(i) < 0.5 ? 1 : -1) * Math.PI / 2 : Math.sign(s) * Math.PI / 2 + (hash(i * 4.1) - 0.5); people.push(g); }
  const crowd = kit.bake(people); crowd.userData.people = people.map((g) => g.position.toArray());   // (for lint.html)
  crowd.castShadow = true; scene.add(crowd);
  add(con.meshes(lit({}, "concrete")), true); add(steel.meshes(lit({ roughness: 0.55, metalness: 0.15, side: THREE.DoubleSide })), true); add(roof.meshes(lit({ roughness: 0.6, side: THREE.DoubleSide })), true); add(brick.meshes(lit({}, "concrete")), true); add(blue.meshes(lit({ roughness: 0.55 })), true); add(glass.meshes(lit({ roughness: 0.12, metalness: 0.25 })));
}
