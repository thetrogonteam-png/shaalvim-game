// Graphics toolkit: textures, terrain lookup, trees, vehicles, people.
import * as T from 'three';
const TAU=Math.PI*2,lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
// files the page has already started fetching while the title plays
export const PRE=u=>{const p=window.EARLY?.[u];if(p){delete window.EARLY[u];return p.catch(()=>fetch(u))}return fetch(u)};
export const U={eye:{value:new T.Vector3()},nearR:{value:80},time:{value:0},hmap:{value:null},hbox:{value:new T.Vector4()},pmap:{value:null},pbox:{value:new T.Vector4()},hk:{value:1},clr:{value:0}};

// ---------- terrain heights, digitised from 10 m contours ----------
let D;const BASE=190;
export async function loadTerrain(pads=[]){
 const j=await(await PRE('dem.json')).json(),b=atob(j.d),n=j.w*j.h,src=new Float32Array(n);for(let i=0;i<n;i++)src[i]=(b.charCodeAt(i*2)|b.charCodeAt(i*2+1)<<8)/50+100-BASE;
 // smooth cubic upsampling to 8 m so slopes have no creases
 const w=(j.w-1)*2+1,h=(j.h-1)*2+1,g=new Float32Array(w*h),at=(x,y)=>src[clamp(y,0,j.h-1)*j.w+clamp(x,0,j.w-1)],cu=(a,b,c,d,t)=>b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)));
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const X=x>>1,Y=y>>1,tx=(x&1)/2,ty=(y&1)/2,r=[];for(let k=-1;k<3;k++)r.push(cu(at(X-1,Y+k),at(X,Y+k),at(X+1,Y+k),at(X+2,Y+k),tx));g[y*w+x]=cu(...r,ty)}
 // level the ground under courts, easing back into the slope around them
 for(const q of pads){let s=0,n=0;const on=(x,y)=>{const X=j.x0+x*j.st/2-q.c[0],Z=j.z0+y*j.st/2-q.c[1];return Math.max(Math.abs(X*q.u[0]+Z*q.u[1])-q.a,Math.abs(X*q.v[0]+Z*q.v[1])-q.b)};for(let k=0;k<2;k++)for(let y=0;y<h;y++)for(let x=0;x<w;x++){const d=on(x,y);if(!k){if(d<4){s+=g[y*w+x];n++}}else if(d<q.m+q.f){const t=clamp((d-q.m)/q.f,0,1),e=t*t*(3-2*t);g[y*w+x]=lerp(s/n,g[y*w+x],e)}}}
 const half=new Uint16Array(w*h);for(let i=0;i<g.length;i++){half[i]=T.DataUtils.toHalfFloat(g[i]);g[i]=T.DataUtils.fromHalfFloat(half[i])}
 const t=new T.DataTexture(half,w,h,T.RedFormat,T.HalfFloatType);t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;
 D={g,w,h,x0:j.x0,z0:j.z0,st:j.st/2,x1:j.x0+(w-1)*j.st/2,z1:j.z0+(h-1)*j.st/2};U.hmap.value=t;U.hbox.value.set(D.x0,D.z0,1/(D.st*w),1/(D.st*h));return D}
let P0=null;
// a finer height map laid over one part of the terrain
export function layPatch(p){P0=null;const n=p.w*p.h,q=new Uint16Array(n);for(let i=0;i<n;i++){q[i]=T.DataUtils.toHalfFloat(p.d[i]);p.d[i]=T.DataUtils.fromHalfFloat(q[i])}const t=new T.DataTexture(q,p.w,p.h,T.RedFormat,T.HalfFloatType);t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;U.pmap.value=t;U.pbox.value.set(p.x0,p.z0,1/(p.st*p.w),1/(p.st*p.h));P0=p}
const fineH=(x,z)=>{const u=(x-P0.x0)/P0.st,v=(z-P0.z0)/P0.st;if(u<0||v<0||u>=P0.w-1||v>=P0.h-1)return 0;const i=u|0,j=v|0,a=u-i,b=v-j,k=j*P0.w+i,g=P0.d;return(g[k]*(1-a)+g[k+1]*a)*(1-b)+(g[k+P0.w]*(1-a)+g[k+P0.w+1]*a)*b};
export const hill=(x,z)=>(P0?fineH(x,z):0)+hill0(x,z);
const hill0=(x,z)=>{const u=clamp((x-D.x0)/D.st,0,D.w-1.001),v=clamp((z-D.z0)/D.st,0,D.h-1.001),i=u|0,j=v|0,a=u-i,b=v-j,k=j*D.w+i,g=D.g;return(g[k]*(1-a)+g[k+1]*a)*(1-b)+(g[k+D.w]*(1-a)+g[k+D.w+1]*a)*b};
// every material lifts its vertices onto the terrain
T.ShaderChunk.common+=`
#ifndef HILL_DEF
#define HILL_DEF
uniform sampler2D hmap,pmap;uniform vec4 hbox,pbox;uniform float hk;
float hillH(vec2 p){vec2 q=(p-pbox.xy)*pbox.zw+.25*pbox.zw;return hk*(texture2D(hmap,(p-hbox.xy)*hbox.zw*1.+.5*hbox.zw*8.).r+(q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.?texture2D(pmap,q).r:0.));}
#endif
`;
T.ShaderChunk.project_vertex=`
vec4 mvPosition=vec4(transformed,1.);
#ifdef USE_INSTANCING
mvPosition=instanceMatrix*mvPosition;
#endif
#ifdef NOHILL
mvPosition=modelViewMatrix*mvPosition;
#else
mvPosition=modelMatrix*mvPosition;mvPosition.y+=hillH(mvPosition.xz);mvPosition=viewMatrix*mvPosition;
#endif
gl_Position=projectionMatrix*mvPosition;`;
T.ShaderChunk.worldpos_vertex=T.ShaderChunk.worldpos_vertex.replace('worldPosition = modelMatrix * worldPosition;',`worldPosition = modelMatrix * worldPosition;
#ifndef NOHILL
worldPosition.y+=hillH(worldPosition.xz);
#endif`);
// Rough things reflect the sky as one even glow: the light already worked out for their colour serves for that too, which spares every pixel a second look-up.
T.ShaderChunk.lights_fragment_maps=T.ShaderChunk.lights_fragment_maps.replace(/radiance \+= getIBLRadiance\( geometryViewDir, geometryNormal, material\.roughness \);/,`#ifdef MATTE
radiance+=iblIrradiance*RECIPROCAL_PI;
#else
radiance+=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness);
#endif`);
export const matte=S=>{let n=0;S.traverse(o=>{for(const m of[].concat(o.material||[]))if(m.isMeshStandardMaterial&&m.roughness>=.8&&!(m.metalness>.08)&&!m.roughnessMap&&!/^smart/.test(m.customProgramCacheKey?.()||'')&&!('MATTE'in(m.defines||{}))){m.defines={...m.defines,MATTE:''};n++}});return n};
const base=s=>{s.uniforms.hmap=U.hmap;s.uniforms.hbox=U.hbox;s.uniforms.pmap=U.pmap;s.uniforms.pbox=U.pbox;s.uniforms.hk=U.hk};
T.Material.prototype.onBeforeCompile=base;
export const hook=(m,f,key)=>{m.onBeforeCompile=s=>{base(s);f(s)};m.customProgramCacheKey=()=>key;return m};
export const noHill=m=>{m.defines={...m.defines,NOHILL:''};return m};

