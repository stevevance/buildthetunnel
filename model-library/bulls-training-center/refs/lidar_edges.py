"""Roof edges, levels and ground from the grid lidar_grid.py saved. Usage: lidar_edges.py <dir with lidar.npz>"""
import numpy as np,math,sys
d=np.load(sys.argv[1]+'/lidar.npz');x0,x1,y0,y1=d['ext'];KX=111320*math.cos(math.radians(41.88102));KZ=111070
G=181.15;h=d['dsm']-G;t=d['dtm'];H,W=h.shape
X=(x0+(np.arange(W)+.5)/W*(x1-x0)+87.6711)*KX;Z=(41.88102-(y1-(np.arange(H)+.5)/H*(y1-y0)))*KZ
def box(a,xa,xb,za,zb): return a[np.ix_((Z>=za)&(Z<=zb),(X>=xa)&(X<=xb))]
def edges(row,axis,lvl):
    m=np.where(row>lvl)[0];return axis[m[0]],axis[m[-1]]
print('west edge of high roof (>11.5 m) by z:')
print([(z,round(float(edges(h[np.argmin(abs(Z-z)),(X>-50)&(X<8)],X[(X>-50)&(X<8)],11.5)[0]),1)) for z in np.arange(-17,22,1.0)])
def med_edges(xa,xb,za,zb,lvl,along):
    s=box(h,xa,xb,za,zb)
    if along=='x': ax=X[(X>=xa)&(X<=xb)];r=[edges(q,ax,lvl) for q in s if (q>lvl).any()]
    else: ax=Z[(Z>=za)&(Z<=zb)];r=[edges(q,ax,lvl) for q in s.T if (q>lvl).any()]
    return np.round(np.median(np.array(r),axis=0),2)
print('high roof E edge',med_edges(-30,8,-12,16,11.5,'x'),' N,S',med_edges(-35,0,-24,22.5,11.5,'z'))
print('low roof N,S at x 6..13',med_edges(6,13,-35,34,8,'z'),' E edge',med_edges(5,30,-25,10,8,'x'),' W edge north bay',med_edges(-46,0,-26,-20,8,'x'),' W edge south bay',med_edges(-46,-25,25,29,8,'x'),' SE bay E edge',med_edges(5,30,22.5,28,8,'x'))
print('green roof E edge',med_edges(16,45,-20,8,4,'x'),' N,S',med_edges(28,35,-35,18,4,'z'),' S at x17-24',med_edges(17,24,-35,20.3,4,'z'))
print('small bldg x',med_edges(50,76,-27,-20,4,'x'),' z',med_edges(60,71,-35,-7.5,4,'z'),' notch x',med_edges(50,76,-15,-11,4,'x'))
for n,b in dict(high_mid=(-35,0,0,5),high_n=(-35,0,-16,-14),high_s=(-35,0,18,20),low_n=(-35,0,-26,-21),low_e=(7,13,-15,20),low_sw=(-37,-26,25,28),screen=(-19,2,23,29),green=(18,35,-25,-15),terrace=(17,23,-8,2),small=(60,71,-19,-12),planter=(28,34,15,22)).items():
    q=box(h,*b);print(n,np.round(np.percentile(q,[5,50,95]),2))
for n,b in dict(all=(-60,75,-45,60),wood=(-55,-48,-20,20),wood_walk=(-47,-45,-10,20),madison=(-30,30,-46,-40),madison_walk=(-30,30,-34,-33),court_south=(-30,20,32,38)).items(): print('DTM',n,np.round(np.percentile(box(t,*b),[5,50,95]),2))
