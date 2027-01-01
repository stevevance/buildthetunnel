# Gathers a site's data before its model is researched: OpenStreetMap outlines, 2022 LiDAR heights, the 2025 county aerial,
# roof colors and openly licensed Commons photos. Takes about 2 minutes, nearly all of it the county's aerial server.
#
#   uv run --no-project --with numpy --with pillow python tools/site-pack.py <slug> <lon> <lat> <half-width m> <out dir> ["photo search words"]
#
# Writes buildings.json (each building's ring in the model's local metres, x east and z south of lon/lat; LiDAR heights in metres
# above the ground; its main roof levels with their shares; its median roof color), ortho.jpg, ortho-overlay.jpg,
# lidar-overlay.jpg, ndsm.npy (2 ft grid, metres), osm.json, photos.json and photos.jpg.
# Limits: the LiDAR is from 2022 (check for demolished and new buildings against the aerial) and misses some tower roofs;
# roof colors are washed out on white roofs. It stops if a server moves the box asked for, so nothing comes out squeezed.
import sys,json,math,io,os,time,ssl,subprocess,urllib.request,urllib.parse
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image,ImageDraw,ImageFont
if len(sys.argv)<6: sys.exit('usage: site-pack.py <slug> <lon> <lat> <half-width m> <out dir> ["photo search words"]')
words=sys.argv[6] if len(sys.argv)>6 else None
slug,lon0,lat0,half,out=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]),float(sys.argv[4]),sys.argv[5]
os.makedirs(out,exist_ok=True); T0=time.time(); log=[]
kx=111320*math.cos(math.radians(lat0)); kz=111070
def loc(lon,lat): return ((lon-lon0)*kx,(lat0-lat)*kz)
def sp(lon,lat):
    a=6378137.0;f=1/298.257222101;e2=f*(2-f);ep=e2/(1-e2);k=0.999975;l0=math.radians(-88-20/60);p0=math.radians(36+40/60)
    M=lambda p:a*((1-e2/4-3*e2**2/64-5*e2**3/256)*p-(3*e2/8+3*e2**2/32+45*e2**3/1024)*math.sin(2*p)+(15*e2**2/256+45*e2**3/1024)*math.sin(4*p)-(35*e2**3/3072)*math.sin(6*p))
    p=math.radians(lat);l=math.radians(lon);n=a/math.sqrt(1-e2*math.sin(p)**2);t=math.tan(p)**2;c=ep*math.cos(p)**2;A=(l-l0)*math.cos(p)
    x=k*n*(A+(1-t+c)*A**3/6+(5-18*t+t*t+72*c-58*ep)*A**5/120)+300000
    y=k*(M(p)-M(p0)+n*math.tan(p)*(A*A/2+(5-t+9*c+4*c*c)*A**4/24+(61-58*t+t*t)*A**6/720))
    return x*3937/1200,y*3937/1200
UA={'User-Agent':'site-research/1.0'}
MAC='/opt/homebrew/etc/ca-certificates/cert.pem'; CTX=ssl.create_default_context(cafile=MAC if os.path.exists(MAC) else None)   # (the county's DigiCert root is missing from older lists; checking stays on)
def get(u,p=None,tries=3):
    for i in range(tries):
        try: return urllib.request.urlopen(urllib.request.Request(u,urllib.parse.urlencode(p).encode() if p else None,UA),timeout=60,context=CTX).read()
        except Exception as e: err=e; time.sleep(2+3*i)
    raise err
cx,cy=sp(lon0,lat0); h=half/0.3048006; BOX=(cx-h,cy-h,cx+h,cy+h)
def timed(name,fn):
    t=time.time()
    try: r=fn(); log.append(f'{name} {time.time()-t:.1f}s'); return r
    except Exception as e: log.append(f'{name} FAILED {time.time()-t:.1f}s {str(e)[:120]}'); return None
