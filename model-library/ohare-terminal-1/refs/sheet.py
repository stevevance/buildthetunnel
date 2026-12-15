# Contact sheet: python3 -I model-library/ohare-terminal-1/refs/sheet.py <out.png> <cols> <cell_w> <img> [<img> ...]
# Each image fitted into a cell (cell_w wide, 3:2), labelled with its index.
import sys
from PIL import Image, ImageDraw
out, cols, cw = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
files = sys.argv[4:]
ch = cw * 2 // 3
rows = (len(files) + cols - 1) // cols
sheet = Image.new("RGB", (cols * cw, rows * ch), (40, 40, 40))
d = ImageDraw.Draw(sheet)
for i, f in enumerate(files):
    im = Image.open(f).convert("RGB")
    im.thumbnail((cw, ch))
    x, y = (i % cols) * cw, (i // cols) * ch
    sheet.paste(im, (x + (cw - im.width) // 2, y + (ch - im.height) // 2))
    d.rectangle([x, y, x + 22, y + 16], fill=(0, 0, 0))
    d.text((x + 4, y + 2), str(i + 1), fill=(255, 255, 0))
sheet.save(out)
print(out, sheet.size)
