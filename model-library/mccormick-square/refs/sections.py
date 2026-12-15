#!/usr/bin/env python3
# McCormick Square: run the cook-county-lidar skill's profile script along named lines and print the height above the
# bare earth (DSM - DTM, m) every other sample with the local x/z (module centre -87.6195, 41.8528), compactly.
#   python3 -I model-library/mccormick-square/refs/sections.py name=lon,lat;lon,lat ...
import csv, math, os, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))
S = os.path.expanduser("~/.claude/skills/cook-county-lidar/scripts/lidar_profile.py")
L0, A0 = -87.6195, 41.8528; kx = 111320 * math.cos(math.radians(A0))
for spec in sys.argv[1:]:
    name, line = spec.split("=")
    out = os.path.join(HERE, "lidar-" + name + ".csv")
    subprocess.run([sys.executable, "-I", S, "--line=" + line, "--step", "3", "--out", out], check=True, capture_output=True)
    rows = list(csv.reader(open(out)))[1:]
    print(name + ":", " ".join("%d,%d:%.1f" % ((float(r[1]) - L0) * kx, (A0 - float(r[2])) * 111070, float(r[4]) - float(r[3])) for r in rows[::2]))
