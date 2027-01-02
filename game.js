import * as T from 'three';
import{U,hook,matte,loadTerrain,layPatch,hill,noHill,tex,facade,tiles,pavers,masonry,groundMat,pavedMat,smart,kindOf,Forest,mergeG,loadPhotos,SPEC,carGeometry,carWheel,photoCar,wheelMat,loadCars,dumpGeo,carMats,carDetails,Folk,Grass}from './gfx.js';
import{bake,survey,sight}from './bake.js';
import{loadPeople,setLod,Crowd,person,pose,TOPS,warm,SHAB,redress}from './rooms.js';
import{furnish}from './models.js';
import{ROCKS}from './trail.js';
import{createCars}from './cars.js';
import{createLife}from './life.js';
import{createProps}from './props.js';
import*as campus from './campus.js';
import*as areas from './areas.js';import*as lane from './lane.js';import*as plaza from './plaza.js';import*as mak0 from './mak.js';import*as west from './west.js';import*as nof from './nof.js';const mak={...mak0,gap:(x,z,a)=>mak0.gap(x,z,a)||west.gap(x,z)||nof.gap(x,z)};
import{buildTown,dress,shrubs,pads,zonesOf,lift,PL}from './town.js';
const $=i=>document.getElementById(i),M=window.MAP,TAU=Math.PI*2;
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const touch=matchMedia('(pointer:coarse)').matches;
// phones and computers get the same picture. Only if a phone fails to load it twice running does it fall back to Light.
let hi=true;const KG='shaalvim-graphics',KT='shaalvim-tries';try{const q=localStorage.getItem(KG),n=+localStorage.getItem(KT)||0;if(q)hi=q=='high';else if(n>1)hi=false;localStorage.setItem(KT,n+1)}catch{}
$('bGfx').textContent='Graphics: '+(hi?'High':'Light');$('bGfx').onclick=()=>{try{localStorage.setItem(KG,hi?'light':'high')}catch{}location.reload()};
// loading runs behind the title film: hand the page back between the heavy steps, and say how far along we are
const tick=p=>{window.LOAD?.(p);return new Promise(r=>setTimeout(r,0))};
const TX0=Promise.all([tex('grass.jpg'),tex('dirt.jpg'),tex('dirt_n.jpg'),tex('tar.jpg'),tex('ph_plas.jpg')]);
await Promise.all([loadTerrain(pads),loadPeople(!hi),loadPhotos(!hi),loadCars(!hi),campus.loadReal(!hi)]);await tick(.3);plaza.ready();layPatch(plaza.level(campus.shape()));setLod(hi);const[tg,td,tn,tt,tw]=await TX0,TX={grass:tg,dirt:td,dirtN:tn,tar:tt,wall:tw,pave:campus.realPave()};await tick(.36);U.nearR.value=hi?46:32;

// ---------- renderer, light, sky ----------
let R;
try{R=new T.WebGLRenderer({canvas:$('view'),antialias:true,powerPreference:'high-performance'})}
catch(e){$('how').textContent='This browser can’t show 3D graphics. Try a current Chrome or Safari.';throw e}
const PR=Math.min(devicePixelRatio,hi?touch?2:1.5:1.3);let pr=PR,Q=1,SH=hi?2:3;const LOW=Math.min(PR,hi?touch?1.35:1:.9);// never so few pixels that the picture turns to blocks: distance and shadows give way first
R.setPixelRatio(pr);
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.shadowMap.autoUpdate=false;
const S=new T.Scene(),cam=new T.PerspectiveCamera(62,1,.4,7000);S.fog=new T.FogExp2(0xbcd3e6,.00036);
const sun=new T.DirectionalLight(0xffffff,3);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0003;sun.shadow.normalBias=hi?.05:.035;
Object.assign(sun.shadow.camera,(e=>({left:-e,right:e,top:e,bottom:-e,near:1,far:640}))(hi?62:46));S.add(sun,sun.target);
const hemi=new T.HemisphereLight(0xcfe4ff,0x8a8060,1.3);S.add(hemi);
const skyM=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:new T.Color()},b:{value:new T.Color()},s:{value:new T.Vector3()},g:{value:new T.Color()}},
 vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.999999;}',
 fragmentShader:`varying vec3 d;uniform vec3 a,b,s,g;
 float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 const float k0=4.;float fN(vec2 p,int N){float v=0.,k=.5;for(int i=0;i<N;i++){v+=k*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.;k*=.5;}return v;}float f5(vec2 p){return fN(p,6);}
 void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(b,a,1.-exp(-y*3.6));float m=max(dot(v,s),0.);
 c+=g*(pow(m,5.)*.22+pow(m,60.)*.35+smoothstep(.99985,.99993,m)*30.);
 vec2 q=v.xz/(y+.2)*1.5;q+=.35*vec2(fN(q*1.3+3.,2),fN(q*1.3+11.,2));float w=fN(q*5.3+k0,4),k=f5(q)-.17*(1.-w),k2=fN(q+s.xz*.07,4)-.03-.17*(1.-w),den=smoothstep(.40,.56,k)*smoothstep(.02,.16,y);
 vec3 lit=mix(b*.74+vec3(.03),vec3(1.)+g*.35,clamp(.62+(k-k2)*5.-(k-.45)*.9,0.,1.));c=mix(c,lit,den*(.7+.3*w));
 float ci=smoothstep(.55,.95,fN(v.xz/(y+.3)*vec2(.7,3.),3)+.06)*.25*smoothstep(.05,.4,y);c=mix(c,vec3(1.),ci);gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`});
const sky=new T.Mesh(new T.SphereGeometry(6000,32,20),skyM);sky.frustumCulled=false;sky.renderOrder=50;S.add(sky);// drawn last, so only the sky that shows is worked out
const C=h=>new T.Color(h),mix=(a,b,t)=>C(a).lerp(C(b),t),sunDir=new T.Vector3(),moonDir=new T.Vector3(.45,.75,.48).normalize();
let lamps,glowMat,night=0;const nightM=[];
// the sky lights and reflects in everything
const pm=new T.PMREMGenerator(R),envS=new T.Scene();envS.add(new T.Mesh(new T.SphereGeometry(50,32,20),skyM));{const m=new T.Mesh(new T.CircleGeometry(49,24).rotateX(-Math.PI/2).translate(0,-3,0),noHill(new T.MeshBasicMaterial({color:0x5f594c})));envS.add(m);envS.gr=m.material}
let envT=-9,envRT;function envFor(t){if(Math.abs(t-envT)<.045)return;envT=t;t=Math.min(1,Math.abs(t));envS.gr.color.set(0x6d6656).multiplyScalar(lerp(1,.25,clamp((t-.5)/.5,0,1)));const o=envRT;const q=skyM.uniforms.g.value.clone();skyM.uniforms.g.value.multiplyScalar(.25);const a0=skyM.uniforms.a.value.clone(),gy=(a0.r+a0.g+a0.b)/3;skyM.uniforms.a.value.lerp(new T.Color(gy*1.25,gy*1.2,gy*1.1),.55);envRT=pm.fromScene(envS,.02,.1,100);skyM.uniforms.g.value.copy(q);skyM.uniforms.a.value.copy(a0);S.environment=envRT.texture;o?.dispose()}
function setTime(t,am){ // 0 midday .. 1 dusk .. 1.3 night; am puts the sun in the south-east
 const dk=clamp((t-1)/.3,0,1);t=Math.min(t,1);const el=lerp(.72,-.02,t),az=lerp(am?.1:.5,1.15,t)*(am?-1:1); // winter sun: south-west
 sunDir.set(-Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)).normalize();
 const w=clamp((t-.45)/.45,0,1),n=night=clamp((t-.86)/.14,0,1);
 sun.color=mix(0xfff3dc,0xff9a4d,w);sun.intensity=lerp(lerp(4.1,3.2,w),.25,n);hemi.intensity=lerp(.35,.5,n);envFor(am?-t-.2:t+dk);
 hemi.color=mix(0xd3e6ff,0xc9b7d8,w);
 skyM.uniforms.a.value=mix(0x1f5fae,0x2c4582,w).lerp(C(0x18244d),n);const hz=mix(0xb9d2e6,0xf2b98c,w).lerp(C(0xd08a86),n);
 skyM.uniforms.b.value=hz;skyM.uniforms.s.value.copy(sunDir);skyM.uniforms.g.value=mix(0xfff0cc,0xff8a3a,w);S.fog.color.copy(hz);
 if(dk){sun.color.lerp(C(0x9db4ee),dk);sun.intensity=lerp(.25,.75,dk);hemi.intensity=lerp(.5,.62,dk);hemi.color.lerp(C(0x7f92c8),dk);skyM.uniforms.a.value.lerp(C(0x070d22),dk);hz.lerp(C(0x1a2340),dk);skyM.uniforms.g.value.multiplyScalar(1-dk*.97);S.fog.color.copy(hz)}S.environmentIntensity=lerp(.8,.3,dk);if(dk&&sunDir.y<.5)sunDir.lerp(moonDir,dk).normalize();
 if(glowMat){glowMat.color=mix(0x8f8f88,0xffe2a0,clamp((t-.7)/.2,0,1))}[...wallM,winM,...nightM].forEach(m=>m.emissiveIntensity=clamp((t-.72)/.25,0,1)*1.3);
}

