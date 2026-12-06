#!/usr/bin/env python3
# python3 -I sheet.py <out.jpg> <width> <cols> <img> [<img> ...]: a contact sheet, each image fitted to its cell.
import sys
from PIL import Image
out, W, cols, files = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4:]
cw = W // cols; ims = [Image.open(f).convert("RGB") for f in files]
ch = max(int(cw * im.height / im.width) for im in ims)
rows = (len(ims) + cols - 1) // cols
S = Image.new("RGB", (cw * cols, ch * rows), (255, 255, 255))
for k, im in enumerate(ims):
    im.thumbnail((cw, ch)); S.paste(im, ((k % cols) * cw, (k // cols) * ch))
import os; os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
S.save(out, quality=85)
