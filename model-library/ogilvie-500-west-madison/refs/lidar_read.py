"""Read lidar_grid.csv: an ASCII map of DSM above street level (every 6 m), and roof medians in boxes.
python3 -I lidar_read.py <csv> [x0,x1,z0,z1 ...]"""
import csv, sys, statistics as st
rows = list(csv.DictReader(open(sys.argv[1])))
G = 180.6
pts = {(int(r["x"]), int(r["z"])): (float(r["dtm"]), float(r["dsm"])) for r in rows}
xs = sorted({k[0] for k in pts}); zs = sorted({k[1] for k in pts})
if len(sys.argv) == 2:
    def ch(h):
        if h != h: return "?"
        for lim, c in [(1.5, "."), (4, ","), (6, ":"), (9, "-"), (12, "="), (16, "+"), (22, "*"), (30, "o"), (60, "O"), (100, "X")]:
            if h < lim: return c
        return "#"
    print("cols x =", xs[0], "..", xs[-1], "every 6;  . <1.5 , <4 : <6 - <9 = <12 + <16 * <22 o <30 O <60 X <100 # >=100 (m above 180.6)")
    for z in zs[::2]:
        print(f"{z:6d} " + "".join(ch(pts[(x, z)][1] - G) for x in xs[::2]))
for box in sys.argv[2:]:
    x0, x1, z0, z1 = map(float, box.split(","))
    sel = [v for k, v in pts.items() if x0 <= k[0] <= x1 and z0 <= k[1] <= z1]
    dsm = sorted(v[1] for v in sel); dtm = sorted(v[0] for v in sel)
    q = lambda a, p: a[int(p * (len(a) - 1))]
    print(box, "n", len(sel), "DSM p10/50/90/max", *(round(q(dsm, p) - G, 1) for p in (0.1, 0.5, 0.9, 1.0)), "DTM p50", round(q(dtm, 0.5), 2))
