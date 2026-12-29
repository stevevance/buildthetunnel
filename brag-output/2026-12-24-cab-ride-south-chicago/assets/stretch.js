/*
 * The test stretch: 71st St from Jeffery to Yates (d = 2740 to 3800 along the southbound track), in full detail: brick
 * and terra-cotta fronts with shop windows, parapets and roofs with parapets, black street lamps, brick crosswalks, trees and people.
 *
 * Matched to Steven's photos of October 2014 (his library, not in the repo) by their GPS: the ones with `photo` below; and to
 * street-level pictures of July 2018 by Mapillary contributors, looked at and not copied (refs/SOURCES.md): `seen`. The rest have
 * their real outline, their height from the 2022 LiDAR and a front of the local kind, assumed. Shop signs and banners are blank.
 *
 * `parts`: a building of more than one height, as boxes along the track [d0, d1, near side, far side, what differs, cut corner].
 */
import { peopleKit } from "../model-library/_lib/people.js";
import { ALONG } from "./along.js";

const D0 = 2735, D1 = 3802, REACH = 47;
const BROWN = 0x6a4636, RED = 0x8a4b3a, DARK = 0x55392f, BUFF = 0xc9ad7c, CREAM = 0xddd0b2, TAN = 0xcdbf9f, STONE = 0xc9c1ae, GREY = 0xa9a69c, WHITE = 0xe2dfd6, TILE = 0x8b4a34;
// by OpenStreetMap way: h height (m), f storeys, w wall, s trim, top parapet, shop ground floor
const SPEC = {
  211317565: { h: 8.2, f: 2, w: CREAM, s: 0xe9e0c9, top: "baroque", shop: 1, photo: 20 },
  211317622: { h: 5.6, f: 1, w: TAN, s: STONE, top: "plain", shop: 1 },
  211317630: { h: 7.6, f: 2, w: 0xc3a77c, s: STONE, top: "tile", shop: 1, seen: 1, parts: [[2886, 2922, 20, 33, {}], [2886, 2922, 33, 46, { h: 5.2, f: 1, top: "plain", back: 1 }]] },
  211317647: { h: 4.9, f: 1, w: RED, s: 0xd2cab7, top: "plain", shop: 1, dark: 1, seen: 1 },
  211317674: { h: 8.0, f: 2, w: 0xddd5c2, s: 0xefe9da, top: "step", shop: 1, dia: 0xa79a80, awning: 0x1d1f20, seen: 1, parts: [[2986.5, 2998.5, 19.3, 33, {}], [2986.5, 2998.5, 33, 54, { h: 5, f: 1, top: "plain", back: 1 }]] },
  211317683: { h: 5.0, f: 1, w: 0xc3a77c, s: STONE, top: "plain", shop: 1, seen: 1, parts: [[2999, 3012, 19.3, 39, {}], [3012, 3024, 19.3, 39, { h: 8.2, f: 2, w: 0x9da09f, s: 0xb9bbb8, plain: 1 }, 1]] },
  211317717: { h: 8.8, f: 2, w: BUFF, s: 0xd8cfba, top: "step", shop: 1, turret: 1, seen: 1 },
  211317729: { h: 6.0, f: 1, w: GREY, s: 0xbdbab0, top: "pediment", shop: 1, photo: 31 },
  211317740: { h: 8.6, f: 2, w: DARK, s: 0xbfb29b, top: "crenel", shop: 1, photo: 32 },
  211317752: { h: 5.0, f: 1, w: BROWN, s: STONE, top: "step", shop: 1 },
  211317756: { h: 4.9, f: 1, w: BUFF, s: STONE, top: "step", shop: 1 },
  211317763: { h: 4.8, f: 1, w: WHITE, s: 0x5d7a4a, top: "plain", shop: 1, dia: 0x3b3b39, dark: 1, seen: 1, parts: [[3198, 3215, 19.3, 38.5, {}], [3215, 3226, 19.3, 38.5, { h: 7.9, f: 2 }, 1]] },
  211317808: { h: 7.4, f: 2, w: RED, s: 0xe4e0d4, top: "crenel", shop: 1, awning: 0x1d1f20, seen: 1 },
  211317811: { h: 7.8, f: 2, w: 0x874736, s: STONE, top: "step", shop: 1, awnings: [0x2f5476, 0x5a3b28], seen: 1 },
  211317851: { h: 8.0, f: 2, w: RED, s: 0xe4e0d4, top: "crenel", shop: 1, dark: 1, seen: 1 },
  293131099: { h: 10.2, f: 3, w: 0x7a4c3b, s: 0xd6c6a4, top: "arch", town: 1, photo: 45, seen: 1 },
  211317886: { h: 11.2, f: 3, w: 0xa5806a, s: 0xd2c6b0, top: "hip", flats: 1 },
  211318724: { h: 4.4, f: 1, w: 0x8e4f3d, s: STONE, top: "step", shop: 0 },
  293131176: { h: 3.6, f: 1, w: BUFF, s: STONE, top: "plain", shop: 0 },
  211318802: { h: 8.0, f: 2, w: 0x8c4437, s: 0xd9ceb8, top: "crenel", shop: 1 },
  211317562: { h: 10.9, f: 3, w: TAN, s: GREY, top: "plain", shop: 1 },
  211317626: { h: 10.2, f: 2, w: 0xc7b795, s: 0x9a8f78, top: "plain", shop: 1 },
  132058356: { h: 5.6, f: 1, w: 0xb4b5b0, s: 0x8f9a98, top: "plain", shop: 1, awning: 0x2e6f6a, photo: 26 },
  211317744: { h: 6.2, f: 1, w: BROWN, s: STONE, top: "step", shop: 1 },
  211318753: { h: 13.8, f: 4, w: BUFF, s: STONE, top: "step", flats: 1 },
  211320678: { h: 5.0, f: 1, w: RED, s: STONE, top: "plain", shop: 1 },
  211317804: { h: 8.2, f: 2, w: 0xcbb285, s: STONE, top: "plain", shop: 1, dark: 1, seen: 1 },
  211317836: { h: 11.1, f: 3, w: 0xd2bb8a, s: 0xe6dcc4, top: "crest", shop: 0.35, awning: 0x1f5b3a, photo: 41, seen: 1 },
  211317843: { h: 8.1, f: 2, w: 0xddd0b2, s: 0xeee6d2, top: "crests", shop: 1, awning: 0x2f5476, seen: 1 },
  211317859: { h: 5.2, f: 1, w: 0xdccfae, s: 0xeee8d8, top: "tile", shop: 1, arches: 1, dia: 0xb59f74, photo: 46, seen: 1, parts: [[3474.5, 3502.5, 15.4, 33, {}]] },
  211317864: { h: 5.2, f: 1, w: 0xb7b3a8, s: 0xcfcabd, top: "plain", shop: 1, plain: 1, seen: 1 },
  211317881: { h: 7.8, f: 2, w: BROWN, s: STONE, top: "gable", shop: 1 },
  211317891: { h: 7.4, f: 2, w: RED, s: STONE, top: "step", shop: 1 },
  1483658535: { h: 7.7, f: 2, w: 0x7d4a3a, s: 0xcfc6b2, top: "plain", shop: 1, round: 1 },      // 7101 S Yates: brick, two stories, stone bands (Mapillary 2023, LiDAR); its shopfronts are assumed
  211318794: { h: 14, f: 4, w: BUFF, s: STONE, top: "step", shop: 1 },
};
const hash1 = (n) => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
// what the City's and County's records say of a building (assets/along.js), and a front of that kind
export const recorded = (b) => {
  const [st, yr, cl, wall, pitched] = b.rec || ALONG[b.id] || [b.lv || 0, 0, "", "", 0], name = b.n || (b.k === "yes" ? "" : b.k), r = hash1(b.id % 991), r2 = hash1(b.id % 787), c = parseInt(cl) || 0, of = (a) => a[Math.floor(r * a.length)];
  let f = st; if (!f || b.h / f < 2.3 || b.h / f > 6) f = Math.max(1, Math.round((b.h - 0.9) / 3.3));
  const frame = wall === "F", old = yr ? yr < 1937 : r2 < 0.6, small = b.a < 260 && f < 4, shed = b.a < 62 || /garage|shed|substation|carport|parking/.test(b.k), shop = !shed && (c >= 500 && c < 600 && f < 4 || c === 318 || c === 212 && b.d < 24 || /retail|Shop|Dollar|Citgo|Plumbing|Starbucks|Chicken/.test(name)), inst = !shop && (cl === "EX" || !!b.n) && f < 3;
  const w = b.h > 24 ? of([0xd5cfc2, 0xc4b79f, 0xb9b4aa, 0xa8795c, 0xcfc6b0]) : frame ? of([0xdad7cc, 0xb4bfc3, 0xcbc4a4, 0x9fae9b, 0xcdb99c, 0x8b98a6, 0xe3e0d6]) : wall === "S" ? of([0xd9cfb8, 0xcfc8ba]) : old ? of([RED, BROWN, BUFF, DARK, 0x8c4437, 0x9a6a50, 0xc3a77c, 0x7a4c3b]) : of([0xc8b48a, 0xa8694f, 0x8f5a48, 0x9c5a45, 0xb57f62, 0xa99a86, 0x7d4b3c, TAN]);
  const house = small && !shop && !inst, gable = pitched && small && !shed;
  return { h: b.h, f, w, s: frame ? 0xefede4 : of([STONE, 0xd9ceb8, 0xc8c2b2]), top: gable ? "tile" : old && !house ? ["step", "crenel", "step", "plain"][Math.floor(r2 * 4)] : "plain", shop: shop ? 1 : 0, plain: !old || frame ? 1 : 0, frame, house, gable, inst, shed, yr, door: shop || shed ? 0 : 1, porch: house && b.d > 17 && r2 < 0.75 ? 1 : 0 };
};
// a garage under a tree got the tree's height from the LiDAR: small buildings stand no taller than their size and recorded stories allow
export const settle = (b) => { const st = Math.max(ALONG[b.id]?.[0] || 0, b.lv || 0); if (b.a < 75) b.h = Math.min(b.h, st > 1 && b.a > 45 ? st * 3.4 + 1 : 3.6); else if (b.a < 300) b.h = Math.min(b.h, st ? st * 3.6 + 4.5 : 12.5); };
// drawn by the model library: the Starbucks at 71st and Stony Island, Apostolic Church of God, Thrive Exchange, South Shore Cultural Center and its gate house, Calumet Fisheries
export const MODELED = new Set([211175584, 1547802233, 183374137, 1382315509, 1447224121, 1447224120, 1447224089, 1285252658, 1285252660, 211320029, 211352838,
  822860365, 822860368, 1422758636, 1422758639, 1422758641, 1481235124, 1481235125]);      // (the second row: 93rd St station, terminal.js)
