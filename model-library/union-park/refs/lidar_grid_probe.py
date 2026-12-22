import sys; sys.argv=['x',sys.argv[1],sys.argv[2]]; sys.path.insert(0,sys.argv[2])
from lidar_buildings import *
lat0,lon0=41.8845,-87.6653; kx=111320*math.cos(math.radians(lat0))
inv=Transformer.from_crs(3435,4326,always_xy=True)
def loc(y,x):
    lo,la=inv.transform(ex['xmin']+(x+.5)*px,ex['ymax']-(y+.5)*px); return round((lo-lon0)*kx,1),round((la-lat0)*111070,1)
def grid(way,step=4,grow=4):
    e=E[way]; m=mask(ring(e),grow); ys,xs=np.nonzero(m); gr=np.median(dtm[mask(ring(e),6)&~mask(ring(e),2)]); s=int(step/FT/px)
    print(way,'NW corner local',loc(ys.min(),xs.min()),'step',step)
    for y in range(ys.min(),ys.max(),s): print(' '.join('%3d'%round((np.median(dsm[y:y+s,x:x+s])-gr)*FT) for x in range(xs.min(),xs.max(),s)))
    h=np.where(m,(dsm-gr)*FT,0); i=np.unravel_index(h.argmax(),h.shape); print('max',h.max().round(1),'at',loc(*i))
grid(('w',209830049),3); grid(('w',209828566),4,0); grid(('w',209828603),7,0); grid(('w',209828570),5,0); grid(('r',2817279),9,0); grid(('w',209828593),6,0); grid(('w',209828571),5,0);grid(('w',209828580),4,0); grid(('w',209830034),5,0); grid(('w',209828488),6,0); grid(('w',209828583),4,0); grid(('w',209828712),4,0); grid(('w',209830070),4,0); grid(('w',209828809),5,0); grid(('w',209828772),7,0)
