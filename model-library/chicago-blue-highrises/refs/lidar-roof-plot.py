import sys,re
src=open('osmjoin.py').read().split("if __name__")[0]; exec(src)  # shares the raster and OSM loading in osmjoin.py
from PIL import ImageFont
P=sys.argv[1]
own={'w548876546':'avenir','w791826141':'westerly','w477699':'','w477700749':'spokeS','w477700750':'spokeN','w1443435051':'spokeN12','w1286900332':'nwtower','w210307153':'inspire','w926226964':'nevele22','w210307023':'1030 Huron','w210308544':'mondial','w210308468':'950 Erie'}
res={}
# roof clusters: histogram of DSM height per footprint, ground = median DTM in a ring outside
H=D-T
for e in d['elements']:
  k=e['type'][0]+str(e['id'])
  if own.get(k):
    r=e['geometry']; p=[((q['lon']-W)/(E-W)*w,(N-q['lat'])/(N-S)*h) for q in r]
    im=Image.new('1',(w,h));ImageDraw.Draw(im).polygon(p,fill=1);m=np.array(im)
    xs=[a for a,b in p];ys=[b for a,b in p]
    big=Image.new('1',(w,h));dr=ImageDraw.Draw(big);dr.polygon(p,fill=1);dr.line(p+p[:1],fill=1,width=16);ring=np.array(big)&~m
    g=np.median(T[ring]);v=(D[m]-g);hist=np.histogram(v,bins=np.arange(-1,70,1))[0]
    cell=(.0095/1578*82860)*(_h/1510*111070)
    top=[(int(i-1),round(hist[i]*cell)) for i in np.argsort(-hist)[:9] if hist[i]*cell>25]
    res[k]=dict(name=own[k],ground_navd88_m=round(float(g),2),height_band_floor_m__area_m2=sorted(top),max_m=round(float(v.max()),1),ring_lonlat=[[q['lon'],q['lat']] for q in r])
    print(k,own[k],'g%.2f'%g,'max%.1f'%v.max(),sorted(top))
json.dump(res,open('res.json','w'))
def crop(lo0,la0,lo1,la1,name,sc=4):
  x0,x1=[int((l-W)/(E-W)*w) for l in(lo0,lo1)];y0,y1=[int((N-l)/(N-S)*h) for l in(la1,la0)]
  c=np.clip((D[y0:y1,x0:x1]-180.6)/60,0,1);gy,gx=np.gradient(D[y0:y1,x0:x1]);s=np.clip(.75+.3*(gx+gy)/np.sqrt(1+gx**2+gy**2),.2,1)
  import colorsys
  a=np.stack([np.interp(c,[0,.2,.4,.6,.8,1],q) for q in([40,60,230,250,220,255],[60,160,220,140,50,255],[90,110,80,40,140,255])],-1)*s[...,None]
  im=Image.fromarray(a.astype('uint8')).resize(((x1-x0)*sc,int((y1-y0)*sc*1.336)));dr=ImageDraw.Draw(im)
  for o in d['elements']:
    if 'geometry' in o and ('building' in o['tags'] or 'building:part' in o['tags']):
      pp=[(((q['lon']-W)/(E-W)*w-x0)*sc,((N-q['lat'])/(N-S)*h-y0)*sc*1.336) for q in o['geometry']];dr.line(pp,fill='white')
  f=ImageFont.load_default(13)
  for yy in range(y0+3,y1,9):
    for xx in range(x0+3,x1,12):
      v=D[yy,xx]-180.6
      if v>7: dr.text(((xx-x0)*sc-8,(yy-y0)*sc*1.336-6),'%.0f'%v,fill='black',font=f)
  im.save(P+'/refs/'+name)
crop(-87.6558,41.8944,-87.6522,41.8963,'lidar2022-roof-heights-core.png')
crop(-87.6577,41.8932,-87.6559,41.8946,'lidar2022-roof-heights-west.png')
