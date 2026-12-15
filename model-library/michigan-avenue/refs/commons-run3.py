# python3 -I commons-run2.py <refs dir>: run 3's Commons photos, as commons.py (one search per landmark, the first openly
# licensed photo, a 1600 px copy) but saved as wm3-<n>.jpg with commons-run3.json, so runs 1 and 2's files are left alone.
import json, re, sys, time, urllib.parse, urllib.request
D = sys.argv[1]
Q = ["Hilton Chicago Michigan Avenue", "Blackstone Hotel Chicago", "Congress Plaza Hotel Chicago", "Spertus Institute Chicago building", "Essex on the Park Chicago", "1000M Chicago tower", "Johnson Publishing Building Chicago", "South Michigan Avenue Chicago Columbia College buildings", "The Columbian Chicago Michigan Avenue"]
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
            f = f"wm3-{i}.jpg"
            open(f"{D}/{f}", "wb").write(get(ii["thumburl"]))
            out.append({"file": f, "query": q, "title": p["title"], "url": ii["descriptionurl"], "license": lic,
                        "author": re.sub("<[^>]+>", "", m.get("Artist", {}).get("value", ""))[:60].strip(),
                        "date": m.get("DateTimeOriginal", {}).get("value", "")[:10]})
            print(f, "|", p["title"][5:70], "|", out[-1]["author"][:40], "|", lic, "|", out[-1]["date"]); break
    except Exception as e:
        print("failed:", q, e)
    time.sleep(2)
json.dump(out, open(f"{D}/commons-run3.json", "w"), indent=1)
