# python3 -I model-library/daley-center/refs/sheet.py out.jpg width height img1 img2 ...: a contact sheet, one row, each image fitted
import sys
from PIL import Image
out, W, H, files = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4:]
cols = min(len(files), 3); rows = (len(files) + cols - 1) // cols
sheet = Image.new("RGB", (W * cols, H * rows), "white")
for i, f in enumerate(files):
    im = Image.open(f).convert("RGB"); im.thumbnail((W, H))
    sheet.paste(im, ((i % cols) * W, (i // cols) * H))
sheet.save(out, quality=85)