// ---------- roads ----------
for(const r of M.roads)if(r.w==5)r.w=6;
const fine=(p,st)=>p.flatMap((a,i)=>{const b=p[i+1];if(!b)return[a];const n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/st));return Array.from({length:n},(_,k)=>[lerp(a[0],b[0],k/n),lerp(a[1],b[1],k/n)])});
M.places.tracks.push([[-372,-250],[-383,-267],[-392,-283]]); // the lane up to the cow farm
const tracks=M.places.tracks.map(p=>({n:'Dirt track',h:'דרך עפר',w:4.4,track:1,p:fine(p,5)}));
const segs=[],cells=new Map(),key=(x,z)=>Math.floor(x/30)+','+Math.floor(z/30);
const put=(m,x0,z0,x1,z1,v)=>{for(let i=Math.floor(x0/30);i<=Math.floor(x1/30);i++)for(let j=Math.floor(z0/30);j<=Math.floor(z1/30);j++){const k=i+','+j;m.has(k)||m.set(k,[]);m.get(k).push(v)}};
for(const r of[...M.roads,...tracks])for(let i=1;i<r.p.length;i++){const[a,b]=[r.p[i-1],r.p[i]],s={a,b,r};segs.push(s);put(cells,Math.min(a[0],b[0])-14,Math.min(a[1],b[1])-14,Math.max(a[0],b[0])+14,Math.max(a[1],b[1])+14,s)}
const segD=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1),0,1),px=a[0]+dx*t,pz=a[1]+dz*t;return{d:Math.hypot(x-px,z-pz),px,pz,h:Math.atan2(dx,dz)}};
function near(x,z,all){let best=null;for(const s of all?segs:cells.get(key(x,z))||[]){const q=segD(x,z,s.a,s.b);q.e=q.d-s.r.w/2;q.r=s.r;if(!best||q.e<best.e)best=q}return best}
const circles=[lane.C0,[491,20.4,17.5,8.5],areas.circle];
function ribbon(list,y,color,extra,ro,discs=circles,kind='tar'){const P=[],I=[];
 for(const r of list){const w=r.w/2+extra,p=fine(r.p,5),n=p.length;let b=P.length/3;
  for(let i=0;i<n;i++){const a=p[Math.max(0,i-1)],c=p[Math.min(n-1,i+1)],l=Math.hypot(c[0]-a[0],c[1]-a[1])||1,nx=-(c[1]-a[1])/l*w,nz=(c[0]-a[0])/l*w;P.push(p[i][0]+nx,y,p[i][1]+nz,p[i][0]-nx,y,p[i][1]-nz);if(i){const q=b+i*2;I.push(q-2,q,q-1,q-1,q,q+1)}}
  for(const e of[p[0],p[n-1]]){b=P.length/3;P.push(e[0],y,e[1]);for(let k=0;k<=14;k++){const a=k/14*TAU;P.push(e[0]+Math.cos(a)*w,y,e[1]+Math.sin(a)*w);if(k)I.push(b,b+k+1,b+k)}}}
 for(const[x,z,R0]of discs){const RR=R0+extra,N=36;for(let q=0;q<4;q++){const b=P.length/3;for(let k=0;k<=N;k++){const a=k/N*TAU;for(const f of[q/4,(q+1)/4])P.push(x+Math.cos(a)*RR*f,y,z+Math.sin(a)*RR*f);if(k){const e=b+k*2;I.push(e-2,e,e-1,e-1,e,e+1)}}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.setAttribute('normal',new T.Float32BufferAttribute(P.map((_,i)=>i%3==1?1:0),3));
 const m=new T.Mesh(g,pavedMat(color,TX,kind,{polygonOffsetFactor:-ro*.35,polygonOffsetUnits:-ro*3}));m.receiveShadow=true;m.renderOrder=ro;S.add(m)}
ribbon(tracks,.09,0xd2bd98,0,1,[]);ribbon(M.roads.filter(r=>r.quiet),.17,0xb4b0a6,.22,3,[]);
// where the block paving runs on past the edge of the street, up to the guard hut and the gate
const atGate=(x,z)=>x>-21.6&&x<-4.4&&z<-41&&z>-58;
{// pavements: a strip on each side of the street, never underneath it, so nothing pokes through on a slope
 const P=[],I=[],on=(x,z,me)=>circles.some(c=>c!==me&&Math.hypot(x-c[0],z-c[1])<c[2])||(cells.get(key(x,z))||[]).some(q=>q.r!==me&&!q.r.track&&segD(x,z,q.a,q.b).d<q.r.w/2-.05),strip=(L,me)=>{for(let i=1;i<L.length;i++){const[a,b]=[L[i-1],L[i]],m=k=>[(a[k]+b[k])/2,(a[k+1]+b[k+1])/2];if(atGate(...m(0))||atGate(...m(2))||mak.gap(...m(0),1)||mak.gap(...m(2),1)||on(...m(0),me)||on((a[0]+b[0]+a[2]+b[2])/4,(a[1]+b[1]+a[3]+b[3])/4,me))continue;const n=P.length/3;for(const q of[a,b])for(const f of[0,.5,1])P.push(lerp(q[0],q[2],f),.15,lerp(q[1],q[3],f));const up=(b[0]-a[0])*(a[3]-a[1])-(b[1]-a[1])*(a[2]-a[0])<0;for(const k of[0,1])up?I.push(n+k,n+k+3,n+k+1,n+k+1,n+k+3,n+k+4):I.push(n+k,n+k+1,n+k+3,n+k+1,n+k+4,n+k+3)}};
 for(const r of M.roads)if(!r.quiet&&!r.own){const p=fine(fine(r.p,5),2.5),w=r.w/2;for(const s of[-1,1])strip(p.map((q,i)=>{const a=p[Math.max(0,i-1)],c=p[Math.min(p.length-1,i+1)],l=Math.hypot(c[0]-a[0],c[1]-a[1])||1,nx=-(c[1]-a[1])/l*s,nz=(c[0]-a[0])/l*s;return[q[0]+nx*(w-.05),q[1]+nz*(w-.05),q[0]+nx*(w+1.9),q[1]+nz*(w+1.9)]}),r)}
 for(const c of circles)if(c!==lane.C0)strip(Array.from({length:49},(_,j)=>{const a=j/48*TAU,x=Math.cos(a),z=Math.sin(a);return[c[0]+x*(c[2]-.05),c[1]+z*(c[2]-.05),c[0]+x*(c[2]+1.9),c[1]+z*(c[2]+1.9)]}),c);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.setAttribute('normal',new T.Float32BufferAttribute(P.map((_,i)=>i%3==1?1:0),3));const m=new T.Mesh(g,pavedMat(0xc4a696,TX,'pave',{polygonOffsetFactor:-.7,polygonOffsetUnits:-6}));m.receiveShadow=true;m.renderOrder=2;S.add(m)}ribbon(M.roads.filter(r=>r.quiet),.2,0x706d6b,0,4,[]);
{// every street in the block paving of the one in front of the Beis, laid along its own direction
 const P=[],U2=[],I=[],k=.62;ribbon(M.roads.filter(r=>r.asph&&!r.quiet&&!r.own),.205,0x77736f,0,4,circles.slice(1));M.roads.filter(r=>!r.quiet&&!r.asph).forEach((r,ri)=>{const w=r.w/2,p=fine(r.p,5),n=p.length,y=.2+(ri%5)*.004;let b=P.length/3,d=0;
  for(let i=0;i<n;i++){const a=p[Math.max(0,i-1)],c=p[Math.min(n-1,i+1)],l=Math.hypot(c[0]-a[0],c[1]-a[1])||1,nx=-(c[1]-a[1])/l*w,nz=(c[0]-a[0])/l*w;if(i)d+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);P.push(p[i][0]+nx,y,p[i][1]+nz,p[i][0]-nx,y,p[i][1]-nz);U2.push(d*k,w*k,d*k,-w*k);if(i){const q=b+i*2;I.push(q-2,q,q-1,q-1,q,q+1)}}
  for(const[e,f]of[[p[0],p[1]],[p[n-1],p[n-2]]]){const l=Math.hypot(e[0]-f[0],e[1]-f[1])||1,c=(e[0]-f[0])/l,s=(e[1]-f[1])/l;b=P.length/3;P.push(e[0],y-.001,e[1]);U2.push(0,0);for(let j=0;j<=14;j++){const a=j/14*TAU,x=Math.cos(a)*w,z=Math.sin(a)*w;P.push(e[0]+x,y-.001,e[1]+z);U2.push((x*c+z*s)*k,(-x*s+z*c)*k);if(j)I.push(b,b+j+1,b+j)}}});
 {const c=T.ShapeUtils.triangulateShape(campus.FORE.map(p=>new T.Vector2(...p)),[]),add=(a,b,d,n)=>{const m=Math.max(Math.hypot(a[0]-b[0],a[1]-b[1]),Math.hypot(b[0]-d[0],b[1]-d[1]),Math.hypot(a[0]-d[0],a[1]-d[1]));if(m>2.2&&n<9){const[p,q,o]=Math.hypot(a[0]-b[0],a[1]-b[1])==m?[a,b,d]:Math.hypot(b[0]-d[0],b[1]-d[1])==m?[b,d,a]:[d,a,b],h=[(p[0]+q[0])/2,(p[1]+q[1])/2];add(p,h,o,n+1);add(h,q,o,n+1);return}const e=P.length/3,w=(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0])<0;for(const v of[a,b,d]){P.push(v[0],.197,v[1]);const t=-.1;U2.push((v[0]*Math.cos(t)+v[1]*Math.sin(t))*k,(v[1]*Math.cos(t)-v[0]*Math.sin(t))*k)}w?I.push(e,e+1,e+2):I.push(e,e+2,e+1)};for(const[i,j,l]of c)add(campus.FORE[i],campus.FORE[j],campus.FORE[l],0)}
 for(const[x,z,R0]of[])for(let q=0;q<4;q++){const b=P.length/3,N=36;for(let j=0;j<=N;j++){const a=j/N*TAU;for(const f of[q/4,(q+1)/4]){P.push(x+Math.cos(a)*R0*f,.222,z+Math.sin(a)*R0*f);U2.push(a*R0*.75*k,R0*f*k)}if(j){const e=b+j*2;I.push(e-2,e,e-1,e-1,e,e+1)}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U2,2));g.setAttribute('normal',new T.Float32BufferAttribute(P.map((_,i)=>i%3==1?1:0),3));g.setIndex(I);
 const m=new T.Mesh(g,new T.MeshStandardMaterial({...campus.blockPave(),roughness:.95,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1.4,polygonOffsetUnits:-12}));m.receiveShadow=true;m.renderOrder=4;S.add(m)}
{// edge lines: one strip that bends with the street
 const P=[],I=[];for(const r of M.roads)if(!r.quiet&&!r.own&&r.n!='Bareket'&&r.n!='HaHoshen'){const p=fine(r.p,3),w=r.w/2-.28;for(const s of[-1,1]){const L=p.map((q,i)=>{const a=p[Math.max(0,i-1)],c=p[Math.min(p.length-1,i+1)],l=Math.hypot(c[0]-a[0],c[1]-a[1])||1,nx=-(c[1]-a[1])/l*s,nz=(c[0]-a[0])/l*s;return[q[0]+nx*(w-.055),q[1]+nz*(w-.055),q[0]+nx*(w+.055),q[1]+nz*(w+.055)]});for(let i=1;i<L.length;i++){const a=L[i-1],b=L[i],x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;if(atGate(x,z-.4)||mak.gap(x,z)||circles.some(c=>Math.hypot(x-c[0],z-c[1])<c[2]+3)||(cells.get(key(x,z))||[]).some(q=>q.r!==r&&!q.r.track&&segD(x,z,q.a,q.b).d<q.r.w/2+1.2))continue;const n=P.length/3;P.push(a[0],.225,a[1],a[2],.225,a[3],b[0],.225,b[1],b[2],.225,b[3]);const up=(b[0]-a[0])*(a[3]-a[1])-(b[1]-a[1])*(a[2]-a[0])<0;up?I.push(n,n+2,n+1,n+1,n+2,n+3):I.push(n,n+1,n+2,n+1,n+3,n+2)}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(P.map((_,i)=>i%3==1?1:0),3));g.setIndex(I);const m=new T.Mesh(g,new T.MeshStandardMaterial({color:0xcfcfc8,roughness:.8,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-16}));m.receiveShadow=true;m.renderOrder=5;S.add(m)}
{// centre dashes
 const D=[];for(const r of M.roads)if(!r.quiet&&!r.own&&!(r.jn&&r.w<6)){let acc=0;for(let i=1;i<r.p.length;i++){const[a,b]=[r.p[i-1],r.p[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let t=(6-acc%6)%6;t<l;t+=6){const x=lerp(a[0],b[0],t/l),z=lerp(a[1],b[1],t/l);if(!circles.some(c=>Math.hypot(x-c[0],z-c[1])<c[2]+(c===lane.C0?62:6)))D.push([x,z,Math.atan2(b[0]-a[0],b[1]-a[1])])}acc+=l}}
 const m=new T.InstancedMesh(new T.PlaneGeometry(.16,2.6).rotateX(-Math.PI/2),new T.MeshStandardMaterial({color:0xd4d4cd,roughness:.8,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-16}),D.length),o=new T.Object3D();D.forEach((d,i)=>{o.position.set(d[0],.23,d[1]);o.rotation.y=d[2];o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.frustumCulled=false;m.renderOrder=5;m.receiveShadow=true;S.add(m)}

await tick(.42);
// ---------- buildings ----------
const bCells=new Map(),blds=[];
campus.setSight((x,z)=>bCells.get(key(x,z))||[]);const inPoly=(x,z,p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>z)!=(p[j][1]>z)&&x<(p[j][0]-p[i][0])*(z-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c=!c;return c};
// ---------- red and white kerbs on both sides, and crossings where streets meet ----------
{const X0=[],st=M.roads.filter(r=>!r.quiet);for(const r of st)for(const e of[0,1]){if(r.own)continue;const p=e?[...r.p].reverse():r.p,L=p.slice(1).reduce((a,b,i)=>a+Math.hypot(b[0]-p[i][0],b[1]-p[i][1]),0);if(L<40||r.jn||r.n=='Shikma'&&Math.hypot(p[0][0]-lane.C0[0],p[0][1]-lane.C0[1])<3||r.n=='Hasmonaim Blvd')continue;let o=0;for(const c of circles)if(Math.hypot(p[0][0]-c[0],p[0][1]-c[1])<c[2])o=c[2]+3;if(!o)for(const s of cells.get(key(...p[0]))||[])if(s.r!==r&&!s.r.quiet&&!s.r.track&&segD(...p[0],s.a,s.b).d<s.r.w/2+1.5&&!(s.r.p[0]===s.a&&segD(...p[0],s.a,s.b).d<.5&&st.filter(q=>[q.p[0],q.p.at(-1)].some(t=>Math.hypot(t[0]-p[0][0],t[1]-p[0][1])<1)).length<3))o=Math.max(o,s.r.w/2+4);if(!o)continue;
   let d=0;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d+l>=o){const t=(o-d)/l,x=lerp(a[0],b[0],t),z=lerp(a[1],b[1],t);if(Math.hypot(x-14.6,z+25.4)>14&&Math.hypot(x+288,z+174)>12&&!X0.some(q=>Math.hypot(q.x-x,q.z-z)<9))X0.push({x,z,h:Math.atan2(b[0]-a[0],b[1]-a[1]),w:r.w});break}d+=l}}
 X0.push({x:14.6,z:-23,w:0});
 {const G=[];for(const c of X0)for(let i=0,n=Math.floor(c.w/1.02);i<n;i++){const v=(i-(n-1)/2)*1.02;G.push(new T.PlaneGeometry(.5,3.4,1,3).rotateX(-Math.PI/2).rotateY(c.h).translate(c.x+Math.cos(c.h)*v,.243,c.z-Math.sin(c.h)*v))}
  const m=new T.Mesh(mergeG(G),new T.MeshStandardMaterial({map:campus.barT(),transparent:true,color:0xdedfda,roughness:.85,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-24}));m.receiveShadow=true;m.renderOrder=7;S.add(m)}
 const lots=[...(M.places.lots||[]),M.places.lot,M.places.lot2].filter(p=>p&&p.length>2&&Array.isArray(p[0])&&typeof p[0][0]=='number'),P=[],N=[],U2=[],I=[];
 const quad=(a,b,ya,yb,oa,ob,n,u0,u1,h)=>{const i=P.length/3,c=[-Math.cos(h),Math.sin(h)];for(const[q,u]of[[a,u0],[b,u1]]){P.push(q[0]+q.n[0]*oa,ya,q[1]+q.n[1]*oa,q[0]+q.n[0]*ob,yb,q[1]+q.n[1]*ob);U2.push(u,.1,u,.9);for(let k=0;k<2;k++)N.push(n[1]?0:q.n[0]*n[0],n[1],n[1]?0:q.n[1]*n[0])}sgn>0?I.push(i,i+1,i+2,i+2,i+1,i+3):I.push(i,i+2,i+1,i+2,i+3,i+1)};let sgn=1;
 for(const r of st)for(const s of[-1,1]){if(r.own)continue;sgn=s;const p=fine(r.p,2.5),w=r.w/2,Q=p.map((q,i)=>{const a=p[Math.max(0,i-1)],c=p[Math.min(p.length-1,i+1)],l=Math.hypot(c[0]-a[0],c[1]-a[1])||1,o=[q[0],q[1]];o.n=[-(c[1]-a[1])/l*s,(c[0]-a[0])/l*s];return o});let u=0;
  for(let i=1;i<Q.length;i++){const a=Q[i-1],b=Q[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),u0=u;u+=l/2;const x=(a[0]+b[0])/2+a.n[0]*(w+.1),z=(a[1]+b[1])/2+a.n[1]*(w+.1);
   if(circles.some(c=>Math.hypot(x-c[0],z-c[1])<c[2]+1)||X0.some(c=>Math.hypot(x-c.x,z-c.z)<(c.w?c.w/2+1.3:0))||(cells.get(key(x,z))||[]).some(q=>q.r!==r&&segD(x,z,q.a,q.b).d<q.r.w/2+1.4)||atGate(x,z-.3)||mak.gap(x,z)||lots.some(q=>inPoly(x,z,q)||inPoly(x+a.n[0]*2,z+a.n[1]*2,q))||campus.trail.own(x,z)||x>-9&&x<20&&z>-34&&z<-13)continue;
   quad(a,b,.17,.335,w,w+.02,[-1,0],u0,u);quad(a,b,.335,.335,w+.02,w+.2,[0,1],u0,u);quad(a,b,.335,.08,w+.2,w+.21,[1,0],u0,u)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U2,2));g.setIndex(I);const m=new T.Mesh(g,new T.MeshStandardMaterial({map:campus.kerbT(),roughness:.9,side:T.DoubleSide}));m.receiveShadow=true;m.renderOrder=5;S.add(m)}
function addB(kind,p,o={}){const xs=p.map(q=>q[0]),zs=p.map(q=>q[1]),b={kind,p,...o,c:[xs.reduce((a,b)=>a+b)/p.length,zs.reduce((a,b)=>a+b)/p.length]};blds.push(b);put(bCells,Math.min(...xs)-3,Math.min(...zs)-3,Math.max(...xs)+3,Math.max(...zs)+3,b);return b}
for(const[k,red,low,roof,...p]of M.buildings)addB(k,p,{red,low,roof});
const SP=M.places.spots,zones=[SP.court,SP.courts,SP.lot,areas.FARM,...areas.zones,...lane.zones,...plaza.zones,...mak.zones,...west.zones,...nof.zones,...zonesOf(),...campus.zones];
const free=(x,z,r)=>{if(zones.some(p=>inPoly(x,z,p)))return false;const q=near(x,z);if(q&&q.e<r+2.2)return false;return!(bCells.get(key(x,z))||[]).some(b=>inPoly(x,z,b.p)||b.p.some((a,i)=>segD(x,z,a,b.p[(i+1)%b.p.length]).d<r))};
const wallM=[facade(0),facade(1)].map(t=>new T.MeshStandardMaterial({...t,emissive:0xffffff,emissiveIntensity:0,vertexColors:true,roughness:1,metalness:.05}));wallM.forEach((m,i)=>m.normalScale.set(i?1:.7,i?1:.7));
{// up close the houses show the grain of real render, scanned, not just the painted front
 const[a,n]=await Promise.all([tex('w_stuc.webp'),tex('w_stuc_n.webp')]);wallM.forEach((m,i)=>hook(m,s=>{s.uniforms.sA={value:a};s.uniforms.sN={value:n};s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D sA,sN;').replace('#include <map_fragment>','#include <map_fragment>\nfloat nr=exp(-vViewPosition.z*.05);diffuseColor.rgb*=mix(vec3(1.),texture2D(sA,vMapUv*vec2(9.,5.)).rgb*1.12,.8*nr);').replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 normal=normalize(normal+(tbn*vec3((texture2D(sN,vMapUv*vec2(9.,5.)).xy*2.-1.)*1.5,0.))*nr);`)},'wallfine'))}
const winM=new T.MeshStandardMaterial({color:0x93a2b0,roughness:.07,metalness:.95,emissive:0xffc766,emissiveIntensity:0});
const roofM=pavedMat(0xffffff,TX,'wall',{vertexColors:true,polygonOffset:false}),tileT=await Promise.all([tex('t_roof.webp',1),tex('t_roof_n.webp')]).then(([map,normalMap])=>{for(const t of[map,normalMap])t.repeat.set(.36,.42);return{map,normalMap}}),tileM=new T.MeshStandardMaterial({...tileT,vertexColors:true,roughness:.82,side:T.DoubleSide});tileM.normalScale.set(1.35,1.35);
const G=()=>({p:[],n:[],u:[],c:[]}),gw=[G(),G()],gr=G(),gt=G(),tanks=[];gt.tile=1;
function tri(g,a,b,c,col,uv){const u=new T.Vector3().subVectors(b,a),v=new T.Vector3().subVectors(c,a).cross(u).negate().normalize();
 if(g.tile){const e=new T.Vector3(0,1,0).cross(v).normalize(),s=new T.Vector3().crossVectors(v,e);uv=[a,b,c].map(p=>[p.dot(e)/2.1,p.dot(s)/2.1])}
 [a,b,c].forEach((q,i)=>{g.p.push(q.x,q.y,q.z);g.n.push(v.x,v.y,v.z);g.u.push(...(uv?uv[i]:[0,0]));g.c.push(col.r,col.g,col.b)})}
// a wall, one storey at a time: the ground storey uses the row of the texture with doors
function wall(g,B,A,E,D,bays,h,col,fr=0){const n=Math.max(1,Math.round(h/3.3)),o=rnd()*4|0,L=(p,q,t)=>new T.Vector3().lerpVectors(p,q,t),dk=col.clone().multiplyScalar(.8);
 for(let s=0;s<n;s++){const a=L(A,E,s/n),b=L(B,D,s/n),c=L(A,E,(s+1)/n),d=L(B,D,(s+1)/n),v=s+fr?.5:0,u0=(o+(s?s*3:0))/4,u1=u0+bays/4;tri(g,b,a,c,col,[[u1,v],[u0,v],[u0,v+.5]]);tri(g,b,c,d,col,[[u1,v],[u0,v+.5],[u1,v+.5]])}}
const V=(p,y)=>new T.Vector3(p[0],y,p[1]);
const wc=[0xf6f3ec,0xf3eee4,0xf8f6f1,0xefe8da,0xf5f1e8],rc=[0xc4643c,0xb85836,0xcc7048,0xae5638];
const WS=gw[0],outward=(B,A,c)=>(A.z-B.z)*-1*((A.x+B.x)/2-c[0])+(A.x-B.x)*((A.z+B.z)/2-c[1])>=0;
function gable(q,x0,x1,z0,z1,h,H,col,rc0){// ridge along z
 const v=(x,z,y)=>{const p=q(x,z);return new T.Vector3(p[0],y,p[1])},m=(x0+x1)/2,o=.45,uw=Math.max(1,Math.round((x1-x0)/3.4)),ud=Math.max(1,Math.round((z1-z0)/3.6));
 const mc=q((x0+x1)/2,(z0+z1)/2),face=(a,b,u)=>{let A=v(...a,0),B=v(...b,0),D=v(...b,h),E=v(...a,h);if(!outward(B,A,mc))[A,B,D,E]=[B,A,E,D];wall(WS,B,A,E,D,u,h,col)};
 face([x0,z0],[x1,z0],uw);face([x1,z0],[x1,z1],ud);face([x1,z1],[x0,z1],uw);face([x0,z1],[x0,z0],ud);
 for(const[z,s]of[[z0,1],[z1,-1]]){const a=v(x0,z,h),b=v(x1,z,h),c=v(m,z,H);outward(b,a,mc)?tri(WS,b,a,c,col):tri(WS,a,b,c,col)}
 const k=(H-h)/((x1-x0)/2)*o,up=(a,c,d)=>{const y=new T.Vector3().subVectors(c,a).cross(new T.Vector3().subVectors(d,a)).y;y>0?tri(gt,a,c,d,rc0):tri(gt,a,d,c,rc0)};
 for(const x of[x0-o,x1+o]){const a=v(x,z0-o,h-k+.12),b=v(x,z1+o,h-k+.12),c=v(m,z1+o,H+.12),d=v(m,z0-o,H+.12);up(a,b,c);up(a,c,d)}}
for(const b of blds){const i0=[gw[0].p.length,gw[1].p.length,gr.p.length,gt.p.length];b.lv=()=>{const y0=hill(...b.c);[gw[0],gw[1],gr,gt].forEach((g,k)=>{for(let i=i0[k];i<g.p.length;i+=3)g.p[i+1]+=y0-hill(g.p[i],g.p[i+2])})};if(b.kind==4){b.h=b.low;continue}const house=b.kind==1,p=b.p,n=p.length,big=!house;b.h=b.kind==3?2.9:b.low>1?b.low:b.low?3.5:house?(rnd()<.8?6.6:3.8):b.kind==2?9.5:7.4;
 const tiled=house&&n==4&&b.red&&!b.low,H0=b.h;if(tiled)b.h=3.4;const g=gw[!tiled&&b.kind==2||(!tiled)&&(house&&!b.low&&rnd()<.12)?1:0],col=C(b.low?0xf6f1e6:b.kind==0?0xeceae4:wc[rnd()*5|0]);
 for(let i=0;i<n;i++){const a=p[i],c=p[(i+1)%n],l=Math.hypot(c[0]-a[0],c[1]-a[1]),k=l<2.4?0:Math.max(1,Math.round(l/3.6)),f=Math.max(1,Math.round(b.h/3.3)),A=V(a,0),B0=V(c,0),D=V(c,b.h),E=V(a,b.h);
  // outward normal test
  const mx=(a[0]+c[0])/2+(c[1]-a[1])/l*.3,mz=(a[1]+c[1])/2-(c[0]-a[0])/l*.3,flip=inPoly(mx,mz,p);
  const u=k||.02,q=flip?[[A,[0,0]],[B0,[u,0]],[D,[u,f]],[E,[0,f]]]:[[B0,[u,0]],[A,[0,0]],[E,[0,f]],[D,[u,f]]];
  {const lo=q.slice(0,2).map(e=>e[0]),dn=lo.map(e=>e.clone().setY(-6));tri(g,dn[0],dn[1],lo[1],col);tri(g,dn[0],lo[1],lo[0],col)}
  wall(g,q[0][0],q[1][0],q[2][0],q[3][0],u,b.h,col)}
 if(tiled){// two staggered gabled halves over a flat terrace, as in the drone photos
  let q=p;if(Math.hypot(q[1][0]-q[0][0],q[1][1]-q[0][1])<Math.hypot(q[2][0]-q[1][0],q[2][1]-q[1][1]))q=[q[1],q[2],q[3],q[0]];
  const at=(u,v)=>[0,1].map(k=>lerp(lerp(q[0][k],q[1][k],u),lerp(q[3][k],q[2][k],u),v)),L=Math.hypot(q[1][0]-q[0][0],q[1][1]-q[0][1]),W=Math.hypot(q[2][0]-q[1][0],q[2][1]-q[1][1]),f=(x,z)=>at(x/L,z/W),rc0=C(b.roof).lerp(C(rc[rnd()*4|0]),.6),fl=rnd()<.5,d=W*(.2+rnd()*.1),cw=C(0xf0ece2);
  for(const[a,c,e]of[[0,1,2],[0,2,3]]){const s=[a,c,e].map(k=>V(q[k],3.42)),y=new T.Vector3().subVectors(s[1],s[0]).cross(new T.Vector3().subVectors(s[2],s[0])).y;y>0?tri(gr,...s,cw):tri(gr,s[0],s[2],s[1],cw)}
  const hh=6+rnd()*.5,m=L*(.46+rnd()*.08);gable(f,.1,m,fl?.1:d,fl?W-d:W-.1,hh,hh+1.7,col,rc0);gable(f,m,L-.1,fl?d:.1,fl?W-.1:W-d,hh+.6,hh+2.4,col,rc0);b.h=hh+1.5;const t=f(L*.25,fl?W-d/2:d/2);tanks.push([t[0],3.8,t[1]])}
 else if(n==4&&b.red){let q=p;if(Math.hypot(q[1][0]-q[0][0],q[1][1]-q[0][1])<Math.hypot(q[2][0]-q[1][0],q[2][1]-q[1][1]))q=[q[1],q[2],q[3],q[0]];
  const o=q.map(a=>{const dx=a[0]-b.c[0],dz=a[1]-b.c[1],l=Math.hypot(dx,dz);return[a[0]+dx/l*.7,a[1]+dz/l*.7]}),m1=[(o[0][0]+o[3][0])/2,(o[0][1]+o[3][1])/2],m2=[(o[1][0]+o[2][0])/2,(o[1][1]+o[2][1])/2],L=Math.hypot(m2[0]-m1[0],m2[1]-m1[1]),W=Math.hypot(o[3][0]-o[0][0],o[3][1]-o[0][1]),t=Math.min(.42,W*.4/L),H=b.h+Math.min(2.4,W*.24),
   r1=V([lerp(m1[0],m2[0],t),lerp(m1[1],m2[1],t)],H),r2=V([lerp(m2[0],m1[0],t),lerp(m2[1],m1[1],t)],H),e=o.map(a=>V(a,b.h-.1)),rc0=C(b.roof).lerp(C(rc[rnd()*4|0]),.55);
  const up=(a,c,d)=>{const y=new T.Vector3().subVectors(c,a).cross(new T.Vector3().subVectors(d,a)).y;y>0?tri(gt,a,c,d,rc0):tri(gt,a,d,c,rc0)};
  up(e[0],e[1],r2);up(e[0],r2,r1);up(e[2],e[3],r1);up(e[2],r1,r2);up(e[3],e[0],r1);up(e[1],e[2],r2);
  if(rnd()<.8)tanks.push([lerp(r1.x,r2.x,.5),H+.35,lerp(r1.z,r2.z,.5)])}
 else{const s=p.map(a=>new T.Vector2(a[0],a[1])),fl=T.ShapeUtils.triangulateShape(s,[]),cc=C(b.roof).lerp(C(b.red?0xb5522f:0xb9b3a8),b.red?.5:.25);for(const[i,j,k]of fl){const a=V(p[i],b.h),c=V(p[j],b.h),d=V(p[k],b.h),y=new T.Vector3().subVectors(c,a).cross(new T.Vector3().subVectors(d,a)).y;y>0?tri(gr,a,c,d,cc):tri(gr,a,d,c,cc)}
  // low wall round a flat roof
  if(b.kind!=3)for(let i=0;i<n;i++){const a=p[i],c=p[(i+1)%n],k=q=>[lerp(q[0],b.c[0],.04),lerp(q[1],b.c[1],.04)],a2=k(a),c2=k(c),A=V(a,b.h-.1),B0=V(c,b.h-.1),D=V(c,b.h+.55),E0=V(a,b.h+.55),F=V(c2,b.h+.55),Q=V(a2,b.h+.55),A2=V(a2,b.h),C2=V(c2,b.h);for(const[u,v,w]of[[A,B0,D],[A,D,E0],[E0,D,F],[E0,F,Q],[Q,F,C2],[Q,C2,A2]])tri(gr,u,v,w,col)}
  if(house)tanks.push([b.c[0],b.h+.45,b.c[1]]);else if(b.kind!=3)for(let k=0;k<2;k++)tanks.push([b.c[0]+k*3,b.h+.5,b.c[1]])}
 b.lv()}
let dress0;const mk=(g,m)=>{const q=new T.BufferGeometry();for(const[n,a,s]of[['position',g.p,3],['normal',g.n,3],['uv',g.u,2],['color',g.c,3]])q.setAttribute(n,new T.Float32BufferAttribute(a,s));const o=new T.Mesh(q,m);o.castShadow=o.receiveShadow=true;S.add(o)};
dress0=()=>dress({blds,scatter,hi,rnd,hill,inPoly,near});mk(gw[0],wallM[0]);mk(gw[1],wallM[1]);mk(gr,roofM);mk(gt,tileM);
// ---------- instancing helper, chunked so off-screen parts are skipped ----------
const O=new T.Object3D();
const props=[];// small things that are skipped when far away
function scatter(geo,mat,list,{cast=true,far=0,cell=far?90:260}={}){cell=far?140:420;const ch=new Map();for(const a of list){const k=Math.floor(a.x/cell)+','+Math.floor(a.z/cell);ch.has(k)||ch.set(k,[]);ch.get(k).push(a)}
 for(const L of ch.values()){const m=new T.InstancedMesh(geo,mat,L.length);L.forEach((a,i)=>{O.position.set(a.x,a.y||0,a.z);O.rotation.set(0,a.r||0,0);O.scale.set(a.s||1,a.sy||a.s||1,a.s||1);O.updateMatrix();m.setMatrixAt(i,O.matrix);if(a.c)m.setColorAt(i,a.c)});m.computeBoundingSphere();m.boundingSphere.radius+=75;m.castShadow=cast;m.receiveShadow=true;S.add(m);if(far)props.push([m,L.reduce((s,a)=>s+a.x,0)/L.length,L.reduce((s,a)=>s+a.z,0)/L.length,far*(hi?1.45:1)+45])}}
const std=(c,o={})=>{const m=new T.MeshStandardMaterial({color:c,roughness:.9,...o}),k=kindOf(c);return k&&!o.map&&!o.transparent&&!o.vertexColors&&!o.wireframe&&!o.emissive&&o.roughness==null?smart(m,k):m},box=(w,h,d,x=0,y=0,z=0)=>new T.BoxGeometry(w,h,d).translate(x,y,z);
scatter(new T.CylinderGeometry(.33,.33,1.3,10).rotateZ(Math.PI/2).translate(0,.45,0),std(0xf4f4f2),tanks.map(t=>({x:t[0],y:t[1],z:t[2]})));
scatter(box(1.5,.08,1.1).rotateX(.7).translate(0,.1,.9),std(0x22344c,{roughness:.3}),tanks.map(t=>({x:t[0],y:t[1],z:t[2]})),{cast:false});

await tick(.5);
// ---------- land, trees ----------
const[lx,lz,hx,hz]=M.landBox,img=new Image();
await new Promise((a,b)=>{img.onload=a;img.onerror=b;img.src=M.land});
const lc=document.createElement('canvas');lc.width=img.width;lc.height=img.height;const lg=lc.getContext('2d',{willReadFrequently:true});lg.drawImage(img,0,0);const ld=lg.getImageData(0,0,img.width,img.height).data;
for(let j=0;j<img.height;j++)for(let i=0;i<img.width;i++){const x=lx+(i+.5)/img.width*(hx-lx),z=lz+(j+.5)/img.height*(hz-lz),k=(j*img.width+i)*4;for(const[q,p,only]of areas.LAND)if((only===undefined||only.includes(Math.round(ld[k]/16)))&&inPoly(x,z,p))ld[k]=q*16}
const land=(x,z)=>{const i=Math.floor((x-lx)/(hx-lx)*img.width),j=Math.floor((z-lz)/(hz-lz)*img.height);return i<0||j<0||i>=img.width||j>=img.height?0:Math.round(ld[(j*img.width+i)*4]/16)};
const slopes=g=>{const p=g.attributes.position,n=g.attributes.normal,v=new T.Vector3();for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);v.set(hill(x-7,z)-hill(x+7,z),14,hill(x,z-7)-hill(x,z+7)).normalize();n.setXYZ(i,v.x,v.y,v.z)}return g};
// a sheet of ground over given x and z grid lines, coloured from a canvas that covers box
function sheet(xs,zs,box,y,skip){const P=[],N=[],V=[],I=[];zs.forEach(z=>xs.forEach(x=>{P.push(x,y,z);N.push(0,1,0);V.push((x-box[0])/(box[2]-box[0]),1-(z-box[1])/(box[3]-box[1]))}));const w=xs.length;for(let j=0;j<zs.length-1;j++)for(let i=0;i<w-1;i++){if(skip?.(xs[i],zs[j],xs[i+1],zs[j+1]))continue;const a=j*w+i;I.push(a,a+w,a+1,a+1,a+w,a+w+1)}const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setAttribute('normal',new T.Float32BufferAttribute(N,3));q.setAttribute('uv',new T.Float32BufferAttribute(V,2));q.setIndex(I);return slopes(q)}
const PT=campus.patch,range=(a,b,s)=>Array.from({length:Math.round((b-a)/s)+1},(_,i)=>a+i*s);
{const pal=[[168,142,96],[168,154,126],[84,86,52],[196,156,88],[142,128,82],[96,118,58],[62,112,64],[176,164,142],[190,172,138],[92,100,60],[150,112,74],[202,164,96],[158,84,74],[160,148,116]],id=lg.createImageData(img.width,img.height);
 const vn=(()=>{const t=Array.from({length:4096},rnd);return(x,y)=>{const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j,h=(p,q)=>t[((q&63)<<6)+(p&63)],u=a*a*(3-2*a),v=b*b*(3-2*b);return lerp(lerp(h(i,j),h(i+1,j),u),lerp(h(i,j+1),h(i+1,j+1),u),v)}})();
 const cts=[SP.court,SP.courts,PL.plaza3.p,...PL.fields.map(f=>f[1])].map(p=>[0,1].map(k=>p.reduce((a,q)=>a+q[k],0)/4));
 for(let i=0;i<ld.length;i+=4){const px=i/4%img.width,py=i/4/img.width|0;let q=Math.round(ld[i]/16);if((q==6||q==12)&&cts.some(c=>Math.hypot(lx+(px+.5)/img.width*(hx-lx)-c[0],lz+(py+.5)/img.height*(hz-lz)-c[1])<62))q=8;const c=pal[q],big=vn(px/23,py/23)*.6+vn(px/7,py/7)*.4;let k=(.94+rnd()*.12)*(.82+.36*big);k*=q==11?.93+.14*Math.sin((px*.35+py)*.9):q==3||q==10?.95+.09*Math.sin((px+py*.4)*.8):1;const dry=[176,156,112],m=[1,4,5,9,13].includes(q)?clamp((vn(px/11+9,py/11)-.45)*1.4,0,.5):0;id.data.set([lerp(c[0],dry[0],m)*k,lerp(c[1],dry[1],m)*k,lerp(c[2],dry[2],m)*k,255],i)}
 lg.putImageData(id,0,0);const px=(x,z)=>[(x-lx)/(hx-lx)*img.width,(z-lz)/(hz-lz)*img.height];
 for(const b of blds)if(b.kind==1){const[u,v]=px(...b.c),gr=lg.createRadialGradient(u,v,5,u,v,14);gr.addColorStop(0,`rgba(${84+rnd()*22|0},${106+rnd()*22|0},${50+rnd()*12|0},.75)`);gr.addColorStop(1,'rgba(96,110,60,0)');lg.fillStyle=gr;lg.fillRect(u-15,v-15,30,30)}
 // worn verges beside the roads
 lg.lineCap=lg.lineJoin='round';lg.strokeStyle='rgba(176,158,128,.35)';for(const r of[...M.roads,...tracks]){lg.lineWidth=(r.w+6)/1.2753;lg.beginPath();r.p.forEach((a,i)=>i?lg.lineTo(...px(...a)):lg.moveTo(...px(...a)));lg.stroke()}
 const c2=document.createElement('canvas'),cw=hi?4096:2048;c2.width=cw;c2.height=cw*789/1527|0;const g=c2.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(lc,0,0,c2.width,c2.height);
{const k=c2.width/lc.width,q=campus.LANESOIL.map(a=>px(...a).map(v=>v*k));g.lineCap=g.lineJoin='round';g.filter='blur(5px)';{const F=M.places.fence.map(a=>px(...a).map(v=>v*k)),pt=document.createElement('canvas');pt.width=pt.height=256;const h=pt.getContext('2d');for(let i=0;i<260;i++){h.fillStyle=rnd()<.62?`rgba(${62+rnd()*26|0},${86+rnd()*24|0},${40+rnd()*14|0},.34)`:`rgba(${92+rnd()*22|0},${74+rnd()*16|0},${54+rnd()*12|0},.34)`;h.beginPath();h.arc(rnd()*256,rnd()*256,5+rnd()*22,0,7);h.fill()}g.fillStyle=g.createPattern(pt,'repeat');g.beginPath();F.forEach((a,i)=>i?g.lineTo(...a):g.moveTo(...a));g.fill();for(const L of campus.WEEDS){g.strokeStyle='rgba(70,92,44,.7)';g.lineWidth=7/1.2753*k;g.beginPath();L.forEach((a,i)=>i?g.lineTo(...px(...a).map(v=>v*k)):g.moveTo(...px(...a).map(v=>v*k)));g.stroke()}}g.filter='blur(3px)';for(const[w,a]of[[21,.35],[17,.5],[13,.6]]){g.strokeStyle=`rgba(98,76,58,${a})`;g.lineWidth=w/1.2753*k;g.beginPath();q.forEach((a,i)=>i?g.lineTo(...a):g.moveTo(...a));g.stroke()}g.filter='none'}
 const t=new T.CanvasTexture(c2);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const ig=[-1008,-448,936,552];
 const m=new T.Mesh(sheet(range(ig[0],ig[2],8),range(ig[1],ig[3],8),[lx,lz,hx,hz],0,(a,b,c,d)=>a>=PT.x0&&c<=PT.x1&&b>=PT.z0&&d<=PT.z1),groundMat(t,TX));m.receiveShadow=true;S.add(m);
 {const g=sheet(range(PT.x0,PT.x1,1),range(PT.z0,PT.z1,1),[lx,lz,hx,hz],0),p=g.attributes.position,n=g.attributes.normal,v=new T.Vector3();for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);v.set(hill(x-1,z)-hill(x+1,z),2,hill(x,z-1)-hill(x,z+1)).normalize();n.setXYZ(i,v.x,v.y,v.z);p.setY(i,campus.sink(x,z))}const o=new T.Mesh(g,m.material);o.receiveShadow=true;o.frustumCulled=false;S.add(o)}
 // country around the towns, with the real relief
 const B=[-3600,-3000,3600,3000],W=hi?896:512,HH=W*6000/7200|0,oc=document.createElement('canvas');oc.width=W;oc.height=HH;const og=oc.getContext('2d'),oi=og.createImageData(W,HH),F=[[190,152,90],[200,164,100],[92,116,60],[72,100,54],[118,84,62],[176,146,98],[104,126,66]],hs=(i,j)=>{const s=Math.sin(i*127.1+j*311.7)*43758.5;return s-Math.floor(s)};
 for(let j=0;j<HH;j++)for(let i=0;i<W;i++){const x=lerp(B[0],B[2],i/W),z=lerp(B[1],B[3],j/HH),H=hill(x,z),big=vn(x/160+50,z/160+50)*.6+vn(x/40,z/40)*.4,k=(.94+rnd()*.12)*(.82+.36*big);let c;
  const rocky=(z<-360&&x>-1050&&H>-6)||(x>1330&&H>12);if(rocky){c=[160,146,114];if(vn(x/9,z/9)>.62)c=[96,98,64]}
  else if(x>930&&x<1330){const road=-5+(x-940)*-.09;c=z<road+20?[152,114,76]:[202,162,94]}
  else{const u=x*.92+z*.4,v=z*.92-x*.4,q=Math.floor(v/190);c=F[Math.floor(hs(Math.floor((u+hs(q,3)*300)/(300+hs(q,1)*260)),q)*7)]}
  oi.data.set([c[0]*k,c[1]*k,c[2]*k,255],(j*W+i)*4)}
 og.putImageData(oi,0,0);const ot=new T.CanvasTexture(oc);ot.colorSpace=T.SRGBColorSpace;ot.anisotropy=8;
 const X=[-6500,-4600,-3400,-2700,-2250,...range(-1960,1880,hi?24:40),2200,2600,3300,4600,6500],Z=[-6500,-4600,-3200,-2200,-1500,-1100,...range(-904,1064,hi?24:41),1350,1800,2600,4000,6500];
 const om=new T.Mesh(sheet(X,Z,B,-.35,(a,b,c,d)=>a>ig[0]+4&&c<ig[2]-4&&b>ig[1]+4&&d<ig[3]-4),groundMat(ot,TX));om.receiveShadow=true;S.add(om)}
const merge=(...gs)=>{const P=[],N=[],K=[],Q=[];for(const[g0,c]of gs){const g=g0.index?g0.toNonIndexed():g0,q=C(c),kd=kindOf(c);P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array);for(let i=0;i<g.attributes.position.count;i++){K.push(q.r,q.g,q.b);Q.push(kd)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setAttribute('mt',new T.Float32BufferAttribute(Q,1));return g};
const blob=(r,x,y,z,sy=1)=>{const g=new T.IcosahedronGeometry(r,r>1.8?1:0);g.scale(1,sy,1).translate(x,y,z);return g};
const groundish=c=>pavedMat(c,TX,'tar',{polygonOffset:false,side:T.FrontSide});
const vc=smart(std(0xffffff,{vertexColors:true})),vcf=std(0xffffff,{vertexColors:true,flatShading:true});
await tick(.58);const F=new Forest(S,R,hi);await F.init();await tick(.64);
const rockG=(()=>{const q=new T.IcosahedronGeometry(.8,1),p=q.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=.82+.2*Math.sin(x*4.1+1)*Math.sin(z*3.7)+.12*Math.sin(y*9+x*7);p.setXYZ(i,x*k*1.25,y*k*.62,z*k)}q.computeVertexNormals();return q})();
{// planted where the satellite view shows tree cover
 const rocks=[],tint=()=>{const v=.78+rnd()*.4;return new T.Color(v*(.94+rnd()*.16),v,v*(.9+rnd()*.12))},all=touch?.62:1;
 const put1=(k,x,z,s,r,c)=>{if(!free(x,z,r))return;if(k=='rock')rocks.push({x,z,s:s*(.4+rnd()*rnd()*1.7),r:rnd()*6,c:tint()});else F.plant(k,x,z,s*(.8+rnd()*.45),rnd()*6,c||tint())};
 for(let i=0,N=52000*all;i<N;i++){const x=lerp(lx,hx,rnd()),z=lerp(lz,hz,rnd()),k=land(x,z),q=rnd();
  if(k==2){if(q<.8)put1(q<.72?'pine':'oak',x,z,.95,2.4)}else if(k==9){q<.62?put1('oak',x,z,.9,2):q<.75?put1('pine',x,z,.95,2):q<.88&&put1('cyp',x,z,1,1.4)}
  else if(k==13){q<.44?put1('bush',x,z,1.05,1.5):q<.8&&put1('rock',x,z,1,1.5)}else if(k==4){q<.09?put1('olive',x,z,1,2):q<.24?put1('bush',x,z,.9,1.5):q<.28&&put1('rock',x,z,.7,1.5)}
  else if(k==1&&q<.07)put1(q<.02?'cyp':q<.045?'olive':'bush',x,z,.8,1.5)}
 for(let i=0,N=42000*all;i<N;i++){const x=lerp(lx,hx,rnd()),z=lerp(lz,hz,rnd());if(land(x,z)==9){const q=rnd();put1(q<.6?'oak':q<.8?'lime':q<.83?'jac':'pine',x,z,1,2)}}
 const off=([x,z])=>{for(let k=0;k<4;k++){const q=near(x,z);if(!q||q.e>1.5)break;const l=q.d||1,m=q.r.w/2+1.7;x=q.px+(x-q.px)/l*m;z=q.pz+(z-q.pz)/l*m}return[x,z]};const zfree=p=>!zones.some(q=>inPoly(...p,q));
 for(const p of M.places.jac.filter(zfree)){const[x,z]=off(p);F.plant('jac',x,z,1.1,rnd()*6,tint())}for(const p of M.places.lime.filter(zfree)){const[x,z]=off(p);F.plant('lime',x,z,1.05,rnd()*6,tint())}
 for(let i=0,N=9000*all;i<N;i++){const x=lerp(-1050,1890,rnd()),z=lerp(-900,-440,rnd());if(hill(x,z)<-4&&x<-300||near(x,z)?.e<2.5||areas.zones.some(p=>inPoly(x,z,p))||inPoly(x,z,areas.FARM)&&rnd()<.9)continue;const q=rnd();q<.62?F.plant('bush',x,z,.9+rnd()*1,rnd()*6,tint()):q<.68?F.plant('olive',x,z,.8+rnd()*.4,rnd()*6,tint()):rocks.push({x,z,s:.5+rnd()*rnd()*2.2,r:rnd()*6,c:tint()})}
 for(let i=0,N=2600*all;i<N;i++){const x=lerp(1340,1890,rnd()),z=lerp(-440,1060,rnd());if(near(x,z)?.e<2.5)continue;rnd()<.7?F.plant('bush',x,z,1+rnd(),rnd()*6,tint()):F.plant('olive',x,z,.9+rnd()*.3,rnd()*6,tint())}
 for(const b of blds)if(b.kind==1)for(let i=0,n=0;i<16&&n<6;i++){const a=rnd()*TAU,d=9+rnd()*6,q=rnd(),X=b.c[0]+Math.cos(a)*d,Z=b.c[1]+Math.sin(a)*d;if(!free(X,Z,1.1))continue;n++;q<.24?put1('oak',X,Z,.68,1):q<.42?put1('lime',X,Z,.68,1):q<.48?put1('jac',X,Z,.75,1):q<.6?put1('olive',X,Z,.85,1):q<.7?put1('cyp',X,Z,.75,1):q<.73?put1('oak',X,Z,.6,1):put1('bush',X,Z,1.05,1)}
 scatter(rockG,groundish(0xb4ab98),rocks,{cast:false,far:hi?230:200})}
{// stone garden walls along the residential streets
 const st=masonry(),L=[],ends=M.roads.flatMap(r=>[r.p[0],r.p.at(-1)].filter(e=>!segs.some(k=>k.r!==r&&segD(...e,k.a,k.b).d<k.r.w/2+3)));for(const r of M.roads){if(r.w!=6||!r.n)continue;const p=fine(r.p,3);for(let i=1;i<p.length;i++){const[a,b]=[p[i-1],p[i]],h=Math.atan2(b[0]-a[0],b[1]-a[1]),l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<1)continue;for(const s of[-1,1]){const d=r.w/2+2.15,x=(a[0]+b[0])/2+Math.cos(h)*s*d,z=(a[1]+b[1])/2-Math.sin(h)*s*d,q=near(x,z);if(ends.some(e=>Math.hypot(e[0]-x,e[1]-z)<24)||!q||q.r!==r&&q.e<2.6||q.e<1.8||segs.some(k=>k.r!==r&&segD(x,z,k.a,k.b).d<k.r.w/2+4))continue;if(!blds.some(k=>k.kind==1&&Math.hypot(k.c[0]-x,k.c[1]-z)<15))continue;if((bCells.get(key(x,z))||[]).some(k=>inPoly(x,z,k.p))||(i+(s>0?2:0))%6==0)continue;if(campus.trail.own(x,z))continue;L.push({x,z,r:h,l})}}}
 const by=[box(.26,1.9,1,0,-.05,0),box(.34,.07,1,0,.93,0)];const q=by[0],uv=q.attributes.uv,po=q.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(po.getZ(i)+po.getX(i))*1.1,po.getY(i)*.62);
 for(const[ge,ma]of[[q,new T.MeshStandardMaterial({...st,roughness:.95})],[by[1],std(0xd8d0c0)]]){const m=new T.InstancedMesh(ge,ma,L.length);L.forEach((w,i)=>{O.position.set(w.x,0,w.z);O.rotation.set(0,w.r,0);O.scale.set(1,1,w.l+.12);O.updateMatrix();m.setMatrixAt(i,O.matrix)});m.frustumCulled=false;m.castShadow=m.receiveShadow=true;S.add(m)}
 for(const w of L){const c=Math.cos(w.r),n=Math.sin(w.r),k=addB(4,[[-.15,-w.l/2],[.15,-w.l/2],[.15,w.l/2],[-.15,w.l/2]].map(([u,v])=>[w.x+u*c+v*n,w.z-u*n+v*c]),{wall:1});k.h=1;blds.pop()}}

