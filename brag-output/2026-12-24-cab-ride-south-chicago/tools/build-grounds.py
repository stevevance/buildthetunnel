# The South Shore Cultural Center's park, 93rd St station's grounds and the real trees along the line -> assets/grounds.js
#   uv run --no-project --with numpy --with pillow python tools/build-grounds.py
# cache/park.json, cache/terminal.json: OpenStreetMap (queries beside them). cache/lidar.npz: 2022 LiDAR, 4 ft cells.
# A tree is a high point of the surface over the ground that isn't a building, a wire or a pole. (c) OpenStreetMap contributors.
import json,math,os,re
import numpy as np
from PIL import Image,ImageDraw
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));C=H+'/cache/'
src=open(H+'/tools/build-data.py').read();g={'math':math,'np':np,'os':os,'C':C}
exec(src[src.index('O=(-87'):src.index("A=json.load")],g);exec(src[src.index('def sp(lon,lat):'):src.index("# ---- tracks ----")].replace("O[","O["),g)
O,KX,KZ,sp,L=g['O'],g['KX'],g['KZ'],g['sp'],g['L']
D=json.loads(re.sub(r';\s*$','',open(H+'/assets/data.js').read().split('export default',1)[1].strip()))
P=lambda q:(round((q['lon']-O[0])*KX,1),round((O[1]-q['lat'])*KZ,1))
def ways(n):
    for e in json.load(open(C+n+'.json'))['elements']:
        t=e.get('tags',{})
        if e['type']=='way' and 'geometry' in e: yield e['id'],t,[P(q) for q in e['geometry']]
        elif e['type']=='relation':
            for m in e.get('members',[]):
                if m.get('role')=='outer' and 'geometry' in m: yield e['id'],t,[P(q) for q in m['geometry']]
golf=[p for i,t,p in ways('park') if t.get('leisure')=='golf_course'];cc=(-87.5600,41.7695);cx,cz=(cc[0]-O[0])*KX,(O[1]-cc[1])*KZ
near=lambda p:min(math.hypot(x-cx,z-cz) for x,z in p)<620
flat=lambda p:[v for q in p for v in q]
areas=[];paths=[];lines=[]
KIND=lambda t:t.get('golf') if t.get('golf') in('fairway','green','tee','bunker') else 'beach' if t.get('natural')=='beach' else 'rock' if t.get('natural') in('bare_rock','shingle') else 'dune' if t.get('natural')=='grassland' else 'wood' if t.get('natural')=='wood' else 'water' if t.get('natural')=='water' else 'garden' if t.get('leisure')=='garden' else 'parking' if t.get('amenity')=='parking' and not t.get('building') else 'arena' if t.get('leisure') in('horse_riding','track') or t.get('sport')=='equestrian' else None
for i,t,p in ways('park'):
    if not near(p): continue
    k=KIND(t)
    if k and p[0]==p[-1] and len(p)>3: areas.append([k,flat(p[:-1])]);continue
    if t.get('highway') in('footway','path','service','track','cycleway','pedestrian') : paths.append([1 if t.get('highway')=='service' else 2 if t.get('golf')=='cartpath' else 0,flat(p)])
    if t.get('man_made') in('breakwater','groyne'): lines.append(['rocks',flat(p)])
    if t.get('barrier') in('fence','hedge','retaining_wall','wall'): lines.append([t['barrier'],flat(p)])
pins=[P(e) for e in json.load(open(C+'park.json'))['elements'] if e['type']=='node' and e.get('tags',{}).get('golf')=='pin']
term=[];tx,tz=D['stops'][-1]['x'],D['stops'][-1]['z']
for i,t,p in ways('terminal'):
    k='parking' if t.get('amenity')=='parking' else 'garden' if t.get('leisure')=='garden' else 'grass' if t.get('landuse')=='grass' else t.get('barrier') if t.get('barrier') in('fence','retaining_wall') else 'gantry' if t.get('man_made')=='gantry' else 'building' if t.get('building') else 'steps' if t.get('highway')=='steps' else 'foot' if t.get('highway') in('footway','pedestrian') else 'drive' if t.get('highway')=='service' else 'platform' if t.get('railway')=='platform' or t.get('public_transport')=='platform' else None
    if k and min(math.hypot(x-tx,z-tz) for x,z in p)<230: term.append([k,i,t.get('name') or t.get('building') or '',flat(p)])
