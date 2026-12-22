# Writes ../parts/data.js from ../../union-park/refs/measurements.json, park-trees.json and the OSM extract:
# local metres (x east, z south) from the model's CENTRE. Run: python3 refs/make-data.py
import json,math,os
H=os.path.dirname(os.path.abspath(__file__)); U=H+'/../../union-park'
m=json.load(open(U+'/refs/measurements.json')); P=m['park']; B=m['buildings']
O=(-87.6657,41.8845); kx=111320*math.cos(O[1]*math.pi/180)
L=lambda p:[round((p[0]-O[0])*kx,1),round((O[1]-p[1])*111070,1)]
ring=lambda r:[L(p) for p in (r[:-1] if r[0]==r[-1] else r)]
sand=[ring(f['outline']) for f in P['features'] if f['tags'].get('natural')=='sand']
play=[ring(f['outline']) for f in P['features'] if f['tags'].get('leisure')=='playground'][0]
keep='193697626 193697627 193697629 193697630 193697632 1008979656 1008979658 1059356358 1063412054 1063412057 1063412078 1063412080 1185061714 1185061715 1185061716 1195977764 1502207908'.split()
paths=[[(3.0 if p['kind']=='service' else 2.2),1 if p['surface']=='concrete' or p['footway']=='sidewalk' else 0,[L(q) for q in p['line']]] for p in P['paths'] if p['osm'][1:] in keep]
trees=[L(t)+[round(t[2],1)] for t in json.load(open(U+'/refs/park-trees.json'))['trees']]
names=['1500 Lake','1534 Lake','1538 Lake','208 Justine','1600 Lake','Fieldhouse','Gymnasium','1545 rear','platform N','platform S','canopy N','canopy S','elev S','elev N']
osm={n:[[round(c,7) for c in p] for p in B[n]['outline_lonlat'][0]] for n in names}
# the station's other parts, by way number, from the saved extract
for f in ('osm.json','osm2.json'):
    for e in json.load(open(U+'/private/maps/'+f))['elements']:
        if e['type']=='way' and (1498651131<=e['id']<=1498651133 or e['id'] in(1498651140,1498651141,209830384)):
            g=e.get('geometry')
            if g: osm[str(e['id'])]=[[round(q['lon'],7),round(q['lat'],7)] for q in g]
# the station relation's outer ways, joined end to end into closed rings
for f in ('osm.json','osm2.json'):
    for e in json.load(open(U+'/private/maps/'+f))['elements']:
        if e['type']=='relation' and e['id']==20437367 and 'r20437367-0' not in osm:
            parts=[[[round(q['lon'],7),round(q['lat'],7)] for q in w['geometry']] for w in e['members'] if w['type']=='way' and w['role']=='outer']; n=0
            while parts:
                r=parts.pop(0)
                while r[0]!=r[-1]:
                    k=next((k for k,w in enumerate(parts) if r[-1] in (w[0],w[-1])),None)
                    if k is None: print('open ring',n,len(r)); break
                    w=parts.pop(k); r+= (w if w[0]==r[-1] else w[::-1])[1:]
                osm['r20437367-%d'%n]=r; n+=1; print('relation ring',[L(p) for p in r])
d=dict(boundary=[ring(r) for r in P['boundary']],sand=sand,play=play,paths=paths,trees=trees,osm=osm)
open(H+'/../parts/data.js','w').write('// Written by refs/make-data.py. Outlines: OpenStreetMap contributors, ODbL. Trees: 2022 Cook County LiDAR.\n'+''.join('export const %s = %s;\n'%(k.upper(),json.dumps(v,separators=(',',':'))) for k,v in d.items()))
print({k:len(v) for k,v in d.items()})
