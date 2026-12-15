/*
 * The Griffin Museum of Science and Industry, Jackson Park (57th St and Lake Shore Drive), as it stands: Charles
 * Atwood's Palace of Fine Arts for the 1893 World's Columbian Exposition, rebuilt in limestone 1929-1940, plus the
 * Henry Crown Space Center (1986). For Chicago Cityscape's Development Map (no film hook). The whole building except
 * the South Portico, which model-library/griffin-msi-south-entrance/griffin-msi-south-entrance.js draws: this model stops at the wall behind that
 * portico's glass wall, so the two meet when each is placed at its own CENTRE.
 *
 * What it draws: the main hall (corner blocks behind an attic, the north and south wings at the arms' ends), the cross
 * of gabled, copper-roofed arms with their skylight bands and clerestories, the crossing, the drum and the central
 * dome with its stepped rings and lantern, four small corner domes, the north portico (six columns, pediment) with
 * its stair, the pedimented east and west arm ends, the free-standing colonnades along the south front, the corridors
 * to the two pavilions with their junction blocks and apsidal bays, the north-east and north-west pavilions (cross of
 * copper-roofed arms, a small dome, pedimented porticos north and south, caryatid porches east and west), and the
 * Space Center's block and dome. Columns, engaged columns and caryatids are instanced; everything else is merged into
 * one mesh per material.
 *
 * Coordinates: local metres, x east, y up, z south, from `origin` ([lon, lat]; default GRIFFIN_MSI_CENTRE, the
 * central dome): x = (lon - lon0) * 111320 * cos(lat0), z = (lat0 - lat) * 111070. y = 0 is the grade at the south
 * plaza, 178.7 m NAVD88, the same datum as the south entrance model; the LiDAR ground all round reads 0.0-0.2 m.
 *
 * MEASURED (model-library/griffin-msi/griffin-msi.md; Cook County 2022 LiDAR DSM/DTM, model-library/griffin-msi/refs/sample.py):
 *   - Every outline: OpenStreetMap way 24826230 (the museum), Dec 2026.
 *   - Main hall corner blocks: roof 13.3 m, attic/parapet to about 15.4; the north and south wings 14.6.
 *   - Both arms: 33 m wide (x or z = +-16.5, centred on the dome), eaves 21.6-21.8, ridges 26.9-27.1.
 *   - Central dome: drum to about 31.5 at r 16-17, the dome's springing about 33 at r 15, then (r, y) 14/34.0,
 *     12/37.3, 10/38.9, 8/40.7, 6/41.7, 4/42.6, 2/43.1; the lantern's top 46.0.
 *   - Small domes at the cross's corners: about 21-22 m.
 *   - North portico: pediment top about 25.3; the porch 2.5 m above grade; the stair from z -67 to -59.
 *   - South colonnades: entablature top about 12.6, the columns' line about 2 m outside the wall.
 *   - Pavilions: body roof 10.85, parapets 12.4-12.9; the cross arms 15.6 (flat-topped), their walls about 12.8; the
 *     dome centred on the crossing, to 22.7, about 15 m across; north porticos about 15; caryatid porches about 8.
 *   - Corridors and pavilion connectors 9.9; junction blocks 13.4; their apsidal bays 10.7-12.5.
 *   - Space Center: block 6.7; dome about 31 m across, centred (153.5, 29.5), top 20.4-20.6. Its link 3.7.
 * ASSUMED (from Commons/Flickr photos, not measured): column counts and spacing (north portico 6, south colonnades
 *   12 each, pavilion porticos 4, drum 32), every column's diameter, the entablatures' depths, the pediments' pitch
 *   beyond the measured tops, the caryatids' form (simple turned figures), the skylight bands' widths, the arm ends'
 *   engaged columns, door panels, all colours. The two low entrance kiosks to the underground Entry Hall north of
 *   the building (OSM ways 24925366, 24925367, 2.9 m) are left to the basemap.
 *
 *   import * as THREE from "three";
 *   import { buildGriffinMsi, GRIFFIN_MSI_CENTRE, griffinMsiBuildingFootprints } from "./griffin-msi.js";
 *   scene.add(buildGriffinMsi({ THREE, origin: GRIFFIN_MSI_CENTRE }));
 *
 * Walls carry a 512 px canvas texture when a DOM is present (plain colour otherwise, so it also runs in node).
 * Matte throughout (roughness >= 0.5, metalness <= 0.2). Counts: see the NOTES.md entry (model-library/griffin-msi/refs/check.mjs).
 */
export const GRIFFIN_MSI_CENTRE = [-87.5829253, 41.7905495];          // the central dome
export const GRIFFIN_MSI_BBOX = [-87.585039, 41.790047, -87.580835, 41.791534];   // [W, S, E, N], from model-library/griffin-msi/refs/check.mjs