// ---------- what a thing is made of ----------
// 0 plain, 1 steel, 2 wood, 3 stone, 4 rubber or dark plastic, 5 gloss paint, 6 dirt or cloth. Guessed from the colour unless the maker says.
const KC=new T.Color();
export const kindOf=h=>{if(typeof h!='number')h=h?.isColor?h.getHex():0xffffff;const r=(h>>16&255)/255,g=(h>>8&255)/255,b=(h&255)/255,M=Math.max(r,g,b),m=Math.min(r,g,b),s=M-m,l=(M+m)/2;if(l<.17)return 4;if(s<.13&&b>=r-.004&&l>.26&&l<.86)return 1;if(r>g&&g>b&&s>.11&&l>.17&&l<.63){const H=60*(g-b)/s;if(H>14&&H<44&&s<.55)return 2}if(s<.17&&r>=b&&l>.46&&l<.87)return 3;return 0};
export const kinds=(n,h)=>new Array(n).fill(kindOf(h));
const NOISE=`float sn(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(sn(i),sn(i+vec2(1,0)),f.x),mix(sn(i+vec2(0,1)),sn(i+1.),f.x),f.y);}`;
// k fixes one kind for the whole material; without it each vertex carries its own in "mt"
export const smart=(m,k)=>{m.envMapIntensity=1.1;return hook(m,s=>{s.uniforms.kindT=kindT;
 s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>\n${k==null?'attribute float mt;':''}flat varying float vM;varying vec3 vK;`).replace('#include <begin_vertex>',`#include <begin_vertex>\nvM=floor(${k==null?'mt':k+'.'}+.5);{vec3 an=abs(normal);vec2 q=an.y>.6?position.xz:an.x>an.z?position.zy:position.xy;float z=vM==2.?.9:vM==3.?.7:vM==6.?3.:vM==5.?.8:vM==1.?1.6:1.1;vK=vec3(q*z,vM);}`);
 s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nprecision highp sampler2DArray;uniform sampler2DArray kindT;flat varying float vM;varying vec3 vK;`).replace('#include <color_fragment>',`#include <color_fragment>
  vec3 kd=texture(kindT,vK).rgb*2.;diffuseColor.rgb*=mix(vec3(1.),kd,vM==1.||vM==5.?.7:1.);if(vM==1.)diffuseColor.rgb=min(diffuseColor.rgb*1.2+.04,vec3(.9));`)
 .replace('#include <roughnessmap_fragment>',`float roughnessFactor=vM==1.?.3+.12*kd.g:vM==2.?.42+.2*kd.g:vM==3.?.95:vM==4.?.6:vM==5.?.12+.14*kd.g:vM==6.?1.:roughness;`)
 .replace('#include <metalnessmap_fragment>',`float metalnessFactor=vM==1.?.9:vM==5.?.12:vM==0.?metalness:0.;`)},'smart'+(k??''))};

// branches between the camera and the person you're following dissolve
const clearView=s=>{s.uniforms.clr=U.clr;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float clr;').replace('#include <alphatest_fragment>',`#include <alphatest_fragment>
#ifndef NOCLR
if(vViewPosition.z<clr*(.8+.2*fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.99,78.23)))*43758.5)))discard;
#endif`)};

// ---------- textures ----------
export const tex=async(u,srgb,rep=true)=>{const b=await(await PRE('tex/'+u)).blob(),i=new Image(),o=URL.createObjectURL(b);await new Promise((a,r)=>{i.onload=a;i.onerror=r;i.src=o});const t=new T.Texture(i);if(srgb)t.colorSpace=T.SRGBColorSpace;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;t.needsUpdate=true;return t};
// Real photographs (Poly Haven and ambientCG, public domain), brought to a middle grey so they take on whatever colour lies under them.
const PH={};export const kindT={value:null};export async function loadPhotos(low){const N=['conc','lime','plas','grime'],[k,...L]=await Promise.all(['kinds',...N.map(n=>'ph_'+n)].map(async n=>{const b=await(await PRE('tex/'+n+'.jpg')).blob(),i=new Image();i.src=URL.createObjectURL(b);await i.decode();return i}));N.forEach((n,i)=>PH[n]=L[i]);
 const S=low?256:512,c=document.createElement('canvas');c.width=S*7;c.height=S;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(k,0,0,S*7,S);const d=new Uint8Array(S*S*4*7);for(let i=0;i<7;i++)d.set(g.getImageData(i*S,0,S,S).data,i*S*S*4);const t=new T.DataArrayTexture(d,S,S,7);t.wrapS=t.wrapT=T.RepeatWrapping;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.anisotropy=4;t.needsUpdate=true;kindT.value=t}
// lay a piece of photograph over part of a canvas, keeping the colour underneath
export const photo=(g,n,x=0,y=0,w=g.canvas.width,h=g.canvas.height,a=1,z=1)=>{const p=PH[n];if(!p)return;const W=Math.min(512,w*z),H=Math.min(512,h*z);g.save();g.globalCompositeOperation='hard-light';g.globalAlpha=a;g.drawImage(p,rnd()*(512-W),rnd()*(512-H),W,H,x,y,w,h);g.restore()};
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d',{willReadFrequently:true})]};
const ct=(c,srgb)=>{const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
export function normalFrom(c,k){const w=c.width,h=c.height,s=c.getContext('2d').getImageData(0,0,w,h).data,[o,g]=canvas(w,h),d=g.createImageData(w,h),H=(x,y)=>s[(((y+h)%h)*w+(x+w)%w)*4]/255;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const dx=(H(x-1,y)-H(x+1,y))*k,dy=(H(x,y+1)-H(x,y-1))*k,l=Math.hypot(dx,dy,1),i=(y*w+x)*4;d.data[i]=(dx/l*.5+.5)*255;d.data[i+1]=(dy/l*.5+.5)*255;d.data[i+2]=(1/l*.5+.5)*255;d.data[i+3]=255}g.putImageData(d,0,0);return ct(o)}
const speck=(g,w,h,n,a,lo=0,hi=255)=>{for(let i=0;i<n;i++){const v=lerp(lo,hi,rnd())|0;g.fillStyle=`rgba(${v},${v},${v},${a})`;g.fillRect(rnd()*w,rnd()*h,1+rnd()*2.5,1+rnd()*2.5)}};
// facade: four bays by two storeys, with recessed windows, shutters, sills, stains
export function facade(stone){
 const W=1024,H=512,[c,g]=canvas(W,H),[hc,q]=canvas(W,H),[rc,r]=canvas(W,H),[ec,e]=canvas(W,H);
 g.fillStyle='#e9e7e2';g.fillRect(0,0,W,H);for(let i=0;i<2;i++)photo(g,'plas',i*512,0,512,512,1);for(let i=0;i<2;i++)photo(g,'grime',i*512,0,512,512,.22);q.fillStyle='#b0b0b0';q.fillRect(0,0,W,H);r.fillStyle='rgb(0,235,0)';r.fillRect(0,0,W,H);e.fillStyle='#000';e.fillRect(0,0,W,H);
 for(let i=0;i<2;i++)photo(q,'plas',i*512,0,512,512,.8);
 for(let i=0;i<60;i++){const x=rnd()*W,y=rnd()*H,l=30+rnd()*120,k=g.createLinearGradient(0,y,0,y+l);k.addColorStop(0,'rgba(120,108,90,.07)');k.addColorStop(1,'rgba(120,108,90,0)');g.fillStyle=k;g.fillRect(x,y,2+rnd()*10,l)}
 if(stone){for(let y=0,j=0;y<H;y+=32,j++)for(let x=(j%2)*-26;x<W;x+=52+0){const v=205+rnd()*45|0;g.fillStyle=`rgba(${v},${v*.93|0},${v*.8|0},.75)`;g.fillRect(x+1,y+1,50,30);photo(g,'lime',x+1,y+1,50,30,.9,1.5);q.fillStyle=`rgb(${150+rnd()*60|0},0,0)`;q.fillRect(x+2,y+2,48,28);q.strokeStyle='#505050';q.lineWidth=2;q.strokeRect(x,y,52,32)}}
 for(let b=0;b<4;b++)for(let s=0;s<2;s++){const X=b*256,Y=s*256,gr=s==1; // lower row of the canvas is the ground storey
  let x=X+78,y=Y+62,w=100,h=112;const kind=(b+s*2)%4;
  if(gr&&b==1){x=X+84;y=Y+58;w=88;h=198}else if(kind==3){x=X+102;y=Y+70;w=52;h=62}else if(kind==2){x=X+58;w=140}
  const door=gr&&b==1;
  g.fillStyle='rgba(60,50,40,.28)';g.fillRect(x-7,y-7,w+14,h+13);q.fillStyle='#d8d8d8';q.fillRect(x-9,y-9,w+18,h+18);q.fillStyle='#202020';q.fillRect(x,y,w,h);
  if(door){g.fillStyle='#5b4433';g.fillRect(x,y,w,h);r.fillStyle='rgb(0,140,0)';r.fillRect(x,y,w,h);q.fillStyle='#3c3c3c';q.fillRect(x+3,y+3,w-6,h);for(const p of[[12,14,64,60],[12,86,64,92]]){g.fillStyle='rgba(0,0,0,.22)';g.fillRect(x+p[0],y+p[1],p[2],p[3]);q.fillStyle='#1c1c1c';q.fillRect(x+p[0],y+p[1],p[2],p[3])}g.fillStyle='#c9b27a';g.fillRect(x+74,y+96,6,14);continue}
  const k=g.createLinearGradient(x,y,x+w*.4,y+h);k.addColorStop(0,'#5b7386');k.addColorStop(.5,'#2b3a47');k.addColorStop(1,'#17212a');g.fillStyle=k;g.fillRect(x,y,w,h);r.fillStyle='rgb(0,28,150)';r.fillRect(x,y,w,h);
  g.fillStyle='rgba(236,230,215,.5)';g.fillRect(x+3,y+3,w*.2,h-6);g.fillRect(x+w*.82,y+3,w*.16,h-6);
  const sh=[.46,.12,.3,0][(b*3+s)%4]*h;if(sh){g.fillStyle='#d9d5cc';g.fillRect(x,y,w,sh);r.fillStyle='rgb(0,170,0)';r.fillRect(x,y,w,sh);for(let z=0;z<sh;z+=6){g.fillStyle='rgba(70,65,55,.35)';g.fillRect(x,y+z,w,1.6);q.fillStyle=z/6%2?'#4a4a4a':'#606060';q.fillRect(x,y+z,w,5)}}
  g.fillStyle='#efede8';r.fillStyle='rgb(0,120,40)';q.fillStyle='#585858';for(const f of[[0,0,w,5],[0,h-5,w,5],[0,0,5,h],[w-5,0,5,h],[w/2-3,sh,6,h-sh]])for(const z of[g,r,q])z.fillRect(x+f[0],y+f[1],f[2],f[3]);
  g.fillStyle='#d6cfc0';g.fillRect(x-12,y+h+3,w+24,9);g.fillStyle='rgba(50,40,30,.35)';g.fillRect(x-12,y+h+12,w+24,5);q.fillStyle='#ffffff';q.fillRect(x-12,y+h+3,w+24,9);
  if((b*5+s*3)%4!=1){const l=e.createLinearGradient(x,y,x,y+h);l.addColorStop(0,'#ffd596');l.addColorStop(1,'#c98435');e.fillStyle=l;e.fillRect(x+5,y+Math.max(5,sh),w-10,h-5-Math.max(5,sh));e.fillStyle='#000';e.fillRect(x+w/2-3,y,6,h)}}
 return{map:ct(c,1),normalMap:normalFrom(hc,3.2),roughnessMap:ct(rc),metalnessMap:null,emissiveMap:ct(ec,1)}}
