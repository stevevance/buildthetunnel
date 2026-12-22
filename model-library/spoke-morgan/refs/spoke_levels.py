"""Solves two 2020 drone cameras from Spoke's corners, then reads row heights off the photos. proj() is camera_fit.py's, from Avenir. Needs numpy, scipy."""
import numpy as np
from scipy.optimize import least_squares, brentq
from camera_fit import proj
C=(-87.65309,41.89558); T=np.radians(1.1)
def world(u,v,y): return np.array([u*np.cos(T)+v*np.sin(T),y,-u*np.sin(T)+v*np.cos(T)])
A=lambda X,Y:((560+X*1.015)/2,(1080+Y*1.015)/2)
B=lambda X,Y:(((X*1.015-860)*1.094+1720)/2,(Y*1.015*1.094+770)/2)
def fit(name,pts,gps,yaw):
  gx=(gps[1]-C[0])*111320*np.cos(np.radians(C[1])); gz=(C[1]-gps[0])*111070
  def res(p):
    o=[]
    for im,g in pts: a=proj(p,world(*g)); o+=[a[0]-im[0],a[1]-im[1]]
    return np.array(o+[(p[0]-gx)/4,(p[2]-gz)/4,(p[5]-1139)/10])
  best=None
  for h in (60,80,100):
    r=least_squares(res,[gx,h,gz,yaw,-.25,1139],loss='soft_l1')
    if best is None or r.cost<best.cost: best=r
  p=best.x; fw=np.array([np.sin(p[3])*np.cos(p[4]),np.sin(p[4]),-np.cos(p[3])*np.cos(p[4])]); L=p[:3]+100*fw
  print(name,'view %s@%s@%.1f'%(','.join('%.1f'%a for a in p[:3]),','.join('%.1f'%a for a in L),np.degrees(2*np.arctan(562.5/p[5]))),'gps',round(gx),round(gz),'resid',np.round(res(p)[:2*len(pts)],1))
  return p
def heights(p,conv,u,v,X,Ys): # a vertical line's height at each photo row
  return [round(brentq(lambda y: proj(p,world(u,v,y))[1]-conv(X,Y)[1],-20,80),1) for Y in Ys]
def along(p,conv,u,y,pts): # where along a north-south wall a photo point falls, given its height
  return [round(brentq(lambda v: proj(p,world(u,v,y))[0]-conv(X,0)[0],-90,90),1) for X in pts]
def across(p,conv,v,y,pts): return [round(brentq(lambda u: proj(p,world(u,v,y))[0]-conv(X,0)[0],-40,40),1) for X in pts]
R=52.2; N=42.6
a=fit('66',[(A(250,130),(-29.1,14,R)),(A(74,75),(-9.1,14,R)),(A(403,113),(-30.6,21.7,R)),(A(803,57),(-30.5,48.9,R)),(A(272,1055),(-29.1,14,0)),(A(795,850),(-30.5,48.9,0)),(A(70,820),(-21.9,5.8,14.3))],(41.89593,-87.65471),np.radians(130))
b=fit('44',[(B(1850,153),(6.8,-4.2,N)),(B(890,153),(6.0,-68.1,N)),(B(1935,858),(-29.5,-14.8,14.6)),(B(1810,533),(6.8,-4.2,14.2)),(B(885,545),(6.0,-68.1,14.2)),(B(935,1010),(-23.9,-68.1,0))],(41.89636,-87.65469),np.radians(100))
if __name__=='__main__':
  print('S tops',heights(a,A,-29,16,297,[160,226,282,336,390,443,496,546,604,655,703,768,852,912]))
  print('S sills',heights(a,A,-29,16,297,[202,268,325,378,431,484,537,592,647,699,750,814,897,957]),'shop top',heights(a,A,-29,14,272,[990,1055]))
  print('N tops @brick col',heights(b,B,6.6,-22,1440,[175,216,256,298,335,375,413,452,500]),'sill',heights(b,B,6.6,-22,1440,[200,243,283,324,362,401,440,476,530]))
  print('teal lines',heights(b,B,-29.5,-15,1935,[858,900,960,985,1022]),'base',heights(b,B,-29.5,-15,1893,[1078]))
  print('pier top, roof',heights(b,B,-26,-67,960,[755,1010]))
  W=along(a,A,-29,48,[275,315,337,373]); print('west1 v',W); print('west2 v',along(a,A,-30.6,48,[424,460,487,514,530,565,598,632,648,678,704,727,762,790]), 'glass',along(a,A,-30.6,41,[697,803]))
  print('north u',across(a,A,14,48,[90,107,134,148,166,178,195,206,223,243]))
  print('N west face v',along(b,B,6.4,40,[893,982,1018,1046,1078,1104,1114,1148,1167,1195,1206,1330,1366,1396,1426,1458,1494,1848]),'low glass',along(b,B,6.6,33,[1070,1316,1480,1395]))
  dk=lambda pts:[ (lambda q:tuple(round(x,1) for x in q))(least_squares(lambda q:np.array(proj(b,world(q[0],q[1],14.2)))-np.array(B(*P)),[0,-40]).x) for P in pts]
  print('deck: green',dk([(890,557),(1140,557),(1238,780),(1060,780)]),'pool',dk([(1430,610),(1548,610),(1640,733),(1500,733)]),'pier',dk([(940,745),(1050,745)]),'pooldeck',dk([(1320,590),(1615,590),(1790,765),(1410,745)]),'turf',dk([(1710,795),(1840,795),(1890,850),(1755,850)]),'path',dk([(1255,745),(1310,838)]))
  # Drone 34, and the March 2026 aerial from the east (a long lens: distance and focal length trade off, so both are free)
  D=lambda X,Y:(X*3.3746/2,Y*3.3746/2); Z=lambda X,Y:((X-760)/.7212/2,((Y-830)/.7212+1550)/2)
  fit('34',[(D(349,378),(-29.1,14,R)),(D(471,350),(-30.5,48.9,R)),(Z(1497,1050),(-21.9,5.8,14.66)),(Z(1625,1195),(-29.1,14,0)),(Z(1312,1210),(-29.5,-14.8,14.66)),(Z(1905,1060),(-30.5,48.9,0))],(41.89615,-87.65466),np.radians(125))
  K=[((1303,1443),(28.8,-4.2,N)),((1468,1443),(28.8,-21.4,N)),((1921,1429),(26.9,-68.1,N)),((1915,1282),(6,-68.1,N)),((1299,1286),(6.8,-4.2,N)),((1886,1720),(26.9,-68.1,0)),((1133,1080),(-9.1,14,R)),((790,1163),(3.2,52.6,R)),((640,1080),(-10.9,68.2,R))]
  def far(q): return np.array([v for (X,Y),g in K for v in np.subtract(proj(q,world(*g),1475,907),(X-525,Y-908))])
  q=least_squares(far,[500,550,0,np.radians(-90),-.8,8000],x_scale=[100,100,10,.1,.1,1000],loss='soft_l1').x
  fw=np.array([np.sin(q[3])*np.cos(q[4]),np.sin(q[4]),-np.cos(q[3])*np.cos(q[4])]); L=q[:3]+400*fw
  print('aerial view %s@%s@%.2f'%(','.join('%.1f'%a for a in q[:3]),','.join('%.1f'%a for a in L),np.degrees(2*np.arctan(453.5/q[5]))),np.round(far(q)))