await tick(.68);
// ---------- street furniture, parked cars ----------
const along=(step,off,f,min=0)=>{for(const r of M.roads){if(r.w<min||r.quiet||r.own)continue;let acc=step/2;for(let i=1;i<r.p.length;i++){const[a,b]=[r.p[i-1],r.p[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),h=Math.atan2(b[0]-a[0],b[1]-a[1]);acc+=l;if(acc>=step){acc=0;const s=rnd()<.5?1:-1,d=r.w/2+off;f(b[0]+Math.cos(h)*s*d,b[1]-Math.sin(h)*s*d,h+(s>0?0:Math.PI),r)}}}};
glowMat=new T.MeshBasicMaterial({color:0x8f8f88});
along(38,1.3,()=>{});
const CM=carMats(hi),lampM=std(0xf4f6f8,{roughness:.1,metalness:.3,emissive:0xfff0cc,emissiveIntensity:.1}),tailM=std(0x7d0f0f,{roughness:.2,emissive:0xff1a10,emissiveIntensity:.12}),plateM=std(0xf0c020,{roughness:.6}),darkM=std(0x101112,{roughness:.7}),chunks=[];
const wheelM=wheelMat();plateM.map=(()=>{const c=document.createElement('canvas');c.width=256;c.height=56;const k=c.getContext('2d');k.fillStyle='#f4c51c';k.fillRect(0,0,256,56);k.fillStyle='#1c3f94';k.fillRect(0,0,24,56);k.strokeStyle='#17140c';k.lineWidth=4;k.strokeRect(2,2,252,52);k.fillStyle='#17140c';k.font='bold 42px Arial';k.textAlign='center';k.fillText('00·000·00',140,43);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})();plateM.color.set(0xffffff);
const carKit=(()=>{const c={};return(k,n)=>c[k+n]??=(()=>{{const q=photoCar(k,n>=48),z=()=>new T.BoxGeometry(.01,.01,.01).translate(0,.7,0);return{...q,wm:wheelM,lo:0,parts:k=='van'?[[z(),lampM],[z(),tailM],[z(),darkM],[q.plate,plateM]]:[[q.plate,plateM]]}}const s=SPEC[k],d=carDetails(s),w=[];for(const x of[-1,1])for(const z of s.ax)w.push([x*(s.W/2-.1),s.wr,z]);const wheel=carWheel(s.wr);return{s,w,wm:wheelM,lo:1,body:carGeometry(s,n),wheel,still:mergeG(w.map(p=>{const g=wheel.clone();if(p[0]<0)g.rotateY(Math.PI);return g.translate(...p)})),parts:[[mergeG(d.head),lampM],[mergeG(d.tail),tailM],[mergeG(d.dark),darkM],[mergeG(d.plate),plateM]]}})()})();
const simpleWheel=(r=>{const q=new T.CylinderGeometry(r,r,.2,14).rotateZ(Math.PI/2);return q})(1);
// parked cars, grouped so distant and off-screen ones are skipped
function fleet(list){const by=new Map();for(const a of list){a.k??=['hatch','hatch','sedan','suv'][rnd()*4|0];const k=a.k+Math.floor(a.x/200)+","+Math.floor(a.z/200);by.has(k)||by.set(k,[]);by.get(k).push(a)}
 for(const L of by.values()){const K=carKit(L[0].k,hi?44:34),ms=[];const add=(ge,ma,col,n=L.length,f)=>{const m=new T.InstancedMesh(ge,ma,n);for(let i=0;i<n;i++){const a=L[f?i>>2:i];O.position.set(a.x,(a.y||0)+.2,a.z);O.rotation.set(0,a.r,0);O.scale.setScalar(1);O.updateMatrix();if(f){const w=K.w[i&3],q=new T.Matrix4().makeTranslation(...w);if(!hi)q.scale(new T.Vector3(1,K.s.wr,K.s.wr));O.matrix.multiply(q)}m.setMatrixAt(i,O.matrix);(a.inst??=[]).push([m,i]);if(col)m.setColorAt(i,a.c)}m.computeBoundingSphere();m.boundingSphere.radius+=70;m.castShadow=ge===K.body;m.receiveShadow=true;S.add(m);ms.push(m)};
  add(K.body,CM,1);for(const[a,b]of K.parts)add(a,b);add(K.still,wheelM);const c=[L.reduce((a,q)=>a+q.x,0)/L.length,L.reduce((a,q)=>a+q.z,0)/L.length];chunks.push({c,ms})}}
const parked=[];{const cs=[0xf2f2f0,0xe8e8e6,0x9aa0a6,0x33383e,0x7c1f1f,0x24476f,0xc9c4b8];along(26,.75,(x,z,h,r)=>{if(r.w==10||rnd()<.45||Math.hypot(x+6,z+38)<60||[[-367,95],[81,391],[402,-197],[699,-201],[-379,-108],[-391,191]].some(e=>Math.hypot(x-e[0],z-e[1])<30)||['Entrance Road',''].includes(r.n)||circles.some(c=>Math.hypot(x-c[0],z-c[1])<c[2]+9))return;
  const o=segs.some(s=>s.r!==r&&segD(x,z,s.a,s.b).d<s.r.w/2+5);if(!o&&!mak.gap(x,z,1)&&!mak.gap(x+1,z,1))parked.push({x,z,r:h,c:C(cs[rnd()*7|0])})});fleet([...parked])}
{// bus stops where the map marks them
 const st=[[-329,-197],[-262,57],[-298,52],[-122,239],[-135,218],[25,243],[442,24]].map(([x,z])=>{const q=near(x,z,true),dx=x-q.px,dz=z-q.pz,l=Math.hypot(dx,dz)||1,d=q.r.w/2+2.4;return{x:q.px+dx/l*d,z:q.pz+dz/l*d,r:Math.atan2(-dx,-dz)}});
 scatter(merge([box(3.6,.12,1.6,0,2.5,0),0x2f8f5b],[box(3.6,2.2,.08,0,1.3,-.75),0xa9c7cf],[box(.08,2.5,1.5,-1.76,1.25,0),0x7d8890],[box(2.4,.1,.45,0,.55,-.4),0x8a6a45]),vc,st)}
const TXisl=hookGreen();function hookGreen(){const c=document.createElement('canvas');c.width=c.height=4;const k=c.getContext('2d');k.fillStyle='#5f7a38';k.fillRect(0,0,4,4);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return groundMat(t,TX)}
const arrowT=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const k=c.getContext('2d');k.fillStyle='#fff';k.beginPath();k.arc(128,128,126,0,TAU);k.fill();k.fillStyle='#0b56b3';k.beginPath();k.arc(128,128,116,0,TAU);k.fill();k.strokeStyle=k.fillStyle='#fff';k.lineWidth=20;for(let i=0;i<3;i++){k.save();k.translate(128,128);k.rotate(i*TAU/3);k.beginPath();k.arc(0,0,64,.25,1.55,false);k.stroke();k.translate(64*Math.cos(.2),64*Math.sin(.2));k.rotate(.2);k.beginPath();k.moveTo(-26,8);k.lineTo(26,8);k.lineTo(0,-30);k.fill();k.restore()}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})();
for(const[x,z,R0,r]of circles.slice(1)){const add=(q,m)=>{const o=new T.Mesh(q,m);o.castShadow=o.receiveShadow=true;S.add(o);return o};
 add(new T.CylinderGeometry(r,r+.1,1.3,40).translate(x,-.12,z),TXisl);add(new T.CylinderGeometry(r+.34,r+.4,1.16,40).translate(x,-.18,z),std(0xc9c5ba));
 if(x!=491){F.plant('olive',x,z,Math.min(1.25,r/4+.3),1,C(0xffffff));for(let i=0;i<r*1.7;i++){const a=rnd()*TAU,d=(.35+rnd()*.42)*r;F.plant('bush',x+Math.cos(a)*d,z+Math.sin(a)*d,.55,a,C(rnd()<.3?0xc8dca0:0xffffff))}
 for(let i=0;i<4;i++){const a=i*TAU/4+.6,X=x+Math.sin(a)*(r-.45),Z=z+Math.cos(a)*(r-.45);add(new T.CylinderGeometry(.04,.04,1.6,6).translate(X,1,Z),std(0x9aa0a4,{metalness:.5}));const p=add(new T.CircleGeometry(.42,24).rotateY(a).translate(X+Math.sin(a)*.05,1.75,Z+Math.cos(a)*.05),std(0xffffff,{map:arrowT}));p.castShadow=false}}
 const b=addB(4,Array.from({length:14},(_,i)=>[x+Math.cos(i/14*TAU)*(r+.1),z+Math.sin(i/14*TAU)*(r+.1)]),{wall:1});b.h=.9;blds.pop()}