export const stretchTakes = (b) => { if (MODELED.has(b.id)) return false; const test = b.s > D0 - 40 && b.s < D1 + 20; if (SPEC[b.id]) return true; if (b.d >= REACH || b.n?.includes("Metra") || b.k === "roof" || b.k === "train_station") return false; return test ? b.a > 90 : b.a > 62 && b.d >= 4 && !(b.y > 3) && !(b.s < 300 && b.d < 30) && !/substation/.test(b.k); };

// only: just these buildings [{ id, q, h, a, d, k, rec, roof, sp }] and no street, for the Rogers Park and Evanston films' buildings beside the line (SB needs near and dir)
export function buildStretch({ THREE, scene, D, SB, gap, S, lit, Batch, pairs, onX, hash, mix, only }) {
  const B = () => new Batch(THREE, 200);
  const brickB = B(), siding = B(); let brick = brickB; const stone = B(), glass = B(), metal = B(), roof = B(), pave = B(), tar = B();

  /* brick: courses and joints drawn from the wall's own position, fading out where they'd be too fine to see */
  const wallMat = (lap) => { const brickMat = lit();      // (lap: clapboard instead of brick)
  brickMat.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 wallAt;").replace("#include <project_vertex>", "#include <project_vertex>\nwallAt = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
      varying vec3 wallAt; float rnd(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }`).replace("#include <color_fragment>", `#include <color_fragment>
      { vec3 n = abs(cross(dFdx(wallAt), dFdy(wallAt))); if (n.y < 0.6 * max(n.x, n.z)) {
        ${lap ? "float v = wallAt.y / 0.13, e = fwidth(v), q = fract(v); diffuseColor.rgb *= mix(1.0, 0.62 + 0.38 * smoothstep(0.0, 0.16 + e, q), 1.0 - smoothstep(0.2, 0.6, e)) * (0.95 + 0.1 * rnd(vec2(floor(v), 3.0)));" : ""}
        ${lap ? "if (false) {" : "{"} vec2 g = vec2(n.x > n.z ? wallAt.z : wallAt.x, wallAt.y) / vec2(0.215, 0.076); g.x += 0.5 * mod(floor(g.y), 2.0);
        vec2 c = floor(g), f = fract(g), w = fwidth(g); float near = 1.0 - smoothstep(0.1, 0.29, max(w.x, w.y));
        float joint = max(1.0 - smoothstep(0.0, 0.07 + w.x, min(f.x, 1.0 - f.x)), 1.0 - smoothstep(0.0, 0.13 + w.y, min(f.y, 1.0 - f.y)));
        float tone = 0.82 + 0.36 * rnd(c), patch_ = 0.93 + 0.14 * rnd(floor(wallAt.xz / 3.1) + floor(wallAt.y / 2.3));
        diffuseColor.rgb *= mix(1.0, tone, near) * patch_; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.52, 0.49, 0.44), joint * near * 0.55); }
        diffuseColor.rgb *= 0.86 + 0.14 * smoothstep(0.0, 1.6, wallAt.y); } }`);
  };
  brickMat.customProgramCacheKey = () => lap ? "lap-wall" : "brick-wall"; return brickMat; };

  const shade = [0x39434a, 0x2f383f, 0x434b4d, 0x2a3136];
  // one wall: from a to b (its outside on the right as seen walking a to b is given by n), drawn in its own (along, up, out)
  const wall = (a, b, n, sp, kind, seed) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], H = sp.h;
    const P = (x, y, o = 0) => [a[0] + u[0] * x + n[0] * o, y, a[1] + u[1] * x + n[1] * o];
    const flip = u[0] * n[1] - u[1] * n[0] < 0;                   // so that faces look outward
    const Q = (m, x0, y0, x1, y1, o = 0) => { const q = [P(x0, y0, o), P(x1, y0, o), P(x1, y1, o), P(x0, y1, o)]; flip ? m.quad(q[3], q[2], q[1], q[0]) : m.quad(...q); };
    const bar = (m, x0, y0, x1, y1, o0, o1) => { const c = P((x0 + x1) / 2, (y0 + y1) / 2, (o0 + o1) / 2); m.box(c[0], c[1], c[2], Math.abs(x1 - x0) / 2, (y1 - y0) / 2, Math.abs(o1 - o0) / 2, u[0], u[1], true); };
    if (L < 0.4) return;
    brick.paint(sp.w); stone.paint(sp.s);
    const front = kind === "front", G = 3.75, shopL = front && sp.shop ? (sp.shop < 1 ? L * sp.shop : L) : 0, shopX = sp.shop < 1 && !flip ? L - shopL : 0;
    /* parapet and cornice */
    const top = front ? sp.top : "plain", t = 0.32;
    const holes = shopL ? [[shopX, 0, shopX + shopL, G]] : [], old = !sp.plain && !sp.town && sp.top !== "tile"; { brick.paint(sp.w, 0.8); const q = [P(0, H - 0.8, -t), P(L, H - 0.8, -t), P(L, H, -t), P(0, H, -t)]; flip ? brick.quad(...q) : brick.quad(q[3], q[2], q[1], q[0]); brick.paint(sp.w); }
    if (top !== "tile" && sp.top !== "tile") bar(stone, -0.04, H, L + 0.04, H + 0.14, -t, 0.07);
    if (front && sp.dia && L > 2) {                               // lozenges in the brickwork, each with a frame round the row of them
      const n2 = Math.max(1, Math.round(L / 4.4)), y = H - (sp.top === "tile" ? 0.62 : 0.66), r = 0.27; metal.paint(sp.dia);
      for (let i = 0; i < n2; i++) { const x = (i + 0.5) * L / n2, w = L / n2 / 2 - 0.35; for (const [a0, b0, a1, b1] of [[-1, 0, 0, 1], [0, 1, 1, 0], [1, 0, 0, -1], [0, -1, -1, 0]]) metal.rod(P(x + a0 * r * 1.25, y + b0 * r, 0.03), P(x + a1 * r * 1.25, y + b1 * r, 0.03), 0.045); if (w > 0.7) for (const s of [-1, 1]) { bar(metal, x - w, y + s * 0.42 - 0.025, x + w, y + s * 0.42 + 0.025, 0, 0.05); bar(metal, x + s * w - 0.025, y - 0.42, x + s * w + 0.025, y + 0.42, 0, 0.05); } }
    }
    if (front && L > 5 && sp.top !== "tile") {
      if ((sp.f > 1 || top !== "plain") && !sp.dia) { bar(stone, 0, H - 0.95, L, H - 0.83, 0, 0.09); bar(stone, 0, H - 0.83, L, H - 0.75, 0, 0.17); if (old) { const k = Math.round(L / 0.52); for (let i = 0; i < k; i++) { const x = (i + 0.5) * L / k; bar(stone, x - 0.11, H - 1.13, x + 0.11, H - 0.95, 0, 0.1); } } }
      if (old) for (const x of [0, L - 0.5]) bar(brick, x, shopL ? G + 0.12 : 0, x + 0.5, H, 0, 0.08);      // corner piers
      const raise = (x0, x1, y1) => { bar(brick, x0, H, x1, y1, -t, 0); bar(stone, x0 - 0.05, y1, x1 + 0.05, y1 + 0.13, -t - 0.02, 0.07); };
      if (top === "step") { raise(L * 0.36, L * 0.64, H + 0.95); raise(L * 0.22, L * 0.36, H + 0.45); raise(L * 0.64, L * 0.78, H + 0.45); }
      if (top === "crenel") for (const c of L > 20 ? [0.06, 0.35, 0.65, 0.94] : [0.09, 0.91]) { const x = c * L, w = 1.5; raise(x - w, x + w, H + 0.8); bar(stone, x - 0.35, H + 0.93, x + 0.35, H + 1.55, -t, 0.02); bar(stone, x - 0.45, H - 0.1, x + 0.45, H + 0.6, 0, 0.09); }
      if (top === "crest" || top === "crests") {                  // curved crests over the parapet, with finials between
        const at = top === "crest" ? [[0.5, 4.6, 1.9]] : (L > 20 ? [0.1, 0.37, 0.63, 0.9] : [0.15, 0.85]).map((c) => [c, 1.5, 0.75]);
        for (const [c, w, y] of at) { const m = L * c; for (let i = 0; i < 16; i++) { const x = -w + (i + 0.5) / 16 * 2 * w, r = Math.abs(x) / w, v = y * (r < 0.5 ? 0.62 + 0.38 * Math.sqrt(1 - (r / 0.5) ** 2) : 0.62 * (1 - smoothstep((r - 0.5) / 0.5))); bar(brick, m + x - w / 16, H, m + x + w / 16, H + v, -t, 0); bar(stone, m + x - w / 16, H + v, m + x + w / 16, H + v + 0.13, -t, 0.08); } bar(stone, m - 0.32 * w / 1.5, H - 0.5, m + 0.32 * w / 1.5, H + y * 0.55, 0, 0.1); }
        for (const c of top === "crest" ? [0.03, 0.27, 0.73, 0.97] : [0.02, 0.98]) { bar(stone, L * c - 0.22, H - 0.7, L * c + 0.22, H + 0.75, -t, 0.1); stone.rod(P(L * c, H + 0.75, -0.1), P(L * c, H + 1.25, -0.1), 0.1); }
      }
      if (top === "gable" || top === "pediment") { const m = L / 2, w = top === "gable" ? Math.min(L * 0.26, 4.5) : L * 0.48, y = top === "gable" ? 1.7 : 2.1, M = top === "gable" ? brick : stone; for (let i = 0; i < 8; i++) { const h0 = y * i / 8, h1 = y * (i + 1) / 8, x = w * (1 - (i + 0.5) / 8); bar(M, m - x, H + h0, m + x, H + h1, -t, 0.02); } for (const s of [-1, 1]) stone.rod(P(m + s * w, H + 0.05, 0.04), P(m, H + y + 0.12, 0.04), 0.13); if (top === "pediment") for (let i = 0; i <= 6; i++) bar(stone, i / 6 * (L - 0.7), 0, i / 6 * (L - 0.7) + 0.7, H - 0.9, 0, 0.12); }
      if (top === "arch") for (const c of [0.12, 0.5, 0.88]) { const m = L * c, w = 6; for (let i = 0; i < 10; i++) { const x = -w + (i + 0.5) / 10 * 2 * w; bar(brick, m + x - w / 10, H, m + x + w / 10, H + 0.1 + 0.9 * Math.sqrt(1 - (x / w) ** 2), -t, 0); bar(stone, m + x - w / 10, H + 0.1 + 0.9 * Math.sqrt(1 - (x / w) ** 2), m + x + w / 10, H + 0.24 + 0.9 * Math.sqrt(1 - (x / w) ** 2), -t, 0.06); } }
      if (top === "baroque") {                                    // photo 20: a tall curved gable over a big arched window, at the west end
        const m = flip ? L * 0.8 : L * 0.2, w = 5.2; for (let i = 0; i < 26; i++) { const x = -w + (i + 0.5) / 26 * 2 * w, r = Math.abs(x) / w, y = r < 0.45 ? 3.3 + 0.7 * Math.sqrt(1 - (r / 0.45) ** 2) : 3.3 * (1 - smoothstep((r - 0.45) / 0.55)); bar(stone, m + x - w / 26, H, m + x + w / 26, H + y, -t, 0.12); }
        glass.paint(0x39434a); for (let i = 0; i < 14; i++) { const x = -2.6 + (i + 0.5) / 14 * 5.2; bar(glass, m + x - 0.19, 4.4, m + x + 0.19, 6.4 + 2 * Math.sqrt(Math.max(0, 1 - (x / 2.6) ** 2)), 0, 0.16); } stone.paint(sp.s); for (const x of [-2.9, -0.9, 0.9, 2.9]) bar(stone, m + x - 0.14, 4.2, m + x + 0.14, 8.1, 0, 0.26); bar(stone, m - 5, 4.0, m + 5, 4.3, 0, 0.24);
        for (const s of [-1, 1]) { bar(stone, m + s * 4.7 - 0.45, 0, m + s * 4.7 + 0.45, H + 1.2, 0, 0.22); bar(stone, m + s * 4.7 - 0.25, H + 1.2, m + s * 4.7 + 0.25, H + 2.2, -t, 0.1); }
      }
    }
    /* the shops: piers, a dark sill, glass set back, a sign band and sometimes an awning or a roll-down shutter */
    if (shopL > 2.5) {
      const n2 = Math.max(1, Math.round(shopL / 5.2)), w = shopL / n2, X0 = shopX;
      for (let i = 0; i < n2; i++) {
        const x0 = X0 + i * w, x1 = x0 + w, h = hash(seed * 3.1 + i * 7.7), pier = 0.32, I = 0.35, top2 = 3.02;
        brick.paint(sp.w); bar(brick, x0, 0, x0 + pier, G, -I, 0.02); bar(brick, x1 - pier, 0, x1, G, -I, 0.02); stone.paint(sp.s); bar(stone, x0, 0, x0 + pier, 0.55, 0, 0.06); bar(stone, x1 - pier, 0, x1, 0.55, 0, 0.06);
        if (h < (sp.dark ? 0.34 : 0.2) && !sp.arches) { metal.paint(sp.dark ? 0x2b2826 : 0x9a9b98, 0.9 + 0.2 * h); for (let y = 0; y < 3; y += 0.25) bar(metal, x0 + pier, y, x1 - pier, y + 0.23, -I, -I + 0.05 + 0.02 * ((y * 4) % 2)); }
        else {
          glass.paint(shade[Math.floor(h * 17) % 4]); Q(glass, x0 + pier, 0.5, x1 - pier, top2, -I); metal.paint(h > 0.6 ? 0x2a2c2d : 0x8c8f90); bar(metal, x0 + pier, 0, x1 - pier, 0.5, -I, -I + 0.1);
          const door = x0 + pier + (w - 2 * pier) * (h > 0.5 ? 0.12 : 0.62), k = 4; for (let j = 0; j <= k; j++) { const x = mix(x0 + pier, x1 - pier, j / k); bar(metal, x - 0.035, 0.4, x + 0.035, top2, -I, -I + 0.09); } bar(metal, x0 + pier, 2.38, x1 - pier, 2.46, -I, -I + 0.09);
          glass.paint(0x566068); Q(glass, x0 + pier, 2.46, x1 - pier, top2, -I + 0.012);
          for (let j = 0, k2 = Math.floor((w - 2 * pier) / 0.62); j < k2; j++) { const r = hash(seed + i * 5.1 + j * 2.7), x = x0 + pier + 0.12 + j * 0.62; if (r < 0.3) continue; glass.paint([0x8d7a62, 0x6b4a42, 0x8b9396, 0x5d6a58, 0xb3a78e, 0x4e5a6b][Math.floor(r * 53) % 6], 0.8); Q(glass, x, 0.55, x + 0.3 + 0.25 * r, 0.85 + 0.75 * hash(r * 77), -I + 0.014); }
          for (let j = 0; j < 3; j++) bar(metal, mix(x0 + pier, x1 - pier, j / 3) + 0.12, 0.1, mix(x0 + pier, x1 - pier, (j + 1) / 3) - 0.12, 0.4, -I + 0.1, -I + 0.13);
          metal.paint(0xc9c6bb); bar(metal, door + 0.84, 0.95, door + 0.88, 1.35, -I + 0.15, -I + 0.21);
          glass.paint(0x20262a); Q(glass, door, 0.08, door + 1, 2.38, -I + 0.12); metal.paint(0x26282a); for (const x of [door, door + 0.95]) bar(metal, x, 0, x + 0.06, 2.42, -I, -I + 0.15);
          if (h > 0.45) { glass.paint([0xe8dcc0, 0xd8d3c6, 0xb9c4c8][Math.floor(h * 31) % 3]); const q = mix(x0, x1, h > 0.5 ? 0.6 : 0.24); Q(glass, q, 0.9, q + 0.9, 1.7, -I + 0.02); }   // something pale in the window
        }
        const C = [0x7c2f2b, 0x2d4a5e, 0xe3ddd0, 0x3f5a45, 0x24272a, 0xc69a3f, 0xd8d5cc][Math.floor(hash(seed + i * 3.3) * 7)];
        if (sp.arches) {                                          // photo 46: white glazed-tile arches over the shop windows
          stone.paint(sp.s); const m = (x0 + x1) / 2, r = w / 2 - pier; for (let j = 0; j < 12; j++) { const a0 = j / 12 * Math.PI, a1 = (j + 1) / 12 * Math.PI; stone.rod(P(m + r * Math.cos(a0), top2 + r * 0.55 * Math.sin(a0), 0.06), P(m + r * Math.cos(a1), top2 + r * 0.55 * Math.sin(a1), 0.06), 0.16); } bar(stone, x0, top2 - 0.12, x1, top2 + 0.1, -I, 0.08); bar(stone, x0 - 0.2, 0, x0 + 0.36, H - 1, 0, 0.1); brick.paint(sp.w); Q(brick, x0, top2, x1, G, 0);
        } else { metal.paint(sp.band || (sp.dark ? 0x26282a : C), 0.9); bar(metal, x0 + (h > 0.7 ? 0.05 : pier), top2, x1 - (h > 0.7 ? 0.05 : pier), G - 0.06, -I, 0.1);
          metal.paint(0xb9b4a6); for (const y of [top2, G - 0.11]) bar(metal, x0 + pier, y, x1 - pier, y + 0.05, 0.1, 0.13);
          if (h > 0.25 && h < 0.62 && !sp.awning && !sp.awnings) { metal.paint(0x1b1d1f); for (let j = 0; j < 3; j++) { const x = mix(x0, x1, (j + 0.5) / 3); metal.rod(P(x, G + 0.2, 0.02), P(x, G + 0.32, 0.5), 0.022); metal.rod(P(x, G + 0.32, 0.5), P(x, G + 0.16, 0.6), 0.075); } } }
        if ((sp.awning || sp.awnings || h > 0.72 && !sp.dark && !sp.plain) && !sp.arches) { metal.paint(sp.awning || sp.awnings?.[i % 2] || [0x7c2f2b, 0x1f5b3a, 0x2b3f63][Math.floor(h * 41) % 3]); const y0 = 2.45, y1 = 3.2, o = 1.15; for (const f of [0, 1]) { const q = [P(x0 + 0.2, y1, 0.1), P(x1 - 0.2, y1, 0.1), P(x1 - 0.2, y0, o), P(x0 + 0.2, y0, o)]; (f === 0) === flip ? metal.quad(...q) : metal.quad(q[3], q[2], q[1], q[0]); } Q(metal, x0 + 0.2, y0 - 0.22, x1 - 0.2, y0, o); for (const x of [x0 + 0.2, x1 - 0.2]) { const q = [P(x, y1, 0.1), P(x, y0, 0.1), P(x, y0, o)]; metal.tri(...q); metal.tri(q[0], q[2], q[1]); } metal.paint(0xe6e1d4); Q(metal, x0 + 0.2, y0 - 0.22, x1 - 0.2, y0 - 0.17, o + 0.008); }
      }
      bar(stone, X0, G - 0.06, X0 + shopL, G + 0.12, 0, 0.14);
    }
    /* windows above (and on the sides) */
    const fl = Math.max(1, sp.f), y0 = shopL ? G : 0.55, FH = shopL && fl > 1 ? (H - 0.9 - G) / (fl - 1) : (H - (sp.gable ? 0.35 : 0.9) - 0.5) / fl, first = shopL === L && front ? 1 : 0;
    if (front || L > 4) for (let f = first; f < fl; f++) {
      const y = first ? G + (f - 1) * FH : 0.5 + f * FH, wide = front ? (sp.town ? 3 : 2.9) : 4.2, m = Math.max(1, Math.floor((L - 0.8) / wide)), st = L / m;
      for (let i = 0; i < m; i++) {
        const x = (i + 0.5) * st, h = hash(seed + f * 11 + i * 5.7); if (shopL && !first && f === 0 && x > shopX - 0.5 && x < shopX + shopL + 0.5) continue; if (f === 0 && sp.shop && (!front || fl === 1)) continue; const shut = !front && h < 0.25;
        const ww = sp.town ? 0.85 : front ? (h > 0.35 ? 0.95 : 0.6) : 0.55, wh = Math.min(1.75, FH - 1.15), b0 = y + 0.95;
        if (sp.town && f === 0) { const dr = i % 2 === 0; metal.paint(dr ? 0xa9bcc6 : 0xb7c5cb); bar(metal, x - 0.5, 0.45, x + 0.5, 2.6, 0, 0.05); if (dr) { metal.paint(0x6d4030); bar(metal, x - 0.4, 0.45, x + 0.4, 2.12, 0.05, 0.08); glass.paint(0x39434a); Q(glass, x - 0.4, 2.2, x + 0.4, 2.5, 0.056); Q(glass, x - 0.24, 1.3, x + 0.24, 1.95, 0.086); metal.paint(0x17191a); bar(metal, x + 0.62, 1.95, x + 0.74, 2.25, 0, 0.14); } else { metal.paint(0xe4e2da); for (const y of [0.45, 1.5, 2.52]) bar(metal, x - 0.5, y, x + 0.5, y + 0.08, 0.05, 0.08); glass.paint(0x39434a); Q(glass, x - 0.42, 0.56, x + 0.42, 1.48, 0.056); Q(glass, x - 0.42, 1.6, x + 0.42, 2.5, 0.056); } stone.paint(sp.s); bar(stone, x - 0.75, 2.62, x + 0.75, 2.85, 0, 0.14); bar(stone, x - 0.8, 0, x + 0.8, 0.42, 0, 1.1); continue; }
        if (wh < 0.4) continue; stone.paint(sp.s);
        if (front && sp.door && f === 0 && i === (m > 2 ? Math.floor(m / 2) : 0)) {
          const y1 = sp.porch ? 0.6 : 0.3; metal.paint([0x6d4030, 0x2f3b45, 0x4b2f2a, 0xd9d6cc][Math.floor(h * 43) % 4]); bar(metal, x - 0.48, y1, x + 0.48, y1 + 2.05, 0, 0.05); glass.paint(0x39434a); Q(glass, x - 0.26, y1 + 1.1, x + 0.26, y1 + 1.85, 0.056); bar(stone, x - 0.62, y1, x - 0.48, y1 + 2.05, 0, 0.09); bar(stone, x + 0.48, y1, x + 0.62, y1 + 2.05, 0, 0.09); bar(stone, x - 0.7, y1 + 2.05, x + 0.7, y1 + 2.25, 0, 0.12);
          if (!sp.porch) { bar(stone, x - 0.8, 0, x + 0.8, 0.3, 0, 0.9); bar(stone, x - 0.8, 0, x + 0.8, 0.15, 0.9, 1.25); if (fl > 1) { metal.paint(0x3b3f41); bar(metal, x - 0.9, 2.75, x + 0.9, 2.85, 0, 0.9); } }
          else { const p0 = Math.max(0.15, x - 2.6), p1 = Math.min(L - 0.15, x + 2.6); stone.paint(0xbdb6a6); bar(stone, p0, 0, p1, 0.6, 0, 1.9); for (let k = 0; k < 3; k++) bar(stone, x - 0.6, 0, x + 0.6, 0.45 - k * 0.15, 1.9 + k * 0.3, 2.2 + k * 0.3); metal.paint(0xe6e3d8); for (const c of [p0 + 0.1, p1 - 0.1]) metal.rod(P(c, 0.6, 1.78), P(c, 2.9, 1.78), 0.09); for (const [c0, c1] of [[p0 + 0.1, x - 0.6], [x + 0.6, p1 - 0.1]]) if (c1 > c0) { bar(metal, c0, 1.4, c1, 1.47, 1.74, 1.82); for (let c = c0 + 0.14; c < c1; c += 0.16) bar(metal, c, 0.6, c + 0.04, 1.4, 1.76, 1.8); } bar(metal, p0 - 0.1, 2.9, p1 + 0.1, 3.08, 0, 2.0); roof.paint(0x5b5550); { const q = [P(p0 - 0.2, 3.5, 0), P(p1 + 0.2, 3.5, 0), P(p1 + 0.2, 3.08, 2.15), P(p0 - 0.2, 3.08, 2.15)]; roof.quad(...q); roof.quad(q[3], q[2], q[1], q[0]); } }
          continue;
        }
        if (shut && sp.frame) continue; if (shut) { brick.paint(sp.w, 0.84); Q(brick, x - ww, b0, x + ww, b0 + wh, 0.012); bar(stone, x - ww - 0.1, b0 - 0.13, x + ww + 0.1, b0, 0, 0.07); continue; }      // bricked up
        const R = 0.17, xa = x - ww - 0.07, xb = x + ww + 0.07, ya = b0 - 0.07, yb = b0 + wh + 0.07; holes.push([xa, ya, xb, yb]); brick.paint(sp.w, 0.9);
        bar(brick, xa - 0.03, ya, xa, yb, -R - 0.06, -0.002); bar(brick, xb, ya, xb + 0.03, yb, -R - 0.06, -0.002); bar(brick, xa, yb, xb, yb + 0.03, -R - 0.06, -0.002);
        metal.paint((sp.frame ? 1 : h) > 0.5 ? 0xded9cc : 0x3a3230); bar(metal, xa, ya, xb, yb, -R - 0.05, -R); for (const [a0, a1] of ww > 0.8 ? [[xa, xa + 0.06], [x - 0.05, x + 0.05], [xb - 0.06, xb]] : [[xa, xa + 0.06], [xb - 0.06, xb]]) bar(metal, a0, ya, a1, yb, -R, -R + 0.06); bar(metal, xa, b0 + wh / 2 - 0.035, xb, b0 + wh / 2 + 0.035, -R, -R + 0.05); glass.paint(shade[Math.floor(h * 23) % 4]);
        for (const [a0, a1] of ww > 0.8 ? [[-ww, -0.04], [0.04, ww]] : [[-ww, ww]]) { Q(glass, x + a0, b0, x + a1, b0 + wh / 2 - 0.03, -R + 0.008); Q(glass, x + a0, b0 + wh / 2 + 0.03, x + a1, b0 + wh, -R + 0.016); }
        if (hash(h * 91) > 0.55) { glass.paint(0xd9d3c2); Q(glass, x - ww + 0.05, b0 + wh * (0.35 + 0.35 * hash(h * 47)), x + ww - 0.05, b0 + wh, -R + 0.026); }   // blinds
        else if (hash(h * 63) > 0.6) { glass.paint(0xb9b1a2); for (const e of [-1, 1]) Q(glass, Math.min(x + e * ww * 0.96, x + e * ww * 0.62), b0 + 0.02, Math.max(x + e * ww * 0.96, x + e * ww * 0.62), b0 + wh, -R + 0.026); }   // curtains
        if (hash(h * 131) > 0.86 && sp.f > 1) { metal.paint(0xc8c9c4); bar(metal, x - ww + 0.12, b0, x - ww + 0.72, b0 + 0.4, -R, 0.26); metal.paint(0x7d8182); for (let j = 0; j < 4; j++) bar(metal, x - ww + 0.17, b0 + 0.06 + j * 0.08, x - ww + 0.67, b0 + 0.09 + j * 0.08, 0.26, 0.27); }   // an air conditioner
        stone.paint(sp.s); bar(stone, x - ww - 0.18, b0 - 0.2, x + ww + 0.18, b0 - 0.07, -R, 0.12); bar(stone, x - ww - 0.18, b0 + wh + 0.07, x + ww + 0.18, b0 + wh + 0.27, 0, 0.07); if (front && old) bar(stone, x - 0.12, b0 + wh + 0.05, x + 0.12, b0 + wh + 0.33, 0, 0.11);
      }
      if (front && old && L > 9) { brick.paint(sp.w); for (let i = 2; i < m - 1; i += 3) bar(brick, i * st - 0.2, y + (first && f === first ? 0.12 : 0), i * st + 0.2, Math.min(y + FH, H - 0.95), 0, 0.07); }
      if (front && f > first) { stone.paint(sp.s); bar(stone, 0, y + 0.35, L, y + 0.47, 0, 0.05); }
    }
    if (!front && L > 7) {                                        // side walls: shallow piers, a downspout, a back door
      brick.paint(sp.w, 0.95); const k = Math.round(L / 6); for (let i = 1; i < k; i++) { const x = i * L / k; if (!sp.frame && !holes.some((o) => x > o[0] - 0.3 && x < o[2] + 0.3)) bar(brick, x - 0.24, 0, x + 0.24, H - 0.42, 0, 0.13); }
      if (!sp.gable) bar(brick, 0, H - 0.42, L, H - 0.2, 0, 0.13); stone.paint(0xa59f92); bar(stone, 0, 0, L, 0.4, 0, 0.05);
      if (sp.shop || sp.inst) for (let i = 0; i < k; i++) { const x = (i + 0.5) * L / k, q = hash(seed * 2.3 + i); if (q < 0.45 || L * 0.8 - 1.4 < x && x < L * 0.8 + 1.4) continue; metal.paint(0x3a3f41); bar(metal, x - 0.75, 2.2, x + 0.75, 2.85, 0, 0.03); glass.paint(0x7d8b8c); for (let c = 0; c < 5; c++) Q(glass, x - 0.7 + c * 0.28, 2.25, x - 0.45 + c * 0.28, 2.8, 0.036); stone.paint(sp.s); bar(stone, x - 0.85, 2.05, x + 0.85, 2.2, 0, 0.1); }
      metal.paint(0x77706a); metal.rod(P(L * 0.93, 0.1, 0.09), P(L * 0.93, H - 0.3, 0.09), 0.055); bar(metal, L * 0.93 - 0.16, H - 0.42, L * 0.93 + 0.16, H - 0.14, 0, 0.2);
      if (hash(seed * 1.7) > 0.4 && sp.f < 4) { const x = L * 0.8; metal.paint(0x4b4f50); if (!holes.some((o) => o[1] < 2.3 && x + 0.6 > o[0] && x - 0.6 < o[2])) { bar(metal, x - 0.5, 0, x + 0.5, 2.15, 0, 0.05); stone.paint(sp.s); bar(stone, x - 0.65, 2.15, x + 0.65, 2.35, 0, 0.07); } }
    }
    { brick.paint(sp.w); const ys = [...new Set([0, H, ...holes.flatMap((o) => [o[1], o[3]])])].filter((y) => y >= 0 && y <= H).sort((p, q) => p - q);      // the wall itself, round its openings
      for (let j = 0; j + 1 < ys.length; j++) { const lo = ys[j], hi = ys[j + 1]; if (hi - lo < 1e-4) continue; let x = 0; for (const o of holes.filter((o) => o[1] < hi - 1e-5 && o[3] > lo + 1e-5).sort((p, q) => p[0] - q[0])) { if (o[0] > x + 1e-4) Q(brick, x, lo, o[0], hi); x = Math.max(x, o[2]); } if (x < L - 1e-4) Q(brick, x, lo, L, hi); } }
    if (sp.town && front) { metal.paint(0xa8662f); for (const x of [L - 1.9]) bar(metal, x - 1.8, 3.4, x + 1.8, H - 0.2, 0, 1.0); glass.paint(0x39434a); for (const y of [4.3, 7.3]) for (const x of [L - 2.7, L - 1.1]) { metal.paint(0xded9cc); bar(metal, x - 0.62, y - 0.07, x + 0.62, y + 1.77, 1.0, 1.03); glass.paint(0x39434a); Q(glass, x - 0.55, y, x + 0.55, y + 0.82, 1.036); Q(glass, x - 0.55, y + 0.88, x + 0.55, y + 1.7, 1.036); }
      metal.paint(0x7f4a22); for (const y of [3.4, 6.55, H - 0.4]) bar(metal, L - 3.75, y, L - 0.05, y + 0.2, 0, 1.07); for (const x of [L - 3.7, L - 1.98, L - 0.24]) bar(metal, x, 3.4, x + 0.14, H - 0.2, 1.0, 1.05); }
  };
  const smoothstep = (x) => { x = Math.min(Math.max(x, 0), 1); return x * x * (3 - 2 * x); };

  /* ---- the buildings ---- */
  const list = only ? only.map((b) => ({ ...b })) : D.buildings.filter(stretchTakes).map((b) => ({ ...b, q: pairs(b.p) }));
  // photo 35, and the 2025 aerial: a one-storey white store with a red band (seen) on the south side that OpenStreetMap doesn't have
  if (!only) { const c = (d, s) => { const p = SB.at(d, s); return [p[0], p[2]]; }; list.push({ id: 35, q: [c(3194, 17), c(3232, 17), c(3232, 40), c(3194, 40)], sp: { h: 5.2, f: 1, w: 0xe4dfd3, s: 0xb23a2e, top: "plain", shop: 1, dark: 1, band: 0xb23a2e } }); }
  const upQuad = (m, ...v) => { const [A, C, E] = v; (C[2] - A[2]) * (E[0] - A[0]) - (C[0] - A[0]) * (E[2] - A[2]) > 0 ? m.quad(...v) : m.quad(...v.reverse()); };
  const tiles = (r, y, rise = 1.7, over = 0.7) => {               // a hipped roof of clay tile over the box r, with its ribs
    const [d0, d1, s0, s1] = [r[0] - over, r[1] + over, Math.min(r[2], r[3]) - over, Math.max(r[2], r[3]) + over], w = Math.min(d1 - d0, s1 - s0) / 2, m = (s0 + s1) / 2, c = (d0 + d1) / 2, a = Math.min(d0 + w, c), b = Math.max(d1 - w, c), p0 = Math.min(s0 + w, m), p1 = Math.max(s1 - w, m), P = (d, s, h) => SB.at(d, s, h);
    roof.paint(TILE); upQuad(roof, P(d0, s1, y), P(d1, s1, y), P(b, p1, y + rise), P(a, p1, y + rise)); upQuad(roof, P(d0, s0, y), P(d1, s0, y), P(b, p0, y + rise), P(a, p0, y + rise)); roof.paint(TILE, 0.88); upQuad(roof, P(d0, s0, y), P(d0, s1, y), P(a, p1, y + rise), P(a, p0, y + rise)); upQuad(roof, P(d1, s0, y), P(d1, s1, y), P(b, p1, y + rise), P(b, p0, y + rise));
    roof.paint(0x6d3826); for (let d = d0 + 0.2; d < d1; d += 0.42) { const k = Math.min(1, (d - d0) / (a - d0 || 1), (d1 - d) / (d1 - b || 1)); for (const [e, i] of [[s0, p0], [s1, p1]]) roof.rod(P(d, e, y + 0.03), P(d, mix(e, i, k), y + rise * k + 0.03), 0.05); }
    stone.paint(0xcfc5ae); for (const s of [s0, s1]) { const v = SB.at(c, s, y - 0.14), t = SB.dir(c); stone.box(v[0], v[1], v[2], (d1 - d0) / 2, 0.12, 0.06, t[0], t[2], true); }
  };
  for (const b of [...list]) {
    const sp = only ? null : SPEC[b.id]; if (!sp?.parts) continue; const sg = SB.near(...b.q[0]).side < 0 ? -1 : 1; list.splice(list.indexOf(b), 1);
    sp.parts.forEach(([d0, d1, s0, s1, o, cut], i) => {
      const at = (d, s) => { const p = SB.at(d, s * sg); return [p[0], p[2]]; }, c = 2.5, q = [at(d0, s0), ...(cut ? [at(d1 - c, s0), at(d1, s0 + c)] : [at(d1, s0)]), at(d1, s1), at(d0, s1)], z = { ...sp, ...o }; list.push({ ...b, id: b.id + i * 13, q, sp: z });
      if (z.top === "tile") tiles([d0, d1, s0 * sg, s1 * sg], z.h, z.f > 1 ? 2.1 : 1.6);
    });
  }
  { const t = list.find((b) => b.id === 211317717); if (t) for (const [d, s] of [[3046.2, -20.2]]) {      // the turret at Clyde: a bay under a small tiled roof
      const r = 2.5, y0 = 3.9, y1 = 9.6, k = 8, R_ = (i, y, q = r) => SB.at(d + q * Math.cos(i / k * 6.2832 + 0.39), s + q * Math.sin(i / k * 6.2832 + 0.39), y), c = SB.at(d, s, y1 + 2.6);
      for (let i = 0; i < k; i++) { const f = (m, a, b, lo, hi, q) => { const v = [R_(a, lo, q), R_(b, lo, q), R_(b, hi, q), R_(a, hi, q)], n = [(v[1][2] - v[0][2]), -(v[1][0] - v[0][0])], o = [v[0][0] - c[0], v[0][2] - c[2]]; n[0] * o[0] + n[1] * o[1] < 0 ? m.quad(...v) : m.quad(...v.reverse()); }; brick.paint(BUFF); f(brick, i, i + 1, y0, y1); glass.paint(0x39434a); f(glass, i + 0.2, i + 0.8, 5.3, 7.4, r + 0.03); stone.paint(0xd8cfba); f(stone, i, i + 1, y1 - 0.5, y1 - 0.2, r + 0.08); f(stone, i, i + 1, y0, y0 + 0.35, r + 0.08); roof.paint(TILE, i % 2 ? 0.9 : 1); const A = R_(i, y1, r + 0.5), C = R_(i + 1, y1, r + 0.5); ((C[0] - A[0]) * (c[2] - A[2]) - (C[2] - A[2]) * (c[0] - A[0])) < 0 ? roof.tri(A, C, c) : roof.tri(A, c, C); }
    } }
  for (const b of list) {
    const h0 = hash(b.id % 9973), sp = b.sp || !only && SPEC[b.id] || ((only || b.p) && recorded(b)) || { h: Math.max(b.h, 4), f: Math.max(1, Math.round((b.h - 1.2) / 3.3)), w: [BROWN, RED, BUFF, DARK][Math.floor(h0 * 4)], s: STONE, top: "plain", shop: 0 };
    const q = b.q, n = q.length, area = q.reduce((a, p, i) => { const r = q[(i + 1) % n]; return a + p[0] * r[1] - r[0] * p[1]; }, 0), sg = area > 0 ? 1 : -1;
    const near = Math.min(...q.map(([x, z]) => Math.abs(SB.near(x, z).side))); brick = sp.frame ? siding : brickB;
    if (sp.gable) {                                               // a pitched roof along the longer way of the outline; the LiDAR height is about its middle
      const e = q.map((p, i) => { const r = q[(i + 1) % n]; return [r[0] - p[0], r[1] - p[1]]; }).sort((a, c) => Math.hypot(...c) - Math.hypot(...a))[0], l = Math.hypot(...e), u = [e[0] / l, e[1] / l], A = q.map((p) => p[0] * u[0] + p[1] * u[1]), C = q.map((p) => p[1] * u[0] - p[0] * u[1]);
      let [a0, a1, c0, c1] = [Math.min(...A), Math.max(...A), Math.min(...C), Math.max(...C)], fit = Math.abs(area / 2) / ((a1 - a0) * (c1 - c0)), turn = c1 - c0 > a1 - a0; const wd = Math.min(a1 - a0, c1 - c0);
      if (fit < 0.72 || wd > 13) { sp.gable = 0; sp.top = "plain"; } else {
        const rise = Math.min(3.4, wd * ((b.rec || ALONG[b.id])?.[1] > 1945 ? 0.2 : 0.38)), G = (a, c, y) => { const [i, j] = turn ? [c, a] : [a, c]; return [i * u[0] - j * u[1], y, i * u[1] + j * u[0]]; }; if (turn) [a0, a1, c0, c1] = [c0, c1, a0, a1]; sp.h = Math.max(b.h - rise / 2, 2.9 * sp.f); const y = sp.h, m = (c0 + c1) / 2, o = 0.35, k = rise / ((c1 - c0) / 2);
        roof.paint([0x5b5550, 0x6e6259, 0x4c4a4b, 0x74685a][Math.floor(h0 * 37) % 4]); for (const s of [-1, 1]) { const c = s < 0 ? c0 : c1; const v = [G(a0 - o, c + s * o, y - o * k + 0.05), G(a1 + o, c + s * o, y - o * k + 0.05), G(a1 + o, m, y + rise + 0.05), G(a0 - o, m, y + rise + 0.05)]; roof.quad(...v); roof.quad(v[3], v[2], v[1], v[0]); }
        brick.paint(sp.w); for (const a of [a0, a1]) { const t = [G(a, c0, y), G(a, c1, y), G(a, m, y + rise)]; brick.tri(...t); brick.tri(t[0], t[2], t[1]); const s = a === a0 ? -1 : 1; metal.paint(0xe6e3d8); for (const c of [c0, c1]) metal.rod(G(a + s * 0.3, c + Math.sign(c - m) * o, y - o * k), G(a + s * 0.3, m, y + rise), 0.08); if (rise > 1.7) { const g0 = G(a + s * 0.03, m, y + rise * 0.36); metal.box(g0[0], g0[1], g0[2], turn ? 0.05 : 0.05, 0.5, 0.42, turn ? -u[1] : u[0], turn ? u[0] : u[1]); const g1 = G(a + s * 0.06, m, y + rise * 0.36); glass.paint(0x39434a); glass.box(g1[0], g1[1], g1[2], 0.05, 0.42, 0.34, turn ? -u[1] : u[0], turn ? u[0] : u[1]); } }
        const ch = G(mix(a0, a1, 0.6 + 0.2 * h0), m + (c1 - c0) * 0.14, y + rise * 0.9); brickB.paint(RED, 0.85); brickB.box(ch[0], ch[1], ch[2], 0.35, 0.95, 0.35); }
    }
    q.forEach((a, i) => {
      const c = q[(i + 1) % n], L = Math.hypot(c[0] - a[0], c[1] - a[1]); if (L < 0.05) return; const out = [(c[1] - a[1]) / L * sg, -(c[0] - a[0]) / L * sg], m = SB.near((a[0] + c[0]) / 2, (a[1] + c[1]) / 2), t = SB.dir(m.d), toward = (-t[2] * out[0] + t[0] * out[1]) * -Math.sign(m.side);
      const front = sp.round && L > 2.5 && Math.abs(out[1]) < 0.9 || !sp.back && toward > 0.68 && (Math.abs(m.side) < near + (b.id === 132058356 ? 130 : 6)) && L > 3; wall(a, c, out, sp, front ? "front" : "side", (b.id % 997) + i * 3.7);
    });
    if (sp.gable) continue; roof.paint(b.roof ?? [0xd4d2cb, 0xc4c1b9, 0x6a6865, 0xe0ded8][Math.floor(h0 * 23) % 4]);
    const y = sp.h - 0.75; for (const T of THREE.ShapeUtils.triangulateShape(q.map(([x, z]) => new THREE.Vector2(x, z)), [])) { const [A, C, E] = T.map((k) => [q[k][0], y, q[k][1]]); ((C[0] - A[0]) * (E[2] - A[2]) - (C[2] - A[2]) * (E[0] - A[0])) < 0 ? roof.tri(A, C, E, [0, 1, 0]) : roof.tri(A, E, C, [0, 1, 0]); }
    const cx = q.reduce((s, p) => s + p[0], 0) / n, cz = q.reduce((s, p) => s + p[1], 0) / n; metal.paint(0xa9adaf); for (let i = 0; i < Math.min(4, Math.abs(area) / 500); i++) metal.box(cx + (hash(h0 + i) - 0.5) * 9, y + 0.6, cz + (hash(h0 * 3 + i) - 0.5) * 9, 1.1, 0.6, 0.8);
    { const w = Math.min(7, Math.sqrt(Math.abs(area)) / 2 - 2); if (w > 1.5) { for (let i = 0; i < 3; i++) { const x = cx + (hash(h0 * 7 + i) - 0.5) * 2 * w, z = cz + (hash(h0 * 9 + i) - 0.5) * 2 * w; metal.rod([x, y, z], [x, y + 0.9, z], 0.11); metal.rod([x, y + 0.9, z], [x, y + 1.02, z], 0.2); }      // vents, a chimney, a stair head
      const x = cx + (h0 > 0.5 ? w : -w) * 0.8, z = cz + (hash(h0 * 5) - 0.5) * w; if (sp.top !== "tile") { brick.paint(sp.w, 0.85); brick.box(x, y + 1, z, 0.45, 1, 0.45); stone.paint(sp.s); stone.box(x, y + 2.05, z, 0.55, 0.07, 0.55); } if (sp.f > 1 && !sp.parts) { brick.paint(sp.w, 0.9); brick.box(cx - w * 0.4, y + 1.3, cz + w * 0.5, 1.3, 1.3, 1.7); stone.paint(sp.s); stone.box(cx - w * 0.4, y + 2.65, cz + w * 0.5, 1.4, 0.06, 1.8); } } }
  }

  const put = (m, mat, cast = true) => { for (const x of m.meshes(mat)) { x.castShadow = cast; x.receiveShadow = true; scene.add(x); } };
  const over = (k, m) => { m.polygonOffset = true; m.polygonOffsetFactor = m.polygonOffsetUnits = -k; return m; };   // (trim before brick, glass before trim, fittings before both: they share planes, and would flicker)
  const walls = () => { put(brickB, wallMat()); put(siding, wallMat(true)); put(stone, over(1, lit({ roughness: 0.9 }, "concrete"))); put(glass, over(2, lit({ roughness: 0.12, metalness: 0.25 }))); put(metal, over(3, lit({ roughness: 0.6 }))); put(roof, over(-1, lit({}, "concrete"))); };
  if (only) { walls(); return; }

  /* ---- the street: sidewalks to the fronts, a brick strip by the curb, brick crosswalks, lamps, trees, people ---- */
  const N = (d) => gap(d).side - 2.75, roadN = 10.6, roadS = 10.4;   // the curbs by the ballast, and each roadway's width (2025 aerial)
  const A0 = 2838, A1 = 3738;
  for (let d = A0; d < A1; d += 4) {
    const e = d + 4, q = (m, s0, s1, r0, r1, y) => m.quad(SB.at(d, s1, y), SB.at(e, r1, y), SB.at(e, r0, y), SB.at(d, s0, y)), up = -0.2;
    if (onX(d + 2, 3)) continue; const a = N(d) - roadN, b = N(e) - roadN;
    tar.paint(0x77777a, 0.97 + 0.06 * hash(d * 1.9)); q(tar, a, N(d), b, N(e), -0.122); if (d < 3560) q(tar, 2.75, 2.75 + roadS, 2.75, 2.75 + roadS, -0.122);   // the whole roadway, its parking lane too
    tar.paint(0x5a5a5c); if (hash(d * 4.7) < 0.35) { const o = -1.5 - 7 * hash(d * 2.2); q(tar, N(d) + o, N(d) + o + 0.07, N(e) + o + 0.5, N(e) + o + 0.57, -0.115); }   // (a tarred crack)
    if (d < 3640) { pave.paint(0xc2bdb1, 0.96 + 0.08 * hash(d)); const wide = d > 3398 && d < 3620 ? 3.2 : 5.4; q(pave, a - wide, a, b - wide, b, up + 0.15); pave.paint(0x8d5e4d); q(pave, a - 1.1, a - 0.2, b - 1.1, b - 0.2, up + 0.162); stone.paint(0xbdb8ac); const c = SB.at(d + 2, (a + b) / 2 - 0.08, up + 0.08), t = SB.dir(d + 2); stone.box(c[0], c[1], c[2], 2.02, 0.09, 0.09, t[0], t[2]); }
    const s = 2.75 + roadS; if (d < 3560) { pave.paint(0xc2bdb1, 0.96 + 0.08 * hash(d + 1)); q(pave, s, s + 4.6, s, s + 4.6, up + 0.15); pave.paint(0x8d5e4d); q(pave, s + 0.2, s + 1.1, s + 0.2, s + 1.1, up + 0.162); stone.paint(0xbdb8ac); const c = SB.at(d + 2, s + 0.08, up + 0.08), t = SB.dir(d + 2); stone.box(c[0], c[1], c[2], 2.02, 0.09, 0.09, t[0], t[2]); }
  }
  for (const x of D.crossings) if (x > A0 - 10 && x < 3640) for (const s of [-1, 1]) {
    const c = x + s * 9.3; for (const [l, r] of [[N(c) - roadN, N(c)], [2.75, 2.75 + roadS]]) { pave.paint(0x8d5e4d); pave.quad(SB.at(c - 1.4, r, -0.1), SB.at(c + 1.4, r, -0.1), SB.at(c + 1.4, l, -0.1), SB.at(c - 1.4, l, -0.1)); pave.paint(0xe9e7e0); for (const k of [-1.55, 1.4]) pave.quad(SB.at(c + k, r, -0.092), SB.at(c + k + 0.15, r, -0.092), SB.at(c + k + 0.15, l, -0.092), SB.at(c + k, l, -0.092)); }
  }
  const spots = [], people = [], fence = (d0, d1, s, h, step, iron) => {      // iron pickets, or a chain-link fence's posts and rails
    for (let d = d0; d < d1; d += 3) { const e = Math.min(d + 3, d1); if (onX(d + 1.5, 2)) continue; metal.paint(iron ? 0x15171a : 0x8d9294); for (const y of iron ? [0.15, h - 0.2] : [h]) metal.rod(SB.at(d, s, y), SB.at(e, s, y), 0.022); metal.rod(SB.at(d, s, -0.1), SB.at(d, s, h + (iron ? 0.12 : 0)), iron ? 0.045 : 0.03); if (iron) for (let k = d + step; k < e; k += step) metal.rod(SB.at(k, s, 0), SB.at(k, s, h), 0.011); }
  };
  fence(3403, 3496, -20.6, 1.35, 0.16, true); fence(3518, 3618, -21.4, 1.35, 0.2, true); fence(3248, 3322, -21.6, 1.2, 3, false);      // the townhouses' and flats' lawns; the empty lot at Paxton
  for (let d = 3252; d < 3322; d += 8.5) { const p = SB.at(d + 3 * hash(d), -25 - 16 * hash(d * 1.7)); spots.push({ x: p[0], z: p[2], h: 6.5 + 3 * hash(d * 2.1), r: 2.6 + hash(d * 5.3), c: hash(d * 3.3) }); }
  for (const x of D.crossings) if (x > A0 - 10 && x < 3660) { const d = x + 8, w = -gap(d).side; if (w > 4.9) { const p = SB.at(d, -w / 2), t = SB.dir(d); metal.paint(0xa6abac); metal.box(p[0], 0.75, p[2], 0.7, 0.9, 0.34, t[0], t[2]); } }
  for (let d = A0 + 8, i = 0; d < A1 - 60; d += 27, i++) for (const side of [-1, 1]) {
    if (onX(d, 4) || side > 0 && d > 3550) continue; const s = side < 0 ? N(d) - roadN - 0.65 : 2.75 + roadS + 0.65, p = SB.at(d, s), t = SB.dir(d), P = (o, y, a = 0) => { const v = SB.at(d + a, s + side * -o); return [v[0], y, v[2]]; };
    // photo 38: a black post with a scrolled arm and a drop lamp over the street
    metal.paint(0x17191a); metal.rod(P(0, 0), P(0, 1.2), 0.16); metal.rod(P(0, 1.2), P(0, 8.6), 0.085); metal.rod(P(0, 8.1), P(1.9, 8.3), 0.05); metal.rod(P(0, 7.3), P(1.2, 8.15), 0.03); metal.rod(P(0, 8.6), P(0, 9.2), 0.05); metal.rod(P(1.9, 8.3), P(1.9, 7.95), 0.12); glass.paint(0xf4efdf); glass.rod(P(1.9, 7.95), P(1.9, 7.5), 0.17);
    metal.paint(0x17191a); metal.rod(P(0, 4.2), P(-1.1, 4.25), 0.035); glass.paint(0xf4efdf); glass.rod(P(-1.1, 4.1), P(-1.1, 3.75), 0.13);
    metal.paint(0x8f2f2a); { const v = P(-0.42, 6.1); metal.box(v[0], v[1], v[2], 0.02, 0.85, 0.3, t[0], t[2], true); metal.paint(0x17191a); for (const y of [5.22, 6.98]) metal.rod(P(0, y), P(-0.76, y), 0.025); }   // its banner, left plain
    for (const e of [-1, 1]) { const v = SB.at(d + e * 0.42, s); metal.paint(0x4d6b35); metal.box(v[0], 3.55, v[2], 0.24, 0.16, 0.24, t[0], t[2], true); metal.paint([0xc4577f, 0xd9b23c][i % 2]); metal.box(v[0], 3.76, v[2], 0.17, 0.07, 0.17, t[0], t[2]); }
    if (!onX(d + 13.5, 5)) {                                      // a low lamp with a pale globe by the walk; a bench, a bin or a hydrant here and there
      const w = s + side * 0.25, Z = (y, a = 0, o = 0) => SB.at(d + 13.5 + a, w + side * o, y), h = hash(d * 7.1 + side); metal.paint(0x17191a); metal.rod(Z(-0.05), Z(0.5), 0.12); metal.rod(Z(0.5), Z(3.35), 0.055); metal.rod(Z(3.35), Z(3.5), 0.14); glass.paint(0xf4efdf); glass.rod(Z(3.5), Z(3.95), 0.19); metal.paint(0x17191a); metal.rod(Z(3.95), Z(4.2), 0.07);
      metal.paint(0x1d2021); if (h < 0.4) { const v = Z(0.4, 2.6, 0.55), k = Z(0.68, 2.6, 0.28); metal.box(v[0], v[1], v[2], 0.85, 0.035, 0.24, t[0], t[2], true); metal.box(k[0], k[1], k[2], 0.85, 0.2, 0.03, t[0], t[2]); for (const e of [-0.75, 0.75]) metal.rod(Z(-0.05, 2.6 + e, 0.5), Z(0.4, 2.6 + e, 0.5), 0.05); }
      if (h > 0.3 && h < 0.75) { const v = Z(0.42, 4.6, 0.1); metal.box(v[0], v[1], v[2], 0.27, 0.46, 0.27, t[0], t[2]); } if (h > 0.8) { metal.paint(0xb4442f); metal.rod(Z(-0.05, -2.5), Z(0.62, -2.5), 0.12); metal.rod(Z(0.42, -2.72), Z(0.42, -2.28), 0.07); }
    }
    for (const a of [9, 18]) if (!onX(d + a, 5) && hash(d * 1.3 + a * side) < 0.75) { const v = SB.at(d + a, s); spots.push({ x: v[0], z: v[2], h: 5.4 + 1.8 * hash(d + a), r: 1.7 + 0.5 * hash(d * 2 + a), c: hash(d * 3 + a + side) }); metal.paint(0x4a4034); metal.box(v[0], 0.04, v[2], 0.7, 0.05, 0.7, t[0], t[2]); }
  }
  for (const m of S.leafyTrees(spots)) { m.castShadow = true; m.frustumCulled = false; scene.add(m); }
  const K = peopleKit({ THREE, fine: true }), KIND = ["commuter", "student", "nurse", "trades", "elder", "dress", "commuter", "student"];
  for (let i = 0; i < 64; i++) {
    const d = A0 + 6 + hash(i * 3.7) * (A1 - A0 - 180), side = hash(i * 9.1) < 0.68 ? -1 : 1; if (side > 0 && d > 3540) continue;
    const s = side < 0 ? N(d) - roadN - (d > 3390 && d < 3625 ? 1.3 + 0.6 * hash(i * 5.5) : 1.7 + 2.3 * hash(i * 5.5)) : 2.75 + roadS + 1.6 + 1.3 * hash(i * 5.5), p = SB.at(d, s), t = SB.dir(d), g = K.person(KIND[i % 8], 100 + i), w = hash(i * 2.9) < 0.5 ? 1 : -1;
    if ([3364.3, 3464.3, 3520.1].some((v) => Math.abs(v - d) < 0.4)) continue;                     // (they would stand in a planter or each other: lint.html)
    g.position.set(p[0], onX(A0 + 4 * Math.floor((d - A0) / 4) + 2, 3) ? 0.01 : 0.15, p[2]); g.rotation.y = Math.atan2(t[0] * w, t[2] * w) + (hash(i * 8.3) - 0.5) * 0.7; people.push(g);
  }
  const crowd = K.bake(people); crowd.userData.people = people.map((g) => g.position.toArray());   // (for lint.html)
  crowd.castShadow = true; scene.add(crowd);

  walls(); put(pave, lit({}, "concrete"), false); put(tar, lit({}, "asphalt"), false);
}
