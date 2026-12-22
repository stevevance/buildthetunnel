import numpy as np, math, subprocess
from PIL import Image
D=np.array(Image.open('DTM.tif')).astype(float)*.3048006096; S=np.array(Image.open('DSM.tif')).astype(float)*.3048006096
la0,lo0=41.7399,-87.5348
kx=111320*math.cos(math.radians(la0)); kz=111070
# affine local->UTM, from three points through gdaltransform
pts=[(0,0),(400,0),(0,60),(-400,60)]
inp="\n".join(f"{lo0+x/kx} {la0-z/kz}" for x,z in pts)
out=[tuple(map(float,l.split()[:2])) for l in subprocess.run(["gdaltransform","-s_srs","EPSG:4326","-t_srs","EPSG:26916"],input=inp,text=True,capture_output=True).stdout.split("\n") if l]
o=np.array(out); ex=(o[1]-o[0])/400; ez=(o[2]-o[0])/60
print("resid",o[3]-(o[0]-400*ex+60*ez), ex, ez)
def at(M,x,z):
    e=o[0][0]+x*ex[0]+z*ez[0]; n=o[0][1]+x*ex[1]+z*ez[1]
    c=int((e-455120)/.5); r=int((4621110-n)/.5)
    return M[r,c] if 0<=r<360 and 0<=c<1880 else np.nan
G=lambda M,xs,zs: np.array([[at(M,x,z) for x in xs] for z in zs])
zs=np.arange(-75,75,.25)
def spans(col,thr):
    out=[];i=0
    while i<len(zs):
        if col[i]>thr:
            j=i
            while j+1<len(zs) and col[j+1]>thr:j+=1
            out.append((round(zs[i],1),round(zs[j]+.25,1),round(float(np.median(col[i:j+1])),2)));i=j+1
        else:i+=1
    return [s for s in out if s[1]-s[0]>=.5]