// ---------- hand-modelled places, from photos ----------
for(const p of M.places.palms)if(free(p[0],p[1],.6))F.plant('palm',p[0],p[1],.85+rnd()*.3,rnd()*6,C(0xffffff));
{// parking lot in front of the yeshiva
 const L=M.places.lot;
 const cs=[0xf2f2f0,0xdadad6,0x9aa0a6,0x33383e,0x24476f,0x8b1f1f],cars=[],th=M.places.yeshiva[2];for(const[x,z,h]of areas.LOTCARS){if(campus.CARS.some(q=>Math.hypot(q.x-x,q.z-z)<2.6))continue;const c={x,z,r:h,c:C(cs[rnd()*6|0])};cars.push(c);parked.push(c)}for(const q of campus.CARS){const c={...q,c:C(q.c)};cars.push(c);parked.push(c)}
 fleet(cars)}
// keep a building upright on sloping ground
const level=G0=>{G0.updateMatrixWorld(true);const y0=hill(G0.position.x,G0.position.z),v=new T.Vector3();G0.traverse(o=>{if(!o.isMesh||o.rotation.x)return;const p=o.geometry.attributes.position;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);p.setY(i,p.getY(i)+y0-hill(v.x,v.z))}p.needsUpdate=true})};
const plaster=pavedMat(0xffffff,TX,'wall',{vertexColors:true,polygonOffset:false,side:T.FrontSide});
{// Yeshivat Shaalvim, laid out from the satellite picture: one arm to the north, one to the east, a cut-off corner to the south-west, and the entrance across the angle between them.
 // e runs along the front, n into the building
 const[ox,oz,th]=M.places.yeshiva,cs=Math.cos(th),sn=Math.sin(th),y0=hill(ox+25*cs+sn,oz-25*sn+cs)+.7,Y=new T.Group();Y.position.y=y0;S.add(Y);
 const W=0xf3f2ee,W2=0xe2e0da,TM=new T.Matrix4().makeRotationY(th).setPosition(ox,0,oz),bx=(e0,e1,n0,n1,y0,y1)=>box(e1-e0,y1-y0,n1-n0,(e0+e1)/2,(y0+y1)/2,(n0+n1)/2).applyMatrix4(TM),w=[],win=[],A=(g,m)=>{g=g.index?g.toNonIndexed():g;const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)-hill(p.getX(i),p.getZ(i)));const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;o.frustumCulled=false;Y.add(o);return o};
 const B=campus.BEIS,prism=(p,a,b)=>{const q=[],tr3=(...v)=>q.push(...v.flat()),c=[0,1].map(k=>p.reduce((s,v)=>s+v[k],0)/p.length);p.forEach((u,i)=>{const v=p[(i+1)%p.length],m=Math.max(1,Math.round(Math.hypot(v[0]-u[0],v[1]-u[1])/4));for(let k=0;k<m;k++){const s=[0,1].map(d=>lerp(u[d],v[d],k/m)),t=[0,1].map(d=>lerp(u[d],v[d],(k+1)/m)),nx=v[1]-u[1],nz=u[0]-v[0],mx=(s[0]+t[0])/2,mz=(s[1]+t[1])/2,l=Math.hypot(nx,nz),out=!inPoly(mx+nx/l*.1,mz+nz/l*.1,p),[P,Q]=out?[t,s]:[s,t];tr3([P[0],a,P[1]],[Q[0],a,Q[1]],[Q[0],b,Q[1]],[P[0],a,P[1]],[Q[0],b,Q[1]],[P[0],b,P[1]])}});for(const t of T.ShapeUtils.triangulateShape(p.map(v=>new T.Vector2(...v)),[])){let[a0,b0,c0]=t.map(i=>p[i]);if((b0[1]-a0[1])*(c0[0]-a0[0])-(b0[0]-a0[0])*(c0[1]-a0[1])<0)[b0,c0]=[c0,b0];tr3(...[a0,b0,c0].map(v=>[v[0],b,v[1]]))}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(q,3));g.computeVertexNormals();return g};
 const rim=(p,b,h,c=W)=>p.forEach((u,i)=>{const v=p[(i+1)%p.length],l=Math.hypot(v[0]-u[0],v[1]-u[1]);w.push([box(l+.24,h,.24).rotateY(Math.atan2(u[1]-v[1],v[0]-u[0])).translate((u[0]+v[0])/2,b+h/2,(u[1]+v[1])/2),c])});
 const fw=(W0,H0,a,x,y,z)=>{win.push(box(W0,H0,.17).rotateY(a).translate(x,y,z));for(const[sx,sy,u,v,c]of[[W0+.12,.07,0,H0/2,0x5a4636],[W0+.12,.07,0,-H0/2,0x5a4636],[.07,H0,W0/2,0,0x5a4636],[.07,H0,-W0/2,0,0x5a4636],[.07,H0,0,0,0x5a4636],[W0+.3,.09,0,-H0/2-.1,0xd6d2c8]])w.push([box(sx,sy,c==0xd6d2c8?.42:.26,u,v,0).rotateY(a).translate(x,y,z),c])};
 w.push([prism(B.body,-8,10),W]);for(const[p,h,c,r]of B.flat){if(h>9)p.forEach((u,i)=>{const v=p[(i+1)%p.length],l=Math.hypot(v[0]-u[0],v[1]-u[1]),dx=(v[0]-u[0])/l,dz=(v[1]-u[1])/l;if(l<5)return;const c=Math.floor((l-1)/3.1);for(let k=0;k<c;k++){const s=(l-c*3.1)/2+k*3.1+1.55,x=u[0]+dx*s,z=u[1]+dz*s,o=inPoly(x+dz*.4,z-dx*.4,p)?-1:1;if(inPoly(x+dz*.8*o,z-dx*.8*o,B.body)||B.flat.some(([q])=>q!==p&&inPoly(x+dz*.8*o,z-dx*.8*o,q)))continue;for(const y of[1,4.2,7])fw(1.9,1.5,Math.atan2(-dz,dx),x,y+.8,z)}});w.push([prism(p,-8,h),W]);w.push([prism(p,h,h+.03),c]);if(r)rim(p,h,r)}
 w.push([bx(16,34,8,18,-7,3.2),W2],[bx(16,34,6,18,3.2,7.2),W],[bx(16,34,5.9,6.3,7.2,8.7),W],[bx(33.6,34,6,12,7.2,8.7),W],[bx(16,16.4,6,10,7.2,8.7),W],
  [bx(16,19.6,4,8.5,-7,8.4),W],[bx(30,34.4,5.6,9,-7,9.4),W],[bx(24.6,30.6,9.4,13.8,7.2,10),W],[bx(24.4,30.8,9.2,14,10,10.2),0xc9c6bf],[bx(24,24.7,6.4,7,-7,3.2),W2],[bx(16.4,33.6,6.4,18,7.2,7.3),0xc9b9ac]);
 for(const e of[28.2,29.5])w.push([bx(e,e+.7,10.4,11.1,10,13.2),W]);
 const ac=(x,z,y,r)=>{w.push([box(.95,1.25,.5).rotateY(r).translate(x,y+.68,z),0xe9e9e6],[new T.CylinderGeometry(.36,.36,.04,12).rotateX(Math.PI/2).translate(0,.72,.27).rotateY(r).translate(x,y,z),0x55585a])};for(const q of B.ac)ac(...q);
 for(const e of[25.4,23.1,20.8]){win.push(bx(e,e+1.9,5.9,6.1,5.3,6.55));for(const[a,b,c,d]of[[e-.06,e+1.96,6.5,6.6],[e-.06,e+1.96,5.25,5.35],[e-.06,e+.05,5.25,6.6],[e+1.85,e+1.96,5.25,6.6],[e+.91,e+.99,5.3,6.55]])w.push([bx(a,b,5.84,5.95,c,d),0x6b4a34]);w.push([bx(e-.12,e+2.02,5.76,5.95,5.14,5.24),0xd8d4ca])}win.push(bx(31.3,33,5.53,5.7,7,7.9),bx(26.8,27.8,9.33,9.5,8.2,9));
 // rows of windows on every free wall
 const hid=(x,z,y)=>B.flat.some(([p,h])=>y<h+.6&&inPoly(x,z,p))||y<8.8&&inPoly(x,z,B.front);B.body.forEach((u,i)=>{const v=B.body[(i+1)%B.body.length],l=Math.hypot(v[0]-u[0],v[1]-u[1]),dx=(v[0]-u[0])/l,dz=(v[1]-u[1])/l;if(l<4)return;const c=Math.floor((l-1.4)/3.1);for(let k=0;k<c;k++)for(const y of[1,4.2,7.2]){const s=(l-c*3.1)/2+k*3.1+1.55,x=u[0]+dx*s,z=u[1]+dz*s,o=inPoly(x+dz*.6,z-dx*.6,B.body)?-1:1,X0=x+dz*.7*o,Z0=z-dx*.7*o;if(hid(X0,Z0,y+1))continue;fw(2.3,1.65,Math.atan2(-dz,dx),x,y+.85,z)}});
 A(merge(...w),plaster);A(merge(...win.map(q=>[q,0xffffff])),winM);
 // hipped tile roof
 const g=G();g.tile=1;const tile=C(0xe08a5c),up=(a,b,c)=>{a=new T.Vector3(...a);b=new T.Vector3(...b);c=new T.Vector3(...c);const y=new T.Vector3().subVectors(b,a).cross(new T.Vector3().subVectors(c,a)).y;y>0?tri(g,a,b,c,tile):tri(g,a,c,b,tile)};
 {const cap=[];for(const t of B.roof)up(...[...t].map(k=>{const v=B.pt[k];return[v[0],v[2]??10,v[1]]}));for(const[a,b]of B.ridge){const p=B.pt[a],q=B.pt[b],P=new T.Vector3(p[0],p[2]??10,p[1]),Q=new T.Vector3(q[0],q[2]??10,q[1]),d=Q.clone().sub(P),l=d.length(),n=Math.round(l/.42);for(let k=0;k<n;k++)cap.push([new T.CylinderGeometry(.15,.17,.45,8,1,false).applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize())).translate(...P.clone().addScaledVector(d,(k+.5)/n).toArray()),k%3?0xb45f3c:0xa65433])}A(merge(...cap),vc)}
 const rg=new T.BufferGeometry();for(const[n,a,s]of[['position',g.p,3],['normal',g.n,3],['uv',g.u,2],['color',g.c,3]])rg.setAttribute(n,new T.Float32BufferAttribute(a,s));A(rg,tileM);
 A(new T.SphereGeometry(.7,12,6,0,TAU,0,1).rotateX(1.1).translate(B.dish[0],11.1,B.dish[1]),std(0xf4f4f4,{side:T.DoubleSide}));
 const c=document.createElement('canvas');c.width=1024;c.height=200;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const paint=()=>{const k=c.getContext('2d');k.fillStyle='#f7f8f6';k.fillRect(0,0,1024,200);k.fillStyle='#2f9c94';k.beginPath();k.moveTo(0,0);k.lineTo(835,0);k.quadraticCurveTo(800,110,865,200);k.lineTo(0,200);k.fill();k.fillStyle='#fff';k.direction='rtl';k.textAlign='center';k.textBaseline='middle';k.font='700 112px Rubik,Arial,sans-serif';k.fillText('ישיבת שעלבים',415,106);k.strokeStyle='#4f8f8a';k.lineWidth=5;k.beginPath();k.arc(940,84,44,0,7);k.stroke();k.beginPath();for(const s of[-1,1]){k.moveTo(940,104);k.quadraticCurveTo(940+s*14,90,940+s*32,96);k.lineTo(940+s*32,70);k.quadraticCurveTo(940+s*14,64,940,78)}k.stroke();k.fillStyle='#4f8f8a';k.font='600 24px Rubik,Arial';k.fillText('שעלבים',940,156);t.needsUpdate=true};paint();document.fonts?.load('700 128px Rubik','ישיבת').then(paint).catch(()=>{});
 A(new T.PlaneGeometry(6.1,1.18,8,1).rotateY(Math.PI).translate(22.85,7.95,5.86).applyMatrix4(TM),new T.MeshStandardMaterial({map:t,emissiveMap:t,emissive:0xffffff,emissiveIntensity:.12}));
 for(const[k,x,z,s]of B.trees)F.plant(k,x,z,s,rnd()*6,C(0xffffff));
 }