def osm():
    d=half/kz; e=half/kx; b=f'{lat0-d:.6f},{lon0-e:.6f},{lat0+d:.6f},{lon0+e:.6f}'
    q=f'[out:json][timeout:60];(way["building"]({b});way["building:part"]({b});relation["building"]({b});way["highway"]({b});way["railway"~"rail|light_rail"]({b});way["leisure"]({b}););out tags geom;'
    php=os.path.expanduser('~/Sites/Chicago Cityscape/cli/overpass.php')
    if os.path.exists(php): j=json.loads(subprocess.run(['php',php,'--json'],input=q,capture_output=True,text=True,timeout=120).stdout)
    else: j=json.loads(get('https://api.overspan.dev/api/interpreter',dict(data=q)))   # a cloud session: its proxy adds the key
    json.dump(j,open(out+'/osm.json','w')); return j
def tile(base,extra,box,n):
    p=dict(bbox=','.join(map(str,box)),bboxSR=3435,imageSR=3435,size=f'{n},{n}',f='json',**extra); j=json.loads(get(base+'/exportImage',p)); e=j['extent']
    assert abs(e['xmin']-box[0])<3 and abs(e['ymax']-box[3])<3,('extent moved',e,box)
    return Image.open(io.BytesIO(get(j['href']))),e
def grid(base,extra,px_ft,k):   # k x k tiles, fetched together
    n=int(2*h/k/px_ft); s=2*h/k; jobs=[(i,j,(BOX[0]+i*s,BOX[1]+j*s,BOX[0]+(i+1)*s,BOX[1]+(j+1)*s)) for i in range(k) for j in range(k)]
    with ThreadPoolExecutor(4) as ex: res=list(ex.map(lambda q:(q[0],q[1],tile(base,extra,q[2],n)[0]),jobs))
    im=Image.new(res[0][2].mode if 'tiff' in extra['format'] else 'RGB',(n*k,n*k))
    for i,j,t in res: im.paste(t if im.mode!='RGB' else t.convert('RGB'),(i*n,(k-1-j)*n))
    return im
