#!/usr/bin/env python3
# python3 -I fetch_commons.py <out-dir>: saves the chosen Wikimedia Commons photos at 1600 px and prints their credits.
import json, urllib.request, urllib.parse, sys, os, re
FILES = {
    "commons-ibw-2022.jpg": "Ida B. Wells Dr entering Old Post Office - Chicago, IL - April 2022.jpg",
    "commons-seacow-2022.jpg": "Old Post Office Chicago 2022.jpg",
    "commons-willis-2010.jpg": "Old Chicago Main Post Office viewed from the Willis Tower in 2010.jpg",
    "commons-river-2014.jpg": "Chicago - Chicago River - United States Post Office.jpg",
    "commons-conkis-0462.jpg": "Old Chicago Main Post Office 0462.jpg",
    "commons-night-2025.jpg": "Old Chicago Main Post Office, Winter at night.jpg",
}
UA = {"User-Agent": "model-research/1.0"}
out = sys.argv[1]
for name, title in FILES.items():
    q = urllib.parse.urlencode({"action": "query", "format": "json", "titles": "File:" + title, "prop": "imageinfo",
        "iiprop": "url|extmetadata", "iiurlwidth": 1600, "iiextmetadatafilter": "LicenseShortName|Artist|DateTimeOriginal|ImageDescription"})
    d = json.load(urllib.request.urlopen(urllib.request.Request("https://commons.wikimedia.org/w/api.php?" + q, headers=UA)))
    i = next(iter(d["query"]["pages"].values()))["imageinfo"][0]; m = i["extmetadata"]
    data = urllib.request.urlopen(urllib.request.Request(i["thumburl"], headers=UA)).read()
    open(os.path.join(out, name), "wb").write(data)
    v = lambda k: re.sub("<[^>]+>", "", m.get(k, {}).get("value", "")).strip()
    print("|", name, "|", i["descriptionurl"], "|", v("Artist"), "|", v("LicenseShortName"), "|", v("DateTimeOriginal")[:10], "|", v("ImageDescription")[:100], "|")
