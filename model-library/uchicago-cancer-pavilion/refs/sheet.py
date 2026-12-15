# python3 -I model-library/uchicago-cancer-pavilion/refs/sheet.py <out.jpg> <cols> <img> ...: a contact sheet at most 1400 px wide
import sys
from PIL import Image, ImageDraw
out, cols, files = sys.argv[1], int(sys.argv[2]), sys.argv[3:]
W = 1400 // cols
tiles = []
for f in files:
    im = Image.open(f).convert('RGB')
    im = im.resize((W, int(im.height * W / im.width)))
    ImageDraw.Draw(im).text((6, 6), f.split('/')[-1], fill=(255, 0, 0))
    tiles.append(im)
rows = [tiles[i:i + cols] for i in range(0, len(tiles), cols)]
H = [max(t.height for t in r) for r in rows]
sheet = Image.new('RGB', (W * cols, sum(H)), 'white')
y = 0
for r, h in zip(rows, H):
    for i, t in enumerate(r):
        sheet.paste(t, (i * W, y))
    y += h
sheet.save(out, quality=85)
print(out, sheet.size)
