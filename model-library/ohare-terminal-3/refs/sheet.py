# python3 -I model-library/ohare-terminal-3/refs/sheet.py <out.jpg> <cols> <img> [<img> ...]: contact sheet at most 1400 px wide, labelled
import sys, os
from PIL import Image, ImageDraw
out, cols, files = sys.argv[1], int(sys.argv[2]), sys.argv[3:]
cw = 1400 // cols; ims = []
for f in files:
    im = Image.open(f).convert("RGB"); im.thumbnail((cw, cw * 2)); ims.append((os.path.basename(f), im))
rows = [ims[i:i + cols] for i in range(0, len(ims), cols)]
H = sum(max(i.height for _, i in r) for r in rows)
sheet = Image.new("RGB", (cw * cols, H), "white"); d = ImageDraw.Draw(sheet); y = 0
for r in rows:
    for k, (n, im) in enumerate(r):
        sheet.paste(im, (k * cw, y)); d.text((k * cw + 4, y + 4), n, fill=(255, 0, 0))
    y += max(i.height for _, i in r)
sheet.save(out, quality=85)
