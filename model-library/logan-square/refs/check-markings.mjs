#!/usr/bin/env node
/*
 * Tests the painted markings in logan-square.js against its own curbs. Run: node refs/check-markings.mjs
 * Fails when: a lane is under 2.7 m wide; an arrow is within 0.8 m of a line or a curb, or points against its lane; a line bends more
 * than 12 degrees between points a metre or so apart; two lines cross; a line or arrow runs over a raised island; a stop line reaches
 * over the yellow, or stops short of it or the curb; or the bikeway (its route traced from OpenStreetMap, October 2026) crosses a road
 * with no green crossing. The rounded noses of the painted medians are left out of the bend test.
 */
import { LOGAN_SQUARE_LEGS as LEGS, LOGAN_SQUARE_CURBS as CURBS, HATCHES, STOPS, BIKE_CROSSINGS, CROSSWALKS, spline, legLine, legArrow } from "../logan-square.js";
const bad = [], say = (m) => bad.push(m), f1 = (p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`;
const segs = (p, closed) => p.slice(1).map((b, i) => [p[i], b]).concat(closed ? [[p.at(-1), p[0]]] : []);
const toSeg = (q, [a, b]) => { const u = [b[0] - a[0], b[1] - a[1]], l = u[0] ** 2 + u[1] ** 2 || 1, t = Math.min(1, Math.max(0, ((q[0] - a[0]) * u[0] + (q[1] - a[1]) * u[1]) / l)); return Math.hypot(q[0] - a[0] - u[0] * t, q[1] - a[1] - u[1] * t); };
const curbs = [...CURBS.closed.flatMap((p) => segs(p, true)), ...CURBS.open.flatMap((p) => segs(p))];
const inside = (p, r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; };
const raised = (q) => CURBS.closed.some((r) => inside(q, r)), onRoad = (q) => inside(q, CURBS.road) && !raised(q);
// distance from a point along a direction to the first curb
const ray = (q, u) => Math.min(...curbs.map(([a, b]) => { const v = [b[0] - a[0], b[1] - a[1]], d = u[0] * v[1] - u[1] * v[0]; if (Math.abs(d) < 1e-9) return 1e9; const w = [a[0] - q[0], a[1] - q[1]], t = (w[0] * v[1] - w[1] * v[0]) / d, s = (w[0] * u[1] - w[1] * u[0]) / d; return t > 0 && s >= 0 && s <= 1 ? t : 1e9; }));

const lines = []; for (const leg of LEGS) { if (leg.bare) continue; lines.push([`${leg.id}: centre line`, spline(leg.c), leg]); for (const [o, a, b] of leg.lines) lines.push([`${leg.id}: line at ${o} m`, legLine(leg, o, a, b), leg]); }
const paint = [...lines.map(([n, p]) => [n, p]), ...HATCHES.map(([o], i) => [`painted median ${i + 1}`, spline(o)])];
let widest = {}, narrow = [];
for (const leg of LEGS) for (const [o1, o2, a, b] of leg.lanes) {
  const p = legLine(leg, o1, a, b), side = (typeof o2 === "string" ? (o2 === "curb" ? Math.sign(o1) || 1 : -1) : Math.sign(o2 - o1));
  const w = typeof o2 === "number" ? [Math.abs(o2 - o1)] : p.map((q, i) => { const c = p[Math.min(p.length - 1, i + 1)], e = p[Math.max(0, i - 1)], l = Math.hypot(c[0] - e[0], c[1] - e[1]), u = [(c[1] - e[1]) / l * side, -(c[0] - e[0]) / l * side]; return ray(q, u); });
  const least = leg.bare ? 1.6 : 2.7, m = Math.min(...w), k = w.indexOf(m); narrow.push(`  ${m.toFixed(2)}-${Math.max(...w) > 99 ? "open" : Math.max(...w).toFixed(2)} m  ${leg.id}, from ${o1} to ${o2}`); if (m < least) say(`lane ${m.toFixed(2)} m wide at ${f1(p[k])}: ${leg.id}, from ${o1} to ${o2}`);
}
let arrows = 0; for (const leg of LEGS) for (const a of leg.arrows) {
  arrows++; const [x, n, h] = legArrow(leg, a), q = [x, n]; for (const [name, p] of paint) for (const s of segs(p)) { const d = toSeg(q, s); if (d < .8) { say(`arrow at ${f1(q)} is ${d.toFixed(2)} m from ${name}`); break; } }
  if (Math.min(...curbs.map((s) => toSeg(q, s))) < .8 || !onRoad(q)) say(`arrow at ${f1(q)} is on or against a curb`);
  // keep right: the nearest yellow line must lie on the driver's left
  const y = lines.filter(([nm, , l]) => nm.endsWith("centre line") && !l.white).flatMap(([, p]) => segs(p)).sort((s, t) => toSeg(q, s) - toSeg(q, t))[0], u = [Math.cos(h * Math.PI / 180), Math.sin(h * Math.PI / 180)], m = [(y[0][0] + y[1][0]) / 2 - x, (y[0][1] + y[1][1]) / 2 - n]; if (toSeg(q, y) < 12 && u[0] * m[1] - u[1] * m[0] < 0) say(`arrow at ${f1(q)} points against its lane`);
}
for (const [name, p] of lines) { p.forEach((b, i) => { const a = p[i - 1], c = p[i + 1]; if (!a || !c) return; let t = Math.abs(Math.atan2(c[1] - b[1], c[0] - b[0]) - Math.atan2(b[1] - a[1], b[0] - a[0])) * 180 / Math.PI; t = Math.min(t, 360 - t); if (t > 12) say(`${name} bends ${t.toFixed(0)} degrees at ${f1(b)}`); }); const r = p.find((q) => raised(q) || !inside(q, CURBS.road)); if (r) say(`${name} runs over a curb at ${f1(r)}`); }
const cross = (s, t) => { const o = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); return o(s[0], s[1], t[0]) * o(s[0], s[1], t[1]) < 0 && o(t[0], t[1], s[0]) * o(t[0], t[1], s[1]) < 0; };
for (let i = 0; i < lines.length; i++) for (let j = i + 1; j < lines.length; j++) if (segs(lines[i][1]).some((s) => segs(lines[j][1]).some((t) => cross(s, t)))) say(`${lines[i][0]} crosses ${lines[j][0]}`);
for (const [a, b] of STOPS) { if (lines.some(([n, p, l]) => n.endsWith("centre line") && !l.white && segs(p).some((s) => cross([a, b], s)))) say(`stop line at ${f1(a)} reaches over the yellow`); for (const q of [a, b]) { const d = Math.min(...curbs.map((s) => toSeg(q, s)), ...paint.flatMap(([, p]) => segs(p).map((s) => toSeg(q, s)))); if (d > 1.3 && q[0] > -5) say(`stop line ends ${d.toFixed(1)} m from any line or curb at ${f1(q)}`); } for (const [c, d, w] of [...CROSSWALKS, ...BIKE_CROSSINGS]) for (let t = 0; t <= 1; t += .05) { const q = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; if (toSeg(q, [c, d]) < w / 2 + .2) { say(`stop line at ${f1(a)} touches the crossing at ${f1(c)}`); break; } } }
for (let i = 0; i < CROSSWALKS.length; i++) for (const [c, d, w] of BIKE_CROSSINGS) { const [a, b, v] = CROSSWALKS[i]; let hit = false; for (let t = 0; t <= 1; t += .04) if (toSeg([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], [c, d]) < (w + v) / 2 - .15) hit = true; if (hit) say(`crosswalk at ${f1(a)} overlaps the bike crossing at ${f1(c)}`); }
// the bikeway, OpenStreetMap's cycleways of October 2026, run round the square and out along each street
const ROUTE = { "round the square, Milwaukee southbound": [[41, -58], [48, -66], [55, -72], [59, -75]], "Milwaukee northbound to the square": [[72, -63], [68, -67], [63, -72], [59, -75]], "north side": [[148, -68], [154.8, -67.9], [159.4, -67.8], [165, -67.8]], "slip lane": [[200.3, -113], [200.4, -119.3], [200.5, -126.9]], "Logan Boulevard": [[200.5, -128], [200.5, -140], [200.2, -149.5]], "east side": [[181, -134.4], [190.6, -131.4], [198, -128.6]], "Milwaukee southbound, southeast": [[165.6, -150.4], [173, -157], [182, -165]], "Milwaukee, southeast corner": [[183.4, -167.2], [190.8, -160.6], [198.3, -154.2]], "Logan eastbound": [[205.4, -146.6], [212, -144.3]], "Kedzie, southwest": [[45.6, -162.8], [37.4, -171.6], [33, -176.4]], "Kedzie, south": [[53.8, -163], [54, -171], [54.6, -179]], "Kedzie turn": [[60, -187.4], [65, -188], [71, -188.4]], "Wrightwood": [[20, -118.6], [12, -118.6], [6, -118.6]] };
for (const [name, p] of Object.entries(ROUTE)) for (const [a, b] of segs(p)) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); let miss = null; for (let t = 0; t <= l; t += .5) { const q = [a[0] + (b[0] - a[0]) * t / l, a[1] + (b[1] - a[1]) * t / l]; const nearCurb = Math.min(...curbs.map((s) => toSeg(q, s))) < 1; if (onRoad(q) && !nearCurb && Math.min(...BIKE_CROSSINGS.map(([c, d]) => toSeg(q, [c, d]))) > 1.7) miss ||= q; } if (miss) say(`the bikeway has no painted crossing at ${f1(miss)} (${name})`); }

console.log(`${LEGS.length} legs, ${lines.length} lines, ${arrows} arrows, ${STOPS.length} stop lines, ${CROSSWALKS.length} crosswalks, ${BIKE_CROSSINGS.length} bike crossings\nlane widths:\n${narrow.join("\n")}`);
console.log(bad.length ? `FAIL\n  ${bad.join("\n  ")}` : "PASS"); process.exit(bad.length ? 1 : 0);
