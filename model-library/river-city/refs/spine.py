# River City: the S's spine (River Road's line), its half widths and its bays. v3 (2026-12-23), after the squeeze was undone.
# The spine is the middle of OSM's outline of the S (148788175), which the re-placed 2022 LiDAR matches; a rough line is
# refined against it. The narrow bays ("pods", 28 of them) are read off Goldberg's park plan (sheet A-8, private/), laid on the
# LiDAR; each one's roof height, and that of the wide bay after it, is the LiDAR's median there. Writes spine.json and
# plan-v3-overlay.png (LiDAR, OSM's outline in white, the model's plan in red and orange). python3.11 spine.py
from lidar_grid import *
from scipy.ndimage import uniform_filter1d, map_coordinates
el = {e["id"]: e for e in osm}
ring = loc(el[148788175]["geometry"])
rough = np.array([(-12, -55), (5, -55), (18, -48), (23, -30), (20, -12), (8, -1), (-8, 5), (-22, 15), (-26, 28), (-20, 43), (-8, 53), (8, 54)], float)
def resample(P, step):
    s = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; t = np.linspace(0, s[-1], int(round(s[-1] / step)) + 1)
    return np.c_[np.interp(t, s, P[:, 0]), np.interp(t, s, P[:, 1])]
def normals(P):
    T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; return T, np.c_[-T[:, 1], T[:, 0]]
A, B = ring[:-1], ring[1:]
def cast(p, n):            # nearest crossings of the outline either way along the normal
    d = B - A; den = n[0] * d[:, 1] - n[1] * d[:, 0]; den[abs(den) < 1e-9] = 1e-9; q = A - p
    s = (q[:, 0] * d[:, 1] - q[:, 1] * d[:, 0]) / den; u = (q[:, 0] * n[1] - q[:, 1] * n[0]) / den
    s = s[(u >= 0) & (u <= 1)]; return (-s[s < 0]).min(initial=99), s[s > 0].min(initial=99)
P = resample(rough, 2.5)
for it in range(12):
    T, Nn = normals(P); w = np.array([cast(p, n) for p, n in zip(P, Nn)]); ok = (w < 24).all(1)
    sh = np.where(ok, (w[:, 1] - w[:, 0]) / 2, 0); P = P + np.clip(sh, -3, 3)[:, None] * Nn * 0.7
    P = np.c_[uniform_filter1d(P[:, 0], 5, mode="nearest"), uniform_filter1d(P[:, 1], 5, mode="nearest")] if it < 10 else P
    # run the ends out to the tips' walls
    for e, nb in ((0, 2), (-1, -3)):
        t = P[e] - P[nb]; t /= np.linalg.norm(t); d = cast(P[nb], t)[1]; 
        if d < 20: P[e] = P[nb] + t * d
    P = resample(P, 2.5)
# the ends: each curve is an arc, so carry its circle on to the tip's wall (x = -10.8 north, 8.2 south)
def circ(Q):
    s = np.linalg.lstsq(np.c_[2 * Q, np.ones(len(Q))], (Q ** 2).sum(1), rcond=None)[0]; return s[:2], float(np.sqrt(s[2] + (s[:2] ** 2).sum()))
def tip(Q, last, x_end):
    c, r = circ(Q); print("arc centre", c.round(1), "radius", round(r, 1)); a = np.arctan2(*(last - c)[::-1]); best = []
    for sgn in (1, -1):
        th = a + sgn * np.arange(0, 2.4, 0.005); q = c + r * np.c_[np.cos(th), np.sin(th)]; k = np.argmax((q[:, 0] - x_end) * np.sign(x_end) > 0); best.append(q[:k] if k else q)
    return min(best, key=len)
n0, n1 = 14, len(P) - 15
P = resample(np.r_[tip(P[14:34], P[n0], -10.8)[::-1], P[n0 + 1:n1], tip(P[n1 - 20:n1 + 1], P[n1], 8.2)], 2.5)
T, Nn = normals(P); w = np.array([cast(p, n) for p, n in zip(P, Nn)])
for c in (0, 1):
    v = w[:, c]; m = np.median(v); v = np.where(abs(v - m) > 3.5, m, v); w[:, c] = uniform_filter1d(v, 5, mode="nearest")
