/* Generator topik 12 — Padatan & sel satuan */
(function(){
'use strict';
const G=window.GEN,H=G.H,{ri,pick,pickN,shuffle,U,fn,sg,build,numOpts,intOpts,orderOpts,mk,MINUS}=H;
const NA=6.022e23,gcd=(a,b)=>b?gcd(b,a%b):a;

/* ---------- sel satuan kubik ---------- */
const ST={SC:{Z:1,cn:6,eff:52,rel:'a = 2r',k:2,near:a=>a,nearT:'a'},BCC:{Z:2,cn:8,eff:68,rel:'a = 4r/√3',k:4/Math.sqrt(3),near:a=>a*Math.sqrt(3)/2,nearT:'a√3/2'},FCC:{Z:4,cn:12,eff:74,rel:'a = 2√2 r',k:2*Math.sqrt(2),near:a=>a*Math.sqrt(2)/2,nearT:'a√2/2'}};
const MET={Li:['BCC',152,6.94,351,0.534],Na:['BCC',186,22.99,429,0.971],K:['BCC',227,39.10,533,0.856],Rb:['BCC',248,85.47,559,1.532],Fe:['BCC',126,55.85,287,7.874],Cr:['BCC',128,52.00,291,7.19],W:['BCC',139,183.8,316,19.25],Mo:['BCC',136,95.95,315,10.28],V:['BCC',134,50.94,303,6.11],Ba:['BCC',217,137.3,502,3.51],
  Al:['FCC',143,26.98,405,2.70],Cu:['FCC',128,63.55,361,8.96],Ag:['FCC',144,107.9,409,10.49],Au:['FCC',144,197.0,408,19.32],Ni:['FCC',124,58.69,352,8.908],Pb:['FCC',175,207.2,495,11.34],Pt:['FCC',139,195.1,392,21.45],Pd:['FCC',137,106.4,389,12.02],Ca:['FCC',197,40.08,558,1.55],
  Po:['SC',167,209,335,9.32]};
G.reg(12,'cell',['e','m','h'],lv=>{
  const sts=Object.keys(ST);
  if(lv==='e'){
    const s=pick(sts),t=pick(['Z','cn','eff','rel']);
    if(t==='Z'){const ob=intOpts(ST[s].Z,null,[1,2,4,6,8],1,9);const R0=mk(`Jumlah atom per sel satuan ${s} adalah …`,ob,`SC: 8 pojok × 1/8 = 1; BCC: 8 × 1/8 + 1 = 2; FCC: 8 × 1/8 + 6 × 1/2 = 4. Jadi ${s} = ${ST[s].Z}.`);R0.fig=GEN.FIG.cell(s);return R0}
    if(t==='cn'){const ob=intOpts(ST[s].cn,null,[6,8,12,4,10],3,14);return mk(`Bilangan koordinasi atom dalam struktur ${s} adalah …`,ob,`Bilangan koordinasi: SC = 6, BCC = 8, FCC (dan HCP) = 12. Jadi ${s} = ${ST[s].cn}.`)}
    if(t==='eff'){const ob=build(ST[s].eff+'%',['52%','68%','74%','60%','34%','81%'].filter(x=>x!==ST[s].eff+'%'));return mk(`Efisiensi pengisian (fraksi volume yang ditempati atom) struktur ${s} adalah …`,ob,`Efisiensi: SC ≈ 52%, BCC ≈ 68%, FCC/HCP ≈ 74%.`)}
    const ob=build(ST[s].rel,['a = 2r','a = 4r/√3','a = 2√2 r','a = r√3','a = 4r','a = r/2'].filter(x=>x!==ST[s].rel));
    return mk(`Hubungan panjang rusuk (a) dan jari-jari atom (r) pada sel satuan ${s} adalah …`,ob,`SC: atom bersentuhan sepanjang rusuk → a = 2r; BCC: bersentuhan sepanjang diagonal ruang → 4r = a√3; FCC: bersentuhan sepanjang diagonal muka → 4r = a√2.`);
  }
  const [m,[st,r,M,a]]=pick(Object.entries(MET));const S=ST[st];
  if(lv==='m'){
    if(ri(0,1)){
      const A=S.k*r;
      const ob=numOpts(A,v=>fn(v,0)+' pm',[2*r,4*r/Math.sqrt(3),2*Math.sqrt(2)*r,r*Math.sqrt(3),4*r].filter(v=>Math.abs(v-A)>2));
      return mk(`${m} berstruktur ${st} dengan jari-jari atom ${r} pm. Panjang rusuk sel satuannya ≈ …`,ob,`${st}: ${S.rel} → a = ${st==='SC'?'2':st==='BCC'?'4/√3 ×':'2√2 ×'} ${r} = ${fn(A,0)} pm.`);
    }
    const R=a/S.k;
    const ob=numOpts(R,v=>fn(v,0)+' pm',[a/2,a*Math.sqrt(3)/4,a*Math.sqrt(2)/4,a/4,a*Math.sqrt(2)/2].filter(v=>Math.abs(v-R)>2));
    return mk(`${m} berstruktur ${st} dengan panjang rusuk sel ${a} pm. Jari-jari atomnya ≈ …`,ob,`${st}: ${S.rel} → r = a/${st==='SC'?'2':st==='BCC'?'(4/√3)':'(2√2)'} = ${a}/${fn(S.k,3)} = ${fn(R,0)} pm.`);
  }
  const d=S.near(a);
  const cands=Object.keys(ST).map(k=>ST[k].near(a)).concat([a/2,a/4,a]);
  const ob=numOpts(d,v=>fn(v,0)+' pm',cands.filter(v=>Math.abs(v-d)>3));
  return mk(`${m} berstruktur ${st} dengan panjang rusuk sel ${a} pm. Jarak terdekat antara dua inti atom ${m} adalah ≈ …`,ob,
    `Atom saling bersentuhan: ${st==='SC'?'sepanjang rusuk → d = a':st==='BCC'?'sepanjang diagonal ruang → d = a√3/2':'sepanjang diagonal muka → d = a√2/2'} = ${fn(d,0)} pm (= 2r).`);
});

/* ---------- kerapatan kristal ---------- */
G.reg(12,'density',['e','m','h'],lv=>{
  const m=pick(Object.keys(MET).filter(x=>MET[x][0]!=='SC'||lv==='e')),[st,r,M,a,rho]=MET[m],S=ST[st];
  if(lv==='e'){
    const d=S.Z*M/(NA*Math.pow(a*1e-10,3)); /* a pm -> cm */
    const dd=S.Z*M/(NA*Math.pow(a*1e-10,3));
    const ob=numOpts(dd,v=>fn(v,2)+' g/cm³',[Object.keys(ST).filter(k=>k!==st).map(k=>ST[k].Z*M/(NA*Math.pow(a*1e-10,3)))[0],dd*2,dd/2,dd*8,dd/8,M/(NA*Math.pow(a*1e-10,3))]);
    return mk(`${m} (M = ${fn(M,2)} g/mol) mengkristal dalam sel ${st} dengan rusuk ${a} pm. Rapat massa ${m} ≈ … (N_A = 6,022×10²³)`,ob,
      `Z = ${S.Z} atom/sel. ρ = Z·M/(N_A·a³) = ${S.Z}×${fn(M,2)} / (6,022×10²³ × (${a}×10⁻¹⁰ cm)³) = ${fn(dd,2)} g/cm³.`);
  }
  const A=Math.pow(S.Z*M/(rho*NA),1/3)*1e10;
  if(lv==='m'){
    const alts=Object.keys(ST).filter(k=>k!==st).map(k=>Math.pow(ST[k].Z*M/(rho*NA),1/3)*1e10);
    const ob=numOpts(A,v=>fn(v,0)+' pm',alts.concat([A*2,A/2]));
    return mk(`${m} (${st}, ρ = ${String(rho).replace('.',',')} g/cm³, M = ${fn(M,2)} g/mol) memiliki panjang rusuk sel satuan ≈ … (N_A = 6,022×10²³)`,ob,
      `a³ = Z·M/(ρ·N_A) = ${S.Z}×${fn(M,2)} / (${String(rho).replace('.',',')} × 6,022×10²³) = ${H.sci(Math.pow(A*1e-10,3),3)} cm³ → a = ${fn(A,0)} pm.`);
  }
  const R=A/S.k;
  const alts=Object.keys(ST).filter(k=>k!==st).map(k=>A/ST[k].k);
  const ob=numOpts(R,v=>fn(v,0)+' pm',alts.concat([A/2,A*Math.sqrt(2)/2]).filter(v=>Math.abs(v-R)>3));
  return mk(`${m} (${st}, ρ = ${String(rho).replace('.',',')} g/cm³, M = ${fn(M,2)} g/mol) memiliki jari-jari atom ≈ … (N_A = 6,022×10²³)`,ob,
    `a = (Z·M/(ρ·N_A))^(1/3) = ${fn(A,0)} pm. Untuk ${st}: ${S.rel} → r = ${fn(A,0)}/${fn(S.k,3)} = ${fn(R,0)} pm.`);
});

/* ---------- rumus empiris dari susunan atom ---------- */
const LET=[['X','Y','Z'],['A','B','C'],['M','N','Q'],['P','R','S']];
const TPL=[
 {lv:['e'],t:(a,b)=>`atom ${a} menempati 8 pojok sel kubus dan atom ${b} menempati pusat sel`,c:[1,1],naive:[8,1]},
 {lv:['e'],t:(a,b)=>`atom ${a} menempati 8 pojok dan atom ${b} menempati 6 pusat muka`,c:[1,3],naive:[8,6]},
 {lv:['e','m'],t:(a,b)=>`atom ${a} menempati 8 pojok dan atom ${b} menempati titik tengah 12 rusuk`,c:[1,3],naive:[8,12]},
 {lv:['m'],t:(a,b)=>`atom ${a} menempati pojok dan pusat muka (susunan FCC) dan atom ${b} menempati pusat sel serta titik tengah 12 rusuk`,c:[4,4],naive:[14,13]},
 {lv:['m','h'],t:(a,b,c)=>`atom ${a} di 8 pojok, atom ${b} di pusat sel, dan atom ${c} di 6 pusat muka`,c:[1,1,3],naive:[8,1,6]},
 {lv:['m','h'],t:(a,b,c)=>`atom ${a} di 8 pojok, atom ${b} di pusat sel, dan atom ${c} di titik tengah 12 rusuk`,c:[1,1,3],naive:[8,1,12]},
 {lv:['h'],t:(a,b)=>`atom ${a} menempati pojok dan pusat muka (FCC), sedangkan atom ${b} mengisi semua 8 lubang tetrahedral di dalam sel`,c:[4,8],naive:[14,8]},
 {lv:['h'],t:(a,b)=>`atom ${b} menempati pojok dan pusat muka (FCC), sedangkan atom ${a} mengisi semua 8 lubang tetrahedral di dalam sel`,c:[8,4],naive:[8,14]},
 {lv:['h'],t:(a,b)=>`atom ${a} menempati pojok dan pusat muka (FCC), sedangkan atom ${b} mengisi 4 dari 8 lubang tetrahedral di dalam sel`,c:[4,4],naive:[14,4]},
 {lv:['h'],t:(a,b)=>`atom ${a} menempati pojok dan pusat muka, sedangkan atom ${b} menempati 6 pusat muka dan pusat sel`,c:[1,4],naive:[8,7],skip:true}
].filter(x=>!x.skip);
function formula(L,cs){
  const g=cs.reduce(gcd);return L.map((l,i)=>l+(cs[i]/g>1?cs[i]/g:'')).join('');
}
G.reg(12,'formula',['e','m','h'],lv=>{
  const T=pick(TPL.filter(x=>x.lv.indexOf(lv)>=0)),L=pick(LET).slice(0,T.c.length);
  const f=formula(L,T.c),nf=formula(L,T.naive);
  const alt=[];
  const n=T.c.length;
  alt.push(nf);
  for(let k=0;k<12;k++){const cs=T.c.map(x=>Math.max(1,x+ri(-1,2)));alt.push(formula(L,cs))}
  alt.push(formula(L,T.c.slice().reverse()),formula(L,T.c.map(x=>x*2)));
  const ob=build(U(f),alt.filter(x=>x!==f).map(U));
  const parts=T.c.map((x,i)=>`${L[i]}: ${x}`).join(', ');
  return mk(`Dalam sel satuan kubik, ${T.t(L[0],L[1],L[2])}. Rumus empiris senyawa tersebut adalah …`,ob,
    `Hitung kontribusi per sel: pojok = 1/8, rusuk = 1/4, muka = 1/2, dalam sel = 1. Jumlah atom per sel → ${parts}. Rasio disederhanakan → ${U(f)}.`);
});
const IONC=[
 ['MgO (struktur NaCl)',[['Mg²⁺',4],['O²⁻',4]],'Ion O²⁻ membentuk FCC (4 ion/sel); ion Mg²⁺ mengisi semua lubang oktahedral (12 rusuk × 1/4 + 1 pusat = 4).'],
 ['NaCl',[['Na⁺',4],['Cl⁻',4]],'Cl⁻: 8 × 1/8 + 6 × 1/2 = 4; Na⁺: 12 × 1/4 + 1 = 4.'],
 ['KCl (struktur NaCl)',[['K⁺',4],['Cl⁻',4]],'Struktur NaCl: 4 kation dan 4 anion per sel.'],
 ['LiF (struktur NaCl)',[['Li⁺',4],['F⁻',4]],'Struktur NaCl: 4 kation dan 4 anion per sel.'],
 ['CaF₂ (fluorit)',[['Ca²⁺',4],['F⁻',8]],'Ca²⁺ membentuk FCC (4 ion); F⁻ mengisi 8 lubang tetrahedral → 8 ion. Rasio 1 : 2 sesuai CaF₂.'],
 ['SrF₂ (fluorit)',[['Sr²⁺',4],['F⁻',8]],'Struktur fluorit: 4 kation (FCC) dan 8 anion (semua lubang tetrahedral).'],
 ['Li₂O (antifluorit)',[['Li⁺',8],['O²⁻',4]],'O²⁻ membentuk FCC (4 ion); Li⁺ mengisi 8 lubang tetrahedral. Rasio 2 : 1 sesuai Li₂O.'],
 ['K₂O (antifluorit)',[['K⁺',8],['O²⁻',4]],'Struktur antifluorit: 8 kation dan 4 anion per sel.'],
 ['CsCl',[['Cs⁺',1],['Cl⁻',1]],'Cl⁻ di 8 pojok (8 × 1/8 = 1); Cs⁺ di pusat sel (1).'],
 ['CsBr',[['Cs⁺',1],['Br⁻',1]],'Struktur CsCl: 1 kation dan 1 anion per sel.'],
 ['ZnS (zink blende)',[['Zn²⁺',4],['S²⁻',4]],'S²⁻ membentuk FCC (4 ion); Zn²⁺ mengisi 4 dari 8 lubang tetrahedral → 4 ion.'],
 ['CaTiO₃ (perovskit)',[['Ca²⁺',1],['Ti⁴⁺',1],['O²⁻',3]],'Ca²⁺ di 8 pojok (1), Ti⁴⁺ di pusat sel (1), O²⁻ di 6 pusat muka (3).'],
 ['BaTiO₃ (perovskit)',[['Ba²⁺',1],['Ti⁴⁺',1],['O²⁻',3]],'Ba²⁺ di pojok (1), Ti⁴⁺ di pusat sel (1), O²⁻ di pusat muka (3).'],
 ['ReO₃',[['Re',1],['O',3]],'Re di 8 pojok (1); O di titik tengah 12 rusuk (12 × 1/4 = 3).']
];
G.reg(12,'ioncell',['m','h'],lv=>{
  const pool=lv==='m'?IONC.filter(x=>x[1].length===2):IONC;
  const [nm,ions,why]=pick(pool);
  const ct=ions.map(x=>x[1]).join(', ').replace(/, (\d+)$/,ions.length>2?', dan $1':' dan $1');
  const txt=ions.length===2?`${ions[0][1]} dan ${ions[1][1]}`:`${ions[0][1]}, ${ions[1][1]}, dan ${ions[2][1]}`;
  const w=[];
  for(let k=0;k<15;k++){const v=ions.map(x=>pick([1,2,3,4,6,8,12]));const t=ions.length===2?`${v[0]} dan ${v[1]}`:`${v[0]}, ${v[1]}, dan ${v[2]}`;w.push(t)}
  w.push(ions.length===2?`${ions[1][1]} dan ${ions[0][1]}`:`${ions[2][1]}, ${ions[1][1]}, dan ${ions[0][1]}`);
  const ob=build(txt,w.filter(x=>x!==txt));
  return mk(`Jumlah ${ions.map(x=>x[0]).join(', ').replace(/, ([^,]+)$/,' dan $1')} dalam satu sel satuan ${nm} berturut-turut adalah …`,ob,`${why}`);
});

/* ---------- difraksi sinar-X (Bragg) ---------- */
const XR=[['Cu Kα',154.2],['Mo Kα',71.1],['Co Kα',179.0],['Cr Kα',229.1]];
G.reg(12,'bragg',['e','m','h'],lv=>{
  const [tube,lam]=pick(XR);
  const n=lv==='h'?2:1;
  const rad=x=>x*Math.PI/180;
  if(lv==='h'||lv==='e'){
    const th=ri(8,40);const d=n*lam/(2*Math.sin(rad(th)));
    const ob=numOpts(d,v=>fn(v,0)+' pm',[lam/Math.sin(rad(th))/ (n===2?2:1)*0+lam/Math.sin(rad(th)),n*lam/(2*Math.cos(rad(th))),lam/(2*Math.sin(rad(th))),n*lam/Math.sin(rad(th)),n*lam*2/Math.sin(rad(th))]);
    return mk(`Sinar-X ${tube} (λ = ${fn(lam,1)} pm) dipantulkan pada sudut θ = ${th}° untuk orde pantulan n = ${n}. Jarak antar bidang kristal d ≈ …`,ob,
      `Hukum Bragg: nλ = 2d sin θ → d = nλ/(2 sin θ) = ${n}×${fn(lam,1)} / (2 × sin ${th}°) = ${n}×${fn(lam,1)} / (2 × ${fn(Math.sin(rad(th)),4)}) = ${fn(d,0)} pm.`);
  }
  for(let k=0;k<100;k++){
    const d=ri(14,45)*10;const s=lam/(2*d);if(s>0.85||s<0.15)continue;
    const th=Math.asin(s)*180/Math.PI;
    const ob=numOpts(th,v=>fn(v,1)+'°',[Math.asin(Math.min(1,lam/d))*180/Math.PI,Math.acos(s)*180/Math.PI,Math.asin(Math.min(1,2*lam/d))*180/Math.PI,th*2,th/2].filter(v=>isFinite(v)));
    return mk(`Sinar-X ${tube} (λ = ${fn(lam,1)} pm) memantul orde pertama (n = 1) dari bidang kristal berjarak d = ${d} pm. Sudut pantul θ ≈ …`,ob,
      `sin θ = nλ/(2d) = ${fn(lam,1)} / (2 × ${d}) = ${fn(s,4)} → θ = ${fn(th,1)}°.`);
  }
  throw new Error('retry');
});

/* ---------- jenis padatan & titik leleh ---------- */
const TYPES=['padatan ionik','padatan molekuler','padatan kovalen jaringan','padatan logam'];
const SOL=[
 ['NaCl',0],['KBr',0],['MgO',0],['CaF2',0],['CsI',0],['LiF',0],['BaCl2',0],['CaO',0],
 ['I2',1],['CO2 (es kering)',1],['C12H22O11 (sukrosa)',1],['H2O (es)',1],['P4',1],['S8',1],['C10H8 (naftalena)',1],['CH4 (padat)',1],
 ['C (intan)',2],['SiO2 (kuarsa)',2],['SiC',2],['BN (kubik)',2],['Si',2],['Ge',2],
 ['Cu',3],['Fe',3],['Na',3],['Al',3],['W',3],['Zn',3],['Ag',3],['Mg',3]
];
const DESC=[
 ['keras tetapi rapuh, titik leleh tinggi, tidak menghantar listrik sebagai padatan namun menghantar listrik saat meleleh',0],
 ['lunak, titik leleh rendah, tidak menghantar listrik dalam wujud padat maupun cair',1],
 ['sangat keras, titik leleh sangat tinggi (> 1500 °C), tidak menghantar listrik',2],
 ['mengilap, dapat ditempa dan ditarik menjadi kawat, menghantar listrik dan panas dalam wujud padat',3],
 ['rapuh, titik leleh tinggi, larut dalam air dan larutannya menghantar listrik',0],
 ['mudah menyublim atau meleleh pada suhu rendah, berbau/tak berbau, tidak menghantar listrik',1],
 ['tersusun oleh jaringan ikatan kovalen sambung-menyambung ke seluruh kristal, sangat keras',2],
 ['dapat dipukul menjadi lempengan tipis, elektron valensi bergerak bebas',3]
];
G.reg(12,'soltype',['e','m','h'],lv=>{
  if(lv==='e'){
    const [f,k]=pick(SOL);
    const ob=build(TYPES[k],TYPES.filter((x,i)=>i!==k));
    const why=['dibangun oleh ion-ion yang terikat tarikan elektrostatik','dibangun oleh molekul-molekul yang terikat gaya antarmolekul (lemah)','berupa jaringan ikatan kovalen yang sambung-menyambung','dibangun oleh kation dalam "lautan elektron" (ikatan logam)'][k];
    return mk(`Padatan ${U(f)} tergolong …`,ob,`${U(f)} ${why} → ${TYPES[k]}.`);
  }
  if(lv==='m'){
    const [d,k]=pick(DESC);
    const ob=build(TYPES[k],TYPES.filter((x,i)=>i!==k));
    return mk(`Suatu padatan ${d}. Padatan ini kemungkinan termasuk …`,ob,`Ciri tersebut khas untuk ${TYPES[k]}.`);
  }
  const up=ri(0,1)===1,t1=pick([25,0,-20]),t2=t1+pick([100,150,200]);
  const ans=up?'semikonduktor':'logam';
  const ob=build(ans,['logam','semikonduktor','isolator','superkonduktor'].filter(x=>x!==ans));
  return mk(`Suatu padatan menghantar listrik ${up?'LEBIH BAIK':'LEBIH BURUK'} pada ${t2} °C daripada pada ${t1<0?MINUS+(-t1):t1} °C. Padatan tersebut adalah …`,ob,
    up?'Pada semikonduktor, kenaikan suhu mengeksitasi lebih banyak elektron melewati celah pita → konduktivitas naik.':'Pada logam, kenaikan suhu menambah getaran kisi yang menghambat gerak elektron → konduktivitas turun.');
});
const MPD={C3H8:-188,CH3OH:-98,H2O:0,C10H8:80,I2:114,S8:115,NaCl:801,KCl:770,MgO:2852,CaO:2613,NaF:993,LiF:845,CsI:621,SiO2:1710,SiC:2730,Al:660,Cu:1085,Fe:1538,W:3422,Na:98,Hg:-39,Pb:327,Zn:420,Ag:962,Au:1064,Mg:650,Ga:30,K:63.5,CH4:-182,Cl2:-101,Br2:-7,P4:44,NaBr:747,KI:681,NaI:661,BaCl2:962};
const mpl=k=>`${U(k)} (${fn(MPD[k],0)} °C)`;
G.reg(12,'melting',['e','m','h'],lv=>{
  const keys=Object.keys(MPD);
  const gap=lv==='e'?250:lv==='m'?120:40;
  for(let k=0;k<500;k++){
    const s=pickN(keys,4),t=s.slice().sort((a,b)=>MPD[a]-MPD[b]);
    let ok=true;for(let i=0;i<3;i++)if(MPD[t[i+1]]-MPD[t[i]]<gap)ok=false;
    if(!ok)continue;
    const why='Titik leleh: kovalen jaringan & ionik bermuatan besar (sangat tinggi) > logam transisi (tinggi) > ionik bermuatan kecil > molekuler (rendah, tergantung gaya antarmolekul).';
    if(lv==='h'){
      const ob=orderOpts(t.map(U));
      return mk(`Urutan titik leleh NAIK untuk ${shuffle(s).map(U).join(', ')} adalah …`,ob,`${why} Data: ${t.map(mpl).join(' < ')}.`);
    }
    const hi=lv==='e'||ri(0,1)===1,ans=hi?t[3]:t[0];
    const ob=build(U(ans),s.filter(x=>x!==ans).map(U));
    return mk(`Padatan dengan titik leleh ${hi?'TERTINGGI':'TERENDAH'} di antara ${shuffle(s).map(U).join(', ')} adalah …`,ob,`${why} Data: ${t.map(mpl).join(', ')}. Jawab: ${U(ans)}.`);
  }
  throw new Error('retry');
});

/* energi kisi juga muncul di topik padatan ionik */
const LATR=G._R.find(x=>x.id==='lattice');
if(LATR)G.reg(12,'lattice12',['e','m','h'],lv=>LATR.fn(lv));
})();
