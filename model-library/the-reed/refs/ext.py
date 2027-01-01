import numpy as np
from PIL import Image
def load(i): return np.asarray(Image.open(f'dl/e{i}.png')).astype(float)
# quad corners in n.png / s.png px -> e px = *1.5+150 ; ew.png: px*1.9 + (150,250), W elevation x-1240
cfg={'N':(27,[(346,101),(1177,104),(1174,1449),(342,1448)],lambda p:(p[0]*1.5+150,p[1]*1.5+150)),
'S':(28,[(291,98),(1121,94),(1134,1441),(303,1443)],lambda p:(p[0]*1.5+150,p[1]*1.5+150)),
'E':(29,[(349,30),(577,30),(577,1094),(350,1094)],lambda p:(p[0]*1.9+150,p[1]*1.9+250)),
'W':(30,[(1773-1240,23),(1999-1240,22),(2007-1240,1086),(1781-1240,1087)],lambda p:(p[0]*1.9+150,p[1]*1.9+250))}
for k,(pg,q,f) in cfg.items():
    im=load(pg); q=[f(p) for p in q]; W=1660 if k in 'NS' else 580; H=2700
    src=[c for p in q for c in p]
    # coefficients for PERSPECTIVE mapping out->in
    A=[];B=[]
    for (X,Y),(x,y) in zip([(0,0),(W,0),(W,H),(0,H)],q):
        A+= [[X,Y,1,0,0,0,-x*X,-x*Y],[0,0,0,X,Y,1,-y*X,-y*Y]]; B+=[x,y]
    c=np.linalg.solve(np.array(A),np.array(B))
    o=Image.fromarray(im.astype('uint8')).transform((W,H),Image.PERSPECTIVE,tuple(c),Image.BICUBIC); o.save(f'dl/t{k}.png')
    a=np.asarray(o).astype(float)
    rows=a[:, int(W*.1):int(W*.9)].mean(1)
    # slab lines: local darkest rows
    d=[y for y in range(6,H-6) if rows[y]==rows[y-6:y+7].min() and rows[y]<np.median(rows)-25]
    print(k,len(d),d)