const frame=p=>{const a=new T.Vector2(p[1][0]-p[0][0],p[1][1]-p[0][1]),b=new T.Vector2(p[2][0]-p[1][0],p[2][1]-p[1][1]),g=new T.Group();g.position.set((p[0][0]+p[2][0])/2,0,(p[0][1]+p[2][1])/2);const L=a.length()>b.length()?a:b;g.rotation.y=Math.atan2(-L.y,L.x);S.add(g);return[g,L.length(),Math.min(a.length(),b.length())]};
{// swimming pool under blue shades
 const[g,L,W]=frame(M.places.pool),A=(q,m)=>{const o=new T.Mesh(q,m);o.castShadow=o.receiveShadow=true;g.add(o)};
 A(box(L,2.2,W,0,-.88,0),std(0xd9d2c4));A(box(L*.72,.06,W*.5,-L*.08,.24,W*.1),std(0x2fa3dc,{roughness:.1}));A(merge(...[-.15,.02,.19,.32].map(k=>[box(L*.72,.02,.12,-L*.08,.285,W*k-W*.02),0xe8f6ff])),vc);
 A(merge([box(L,1.1,.12,0,.6,W/2),0x3a63b8],[box(L,1.1,.12,0,.6,-W/2),0x3a63b8],[box(.12,1.1,W,L/2,.6,0),0x3a63b8],[box(.12,1.1,W,-L/2,.6,0),0x3a63b8]),vc);
 A(merge(...Array.from({length:9},(_,i)=>[box(L*.075,.06,W*.42,-L*.44+i*L*.088,4+(i%2)*.25,-W*.27),i%2?0x2450c8:0x3767de]),...[-.44,-.09,.26].flatMap(k=>[[box(.12,4,.12,L*k,2,-W*.46),0xdddddd],[box(.12,4,.12,L*k,2,-W*.08),0xdddddd]])),vc)}
const flat=(P,y,c,st=6)=>{// a paved patch that follows the ground
 const xs=P.map(p=>p[0]),zs=P.map(p=>p[1]),s=new T.Shape(P.map(p=>new T.Vector2(p[0],-p[1])));let g=new T.ShapeGeometry(s).toNonIndexed(),a=[...g.attributes.position.array];
 for(let k=0;k<3;k++){const o=[];for(let i=0;i<a.length;i+=9){const v=[0,1,2].map(j=>[a[i+j*3],a[i+j*3+1]]),m=[0,1,2].map(j=>[(v[j][0]+v[(j+1)%3][0])/2,(v[j][1]+v[(j+1)%3][1])/2]);for(const t of[[v[0],m[0],m[2]],[m[0],v[1],m[1]],[m[2],m[1],v[2]],[m[0],m[1],m[2]]])for(const q of t)o.push(q[0],q[1],0)}a=o}
 g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.rotateX(-Math.PI/2).translate(0,y,0);g.computeVertexNormals();const m=new T.Mesh(g,pavedMat(c,TX,c==0xb98a7a?'pave':'tar',{polygonOffsetFactor:-1.5,polygonOffsetUnits:-6}));m.receiveShadow=true;m.renderOrder=1;S.add(m)};
flat(M.places.lot,.15,0x74716f);flat(M.places.lot2,.15,0x7a7775);flat(M.places.yard,.12,0xb5aa98);flat(M.places.plaza,.15,0xb98a7a);flat(campus.BEIS.yard,.155,0xb98a7a);flat(M.places.stones,.12,0xcfc6b4);
{// the two shuls at the end of HaHoshen
 const white=0xf5f3ee,Wn=0,cen=p=>[p.reduce((a,q)=>a+q[0],0)/p.length,p.reduce((a,q)=>a+q[1],0)/p.length];
 const shul=(P,h,top,rise)=>{const c=cen(P),Y=new T.Group();Y.position.set(c[0],0,c[1]);S.add(Y);const q=P.map(p=>new T.Vector2(p[0]-c[0],-(p[1]-c[1])));
  const A=(g,m)=>{const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;Y.add(o);return o};
  A(merge([new T.ExtrudeGeometry(new T.Shape(q),{depth:h+7,bevelEnabled:false}).rotateX(-Math.PI/2).translate(0,-7,0),white]),std(0xffffff,{vertexColors:true}));
  const win=[];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.floor(l/2.6),th=-Math.atan2(b[1]-a[1],b[0]-a[0]);for(let k=0;k<n;k++){const t=(k+.5)/n;win.push([box(.9,h*.5,.16).rotateY(th).translate(lerp(a[0],b[0],t)-c[0],h*.48,lerp(a[1],b[1],t)-c[1]),0xffffff])}}
  A(merge(...win),winM);if(rise){const p=[];for(let i=0;i<P.length;i++){const a=q[i],b=q[(i+1)%q.length];p.push(a.x,h,-a.y,b.x,h,-b.y,b.x*.35,h+rise,-b.y*.35,a.x,h,-a.y,b.x*.35,h+rise,-b.y*.35,a.x*.35,h+rise,-a.y*.35,a.x*.35,h+rise,-a.y*.35,b.x*.35,h+rise,-b.y*.35,0,h+rise,0)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.computeVertexNormals();A(g,std(top,{side:T.DoubleSide,flatShading:true}))}
  return[Y,A,c]};
 level(shul(M.places.shul1,7,0xd8d8da,2)[0]);
 const[Y,A,c]=shul(M.places.shul2,5.6,0,0);M.places.domes.forEach(([x,z],i)=>{A(new T.CylinderGeometry(6.4,7.2,1.8,6).rotateY(.3+i*.5).translate(x-c[0],6.4,z-c[1]),std(0xf3f1ec,{flatShading:true}));A(new T.ConeGeometry(8.2,3.4,6).rotateY(.3+i*.5).translate(x-c[0],9,z-c[1]),std(0xeceef0,{flatShading:true}));A(box(2.2,.5,2.2,x-c[0],10.2,z-c[1]),std(0x7fa3c4,{roughness:.2}))});level(Y)}
{// shade canopies, and the clipped hedge round the open field by the roundabout
 for(const[[x,z],c,r]of[[M.places.blue,0x27b4ee,8],[M.places.teal,0x5cb8b4,5]]){const G1=new T.Group();G1.position.set(x,0,z);S.add(G1);const o=new T.Mesh(new T.ConeGeometry(r,1.8,5,1,true).translate(0,4.6,0),std(c,{side:T.DoubleSide,flatShading:true}));o.castShadow=true;G1.add(o);for(let i=0;i<5;i++){const a=i/5*TAU,p=new T.Mesh(new T.CylinderGeometry(.08,.08,4,5),std(0xdddddd));p.position.set(Math.sin(a)*r*.95,2,Math.cos(a)*r*.95);G1.add(p)}}
 const P=M.places.hedge,h=[];P.forEach((a,i)=>{const b=P[(i+1)%4],n=Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/1.7);for(let k=0;k<n;k++){const x=lerp(a[0],b[0],k/n)+rnd()*.8,z=lerp(a[1],b[1],k/n)+rnd()*.8;if(near(x,z)?.e<1.5)continue;h.push({x,z,s:1.9+rnd()*.7,r:rnd()*6,c:C(0xb8d090)})}});h.forEach(q=>F.plant('bush',q.x,q.z,q.s*.55,q.r,q.c.lerp(C(0xffffff),.25)))}
{// the big depot with solar panels
 const[g,L,W]=frame(M.places.depot),A=(q,m)=>{const o=new T.Mesh(q,m);o.castShadow=o.receiveShadow=true;g.add(o)};A(merge([box(L,12,W,0,3,0),0xe9edf2],[box(L+.1,1.4,W+.1,0,1.4,0),0x5f86b8],[box(L-1,.1,W-1,0,9.05,0),0xd9dce0]),vc);A(merge([box(L,.5,1.6,0,9.2,0),0xeef0f2],...[-.25,.25].flatMap(k=>Array.from({length:Math.round(L/3.1)},(_,i)=>[box(2.1,.1,W*.4,-L/2+1.5+i*3.1,9.5,W*k),0x27364f]))),std(0xffffff,{vertexColors:true,roughness:.3}));level(g)}
{// growing tunnels
 const[g,L,W]=frame(M.places.tunnel);for(const s of[-1,1]){const o=new T.Mesh(new T.CylinderGeometry(W/4,W/4,L,14,8,false,0,Math.PI).rotateZ(Math.PI/2).rotateX(0).scale(1,1.15,1),std(0x5d6163,{side:T.DoubleSide,roughness:.6}));o.position.set(0,0,s*W/4);o.castShadow=true;g.add(o)}}

const steps=[];areas.build({S,hi,TX,near,F,rnd,C,addB,blds,std,box,merge,vc,scatter,ribbon,flat,fleet,parked,props,level,furnish,plaster,fine,onStep:f=>steps.push(f)});lane.build({S,hi,TX,near,F,rnd,C,addB,blds,std,box,merge,vc,scatter,fleet,parked,props,level,furnish,extra:[plaza.build,mak.build,west.build,nof.build]});{const[x,z,,r]=lane.C0,b=addB(4,Array.from({length:14},(_,i)=>[x+Math.cos(i/14*TAU)*(r+.1),z+Math.sin(i/14*TAU)*(r+.1)]),{wall:1});b.h=.9;blds.pop()}
await tick(.73);
// ---------- courts and food trucks ----------
{// a court surface that follows the ground, painted with proper markings and fenced
 const mid=p=>[0,1].map(k=>p.reduce((a,q)=>a+q[k],0)/p.length),lerp2=(p,u,v)=>[0,1].map(k=>lerp(lerp(p[0][k],p[1][k],u),lerp(p[3][k],p[2][k],u),v)),len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 const patch=(p,map,y,ro)=>{const n=14,P=[],V=[],I=[];for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const q=lerp2(p,i/n,j/n);P.push(q[0],y,q[1]);V.push(i/n,1-j/n);if(i&&j){const a=j*(n+1)+i;I.push(a-n-2,a-1,a-n-1,a-n-1,a-1,a)}}const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setAttribute('uv',new T.Float32BufferAttribute(V,2));q.setAttribute('normal',new T.Float32BufferAttribute(P.length,3));q.setIndex(I);slopes(q);const m=new T.Mesh(q,std(0xffffff,{map,side:T.DoubleSide,roughness:.85,polygonOffset:true,polygonOffsetFactor:-ro,polygonOffsetUnits:-6*ro}));m.receiveShadow=true;m.renderOrder=ro;S.add(m)};
 // w and h are the slab in metres; the court runs the long way
 const paint=(w,h,base,inner)=>{const s=24,c=document.createElement('canvas');c.width=w*s;c.height=h*s;const k=c.getContext('2d');k.fillStyle=base;k.fillRect(0,0,c.width,c.height);const L=Math.min(28,Math.max(w,h)-3),B=Math.min(15,Math.min(w,h)-1.6);k.translate(c.width/2,c.height/2);if(h>w)k.rotate(Math.PI/2);k.scale(s,s);k.fillStyle=inner;k.fillRect(-L/2,-B/2,L,B);k.strokeStyle='#f2f2ea';k.lineWidth=.09;k.strokeRect(-L/2,-B/2,L,B);k.beginPath();k.moveTo(0,-B/2);k.lineTo(0,B/2);k.stroke();k.beginPath();k.arc(0,0,1.8,0,TAU);k.stroke();
  for(const e of[-1,1]){const x=e*L/2,R3=Math.min(6.75,B/2-.35);k.fillStyle='rgba(190,70,50,.75)';k.fillRect(Math.min(x,x-e*5.8),-2.45,5.8,4.9);k.strokeRect(Math.min(x,x-e*5.8),-2.45,5.8,4.9);k.beginPath();k.arc(x-e*5.8,0,1.8,0,TAU);k.stroke();k.beginPath();k.moveTo(x,-R3);k.lineTo(x-e*1.6,-R3);k.arc(x-e*1.6,0,R3,-Math.PI/2,Math.PI/2,e>0);k.lineTo(x,R3);k.stroke()}
  k.setTransform(1,0,0,1,0,0);for(let i=0;i<w*h*3;i++){const v=rnd()<.5?0:255;k.fillStyle=`rgba(${v},${v},${v},.045)`;k.fillRect(rnd()*c.width,rnd()*c.height,2+rnd()*22,2+rnd()*22)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return[t,L]};
 const boardT=(()=>{const c=document.createElement('canvas');c.width=180;c.height=105;const k=c.getContext('2d');k.fillStyle='#f7f7f4';k.fillRect(0,0,180,105);k.strokeStyle='#c4281c';k.lineWidth=7;k.strokeRect(4,4,172,97);k.strokeRect(60,42,60,45);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})();
 const hoops=(p,L,yy=0)=>{const c=mid(p),lx=len(p[0],p[1])>len(p[1],p[2]),a=lx?mid([p[0],p[3]]):mid([p[0],p[1]]),b=lx?mid([p[1],p[2]]):mid([p[3],p[2]]),l=len(a,b),u=[(b[0]-a[0])/l,(b[1]-a[1])/l];for(const e of[-1,1]){const G1=new T.Group();G1.position.set(c[0]+u[0]*e*L/2,yy,c[1]+u[1]*e*L/2);G1.rotation.y=Math.atan2(-u[0]*e,-u[1]*e);S.add(G1);const A=(q,m)=>{const o=new T.Mesh(q,m);o.castShadow=true;G1.add(o);return o},st2=std(0x2c4a7c,{metalness:.4,roughness:.5});
   A(new T.CylinderGeometry(.09,.11,3.6,10).translate(0,1.8,-.75),st2);A(box(.1,.1,1.75,0,3.35,.1),st2);A(box(1.8,1.05,.05,0,3.42,1),std(0xffffff,{map:boardT}));A(new T.TorusGeometry(.23,.02,8,22).rotateX(Math.PI/2).translate(0,3.05,1.3),std(0xe2571c));A(new T.CylinderGeometry(.23,.13,.42,12,3,true).translate(0,2.83,1.3),std(0xffffff,{wireframe:true}));
   const X=G1.position.x-u[0]*e*-.75,Z=G1.position.z-u[1]*e*-.75,k=addB(4,[[-.2,-.2],[.2,-.2],[.2,.2],[-.2,.2]].map(q=>[X+q[0],Z+q[1]]),{wall:1});k.h=3.5;blds.pop()}};
 const meshT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const k=c.getContext('2d');k.strokeStyle='rgba(190,200,196,.95)';k.lineWidth=2.4;for(const s of[0,32,64]){k.beginPath();k.moveTo(s-32,0);k.lineTo(s+32,64);k.moveTo(s+32,0);k.lineTo(s-32,64);k.stroke()}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;return t})();
 const fence=(p,h,gate)=>{const posts=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length],l=len(a,b),n=Math.round(l/3),P=[],V=[],I=[];for(let k=0;k<=n;k++){const x=lerp(a[0],b[0],k/n),z=lerp(a[1],b[1],k/n);posts.push({x,z});P.push(x,.1,z,x,h,z);V.push(k*3/.45,0,k*3/.45,h/.45);if(k&&!(i==gate&&k==(n>>1))){const q=k*2;I.push(q-2,q,q-1,q-1,q,q+1);const x0=lerp(a[0],b[0],(k-1)/n),z0=lerp(a[1],b[1],(k-1)/n),nx=(b[1]-a[1])/l*.08,nz=-(b[0]-a[0])/l*.08,w=addB(4,[[x0+nx,z0+nz],[x+nx,z+nz],[x-nx,z-nz],[x0-nx,z0-nz]],{wall:1});w.h=h;blds.pop()}}const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setAttribute('uv',new T.Float32BufferAttribute(V,2));q.setIndex(I);q.computeVertexNormals();S.add(new T.Mesh(q,std(0xb9c4bf,{map:meshT,transparent:true,alphaTest:.12,side:T.DoubleSide,depthWrite:false})))});scatter(new T.CylinderGeometry(.045,.045,h,6).translate(0,h/2,0),std(0x7f8c88,{metalness:.5}),posts)};
 buildTown({S,TX,hi,near,scatter,ribbon,flat,patch,hoops,F,rnd,free,inPoly,wall:(p,h)=>{const[a,b]=p,l=len(a,b)||1,nx=(b[1]-a[1])/l*.1,nz=-(b[0]-a[0])/l*.1;addB(4,[[a[0]+nx,a[1]+nz],[b[0]+nx,b[1]+nz],[b[0]-nx,b[1]-nz],[a[0]-nx,a[1]-nz]],{wall:1}).h=h;blds.pop()}});
 await tick(.76);campus.build({S,TX,hi,near,F,addB,blds,winM,glowMat,put,props});campus.place();
 {const p=SP.court,[t,L]=paint(len(p[0],p[1]),len(p[1],p[2]),'#3f6b52','#4d7d62');patch(p,t,.14,2);hoops(p,L);fence(p,3.6,1)}
 {const p=SP.courts,c=document.createElement('canvas');c.width=c.height=8;const k=c.getContext('2d');k.fillStyle='#b8585a';k.fillRect(0,0,8,8);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;patch(p,t,.12,1);for(const q of SP.inner){const[t2,L]=paint(len(q[0],q[1]),len(q[1],q[2]),'#b8585a','#7d9a93');patch(q,t2,.16,2);hoops(q,L)}fence(p,3.4,2)}}
{// pizza and chicken trailers on the dirt lot by the courts, with a row of boulders along the track
 flat(SP.lot,.08,0xbfa984);const[a,b]=SP.rocks,L=Math.hypot(b[0]-a[0],b[1]-a[1]),rk=[];for(let k=0;k<L;k+=3.4)if(!(k>L*.42&&k<L*.56)){const x=lerp(a[0],b[0],k/L),z=lerp(a[1],b[1],k/L);if((near(x,z)?.e??9)<.4)continue;rk.push({x,z,s:.62+rnd()*.25,r:rnd()*6,c:C(0xffffff)});const w=addB(4,[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].map(q=>[x+q[0],z+q[1]]),{wall:1});w.h=.8;blds.pop()}furnish('boulder',rk.map(q=>[q.x,q.z,q.r,0xb8ae9a,-.05,q.s*1.05]),S,1);
 const dir=[SP.face[0]-SP.trucks[0][0],SP.face[1]-SP.trucks[0][1]],th=Math.atan2(dir[0],dir[1]);
 const label=(he,en,bg,fg)=>{const c=document.createElement('canvas');c.width=1024;c.height=230;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const k=c.getContext('2d'),go=()=>{k.fillStyle=bg;k.fillRect(0,0,1024,230);k.fillStyle=fg;k.textBaseline='middle';k.textAlign='center';k.font='800 170px Rubik,Arial,sans-serif';k.direction='rtl';k.fillText(he,740,122);k.font='800 112px Rubik,Arial,sans-serif';k.direction='ltr';k.fillText(en,265,124);t.needsUpdate=true};go();document.fonts?.load('800 170px Rubik','פיצה').then(go).catch(()=>{});return t};
 const truck=([x,z],body,trim,he,en,bg,fg,awn)=>{const G1=new T.Group();G1.position.set(x,0,z);G1.rotation.y=th;S.add(G1);const A=(q,m)=>{const o=new T.Mesh(q,m);o.castShadow=o.receiveShadow=true;G1.add(o);return o},Wd=5,D=2.3,pm=std(body,{roughness:.38,metalness:.1}),dk=std(0x2a2c2e),steel=std(0xbfc4c8,{metalness:.8,roughness:.35});
  // shell with an open serving hatch at the front (+z)
  A(box(Wd,.12,D,0,.62,0),dk);A(box(Wd,2.3,.08,0,1.8,-D/2),pm);for(const s of[-1,1])A(box(.08,2.3,D,s*Wd/2,1.8,0),pm);A(box(Wd+.16,.1,D+.16,0,3,0),pm);A(box(Wd,.95,.08,0,1.12,D/2),pm);A(box(Wd,.4,.08,0,2.75,D/2),pm);for(const s of[-1,1])A(box(.75,1,.08,s*(Wd/2-.37),2.08,D/2),pm);A(box(Wd+.02,.16,D+.18,0,.78,0),std(trim));
  A(box(Wd-1.3,.06,.5,0,1.62,D/2+.22),steel);A(box(Wd-1,.9,.5,0,1.1,-D/2+.4),steel);const glow=std(0xfff1cf,{emissive:0xffd58a,emissiveIntensity:0});nightM.push(glow);A(box(Wd-1.2,.05,.2,0,2.88,0),glow);A(box(Wd-.6,1.1,.04,0,2.2,-D/2+.08),std(0xe9e2d2));
  // striped awning
  const c=document.createElement('canvas');c.width=256;c.height=16;const k=c.getContext('2d');for(let i=0;i<8;i++){k.fillStyle=i%2?'#f6f3ea':awn;k.fillRect(i*32,0,32,16)}const at=new T.CanvasTexture(c);at.colorSpace=T.SRGBColorSpace;A(new T.PlaneGeometry(Wd-1.1,1.35).rotateX(-1.22).translate(0,2.78,D/2+.66),std(0xffffff,{map:at,side:T.DoubleSide}));
  const sg=std(0xffffff,{map:label(he,en,bg,fg),emissive:0xffffff,emissiveIntensity:0});sg.emissiveMap=sg.map;nightM.push(sg);A(box(Wd-.5,1,.08,0,3.6,D/2-.1),[dk,dk,dk,dk,sg,dk]);
  for(const s of[-1,1])A(new T.CylinderGeometry(.34,.34,.22,16).rotateZ(Math.PI/2).translate(s*(Wd/2-.0)*.0+s*.0,0,0),dk).visible=false;for(const s of[-1,1])for(const e of[-.42,.42])A(new T.CylinderGeometry(.33,.33,.2,18).rotateX(Math.PI/2).translate(e,.38,s*(D/2-.06)),dk);A(box(1.3,.09,.09,Wd/2+.6,.6,0),dk);A(box(.08,.6,.08,Wd/2+1.15,.35,0),dk);
  const mb=A(box(.75,1.1,.05,-Wd/2-.9,.75,D/2+.5),std(0x22312a));mb.rotation.y=0;
  // picnic tables in front
  {const c=Math.cos(th),n=Math.sin(th);furnish('picnic',[-1,1].map(s=>{const X=s*1.75,Z=D/2+3.3;return[x+X*c+Z*n,z-X*n+Z*c,th+Math.PI/2]}),S,1)}
  const cs=Math.cos(th),sn=Math.sin(th),q=(u,v)=>[x+u*cs+v*sn,z-u*sn+v*cs],w=addB(4,[q(-Wd/2-.1,-D/2),q(Wd/2+.1,-D/2),q(Wd/2+.1,D/2+.3),q(-Wd/2-.1,D/2+.3)],{});w.h=3.2;for(const s of[-1,1]){const t=addB(4,[q(s*1.75-.95,D/2+2.45),q(s*1.75+.95,D/2+2.45),q(s*1.75+.95,D/2+4.15),q(s*1.75-.95,D/2+4.15)],{wall:1});t.h=.9;blds.pop()}};
 truck(SP.trucks[1],0xf3f2ed,0xe0a526,'צ׳יקן','CHICKEN','#e8a51c','#3a1c05','#e08a1a');truck(SP.trucks[0],0xc4261d,0xf3efe4,'פיצה','PIZZA','#fff6e2','#b81c14','#c4261d')}

