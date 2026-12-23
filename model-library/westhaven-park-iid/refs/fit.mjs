/* Solves the camera of a photo from points whose plan position is known, together with the unknown heights and offsets: Gauss-Newton.
   Building feet: u east from the tower's west face, v south from its north face, h up. */
const val = (x, P) => typeof x === "string" ? P[x] : x;
export function project(c, [u, h, v]) {
  const [cu, ch, cv, yaw, pitch, roll, f, px, py] = c, dx = u - cu, dy = h - ch, dz = v - cv;
  const sy = Math.sin(yaw), cy = Math.cos(yaw), sp = Math.sin(pitch), cp = Math.cos(pitch);      // yaw 0 looks north, clockwise
  const F = dx * sy - dz * cy, R = dx * cy + dz * sy, D = F * cp + dy * sp, U = -F * sp + dy * cp;
  const a = R / D * f, b = -U / D * f, cr = Math.cos(roll), sr = Math.sin(roll);
  return [px + a * cr - b * sr, py + a * sr + b * cr, D];
}
export function solve(pts, cam0, unk, centre, it = 200) {
  const keys = Object.keys(unk); let x = [...cam0, ...centre, ...Object.values(unk)], lam = 1e-2;
  const res = (x) => { const P = Object.fromEntries(keys.map((k, i) => [k, x[9 + i]])), c = x.slice(0, 9);
    return pts.flatMap(([w, p, k = 1]) => { const q = project(c, w.map((t) => val(t, P))); return [(q[0] - p[0]) * k, (q[1] - p[1]) * k]; }); };
  const ss = (r) => r.reduce((a, b) => a + b * b, 0);
  let r = res(x);
  for (let n = 0; n < it; n++) {
    const N = x.length, J = x.map((v, i) => { const e = Math.max(1e-5, Math.abs(v) * 1e-6), y = [...x]; y[i] += e; const q = res(y); return q.map((t, j) => (t - r[j]) / e); });
    const A = J.map((a, i) => [...J.map((b, j) => a.reduce((s, t, k) => s + t * b[k], 0) * (i === j ? 1 + lam : 1)), -a.reduce((s, t, k) => s + t * r[k], 0)]);
    for (let i = 0; i < N; i++) { let p = i; for (let j = i; j < N; j++) if (Math.abs(A[j][i]) > Math.abs(A[p][i])) p = j; [A[i], A[p]] = [A[p], A[i]]; for (let j = 0; j < N; j++) if (j !== i) { const m = A[j][i] / A[i][i]; for (let k = i; k <= N; k++) A[j][k] -= m * A[i][k]; } }
    const y = x.map((v, i) => v + A[i][N] / A[i][i]), q = res(y);
    if (ss(q) < ss(r)) { x = y; r = q; lam = Math.max(1e-9, lam / 4); } else lam *= 4;
  }
  return { cam: x.slice(0, 9), unk: Object.fromEntries(keys.map((k, i) => [k, x[9 + i]])), r, rms: Math.sqrt(ss(r) / pts.length) };
}
// a pixel's place on a plane: axis 0 u, 1 h, 2 v held at `at`
export function onPlane(cam, [x, y], axis, at) {
  const [cu, ch, cv, yaw, pitch, roll, f, px, py] = cam, cr = Math.cos(roll), sr = Math.sin(roll), X = x - px, Y = y - py, a = (X * cr + Y * sr) / f, b = (-X * sr + Y * cr) / f;
  const sy = Math.sin(yaw), cy = Math.cos(yaw), sp = Math.sin(pitch), cp = Math.cos(pitch), F = cp + b * sp, U = sp - b * cp, R = a;
  const d = [F * sy + R * cy, U, -F * cy + R * sy], o = [cu, ch, cv], t = (at - o[axis]) / d[axis];
  return o.map((q, i) => +(q + d[i] * t).toFixed(1));
}
export const drone = () => solve([
  [[0, "HT", 129.4], [753.3, 174]], [["us", "HT", 129.4], [1016.7, 228.7]], [[59.2, "HE", 115.7], [1148.7, 232]], [["ur", "HE", 115.7], [958.7, 191.3]], [[0, "HT", 0], [348, 424]],
  [["uw", "HW", 220.5], [1695, 918]], [["ue", "HW", 220.5], [2149, 938]], [["uw", "HW", 129.4], [1015, 960]],
  [["ub", "HB", 230.5], [2247, 1268]], [[-2, "HB", 230.5], [1445, 1338]],
  [[-1.9, "HB", 183.4], [1043, 1276]], [[-1.9, "HB", 157.8], [868, 1258]], [[-1.9, 0, 157.8], [868, 1450], 0.5], [[0, 0, 129.4], [761, 1424]], [[0, 0, 0], [347.5, 1312]], [["us", "F2", 129.4], [1012, 1265]], [[0, "F2", 0], [347.5, 1212]], [[0, "F2", 129.4], [761, 1263], 0]],
  [-150, 75, 380, 0.75, -0.05, 0, 2300], { F2: 17, HT: 132, HE: 135, us: 33, ur: 25, HW: 52, uw: 33, ue: 93, HB: 17, ub: 93 }, [1280, 895]);
if (process.argv[1].endsWith("fit.mjs")) {
  const s = drone(); console.log("rms px", s.rms.toFixed(2)); console.log(s.cam.map((v) => +v.toFixed(3)).join(" ")); console.log(s.unk); console.log(s.r.map((v) => v.toFixed(1)).join(" "));
}
