// Two places on the walk behind the dining hall, from the owner's 360 pictures: the brick square with the concrete planters and the lot above it,
// and the walk below it past the stone building with the turf. a runs along the wall of the dining hall, b away from it.
import * as T from 'three';
import{hill,pavedMat}from'./gfx.js';
import{realRub,Lw}from'./campus.js';
const M=window.MAP,PL=M.places,PI=Math.PI,lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
export const P=(a,b)=>[-56.9+.6*a-.8*b,-100.6+.8*a+.6*b];const Q=(x,z)=>{x+=56.9;z+=100.6;return[.6*x+.8*z,-.8*x+.6*z]};
const cen=p=>[0,1].map(k=>p.reduce((a,q)=>a+q[k],0)/p.length),W=l=>l.map(p=>P(...p));
// outlines in a,b
const STONE=[[-13,6],[-6.5,6],[-6.5,40],[-13,40]],WHITE=[[13.6,31],[19,31],[19,46],[13.6,46]];
const WALKB=[[-.35,3.2],[-.35,11.7],[-6.3,11.9],[-6.3,15.6],[-2.2,16.6],[-1.5,27],[-3.4,38.5],[3.6,39],[4.1,24],[4.55,13],[3.7,6.3],[2.6,5]],BED=[[-6.4,5.2],[-.55,5.2],[-.55,11.5],[-6.4,11.7]],TURF=[[-6.3,15.9],[-2.4,16.8],[-1.7,27],[-3.5,33],[-6.3,33]];
const EDGE=[[6.2,4.4],[6.1,8],[6,13],[8.6,19.2],[14.2,22.4],[19.4,24.6]],SQ=[...EDGE,[21,25.2],[21.9,19],[21.6,14.4],[19.4,14],[18.6,11],[18.6,5.2],[17.9,2.2],[8.8,1.6]],LOT=[[21.2,3],[33,1.6],[39.5,9],[38.5,16.5],[32,26.5],[26.8,27.4],[20.6,25.6],[21.6,19],[21.5,14]],GATE=[23.9,26.6];
const inP=(x,z,p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>z)!=(p[j][1]>z)&&x<(p[j][0]-p[i][0])*(z-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c=!c;return c},sD=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1),0,1);return Math.hypot(a[0]+dx*t-x,a[1]+dz*t-z)},pd=(x,z,p)=>{let m=1e9;if(inP(x,z,p))return 0;p.forEach((a,i)=>m=Math.min(m,sD(x,z,a,p[(i+1)%p.length])));return m};
const LOW=[[-13.5,4.5],[2.5,4.5],[3.9,6],[4.9,13],[4.4,24],[4,40],[-13.5,41]],TOP=[...EDGE,[20.6,27.6],[27,28.4],[33,27.5],[40,17],[40.5,8],[33,-.4],[16,.2],[8,1]];
const yLow=b=>lerp(14.95,16.5,clamp((b-5)/34,0,1)),yTop=a=>lerp(18.35,19.75,clamp((a-18)/20,0,1));
export const zones=[W([[-14,2],[20,-1],[42,0],[42,20],[30,30],[20,48],[-14,42]])];
M.buildings=M.buildings.filter(b=>{const c=cen(b.slice(4)),q=Q(...c);return!(q[0]>-20&&q[0]<22&&q[1]>8&&q[1]<62)||b[0]==4});
// the green fence goes round the stone building and up to the black gate
{const f=PL.fence,i=f.findIndex(p=>{const q=Q(...p);return Math.abs(q[0]+.8)<4&&Math.abs(q[1]-27)<4}),l=W([[-13.4,40.5],[-5,40.8],[1,39.2],[4.4,38.6],[7,33],[13.4,30.6],[19.2,30.4],[19.6,26.2],[21.3,26.3],[26.6,27.6],[31.8,27]]);if(i>=0)f.splice(i,1,...l);else console.warn('fence');PL.holes.push(P(.2,39.4),P(...GATE));PL.fenceAt=i}
export const WALKS=[[W([[1.2,1],[1.3,8],[1.2,16],[.8,26],[.2,37],[.2,45]]),4],[W([[16,4.6],[16.8,11],[18.5,20],[22.5,22],[24,27],[26,33]]),4]];
export function level(p){const{x0,z0,st,w,h,d}=p,ss=t=>t*t*(3-2*t);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const gx=x0+i*st,gz=z0+j*st,[a,b]=Q(gx,gz);if(a<-20||a>48||b<-2||b>50)continue;const k=j*w+i,b1=hill(gx,gz);let t=b1+d[k];const mix=(v,q,f)=>{if(q<f)t=lerp(v,t,ss(clamp(q/f,0,1)))};
  if(b>-.8)mix(yTop(a),pd(a,b,TOP),a<8?1.2:4);{const q=pd(a,b,LOW);if(b>3)mix(yLow(b),q,a>3?1.5:3.5)}
  d[k]=t-b1}return p}