{const b=new T.Box3(),c=new T.Vector3(),z=new T.Vector3();S.updateMatrixWorld(true);for(const o of S.children){if(!(o.isMesh||o.isGroup)||o.isInstancedMesh||o===sky)continue;b.setFromObject(o);if(b.isEmpty())continue;b.getSize(z);b.getCenter(c);const r=Math.max(z.x,z.z);if(r<70&&!(z.y-Math.abs(0)>3.2&&r>6.5))props.push([o,c.x,c.z,(hi?420:190)+r/2])}}
// ---------- people ----------
const folk=[];along(24,1.1,(x,z,h,r)=>{if(r.w<10&&folk.length<(hi?120:70)&&near(x,z)?.e>.5)folk.push({x,z,h,v:.9+rnd()*.5,off:0,t:rnd()*9,sz:.95+rnd()*.1})});for(const[w,n]of[...campus.WALKS,...plaza.WALKS,...mak.WALKS,...west.WALKS,...nof.WALKS])for(let i=0;i<n*(hi?1:.6);i++){const L=[0];w.forEach((a,k)=>k&&L.push(L[k-1]+Math.hypot(a[0]-w[k-1][0],a[1]-w[k-1][1])));folk.push({x:w[0][0],z:w[0][1],h:0,v:1+rnd()*.5,off:(rnd()-.5)*1.5,t:rnd()*9,sz:1,rt:w,L,s:(i+rnd()*.8)/n*L.at(-1),d:rnd()<.5?-1:1})}{let k=0;for(const p of folk)if(p.rt)p.nat=k++%2?'il':'am'}const LOOKS=TOPS,crowd=new Crowd(S,folk.length,{top:0xffffff,skin:0xd4a583,hat:'kippah'},LOOKS),shabC=[],shabOf=i=>[2,7,11,15,18].includes(i%20)?1:[5,14].includes(i%20)?2:0,shabStreet=on=>{if(on&&!shabC.length)shabC.push(...[{jacket:0x14161c,hat:'kippah'},{jacket:0x14161c,hat:'hat'},{top:0xf4f4f1,legs:0x1b1e25,hat:'kippah'}].map(o=>new Crowd(S,folk.length,{skin:0xd4a583,...o},[0xffffff])));for(const c of shabC)c.m.visible=on;stars.forEach((g,i)=>redress(g,g.look))},stars=(hi?[0,1,2,3,4,5,6,7]:[0,1,2,3,4,5]).map(i=>{const look={...(i==6?{jacket:0x14161c,hat:'hat'}:{top:LOOKS[i%16],hat:'kippah'}),beard:i%3==1?0x2a1d14:0,skin:[0xd9ab88,0xc8926c,0xe3bb9b,0xcf9d78,0xb98560][i%5],hair:[0x2a1d14,0x15110e,0x5a3d25][i%3],legs:[0x1b1e25,0x3a3f4a,0x5a5348,0x1b1e25,0x23283a][i%5]},g=person(look);g.look=look;g.traverse(q=>q.frustumCulled=false);S.add(g);return g});

// ---------- the van ----------
const van=new T.Group(),wheels=[];{const K=carKit('van',96),A=(q,m)=>{const o=new T.Mesh(q,m);van.add(o);return o};A(K.body,CM.map((m,i)=>i?m:Object.assign(m.clone(),{color:C(0xf4f4f2)})));
 van.head=lampM.clone();van.tail=tailM.clone();[van.head,van.tail,darkM,plateM].forEach((m,i)=>A(K.parts[i][0],m));
 // blue stripe and lettering on the sides
 {const c=document.createElement('canvas');c.width=1024;c.height=128;const k=c.getContext('2d');k.fillStyle='#0b4ea2';k.fillRect(0,86,1024,26);k.font='700 74px Rubik,Arial,sans-serif';k.textAlign='center';k.textBaseline='middle';k.direction='rtl';k.fillText('ישיבת שעלבים',470,42);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const bm=new T.Mesh(K.body,new T.MeshBasicMaterial({side:T.DoubleSide})),rc=new T.Raycaster();bm.updateMatrixWorld();for(const s of[-1,1]){const pg=new T.PlaneGeometry(2.3,.36,16,3).rotateY(s*Math.PI/2).translate(0,.98,-.1),pp=pg.attributes.position;for(let i=0;i<pp.count;i++){rc.set(new T.Vector3(s*3,pp.getY(i),pp.getZ(i)),new T.Vector3(-s,0,0));const h=rc.intersectObject(bm)[0];pp.setX(i,(h?h.point.x:s*.9)+s*.012)}pg.computeVertexNormals();const o=A(pg,std(0xffffff,{map:t,transparent:true,roughness:.4,polygonOffset:true,polygonOffsetFactor:-2}));o.castShadow=false}}
 van.K=K;van.bd=van.children[0];van.pt=van.children.slice(1,5);for(const w of K.w){const h=new T.Group();h.position.set(...w);const m=new T.Mesh(K.wheel,wheelM);if(w[0]<0)m.rotation.set(0,Math.PI,0,'YXZ');h.add(m);van.add(h);wheels.push({h,w:m,f:w[2]>0})}
 van.traverse(o=>{if(o.isMesh)o.castShadow=true});van.beam=new T.SpotLight(0xfff0cc,0,60,.5,.6,1.2);van.beam.position.set(0,1.1,2.6);van.beam.target.position.set(0,0,16);van.add(van.beam,van.beam.target);S.add(van)}

// ---------- Route 1, the railway and moving traffic ----------
const movers=[];{const Tm=(...a)=>a.map(([x,y])=>[53.6+(x-797)*2.5506,387.7+(y-513)*2.5506]),h1=Tm([0,325],[215,455],[430,590],[480,632],[525,690],[560,745],[588,789]),rail=Tm([0,292],[135,372],[270,447],[390,520],[480,562],[640,606],[780,650],[960,722],[1030,775]);
 const hw=[{p:h1,w:26}],rl=[{p:rail,w:8}];ribbon(hw,.5,0x6e6c6a,0,3,[]);ribbon(rl,.45,0x8d867b,0,3,[]);for(const o of[-1.2,1.2]){const q=fine(rail,6).map((a,i,L)=>{const b=L[i+1]||a,c=L[i-1]||a,l=Math.hypot(b[0]-c[0],b[1]-c[1])||1;return[a[0]-(b[1]-c[1])/l*o,a[1]+(b[0]-c[0])/l*o]});ribbon([{p:q,w:.25}],.62,0x9aa0a6,0,4,[])}ribbon([{p:h1,w:1.4}],.62,0xb9b6ac,0,4,[]);
 const path=p=>{const q=fine(p,8),d=[0];for(let i=1;i<q.length;i++)d.push(d[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));return{q,d,L:d.at(-1),at(s){let a=0,b=d.length-1;while(b-a>1){const m=a+b>>1;d[m]>s?b=m:a=m}const t=(s-d[a])/(d[b]-d[a]||1);return[lerp(q[a][0],q[b][0],t),lerp(q[a][1],q[b][1],t),Math.atan2(q[b][0]-q[a][0],q[b][1]-q[a][1])]}}};
 const cs=[0xf2f2f0,0xe2e2de,0x9aa0a6,0x33383e,0x7c1f1f,0x24476f],mv=(p,n,lanes,v,y)=>{const P=path(p);for(const k of['hatch','suv']){const K=carKit(k,40),m=[new T.InstancedMesh(K.body,CM,n),...[...K.parts,[K.still,wheelM]].map(([a,b])=>new T.InstancedMesh(a,b,n))];m.forEach(q=>{q.frustumCulled=false;S.add(q)});const L=Array.from({length:n},(_,i)=>{m[0].setColorAt(i,C(cs[rnd()*6|0]));const l=lanes[rnd()*lanes.length|0];return{s:rnd()*P.L,l,v:v*(.85+rnd()*.3)}});movers.push({P,m,L,y})}};
 mv(h1,hi?26:14,[-10,-6.4,-3,3,6.4,10],27,.7);mv(areas.HN.map((q,i)=>[(q[0]+areas.HF[i][0])/2,(q[1]+areas.HF[i][1])/2]),hi?8:5,[-12.8,-8.2,8.2,12.8],17,.2);
 const tr=new T.InstancedMesh(mergeG([box(2.9,3.1,24.5,0,2.4,0),box(3,.9,22,0,2.9,0)]),[std(0xd9dde2,{roughness:.35,metalness:.4})][0],6);tr.frustumCulled=false;S.add(tr);movers.push({P:path(rail),m:[tr],L:Array.from({length:6},(_,i)=>({s:200+i*25.6,l:.001,v:34})),y:.7,train:1})}
function traffic(dt){for(const f of steps)f(dt);for(const g of movers){g.L.forEach((c,i)=>{c.s+=c.v*dt;const n=g.P.L+(g.train?1500:0);if(c.s>n)c.s-=n;const f=c.l>0,[x,z,h]=g.P.at(f?Math.min(c.s,g.P.L):g.P.L-c.s),a=f?h:h+Math.PI;O.position.set(x-Math.cos(h)*c.l,c.s>g.P.L?-200:g.y,z+Math.sin(h)*c.l);O.rotation.set(0,a,0);O.scale.setScalar(1);O.updateMatrix();for(const m of g.m)m.setMatrixAt(i,O.matrix)});for(const m of g.m)m.instanceMatrix.needsUpdate=true}}
const GC={2:[.8,0xa89a62],4:[1,0xc0ab78],5:[.7,0xb4bc7c],9:[.8,0xb4b080],13:[.75,0xd0c094],1:[.5,0xc6b98c],10:[0],3:[.55,0xe0c080],11:[.55,0xe6c684]};
let clutter=null;const lawn=new Grass(S,hi?5200:2600,hi?25:18,(x,z)=>{if(clutter?.inYard(x,z))return{s:.6,c:0x86ad4c};{const g=campus.trail.grass(x,z);if(g!==undefined)return g}if(x>PT.x0&&x<PT.x1&&z<PT.z1&&z>PT.z0){if(campus.inTurf(x,z))return{s:.32,c:0x4f8f40};if(campus.bare(x,z))return}const q=GC[land(x,z)];if(!q||!q[0])return;const e=near(x,z);if(e&&e.e<(e.r.track?.3:2.1))return;if((bCells.get(key(x,z))||[]).some(b=>inPoly(x,z,b.p)))return;{const[ox,oz,t]=M.places.yeshiva,dx=x-ox,dz=z-oz,e=dx*Math.cos(t)-dz*Math.sin(t),n=dx*Math.sin(t)+dz*Math.cos(t);if(e>16.4&&e<33.6&&n>-3.6&&n<9||inPoly(x,z,campus.BEIS.yard))return}if(zones.some(p=>inPoly(x,z,p)))return;if(inPoly(x,z,M.places.lot)||inPoly(x,z,M.places.lot2)||inPoly(x,z,M.places.yard))return;return{s:q[0],c:q[1]}});
let gridT=0;function detail(x,z,dt){lawn.update(x,z);if((gridT-=dt)>0)return;gridT=.12;F.update(x,z);for(const[m,a,b,f]of props)m.visible=Math.abs(a-x)<f*Q&&Math.abs(b-z)<f*Q;for(const c of chunks){const v=Math.hypot(c.c[0]-x,c.c[1]-z)<(hi?330:170)*Q;for(const m of c.ms)m.visible=v}}

// ---------- errands ----------
const E=[ // the Friday race: text, place, metres x, z, done
['Borrow two folding tables from the shul on Arava Street','Shaalvim shul',-365,92,'Two folding tables, loaded.'],
['Set the tables up at the shul at the end of Dvir Street','Dvir Street',84,392,'Tables delivered.'],
['A friend is stuck at the junction. Pick him up','Hasmonaim junction',1170,-75,'“You saved my Shabbos.”'],
['Drop him at his cousins on Sapir Street','Sapir Street',400,-196,'One guest, delivered.'],
['Pick up a pot of cholent by Zachor LeAvraham shul','HaHoshen Street',697,-200,'It’s hot. Drive gently.'],
['Buy flowers from the kibbutz on Narkis Street','Narkis Street',-376,-110,'Flowers for the hosts.'],
['Get your laundry back from HaHita Street','HaHita Street',-392,190,'White shirts, just in time.'],
['Back to the yeshiva before candle lighting','Yeshivat Shaalvim',-6,-37,'']].map(([t,n,x,z,d])=>{const q=near(x,z,true);return{t,n,x:q.px,z:q.pz,d}});
const beacon=new T.Group();{const g=new T.RingGeometry(1.05,1.35,40,1).rotateX(-Math.PI/2),m=new T.MeshBasicMaterial({color:0xffc64a,transparent:true,opacity:.85,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-40}),c=new T.Mesh(g,m);c.renderOrder=8;c.frustumCulled=false;beacon.add(c);beacon.c={position:{}};beacon.a={position:{},rotation:{}};S.add(beacon);beacon.visible=false}
const arrow=new T.Mesh(new T.ExtrudeGeometry(new T.Shape([[0,1],[.7,-.5],[0,-.15],[-.7,-.5]].map(p=>new T.Vector2(...p))),{depth:.16,bevelEnabled:false}).rotateX(Math.PI/2),new T.MeshBasicMaterial({color:0xffc64a}));S.add(arrow);arrow.visible=false;

