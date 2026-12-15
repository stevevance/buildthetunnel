#!/usr/bin/env python3
# McCormick Place: the 2022 Cook County LiDAR (ISGS IL_Cook_DSM_2022 / IL_Cook_DTM_2022) over the whole complex as 1 m
# grids (exportImage, uncompressed or deflate F32 TIFF, read with the standard library only), saved to private/*.f32,
# plus lidar-ndsm.png (height above the median ground, 0-50 m, grey) with the city files' OSM outlines in red.
#   python3 -I model-library/mccormick-place/refs/lidar_grid.py
import json, os, struct, urllib.request, urllib.parse, zlib, math
HERE = os.path.dirname(os.path.abspath(__file__))
W, S, E, N = -87.6245, 41.8460, -87.6080, 41.8575
NX, NY = 1370, 1277
FT = 0.3048006096
os.makedirs(os.path.join(HERE, "private"), exist_ok=True)

def read_tiff(b):
    le = b[:2] == b"II"; e = "<" if le else ">"
    off = struct.unpack(e + "I", b[4:8])[0]
    n = struct.unpack(e + "H", b[off:off + 2])[0]; tags = {}
    for i in range(n):
        t, typ, cnt, val = struct.unpack(e + "HHII", b[off + 2 + i * 12: off + 14 + i * 12])
        size = {3: 2, 4: 4, 16: 8}.get(typ, 4)
        if cnt * size <= 4:
            vals = [struct.unpack(e + ("H" if typ == 3 else "I"), b[off + 10 + i * 12 + k * size: off + 10 + i * 12 + (k + 1) * size])[0] for k in range(cnt)]
        else:
            fmt = "H" if typ == 3 else ("Q" if typ == 16 else "I")
            vals = list(struct.unpack(e + fmt * cnt, b[val: val + cnt * size]))
        tags[t] = vals
    w, h = tags[256][0], tags[257][0]; comp = tags.get(259, [1])[0]
    out = [0.0] * (w * h)
    def dec(chunk):
        return zlib.decompress(chunk) if comp in (8, 32946) else chunk
    if 322 in tags:  # tiled
        tw, th = tags[322][0], tags[323][0]; offs, cnts = tags[324], tags[325]
        tx = (w + tw - 1) // tw
        for k, (o, c) in enumerate(zip(offs, cnts)):
            d = dec(b[o:o + c]); a = struct.unpack(e + "f" * (len(d) // 4), d)
            r0, c0 = (k // tx) * th, (k % tx) * tw
            for r in range(th):
                if r0 + r >= h: break
                for cc in range(tw):
                    if c0 + cc < w: out[(r0 + r) * w + c0 + cc] = a[r * tw + cc]
    else:
        rows = tags.get(278, [h])[0]; offs, cnts = tags[273], tags[279]; k = 0
        for o, c in zip(offs, cnts):
            d = dec(b[o:o + c]); a = struct.unpack(e + "f" * (len(d) // 4), d)
            out[k:k + len(a)] = a; k += len(a)
    return w, h, comp, out

# v2 FIX: with imageSR=4326 and a size whose aspect isn't the bbox's (in degrees), the server keeps square pixels in
# degrees and WIDENS the extent (here north-south: 1277 rows x 1.2044e-5 deg = 0.01538 deg, not 0.0115). v1 read the
# image against the requested bbox, which squeezed every z by ~0.75 about z = 72. The grid is now always read against
# the extent the exportImage JSON returns, saved beside the grid as private/<svc>.extent.json; use ij() / at_xz().
def _request(svc):
    q = urllib.parse.urlencode(dict(bbox=f"{W},{S},{E},{N}", bboxSR=4326, imageSR=4326, size=f"{NX},{NY}", format="tiff",
        pixelType="F32", compression="None", interpolation="RSP_BilinearInterpolation", f="json")).encode()
    return json.load(urllib.request.urlopen(f"https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/{svc}/ImageServer/exportImage", q, timeout=120))

def extent(svc):
    f = os.path.join(HERE, "private", svc + ".extent.json")
    if not os.path.exists(f):
        r = _request(svc); e = r["extent"]
        json.dump(dict(xmin=e["xmin"], ymin=e["ymin"], xmax=e["xmax"], ymax=e["ymax"], width=r.get("width"), height=r.get("height")), open(f, "w"))
    return json.load(open(f))

def ij(svc, lon, lat):
    """column, row (floats, pixel centres at +0.5) of lon/lat in the grid, against the RETURNED extent"""
    e = extent(svc)
    return (lon - e["xmin"]) / (e["xmax"] - e["xmin"]) * NX, (e["ymax"] - lat) / (e["ymax"] - e["ymin"]) * NY

def grab(svc):
    f = os.path.join(HERE, "private", svc + ".f32")
    extent(svc)
    if os.path.exists(f):
        d = open(f, "rb").read(); return list(struct.unpack("<" + "f" * (len(d) // 4), d))
    r = _request(svc)
    b = urllib.request.urlopen(r["href"], timeout=120).read()
    w, h, comp, a = read_tiff(b)
    print(svc, w, h, "compression", comp)
    a = [v * FT if -1e4 < v < 1e5 else float("nan") for v in a]
    open(f, "wb").write(struct.pack("<" + "f" * len(a), *a))
    return a

def png(path, w, h, rgb):
    raw = b"".join(b"\x00" + bytes(rgb[y * w * 3:(y + 1) * w * 3]) for y in range(h))
    def ch(t, d): return struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d) & 0xffffffff)
    open(path, "wb").write(b"\x89PNG\r\n\x1a\n" + ch(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 2, 0, 0, 0)) + ch(b"IDAT", zlib.compress(raw, 6)) + ch(b"IEND", b""))

if __name__ == "__main__":
    dsm, dtm = grab("IL_Cook_DSM_2022"), grab("IL_Cook_DTM_2022")
    g = sorted(v for v in dtm if v == v); ground = g[len(g) // 2]
    print("DTM NAVD88 m: 10%% %.2f median %.2f 90%% %.2f" % (g[len(g) // 10], ground, g[9 * len(g) // 10]))
    rgb = bytearray(NX * NY * 3)
    for i, v in enumerate(dsm):
        t = 0 if v != v else max(0, min(255, int((v - ground) / 50 * 255)))
        rgb[i * 3:i * 3 + 3] = bytes((t, t, t))
    fp = json.load(open(os.path.join(HERE, "footprints.json")))
    def px(lon, lat): return ij("IL_Cook_DSM_2022", lon, lat)
    seen = set()
    for f in ("city.js", "city-corridor.js"):
        for bld in fp[f]["list"]:
            ring = bld["ring"]; key = tuple(ring[0])
            if key in seen: continue
            seen.add(key)
            for (a, b2) in zip(ring, ring[1:]):
                x0, y0 = px(*a); x1, y1 = px(*b2); n = int(max(abs(x1 - x0), abs(y1 - y0))) + 1
                for k in range(n + 1):
                    x, y = int(x0 + (x1 - x0) * k / n), int(y0 + (y1 - y0) * k / n)
                    if 0 <= x < NX and 0 <= y < NY: rgb[(y * NX + x) * 3:(y * NX + x) * 3 + 3] = b"\xff\x30\x30"
    # a 100 m grid of ticks from the brief's centre (-87.6155, 41.8524)
    kx = 111320 * math.cos(math.radians(41.8524))
    for gx in range(-700, 701, 100):
        for gz in range(-700, 701, 100):
            x, y = px(-87.6155 + gx / kx, 41.8524 - gz / 111070)
            for d in range(-3, 4):
                for (xx, yy) in ((int(x) + d, int(y)), (int(x), int(y) + d)):
                    if 0 <= xx < NX and 0 <= yy < NY: rgb[(yy * NX + xx) * 3:(yy * NX + xx) * 3 + 3] = b"\x30\xff\x30"
    png(os.path.join(HERE, "lidar-ndsm.png"), NX, NY, rgb)
    print("ground", round(ground, 2))
