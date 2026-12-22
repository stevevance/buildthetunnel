"""Solves both 2020 drone cameras and the floor heights together, from pixel positions read off the photos. Run from refs/ with numpy and scipy."""
from camera_fit import *
z3=lambda X,Y:((1560+X/3.452)/2,(740+Y/3.452)/2); p=lambda X,Y:((1100+X)/1.6,(300+Y)/1.6)
A98=[215,355,475,575,658,762,848,938,1032,1127,1217,1302,1392,1480]
B24=[160,303,425,519,607,697,785,871,955,1037,1115,1193,1277,1362,1457]
# free heights: L0..L14 (roof, floors), 15 frame, 16 cap parapet
a=[(c(1030,1520),(-36.3,57,13.9)),(c(1352,1308),(0,57,13.9)),(c(158,1258),(-47.2,5.2,15.8)),(c(408,1265),(-36.3,15.15,15.8)),(c(205,132),(-33.1,-4.7,79.4)),(c(582,133),(-17.4,9.07,79.4)),(z(1250,385),(-17.6,32.4,'h15')),(z(1148,480),(-17.6,30,'h13'))]
a+=[(z3(885-i*5,y),(-17.4,9.07,'h%d'%i)) for i,y in enumerate(A98)]
b=[(p(20,50),(-23,-20.2,79.4)),(p(668,55),(-33.09,-4.73,79.4)),((1414,975),(-36.3,57,13.9)),(p(688,900),(-17.6,32.4,'h15')),(p(655,945),(-17.6,30,'h13'))]
b+=[(p(305-i*3,y),(-26.3,-12.5,'h%d'%i)) for i,y in enumerate(B24)]
G=[(41.89359,-87.6563),(41.89552,-87.65448)]
def run(shift):
  def res(q):
    H=q[12:];o=[]
    for k,(cam,P) in enumerate(((q[:6],a),(q[6:12],b))):
      for im,g in P:
        g=list(g)
        if isinstance(g[2],str): g[2]=H[int(g[2][1:])]
        r=proj(cam,world(*g)); w=0.3 if im in [t[0] for t in P[8:]] else 1
        o+=[(r[0]-im[0])*w*.5,r[1]-im[1]]
      gx=(G[k][1]-C[0])*111320*np.cos(np.radians(C[1])); gz=(C[1]-G[k][0])*111070
      o+=[(cam[0]-gx)/4,(cam[2]-gz)/4,(cam[5]-1139)/10]
    return np.array(o+[(H[0]-76.2)*3])
  x0=[-192,118,148,.787,-.31,1139,-39,76,-63,2.33,-.235,1139]+[76.2-3.1*i for i in range(15)]+[36]
  r=least_squares(res,x0,loss='soft_l1');print('cost',round(r.cost,1),'levels',np.round(r.x[12:],1));print(np.round(r.x[:12],4));print(np.round(res(r.x),1))
run(0)
