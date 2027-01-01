// The white cat from the owner's photos of the dorm entrance: long coat, bushy tail.
// The cat that hangs about by the dorm door. Get too close and it goes for your ankles.
import*as T from 'three';
import{hook,PRE,hill}from './gfx.js';
const TAU=Math.PI*2,SH=20;
// a: main coat, b: stripes, w: the pale parts, e: eyes
export const COAT={a:0xf6efdf,b:0xf0e8d6,w:0xfbf6ea,e:0xa88a48,n:0xd8a294};
const un=(b,A)=>{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new A(u.buffer)};
const NK={value:0},HP=[.262,.15];// the neck: the head keeps level while the back slopes
const fur=head=>hook(new T.MeshStandardMaterial({roughness:.92,envMapIntensity:.55}),s=>{for(const k of['a','b','w'])s.uniforms['c'+k]={value:new T.Color(COAT[k])};s.uniforms.nk=NK;
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 cp;varying vec3 vP;varying float vL;uniform float nk;').replace('#include <begin_vertex>',`#include <begin_vertex>
 vL=float(gl_InstanceID)/${SH-1}.;vP=cp;{float face=smoothstep(.2,.25,cp.z);float tl=smoothstep(-.215,-.27,cp.z);float len=mix(mix(.021,.036,tl),.0055,face)*(cp.y<.07?.4:1.);transformed+=normal*len*vL+vec3(0.,mix(-.75,-.25,tl),-.5)*len*vL*vL*.8;}
`+(head?`{float a=nk*smoothstep(.12,.2,cp.z+(cp.y-.24)*.45),c=cos(a),k=sin(a);vec2 q=transformed.yz-vec2(${HP});transformed.yz=vec2(${HP})+vec2(q.x*c-q.y*k,q.x*k+q.y*c);}`:''));
 s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
 uniform vec3 ca,cb,cw;varying vec3 vP;varying float vL;
 float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace('#include <color_fragment>',`#include <color_fragment>
 vec3 P=vP;float hair=h3(floor(P*vec3(900.,900.,520.)));if(vL>.02&&hair<vL*.92+.04)discard;
 float w1=n3(P*22.),st=sin(P.z*88.+w1*5.+abs(P.x)*18.+(P.y-.2)*14.),face=smoothstep(.2,.235,P.z);
 float stripe=smoothstep(.1,.75,st)*smoothstep(.13,.19,P.y+w1*.02);float legs=smoothstep(.13,.1,P.y);stripe=max(stripe*(1.-face),legs*smoothstep(.45,.8,sin(P.y*190.+w1*3.)));
 stripe=max(stripe,smoothstep(.013,.006,abs(P.x))*smoothstep(.24,.255,P.y)*(1.-face));
 stripe=max(stripe,face*smoothstep(.35,.8,sin(abs(P.x)*330.+P.z*40.))*smoothstep(.318,.33,P.y)*.8);
 float pale=max(smoothstep(.165,.145,P.y)*smoothstep(.1,.13,P.y)*smoothstep(.05,.012,abs(P.x))*.8,face*smoothstep(.293,.281,P.y));pale=max(pale,smoothstep(.026,.016,P.y));
 vec3 c=mix(ca*(.72+.55*n3(P*60.)),cb,stripe*.86);c=mix(c,cw,pale);c*=.78+.26*vL+.16*(hair-.5);diffuseColor.rgb=c;`)},'catfur'+(head||''));
export async function makeCat(){const j=await(await PRE('cat.json')).json(),g=new T.Group(),m=fur(''),mh=fur('h'),I=new T.Matrix4();const part=(k,ox,oy,oz,mir)=>{const p=Float32Array.from(un(j[k][0],Int16Array),v=>v/60000),n=Float32Array.from(un(j[k][1],Int8Array),v=>v/127),ix=un(j[k][2],Uint16Array).slice(),q=new T.BufferGeometry(),cp=new Float32Array(p.length);if(mir){for(let i=0;i<p.length;i+=3){p[i]*=-1;n[i]*=-1}for(let i=0;i<ix.length;i+=3){const t=ix[i];ix[i]=ix[i+1];ix[i+1]=t}}for(let i=0;i<p.length;i+=3){cp[i]=p[i]+ox;cp[i+1]=p[i+1]+oy;cp[i+2]=p[i+2]+oz}q.setAttribute('position',new T.BufferAttribute(p,3));q.setAttribute('normal',new T.BufferAttribute(n,3));q.setAttribute('cp',new T.BufferAttribute(cp,3));q.setIndex(new T.BufferAttribute(ix,1));const o=new T.InstancedMesh(q,k=='body'?mh:m,SH);for(let i=0;i<SH;i++)o.setMatrixAt(i,I);o.castShadow=o.receiveShadow=true;o.frustumCulled=false;o.position.set(ox,oy,oz);return o};
 const b=new T.Group();g.add(b);b.add(part('body',0,0,0));g.legs=[[-1,1],[1,1],[-1,0],[1,0]].map(([s,f])=>{const o=part(f?'front':'back',s*.036,.175,f?.1:-.13,s<0);b.add(o);return o});g.tail=part('tail',0,.235,-.2);b.add(g.tail);
 const em=new T.MeshStandardMaterial({color:COAT.e,roughness:.06,envMapIntensity:1.6,emissive:COAT.e,emissiveIntensity:.12}),bk=new T.MeshStandardMaterial({color:0x080706,roughness:.05}),ns=new T.MeshStandardMaterial({color:COAT.n,roughness:.45}),wm=new T.MeshBasicMaterial({color:0xf2efe8});
 const hd=g.hd=new T.Group();hd.position.set(0,...HP);b.add(hd);const A=(q,mt,x,y,z)=>{const o=new T.Mesh(q,mt);o.position.set(x,y-HP[0],z-HP[1]);o.frustumCulled=false;hd.add(o);return o};
 for(const s of[-1,1]){A(new T.SphereGeometry(.0092,20,14).scale(1,.86,1),em,s*.0212,.308,.2555);A(new T.SphereGeometry(.0078,14,10).scale(.3,.7,.3),bk,s*.0225,.3085,.2627);for(let i=0;i<4;i++)A(new T.CylinderGeometry(.00015,.0004,.062,3).rotateZ(Math.PI/2).rotateY(s*.35).rotateZ(s*(.22-i*.13)),wm,s*.042,.284+(1.5-i)*.0035,.262)}
 A(new T.SphereGeometry(.0056,12,8).scale(1,.7,.7),ns,0,.2955,.2735);g.b=b;g.scale.setScalar(1.12);return g}
export function createCat({S,home,walkers,folk,st,life,lift,push,block,say,noise,tone}){let c=null;const p={x:home[0],z:home[1],h:.6,t:0,cd:0,m:'sit',w:3,n:0,dg:0,ds:1,sk:0,rest:0,tx:home[0],tz:home[1],up:0,look:0,q:null};makeCat().then(g=>{c=g;p.g=g;S.add(g)}).catch(()=>{});
 const meow=()=>tone([[620,0],[830,.12],[520,.3]],.45,'sawtooth',.035),hiss=k=>noise(.35,.35*k,3200),vol=()=>Math.max(.15,1-Math.hypot(st.x-p.x,st.z-p.z)/40),at=(x,z)=>Math.hypot(x-p.x,z-p.z);
 // who is there to go for: you, the people walking by, the people who stand about. {x,z} is live
 const you={me:1,get x(){return st.x},get z(){return st.z}},posts=folk.map(n=>({n,get x(){return n.g.position.x},get z(){return n.g.position.z}}));
 const onFoot=()=>life.on=='foot'&&!life.room&&!life.war.dead&&!life.war.tum&&st.y<.35,fair=q=>q.me?onFoot():q.n?!q.n.soft&&!q.n.exact&&!q.n.down:!['toss','down','up','fight','ally'].includes(q.st)&&!q.in;
 const scare=(r,near)=>{for(const q of walkers){if(q.st||q.in)continue;if(at(q.x,q.z)<r){q.st='flee';q.cat=p;q.t2=2.2+Math.random()*1.6}}for(const q of posts){const n=q.n;if(n.run||n.down||n.exact||!n.g.visible)continue;if(at(q.x,q.z)<r)n.run={x:n.g.position.x,z:n.g.position.z,t:2.4+Math.random()*1.5}}};
 const pick=()=>{let b=null;for(const q of[you,...walkers,...posts]){const d=at(q.x,q.z);if(d<(q.me?6.5:7.5)&&fair(q)&&(!b||d<b.d)&&Math.hypot(q.x-home[0],q.z-home[1])<34)b={q,d}}return b?.q||null};
 const away=()=>{p.m='walk';p.q=null;p.tx=home[0]+(Math.random()-.5)*14;p.tz=home[1]+(Math.random()-.5)*14;p.w=8};
 return{p,get g(){return c},scare,step(dt,busy){if(!c||busy)return;const d=Math.hypot(st.x-p.x,st.z-p.z)||1,far=d>(life.room?60:95);c.visible=d<70;if(far)return;{const n=d<7?SH:d<18?6:2;if(c.sn!==n){c.sn=n;for(const o of[...c.legs,c.tail,c.b.children[0]])o.count=n}}p.t+=dt;p.cd-=dt;p.rest-=dt;let sp=0,tx=p.tx,tz=p.tz;
   if((p.look-=dt)<0){p.look=.3;scare(p.m=='hunt'?5:2.8);if(p.m!='hunt'&&p.rest<=0){const q=pick();if(q){p.q=q;p.m='hunt';p.hn=0;p.ht=14;hiss(vol())}}}
   if(p.m=='hunt'){const q=p.q,l=at(q.x,q.z);p.ht-=dt;if(!fair(q)||l>13||p.ht<0||Math.hypot(p.x-home[0],p.z-home[1])>38){p.rest=4+Math.random()*4;away()}else{const dx=q.x-p.x,dz=q.z-p.z;tx=q.x;tz=q.z;sp=p.cd>0?0:q.me?l>2.4?4.1:5.2:5.5;if(p.cd>.9){tx=p.x-dx;tz=p.z-dz;sp=2.6}
     if(l<(q.me?.52:.62)&&p.cd<=0){p.cd=1.5;p.hn++;hiss(vol());if(q.me){life.war.hurt(8,'fist');if(p.n++%3==0)say('The cat scratched you!',1500)}else{if(q.n){if(q.n.run)q.n.run.t=Math.max(q.n.run.t,3)}else{q.hop=1;q.st='flee';q.cat=p;q.t2=4}tone([[330,0],[520,.06],[300,.2]],.25,'triangle',.05*vol());if(d<14&&p.n++%2==0)say(q.n?'The cat got '+q.n.name.split(',')[0]:'The cat got him',1500)}if(p.hn>(q.me?3:1)){p.rest=q.me?12:5+Math.random()*5;away()}}}}
   else{p.w-=dt;if(p.m=='walk'){sp=1.1;if(at(p.tx,p.tz)<.3||p.w<-9){p.m='sit';p.w=3+Math.random()*6;sp=0}}else if(p.w<0){p.m='walk';const a=Math.random()*TAU,r=2+Math.random()*12;p.tx=home[0]+Math.cos(a)*r;p.tz=home[1]+Math.sin(a)*r;p.w=10;if(d<16&&Math.random()<.5)meow()}tx=p.tx;tz=p.tz}
   if(sp){let q=Math.atan2(tx-p.x,tz-p.z)+((p.dg-=dt)>0?p.ds*1.3:0)-p.h;const ox=p.x,oz=p.z;q=Math.atan2(Math.sin(q),Math.cos(q));p.h+=q*Math.min(1,9*dt);p.x+=Math.sin(p.h)*sp*dt;p.z+=Math.cos(p.h)*sp*dt;push(p,.18,1);block(p,.15);if(Math.hypot(p.x-ox,p.z-oz)<sp*dt*.35){p.sk+=dt;if(p.sk>.3){p.dg=.8;p.ds=Math.random()<.5?-1:1;p.sk=0}}}
   p.v=(p.v||0)+(sp-(p.v||0))*Math.min(1,10*dt);p.ph=(p.ph||0)+dt*(4+p.v*4.2);const a=Math.min(.75,p.v*.3),sit=p.m=='sit'&&p.v<.1?1:0;p.si=(p.si||0)+(sit-(p.si||0))*Math.min(1,4*dt);const s=p.si,run=p.v>2.5;
   c.legs.forEach((l,i)=>{const o=run?(i<2?0:2.6)+(i%2)*.5:(i==0||i==3?0:Math.PI);l.rotation.x=Math.sin(p.ph*(run?1.6:1)+o)*a*(1-s)+s*(i<2?.56:-.62)});{const q=s*.56,k=Math.cos(q),w=Math.sin(q);c.b.rotation.x=-q;c.b.position.y=.175-(.175*k+.1*w)+(run?Math.abs(Math.sin(p.ph*1.6))*.03:0)+Math.sin(p.t*2)*.0012;c.b.position.z=.1-(.1*k-.175*w);NK.value=c.hd.rotation.x=q*.95}
   c.tail.rotation.set(p.m=='hunt'?-.35+Math.sin(p.t*14)*.1:.62+s*-.1+Math.sin(p.t*1.7)*.06,Math.sin(p.t*(p.m=='hunt'?9:1.3))*.4,0);
   p.up+=(lift(p.x,p.z)-p.up)*Math.min(1,14*dt);c.position.set(p.x,.05+p.up,p.z);c.rotation.y=p.h}}}
