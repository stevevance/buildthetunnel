# python3 -I model-library/ohare-terminal-5/refs/commons.py <out dir> list|get <query-or-category> [n] [titles...]
# (copied from model-library/ohare-terminal-3/refs/commons.py) list: search Commons (category if it starts with "Category:", else full
# text in File namespace) and print title, size, license, author, date. get: download the given titles at 1600 px into
# <out dir> and append their metadata to <out dir>/commons.json.
import json, os, re, sys, time, urllib.parse, urllib.request
API = "https://commons.wikimedia.org/w/api.php"
UA = {"User-Agent": "ChicagoCityscapeModelBot/1.0 (modeling refs; steven@chicagocityscape.com)"}
def q(**p):
    p.update(format="json", formatversion=2)
    req = urllib.request.Request(API + "?" + urllib.parse.urlencode(p), headers=UA)
    return json.load(urllib.request.urlopen(req, timeout=60))
def info(titles):
    r = q(action="query", titles="|".join(titles), prop="imageinfo", iiprop="url|extmetadata|size", iiurlwidth=1600)
    out = []
    for p in r["query"]["pages"]:
        ii = (p.get("imageinfo") or [{}])[0]; m = ii.get("extmetadata", {})
        g = lambda k: re.sub("<[^>]+>", "", m.get(k, {}).get("value", ""))[:80]
        out.append({"title": p["title"], "w": ii.get("width"), "h": ii.get("height"), "thumb": ii.get("thumburl"),
                    "page": ii.get("descriptionurl"), "license": g("LicenseShortName"), "author": g("Artist"),
                    "date": g("DateTimeOriginal") or g("DateTime"), "desc": g("ImageDescription")})
    return out
out_dir, mode, query = sys.argv[1:4]
os.makedirs(out_dir, exist_ok=True)
if mode == "list":
    n = int(sys.argv[4]) if len(sys.argv) > 4 else 40
    if query.startswith("Category:"):
        r = q(action="query", list="categorymembers", cmtitle=query, cmtype="file|subcat", cmlimit=n)
        titles = [m["title"] for m in r["query"]["categorymembers"]]
        print("subcats:", [t for t in titles if t.startswith("Category:")])
        titles = [t for t in titles if t.startswith("File:")]
    else:
        r = q(action="query", list="search", srsearch=query, srnamespace=6, srlimit=n)
        titles = [m["title"] for m in r["query"]["search"]]
    for i in range(0, len(titles), 40):
        for x in info(titles[i:i + 40]):
            print(x["title"][5:75], x["w"], x["h"], "|", x["license"], "|", x["author"][:25], "|", x["date"][:10], "|", x["desc"][:60])
else:
    meta = json.load(open(os.path.join(out_dir, "commons.json"))) if os.path.exists(os.path.join(out_dir, "commons.json")) else []
    titles = sys.argv[4:]
    for k, x in enumerate(info(["File:" + query] + ["File:" + t for t in titles] if not query.startswith("File:") else [query] + titles)):
        if not x["thumb"]: print("missing", x["title"]); continue
        name = "wm-%d.jpg" % (len(meta) + 1)
        req = urllib.request.Request(x["thumb"], headers=UA)
        open(os.path.join(out_dir, name), "wb").write(urllib.request.urlopen(req, timeout=60).read())
        x["file"] = name; meta.append(x); print(name, x["title"], x["license"], x["author"][:40])
        time.sleep(1)
    json.dump(meta, open(os.path.join(out_dir, "commons.json"), "w"), indent=1)
