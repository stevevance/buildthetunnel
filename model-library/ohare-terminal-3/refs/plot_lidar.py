# python3 -I model-library/ohare-terminal-3/refs/plot_lidar.py <lidar-grid.csv> <out.png> <base_m> [step] [x0 z0 x1 z1]
# Paints each DSM sample as a cell coloured by height above base (0-20 m, banded every 1 m), with a 50 m grid.
import csv, sys
from PIL import Image, ImageDraw
rows = list(csv.DictReader(open(sys.argv[1])))
base = float(sys.argv[3]); st = float(sys.argv[4]) if len(sys.argv) > 4 else 6
x0, z0, x1, z1 = map(float, sys.argv[5:9]) if len(sys.argv) > 8 else (-340, -320, 340, 360)
W = 1400; s = W / (x1 - x0); H = int((z1 - z0) * s)
im = Image.new("RGB", (W, H), "white"); d = ImageDraw.Draw(im)
P = lambda x, z: ((x - x0) * s, (z - z0) * s)
def col(h):
    if h < 0.5: return (40, 40, 40)
    t = max(0, min(1, h / 20)); k = int(h) % 2
    r, g, b = int(255 * t), int(255 * (1 - abs(t - 0.5) * 2)), int(255 * (1 - t))
    return (r, g, b) if k else (int(r * .8), int(g * .8), int(b * .8))
for r in rows:
    if not r["dsm_m"]: continue
    x, z, h = float(r["x"]), float(r["z"]), float(r["dsm_m"]) - base
    d.rectangle([P(x - st / 2, z - st / 2), P(x + st / 2, z + st / 2)], fill=col(h))
for g in range(int(x0 // 50) * 50, int(x1) + 1, 50):
    d.line([P(g, z0), P(g, z1)], fill=(200, 200, 200)); d.text(P(g + 1, z0 + 2), str(g), fill=(0, 0, 0))
for g in range(int(z0 // 50) * 50, int(z1) + 1, 50):
    d.line([P(x0, g), P(x1, g)], fill=(200, 200, 200)); d.text(P(x0 + 1, g + 1), str(g), fill=(0, 0, 0))
for i in range(21):
    d.rectangle([10 + i * 30, H - 30, 38 + i * 30, H - 10], fill=col(i + 0.5)); d.text((14 + i * 30, H - 44), str(i), fill=(0, 0, 0))
im.save(sys.argv[2])