// ---------- state, input ----------
let life=null,cars=null;
const LIMIT=720,st={mode:'menu',x:E[7].x,z:E[7].z,h:near(E[7].x,E[7].z).h,v:0,i:0,t:0,fly:false,y:0,view:0,day:.2};
let hv=0,camH=st.h,steer=0,ff=0;const keys={},joy={x:0,y:0,id:null};let braking=false;
const say=(s,ms=2600)=>{const t=$('toast');t.textContent=s;t.classList.add('on');clearTimeout(say.t);say.t=setTimeout(()=>t.classList.remove('on'),ms)};
let best=null;try{best=+localStorage.getItem('shaalvim-best')||null}catch{}
const mmss=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
function reset(){Object.assign(st,{x:E[7].x,z:E[7].z,h:near(E[7].x,E[7].z).h,v:0,i:0,t:0,fly:false,y:0});camH=st.h}
function begin(){reset();st.mode='life';$('start').hidden=true;$('film').pause?.();$('film').hidden=true;setTime(.5,1);cam.up.set(0,1,0);last=performance.now();$('hud').hidden=false;$('hud').className='life';sound();life.start()}
function showTask(){const e=E[st.i];if(e)$('task').lastElementChild.textContent=e.t}
const finish=win=>life.raceDone(win);
$('goL').onclick=()=>window.READY?begin('life'):window.WAIT();
const act={view(){st.view=(st.view+1)%3},fix(){if(life?.room)return life.snap();const q=near(st.x,st.z,true);st.x=q.px;st.z=q.pz;for(const[x,z,R0,r]of circles){const d=Math.hypot(st.x-x,st.z-z)||.01;if(d<r+2.6){const k=(r+R0)/2/d;st.x=x+(st.x-x)*k;st.z=z+(st.z-z)*k}}st.h=q.h;st.v=0;st.kx=st.kz=st.kr=0;st.fly=false;if(drv()&&mine().dmg&&!mine().burn&&!mine().burnt){mine().repair();say('Good as new')}},honk,snd(){mute=!mute;$('bSnd').textContent=mute?'Muted':'Sound';if(ac)master.gain.value=mute?0:.5}};
$('bView').onclick=act.view;$('bFix').onclick=act.fix;$('bSnd').onclick=act.snd;$('bHonk').onpointerdown=honk;
const bb=$('bBrake');bb.onpointerdown=e=>{braking=true;bb.setPointerCapture(e.pointerId)};bb.onpointerup=bb.onpointercancel=()=>braking=false;
$('map').onclick=()=>{$('map').classList.toggle('big');mapT=0};
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey)return;const k=e.key.toLowerCase();if(k.startsWith('arrow')||(k==' '&&st.mode!='menu'&&st.mode!='end'))e.preventDefault();keys[k]=1;if(e.repeat||$('hud').hidden)return;if(st.mode=='life'){if(k=='escape'||k=='q')return life.menu();if(life.busy())return;if(life.canStroke()){if(k=='a'||k=='arrowleft')life.stroke(1);if(k=='d'||k=='arrowright')life.stroke(2);return}({e:life.act,f:life.ride,x:()=>life.fight(),' ':()=>life.jump(),g:()=>life.war.toggle(),v:()=>drv()&&act.view(),h:()=>drv()&&honk(),m:$('map').onclick,r:act.fix})[k]?.();return}({v:act.view,f:act.fly,h:honk,m:$('map').onclick,r:act.fix})[k]?.()});
addEventListener('keyup',e=>{const k=e.key.toLowerCase();delete keys[k];if(k=='e'&&st.mode=='life')life.actUp()});$('bMenu').onclick=()=>life.menu();$('task').onclick=()=>st.mode=='life'&&!life.race&&life.menuTab('quests');addEventListener('blur',()=>{for(const k in keys)delete keys[k];braking=false});
const sk=$('stick'),jm=e=>{if(e.pointerId!==joy.id)return;const b=sk.getBoundingClientRect();let x=(e.clientX-b.left)/b.width*2-1,y=(e.clientY-b.top)/b.height*2-1;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}joy.x=x;joy.y=-y;$('nub').style.transform=`translate(${x*42}px,${y*42}px)`},ju=e=>{if(e.pointerId!==joy.id)return;joy.id=null;joy.x=joy.y=0;$('nub').style.transform=''};
sk.onpointerdown=e=>{joy.id=e.pointerId;sk.setPointerCapture(e.pointerId);jm(e)};sk.onpointermove=jm;sk.onpointerup=sk.onpointercancel=ju;
document.addEventListener('contextmenu',e=>e.preventDefault());

// ---------- sound ----------
function noise(d,v,fr){if(!ac||mute)return;const n=ac.sampleRate*d|0,b=ac.createBuffer(1,n,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type='lowpass';f.frequency.value=fr;g.gain.value=v;s.connect(f).connect(g).connect(master);s.start()}
const drv=()=>life.on=='van'||life.on=='car',mine=()=>life.on=='car'?life.mine:cars.van;
function thud(F){if(!ac||mute)return;const t=ac.currentTime,d=.25+Math.min(.5,F*.05),n=ac.sampleRate*d|0,b=ac.createBuffer(1,n,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.6);const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type='lowpass';f.frequency.value=500+F*260;g.gain.value=Math.min(1.1,F*.13);s.connect(f).connect(g).connect(master);s.start(t);tone([[70,0]],.22,'sine',Math.min(.7,F*.08));if(F>4)for(let i=0;i<6;i++)tone([[2300+Math.random()*2600,.03+Math.random()*.25]],.07,'triangle',.05)}
let ac,master,eng,eg,mute=false;
function sound(){try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=mute?0:.5;master.connect(ac.destination);eng=ac.createOscillator();eng.type='sawtooth';const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=260;eg=ac.createGain();eg.gain.value=0;eng.connect(f).connect(eg).connect(master);eng.start()}ac.resume()}catch{}}
function tone(fs,d,ty='square',v=.12){if(!ac)return;for(const[f,at]of fs){const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(master);o.start(t);o.stop(t+d)}}
function honk(){tone([[392,0],[494,0]],.45);for(const p of folk)if(Math.hypot(p.x-st.x,p.z-st.z)<28)p.j=1}

// ---------- minimap ----------
const mc=$('map').firstElementChild,mg=mc.getContext('2d');let mapT=0;
let baseMap=null,mapBg=null;// the roads and houses are drawn once and then only turned and moved
function paintMap(mg,big){mg.fillStyle='#b98f74';for(const q of blds){if(q.wall)continue;mg.beginPath();q.p.forEach((a,i)=>i?mg.lineTo(...a):mg.moveTo(...a));mg.fill()}
 mg.lineCap=mg.lineJoin='round';for(const[c,e]of[['#6c7a86',5],['#fff',1]]){mg.strokeStyle=c;for(const r of[...tracks,...M.roads]){mg.lineWidth=(r.track?2:r.w+(big?3:2))+e;mg.beginPath();r.p.forEach((a,i)=>i?mg.lineTo(...a):mg.moveTo(...a));mg.stroke()}}}
// ---------- the way there: shortest along the streets, lanes and footpaths, drawn in yellow on the map ----------
const way={N:null,cell:new Map(),P:[],t:0,k:''};
function wayNet(){const N=way.N=[],kk=(x,z)=>Math.floor(x/8)+','+Math.floor(z/8),find=(x,z,r,not)=>{let b=null;const n=Math.ceil(r/8);for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++)for(const q of way.cell.get(kk(x+i*8,z+j*8))||[]){if(q===not||not?.e.some(e=>e[0]===q))continue;const d=Math.hypot(q.x-x,q.z-z);if(d<r&&(!b||d<b.d))b={d,q}}return b?.q},
  link=(a,b,c)=>{if(a===b||a.e.some(e=>e[0]===b))return;const d=Math.hypot(a.x-b.x,a.z-b.z);a.e.push([b,d*c,c>1.2]);b.e.push([a,d*c,c>1.2])};
 const lay=(p,foot,r)=>{let pr=null;const L=fine(p,7);L.forEach((q,i)=>{let n=find(q[0],q[1],r);if(!n){n={x:q[0],z:q[1],e:[]};N.push(n);const c=kk(n.x,n.z);way.cell.has(c)||way.cell.set(c,[]);way.cell.get(c).push(n)}if(pr)link(pr,n,foot?1.25:1);pr=n;if(i==0||i==L.length-1)n.end=1})};
 for(const r of M.roads)lay(r.p,0,3.2);for(const r of tracks)lay(r.p,0,3.2);for(const p of PL.paths)lay(p,1,2.4);for(const[p]of[...campus.WALKS,...plaza.WALKS,...mak.WALKS,...west.WALKS,...nof.WALKS])lay(p,1,2);
 for(const n of N)if(n.end){for(let k=0;k<2;k++){const m=find(n.x,n.z,13,n);if(m)link(n,m,1.5)}}}
function wayTo(x,z,wheels){if(!way.N)wayNet();const close=(X,Z,foot)=>{let b=null;for(const n of way.N){if(!foot&&n.e.every(e=>e[2]))continue;const d=Math.hypot(n.x-X,n.z-Z);if(!b||d<b.d)b={d,n}}return b.n},a=close(st.x,st.z,!wheels),b=close(x,z,true),D=new Map([[a,0]]),F=new Map(),Q=[[0,a]];
 while(Q.length){let i=0;for(let k=1;k<Q.length;k++)if(Q[k][0]<Q[i][0])i=k;const[,n]=Q.splice(i,1)[0];if(n===b)break;const d=D.get(n);if(n.done===way.k2)continue;n.done=way.k2;for(const[m,w,foot]of n.e){const v=d+w*(foot&&wheels?4:1);if(v<(D.get(m)??1e9)){D.set(m,v);F.set(m,n);Q.push([v+Math.hypot(m.x-b.x,m.z-b.z),m])}}}
 const P=[];for(let n=b;n;n=F.get(n)){P.push([n.x,n.z]);if(n===a)break}P.reverse();if(P.length&&!(P[0][0]==a.x&&P[0][1]==a.z))return[];
 // start and finish where you and the place really are, not behind you
 if(P.length>1&&segD(st.x,st.z,P[0],P[1]).d<segD(st.x,st.z,P[0],P[0]).d-.5)P.shift();P.push([x,z]);return P}
function drawWay(mg,e,k,d,big){const now=performance.now(),key=Math.round(e.x/3)+','+Math.round(e.z/3)+(drv()?'w':'f');if(Math.hypot(e.x-st.x,e.z-st.z)<9){way.P=[];way.k='';return}
 let off=99;for(let i=1;i<way.P.length;i++)off=Math.min(off,segD(st.x,st.z,way.P[i-1],way.P[i]).d);if(key!==way.k||now-way.t>6000||off>16&&now-way.t>900){way.k=key;way.t=now;way.k2={};way.P=wayTo(e.x,e.z,drv())}
 const P=way.P;if(!P.length)return;let s=0,b=1e9;for(let i=1;i<P.length;i++){const q=segD(st.x,st.z,P[i-1],P[i]).d;if(q<b){b=q;s=i}}const line=[[st.x,st.z],...P.slice(s||0)];
 mg.lineCap=mg.lineJoin='round';for(const[c,w]of[['#7a5600',7.5],['#ffd21f',5]]){mg.strokeStyle=c;mg.lineWidth=w*d/k*(big?.9:1);mg.beginPath();line.forEach((a,i)=>i?mg.lineTo(...a):mg.moveTo(...a));mg.stroke()}}
const BM={x0:-900,z0:-760,w:2100,h:1500,s:1.6};let mapW=0,mapH=0,mapAt=0;
function drawMap(){const big=$('map').classList.contains('big'),now=performance.now();if(!mapW||now-mapAt>1000||big!==mapBg){const b=$('map').getBoundingClientRect(),d=Math.min(2,devicePixelRatio);mapW=b.width*d|0;mapH=b.height*d|0;mapAt=now;mapBg=big}
 const d=Math.min(2,devicePixelRatio),w=mapW,h=mapH;if(mc.width!=w||mc.height!=h){mc.width=w;mc.height=h}const k=big?Math.min(w/2050,h/1040):w/420;
 if(!baseMap){baseMap=document.createElement('canvas');baseMap.width=BM.w*BM.s;baseMap.height=BM.h*BM.s;const g=baseMap.getContext('2d');g.scale(BM.s,BM.s);g.translate(-BM.x0,-BM.z0);paintMap(g,false)}
 mg.fillStyle='#d5dcb9';mg.fillRect(0,0,w,h);mg.save();mg.translate(w/2,h/2);if(!big)mg.rotate(st.h-Math.PI);mg.scale(k,k);big?mg.translate(-330,-20):mg.translate(-st.x,-st.z);
 const R2=300,out=st.x-R2<BM.x0||st.z-R2<BM.z0||st.x+R2>BM.x0+BM.w||st.z+R2>BM.z0+BM.h;if(big||out)paintMap(mg,big);else mg.drawImage(baseMap,(st.x-R2-BM.x0)*BM.s,(st.z-R2-BM.z0)*BM.s,R2*2*BM.s,R2*2*BM.s,st.x-R2,st.z-R2,R2*2,R2*2);
 const e=st.mode=='errands'||life.race?E[st.i]:st.mode=='life'?life.target():0;if(e)drawWay(mg,e,k,d,big);if(st.mode=='life')life.drawMap(mg,k,d,big);if(e){let x=e.x,z=e.z;if(!big){const dx=x-st.x,dz=z-st.z,l=Math.hypot(dx,dz);if(l>180){x=st.x+dx/l*180;z=st.z+dz/l*180}}mg.fillStyle='#e8590c';mg.beginPath();mg.arc(x,z,6*d/k,0,TAU);mg.fill()}
 mg.translate(st.x,st.z);mg.rotate(-st.h+Math.PI);mg.scale(d/k,d/k);mg.fillStyle='#0b4ea2';mg.strokeStyle='#fff';mg.lineWidth=2;mg.beginPath();mg.moveTo(0,-10);mg.lineTo(7,8);mg.lineTo(0,4);mg.lineTo(-7,8);mg.closePath();mg.fill();mg.stroke();mg.restore()}

// ---------- driving ----------
const knocked=F=>{if(!life?.war)return;life.war.shake=Math.min(.6,life.war.shake+F*.035);if(F>9)life.war.hurt((F-8)*3.2,'crash')};
function drive(dt){
 let gas=(keys.arrowup||keys.w?1:0)-(keys.arrowdown||keys.s?1:0),tu=(keys.arrowleft||keys.a?1:0)-(keys.arrowright||keys.d?1:0);
 if(joy.id!==null){gas=Math.abs(joy.y)<.15?(Math.abs(joy.x)>.5?.35:0):joy.y;tu=-Math.sign(joy.x)*Math.max(0,Math.abs(joy.x)-.12)**1.4}
 const br=braking||keys[' '],q=near(st.x,st.z),road=st.fly||(q&&q.e<1.9),max=st.fly?34:road?(q?.r.track&&q.e<1.9?13:21):9;
 if(br)st.v-=Math.sign(st.v)*Math.min(Math.abs(st.v),24*dt);else if(gas>0)st.v+=(st.v<0?20:9*(1-Math.max(0,st.v)/max))*gas*dt;else if(gas<0)st.v+=(st.v>.5?-19:-6*(1+Math.min(0,st.v)/7))*-gas*dt;
 st.v-=st.v*(gas?.05:.55)*dt;if(st.v>max)st.v-=(st.v-max)*2.5*dt;if(!gas&&Math.abs(st.v)<.15)st.v=0;
 steer+=(tu-steer)*Math.min(1,8*dt);const a=Math.abs(st.v);st.h+=steer*Math.sign(st.v)*Math.min(1.75,a*.24)/(1+a*.028)*dt;
 st.x+=Math.sin(st.h)*st.v*dt;st.z+=Math.cos(st.h)*st.v*dt;
 const y0=st.y;st.y=lerp(st.y,st.fly?26:0,1-Math.exp(-1.6*dt));if(!st.fly&&st.y<.02)st.y=0;hv=(st.y-y0)/dt;
 if(st.y<9)for(const s of[1.3,-1.3]){const cx=st.x+Math.sin(st.h)*s,cz=st.z+Math.cos(st.h)*s;
  const push=(nx,nz,d)=>{st.x+=nx*d;st.z+=nz*d;const into=-(nx*Math.sin(st.h)+nz*Math.cos(st.h))*Math.sign(st.v);if(into>.25){const F=into*Math.abs(st.v);if(F>3.2&&cars){const M=mine();Object.assign(M,{x:st.x,z:st.z,h:st.h});knocked(F);M.hit(st.x+Math.sin(st.h)*Math.sign(st.v)*2.4-nx*.3,st.z+Math.cos(st.h)*Math.sign(st.v)*2.4-nz*.3,nx,nz,F*.75);thud(F)}st.v*=1-into*.75}};
  for(const b of bCells.get(key(cx,cz))||[]){if(st.y>b.h)continue;let m=null;b.p.forEach((p,i)=>{const e=segD(cx,cz,p,b.p[(i+1)%b.p.length]);if(!m||e.d<m.d)m=e});const ins=inPoly(cx,cz,b.p);if(ins||m.d<1.05){const l=m.d||1,g=ins?-1:1;push((cx-m.px)/l*g,(cz-m.pz)/l*g,ins?m.d+1.05:1.05-m.d)}}
  if(st.y<2)for(const p of[...parked]){const dx=cx-p.x,dz=cz-p.z;if(dx*dx+dz*dz>16)continue;if(cars&&p.inst&&Math.abs(st.v)>2.2&&[-1.1,1.1].some(o=>Math.hypot(dx-Math.sin(p.r)*o,dz-Math.cos(p.r)*o)<2.05)){cars.wake(p);continue}for(const o of[-1.1,1.1]){const ex=dx-Math.sin(p.r)*o,ez=dz-Math.cos(p.r)*o,l=Math.hypot(ex,ez);if(l<1.95&&l>0)push(ex/l,ez/l,1.95-l)}}}
 if(clutter)clutter.sweep({x:st.x,z:st.z,h:st.h,l:4.7,w:1.95,vx:Math.sin(st.h)*st.v,vz:Math.cos(st.h)*st.v},(p,F)=>{const k=p.k.m,s=Math.sign(st.v)||1;if(!F){const f=(p.x-st.x)*Math.sin(st.h)+(p.z-st.z)*Math.cos(st.h);if(f*s>1.5&&Math.abs(st.v)>.05){if((p.push=(p.push||0)+1)>25){p.push=0;clutter.knock(p,Math.sin(st.h)*s*2.2,Math.cos(st.h)*s*2.2,2.4)}st.v=0}return}st.v*=1-Math.min(.5,k/(k+1.1));if(k>.04){const M=mine();Object.assign(M,{x:st.x,z:st.z,h:st.h});if(F>5&&k>.1)M.hit(p.x,p.z,-Math.sin(st.h)*s,-Math.cos(st.h)*s,Math.min(6,F*k*1.6));thud(Math.min(9,F*(.25+k*1.6)));life.war.shake=Math.min(.3,life.war.shake+F*k*.05);life.war.wreck(k,F)}else noise(.12,.35,900)});
 if(st.kx||st.kz){st.x+=st.kx*dt;st.z+=st.kz*dt;const e=Math.exp(-4.2*dt);st.kx*=e;st.kz*=e;if(Math.hypot(st.kx,st.kz)<.05)st.kx=st.kz=0}if(st.kr){st.h+=st.kr*dt;st.kr*=Math.exp(-3.4*dt)}
 const X=st.x,Z=st.z;st.x=clamp(X,-760,1510);st.z=clamp(Z,-560,540);if(st.x!=X||st.z!=Z)st.v*=.9;
 return{q,road}}
const cp=new T.Vector3(),ct=new T.Vector3();
function camera(dt){let d=st.h-camH;d=Math.atan2(Math.sin(d),Math.cos(d));camH+=d*Math.min(1,3.6*dt);const s=Math.sin(camH),c=Math.cos(camH),port=cam.aspect<.8;
 if(st.view==1){cp.set(st.x-s*14,st.y+62,st.z-c*14);ct.set(st.x+s*8,st.y,st.z+c*8)}
 else if(st.view==2){const S0=Math.sin(st.h),C0=Math.cos(st.h);cp.set(st.x+S0*1.5,st.y+1.85,st.z+C0*1.5);ct.set(st.x+S0*20,st.y+1.2,st.z+C0*20)}
 else{const b=port?12.5:9.5;cp.set(st.x-s*b,st.y+(port?5.2:4.1),st.z-c*b);ct.set(st.x+s*7,st.y+1.3,st.z+c*7);
  // slide the camera in if a building is in the way
  if(st.y<9){const k=campus.sight(st.x,st.z,hill(st.x,st.z)+1.6,cp.x,cp.z,hill(st.x,st.z)+cp.y,.5);cp.x=lerp(st.x,cp.x,k);cp.z=lerp(st.z,cp.z,k);cp.y+=(1-k)*1.2}}
 const gy=hill(st.x,st.z);cp.y=Math.max(cp.y+gy,hill(cp.x,cp.z)+1.4);ct.y+=gy;cam.position.copy(cp);cam.lookAt(ct);cam.fov=lerp(port?68:58,port?76:68,clamp(Math.abs(st.v)/25,0,1));cam.updateProjectionMatrix()}
// the sign names one of three divisions, by place and never by road
const AREAS=M.places.areas;let area=null,areaT=0;
function areaAt(x,z,cur){const hit=AREAS.filter(a=>inPoly(x,z,a.p));if(hit.length)return hit.includes(cur)?cur:hit[0];
 return AREAS.map(a=>[Math.min(...a.p.map((p,i)=>segD(x,z,p,a.p[(i+1)%a.p.length]).d))-(a===cur?12:0),a]).sort((p,q)=>p[0]-q[0])[0][1]}
