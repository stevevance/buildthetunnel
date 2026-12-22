"""Draws the OpenStreetMap footprints over the Cook County 2025 orthophoto (both in lon/lat). Run from the model folder."""
import json, os, ssl, urllib.request, certifi
from PIL import Image, ImageDraw
W,S,E,N=-87.6812,41.9281,-87.6775,41.9325
# Size keeps cells square in degrees; the server widens the bbox otherwise.
if not os.path.exists('private/o.jpg'):
    u=f'https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer/exportImage?bbox={W},{S},{E},{N}&bboxSR=4326&imageSR=4326&size=1628,1936&format=jpg&f=image'
    open('private/o.jpg','wb').write(urllib.request.urlopen(u,context=ssl.create_default_context(cafile=certifi.where()),timeout=60).read())
im=Image.open('private/o.jpg').convert('RGB'); d=ImageDraw.Draw(im); w,h=im.size
for e in json.load(open('private/osm.json'))['elements']:
    g=e.get('geometry')
    if not g: continue
    p=[((q['lon']-W)/(E-W)*w,(N-q['lat'])/(N-S)*h) for q in g]
    if not any(0<x<w and 0<y<h for x,y in p): continue
    d.line(p,fill=(255,230,0),width=2)
    x=sum(a for a,_ in p)/len(p); y=sum(b for _,b in p)/len(p)
    d.text((x-35,y),str(e['id'])[-4:]+' '+e['tags'].get('addr:housenumber',''),fill=(0,255,255))
im=im.resize((1190,1889)) # back to true proportions
im.save('refs/ortho-2025-osm.jpg',quality=85)
