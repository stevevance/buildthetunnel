# python3 -I model-library/ohare-terminal-3/refs/plot_rings.py <rings.json> <out.png> [x0 z0 x1 z1]: plot rings (local metres) with PIL
import json, sys
from PIL import Image, ImageDraw
R = json.load(open(sys.argv[1]))
x0, z0, x1, z1 = map(float, sys.argv[3:7]) if len(sys.argv) > 6 else (-480, -460, 400, 420)
W = 1400; s = W / (x1 - x0); H = int((z1 - z0) * s)
im = Image.new("RGB", (W, H), "white"); d = ImageDraw.Draw(im)
P = lambda p: ((p[0] - x0) * s, (p[1] - z0) * s)
for g in range(int(x0 // 50) * 50, int(x1) + 1, 50):
    d.line([P((g, z0)), P((g, z1))], fill=(225, 225, 225)); d.text(P((g + 1, z0 + 2)), str(g), fill=(150, 150, 150))
for g in range(int(z0 // 50) * 50, int(z1) + 1, 50):
    d.line([P((x0, g)), P((x1, g))], fill=(225, 225, 225)); d.text(P((x0 + 1, g + 1)), str(g), fill=(150, 150, 150))
for w in R["ways"]:
    k = w["kind"]; c = (220, 0, 0) if k == "jet_bridge" else (0, 0, 200) if ("terminal" in k or "Terminal" in k) else (0, 150, 0) if "roof" in k else (90, 90, 90)
    d.line([P(p) for p in w["pts"]], fill=c, width=1)
    if k != "jet_bridge" and len(w["pts"]) > 5:
        cx = sum(p[0] for p in w["pts"]) / len(w["pts"]); cz = sum(p[1] for p in w["pts"]) / len(w["pts"])
        d.text(P((cx, cz)), str(w["id"])[-4:], fill=c)
im.save(sys.argv[2])
