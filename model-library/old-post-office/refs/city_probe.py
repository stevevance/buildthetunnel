#!/usr/bin/env python3
# python3 -I model-library/old-post-office/refs/city_probe.py <project root>: lists the city layer's buildings and roads near the Old
# Main Post Office (OSM-derived), in metres from LON0/LAT0 (x east, z south), and draws them over the LiDAR grid as a
# text raster (lidar-text.txt). Writes city-near.json.
import json, math, sys, os
ROOT = sys.argv[1]
HERE = os.path.join(ROOT, "refs/old-post-office")
LON0, LAT0, FILM = -87.6392, 41.8752, (-87.620063, 41.863968)
KX = 111320 * math.cos(math.radians(FILM[1]))
ox, oz = (LON0 - FILM[0]) * KX, (FILM[1] - LAT0) * 111070
out = {}
for f in ("city.js", "city-wide.js"):
    s = open(os.path.join(ROOT, "assets", f)).read()
    d = json.loads(s[s.index("export default ") + 15:s.rindex(";")])
    print(f, " ".join("%s:%s" % (k, len(v) if isinstance(v, list) else type(v).__name__) for k, v in d.items()))
    near = lambda p: any(abs(p[i] - ox) < 160 and abs(p[i + 1] - oz) < 200 for i in range(0, len(p), 2))
    loc = lambda p: [round(v - (oz if i % 2 else ox), 1) for i, v in enumerate(p)]
    bs = [b for b in d.get("buildings", []) if isinstance(b, dict) and b.get("p") and near(b["p"])]
    if bs: print(" building keys", list(bs[0].keys()))
    for b in bs:
        q = loc(b["p"]); X, Z = q[0::2], q[1::2]
        a = abs(sum(X[i] * Z[i + 1] - X[i + 1] * Z[i] for i in range(len(X) - 1))) / 2
        print(" B", {k: v for k, v in b.items() if k != "p"}, "n%d area %.0f x %.0f..%.0f z %.0f..%.0f" % (len(X), a, min(X), max(X), min(Z), max(Z)))
    rs = [r for r in d.get("roads", []) if isinstance(r, dict) and r.get("p") and near(r["p"])]
    for r in rs: print(" R", {k: v for k, v in r.items() if k != "p"}, loc(r["p"])[:12])
    out[f] = {"buildings": [dict(b, p=loc(b["p"])) for b in bs], "roads": [dict(r, p=loc(r["p"])) for r in rs]}
json.dump(out, open(os.path.join(HERE, "city-near.json"), "w"))
# text raster of DSM - DTM-median at 4 m, every other cell (8 m)
g = json.load(open(os.path.join(HERE, "lidar-grid.json")))
xs, zs, dsm, dtm = g["xs"], g["zs"], g["dsm"], g["dtm"]
n = len(xs); gr = sorted(v for v in dtm if v is not None); ground = gr[len(gr) // 2]
with open(os.path.join(HERE, "lidar-text.txt"), "w") as fo:
    fo.write("DSM minus %.2f m NAVD88 (DTM median); 8 m cells; columns x=%s\n" % (ground, " ".join("%3d" % x for x in xs[::2])))
    for j in range(0, len(zs), 2):
        fo.write("z%+5d " % zs[j] + " ".join("%3.0f" % (dsm[j * n + i] - ground) if dsm[j * n + i] is not None else "  ." for i in range(0, n, 2)) + "\n")
    fo.write("\nDTM minus ground\n")
    for j in range(0, len(zs), 2):
        fo.write("z%+5d " % zs[j] + " ".join("%3.0f" % (dtm[j * n + i] - ground) if dtm[j * n + i] is not None else "  ." for i in range(0, n, 2)) + "\n")
