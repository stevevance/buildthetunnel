#!/bin/bash
# Close-ups given in the mall's own (u, v, height), turned into the model's metres: views.sh <out dir> name=u,v,h@u,v,h@fov ...
# Then puts them on one sheet. Run in the film's folder.
out=$1; shift; mkdir -p "$out"; a=()
for q in "$@"; do a+=("$(python3 -c "
import sys,math
n,r=sys.argv[1].split('='); p=r.split('@'); c,s=math.cos(math.radians(33)),math.sin(math.radians(33))
f=lambda t:(lambda u,v,h:'%.2f,%.2f,%.2f'%(u*c+v*s,h,-u*s+v*c))(*map(float,t.split(',')))
print(n+'='+f(p[0])+'@'+f(p[1])+('@'+p[2] if len(p)>2 else ''))" "$q")"); done
node tools/model-views.mjs --model chinatown-square --out "$out" "${a[@]}"
uv run --no-project --with pillow python - "$out" "$@" <<'P'
import sys
from PIL import Image
o=sys.argv[1]; I=[Image.open(f'{o}/{q.split("=")[0]}.png').convert('RGB') for q in sys.argv[2:]]
W=900; I=[i.resize((W,int(i.height*W/i.width))) for i in I]; h=I[0].height
s=Image.new('RGB',(W*2,h*((len(I)+1)//2)))
for k,i in enumerate(I): s.paste(i,(k%2*W,k//2*h))
s.save(o+'/sheet.jpg',quality=85); print(s.size)
P
