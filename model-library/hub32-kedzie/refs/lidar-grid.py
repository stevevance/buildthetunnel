# Export the 2022 Cook County LiDAR (ISGS DSM and DTM image services) over a box as 1 m rasters, and save
# the height above the ground (DSM - DTM, metres) as a JSON grid and a false-colour PNG with a 20 m grid.
#   python3 -I model-library/hub32-kedzie/refs/lidar-grid.py W S E N outprefix
import io, json, math, sys, urllib.parse, urllib.request
from PIL import Image, ImageDraw
W, S, E, N = map(float, sys.argv[1:5]); out = sys.argv[5]
FT = 0.3048006096
lat0 = (S + N) / 2
w = round((E - W) * 111320 * math.cos(math.radians(lat0)))
h = round((N - S) * 111070)
def grab(name):
    # ask in Web Mercator so the pixels are square in metres (in 4326 the server widens the box to square degrees)
    mx = lambda lon: lon * 20037508.34 / 180
    my = lambda lat: math.log(math.tan((90 + lat) * math.pi / 360)) * 6378137
    q = urllib.parse.urlencode({"bbox": f"{mx(W)},{my(S)},{mx(E)},{my(N)}", "bboxSR": 3857, "imageSR": 3857, "size": f"{w},{h}",
                                "format": "tiff", "pixelType": "F32", "interpolation": "RSP_NearestNeighbor", "f": "image"})
    url = f"https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/{name}/ImageServer/exportImage?{q}"
    im = Image.open(io.BytesIO(urllib.request.urlopen(url, timeout=120).read()))
    return [[im.getpixel((x, y)) * FT for x in range(w)] for y in range(h)]
dsm, dtm = grab("IL_Cook_DSM_2022"), grab("IL_Cook_DTM_2022")
ground = sorted(v for row in dtm for v in row)[len(dtm) * w // 2]
hgt = [[round(dsm[y][x] - dtm[y][x], 2) for x in range(w)] for y in range(h)]
json.dump({"bbox": [W, S, E, N], "w": w, "h": h, "ground": round(ground, 2),
           "dtm": [[round(v - ground, 2) for v in r] for r in dtm], "hgt": hgt}, open(out + ".json", "w"))
img = Image.new("RGB", (w, h))
for y in range(h):
    for x in range(w):
        v = hgt[y][x]
        if v < 1: c = (40, 40, 40)
        elif v < 4: c = (60, 90, 160)
        elif v < 5.5: c = (60, 170, 200)
        elif v < 7: c = (240, 200, 40)
        elif v < 9: c = (240, 120, 40)
        elif v < 13: c = (200, 40, 40)
        else: c = (255, 255, 255)
        img.putpixel((x, y), c)
img = img.resize((w * 3, h * 3), Image.NEAREST)
d = ImageDraw.Draw(img)
for gx in range(0, w, 20): d.line([(gx * 3, 0), (gx * 3, h * 3)], fill=(90, 90, 90))
for gy in range(0, h, 20): d.line([(0, gy * 3), (w * 3, gy * 3)], fill=(90, 90, 90))
img.save(out + ".png")
print("size", w, h, "ground", round(ground, 2), "m NAVD88; grid lines every 20 m from the NW corner")
print("colours: grey <1, blue 1-4, cyan 4-5.5, yellow 5.5-7, orange 7-9, red 9-13, white >13 m")
