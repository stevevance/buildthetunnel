# Download chosen Commons photos (1600 px thumbnails) from commons-search.json, write photos.json (title, url, author,
# license, date) and a 2x3 contact sheet photos-sheet.jpg.   python3 -I fetch-photos.py <dir> <title-substring> ...
import json, re, sys, time, urllib.request
from PIL import Image

d, keys = sys.argv[1], sys.argv[2:]
pages = json.load(open(f"{d}/commons-search.json"))["query"]["pages"].values()
meta, ims = [], []
for n, k in enumerate(keys, 1):
    p = next(p for p in pages if k in p["title"])
    i = p["imageinfo"][0]; m = i.get("extmetadata", {})
    fn = f"photo-{n:02d}.jpg"
    req = urllib.request.Request(i["thumburl"], headers={"User-Agent": "ChicagoCityscapeModeler/1.0 (steven@chicagocityscape.com)"})
    open(f"{d}/{fn}", "wb").write(urllib.request.urlopen(req, timeout=60).read()); time.sleep(1)
    meta.append({"file": fn, "title": p["title"], "url": i["descriptionurl"], "license": m.get("LicenseShortName", {}).get("value"),
                 "author": re.sub("<[^>]+>", "", m.get("Artist", {}).get("value", "")).strip(),
                 "date": m.get("DateTimeOriginal", {}).get("value", "")[:20]})
    ims.append(Image.open(f"{d}/{fn}").convert("RGB"))
json.dump(meta, open(f"{d}/photos.json", "w"), indent=1)
W, H = 700, 470
sheet = Image.new("RGB", (W * 2, H * ((len(ims) + 1) // 2)), "white")
for n, im in enumerate(ims):
    im.thumbnail((W, H)); sheet.paste(im, ((n % 2) * W, (n // 2) * H))
sheet.save(f"{d}/photos-sheet.jpg", quality=80)
for m in meta: print(m["file"], m["title"][:70], m["license"], m["author"][:30])
