#!/usr/bin/env python3
# McCormick Square: the LiDAR height above ground (DSM - 181.2 m) over the arena and hotels, 0-160 m as a colour ramp,
# 2x upscaled, with the footprints.json outlines in red and a 50 m tick grid from the module's centre. Prints the
# highest cells (local x, z from the centre) per 20 m block above 60 m.
#   python3 -I model-library/mccormick-square/refs/plot.py
import json, os, struct, zlib, math
HERE = os.path.dirname(os.path.abspath(__file__))
MP = os.path.join(HERE, "..", "mccormick-place")
W, S, E, N = -87.6245, 41.8460, -87.6080, 41.8575
NX, NY = 1370, 1277
LON0, LAT0 = -87.6200, 41.8530
BW, BS, BE, BN = -87.6235, 41.8508, -87.6165, 41.8550
d = open(os.path.join(MP, "private", "IL_Cook_DSM_2022.f32"), "rb").read(); dsm = struct.unpack("<" + "f" * (len(d) // 4), d)
i0, i1 = int((BW - W) / (E - W) * NX), int((BE - W) / (E - W) * NX)
j0, j1 = int((N - BN) / (N - S) * NY), int((N - BS) / (N - S) * NY)
w, h, K = i1 - i0, j1 - j0, 2
kx = 111320 * math.cos(math.radians(LAT0))
rgb = bytearray(w * K * h * K * 3)
def ramp(t):
    t = max(0, min(1, t)); return (int(255 * min(1, 2 * t)), int(255 * (1 - abs(2 * t - 1)) * 0.9 + 25 * t), int(255 * max(0, 1 - 2 * t) * 0.6 + 40))
peaks = {}
for j in range(h):
    for i in range(w):
        v = dsm[(j + j0) * NX + i + i0] - 181.2
        c = (0, 0, 0) if v != v else ramp(v / 160)
        for a in range(K):
            for b in range(K): rgb[((j * K + a) * w * K + i * K + b) * 3:((j * K + a) * w * K + i * K + b) * 3 + 3] = bytes(c)
        if v == v and v > 60:
            lon, lat = W + (i + i0 + .5) / NX * (E - W), N - (j + j0 + .5) / NY * (N - S)
            x, z = (lon - LON0) * kx, (LAT0 - lat) * 111070; key = (int(x // 20), int(z // 20))
            if v > peaks.get(key, (0,))[0]: peaks[key] = (round(v, 1), round(x), round(z))
def px(lon, lat): return ((lon - BW) / (BE - BW) * w * K, (BN - lat) / (BN - BS) * h * K)
def dot(x, y, c):
    x, y = int(x), int(y)
    if 0 <= x < w * K and 0 <= y < h * K: rgb[(y * w * K + x) * 3:(y * w * K + x) * 3 + 3] = c
for f in json.load(open(os.path.join(HERE, "footprints.json"))):
    r = f["ring"]
    for a, b in zip(r, r[1:]):
        x0, y0 = px(*a); x1, y1 = px(*b); n = int(max(abs(x1 - x0), abs(y1 - y0))) + 1
        for k in range(n + 1): dot(x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n, b"\xff\x20\x20")
for gx in range(-300, 301, 50):
    for gz in range(-250, 251, 50):
        x, y = px(LON0 + gx / kx, LAT0 - gz / 111070)
        for dd in range(-4, 5): dot(x + dd, y, b"\xff\xff\xff"); dot(x, y + dd, b"\xff\xff\xff")
raw = b"".join(b"\x00" + bytes(rgb[y * w * K * 3:(y + 1) * w * K * 3]) for y in range(h * K))
def ch(t, dd): return struct.pack(">I", len(dd)) + t + dd + struct.pack(">I", zlib.crc32(t + dd) & 0xffffffff)
open(os.path.join(HERE, "lidar-ndsm.png"), "wb").write(b"\x89PNG\r\n\x1a\n" + ch(b"IHDR", struct.pack(">IIBBBBB", w * K, h * K, 8, 2, 0, 0, 0)) + ch(b"IDAT", zlib.compress(raw, 6)) + ch(b"IEND", b""))
print("png", w * K, h * K)
for k, v in sorted(peaks.items(), key=lambda kv: -kv[1][0])[:25]: print(v)
