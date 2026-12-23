"""2022 LiDAR surface (DSM) and bare earth over the block, 1 ft grid in EPSG:3435 feet, from ISGS's image services.
usage: python3 lidar.py <out.json>  (heights in feet NAVD88, rows from the north)"""
import sys, json, urllib.parse, urllib.request, io
from PIL import Image
E = [1171640, 1900980, 1171900, 1901190]
def grab(name):
    w, h = E[2] - E[0], E[3] - E[1]
    q = urllib.parse.urlencode(dict(bbox=",".join(map(str, E)), bboxSR=3435, imageSR=3435, size=f"{w},{h}", format="tiff", pixelType="F32", interpolation="RSP_NearestNeighbor", f="image"))
    im = Image.open(io.BytesIO(urllib.request.urlopen(f"https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_{name}_2022/ImageServer/exportImage?{q}", timeout=90).read()))
    px = im.load(); return [[round(px[x, y], 2) for x in range(w)] for y in range(h)]
json.dump({"extent": E, "dsm": grab("DSM"), "dtm": grab("DTM")}, open(sys.argv[1], "w"))
