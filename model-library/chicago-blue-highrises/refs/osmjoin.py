import json,math,numpy as np
from PIL import Image,ImageDraw
Image.MAX_IMAGE_PIXELS=None
W,E=-87.6595,-87.6500;_h=.0095*1510/1578;S,N=41.8962-_h/2,41.8962+_h/2
T=np.array(Image.open('DTM.tif')).astype(float)*.3048006;D=np.array(Image.open('DSM.tif')).astype(float)*.3048006
h,w=D.shape
print(D.shape,np.nanmedian(T),np.nanmax(D))
d=json.load(open('osm.json'));out=[]
for e in d['elements']:
  t=e.get('tags',{})
  if 'building' not in t and 'building:part' not in t and 'construction' not in str(t): continue
  rings=[e['geometry']] if 'geometry' in e else [m['geometry'] for m in e.get('members',[]) if m.get('role')=='outer' and m.get('geometry')]
  im=Image.new('1',(w,h));dr=ImageDraw.Draw(im);P=[]
  for r in rings:
    p=[((q['lon']-W)/(E-W)*w,(N-q['lat'])/(N-S)*h) for q in r];P+=r
    if len(p)>2: dr.polygon(p,fill=1)
  m=np.array(im)
  if m.sum()<50: continue
  la=sum(q['lat'] for q in P)/len(P);lo=sum(q['lon'] for q in P)/len(P)
  g=np.median(T[m]);v=D[m]-g
  # nearest edge distance to the station
  dist=min(math.hypot((q['lat']-41.8961)*111070,(q['lon']+87.6551)*82860) for q in P)
  out.append((e['type'][0]+str(e['id']),dist,lo,la,m.sum()*(.0095/1578*82860)*(_h/1510*111070),g,*[np.percentile(v,x) for x in(25,50,75,90,99)],t))
if __name__=='__main__':
  for o in sorted(out,key=lambda o:-o[9]):
    if o[9]>=20 or o[8]>20: print(o[0],*['%.0f'%o[1],'%.5f'%o[2],'%.5f'%o[3],'%.0fm2'%o[4],'g%.1f'%o[5]],'h25/50/75/90/99',*['%.1f'%x for x in o[6:11]],{k:v for k,v in o[11].items() if k in('name','addr:housenumber','addr:street','building','building:levels','height','architect','construction','start_date')})
