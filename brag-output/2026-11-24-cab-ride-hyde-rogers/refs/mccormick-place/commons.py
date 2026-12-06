#!/usr/bin/env python3
# List and fetch openly licensed Wikimedia Commons photos of McCormick Place's halls (1600 px), with their licences, to
# commons.json. Usage: python3 -I commons.py list | fetch <File:...> <outname> [...]
import json, os, sys, urllib.request, urllib.parse
HERE = os.path.dirname(os.path.abspath(__file__))
API = "https://commons.wikimedia.org/w/api.php"
UA = {"User-Agent": "model-reference-fetch/1.0 (research)"}
def api(**p):
    p.update(format="json")
    return json.load(urllib.request.urlopen(urllib.request.Request(API + "?" + urllib.parse.urlencode(p), headers=UA), timeout=60))
if sys.argv[1] == "list":
    cats = ["McCormick Place", "McCormick Place North Building", "McCormick Place South Building", "McCormick Place West Building",
            "Lakeside Center (McCormick Place)", "McCormick Place Lakeside Center", "McCormick Place East Building", "Arie Crown Theater"]
    for c in cats:
        r = api(action="query", list="categorymembers", cmtitle="Category:" + c, cmlimit=200)
        mem = r.get("query", {}).get("categorymembers", [])
        print("##", c, len(mem))
        for m in mem: print("  ", m["title"])
else:
    meta = json.load(open(os.path.join(HERE, "commons.json"))) if os.path.exists(os.path.join(HERE, "commons.json")) else {}
    args = sys.argv[2:]
    for title, name in zip(args[::2], args[1::2]):
        r = api(action="query", titles=title, prop="imageinfo", iiprop="url|extmetadata|size", iiurlwidth=1600)
        page = next(iter(r["query"]["pages"].values())); ii = page["imageinfo"][0]; em = ii.get("extmetadata", {})
        g = lambda k: (em.get(k) or {}).get("value", "")
        os.makedirs(os.path.join(HERE, "photos"), exist_ok=True)
        open(os.path.join(HERE, "photos", name), "wb").write(urllib.request.urlopen(urllib.request.Request(ii["thumburl"], headers=UA), timeout=60).read())
        meta[name] = {"title": title, "url": ii["descriptionurl"], "artist": g("Artist"), "license": g("LicenseShortName"), "date": g("DateTimeOriginal")}
        print(name, meta[name]["license"], meta[name]["date"][:10])
    json.dump(meta, open(os.path.join(HERE, "commons.json"), "w"), indent=1)
