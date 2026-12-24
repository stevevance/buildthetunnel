# The two ends of the mall: outlines and close-up aerial prints in the mall's axis.
import json,sys; sys.argv=['x']; exec(open('refs/measure.py').read().split("if __name__")[0])
for b in d['buildings']:
    if not b.get('lidar_m'): continue
    P=[uv(*p) for p in b['ring'][:-1]]
    if (min(p[0] for p in P)<-108 or max(p[0] for p in P)>126) and min(p[1] for p in P)>-32 and max(p[1] for p in P)<45: print('END',b['i'] if 'i' in b else '-',b['id'],b.get('name'),b.get('address'),b['lidar_m']['p50'],b['lidar_m']['max'],b.get('roof_levels_m'),' '.join('%.1f,%.1f'%p for p in P))
rect(-142,-20,-104,42,'private/a.jpg',620); rect(112,-32,170,42,'private/b.jpg',800); rect(-60,8,-36,42,'private/c.jpg',700)
ims=[Image.open('private/%s.jpg'%k) for k in 'abc']; o=Image.new('RGB',(sum(i.width for i in ims),max(i.height for i in ims))); x=0
for i in ims: o.paste(i,(x,0)); x+=i.width
o.save('private/ends.jpg',quality=85)
def q(u0,v0,u1,v1):
    w=[]
    for u in np.arange(u0,u1,.4):
        for v in np.arange(v0,v1,.4):
            X=u*c+v*s; Z=-u*s+v*c; w.append(a[int((Z+HALF)/(2*HALF)*n),int((X+HALF)/(2*HALF)*n)])
    w=np.array(w); return [round(float(x),1) for x in np.nanpercentile(w,[5,25,50,75,95,100])]
for nm,r in dict(archerParapet=(-30,37.2,0,38),tileCanopy=(-30,38.6,0,39.6),field=(-30,15,0,35),walkRoofS=(-30,10.8,0,12.6),walkRoofN=(-30,4.2,0,5.6),chinaParapet=(-40,-15.6,-20,-15),pagoda=(-50,15,-45,20),pavW=(31.5,9,37,14.5),pavE=(67,9,72.5,14.5),stage=(46,42,58,50),trellW=(38,48,43,50),low=(23.6,11,28,20),entry=(48,-17,57,-14),gateW=(-127,4,-120,11),gateE=(126,2,131,7),upperN=(80,-15,120,-14.4)).items(): print(nm,q(*r))
