"""List (and optionally fetch at 1600 px) Wikimedia Commons files in a category, with author/license metadata.
Usage: python3 -I commons.py search "<text>"            -> matching category names
       python3 -I commons.py list "<Category name>"      -> files with license, author, date, size
       python3 -I commons.py get OUTDIR "File:..." ...   -> 1600 px thumbnails into OUTDIR"""
import json, re, sys, time, urllib.parse, urllib.request

API = "https://commons.wikimedia.org/w/api.php"
UA = {"User-Agent": "ChicagoCityscapeModels/1.0 (steven@chicagocityscape.com) python-urllib"}


def call(**p):
    p.update(format="json")
    req = urllib.request.Request(API + "?" + urllib.parse.urlencode(p), headers=UA)
    return json.load(urllib.request.urlopen(req, timeout=60))


strip = lambda s: re.sub(r"<[^>]+>", "", s or "").strip()[:60]
cmd = sys.argv[1]
if cmd == "search":
    r = call(action="query", list="search", srsearch=sys.argv[2], srnamespace=14, srlimit=10)
    for s in r["query"]["search"]: print(s["title"])
elif cmd == "list":
    r = call(action="query", generator="categorymembers", gcmtitle="Category:" + sys.argv[2], gcmtype="file",
             gcmlimit=100, prop="imageinfo", iiprop="extmetadata|size", iiextmetadatafilter="LicenseShortName|Artist|DateTimeOriginal")
    for p in sorted(r.get("query", {}).get("pages", {}).values(), key=lambda p: p["title"]):
        ii = p["imageinfo"][0]; m = ii.get("extmetadata", {})
        g = lambda k: strip(m.get(k, {}).get("value"))
        print(f'{p["title"]} | {g("LicenseShortName")} | {g("Artist")} | {g("DateTimeOriginal")[:10]} | {ii["width"]}x{ii["height"]}')
elif cmd == "get":
    out = sys.argv[2]
    for t in sys.argv[3:]:
        r = call(action="query", titles=t, prop="imageinfo", iiprop="url", iiurlwidth=1600)
        url = next(iter(r["query"]["pages"].values()))["imageinfo"][0]["thumburl"]
        name = re.sub(r"[^A-Za-z0-9._-]+", "_", t[5:])[:80]
        data = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=120).read()
        open(f"{out}/{name}", "wb").write(data); print("saved", name, len(data)); time.sleep(1.5)
