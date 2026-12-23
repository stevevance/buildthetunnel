"""Solves the camera of the architect's street rendering from known corners of the model (a level camera with a raised lens), and
prints the matching view for tools/model-views.mjs. Usage: python3 refs/camera.py"""
import math
import numpy as np
from scipy.optimize import least_squares
FT, KZ = .3048, 111070
C = (-87.726154, 41.90914); NW = (-87.7263864, 41.9093699); SW = (-87.7263727, 41.9089081)
K = 111320*math.cos(math.radians(C[1])); dx, dz = (SW[0]-NW[0])*K, (NW[1]-SW[1])*KZ; l = math.hypot(dx, dz); ux, uz = dx/l, dz/l
def loc(p): u, h, v = p; return ((NW[0]-C[0])*K+(u*ux+v*uz)*FT, h*FT, (C[1]-NW[1])*KZ+(u*uz-v*ux)*FT)
P = [((114,69.5,10.17),(1249,422)), ((188,69.5,10.17),(1632,511)), ((114,69.5,33.8),(1128,468)), ((0,73,33.8),(198,253)), ((96,14.7,.3),(1143,888)),
     ((0,14.7,.3),(226,870)), ((96,0,1),(1140,1019)), ((48,46.2,1),(733,537)), ((40.58,32.65,1.6),(663,694)), ((55.42,32.65,1.6),(795,706))]
X = np.array([loc(a) for a, _ in P]); Y = np.array([b for _, b in P], float)
def proj(q, X):   # camera x, y, z, bearing (from east, towards south), focal length and horizon in pixels
    d = X-q[:3]; f = d[:,0]*math.cos(q[3])+d[:,2]*math.sin(q[3]); s = -d[:,0]*math.sin(q[3])+d[:,2]*math.cos(q[3])
    return np.c_[880.5+q[4]*s/f, q[5]-q[4]*d[:,1]/f]
b = min((least_squares(lambda q: (proj(q, X)-Y).ravel(), [x, 1.7, z, a, 1300, 950], x_scale=[10,1,10,.1,300,100], loss="soft_l1", f_scale=6) for x in (-45,-60) for z in (-30,0,20) for a in (-.4,0,.4)), key=lambda r: r.cost)
q = b.x; print("camera", q.round(3), "misses, pixels", np.linalg.norm(proj(q, X)-Y, axis=1).round(0))
fov = 56; t = (q[0]+50*math.cos(q[3]), q[1], q[2]+50*math.sin(q[3])); print(f"r20={q[0]:.2f},{q[1]:.2f},{q[2]:.2f}@{t[0]:.2f},{t[1]:.2f},{t[2]:.2f}@{fov}")
print("focal", round(q[4]), "horizon", round(q[5]), "fov", fov)