export function tiles(){// clay roof tiles, 8 across by 6 rows
 const N=512,[c,g]=canvas(N,N),[hc,q]=canvas(N,N),a=N/8,b=N/6;g.fillStyle='#9a8a80';g.fillRect(0,0,N,N);
 const id=q.createImageData(N,N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=(x%a)/a,v=(y%b)/b,h=(Math.pow(Math.sin(u*Math.PI),.7)*.72+.1)*(.55+.45*v)*255,i=(y*N+x)*4;id.data[i]=id.data[i+1]=id.data[i+2]=h;id.data[i+3]=255}q.putImageData(id,0,0);
 for(let j=0;j<6;j++)for(let i=0;i<8;i++){const v=205+rnd()*50,x=i*a,y=j*b,k=g.createLinearGradient(x,0,x+a,0);k.addColorStop(0,`rgb(${v*.42|0},${v*.4|0},${v*.38|0})`);k.addColorStop(.3,`rgb(${v|0},${v*.97|0},${v*.94|0})`);k.addColorStop(.7,`rgb(${v*.98|0},${v*.94|0},${v*.9|0})`);k.addColorStop(1,`rgb(${v*.42|0},${v*.4|0},${v*.38|0})`);g.fillStyle=k;g.fillRect(x,y,a,b);const m=g.createLinearGradient(0,y,0,y+b);m.addColorStop(0,'rgba(20,10,5,.55)');m.addColorStop(.18,'rgba(20,10,5,0)');g.fillStyle=m;g.fillRect(x,y,a,b)}photo(g,'conc',0,0,N,N,.8);photo(g,'grime',0,0,N,N,.6);
 return{map:ct(c,1),normalMap:normalFrom(hc,4)}}
export function pavers(){const N=256,[c,g]=canvas(N,N),[hc,q]=canvas(N,N);g.fillStyle='#8d8780';g.fillRect(0,0,N,N);q.fillStyle='#333';q.fillRect(0,0,N,N);for(let y=0,j=0;y<N;y+=32,j++)for(let x=-32*(j%2);x<N;x+=64){const v=200+rnd()*55|0;for(const X of[x,x+N]){g.fillStyle=`rgb(${v},${v*.97|0},${v*.94|0})`;g.fillRect(X+1.5,y+1.5,61,29);photo(g,'conc',X+1.5,y+1.5,61,29,1,1.6);q.fillStyle='#bbb';q.fillRect(X+2,y+2,60,28)}}photo(q,'conc',0,0,N,N,.6);return{map:ct(c),normalMap:normalFrom(hc,2.4)}}
export function masonry(){const W=512,H=256,[c,g]=canvas(W,H),[hc,q]=canvas(W,H);g.fillStyle='#a99c84';g.fillRect(0,0,W,H);q.fillStyle='#222';q.fillRect(0,0,W,H);for(let y=0,j=0;y<H;y+=H/5,j++){let x=-rnd()*40;const st=x;while(x<W+st){const w=Math.min(46+rnd()*50,W+st-x);const v=.82+rnd()*.22;for(const X of[x,x+W]){g.fillStyle=`rgb(${230*v|0},${214*v|0},${180*v|0})`;g.fillRect(X+2,y+2,w-4,H/5-4);photo(g,'lime',X+2,y+2,w-4,H/5-4,1,1.5);q.fillStyle=`rgb(${150+rnd()*90|0},0,0)`;q.fillRect(X+3,y+3,w-6,H/5-6)}x+=w}}photo(q,'lime',0,0,W,H,.9);return{map:ct(c,1),normalMap:normalFrom(hc,4)}}

