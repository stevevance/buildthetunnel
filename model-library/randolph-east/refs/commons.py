#!/usr/bin/env python3
"""Fetch one openly licensed Wikimedia Commons photo (1600 px) per building category into model-library/randolph-east/refs/, with its
licence metadata in commons.json. Usage: python3 -I model-library/randolph-east/refs/commons.py"""
import json, re, time, urllib.parse, urllib.request
OUT = "model-library/randolph-east/refs/"
UA = {"User-Agent": "BuildTheTunnel-models/1.0 (Chicago Cityscape dev map; contact via chicagocityscape.com)"}
CATS = {"aon": "Aon Center (Chicago)", "pru2": "Two Prudential Plaza", "pru1": "One Prudential Plaza",
        "bcbs": "Blue Cross Blue Shield Tower", "p340": "340 on the Park", "buck": "The Buckingham (Chicago)",
        "ode": "Outer Drive East", "nht": "North Harbor Tower", "hp": "Harbor Point (Chicago)"}
OK = re.compile(r"^(CC0|Public domain|PDM|CC BY(-SA)? [0-9.]+)", re.I)
res = {}
for key, cat in CATS.items():
    q = urllib.parse.urlencode({"action": "query", "format": "json", "generator": "categorymembers", "gcmtitle": "Category:" + cat,
        "gcmtype": "file", "gcmlimit": 8, "prop": "imageinfo", "iiprop": "url|extmetadata|mime", "iiurlwidth": 1600})
    try:
        d = json.load(urllib.request.urlopen(urllib.request.Request("https://commons.wikimedia.org/w/api.php?" + q, headers=UA), timeout=30))
    except Exception as e:
        res[key] = {"category": cat, "error": str(e)}; print(key, "error", e); time.sleep(2); continue
    pages = sorted(d.get("query", {}).get("pages", {}).values(), key=lambda p: p["title"])
    for p in pages:
        ii = p["imageinfo"][0]; md = ii.get("extmetadata", {})
        lic = md.get("LicenseShortName", {}).get("value", "")
        if ii.get("mime") != "image/jpeg" or not OK.match(lic): continue
        f = f"wm-{key}.jpg"
        try:
            open(OUT + f, "wb").write(urllib.request.urlopen(urllib.request.Request(ii["thumburl"], headers=UA), timeout=60).read())
        except Exception as e:
            res[key] = {"category": cat, "error": str(e)}; print(key, "download error", e); break
        strip = lambda s: re.sub(r"<[^>]+>", "", s or "").strip()
        res[key] = {"file": f, "category": cat, "title": p["title"], "url": ii["descriptionurl"], "license": lic,
                    "author": strip(md.get("Artist", {}).get("value")), "date": strip(md.get("DateTimeOriginal", {}).get("value"))[:20]}
        print(key, f, lic, res[key]["author"][:40], res[key]["date"])
        break
    else:
        res.setdefault(key, {"category": cat, "error": "no openly licensed JPEG in the first 8 files"}); print(key, "none")
    time.sleep(1.5)
json.dump(res, open(OUT + "commons.json", "w"), indent=1)
