# A 2x2 (or 2x3) contact sheet, 1400 px wide, of the given PNGs:  python3 -I sheet.py <out.jpg> <png> ...
import sys
from PIL import Image

out, files = sys.argv[1], sys.argv[2:]
W, H = 700, 394
s = Image.new("RGB", (W * 2, H * ((len(files) + 1) // 2)), "white")
for i, f in enumerate(files):
    im = Image.open(f).convert("RGB"); im.thumbnail((W, H)); s.paste(im, ((i % 2) * W, (i // 2) * H))
s.save(out, quality=82)
