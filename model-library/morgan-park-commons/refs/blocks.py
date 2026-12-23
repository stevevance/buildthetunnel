"""The later phases' building outlines, from the architect's axonometric massing view (private/web/u4.jpg): solves its camera from the
two phase 1 buildings and the arts center, then projects each block's roof corners back to the ground. Units: feet; w west of the Halsted
lot line, n north of the 115th St lot line."""
import numpy as np
from scipy.optimize import least_squares
K = [((484,873),(16.2,23.8,0)),((454,788),(16.2,23.8,27.7)),((820,588),(16.2,131.8,51)),((968,537),(16.2,168,51)),((1112,482),(19.5,214,50.5)),((1040,404),(81,206,50.5)),((410,605),(81,33,50.5)),
 ((1292,383),(19.5,381,50.5)),((1661,262),(19.5,570,50.5)),((1662,300),(16.2,572,27.7)),((1211,335),(81,389,50.5)),((692,93),(668,347,0)),((1735,350),(0,597.6,0)),((1330,535),(0,329.5,0)),((1205,598),(0,263.5,0)),((418,977),(0,0,0))]
P = np.array([k[0] for k in K], float); X = np.array([(-k[1][0], k[1][1], k[1][2]) for k in K], float)
def cam(p):
    c, (yaw, pitch, roll), f = p[:3], p[3:6], p[6]
    d = np.array([np.cos(pitch)*np.cos(yaw), np.cos(pitch)*np.sin(yaw), np.sin(pitch)]); r = np.cross(d, [0,0,1]); r /= np.linalg.norm(r); u = np.cross(r, d)
    r, u = r*np.cos(roll)+u*np.sin(roll), u*np.cos(roll)-r*np.sin(roll); return c, d, r, u, f
def proj(p, X):
    c, d, r, u, f = cam(p); v = X - c; z = v @ d; return np.c_[1000 + f*(v@r)/z, 575 - f*(v@u)/z]
best = None
for h in (300, 500, 900):
    for f in (1500, 2500, 4000):
        s = least_squares(lambda p: (proj(p, X)-P).ravel(), [400, -300, h, 2.4, -.5, 0, f], loss="soft_l1", f_scale=6, x_scale=[100,100,100,.1,.1,.1,500], max_nfev=3000)
        if best is None or s.cost < best.cost: best = s
p = best.x; print("camera", p.round(2)); print("residuals", (proj(p, X)-P).round(1).tolist())
def back(px, h):
    c, d, r, u, f = cam(p); v = d + r*(px[0]-1000)/f + u*(575-px[1])/f; q = c + v*(h-c[2])/v[2]; return (-q[0], q[1])
def height(base, top): # height of the vertical edge from its foot
    b = back(base, 0); hs = np.linspace(5, 90, 400); e = [np.hypot(*(proj(p, np.array([[-b[0], b[1], h]]))[0]-top)) for h in hs]; return hs[int(np.argmin(e))]
print("heights", [round(height(np.array(b), np.array(t)),1) for b,t in [((331,598),(313,518)),((808,445),(806,370)),((1089,354),(1085,285)),((938,256),(933,190)),((1368,262),(1363,204)),((692,93),(686,38))]])
R = dict(D1=[(313,518),(493,457),(384,316),(248,357)],D2=[(238,333),(383,314),(330,227),(215,265)],D3=[(188,246),(350,200),(330,190),(486,155),(460,129),(173,178)],Da=[(806,370),(916,317),(812,267),(711,293)],Db=[(668,262),(774,234),(697,182),(608,204)],Dc=[(585,193),(678,178),(594,107),(512,124)],
 Ea=[(1085,285),(1172,260),(1060,205),(978,219)],Eb=[(933,190),(1005,175),(868,107),(810,124)],Ec=[(780,118),(842,100),(838,92),(960,65),(917,49),(731,83)],Ed=[(1363,204),(1437,182),(1336,139),(1246,153)],Ee=[(1213,137),(1267,124),(1104,71),(1063,83)],Ef=[(1036,73),(1093,62),(1020,32),(964,42)],arts=[(610,50),(686,38),(640,15),(476,36)])
for k, v in R.items(): print(k, [tuple(np.round(back(q, 45 if k!="arts" else 36)).astype(int).tolist()) for q in v])
