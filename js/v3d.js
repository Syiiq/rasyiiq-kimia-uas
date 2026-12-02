/* v3d.js — ilustrasi 3D interaktif (Three.js). Pemuatan malas: dipanggil lewat V3D.open(host, scenes) */
(function(){
'use strict';
const T=window.THREE;
const E=(tag,cls,html)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(html!=null)x.innerHTML=html;return x};
const D2R=Math.PI/180;
let CUR=null; // viewer aktif (hanya satu WebGL context)

/* ====================== INTI VIEWER ====================== */
function Viewer(host){
  this.host=host;host.innerHTML='';
  const w=this.w=E('div','v3d');
  this.tabs=E('div','v3d-tabs');this.stage=E('div','v3d-stage');this.ctl=E('div','v3d-ctl');this.infoEl=E('div','v3d-info');
  w.append(this.tabs,this.stage,this.ctl,this.infoEl);host.append(w);
  this.anim=[];this.disposed=false;this.sel=null;this.autoRot=true;this.alive=true;
  this.scene=null;this.renderer=null;
}
Viewer.prototype.ensureGL=function(){
  if(this.renderer)return;
  const st=this.stage;st.innerHTML='';
  const c=E('canvas','v3d-cv');st.append(c);this.canvas=c;
  this.hint=E('div','v3d-hint','Seret = putar · Cubit/roda = zoom · Klik objek = info');st.append(this.hint);
  const r=this.renderer=new T.WebGLRenderer({canvas:c,antialias:true,alpha:true,preserveDrawingBuffer:true});
  r.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
  this.scene=new T.Scene();
  this.cam=new T.PerspectiveCamera(40,1,.05,500);
  this.scene.add(new T.HemisphereLight(0xffffff,0x8a8fa8,.95));
  const dl=new T.DirectionalLight(0xffffff,.9);dl.position.set(3,5,4);this.scene.add(dl);
  const dl2=new T.DirectionalLight(0xffffff,.35);dl2.position.set(-4,-2,-3);this.scene.add(dl2);
  this.sph={th:.7,ph:1.15,r:8};this.target=new T.Vector3();
  this.ray=new T.Raycaster();
  this._bindInput();
  const ro=new ResizeObserver(()=>this.resize());ro.observe(st);this.ro=ro;
  this.resize();this._loop();
};
Viewer.prototype.resize=function(){
  if(!this.renderer)return;
  const w=this.stage.clientWidth||300,h=this.stage.clientHeight||300;
  this.renderer.setSize(w,h,false);this.cam.aspect=w/h;this.cam.updateProjectionMatrix();
};
Viewer.prototype._bindInput=function(){
  const c=this.canvas,me=this;const ptr=new Map();let moved=0,lastD=0;
  c.style.touchAction='none';
  c.addEventListener('pointerdown',e=>{c.setPointerCapture(e.pointerId);ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=0;me.autoRot=false;if(me.hint)me.hint.style.opacity=0;if(ptr.size===2){const a=[...ptr.values()];lastD=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)}});
  c.addEventListener('pointermove',e=>{
    const p=ptr.get(e.pointerId);if(!p)return;
    const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);
    if(ptr.size===1){me.sph.th-=dx*.009;me.sph.ph=Math.max(.12,Math.min(Math.PI-.12,me.sph.ph-dy*.009))}
    else if(ptr.size===2){const a=[...ptr.values()];const d=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);if(lastD)me.sph.r=Math.max(me.rmin,Math.min(me.rmax,me.sph.r*lastD/d));lastD=d}
  });
  const up=e=>{
    const had=ptr.has(e.pointerId);ptr.delete(e.pointerId);
    if(had&&moved<5&&ptr.size===0)me._pick(e);
    lastD=0;
  };
  c.addEventListener('pointerup',up);c.addEventListener('pointercancel',e=>{ptr.delete(e.pointerId)});
  c.addEventListener('wheel',e=>{e.preventDefault();me.sph.r=Math.max(me.rmin,Math.min(me.rmax,me.sph.r*Math.exp(e.deltaY*.0012)))},{passive:false});
};
Viewer.prototype._pick=function(e){
  const rc=this.canvas.getBoundingClientRect();
  const m=new T.Vector2(((e.clientX-rc.left)/rc.width)*2-1,-((e.clientY-rc.top)/rc.height)*2+1);
  this.ray.setFromCamera(m,this.cam);
  const objs=[];this.root&&this.root.traverse(o=>{if(o.userData&&o.userData.pick&&o.visible&&o.parent&&visibleChain(o))objs.push(o)});
  const hit=this.ray.intersectObjects(objs,false)[0];
  if(hit)this.select(hit.object);else this.select(null);
};
function visibleChain(o){while(o){if(!o.visible)return false;o=o.parent}return true}
Viewer.prototype.select=function(o){
  if(this.sel&&this.sel.material&&this.sel.material.emissive&&this.sel.userData._em!=null){this.sel.material.emissive.setHex(this.sel.userData._em)}
  this.sel=o;
  if(!o){if(this.onDeselect)this.onDeselect();return}
  if(o.material&&o.material.emissive){o.userData._em=o.material.emissive.getHex();o.material.emissive.setHex(0x553300)}
  const p=o.userData.pick;
  if(typeof p.info==='function')this.info(p.info(o));else this.info(p.info);
  if(p.onSelect)p.onSelect(o,this);
};
Viewer.prototype.info=function(h){this.infoEl.innerHTML=h};
Viewer.prototype.frame=function(R){
  this.rmin=R*.6;this.rmax=R*5;this.sph.r=R*2.6;this.target.set(0,0,0);
};
Viewer.prototype._loop=function(){
  if(this.disposed)return;
  const me=this;let last=performance.now();
  const f=now=>{
    if(me.disposed)return;
    const dt=Math.min(.05,(now-last)/1000);last=now;
    if(me.autoRot)me.sph.th+=dt*.35;
    for(const a of me.anim)a(dt,now/1000);
    const s=me.sph;me.cam.position.set(me.target.x+s.r*Math.sin(s.ph)*Math.sin(s.th),me.target.y+s.r*Math.cos(s.ph),me.target.z+s.r*Math.sin(s.ph)*Math.cos(s.th));
    me.cam.lookAt(me.target);
    me.renderer.render(me.scene,me.cam);
    me.raf=requestAnimationFrame(f);
  };
  this.raf=requestAnimationFrame(f);
};
Viewer.prototype.clearScene=function(){
  this.anim.length=0;this.select(null);
  if(this.root){this.scene.remove(this.root);disposeTree(this.root);this.root=null}
  this.ctl.innerHTML='';this.infoEl.innerHTML='';
  if(this.ro2){this.ro2.disconnect();this.ro2=null}
  if(this.stage2){this.stage2.remove();this.stage2=null}
};
function disposeTree(o){o.traverse(x=>{if(x.geometry)x.geometry.dispose();if(x.material){(Array.isArray(x.material)?x.material:[x.material]).forEach(m=>{if(m.map)m.map.dispose();m.dispose()})}})}
Viewer.prototype.dispose=function(){
  this.disposed=true;cancelAnimationFrame(this.raf);
  if(this.ro)this.ro.disconnect();
  if(this.root)disposeTree(this.root);
  if(this.renderer){this.renderer.dispose();try{this.renderer.forceContextLoss()}catch(e){}}
  this.host.innerHTML='';
};
/* kontrol UI */
Viewer.prototype.toggle=function(label,val,fn){
  const l=E('label','v3d-t');const i=E('input');i.type='checkbox';i.checked=!!val;
  i.onchange=()=>fn(i.checked);l.append(i,document.createTextNode(' '+label));this.ctl.append(l);fn(!!val);return i;
};
Viewer.prototype.slider=function(label,min,max,val,step,fn,fmt){
  const l=E('label','v3d-s');const sp=E('span','',label);const i=E('input');i.type='range';i.min=min;i.max=max;i.step=step;i.value=val;
  const o=E('b','',fmt?fmt(+val):val);
  i.oninput=()=>{o.textContent=fmt?fmt(+i.value):i.value;fn(+i.value)};l.append(sp,i,o);this.ctl.append(l);fn(+val);return i;
};
Viewer.prototype.button=function(label,fn,cls){const b=E('button','btn sm '+(cls||'alt'),label);b.type='button';b.onclick=fn;this.ctl.append(b);return b};
Viewer.prototype.btnGroup=function(items,cur,fn){
  const g=E('div','v3d-bg');const bs=[];
  items.forEach((it,i)=>{const b=E('button','btn sm '+(i===cur?'':'alt'),it);b.type='button';b.onclick=()=>{bs.forEach((x,j)=>x.className='btn sm '+(j===i?'':'alt'));fn(i)};bs.push(b);g.append(b)});
  this.ctl.append(g);return g;
};
Viewer.prototype.setRoot=function(g){this.root=g;this.scene.add(g)};

