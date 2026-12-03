/* Generator topik 11 — Gaya antarmolekul & sifat cairan */
(function(){
'use strict';
const G=window.GEN,H=G.H,{ri,pick,pickN,shuffle,U,fn,build,numOpts,intOpts,orderOpts,mk,MINUS}=H;

/* ---------- jenis gaya antarmolekul ---------- */
const HB=['H2O','NH3','HF','CH3OH','C2H5OH','CH3COOH','HCOOH','C2H4(OH)2','C3H5(OH)3','CH3NH2','(CH3)2NH','H2O2','C6H5OH','C3H7OH'];
const DD=['HCl','HBr','HI','CH3Cl','CH2Cl2','CHCl3','(CH3)2CO','CH3CHO','SO2','H2S','PH3','NOCl','CH3OCH3','IBr','CH3CN','CH2O','CH3Br','(C2H5)2O','CH3NO2','O3','SOCl2'];
const LD=['CH4','C2H6','C3H8','C4H10','C5H12','CCl4','CO2','CS2','BF3','SF6','Ne','Ar','Kr','Xe','Cl2','Br2','I2','N2','O2','H2','BeCl2','C6H6','C2H4','C2H2','PCl5','SiH4','CF4','GeH4'];
const KIND={hb:'ikatan hidrogen',dd:'dipol–dipol',ld:'gaya London (dispersi)',id:'ion–dipol'};
const MIX=[
 ['NaCl dalam air','id'],['KBr dalam air','id'],['Mg²⁺ dalam air','id'],['Fe³⁺ dalam air','id'],['Li⁺ dalam air','id'],
 ['CH3OH dengan H2O','hb'],['NH3 dengan H2O','hb'],['(CH3)2CO dengan H2O','hb'],['C2H5OH dengan H2O','hb'],
 ['I2 dalam CCl4','ld'],['CCl4 dengan C6H14','ld'],['Br2 dalam CCl4','ld'],['CH4 dengan C2H6','ld'],
 ['HCl dengan CH3Cl','dd'],['(CH3)2CO dengan CH3CHO','dd'],['CHCl3 dengan (CH3)2CO','dd']
];
const REAS={hb:'molekul memiliki atom H yang terikat pada N, O, atau F sehingga membentuk ikatan hidrogen antarmolekul',dd:'molekul polar tanpa ikatan H–N/O/F, sehingga gaya dominan adalah dipol–dipol (ditambah London)',ld:'molekul nonpolar sehingga hanya ada gaya London (dispersi)',id:'ion berinteraksi dengan ujung dipol molekul air'};
G.reg(11,'imf',['e','m','h'],lv=>{
  if(lv==='e'){
    const k=pick(['hb','dd','ld']),f=pick(k==='hb'?HB:k==='dd'?DD:LD);
    const ob=build(KIND[k],Object.keys(KIND).filter(x=>x!==k).map(x=>KIND[x]));
    return mk(`Gaya antarmolekul terkuat pada ${U(f)} murni adalah …`,ob,`${U(f)}: ${REAS[k]}. Jawab: ${KIND[k]}.`);
  }
  if(lv==='m'){
    if(ri(0,1)){
      const a=pick(HB),w=pickN(DD.filter(x=>['CH3OCH3','(CH3)2CO','CH3CHO','CH3CN','CH2O','HCl','(C2H5)2O','CH3NO2'].indexOf(x)>=0).concat(LD.slice(0,6)),3);
      const ob=build(U(a),w.map(U));
      return mk('Zat murni berikut yang antarmolekulnya dapat membentuk ikatan hidrogen adalah …',ob,`${U(a)} punya atom H terikat pada atom N/O/F yang sangat elektronegatif. ${w.map(U).join(', ')} tidak punya ikatan H–N/O/F sehingga tidak membentuk ikatan hidrogen sesamanya.`);
    }
    const h3=pickN(HB,3),a=pick(['CH3OCH3','(CH3)2CO','CH3CHO','CH3Cl','CH3CN','(C2H5)2O','CH2O','HCl','CH3F'].filter(x=>x!=='CH3F'));
    const ob=build(U(a),h3.map(U));
    return mk(`Zat murni berikut membentuk ikatan hidrogen antarmolekul, KECUALI …`,ob,`${h3.map(U).join(', ')} memiliki H–O/N/F. ${U(a)} tidak memiliki atom H yang terikat pada N, O, atau F.`);
  }
  const [txt,k]=pick(MIX);
  const OPT=['ikatan hidrogen','ion–dipol','dipol–dipol','dipol terinduksi–London (dispersi)'];
  const ans=k==='hb'?OPT[0]:k==='id'?OPT[1]:k==='dd'?OPT[2]:OPT[3];
  const ob=build(ans,OPT.filter(x=>x!==ans).concat(['gaya kovalen jaringan']));
  const [a,b]=txt.split(/ dalam | dengan /);
  return mk(`Gaya tarik utama antara ${U(a)} dan ${U(b)} dalam campuran atau larutan tersebut adalah …`,ob,
    `${REAS[k]}. Jadi gaya dominan: ${ans}.`);
});

/* ---------- titik didih ---------- */
const BP={CH4:-161.5,C2H6:-88.6,C3H8:-42.1,C4H10:-0.5,C5H12:36.1,C6H14:68.7,C7H16:98.4,Ne:-246,Ar:-185.8,Kr:-153.4,Xe:-108.1,HF:19.5,HCl:-85.1,HBr:-66.8,HI:-35.4,H2O:100,H2S:-60.3,NH3:-33.3,PH3:-87.7,CH3OH:64.7,C2H5OH:78.4,C3H7OH:97.2,C4H9OH:117.7,CH3OCH3:-24.8,CH3CHO:20.2,'(CH3)2CO':56.1,'(C2H5)2O':34.6,CCl4:76.7,CHCl3:61.2,CH2Cl2:39.6,Br2:58.8,Cl2:-34,I2:184.3,F2:-188.1,N2:-195.8,O2:-183,SiH4:-111.9,GeH4:-88.1,SnH4:-52};
const FAMB=[['CH4','C2H6','C3H8','C4H10','C5H12','C6H14','C7H16'],['Ne','Ar','Kr','Xe'],['F2','Cl2','Br2','I2'],['CH3OH','C2H5OH','C3H7OH','C4H9OH'],['HCl','HBr','HI'],['SiH4','GeH4','SnH4'],['H2O','H2S','NH3','HF','PH3']];
const bpl=k=>`${U(k)} (${fn(BP[k],1)} °C)`;
G.reg(11,'bp',['e','m','h'],lv=>{
  if(lv==='e'){
    for(let k=0;k<100;k++){
      const fam=pick(FAMB.slice(0,4)),s=pickN(fam,Math.min(4,fam.length)),t=s.slice().sort((a,b)=>BP[b]-BP[a]);
      if(s.length<4)continue;
      const hi=ri(0,1)===1,ans=hi?t[0]:t[t.length-1];
      const ob=build(U(ans),s.filter(x=>x!==ans).map(U).concat(fam.filter(x=>s.indexOf(x)<0).map(U)));
      const why=fam===FAMB[3]?'Alkohol: makin panjang rantai C, gaya London makin kuat (ikatan H sama-sama ada).':'Zat sejenis nonpolar: makin besar massa molar/jumlah elektron, makin kuat gaya London, makin tinggi titik didih.';
      return mk(`Titik didih ${hi?'TERTINGGI':'TERENDAH'} di antara ${shuffle(s).map(U).join(', ')} dimiliki oleh …`,ob,`${why} Data: ${t.map(bpl).join(', ')}. Jawab: ${U(ans)}.`);
    }
    throw new Error('retry');
  }
  const keys=Object.keys(BP);
  for(let k=0;k<400;k++){
    const s=pickN(keys,4),t=s.slice().sort((a,b)=>BP[a]-BP[b]);
    const gap=lv==='h'?12:20;let ok=true;for(let i=0;i<3;i++)if(BP[t[i+1]]-BP[t[i]]<gap)ok=false;
    if(!ok)continue;
    const why='Faktor penentu: ikatan hidrogen (O–H, N–H, F–H) > dipol–dipol > London; untuk gaya sejenis, molekul yang lebih besar memiliki London lebih kuat.';
    if(lv==='h'){
      const ob=orderOpts(t.map(U));
      return mk(`Urutan titik didih NAIK untuk ${shuffle(s).map(U).join(', ')} adalah …`,ob,`${why} Data: ${t.map(bpl).join(' < ')}.`);
    }
    const hi=ri(0,1)===1,ans=hi?t[3]:t[0];
    const ob=build(U(ans),s.filter(x=>x!==ans).map(U));
    return mk(`Zat dengan titik didih ${hi?'TERTINGGI':'TERENDAH'} di antara ${shuffle(s).map(U).join(', ')} adalah …`,ob,`${why} Data: ${t.map(bpl).join(', ')}. Jawab: ${U(ans)}.`);
  }
  throw new Error('retry');
});

/* ---------- tegangan permukaan, viskositas, tekanan uap ---------- */
const ST={Hg:486,H2O:72.8,C3H5OH3:63.4,'C2H4(OH)2':47.7,C6H6:28.9,C2H5OH:22.3,C6H14:18.4,'(C2H5)2O':17,CH3OH:22.5,CCl4:27,'(CH3)2CO':23.7};
const VI={C3H5OH3:1412,'C2H4(OH)2':16.1,H2O:1,C2H5OH:1.2,'(CH3)2CO':0.32,'(C2H5)2O':0.23,C6H6:0.65,C6H14:0.31,CCl4:0.97,Hg:1.55,CH3OH:0.59};
const VP={'(C2H5)2O':536,C5H12:512,'(CH3)2CO':231,CHCl3:195,CH3OH:127,C6H6:95,C2H5OH:59,C6H14:151,H2O:23.8,C7H16:46,'C2H4(OH)2':0.1,C6H5CH3:28};
const NAME={C3H5OH3:'C3H5(OH)3'};
const lab=k=>U(NAME[k]||k);
const PROP={
  st:{d:ST,t:'tegangan permukaan',unit:'mN/m',why:'Tegangan permukaan makin besar bila gaya antarmolekul (ikatan hidrogen, ikatan logam) makin kuat.',hi:'tertinggi'},
  vi:{d:VI,t:'viskositas',unit:'mPa·s',why:'Viskositas makin besar bila gaya antarmolekul makin kuat dan molekul dapat saling "mengait" (mis. banyak gugus –OH).',hi:'tertinggi'},
  vp:{d:VP,t:'tekanan uap (pada 25 °C)',unit:'mmHg',why:'Tekanan uap makin besar bila gaya antarmolekul makin lemah (mudah menguap).',hi:'tertinggi'}
};
G.reg(11,'liq',['e','m','h'],lv=>{
  const pk=pick(Object.keys(PROP)),P=PROP[pk],keys=Object.keys(P.d);
  const ratio=lv==='e'?2:lv==='m'?1.5:1.25;
  for(let k=0;k<400;k++){
    const s=pickN(keys,4),t=s.slice().sort((a,b)=>P.d[a]-P.d[b]);
    let ok=true;for(let i=0;i<3;i++)if(P.d[t[i+1]]<P.d[t[i]]*ratio)ok=false;
    if(!ok)continue;
    const dat=t.map(x=>`${lab(x)} (${String(P.d[x]).replace('.',',')} ${P.unit})`);
    if(lv==='h'){
      const ob=orderOpts(t.map(lab));
      return mk(`Urutan ${P.t} NAIK untuk ${shuffle(s).map(lab).join(', ')} adalah …`,ob,`${P.why} Data: ${dat.join(' < ')}.`);
    }
    const hi=ri(0,1)===1,ans=hi?t[3]:t[0];
    const q=pk==='vp'&&!hi?`Cairan yang paling LAMBAT menguap (tekanan uap terendah) pada 25 °C di antara ${shuffle(s).map(lab).join(', ')} adalah …`:pk==='vp'&&hi?`Cairan yang paling CEPAT menguap (tekanan uap tertinggi) pada 25 °C di antara ${shuffle(s).map(lab).join(', ')} adalah …`:`Cairan dengan ${P.t} ${hi?'TERTINGGI':'TERENDAH'} di antara ${shuffle(s).map(lab).join(', ')} adalah …`;
    const ob=build(lab(ans),s.filter(x=>x!==ans).map(lab));
    return mk(q,ob,`${P.why} Data: ${dat.join(' < ')}. Jawab: ${lab(ans)}.`);
  }
  throw new Error('retry');
});

/* ---------- Clausius–Clapeyron ---------- */
const R=8.314;
const SUBS=[['etanol','C2H5OH',38.6,78.4],['dietil eter','(C2H5)2O',26.0,34.6],['aseton','(CH3)2CO',29.1,56.1],['benzena','C6H6',30.8,80.1],['air','H2O',40.7,100],['metanol','CH3OH',35.3,64.7],['karbon tetraklorida','CCl4',30.0,76.7],['kloroform','CHCl3',29.4,61.2],['heksana','C6H14',28.9,68.7],['pentana','C5H12',25.8,36.1],['toluena','C6H5CH3',33.2,110.6],['karbon disulfida','CS2',26.8,46.2]];
const pf=x=>x>=100?fn(x,0):x>=10?fn(x,1):fn(x,2);
const K=c=>c+273.15;
const pAt=(dH,Tb,T)=>760*Math.exp(-(dH*1000/R)*(1/K(T)-1/K(Tb)));
G.reg(11,'cc',['e','m','h'],lv=>{
  const [nm,f,dH,Tb]=pick(SUBS);
  if(lv==='e'){
    const T2=Tb-ri(2,6)*5;if(T2<10)throw new Error('retry');
    const P2=pAt(dH,Tb,T2);
    const x=(dH*1000/R)*(1/K(T2)-1/K(Tb));
    const ob=numOpts(P2,v=>pf(v)+' mmHg',[760*Math.exp(x),760*Math.exp(-(dH*1000/R)*(1/T2-1/Tb)),P2*2,P2/2]);
    return mk(`Titik didih normal ${nm} (${U(f)}) = ${fn(Tb,1)} °C dan ΔH_penguapan = ${fn(dH,1)} kJ/mol. Tekanan uap ${nm} pada ${T2} °C adalah ≈ … (R = 8,314 J/mol K)`,ob,
      `Pada titik didih normal P = 760 mmHg. ln(P₂/P₁) = −(ΔH/R)(1/T₂ − 1/T₁) dengan T₁ = ${fn(K(Tb),2)} K, T₂ = ${fn(K(T2),2)} K → ln(P₂/760) = ${fn(-x,3)} → P₂ ≈ ${pf(P2)} mmHg. (Suhu harus dalam kelvin.)`);
  }
  if(lv==='m'){
    const T1=Tb-ri(3,6)*5,T2=Tb;if(T1<5)throw new Error('retry');
    const P1=Math.round(pAt(dH,Tb,T1)),P2=760;
    const dh=R*Math.log(P2/P1)/(1/K(T1)-1/K(T2))/1000;
    const ob=numOpts(dh,v=>fn(v,1)+' kJ/mol',[dh*1000,dh/2.303,dh*2.303,R*Math.log(P2/P1)/(1/T1-1/T2)/1000,dh*0.7]);
    return mk(`Tekanan uap ${nm} (${U(f)}) adalah ${P1} mmHg pada ${T1} °C dan 760 mmHg pada ${T2} °C. ΔH_penguapan ${nm} ≈ … (R = 8,314 J/mol K)`,ob,
      `ΔH = R·ln(P₂/P₁) / (1/T₁ − 1/T₂) = 8,314 × ln(760/${P1}) / (1/${fn(K(T1),2)} − 1/${fn(K(T2),2)}) = ${fn(dh*1000,0)} J/mol ≈ ${fn(dh,1)} kJ/mol.`);
  }
  const T1=Tb-ri(3,6)*5;if(T1<5)throw new Error('retry');
  const P1=Math.round(pAt(dH,Tb,T1));
  const invTb=1/K(T1)-R*Math.log(760/P1)/(dH*1000),Tbc=1/invTb-273.15;
  const bad1=1/(1/K(T1)+R*Math.log(760/P1)/(dH*1000))-273.15;
  const ob=numOpts(Tbc,v=>fn(v,0)+' °C',[bad1,Tbc+273.15,T1,(Tbc+T1)/2,Tbc+15,Tbc-15]);
  return mk(`Tekanan uap ${nm} (${U(f)}) adalah ${P1} mmHg pada ${T1} °C dan ΔH_penguapan = ${fn(dH,1)} kJ/mol. Titik didih normal ${nm} (tekanan uap = 760 mmHg) adalah ≈ … (R = 8,314 J/mol K)`,ob,
    `1/T₂ = 1/T₁ − (R/ΔH)·ln(P₂/P₁) = 1/${fn(K(T1),2)} − (8,314/${fn(dH*1000,0)})·ln(760/${P1}) = ${(invTb).toExponential(4).replace('.',',')} K⁻¹ → T₂ = ${fn(Tbc+273.15,1)} K ≈ ${fn(Tbc,0)} °C.`);
});

/* ---------- aturan fasa & diagram fasa ---------- */
const SCEN=[
 ['es dan air cair berkesetimbangan (H₂O murni)',1,2],['air cair dan uap air berkesetimbangan (H₂O murni)',1,2],['es, air cair, dan uap air bersama-sama pada titik tripel (H₂O murni)',1,3],['es kering (CO₂ padat) dan gas CO₂ berkesetimbangan',1,2],['gas N₂ murni dalam satu wadah',1,1],['benzena cair murni di daerah satu-fasa diagram fasa',1,1],['Hg cair dan uap Hg berkesetimbangan',1,2],['padatan I₂ dan cairan I₂ berkesetimbangan',1,2],['CO₂ padat, cair, dan gas pada titik tripel CO₂',1,3],
 ['campuran etanol–air (satu fasa cair homogen) bersama uapnya',2,2],['air dan heksana (dua lapisan cair tak bercampur) bersama uapnya',2,3],['larutan NaCl jenuh bersama kristal NaCl berlebih (tanpa fasa uap)',2,2],['larutan NaCl tak jenuh dalam air (satu fasa)',2,1],['es, larutan NaCl, dan uap air bersama-sama',2,3],['campuran benzena–toluena (satu fasa cair) bersama uapnya',2,2],['campuran gas O₂ dan N₂ (satu fasa gas)',2,1],
 ['larutan air yang mengandung NaCl dan KCl terlarut (satu fasa)',3,1],['larutan NaCl–KCl–air bersama uap air',3,2]
];
G.reg(11,'phase',['e','m'],lv=>{
  const pool=lv==='e'?SCEN.filter(x=>x[1]===1):SCEN;
  const [d,C,P]=pick(pool),F=C-P+2;
  const ob=intOpts(F,null,[C-P+1,C-P,C+P-2,C+P,F+1],0,5);
  return mk(`Berapa derajat kebebasan (F) sistem: ${d}? (Aturan fasa Gibbs)`,ob,`Komponen C = ${C}, fasa P = ${P}. F = C − P + 2 = ${C} − ${P} + 2 = ${F}.`);
});
const PH=[
 ['CO₂',1,-90,'padat','Tekanan 1 atm < tekanan titik tripel CO₂ (5,11 atm) sehingga tidak ada fasa cair; CO₂ menyublim pada −78,5 °C. Pada −90 °C (di bawah itu) → padat.'],
 ['CO₂',1,-60,'gas','Pada 1 atm CO₂ tidak punya fasa cair (P < 5,11 atm). Di atas −78,5 °C → gas.'],
 ['CO₂',1,25,'gas','Pada 1 atm CO₂ berada sebagai gas di atas −78,5 °C.'],
 ['CO₂',10,-70,'padat','Pada 10 atm (> 5,11 atm) garis lebur sekitar −56 °C; −70 °C di bawahnya → padat.'],
 ['CO₂',10,-50,'cair','Pada 10 atm, CO₂ meleleh sekitar −56 °C dan mendidih sekitar −40 °C; −50 °C berada di antaranya → cair.'],
 ['CO₂',10,-20,'gas','Titik didih CO₂ pada 10 atm sekitar −40 °C; −20 °C di atasnya → gas.'],
 ['CO₂',20,-30,'cair','Tekanan uap CO₂ pada −30 °C sekitar 14 atm; tekanan 20 atm lebih tinggi → tetap cair.'],
 ['CO₂',50,10,'cair','Tekanan uap CO₂ pada 10 °C ≈ 44 atm < 50 atm → cair.'],
 ['CO₂',80,40,'fluida superkritis','T = 40 °C > T_kritis (31,1 °C) dan P = 80 atm > P_kritis (73 atm) → fluida superkritis.'],
 ['CO₂',100,60,'fluida superkritis','T > 31,1 °C dan P > 73 atm → fluida superkritis.'],
 ['CO₂',40,40,'gas','T = 40 °C > T_kritis (31,1 °C) tetapi P = 40 atm < P_kritis (73 atm) → gas (tidak dapat dicairkan dengan tekanan ini).'],
 ['H₂O',1,-10,'padat','Titik leleh normal 0 °C; −10 °C di bawahnya → padat (es).'],
 ['H₂O',1,50,'cair','Antara 0 °C dan 100 °C pada 1 atm → cair.'],
 ['H₂O',1,120,'gas','Titik didih normal 100 °C; 120 °C di atasnya → gas (uap).'],
 ['H₂O',0.003,20,'gas','Tekanan 0,003 atm < tekanan titik tripel H₂O (0,006 atm), jadi tak ada cairan; pada 20 °C → gas.'],
 ['H₂O',0.003,-20,'padat','Di bawah tekanan titik tripel (0,006 atm), padatan menyublim menjadi gas; pada −20 °C → padat.'],
 ['H₂O',10,120,'cair','Pada 10 atm air mendidih sekitar 180 °C; 120 °C di bawahnya → cair.'],
 ['H₂O',10,200,'gas','Pada 10 atm titik didih ≈ 180 °C; 200 °C di atasnya → gas.'],
 ['H₂O',100,300,'cair','Pada 100 atm titik didih air ≈ 311 °C; 300 °C di bawahnya → cair.'],
 ['H₂O',250,400,'fluida superkritis','T = 400 °C > T_kritis (374 °C) dan P = 250 atm > P_kritis (218 atm) → fluida superkritis.']
];
const TP=[['CO2',5.11],['As',36],['C (grafit)',100],['UF6',1.5],['H2O',0.006],['C6H6',0.036],['Ar',0.68],['CH4',0.11],['I2',0.12],['NH3',0.06],['SO2',0.017],['Kr',0.72]];
G.reg(11,'diagram',['e','m','h'],lv=>{
  if(lv!=='h'||ri(0,1)){
    const pool=PH.filter(x=>lv==='e'?x[3]!=='fluida superkritis'&&x[1]===1||x[3]==='cair':true);
    const [sub,P,T,ans,why]=pick(pool.length?pool:PH);
    const ob=build(ans,['padat','cair','gas','fluida superkritis'].filter(x=>x!==ans));
    return mk(`Menurut diagram fasa ${sub} (titik tripel ${sub==='CO₂'?'−56,6 °C; 5,11 atm; titik kritis 31,1 °C; 73 atm':'0,01 °C; 0,006 atm; titik kritis 374 °C; 218 atm'}), pada tekanan ${fn(P,P<0.01?3:P<1?3:0)} atm dan ${T<0?MINUS+(-T):T} °C ${sub} berada dalam fasa …`,ob,why);
  }
  const A=pick(TP.filter(x=>x[1]>1)),Bs=pickN(TP.filter(x=>x[1]<1),3);
  const ob=build(U(A[0]),Bs.map(x=>U(x[0])));
  return mk('Pada tekanan 1 atm, zat berikut yang menyublim (padat → gas tanpa melalui fasa cair) saat dipanaskan adalah …',ob,
    `Zat menyublim pada 1 atm bila tekanan titik tripelnya > 1 atm. ${U(A[0])}: P_tripel ≈ ${fn(A[1],A[1]<10?2:0)} atm (> 1 atm) → menyublim. ${Bs.map(x=>U(x[0])+' ('+fn(x[1],3)+' atm)').join(', ')} punya P_tripel < 1 atm sehingga meleleh dulu.`);
});
})();
