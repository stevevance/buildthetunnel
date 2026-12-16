# Download the Chicago YIMBY renderings, drawings and photos into model-library/southbridge-1c/private/ (not openly licensed),
# with a downscaled copy (at most 1000 px) of each for viewing: python3 -I model-library/southbridge-1c/refs/fetch.py
import os, subprocess, urllib.request
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "private")
os.makedirs(OUT, exist_ok=True)
Y25 = "https://chicagoyimby.com/wp-content/uploads/2025/01/Southbridge-1C-"
Y26 = "https://chicagoyimby.com/wp-content/uploads/2026/08/Southbridge-August2026-"
FILES = {
    "yimby-1c-01-siteplan.jpg": Y25 + "01-1024x615.jpg",
    "yimby-1c-02-rendering.jpg": Y25 + "02-scaled.jpg",
    "yimby-1c-05-rendering.jpg": Y25 + "05-scaled.jpg",
    "yimby-1c-06-plans.jpg": Y25 + "06-scaled.jpg",
    "yimby-1c-07-elevations.jpg": Y25 + "07-1024x579.jpg",
    "yimby-1c-08-elevations.jpg": Y25 + "08-1024x579.jpg",
    "yimby-aug2026-02-photo.jpg": Y26 + "02.jpg",
    "yimby-aug2026-03-photo.jpg": Y26 + "03.jpg",
}
for name, url in FILES.items():
    path = os.path.join(OUT, name)
    if not os.path.exists(path):
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        try:
            with urllib.request.urlopen(req, timeout=40) as r, open(path, "wb") as f:
                f.write(r.read())
        except Exception as e:
            print("FAILED", name, e)
            continue
    small = os.path.join(OUT, "small-" + name)
    subprocess.run(["convert", path, "-resize", "1000x1000>", "-quality", "80", small], check=False)
    print(name, os.path.getsize(path))
