# Contact sheet: python3 sheet.py out.jpg cols cellw cellh in1 in2 ...
import sys
from PIL import Image
out, cols, cw, ch = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
ims = sys.argv[5:]
rows = (len(ims) + cols - 1) // cols
S = Image.new("RGB", (cols * cw, rows * ch), (30, 30, 30))
for i, p in enumerate(ims):
    im = Image.open(p).convert("RGB")
    im.thumbnail((cw - 6, ch - 6))
    S.paste(im, ((i % cols) * cw + 3, (i // cols) * ch + 3))
S.save(out, quality=85)
