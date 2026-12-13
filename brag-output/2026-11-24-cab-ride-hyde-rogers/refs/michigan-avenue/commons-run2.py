# python3 -I commons-run2.py <refs dir>: run 2's Commons photos, as commons.py (one search per landmark, the first openly
# licensed photo, a 1600 px copy) but saved as wm2-<n>.jpg with commons-run2.json, so run 1's files are left alone.
import json, re, sys, time, urllib.parse, urllib.request
D = sys.argv[1]
Q = ["Art Institute of Chicago Michigan Avenue facade", "Art Institute Modern Wing Chicago", "Peoples Gas Building Chicago",
     "Railway Exchange Building Chicago", "Orchestra Hall Chicago Symphony Center facade", "Auditorium Building Chicago",
     "Fine Arts Building Chicago", "Straus Building Chicago 310 South Michigan", "McCormick Building Chicago Michigan"]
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
            f = f"wm2-{i}.jpg"
            open(f"{D}/{f}", "wb").write(get(ii["thumburl"]))
            out.append({"file": f, "query": q, "title": p["title"], "url": ii["descriptionurl"], "license": lic,
                        "author": re.sub("<[^>]+>", "", m.get("Artist", {}).get("value", ""))[:60].strip(),
                        "date": m.get("DateTimeOriginal", {}).get("value", "")[:10]})
            print(f, "|", p["title"][5:70], "|", out[-1]["author"][:40], "|", lic, "|", out[-1]["date"]); break
    except Exception as e:
        print("failed:", q, e)
    time.sleep(2)
json.dump(out, open(f"{D}/commons-run2.json", "w"), indent=1)
