"""Contact sheet: python3 -I sheet.py out.png cols width img1 img2 ... (labels each tile with its index)."""
import sys
from PIL import Image, ImageDraw
out, cols, W = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
ims = [Image.open(p).convert("RGB") for p in sys.argv[4:]]
tw = W // cols
tiles = [im.resize((tw, int(im.height * tw / im.width))) for im in ims]
th = max(t.height for t in tiles)
rows = (len(tiles) + cols - 1) // cols
sheet = Image.new("RGB", (W, th * rows), "white")
for i, t in enumerate(tiles):
    x, y = (i % cols) * tw, (i // cols) * th
    sheet.paste(t, (x, y))
    ImageDraw.Draw(sheet).text((x + 6, y + 4), str(i + 1), fill="red")
sheet.save(out)