print("spine", len(P), "half widths", w.min(0).round(1), w.max(0).round(1))
at = lambda x, z: map_coordinates(h, [(np.asarray(z) - Z[0, 0]) / (Z[1, 0] - Z[0, 0]), (np.asarray(x) - X[0, 0]) / (X[0, 1] - X[0, 0])], order=1)
PLAN = [(182,390),(188,320),(219,255),(268,205),(330,175),(402,170),(470,187),(527,227),(568,291),(588,353),(615,418),(692,441),(765,410),(783,334),
        (290,382),(310,305),(375,272),(448,293),(483,363),(500,430),(541,487),(600,527),(669,535),(739,540),(800,511),(850,457),(880,396),(888,325)]
to_local = lambda px, py: np.array([64 - (710 - py) * 0.182, 37 - (px - 322) * 0.182])
fine = resample(P, 0.25); ff = np.linspace(0, len(P) - 1, len(fine))
def frame(f):
    i = min(len(P) - 2, max(0, int(f))); u = f - i; n = Nn[i] * (1 - u) + Nn[i + 1] * u; n /= np.linalg.norm(n)
    return P[i] * (1 - u) + P[i + 1] * u, n, w[i] * (1 - u) + w[i + 1] * u
sides = [[], []]
for q in PLAN:
    p = to_local(*q); i = np.argmin(np.hypot(*(fine - p).T)); f = ff[i]; c, n, ww = frame(f); sides[1 if (p - c) @ n > 0 else 0].append(f)
out = {"spine": [], "pods": []}
def med(f, side, hw=1.6):
    c, n, ww = frame(f); s = 1 if side else -1; t = np.array([n[1], -n[0]]); o = np.linspace(3.5, 10.5, 12)
    pts = [c + s * n * (ww[side] - a) + t * b for a in o for b in np.linspace(-hw, hw, 5)]; return float(np.median(at(*np.array(pts).T)))
for sd in (0, 1):
    fs = sorted(sides[sd]); n = len(P) - 1
    fs = [min(n - 1.25, max(1.25, f)) for f in fs]; fs[0] = 1.25; fs[-1] = n - 1.25          # the end bays stand at the tips' walls
    row = [[round(float(f), 2), round(med(f, sd), 1), round(med((f + (fs[k + 1] if k + 1 < len(fs) else n)) / 2, sd, 0.8), 1)] for k, f in enumerate(fs)]
    print("side", sd, len(row), row); out["pods"].append(row)
sky = [[round(float(np.median(at(*(p + nn * s + np.outer(np.linspace(-1.2, 1.2, 5), [nn[1], -nn[0]])).T))), 1) for s in (-6, -3, 0, 3, 6)] for p, nn in zip(P, Nn)]
print("roofs across River Road (-6 -3 0 3 6 m)"); print(sky[::4])
out["spine"] = [[round(float(v), 1) for v in (*p, *ww)] for p, ww in zip(P, w)]
json.dump(out, open(f"{HERE}/spine.json", "w"))
if __name__ == "__main__":
    im, to = plot(6); d = ImageDraw.Draw(im); d.line(to(ring), fill="white", width=4)
    band = np.r_[P - Nn * w[:, :1], (P + Nn * w[:, 1:])[::-1]]; d.line(to([*band, band[0]]), fill="red", width=2); d.line(to(P), fill="red", width=1)
    for sd in (0, 1):
        for k, (f, a, b) in enumerate(out["pods"][sd]):
            c, n, ww = frame(f); s = 1 if sd else -1; t = np.array([n[1], -n[0]]); q = [c + s * n * (ww[sd] + o) + t * e for o, e in ((.4, -3), (.4, 3), (-12, 3), (-12, -3), (.4, -3))]
            d.line(to(q), fill="orange", width=2); m = to([c + s * n * (ww[sd] - 6)])[0]; d.text((m[0] - 12, m[1] - 6), f"{sd}.{k} {a:.0f}", fill="white")
    im.save(f"{HERE}/plan-v3-overlay.png")
