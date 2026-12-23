"""Draws the model's building outlines (pink) and the 2025 County lot lines (yellow) over the County's 2025 aerial (EPSG:3435 feet).
usage: python3 plan_check.py <aerial.jpg exported for BOX> <out.jpg>   u, v are the model's own feet"""
import math, sys
from PIL import Image, ImageDraw
BOX = (1171669.287, 1899358.371, 1171975.1536, 1899798.0542)
O, T = (1171820, 1899480), math.radians(1.6)     # the state plane's grid stands 0.46 degrees off true north here, so 1.6 = 1.14 + 0.46
FOOT = [[[-59.6, -77.1], [-49.4, -86.2], [-43.1, -86.2], [-43.1, -98.7], [-26, -98.7], [-26, -102], [80, -102], [80, -106], [98, -106], [98, -33], [80, -33], [80, -37], [-26, -37], [-43.1, -40], [-43.1, -53], [-49.4, -53], [-59.6, -62.6]],
        [[-100.2, -88], [-84, -93.5], [-61, -93.5], [-61, -18.3], [-100.2, -18.3]], [[73, -33], [86, -33], [86, 31], [73, 31]], [[5, 25], [62, 25], [62, 31], [95, 31], [97.4, 50], [97.4, 221.6], [5, 221.6]],
        [[7, 221.6], [97.4, 221.6], [97.4, 293], [7, 293]], [[-92.6, 124.5], [-2.4, 124.5], [-2.4, 293], [-104.8, 293], [-104.8, 271], [-92.6, 271]]]
LOTS = [[(1171717, 1899375.7), (1171919.2, 1899380.6), (1171912.2, 1899589.9), (1171710.9, 1899584.9)], [(1171912.2, 1899589.9), (1171906, 1899779.1), (1171704.8, 1899774.2)]]
im = Image.open(sys.argv[1]).convert("RGB"); W, H = im.size; d = ImageDraw.Draw(im)
px = lambda x, y: ((x - BOX[0]) / (BOX[2] - BOX[0]) * W, (BOX[3] - y) / (BOX[3] - BOX[1]) * H)
for l in LOTS: d.line([px(*p) for p in l], fill=(255, 220, 0), width=3)
for r in FOOT: d.line([px(O[0] + u * math.cos(T) - v * math.sin(T), O[1] + u * math.sin(T) + v * math.cos(T)) for u, v in r + r[:1]], fill=(255, 0, 200), width=4)
im.resize((W * 3 // 5, H * 3 // 5)).save(sys.argv[2], quality=88)
