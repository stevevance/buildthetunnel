# python3 -I commons.py <refs dir>: saves two openly licensed Wikimedia Commons photos (1600 px) per category of
# Millennium Park's parts, and their licence metadata in commons.json. Files: wm-<n>.jpg.
import sys, os, json, time, urllib.request, urllib.parse
D = sys.argv[1]
CATS = ["Jay Pritzker Pavilion", "BP Pedestrian Bridge", "Nichols Bridgeway", "Crown Fountain", "Cloud Gate",
        "Lurie Garden", "Wrigley Square", "Exelon Pavilions", "Harris Theater for Music and Dance", "McCormick Tribune Plaza & Ice Rink"]
UA = {"User-Agent": "ChicagoCityscapeModels/1.0 (steven@chicagocityscape.com)"}
OK = ("cc-by", "cc0", "public domain", "pd")
def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()
meta, n = [], 0
for cat in CATS:
    q = {"action": "query", "format": "json", "generator": "categorymembers", "gcmtitle": "Category:" + cat, "gcmtype": "file",
         "gcmlimit": "30", "prop": "imageinfo", "iiprop": "url|extmetadata|size", "iiurlwidth": "1600"}
    try: pages = json.loads(get("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(q))).get("query", {}).get("pages", {})
    except Exception as e: print(cat, e); continue
    got = 0
    for p in sorted(pages.values(), key=lambda p: p["title"]):
        ii = p["imageinfo"][0]; em = ii.get("extmetadata", {})
        lic = em.get("LicenseShortName", {}).get("value", "")
        if not p["title"].lower().endswith((".jpg", ".jpeg")) or ii.get("width", 0) < 1200 or not lic.lower().startswith(OK): continue
        n += 1; fn = f"wm-{n}.jpg"
        try: open(os.path.join(D, fn), "wb").write(get(ii["thumburl"]))
        except Exception as e: print(fn, e); n -= 1; continue
        meta.append({"file": fn, "category": cat, "title": p["title"], "url": ii["descriptionurl"], "license": lic,
                     "author": em.get("Artist", {}).get("value", "")[:200], "date": em.get("DateTimeOriginal", {}).get("value", "")[:40]})
        got += 1; time.sleep(1)
        if got == 2: break
    time.sleep(1)
json.dump(meta, open(os.path.join(D, "commons.json"), "w"), indent=1)
print(n, "photos")