/* ====================== UTIL 3D ====================== */
const sphereGeo=new T.SphereGeometry(1,28,20);
function mat(c,o){return new T.MeshStandardMaterial(Object.assign({color:c,roughness:.45,metalness:.05},o||{}))}
function ball(c,r,pos,o){const m=new T.Mesh(sphereGeo,mat(c,o));m.scale.setScalar(r);if(pos)m.position.copy(pos);return m}
const UP=new T.Vector3(0,1,0);
function cyl(a,b,r,c,o,seg){
  const d=b.clone().sub(a),L=d.length();
  const m=new T.Mesh(new T.CylinderGeometry(r,r,L,seg||12),mat(c,o));
  m.position.copy(a).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(UP,d.normalize());return m;
}
function sprite(txt,scale,col){
  const c=document.createElement('canvas');c.width=128;c.height=64;const x=c.getContext('2d');
  x.font='bold 40px Nunito,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';
  x.lineWidth=7;x.strokeStyle='rgba(255,255,255,.95)';x.strokeText(txt,64,34);x.fillStyle=col||'#222';x.fillText(txt,64,34);
  const t=new T.CanvasTexture(c);const s=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,depthTest:false}));s.scale.set(scale*2,scale,1);s.renderOrder=10;return s;
}
/* permukaan lobus: r(arah)=|f|, warna menurut tanda f */
function lobeGeom(fn,res,scale){
  const g=new T.SphereGeometry(1,res||56,res?Math.round(res*.7):40);
  const p=g.attributes.position,col=new Float32Array(p.count*3);const v=new T.Vector3();
  for(let i=0;i<p.count;i++){
    v.fromBufferAttribute(p,i).normalize();
    const f=fn(v.x,v.y,v.z);const r=Math.abs(f)*(scale||1);
    p.setXYZ(i,v.x*r,v.y*r,v.z*r);
    col[i*3]=f>=0?1:0;col[i*3+1]=0;col[i*3+2]=f>=0?0:1;
  }
  g.setAttribute('color',new T.BufferAttribute(col,3));g.computeVertexNormals();return g;
}
function lobeMesh(fn,pos,scale,opts){
  opts=opts||{};const g=lobeGeom(fn,opts.res,scale);
  const mt=new T.MeshStandardMaterial({vertexColors:false,color:0xffffff,transparent:true,opacity:opts.op||.78,roughness:.5,side:T.DoubleSide});
  // warna per vertex via onBeforeCompile-free cara: pakai vertexColors
  mt.vertexColors=true;mt.needsUpdate=true;
  // set palette: positif=pos color, negatif=neg color (tukar kanal)
  const c=g.attributes.color;const pc=new T.Color(opts.pos||0x3b82f6),nc=new T.Color(opts.neg||0xf59e0b);
  for(let i=0;i<c.count;i++){const isP=c.getX(i)>.5;const k=isP?pc:nc;c.setXYZ(i,k.r,k.g,k.b)}
  const m=new T.Mesh(g,mt);if(pos)m.position.copy(pos);return m;
}

/* ====================== MOLEKUL (parser SMILES-mini + VSEPR) ====================== */
const ELE={H:{v:1,c:.31,col:0xf4f4f4,en:2.2,n:'Hidrogen'},B:{v:3,c:.84,col:0xffb5b5,en:2.04},C:{v:4,c:.76,col:0x555a60,en:2.55,n:'Karbon'},N:{v:5,c:.71,col:0x3b5bdb,en:3.04,n:'Nitrogen'},O:{v:6,c:.66,col:0xe03131,en:3.44,n:'Oksigen'},F:{v:7,c:.57,col:0x8ce99a,en:3.98,n:'Fluor'},
  Si:{v:4,c:1.11,col:0xc9a96e,en:1.9},P:{v:5,c:1.07,col:0xff922b,en:2.19,n:'Fosfor'},S:{v:6,c:1.05,col:0xffd43b,en:2.58,n:'Belerang'},Cl:{v:7,c:1.02,col:0x40c057,en:3.16,n:'Klor'},Br:{v:7,c:1.2,col:0xa52a2a,en:2.96,n:'Brom'},I:{v:7,c:1.39,col:0x862e9c,en:2.66,n:'Iod'},Xe:{v:8,c:1.4,col:0x3bc9db,en:2.6,n:'Xenon'}};
const ORG={B:[3],C:[4],N:[3,5],O:[2],P:[3,5],S:[2,4,6],F:[1],Cl:[1],Br:[1],I:[1]};
function parseSmi(s){
  const at=[],bd=[];let prev=-1,stack=[],ord=1,i=0;
  const add=(e,q,nh,br)=>{const a={e,q:q||0,nh:nh||0,br:!!br,id:at.length};at.push(a);if(prev>=0)bd.push({a:prev,b:a.id,o:ord});ord=1;prev=a.id;return a};
  while(i<s.length){
    const ch=s[i];
    if(ch==='('){stack.push(prev);i++}
    else if(ch===')'){prev=stack.pop();i++}
    else if(ch==='='){ord=2;i++}else if(ch==='#'){ord=3;i++}else if(ch==='-'){ord=1;i++}
    else if(ch==='['){
      const j=s.indexOf(']',i);const t=s.slice(i+1,j);const m=t.match(/^([A-Z][a-z]?)(H(\d*))?([+-]\d*|\++|-+)?$/);
      let q=0;if(m[4]){const g=m[4];if(/^[+-]\d+$/.test(g))q=parseInt(g);else q=(g[0]==='+'?1:-1)*g.length}
      add(m[1],q,m[2]?(m[3]?+m[3]:1):0,true);i=j+1;
    }else{
      let e=ch;if(s.slice(i,i+2)==='Cl'||s.slice(i,i+2)==='Br'){e=s.slice(i,i+2)}
      i+=e.length;add(e,0,0,false);
    }
  }
  // H eksplisit & implisit
  const deg=a=>bd.filter(b=>b.a===a||b.b===a).reduce((t,b)=>t+b.o,0);
  const base=at.length;
  at.slice().forEach(a=>{
    let nH=a.nh;
    if(!a.br&&ORG[a.e]){const d=deg(a.id);const vs=ORG[a.e];const v=vs.find(x=>x>=d);nH=v==null?0:v-d}
    for(let k=0;k<nH;k++){const h={e:'H',q:0,nh:0,br:true,id:at.length};at.push(h);bd.push({a:a.id,b:h.id,o:1})}
  });
  at.forEach(a=>{
    const nb=bd.filter(b=>b.a===a.id||b.b===a.id);a.nb=nb.map(b=>b.a===a.id?b.b:b.a);a.bo=nb.map(b=>b.o);
    a.sig=a.nb.length;a.pi=a.bo.reduce((t,o)=>t+o-1,0);
    const V=(ELE[a.e]||{v:4}).v;const free=V-a.q-a.bo.reduce((t,o)=>t+o,0);
    a.lp=Math.max(0,Math.floor(free/2));a.rad=free>0&&free%2?1:0;
    a.n=a.sig+a.lp+a.rad;
  });
  return {at,bd};
}
const SQ3=Math.sqrt(3);
function slotDirs(n){
  const v=(x,y,z)=>new T.Vector3(x,y,z).normalize();
  if(n<=1)return [v(0,0,1)];
  if(n===2)return [v(0,0,1),v(0,0,-1)];
  if(n===3)return [v(1,0,0),v(-.5,SQ3/2,0),v(-.5,-SQ3/2,0)];
  if(n===4)return [v(1,1,1),v(1,-1,-1),v(-1,1,-1),v(-1,-1,1)];
  if(n===5)return [v(1,0,0),v(-.5,SQ3/2,0),v(-.5,-SQ3/2,0),v(0,0,1),v(0,0,-1)];
  return [v(0,0,1),v(0,0,-1),v(1,0,0),v(-1,0,0),v(0,1,0),v(0,-1,0)];
}
const GEO_E={1:'linear',2:'linear',3:'trigonal planar',4:'tetrahedral',5:'bipiramida trigonal',6:'oktahedral'};
const HYB={1:'—',2:'sp',3:'sp²',4:'sp³',5:'sp³d',6:'sp³d²'};
const ANG={2:'180°',3:'120°',4:'109,5°',5:'90° / 120° / 180°',6:'90° / 180°'};
function molShape(b,l){
  const n=b+l;
  const t={'2,0':'linear','3,0':'segitiga planar','2,1':'bengkok (V)','4,0':'tetrahedral','3,1':'piramida trigonal','2,2':'bengkok (V)','1,3':'linear','5,0':'bipiramida trigonal','4,1':'jungkat-jungkit (see-saw)','3,2':'bentuk-T','2,3':'linear','6,0':'oktahedral','5,1':'piramida segiempat','4,2':'segiempat planar'};
  return t[b+','+l]||(n<=2?'linear':'—');
}
/* tata letak 3D */
function layout(m){
  const {at}=m;let root=0,best=-1;
  at.forEach(a=>{if(a.e==='H')return;const hv=a.nb.filter(j=>at[j].e!=='H').length;const sc=a.sig*10+hv; if(sc>best){best=sc;root=a.id}});
  const pos=at.map(()=>null),Rq=at.map(()=>null),slotsInfo=at.map(()=>null);
  const lpDirs=[];
  const q0=new T.Quaternion();
  const place=(id,parentId,depth)=>{
    const a=at[id];const n=Math.max(a.n,1);const dirs=slotDirs(n);
    // slot lone pair / bonding
    const L=a.lp+a.rad;let lpIdx=[];
    if(n===5){lpIdx=[0,1,2,3,4].slice(0,L)}else if(n===6){lpIdx=[0,1,2,3,4,5].slice(0,L)}else lpIdx=[...Array(L).keys()].map(k=>n-1-k);
    if(n===4||n===3||n===2)lpIdx=[...Array(L).keys()].map(k=>k); // PEB di slot awal
    const bondIdx=[...Array(n).keys()].filter(k=>!lpIdx.includes(k));
    // rotasi
    let R=new T.Quaternion();
    if(parentId!=null){
      const u=pos[parentId].clone().sub(pos[id]).normalize();
      const ps=bondIdx[0];R.setFromUnitVectors(dirs[ps],u);
      const roll=new T.Quaternion().setFromAxisAngle(u,(depth%2?60:0)*D2R+(depth>1?20*D2R:0));R.premultiply(roll);
    }else{R.setFromEuler(new T.Euler(.15,.1,0))}
    Rq[id]=R;
    const wd=dirs.map(d=>d.clone().applyQuaternion(R));
    slotsInfo[id]={dirs:wd,lpIdx,bondIdx,n};
    let k=parentId!=null?1:0;
    const kids=a.nb.filter(j=>j!==parentId);
    kids.forEach(j=>{
      const bi=bondIdx[k++];if(bi==null)return;
      const o=a.bo[a.nb.indexOf(j)];
      const len=((ELE[a.e]||{c:1}).c+(ELE[at[j].e]||{c:1}).c)*(o===1?1:o===2?.93:.87);
      pos[j]=pos[id].clone().addScaledVector(wd[bi],len);
      place(j,id,depth+1);
    });
  };
  pos[root]=new T.Vector3();place(root,null,0);
  return {root,pos,slotsInfo};
}
function atomInfo(m,L,id){
  const a=m.at[id];const sl=L.slotsInfo[id];const el=ELE[a.e]||{};
  let h=`<b>Atom ${a.e}${el.n?' ('+el.n+')':''}</b>`;
  if(a.q)h+=` · muatan formal ${a.q>0?'+'+(a.q>1?a.q:''):'−'+(a.q<-1?-a.q:'')}`;
  if(a.sig<=1&&a.lp===0&&a.e==='H')return h+'<br>Atom terminal: hanya 1 ikatan σ, tidak punya geometri sendiri.';
  const n=a.n;
  h+=`<br>Domain elektron <b>${n}</b> = ${a.sig} ikatan (σ) + ${a.lp}${a.rad?' PEB + 1 elektron tunggal':' PEB'}`;
  h+=`<br>Susunan domain: <b>${GEO_E[n]||'—'}</b> · bentuk di sekitar atom ini: <b>${molShape(a.sig,a.lp+a.rad)}</b>`;
  h+=`<br>Hibridisasi: <b>${HYB[n]||'—'}</b> · ikatan: ${a.sig}σ + ${a.pi}π`;
  if(ANG[n])h+=`<br>Sudut ikatan ideal: ${ANG[n]}${a.lp?' (PEB menolak lebih kuat → sudut sebenarnya sedikit lebih kecil)':''}`;
  return h;
}
function buildMolecule(V,m,opt){
  opt=opt||{};
  const L=layout(m);const g=new T.Group();V.setRoot(g);
  const ctr=new T.Vector3();let cnt=0;L.pos.forEach(p=>{if(p){ctr.add(p);cnt++}});ctr.multiplyScalar(1/cnt);
  const content=new T.Group();g.add(content);content.position.copy(ctr).multiplyScalar(-1);
  const meshes=[],labels=[],lps=[],hybs=[];
  m.at.forEach(a=>{
    const p=L.pos[a.id];if(!p)return;
    const el=ELE[a.e]||{c:1,col:0x999999};
    const b=ball(el.col,Math.max(.22,el.c*.42),p);b.userData.pick={info:()=>atomInfo(m,L,a.id)};b.userData.aid=a.id;content.add(b);meshes.push(b);
    const sp=sprite(a.e,.5);sp.position.copy(p);sp.visible=false;content.add(sp);labels.push(sp);
    // PEB
    const si=L.slotsInfo[a.id];
    si.lpIdx.forEach(k=>{
      if(k>=si.dirs.length)return;
      const d=si.dirs[k];
      const lobe=new T.Mesh(sphereGeo,mat(0xffd8f0,{transparent:true,opacity:.55,emissive:0x331122}));
      lobe.scale.set(.32,.32,.6);lobe.position.copy(p).addScaledVector(d,.55);lobe.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),d);
      lobe.userData.pick={info:`<b>Pasangan elektron bebas (PEB)</b> pada atom ${a.e}<br>Menempati satu domain elektron, tetapi tidak ikut menentukan posisi atom lain — hanya menolak pasangan ikatan lebih kuat.`};
      content.add(lobe);lps.push(lobe);
    });
    // orbital hibrida
    if(a.n>=2&&a.n<=4&&a.e!=='H'){
      const c1={2:Math.sqrt(3)/1,3:Math.sqrt(2)*SQ3/1,4:3}[a.n],n0={2:Math.SQRT2,3:SQ3,4:2}[a.n];
      si.dirs.forEach((d,k)=>{
        const fn=(x,y,z)=>{const c=x*d.x+y*d.y+z*d.z;return (1+c1*c)/n0};
        const ms=lobeMesh(fn,p,.55,{res:36,op:.5});ms.visible=false;content.add(ms);hybs.push(ms);
      });
    }
  });
  // ikatan
  const bonds=[];
  m.bd.forEach(b=>{
    const A=L.pos[b.a],B=L.pos[b.b];if(!A||!B)return;
    const dir=B.clone().sub(A);const side=new T.Vector3().crossVectors(dir,new T.Vector3(.3,.8,.5)).normalize();
    if(side.lengthSq()<1e-6)side.set(1,0,0);
    const offs=b.o===1?[0]:b.o===2?[-.1,.1]:[-.16,0,.16];
    const grp=new T.Group();
    offs.forEach((o,ix)=>{const off=side.clone().multiplyScalar(o);const c=cyl(A.clone().add(off),B.clone().add(off),.085,b.o===1?0xb8bcc4:(ix===1&&b.o===3?0xb8bcc4:0xff9f1c));grp.add(c);c.userData.pick={info:`<b>Ikatan ${m.at[b.a].e}–${m.at[b.b].e}</b>: ${b.o===1?'tunggal = 1 σ':b.o===2?'rangkap dua = 1 σ + 1 π':'rangkap tiga = 1 σ + 2 π'}<br>Orde ikatan ${b.o} · panjang skematis ≈ ${(dir.length()).toFixed(2)} Å`};bonds.push(c)});
    content.add(grp);
  });
  // dipol
  const dip=new T.Vector3();
  m.bd.forEach(b=>{const A=L.pos[b.a],B=L.pos[b.b];if(!A||!B)return;const ea=(ELE[m.at[b.a].e]||{en:2.5}).en,eb=(ELE[m.at[b.b].e]||{en:2.5}).en;dip.addScaledVector(B.clone().sub(A).normalize(),eb-ea)});
  const dg=new T.Group();content.add(dg);dg.visible=false;
  if(dip.length()>.15){
    const mid=new T.Vector3();const d=dip.clone().multiplyScalar(1.1);const A=d.clone().multiplyScalar(-.5),B=d.clone().multiplyScalar(.5);
    dg.add(cyl(A,B,.06,0x7c3aed));const cone=new T.Mesh(new T.ConeGeometry(.17,.4,16),mat(0x7c3aed));cone.position.copy(B);cone.quaternion.setFromUnitVectors(UP,d.clone().normalize());dg.add(cone);
    dg.position.copy(ctr);
  }
  const polar=dip.length()>.15;
  let R=0;L.pos.forEach(p=>{if(p)R=Math.max(R,p.distanceTo(ctr))});V.frame(Math.max(R+1.2,2.2));
  V.toggle('Label atom',false,v=>labels.forEach(s=>s.visible=v));
  V.toggle('Pasangan elektron bebas',true,v=>lps.forEach(s=>s.visible=v));
  if(hybs.length)V.toggle('Orbital hibrida',false,v=>hybs.forEach(s=>s.visible=v));
  V.toggle('Ikatan polar (panah dipol)',false,v=>{dg.visible=v&&polar});
  const rt=m.at[L.root];
  const heavy=m.at.filter(a=>a.e!=='H');
  let note=heavy.length>1?`${heavy.length} atom berat`:'';
  V.info(`<b>${opt.title||'Molekul'}</b> — klik atom atau ikatan.<br>${polar?'Momen dipol bersih ≠ 0 → molekul <b>polar</b> (perkiraan dari selisih keelektronegatifan &amp; geometri).':'Dipol ikatan saling meniadakan / tidak ada → molekul <b>nonpolar</b> (perkiraan).'}${opt.note?'<br>'+opt.note:''}`);
  V.autoRot=true;
}

