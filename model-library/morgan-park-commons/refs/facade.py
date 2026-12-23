"""Reads the windows off the ordinance's building elevations (private/web/k23..k26.png: pages 23-26 of the final plans at 300 dpi,
10 px to a foot; not in the repo) and writes facade.json. For each side: [glass from, glass to, bottom, top, recess from, recess to]
in feet from the left end of the wall as seen from outside, and above grade.
Run: uv run --no-project --with numpy --with scipy --with pillow python facade.py"""
import json, os
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
here = os.path.dirname(os.path.abspath(__file__)); web = here + "/../private/web/"
# side: page, y range that ends below the ground line, x range of the walls
R = {"a1e": (24, 380, 880, 740, 2760), "a2e": (24, 1230, 1770, 740, 2760), "a1w": (26, 360, 900, 740, 2760), "a2w": (26, 1180, 1740, 740, 2760),
     "a1n": (23, 370, 900, 1310, 2060), "a2n": (23, 1200, 1730, 1310, 2060), "a1s": (25, 370, 900, 1310, 2060), "a2s": (25, 1200, 1770, 1310, 2060)}
out = {}; marks = {}
for k, (pg, y0, y1, x0, x1) in R.items():
    a = np.array(Image.open(f"{web}k{pg}.png").convert("L")).astype(int)[y0:y1, x0:x1]
    low = (nd.minimum_filter1d(a, 9, axis=0) < 100).mean(1); g = 380 + int(np.argmax(low[380:])) + 1     # the ground line, on a slightly tilted scan
    walls = np.where((a[g - 330:g - 200] < 200).mean(0) > .5)[0]; w0, w1 = int(walls[0]), int(walls[-1])
    lab, n = nd.label(a > 196); found = []
    for i, s in enumerate(nd.find_objects(lab)):
        h, w = s[0].stop - s[0].start, s[1].stop - s[1].start
        if not (25 < h < 130 and 9 < w < 140 and s[0].stop < g + 3 and (lab[s] == i + 1).sum() > .72 * h * w): continue
        yt, yb, l, r = s[0].start, s[0].stop, s[1].start, s[1].stop
        lo, hi = l, r                                                             # the recess: follow the dark line along its foot
        for y in range(yb - 2, min(yb + 8, len(a))):
            row = a[y] < 105; L, H = l + 2, r - 2
            if row[L:H].mean() < .8: continue
            gap = 0
            while L > 0 and gap < 3: L -= 1; gap = 0 if row[L] else gap + 1
            L += gap; gap = 0
            while H < len(row) - 1 and gap < 3: H += 1; gap = 0 if row[H] else gap + 1
            H -= gap; lo, hi = min(lo, L), max(hi, H)
        found.append([round((v) / 10, 1) for v in (l - w0, r - w0, g - yb, g - yt, lo - w0, hi - w0)])
    found.sort(key=lambda b: (-round(b[2] / 3), b[0]))
    out[k] = {"width": (w1 - w0) / 10, "top": g / 10, "win": found}; marks[k] = (pg, y0 + g, x0 + w0, found)
    print(k, "width", (w1 - w0) / 10, "x0", x0 + w0, "ground", y0 + g)
    if __name__ == "__main__":
        last = None
        for b in found:
            key = round(b[2] / 3)
            if key != last: print("\n  y%.1f-%.1f:" % (b[2], b[3]), end=" "); last = key
            print("%g-%g[%g-%g]" % (b[0], b[1], b[4], b[5]), end=" ")
        print()
json.dump(out, open(here + "/facade.json", "w"))
for pg in (23, 24, 25, 26):
    im = Image.open(f"{web}k{pg}.png").convert("RGB"); d = ImageDraw.Draw(im)
    for p, g, x, f in marks.values():
        if p == pg:
            for b in f: d.rectangle([x + b[4] * 10, g - b[3] * 10, x + b[5] * 10, g - b[2] * 10], outline=(0, 90, 255), width=2); d.rectangle([x + b[0] * 10, g - b[3] * 10, x + b[1] * 10, g - b[2] * 10], outline=(255, 0, 0), width=3)
    im.save(f"{web}g{pg}.png")
