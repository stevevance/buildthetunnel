# Resize the stills in model-library/larrabee-955/stills/ to 1400 px wide and make a 2x2 contact sheet of the first four:
#   python3 model-library/larrabee-955/refs/sheet.py <sheet.jpg>
import sys
from PIL import Image

d = "model-library/larrabee-955/stills/"
names = ["1-overview-sw", "2-larrabee-front", "3-oak-front", "4-corner-nw", "5-terrace-ne"]
for n in names:
    im = Image.open(d + n + ".png")
    if im.width != 1400:
        im.resize((1400, round(im.height * 1400 / im.width))).save(d + n + ".png")
ims = [Image.open(d + n + ".png") for n in names[:4]]
w, h = ims[0].size
s = Image.new("RGB", (w * 2, h * 2))
for i, x in enumerate(ims):
    s.paste(x, ((i % 2) * w, (i // 2) * h))
s.thumbnail((1400, 1400))
s.save(sys.argv[1])