/* ====================== KRISTAL ====================== */
function fcc(o){return [[0,0,0],[0,.5,.5],[.5,0,.5],[.5,.5,0]].map(p=>p.map((x,i)=>x+(o?o[i]:0)))}
const TETRA8=[[.25,.25,.25],[.25,.75,.75],[.75,.25,.75],[.75,.75,.25],[.75,.75,.75],[.75,.25,.25],[.25,.75,.25],[.25,.25,.75]];
const CRY={
  cscl:{n:'CsCl',cell:[1,1,1],sp:[{l:'Br⁻',c:0xb5651d,r:.2,p:[[0,0,0]]},{l:'Cs⁺',c:0x8e6bd8,r:.26,p:[[.5,.5,.5]]}],note:'Tipe CsCl: kubus sederhana; kation di pusat badan, anion di 8 sudut. Bilangan koordinasi 8:8.'},
  nacl:{n:'NaCl',cell:[1,1,1],sp:[{l:'Cl⁻ (fcc)',c:0x40c057,r:.2,p:fcc()},{l:'Na⁺',c:0x6a8cff,r:.13,p:[[.5,0,0],[0,.5,0],[0,0,.5],[.5,.5,.5]]}],note:'Tipe NaCl (garam batu): anion membentuk fcc, kation mengisi semua lubang oktahedral. Bilangan koordinasi 6:6.'},
  bcc:{n:'bcc',cell:[1,1,1],sp:[{l:'Atom logam',c:0xc0c6d0,r:.22,p:[[0,0,0],[.5,.5,.5]]}],note:'Kubus berpusat badan (bcc): 2 atom per sel, bilangan koordinasi 8, efisiensi kemasan 68%.'},
  fccm:{n:'fcc',cell:[1,1,1],sp:[{l:'Atom logam',c:0xe9c46a,r:.18,p:fcc()}],note:'Kubus berpusat muka (fcc): 4 atom per sel, bilangan koordinasi 12, efisiensi kemasan 74%.'},
  scm:{n:'kubus sederhana',cell:[1,1,1],sp:[{l:'Atom',c:0xc0c6d0,r:.22,p:[[0,0,0]]}],note:'Kubus sederhana: 1 atom per sel, bilangan koordinasi 6.'},
  fluorite:{n:'Fluorit',cell:[1,1,1],sp:[{l:'Kation (fcc)',c:0x6a8cff,r:.2,p:fcc()},{l:'Anion (lubang tetrahedral)',c:0x74c69d,r:.12,p:TETRA8}],note:'Tipe fluorit (CaF₂): kation fcc, anion mengisi seluruh 8 lubang tetrahedral. Bilangan koordinasi kation 8, anion 4.'},
  antifl:{n:'Anti-fluorit',cell:[1,1,1],sp:[{l:'Anion (fcc)',c:0xe76f51,r:.2,p:fcc()},{l:'Kation (lubang tetrahedral)',c:0x8e6bd8,r:.12,p:TETRA8}],note:'Anti-fluorit (mis. Li₂O, K₂Te): anion fcc, kation mengisi 8 lubang tetrahedral → rumus M₂X.'},
  zb:{n:'Seng blenda',cell:[1,1,1],sp:[{l:'Anion (fcc)',c:0xffd43b,r:.2,p:fcc()},{l:'Kation (½ lubang tetrahedral)',c:0x868e96,r:.13,p:[[.25,.25,.25],[.75,.75,.25],[.75,.25,.75],[.25,.75,.75]]}],note:'Seng blenda (ZnS): anion fcc, kation mengisi ½ lubang tetrahedral (4 dari 8). Bilangan koordinasi 4:4.'},
  perov:{n:'Perovskit',cell:[1,1,1],sp:[{l:'A (sudut)',c:0x74c0fc,r:.17,p:[[0,0,0]]},{l:'B (pusat)',c:0xb197fc,r:.1,p:[[.5,.5,.5]]},{l:'O²⁻ (pusat muka)',c:0xe03131,r:.12,p:[[.5,.5,0],[.5,0,.5],[0,.5,.5]]}],note:'Perovskit ABO₃: A di 8 sudut (1), B di pusat (1), O di 6 pusat muka (3).'},
  m3x:{n:'M₃X',cell:[1,1,1],sp:[{l:'X (sudut)',c:0x2f9e44,r:.14,p:[[0,0,0]]},{l:'M (tengah rusuk)',c:0x6a8cff,r:.11,p:[[.5,0,0],[0,.5,0],[0,0,.5]]}],note:'M₃X: X di 8 sudut (8×⅛ = 1), M di 12 tengah rusuk (12×¼ = 3).'},
  ndS2:{n:'NdS₂ (tetragonal)',cell:[1,1,2],sp:[{l:'S (sudut + muka)',c:0xffd43b,r:.1,p:[[0,0,0],[.5,.5,0],[.5,0,.5],[0,.5,.5]]},{l:'Nd (4 muka, digeser ke dalam)',c:0xb197fc,r:.075,p:[[.5,.12,.5],[.12,.5,.5]],z:2}],note:'Sel tetragonal a = b = 4,02 Å, c = 8,03 Å (c ≈ 2a). Posisi Nd digeser sedikit ke dalam hanya agar tidak menumpuk dengan S; hitungan sel: S = 8×⅛ + 6×½ = 4, Nd = 4×½ = 2.'}
};
function genDrawn(sp,nx,ny,nz){
  const out=[];
  sp.forEach((s,si)=>s.p.forEach(f=>{
    const ax=f.map((v,k)=>{const n=[nx,ny,nz][k];const a=[];for(let i=0;i<n;i++)a.push(i+v);if(Math.abs(v)<1e-9)a.push(n);return a});
    ax[0].forEach(x=>ax[1].forEach(y=>ax[2].forEach(z=>out.push({si,f:[x,y,z],base:f}))));
  }));
  return out;
}
function boundaryCount(f){return f.filter(v=>Math.abs(v)<1e-9||Math.abs(v-1)<1e-9).length}
function buildCrystal(V,key,opt){
  const C=typeof key==='string'?CRY[key]:key;opt=opt||{};
  const cell=C.cell;const g=new T.Group();V.setRoot(g);
  const content=new T.Group();g.add(content);
  const S=C.sp;
  let nx=1,rScale=1,showBonds=false,showEdges=true,showLbl=false;
  let atomsGrp=null,bondGrp=null,ghost=null;
  const toC=f=>new T.Vector3(f[0]*cell[0],f[1]*cell[1],f[2]*cell[2]);
  const ctrOf=n=>new T.Vector3(n*cell[0]/2,n*cell[1]/2,n*cell[2]/2);
  // semua posisi periodik (untuk bilangan koordinasi)
  const per=[];S.forEach((s,si)=>s.p.forEach(f=>{for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++)per.push({si,pos:toC([f[0]+i,f[1]+j,f[2]+k])})}));
  // jarak tetangga terdekat lintas jenis (atau sejenis jika hanya satu jenis)
  let dnn=1e9;
  const mono=S.length===1;
  const base0=[];S.forEach((s,si)=>s.p.forEach(f=>base0.push({si,pos:toC(f)})));
  base0.forEach(a=>per.forEach(b=>{if(mono?(b.si===a.si):(b.si!==a.si)){const d=a.pos.distanceTo(b.pos);if(d>1e-6&&d<dnn)dnn=d}}));
  const Z=S.map(s=>s.z!=null?s.z:s.p.length);
  const minDim=Math.min(...cell);
  const edges=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(cell[0],cell[1],cell[2])),new T.LineBasicMaterial({color:0x6b7280}));
  content.add(edges);
  function rebuild(){
    if(atomsGrp){content.remove(atomsGrp);disposeTree(atomsGrp)}
    if(bondGrp){content.remove(bondGrp);disposeTree(bondGrp)}
    atomsGrp=new T.Group();bondGrp=new T.Group();content.add(atomsGrp,bondGrp);
    const dr=genDrawn(S,nx,nx,nx);
    const off=ctrOf(nx);
    edges.position.set(0,0,0);edges.position.copy(new T.Vector3(cell[0]/2,cell[1]/2,cell[2]/2));
    const meshes=[];
    dr.forEach(d=>{
      const s=S[d.si];const p=toC(d.f);
      const m=ball(s.c,s.r*minDim*rScale*1.9,p);
      m.userData.pick={info:()=>atomInfo2(d)};m.userData.d=d;m.userData.si=d.si;atomsGrp.add(m);meshes.push(m);
    });
    atomsGrp.userData.n=meshes.length;
    if(showBonds){
      for(let i=0;i<meshes.length;i++)for(let j=i+1;j<meshes.length;j++){
        const a=meshes[i],b=meshes[j];if(mono?(a.userData.si!==b.userData.si):(a.userData.si===b.userData.si))continue;
        const dd=a.position.distanceTo(b.position);
        if(dd<dnn*1.02)bondGrp.add(cyl(a.position,b.position,.022*minDim,0x8b929c));
      }
    }
    content.position.copy(off).multiplyScalar(-1);
    edges.visible=showEdges;
    V.frame(Math.max(nx*Math.max(...cell)*.95,1.4));
  }
  function atomInfo2(d){
    const s=S[d.si];const bc=boundaryCount(d.f);
    const part=s.z!=null?'—':(bc===3?'⅛ (sudut)':bc===2?'¼ (rusuk)':bc===1?'½ (muka)':'1 (di dalam sel)');
    // koordinasi
    const p=toC(d.f);let tol=dnn*1.02,nn=[];
    per.forEach(o=>{if(mono?(o.si===d.si):(o.si!==d.si)){const dd=p.distanceTo(o.pos);if(dd>1e-6&&dd<tol)nn.push(o)}});
    // hapus duplikat posisi
    const seen={};nn=nn.filter(o=>{const k=o.pos.toArray().map(x=>x.toFixed(3)).join(',');if(seen[k])return false;seen[k]=1;return true});
    showCN(p,nn);
    let h=`<b>${s.l}</b> · bagian atom dalam satu sel: ${part}`;
    h+=`<br>Bilangan koordinasi: <b>${nn.length}</b> (tetangga ${mono?'sejenis':'lawan jenis'} terdekat, jarak ≈ ${dnn.toFixed(3)}a)`;
    return h;
  }
  function showCN(p,nn){
    if(ghost){content.remove(ghost);disposeTree(ghost)}
    ghost=new T.Group();content.add(ghost);
    nn.forEach(o=>{const m=ball(0xffe066,.035*minDim,o.pos,{emissive:0x886600});ghost.add(m);ghost.add(cyl(p,o.pos,.012*minDim,0xff922b))});
  }
  V.onDeselect=()=>{if(ghost){content.remove(ghost);disposeTree(ghost);ghost=null}};
  V.toggle('Supersel 2×2×2',false,v=>{nx=v?2:1;rebuild()});
  V.toggle('Garis ikatan terdekat',false,v=>{showBonds=v;rebuild()});
  V.toggle('Rangka sel',true,v=>{showEdges=v;edges.visible=v});
  V.slider('Ukuran atom',.35,1.25,1,.01,v=>{rScale=v;rebuild()},v=>Math.round(v*100)+'%');
  // legenda & hitungan
  const leg=S.map((s,i)=>`<span class="v3d-lg"><i style="background:#${s.c.toString(16).padStart(6,'0')}"></i>${s.l}: <b>${Z[i]}</b></span>`).join(' ');
  const f=Z.length>1?Z.map((z,i)=>S[i].l.replace(/ \(.*\)/,'')+'<sub>'+z+'</sub>').join(''):'';
  V.info(`<b>${C.n}</b> — ${C.note}<br>${leg}<br><small>Klik sebuah atom: lihat porsinya dalam sel &amp; bilangan koordinasinya (titik kuning = tetangga terdekat).</small>`);
  rebuild();
}

