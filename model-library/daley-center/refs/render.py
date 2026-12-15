# python3 -I model-library/daley-center/refs/render.py <tris.json> <out dir>: stills of the model without a browser (the models
# droplet has no Chrome). Flat-shaded triangles, painter's algorithm, drawn at 2x and downscaled to 1400 px.
import json, math, os, sys
from PIL import Image, ImageDraw
tris = json.load(open(sys.argv[1])); OUT = sys.argv[2]
W, H, SS = 1400, 900, 2
SUN = (-0.45, 0.8, 0.4); n = math.sqrt(sum(c * c for c in SUN)); SUN = tuple(c / n for c in SUN)
PIC = (27.3, 0, 41.6)   # the Picasso, local metres
def sub(a, b): return (a[0] - b[0], a[1] - b[1], a[2] - b[2])
def cross(a, b): return (a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0])
def dot(a, b): return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
def norm(a): l = math.sqrt(dot(a, a)) or 1; return (a[0] / l, a[1] / l, a[2] / l)
def hexrgb(h): return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))

def render(name, eye, target, fov=45):
    f = norm(sub(target, eye)); r = norm(cross(f, (0, 1, 0))); u = cross(r, f)
    k = (H * SS / 2) / math.tan(math.radians(fov) / 2)
    img = Image.new("RGB", (W * SS, H * SS), (196, 210, 224)); d = ImageDraw.Draw(img)
    def proj(p):
        q = sub(p, eye); z = dot(q, f)
        return (W * SS / 2 + k * dot(q, r) / z, H * SS / 2 - k * dot(q, u) / z, z)
    # The ground beyond the model: everything under the horizon (no roll, so it is a level line)
    hz = H * SS / 2 - k * math.tan(math.asin(-f[1]))
    d.rectangle([0, max(0, hz), W * SS, H * SS], fill=(120, 118, 112))
    faces = []
    for t in tris:
        col, op, nm = t[0], t[1], t[2]
        if nm == "granite-paving": col = "#b8b3ab"   # its canvas texture's mean; Node draws no texture
        a, b, c = tuple(t[3:6]), tuple(t[6:9]), tuple(t[9:12])
        pa, pb, pc = proj(a), proj(b), proj(c)
        if min(pa[2], pb[2], pc[2]) < 0.5: continue
        nn = norm(cross(sub(b, a), sub(c, a)))
        cen = ((a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3, (a[2] + b[2] + c[2]) / 3)
        if dot(nn, sub(eye, cen)) < 0: nn = (-nn[0], -nn[1], -nn[2])   # two-sided
        lit = 0.45 + 0.6 * max(0, dot(nn, SUN))
        rgb = tuple(min(255, int(v * lit)) for v in hexrgb(col))
        faces.append((pa[2] + pb[2] + pc[2], [(pa[0], pa[1]), (pb[0], pb[1]), (pc[0], pc[1])], rgb))
    faces.sort(key=lambda x: -x[0])
    for _, pts, rgb in faces: d.polygon(pts, fill=rgb)
    img.resize((W, H), Image.LANCZOS).save(os.path.join(OUT, name), quality=88)
    print(name, len(faces))

def orbit(az, pitch, dist, tgt):   # az: degrees from north, clockwise (the camera's bearing from the target)
    a, p = math.radians(az), math.radians(pitch)
    return (tgt[0] + dist * math.cos(p) * math.sin(a), tgt[1] + dist * math.sin(p), tgt[2] - dist * math.cos(p) * math.cos(a))

views = sys.argv[3].split(",") if len(sys.argv) > 3 else ["1", "2", "3", "4", "5"]
C = (8, 30, 20)
if "1" in views: render("01-overview-sw.jpg", orbit(225, 35, 260, (C[0], 50, C[2])), (C[0], 50, C[2]), 45)
T = (PIC[0], 8.0, PIC[2])
if "2" in views: render("02-picasso-front-from-washington.jpg", (PIC[0], 1.7, PIC[2] + 34), T, 40)
if "3" in views: render("03-picasso-east-side.jpg", (PIC[0] + 30, 1.7, PIC[2] - 2), T, 40)
if "4" in views: render("04-picasso-from-se.jpg", (PIC[0] + 20, 1.7, PIC[2] + 22), T, 45)
if "5" in views: render("05-picasso-aerial-sw.jpg", orbit(215, 35, 48, (PIC[0], 6, PIC[2])), (PIC[0], 6, PIC[2]), 40)
