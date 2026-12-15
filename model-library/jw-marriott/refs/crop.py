"""Crop a fraction box of an image and save it at most 1000 px. Usage: python3 -I crop.py IN OUT x0 y0 x1 y1 (0-1)"""
import sys
from PIL import Image

im = Image.open(sys.argv[1]).convert("RGB")
x0, y0, x1, y1 = map(float, sys.argv[3:7])
c = im.crop((int(x0 * im.width), int(y0 * im.height), int(x1 * im.width), int(y1 * im.height)))
c.thumbnail((1000, 1000)); c.save(sys.argv[2], quality=85); print(c.size)
