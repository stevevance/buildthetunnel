"""Find openly licensed Commons photos of the Adler Planetarium, save 1600 px copies to refs/photos/ and their
metadata to refs/commons.json, and a small contact sheet refs/photos-sheet.jpg (PIL, if installed)."""
import json, os, re, sys, urllib.parse, urllib.request
D = os.path.dirname(os.path.abspath(__file__))
P = os.path.join(D, "photos"); os.makedirs(P, exist_ok=True)
UA = {"User-Agent": "BuildTheTunnel-models/1.0 (model reference; contact via repo)"}
API = "https://commons.wikimedia.org/w/api.php?"
def get(params):
    req = urllib.request.Request(API + urllib.parse.urlencode(params), headers=UA)
    return json.load(urllib.request.urlopen(req, timeout=30))
q = get({"action": "query", "format": "json", "generator": "categorymembers", "gcmtype": "file", "gcmlimit": 60,
         "gcmtitle": "Category:Adler Planetarium", "prop": "imageinfo",
         "iiprop": "url|extmetadata|size", "iiurlwidth": 1600})
OPEN = re.compile(r"^(CC0|Public domain|PDM|CC BY(-SA)? [0-9.]+)", re.I)
keep = []
for p in sorted(q.get("query", {}).get("pages", {}).values(), key=lambda p: p.get("index", 0)):
    if "imageinfo" not in p:
        continue
    ii = p["imageinfo"][0]; m = ii.get("extmetadata", {})
    lic = m.get("LicenseShortName", {}).get("value", "")
    t = p["title"]
    if not OPEN.match(lic) or not re.search(r"\.jpe?g$", t, re.I) or re.search(r"interior|inside|exhibit|logo|map|night sky|telescope", t, re.I):
        continue
    keep.append({"title": t, "page": ii["descriptionurl"], "thumb": ii.get("thumburl"), "license": lic,
                 "author": re.sub("<[^>]+>", "", m.get("Artist", {}).get("value", "")).strip(),
                 "date": m.get("DateTimeOriginal", {}).get("value", "")[:20]})
keep = keep[:int(sys.argv[1]) if len(sys.argv) > 1 else 8]
for i, k in enumerate(keep, 1):
    k["file"] = "photos/wm-%d.jpg" % i
    req = urllib.request.Request(k["thumb"], headers=UA)
    open(os.path.join(D, k["file"]), "wb").write(urllib.request.urlopen(req, timeout=60).read())
    print(i, k["title"], "|", k["license"], "|", k["author"][:40], "|", k["date"])
json.dump(keep, open(os.path.join(D, "commons.json"), "w"), indent=1)
try:
    from PIL import Image
    W, H, C = 450, 300, 4
    rows = (len(keep) + C - 1) // C
    sheet = Image.new("RGB", (W * C, H * rows), "white")
    for i, k in enumerate(keep):
        im = Image.open(os.path.join(D, k["file"])); im.thumbnail((W, H))
        sheet.paste(im, ((i % C) * W, (i // C) * H))
    sheet.save(os.path.join(D, "photos-sheet.jpg"), quality=80)
except Exception as e:
    print("no sheet:", e)
