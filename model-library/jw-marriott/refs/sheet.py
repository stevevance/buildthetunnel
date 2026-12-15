"""2x2 contact sheet, 1400 px wide. Usage: python3 -I sheet.py OUT.jpg IMG1 [IMG2 IMG3 IMG4]"""
import sys
from PIL import Image

out, files = sys.argv[1], sys.argv[2:6]
W = 700
cells = []
for f in files:
    im = Image.open(f).convert("RGB"); im.thumbnail((W, W)); cells.append(im)
H = max(c.height for c in cells)
sheet = Image.new("RGB", (2 * W, H * ((len(cells) + 1) // 2)), (40, 40, 40))
for i, c in enumerate(cells):
    sheet.paste(c, ((i % 2) * W + (W - c.width) // 2, (i // 2) * H))
sheet.save(out, quality=85)
print(out, sheet.size)
