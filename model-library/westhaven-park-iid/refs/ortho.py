"""Cook County orthophoto crop of the site in this model's local metres (x east, z south from the centre), with the County's 2025
parcel, OpenStreetMap's outline and, if given, the model's footprint.  usage: python3 ortho.py <year> <out.jpg> [footprint.json]"""
import sys, json, math, urllib.parse, urllib.request, io
from PIL import Image, ImageDraw
LON0, LAT0 = -87.6764, 41.88455
KX, KY = 111320 * math.cos(math.radians(LAT0)), 111070
year, out = sys.argv[1:3]; R = (42, 48); S = 14               # half width and height, metres; pixels per metre
merc = lambda lon, lat: (6378137 * math.radians(lon), 6378137 * math.log(math.tan(math.pi / 4 + math.radians(lat) / 2)))   # square pixels, or the server widens the box
bb = [*merc(LON0 - R[0] / KX, LAT0 - R[1] / KY), *merc(LON0 + R[0] / KX, LAT0 + R[1] / KY)]
q = urllib.parse.urlencode(dict(bbox=",".join(map(str, bb)), bboxSR=3857, imageSR=3857, size=f"{2*R[0]*S},{2*R[1]*S}", format="jpg", f="image"))
im = Image.open(io.BytesIO(urllib.request.urlopen(f"https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho{year}/ImageServer/exportImage?{q}", timeout=90).read())).convert("RGB")
im = im.resize((2 * R[0] * S, 2 * R[1] * S)); d = ImageDraw.Draw(im)
px = lambda p: ((p[0] + R[0]) * S, (p[1] + R[1]) * S)
ll = lambda p: ((p[0] - LON0) * KX, (LAT0 - p[1]) * KY)
P = [[-87.6763407,41.8845737],[-87.6762057,41.8845754],[-87.6761977,41.8842153],[-87.6763312,41.8842136],[-87.6765128,41.8842113],[-87.6766048,41.8842102],[-87.6766123,41.8844979],[-87.6766134,41.884539],[-87.6766224,41.8848812],[-87.6765302,41.8848845],[-87.6764381,41.8848879],[-87.676349,41.8848911],[-87.6763407,41.8845737]]
O = [[-87.6765938,41.8848547],[-87.6763759,41.8848555],[-87.6763707,41.8845375],[-87.6762457,41.8845382],[-87.6762380,41.8842252],[-87.6765850,41.8842194],[-87.6765867,41.8842857],[-87.6765706,41.8842864],[-87.6765721,41.8843515],[-87.6765883,41.8843520],[-87.6765901,41.8844216],[-87.6765365,41.8844219],[-87.6765383,41.8845004],[-87.6765838,41.8844997],[-87.6765938,41.8848547]]
d.line([px(ll(p)) for p in P], fill=(255, 220, 0), width=3); d.line([px(ll(p)) for p in O], fill=(0, 230, 255), width=2)
if len(sys.argv) > 3:
    for r in json.load(open(sys.argv[3])): d.line([px(p) for p in r], fill=(255, 0, 200), width=3)
for i in range(-40, 41, 10):
    d.line([px((i, -R[1])), px((i, -R[1] + 1.2))], fill=(255, 255, 255), width=2); d.line([px((-R[0], i)), px((-R[0] + 1.2, i))], fill=(255, 255, 255), width=2)
im.save(out, quality=88)
if len(sys.argv) < 4: print("parcel", [[round(v, 2) for v in ll(p)] for p in P]); print("osm", [[round(v, 2) for v in ll(p)] for p in O])
