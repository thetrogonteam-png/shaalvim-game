// Draws the things that stand still in a few big pieces instead of hundreds of small ones.
// The originals stay in the scene, hidden from the camera. If the game ever moves, hides, removes or recolours one of them,
// it is taken out of its big piece and drawn on its own again.
import*as T from 'three';
const CELL=130,FAR=900,ids=new Map(),id=o=>{if(o==null)return'-';if(!ids.has(o))ids.set(o,ids.size);return ids.get(o)};
const sig=m=>m._sig??=[m.type,id(m.onBeforeCompile),m.customProgramCacheKey?.toString().length>70?m.uuid:id(m.customProgramCacheKey)+m.customProgramCacheKey(),JSON.stringify(m.defines),m.color?.getHexString(),m.emissive?.getHexString(),m.emissiveIntensity,m.roughness,m.metalness,m.opacity,m.transparent,m.side,m.alphaTest,m.vertexColors,m.flatShading,m.wireframe,m.depthWrite,m.polygonOffset,m.polygonOffsetFactor,m.polygonOffsetUnits,m.envMapIntensity,m.fog,m.toneMapped,m.normalScale?.toArray(),m.map?.uuid,m.normalMap?.uuid,m.roughnessMap?.uuid,m.metalnessMap?.uuid,m.aoMap?.uuid,m.emissiveMap?.uuid,m.alphaMap?.uuid,m.bumpMap?.uuid].join('|');
const snap=o=>[o.position.x,o.position.y,o.position.z,o.quaternion.x,o.quaternion.y,o.quaternion.z,o.quaternion.w,o.scale.x,o.scale.y,o.scale.z];
const moved=(o,s)=>o.position.x!==s[0]||o.position.y!==s[1]||o.position.z!==s[2]||o.quaternion.x!==s[3]||o.quaternion.y!==s[4]||o.quaternion.z!==s[5]||o.quaternion.w!==s[6]||o.scale.x!==s[7]||o.scale.y!==s[8]||o.scale.z!==s[9];
export function sphere(g,mw,hill,lift){const p=g.attributes.position,v=new T.Vector3(),b=new T.Box3(),n=p.count,st=lift?Math.max(1,n>>7):1;let lo=1e9,hi=-1e9;for(let i=0;i<n;i++){v.fromBufferAttribute(p,i);if(mw)v.applyMatrix4(mw);b.expandByPoint(v);if(lift&&i%st==0){const h=hill(v.x,v.z);lo=Math.min(lo,h);hi=Math.max(hi,h)}}if(lift){b.min.y+=lo-3;b.max.y+=hi+3}return b.getBoundingSphere(new T.Sphere())}
export function survey(S){const m=new Map();S.traverse(o=>m.set(o,snap(o)));return m}
export function bake(S,before,{hill,skip=()=>false}){
 S.updateMatrixWorld(true);
 const groups=new Map(),nodes=new Map(),W=new T.Vector3();let nIn=0;
 const watch=o=>{let n=nodes.get(o);if(!n){n={o,s:snap(o),parent:o.parent,ms:[],up:o.parent&&o.parent!==S?watch(o.parent):null};nodes.set(o,n)}return n};
 const add=(o,cx,cz,part)=>{const m=o.material,g=o.geometry,sm=part?0:+(g.boundingSphere||(g.computeBoundingSphere(),g.boundingSphere)).radius*o.matrixWorld.getMaxScaleOnAxis(),at=Object.keys(g.attributes).sort(),k=[sig(m),+o.castShadow,+o.receiveShadow,o.renderOrder,id(o.customDepthMaterial),at.map(a=>a+g.attributes[a].itemSize).join(),cx,cz,part?9:sm<1.6?1:sm<4?2:9].join('~');let G=groups.get(k);if(!G)groups.set(k,G={o,m,at,far:part||sm>=4?0:sm<1.6?190:380,parts:[]});G.parts.push([o,part])};
 (function walk(o,ok){ok=ok&&o.visible&&!skip(o)&&!o.isSkinnedMesh&&!o.isSprite;if(!ok)return;const b=before.get(o);if(o!==S&&(!b||moved(o,b)))return;
  if(o.isMesh&&!o.isInstancedMesh&&!o.isBatchedMesh&&!Array.isArray(o.material)&&o.layers.mask==1&&!o.geometry.morphAttributes.position&&o.geometry.drawRange.count==Infinity&&o.onBeforeRender===T.Object3D.prototype.onBeforeRender&&!(o.material.transparent&&!o.renderOrder)&&!o.material.isShaderMaterial&&o.geometry.attributes.normal&&!Object.values(o.geometry.attributes).some(a=>a.isInterleavedBufferAttribute)&&(!o.geometry.index||o.geometry.index.count)){
   const g=o.geometry;g.boundingBox||g.computeBoundingBox();const b=g.boundingBox.clone().applyMatrix4(o.matrixWorld),wx=b.max.x-b.min.x,wz=b.max.z-b.min.z;b.getCenter(W);nIn++;
   const tri=(g.index?g.index.count:g.attributes.position.count)/3,far=Math.abs(W.x)>600||Math.abs(W.z)>600;
   if(Math.max(wx,wz)<CELL*1.5)add(o,far?'f'+Math.floor(W.x/FAR):Math.floor(W.x/CELL),far?Math.floor(W.z/FAR):Math.floor(W.z/CELL),null);else if(tri<4000)add(o,'g',0,null);
   else{const ix=g.index,p=g.attributes.position,n=(ix?ix.count:p.count)/3,c=new Map(),v=new T.Vector3();for(let t=0;t<n;t++){v.fromBufferAttribute(p,ix?ix.getX(t*3):t*3).applyMatrix4(o.matrixWorld);const q=Math.abs(v.x)>520||Math.abs(v.z)>520?1e6+Math.floor(v.x/FAR)*64+Math.floor(v.z/FAR):Math.floor(v.x/CELL)*4096+Math.floor(v.z/CELL);let l=c.get(q);l||c.set(q,l=[]);l.push(t)}for(const[q,l]of c)add(o,'s',q,l)}
  }
  for(const c of o.children)walk(c,ok)})(S,true);
 const out=[],v=new T.Vector3(),N=new T.Matrix3();
 for(const G of groups.values()){
  let nv=0,ni=0;for(const q of G.parts){const g=q[0].geometry,l=q[1];if(l){const ix=g.index,map=new Map(),I=[];for(const t of l)for(let k=0;k<3;k++){const i=ix?ix.getX(t*3+k):t*3+k;let j=map.get(i);if(j==null)map.set(i,j=map.size);I.push(j)}q[2]=[...map.keys()];q[3]=I;nv+=map.size;ni+=I.length}else{nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count}}
  const g0=new T.BufferGeometry(),A={};for(const a of G.at){const s=G.o.geometry.attributes[a];A[a]=new Float32Array(nv*s.itemSize)}
  const I=nv>65535?new Uint32Array(ni):new Uint16Array(ni);let bv=0,bi=0;
  for(const[o,,vs,is]of G.parts){const g=o.geometry,M=o.matrixWorld,c=vs?vs.length:g.attributes.position.count,flip=M.determinant()<0;N.getNormalMatrix(M);
   for(const a of G.at){const s=g.attributes[a],d=A[a],z=s.itemSize,raw=!s.normalized&&s.array instanceof Float32Array;if(a=='position'||a=='normal')for(let i=0;i<c;i++){v.fromBufferAttribute(s,vs?vs[i]:i);a=='position'?v.applyMatrix4(M):v.applyMatrix3(N).normalize();const e=(bv+i)*3;d[e]=v.x;d[e+1]=v.y;d[e+2]=v.z}
    else if(raw&&!vs)d.set(s.array.length==c*z?s.array:s.array.subarray(0,c*z),bv*z);else for(let i=0;i<c;i++)for(let k=0;k<z;k++)d[(bv+i)*z+k]=s.getComponent(vs?vs[i]:i,k)}
   const ix=g.index,n=is?is.length:ix?ix.count:c;for(let i=0;i<n;i++){const j=flip?i-i%3+[0,2,1][i%3]:i;I[bi+i]=bv+(is?is[j]:ix?ix.getX(j):j)}
   let w=watch(o),q=w.ms[0];if(!q){q={o,m:G.m,own:o.material,at:[],mask:o.layers.mask};w.ms.push(q)}q.at.push([g0,bi,n]);bv+=c;bi+=n}
  for(const a of G.at)g0.setAttribute(a,new T.BufferAttribute(A[a],G.o.geometry.attributes[a].itemSize));g0.setIndex(new T.BufferAttribute(I,1));
  const m=new T.Mesh(g0,G.m);m.castShadow=G.o.castShadow;m.receiveShadow=G.o.receiveShadow;m.renderOrder=G.m.customProgramCacheKey?.()=='ground'?40:G.o.renderOrder;/* the ground comes after what stands on it */if(G.o.customDepthMaterial)m.customDepthMaterial=G.o.customDepthMaterial;
  g0.boundingSphere=sphere(g0,null,hill,!G.m.defines||!('NOHILL'in G.m.defines));m.matrixAutoUpdate=false;m.name='baked';m.far=G.far;out.push(m)}
 // hide the originals; those with parts left over keep drawing themselves
 let hid=0;for(const n of nodes.values())for(const q of n.ms){q.o.layers.mask=0;hid++}
 for(const m of out)S.add(m);
 const free=n=>{for(const q of n.ms){q.o.layers.mask=q.mask;for(const[g,a,c]of q.at){g.index.array.fill(0,a,a+c);g.index.addUpdateRange(a,c);g.index.needsUpdate=true}}n.ms=[];n.off=1};
 const L=[...nodes.values()];for(const n of L)n.v=n.o.visible;
 return{out,stats:[nIn,hid,out.length,L.length],check(){for(const n of L){if(n.off)continue;let bad=n.up?.off||n.o.parent!==n.parent||n.o.visible!==n.v||moved(n.o,n.s);if(!bad)for(const q of n.ms){const a=q.o.material;if(a!==q.own||a!==q.m&&(a.emissiveIntensity!==q.m.emissiveIntensity||a.opacity!==q.m.opacity||a.color&&!a.color.equals(q.m.color))){bad=1;break}}if(bad){free(n);n.off=1}}}}}

