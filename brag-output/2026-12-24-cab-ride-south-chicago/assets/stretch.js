/*
 * The test stretch: 71st St from Jeffery to Yates (d = 2740 to 3800 along the southbound track), in full detail: brick
 * and terra-cotta fronts with shop windows, parapets and roofs with parapets, black street lamps, brick crosswalks, trees and people.
 *
 * Matched to Steven's photos of October 2014 (his library, not in the repo) by their GPS: the ones with `photo` below. The
 * rest have their real outline and a front of the local kind, assumed. Shop signs are blank boards: none are invented.
 */
import { peopleKit } from "../model-library/_lib/people.js";

const D0 = 2735, D1 = 3802, REACH = 47;
const BROWN = 0x6a4636, RED = 0x8a4b3a, DARK = 0x55392f, BUFF = 0xc9ad7c, CREAM = 0xddd0b2, TAN = 0xcdbf9f, STONE = 0xc9c1ae, GREY = 0xa9a69c;
// by OpenStreetMap way: h height (m), f storeys, w wall, s trim, top parapet, shop ground floor
const SPEC = {
  211317565: { h: 8.2, f: 2, w: CREAM, s: 0xe9e0c9, top: "baroque", shop: 1, photo: 20 },
  211317622: { h: 5.4, f: 1, w: TAN, s: STONE, top: "plain", shop: 1 },
  211317630: { h: 8.6, f: 2, w: RED, s: STONE, top: "step", shop: 1 },
  211317647: { h: 5.2, f: 1, w: BUFF, s: STONE, top: "step", shop: 1 },
  211317674: { h: 8.4, f: 2, w: BROWN, s: STONE, top: "plain", shop: 1 },
  211317683: { h: 5.2, f: 1, w: 0xb09a78, s: STONE, top: "plain", shop: 1 },
  211317717: { h: 8.5, f: 2, w: RED, s: 0xd8cfba, top: "gable", shop: 1 },
  211317729: { h: 6.0, f: 1, w: GREY, s: 0xbdbab0, top: "pediment", shop: 1, photo: 31 },
  211317740: { h: 8.6, f: 2, w: DARK, s: 0xbfb29b, top: "crenel", shop: 1, photo: 32 },
  211317752: { h: 8.5, f: 2, w: BROWN, s: STONE, top: "step", shop: 1 },
  211317756: { h: 8.5, f: 2, w: BUFF, s: STONE, top: "gable", shop: 1 },
  211317763: { h: 8.2, f: 2, w: RED, s: STONE, top: "plain", shop: 1 },
  211317808: { h: 5.4, f: 1, w: BROWN, s: STONE, top: "step", shop: 1 },
  211317811: { h: 5.6, f: 1, w: TAN, s: STONE, top: "plain", shop: 1 },
  211317851: { h: 8.4, f: 2, w: RED, s: STONE, top: "step", shop: 1 },
  293131099: { h: 10.6, f: 3, w: BROWN, s: 0xd6ccb8, top: "arch", town: 1, photo: 45 },
  211317886: { h: 10.2, f: 3, w: 0xa5806a, s: 0xd2c6b0, top: "hip", flats: 1 },
  211318724: { h: 8.6, f: 2, w: 0x8e4f3d, s: STONE, top: "step", shop: 0 },
  293131176: { h: 8.6, f: 2, w: BUFF, s: STONE, top: "plain", shop: 0 },
  211318802: { h: 8.6, f: 2, w: 0x8c4437, s: 0xd9ceb8, top: "crenel", shop: 1 },
  211317562: { h: 6.0, f: 1, w: TAN, s: GREY, top: "plain", shop: 1 },
  211317626: { h: 6.6, f: 1, w: 0xc7b795, s: 0x9a8f78, top: "plain", shop: 1 },
  132058356: { h: 6.8, f: 1, w: 0xb4b5b0, s: 0x8f9a98, top: "plain", shop: 1, awning: 0x2e6f6a, photo: 26 },
  211317744: { h: 5.8, f: 1, w: BROWN, s: STONE, top: "step", shop: 1 },
  211318753: { h: 14.4, f: 4, w: BUFF, s: STONE, top: "step", flats: 1 },
  211320678: { h: 5.0, f: 1, w: RED, s: STONE, top: "plain", shop: 1 },
  211317804: { h: 5.4, f: 1, w: BUFF, s: STONE, top: "gable", shop: 1 },
  211317836: { h: 11.1, f: 3, w: 0xd2bb8a, s: 0xe0d6bf, top: "crenel", shop: 0.35, awning: 0x1f5b3a, photo: 41 },
  211317843: { h: 8.6, f: 2, w: DARK, s: STONE, top: "step", shop: 1 },
  211317859: { h: 5.8, f: 1, w: 0xc8b27f, s: 0xeee8d8, top: "plain", shop: 1, arches: 1, photo: 46 },
  211317864: { h: 6.0, f: 1, w: RED, s: STONE, top: "plain", shop: 1 },
  211317881: { h: 8.4, f: 2, w: BROWN, s: STONE, top: "gable", shop: 1 },
  211317891: { h: 8.6, f: 2, w: RED, s: STONE, top: "step", shop: 1 },
  1483658535: { h: 5.6, f: 1, w: 0xb9b2a4, s: 0x7f8588, top: "plain", shop: 1 },
  211318794: { h: 5.8, f: 1, w: BUFF, s: STONE, top: "plain", shop: 1 },
};
export const stretchTakes = (b) => b.s > D0 - 40 && b.s < D1 + 20 && (!!SPEC[b.id] || b.d < REACH && !b.n?.includes("Metra") && b.a > 90 && b.k !== "roof");

