/* Generator topik 7 — Struktur Atom */
(function(){
'use strict';
const G=window.GEN,H=G.H,{ri,pick,pickN,shuffle,U,fn,sg,sci,ionLabel,build,numOpts,intOpts,orderOpts,mk,MINUS}=H;
const h=6.626e-34,c=3.00e8,NA=6.022e23,RH=2.178e-18,Rinf=1.097e7;

/* ---------- foton, efek fotolistrik ---------- */
G.reg(7,'photon',['e','m','h'],lv=>{
  if(lv==='e'){
    const lam=pick([200,250,300,350,400,450,500,550,600,650,700]);
    const E=h*c/(lam*1e-9);
    const ob=numOpts(E,x=>sci(x,2)+' J',[E*10,E/10,E*1.5,E/2,E*1e-9]);
    return mk(`Energi satu foton cahaya dengan panjang gelombang ${lam} nm (h = 6,626×10⁻³⁴ J s; c = 3,00×10⁸ m/s) adalah …`,ob,
      `E = hc/λ = (6,626×10⁻³⁴ J s)(3,00×10⁸ m/s) / (${lam}×10⁻⁹ m) = ${sci(E,2)} J. Ingat mengubah nm → m (×10⁻⁹).`);
  }
  if(lv==='m'){
    if(ri(0,1)){
      const lam=pick([250,300,350,400,450,500,550,600,650,700,750]);
      const nu=c/(lam*1e-9);
      const ob=numOpts(nu,x=>sci(x,2)+' Hz',[nu*1e9,nu/10,nu*10,nu*1.5,c*lam*1e-9]);
      return mk(`Frekuensi radiasi dengan panjang gelombang ${lam} nm (c = 3,00×10⁸ m/s) adalah …`,ob,
        `ν = c/λ = (3,00×10⁸ m/s)/(${lam}×10⁻⁹ m) = ${sci(nu,2)} Hz.`);
    }
    const lam=pick([200,250,300,350,400,450,500,550,600,650,700]);
    const E=h*c/(lam*1e-9),Em=E*NA/1000;
    const ob=numOpts(Em,x=>fn(x,0)+' kJ/mol',[Em*1000,Em/1000,Em*2,Em/2,E*NA/100]);
    return mk(`Satu mol foton cahaya ${lam} nm membawa energi … (h = 6,626×10⁻³⁴ J s; c = 3,00×10⁸ m/s; N_A = 6,022×10²³)`,ob,
      `E (per foton) = hc/λ = ${sci(E,2)} J. Per mol: ${sci(E,2)} × 6,022×10²³ = ${fn(E*NA,0)} J ≈ ${fn(Em,0)} kJ/mol.`);
  }
  /* h : efek fotolistrik */
  const MET=[['Cs',2.14],['K',2.30],['Na',2.36],['Ca',2.87],['Mg',3.66],['Al',4.08],['Ag',4.26],['Zn',4.33],['Cu',4.65],['Pt',5.65]];
  const [m,phi]=pick(MET);
  if(ri(0,1)){
    const l0=1240/phi;
    const ob=numOpts(l0,x=>fn(x,0)+' nm',[1240*phi,1240/phi/2,l0*1.4,l0*0.7,phi*100]);
    return mk(`Fungsi kerja logam ${m} adalah ${fn(phi,2)} eV. Panjang gelombang ambang (maksimum) untuk efek fotolistrik pada ${m} adalah … (hc = 1240 eV·nm)`,ob,
      `Pada ambang, E foton = Φ: λ₀ = hc/Φ = 1240 eV·nm / ${fn(phi,2)} eV ≈ ${fn(l0,0)} nm. Cahaya dengan λ > ${fn(l0,0)} nm tidak melepas elektron.`);
  }
  const lams=[150,175,200,225,250,275,300,350,400,450].filter(l=>1240/l-phi>=0.3);
  const lam=pick(lams),E=1240/lam,KE=E-phi;
  const ob=numOpts(KE,x=>fn(x,2)+' eV',[E,E+phi,phi,Math.abs(phi-E)*2,E*phi/4]);
  return mk(`Logam ${m} (Φ = ${fn(phi,2)} eV) disinari cahaya ${lam} nm. Energi kinetik maksimum fotoelektron adalah … (hc = 1240 eV·nm)`,ob,
    `E foton = 1240/${lam} = ${fn(E,2)} eV. KE = E − Φ = ${fn(E,2)} − ${fn(phi,2)} = ${fn(KE,2)} eV.`);
});

/* ---------- spektrum H & model Bohr ---------- */
G.reg(7,'bohr',['e','m','h'],lv=>{
  if(lv==='e'){
    if(ri(0,1)){
      const SER=[['Lyman',1,'ultraviolet'],['Balmer',2,'tampak'],['Paschen',3,'inframerah'],['Brackett',4,'inframerah'],['Pfund',5,'inframerah']];
      const [nm,nf,rg]=pick(SER);
      const ob=intOpts(nf,x=>'n = '+x,[1,2,3,4,5,6],1,6);
      return mk(`Deret ${nm} pada spektrum emisi atom hidrogen berasal dari transisi elektron ke tingkat …`,ob,
        `Deret ${nm} (daerah ${rg}) = transisi dari n lebih tinggi ke n = ${nf}.`);
    }
    let a=ri(2,6),b=ri(1,a-1);let em=ri(0,1);
    const from=em?a:b,to=em?b:a;
    const ans=em?'foton diemisikan (dipancarkan)':'foton diserap';
    const ob=build(ans,[em?'foton diserap':'foton diemisikan (dipancarkan)','energi atom tidak berubah','atom hidrogen terionisasi']);
    return mk(`Elektron pada atom hidrogen berpindah dari n = ${from} ke n = ${to}. Pernyataan yang benar adalah …`,ob,
      `Perpindahan ke n lebih ${em?'rendah (energi turun) → foton dipancarkan':'tinggi (energi naik) → foton diserap'}. Ionisasi baru terjadi jika n → ∞.`);
  }
  if(lv==='m'){
    const nf=ri(1,3),ni=ri(nf+1,nf+4);
    const E=RH*(1/(nf*nf)-1/(ni*ni));
    const ob=numOpts(E,x=>sci(x,2)+' J',[-E,RH*(1/nf-1/ni),RH*(1/(ni*ni)),RH*(ni-nf),RH*(1/(nf*nf)+1/(ni*ni))]);
    return mk(`Energi foton yang dipancarkan ketika elektron atom H turun dari n = ${ni} ke n = ${nf} adalah … (R_H = 2,178×10⁻¹⁸ J)`,ob,
      `|ΔE| = R_H(1/n_f² − 1/n_i²) = 2,178×10⁻¹⁸ (1/${nf*nf} − 1/${ni*ni}) = ${sci(E,2)} J.`);
  }
  /* h */
  if(ri(0,1)){
    const L=[[2,1],[3,1],[4,1],[3,2],[4,2],[5,2],[6,2],[4,3],[5,3],[5,4]];
    const [ni,nf]=pick(L);
    const x=Rinf*(1/(nf*nf)-1/(ni*ni)),lam=1e9/x;
    const ob=numOpts(lam,v=>fn(v,0)+' nm',[1e9/(Rinf*(1/nf-1/ni)),1e9/(Rinf*(1/(ni*ni))),lam*2,lam/2,1e9/(Rinf*(nf*nf-ni*ni))].map(Math.abs));
    return mk(`Panjang gelombang garis emisi atom H untuk transisi n = ${ni} → n = ${nf} adalah … (R = 1,097×10⁷ m⁻¹)`,ob,
      `1/λ = R(1/n_f² − 1/n_i²) = 1,097×10⁷ (1/${nf*nf} − 1/${ni*ni}) = ${sci(x,3)} m⁻¹ → λ = ${sci(1/x,3)} m ≈ ${fn(lam,0)} nm.`);
  }
  const ION=[['He^+',2],['Li^2+',3],['Be^3+',4]];
  const [sp,Z]=pick(ION),n=ri(1,3);
  const E=RH*Z*Z/(n*n);
  const ob=numOpts(E,x=>sci(x,2)+' J',[RH*Z/(n*n),RH/(n*n),RH*Z*Z*n*n,RH*Z*Z/n,RH*Z*Z]);
  return mk(`Energi minimum untuk melepaskan elektron dari ion ${U(sp)} yang elektronnya berada pada n = ${n} adalah … (E_n = −R_H Z²/n²; R_H = 2,178×10⁻¹⁸ J)`,ob,
    `Z = ${Z}. Energi ionisasi = |E_n| = R_H Z²/n² = 2,178×10⁻¹⁸ × ${Z*Z}/${n*n} = ${sci(E,2)} J.`);
});

/* ---------- bilangan kuantum ---------- */
const SUBN=['s','p','d','f'];
G.reg(7,'qn',['e','m','h'],lv=>{
  if(lv==='e'){
    const t=ri(0,2);
    if(t===0){
      const l=ri(0,3),n=ri(l+1,l+3>5?5:l+3),cap=2*(2*l+1);
      const ob=intOpts(cap,null,[2,6,10,14,18,8],1,20);
      return mk(`Jumlah elektron maksimum yang dapat ditampung subkulit ${n}${SUBN[l]} adalah …`,ob,
        `Subkulit dengan l = ${l} punya ${2*l+1} orbital × 2 elektron = ${cap} elektron.`);
    }
    if(t===1){
      const l=ri(0,3),n=ri(l+1,5);const nm=n+SUBN[l];
      const opts=[];for(let a=1;a<=5;a++)for(let b=0;b<Math.min(a,4);b++)if(!(a===n&&b===l))opts.push(a+SUBN[b]);
      const ob=build(nm,pickN(opts,3));
      return mk(`Subkulit dengan bilangan kuantum n = ${n} dan l = ${l} dinamai …`,ob,`l = 0, 1, 2, 3 berturut-turut = s, p, d, f. Jadi n = ${n}, l = ${l} → ${nm}.`);
    }
    const fmt=s=>`(${s.n}, ${s.l}, ${s.ml<0?MINUS+(-s.ml):s.ml}, ${s.ms})`;
    const valid=()=>{const n=ri(1,4),l=ri(0,n-1),ml=ri(-l,l);return{n,l,ml,ms:pick(['+½',MINUS+'½'])}};
    const bad=()=>{
      const k=ri(0,3);let n=ri(1,4);
      if(k===0){const l=n+ri(0,1);return{n,l,ml:0,ms:'+½'}}
      if(k===1){n=ri(2,4);const l=ri(0,n-1);return{n,l,ml:l+ri(1,2),ms:pick(['+½',MINUS+'½'])}}
      if(k===2){const l=ri(0,n-1);return{n,l,ml:ri(-l,l),ms:pick(['0','+1',MINUS+'1','+3/2'])}}
      return{n:0,l:0,ml:0,ms:'+½'};
    };
    const ok=valid();const ws=[];const seen=new Set([fmt(ok)]);
    while(ws.length<3){const b=bad();const t=fmt(b);if(!seen.has(t)){seen.add(t);ws.push(t)}}
    const ob=build(fmt(ok),ws);
    return mk('Paket bilangan kuantum (n, l, mₗ, mₛ) yang BENAR adalah …',ob,
      `Aturan: n = 1, 2, 3, …; l = 0 … n−1; mₗ = −l … +l; mₛ = +½ atau −½. Hanya ${fmt(ok)} yang memenuhi semuanya.`);
  }
  if(lv==='m'){
    const n=ri(2,5),t=ri(0,3);
    if(t===0){const ob=intOpts(n*n,null,[2*n*n,n,2*n-1,n*n-1],1,60);return mk(`Jumlah orbital dalam kulit n = ${n} adalah …`,ob,`Jumlah orbital = n² = ${n}² = ${n*n}.`)}
    if(t===1){const ob=intOpts(2*n*n,null,[n*n,n*n*2-2,n*2,4*n],1,80);return mk(`Jumlah elektron maksimum dalam kulit n = ${n} adalah …`,ob,`Elektron maksimum = 2n² = 2(${n})² = ${2*n*n}.`)}
    if(t===2){const ob=intOpts(n,null,[n+1,n-1,n*n,2*n],1,12);return mk(`Jumlah subkulit dalam kulit n = ${n} adalah …`,ob,`Jumlah subkulit = n = ${n} (l = 0 sampai ${n-1}).`)}
    const l=ri(1,3),sn=SUBN[l];
    const ob=intOpts(2*l+1,null,[2*(2*l+1),l,l*l,2*l],1,20);
    return mk(`Jumlah orbital dalam satu subkulit ${sn} adalah …`,ob,`Jumlah orbital = 2l + 1 = ${2*l+1} (untuk l = ${l}).`);
  }
  /* h */
  const t=ri(0,3);
  if(t===0){const n=ri(3,5);const ob=intOpts(2*(n-1),null,[n-1,2*n,n*n,2*n-1],1,40);
    return mk(`Jumlah elektron maksimum dalam satu atom yang dapat memiliki n = ${n} dan mₗ = +1 adalah …`,ob,
      `mₗ = +1 hanya ada pada subkulit dengan l ≥ 1, yaitu l = 1 … ${n-1} → ${n-1} subkulit. Tiap orbital mₗ = +1 memuat 2 elektron: 2 × ${n-1} = ${2*(n-1)}.`)}
  if(t===1){const n=ri(3,5);const ob=intOpts(n,null,[n-1,n+1,2*n,n*n],1,40);
    return mk(`Berapa banyak orbital dengan n = ${n} yang memiliki mₗ = 0?`,ob,`Setiap subkulit (l = 0 … ${n-1}) memiliki tepat satu orbital mₗ = 0 → ${n} orbital.`)}
  if(t===2){const l=ri(1,3),n=ri(l+1,5);const ob=intOpts(2*l+1,null,[2*(2*l+1),l,2*l,l+1],1,20);
    return mk(`Berapa banyak elektron dengan n = ${n}, l = ${l} yang dapat memiliki mₛ = ${MINUS}½ ?`,ob,`Subkulit ${n}${SUBN[l]} punya ${2*l+1} orbital; tiap orbital hanya memuat satu elektron mₛ = −½ → ${2*l+1}.`)}
  const l=ri(0,2),n=ri(l+2,5);const rad=n-l-1;
  const ob=intOpts(rad,null,[n-l,n-1,l,n,n+l],0,10);
  return mk(`Jumlah node radial (bola) pada orbital ${n}${SUBN[l]} adalah …`,ob,`Node radial = n − l − 1 = ${n} − ${l} − 1 = ${rad}. (Node angular = l = ${l}; total = n − 1 = ${n-1}.)`);
});

/* ---------- konfigurasi elektron ---------- */
const SYM='H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr'.split(' ');
const ORD=[['1s',1,0],['2s',2,0],['2p',2,1],['3s',3,0],['3p',3,1],['4s',4,0],['3d',3,2],['4p',4,1]];
const CAPL=[2,6,10,14];
function cfg(Z){
  let left=Z;const m={};
  if(Z===24){m['1s']=2;m['2s']=2;m['2p']=6;m['3s']=2;m['3p']=6;m['4s']=1;m['3d']=5;return m}
  if(Z===29){m['1s']=2;m['2s']=2;m['2p']=6;m['3s']=2;m['3p']=6;m['4s']=1;m['3d']=10;return m}
  for(const [nm,n,l] of ORD){if(left<=0)break;const k=Math.min(CAPL[l],left);m[nm]=k;left-=k}
  return m;
}
function ionCfg(Z,q){
  const m=Object.assign({},cfg(Z));
  if(q>0){
    let r=q;const subs=Object.keys(m).map(k=>({k,n:+k[0],l:SUBN.indexOf(k[1])})).sort((a,b)=>b.n-a.n||b.l-a.l);
    for(const s of subs){if(r<=0)break;const t=Math.min(m[s.k],r);m[s.k]-=t;r-=t;if(m[s.k]===0)delete m[s.k]}
  }else if(q<0){
    let r=-q;
    for(const [nm,n,l] of ORD){if(r<=0)break;const cur=m[nm]||0,room=CAPL[l]-cur;if(room>0){const t=Math.min(room,r);m[nm]=cur+t;r-=t}}
  }
  return m;
}
function ionCfgDFirst(Z,q){ /* kesalahan umum: elektron d dilepas lebih dulu */
  const m=Object.assign({},cfg(Z));let r=q;
  for(const k of ['3d','4s','4p']){if(r<=0)break;if(m[k]){const t=Math.min(m[k],r);m[k]-=t;r-=t;if(!m[k])delete m[k]}}
  return m;
}
function unpaired(m){let u=0;for(const k in m){const l=SUBN.indexOf(k[1]),o=2*l+1,e=m[k];u+=e<=o?e:2*o-e}return u}
const NG=[[36,'Kr'],[18,'Ar'],[10,'Ne'],[2,'He']];
function fmtCfg(m){
  const keys=Object.keys(m);let core='';const mm=Object.assign({},m);
  for(const [Z,s] of NG){const cc=cfg(Z);if(Object.keys(cc).every(k=>mm[k]===cc[k])){
      /* inti dipakai jika semua subkulitnya utuh */
      core='['+s+']';Object.keys(cc).forEach(k=>delete mm[k]);break}}
  const rest=Object.keys(mm).map(k=>({k,n:+k[0],l:SUBN.indexOf(k[1])})).sort((a,b)=>a.n-b.n||a.l-b.l);
  const str=core+rest.map(s=>s.k+H.sup(mm[s.k])).join('');
  return str||core;
}
function sameCfg(a,b){const ka=Object.keys(a),kb=Object.keys(b);return ka.length===kb.length&&ka.every(k=>a[k]===b[k])}
function explainUnp(m){
  const parts=[];for(const k in m){const l=SUBN.indexOf(k[1]),o=2*l+1,e=m[k];if(e<2*o){const u=e<=o?e:2*o-e;parts.push(`${k}${H.sup(e)}: ${e} elektron di ${o} orbital (aturan Hund) → ${u} tak berpasangan`)}}
  return parts.length?parts.join('; ')+'. ':'Semua subkulit penuh → 0 tak berpasangan. ';
}
const IONS=[[26,2],[26,3],[25,2],[27,2],[28,2],[29,2],[29,1],[24,3],[30,2],[22,3],[23,3],[21,3],[27,3],[25,4],[20,2],[16,-2],[17,-1],[19,1],[15,-3],[28,3]];
G.reg(7,'config',['e','m','h'],lv=>{
  if(lv==='e'){
    const Z=pick([3,5,6,7,8,9,11,13,14,15,16,17,21,22,23,24,25,26,27,28,29]);
    const m=cfg(Z),u=unpaired(m);
    const ob=intOpts(u,null,null,0,7);
    return mk(`Jumlah elektron tak berpasangan pada atom ${SYM[Z-1]} (Z = ${Z}) dalam keadaan dasar adalah …`,ob,
      `Konfigurasi ${SYM[Z-1]}: ${fmtCfg(m)}. ${explainUnp(m)}Total = ${u}.`);
  }
  if(lv==='m'){
    const [Z,q]=pick(IONS.filter(x=>x[1]>0&&x[0]>=20));
    const m=ionCfg(Z,q),lab=ionLabel(SYM[Z-1],q);
    if(ri(0,1)){
      const u=unpaired(m);
      const ob=intOpts(u,null,[unpaired(ionCfgDFirst(Z,q)),unpaired(cfg(Z))],0,7);
      return mk(`Jumlah elektron tak berpasangan pada ion ${lab} adalah …`,ob,
        `${SYM[Z-1]}: ${fmtCfg(cfg(Z))}. Kation transisi kehilangan elektron 4s dulu, baru 3d → ${lab}: ${fmtCfg(m)}. ${explainUnp(m)}Total = ${u}.`);
    }
    const ct=fmtCfg(m);const w=[];
    const add=mm=>{const t=fmtCfg(mm);if(t!==ct&&mm&&Object.keys(mm).length)w.push(t)};
    add(ionCfgDFirst(Z,q));
    const plus=Object.assign({},m);plus['3d']=(plus['3d']||0)+1;if(plus['3d']<=10)add(plus);
    const minus=Object.assign({},m);if(minus['3d']>1){minus['3d']--;add(minus)}
    const s1=Object.assign({},m);s1['4s']=(s1['4s']||0)+1;if(s1['3d']>0){s1['3d']--;add(s1)}
    const s2=Object.assign({},m);s2['4s']=2;s2['3d']=Math.max(0,(m['3d']||0)-0);add(s2);
    const neu=cfg(Z);add(neu);
    const ob=build(ct,w);
    return mk(`Konfigurasi elektron ion ${lab} adalah …`,ob,
      `${SYM[Z-1]} netral: ${fmtCfg(cfg(Z))}. Saat membentuk kation, elektron dilepas dari kulit terluar (n terbesar) lebih dulu, yaitu 4s, baru 3d. Jadi ${lab}: ${ct}.`);
  }
  /* h */
  const pool=IONS.map(([Z,q])=>({Z,q,lab:ionLabel(SYM[Z-1],q),u:unpaired(ionCfg(Z,q))}));
  if(ri(0,1)){
    for(let t=0;t<200;t++){
      const s=pickN(pool,4),mx=Math.max.apply(null,s.map(x=>x.u));
      if(mx>=2&&s.filter(x=>x.u===mx).length===1&&new Set(s.map(x=>x.lab)).size===4){
        const best=s.find(x=>x.u===mx);
        const ob=build(best.lab,s.filter(x=>x!==best).map(x=>x.lab));
        return mk('Spesi dengan elektron tak berpasangan terbanyak (keadaan dasar) di antara berikut adalah …',ob,
          s.map(x=>`${x.lab}: ${fmtCfg(ionCfg(x.Z,x.q))} → ${x.u}`).join('; ')+`. Terbanyak: ${best.lab} (${best.u}).`);
      }}
  }else{
    for(let t=0;t<200;t++){
      const dia=pool.filter(x=>x.u===0),par=pool.filter(x=>x.u>0);
      const d=pick(dia),ps=pickN(par,3);
      if(new Set([d.lab].concat(ps.map(x=>x.lab))).size===4){
        const ob=build(d.lab,ps.map(x=>x.lab));
        return mk('Spesi berikut yang bersifat diamagnetik (semua elektron berpasangan) adalah …',ob,
          [d].concat(ps).map(x=>`${x.lab}: ${fmtCfg(ionCfg(x.Z,x.q))} → ${x.u} tak berpasangan`).join('; ')+`. Hanya ${d.lab} tanpa elektron tak berpasangan.`);
      }}
  }
  throw new Error('retry');
});

/* ---------- isoelektronik & jari-jari ---------- */
const ISO=[
  [['N',-3,7],['O',-2,8],['F',-1,9],['Na',1,11],['Mg',2,12],['Al',3,13]],
  [['P',-3,15],['S',-2,16],['Cl',-1,17],['K',1,19],['Ca',2,20],['Sc',3,21]],
  [['Se',-2,34],['Br',-1,35],['Rb',1,37],['Sr',2,38],['Y',3,39]]
];
G.reg(7,'iso',['e','m','h'],lv=>{
  const set=pick(ISO),s=pickN(set,4).sort((a,b)=>a[2]-b[2]);
  const lab=x=>ionLabel(x[0],x[1]),ne=set[0][2]-set[0][1];
  const info=`Semua isoelektronik (${ne} elektron). Makin besar Z (muatan inti), makin kuat menarik elektron → makin kecil jari-jarinya.`;
  if(lv==='e'){
    const big=s[0];const ob=build(lab(big),s.slice(1).map(lab));
    return mk(`Spesi dengan jari-jari terbesar di antara ${s.map(lab).join(', ')} adalah …`,ob,`${info} Z terkecil = ${big[0]} (Z = ${big[2]}) → jari-jari terbesar: ${lab(big)}.`);
  }
  if(lv==='m'){
    const sm=s[3];const ob=build(lab(sm),s.slice(0,3).map(lab));
    return mk(`Spesi dengan jari-jari terkecil di antara ${shuffle(s).map(lab).join(', ')} adalah …`,ob,`${info} Z terbesar = ${sm[0]} (Z = ${sm[2]}) → jari-jari terkecil: ${lab(sm)}.`);
  }
  const asc=s.slice().reverse().map(lab);
  const ob=orderOpts(asc);
  return mk(`Urutan jari-jari NAIK untuk spesi ${shuffle(s).map(lab).join(', ')} adalah …`,ob,`${info} Jadi urutan naik (Z besar → kecil): ${asc.join(' < ')}.`);
});

/* ---------- energi ionisasi pertama ---------- */
const IE1={Li:520,Be:900,B:801,C:1086,N:1402,O:1314,F:1681,Ne:2081,Na:496,Mg:738,Al:578,Si:786,P:1012,S:1000,Cl:1251,Ar:1521,K:419,Ca:590,Rb:403,Cs:376,Sr:550,Ba:503,Br:1140,I:1008,He:2372,Kr:1351,Xe:1170};
const P2=['Li','Be','B','C','N','O','F','Ne'],P3=['Na','Mg','Al','Si','P','S','Cl','Ar'];
const GR=[['Li','Na','K','Rb','Cs'],['Be','Mg','Ca','Sr','Ba'],['F','Cl','Br','I'],['He','Ne','Ar','Kr','Xe']];
const PAIRS=[['N','O','2p³ setengah penuh (tolakan antarelektron lebih kecil) sehingga EI₁ N > O'],['Be','B','elektron B di 2p (energi lebih tinggi, lebih mudah lepas) sehingga EI₁ Be > B'],['Mg','Al','elektron Al di 3p (energi lebih tinggi) sehingga EI₁ Mg > Al'],['P','S','3p³ setengah penuh sehingga EI₁ P > S']];
function ieNote(arr){const n=PAIRS.filter(p=>arr.indexOf(p[0])>=0&&arr.indexOf(p[1])>=0);return n.length?' Catatan anomali: '+n.map(p=>p[2]).join('; ')+'.':''}
G.reg(7,'ie1',['e','m','h'],lv=>{
  const vals=a=>a.map(x=>`${x} (${IE1[x]})`).join(', ');
  if(lv==='e'){
    const g=pick(GR),s=pickN(g,4),big=pick(['max','min']);
    const t=s.slice().sort((a,b)=>IE1[b]-IE1[a]);const ans=big==='max'?t[0]:t[3];
    const ob=build(ans,s.filter(x=>x!==ans));
    return mk(`Atom dengan energi ionisasi pertama ${big==='max'?'TERBESAR':'TERKECIL'} di antara ${s.join(', ')} adalah …`,ob,
      `Dalam satu golongan, makin ke bawah jari-jari makin besar sehingga EI₁ makin kecil. Data EI₁ (kJ/mol): ${vals(t)}. Jawaban: ${ans}.`);
  }
  if(lv==='m'){
    for(let k=0;k<100;k++){
      const per=pick([P2,P3]),s=pickN(per,4),t=s.slice().sort((a,b)=>IE1[b]-IE1[a]);
      if(IE1[t[0]]-IE1[t[1]]<12)continue;
      const ob=build(t[0],t.slice(1));
      return mk(`Atom dengan energi ionisasi pertama TERBESAR di antara ${s.join(', ')} adalah …`,ob,
        `Dalam satu periode EI₁ cenderung naik ke kanan (Zeff naik). Data (kJ/mol): ${vals(t)}.${ieNote(s)}`);
    }
    throw new Error('retry');
  }
  for(let k=0;k<200;k++){
    const per=pick([P2,P3]),s=pickN(per,4),t=s.slice().sort((a,b)=>IE1[a]-IE1[b]);
    let ok=true;for(let i=0;i<3;i++)if(IE1[t[i+1]]-IE1[t[i]]<30)ok=false;
    if(!ok)continue;
    const ob=orderOpts(t,' < ');
    return mk(`Urutan energi ionisasi pertama NAIK untuk atom ${shuffle(s).join(', ')} adalah …`,ob,
      `Urutkan berdasar data EI₁ (kJ/mol): ${t.map(x=>x+' '+IE1[x]).join(' < ')}. Tren umum naik ke kanan dalam periode, dengan anomali ${PAIRS.map(p=>p[0]+'>'+p[1]).join(', ')}.${ieNote(s)}`);
  }
  throw new Error('retry');
});

/* ---------- energi ionisasi berurutan -> golongan ---------- */
const SUC={Li:[1,[520,7298,11815]],Na:[1,[496,4562,6910]],K:[1,[419,3052,4420]],Be:[2,[900,1757,14849]],Mg:[2,[738,1451,7733]],Ca:[2,[590,1145,4912]],B:[3,[801,2427,3660,25026]],Al:[3,[578,1817,2745,11577]],C:[4,[1086,2353,4620,6222,37831]],Si:[4,[786,1577,3232,4356,16091]]};
const GL={1:'golongan 1 (IA)',2:'golongan 2 (IIA)',3:'golongan 13 (IIIA)',4:'golongan 14 (IVA)'};
G.reg(7,'iesucc',['e','m'],lv=>{
  const pool=Object.keys(SUC).filter(k=>lv==='e'?SUC[k][0]<=2:SUC[k][0]>=2);
  const el=pick(pool),[g,v]=SUC[el];const shown=v.slice(0,g+1);
  const ob=build(GL[g],Object.keys(GL).filter(k=>+k!==g).map(k=>GL[k]));
  const j=shown[g]/shown[g-1];
  return mk(`Energi ionisasi berurutan suatu unsur (kJ/mol): ${shown.map((x,i)=>`EI${'₁₂₃₄₅'[i]} = ${x}`).join('; ')}. Unsur ini kemungkinan berada pada …`,ob,
    `Lonjakan besar muncul setelah EI${'₁₂₃₄₅'[g-1]} (${shown[g-1]} → ${shown[g]}, ≈${fn(j,1)}×) karena elektron berikutnya diambil dari kulit dalam. Jadi ada ${g} elektron valensi → ${GL[g]} (contoh: ${el}).`);
});

/* ---------- muatan inti efektif & jari-jari atom ---------- */
const ZEFF={Li:[3,1],Be:[4,2],B:[5,3],C:[6,4],N:[7,5],O:[8,6],F:[9,7],Na:[11,1],Mg:[12,2],Al:[13,3],Si:[14,4],P:[15,5],S:[16,6],Cl:[17,7],K:[19,1],Ca:[20,2]};
const RAD={Li:152,Be:112,B:85,C:77,N:75,O:73,F:71,Na:186,Mg:160,Al:143,Si:118,P:110,S:103,Cl:99,K:227,Ca:197,Rb:248,Cs:265,Br:114,I:133,Sr:215,Ba:222};
G.reg(7,'zeff',['e','m'],lv=>{
  const el=pick(Object.keys(ZEFF)),[Z,zf]=ZEFF[el];
  const inner=Z-zf;
  const ob=intOpts(zf,x=>'+'+x,[Z,inner,zf+1,zf-1,8-zf],1,12);
  return mk(`Muatan inti efektif (pendekatan Z − jumlah elektron kulit dalam) yang dirasakan elektron valensi atom ${el} (Z = ${Z}) adalah …`,ob,
    `Elektron kulit dalam = ${inner}, jadi Z_eff ≈ Z − ${inner} = +${zf} (sama dengan jumlah elektron valensi).`);
});
G.reg(7,'radius',['e','m','h'],lv=>{
  const dir=lv==='h'?pick(['max','min']):'max';
  const sets=lv==='e'?[['Li','Na','K','Rb','Cs'],['Be','Mg','Ca','Sr','Ba'],['F','Cl','Br','I']]:[['Na','Mg','Al','Si','P','S','Cl'],['Li','Be','B','C','N','O','F']];
  for(let k=0;k<100;k++){
    const g=pick(sets),s=pickN(g,4),t=s.slice().sort((a,b)=>RAD[b]-RAD[a]);
    if(RAD[t[0]]-RAD[t[1]]<6||RAD[t[2]]-RAD[t[3]]<4)continue;
    const ans=dir==='max'?t[0]:t[3];
    const ob=build(ans,s.filter(x=>x!==ans));
    const rule=lv==='e'?'Dalam satu golongan jari-jari atom membesar ke bawah (kulit bertambah).':'Dalam satu periode jari-jari atom mengecil ke kanan (Z_eff naik, jumlah kulit tetap).';
    return mk(`Atom dengan jari-jari ${dir==='max'?'TERBESAR':'TERKECIL'} di antara ${s.join(', ')} adalah …`,ob,`${rule} Data jari-jari (pm): ${t.map(x=>x+' '+RAD[x]).join(', ')}. Jawaban: ${ans}.`);
  }
  throw new Error('retry');
});
})();
