#!/usr/bin/env node
/*
 * The Metra Electric main line round 63rd St as the Rogers Park film draws it: its frames, wires and one wide gravel bed (as in the county's 2025 aerial),
 * for the South Chicago film to draw too, so they don't pop in as the one dissolves into the other. Writes the South Chicago film's assets/main63.js.
 *   in the Rogers Park film's folder: PARAMS='joined&size=1280x720' node tools/stills.mjs /tmp/x info:main63      (its "main63" saved here as data/main63.json)
 *   node tools/make-main63.mjs
 */
import fs from "node:fs";
const { north, here } = JSON.parse(fs.readFileSync(new URL("../data/main63.json", import.meta.url))), TOP = here.top, r2 = (v) => +v.toFixed(2);
// heights are left out: the South Chicago film sets each on its own rails
const xz = (p) => [r2(p[0]), r2(p[2])], far = (z) => z < 7000 || z > 10500;      // (the last of it is out of the shot, or under this film's own overhead)
const frames = [...here.frames, ...north.frames].map((f) => f.map(xz)).filter((f) => !far(f[0][1]));
const wires = []; for (let i = 0; i < here.wire.length; i += 6) if (here.wire[i + 1] < TOP + 6) wires.push([xz(here.wire.slice(i, i + 3)), xz(here.wire.slice(i + 3, i + 6))]);
north.rows.forEach((a, i) => { const b = north.rows[i + 1]; if (b) a.t.forEach((p, k) => wires.push([xz(p), xz(b.t[k])])); });
const bed = [...here.bed.map((q) => q.map(xz)), ...north.rows.slice(0, -1).map((a, i) => { const b = north.rows[i + 1]; return [xz(a.l), xz(a.r), xz(b.r), xz(b.l)]; })].filter((q) => !far(q[0][1]));
const out = { frames, wires: wires.filter((w) => !far(w[0][1]) || !far(w[1][1])), bed };
fs.writeFileSync(new URL("../../2026-12-24-cab-ride-south-chicago/assets/main63.js", import.meta.url), "// Written by brag-output/2026-12-26-cab-ride-joined/tools/make-main63.mjs. Track positions (c) OpenStreetMap contributors.\nexport default " + JSON.stringify(out) + ";\n");
console.log(frames.length + " frames, " + out.wires.length + " wires, " + bed.length + " pieces of bed");
