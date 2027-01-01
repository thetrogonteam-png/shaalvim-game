// The campus was built from photographs in its own coordinates; the satellite picture says where each part really stands.
// Every building is moved and turned as one piece: its walls stay straight and its corners stay square. What stands between
// (walls, fences, steps, paving) is built straight between its own two ends, see place() in campus.js.
const sD=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.min(1,Math.max(0,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));return Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t)};
const inP=(x,z,p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>z)!=(p[j][1]>z)&&x<(p[j][0]-p[i][0])*(z-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c=!c;return c};
const Aw=(p,q)=>[-68.9-.716*p+.698*q,-128.3+.698*p+.716*q],Kw=(e,f)=>[-105.5+.716*e+.698*f,-121-.698*e+.716*f],Cw=(u,v)=>[-44+.832*u+.555*v,-148-.555*u+.832*v],Fw=(s,n)=>[13+.49*s-.87*n,-90+.87*s+.49*n],Qw=(a,b)=>[-73+.543*a-.84*b,-153+.84*a+.543*b];
// best fit that keeps right angles: turn, move, and a length for each of the building's own two directions (ang is the first of them)
const fit=(L,ang=0)=>{const c=Math.cos(ang),s=Math.sin(ang),n=L.length,mx=L.reduce((a,q)=>a+q[0],0)/n,mz=L.reduce((a,q)=>a+q[1],0)/n,mu=L.reduce((a,q)=>a+q[2],0)/n,mv=L.reduce((a,q)=>a+q[3],0)/n,l=L.map(([x,z,u,v])=>{x-=mx;z-=mz;return[x*c+z*s,z*c-x*s,u-mu,v-mv]});
 let best=null;for(let h=-.35;h<=.35;h+=.002){const C=Math.cos(ang+h),S=Math.sin(ang+h);let aa=.5,ab=.5,ba=.5,bb=.5;for(const[a,b,u,v]of l){const p=u*C+v*S,q=v*C-u*S;aa+=a*a;ab+=a*p;ba+=b*b;bb+=b*q}const sa=Math.min(1.16,Math.max(.84,ab/aa)),sb=Math.min(1.16,Math.max(.84,bb/ba));let e=0;for(const[a,b,u,v]of l)e+=(a*sa*C-b*sb*S-u)**2+(a*sa*S+b*sb*C-v)**2;if(!best||e<best.e)best={e,sa,sb,C,S,h}}
 const{sa,sb,C,S}=best,f=(x,z)=>{const X=x-mx,Z=z-mz,a=(X*c+Z*s)*sa,b=(Z*c-X*s)*sb;return[mu+a*C-b*S-x,mv+a*S+b*C-z]};f.info=[Math.sqrt(best.e/n),sa,sb,best.h];return f};
