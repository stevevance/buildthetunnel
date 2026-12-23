"""Reads the window sashes off the architect's elevations (private/web/u08.jpg, not in the repo) and writes facade.json:
for each side and window row, [from, to, has-a-low-bar] for every sash, in feet along the wall."""
import json, os
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__))
im = Image.open(here + "/../private/web/u08.jpg").convert("L"); px = im.load()
S = 1692 / 230.2 / 2000 * 1330                     # pixels per foot, from the south side's width
def runs(x0, x1, y0, y1, th=135):
    out = []; start = None
    for x in range(x0, x1 + 1):
        col = [px[x, y] for y in range(y0, y1)]; lit = sum(v > th for v in col) > 0.7 * len(col)
        if lit and start is None: start = x
        if not lit and start is not None:
            if x - start >= 5: out.append((start, x))
            start = None
    return out
# side: left wall edge, right wall edge, ground line (pixels in u08), direction
k, k2 = 1330 / 2000, 700 / 1000
SIDES = {"S": (720 + 68 * k, 720 + 1760 * k, 80 + 849 * k), "N": (720 + 75 * k, 720 + 1766 * k, 820 + 856 * k),
         "W": (30 + 136 * k2, 30 + 660 * k2, 80 + 807 * k2), "E": (30 + 90 * k2, 30 + 612 * k2, 820 + 813 * k2)}
ROWS = {8: (81.0, 87.6), 7: (69.8, 76.5), 6: (58.5, 65.2), 5: (47.3, 54.0), 4: (36.2, 42.9), 3: (25.2, 31.7), 2: (11.2, 17.3)}
res = {}
for s, (x0, x1, g) in SIDES.items():
    res[s] = {}
    for f, (lo, hi) in ROWS.items():
        if f == 2 and s in "EW": continue
        yt = round(g - (hi - 1.0) * S); ym = round(g - (lo + 2.9) * S)
        L = []
        for a, b in runs(round(x0), round(x1), yt, ym):
            low = [min(px[x, y] for x in range(a + 2, b - 2)) for y in range(round(g - (lo + 2.7) * S), round(g - (lo + 1.0) * S))] or [200]
            mean = [sum(px[x, y] for x in range(a + 1, b - 1)) / (b - a - 2) for y in range(round(g - (lo + 2.7) * S), round(g - (lo + 1.0) * S))]
            L.append([round((a - x0) / S, 1), round((b - x0) / S, 1), int(min(mean) < 125)])
        res[s][f] = L
json.dump(res, open(here + "/facade.json", "w"))
for s in res:
    for f in res[s]: print(s, f, len(res[s][f]), " ".join(f"{a}-{b}{'*' if o else ''}" for a, b, o in res[s][f]))
