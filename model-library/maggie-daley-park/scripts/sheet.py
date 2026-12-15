# python3 -I model-library/maggie-daley-park/scripts/sheet.py <dir, e.g. stills/> <out.png>: a 2x2 contact sheet, 1400 px wide, of the stills 01-04
import glob, os, sys
from PIL import Image
fs = sorted(glob.glob(os.path.join(sys.argv[1], "0[1-4]-*.png")))[:4]
W = 700; ims = [Image.open(f).resize((W, W * 900 // 1400)) for f in fs]
h = ims[0].size[1]; sheet = Image.new("RGB", (2 * W, 2 * h))
for i, im in enumerate(ims): sheet.paste(im, ((i % 2) * W, (i // 2) * h))
sheet.save(sys.argv[2])