export function build(H){
 const{S,hi,TX,F,C,rnd,std,box,merge,vc,cy,V,cv,wall,post,put,addB,soil,P0,rock,rC,frame,kerb,kM,strip,levelG,area,bush,tree,clear,photo,plum,mass,scatter}=H,PO=H.PO;
 clear((x,z)=>{const[a,b]=Q(x,z);return a>-14&&a<41&&b>1.2&&b<41&&(pd(a,b,LOW)<.3||pd(a,b,TOP)<.3)});
 const brick=pavedMat(0xb39c8f,TX,'pave',PO(-1.6,-14)),conc=pavedMat(0xb3a793,TX,'tar',PO(-1.2,-10)),cm=(()=>{const t=cv(512,256,(k,w,h)=>{k.fillStyle='#c2beb4';k.fillRect(0,0,w,h);photo(k,'conc',0,0,w,h,1,1.5);photo(k,'lime',0,0,w,h,.5);photo(k,'grime',0,0,w,h,.5);for(let i=0;i<22;i++){const x=rnd()*w,g=k.createLinearGradient(0,0,0,h*.7);g.addColorStop(0,'rgba(60,58,50,.16)');g.addColorStop(1,'rgba(52,50,44,0)');k.fillStyle=g;k.fillRect(x,0,3+rnd()*12,h)}},1);return new T.MeshStandardMaterial({map:t,roughness:.95,side:T.DoubleSide})})();
 area(W(WALKB),brick,.16,3);area(W(SQ),brick,.17,3);area(W(LOT),conc,.15,2);area(W(BED),soil('#8d7a62',1),.1,1);area(W(TURF),soil('#3f8a4c',2),.17,2);
 // ---- low concrete walls: a body and a broad cracked coping ----
 const cap=(p,h,t=.34,w=.5,cl=1.35)=>{for(let i=1;i<p.length;i++){const a=P(...p[i-1]),b=P(...p[i]),l=len(a,b),n=Math.max(1,Math.round(l/cl)),r=Math.atan2(a[1]-b[1],b[0]-a[0]);for(let k=0;k<n;k++){const f=(k+.5)/n,x=lerp(a[0],b[0],f),z=lerp(a[1],b[1],f);put(box(l/n+.02,h+.9,t,0,h/2-.45,0).rotateY(r).translate(x,0,z),cm,x,z,170);put(box(l/n-.025,.13,w,0,h+.05,0).rotateY(r+(rnd()-.5)*.02).translate(x,(rnd()-.5)*.02,z),cm,x,z,170)}wall(a,b,h<.3?.3:.75)}};
 cap([[3.9,6.1],[4.75,13],[4.3,24],[3.9,38]],.55);cap(EDGE,.42,.3,.42);
 // the long bed between the square and the lot
 {const B=[[18.9,4.8],[19,11.5],[19.3,14.2],[20.4,15.2],[21.4,14.4]];cap(B,.5,.34,.62);area(W([[18.9,4.5],[21.4,3.4],[21.5,14.3],[20.4,15.2],[19.2,14.2],[19,11]]),soil('#7d6a55',2),.3,3);const k=frame(W([[21.5,3.4],[21.6,9],[21.5,14.3]]));H.edging(k,.2,k.L-.2,.01);cap([[18.6,17.2],[20.7,18],[19.4,23.9]],.42,.34,.55);cap([[18.6,17.2],[18.3,19.4]],.42,.34,.55);area(W([[18.7,17.4],[20.6,18.1],[19.4,23.7],[18.3,20]]),soil('#5f8a38',2),.3,3)}
 // square planters on a plinth, each with a tree
 const planter=(a,b,w,d,r)=>{const[x,z]=P(a,b),g=new T.Group();g.position.set(x,0,z);g.rotation.y=r;S.add(g);const A=(q,m)=>{const o=new T.Mesh(q,m);o.castShadow=o.receiveShadow=true;g.add(o)};A(box(w,.9,d,0,.15,0),cm);for(const s of[-1,1]){A(box(w+.3,.15,.44,0,.68,s*(d/2-.07)),cm);A(box(.44,.15,d-.58,s*(w/2-.07),.68,0),cm)}A(box(w-.5,.1,d-.5,0,.57,0),vcS);levelG(g);const c=Math.max(w,d)/2;addB(4,[[x-c,z-c],[x+c,z-c],[x+c,z+c],[x-c,z+c]],{low:1}).h=.9},vcS=std(0x4d3a2a);
 planter(15.3,13.2,1.9,1.5,.5);planter(11.7,12.6,1.5,1.5,.75);planter(11.2,17.2,1.5,1.3,.4);
 const yel=()=>C([0xe6d24c,0xc8c448,0xb7bf4a][rnd()*3|0]);
 tree('lime',...P(15.3,13.2),.62,yel());tree('lime',...P(11.7,12.6),.66,C(0xa9b84a));tree('lime',...P(20.2,13),.72,yel());tree('lime',...P(19.3,20.5),.42,yel());tree('oak',...P(20.3,4.9),1.15,C(0xc4c08a));
 for(const[a,b,s]of[[20.2,12.2,1.3],[20.6,13.6,1.1],[20.3,10.9,.9]])bush(...P(a,b),s,C(0x9ec06a));
 // ---- along the fence: the trees and the hedge on the slope ----
 for(const[a,b,s,k]of[[5.4,8.4,1,'oak'],[5.3,12.2,1.05,'oak'],[6.6,17.6,1.1,'oak'],[6.8,22.4,1,'olive'],[10.6,24.6,1.1,'oak'],[15,27.3,.95,'olive'],[7.2,28,1.05,'oak']])tree(k,...P(a,b),s,C(0x8fae7c));
 for(let i=0;i<22;i++){const b=6.5+i*1.45,a=(b<19?5.15:5.3+(b-19)*.06)+rnd()*.5;bush(...P(a,b),1+rnd()*.5,C([0x86a66a,0x9dba7c,0x7c9a66][i%3]))}for(let i=0;i<14;i++)bush(...P(9.5+i*.72+rnd()*.5,21.5+i*.42+rnd()*1.6),1.1+rnd()*.5,C([0x7f9c68,0x94b074][i%2]));
 // black bars on the low wall
 const bars=(p,h,c,y=.5)=>{const g=[];for(let i=1;i<p.length;i++){const a=P(...p[i-1]),b=P(...p[i]),l=len(a,b),r=Math.atan2(a[1]-b[1],b[0]-a[0]),n=Math.round(l/.135),y0=hill(...a),s=(hill(...b)-y0);for(let k=0;k<n;k++){const f=(k+.5)/n;g.push([box(.026,h,.026,lerp(a[0],b[0],f),y+h/2,lerp(a[1],b[1],f)),c])}const m=Math.max(1,Math.round(l/2.5));for(let k=0;k<=m;k++)g.push([box(.07,h+.18,.07,lerp(a[0],b[0],k/m),y+h/2,lerp(a[1],b[1],k/m)),c]);for(let k=0;k<m;k++)for(const q of[.16,h-.14]){const f=(k+.5)/m;g.push([box(l/m,.045,.045).rotateY(r).translate(lerp(a[0],b[0],f),y+q,lerp(a[1],b[1],f)),c])}wall(a,b,h+y)}const q=P(...p[p.length>>1]);put(merge(...g),vc,q[0],q[1],230)};
 bars(EDGE.slice(1),1.9,0x1d2623,.46);
 // ---- the black gate to the street ----
 {const A=P(21.4,26.35),B=P(26.5,27.55),l=len(A,B),r=Math.atan2(A[1]-B[1],B[0]-A[0]),g=new T.Group();g.position.set(A[0],0,A[1]);g.rotation.y=r;S.add(g);const p=[];for(const x of[0,l])p.push([box(.14,2.4,.14,x,1.15,0),0x23302c]);const leaf=(x0,s,an)=>{const q=[];for(let i=0;i<15;i++)q.push(box(.03,1.9,.03,s*(.12+i*.165),1.15,0));for(const y of[.24,1.2,2.06])q.push(box(2.5,.055,.05,s*1.25,y,0));for(const e of[.03,2.48])q.push(box(.06,1.95,.06,s*e,1.15,0));for(const m of q)p.push([m.rotateY(an).translate(x0,0,0),0x23302c])};leaf(.08,1,-1.35);leaf(l-.08,-1,1.5);const o=new T.Mesh(merge(...p),vc);o.castShadow=true;g.add(o);levelG(g);const f=cv(128,128,k=>{k.fillStyle='#e8e8e4';k.beginPath();k.arc(64,64,62,0,7);k.fill();k.fillStyle='#c22f28';k.beginPath();k.arc(64,64,54,0,7);k.fill();k.fillStyle='#f2f2ee';k.beginPath();k.arc(64,64,38,0,7);k.fill()});const m=new T.Mesh(new T.CircleGeometry(.24,24).translate(l,1.75,.1),std(0xffffff,{map:f,side:T.DoubleSide}));g.add(m);post(...A,.1,2);post(...B,.1,2)}
 // ---- the yard side of the lot: stone walls, grey containers, green bins, an old fridge ----
 {const L1=[[39.4,9],[38.7,16.6],[35.6,21.5],[32.1,26.6]];for(let i=1;i<L1.length;i++){const a=P(...L1[i-1]),b=P(...L1[i]),l=len(a,b),r=Math.atan2(a[1]-b[1],b[0]-a[0]),g=box(l+.2,2.6,.4,0,.5,0),u=g.attributes.uv,p=g.attributes.position;for(let k=0;k<u.count;k++)u.setXY(k,(p.getX(k)+i*3)*.24,p.getY(k)*.24);put(g.rotateY(r).translate((a[0]+b[0])/2,0,(a[1]+b[1])/2),crazy,a[0],a[1],240);wall(a,b,1.9)}
  const crate=(a,b,w,h,d,c,r=.9)=>{const[x,z]=P(a,b);P0(box(w,h,d,0,h/2+.1,0).rotateY(r).translate(x,0,z),c);P0(box(w+.06,.07,d+.06,0,h+.12,0).rotateY(r).translate(x,0,z),c==0x8f9ca4?0x7c888f:0xe4e4de);post(x,z,Math.min(w,d)/2,h)};crate(33.6,22.9,3.6,2.3,1.6,0x8f9ca4,2.2);crate(36.4,18.2,1.1,2,1,0xeeeeea,2);crate(37.2,16.9,.9,2.1,.8,0xe2e2dc,2);crate(37.7,13.6,.7,1.5,.7,0xdcdcd6,1.6);crate(37.9,12.4,.8,1.6,.6,0xf0f0ec,1.6);crate(34.9,20.6,.7,1.2,.7,0xd0572a,2);
  for(const[a,b]of[[37.9,15.1],[37.6,14.3]]){const[x,z]=P(a,b);P0(box(1.3,1,.85,0,.65,0).rotateY(1.7).translate(x,0,z),0x3b4447);P0(box(1.36,.09,.9,0,1.2,0).rotateY(1.7).translate(x,0,z),0x2b3335)}
  for(const[a,b,s]of[[41.6,9,1.2],[41.3,14,1.25],[40.4,19,1.2],[37,24.5,1.2],[34.3,28.6,1.15]])tree('oak',...P(a,b),s,C(0x7f9a70));for(let i=0;i<12;i++)bush(...P(40.6-i*.55,9+i*1.55),1.1,C(0x86a070))}
 {const[x,z]=P(31.5,7.6);H.car({x,z,r:Math.atan2(.6,.8)+.5,c:C(0xc3c7ca),k:'sedan'});const q=P(34.6,5.8);H.car({x:q[0],z:q[1],r:Math.atan2(.6,.8)+.5,c:C(0xf0f0ee),k:'suv'})}
 // ---- the face of the dining hall: white wall between stone piers, the steps and the glass door ----
 {const A=[-56.9,-100.6],g=new T.Group(),y0=hill(...A),z0=.12;g.position.set(A[0],0,A[1]);g.rotation.y=-1.02;S.add(g);const A1=(q,m=vc)=>{const o=new T.Mesh(q,m);o.castShadow=o.receiveShadow=true;g.add(o);return o},Y=v=>v-y0,p=[],W1=0xf3efe4,fl=19.3;
  // wall and fascia from 5.4 to 12.8
  p.push([box(7.5,5.2,.2,9.1,Y(21.9),z0),W1],[box(12.4,.95,1,11.3,Y(24.5),.35),0xfaf9f4],[box(12,.12,.9,11.3,Y(24),.3),0xd9d3c6]);
  const w3=(x,y,w,h,n)=>{p.push([box(w+.2,h+.2,.1,x,Y(y),z0+.1),0xf7f6f1],[box(w,h,.12,x,Y(y),z0+.11),0x4b5660]);for(let i=0;i<n;i++)p.push([box(w/n*.62,h-.1,.13,x-w/2+(i+.36)*w/n,Y(y),z0+.11),i%2?0xb9b3a2:0x6a7580]);for(let i=0;i<=n;i++)p.push([box(.06,h,.15,x-w/2+i*w/n,Y(y),z0+.12),0xf7f6f1])};w3(10.2,21.9,4,1.5,5);w3(6.6,21.9,1.7,1.5,2);
  for(const x of[6,7.6,9.2,10.8])p.push([box(1,.8,.12,x,Y(18.75),z0+.1),0x39424a]);
  for(const[x,w]of[[12.9,.75],[4.9,.9]]){const q=box(w,5.6,.55,x,Y(21.6),.25),u=q.attributes.uv,pp=q.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,(pp.getX(i)+pp.getZ(i))*.24,pp.getY(i)*.24);A1(q,crazy)}
  // the recess
  const X=15,rx=1.75;p.push([box(3.6,3,.1,X,Y(fl+1.5),z0+.02),0x3a3632],[box(4.7,.55,2.3,X+.2,Y(fl+3.15),1.1),0xfaf9f4],[box(.35,3,1.9,X+1.95,Y(fl+1.45),.95),W1],[box(.3,3,.9,X-1.85,Y(fl+1.45),.5),W1]);
  p.push([box(2.9,2.55,.05,X,Y(fl+1.28),.34),0x55636a]);for(const x of[-1.45,-.72,0,.72,1.45])p.push([box(.08,2.6,.1,X+x,Y(fl+1.3),.38),0xd9dcda]);for(const y of[.06,1.05,2.1,2.56])p.push([box(2.9,.07,.1,X,Y(fl+y),.38),0xd9dcda]);
  // right wing: long and low, with a strip of windows
  A1(merge(...p));const s=[];for(let i=0;i<6;i++)for(let j=0;j<5;j++)s.push([box(.94-rnd()*.02,.17,.36+(5-i)*.0,X-1.9+j*.95,Y(fl-.1-i*.17),1.75+i*.36),[0xe9dcc0,0xe2d3b5,0xefe4cc][(i+j)%3]]);s.push([box(4.75,1,1.9,X,Y(fl-.52),.85),0xe6d9bf]);for(let i=0;i<6;i++)s.push([box(4.75,1.2,.34,X,Y(fl-.8-i*.17),1.75+i*.36),0xd9cbb0]);s.push([box(.4,.75,2.4,X+2.6,Y(18.8),2.5),0xc9c4b8],[box(.5,.12,2.5,X+2.6,Y(19.2),2.5),0xbab5a9]);A1(merge(...s));
  levelG(g);const c=Math.cos(-1.02),n=Math.sin(-1.02),q=(x,z)=>[A[0]+x*c+z*n,A[1]-x*n+z*c];
  const g2=new T.Group();g2.position.set(A[0]+8.6,0,A[1]+14);g2.rotation.y=-.69-.0;S.add(g2);{const c=[10.85/17.1,13.2/17.1];g2.rotation.y=Math.atan2(-c[1],c[0]);const y1=hill(A[0]+8.6,A[1]+14),Z=v=>v-y1,t=[[box(15.4,.9,.9,8.9,Z(23.9),.3),0xfaf9f4],[box(15.2,4.2,.18,8.9,Z(21.4),.1),W1]];for(let i=0;i<8;i++){t.push([box(1.5,1.15,.12,2.6+i*1.72,Z(22),.18),0x6c7780],[box(.08,1.15,.16,2.6+i*1.72-.78,Z(22),.19),0xf7f6f1],[box(1.5,.08,.16,2.6+i*1.72,Z(22.6),.19),0xf7f6f1],[box(1.5,.08,.16,2.6+i*1.72,Z(21.4),.19),0xf7f6f1])}const o=new T.Mesh(merge(...t),vc);o.castShadow=o.receiveShadow=true;g2.add(o);levelG(g2)}
  wall(q(X+2.6,1.4),q(X+2.6,3.6),.8);H.stepsAt={x:q(X,2)[0],z:q(X,2)[1]}}
 // green railing round the basement windows
 {const b2=[[6.6,6.4],[9.2,6.1],[13.2,5.6],[13.6,2.6]];cap(b2,.18,.3,.36);bars(b2,1.15,0x24594a,.24);const[x,z]=P(6.8,4.6);P0(box(1.2,1,.8,x,.6,z),0x2f3a3c)}
 // the lamp
 {const[x,z]=P(18.5,5.6);P0(cy(.05,.07,5.2,x,2.6,z,10),0xb9bfc1);P0(box(1,.07,.34,.35,5.3,0).rotateZ(.35).rotateY(.6).translate(x,-.1,z),0x4a4f52);post(x,z,.1,4);const q=P(-5.9,5.6);P0(cy(.045,.045,3.2,q[0],4.2,q[1],8),0x5a5f60);P0(box(.5,.5,.14,0,5.9,0).rotateY(-.4).translate(q[0],0,q[1]),0x22272a)}
 // ---- the stone building ----
 {const o=P(-9.75,23),g=new T.Group();g.position.set(...[o[0],0,o[1]]);g.rotation.y=Math.atan2(.6,.8);S.add(g);// local x = -b, z = +a
  const A1=(q,m=vc)=>{const t=new T.Mesh(q,m);t.castShadow=t.receiveShadow=true;g.add(t);return t},st=(w,h,d,x,y,z)=>{const q=box(w,h,d,x,y,z),u=q.attributes.uv,p=q.attributes.position,n=q.attributes.normal;for(let i=0;i<u.count;i++)u.setXY(i,(Math.abs(n.getZ(i))>.5?p.getX(i):p.getZ(i))*.24,p.getY(i)*.24);return A1(q,crazy)},y0=yLow(23),E1=17,Zf=3.25,yy=b=>yLow(b)-y0;
  const X=b=>23-b,T0=3.5;// roof height above the middle
  const Hh=2.35;st(5.7,Hh+1,6.5,X(8.85),Hh/2-.9,0);st(18,Hh+1.2,.35,X(24.2),Hh/2-.5,Zf-.17);st(7,Hh+1,6.3,X(36.5),Hh/2-.3,0);const p=[];
  p.push([box(27.2,.95,6.2,X(19.6),Hh-.35,0),0x24282b]);for(let b=7;b<32;b+=1.5)p.push([box(.1,.8,6.35,X(b),Hh-.3,0),0x3a3f42]);for(let b=7.2;b<32;b+=3)p.push([box(1.2,.5,6.3,X(b),Hh-.32,0),0x59656c]);
  p.push([box(29,.42,8,X(19.6),Hh+.35,.15),0x6f7d86],[box(28.4,.1,7.4,X(19.6),Hh+.6,.15),0x8d979c],[box(8.6,.3,7.2,X(36.5),Hh+.15,0),0x77828a]);
  // the door, black, in its recess, three steps down to the walk
  p.push([box(2.9,2.9,.4,X(13.7),.35,Zf-.35),0x15181a],[box(2.4,2.4,.06,X(13.7),.35,Zf-.12),0x2b3a36]);for(const x of[-1.2,-.4,.4,1.2])p.push([box(.07,2.45,.1,X(13.7)+x,.35,Zf-.08),0x0e1011]);p.push([box(.7,1.1,.03,X(13.7)+.05,.2,Zf-.07),0x8fa79b]);for(let i=0;i<3;i++)p.push([box(3+i*.15,.2,.38,X(13.7),-.55-i*.17,Zf+.12+i*.36),0xb8b0a2]);
  // cylinder and panel on the roof, lamps, a cable
  p.push([cy(.36,.36,1.7,X(11),Hh+1.6,-.5,18),0xe9ebea],[box(2,.07,1.2).rotateX(.5).translate(X(9.6),Hh+1,-.2),0x2c3e58],[cy(.03,.03,.8,X(11),Hh+.8,-.1,6),0x55595b]);for(const b of[8.2,11.8,18])p.push([cy(.07,.1,.26).rotateX(1.1).translate(X(b),Hh+.3,Zf+1),0xd8d6cc]);
  p.push([box(1,1.3,.3,X(27.5),.4,Zf+.12),0xa82e28],[box(.9,.6,.36,X(18.6),.9,Zf+.15),0xe6e6e0],[box(3.4,2.3,2.4,X(36),.3,Zf+1),0xeceae2]);A1(merge(...p));levelG(g);addB(4,W(STONE),{low:3}).h=3.4;
  // wooden swing frame and a table on the turf
  const t=[],[x,z]=P(-4.6,20),r=.64;for(const s of[-1,1])for(const e of[-.28,.28])t.push([box(.1,2.4,.1,s*1.1,1.1,0).rotateX(0).applyMatrix4(new T.Matrix4().makeRotationX(e)).translate(0,0,-e*1.9),0x6b3a24]);t.push([box(2.5,.12,.12,0,2.25,0),0x6b3a24],[box(1.5,.06,.5,0,.55,0),0x7b452b],[box(1.5,.5,.06,0,.85,-.25),0x7b452b]);for(const s of[-.7,.7])t.push([cy(.012,.012,1.6,s,1.45,0,4),0x33373a]);put(merge(...t).rotateY(r).translate(x,0,z),vc,x,z,130);post(x,z,.7,2);
  const q=P(-4.4,25.5);put(merge([box(1.8,.06,.8,0,.75,0),0x6f3f28],[box(1.8,.05,.3,0,.45,.65),0x6f3f28],[box(1.8,.05,.3,0,.45,-.65),0x6f3f28],[box(.08,.7,1.2,-.7,.38,0),0x5a3220],[box(.08,.7,1.2,.7,.38,0),0x5a3220]).rotateY(r).translate(q[0],0,q[1]),vc,q[0],q[1],130);post(q[0],q[1],.7,.8);tree('oak',...P(-2.9,23),.78,C(0xa8a878))}
 // the other long white building across the walk
 {const c=cen(W(WHITE)),g=new T.Group();g.position.set(c[0],0,c[1]);g.rotation.y=Math.atan2(.6,.8);S.add(g);const p=[[box(15,4.4,5.4,0,.9,0),0xefece2],[box(15.4,.3,5.8,0,3.2,0),0xd9d5ca]];for(let i=0;i<5;i++)for(const s of[-1,1])p.push([box(1.5,1,.1,-6+i*3,1.7,s*2.7),0x46525b],[box(1.7,.1,.14,-6+i*3,1.1,s*2.72),0xf7f6f1]);const o=new T.Mesh(merge(...p),vc);o.castShadow=o.receiveShadow=true;g.add(o);levelG(g);addB(4,W(WHITE),{low:3}).h=3.4}
 // kerbs of the bare bed, and what lies in it
 {const k=frame(W([[-6.2,11.6],[-3,11.55],[-.45,11.5]])),k2=frame(W([[-.45,11.5],[-.45,8],[-.45,5]]));H.edging(k,.1,k.L,.01);H.edging(k2,0,k2.L,.01);tree('pine',-59.4,-111.6,1.35,C(0xd8e0b8),1.25);const[x,z]=P(-3.2,9.8);P0(cy(.05,.09,.9).rotateZ(1.2).rotateY(1).translate(x,.18,z),0x4e3a29);for(let i=0;i<14;i++)rock(...P(-1-rnd()*5,5.8+rnd()*5.4),.05+rnd()*.09,.05+rnd()*.05,.06+rnd()*.06,rnd()*6,rC)}
 // ---- the corner of the dining hall by the lawn: a hedge in a narrow bed, and the stump of a cut tree ----
 {const c=[Lw(18.3,2),Lw(21.5,5.4),Lw(21.4,16)],k=frame(c);H.edging(k,.3,k.L-.2,.01);for(let s=.6;s<k.L-.5;s+=.95){const[x,z]=k.E(s,-.85);bush(x,z,.8+rnd()*.35,C([0x9ab878,0x86a86a,0xa8c084][rnd()*3|0]),1.15)}const x=-34.4,z=-127.3;P0(cy(.42,.5,.3,x,.12,z,14),0x6b4f38);P0(cy(.41,.41,.02,x,.28,z,14),0xc79a68)}
 // ---- the wide brick square between the dorm gate and the trees: bands of white stone across it, two red benches ----
 {const q=[[-17.2,-149.2],[-9,-149.4],[-1.6,-147],[-1.8,-143.6],[-5.6,-141.6],[-8.6,-139.9],[-12.6,-137.6],[-17.3,-137],[-16.9,-142.9]];clear((x,z)=>H.inP(x,z,q));area(q,brick,.175,3);const wt=new T.MeshStandardMaterial({map:cv(256,256,(k,w,h)=>{k.fillStyle='#d9d3c4';k.fillRect(0,0,w,h);photo(k,'lime',0,0,w,h,1,1.4);photo(k,'grime',0,0,w,h,.6)},1),roughness:.95,...PO(-2.4,-20)}),u=[.53,.85],v=[.85,-.53];
  const t=[];for(let j=-1;j<7;j++)for(let i=-30;i<30;i++){const a=j*2.7-.9,b=i*.55,o=(p,r)=>[-16+v[0]*p+u[0]*r,-147+v[1]*p+u[1]*r];if(H.inP(...o(a+.2,b+.27),q))t.push([o(a,b+.01),o(a+.42,b+.01),o(a+.42,b+.54),o(a,b+.54)])}for(const p of t)area(p,wt,.181,4,1.1);
  const k=frame([q[2],q[3],q[4],q[5],q[6],q[7]]);H.edging(k,.2,k.L-.2,.01,-1,.3);
  for(const[x,z,r]of[[-7.6,-142.1,-2.5],[-9.4,-140.9,-2.5]]){const g=[];for(let i=0;i<5;i++)g.push([box(1.8,.04,.085,0,.46,-.2+i*.105),0xa8402e],[box(1.8,.08,.035).rotateX(-.2).translate(0,.56+i*.095,-.3-i*.018),0xa8402e]);for(const s of[-.75,.75])g.push([box(.06,.46,.4,s,.23,0),0x232528],[box(.05,.55,.05).rotateX(-.2).translate(s,.72,-.35),0x232528]);put(merge(...g).rotateY(r).translate(x,.17,z),vc,x,z,120);wall([x-.8*Math.cos(r),z+.8*Math.sin(r)],[x+.8*Math.cos(r),z-.8*Math.sin(r)],.9)}
  tree('oak',-6.2,-145.6,.8,C(0xb8c898));{const g=new T.TorusGeometry(1,.14,6,26).rotateX(PI/2).translate(-6.2,.2,-145.6);put(g,cm,-6.2,-145.6,140);put(new T.CircleGeometry(.95,24).rotateX(-PI/2).translate(-6.2,.21,-145.6),vcS,-6.2,-145.6,140,false)}for(let i=0;i<16;i++)bush(-2.2-i*.75+rnd()*.4,-141.4+i*.32+rnd()*.6+(i<5?-.6:1.1),1.1+rnd()*.5,C([0x8fae74,0x7e9c66][i&1]),1.2)}
 // white rail by the lower door, and the bicycles leaning on it
 {const g=[],A=P(.4,3.4),B=P(5.2,4.6),l=len(A,B),r=Math.atan2(A[1]-B[1],B[0]-A[0]);for(let i=0;i<=34;i++)g.push([box(.028,1,.028,i/34*l,.62,0),0xf0f1ee]);for(const y of[.14,1.12])g.push([box(l,.05,.05,l/2,y,0),0xf0f1ee]);put(merge(...g).rotateY(r).translate(A[0],0,A[1]),vc,A[0],A[1],150);wall(A,B,1);
  const bike=(x,z,r,c)=>{const q=[];for(const s of[-.52,.52]){q.push([new T.TorusGeometry(.33,.022,6,22).translate(s,.34,0),0x141517]);for(let i=0;i<6;i++)q.push([box(.64,.008,.008).rotateZ(i*PI/6).translate(s,.34,0),0x9aa0a2])}const t=(x0,y0,x1,y1)=>{const L=Math.hypot(x1-x0,y1-y0);q.push([cy(.017,.017,L,0,0,0,6).rotateZ(-Math.atan2(x1-x0,y1-y0)).translate((x0+x1)/2,(y0+y1)/2,0),c])};t(-.52,.34,-.02,.34);t(-.02,.34,-.18,.86);t(-.18,.78,.36,.82);t(-.02,.34,.38,.74);t(.52,.34,.34,.98);t(-.52,.34,-.18,.78);q.push([box(.24,.05,.14,-.2,.9,0),0x1c1d1f],[box(.04,.04,.55,.33,1,0),0x1c1d1f]);put(merge(...q).rotateX(.12).rotateY(r).translate(x,.16,z),vc,x,z,90)};bike(...P(2.2,4.5),r+.15,0x1d2022);bike(...P(4,4.95),r-.1,0x2b62a8)}
}
const crazy=new T.MeshStandardMaterial({roughness:.9,color:new T.Color(1.2,1.03,.9)});
export function ready(){const R=realRub();for(const k of['map','normalMap'])if(R[k]){const t=R[k].clone();t.wrapS=t.wrapT=T.RepeatWrapping;t.needsUpdate=true;crazy[k]=t}crazy.normalScale.set(.4,.4);crazy.needsUpdate=true}
export const crazyM=crazy;