const mv=(a,b=0)=>()=>[a,b],to=(p,x,z)=>[...p,x,z];
const R=[
 // the stone building with the letter boxes and the institute behind it
 [[Aw(2,3),Aw(2,-13.4),Aw(37.6,-13.4),Aw(39,11.5),Aw(11,11.5)],fit([to(Aw(3.4,1.2),-72.2,-123.8),to(Aw(12.4,5.6),-75.4,-115.8),to(Aw(38,6.2),-93,-102.9),to(Aw(38,-5.6),-99.2,-110.4),to([-105.6,-110.5],-103.4,-114.8),to([-77.8,-137.6],-77.5,-134.4)],Math.atan2(.698,-.716))],
 // the dorm with its courtyard, and the long building beside it
 [[Qw(-1,-1),Qw(21,-1),Cw(-7.5,10.5),Cw(12,10.5),Cw(4.2,-.5),Cw(1,-20.5)],mv(1.8,-1.2)],
 [[Cw(8,-3),Cw(48,-1.5),[-17,-193],[-50.5,-168]],fit([to([-40.6,-156.7],-37.4,-157.8),to([-9.7,-180.2],-3.7,-178.4),to([-48.7,-167.6],-43.8,-165.6),to([-17.9,-191.1],-10.2,-186.6)],Math.atan2(-.555,.832))],
 [[[-.5,-87.5],[-27,-123.5],[-56.5,-100],[-38,-74],[-26.5,-70.4],[-19,-75.6]],mv(0)],
 // the high school: its front on the square and the round hall behind
 [[Fw(28.4,3),Fw(25,3),Fw(23.4,6.4),Fw(21.2,6.2),Fw(17.6,9.6),Fw(13,9.6),Fw(12.6,5.8),Fw(3.4,5.6),Fw(3.4,.6),Fw(-33,1),[10,-137],[18,-142],[27,-139],[36,-111],Fw(0,-17),Fw(23,-14.6),Fw(23.4,-3),Fw(28.4,.2)],fit([to([15,-86],10.8,-89.4),to([24,-70.5],19,-74.6),to([15,-86],10.8,-89.4),to([24,-70.5],19,-74.6),to([-3,-118],-1.2,-120.2),to([6,-104],4.4,-105.6),to([29,-94],24.8,-97.4),to([36,-77.5],33,-80),to([14.5,-91],11.4,-93.8),to([6,-104],4.4,-105.6),to([-3,-118],-1.2,-120.2),to([35,-110],36.4,-114.2),to([28,-128],29.4,-127.6),to([18,-141],18.8,-141.4)],Math.atan2(.87,.49))],
 [[[-7,-70],[-.6,-70],[-.6,-63.6],[-7,-63.6]],mv(-.9,-.5)],
 // the brick ramp up from the parking lot, and the guard's booth
 [[[.4,-58.4],[3.6,-61],[9.6,-64.6],[8.6,-67.6],[2.4,-63],[-1.4,-59.2]],fit([to([-1,-58.4],-2.1,-59.4),to([10.5,-67],7.9,-68.5),to([16.5,-70.4],13.4,-72.5),to([12,-64.5],9.4,-66),to([2.4,-62],.9,-63.1)],Math.atan2(-5,8.1))],
 [[[-15.4,-53.2],[-7,-58.6],[-4.4,-55.6],[-12.8,-50.2]],mv(-3,-1.4)],
 // the dorm parking lot behind its gate
 [[Kw(1.5,-8),Kw(4,4.6),Kw(31,4.6),Kw(31,-8)],fit([to(Kw(0,-3.8),-106,-125.8),to(Kw(31,-3.8),-83,-146.8),to(Kw(15,5.3),-88.6,-130.6),to(Kw(15,-9),-98.4,-141.6)],Math.atan2(-.698,.716))],
 // Shikma, moved a little to the east
 ...[[-119.3,-177.5,.4],[-120.2,-168.5,1],[-120.6,-159.5,1.8],[-120.7,-150.5,2.4],[-120.2,-141.5,2.8],[-119,-132.5,3.2],[-117.4,-123.5,3.4],[-115.9,-114.5,3.2],[-114.8,-105.4,2.8],[-114,-96.3,2.2],[-113.6,-87,1.8],[-113.4,-77.5,1.3],[-113.3,-67.6,.9],[-113,-57.4,.4]].map(([x,z,d])=>[[[x-3,z-3],[x+3,z-3],[x+3,z+3],[x-3,z+3]],mv(d)]),
 // houses above the dorm
 [[[-78.9,-179.6],[-73.4,-173],[-87.7,-160.9],[-93.2,-167.5]],mv(4.4,-1.6)],[[[-52.1,-196.9],[-44.3,-187.6],[-59.6,-174.6],[-67.4,-183.9]],mv(4.4,-.6)],
 // and what stays: the streets below, the courts, the rest of the town
 ...[[[-138,-215],[-138,-120],[-138,-20]],[[-104,-16],[-86,-32],[-66,-42],[-40,-40],[-19,-39],[2,-33],[20,-20],[46,-39],[62,-57]],[[48,-60],[48,-100],[42,-125],[40,-150],[36,-190],[30,-210]],[[-70,-210],[-20,-211],[20,-211]],[[-34,-52],[-60,-56],[-88,-48]],[[-86,-88],[-100,-72]]].map(p=>[p,mv(0),1])];
