#!/usr/bin/env python3
"""
Measure the shell from LJC's drone photo (undated, about spring 2026; not committed: see quantum-park-south-works.md). Fits a camera to the hall's corners as
OSM way 1567192087 gives them, plus the lake's horizon, then turns pixels into metres on the ground or on a wall.
Pixels are of the photo shown 1510 wide. Needs numpy and scipy: python3 photo-fit.py
Result on 2026-12-31: every corner within 6 px; parapet 10.6 m on the west end; windows every 3.35 m (11 ft), which confirms the scale.
"""
import numpy as np
from scipy.optimize import least_squares

TH = np.radians(30.1); C, S = np.cos(TH), np.sin(TH); W, H = 1510, 733
at = lambda u, v, y: (u * C + v * S, y, -u * S + v * C)          # building frame to x east, y up, z south

def proj(p, P):
    cx, cy, cz, yaw, pitch, roll, f = p; d = np.array(P, float) - [cx, cy, cz]
    fw = np.array([np.sin(yaw) * np.cos(pitch), np.sin(pitch), -np.cos(yaw) * np.cos(pitch)]); r = np.array([np.cos(yaw), 0, np.sin(yaw)]); u = np.cross(r, fw)
    r2, u2 = np.cos(roll) * r + np.sin(roll) * u, -np.sin(roll) * r + np.cos(roll) * u; z = d @ fw
    return np.array([W / 2 + f * (d @ r2) / z, H / 2 - f * (d @ u2) / z])

CORNERS = [((-47.4, 58.7, 0), (863, 495)), ((-47.4, 58.7, 1), (869, 391)), ((-47.4, -4.6, 1), (501, 300)), ((46, 58.7, 1), (1186, 250)), ((46, 58.7, 0), (1177, 303)), ((46, -4.6, 1), (868, 216))]
def miss(q):
    p, h = q[:7], q[7]; r = [proj(p, at(u, v, y * h)) - t for (u, v, y), t in CORNERS]
    for az in (-30, 0, 25):                                     # the horizon, 0.21 degrees below level from 43 m up
        a = p[3] + np.radians(az); x = proj(p, (p[0] + 2e4 * np.sin(a), p[1] - 2e4 * np.tan(np.radians(.21)), p[2] - 2e4 * np.cos(a)))
        r.append([x[1] - np.interp(x[0], [0, 755, 1509], [67, 58, 50]), 0])
    return np.concatenate(r)
fit = least_squares(miss, [-59, 51, 177, .35, -.28, 0, 1100, 12], x_scale=[30, 20, 30, .2, .1, .05, 300, 3]); p = fit.x[:7]
print("camera", p[:3].round(1), "looking", np.degrees(p[3:6]).round(1), "focal px", round(p[6]), "| parapet", round(fit.x[7], 2), "m | worst miss", round(abs(fit.fun).max(), 1), "px")

west = lambda x, y: least_squares(lambda q: proj(p, at(-47.4, q[0], q[1])) - [x, y], [30, 4]).x.round(2)      # v, y on the west end
south = lambda x, y: least_squares(lambda q: proj(p, at(q[0], 58.7, q[1])) - [x, y], [0, 4]).x.round(2)       # u, y on the river side
def ground(x, y):
    X, Z = least_squares(lambda q: proj(p, (q[0], 0, q[1])) - [x, y], [-40, 0]).x; return round(X * C - Z * S, 1), round(X * S + Z * C, 1)
for name, f, x, y in [("5th upper window, top left", west, 652.7, 356.7), ("6th", west, 671.3, 361.9), ("7th", west, 691, 367.4), ("big door, top left", west, 808.4, 418.7), ("river-side parapet, near", south, 869.6, 408.4), ("river-side parapet, far", south, 1184.6, 260.9),
                      ("yard's far corner", ground, 196.7, 460), ("yard's near corner", ground, 266.7, 518)]: print(f"{name:28s}", *f(x, y))
