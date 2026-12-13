#!/usr/bin/env python3
"""Print the 4 m LiDAR grid (lidar-grid.csv) inside a lon/lat box as DSM metres above 181.0 m NAVD88 (lower-level
grade), in tens (0-9, then A=100.., Z=350..). Usage: python3 -I lidar_ascii.py lidar-grid.csv W S E N [W S E N ...]"""
import csv, sys
rows = [r for r in csv.reader(open(sys.argv[1]))][1:]
rows = [(float(a), float(b), float(d) if d not in ("", "None") else None) for a, b, c, d in rows]
CH = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"
a = list(map(float, sys.argv[2:]))
for i in range(0, len(a), 4):
    W, S, E, N = a[i:i + 4]
    sel = [r for r in rows if W <= r[0] <= E and S <= r[1] <= N]
    lats = sorted({r[1] for r in sel}, reverse=True)
    lons = sorted({r[0] for r in sel})
    print(f"box {W} {S} {E} {N}: cols {len(lons)} lon {lons[0]}..{lons[-1]}, rows north->south")
    d = {(r[0], r[1]): r[2] for r in sel}
    for la in lats:
        print(f"{la:.6f} " + "".join("." if d.get((lo, la)) is None else CH[max(0, min(35, int((d[(lo, la)] - 181.0) // 10)))] for lo in lons))
