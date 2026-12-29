/*
 * The joined ride's captions and street signs (brag-output/2026-12-26-cab-ride-joined), drawn as the Rogers Park film draws them (its drawCaption and
 * drawStreet): both under the clock at the upper right, the street's name first. The same file is in the South Chicago and Evanston films.
 */
const F = "Helvetica, Arial, sans-serif", PRE = 0.5, POST = 1.6, MIN = 0.9, ENDS = { Street: "St", Avenue: "Ave", Boulevard: "Blvd", Drive: "Dr", Road: "Rd", Parkway: "Pkwy" };
export const streetName = (n) => { const w = n.split(" "); if (/^(North|South|East|West)$/.test(w[0]) && w.length > 2) w.shift(); if (w.length > 1 && ENDS[w.at(-1)]) w.push(ENDS[w.pop()]); return w.join(" "); };
/* roads: [{ n, k, p: [x, z, ...] }]; T: the track ({ near, dir }); stops: [[from, to]] metres where the stop has its own name; at(d): when our nose passes d */
export function crossings({ roads, T, len, stops, at }) {
  const xs = [];
  for (const r of roads) {
    if (!r.n || !["trunk", "primary", "secondary", "tertiary"].includes(r.k)) continue; let prev = null;
    for (let i = 0; i + 1 < r.p.length; i += 2) {                  // (long pieces in steps, so none is missed)
      const n = i ? Math.max(1, Math.ceil(Math.hypot(r.p[i] - r.p[i - 2], r.p[i + 1] - r.p[i - 1]) / 20)) : 1;
      for (let j = i ? 1 : n; j <= n; j++) {
        const u = j / n, x = i ? r.p[i - 2] + (r.p[i] - r.p[i - 2]) * u : r.p[0], z = i ? r.p[i - 1] + (r.p[i + 1] - r.p[i - 1]) * u : r.p[1], h = { ...T.near(x, z), x, z };
        if (prev && Math.abs(h.side) < 60 && Math.sign(h.side) !== Math.sign(prev.side) && Math.abs(h.d - prev.d) < 60) {
          const d = prev.d + (h.d - prev.d) * prev.side / (prev.side - h.side), t = T.dir(d), l = Math.hypot(h.x - prev.x, h.z - prev.z) || 1;
          if (Math.abs((h.x - prev.x) * t[0] + (h.z - prev.z) * t[2]) / l < 0.8 && d > 0 && d < len) xs.push({ n: streetName(r.n), d });      // (not a street that runs beside the line)
        }
        prev = h;
      }
    }
  }
  const kept = []; for (const x of xs.sort((a, b) => a.d - b.d)) if (!stops.some(([a, b]) => x.d > a - 60 && x.d < b + 60) && !kept.some((k) => k.n === x.n && Math.abs(k.d - x.d) < 150)) kept.push({ ...x, t: at(x.d) });
  kept.sort((a, b) => a.t - b.t);
  return kept.map((x, i) => ({ ...x, from: x.t - PRE, to: Math.min(x.t + POST, i + 1 < kept.length ? kept[i + 1].t - PRE : Infinity) })).filter((x) => x.to - x.from >= MIN);
}
export function createHud({ ctx, width, streets, captions, hide = () => false }) {
  const M = width / 1280, K = M * 0.95;
  return (t) => {
    const s = !hide(t) && streets.find((q) => t >= q.from && t < q.to), a = s ? Math.min(1, (t - s.from) / 0.15, (s.to - t) / 0.2) : 0, y0 = 32 * M + 44 * K;
    ctx.save(); ctx.textBaseline = "middle"; ctx.textAlign = "left";
    if (a > 0) {
      ctx.globalAlpha = a; ctx.font = "700 " + 15 * K + "px " + F; const h = 30 * K, w = ctx.measureText(s.n).width + 28 * K, x = width - 32 * M - w;
      ctx.fillStyle = "#1c6b3c"; ctx.beginPath(); ctx.roundRect(x, y0, w, h, 5 * K); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,0.9)"; ctx.lineWidth = 1.5 * K; ctx.beginPath(); ctx.roundRect(x + 3 * K, y0 + 3 * K, w - 6 * K, h - 6 * K, 3 * K); ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.fillText(s.n, x + 14 * K, y0 + h / 2 + K);
    }
    const c = captions.find((q) => t >= q.start && t < q.end);
    if (c) {
      const PAD = 13 * K, LINE = 23 * K, ICON = 30 * K, y = y0 + 38 * K * a, lines = []; ctx.globalAlpha = Math.max(0, Math.min(1, (t - c.start) / 0.12, (c.end - t) / 0.12)); ctx.font = "600 " + 17 * K + "px " + F;
      for (const w of c.text.split(" ")) { const l = lines.length ? lines.at(-1) + " " + w : w; if (lines.length && ctx.measureText(l).width <= 460 * K) lines[lines.length - 1] = l; else lines.push(w); }
      const w = Math.max(...lines.map((l) => ctx.measureText(l).width)) + PAD * 2 + ICON, h = lines.length * LINE + PAD * 1.3, x = width - 32 * M - w, sx = x + PAD + K, sy = y + PAD * 0.65 + LINE * 0.5 + K;
      ctx.fillStyle = "rgba(8,14,18,0.82)"; ctx.beginPath(); ctx.roundRect(x, y, w, h, 14 * K); ctx.fill();
      ctx.fillStyle = "#7fd3e0"; ctx.beginPath(); ctx.moveTo(sx, sy - 3.5 * K); ctx.lineTo(sx + 4 * K, sy - 3.5 * K); ctx.lineTo(sx + 10 * K, sy - 8.5 * K); ctx.lineTo(sx + 10 * K, sy + 8.5 * K); ctx.lineTo(sx + 4 * K, sy + 3.5 * K); ctx.lineTo(sx, sy + 3.5 * K); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#7fd3e0"; ctx.lineWidth = 2 * K; ctx.lineCap = "round"; for (const r of [5, 9.5]) { ctx.beginPath(); ctx.arc(sx + 10 * K, sy, r * K, -0.85, 0.85); ctx.stroke(); }
      ctx.fillStyle = "#fff"; lines.forEach((l, i) => ctx.fillText(l, x + PAD + ICON, y + PAD * 0.65 + LINE * (i + 0.5) + K));
    }
    ctx.restore();
  };
}
