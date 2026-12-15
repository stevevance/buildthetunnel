# A contact sheet of stills, 2 across, 1400 px wide:  python3 -I sheet.py out.jpg a.png b.png ...
import sys
from PIL import Image
out, files = sys.argv[1], sys.argv[2:]
W = 700
ims = [Image.open(f).convert("RGB") for f in files]
ims = [i.resize((W, round(i.height * W / i.width))) for i in ims]
h = max(i.height for i in ims)
rows = (len(ims) + 1) // 2
sheet = Image.new("RGB", (2 * W, rows * h), "white")
for k, i in enumerate(ims): sheet.paste(i, ((k % 2) * W, (k // 2) * h))
sheet.save(out, quality=85)
