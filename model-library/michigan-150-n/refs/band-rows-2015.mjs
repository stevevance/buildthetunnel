// Camera from photo points: least squares over position, aim and field of view
const P={SW:[-18.76,141.9,23.04],A:[19.68,104.1,22.51],C:[19.44,111.2,7.7],NE:[18.83,140.7,-23.15],W:[-19.61,177.4,-15.3],N:[-19.21,177.4,-22.57],B:[12,111.4,15.1],A0:[19.68,0,22.51]};
const V={
 diamond:{w:730,h:1000,pts:{SW:[198,140],A:[517,392],C:[552,372],NE:[606,228],W:[306,3],N:[328,24]},lines:[["A",517,392,527,1000],["SW",198,140,205,985]],x0:[120,5,260,Math.atan2(-120,-260),0.2,35]},
 se2015:{w:600,h:1000,pts:{SW:[167,207],A:[373,328],C:[403,342],NE:[447,306],W:[265,195],A0:[376,928]},lines:[],x0:[90,8,260,0,0.2,40]},
 east2020:{w:1000,h:666,pts:{SW:[260,367],A:[320,468],C:[422,440],W:[473,220],N:[512,227],NE:[604,290]},lines:[],x0:[260,2,130,0,0.3,30]},
 street2020:{w:1000,h:666,pts:{SW:[230,118],A:[462,83],C:[583,147],NE:[760,168]},lines:[["A",462,83,418,600],["C",583,147,603,540],["NE",760,168,866,666],["SW",230,118,63,666]],x0:[90,2,80,0,0.9,45]}};
function proj(v,q,p){const [x,y,z,yaw,pit,fov,cy]=q,d=[p[0]-x,p[1]-y,p[2]-z];const f=[Math.sin(yaw)*Math.cos(pit),Math.sin(pit),-Math.cos(yaw)*Math.cos(pit)],r=[Math.cos(yaw),0,Math.sin(yaw)],u=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]];const D=(a)=>a[0]*d[0]+a[1]*d[1]+a[2]*d[2];const k=v.h/2/Math.tan(fov*Math.PI/360),w=Math.max(D(f),1);return[v.w/2+k*D(r)/w,v.h/2+cy-k*D(u)/w];}
function res(v,q){const o=[];for(const[n,[a,b]]of Object.entries(v.pts)){const g=proj(v,q,P[n]);o.push(g[0]-a,g[1]-b);}for(const[n,a,b,c,d]of v.lines){for(const h of[80,50]){const g=proj(v,q,[P[n][0],h,P[n][2]]);const L=Math.hypot(c-a,d-b);o.push(((g[0]-a)*(d-b)-(g[1]-b)*(c-a))/L);}}o.push((q[1]-4)*3,q[6]*0.004);return o;}
const cost=r=>r.reduce((a,b)=>a+b*b,0);
function lm(v,q){let l=1e-2,r=res(v,q),c=cost(r);const st=[.01,.01,.01,1e-5,1e-5,1e-4,.01];for(let it=0;it<400;it++){const J=st.map((h,i)=>{const p=[...q];p[i]+=h;return res(v,p).map((x,k)=>(x-r[k])/h);});const n=7,M=[...Array(n)].map((_,i)=>[...Array(n)].map((_,j)=>J[i].reduce((a,x,k)=>a+x*J[j][k],0)*(i===j?1+l:1)).concat(-J[i].reduce((a,x,k)=>a+x*r[k],0)));for(let i=0;i<n;i++){let m=i;for(let k=i;k<n;k++)if(Math.abs(M[k][i])>Math.abs(M[m][i]))m=k;[M[i],M[m]]=[M[m],M[i]];for(let k=0;k<n;k++)if(k!==i){const f=M[k][i]/M[i][i];for(let j=i;j<=n;j++)M[k][j]-=f*M[i][j];}}const p=q.map((x,i)=>x+M[i][n]/M[i][i]);const r2=res(v,p),c2=cost(r2);if(c2<c&&p[5]>3&&p[5]<110){q=p;r=r2;c=c2;l*=.4}else l*=3;if(l>1e12)break;}return[c,q];}

const q=[66.2,3.2,146.2,Math.atan2(22.7-66.2,-(56.5-146.2)),Math.atan2(7.3,Math.hypot(43.5,89.7)),63.64,355],v=V.se2015;
const at=(p,h)=>proj(v,q,[p[0],h,p[2]])[1];
const L=(m)=>m.map(y=>y/3.4375);
const sw=[80,140,195,260,320,380,440,500,565,625,690,750,812,875,935,1000,1058].map(y=>200+y/3.4375);
const nt=[152,210,272,338,402,467,533,599,662,728,792,857,922,987,1053].map(y=>300+y/3.4375).concat([52,118,187,252,318,384,450,516,582,648,714,780,848,913].map(y=>610+y/3.4375));
console.log('SW corner: row, photo y, model y');sw.forEach((y,i)=>console.log(36-i,y.toFixed(0),at(P.SW,9.9+3.556*(36-i)).toFixed(0)));
console.log('notch rows',nt.length);const mid=[15.5,0,11.5];nt.forEach((y,i)=>{if(i%4==0||i>25)console.log(28-i,y.toFixed(0),at(mid,9.9+3.556*(28-i)).toFixed(0))});console.log('ground',at(P.A,0).toFixed(0));
