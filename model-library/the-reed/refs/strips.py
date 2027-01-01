import numpy as np, json
from PIL import Image
G=[(2681,2058),(2058,1563),(1563,1012),(1012,461),(461,60)]
lines=[2681,2602,2524,2444,2366,2287,2209,2131,2058,1980,1902,1823,1744,1665,1563,1484,1406,1327,1248,1170,1091,1012,933,855,776,697,618,540,461,382,303,224,146,60]
out={}
for k in 'NSEW':
    a=np.asarray(Image.open(f'dl/t{k}.png')).astype(float); W=a.shape[1]; L=61.9 if k in'NS' else 21.5; s=L/W
    for gi,(b,t) in enumerate(G):
        prof=[]
        for lo,hi in zip(lines,lines[1:]):
            if lo<=b and hi>=t: prof.append(np.median(a[hi+16:lo-14],axis=0))
        p=np.median(prof,axis=0); dark=p<150
        runs=[];i=0
        while i<W:
            if dark[i]:
                j=i
                while j<W and dark[j]: j+=1
                runs.append((i,j)); i=j
            else:i+=1
        pan=[(round(i*s,2),round(j*s,2)) for i,j in runs if j-i>=8]
        mul=[round((i+j)/2*s,2) for i in [0] for i,j in runs if j-i<8]
        out[f'{k}{gi}']=dict(panels=pan,mull=mul); print(k,gi,'P',len(pan),' '.join(f'{x}-{y}' for x,y in pan)); print('   M',mul)
json.dump(out,open('strips.json','w'))
