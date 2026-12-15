#!/usr/bin/env python3
# McCormick Square: search Wikimedia Commons and save 1600 px copies of chosen photos to model-library/mccormick-square/refs/,
# appending their metadata (url, author, license, date) to commons-meta.json.
#   python3 -I model-library/mccormick-square/refs/commons.py search "<query>"
#   python3 -I model-library/mccormick-square/refs/commons.py get "File:..." out.jpg
import json, os, sys, urllib.request, urllib.parse, re
HERE = os.path.dirname(os.path.abspath(__file__))
UA = {"User-Agent": "model-research/1.0"}
def api(**q):
    q.update(action="query", format="json", prop="imageinfo", iiprop="url|extmetadata", iiurlwidth=1600,
             iiextmetadatafilter="LicenseShortName|Artist|DateTimeOriginal|ImageDescription")
    return json.load(urllib.request.urlopen(urllib.request.Request("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(q), headers=UA), timeout=60))
strip = lambda s: re.sub("<[^>]+>", "", s or "").strip()[:80]
if sys.argv[1] == "search":
    d = api(generator="search", gsrnamespace=6, gsrlimit=15, gsrsearch=sys.argv[2])
    for p in d.get("query", {}).get("pages", {}).values():
        m = p["imageinfo"][0].get("extmetadata", {})
        print(p["title"][:80], "|", m.get("LicenseShortName", {}).get("value"), "|", m.get("DateTimeOriginal", {}).get("value", "")[:10])
else:
    title, out = sys.argv[2], sys.argv[3]
    p = list(api(titles=title)["query"]["pages"].values())[0]; i = p["imageinfo"][0]; m = i.get("extmetadata", {})
    os.makedirs(os.path.join(HERE, "photos"), exist_ok=True)
    open(os.path.join(HERE, "photos", out), "wb").write(urllib.request.urlopen(urllib.request.Request(i["thumburl"], headers=UA), timeout=60).read())
    f = os.path.join(HERE, "commons-meta.json"); meta = json.load(open(f)) if os.path.exists(f) else []
    meta.append({"file": out, "title": title, "page": i["descriptionurl"], "author": strip(m.get("Artist", {}).get("value")),
                 "license": m.get("LicenseShortName", {}).get("value"), "date": m.get("DateTimeOriginal", {}).get("value", "")[:10]})
    json.dump(meta, open(f, "w"), indent=1); print(out, meta[-1]["license"], meta[-1]["author"])