// ground: a painted colour map, given close-up texture by tiling photos of soil and grass
export function groundMat(map,G,o={}){const m=new T.MeshStandardMaterial({map,roughness:1,envMapIntensity:.55,...o});return hook(m,s=>{Object.assign(s.uniforms,{gT:{value:G.grass},dT:{value:G.dirt},nT:{value:G.dirtN}});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 wp;varying float wd;').replace('#include <project_vertex>','#include <project_vertex>\nwp=(modelMatrix*vec4(transformed,1.)).xz;wd=-mvPosition.z;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D gT,dT,nT;varying vec2 wp;varying float wd;').replace('#include <map_fragment>',`#include <map_fragment>
  float gr=smoothstep(.98,1.2,diffuseColor.g/(diffuseColor.r+.004)),nr=exp(-wd*.012);
  vec3 d1=mix(texture2D(dT,wp*.31).rgb,texture2D(gT,wp*.36).rgb,gr)*2.,d2=mix(texture2D(dT,wp.yx*.043+.3).rgb,texture2D(gT,wp.yx*.031).rgb,gr)*2.;
  diffuseColor.rgb*=mix(vec3(1.),d1,.4+.55*nr)*mix(vec3(1.),d2,.4);
  // nothing here is a lawn: weeds come and go, dry stalks, bare earth and last year's leaves between them
  if(gr>.01){float a1=texture2D(dT,wp*.021+.13).g,a2=texture2D(gT,wp.yx*.083+.4).g,a3=texture2D(dT,wp*.17+.6).r,bare=smoothstep(.02,.2,a1*.55+a2*.25+a3*.3-.47)*gr;vec3 soil=vec3(.30,.225,.155)*texture2D(dT,wp*.31).rgb*2.2;float gy=dot(diffuseColor.rgb,vec3(.3,.55,.15));diffuseColor.rgb=mix(mix(diffuseColor.rgb,vec3(gy)*vec3(1.04,1.08,.5),gr*(.1+.4*a2)),soil,bare*.6);}`).replace('#include <normal_fragment_maps>',`vec3 dn=texture2D(nT,wp*.31).xyz*2.-1.;normal=normalize(normal+(viewMatrix*vec4(dn.x,0.,-dn.y,0.)).xyz*.5*nr);`)},'ground')}
// roads, paving, plaster and roofs take their pattern from world position; upright faces are mapped by height
export function pavedMat(color,G,kind,o={}){const pv=kind=='pave',m=new T.MeshStandardMaterial({color,roughness:.9,side:T.DoubleSide,polygonOffset:true,envMapIntensity:pv?.7:.8,...o});return hook(m,s=>{Object.assign(s.uniforms,{dT:{value:pv?G.pave.map:kind=='tar'?G.tar:G.wall||G.dirt},nT:{value:pv?G.pave.normalMap:G.dirtN},bT:{value:G.dirt}});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 wp;varying float wd,up;').replace('#include <project_vertex>',`#include <project_vertex>
  {vec4 w0=vec4(transformed,1.);vec3 n0=normal;
  #ifdef USE_INSTANCING
  w0=instanceMatrix*w0;n0=mat3(instanceMatrix)*n0;
  #endif
  w0=modelMatrix*w0;n0=normalize(mat3(modelMatrix)*n0);up=abs(n0.y);wp=up>.6?w0.xz:vec2(dot(w0.xz,vec2(n0.z,-n0.x)),w0.y);wd=-mvPosition.z;}`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D dT,nT,bT;varying vec2 wp;varying float wd,up;').replace('#include <map_fragment>',pv?`diffuseColor.rgb*=mix(vec3(.82),texture2D(dT,wp*.3125).rgb*vec3(2.35,2.6,2.7),exp(-wd*.02))*(texture2D(bT,wp*.05).g*.6+.7);`:kind=='wall'?`diffuseColor.rgb*=mix(1.,texture2D(dT,wp*.45).g*2.,.55)*mix(1.,texture2D(dT,wp*.043).g*2.,.3);`:`float g1=texture2D(dT,wp*.42).g*2.,g2=texture2D(dT,wp.yx*.037).g*2.;diffuseColor.rgb*=mix(1.,g1,.62*exp(-wd*.02))*mix(1.,g2,.3);`)
  .replace('#include <normal_fragment_maps>',`vec3 dn=texture2D(nT,wp*${pv?'.3125':'1.3'}).xyz*2.-1.;normal=normalize(normal+(viewMatrix*vec4(dn.x,0.,-dn.y,0.)).xyz*${pv?'.6':kind=='wall'?'.3':'.45'}*exp(-wd*.03)*${kind=='wall'?'1.':'step(.6,up)'});`).replace('#include <roughnessmap_fragment>',`float roughnessFactor=roughness;`)},'paved-'+kind)}

// ---------- trees ----------
export class Forest{
 constructor(S,R,hi){Object.assign(this,{S,R,hi,sp:{},last:null})}
 async init(){const N5=['oak','lime','jac','olive','pine'],[j,bark,bn,...L5]=await Promise.all([PRE('trees.json').then(r=>r.json()),tex('bark.jpg',1),tex('bark_n.jpg'),...N5.map(n=>tex(n+'.webp',1,false))]);
  const g=(q,sc)=>{const o=new T.BufferGeometry(),f=(a,k)=>new Float32Array(a.map(v=>v*k));o.setAttribute('position',new T.BufferAttribute(f(q.p,.01),3));o.setAttribute('normal',new T.BufferAttribute(f(q.n,.01),3));o.setAttribute('uv',new T.BufferAttribute(f(q.u,.01),2));o.setIndex(q.i);return o};
  const leaf={oak:'oak',lime:'lime',jac:'jac',olive:'olive',pine:'pine',bush:'oak'},T0={};N5.forEach((n,i)=>T0[n]=L5[i]);
  const barkC={oak:0xb9a68f,lime:0xb9a68f,jac:0xa89a8c,olive:0xb8ada0,pine:0xe2c0a2,bush:0x9a8a74};
  for(const[k,q]of Object.entries(j))this.add(k,g(q.b),g(q.l),T0[leaf[k]],q.h,q.w,bark,bn,barkC[k]);
  this.add('cyp',new T.CylinderGeometry(.09,.16,2,6).translate(0,1,0),this.cypress(),T0.pine,9,1.25,bark,bn,0x9a8570,0xb8c8a8);this.add('cedar',new T.CylinderGeometry(.06,.19,7.6,7).translate(0,3.8,0),this.cedar(),T0.pine,9.4,1.9,bark,bn,0xa08a74,0xc6c9a2);}
 cedar(){const P=[],N=[],V=[],I=[];for(let i=0;i<210;i++){const t=Math.pow(rnd(),1.15),y=.9+t*7.4,r=1.75*Math.pow(1-t*.96,.8)*(.35+rnd()*.72)*(.75+.35*Math.sin(y*3.1)),a=rnd()*TAU,s=(.75+rnd()*.5)*(1.15-t*.5),cx=Math.cos(a)*r*.72,cz=Math.sin(a)*r*.72,b=a+Math.PI/2+(rnd()-.5)*1.4,ux=Math.cos(b)*s*.62,uz=Math.sin(b)*s*.62,lx=Math.cos(a)*.42*s,lz=Math.sin(a)*.42*s,n=P.length/3;for(const[u,v]of[[-1,0],[1,0],[1,1],[-1,1]]){P.push(cx+ux*u+lx*v,y+v*s*.95,cz+uz*u+lz*v);const l=Math.hypot(Math.cos(a),.35,Math.sin(a));N.push(Math.cos(a)/l,.35/l,Math.sin(a)/l);V.push((u+1)/2,v)}I.push(n,n+1,n+2,n,n+2,n+3)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(V,2));g.setIndex(I);return g}
 cypress(){const P=[],N=[],V=[],I=[];for(let i=0;i<150;i++){const y=.35+Math.pow(rnd(),.9)*7.9,r=1.02*Math.pow(Math.sin(clamp((y+.5)/9.2,0,1)*Math.PI),.55)*(.55+rnd()*.4),a=rnd()*TAU,s=.85+rnd()*.5,cx=Math.cos(a)*r*.55,cz=Math.sin(a)*r*.55,b=a+Math.PI/2+(rnd()-.5),ux=Math.cos(b)*s*.6,uz=Math.sin(b)*s*.6,lx=Math.cos(a)*.28*s,lz=Math.sin(a)*.28*s,n=P.length/3;for(const[u,v]of[[-1,0],[1,0],[1,1],[-1,1]]){P.push(cx+ux*u+lx*v,y+v*s*1.35,cz+uz*u+lz*v);const l=Math.hypot(Math.cos(a),.35,Math.sin(a));N.push(Math.cos(a)/l,.35/l,Math.sin(a)/l);V.push(u*.5+.5,v)}I.push(n,n+1,n+2,n,n+2,n+3)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(V,2));g.setIndex(I);return g}
 add(k,bg,lg,map,h,w,bark,bn,bc,lt=0xffffff){
  // leaves further inside the crown are darker, and all are lit as one round mass
  {const K0=k,q=lg.attributes.position;for(let i=0;i<q.count;i+=4)for(const f of['X','Y','Z']){const G=k=>q['get'+f](k),m=(G(i)+G(i+1)+G(i+2)+G(i+3))/4;for(let k=i;k<i+4;k++)q['set'+f](k,m+(G(k)-m)*(K0=='cyp'?1:1.22))}}
  const p=lg.attributes.position,n=lg.attributes.normal,c=new Float32Array(p.count*3),cy=h*.62;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i)-cy,z=p.getZ(i),d=Math.hypot(x/w,y/(h*.42),z/w),l=Math.hypot(x,y*.8+h*.12,z)||1,a=clamp(.55+.55*d*d,.55,1.1)*(.9+.18*clamp(y/(h*.4),-1,1));c[i*3]=c[i*3+1]=c[i*3+2]=a;n.setXYZ(i,lerp(n.getX(i),x/l,.75),lerp(n.getY(i),(y*.8+h*.12)/l,.75),lerp(n.getZ(i),z/l,.75))}lg.setAttribute('color',new T.BufferAttribute(c,3));
  const bm=new T.MeshStandardMaterial({map:bark,normalMap:bn,color:bc,roughness:.95}),lm=leafMat(map,lt,1);hook(bm,clearView,'bark');
  this.sp[k]={k,bg,lg,bm,lm,h,w,map,lt,bc,list:[],cap:window.FILMCAP?FILMCAP:this.hi?(k=='bush'?150:80):(k=='bush'?70:40)}}
 bake(s){const n=this.hi?512:256,rt=new T.WebGLRenderTarget(n,n,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,samples:4}),sc=new T.Scene(),w=s.w*1.06,cam=new T.OrthographicCamera(-w,w,s.h*1.03,-.02,-50,50);
  const L=new T.Mesh(s.lg,noHill(new T.MeshBasicMaterial({map:s.map,color:s.lt,vertexColors:true,alphaTest:.45,side:T.DoubleSide}))),B=new T.Mesh(s.bg,noHill(new T.MeshBasicMaterial({map:s.bm.map,color:C(s.bc).multiplyScalar(.6)})));sc.add(L,B);cam.position.set(0,0,10);cam.lookAt(0,0,0);
  const o=this.R.getClearColor(new T.Color()),oa=this.R.getClearAlpha();this.R.setClearColor(AVG[s.k]||0x3c4a24,0);this.R.setRenderTarget(rt);this.R.clear();this.R.render(sc,cam);this.R.setRenderTarget(null);this.R.setClearColor(o,oa);rt.texture.anisotropy=4;return rt.texture}
 plant(k,x,z,s,r,c){if(k=='jac')k='lime';if(k=='palm'){k=Math.abs(x*7.3+z*3.1)%2<1?'oak':'lime';s*=.95}this.sp[k].list.push({x,z,s,r,c})}
 build(){const O=new T.Object3D(),CELL=420;this.cells=new Map();
  for(const s of Object.values(this.sp)){{const p=s.bg.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)<.12)p.setY(i,p.getY(i)-.9);p.needsUpdate=true}/* trunks go down into the ground, also on a slope */s.bi=new T.InstancedMesh(s.bg,s.bm,s.cap);s.li=new T.InstancedMesh(s.lg,s.lm,s.cap);for(const m of[s.bi,s.li]){m.count=0;m.frustumCulled=false;m.castShadow=m.receiveShadow=true;this.S.add(m)}s.li.setColorAt(0,C(0xffffff));
   const im=leafMat(this.bake(s),0xffffff,0,true),W=s.w*2.12,q=[];for(let i=0;i<3;i++)q.push(new T.PlaneGeometry(W,s.h*1.05).translate(0,s.h*.505,0).rotateY(i*Math.PI/3));const g=mergeG(q),nn=g.attributes.normal;for(let i=0;i<nn.count;i++){const y=g.attributes.position.getY(i)/s.h,x=g.attributes.position.getX(i),z=g.attributes.position.getZ(i),l=Math.hypot(x*.7,1+y,z*.7);nn.setXYZ(i,x*.7/l,(1+y)/l,z*.7/l)}
   const ch=new Map();for(const t of s.list){const key=Math.floor(t.x/CELL)+','+Math.floor(t.z/CELL);ch.has(key)||ch.set(key,[]);ch.get(key).push(t);const k2=Math.floor(t.x/40)+','+Math.floor(t.z/40);this.cells.has(k2)||this.cells.set(k2,[]);t.sp=s;this.cells.get(k2).push(t)}
   for(const L of ch.values()){const m=new T.InstancedMesh(g,im,L.length);L.forEach((t,i)=>{O.position.set(t.x,t.y||0,t.z);O.rotation.set(0,t.r,0);O.scale.set(t.s,t.s*(t.sy||1),t.s);O.updateMatrix();m.setMatrixAt(i,O.matrix);m.setColorAt(i,t.c)});m.computeBoundingSphere();m.boundingSphere.radius+=110;m.castShadow=false;m.receiveShadow=false;this.S.add(m)}}}
 update(x,z){if(this.last&&Math.hypot(x-this.last[0],z-this.last[1])<5)return;this.last=[x,z];const Rn=U.nearR.value,q=Math.ceil(Rn/40),cx=Math.floor(x/40),cz=Math.floor(z/40),O=new T.Object3D(),near=[];
  for(let i=-q;i<=q;i++)for(let j=-q;j<=q;j++)for(const t of this.cells.get((cx+i)+','+(cz+j))||[]){const d=Math.hypot(t.x-x,t.z-z);if(d<Rn){t.d=d;near.push(t)}}near.sort((a,b)=>a.d-b.d);
  for(const s of Object.values(this.sp))s.n=0;for(const t of near){const s=t.sp;if(s.n>=s.cap)continue;O.position.set(t.x,(t.y||0)-.05,t.z);O.rotation.set(0,t.r,0);O.scale.set(t.s,t.s*(t.sy||1),t.s);O.updateMatrix();s.bi.setMatrixAt(s.n,O.matrix);s.li.setMatrixAt(s.n,O.matrix);s.li.setColorAt(s.n,t.c);s.n++}
  for(const s of Object.values(this.sp)){s.bi.count=s.li.count=s.n;s.bi.instanceMatrix.needsUpdate=s.li.instanceMatrix.needsUpdate=true;s.li.instanceColor.needsUpdate=true}U.eye.value.set(x,0,z)}
}
const C=h=>new T.Color(h),AVG={oak:0x2c4218,lime:0x5e7a1c,jac:0x8f78b4,olive:0x5a6644,pine:0x2c3f1c,bush:0x2c4218,cyp:0x243a18,cedar:0x3c452a,palm:0x55702c};
const leafV=(s,wind,imp)=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform vec3 eye;uniform float nearR,time;').replace('#include <begin_vertex>',imp?`#include <begin_vertex>
  #ifdef USE_INSTANCING
  if(distance(instanceMatrix[3].xz,eye.xz)<nearR-2.)transformed*=0.;
  #endif`:wind?`#include <begin_vertex>
  #ifdef USE_INSTANCING
  float ph=instanceMatrix[3].x*.3+instanceMatrix[3].z*.2;transformed.xz+=vec2(sin(time*1.3+ph+position.y),cos(time*1.1+ph+position.x*2.))*.012*position.y;
  #endif`:'#include <begin_vertex>');};
export function leafMat(map,color,wind,imp){const m=new T.MeshStandardMaterial({map,color,alphaTest:imp?.32:.42,side:T.DoubleSide,roughness:.82,vertexColors:!imp,envMapIntensity:.7});return hook(m,s=>{clearView(s);Object.assign(s.uniforms,{eye:U.eye,nearR:U.nearR,time:U.time});
  leafV(s,wind,imp);
  // light leaves from both sides and let some sun shine through
  s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;{float gy=dot(diffuseColor.rgb,vec3(.3,.55,.15));diffuseColor.rgb=mix(vec3(gy)*vec3(.96,1.06,.84),diffuseColor.rgb,.68)*1.3;}').replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
  #if NUM_DIR_LIGHTS>0
  reflectedLight.directDiffuse+=directionalLights[0].color*diffuseColor.rgb*(.06+.3*pow(max(dot(-geometryViewDir,directionalLights[0].direction),0.),3.))*vec3(1.,1.05,.6)*.38;reflectedLight.directSpecular*=.06;
  #endif`)},'leaf'+(imp?'I':wind?'W':''))}
export const mergeG=gs=>{const P=[],N=[],V=[];for(const g0 of gs){const g=g0.index?g0.toNonIndexed():g0;P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array);V.push(...g.attributes.uv.array)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(V,2));return g};

// ---------- vehicles: lofted bodies with paint / glass / trim groups ----------
const curve=(k,t)=>{for(let i=1;i<k.length;i++)if(t<=k[i][0]){const[a,b]=[k[i-1],k[i]],u=(t-a[0])/(b[0]-a[0]||1),s=u*u*(3-2*u);return lerp(a[1],b[1],s)}return k.at(-1)[1]};
export const SPEC={
 hatch:{L:4.1,W:1.76,wr:.31,ax:[-1.25,1.28],belt:[[-1,.84],[-.9,.93],[.35,.9],[.8,.8],[1,.62]],top:[[-1,.88],[-.93,1.2],[-.72,1.42],[-.2,1.48],[.12,1.42],[.44,.95],[.8,.84],[1,.64]],cab:[-.9,.43],pil:[-.52,.02]},
 sedan:{L:4.6,W:1.8,wr:.32,ax:[-1.38,1.4],belt:[[-1,.82],[-.85,.95],[.35,.92],[.8,.8],[1,.6]],top:[[-1,.86],[-.72,.99],[-.6,1.05],[-.38,1.38],[-.08,1.45],[.1,1.4],[.4,.96],[.8,.84],[1,.62]],cab:[-.62,.4],pil:[-.36,.02]},
 suv:{L:4.55,W:1.88,wr:.36,ax:[-1.33,1.36],belt:[[-1,.98],[-.9,1.04],[.35,1.02],[.8,.96],[1,.74]],top:[[-1,1.05],[-.94,1.45],[-.78,1.66],[-.2,1.7],[.1,1.63],[.42,1.08],[.8,1],[1,.78]],cab:[-.93,.41],pil:[-.5,.02]},
 van:{L:5.1,W:1.96,wr:.36,ax:[-1.55,1.62],belt:[[-1,1.1],[-.9,1.14],[.55,1.1],[.85,1],[1,.78]],top:[[-1,1.2],[-.97,1.9],[-.9,2.06],[-.2,2.1],[.28,2.04],[.42,1.92],[.7,1.16],[.88,1.03],[1,.8]],cab:[-.95,.69],pil:[-.42,.12,.38]}};
export function carGeometry(s,n0=64){let n=clamp(n0,40,84),P=[],TT=[],I=[[],[],[]],hw=s.W/2,wid=t=>hw*(1-.1*Math.pow(Math.abs(t),6)-.06*Math.pow(Math.max(0,t),4)),m=11;
 for(let i=0;i<=n;i++){const t=lerp(-1,1,i/n),e=Math.pow(Math.abs(t),10)*.1,z=t*(s.L/2-.08),b=.24+Math.pow(Math.abs(t),8)*.14,k=curve(s.belt,t),y=Math.max(curve(s.top,t),k+.015),w=wid(t),c=clamp((y-k)/.5,0,1),rw=w*lerp(.94,.78,c);
  P.push([[0,b,z],[w*.86,b,z],[w*.97,b+.08,z],[w*1.005,lerp(b,k,.45),z],[w*1,lerp(b,k,.72),z],[w*.975,k-.03,z],[w*.95,k,z],[lerp(w*.95,rw,.92),lerp(k,y,.86),z],[rw*.94,lerp(k,y,.965),z],[rw*.72,y-.006*c,z],[0,y+.02*c,z]]);TT.push(t)}
 // rounded nose and tail
 const ends=(r,q)=>[[.05,.965],[.08,.87]].map(([d,f])=>r.map(v=>[v[0]*(f*.5+.5),.62+(v[1]-.62)*f,v[2]+q*d]));P=[...ends(P[0],-1).reverse(),...P,...ends(P.at(-1),1)];TT=[-1,-1,...TT,1,1];n=P.length-1;
 const pos=[],col=[];for(const sd of[1,-1])for(const r of P)for(const v of r)pos.push(v[0]*sd,v[1],v[2]);const at=(sd,i,j)=>(sd>0?0:(n+1)*m)+i*m+j;
 for(const sd of[1,-1])for(let i=0;i<n;i++){const t=(TT[i]+TT[i+1])/2,inC=t>s.cab[0]&&t<s.cab[1],ks=curve(s.top,t)-curve(s.belt,t),dy=Math.abs(curve(s.top,t+.02)-curve(s.top,t-.02))/.04/(s.L/2);
  for(let j=0;j<m-1;j++){let g=0;const pil=s.pil.some(p=>Math.abs(t-p)<.022);if(j==6&&inC&&ks>.16&&!pil)g=1;if((j==8||j==9)&&dy>.42&&ks>.12&&(t>s.cab[0]-.06&&t<s.cab[1]+.02))g=1;if(j<2)g=2;const a=at(sd,i,j),b=at(sd,i,j+1),c=at(sd,i+1,j),d=at(sd,i+1,j+1);sd>0?I[g].push(a,b,c,b,d,c):I[g].push(a,c,b,b,c,d)}}
 const caps=[];for(const e of[0,n])for(const sd of[1,-1]){const b0=pos.length/3;for(const v of P[e]){pos.push(v[0]*sd,v[1],v[2]);caps.push([pos.length/3-1,e?1:-1])}for(let j=0;j<m-2;j++){const a=b0,b=b0+j+1,c=b0+j+2;const X=k=>pos[k*3],Y=k=>pos[k*3+1],nz=(X(b)-X(a))*(Y(c)-Y(a))-(Y(b)-Y(a))*(X(c)-X(a));nz*(e?1:-1)>0?I[0].push(a,b,c):I[0].push(a,c,b)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(pos.length/3*2).map((_,i)=>i%2?.13:.87),2));const all=I.flat();g.setIndex(all);g.computeVertexNormals();
 // weld normals on the centre line
 const N=g.attributes.normal;for(let i=0;i<=n;i++)for(const j of[0,m-1])for(const sd of[1,-1]){const q=at(sd,i,j),l=Math.hypot(N.getY(q),N.getZ(q))||1;N.setXYZ(q,0,N.getY(q)/l,N.getZ(q)/l)}
 for(const[q,s]of caps)N.setXYZ(q,0,.12,s*.99);
 let o=0;I.forEach((a,k)=>{g.addGroup(o,a.length,k);o+=a.length});return g}
export function wheelGeometry(r){const a=[],MT=[],add=(g,c)=>{const q=g.index?g.toNonIndexed():g,k=C(c),n=q.attributes.position.count,cc=new Float32Array(n*3);for(let i=0;i<n;i++){cc.set([k.r,k.g,k.b],i*3);MT.push(kindOf(c))}a.push([q,cc])};
 add(new T.TorusGeometry(r*.8,r*.24,8,22).scale(1,1,1.5).rotateY(Math.PI/2),0x141414);add(new T.CylinderGeometry(r*.68,r*.68,.17,20).rotateZ(Math.PI/2),0x35373a);for(let i=0;i<5;i++)for(const s of[-1,1])add(new T.BoxGeometry(.03,r*1.25,r*.17).rotateX(i*Math.PI/5).translate(s*.095,0,0),0xb4b8bc);add(new T.CylinderGeometry(r*.17,r*.17,.23,10).rotateZ(Math.PI/2),0xc9ccd0);
 const P=[],N=[],K=[];for(const[q,k]of a){P.push(...q.attributes.position.array);N.push(...q.attributes.normal.array);K.push(...k)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setAttribute('mt',new T.Float32BufferAttribute(MT,1));return g}
// ---------- vehicles with photographed skins (Open Robotics / Gazebo model library, CC BY 3.0) ----------
let CJ=null;const carT={map:null,mask:null};
export async function loadCars(low){const im=async n=>createImageBitmap(await(await PRE('tex/'+n)).blob()),[j,a,m]=await Promise.all([PRE('cars.json').then(r=>r.json()),im('cars.webp'),im('carm.webp')]);CJ=j;const mk=(i,s)=>{const c=document.createElement('canvas');c.width=c.height=s;c.getContext('2d').drawImage(i,0,0,s,s);const t=new T.CanvasTexture(c);t.anisotropy=low?2:8;t.generateMipmaps=true;return t};carT.map=mk(a,low?1024:2048);carT.map.colorSpace=T.SRGBColorSpace;carT.mask=mk(m,low?512:1024)}
const geo=(q,s=[1,1,1])=>{const g=new T.BufferGeometry(),P=new Float32Array(q.p),N=new Float32Array(q.n.length);for(let i=0;i<P.length;i++){P[i]*=s[i%3];N[i]=q.n[i]/100/s[i%3]}g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('uv',new T.BufferAttribute(new Float32Array(q.u),2));g.setIndex(q.i);g.normalizeNormals();return g};
const finer=g=>{const A=['position','normal','uv'].map(k=>[...g.attributes[k].array]),S=[3,3,2],E=new Map(),I=[],G=[];const mid=(a,b)=>{const k=a<b?a+','+b:b+','+a;if(E.has(k))return E.get(k);const n=A[0].length/3;A.forEach((q,i)=>{for(let c=0;c<S[i];c++)q.push((q[a*S[i]+c]+q[b*S[i]+c])/2)});E.set(k,n);return n};for(const r of g.groups){const s=I.length;for(let i=r.start;i<r.start+r.count;i+=3){const[a,b,c]=[0,1,2].map(k=>g.index.array[i+k]),x=mid(a,b),y=mid(b,c),z=mid(c,a);I.push(a,x,z,x,b,y,z,y,c,x,y,z)}G.push([s,I.length-s,r.materialIndex])}const o=new T.BufferGeometry();['position','normal','uv'].forEach((k,i)=>o.setAttribute(k,new T.Float32BufferAttribute(A[i],S[i])));o.setIndex(I);G.forEach(q=>o.addGroup(...q));o.normalizeNormals();return o};
const joinI=gs=>{const A=[[],[],[]],I=[];const o=new T.BufferGeometry();gs.forEach((g,k)=>{const b=A[0].length/3,s=I.length;['position','normal','uv'].forEach((n,i)=>{for(const v of g.attributes[n].array)A[i].push(v)});for(const v of g.index.array)I.push(v+b);o.addGroup(s,I.length-s,k)});['position','normal','uv'].forEach((n,i)=>o.setAttribute(n,new T.Float32BufferAttribute(A[i],i<2?3:2)));o.setIndex(I);return o};
export const carWheel=(r,k='hatch')=>{const s=r/CJ[k].wr;return geo(CJ[k].w,[s,s,s])};
export const dumpGeo=()=>geo(CJ.dump);
export const CARK={hatch:['hatch',1,1,1],sedan:['sedan',1,1,1],suv:['hatch',1.05,1.13,1.1],van:['hatch',1.08,1.3,1.22]};
export function photoCar(k,fine){const[src,a,b,c]=CARK[k],q=CJ[src],s={L:q.L*c,W:Math.min(q.W*a,1.9),wr:q.wr*b,ax:q.ax.map(v=>v*c),H:q.H*b};let body=joinI([geo(q.b,[a,b,c]),geo(q.g,[a,b,c])]);if(fine)body=finer(body);const wheel=carWheel(s.wr,src),w=[];for(const x of[-1,1])for(const z of s.ax)w.push([x*q.wx*a,s.wr,z]);
 const pl=(f,y)=>{const p=q.pl.filter(p=>p[0]==f).sort((m,n)=>Math.abs(m[1]-y)-Math.abs(n[1]-y))[0];return new T.BoxGeometry(.5,.11,.02).rotateY(f>0?0:Math.PI).translate(0,p[1]*b,(p[2]+f*.012)*c)};
 const st=mergeG(w.map(p=>{const g=wheel.clone();if(p[0]<0)g.rotateY(Math.PI);return g.translate(...p)}));return{s,w,body,wheel,plate:mergeG([pl(1,.42),pl(-1,q.L>4.3?.55:.6)]),still:st}}
const keepHook=m=>{const c=m.clone;m.clone=function(){const n=c.call(this);n.onBeforeCompile=m.onBeforeCompile;n.customProgramCacheKey=m.customProgramCacheKey;return keepHook(n)};return m};
export const wheelMat=()=>new T.MeshStandardMaterial({map:carT.map,roughness:.5,metalness:.25});
export const carMats=hi=>{const paint=keepHook(new T.MeshStandardMaterial({color:0xffffff,map:carT.map,roughness:.2,metalness:.3,envMapIntensity:1.25,side:T.DoubleSide}));paint.onBeforeCompile=s=>{base(s);s.uniforms.carMask={value:carT.mask};s.fragmentShader=s.fragmentShader.replace('void main() {','uniform sampler2D carMask;\nvoid main() {').replace('#include <color_fragment>',`#include <color_fragment>
 float cM=texture2D(carMask,vMapUv).r,cP=smoothstep(.55,.95,cM),cG=1.-smoothstep(.1,.3,abs(cM-.5));vec3 lum=mix(sampledDiffuseColor.rgb,vec3(1.),.38);diffuseColor.rgb=mix(sampledDiffuseColor.rgb*mix(1.,.12,cG),diffuseColor.rgb/max(sampledDiffuseColor.rgb,vec3(.02))*lum,cP);`).replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
 roughnessFactor=mix(mix(.38,.06,cG),roughnessFactor,cP);metalnessFactor=mix(mix(.08,.6,cG),metalnessFactor,cP);`)};paint.customProgramCacheKey=()=>'carpaint';return[paint,new T.MeshStandardMaterial({color:0x76838f,map:carT.map,roughness:.06,metalness:.95,side:T.DoubleSide}),new T.MeshStandardMaterial({color:0x1a1b1d,roughness:.8,side:T.DoubleSide})]};
export function carDetails(s){// lights, plates, mirrors, bumper lines, dark wheel wells
 const hz=s.L/2,w=s.W/2,k=curve(s.belt,.9),kb=curve(s.belt,-.95),B=(a,b,c,x,y,z,ry=0)=>new T.BoxGeometry(a,b,c).rotateY(ry).translate(x,y,z),o={head:[],tail:[],dark:[],plate:[]};
 for(const q of[-1,1]){o.head.push(B(.36,.13,.12,q*w*.66,k-.13,hz*.955,q*.35));o.tail.push(B(.2,s.L>5?.44:.17,.1,q*w*.74,kb-.12+(s.L>5?.1:0),-hz*.975,-q*.25));o.dark.push(B(.11,.13,.2,q*(w+.1),curve(s.belt,.36)+.08,hz*.36));for(const z of s.ax)o.dark.push(new T.CylinderGeometry(s.wr+.06,s.wr+.06,.24,20).rotateZ(Math.PI/2).translate(q*(w-.105),s.wr,z));for(const z of s.pil)o.dark.push(B(.03,.025,.13,q*w*1.0,k-.02,z*hz-.22))}
 const big=s.L>5,side=t=>w*(1-.1*Math.pow(Math.abs(t),6)-.06*Math.pow(Math.max(0,t),4)),strip=(t,y0,y1)=>{for(const q of[-1,1])o.dark.push(B(.012,y1-y0,.014,q*(side(t)*1.003-.001),(y0+y1)/2,t*(hz-.08)))};
 // door gaps, sills, grille, wipers, handles
 for(const t of[s.cab[0]+.06,...s.pil,s.cab[1]-.1])strip(t,.36,curve(s.belt,t)-.05);for(const q of[-1,1]){o.dark.push(B(.05,.1,s.ax[1]-s.ax[0]-s.wr*2.4,q*(w*.99),.3,(s.ax[0]+s.ax[1])/2));if(big||s.top[4][1]>1.6)o.dark.push(B(.035,.035,s.L*.5,q*w*.68,s.top[big?3:3][1]+.05,-hz*.2));o.dark.push(B(.45,.012,.02,q*.3-.1,k+.13,hz*(big?.77:.52)))}
 for(let i=0;i<3;i++)o.dark.push(B(s.W*.42,.022,.03,0,k-.1-i*.05,hz-.015));o.dark.push(new T.CylinderGeometry(.035,.035,.12,10).rotateX(Math.PI/2).translate(-w*.55,.27,-hz));o.tail.push(B(.42,.03,.03,0,curve(s.top,-.9)+.01,-hz*.93));
 if(big){o.dark.push(B(.014,1.32,.02,0,1.18,-hz+.004),B(.05,.2,.035,.09,.98,-hz-.008),B(.05,.2,.035,-.09,.98,-hz-.008),B(s.W*.9,.13,.13,0,.34,-hz-.01),B(.02,.42,.025,.34,1.35,-hz+.02));for(const q of[-1,1])for(const y of[.62,1.06])o.dark.push(B(.035,.09,.03,q*(w*.9),y,-hz+.02))}else o.dark.push(B(s.W*.7,.012,.02,0,kb-.28,-hz+.005));
 o.dark.push(B(s.W*.62,.14,.08,0,.42,hz*.985),B(s.W*.86,.1,.08,0,.33,-hz*.985));o.plate.push(B(.5,.11,.03,0,.44,hz+.03),B(.5,.11,.03,0,.62,-hz-.01));
 return o}

// ---------- people ----------
export class Folk{// everyone out for a walk, drawn together; the closest few are swapped for full figures by the game
 constructor(S,n,q,mat,looks){const M=(g,k)=>{const m=new T.InstancedMesh(g,mat,k);m.frustumCulled=false;m.castShadow=true;S.add(m);m.setColorAt(0,C(0xffffff));return m};this.n=n;this.b=M(q.body,n);for(const k of['thigh','shin','uarm','farm'])this[k]=M(q[k],n*2);
  this.looks=looks.map(c=>C(c));this.k=0;
  this.O=new T.Object3D();this.O.rotation.order='YXZ';this.a=new T.Matrix4();this.c=new T.Matrix4();this.d=new T.Matrix4()}
 begin(){this.k=0}
 set(who,x,y,z,h,t,k){const i=this.k++,col=this.looks[who%this.looks.length];this.b.setColorAt(i,col);for(const e of[0,1]){this.uarm.setColorAt(i*2+e,col);this.farm.setColorAt(i*2+e,col)}const O=this.O;O.position.set(x,y,z);O.rotation.set(0,h,0);O.updateMatrix();this.b.setMatrixAt(i,O.matrix);const p=t*5.2,A=.42*k,s=Math.sin(p),c=Math.cos(p);
  for(const e of[0,1]){const g=e?-1:1,hip=-s*A*g-.05*k,kn=.07+Math.max(0,c*g)*A*1.35;this.a.makeRotationX(hip).setPosition(e?.092:-.092,.925,0);this.c.multiplyMatrices(O.matrix,this.a);this.thigh.setMatrixAt(i*2+e,this.c);this.a.makeRotationX(kn).setPosition(0,-.44,.004);this.d.multiplyMatrices(this.c,this.a);this.shin.setMatrixAt(i*2+e,this.d);
   this.a.makeRotationX(s*A*.85*g).setPosition(e?.19:-.19,1.415,-.01);this.c.multiplyMatrices(O.matrix,this.a);this.uarm.setMatrixAt(i*2+e,this.c);this.a.makeRotationX(-.25).setPosition(0,-.29,.003);this.d.multiplyMatrices(this.c,this.a);this.farm.setMatrixAt(i*2+e,this.d)}}
 done(){for(const q of[this.b,this.thigh,this.shin,this.uarm,this.farm]){q.count=q===this.b?this.k:this.k*2;q.instanceMatrix.needsUpdate=true;if(q.instanceColor)q.instanceColor.needsUpdate=true}}}

export class Grass{// a ring of blades around the viewer, on green or scrubby ground
 constructor(S,n,R0,ok,blades=18){const P=[],N=[],K=[],V=[];// tufts of real blades, each bent and tapered
  for(let i=0;i<blades;i++){const a=rnd()*TAU,d=Math.sqrt(rnd())*.36,x=Math.cos(a)*d,z=Math.sin(a)*d,h=.09+rnd()*rnd()*.27,b=rnd()*TAU,w=.006+rnd()*.007,l=h*(.25+rnd()*.75),bx=Math.cos(b),bz=Math.sin(b),px=-bz*w,pz=bx*w,g=.75+rnd()*.5,dry=rnd()<.3?1:0,A=[x-px,0,z-pz],B=[x+px,0,z+pz],C1=[x-px*.7+bx*l*.32,h*.62,z-pz*.7+bz*l*.32],D1=[x+px*.7+bx*l*.32,h*.62,z+pz*.7+bz*l*.32],E=[x+bx*l,h,z+bz*l];
   const c=t=>[(.42+t*.5+dry*.28*t)*g,(.44+t*.52+dry*.12*t)*g,(.3+t*.22)*g];for(const t of[[A,B,D1],[A,D1,C1],[C1,D1,E]])for(const v of t){P.push(...v);N.push(bx*.25,.95,bz*.25);K.push(...c(v[1]/h));V.push(0,0)}}
  const q=new T.BufferGeometry();for(const[n0,a,k]of[['position',P,3],['normal',N,3],['color',K,3],['uv',V,2]])q.setAttribute(n0,new T.Float32BufferAttribute(a,k));
  const m=hook(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.9,envMapIntensity:.5}),s=>{s.uniforms.time=U.time;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float time;').replace('#include <begin_vertex>',`#include <begin_vertex>
  #ifdef USE_INSTANCING
  float ph=instanceMatrix[3].x*.21+instanceMatrix[3].z*.17;float gust=sin(time*1.1+ph)+.5*sin(time*2.7+ph*2.3);transformed.xz+=vec2(gust*.12,cos(time*1.4+ph)*.07)*position.y*position.y*4.;
  #endif`);s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')},'grass');
  this.m=new T.InstancedMesh(q,m,n);this.m.frustumCulled=false;this.m.receiveShadow=true;S.add(this.m);this.m.setColorAt(0,C(0xffffff));Object.assign(this,{n,R:R0,ok,st:R0*2/Math.sqrt(n)*.86})}
 // each tuft is worked out once and remembered; a new ring is filled in over several frames so that nothing stutters
 tuft(a,b){let c=this.memo.get(a*65536+b);if(c!==undefined)return c;const s=this.st,h=Math.sin(a*127.1+b*311.7)*43758.5,f=h-Math.floor(h),h2=Math.sin(a*269.5+b*183.3)*43758.5,f2=h2-Math.floor(h2),X=(a+f-.5)*s,Z=(b+f2-.5)*s,g=this.ok(X,Z);if(g){KC.set(g.c).multiplyScalar(.8+f*.4);c=[X,Z,Math.cos(f*6.3),Math.sin(f*6.3),1.1*g.s,g.s*(.6+f2*.8),KC.r,KC.g,KC.b]}else c=null;this.memo.set(a*65536+b,c);return c}
 update(x,z,now){this.memo??=new Map();const s=this.st,ix=Math.round(x/s),iz=Math.round(z/s),far=this.ix===undefined||Math.abs(ix-this.ix)+Math.abs(iz-this.iz)>12;
  if(!this.job){if(ix===this.ix&&iz===this.iz)return;if(!far&&Math.abs(ix-this.ix)+Math.abs(iz-this.iz)<3)return;if(this.memo.size>60000)this.memo.clear();this.ix=ix;this.iz=iz;this.job={ix,iz,x,z,i:-Math.ceil(this.R/s),k:0,M:this.M2??=new Float32Array(this.n*16),C:this.C2??=new Float32Array(this.n*3)}}
  const J=this.job,q=Math.ceil(this.R/s),t0=performance.now();
  for(;J.i<=q&&J.k<this.n;J.i++){if(!far&&!now&&!window.FILMING&&performance.now()-t0>1.2)return;for(let j=-q;j<=q&&J.k<this.n;j++){const dx0=(J.ix+J.i)*s-J.x,dz0=(J.iz+j)*s-J.z;if(dx0*dx0+dz0*dz0>(this.R+s)*(this.R+s))continue;const c=this.tuft(J.ix+J.i,J.iz+j);if(!c)continue;const d=Math.hypot(c[0]-J.x,c[1]-J.z);if(d>this.R)continue;const e=Math.min(1,(this.R-d)/8),o=J.k*16,M=J.M;M[o]=c[2]*c[4];M[o+1]=0;M[o+2]=-c[3]*c[4];M[o+3]=0;M[o+4]=0;M[o+5]=c[5]*e;M[o+6]=0;M[o+7]=0;M[o+8]=c[3]*c[4];M[o+9]=0;M[o+10]=c[2]*c[4];M[o+11]=0;M[o+12]=c[0];M[o+13]=0;M[o+14]=c[1];M[o+15]=1;J.C.set([c[6],c[7],c[8]],J.k*3);J.k++}}
  this.job=null;const m=this.m;m.instanceMatrix.array.set(J.M);m.instanceColor.array.set(J.C);m.count=J.k;for(const[a,z]of[[m.instanceMatrix,16],[m.instanceColor,3]]){a.clearUpdateRanges();a.addUpdateRange(0,J.k*z);a.needsUpdate=true}}}
