# Which OpenStreetMap buildings the PRINTS rings cover, by sampled area: every mall unit should be near 1, every neighbor near 0.
import json,re,math
s=open('chinatown-square.js').read(); t=s[s.index('const PRINTS = [')+15:]; t=t[:t.index('];')+1]; R=json.loads(re.sub(r',\s*\]',']',re.sub(r'(?<![\d])\.(\d)',r'0.\1',t)))
c,q=math.cos(math.radians(33)),math.sin(math.radians(33))
def inside(p,r):
    o=False
    for i in range(len(r)):
        a,b=r[i-1],r[i]
        if (a[1]>p[1])!=(b[1]>p[1]) and p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0]: o=not o
    return o
for b in json.load(open('private/pack/buildings.json'))['buildings']:
    r=[(x*c-z*q,x*q+z*c) for x,z in b['ring'][:-1]]; U=[p[0] for p in r]; V=[p[1] for p in r]; n=k=0
    for i in range(25):
        for j in range(25):
            p=(min(U)+(i+.5)/25*(max(U)-min(U)),min(V)+(j+.5)/25*(max(V)-min(V)))
            if inside(p,r): n+=1; k+=any(inside(p,g) for g in R)
    if n and (k/n>.005 or (min(U)>-128 and max(U)<168 and min(V)>-22 and max(V)<52)): print(b['id'],b.get('address'),round(k/n,2))