// OpenStreetMap way 24826230, the outline this model replaces (lon, lat pairs, closed)
const RING = [-87.5820134,41.7908803,-87.5817340,41.7908833,-87.5816830,41.7908838,-87.5816748,41.7908674,-87.5816640,41.7908528,-87.5816404,41.7908429,-87.5816364,41.7904167,-87.5814799,41.7904164,-87.5814774,41.7902228,-87.5814762,41.7901284,-87.5814375,41.7901287,-87.5813196,41.7901295,-87.5811974,41.7901303,-87.5811534,41.7901307,-87.5810983,41.7901310,-87.5808650,41.7901327,-87.5808669,41.7902793,-87.5808672,41.7903043,-87.5808675,41.7903293,-87.5808678,41.7903534,-87.5808688,41.7904281,-87.5808693,41.7904691,-87.5808698,41.7905102,-87.5808705,41.7905646,-87.5811526,41.7905626,-87.5812098,41.7905622,-87.5812658,41.7905618,-87.5814817,41.7905603,-87.5814814,41.7905421,-87.5814802,41.7904432,-87.5816017,41.7904421,-87.5816016,41.7905414,-87.5816015,41.7906405,-87.5816015,41.7906514,-87.5816017,41.7906594,-87.5816034,41.7907329,-87.5816060,41.7908436,-87.5815888,41.7908533,-87.5815758,41.7908679,-87.5815756,41.7908826,-87.5815554,41.7908828,-87.5815562,41.7908947,-87.5815255,41.7909034,-87.5815129,41.7909177,-87.5815051,41.7909347,-87.5815125,41.7909560,-87.5815330,41.7909710,-87.5815617,41.7909746,-87.5815627,41.7909839,-87.5815651,41.7910949,-87.5814707,41.7910951,-87.5813871,41.7910966,-87.5813863,41.7910671,-87.5813660,41.7910673,-87.5813465,41.7910674,-87.5812846,41.7910678,-87.5812199,41.7910682,-87.5812002,41.7910682,-87.5811836,41.7910693,-87.5811842,41.7911024,-87.5808761,41.7911013,-87.5808786,41.7912472,-87.5808379,41.7912475,-87.5808419,41.7913358,-87.5808836,41.7913350,-87.5808870,41.7914788,-87.5811897,41.7914738,-87.5811904,41.7915051,-87.5812103,41.7915053,-87.5812298,41.7915051,-87.5812917,41.7915048,-87.5813564,41.7915044,-87.5813761,41.7915044,-87.5813964,41.7915034,-87.5813956,41.7914718,-87.5816058,41.7914734,-87.5816997,41.7914723,-87.5816978,41.7913538,-87.5816976,41.7913443,-87.5816975,41.7913343,-87.5816973,41.7913244,-87.5817384,41.7913246,-87.5817375,41.7912366,-87.5816958,41.7912367,-87.5816926,41.7909822,-87.5820139,41.7909784,-87.5820131,41.7910011,-87.5825698,41.7909935,-87.5825855,41.7909936,-87.5825993,41.7909936,-87.5826418,41.7909931,-87.5826414,41.7910493,-87.5827447,41.7910494,-87.5827454,41.7910830,-87.5827642,41.7910833,-87.5827866,41.7910837,-87.5828718,41.7910827,-87.5829340,41.7910820,-87.5830065,41.7910811,-87.5830783,41.7910803,-87.5831016,41.7910797,-87.5831325,41.7910791,-87.5831317,41.7910421,-87.5832359,41.7910424,-87.5832352,41.7909870,-87.5838583,41.7909819,-87.5838586,41.7909628,-87.5841758,41.7909572,-87.5841789,41.7912101,-87.5841412,41.7912103,-87.5841419,41.7912952,-87.5841801,41.7912952,-87.5841810,41.7914404,-87.5844929,41.7914346,-87.5844919,41.7914652,-87.5845070,41.7914651,-87.5845268,41.7914645,-87.5845938,41.7914640,-87.5846527,41.7914631,-87.5846726,41.7914627,-87.5846926,41.7914624,-87.5846926,41.7914363,-87.5850003,41.7914307,-87.5849971,41.7912838,-87.5850366,41.7912828,-87.5850354,41.7911980,-87.5849990,41.7911981,-87.5849980,41.7910513,-87.5847843,41.7910541,-87.5847675,41.7910543,-87.5847531,41.7910546,-87.5846870,41.7910558,-87.5846864,41.7910311,-87.5846642,41.7910319,-87.5846454,41.7910318,-87.5845819,41.7910322,-87.5845175,41.7910326,-87.5845005,41.7910322,-87.5844864,41.7910323,-87.5844859,41.7910590,-87.5844283,41.7910601,-87.5844008,41.7910603,-87.5843728,41.7910604,-87.5843148,41.7910608,-87.5843142,41.7909395,-87.5843374,41.7909367,-87.5843579,41.7909257,-87.5843661,41.7909025,-87.5843557,41.7908816,-87.5843419,41.7908707,-87.5843147,41.7908641,-87.5843149,41.7908510,-87.5842918,41.7908515,-87.5842878,41.7908294,-87.5842429,41.7908130,-87.5842091,41.7908223,-87.5841928,41.7908382,-87.5841889,41.7908558,-87.5838542,41.7908605,-87.5838511,41.7907825,-87.5838504,41.7907608,-87.5838494,41.7907376,-87.5838481,41.7907023,-87.5838474,41.7906849,-87.58386,41.7906849,-87.5839719,41.7906850,-87.5839710,41.7906333,-87.5839697,41.7906002,-87.5839688,41.7905370,-87.5839677,41.7904662,-87.5839675,41.7904394,-87.5839667,41.7903940,-87.5839384,41.7903942,-87.5838822,41.7903947,-87.5838390,41.7903950,-87.5838372,41.7902601,-87.5838370,41.7902042,-87.5838364,41.7900947,-87.5834995,41.7901026,-87.5834945,41.7901027,-87.5834831,41.7901029,-87.5834668,41.7901033,-87.5833518,41.7901056,-87.5832155,41.7901068,-87.5832157,41.7900539,-87.5832155,41.7900534,-87.5831070,41.7900544,-87.5831071,41.7900156,-87.5830797,41.7900158,-87.5830575,41.7900160,-87.5829682,41.7900174,-87.5829150,41.7900180,-87.5827665,41.7900212,-87.5827453,41.7900216,-87.5827257,41.7900221,-87.5827164,41.7900223,-87.5827101,41.7900224,-87.5827114,41.7900559,-87.5826153,41.7900582,-87.5826173,41.7901164,-87.5819968,41.7901213,-87.5819999,41.7904173,-87.5818801,41.7904188,-87.5818832,41.7904363,-87.5818827,41.7904438,-87.5818823,41.7904510,-87.5818816,41.7904631,-87.5818838,41.7904968,-87.5818838,41.7905594,-87.5818831,41.7906302,-87.5818833,41.7906570,-87.5818843,41.7907056,-87.5820116,41.7907054,-87.5820122,41.7907671,-87.5820124,41.7907806,-87.5820125,41.7907941,-87.5820134,41.7908803];

const kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;

// The OSM outline(s) the model replaces, as closed rings of local metres [x, z, x, z, ...] from origin.
export function griffinMsiBuildingFootprints(origin = GRIFFIN_MSI_CENTRE) {
  const k = kx(origin[1]);
  const flat = [];
  for (let i = 0; i < RING.length; i += 2) flat.push((RING[i] - origin[0]) * k, (origin[1] - RING[i + 1]) * KY);
  if (flat[0] !== flat[flat.length - 2] || flat[1] !== flat[flat.length - 1]) flat.push(flat[0], flat[1]);
  return [flat];
}

export function buildGriffinMsi({ THREE, origin = GRIFFIN_MSI_CENTRE } = {}) {
  const C = GRIFFIN_MSI_CENTRE;
  const g = new THREE.Group();
  g.name = "griffin-msi";
  g.position.set((C[0] - origin[0]) * kx(origin[1]), 0, (origin[1] - C[1]) * KY);

  /* ---------- materials: one per look ---------- */
  const hasDom = typeof document !== "undefined";
  // a wall texture: limestone ashlar, pilasters at the bay's edges, a blind panel with a relief, a frieze and cornice
  // at the top, a plinth at the bottom; or (clerestory) a band of tall windows in the top third
  const paint = (clere) => {
    if (!hasDom) return null;
    const S = 512, cv = document.createElement("canvas"); cv.width = cv.height = S;
    const c = cv.getContext("2d");
    c.fillStyle = "#dcd3c0"; c.fillRect(0, 0, S, S);
    c.strokeStyle = "#cbc1ad"; c.lineWidth = 1.5;                                    // ashlar courses, staggered joints
    for (let r = 0, y = 0; y < S; r++, y += 22) {
      c.beginPath(); c.moveTo(0, y); c.lineTo(S, y); c.stroke();
      for (let x = (r % 2) * 48; x < S; x += 96) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 22); c.stroke(); }
    }
    c.fillStyle = "#c9bfaa"; c.fillRect(0, S - 40, S, 40);                          // plinth
    c.fillStyle = "#bdb39e"; c.fillRect(0, S - 42, S, 4);
    for (const x0 of [0, S - 44]) {                                                  // pilasters
      c.fillStyle = "#e6dfcf"; c.fillRect(x0, 60, 44, S - 100);
      c.fillStyle = "#c4baa5"; c.fillRect(x0 + (x0 ? 0 : 40), 60, 4, S - 100);
    }
    if (clere) {                                                                     // two tall windows per bay
      for (const x of [118, 290]) {
        c.fillStyle = "#b9af9a"; c.fillRect(x - 6, 70, 116, 170);
        c.fillStyle = "#4f585b"; c.fillRect(x, 76, 104, 158);
        c.fillStyle = "#cfc6b2"; c.fillRect(x + 49, 76, 6, 158); c.fillRect(x, 150, 104, 5);
      }
    } else {                                                                         // a blind panel with a relief
      c.fillStyle = "#cfc5b1"; c.fillRect(150, 150, 212, 120);
      c.fillStyle = "#e0d8c7"; c.fillRect(158, 158, 196, 104);
      c.fillStyle = "#d4cbb8"; c.beginPath(); c.ellipse(256, 210, 46, 30, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = "#d9d0bd"; c.fillRect(214, 232, 84, 14);
    }
    c.fillStyle = "#d3c9b5"; c.fillRect(0, 22, S, 38);                               // frieze with a key pattern
    c.fillStyle = "#c0b6a1";
    for (let x = 6; x < S; x += 32) { c.fillRect(x, 30, 18, 4); c.fillRect(x, 30, 4, 20); c.fillRect(x + 14, 30, 4, 20); c.fillRect(x + 8, 40, 10, 4); }
    c.fillStyle = "#b3a994"; c.fillRect(0, 0, S, 8); c.fillStyle = "#ede7da"; c.fillRect(0, 8, S, 14);   // cornice
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
    return t;
  };
  const mat = (name, color, o = {}) => Object.assign(new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0, ...o }), { name });
  const wallTex = paint(false), clereTex = paint(true);
  const M = {
    wall: mat("limestone-wall", wallTex ? 0xffffff : 0xdcd3c0, { map: wallTex }),
    clere: mat("limestone-clerestory", clereTex ? 0xffffff : 0xd8cfbc, { map: clereTex }),
    stone: mat("limestone", 0xe3dbc9),                                      // columns, entablatures, pediments, caryatids
    step: mat("granite-steps", 0xcbc4b7, { roughness: 0.9 }),
    copper: mat("copper-patina", 0x83a593, { roughness: 0.7, metalness: 0.15 }),
    roof: mat("flat-roof", 0x9a9b97, { roughness: 0.9 }),
    sky: mat("skylight", 0x8fa3a8, { roughness: 0.5, metalness: 0.1 }),
    dark: mat("openings", 0x41484a, { roughness: 0.8 }),
    sc: mat("space-center-wall", 0xcfcabe),
    scdome: mat("space-center-dome", 0x6a716e, { roughness: 0.6, metalness: 0.1 }),
  };

  /* ---------- an accumulator: one merged mesh per material ---------- */
  const B = {};                                                        // key -> { p: [], n: [], u: [] }
  const bin = (k) => (B[k] ||= { p: [], n: [], u: [] });
  const tri = (k, a, b, c, ua = [0, 0], ub = [0, 0], uc = [0, 0], hint) => {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
    const l = Math.hypot(...n); if (l < 1e-9) return;
    n = n.map((v) => v / l);
    if (hint && n[0] * hint[0] + n[1] * hint[1] + n[2] * hint[2] < 0) { [b, c] = [c, b]; [ub, uc] = [uc, ub]; n = n.map((v) => -v); }
    const o = bin(k);
    o.p.push(...a, ...b, ...c); o.n.push(...n, ...n, ...n); o.u.push(...ua, ...ub, ...uc);
  };
  const quad = (k, a, b, c, d, hint, uv = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { tri(k, a, b, c, uv[0], uv[1], uv[2], hint); tri(k, a, c, d, uv[0], uv[2], uv[3], hint); };
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), ps = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
  const addGeo = (k, geo, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, ry = 0) => {
    const gg = geo.index ? geo.toNonIndexed() : geo.clone();
    gg.applyMatrix4(m4.compose(ps.set(x, y, z), q.setFromAxisAngle(UP, ry), sc.set(sx, sy, sz)));
    const o = bin(k), P = gg.attributes.position.array, N = gg.attributes.normal.array, U = gg.attributes.uv ? gg.attributes.uv.array : null;
    for (let i = 0; i < P.length; i++) { o.p.push(P[i]); o.n.push(N[i]); }
    for (let i = 0; i < P.length / 3; i++) o.u.push(U ? U[2 * i] : 0, U ? U[2 * i + 1] : 0);
    gg.dispose();
  };
  const BOX = new THREE.BoxGeometry(1, 1, 1);
  const box = (k, x0, x1, y0, y1, z0, z1) => addGeo(k, BOX, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0);

  // a vertical wall from (x0, z0) to (x1, z1), y0..y1, facing `out`; its texture repeats every `bay` metres across and
  // once over the wall's height (v 0 at y0, 1 at y1)
  const wall = (k, x0, z0, x1, z1, y0, y1, out, bay = 6, v0 = 0, v1 = 1) => {
    const L = Math.hypot(x1 - x0, z1 - z0) / bay;
    quad(k, [x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], out, [[0, v0], [L, v0], [L, v1], [0, v1]]);
  };
  // a flat-roofed block: textured walls to `top`, a parapet 0.5 thick, the roof at `roof`. skip: sides not to draw
  const block = (x0, x1, z0, z1, roof, top, o = {}) => {
    const k = o.tex || "wall", bay = o.bay || 6, s = o.skip || "", t = 0.5, rk = o.roofKey || "roof";
    if (!s.includes("n")) wall(k, x0, z0, x1, z0, 0, top, [0, 0, -1], bay);
    if (!s.includes("s")) wall(k, x1, z1, x0, z1, 0, top, [0, 0, 1], bay);
    if (!s.includes("w")) wall(k, x0, z1, x0, z0, 0, top, [-1, 0, 0], bay);
    if (!s.includes("e")) wall(k, x1, z0, x1, z1, 0, top, [1, 0, 0], bay);
    quad(rk, [x0 + t, roof, z0 + t], [x1 - t, roof, z0 + t], [x1 - t, roof, z1 - t], [x0 + t, roof, z1 - t], [0, 1, 0]);
    if (top > roof + 0.05) {                                           // the parapet's top and inner faces
      for (const [a, b, c, d] of [[x0, x1, z0, z0 + t], [x0, x1, z1 - t, z1], [x0, x0 + t, z0, z1], [x1 - t, x1, z0, z1]])
        quad("stone", [a, top, c], [b, top, c], [b, top, d], [a, top, d], [0, 1, 0]);
      wall("stone", x0 + t, z0 + t, x1 - t, z0 + t, roof, top, [0, 0, 1]); wall("stone", x1 - t, z1 - t, x0 + t, z1 - t, roof, top, [0, 0, -1]);
      wall("stone", x0 + t, z1 - t, x0 + t, z0 + t, roof, top, [1, 0, 0]); wall("stone", x1 - t, z0 + t, x1 - t, z1 - t, roof, top, [-1, 0, 0]);
      // a cornice band just under the parapet's top
      box("stone", x0 - 0.35, x1 + 0.35, top - 1.0, top - 0.6, z0 - 0.35, z1 + 0.35);
    }
  };
  // a gabled arm along z (alongZ) or x: walls to the eave in clerestory stone, gable ends, copper slopes with a skylight
  // band on each, a stone cornice along the eaves. a0..a1 along, half-width w about c (the cross-axis centre)
  const arm = (alongZ, a0, a1, c, w, eave, ridge, o = {}) => {
    const P = (a, cc, y) => (alongZ ? [cc, y, a] : [a, y, cc]);
    const sideOut = (sg) => (alongZ ? [sg, 0, 0] : [0, 0, sg]), endOut = (sg) => (alongZ ? [0, 0, sg] : [sg, 0, 0]);
    for (const sg of [-1, 1]) {                                        // long walls
      const cc = c + sg * w, p = P(a0, cc, 0), q2 = P(a1, cc, 0);
      wall("clere", p[0], p[2], q2[0], q2[2], 0, eave, sideOut(sg), 6);
      box("stone", ...(alongZ ? [cc - 0.6, cc + 0.6, eave - 0.9, eave, a0, a1] : [a0, a1, eave - 0.9, eave, cc - 0.6, cc + 0.6]).map((v, i) => v)); // cornice
    }
    for (const [a, sg] of [[a0, -1], [a1, 1]]) {                       // ends: wall to the eave, then the gable
      if ((o.noEnd || "").includes(sg < 0 ? "0" : "1")) continue;
      const k = o.endKey || "wall";
      const p = P(a, c - w, 0), q2 = P(a, c + w, 0);
      wall(k, p[0], p[2], q2[0], q2[2], 0, eave, endOut(sg), 6);
      tri("stone", P(a, c - w, eave), P(a, c + w, eave), P(a, c, ridge), [0, 0], [0, 0], [0, 0], endOut(sg));
      // the raking cornices
      tri("stone", P(a + sg * 0.5, c - w - 0.6, eave - 0.2), P(a + sg * 0.5, c + w + 0.6, eave - 0.2), P(a + sg * 0.5, c, ridge + 0.4), [0, 0], [0, 0], [0, 0], endOut(sg));
    }
    for (const sg of [-1, 1]) {                                        // copper slopes, 0.6 m overhang at the eaves
      const e = c + sg * (w + 0.6), ye = eave - 0.6 * (ridge - eave) / w;
      const sOut = alongZ ? [sg, 1, 0] : [0, 1, sg];
      const b0 = a0 - (o.noOver0 ? 0 : 0.4), b1 = a1 + (o.noOver1 ? 0 : 0.4);
      quad("copper", P(b0, e, ye), P(b1, e, ye), P(b1, c, ridge), P(b0, c, ridge), sOut);
      // the skylight band: 30-75% of the way up the slope, set 0.08 above it, short of the ends
      const f = (t) => [c + sg * w * (1 - t), eave + (ridge - eave) * t + 0.08];
      const [cA, yA] = f(0.3), [cB, yB] = f(0.75), s0 = a0 + 3, s1 = a1 - 3;
      if (s1 > s0) quad("sky", P(s0, cA, yA), P(s1, cA, yA), P(s1, cB, yB), P(s0, cB, yB), sOut);
    }
  };
  // a hipped, flat-topped roof over x0..x1, z0..z1 from y0 (the walls' top) to y1, inset `ins` at the top; the top is
  // a skylight
  const hip = (x0, x1, z0, z1, y0, y1, ins) => {
    const a = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], b = [[x0 + ins, z0 + ins], [x1 - ins, z0 + ins], [x1 - ins, z1 - ins], [x0 + ins, z1 - ins]];
    const outs = [[0, 1, -1], [1, 1, 0], [0, 1, 1], [-1, 1, 0]];
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad("copper", [a[i][0], y0, a[i][1]], [a[j][0], y0, a[j][1]], [b[j][0], y1, b[j][1]], [b[i][0], y1, b[i][1]], outs[i]); }
    quad("sky", [b[0][0], y1, b[0][1]], [b[1][0], y1, b[1][1]], [b[2][0], y1, b[2][1]], [b[3][0], y1, b[3][1]], [0, 1, 0]);
  };
  // a pediment: a triangular prism across x0..x1 (or z), base y0, apex y1, from depth d0 to d1
  const pediment = (alongX, s0, s1, d0, d1, y0, y1) => {
    const P = (s, d, y) => (alongX ? [s, y, d] : [d, y, s]), m = (s0 + s1) / 2;
    for (const [d, sg] of [[d0, -1], [d1, 1]]) tri("stone", P(s0, d, y0), P(s1, d, y0), P(m, d, y1), [0, 0], [0, 0], [0, 0], alongX ? [0, 0, sg] : [sg, 0, 0]);
    for (const [s, sg] of [[s0, -1], [s1, 1]]) quad("copper", P(s, d0, y0), P(s, d1, y0), P(m, d1, y1), P(m, d0, y1), alongX ? [sg, 1, 0] : [0, 1, sg]);
  };

  /* ---------- instanced parts ---------- */
  const inst = {};                                                     // name -> { geo, mats: [] }
  const place = (name, x, y, z, ry = 0, s = 1) => inst[name].mats.push(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(UP, ry), new THREE.Vector3(s, s, s)));
  const merge = (parts) => {                                           // merge a few THREE geometries (non-indexed)
    const P = [], N = [], U = [];
    for (const [geo, x, y, z, sx = 1, sy = 1, sz = 1] of parts) {
      const gg = geo.index ? geo.toNonIndexed() : geo.clone();
      gg.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion(), new THREE.Vector3(sx, sy, sz)));
      P.push(...gg.attributes.position.array); N.push(...gg.attributes.normal.array);
      U.push(...(gg.attributes.uv ? gg.attributes.uv.array : new Float32Array(gg.attributes.position.count * 2)));
    }
    const out = new THREE.BufferGeometry();
    out.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); out.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); out.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2));
    return out;
  };
  // an Ionic-ish column h tall (base at y 0), diameter d; half = an engaged half-column facing +z
  const column = (h, d, half = false) => {
    const r = d / 2, th = half ? Math.PI : Math.PI * 2, ts = half ? -Math.PI / 2 : 0;
    const shaft = new THREE.CylinderGeometry(r * 0.86, r, h - d * 0.95, half ? 8 : 14, 1, true, ts, th);
    const zc = half ? 0.25 * d : 0;
    return merge([
      [BOX, 0, d * 0.15, zc, d * 1.3, d * 0.3, half ? d * 0.8 : d * 1.3],          // plinth
      [new THREE.CylinderGeometry(r * 1.12, r * 1.15, d * 0.2, half ? 8 : 14, 1, false, ts, th), 0, d * 0.4, 0],
      [shaft, 0, d * 0.5 + (h - d * 0.95) / 2, 0],
      [BOX, 0, h - d * 0.3, zc, d * 1.45, d * 0.3, half ? d * 0.8 : d * 1.0],      // volutes
      [BOX, 0, h - d * 0.075, zc, d * 1.25, d * 0.15, half ? d * 0.8 : d * 1.25],  // abacus
    ]);
  };
  inst.colN = { geo: column(13.7, 1.6), mats: [] };                   // the north portico
  inst.colS = { geo: column(10.2, 1.25), mats: [] };                  // the south colonnades
  inst.colP = { geo: column(8.6, 1.0), mats: [] };                    // the pavilions' porticos
  inst.colE = { geo: column(16.6, 1.4, true), mats: [] };             // engaged, the arm ends
  inst.colD = { geo: column(4.0, 0.75, true), mats: [] };             // engaged, round the drum
  inst.colB = { geo: column(8.2, 0.9, true), mats: [] };              // engaged, round the apsidal bays
  // a caryatid: a robed figure turned on a lathe, with a capital (basket) on her head, 4.0 m in all
  inst.cary = {
    geo: merge([
      [new THREE.LatheGeometry([[0.001, 0], [0.5, 0], [0.48, 0.25], [0.42, 1.3], [0.36, 2.0], [0.33, 2.35], [0.38, 2.65], [0.34, 2.85], [0.16, 2.95], [0.19, 3.1], [0.19, 3.3], [0.1, 3.45], [0.001, 3.48]].map(([r, y]) => new THREE.Vector2(r, y)), 10), 0, 0, 0],
      [new THREE.CylinderGeometry(0.42, 0.3, 0.3, 10), 0, 3.6, 0],
      [BOX, 0, 3.85, 0, 1.0, 0.25, 1.0],
    ]), mats: [],
  };

  /* ================= the main hall ================= */
  const HALL = { x0: -77.3, x1: 77.1, z0: -49.0, z1: 49.0, roof: 13.3, top: 15.4 };
  block(HALL.x0, HALL.x1, HALL.z0, HALL.z1, HALL.roof, HALL.top);
  const EAVE = 21.7, RIDGE = 27.0, W = 16.5;
  // the wings flanking the arms' north and south ends. The south ones only beside the arm (the south entrance model
  // fills the middle), their fronts 0.6 m into that model's terrace (its wing line is z 54.9 here), so no gap opens
  block(-25, 25, -55.3, HALL.z0 + 0.5, 14.6, 15.6);
  block(-25, -W + 0.3, HALL.z1 - 0.5, 55.5, 14.6, 15.6, { skip: "e" });
  block(W - 0.3, 25, HALL.z1 - 0.5, 55.5, 14.6, 15.6, { skip: "w" });
  // the north-south arm: its north end behind the portico, its south end 0.5 m behind the south entrance's glass wall
  // (that model's glass is at z 55.3 here); no overhang there, so its pediment meets this gable cleanly
  arm(true, -55.5, 54.8, 0, W, EAVE, RIDGE, { noOver1: true, noEnd: "1" });
  {
    // the south end, the stone wall behind the portico (seen through the south entrance's glass), three doors, the
    // gable to the ridge
    const z = 54.8;
    wall("wall", W, z, -W, z, 0, EAVE, [0, 0, 1], 6);
    for (const x of [-7.5, 0, 7.5]) wall("dark", x + 1.6, z + 0.05, x - 1.6, z + 0.05, 2.4, 8.9, [0, 0, 1]);
    tri("stone", [-W, EAVE, z], [W, EAVE, z], [0, RIDGE, z], [0, 0], [0, 0], [0, 0], [0, 0, 1]);
  }
  arm(false, -86.8, 86.8, 0, W, EAVE, RIDGE);
  // the crossing, under the drum
  block(-W + 0.2, W - 0.2, -W + 0.2, W - 0.2, 27.4, 27.6, { tex: "wall", bay: 5 });

  // the drum: a ring of engaged columns, a cornice, the stepped rings and the dome (its profile from the LiDAR)
  addGeo("wall", new THREE.CylinderGeometry(16.6, 16.6, 4.2, 48, 1, true), 0, 27.4 + 2.1, 0);
  addGeo("stone", new THREE.CylinderGeometry(17.3, 17.0, 0.7, 48), 0, 31.95, 0);
  for (let i = 0; i < 32; i++) { const a = (i + 0.5) / 32 * Math.PI * 2; place("colD", Math.sin(a) * 16.6, 27.5, Math.cos(a) * 16.6, a); }
  const DOME = [[16.2, 32.3], [16.2, 33.0], [15.6, 33.0], [15.6, 33.6], [15.0, 33.6], [15.0, 34.2], [14.2, 34.4], [13.0, 36.2], [12.0, 37.3], [10.0, 38.9], [8.0, 40.6], [6.0, 41.7], [4.0, 42.5], [2.4, 42.95], [2.2, 43.0]];
  addGeo("copper", new THREE.LatheGeometry(DOME.map(([r, y]) => new THREE.Vector2(r, y)), 48));
  addGeo("stone", new THREE.CylinderGeometry(2.3, 2.3, 2.2, 16, 1, true), 0, 44.1, 0);              // the lantern
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; box("dark", Math.sin(a) * 2.25 - 0.35, Math.sin(a) * 2.25 + 0.35, 43.4, 44.8, Math.cos(a) * 2.25 - 0.35, Math.cos(a) * 2.25 + 0.35); }
  addGeo("copper", new THREE.LatheGeometry([[2.6, 45.2], [2.6, 45.4], [1.6, 45.75], [0.4, 46.0], [0.3, 46.4], [0.001, 46.5]].map(([r, y]) => new THREE.Vector2(r, y)), 16));
  // four small domes in the cross's corners
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const x = sx * 21, z = sz * 21;
    addGeo("wall", new THREE.CylinderGeometry(3.7, 3.7, 4.2, 20, 1, true), x, HALL.roof + 2.1, z);
    addGeo("stone", new THREE.CylinderGeometry(4.0, 4.0, 0.5, 20), x, HALL.roof + 4.3, z);
    addGeo("copper", new THREE.LatheGeometry([[3.6, 17.8], [3.4, 18.9], [2.7, 20.2], [1.5, 21.1], [0.5, 21.4], [0.3, 21.9], [0.001, 22.0]].map(([r, y]) => new THREE.Vector2(r, y)), 20), x, 0, z);
  }

  // the north portico: a porch 2.5 m up, six columns, the entablature and pediment (top 25.2), doors in the back wall
  {
    const zf = -59.3, zb = -55.5, PF = 2.5;
    box("step", -16.3, 16.3, 0, PF, zf, zb + 0.2);
    for (let i = 0; i < 6; i++) place("colN", -12.5 + i * 5, PF, zf + 1.4);
    for (const sx of [-1, 1]) box("stone", sx * 16.3 - 1.4, sx * 16.3 + 1.4, PF, 16.2, zf, zb);     // antae
    box("stone", -16.6, 16.6, 16.2, 19.6, zf - 0.2, zb);
    box("stone", -16.9, 16.9, 19.2, 19.7, zf - 0.5, zb);
    pediment(true, -16.6, 16.6, zf - 0.2, zb, 19.6, 25.2);
    for (const x of [-7.5, 0, 7.5]) wall("dark", x - 1.6, zb - 0.05, x + 1.6, zb - 0.05, PF, PF + 6.5, [0, 0, -1]);
    // the stair: ten steps from the lawn to the porch, between cheek blocks
    for (let i = 0; i < 10; i++) box("step", -14.9, 14.9, 0, PF * (i + 1) / 10, -67.0 + i * 0.78, zf);
    for (const sx of [-1, 1]) box("step", sx * 16.3 - 1.4, sx * 16.3 + 1.4, 0, 3.4, -67.4, zf);
  }
  // the east and west arm ends: six engaged columns on a stepped base, the gable above as the pediment
  for (const sx of [-1, 1]) {
    const x = sx * 86.8;
    for (let i = 0; i < 6; i++) place("colE", x + sx * 0.05, 1.2, -12.5 + i * 5, sx * Math.PI / 2);
    box("stone", Math.min(x, x + sx * 1.4), Math.max(x, x + sx * 1.4), 17.8, 19.6, -W - 0.6, W + 0.6);
    for (let i = 0; i < 3; i++) box("step", Math.min(x, x + sx * (3.2 - i)), Math.max(x, x + sx * (3.2 - i)), 0, 0.4 * (i + 1), -12, 12);
    for (const z of [-5, 5]) wall("dark", x + sx * 0.06, z - 1.5, x + sx * 0.06, z + 1.5, 1.2, 7.0, [sx, 0, 0]);
  }
  // the south colonnades: a stylobate, twelve columns each side, the entablature (top 12.6)
  for (const [a, b] of [[-75, -26], [26, 76]]) {
    const z0 = HALL.z1 - 0.2, z1 = 52.6;
    box("step", a, b, 0, 1.0, z0, z1);
    for (let i = 0; i < 12; i++) place("colS", a + 1.2 + i * (b - a - 2.4) / 11, 1.0, 51.5);
    box("stone", a, b, 11.2, 12.6, z0, z1);
    box("roof", a + 0.4, b - 0.4, 12.6, 12.65, z0, z1 - 0.4);
  }

  /* ================= corridors, junctions, connectors ================= */
  block(75.7 - 0.5, 102.3, -47.8, -36.9, 9.9, 9.9 + 0.01, { skip: "w" });
  block(-104.0, -77.3 + 0.5, -45.6, -34.3, 9.9, 9.9 + 0.01, { skip: "e" });
  block(102.3, 113.0, -47.5, -37.0, 13.4, 13.6);                       // east junction
  block(102.3, 113.0, -61.3, -47.5, 9.9, 10.0);                        // east connector to the pavilion
  block(-115.3, -104.0, -45.6, -34.3, 13.4, 13.6);                     // west junction
  block(-115.3, -104.0, -56.0, -45.6, 9.9, 10.0);                      // west connector
  // the apsidal bays: half-drums with four engaged columns, a cornice, a flat roof
  const bay = (cx, cz, r, h, face) => {
    addGeo("wall", new THREE.CylinderGeometry(r, r, h, 24, 1, true), cx, h / 2, cz);
    addGeo("stone", new THREE.CylinderGeometry(r + 0.4, r + 0.4, 0.9, 24), cx, h - 0.45, cz);
    addGeo("roof", new THREE.CircleGeometry(r + 0.3, 24).rotateX(-Math.PI / 2), cx, h + 0.01, cz);
    for (let i = 0; i < 4; i++) { const a = face + (-0.6 + i * 0.4) * Math.PI / 2; place("colB", cx + Math.sin(a) * r, 0.9, cz + Math.cos(a) * r, a); }
    addGeo("step", new THREE.CylinderGeometry(r + 0.6, r + 0.6, 0.9, 24), cx, 0.45, cz);
  };
  bay(113.2, -42.2, 4.6, 11.5, Math.PI / 2);                           // east apse, facing east
  bay(107.5, -37.0, 4.4, 11.5, 0);                                     // its south bay
  bay(-115.3, -39.6, 4.3, 11.5, -Math.PI / 2);                         // west apse, facing west
  bay(-109.3, -34.3, 4.3, 11.5, 0);                                    // its south bay

  /* ================= the pavilions ================= */
  const pavilion = (P) => {
    const { x0, x1, z0, z1, cx, cz } = P;
    block(x0, x1, z0, z1, 10.85, 12.5, { bay: 5 });
    // the cross: the north-south arm the body's full depth, the east-west arm shorter; walls to 12.8, hipped copper
    // roofs to a flat skylit top at 15.6
    block(cx - 8.8, cx + 8.8, z0 - 0.3, z1 + 0.3, 12.8, 12.8 + 0.01, { bay: 5 });
    hip(cx - 9.1, cx + 9.1, z0 - 0.6, z1 + 0.6, 12.8, 15.6, 3.2);
    block(cx - 24.6, cx + 24.6, cz - 9, cz + 9, 12.8, 12.8 + 0.01, { bay: 5 });
    hip(cx - 24.9, cx + 24.9, cz - 9.3, cz + 9.3, 12.8, 15.6, 3.2);
    // the dome on its drum, centred on the crossing
    addGeo("wall", new THREE.CylinderGeometry(7.7, 7.7, 2.4, 32, 1, true), cx, 15.6 + 1.2 - 0.6, cz);
    addGeo("stone", new THREE.CylinderGeometry(8.0, 8.0, 0.5, 32), cx, 17.5, cz);
    addGeo("copper", new THREE.LatheGeometry([[7.5, 17.7], [7.3, 18.6], [6.4, 20.2], [4.8, 21.5], [2.6, 22.4], [0.9, 22.7], [0.6, 23.1], [0.001, 23.2]].map(([r, y]) => new THREE.Vector2(r, y)), 32), cx, 0, cz);
    // porticos on the north and south projections: four columns, entablature, pediment (top 15)
    for (const [pz0, pz1, sg] of P.porticos) {
      const outer = sg < 0 ? pz0 : pz1, inner = sg < 0 ? pz1 : pz0, [a, b] = P.px;
      box("step", a - 0.5, b + 0.5, 0, 1.0, Math.min(outer + sg * 2.0, inner), Math.max(outer + sg * 2.0, inner));
      for (let i = 0; i < 3; i++) box("step", a + 1, b - 1, 0, 0.33 * (i + 1), Math.min(outer + sg * (2.0 + (3 - i) * 0.4), outer), Math.max(outer + sg * (2.0 + (3 - i) * 0.4), outer));
      for (let i = 0; i < 4; i++) place("colP", a + 3.2 + i * (b - a - 6.4) / 3, 1.0, outer - sg * 1.0);
      for (const x of [a, b - 1.6]) box("wall", x, x + 1.6, 1.0, 9.6, Math.min(outer, inner), Math.max(outer, inner));   // antae
      box("stone", a - 0.3, b + 0.3, 9.6, 11.0, Math.min(outer + sg * 0.3, inner), Math.max(outer + sg * 0.3, inner));
      pediment(true, a - 0.3, b + 0.3, Math.min(outer + sg * 0.3, inner), Math.max(outer + sg * 0.3, inner), 11.0, 15.0);
      wall("dark", a + 5.5, inner + sg * 0.04, b - 5.5, inner + sg * 0.04, 1.0, 7.0, [0, 0, sg]);
    }
    // caryatid porches on the east and west projections: a podium, four caryatids, an entablature, a balustrade (top 8)
    for (const [bx0, bx1, sg] of P.porches) {
      const outer = sg < 0 ? bx0 : bx1, inner = sg < 0 ? bx1 : bx0, [a, b] = P.bz;
      box("stone", Math.min(outer, inner), Math.max(outer, inner), 0, 1.7, a, b);
      for (let i = 0; i < 4; i++) place("cary", outer - sg * 0.9, 1.7, a + 1.3 + i * (b - a - 2.6) / 3, sg * Math.PI / 2);
      box("stone", Math.min(outer + sg * 0.2, inner), Math.max(outer + sg * 0.2, inner), 5.8, 7.0, a - 0.2, b + 0.2);
      box("stone", Math.min(outer + sg * 0.1, inner), Math.max(outer + sg * 0.1, inner), 7.0, 7.9, a, b);
      wall("dark", inner + sg * 0.04, a + 2.5, inner + sg * 0.04, b - 2.5, 1.7, 5.6, [sg, 0, 0]);
    }
  };
  pavilion({ x0: 102.3, x1: 169.6, z0: -102.6, z1: -61.3, cx: 135.7, cz: -79.0, px: [127.2, 144.2],
    porticos: [[-106.1, -102.6, -1], [-61.3, -57.6, 1]], bz: [-87.3, -77.4], porches: [[98.6, 102.3, -1], [169.6, 173.3, 1]] });
  pavilion({ x0: -172.1, x1: -104.0, z0: -98.6, z1: -55.9, cx: -138.1, cz: -77.2, px: [-146.6, -129.6],
    porticos: [[-101.6, -98.6, -1], [-55.9, -53.5, 1]], bz: [-82.8, -72.8], porches: [[-175.2, -172.1, -1], [-104.0, -101.0, 1]] });

  /* ================= the Henry Crown Space Center and its link ================= */
  block(120.0, 171.0, -1.6, 46.5, 6.7, 7.2, { tex: "sc", bay: 4, roofKey: "roof" });
  block(107.0, 110.0, -33.0, 14.8, 3.7, 4.0, { tex: "sc", bay: 4 });
  block(110.0, 120.0, 0.8, 11.9, 3.7, 4.0, { tex: "sc", bay: 4, skip: "w" });
  addGeo("sc", new THREE.CylinderGeometry(16.2, 16.2, 1.8, 48, 1, true), 153.5, 7.2 + 0.9, 29.5);
  addGeo("scdome", new THREE.SphereGeometry(15.6, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2), 153.5, 8.1, 29.5, 1, 12.4 / 15.6, 1);

  /* ---------- out: one mesh per material, plus the instanced parts ---------- */
  for (const [k, o] of Object.entries(B)) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(o.p, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(o.n, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(o.u, 2));
    const mesh = new THREE.Mesh(geo, M[k]); mesh.name = `griffin-msi-${k}`; g.add(mesh);
  }
  for (const [name, { geo, mats }] of Object.entries(inst)) {
    if (!mats.length) continue;
    const im = new THREE.InstancedMesh(geo, M.stone, mats.length); im.name = `griffin-msi-${name}`;
    mats.forEach((m, i) => im.setMatrixAt(i, m)); im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere();
    g.add(im);
  }
  BOX.dispose();
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}