export function buildStretch({ THREE, scene, D, SB, gap, S, lit, Batch, pairs, onX, hash, mix }) {
  const B = () => new Batch(THREE, 200);
  const brick = B(), stone = B(), glass = B(), metal = B(), roof = B(), pave = B();

  /* brick: courses and joints drawn from the wall's own position, fading out where they'd be too fine to see */
  const brickMat = lit();
  brickMat.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 wallAt;").replace("#include <project_vertex>", "#include <project_vertex>\nwallAt = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
      varying vec3 wallAt; float rnd(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }`).replace("#include <color_fragment>", `#include <color_fragment>
      { vec3 n = abs(cross(dFdx(wallAt), dFdy(wallAt))); if (n.y < 0.6 * max(n.x, n.z)) {
        vec2 g = vec2(n.x > n.z ? wallAt.z : wallAt.x, wallAt.y) / vec2(0.215, 0.076); g.x += 0.5 * mod(floor(g.y), 2.0);
        vec2 c = floor(g), f = fract(g), w = fwidth(g); float near = 1.0 - smoothstep(0.25, 0.9, max(w.x, w.y));
        float joint = max(1.0 - smoothstep(0.0, 0.07 + w.x, min(f.x, 1.0 - f.x)), 1.0 - smoothstep(0.0, 0.13 + w.y, min(f.y, 1.0 - f.y)));
        float tone = 0.82 + 0.36 * rnd(c), patch_ = 0.93 + 0.14 * rnd(floor(wallAt.xz / 3.1) + floor(wallAt.y / 2.3));
        diffuseColor.rgb *= mix(1.0, tone, near) * patch_; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.52, 0.49, 0.44), joint * near * 0.55);
        diffuseColor.rgb *= 0.86 + 0.14 * smoothstep(0.0, 1.6, wallAt.y); } }`);
  };
  brickMat.customProgramCacheKey = () => "brick-wall";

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
    Q(brick, 0, front && shopL === L ? G : 0, L, H); { brick.paint(sp.w, 0.8); const q = [P(0, H - 0.8, -t), P(L, H - 0.8, -t), P(L, H, -t), P(0, H, -t)]; flip ? brick.quad(...q) : brick.quad(q[3], q[2], q[1], q[0]); brick.paint(sp.w); }
    bar(stone, -0.04, H, L + 0.04, H + 0.14, -t, 0.07);
    if (front && L > 5) {
      if (sp.f > 1 || top !== "plain") bar(stone, 0, H - 0.95, L, H - 0.75, 0, 0.1);
      const raise = (x0, x1, y1) => { bar(brick, x0, H, x1, y1, -t, 0); bar(stone, x0 - 0.05, y1, x1 + 0.05, y1 + 0.13, -t - 0.02, 0.07); };
      if (top === "step") { raise(L * 0.36, L * 0.64, H + 0.95); raise(L * 0.22, L * 0.36, H + 0.45); raise(L * 0.64, L * 0.78, H + 0.45); }
      if (top === "crenel") for (const c of L > 20 ? [0.06, 0.35, 0.65, 0.94] : [0.09, 0.91]) { const x = c * L, w = 1.5; raise(x - w, x + w, H + 0.8); bar(stone, x - 0.35, H + 0.93, x + 0.35, H + 1.55, -t, 0.02); bar(stone, x - 0.45, H - 0.1, x + 0.45, H + 0.6, 0, 0.09); }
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
        if (h < 0.2 && !sp.arches) { metal.paint(0x9a9b98, 0.9 + 0.2 * h); for (let y = 0; y < 3; y += 0.25) bar(metal, x0 + pier, y, x1 - pier, y + 0.23, -I, -I + 0.05 + 0.02 * ((y * 4) % 2)); }
        else {
          glass.paint(shade[Math.floor(h * 17) % 4]); Q(glass, x0 + pier, 0.5, x1 - pier, top2, -I); metal.paint(h > 0.6 ? 0x2a2c2d : 0x8c8f90); bar(metal, x0 + pier, 0, x1 - pier, 0.5, -I, -I + 0.1);
          const door = x0 + pier + (w - 2 * pier) * (h > 0.5 ? 0.12 : 0.62), k = 4; for (let j = 0; j <= k; j++) { const x = mix(x0 + pier, x1 - pier, j / k); bar(metal, x - 0.035, 0.4, x + 0.035, top2, -I, -I + 0.09); } bar(metal, x0 + pier, 2.38, x1 - pier, 2.46, -I, -I + 0.09);
          glass.paint(0x20262a); Q(glass, door, 0.08, door + 1, 2.38, -I + 0.12); metal.paint(0x26282a); for (const x of [door, door + 0.95]) bar(metal, x, 0, x + 0.06, 2.42, -I, -I + 0.15);
          if (h > 0.45) { glass.paint([0xe8dcc0, 0xd8d3c6, 0xb9c4c8][Math.floor(h * 31) % 3]); const q = mix(x0, x1, h > 0.5 ? 0.6 : 0.24); Q(glass, q, 0.9, q + 0.9, 1.7, -I + 0.02); }   // something pale in the window
        }
        const C = [0x7c2f2b, 0x2d4a5e, 0xe3ddd0, 0x3f5a45, 0x24272a, 0xc69a3f, 0xd8d5cc][Math.floor(hash(seed + i * 3.3) * 7)];
        if (sp.arches) {                                          // photo 46: white glazed-tile arches over the shop windows
          stone.paint(sp.s); const m = (x0 + x1) / 2, r = w / 2 - pier; for (let j = 0; j < 12; j++) { const a0 = j / 12 * Math.PI, a1 = (j + 1) / 12 * Math.PI; stone.rod(P(m + r * Math.cos(a0), top2 + r * 0.55 * Math.sin(a0), 0.06), P(m + r * Math.cos(a1), top2 + r * 0.55 * Math.sin(a1), 0.06), 0.16); } bar(stone, x0, top2 - 0.12, x1, top2 + 0.1, -I, 0.08); bar(stone, x0 - 0.2, 0, x0 + 0.36, H - 1, 0, 0.1); brick.paint(sp.w); Q(brick, x0, top2, x1, G, 0);
        } else { metal.paint(C, 0.9); bar(metal, x0 + (h > 0.7 ? 0.05 : pier), top2, x1 - (h > 0.7 ? 0.05 : pier), G - 0.06, -I, 0.1); }
        if ((sp.awning || h > 0.72) && !sp.arches) { metal.paint(sp.awning || [0x7c2f2b, 0x1f5b3a, 0x2b3f63][Math.floor(h * 41) % 3]); const y0 = 2.45, y1 = 3.2, o = 1.15; for (const f of [0, 1]) { const q = [P(x0 + 0.2, y1, 0.1), P(x1 - 0.2, y1, 0.1), P(x1 - 0.2, y0, o), P(x0 + 0.2, y0, o)]; (f === 0) === flip ? metal.quad(...q) : metal.quad(q[3], q[2], q[1], q[0]); } Q(metal, x0 + 0.2, y0 - 0.22, x1 - 0.2, y0, o); }
      }
      bar(stone, X0, G - 0.06, X0 + shopL, G + 0.12, 0, 0.14);
    }
    /* windows above (and on the sides) */
    const fl = Math.max(1, sp.f), y0 = shopL ? G : 0.55, FH = shopL && fl > 1 ? (H - 0.9 - G) / (fl - 1) : (H - 0.9 - 0.5) / fl, first = shopL === L && front ? 1 : 0;
    if (front || L > 4) for (let f = first; f < fl; f++) {
      const y = first ? G + (f - 1) * FH : 0.5 + f * FH, wide = front ? (sp.town ? 3 : 2.9) : 4.2, m = Math.max(1, Math.floor((L - 0.8) / wide)), st = L / m;
      for (let i = 0; i < m; i++) {
        const x = (i + 0.5) * st, h = hash(seed + f * 11 + i * 5.7); if (shopL && !first && f === 0 && x > shopX - 0.5 && x < shopX + shopL + 0.5) continue; if (f === 0 && sp.shop && (!front || fl === 1)) continue; if (!front && h < 0.25) continue;
        const ww = sp.town ? 0.85 : front ? (h > 0.35 ? 0.95 : 0.6) : 0.55, wh = Math.min(1.75, FH - 1.15), b0 = y + 0.95;
        if (sp.town && f === 0) { const dr = i % 2 === 0; metal.paint(dr ? 0xe9e7e0 : 0xdedbd2); bar(metal, x - 0.5, 0.45, x + 0.5, 2.6, 0, 0.05); stone.paint(sp.s); bar(stone, x - 0.75, 2.62, x + 0.75, 2.85, 0, 0.14); bar(stone, x - 0.8, 0, x + 0.8, 0.42, 0, 1.1); continue; }
        metal.paint(h > 0.5 ? 0xded9cc : 0x3a3230); bar(metal, x - ww - 0.07, b0 - 0.07, x + ww + 0.07, b0 + wh + 0.07, 0, 0.05); glass.paint(shade[Math.floor(h * 23) % 4]);
        for (const [a0, a1] of ww > 0.8 ? [[-ww, -0.04], [0.04, ww]] : [[-ww, ww]]) { Q(glass, x + a0, b0, x + a1, b0 + wh / 2 - 0.03, 0.06); Q(glass, x + a0, b0 + wh / 2 + 0.03, x + a1, b0 + wh, 0.06); }
        if (hash(h * 91) > 0.55) { glass.paint(0xd9d3c2); Q(glass, x - ww + 0.05, b0 + wh * 0.55, x + ww - 0.05, b0 + wh, 0.066); }   // blinds
        stone.paint(sp.s); bar(stone, x - ww - 0.18, b0 - 0.2, x + ww + 0.18, b0 - 0.07, 0, 0.12); bar(stone, x - ww - 0.18, b0 + wh + 0.07, x + ww + 0.18, b0 + wh + 0.27, 0, 0.07);
      }
      if (front && f > first) { stone.paint(sp.s); bar(stone, 0, y + 0.35, L, y + 0.47, 0, 0.05); }
    }
    if (sp.town && front) { metal.paint(0xa8662f); for (const x of [L - 1.9]) bar(metal, x - 1.8, 3.4, x + 1.8, H - 0.2, 0, 1.0); glass.paint(0x39434a); for (const y of [4.3, 7.3]) for (const x of [L - 2.7, L - 1.1]) Q(glass, x - 0.55, y, x + 0.55, y + 1.7, 1.02); }
  };
  const smoothstep = (x) => { x = Math.min(Math.max(x, 0), 1); return x * x * (3 - 2 * x); };

  /* ---- the buildings ---- */
  const list = D.buildings.filter(stretchTakes).map((b) => ({ ...b, q: pairs(b.p) }));
  // photo 35, and the 2025 aerial: a one-storey tan store on the south side that OpenStreetMap doesn't have
  { const c = (d, s) => { const p = SB.at(d, s); return [p[0], p[2]]; }; list.push({ id: 35, q: [c(3194, 17), c(3232, 17), c(3232, 40), c(3194, 40)], sp: { h: 5.8, f: 1, w: 0xcbbfa3, s: 0x9a8f78, top: "plain", shop: 0.33 } }); }
  for (const b of list) {
    const h0 = hash(b.id % 9973), sp = b.sp || SPEC[b.id] || { h: Math.max(b.h, 4), f: Math.max(1, Math.round((b.h - 1.2) / 3.3)), w: [BROWN, RED, BUFF, DARK][Math.floor(h0 * 4)], s: STONE, top: "plain", shop: 0 };
    const q = b.q, n = q.length, area = q.reduce((a, p, i) => { const r = q[(i + 1) % n]; return a + p[0] * r[1] - r[0] * p[1]; }, 0), sg = area > 0 ? 1 : -1;
    const near = Math.min(...q.map(([x, z]) => Math.abs(SB.near(x, z).side)));
    q.forEach((a, i) => {
      const c = q[(i + 1) % n], L = Math.hypot(c[0] - a[0], c[1] - a[1]); if (L < 0.05) return; const out = [(c[1] - a[1]) / L * sg, -(c[0] - a[0]) / L * sg], m = SB.near((a[0] + c[0]) / 2, (a[1] + c[1]) / 2), t = SB.dir(m.d), toward = (-t[2] * out[0] + t[0] * out[1]) * -Math.sign(m.side);
      const front = toward > 0.75 && (Math.abs(m.side) < near + (b.id === 132058356 ? 130 : 6)) && L > 3; wall(a, c, out, sp, front ? "front" : "side", (b.id % 997) + i * 3.7);
    });
    roof.paint([0xd4d2cb, 0xc4c1b9, 0x6a6865, 0xe0ded8][Math.floor(h0 * 23) % 4]);
    const y = sp.h - 0.75; for (const T of THREE.ShapeUtils.triangulateShape(q.map(([x, z]) => new THREE.Vector2(x, z)), [])) { const [A, C, E] = T.map((k) => [q[k][0], y, q[k][1]]); ((C[0] - A[0]) * (E[2] - A[2]) - (C[2] - A[2]) * (E[0] - A[0])) < 0 ? roof.tri(A, C, E, [0, 1, 0]) : roof.tri(A, E, C, [0, 1, 0]); }
    const cx = q.reduce((s, p) => s + p[0], 0) / n, cz = q.reduce((s, p) => s + p[1], 0) / n; metal.paint(0xa9adaf); for (let i = 0; i < Math.min(4, Math.abs(area) / 500); i++) metal.box(cx + (hash(h0 + i) - 0.5) * 9, y + 0.6, cz + (hash(h0 * 3 + i) - 0.5) * 9, 1.1, 0.6, 0.8);
  }

  /* ---- the street: sidewalks to the fronts, a brick strip by the curb, brick crosswalks, lamps, trees, people ---- */
  const N = (d) => gap(d).side - 2.75, roadN = 10.6, roadS = 10.4;   // the curbs by the ballast, and each roadway's width (2025 aerial)
  const A0 = 2838, A1 = 3738;
  for (let d = A0; d < A1; d += 4) {
    const e = d + 4, q = (m, s0, s1, r0, r1, y) => m.quad(SB.at(d, s1, y), SB.at(e, r1, y), SB.at(e, r0, y), SB.at(d, s0, y)), up = -0.2;
    if (onX(d + 2, 3)) continue; const a = N(d) - roadN, b = N(e) - roadN;
    if (d < 3640) { pave.paint(0xc2bdb1, 0.96 + 0.08 * hash(d)); q(pave, a - 4.6, a, b - 4.6, b, up + 0.15); pave.paint(0x8d5e4d); q(pave, a - 1.1, a - 0.2, b - 1.1, b - 0.2, up + 0.162); stone.paint(0xbdb8ac); const c = SB.at(d + 2, (a + b) / 2 - 0.08, up + 0.08), t = SB.dir(d + 2); stone.box(c[0], c[1], c[2], 2.02, 0.09, 0.09, t[0], t[2]); }
    const s = 2.75 + roadS; if (d < 3560) { pave.paint(0xc2bdb1, 0.96 + 0.08 * hash(d + 1)); q(pave, s, s + 3.4, s, s + 3.4, up + 0.15); pave.paint(0x8d5e4d); q(pave, s + 0.2, s + 1.1, s + 0.2, s + 1.1, up + 0.162); stone.paint(0xbdb8ac); const c = SB.at(d + 2, s + 0.08, up + 0.08), t = SB.dir(d + 2); stone.box(c[0], c[1], c[2], 2.02, 0.09, 0.09, t[0], t[2]); }
  }
  for (const x of D.crossings) if (x > A0 - 10 && x < 3640) for (const s of [-1, 1]) {
    const c = x + s * 9.3; for (const [l, r] of [[N(c) - roadN, N(c)], [2.75, 2.75 + roadS]]) { pave.paint(0x8d5e4d); pave.quad(SB.at(c - 1.4, r, -0.115), SB.at(c + 1.4, r, -0.115), SB.at(c + 1.4, l, -0.115), SB.at(c - 1.4, l, -0.115)); pave.paint(0xe9e7e0); for (const k of [-1.55, 1.4]) pave.quad(SB.at(c + k, r, -0.11), SB.at(c + k + 0.15, r, -0.11), SB.at(c + k + 0.15, l, -0.11), SB.at(c + k, l, -0.11)); }
  }
  const spots = [], people = [];
  for (let d = A0 + 8, i = 0; d < A1 - 60; d += 27, i++) for (const side of [-1, 1]) {
    if (onX(d, 4) || side > 0 && d > 3550) continue; const s = side < 0 ? N(d) - roadN - 0.65 : 2.75 + roadS + 0.65, p = SB.at(d, s), t = SB.dir(d), P = (o, y, a = 0) => { const v = SB.at(d + a, s + side * -o); return [v[0], y, v[2]]; };
    // photo 38: a black post with a scrolled arm and a drop lamp over the street
    metal.paint(0x17191a); metal.rod(P(0, 0), P(0, 1.2), 0.16); metal.rod(P(0, 1.2), P(0, 8.6), 0.085); metal.rod(P(0, 8.1), P(1.9, 8.3), 0.05); metal.rod(P(0, 7.3), P(1.2, 8.15), 0.03); metal.rod(P(0, 8.6), P(0, 9.2), 0.05); metal.rod(P(1.9, 8.3), P(1.9, 7.95), 0.12); glass.paint(0xf4efdf); glass.rod(P(1.9, 7.95), P(1.9, 7.5), 0.17);
    metal.paint(0x17191a); metal.rod(P(0, 4.2), P(-1.1, 4.25), 0.035); glass.paint(0xf4efdf); glass.rod(P(-1.1, 4.1), P(-1.1, 3.75), 0.13);
    for (const a of [9, 18]) if (!onX(d + a, 5) && hash(d * 1.3 + a * side) < 0.75) { const v = SB.at(d + a, s); spots.push({ x: v[0], z: v[2], h: 5.4 + 1.8 * hash(d + a), r: 1.7 + 0.5 * hash(d * 2 + a), c: hash(d * 3 + a + side) }); metal.paint(0x4a4034); metal.box(v[0], 0.04, v[2], 0.7, 0.05, 0.7, t[0], t[2]); }
  }
  for (const m of S.leafyTrees(spots)) { m.castShadow = true; m.frustumCulled = false; scene.add(m); }
  const K = peopleKit({ THREE, fine: true }), KIND = ["commuter", "student", "nurse", "trades", "elder", "dress", "commuter", "student"];
  for (let i = 0; i < 64; i++) {
    const d = A0 + 6 + hash(i * 3.7) * (A1 - A0 - 180), side = hash(i * 9.1) < 0.68 ? -1 : 1; if (side > 0 && d > 3540) continue;
    const s = side < 0 ? N(d) - roadN - 1.7 - 2.3 * hash(i * 5.5) : 2.75 + roadS + 1.6 + 1.3 * hash(i * 5.5), p = SB.at(d, s), t = SB.dir(d), g = K.person(KIND[i % 8], 100 + i), w = hash(i * 2.9) < 0.5 ? 1 : -1;
    g.position.set(p[0], -0.05 + 0.02, p[2]); g.rotation.y = Math.atan2(t[0] * w, t[2] * w) + (hash(i * 8.3) - 0.5) * 0.7; people.push(g);
  }
  const crowd = K.bake(people); crowd.castShadow = true; scene.add(crowd);

  const put = (m, mat, cast = true) => { for (const x of m.meshes(mat)) { x.castShadow = cast; x.receiveShadow = true; scene.add(x); } };
  put(brick, brickMat); put(stone, lit({ roughness: 0.9 }, "concrete")); put(glass, lit({ roughness: 0.12, metalness: 0.25 })); put(metal, lit({ roughness: 0.6 })); put(roof, lit({}, "concrete")); put(pave, lit({}, "concrete"), false);
}
