/* Labels in the last shot: a name on a plate with a leader line down to a dot on the thing itself */
export const createLabels = ({ THREE, ctx, width, height, smooth }) => (camera, t, list) => {     // list: { at: [x, y, z], text, sub, color, from, to, rise (px at 1280 wide) }
  const K = width / 1280, F = "Helvetica, Arial, sans-serif";
  for (const l of list) {
    const a = Math.min(smooth((t - l.from) / 0.5), smooth((l.to - t) / 0.4)); if (a <= 0.01) continue;
    const p = new THREE.Vector3(...l.at).project(camera); if (p.z > 1) continue;
    const x = (p.x + 1) / 2 * width, y = (1 - p.y) / 2 * height, top = y - l.rise * K * smooth((t - l.from) / 0.6);
    ctx.save(); ctx.globalAlpha = a; ctx.textBaseline = "middle"; ctx.textAlign = "center"; ctx.font = "700 " + 20 * K + "px " + F; let w = ctx.measureText(l.text).width; if (l.sub) { ctx.font = "500 " + 13 * K + "px " + F; w = Math.max(w, ctx.measureText(l.sub).width); }
    w += 26 * K; const h = (l.sub ? 50 : 34) * K, below = l.rise < 0, py = below ? top : top - h;                                                    // (a rise under zero hangs the plate below)
    for (const [c, lw] of [["rgba(8,14,18,0.55)", 5], [l.color, 2.4]]) { ctx.strokeStyle = c; ctx.lineWidth = lw * K; ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, y); ctx.stroke(); }
    ctx.fillStyle = l.color; ctx.strokeStyle = "rgba(8,14,18,0.8)"; ctx.lineWidth = 1.5 * K; ctx.beginPath(); ctx.arc(x, y, 5 * K, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "rgba(8,14,18,0.88)"; ctx.beginPath(); ctx.roundRect(x - w / 2, py, w, h, 8 * K); ctx.fill(); ctx.fillStyle = l.color; ctx.fillRect(x - w / 2 + 8 * K, below ? top : top - 3 * K, w - 16 * K, 3 * K);
    ctx.fillStyle = "#fff"; ctx.font = "700 " + 20 * K + "px " + F; ctx.fillText(l.text, x, py + 18 * K); if (l.sub) { ctx.fillStyle = "rgba(255,255,255,0.8)"; ctx.font = "500 " + 13 * K + "px " + F; ctx.fillText(l.sub, x, py + 36 * K); } ctx.restore();
  }
};