/* ====================== ORBITAL ATOM ====================== */
const ORB={
  '1s':{f:(x,y,z)=>1,n:'1s',d:'Bola; tak punya simpul sudut (l = 0). 1 orbital.'},
  '2p':{ps:{px:(x,y,z)=>x*1.6,py:(x,y,z)=>y*1.6,pz:(x,y,z)=>z*1.6}},
};
const AO={
  s:{n:'s',f:()=>1,d:'l = 0: bola, tidak punya bidang simpul sudut. Nilai m<sub>l</sub> = 0 (1 orbital).'},
  px:{n:'p<sub>x</sub>',f:(x,y,z)=>x*1.7,d:'l = 1: dua cuping dengan tanda fasa berlawanan, bidang simpul yz. m<sub>l</sub> = −1, 0, +1 (3 orbital p).'},
  py:{n:'p<sub>y</sub>',f:(x,y,z)=>y*1.7,d:'l = 1: dua cuping dengan tanda fasa berlawanan, bidang simpul xz.'},
  pz:{n:'p<sub>z</sub>',f:(x,y,z)=>z*1.7,d:'l = 1: dua cuping dengan tanda fasa berlawanan, bidang simpul xy.'},
  dz2:{n:'d<sub>z²</sub>',f:(x,y,z)=>(3*z*z-1)*.8,d:'l = 2: dua cuping sepanjang sumbu z + cincin (donat) di bidang xy. m<sub>l</sub> = 0.'},
  dx2:{n:'d<sub>x²−y²</sub>',f:(x,y,z)=>(x*x-y*y)*2.1,d:'l = 2: empat cuping di sepanjang sumbu x dan y.'},
  dxy:{n:'d<sub>xy</sub>',f:(x,y,z)=>x*y*4.2,d:'l = 2: empat cuping di antara sumbu x dan y.'},
  dxz:{n:'d<sub>xz</sub>',f:(x,y,z)=>x*z*4.2,d:'l = 2: empat cuping di antara sumbu x dan z.'},
  dyz:{n:'d<sub>yz</sub>',f:(x,y,z)=>y*z*4.2,d:'l = 2: empat cuping di antara sumbu y dan z.'}
};
function axes(g,L){
  [[1,0,0,0xe03131],[0,1,0,0x2f9e44],[0,0,1,0x1c7ed6]].forEach(a=>{const v=new T.Vector3(a[0],a[1],a[2]).multiplyScalar(L);g.add(cyl(v.clone().multiplyScalar(-1),v,.012,a[3],{transparent:true,opacity:.6}))});
}
function buildOrbital(V,spec){
  const g=new T.Group();V.setRoot(g);
  const keys=spec.show||['s','px','py','pz','dz2','dx2','dxy','dxz','dyz'];
  let cur=spec.pick||keys[0],cm=null,nuc=ball(0x333,.07);g.add(nuc);axes(g,1.9);
  const lab=spec.nl||{};
  function show(k){
    if(cm){g.remove(cm);disposeTree(cm)}
    const o=AO[k];cm=lobeMesh(o.f,null,1,{res:70,op:.85});g.add(cm);
    V.info(`<b>Orbital ${o.n}</b>${lab[k]?' — '+lab[k]:''}<br>${o.d}<br><span class="v3d-lg"><i style="background:#3b82f6"></i>fasa +</span> <span class="v3d-lg"><i style="background:#f59e0b"></i>fasa −</span> · bola hitam = inti`);
  }
  V.btnGroup(keys.map(k=>AO[k].n.replace(/<[^>]+>/g,m=>m)),keys.indexOf(cur),i=>{cur=keys[i];show(cur)});
  // hapus label HTML tag di tombol → pakai innerHTML sudah
  V.frame(2.2);show(cur);
}
/* ====================== MODEL BOHR ====================== */
const RH=1.09678e7,H_EV=13.6057;
function seriesName(n1){return {1:'Lyman (UV)',2:'Balmer (tampak)',3:'Paschen (IR)',4:'Brackett (IR)',5:'Pfund (IR)'}[n1]||'deret n₁='+n1}
function wlColor(nm){let r=0,g=0,b=0;if(nm>=380&&nm<440){r=-(nm-440)/60;b=1}else if(nm<490&&nm>=440){g=(nm-440)/50;b=1}else if(nm<510&&nm>=490){g=1;b=-(nm-510)/20}else if(nm<580&&nm>=510){r=(nm-510)/70;g=1}else if(nm<645&&nm>=580){r=1;g=-(nm-645)/65}else if(nm<=750&&nm>=645){r=1}else return null;return new T.Color(r,g,b)}
function buildBohr(V,spec){
  const Z=spec.Z||1,g=new T.Group();V.setRoot(g);
  const name=spec.name||'atom mirip H';
  const N=Math.max(6,(spec.n2||4)+1);const rad=n=>.55*Math.sqrt(n)*1.0+n*.18;
  g.add(ball(0xdc2626,.28+Math.min(.1,Z*.01)));
  const shells=[];
  for(let n=1;n<=N;n++){
    const geo=new T.TorusGeometry(rad(n),.012,8,128);const m=new T.Mesh(geo,mat(0x6b7280,{transparent:true,opacity:.7}));m.rotation.x=Math.PI/2;g.add(m);
    const hit=new T.Mesh(new T.TorusGeometry(rad(n),.09,8,64),new T.MeshBasicMaterial({visible:false}));hit.rotation.x=Math.PI/2;
    hit.userData.pick={info:()=>{const E=-H_EV*Z*Z/(n*n);return `<b>Kulit n = ${n}</b> (${name}, Z = ${Z})<br>E<sub>n</sub> = −13,6·Z²/n² = <b>${E.toFixed(2)} eV</b> = ${(E*1.602177e-19).toExponential(3)} J<br>Jari-jari r<sub>n</sub> = 52,9 pm·n²/Z = <b>${(52.9*n*n/Z).toFixed(1)} pm</b>`}};
    g.add(hit);m.userData.n=n;shells.push(m);
  }
  const el=ball(0x2563eb,.13);g.add(el);const eg=ball(0x2563eb,.2,null,{transparent:true,opacity:.25});g.add(eg);
  let cn=spec.n2||4,ph=0,jump=null,photon=null;
  const setN=n=>{cn=n;shells.forEach(s=>{s.material.color.setHex(s.userData.n===n?0x2563eb:0x6b7280);s.material.opacity=s.userData.n===n?1:.55})};
  setN(cn);
  V.anim.push((dt)=>{
    let r=rad(cn);
    if(jump){jump.t+=dt*1.2;const k=Math.min(1,jump.t);r=rad(jump.a)+(rad(jump.b)-rad(jump.a))*(k*k*(3-2*k));if(k>=1){cn=jump.b;setN(cn);const done=jump.cb;jump=null;if(done)done()}}
    ph+=dt*(1.4/Math.sqrt(cn));el.position.set(r*Math.cos(ph),0,r*Math.sin(ph));eg.position.copy(el.position);
    if(photon){photon.t+=dt*1.1;const k=photon.t;photon.m.position.copy(photon.p0).addScaledVector(photon.d,k*3.2);photon.m.material.opacity=Math.max(0,1-k/1.4);if(k>1.4){g.remove(photon.m);photon=null}}
  });
  let n2=spec.n2||4,n1=spec.n1||2;
  const out=E('div','v3d-calc');V.ctl.append(out);
  const calc=()=>{
    const inv=Z*Z*RH*(1/(n1*n1)-1/(n2*n2));const lam=1/inv*1e9;const dE=H_EV*Z*Z*(1/(n1*n1)-1/(n2*n2));
    const col=wlColor(lam);
    out.innerHTML=`n₂ = <b>${n2}</b> → n₁ = <b>${n1}</b> · ${seriesName(n1)}<br>ΔE = <b>${dE.toFixed(3)} eV</b> = ${(dE*1.602177e-19).toExponential(3)} J<br>λ = <b>${lam.toFixed(2)} nm</b> ${col?'<i class="v3d-dot" style="background:#'+col.getHexString()+'"></i> (tampak)':(lam<380?'(UV)':'(inframerah)')}`;
    return {lam,col};
  };
  const s1=E('label','v3d-s');const mk=(lab,v,lo,hi,fn)=>{const l=E('label','v3d-s');const i=E('input');i.type='range';i.min=lo;i.max=hi;i.step=1;i.value=v;const b=E('b','',v);i.oninput=()=>{b.textContent=i.value;fn(+i.value)};l.append(E('span','',lab),i,b);V.ctl.append(l);return i};
  const i2=mk('n₂ (awal)',n2,2,N,v=>{n2=v;if(n1>=n2){n1=n2-1;i1.value=n1;i1.nextSibling.textContent=n1}calc();setN(n2)});
  const i1=mk('n₁ (akhir)',n1,1,N-1,v=>{n1=v;if(n2<=n1){n2=n1+1;i2.value=n2;i2.nextSibling.textContent=n2}calc();setN(n2)});
  V.button('▶ Emisi: elektron turun n₂→n₁',()=>{
    setN(n2);cn=n2;const c=calc();
    jump={a:n2,b:n1,t:0,cb:()=>{
      const m=new T.Mesh(new T.SphereGeometry(.14,16,12),new T.MeshBasicMaterial({color:c.col?c.col.getHex():0xdddddd,transparent:true,opacity:1}));
      const d=new T.Vector3(Math.cos(ph),.35,Math.sin(ph)).normalize();photon={m,t:0,p0:el.position.clone(),d};g.add(m);
    }};
  },'');
  V.button('⏫ Absorpsi n₁→n₂',()=>{cn=n1;setN(n1);jump={a:n1,b:n2,t:0}},'alt');
  V.frame(rad(N)+.6);
  calc();
  V.info(`<b>Model Bohr — ${name}</b> (Z = ${Z})<br>E<sub>n</sub> = −2,178×10⁻¹⁸ J·Z²/n² ; 1/λ = R<sub>H</sub>·Z²(1/n₁² − 1/n₂²). Klik sebuah kulit untuk melihat energi &amp; jari-jarinya; geser n₂/n₁ lalu tekan tombol emisi.${spec.note?'<br>'+spec.note:''}`);
}
/* ====================== KOMPLEKS OKTAHEDRAL ====================== */
const OP=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
const LIGC={Cl:0x40c057,CN:0x495057,en:0x4c6ef5,H2O:0xe03131,F:0x8ce99a,CO:0x343a40,N:0x4c6ef5,O:0xe03131};
function buildComplex(V,spec){
  const g=new T.Group();V.setRoot(g);const iso=spec.iso;let cur=0,cg=null;
  const ds=spec.cf;
  function show(k){
    if(cg){g.remove(cg);disposeTree(cg)}
    const I=iso[k];cg=new T.Group();g.add(cg);
    const metal=ball(0xd6336c,.5);metal.userData.pick={info:`<b>${spec.metal}</b> — ion pusat. Bilangan koordinasi 6 → bentuk <b>oktahedral</b> (hibridisasi d²sp³ / sp³d² menurut teori ikatan valensi).`};cg.add(metal);
    const L=2.2;
    I.pos.forEach((l,i)=>{
      const p=new T.Vector3(...OP[i]).multiplyScalar(L);
      const col=LIGC[l.k]||0x999999;
      const b=ball(col,l.r||.34,p);b.userData.pick={info:`<b>Ligan ${l.t||l.k}</b> pada posisi ${['+x','−x','+y','−y','+z','−z'][i]}<br>${l.d||''}`};cg.add(b);
      const s=sprite(l.t||l.k,.45);s.position.copy(p).multiplyScalar(1.22);cg.add(s);
      cg.add(cyl(new T.Vector3(),p.clone().multiplyScalar(1-(l.r||.34)/L*.9),.06,0xadb5bd));
    });
    (I.chel||[]).forEach(([a,b,c])=>{
      const pa=new T.Vector3(...OP[a]).multiplyScalar(L),pb=new T.Vector3(...OP[b]).multiplyScalar(L);
      const mid=pa.clone().add(pb).multiplyScalar(.5);const out=mid.clone().normalize().multiplyScalar(mid.length()*1.35);
      const cv=new T.QuadraticBezierCurve3(pa,out,pb);
      const t=new T.Mesh(new T.TubeGeometry(cv,24,.07,8),mat(I.chc||0x4c6ef5));t.userData.pick={info:`<b>Ligan kelat</b> — satu ligan (${I.chn||'en'}) mengikat ion pusat lewat dua atom donor sekaligus (ligan bidentat), membentuk cincin kelat.`};cg.add(t);
    });
    V.info(`<b>${I.name||spec.name}</b><br>${I.note||''}<br><small>Klik ion pusat, ligan, atau busur kelat untuk keterangan.</small>`);
    if(spec.cf)cfUpdate();
  }
  let cfEl=null;
  function cfUpdate(){}
  if(iso.length>1)V.btnGroup(iso.map(i=>i.tab),0,i=>{cur=i;show(i)});
  V.frame(4.2);show(0);
  if(ds)crystalField(V,ds);
}
function crystalField(V,ds){
  const box=E('div','v3d-cf');V.ctl.append(box);
  const st={d:ds.d,spin:ds.spin||'high'};
  const draw=()=>{
    const d=st.d;let t=0,e=0;
    if(st.spin==='low'){t=Math.min(6,d);e=Math.max(0,d-6)}else{t=Math.min(3,d);e=Math.min(2,Math.max(0,d-3));const r=d-5;if(r>0){t+=Math.min(3,r);e=2}}
    // pengisian: spin=high → isi t2g (3 up), eg (2 up), lalu pasangkan
    let tUp=0,tDn=0,eUp=0,eDn=0;
    if(st.spin==='high'){let k=d;const a=Math.min(3,k);tUp=a;k-=a;const b=Math.min(2,k);eUp=b;k-=b;const c=Math.min(3,k);tDn=c;k-=c;eDn=Math.min(2,k)}
    else{let k=d;const a=Math.min(3,k);tUp=a;k-=a;const c=Math.min(3,k);tDn=c;k-=c;const b=Math.min(2,k);eUp=b;k-=b;eDn=Math.min(2,k)}
    const unp=(tUp-tDn)+(eUp-eDn);
    const lev=(n,up,dn,y)=>{let s='';for(let i=0;i<n;i++){const x=20+i*52;s+=`<line x1="${x}" x2="${x+40}" y1="${y}" y2="${y}" stroke="#555" stroke-width="3"/>`;if(i<up)s+=`<text x="${x+8}" y="${y-5}" font-size="20" fill="#2563eb">↑</text>`;if(i<dn)s+=`<text x="${x+22}" y="${y-5}" font-size="20" fill="#dc2626">↓</text>`}return s};
    const dl=st.spin==='low'?150:80;
    box.innerHTML=`<svg viewBox="0 0 230 190" width="230" height="190" style="max-width:100%"><text x="6" y="14" font-size="12" fill="#666">E</text>${lev(2,eUp,eDn,40)}<text x="150" y="44" font-size="12">e<tspan font-size="9" dy="-4">g</tspan></text>${lev(3,tUp,tDn,150)}<text x="190" y="154" font-size="12">t<tspan font-size="9" dy="-4">2g</tspan></text><line x1="170" x2="170" y1="45" y2="145" stroke="#999" stroke-dasharray="3 3"/><text x="176" y="100" font-size="11" fill="#666">Δ<tspan font-size="8" dy="3">o</tspan></text></svg><div class="v3d-cft"><b>d<sup>${d}</sup> ${st.spin==='high'?'spin tinggi (Δ<sub>o</sub> kecil)':'spin rendah (Δ<sub>o</sub> besar)'}</b><br>Elektron tak berpasangan: <b>${unp}</b> → ${unp?'paramagnetik':'diamagnetik'} · μ ≈ √(n(n+2)) = <b>${Math.sqrt(unp*(unp+2)).toFixed(2)} BM</b></div>`;
    const sw=E('div','v3d-bg');['high','low'].forEach(k=>{const b=E('button','btn sm '+(st.spin===k?'':'alt'),k==='high'?'Ligan medan lemah':'Ligan medan kuat');b.type='button';b.onclick=()=>{st.spin=k;draw()};sw.append(b)});box.append(sw);
  };
  draw();
}
/* ====================== ORBITAL MOLEKUL ====================== */
function buildMO(V,spec){
  // Diagram energi (DOM) + bentuk 3D MO
  const g=new T.Group();V.setRoot(g);const d=1.25;
  const mix=spec.mix!==false;
  const lv=mix?[{k:'s2',n:'σ<sub>2s</sub>',c:1,t:'sig',a:'s'},{k:'s2*',n:'σ*<sub>2s</sub>',c:1,t:'sig*',a:'s'},{k:'p2',n:'π<sub>2p</sub>',c:2,t:'pi',a:'p'},{k:'sg',n:'σ<sub>2p</sub>',c:1,t:'sigp',a:'p'},{k:'p2*',n:'π*<sub>2p</sub>',c:2,t:'pi*',a:'p'},{k:'sg*',n:'σ*<sub>2p</sub>',c:1,t:'sigp*',a:'p'}]
    :[{k:'s2',n:'σ<sub>2s</sub>',c:1,t:'sig',a:'s'},{k:'s2*',n:'σ*<sub>2s</sub>',c:1,t:'sig*',a:'s'},{k:'sg',n:'σ<sub>2p</sub>',c:1,t:'sigp',a:'p'},{k:'p2',n:'π<sub>2p</sub>',c:2,t:'pi',a:'p'},{k:'p2*',n:'π*<sub>2p</sub>',c:2,t:'pi*',a:'p'},{k:'sg*',n:'σ*<sub>2p</sub>',c:1,t:'sigp*',a:'p'}];
  // pengisian
  let e=spec.ve;const fill=lv.map(L=>{const cap=L.c*2;const n=Math.min(e,cap);e-=n;return n});
  // Hund untuk degenerasi
  lv.forEach((L,i)=>{if(L.c===2){const n=fill[i];fill[i]={up:Math.min(2,n),dn:Math.max(0,n-2)}}else{const n=fill[i];fill[i]={up:Math.min(1,n),dn:Math.max(0,n-1)}}});
  const bond=lv.reduce((t,L,i)=>t+(L.t.indexOf('*')<0?fill[i].up+fill[i].dn:0),0),anti=lv.reduce((t,L,i)=>t+(L.t.indexOf('*')>=0?fill[i].up+fill[i].dn:0),0);
  const unp=lv.reduce((t,L,i)=>t+(fill[i].up-fill[i].dn),0);
  const bo=(bond-anti)/2;
  const dg=E('div','v3d-mo');V.ctl.append(dg);
  const ys=[150,118,88,58,30,6];
  const posy=lv.map((L,i)=>8+ (5-i)*0);
  const order=lv.map((_,i)=>i);
  const H=230,rowH=34;
  let h=`<div class="v3d-modiag">`;
  // tampilkan dari atas (energi tinggi) ke bawah
  for(let i=lv.length-1;i>=0;i--){
    const L=lv[i];const f=fill[i];const cells=[];
    for(let k=0;k<L.c;k++){const up=L.c===1?f.up:(k<f.up?1:0)+(0);const upv=L.c===1?f.up:(f.up>k?1:0);const dnv=L.c===1?f.dn:(f.dn>k?1:0);cells.push(`<span class="v3d-ol"><i>${upv?'↑':'&nbsp;'}${dnv?'↓':'&nbsp;'}</i></span>`)}
    h+=`<button type="button" class="v3d-lv${L.t.indexOf('*')>=0?' anti':''}" data-i="${i}"><span class="v3d-ln">${L.n}</span><span class="v3d-oc">${cells.join('')}</span></button>`;
  }
  h+=`</div><div class="v3d-cft"><b>${spec.name}</b> — ${spec.ve} elektron valensi<br>Orde ikatan = (${bond} − ${anti})/2 = <b>${bo}</b><br>Elektron tak berpasangan: <b>${unp}</b> → ${unp?'<b>paramagnetik</b>':'<b>diamagnetik</b>'}${spec.note?'<br>'+spec.note:''}</div>`;
  dg.innerHTML=h;
  // 3D bentuk MO
  let cm=null;
  const A=new T.Vector3(0,0,-d/2),B=new T.Vector3(0,0,d/2);
  const sS=()=>1,sP=(ax)=>(x,y,z)=>({x:x,y:y,z:z})[ax];
  function mk(t){
    const grp=new T.Group();
    const sc=1;
    const lobe=(fn,p,f)=>lobeMesh(fn,p,f,{res:44,op:.82});
    const s=(x,y,z)=>1;
    const pz=(sg)=>(x,y,z)=>z*1.7*sg,px=(sg)=>(x,y,z)=>x*1.7*sg;
    const r=.8;
    if(t==='sig'){grp.add(lobe(s,A,r),lobe(s,B,r))}
    else if(t==='sig*'){grp.add(lobe(s,A,r),lobe((x,y,z)=>-1,B,r))}
    else if(t==='sigp'){grp.add(lobe(pz(1),A,r),lobe(pz(1),B,r))}   // cuping + A menghadap B? A: + di +z (menghadap B); B: + di +z (menjauhi) -> ubah
    else if(t==='sigp*'){grp.add(lobe(pz(1),A,r),lobe(pz(-1),B,r))}
    else if(t==='pi'){grp.add(lobe(px(1),A,r),lobe(px(1),B,r))}
    else if(t==='pi*'){grp.add(lobe(px(1),A,r),lobe(px(-1),B,r))}
    return grp;
  }
  // koreksi fasa σ2p: ikatan = cuping bertanda sama yang saling menghadap: A: +z positif; B: −z positif (pz(-1) di B bertanda + pada −z)
  function mk2(t){
    const grp=new T.Group();const r=.8;
    const lobe=(fn,p)=>lobeMesh(fn,p,r,{res:44,op:.82});
    const pz=sg=>(x,y,z)=>z*1.7*sg,px=sg=>(x,y,z)=>x*1.7*sg,s=sg=>()=>sg;
    if(t==='sig')grp.add(lobe(s(1),A),lobe(s(1),B));
    else if(t==='sig*')grp.add(lobe(s(1),A),lobe(s(-1),B));
    else if(t==='sigp')grp.add(lobe(pz(1),A),lobe(pz(-1),B));   // lobe menghadap sama tanda
    else if(t==='sigp*')grp.add(lobe(pz(1),A),lobe(pz(1),B));
    else if(t==='pi')grp.add(lobe(px(1),A),lobe(px(1),B));
    else if(t==='pi*')grp.add(lobe(px(1),A),lobe(px(-1),B));
    return grp;
  }
  g.add(ball(0x333,.07,A),ball(0x333,.07,B));
  const names={sig:'Ikatan σ dari dua orbital 2s sefasa: kerapatan elektron menumpuk di antara inti.','sig*':'Antiikatan σ*: dua orbital 2s berlawanan fasa → bidang simpul di antara inti.',sigp:'Ikatan σ dari tumpang-tindih ujung-ke-ujung orbital 2p sefasa.','sigp*':'Antiikatan σ*: cuping yang saling menghadap berlawanan fasa → bidang simpul.',pi:'Ikatan π: tumpang-tindih samping 2p sefasa; kerapatan di atas &amp; di bawah sumbu ikatan.','pi*':'Antiikatan π*: tumpang-tindih samping berlawanan fasa → bidang simpul sepanjang sumbu ikatan.'};
  function showMO(i){
    if(cm){g.remove(cm);disposeTree(cm)}
    const L=lv[i];cm=mk2(L.t);g.add(cm);
    dg.querySelectorAll('.v3d-lv').forEach(b=>b.classList.toggle('on',+b.dataset.i===i));
    V.info(`<b>${L.n}</b>${L.t.indexOf('*')>=0?' (antiikatan)':' (ikatan)'} · terisi ${fill[i].up+fill[i].dn} elektron<br>${names[L.t]}<br><small>Bentuk skematis dari gabungan fasa orbital atom; biru = fasa +, jingga = fasa −.</small>`);
  }
  dg.querySelectorAll('.v3d-lv').forEach(b=>b.onclick=()=>showMO(+b.dataset.i));
  V.frame(2.4);showMO(spec.pick!=null?spec.pick:(mix?2:3));
}
/* ====================== SCENE 2D: diagram fasa & Bragg ====================== */
function build2D(V,fn){
  const cv=E('canvas','v3d-cv2');V.stage.append(cv);
  const ctx=cv.getContext('2d');
  const fit=()=>{const w=V.stage.clientWidth||320,h=V.stage.clientHeight||300;const r=Math.min(2,window.devicePixelRatio||1);cv.width=w*r;cv.height=h*r;cv.style.width=w+'px';cv.style.height=h+'px';ctx.setTransform(r,0,0,r,0,0);return {w,h}};
  const ro=new ResizeObserver(()=>{if(cv.__redraw)cv.__redraw()});ro.observe(V.stage);V.ro2=ro;
  fn(cv,ctx,fit);
}
function buildPhase(V,spec){
  build2D(V,(cv,ctx,fit)=>{
    const toK=t=>spec.unit==='C'?t+273.15:t;
    const tp=[toK(spec.tp[0]),spec.tp[1]],nb=toK(spec.nb),cr=[toK(spec.cr[0]),spec.cr[1]];
    const lnTp=Math.log(tp[1]);
    let Bv,Av,Bs;
    if(spec.nb==null){Bv=Math.log(cr[1]/tp[1])/(1/tp[0]-1/cr[0]);Av=Math.log(tp[1])+Bv/tp[0];const sT=toK(spec.sub);Bs=Math.log(1/tp[1])/(1/tp[0]-1/sT)}
    else{Bv=Math.log(1/tp[1])/(1/tp[0]-1/nb);Av=Bv/nb;Bs=Bv*1.12}
    const Pv=T_=>Math.exp(Av-Bv/T_);
    const Ps=T_=>Math.exp(lnTp-Bs*(1/T_-1/tp[0]));
    const slope=spec.water?-1:1;const span=cr[0]-tp[0];
    const Tf=P=>tp[0]+slope*span*.012*Math.log(P/tp[1])/Math.log(cr[1]/tp[1]);
    const Tmin=Math.max(tp[0]*.55,tp[0]-span*.55),Tmax=cr[0]+span*.3;
    const Pmin=tp[1]/Math.pow(10,1.1),Pmax=cr[1]*Math.pow(10,.6);
    const lnx=Math.log(Pmin),lny=Math.log(Pmax);
    let pt=null,heat=null;
    const draw=()=>{
      const {w,h}=fit();const L=54,R=14,Tp=16,Bt=40;const px=T_=>L+(T_-Tmin)/(Tmax-Tmin)*(w-L-R),py=P=>Tp+(1-(Math.log(P)-lnx)/(lny-lnx))*(h-Tp-Bt);
      ctx.clearRect(0,0,w,h);ctx.font='12px Nunito,Arial';
      // wilayah
      const poly=(pts,col)=>{ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle=col;ctx.fill()};
      const vapPts=[],subPts=[],fusPts=[];
      for(let i=0;i<=60;i++){const T_=tp[0]+(cr[0]-tp[0])*i/60;vapPts.push([px(T_),py(Math.min(Pv(T_),Pmax))])}
      vapPts[vapPts.length-1]=[px(cr[0]),py(cr[1])];
      for(let i=0;i<=40;i++){const T_=Tmin+(tp[0]-Tmin)*i/40;subPts.push([px(T_),py(Math.max(Pmin,Math.min(Ps(T_),Pmax)))])}
      for(let i=0;i<=30;i++){const P=tp[1]*Math.pow(Pmax/tp[1],i/30);fusPts.push([px(Tf(P)),py(P)])}
      // isi
      poly([[px(Tmin),py(Pmax)],[px(Tf(Pmax)),py(Pmax)],...fusPts.slice().reverse(),...subPts.slice().reverse(),[px(Tmin),py(Pmin)]],'rgba(116,192,252,.25)');   // padat
      poly([...fusPts,[px(cr[0]),py(Pmax)],[px(cr[0]),py(cr[1])],...vapPts.slice().reverse()],'rgba(255,212,59,.25)'); // cair (kasar)
      poly([[px(Tmin),py(Pmin)],...subPts,...vapPts,[px(cr[0]),py(cr[1])],[px(Tmax),py(cr[1])],[px(Tmax),py(Pmin)]],'rgba(255,135,135,.22)'); // gas
      poly([[px(cr[0]),py(Pmax)],[px(Tmax),py(Pmax)],[px(Tmax),py(cr[1])],[px(cr[0]),py(cr[1])]],'rgba(177,151,252,.28)'); // superkritis
      ctx.lineWidth=2.2;ctx.strokeStyle='#364fc7';
      const line=(pts)=>{ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke()};
      line(subPts);line(vapPts);line(fusPts);
      // sumbu
      ctx.strokeStyle='#555';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(L,Tp);ctx.lineTo(L,h-Bt);ctx.lineTo(w-R,h-Bt);ctx.stroke();
      ctx.fillStyle='#333';ctx.fillText('log P ('+(spec.punit||'atm')+') →',4,12);ctx.fillText('T ('+(spec.unit==='C'?'°C':'K')+') →',w-96,h-6);
      // tanda sumbu
      ctx.fillStyle='#666';ctx.font='10px Nunito,Arial';
      for(let k=0;k<5;k++){const T_=Tmin+(Tmax-Tmin)*k/4;const lab=spec.unit==='C'?Math.round(T_-273.15):Math.round(T_);ctx.fillText(lab,px(T_)-10,h-Bt+14)}
      const dec=[];for(let e=Math.ceil(Math.log10(Pmin));e<=Math.floor(Math.log10(Pmax));e+=Math.max(1,Math.round((Math.log10(Pmax)-Math.log10(Pmin))/5)))dec.push(e);
      dec.forEach(e=>{const y=py(Math.pow(10,e));ctx.fillText('10^'+e,6,y+3);ctx.strokeStyle='rgba(0,0,0,.08)';ctx.beginPath();ctx.moveTo(L,y);ctx.lineTo(w-R,y);ctx.stroke()});
      // titik khusus
      const mark=(x,y,lab,col,dx,dy)=>{ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,5,0,7);ctx.fill();ctx.fillStyle='#222';ctx.font='bold 11px Nunito,Arial';ctx.fillText(lab,x+(dx||8),y+(dy||-6))};
      mark(px(tp[0]),py(tp[1]),'titik tripel','#e03131',8,14);mark(px(cr[0]),py(cr[1]),'titik kritis','#7048e8',-70,-8);if(spec.nb!=null)mark(px(nb),py(1),'titik didih normal','#2b8a3e',8,-8);else mark(px(toK(spec.sub)),py(1),'sublimasi 1 atm','#2b8a3e',-4,-8);
      ctx.fillStyle='#364fc7';ctx.font='bold 13px Nunito,Arial';
      ctx.fillText('PADAT',px(Tmin)+10,py(Pmax)+24);ctx.fillText('CAIR',px(tp[0]+(cr[0]-tp[0])*.55)-6,py(Math.sqrt(Pmax*cr[1]*3))-0);ctx.fillText('GAS',px(Tmax)-90,py(Pmin)-14);ctx.fillText('superkritis',px(cr[0])+6,py(Pmax)+16);
      // garis 1 atm
      ctx.setLineDash([4,4]);ctx.strokeStyle='#2b8a3e';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(L,py(1));ctx.lineTo(w-R,py(1));ctx.stroke();ctx.setLineDash([]);
      ctx.fillStyle='#2b8a3e';ctx.font='10px Nunito,Arial';ctx.fillText('1 atm',w-R-34,py(1)-3);
      if(heat){ctx.strokeStyle='#e8590c';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(px(Tmin),py(1));ctx.lineTo(px(heat.T),py(1));ctx.stroke();ctx.fillStyle='#e8590c';ctx.beginPath();ctx.arc(px(heat.T),py(1),6,0,7);ctx.fill()}
      if(pt){ctx.fillStyle='#000';ctx.beginPath();ctx.arc(px(pt.T),py(pt.P),6,0,7);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke()}
      cv.__map={px,py,inv:(x,y)=>({T:Tmin+(x-L)/(w-L-R)*(Tmax-Tmin),P:Math.exp(lnx+(1-(y-Tp)/(h-Tp-Bt))*(lny-lnx))})};
    };
    cv.__redraw=draw;
    const phaseAt=(T_,P)=>{
      if(T_>cr[0]&&P>cr[1])return 'superkritis';
      if(T_<=tp[0]){return P>Ps(T_)?'padat':'gas'}
      const fl=Tf(P);
      if(spec.water?T_>fl:T_<fl)return 'padat';
      return P>Pv(Math.min(T_,cr[0]))?'cair':'gas';
    };
    const click=e=>{
      const r=cv.getBoundingClientRect();const m=cv.__map.inv(e.clientX-r.left,e.clientY-r.top);heat=null;
      if(m.T<Tmin||m.T>Tmax||m.P<Pmin||m.P>Pmax)return;pt=m;
      const ph=phaseAt(m.T,m.P);
      V.info(`<b>Titik terpilih:</b> T = ${(spec.unit==='C'?m.T-273.15:m.T).toFixed(1)} ${spec.unit==='C'?'°C':'K'}, P = ${m.P<.01?m.P.toExponential(2):m.P.toFixed(2)} ${spec.punit||'atm'}<br>Fasa: <b>${ph}</b>${ph==='superkritis'?' (di atas T dan P kritis: cair &amp; gas tak dapat dibedakan)':''}<br><small>${spec.note||''}</small>`);
      draw();
    };
    cv.addEventListener('pointerdown',click);
    V.button('🔥 Panaskan pada 1 atm',()=>{
      pt=null;const tr=[];
      const sub=1<tp[1];
      if(sub)tr.push(`P = 1 atm < tekanan tripel (${tp[1]<.01?tp[1].toExponential(2):tp[1]} atm) → padat <b>menyublim</b> langsung menjadi gas (tidak ada fasa cair).`);
      else tr.push(`Padat <b>meleleh</b> pada ≈ ${(spec.unit==='C'?Tf(1)-273.15:Tf(1)).toFixed(1)} ${spec.unit==='C'?'°C':'K'}, lalu cair <b>mendidih</b> pada titik didih normal ${(spec.unit==='C'?nb-273.15:nb).toFixed(1)} ${spec.unit==='C'?'°C':'K'}.`);
      let T_=Tmin;const t0=performance.now();
      const step=now=>{const k=Math.min(1,(now-t0)/2200);T_=Tmin+(Tmax-Tmin)*k;heat={T:T_};draw();if(k<1)requestAnimationFrame(step);else V.info(`<b>Pemanasan pada tekanan 1 atm</b><br>${tr.join('<br>')}`)};
      requestAnimationFrame(step);
    });
    V.button('Hapus penanda',()=>{pt=null;heat=null;draw()},'alt');
    V.info(`<b>Diagram fasa ${spec.name}</b> (skematis, skala P logaritmik; bentuk kurva diperoleh dari data titik tripel, titik didih normal &amp; titik kritis soal).<br>Klik di mana saja untuk menentukan fasa, atau tekan “Panaskan pada 1 atm”.${spec.water?'<br>Air: garis lebur miring ke kiri (es lebih rendah kerapatannya daripada air cair).':''}`);
    draw();
  });
}
function buildBragg(V,spec){
  build2D(V,(cv,ctx,fit)=>{
    let d=spec.d||200,lam=spec.lam||154.06,th=spec.th||(Math.asin(Math.min(1,lam/(2*(spec.d||200))))/D2R);
    const draw=()=>{
      const {w,h}=fit();ctx.clearRect(0,0,w,h);
      const sc=Math.min(w,h)/700*1.0;const gap=Math.max(34,Math.min(70,d*.2*sc*2.2));
      const x0=w*.1,x1=w*.9,ys=h*.52;const nl=4;
      // lapisan atom
      for(let l=0;l<nl;l++){const y=ys+l*gap;ctx.strokeStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.moveTo(x0,y);ctx.lineTo(x1,y);ctx.stroke();for(let x=x0+12;x<x1;x+=gap*.9){ctx.fillStyle=l===0?'#4c6ef5':'#74c0fc';ctx.beginPath();ctx.arc(x,y,6,0,7);ctx.fill()}}
      // sinar: dua sinar pada bidang 0 dan 1
      const t=th*D2R;const xm=w*.5;const dx=gap/Math.tan(t);
      const ray=(l,col)=>{const y=ys+l*gap;const xa=xm-gap*0+0;const xin=xm-(l)*dx*0+(l?0:0);return y};
      const hitX=[xm-dx/2,xm+dx/2];ctx.lineWidth=2.5;
      // sinar 1 (bidang 1) dan sinar 2 (bidang 2)
      const L1=Math.min(w,h)*.52;
      const drawRay=(hx,hy,col)=>{
        ctx.strokeStyle=col;ctx.beginPath();ctx.moveTo(hx-L1*Math.cos(t),hy-L1*Math.sin(t));ctx.lineTo(hx,hy);ctx.lineTo(hx+L1*Math.cos(t),hy-L1*Math.sin(t));ctx.stroke();
      };
      drawRay(xm-dx/2,ys,'#e8590c');drawRay(xm+dx/2,ys+gap,'#2f9e44');
      // segitiga selisih lintasan (2d sinθ): proyeksi
      ctx.lineWidth=1;ctx.setLineDash([4,3]);ctx.strokeStyle='#e03131';
      const hx=xm+dx/2,hy=ys+gap;
      ctx.beginPath();ctx.moveTo(hx,hy);ctx.lineTo(hx-gap/Math.tan(t)*0+0,ys);ctx.stroke();ctx.setLineDash([]);
      const pd=2*d*Math.sin(t);const n=pd/lam;const near=Math.abs(n-Math.round(n))<.03&&Math.round(n)>=1;
      ctx.fillStyle='#222';ctx.font='bold 13px Nunito,Arial';ctx.fillText('θ = '+th.toFixed(1)+'°',xm-dx/2+10,ys-8);ctx.fillText('d',x1-24,ys+gap/2+4);
      ctx.fillStyle=near?'#2b8a3e':'#c92a2a';ctx.fillText(near?'KONSTRUKTIF ✔ (n = '+Math.round(n)+')':'tidak konstruktif (selisih lintasan = '+n.toFixed(2)+' λ)',x0,h-12);
      info(n,near,pd);
    };
    const info=(n,near,pd)=>V.info(`<b>Hukum Bragg</b>: nλ = 2d sin θ<br>2d sin θ = ${pd.toFixed(1)} pm = <b>${n.toFixed(3)} λ</b> → ${near?'<b>interferensi konstruktif</b>, terjadi puncak difraksi':'bukan bilangan bulat → saling melemahkan'}<br>d = ${d.toFixed(1)} pm · λ = ${lam.toFixed(2)} pm · 2θ = ${(2*th).toFixed(2)}°${spec.note?'<br><small>'+spec.note+'</small>':''}`);
    cv.__redraw=draw;
    V.slider('θ (°)',8,85,th,.1,v=>{th=v;draw()},v=>v.toFixed(1));
    V.slider('d (pm)',50,500,d,.1,v=>{d=v;draw()},v=>v.toFixed(1));
    V.slider('λ (pm)',50,300,lam,.01,v=>{lam=v;draw()},v=>v.toFixed(2));
    V.button('Set ke sudut Bragg orde 1',()=>{th=Math.asin(Math.min(1,lam/(2*d)))/D2R;draw()},'');
    draw();
  });
}

