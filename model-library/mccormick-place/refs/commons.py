#!/usr/bin/env python3
# List and fetch openly licensed Wikimedia Commons photos of McCormick Place's halls (1600 px thumbnails, not originals),
# with their licences, to commons.json. Polite: a descriptive User-Agent, one request at a time, 4 s apart, and on HTTP
# 429 it waits (Retry-After or 30 s) and tries once more.
# Usage: python3 -I commons.py list | fetch <File:...> <outname> [...]
import json, os, sys, time, urllib.request, urllib.parse, urllib.error
HERE = os.path.dirname(os.path.abspath(__file__))
API = "https://commons.wikimedia.org/w/api.php"
UA = {"User-Agent": "BuildTheTunnel-modeling/1.0 (https://tunnel.stevevance.net/)"}
def get(url):
    for attempt in range(2):
        time.sleep(4)
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()
        except urllib.error.HTTPError as ex:
            if ex.code != 429 or attempt: raise
            time.sleep(min(120, int(ex.headers.get("Retry-After") or 30)))
def api(**p):
    p.update(format="json")
    return json.loads(get(API + "?" + urllib.parse.urlencode(p)))
if sys.argv[1] == "list":
    seen = set()
    cats = ["McCormick Place", "McCormick Place North Building", "McCormick Place South Building", "McCormick Place West Building",
            "Lakeside Center (McCormick Place)", "McCormick Place Grand Concourse"]
    for c in cats:
        r = api(action="query", list="categorymembers", cmtitle="Category:" + c, cmlimit=200, cmtype="file|subcat")
        mem = r.get("query", {}).get("categorymembers", [])
        print("##", c, len(mem))
        for m in mem:
            if m["title"] not in seen: seen.add(m["title"]); print("  ", m["title"][:110])
    r = api(action="query", list="geosearch", gscoord="41.8524|-87.6155", gsradius=700, gsnamespace=6, gslimit=100)
    print("## geosearch 700 m")
    for m in r.get("query", {}).get("geosearch", []):
        if m["title"] not in seen: seen.add(m["title"]); print("   %s (%.0f m)" % (m["title"][:100], m["dist"]))
else:
    meta = json.load(open(os.path.join(HERE, "commons.json"))) if os.path.exists(os.path.join(HERE, "commons.json")) else {}
    args = sys.argv[2:]
    os.makedirs(os.path.join(HERE, "photos"), exist_ok=True)
    for title, name in zip(args[::2], args[1::2]):
        try:
            r = api(action="query", titles=title, prop="imageinfo", iiprop="url|extmetadata|size", iiurlwidth=1600)
            page = next(iter(r["query"]["pages"].values())); ii = page["imageinfo"][0]; em = ii.get("extmetadata", {})
            g = lambda k: (em.get(k) or {}).get("value", "")
            lic = g("LicenseShortName")
            if not any(k in lic.upper() for k in ("CC0", "CC BY", "PUBLIC DOMAIN", "PD")): print(name, "SKIPPED, licence", lic); continue
            open(os.path.join(HERE, "photos", name), "wb").write(get(ii["thumburl"]))
            meta[name] = {"title": title, "url": ii["descriptionurl"], "artist": g("Artist")[:200], "license": lic, "date": g("DateTimeOriginal")[:20]}
            print(name, lic, meta[name]["date"][:10])
        except Exception as ex:
            print(name, "FAILED", ex)
        json.dump(meta, open(os.path.join(HERE, "commons.json"), "w"), indent=1)
