# python3 refs/prep.py <refs dir>: reads the ISGS DuPage 2022 LiDAR grids (DTM.tif, DSM.tif, fetched by exportImage over
# bbox lon -88.12114..-88.11864, lat 41.75132..41.75400, 250 x 357 px, F32, US survey feet NAVD88) and writes the 2 m ground
# and canopy grids the module embeds (../parts/lidar-grid.js), plus building height stats. Origin = the module's centre.
import sys, json, math
import numpy as np
from PIL import Image
R = sys.argv[1]
FT = 1200 / 3937
dtm = np.array(Image.open(f"{R}/DTM.tif"), dtype=float) * FT
dsm = np.array(Image.open(f"{R}/DSM.tif"), dtype=float) * FT
lon0, lat0 = -88.12014, 41.75222
k = 111320 * math.cos(math.radians(lat0))
# The server keeps pixels square in degrees (0.00001), so it widens the latitude span: the image's true extent is
# lon -88.12114..-88.11864, lat 41.750875..41.754445 (from f=pjson). v1 and v2 assumed the requested span, a 25% error in z.
px, pz = 0.00001 * k, 0.00001 * 111070
I0, J0 = (lon0 + 88.12114) / 0.00001, (41.754445 - lat0) / 0.00001
def samp(a, x, z):
    i = I0 + x / px; j = J0 + z / pz
    i0, j0 = int(math.floor(i)), int(math.floor(j)); fi, fj = i - i0, j - j0
    return (a[j0, i0] * (1 - fi) * (1 - fj) + a[j0, i0 + 1] * fi * (1 - fj) + a[j0 + 1, i0] * (1 - fi) * fj + a[j0 + 1, i0 + 1] * fi * fj)
g0 = samp(dtm, 0, 0)
X0, Z0, STEP, NX, NZ = -82, -136, 2, 103, 98
ground, canopy = [], []
for b in range(NZ):
    for a in range(NX):
        x, z = X0 + a * STEP, Z0 + b * STEP
        g = samp(dtm, x, z); s = samp(dsm, x, z)
        ground.append(round((g - g0) * 100)); canopy.append(max(0, round((s - g) * 10)))
# the building: DSM over OSM way 395804323's footprint (shrunk 1 m), against the DTM round it
fp = [(-6.2, -5.1), (3.5, -7.9), (6.4, 3.4), (3.3, 3.9), (4.1, 6.5), (-2.4, 8.0)]
hs = []
for x in np.arange(-6, 6.5, 0.5):
    for z in np.arange(-8, 8, 0.5):
        inside = False
        for (x1, z1), (x2, z2) in zip(fp, fp[1:] + fp[:1]):
            if (z1 > z) != (z2 > z) and x < x1 + (z - z1) * (x2 - x1) / (z2 - z1): inside = not inside
        if inside: hs.append(samp(dsm, x, z) - g0)
hs = np.array(hs)
print(json.dumps({"ground_navd88_m": round(g0, 2), "building_dsm_pct": {p: round(float(np.percentile(hs, p)), 2) for p in (10, 25, 50, 75, 90, 98)}}))
d = {"x0": X0, "z0": Z0, "step": STEP, "nx": NX, "nz": NZ, "ground_cm": ground, "canopy_dm": canopy, "ground_navd88_m": round(g0, 2)}
head = ("// The ISGS DuPage County 2022 LiDAR (DTM and DSM image services), sampled every 2 m round Hobson School by\n"
        "// model-library/hobson-school-playscape/refs/prep.py: ground_cm = bare earth in cm above the module datum (213.56 m NAVD88,\n"
        "// the DTM at HOBSON_SCHOOL_PLAYSCAPE_CENTRE); canopy_dm = first return minus bare earth, in dm (trees, the roof).\n"
        "// Row-major from (x0, z0), local metres (x east, z south).\n")
open(f"{R}/../parts/lidar-grid.js", "w").write(head + "export const HOBSON_LIDAR = " + json.dumps(d, separators=(",", ":")) + ";\n")

