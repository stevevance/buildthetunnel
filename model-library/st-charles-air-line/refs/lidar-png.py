# Draw a lidar-grid CSV as a PNG height map (no matplotlib on the droplet): DTM on top, DSM below, 176-192 m NAVD88
# from dark blue to white, with the OSM rail ways from osm-ways.json in red and a grid line every 0.001 degrees.
#   python3 -I model-library/st-charles-air-line/refs/lidar-png.py grid.csv out.png [scale] [osm-ways.json]
import csv, sys, zlib, struct, json
rows = list(csv.DictReader(open(sys.argv[1])))
scale = int(sys.argv[3]) if len(sys.argv) > 3 else 3
lons = sorted({float(r["lon"]) for r in rows}); lats = sorted({float(r["lat"]) for r in rows}, reverse=True)
ix = {v: i for i, v in enumerate(lons)}; iy = {v: j for j, v in enumerate(lats)}
nx, ny = len(lons), len(lats)
# keep the cells square on the ground: stretch rows by the ratio of cell sizes
dlon = (lons[-1] - lons[0]) / (nx - 1) * 0.7445; dlat = (lats[0] - lats[-1]) / (ny - 1)
sy = scale * dlat / dlon
H = int(ny * sy) * 2 + 4; W = nx * scale
img = [[(255, 255, 255)] * W for _ in range(H)]
def col(v):
    if v is None: return (255, 0, 255)
    t = max(0.0, min(1.0, (v - 176) / 16))
    stops = [(0, (20, 20, 90)), (0.25, (30, 120, 200)), (0.45, (60, 190, 90)), (0.6, (230, 220, 60)), (0.8, (230, 120, 40)), (1, (255, 255, 255))]
    for (a, ca), (b, cb) in zip(stops, stops[1:]):
        if t <= b:
            u = (t - a) / (b - a); return tuple(int(ca[k] + (cb[k] - ca[k]) * u) for k in range(3))
grid = {}
for r in rows:
    f = lambda s: None if s in ("", "None") else float(s)
    grid[(ix[float(r["lon"])], iy[float(r["lat"])])] = (f(r["dtm_m"]), f(r["dsm_m"]))
hh = int(ny * sy)
for (i, j), (a, b) in grid.items():
    for k, v in ((0, a), (1, b)):
        c = col(v)
        for y in range(int(j * sy), int((j + 1) * sy)):
            for x in range(i * scale, (i + 1) * scale):
                img[y + k * (hh + 4)][x] = c
def px(lon, lat):
    return int((lon - lons[0]) / (lons[-1] - lons[0]) * (W - 1)), int((lats[0] - lat) / (lats[0] - lats[-1]) * (hh - 1))
# grid lines every 0.001 degrees
g = round(lons[0], 3)
while g <= lons[-1]:
    x, _ = px(g, lats[0])
    if 0 <= x < W:
        for y in range(H): img[y][x] = (0, 0, 0) if y % 6 < 3 else img[y][x]
    g += 0.001
g = round(lats[-1], 3)
while g <= lats[0]:
    _, y = px(lons[0], g)
    if 0 <= y < hh:
        for x in range(W):
            if x % 6 < 3: img[y][x] = (0, 0, 0); img[y + hh + 4][x] = (0, 0, 0)
    g += 0.001
if len(sys.argv) > 4:
    for e in json.load(open(sys.argv[4]))["elements"]:
        g = e["geometry"]
        for p, q in zip(g, g[1:]):
            for s in range(40):
                u = s / 40; x, y = px(p["lon"] + (q["lon"] - p["lon"]) * u, p["lat"] + (q["lat"] - p["lat"]) * u)
                if 0 <= x < W and 0 <= y < hh: img[y][x] = (255, 0, 0)
raw = b"".join(b"\x00" + bytes(v for p in row for v in p) for row in img)
def chunk(t, d): return struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d) & 0xffffffff)
open(sys.argv[2], "wb").write(b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", W, H, 8, 2, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(raw, 6)) + chunk(b"IEND", b""))
print(W, "x", H, "lon", lons[0], lons[-1], "lat", lats[-1], lats[0])
