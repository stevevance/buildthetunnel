# Fit the Lake St elevated's axis from lidar-grid.json, then sample heights in the line's frame (s along, t across).
#   python3 -I model-library/hub32-kedzie/refs/lidar-fit.py model-library/hub32-kedzie/refs/lidar-grid.json
import json, math, sys
d = json.load(open(sys.argv[1])); H = d["hgt"]; w, h = d["w"], d["h"]
W, S, E, N = d["bbox"]
kx = (E - W) / w; ky = (N - S) / h            # degrees per pixel
KX = 111320 * math.cos(math.radians((S + N) / 2)); KY = 111070
mpx, mpy = kx * KX, ky * KY
# deck pixels: 5.5-7 m; take each column's deck-band middle (the band nearest the expected line), x 0-140 and 300-440 m
pts = []
for x in list(range(10, 140, 4)) + list(range(310, w - 10, 4)):
    ys = [y for y in range(h) if 5.6 <= H[y][x] <= 6.8]
    ys = [y for y in ys if 0.3 * h < y < 0.85 * h]
    if len(ys) >= 3:
        ys.sort(); m = ys[len(ys) // 2]
        pts.append((x * mpx, m * mpy))
n = len(pts); sx = sum(p[0] for p in pts); sy = sum(p[1] for p in pts)
sxx = sum(p[0] ** 2 for p in pts); sxy = sum(p[0] * p[1] for p in pts)
b = (n * sxy - sx * sy) / (n * sxx - sx * sx); a = (sy - b * sx) / n
print("metres per pixel %.3f x %.3f; %d columns fitted" % (mpx, mpy, n))
print("axis: z_south = %.2f + %.4f x  -> %.2f deg %s of east, heading east" % (a, b, abs(math.degrees(math.atan(b))), "south" if b > 0 else "north"))
xk = (-87.7063 - W) * KX
zk = a + b * xk
print("axis at Kedzie Ave (lon -87.7063): lat %.6f" % (N - zk / KY))
ang = math.atan(b)
def at(s, t):
    x = xk + s * math.cos(ang) - t * math.sin(ang); z = zk + s * math.sin(ang) + t * math.cos(ang)
    i, j = int(round(x / mpx)), int(round(z / mpy))
    return H[j][i] if 0 <= i < w and 0 <= j < h else float("nan")
print("t (m, + south) across, by s (m east of Kedzie):")
ts = list(range(-14, 15, 2))
print("   s  " + " ".join("%5d" % t for t in ts))
for s in range(-150, 151, 10):
    print("%5d " % s + " ".join("%5.1f" % at(s, t) for t in ts))
