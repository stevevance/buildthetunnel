# Roof heights per outline, as used for the three Logan Square building models: reads the 2022 DSM and DTM (exported as raw
# float grids beside it, with ext.json giving their extent in metres) and OpenStreetMap outlines (b.json). Kept as a record.
import json,array,statistics as st
W,E,SO,N=json.load(open('ext.json'));w,h=1440,860
A={k:array.array('f') for k in('DSM','DTM')}
for k in A: A[k].frombytes(open(k+'.raw','rb').read())
def v(k,x,y):
  i=int((x-W)/(E-W)*w);j=int((N-y)/(N-SO)*h);return A[k][min(h-1,max(0,j))*w+min(w-1,max(0,i))]*.3048006
def inside(p,x,y):
  c=False
  for i in range(len(p)):
    a,b=p[i],p[i-1]
    if (a[1]>y)!=(b[1]>y) and x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0]:c=not c
  return c
def dist(p,x,y):
  m=9e9
  for i in range(len(p)):
    a,b=p[i-1],p[i];dx,dy=b[0]-a[0],b[1]-a[1];L=dx*dx+dy*dy or 1;t=max(0,min(1,((x-a[0])*dx+(y-a[1])*dy)/L));m=min(m,((a[0]+dx*t-x)**2+(a[1]+dy*t-y)**2)**.5)
  return m
G=181.96
if __name__=='__main__':
  b=json.load(open('b.json'));ids=[163892508,163892604,163892623,163892634,163892638,163892642,163892647,163892661,163892682,163895825,163895775,163895723,163895679,163895433,163895380,163895355,163895314,163895277,163895669,163895636,163892517,163892641,163892633,163892625,163892616,1190012897,163898347,163895172]
  for i in ids:
    p=b[str(i)]['ring'];xs=[q[0] for q in p];ys=[q[1] for q in p];ins=[];edge=[];gr=[]
    x=min(xs)-2
    while x<max(xs)+2:
      y=min(ys)-2
      while y<max(ys)+2:
        d=dist(p,x,y)
        if inside(p,x,y):
          (ins if d>1.2 else edge).append(v('DSM',x,y)-G)
        elif d>.8: gr.append(v('DTM',x,y)-G)
        y+=.25
      x+=.25
    ins.sort();edge.sort();q=lambda l,f:round(l[int(f*(len(l)-1))],2)
    H={}
    for z in ins:H[round(z*2)/2]=H.get(round(z*2)/2,0)+1
    print(i,b[str(i)]['tags'].get('addr:housenumber'),'med',q(ins,.5),'p10',q(ins,.1),'p90',q(ins,.9),'max',q(ins,1),'edge90',q(edge,.9),'gr',q(gr,.5),{k:round(100*c/len(ins)) for k,c in sorted(H.items()) if c>.05*len(ins)})