// Whole figures, animals and cars that are out of sight are left out of the picture, and small things that are too far away to see.
const fr=new T.Frustum(),pj=new T.Matrix4(),sp=new T.Sphere();
export function sight(S,out,hill){let G=[],n=0;const rad=new WeakMap(),off=[];
 const size=o=>{let r=rad.get(o);if(r==null){const b=new T.Box3().setFromObject(o),q=b.isEmpty()?null:b.getBoundingSphere(new T.Sphere());r=q&&q.radius<9&&q.center.distanceTo(o.position)<6?q.radius+q.center.distanceTo(o.position)+.6:0;rad.set(o,r)}return r};
 return{hide(cam){cam.updateMatrixWorld();fr.setFromProjectionMatrix(pj.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));const c=cam.position;
   if(n--<=0){n=30;G=S.children.filter(o=>o.isGroup&&!o.isInstancedMesh)}
   for(const m of out){const d=m.far&&c.distanceTo(m.geometry.boundingSphere.center)-m.geometry.boundingSphere.radius*.5>m.far;if(d){m.visible=false;off.push(m)}}
   for(const o of G){if(!o.visible||o.parent!==S)continue;const r=size(o);if(!r)continue;const p=o.position,d=Math.hypot(p.x-c.x,p.z-c.z);if(d<46)continue;sp.center.set(p.x,p.y+hill(p.x,p.z),p.z);sp.radius=r+2;if(d>r*170||!fr.intersectsSphere(sp)){o.visible=false;off.push(o)}}},
  show(){for(const o of off)o.visible=true;off.length=0}}}
