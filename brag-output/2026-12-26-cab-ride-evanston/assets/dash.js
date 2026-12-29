/*
 * The cab's dashboard, after the Woodlawn to Rogers Park film's (its drawDisplay, status screen and map screen), with the X1's
 * line: speed, doors and next stop on the left; the consist in the middle; a street map that follows the train on the right,
 * drawn from the film's own OpenStreetMap streets, parks and water (north up).
 */
export function buildDash({ THREE, cab, cbox, D, SB, stations, pairs, SPEEDUP, F, before = null }) {
  const TILT = -0.42, trim = new THREE.MeshBasicMaterial({ color: 0x1b2124, fog: false }), hood = new THREE.MeshBasicMaterial({ color: 0x0c0f10, fog: false }), SCALE = 2;
  const screen = (w, h, cw, ch, parent) => {
    const cv = document.createElement("canvas"); cv.width = cw * SCALE; cv.height = ch * SCALE; const c = cv.getContext("2d"); c.scale(SCALE, SCALE);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, fog: false, toneMapped: false })); parent.add(m); return { c, t, m };
  };
  cbox(0.62, 0.3, 0.06, -0.3, -0.46, -1.0, trim, TILT); cbox(0.36, 0.3, 0.06, 0.24, -0.46, -1.0, trim, TILT);
  cbox(1.06, 0.018, 0.06, -0.085, -0.46 + 0.159 * Math.cos(TILT) - 0.03 * Math.sin(TILT), -1.0 + 0.159 * Math.sin(TILT) + 0.03 * Math.cos(TILT), hood, TILT);
  const main = screen(0.54, 0.27, 768, 384, cab); main.m.position.set(-0.3, -0.446, -0.967); main.m.rotation.x = TILT;
  const stat = screen(0.3, 0.115, 512, 196, cab); stat.m.position.set(0.24, -0.378, -0.99); stat.m.rotation.x = TILT;
  const lamp = (x, color) => { const m = new THREE.Mesh(new THREE.CircleGeometry(0.017, 20), new THREE.MeshBasicMaterial({ color, fog: false, toneMapped: false })); m.position.set(x, -0.47, -0.955); m.rotation.x = TILT; cab.add(m); return m; };
  const lampDoors = lamp(0.13, 0x35d07f); lamp(0.19, 0x35d07f); const lampBrake = lamp(0.25, 0x3a3f42); lamp(0.31, 0xf4a300);
  const g = new THREE.Group(); g.position.set(0.71, -0.43, -0.95); g.rotation.set(TILT, -0.55, 0, "YXZ"); g.scale.setScalar(1.4); cab.add(g); g.add(new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.26, 0.05), trim));
  const map = screen(0.25, 0.21, 384, 320, g); map.m.position.z = 0.027;

  /* the map's shapes, once, in world metres */
  const near = (q, m) => q.some(([x, z]) => Math.abs(SB.near(x, z).side) < m), small = new Path2D(), big = new Path2D(), park = new Path2D(), water = new Path2D(), route = new Path2D();
  const trace = (P, q, close) => { q.forEach(([x, z], i) => (i ? P.lineTo(x, z) : P.moveTo(x, z))); if (close) P.closePath(); };
  for (const r of D.roads) { if (["service", "footway", "path", "pedestrian", "cycleway", "steps"].includes(r.k)) continue; const q = pairs(r.p); if (!near(q, 900)) continue; trace(["trunk", "primary", "secondary", "tertiary"].includes(r.k) ? big : small, q); }
  for (const a of D.areas) { const P = a.k === "park" || a.k === "pitch" ? park : a.k === "water" ? water : null; if (P && a.p) trace(P, pairs(a.p), true); }
  for (let d = 0; d <= SB.len; d += 15) { const p = SB.p(d); d ? route.lineTo(p[0], p[2]) : route.moveTo(p[0], p[2]); }

  const fit = (c, text, most, size, weight) => { do { c.font = weight + " " + size + "px " + F; size -= 4; } while (c.measureText(text).width > most && size > 20); };
  const START = stations[0].stop, END = stations.at(-1).stop;
  const draw = (w, t) => {
    const at = w.stop !== undefined ? stations[w.stop] : null, nx = stations[w.next ?? w.stop], open = !!at && t > at.arrive + 0.3 && t < at.leave - 0.5, mph = (w.v || 0) / SPEEDUP * 2.23694;
    { const c = main.c, W = 768, H = 384; c.fillStyle = "#071216"; c.fillRect(0, 0, W, H); c.fillStyle = "#0d2229"; c.fillRect(0, 0, W, 54); c.textBaseline = "middle"; c.textAlign = "left";
      c.fillStyle = "#7fd3e0"; c.font = "600 30px " + F; c.fillText("CrossTowner X1", 22, 28); c.textAlign = "right"; c.fillStyle = open ? "#f4c400" : "#35d07f"; c.fillText(open ? "DOORS OPEN" : "DOORS CLOSED", W - 22, 28);
      const cx = 196, cy = 250, R = 150, a0 = Math.PI * 0.8, a1 = Math.PI * 2.2, MAX = 80; c.lineCap = "round"; c.lineWidth = 22; c.strokeStyle = "#17313a"; c.beginPath(); c.arc(cx, cy, R, a0, a1); c.stroke();
      c.strokeStyle = "#15a3bb"; c.beginPath(); c.arc(cx, cy, R, a0, a0 + (a1 - a0) * Math.min(mph / MAX, 1) + 1e-4); c.stroke(); c.lineWidth = 4; c.strokeStyle = c.fillStyle = "#5c7c86"; c.font = "500 22px " + F; c.textAlign = "center";
      for (let v = 0; v <= MAX; v += 20) { const a = a0 + (a1 - a0) * v / MAX, X = Math.cos(a), Y = Math.sin(a); c.beginPath(); c.moveTo(cx + X * (R - 20), cy + Y * (R - 20)); c.lineTo(cx + X * (R - 34), cy + Y * (R - 34)); c.stroke(); c.fillText(String(v), cx + X * (R - 56), cy + Y * (R - 56)); }
      c.fillStyle = "#fff"; c.font = "700 124px " + F; c.fillText(String(Math.round(mph)), cx, cy - 4); c.fillStyle = "#9fb9c0"; c.font = "600 30px " + F; c.fillText("mph", cx, cy + 76);
      const go = nx.stop - w.d; c.textAlign = "left"; c.font = "600 26px " + F; c.fillText(at ? "NOW AT" : "NEXT STOP", 410, 104); c.fillStyle = "#fff"; fit(c, nx.name, W - 432, 62, 700); c.fillText(nx.name, 408, 160);
      c.fillStyle = "#7fd3e0"; c.font = "600 40px " + F; c.fillText(at ? "Exit on the " + at.exitSide : (go / 1609.34).toFixed(2) + " mi", 410, 224);
      if (before && w.stop === 0 && t < at.leave - 0.5) {             // (joined, standing at Howard/Clark: the line so far, as the Rogers Park film leaves it)
        const x0 = 412, x1 = W - 40, y = 300; c.lineWidth = 8; c.strokeStyle = "#15a3bb"; c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke(); c.fillStyle = "#15a3bb"; for (const u of before.at) { c.beginPath(); c.arc(x0 + (x1 - x0) * u, y, 8, 0, 7); c.fill(); }
        c.fillStyle = "#fff"; c.beginPath(); c.arc(x1, y, 11, 0, 7); c.fill(); c.fillStyle = "#5c7c86"; c.font = "500 22px " + F; c.fillText(before.from, x0, y + 36); c.textAlign = "right"; c.fillText(before.to, x1 + 14, y + 36); main.t.needsUpdate = true;
      } else {
      const x0 = 412, x1 = W - 40, y = 300, X = (d) => x0 + (x1 - x0) * Math.min(Math.max((d - START) / (END - START), 0), 1); c.lineWidth = 8; c.strokeStyle = "#17313a"; c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke(); c.strokeStyle = "#15a3bb"; c.beginPath(); c.moveTo(x0, y); c.lineTo(X(w.d), y); c.stroke();
      for (const s of stations) { c.fillStyle = s.stop <= w.d + 0.5 ? "#15a3bb" : "#3d5a63"; c.beginPath(); c.arc(X(s.stop), y, 8, 0, 7); c.fill(); } c.fillStyle = "#fff"; c.beginPath(); c.arc(X(w.d), y, 11, 0, 7); c.fill(); c.fillStyle = "#5c7c86"; c.font = "500 22px " + F; c.fillText("Howard/Clark", x0 - 8, y + 36); c.textAlign = "right"; c.fillText("Davis St", x1 + 14, y + 36); main.t.needsUpdate = true; } }
    { const c = stat.c; c.fillStyle = "#0b1a24"; c.fillRect(0, 0, 512, 196); c.fillStyle = "#8fa5b3"; c.font = "600 26px " + F; c.textAlign = "left"; c.textBaseline = "alphabetic"; c.fillText("X1  Highland Park", 18, 36);
      for (let i = 0; i < 4; i++) { c.fillStyle = "#1d3a4a"; c.fillRect(18 + i * 120, 54, 112, 46); c.fillStyle = open ? "#f4c400" : "#35d07f"; for (const x of [32, 102]) c.fillRect(x + i * 120, 84, 14, 10); }
      ["HVAC", "Brakes", "Battery", "Doors"].forEach((s, i) => { c.fillStyle = "#16303d"; c.fillRect(18 + i * 122, 118, 110, 64); c.fillStyle = "#5f7887"; c.font = "500 19px " + F; c.fillText(s, 26 + i * 122, 146); c.fillStyle = i === 3 && open || i === 1 && (at || w.d > nx.stop - 180) ? "#f4c400" : i === 2 ? "#15a3bb" : "#35d07f"; c.fillRect(26 + i * 122, 160, 60, 8); }); stat.t.needsUpdate = true; }
    lampDoors.material.color.set(open ? 0xf4c400 : 0x35d07f); lampBrake.material.color.set(at ? 0xd9483b : 0x3a3f42);
    { const c = map.c, W = 384, H = 320, head = 30, k = 0.3, p = SB.p(w.d), ox = W / 2, oy = head + (H - head) / 2; c.save(); c.fillStyle = "#e9ece6"; c.fillRect(0, 0, W, H); c.beginPath(); c.rect(0, head, W, H - head); c.clip();
      c.translate(ox, oy); c.scale(k, k); c.translate(-p[0], -p[2]); c.lineJoin = c.lineCap = "round"; c.fillStyle = "#bfd9b0"; c.fill(park); c.fillStyle = "#9cc9e6"; c.fill(water); c.strokeStyle = "#ffffff"; c.lineWidth = 13; c.stroke(small); c.strokeStyle = "#c3bfb2"; c.lineWidth = 27; c.stroke(big); c.strokeStyle = "#fff6d8"; c.lineWidth = 21; c.stroke(big);
      c.strokeStyle = "#fff"; c.lineWidth = 34; c.stroke(route); c.strokeStyle = "#7a8d97"; c.lineWidth = 19; c.stroke(route);
      c.strokeStyle = "#0b7285"; c.lineWidth = 26; c.beginPath(); for (let d = Math.max(0, w.d - 1400), i = 0; d < w.d; d += 15, i++) { const q = SB.p(d); i ? c.lineTo(q[0], q[2]) : c.moveTo(q[0], q[2]); } c.lineTo(p[0], p[2]); c.stroke(); c.restore();
      const S = (q) => [ox + (q[0] - p[0]) * k, oy + (q[2] - p[2]) * k]; c.save(); c.beginPath(); c.rect(0, head, W, H - head); c.clip(); c.textBaseline = "middle"; c.textAlign = "left"; c.font = "700 19px " + F;
      for (const s of stations) { const [x, y] = S(SB.p(s.stop)); if (x < -60 || x > W + 20 || y < 0 || y > H + 20) continue; c.beginPath(); c.arc(x, y, 8, 0, 7); c.fillStyle = "#fff"; c.fill(); c.lineWidth = 3.5; c.strokeStyle = "#2c3e50"; c.stroke(); const tw = c.measureText(s.name).width, lx = x + 15 + tw > W - 4 ? x - 15 - tw : x + 15; c.lineWidth = 5; c.strokeStyle = "rgba(255,255,255,0.95)"; c.strokeText(s.name, lx, y - 13); c.fillStyle = "#24333d"; c.fillText(s.name, lx, y - 13); }
      c.beginPath(); c.arc(ox, oy, 19, 0, 7); c.fillStyle = "rgba(214,51,108,0.28)"; c.fill(); c.beginPath(); c.arc(ox, oy, 10, 0, 7); c.fillStyle = "#fff"; c.fill(); c.lineWidth = 5; c.strokeStyle = "#d6336c"; c.stroke(); c.restore();
      c.fillStyle = "#2b5391"; c.fillRect(0, 0, W, head); c.fillStyle = "#dbe9f8"; c.font = "600 20px " + F; c.textAlign = "left"; c.textBaseline = "alphabetic"; c.fillText("Route", 14, 22); map.t.needsUpdate = true; }
  };
  return { draw };
}
