# Contact sheet: python3 model-library/hub32-kedzie/refs/sheet.py out.jpg width img1 img2 [img3 img4]  (2x2 grid)
import sys
from PIL import Image
out, W, files = sys.argv[1], int(sys.argv[2]), sys.argv[3:]
cw = W // 2
ims = [Image.open(f).convert("RGB") for f in files]
for im in ims:
    im.thumbnail((cw, cw))
rows = (len(ims) + 1) // 2
rh = [max(im.height for im in ims[r * 2:r * 2 + 2]) for r in range(rows)]
sheet = Image.new("RGB", (W, sum(rh)), "white")
y = 0
for r in range(rows):
    for c, im in enumerate(ims[r * 2:r * 2 + 2]):
        sheet.paste(im, (c * cw, y))
    y += rh[r]
sheet.save(out, quality=85)
print(out, sheet.size)
