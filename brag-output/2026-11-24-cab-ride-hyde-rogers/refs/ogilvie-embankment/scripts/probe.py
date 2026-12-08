"""Time one sample from each elevation service (the first full run stalled)."""
import json, time, urllib.parse, urllib.request
SVC = {"DTM": "https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DTM_2022/ImageServer/getSamples",
       "DEM17": "https://gis.cookcountyil.gov/imagery/rest/services/CookDEM2017/ImageServer/getSamples"}
for k, u in SVC.items():
    q = urllib.parse.urlencode({"geometry": json.dumps({"points": [[-87.6409, 41.8870], [-87.6430, 41.8905]], "spatialReference": {"wkid": 4326}}),
                                "geometryType": "esriGeometryMultipoint", "returnFirstValueOnly": "true", "f": "json"})
    t = time.time()
    try: r = urllib.request.urlopen(urllib.request.Request(u, data=q.encode()), timeout=20).read()[:200]
    except Exception as e: r = repr(e)
    print(k, round(time.time() - t, 1), "s", r)
