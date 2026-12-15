"""Contact sheet: python3 sheet.py out.png cols width img..."""
import sys
from PIL import Image

out, cols, w, *files = sys.argv[1:]
cols, w = int(cols), int(w)
ims = [Image.open(f).convert("RGB") for f in files]
cw = w // cols
ims = [i.resize((cw, int(i.height * cw / i.width))) for i in ims]
ch = max(i.height for i in ims)
rows = (len(ims) + cols - 1) // cols
S = Image.new("RGB", (cw * cols, ch * rows), "white")
for k, i in enumerate(ims):
    S.paste(i, ((k % cols) * cw, (k // cols) * ch))
S.save(out)
