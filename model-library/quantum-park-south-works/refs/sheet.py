# Contact sheet: python3 model-library/quantum-park-south-works/refs/sheet.py <out.jpg> <cols> <cell-w> <cell-h> <img> [<img> ...]
import sys
from PIL import Image

out, cols, w, h, files = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), sys.argv[5:]
rows = (len(files) + cols - 1) // cols
sheet = Image.new("RGB", (cols * w, rows * h), "white")
for i, f in enumerate(files):
    im = Image.open(f).convert("RGB")
    im.thumbnail((w, h))
    sheet.paste(im, ((i % cols) * w, (i // cols) * h))
sheet.save(out, quality=85)
print(out, sheet.size, "from", Image.open(files[0]).size)