/* ====================== ROUTER SCENE ====================== */
function mountScene(V,sc){
  V.clearScene();
  const is2d=sc.t==='phase'||sc.t==='bragg';
  if(is2d){
    V.mode='2d';
    [...V.stage.querySelectorAll('.v3d-cv2')].forEach(x=>x.remove());
    if(V.renderer){V.renderer.domElement.style.display='none';if(V.hint)V.hint.style.display='none'}
    V.autoRot=false;
    if(sc.t==='phase')buildPhase(V,sc);else buildBragg(V,sc);
  }else{
    [...V.stage.querySelectorAll('.v3d-cv2')].forEach(x=>x.remove());
    if(V.renderer){V.renderer.domElement.style.display='';if(V.hint)V.hint.style.display=''}
    V.ensureGL();V.mode='3d';V.renderer.domElement.style.display='';V.resize();V.autoRot=true;
    if(V.hint)V.hint.style.opacity=1;
    if(sc.t==='mol')buildMolecule(V,parseSmi(sc.smi),{title:sc.title||sc.tab,note:sc.note});
    else if(sc.t==='cry')buildCrystal(V,sc.k);
    else if(sc.t==='orb')buildOrbital(V,sc);
    else if(sc.t==='bohr')buildBohr(V,sc);
    else if(sc.t==='cplx')buildComplex(V,sc);
    else if(sc.t==='mo')buildMO(V,sc);
  }
}
function open(host,scenes,startIdx){
  if(CUR&&CUR.host!==host){CUR.dispose();CUR=null}
  if(CUR)CUR.dispose();
  const V=CUR=new Viewer(host);
  const show=i=>{
    [...V.tabs.children].forEach((b,j)=>b.classList.toggle('on',j===i));
    try{mountScene(V,scenes[i])}catch(err){console.error(err);V.info('Gagal memuat adegan: '+err.message)}
  };
  scenes.forEach((s,i)=>{const b=E('button','v3d-tab',s.tab||s.title||('Adegan '+(i+1)));b.type='button';b.onclick=()=>show(i);V.tabs.append(b)});
  if(scenes.length<2)V.tabs.style.display='none';
  // untuk adegan pertama 2D, tetap perlu GL siap saat pindah tab
  V.stage.style.minHeight='320px';
  show(startIdx||0);
  return V;
}
function close(){if(CUR){CUR.dispose();CUR=null}}
window.V3D={open,close,parseSmi,CRY,ready:true};
})();