B='https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_%s_2022/ImageServer'
F=dict(format='tiff',pixelType='F32',interpolation='RSP_NearestNeighbor')
def commons():   # by name when search words are given, else whatever was taken nearby
    how=dict(generator='search',gsrsearch=words+' filetype:bitmap',gsrnamespace=6,gsrlimit=40) if words else dict(generator='geosearch',ggsprimary='all',ggsnamespace=6,ggsradius=int(min(max(half*1.4,500),1000)),ggscoord=f'{lat0}|{lon0}',ggslimit=60)
    j=json.loads(get('https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(dict(action='query',format='json',prop='imageinfo',iiprop='url|size|extmetadata',iiurlwidth=400,**how))))
    if 'error' in j: raise RuntimeError(str(j['error'])[:100])
    r=[]
    for p in (j.get('query') or {}).get('pages',{}).values():
        if not p.get('imageinfo'): continue
        i=p['imageinfo'][0]; m=i['extmetadata']; g=lambda k:(m.get(k) or {}).get('value','')
        lic=g('LicenseShortName')
        if not any(s in lic for s in('CC','Public','PD')): continue
        r.append(dict(title=p['title'],license=lic,date=g('DateTimeOriginal')[:10],url=i['descriptionurl'],thumb=i.get('thumburl')))
    r.sort(key=lambda x:x['date'],reverse=True); json.dump(r,open(out+'/photos.json','w'),indent=1); return r
with ThreadPoolExecutor(5) as ex:
    f=dict(osm=ex.submit(timed,'osm',osm),dsm=ex.submit(timed,'dsm',lambda:grid(B%'DSM',F,2,1)),dtm=ex.submit(timed,'dtm',lambda:grid(B%'DTM',F,2,1)),
      ortho=ex.submit(timed,'ortho',lambda:grid('https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer',dict(format='jpg'),1.0 if half>220 else 0.5,3)),photos=ex.submit(timed,'photos',commons))
    R={k:v.result() for k,v in f.items()}
N=G=None
if R['dsm'] is not None and R['dtm'] is not None:
    S=np.array(R['dsm'],float);D=np.array(R['dtm'],float);S[S<-1e3]=np.nan;D[D<-1e3]=np.nan;N=(S-D)*.3048006;G=float(np.nanmedian(D))*.3048006;np.save(out+'/ndsm.npy',N.astype('float32'))
def px(p,n): return ((p[0]-BOX[0])/(2*h)*n,(BOX[3]-p[1])/(2*h)*n)
blds=[]
if R['osm']:
    for e in R['osm']['elements']:
        t=e.get('tags') or {}
        if 'building' not in t and 'building:part' not in t: continue
        rings=[e['geometry']] if 'geometry' in e else [m['geometry'] for m in e.get('members',[]) if m.get('role')=='outer' and 'geometry' in m]
        for g in rings:
            S2=[sp(p['lon'],p['lat']) for p in g]; o=dict(id=e['id'],name=t.get('name'),part='building:part' in t,osm_height=t.get('height'),levels=t.get('building:levels'),address=' '.join(filter(None,[t.get('addr:housenumber'),t.get('addr:street')])) or None,ring=[[round(v,2) for v in loc(p['lon'],p['lat'])] for p in g])
            if len(S2)<4: continue
            if N is not None:
                n=N.shape[0]; m=Image.new('L',(n,n)); ImageDraw.Draw(m).polygon([px(p,n) for p in S2],fill=1); v=N[np.array(m)>0]; v=v[~np.isnan(v)]
                if len(v)>8:
                    o['lidar_m']={k:round(float(np.percentile(v,q)),1) for k,q in(('p10',10),('p50',50),('p90',90),('max',99.5))}
                    hist=np.histogram(v,bins=np.arange(0,max(v.max(),1)+1.5,1.0)); lv=sorted(((int(c),float(b)) for c,b in zip(*hist) if c>0.12*len(v)),reverse=True)[:4]; o['roof_levels_m']=[[b+.5,round(c/len(v),2)] for c,b in lv]
            if R['ortho'] is not None:
                n=R['ortho'].size[0]; m=Image.new('L',(n,n)); ImageDraw.Draw(m).polygon([px(p,n) for p in S2],fill=1); c=np.array(R['ortho'])[np.array(m)>0]
                if len(c)>20: o['roof_hex']='#%02x%02x%02x'%tuple(int(x) for x in np.median(c,axis=0))
            blds.append(o)
json.dump(dict(slug=slug,origin=[lon0,lat0],axes='x east, z south, metres',ground_navd88_m=G,buildings=blds),open(out+'/buildings.json','w'))
def overlay(im,name):
    d=ImageDraw.Draw(im); n=im.size[0]
    for i,b in enumerate(blds):
        q=[px(sp(lon0+x/kx,lat0-z/kz),n) for x,z in b['ring']]; d.line(q,fill=(255,60,40),width=2)
        if not b['part']: x=sum(p[0] for p in q)/len(q);y=sum(p[1] for p in q)/len(q); s=f"{i}: {b.get('lidar_m',{}).get('p90','?')} m"; d.text((x-20,y-6),s,fill=(255,255,0),stroke_width=2,stroke_fill=(0,0,0))
    im.thumbnail((1500,1500)); im.convert('RGB').save(out+'/'+name,quality=84)
if R['ortho'] is not None: R['ortho'].save(out+'/ortho.jpg',quality=90); overlay(R['ortho'].copy(),'ortho-overlay.jpg')
if N is not None: overlay(Image.fromarray(np.clip(np.nan_to_num(N)/max(12,float(np.nanpercentile(N,99.5)))*255,0,255).astype('uint8')).convert('RGB').resize((1500,1500)),'lidar-overlay.jpg')
ph=(R['photos'] or [])[:20]
if ph:
    W=Image.new('RGB',(5*300,4*240),(230,230,230)); d=ImageDraw.Draw(W)
    def th(p):
        try: return Image.open(io.BytesIO(get(p['thumb'],tries=2))).convert('RGB')
        except Exception: return None
    with ThreadPoolExecutor(3) as ex: ims=list(ex.map(th,ph))
    for i,(p,im) in enumerate(zip(ph,ims)):
        X,Y=(i%5)*300,(i//5)*240
        if im: im.thumbnail((292,205)); W.paste(im,(X+4,Y+4))
        d.text((X+5,Y+212),f"{i} {p['date'][:7]} {p['license'][:12]} {p['title'][5:34]}",fill=(0,0,0))
    W.save(out+'/photos.jpg',quality=82)
print(slug,f'{time.time()-T0:.0f}s |',' | '.join(log),'| buildings',len(blds),'with height',sum('lidar_m' in b for b in blds),'| photos',len(R['photos'] or []))
