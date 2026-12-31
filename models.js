// Scanned furniture (Poly Haven, public domain), reduced for the game and drawn many at a time.
import*as T from 'three';
import{noHill,PRE,tex,smart}from './gfx.js';
let P;const KIT={},SC={school:[.86,0],wood:[1,0],mono:[1,0],picnic:[.62,0],desk:[1,0],bench:[1,0],boulder:[1,0]};
const un=(b,A)=>{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new A(u.buffer)};
const load=()=>P??=PRE('models.json').then(r=>r.json()).then(j=>{for(const k in j)KIT[k]=j[k].map(m=>{const g=new T.BufferGeometry(),p=un(m.p,Int16Array),n=un(m.n,Int8Array),u=un(m.u,Int16Array),[s,h]=SC[k],q=Float32Array.from(p,v=>v/5000*s);g.setAttribute('position',new T.BufferAttribute(q,3));g.setAttribute('normal',new T.BufferAttribute(Float32Array.from(n,v=>v/127),3));g.setAttribute('uv',new T.BufferAttribute(Float32Array.from(u,v=>v/4096),2));g.setIndex(new T.BufferAttribute(un(m.i,Uint16Array),1));if(h)g.rotateY(h);
  const mt=o=>{if(k=='boulder')return smart(new T.MeshStandardMaterial({color:0xffffff,roughness:.95}),3);const M=new T.MeshStandardMaterial({color:0xffffff,roughness:.62,...o});for(const[a,f,c]of[['map','m_'+m.t+'.webp',1],['normalMap','m_'+m.t+'_n.webp',0]])tex(f,c).then(t=>{t.flipY=false;t.needsUpdate=true;M[a]=t;M.needsUpdate=true}).catch(()=>{});return M};return{g,mt}});return KIT}).catch(()=>{P=null;return{}});
const mats={};
// L: [x, z, turn, colour, height] for each piece; out: on the terrain
export function furnish(k,L,S,out){return load().then(K=>{const O=new T.Object3D(),C=new T.Color();return(K[k]||[]).map(({g,mt},i)=>{const m=new T.InstancedMesh(g,mats[k+i+!!out]??=out?mt():noHill(mt()),L.length);L.forEach(([x,z,r,c,y,k],j)=>{O.scale.setScalar(k||1);O.position.set(x,y||0,z);O.rotation.set(0,r||0,0);O.updateMatrix();m.setMatrixAt(j,O.matrix);m.setColorAt(j,C.set(c??0xffffff))});m.computeBoundingSphere();if(out)m.boundingSphere.radius+=75;m.castShadow=m.receiveShadow=true;m.keep=1;S.add(m);return m})})}
furnish.load=load;