function showArea(dt){const a=areaAt(st.x,st.z,area);if(a===area){areaT=0;return}if(area&&(areaT+=dt)<.5)return;area=a;areaT=0;$('street').firstElementChild.textContent=a.h;$('street').lastElementChild.textContent=a.n}
function people(dt){const wr=st.mode=='life'&&life.war;const close=folk.map((p,i)=>[Math.hypot(p.x-st.x,p.z-st.z)-(p.st?14:0),i]).filter(q=>q[0]<26).sort((a,b)=>a[0]-b[0]).slice(0,5).map(q=>q[1]);stars.forEach(s=>{if(!close.includes(s.i)){s.i=-1;s.visible=false}});for(const i of close)if(!stars.some(s=>s.i===i)){const s=stars.find(s=>s.i<0);s.i=i;s.visible=true}
 const put=SHAB.on&&shabC.length?(i,...a)=>shabC[shabOf(i)].set(i,...a):(i,...a)=>crowd.set(i,...a);crowd.begin();for(const c of shabC)c.begin();folk.forEach((p,i)=>{const d=Math.hypot(p.x-st.x,p.z-st.z);p.t+=dt;if(wr&&p.st){const g=stars.find(s=>s.i===i),r=wr.folk(p,g,life.busy()?0:dt);if(r){if(!g&&d<(hi?150:85)&&r=='run')put(i,p.x,.15,p.z,p.h,p.t*2.4,p.run?1.5:0);if(g&&r=='run')g.position.y=.16;return}}
  if(d<160){if(st.y<3&&(d<(st.mode!='life'?3:!drv()&&life.speed()<4.3?1.05:0)||p.j&&d<28)){const l=d||1;p.x+=(p.x-st.x)/l*5*dt;p.z+=(p.z-st.z)/l*5*dt;p.hop=1}else if(p.rt){p.s+=p.v*p.d*dt;const E=p.L.at(-1);if(p.s>E||p.s<0){p.d*=-1;p.s=clamp(p.s,0,E)}let k=1;while(k<p.L.length-1&&p.s>p.L[k])k++;const a=p.rt[k-1],b=p.rt[k],l=p.L[k]-p.L[k-1]||1,f=(p.s-p.L[k-1])/l,ux=(b[0]-a[0])/l,uz=(b[1]-a[1])/l,o=Math.abs(p.off)*p.d+.0,tx=a[0]+ux*l*f-uz*o,tz=a[1]+uz*l*f+ux*o,g=Math.min(1,4*dt);const far=Math.hypot(tx-p.x,tz-p.z);if(p.ret&&far>1){p.s-=p.v*p.d*dt;p.h=Math.atan2(tx-p.x,tz-p.z);p.x+=(tx-p.x)/far*2.4*dt;p.z+=(tz-p.z)/far*2.4*dt;if(far>40)p.ret=0}else{p.ret=0;if(far>6){p.x=tx;p.z=tz}p.x+=(tx-p.x)*g;p.z+=(tz-p.z)*g}let dh=p.ret?0:Math.atan2(ux*p.d,uz*p.d)-p.h;p.h+=Math.atan2(Math.sin(dh),Math.cos(dh))*Math.min(1,6*dt)}else{p.x+=Math.sin(p.h)*p.v*dt;p.z+=Math.cos(p.h)*p.v*dt;const q=near(p.x,p.z);if(!q||q.r.w>9)p.h+=Math.PI;else{let a=q.h;if(Math.cos(a-p.h)<0)a+=Math.PI;const nx=p.x-q.px,nz=p.z-q.pz,l=Math.hypot(nx,nz)||1,e=q.e-1.1;p.x-=nx/l*clamp(e,-1,1)*1.5*dt;p.z-=nz/l*clamp(e,-1,1)*1.5*dt;p.h=Math.hypot(q.px-p.x,q.pz-p.z)>0&&q.d>0?a:p.h;if(near(p.x+Math.sin(a)*2,p.z+Math.cos(a)*2)?.e>3)p.h=a+Math.PI}}if(d>28)p.j=0}
  p.hop=Math.max(0,(p.hop||0)-dt*2);const star=stars.find(s=>s.i===i);if(star){star.position.set(p.x,.16+p.hop*.12,p.z);star.rotation.set(0,p.h,0);pose(star,dt,p.v*(p.hop?3:1))}if(!star&&d<(hi?150:85))put(i,p.x,.15+p.hop*.12,p.z,p.h,p.t*(p.hop?2:1),1)});crowd.done();for(const c of shabC)c.done()}

// ---------- loop ----------
let comp;
function size(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);if(comp){comp.setPixelRatio(pr);comp.setSize(w,h);0}cam.aspect=w/h;cam.updateProjectionMatrix()}addEventListener('resize',size);size();
let last=performance.now(),slow=0,frames=0,fN=0,up=0;
function step(dt){
 const play=st.mode=='errands'||st.mode=='free'||st.mode=='life',lf=st.mode=='life';
 if(lf&&!life.busy()){life.war.step(dt);if(life.hold&&life.war.drawn)life.war.attack()}
 if(lf&&life.room){life.step(dt);if(eg)eg.gain.value=0;return}
 if(play){const v=!lf||drv(),{q,road}=v&&!(lf&&(life.busy()||life.war.dead))?drive(dt):{q:null,road:true};
showArea(dt);if(lf&&!v){st.y=0;hv=0}
  if(v)$('speed').firstElementChild.textContent=Math.round(Math.abs(st.v)*3.6);
  if(st.mode=='errands'||life.race){if(!life.busy())st.t+=dt;const e=E[st.i],d=Math.hypot(e.x-st.x,e.z-st.z),left=LIMIT-st.t;$('task').firstElementChild.textContent=`Errand ${st.i+1} of 8 · ${areaAt(e.x,e.z).n} · ${Math.round(d)} m`;$('clock').firstElementChild.textContent=mmss(Math.max(0,left));$('clock').lastElementChild.textContent='to candles';setTime(lerp(.25,1,st.t/LIMIT));
   beacon.visible=arrow.visible=true;{const a=Math.atan2(e.x-st.x,e.z-st.z);beacon.position.set(e.x,.24,e.z);beacon.scale.setScalar(3+Math.sin(st.t*3)*.2);arrow.position.set(st.x+Math.sin(a)*4.6,.25+st.y,st.z+Math.cos(a)*4.6);arrow.scale.setScalar(2.1);arrow.rotation.y=a}arrow.visible=st.view!=2&&d>25;
   if(d<9&&st.y<4&&Math.abs(st.v)<6){st.i++;tone([[523,0],[659,.12],[784,.24]],.35,'triangle',.3);if(st.i>=E.length)return finish(true);say(e.d);showTask()}else if(d<14&&Math.abs(st.v)>=6&&st.y<4)say('Slow down to stop here',900);
   if(left<=0)return finish(false)}
  const own=lf&&life.step(dt);
  if(eg&&!v)eg.gain.setTargetAtTime(0,ac.currentTime,.1);if(eg&&v){eng.frequency.setTargetAtTime(46+Math.abs(st.v)*5,ac.currentTime,.08);eg.gain.setTargetAtTime(.09+Math.abs(st.v)*.004,ac.currentTime,.1)}
  if(!own){U.clr.value=0;camera(dt)}{const k=life.war.shake;if(k>.004){cam.position.x+=(Math.random()-.5)*k;cam.position.y+=(Math.random()-.5)*k;cam.rotation.z+=(Math.random()-.5)*k*.12}}if((mapT-=dt)<=0){mapT=.12;drawMap()}
  if(!own&&!st.fly&&!road&&Math.abs(st.v)>3)cam.position.y+=Math.sin(performance.now()/28)*.03}
 else{beacon.visible=arrow.visible=false;if(eg)eg.gain.value=0}
 const pk=!lf||life.on!='van',V0=pk?life.van:st,vv=pk?0:st.v;van.visible=lf&&!!(life.G.hasVan||life.race);{const h=lf&&life.on=='car'?life.mine:null,o=h?h.g:van;if(van.beam.parent!==o)o.add(van.beam,van.beam.target);if(h){h.steer=steer;h.y=0}}van.position.set(V0.x,pk?.18:st.y+.18,V0.z);van.beam.position.y=1.1+hill(V0.x,V0.z);van.rotation.set(-clamp(hv*.03,-.3,.3),V0.h,-steer*vv*(st.y>1?.012:.0022),'YXZ');for(const w of wheels){w.w.rotation.x+=vv*dt/.36*(w.w.rotation.y?-1:1);if(w.f)w.h.rotation.y=steer*.45}
 van.tail.emissiveIntensity=braking||keys[' ']?2.5:.3+night;van.head.emissiveIntensity=.4+night*2;van.beam.intensity=lf&&drv()?night*90:0;
 if(play){const v=drv(),r=!v&&life.on!='foot',mc=mine();cars.on=!(lf&&(life.shabbos||life.G.dow==6&&0));Object.assign(cars.van,{v:v?st.v:0});Object.assign(cars.van,pk?{px:life.van.x,pz:life.van.z,h:life.van.h}:{px:st.x,pz:st.z,h:st.h});cars.van.soft=lf&&life.race?.25:1;if(!van.visible)cars.van.dmg=0;cars.step(lf&&life.busy()?0:dt,v?{solid:1,driving:1,car:mc,m:mc.m,r:.98,l:1.3}:r?{solid:1,m:.35,r:.6,l:.5,walk:Math.abs(st.v)}:{solid:1,m:.09,r:.35,l:0,walk:lf?life.speed():0})}
 if(!play){cars.on=true;cars.step(dt,{solid:0});life.idle(dt)}else life.plates(dt);clutter.step(play&&life.busy()?0:dt,play?st.x:cam.position.x*.5+st.x*.5,play?st.z:cam.position.z*.5+st.z*.5);
 if(play&&!life?.room)campus.gate?.step(life?.busy()?0:dt,st,!lf||life.on!='foot',cars,noise);people(dt);traffic(dt);U.time.value+=dt;detail(play?st.x:cam.position.x*.45+st.x*.55,play?st.z:cam.position.z*.45+st.z*.55,dt);const f=ct.set(st.x,st.y,st.z),g=Math.round(f.x/4)*4,k=Math.round(f.z/4)*4;const hy=hill(g,k);sun.target.position.set(g,hy,k);sun.position.set(g,hy,k).addScaledVector(sunDir.y<.12?new T.Vector3(sunDir.x,.12,sunDir.z):sunDir,320);sky.position.copy(cam.position)}
// ---- the title: the whole map from above, turning slowly. One full turn is the length of the film, so it joins up with itself ----
const TURN=72,TC=[120,-10];let tT=0,tF=0;const TB=new T.Vector3();
// three shots of seven seconds, all turning at one speed and looking down at one angle: the whole yishuv, the yeshiva, the makolet
const SHOTS=[{c:TC,r:900,pr:1330,s:950,n:20},{c:[2,-72],r:215,pr:300,s:270,n:3},{c:[-278,-46],r:88,pr:126,s:125,n:1}],SHOT=7;let shot=-1,fog0=0;const NR0=U.nearR.value;
function title(dt){const port=cam.aspect<.8;if(!tF++){setTime(.3,1);fog0=S.fog.density;sun.shadow.mapSize.set(4096,4096);sun.shadow.map?.dispose();sun.shadow.map=null}tT+=dt;const k=Math.floor(tT/SHOT+1e-6)%3,q=SHOTS[k],[cx,cz]=q.c,a=(tT-Math.floor(tT/SHOT+1e-6)*SHOT)/TURN*TAU+.5,r=port?q.pr:q.r,h=r*(port?1720/1330:690/900),y=hill(cx,cz);
 if(k!=shot){shot=k;S.fog.density=fog0*(k?.5:port?.6:1);const c=sun.shadow.camera;c.left=c.bottom=-q.s;c.right=c.top=q.s;c.near=-1400;c.far=2600;c.updateProjectionMatrix();sun.shadow.normalBias=k?.25:.9;tF=1;U.nearR.value=k?(k==1?330:220):NR0;F.last=null}
 TB.set(cx,y-70*r/900*(port?900/1330:1),cz);cam.position.set(cx+Math.sin(a)*r,y+h,cz+Math.cos(a)*r);cam.fov=port?58:46;cam.near=q.n;cam.updateProjectionMatrix();cam.lookAt(TB);const X0=st.x,Z0=st.z;st.x=cx+Math.sin(a)*60*r/900;st.z=cz+Math.cos(a)*60*r/900;step(dt);st.x=X0;st.z=Z0;for(const[m]of props)m.visible=true;for(const c of chunks)for(const m of c.ms)m.visible=true;solid.check();U.hk.value=1;sky.position.copy(cam.position);if(tF++%48==1)R.shadowMap.needsUpdate=true;R.render(S,cam)}
function loop(now){requestAnimationFrame(loop);const raw=(now-last)/1000;last=now;if(document.hidden)return;if(st.mode=='menu')return;// the title is a film of its own: nothing is drawn behind it
 // drop resolution if the phone can't keep up
 // hold a steady frame rate: trade resolution and drawing distance first, and give them back when there is room
 if(raw<.25&&++frames>40){slow=slow?slow*.95+raw*.05:raw;if(slow>.0225&&frames>45&&(pr>LOW||Q>.5)){Q=Math.max(.5,Q*.84);const p=Math.max(LOW,pr*clamp(Math.sqrt(.018/slow),.72,.9));if(p!=pr){pr=p;R.setPixelRatio(pr);size()}frames=0;slow=0;if((pr<PR*.7||pr==LOW)&&sun.shadow.mapSize.x>1024)SH=4,sun.shadow.mapSize.set(1024,1024),sun.shadow.map?.dispose(),sun.shadow.map=null}else if(slow<.0185&&frames>420&&up<3&&pr<PR){up++;pr=Math.min(PR,pr*1.12);Q=Math.min(1,Q*1.1);R.setPixelRatio(pr);size();frames=0;slow=0}}
 if(++fN%SH==0||life?.room)R.shadowMap.needsUpdate=true;
 let dt=Math.min(raw,.1);while(dt>0){const d=Math.min(dt,.034);step(d);dt-=d}const rs=life.room?life.room.S:S;solid.check();U.hk.value=life.room?0:1;if(!life.room)seen.hide(cam);R.render(rs,cam);seen.show()}
await tick(.84);dress0();await tick(.87);
cars=createCars({S,st,M,carKit,simpleWheel,vc,darkM,CM,hi,bCells,key,inPoly,segD,parked,folk,near,fine,circles,sound:thud,hit:(F,q,c)=>{knocked(F);life.war.crashed(F,c)},blast:(...a)=>life?.war.blast(...a),onfire:c=>life?.war.onfire(c),ran:(v,d)=>{WX.dir=d;life.war.runDown(v)},sweep:c=>clutter.sweep({x:c.x,z:c.z,h:c.h,l:c.L,w:c.W,vx:c.vx,vz:c.vz},(p,F)=>{const k=1-Math.min(.5,p.k.m/(p.k.m+1.1));c.vx*=k;c.vz*=k;if(F>4&&p.k.m>.1&&Math.hypot(c.x-st.x,c.z-st.z)<80)thud(F*.5)}),honk:c=>tone([[415,0],[523,0]],.3,'square',.04)});
cars.van=new cars.Car('van',0xf4f4f2,{group:van,body:van.bd,parts:van.pt,wheels});
{const wl=(p,h)=>{};clutter=createProps({S,TX,hi,rnd,blds,bCells,key,inPoly,segD,near,M,SP,glowMat,wall:wl,zones,F,C})}
shrubs({F,rnd,free:(x,z,r)=>free(x,z,r)&&!clutter.inYard(x,z)&&!['lot','lot2','yard','plaza','stones'].some(k=>inPoly(x,z,M.places[k])),land,near,lx,hx,lz,hz,all:1,C});
const glowT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const k=c.getContext('2d'),g=k.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.3,'rgba(255,220,150,.8)');g.addColorStop(1,'rgba(255,160,60,0)');k.fillStyle=g;k.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
const WX={shabStreet,cars,clutter,walkers:folk,noise,glowT,thud,tree:(x,z,r)=>{for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const t of F.cells.get((Math.floor(x/40)+i)+','+(Math.floor(z/40)+j))||[])if(Math.hypot(t.x-x,t.z-z)<r)return t},dir:[0,1]};
// soft light for polished things indoors: pale walls, a bright ceiling strip, a window
const indoor=(()=>{const q=new T.Scene(),m=(c,k=1)=>noHill(new T.MeshBasicMaterial({color:C(c).multiplyScalar(k),side:T.DoubleSide})),w=(W,H,x,y,z,rx,ry,mt)=>{const o=new T.Mesh(new T.PlaneGeometry(W,H),mt);o.position.set(x,y,z);o.rotation.set(rx,ry,0);q.add(o)};w(12,12,0,3,0,Math.PI/2,0,m(0xb9b6ae));w(12,12,0,-3,0,Math.PI/2,0,m(0x55524c));for(const[x,z,r]of[[0,-6,0],[0,6,0],[-6,0,Math.PI/2],[6,0,Math.PI/2]])w(12,6,x,0,z,0,r,m(0x8f8c84));for(const x of[-3,0,3])w(1.1,5,x,2.95,0,Math.PI/2,0,m(0xffffff,7));w(4,2.4,0,.6,-5.9,0,0,m(0xe8f2ff,3));return pm.fromScene(q,.03,.1,50).texture})();
life=createLife({...WX,indoor,get dir(){return WX.dir},S,cam,st,keys,joy,near,inPoly,segD,bCells,key,blds,parked,M,SP,say,tone,E,LIMIT,beacon,arrow,hi,touch,showTask,
 wall:(p,h)=>{const[a,b]=p,l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=(b[1]-a[1])/l*.1,nz=-(b[0]-a[0])/l*.1;addB(4,[[a[0]+nx,a[1]+nz],[b[0]+nx,b[1]+nz],[b[0]-nx,b[1]-nz],[a[0]-nx,a[1]-nz]],{wall:1}).h=h;blds.pop()},
 sky:m=>m<700?setTime(m<395?clamp(1+(395-m)/90,1,1.3):1-((m-395)/305)**.6,1):setTime(clamp((m-700)/310,0,1.3)),repair:()=>{cars.van.dmg&&cars.van.repair();cars.sweep();clutter.reset()},mode:()=>{$('hud').dataset.on=drv()?'van':life.on=='foot'?'foot':'ride';if(drv())camH=st.h},fix:()=>act.fix(),camSnap:()=>{camH=st.h},resign:()=>{area=null}});
await tick(.93);F.build();await tick(.95);
S.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh)o.frustumCulled=false});
matte(S);let solid,seen;{const k=st.mode;const b0=survey(S);cam.position.set(st.x,hill(st.x,st.z)+4,st.z);step(.03);step(.03);step(.03);const cs=new Set(chunks.flatMap(c=>c.ms)),gr=new Set([van,beacon,arrow,sky]);const bt=performance.now();solid=bake(S,b0,{hill,skip:o=>gr.has(o)||cs.has(o)});seen=sight(S,solid.out,hill);window.BT=performance.now()-bt;st.mode=k}
{// draw one frame out of sight, so that nothing has to be compiled when the game starts
 const m=st.mode;cam.position.set(st.x,hill(st.x,st.z)+4,st.z);step(.016);R.shadowMap.needsUpdate=true;try{await R.compileAsync(S,cam)}catch{}await tick(.98);U.hk.value=1;if(comp)comp.render();else R.render(S,cam);st.mode=m}
window.READY=true;setTimeout(()=>{try{localStorage.removeItem(KT)}catch{}},6000);furnish('boulder',[...campus.BLD,...ROCKS],S,0);furnish('picnic',campus.TABLES,S,0);setTimeout(warm,1500);window.GAME={way,solid,seen,film:(t,d=0)=>{window.FILMING=1;tT=t-d;title(d)},circles,areaAt,hill,cam,st,E,step,near,joy,keys,R,begin,M,free,setTime,scene:S,life,van,cars,clutter,walkers:folk,drv};
const boot=d=>{if(d?.mode=='life')begin('life');};
window.LOAD?.(1);if(life.saved)$('goL').textContent='Continue';$('how').textContent=touch?'Your progress is saved on this phone.':'WASD or arrows to move, E to do things, F for cars, X to punch or fire, G for the rifle, Q for the menu, M for the map.';
window.claude?.hot?.snapshot?.(()=>({...st}));window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
last=performance.now();requestAnimationFrame(loop);if(window.GO&&st.mode=='menu')begin();