# Houses (v4): every OSM building in the model's rectangle but the school (refs/osm-buildings.json, from Overpass
# way[building](41.75173,-88.12087,41.75321,-88.11869)). Each gets its footprint, an oriented bounding box for the roof, and
# heights from the canopy over its middle when the returns look like a roof (ridge 4-12 m, little spread), else assumed.
import os
if os.path.exists(f"{R}/osm-buildings.json"):
    osm = json.load(open(f"{R}/osm-buildings.json"))
    houses = []
    for e in osm["elements"]:
        if e["id"] == 395804323: continue
        fp = [(round((p["lon"] - lon0) * k, 2), round((lat0 - p["lat"]) * 111070, 2)) for p in e["geometry"]][:-1]
        best = None   # oriented bounding box: try each edge's direction
        for (x1, z1), (x2, z2) in zip(fp, fp[1:] + fp[:1]):
            a = math.atan2(z2 - z1, x2 - x1); c, s = math.cos(a), math.sin(a)
            us = [x * c + z * s for x, z in fp]; vs = [-x * s + z * c for x, z in fp]
            area = (max(us) - min(us)) * (max(vs) - min(vs))
            if best is None or area < best[0]: best = (area, a, (max(us) + min(us)) / 2, (max(vs) + min(vs)) / 2, max(us) - min(us), max(vs) - min(vs))
        _, a, cu, cv, L, Wd = best
        cx, cz = cu * math.cos(a) - cv * math.sin(a), cu * math.sin(a) + cv * math.cos(a)
        hs = []
        for du in np.arange(-L / 2 + 1, L / 2 - 1, 0.7):
            for dv in np.arange(-Wd / 2 + 1, Wd / 2 - 1, 0.7):
                x, z = cx + du * math.cos(a) - dv * math.sin(a), cz + du * math.sin(a) + dv * math.cos(a)
                hs.append(samp(dsm, x, z) - samp(dtm, x, z))
        hs = np.array(hs); ridge = float(np.percentile(hs, 90)) if len(hs) else 0; low = float(np.percentile(hs, 20)) if len(hs) else 0
        measured = 4 <= ridge <= 12 and low >= 2.2
        if not measured: ridge, low = 6.0, 3.0
        eave = max(2.7, min(low, ridge - 1.5))
        houses.append({"id": e["id"], "fp": fp, "obb": [round(cx, 2), round(cz, 2), round(a, 4), round(L, 2), round(Wd, 2)],
                       "eave": round(eave, 2), "ridge": round(ridge, 2), "measured": measured, "roof": "gable" if L / max(Wd, 0.1) > 1.5 else "hip"})
        print(e["id"], "L %.1f W %.1f" % (L, Wd), "ridge %.2f eave %.2f" % (ridge, eave), "measured" if measured else "assumed", "p20 %.2f p90 %.2f" % (low, float(np.percentile(hs, 90))))
    open(f"{R}/../parts/houses.js", "w").write("// OSM buildings in the model other than the school, with roof heights (refs/prep.py writes this file).\n"
        "// fp: footprint, local metres; obb: [cx, cz, angle (rad, x toward z), length, width]; eave and ridge in m above the ground;\n"
        "// measured: from the LiDAR canopy over the middle of the footprint, else assumed (eave 3 m, ridge 6 m).\n"
        "export const HOBSON_HOUSES = " + json.dumps(houses, separators=(",", ":")) + ";\n")
    # the orientation plot, with the true extent
    from PIL import ImageDraw
    chm = np.clip(dsm - dtm, 0, 30); rel = dtm - g0
    img = np.stack([np.clip(0.5 + rel / 6, 0, 1)] * 3, -1); t = chm > 2.5
    img[t] = np.stack([0.1 * np.ones(t.sum()), 0.3 + chm[t] / 40, 0.1 * np.ones(t.sum())], 1)
    im = Image.fromarray((img * 255).astype("uint8")).resize((dtm.shape[1] * 3, dtm.shape[0] * 3)); d = ImageDraw.Draw(im)
    pix = lambda x, z: ((I0 + x / px) * 3, (J0 + z / pz) * 3)
    for e in osm["elements"]:
        g = [pix((p["lon"] - lon0) * k, (lat0 - p["lat"]) * 111070) for p in e["geometry"]]
        d.line(g, fill=(255, 0, 0) if e["id"] == 395804323 else (255, 200, 0), width=2)
    im.save(f"{R}/lidar-osm.png")
