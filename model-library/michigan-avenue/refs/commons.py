# python3 -I commons.py <refs dir>: one Wikimedia Commons search per landmark; keeps the first openly licensed photo,
# saves a 1600 px copy as wm-<n>.jpg and writes commons.json (title, url, author, license, date). Waits on HTTP 429.
import json, re, sys, time, urllib.parse, urllib.request
D = sys.argv[1]
Q = ["Chicago Cultural Center Michigan Avenue facade", "Montgomery Ward Building 6 North Michigan Chicago",
     "Willoughby Tower Chicago", "Chicago Athletic Association Building Michigan Avenue", "Gage Building Chicago Michigan",
     "University Club of Chicago building", "Monroe Building Chicago", "Michigan Boulevard Building 30 North Michigan"]
OK = re.compile(r"^(CC0|Public domain|PDM|CC BY(-SA)? [0-9.]+)", re.I)
UA = {"User-Agent": "BuildTheTunnel-models/1.0 (modeling refs; contact via Chicago Cityscape)"}
def get(url):
    for t in range(3):
        try: return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()
        except urllib.error.HTTPError as e:
            if e.code != 429 or t == 2: raise
            time.sleep(8)
out = []
for i, q in enumerate(Q, 1):
    try:
        api = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({"action": "query", "format": "json",
              "generator": "search", "gsrsearch": q + " filetype:bitmap", "gsrnamespace": 6, "gsrlimit": 8,
              "prop": "imageinfo", "iiprop": "url|extmetadata", "iiurlwidth": 1600})
        pages = sorted(json.loads(get(api))["query"]["pages"].values(), key=lambda p: p["index"])
        for p in pages:
            ii = p["imageinfo"][0]; m = ii.get("extmetadata", {})
            lic = m.get("LicenseShortName", {}).get("value", "")
            if not OK.match(lic): continue
            f = f"wm-{i}.jpg"
            open(f"{D}/{f}", "wb").write(get(ii["thumburl"]))
            out.append({"file": f, "query": q, "title": p["title"], "url": ii["descriptionurl"], "license": lic,
                        "author": re.sub("<[^>]+>", "", m.get("Artist", {}).get("value", ""))[:80],
                        "date": m.get("DateTimeOriginal", {}).get("value", "")[:20]})
            print(out[-1]); break
    except Exception as e:
        print("failed:", q, e)
    time.sleep(2)
json.dump(out, open(f"{D}/commons.json", "w"), indent=1)
