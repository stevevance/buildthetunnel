# River City: the S-shaped tower band's spine (the River Road atrium's line). A rough line traced by hand on
# lidar-hillshade.png is refined against the 2022 LiDAR band (DSM > 25 m over 178.7 m NAVD88): every 3 m along it, the
# middle of the band across it. Also each side's edge (half width) and slab height (80th percentile DSM 1-9 m in from the
# edge), every 3 m. Writes spine.json ([x, z, half-width left, right, height left, middle, right]). python3 spine.py
from lidar_grid import *
from scipy.ndimage import map_coordinates, uniform_filter1d
h = dsm - 178.7
B = ((h > 25) & (h < 62) & (X > -55) & (X < 60) & (Z > -60) & (Z < 62)).astype(float)
dx = X[0, 1] - X[0, 0]; dz = Z[1, 0] - Z[0, 0]
at = lambda arr, x, z: map_coordinates(arr, [(np.asarray(z) - Z[0, 0]) / dz, (np.asarray(x) - X[0, 0]) / dx], order=1, mode="nearest")
rough = np.array([(-6, -40), (10, -38), (22, -33), (28, -22), (27, -8), (20, 2), (8, 8), (-8, 11), (-20, 16), (-27, 27), (-25, 38), (-16, 45), (-4, 47), (6, 46)], float)
seg = np.r_[0, np.cumsum(np.hypot(*np.diff(rough, axis=0).T))]
L = seg[-1]; ts = np.arange(0, L + 0.01, 3.0)
P = np.c_[np.interp(ts, seg, rough[:, 0]), np.interp(ts, seg, rough[:, 1])]
T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]
S = np.arange(-18, 18.01, 0.5); out = []
for p, t in zip(P, T):
    n = np.array([-t[1], t[0]]); inb = at(B, p[0] + S * n[0], p[1] + S * n[1]) > 0.5
    idx = np.where(inb)[0]
    if not idx.size: out.append(None); continue
    i0 = idx[np.argmin(abs(S[idx]))]; a = b = i0
    while a > 0 and inb[a - 1]: a -= 1
    while b < len(S) - 1 and inb[b + 1]: b += 1
    out.append((p, n, S[a], S[b]))
mids = np.array([o[0] + (o[2] + o[3]) / 2 * o[1] if o else [np.nan, np.nan] for o in out])
ok = ~np.isnan(mids[:, 0]); mids = mids[ok]; ends = [(o[2], o[3]) for o in out if o]
sm = np.c_[uniform_filter1d(mids[:, 0], 3, mode="nearest"), uniform_filter1d(mids[:, 1], 3, mode="nearest")]
T2 = np.gradient(sm, axis=0); T2 /= np.linalg.norm(T2, axis=1)[:, None]
res = []
for q, t in zip(sm, T2):
    n = np.array([-t[1], t[0]]); inb = at(B, q[0] + S * n[0], q[1] + S * n[1]) > 0.5
    i0 = np.argmin(abs(S)); a = b = i0
    while a > 0 and inb[a - 1]: a -= 1
    while b < len(S) - 1 and inb[b + 1]: b += 1
    wl, wr = -S[a], S[b]
    sl = lambda s0, s1: float(np.percentile(at(h, q[0] + np.linspace(s0, s1, 9) * n[0], q[1] + np.linspace(s0, s1, 9) * n[1]), 80))
    res.append([round(q[0], 2), round(q[1], 2), round(wl, 1), round(wr, 1), round(sl(-wl + 1, -wl + 9), 1), round(sl(-2.5, 2.5), 1), round(sl(wr - 9, wr - 1), 1)])
json.dump(res, open("spine.json", "w"))
print(len(res), "pts, length %.0f m" % L)
for r in res: print(r)