export const REG=R;
// inside a building's own ground plan
const RB=R.filter(r=>!r[2]).map(([p])=>({p,x0:Math.min(...p.map(q=>q[0]))-.6,x1:Math.max(...p.map(q=>q[0]))+.6,z0:Math.min(...p.map(q=>q[1]))-.6,z1:Math.max(...p.map(q=>q[1]))+.6}));
export const built=(x,z)=>RB.some(b=>x>b.x0&&x<b.x1&&z>b.z0&&z<b.z1&&(inP(x,z,b.p)||b.p.some((q,i)=>sD(x,z,b.p[(i+b.p.length-1)%b.p.length],q)<.6)));
const B={x:-142,z:-216,s:.8,w:257,h:251},G=new Float32Array(B.w*B.h*2),V0=new Float32Array(B.w*B.h*2),A=[...Array(B.w*B.h).keys()];
const raw=(x,z)=>{let a=0,b=0,n=0;for(const[p,f,line]of R){let d=1e9;for(let i=line?1:0;i<p.length;i++)d=Math.min(d,sD(x,z,p[(i+p.length-1)%p.length],p[i]));if(!line&&inP(x,z,p))d=0;d=Math.max(0,d-.7);const w=Math.exp(-d/14)/(d+.01),v=f(x,z);a+=w*v[0];b+=w*v[1];n+=w}const e=Math.min(1,Math.max(0,Math.min(x-B.x-2,z-B.z-2,B.x+(B.w-1)*B.s-2-x,B.z+(B.h-1)*B.s-2-z)/8));return[a/n*e,b/n*e]};
const read=(g,x,z)=>{const u=(x-B.x)/B.s,v=(z-B.z)/B.s;if(!(u>=0&&v>=0&&u<B.w-1&&v<B.h-1))return[0,0];const i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j,k=(j*B.w+i)*2,m=k+B.w*2,c=(1-a)*(1-b),d=a*(1-b),e=(1-a)*b,f=a*b;return[g[k]*c+g[k+2]*d+g[m]*e+g[m+2]*f,g[k+1]*c+g[k+3]*d+g[m+1]*e+g[m+3]*f]};
for(const k of A){const d=raw(B.x+k%B.w*B.s,B.z+Math.floor(k/B.w)*B.s);G[k*2]=d[0];G[k*2+1]=d[1]}
export const W=(x,z)=>{const d=read(G,x,z);return[x+d[0],z+d[1]]};
for(const k of A){const x=B.x+k%B.w*B.s,z=B.z+Math.floor(k/B.w)*B.s;let p=x,q=z;for(let i=0;i<24;i++){const d=read(G,p,q);p+=(x-d[0]-p)*.7;q+=(z-d[1]-q)*.7}V0[k*2]=p-x;V0[k*2+1]=q-z}
export const V=(x,z)=>{const d=read(V0,x,z);return[x+d[0],z+d[1]]};
export const wp=p=>p&&[...W(p[0],p[1]),...p.slice(2)],wl=L=>L.map(wp);
// how far a thing standing at x, z has to turn
export const turn=(x,z)=>{const a=W(x-1,z),b=W(x+1,z),c=W(x,z-1),d=W(x,z+1);return-Math.atan2(b[1]-a[1]-(d[0]-c[0]),b[0]-a[0]+d[1]-c[1])};
const seen=new WeakSet();
export const warpObj=o=>{const p=o.position;if(p.x||p.z){[p.x,p.z]=W(p.x,p.z);return o}if(o.geometry&&!o.isInstancedMesh&&!seen.has(o.geometry)){seen.add(o.geometry);const a=o.geometry.attributes.position;for(let i=0;i<a.count;i++){const q=W(a.getX(i),a.getZ(i));a.setX(i,q[0]);a.setZ(i,q[1])}a.needsUpdate=true;o.geometry.boundingSphere=o.geometry.boundingBox=null}for(const c of o.children)warpObj(c);return o};
