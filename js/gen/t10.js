/* Generator topik 10 — Teori ikatan (VB, hibridisasi, MO, pita) */
(function(){
'use strict';
const G=window.GEN,H=G.H,{ri,pick,pickN,shuffle,U,fn,sup,build,numOpts,intOpts,orderOpts,mk}=H;
const T=window.GEN.SP9,SH=window.GEN.SH9;

/* ---------- hibridisasi ---------- */
const HY=['sp','sp²','sp³','sp³d','sp³d²'];
const ATOM=[
 ['C dalam CH4','sp³','e'],['C dalam C2H4 (etena)','sp²','e'],['C dalam C2H2 (etuna)','sp','e'],['C dalam CO2','sp','e'],['N dalam NH3','sp³','e'],['O dalam H2O','sp³','e'],['C dalam CH3OH','sp³','e'],['N dalam NH4^+','sp³','e'],['C dalam benzena (C6H6)','sp²','e'],['C dalam CH2O (formaldehida)','sp²','e'],['N dalam HCN','sp','e'],['B dalam BF3','sp²','e'],
 ['C tengah pada alena (CH2=C=CH2)','sp','m'],['C karbonil pada aseton ((CH3)2CO)','sp²','m'],['C gugus –CN pada CH3CN','sp','m'],['C gugus –CH3 pada CH3CN','sp³','m'],['N dalam NO3^-','sp²','m'],['C dalam CO3^2-','sp²','m'],['S dalam SO2','sp²','m'],['S dalam SO3','sp²','m'],['N dalam NO2^-','sp²','m'],['C karbonil pada CH3COOH','sp²','m'],['C gugus –CH3 pada CH3COOH','sp³','m'],['N dalam CH3NH2','sp³','m'],['N dalam N2H4','sp³','m'],['Be dalam BeCl2','sp','m'],
 ['N dalam CH3NO2','sp²','h'],['P dalam PCl5','sp³d','h'],['S dalam SF6','sp³d²','h'],['I dalam ICl4^-','sp³d²','h'],['Xe dalam XeF2','sp³d','h'],['S dalam SF4','sp³d','h'],['Br dalam BrF5','sp³d²','h'],['I dalam I3^- (atom pusat)','sp³d','h'],['Cl dalam ClF3','sp³d','h'],['C di tengah CH3–C≡C–CH3 (C ikatan rangkap tiga)','sp','h'],['C gugus –CHO pada CH3CHO','sp²','h'],['As dalam AsF4^-','sp³d','h'],['Xe dalam XeOF4','sp³d²','h'],['S dalam SOCl2','sp³','h']
];
G.reg(10,'hyb',['e','m','h'],lv=>{
  if(lv!=='h'&&ri(0,1)){
    const pool=lv==='e'?T.filter(s=>s.X+s.E<=4):T.filter(s=>s.X+s.E>=3);
    const s=pick(pool);const hy=s.g.hy;
    const ob=build(hy,HY.filter(x=>x!==hy));
    return mk(`Hibridisasi atom pusat ${s.c} dalam ${s.ion?'ion':'molekul'} ${U(s.f)} adalah …`,ob,
      `${s.c}: ${s.X} domain ikatan + ${s.E} pasangan bebas = ${s.X+s.E} domain elektron → hibridisasi ${hy}.`);
  }
  const pool=ATOM.filter(a=>a[2]===lv);const [d,hy]=pick(pool);
  const ob=build(hy,HY.filter(x=>x!==hy));
  const why={'sp':'2 domain elektron (mis. ikatan rangkap tiga atau dua rangkap dua)','sp²':'3 domain elektron (ikatan rangkap dihitung satu domain)','sp³':'4 domain elektron (ikatan tunggal/pasangan bebas)','sp³d':'5 domain elektron','sp³d²':'6 domain elektron'}[hy];
  return mk(`Hibridisasi ${U(d)} adalah …`,ob,`Hitung domain elektron atom tersebut: ${why} → ${hy}.`);
});

/* ---------- ikatan sigma & pi ---------- */
const NAMES={
  alkana:{2:'etana',3:'propana',4:'butana',5:'pentana',6:'heksana',7:'heptana'},
  alkena:{2:'etena',3:'propena',4:'butena',5:'pentena',6:'heksena'},
  alkuna:{2:'etuna',3:'propuna',4:'butuna',5:'pentuna'},
  diena:{3:'propadiena',4:'butadiena',5:'pentadiena',6:'heksadiena'},
  sikloalkana:{3:'siklopropana',4:'siklobutana',5:'siklopentana',6:'sikloheksana'},
  sikloalkena:{4:'siklobutena',5:'siklopentena',6:'sikloheksena'}
};
const FAM={
  alkana:n=>({f:`C${n}H${2*n+2}`,s:3*n+1,p:0,t:'satu ikatan tunggal saja'}),
  alkena:n=>({f:`C${n}H${2*n}`,s:3*n-1,p:1,t:'satu ikatan rangkap dua'}),
  alkuna:n=>({f:`C${n}H${2*n-2}`,s:3*n-3,p:2,t:'satu ikatan rangkap tiga'}),
  diena:n=>({f:`C${n}H${2*n-2}`,s:3*n-3,p:2,t:'dua ikatan rangkap dua'}),
  sikloalkana:n=>({f:`C${n}H${2*n}`,s:3*n,p:0,t:'cincin ikatan tunggal'}),
  sikloalkena:n=>({f:`C${n}H${2*n-2}`,s:3*n-2,p:1,t:'cincin dengan satu ikatan rangkap dua'})
};
const FIX=[
 ['etanol','C2H5OH',8,0],['asetaldehida','CH3CHO',6,1],['asam asetat','CH3COOH',7,1],['aseton','(CH3)2CO',9,1],['asetonitril','CH3CN',5,2],['nitrometana','CH3NO2',6,1],['formaldehida','CH2O',3,1],['hidrogen sianida','HCN',2,2],['benzena','C6H6',12,3],['toluena','C6H5CH3',15,3],['fenol','C6H5OH',13,3],['asam benzoat','C6H5COOH',15,4],['anilina','C6H5NH2',14,3],['akrolein','CH2=CHCHO',7,2],['etil asetat','CH3COOC2H5',13,1],['karbon dioksida','CO2',2,2],['nitrogen','N2',1,2]
];
const sp=(s,p)=>`${s}σ, ${p}π`;
G.reg(10,'sigmapi',['e','m','h'],lv=>{
  let q,s,p,why;
  if(lv==='h'){
    const [nm,f,ss,pp]=pick(FIX);s=ss;p=pp;q=`Jumlah ikatan σ dan π dalam molekul ${nm} (${U(f)}) adalah …`;why='Ikatan tunggal = 1σ; rangkap dua = 1σ + 1π; rangkap tiga = 1σ + 2π. Hitung semua ikatan C–C, C–H, C–O, O–H, dst.';
  }else{
    const fam=pick(lv==='e'?['alkana','alkena']:['alkuna','diena','sikloalkana','sikloalkena']);
    const n=pick(Object.keys(NAMES[fam]).map(Number));const d=FAM[fam](n);
    s=d.s;p=d.p;q=`Jumlah ikatan σ dan π dalam ${NAMES[fam][n]} (${U(d.f)}; ${d.t}) adalah …`;
    why=`${U(d.f)}: ${n} atom C dan ${d.f.match(/H(\d+)/)[1]} atom H. Setiap ikatan tunggal = 1σ; rangkap dua = 1σ + 1π; rangkap tiga = 1σ + 2π.`;
  }
  const ob=build(sp(s,p),[sp(s+1,p),sp(s-1,p),sp(s,p+1),sp(Math.max(0,s-p),p),sp(s+p,0),sp(s+ri(2,3),p),sp(s,Math.max(0,p-1)),sp(s+1,p+1)]);
  return mk(q,ob,`${why} Hasil: ${s}σ dan ${p}π.`);
});

/* ---------- orbital molekul ---------- */
const OR={
 lt:[['σ2s',2,1],['σ*2s',2,0],['π2p',4,1],['σ2p',2,1],['π*2p',4,0],['σ*2p',2,0]],
 ge:[['σ2s',2,1],['σ*2s',2,0],['σ2p',2,1],['π2p',4,1],['π*2p',4,0],['σ*2p',2,0]]
};
function fillMO(n,type){
  let left=n,b=0,a=0,unp=0,anti=0;const parts=[];
  for(const [nm,cap,bond] of OR[type]){
    const e=Math.min(cap,left);left-=e;
    if(e>0)parts.push(nm+sup(e));
    if(bond)b+=e;else{a+=e;anti+=e}
    if(e>0)unp+=cap===4?(e<=2?e:4-e):(e===1?1:0);
  }
  return{bo:(b-a)/2,unp,anti,conf:parts.join(' ')};
}
const SPM=[['Li2',2,'lt'],['Be2',4,'lt'],['B2',6,'lt'],['C2',8,'lt'],['N2',10,'lt'],['O2',12,'ge'],['F2',14,'ge'],['Ne2',16,'ge'],['C2^-',9,'lt'],['C2^2-',10,'lt'],['N2^+',9,'lt'],['N2^-',11,'lt'],['N2^2-',12,'lt'],['O2^+',11,'ge'],['O2^-',13,'ge'],['O2^2-',14,'ge'],['F2^+',13,'ge'],['F2^-',15,'ge'],['NO',11,'lt'],['NO^+',10,'lt'],['NO^-',12,'lt'],['CO',10,'lt'],['CN^-',10,'lt'],['CN',9,'lt']].map(([f,n,t])=>Object.assign({f,n,t},fillMO(n,t)));
const boT=x=>Number.isInteger(x)?String(x):fn(x,1);
const why10=s=>`${U(s.f)}: ${s.n} elektron valensi → ${s.conf}. Orde ikatan = (ikatan − antiikatan)/2 = ${boT(s.bo)}; elektron tak berpasangan = ${s.unp}${s.t==='lt'?' (urutan: π2p di bawah σ2p, seperti B₂–N₂)':' (urutan: σ2p di bawah π2p, seperti O₂, F₂)'}.`;
G.reg(10,'mo',['e','m','h'],lv=>{
  if(lv==='e'){
    const s=pick(SPM.filter(x=>['Li2','B2','C2','N2','O2','F2','Ne2','N2^+','O2^+','O2^-','NO','CO','CN^-','C2^2-'].indexOf(x.f)>=0));
    const ob=build(boT(s.bo),['0','0,5','1','1,5','2','2,5','3'].filter(x=>x!==boT(s.bo)));
    return mk(`Orde ikatan ${U(s.f)} menurut teori orbital molekul adalah …`,ob,why10(s));
  }
  if(lv==='m'){
    const t=ri(0,2);
    if(t===0){
      const s=pick(SPM.filter(x=>x.unp>=1)),ob=intOpts(s.unp,null,null,0,4);
      return mk(`Jumlah elektron tak berpasangan pada ${U(s.f)} menurut teori orbital molekul adalah …`,ob,why10(s));
    }
    const wantPara=t===1;
    const P=SPM.filter(x=>x.unp>0),D=SPM.filter(x=>x.unp===0&&x.bo>0);
    const a=pick(wantPara?P:D),w=pickN(wantPara?D:P,3);
    const ob=build(U(a.f),w.map(x=>U(x.f)));
    return mk(`Spesi yang bersifat ${wantPara?'paramagnetik':'diamagnetik'} di antara berikut adalah …`,ob,[a].concat(w).map(x=>`${U(x.f)}: ${x.unp} elektron tak berpasangan → ${x.unp?'paramagnetik':'diamagnetik'}`).join('; ')+'.');
  }
  const t=ri(0,2);
  for(let k=0;k<300;k++){
    const s=pickN(SPM.filter(x=>x.bo>0),4);
    if(t===0){
      if(new Set(s.map(x=>x.bo)).size<4)continue;
      const L=s.slice().sort((a,b)=>a.bo-b.bo);
      const ob=orderOpts(L.map(x=>U(x.f)));
      return mk(`Urutan orde ikatan NAIK untuk ${shuffle(s).map(x=>U(x.f)).join(', ')} adalah …`,ob,L.map(x=>`${U(x.f)} = ${boT(x.bo)}`).join('; ')+`. Urutan naik: ${L.map(x=>U(x.f)).join(' < ')}.`);
    }
    if(t===1){
      const mx=Math.max.apply(null,s.map(x=>x.bo));if(s.filter(x=>x.bo===mx).length!==1)continue;
      const a=s.find(x=>x.bo===mx);const ob=build(U(a.f),s.filter(x=>x!==a).map(x=>U(x.f)));
      return mk(`Spesi dengan ikatan PALING PENDEK (dan paling kuat) di antara ${s.map(x=>U(x.f)).join(', ')} adalah …`,ob,
        `Makin besar orde ikatan, makin pendek dan kuat ikatannya. ${s.map(x=>`${U(x.f)} = ${boT(x.bo)}`).join('; ')}. Jawab: ${U(a.f)}.`);
    }
    const mx=Math.max.apply(null,s.map(x=>x.unp));if(mx<1||s.filter(x=>x.unp===mx).length!==1)continue;
    const a=s.find(x=>x.unp===mx);const ob=build(U(a.f),s.filter(x=>x!==a).map(x=>U(x.f)));
    return mk(`Spesi dengan elektron tak berpasangan TERBANYAK di antara ${s.map(x=>U(x.f)).join(', ')} adalah …`,ob,
      s.map(x=>`${U(x.f)}: ${x.conf} → ${x.unp}`).join('; ')+`. Terbanyak: ${U(a.f)} (${a.unp}).`);
  }
  throw new Error('retry');
});

/* ---------- teori pita & semikonduktor ---------- */
G.reg(10,'semi',['e','m'],lv=>{
  if(lv==='e'||ri(0,1)){
    const host=pick(['Si','Ge']),isP=ri(0,1)===1;
    const dop=isP?pick(['B','Al','Ga','In']):pick(['P','As','Sb','Bi']);
    const ans=isP?'tipe-p: dopan kekurangan elektron sehingga menimbulkan lubang positif':'tipe-n: dopan memberi elektron ekstra ke pita konduksi';
    const wrong=[isP?'tipe-n: dopan memberi elektron ekstra ke pita konduksi':'tipe-p: dopan kekurangan elektron sehingga menimbulkan lubang positif','isolator: celah pita menjadi lebih lebar','logam: pita valensi dan pita konduksi saling tumpang tindih penuh'];
    const ob=build(ans,wrong);
    return mk(`Doping kristal ${host} (golongan 14) dengan sedikit ${dop} (golongan ${isP?13:15}) menghasilkan semikonduktor …`,ob,
      `${host} punya 4 elektron valensi; ${dop} punya ${isP?3:5}. ${isP?'Kekurangan 1 elektron → lubang (pembawa muatan positif) → tipe-p.':'Kelebihan 1 elektron → elektron bebas (pembawa muatan negatif) → tipe-n.'}`);
  }
  const EG=[['Si',1.11],['Ge',0.67],['GaAs',1.43],['CdTe',1.5],['InSb',0.17],['GaP',2.26],['CdS',2.42],['intan (C)',5.5],['SiO2',9.0],['Al2O3',8.8],['NaCl',8.5],['Cu',0],['Na',0],['Al',0],['Ag',0]];
  const [m,eg]=pick(EG);
  const ans=eg===0?'konduktor (logam)':eg<3?'semikonduktor':'isolator';
  const ob=build(ans,['konduktor (logam)','semikonduktor','isolator','superkonduktor pada suhu kamar'].filter(x=>x!==ans));
  return mk(`Padatan ${U(m)} memiliki celah pita (band gap) ${eg===0?'hampir nol, pita valensi dan konduksi saling tumpang tindih':'sekitar '+fn(eg,2)+' eV'}. Padatan ini tergolong …`,ob,
    `Celah pita ≈ 0 → logam (konduktor); ±0,1–3 eV → semikonduktor; > ±4 eV → isolator. ${U(m)}: ${ans}.`);
});
})();
