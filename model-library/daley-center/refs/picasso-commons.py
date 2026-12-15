# python3 -I model-library/daley-center/refs/picasso-commons.py: searches Wikimedia Commons for photos of the Chicago Picasso, keeps
# openly licensed ones, saves 1600 px copies as picasso-N.jpg and their metadata in picasso-commons.json, and a contact
# sheet (picasso-sheet.jpg, not a reference) for choosing.
import json, os, re, time, urllib.request, urllib.parse
HERE = os.path.dirname(os.path.abspath(__file__))
UA = {"User-Agent": "BuildTheTunnel-models/1.0 (Chicago Cityscape Development Map; steven@chicagocityscape.com)"}
def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()
q = urllib.parse.urlencode({"action": "query", "format": "json", "generator": "search", "gsrnamespace": 6,
                            "gsrsearch": "Chicago Picasso Daley Plaza sculpture", "gsrlimit": 40, "prop": "imageinfo",
                            "iiprop": "url|extmetadata|size", "iiurlwidth": 1600})
pages = json.loads(get("https://commons.wikimedia.org/w/api.php?" + q))["query"]["pages"].values()
ok = re.compile(r"^(CC BY(-SA)? [0-9.]+|CC0|Public domain|PD)", re.I)
keep = []
for p in sorted(pages, key=lambda p: p["index"]):
    ii = p["imageinfo"][0]; md = ii.get("extmetadata", {})
    lic = md.get("LicenseShortName", {}).get("value", "")
    if not ok.match(lic) or not p["title"].lower().endswith((".jpg", ".jpeg")): continue
    keep.append({"title": p["title"], "page": ii["descriptionurl"], "thumb": ii["thumburl"], "license": lic,
                 "author": re.sub("<[^>]+>", "", md.get("Artist", {}).get("value", "")).strip(),
                 "date": re.sub("<[^>]+>", "", md.get("DateTimeOriginal", {}).get("value", "")).strip()[:10]})
keep = keep[:12]
for i, k in enumerate(keep, 1):
    k["file"] = "picasso-%d.jpg" % i
    open(os.path.join(HERE, k["file"]), "wb").write(get(k["thumb"])); time.sleep(1.5)
    print(k["file"], k["license"], k["author"][:30], k["title"][:70])
json.dump(keep, open(os.path.join(HERE, "picasso-commons.json"), "w"), indent=1)
try:
    from PIL import Image
    W, H = 350, 350
    sheet = Image.new("RGB", (W * 4, H * 3), "white")
    for i, k in enumerate(keep):
        im = Image.open(os.path.join(HERE, k["file"])); im.thumbnail((W, H))
        sheet.paste(im, ((i % 4) * W, (i // 4) * H))
    sheet.save("/tmp/daley-picasso-sheet.jpg", quality=80)
    print("sheet /tmp/daley-picasso-sheet.jpg")
except ImportError:
    print("no PIL")
