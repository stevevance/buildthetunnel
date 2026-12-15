# python3 model-library/state-lake-station/refs/sheet.py <out.jpg> <png> ...: a 2x2 contact sheet, 1400 px wide, of up to four stills
import sys
from PIL import Image
out, files = sys.argv[1], sys.argv[2:6]
W, H = 700, 450
sheet = Image.new("RGB", (2 * W, 2 * H), "white")
for i, f in enumerate(files):
    im = Image.open(f).convert("RGB"); im.thumbnail((W, H))
    sheet.paste(im, ((i % 2) * W, (i // 2) * H))
sheet.save(out, quality=85)