# ---- trees ----
R=L['R'];h=(L['DSM']-L['DTM'])*.3048006;h[~np.isfinite(h)]=0;ny,nx=h.shape
def cell(x,z): X,Y=sp(O[0]+x/KX,O[1]-z/KZ);return (X-L['x0'])/R,(L['y1']-Y)/R
im=Image.new('L',(nx,ny));d=ImageDraw.Draw(im)
for b in D['buildings']:
    q=[cell(b['p'][i],b['p'][i+1]) for i in range(0,len(b['p']),2)]
    if len(q)>2: d.polygon(q,fill=1);d.line(q+[q[0]],fill=1,width=3)
for k in('sb','nb'): d.line([cell(p[0],p[2]) for p in D[k][::8]],fill=1,width=13)
ok=np.array(im)==0;h=np.where(ok&(h>3.2)&(h<27),h,0)
def blur(a,n): 
    c=np.pad(np.cumsum(np.cumsum(np.pad(a,n),0),1),((1,0),(1,0)));k=2*n+1;return (c[k:,k:]-c[:-k,k:]-c[k:,:-k]+c[:-k,:-k])/k/k
cover=blur((h>2.8).astype('f4'),2)
want=Image.new('L',(nx,ny));d=ImageDraw.Draw(want);d.line([cell(p[0],p[2]) for p in D['sb'][::10]],fill=1,width=int(2*170/1.22))
for x,z,r in((cx,cz,640),(tx,tz,330)): a,b=cell(x,z);r/=1.2192;d.ellipse((a-r,b-r,a+r,b+r),fill=1)
h=np.where((np.array(want)>0)&(cover>.45),h,0)
ax,ay=sp(*O);bx,by=sp(O[0]+100/KX,O[1]);ux,uy=(bx-ax)/100,(by-ay)/100       # feet east and north per local metre
gx,gz=cell(0,0)
A0=cell(cx,cz);A1=cell(cx+100,cz);A2=cell(cx,cz+100);M=np.linalg.inv(np.array([[A1[0]-A0[0],A2[0]-A0[0]],[A1[1]-A0[1],A2[1]-A0[1]]])/100)
r,c=np.nonzero(h);o=np.argsort(-h[r,c],kind='stable');taken=np.zeros(h.shape,bool);trees=[]
for i in o:
    y,x=r[i],c[i]
    if taken[y,x]: continue
    t=float(h[y,x]);s=min(5.2,max(2.1,.3*t));n=int(math.ceil(s*1.35/1.2192));taken[max(0,y-n):y+n+1,max(0,x-n):x+n+1]=True
    a,b=M@np.array([x+.5-A0[0],y+.5-A0[1]]);trees.append([round(cx+a,1),round(cz+b,1),round(t,1),round(s,1)])
js=lambda v:json.dumps(v,separators=(',',':'))
open(H+'/assets/grounds.js','w').write('/* made by tools/build-grounds.py from OpenStreetMap ((c) contributors, ODbL) and the 2022 LiDAR. Local metres.\n   park: areas [kind, xz], paths [0 foot 1 drive 2 cart, xz], lines [kind, xz]; terminal: [kind, OSM way, name, xz]; trees: [x, z, height, crown radius] */\nexport const PARK='+js(dict(areas=areas,paths=paths,lines=lines,pins=pins))+';\nexport const TERMINAL='+js(term)+';\nexport const TREES='+js(trees)+';\n')
import collections
print(collections.Counter(a[0] for a in areas),len(paths),collections.Counter(a[0] for a in lines),len(pins),'terminal',collections.Counter(a[0] for a in term),'trees',len(trees),'park trees',sum(math.hypot(t[0]-cx,t[1]-cz)<640 for t in trees))
for a in term:
    if a[0] in('building','platform','gantry','steps','retaining_wall') and (a[2] or a[0]!='building'): print(a[0],a[1],a[2],a[3][:10])
print('stop',D['stops'][-1])
