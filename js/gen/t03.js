/* Topik 3 — Reaksi dalam air */
(function(){
'use strict';
const G=window.GEN,H=G.H,B=G.B,{ri,pick,pickN,shuffle,U,fn,fs,sci,build,numOpts,intOpts,mk,MINUS}=H;
const M=B.mass,mm=(x,d)=>fn(x,d==null?3:d);
const r2=(x,d)=>Math.round(x*Math.pow(10,d))/Math.pow(10,d);
/* 1. molaritas & pengenceran */
const SALT=['NaCl','NaOH','KOH','HCl','H2SO4','CaCl2','Na2CO3','KMnO4','NaNO3','C6H12O6','HNO3','AgNO3','CuSO4'];
G.reg(3,'molar',['e','m'],lv=>{
  const f=pick(SALT),m=M(f);
  if(lv==='e'){
    const g=ri(2,40)*(ri(0,1)?1:0.5),V=pick([100,250,500,1000]),Mo=g/m/(V/1000);
    const ob=numOpts(Mo,v=>fn(v,3)+' M',[Mo/10,Mo*10,Mo*2,Mo/2,Mo*1.5]);
    return mk(`Sebanyak ${fn(g,1)} g ${U(f)} dilarutkan dalam air hingga volume ${V} mL. Molaritas larutan adalah … (M ${U(f)} = ${fn(m,2)} g/mol)`,ob,`n = ${fn(g,1)}/${fn(m,2)} = ${fn(g/m,4)} mol; V = ${V} mL = ${fn(V/1000,3)} L; M = n/V = ${fn(Mo,3)} M.`);
  }
  const M1=pick([2,3,4,5,6,8,10,12]),V2=pick([250,500,1000]),M2=pick([0.1,0.2,0.5,1.0]),V1=M2*V2/M1;
  const ob=numOpts(V1,v=>fn(v,1)+' mL',[M1*V2/M2,M2*V2*M1,V2-V1,V2*M1/(M1-M2)/1,V2/M1*0+M1/M2]);
  return mk(`Larutan ${U(f)} pekat ${fn(M1,1)} M akan diencerkan menjadi ${V2} mL larutan ${fn(M2,1)} M. Volume larutan pekat yang harus dipipet adalah …`,ob,`Pengenceran: M₁V₁ = M₂V₂ → V₁ = ${fn(M2,1)} × ${V2}/${fn(M1,1)} = ${fn(V1,1)} mL.`);
});
/* 2. konsentrasi ion */
const IONS=[['NaCl',{Na:1,Cl:1}],['CaCl2',{Ca:1,Cl:2}],['Al2(SO4)3',{Al:2,SO4:3}],['Na3PO4',{Na:3,PO4:1}],['K2CrO4',{K:2,CrO4:1}],['(NH4)2SO4',{NH4:2,SO4:1}],['Mg(NO3)2',{Mg:1,NO3:2}],['FeCl3',{Fe:1,Cl:3}],['Ba(OH)2',{Ba:1,OH:2}]];
const ichg={Na:'+',Ca:'2+',Al:'3+',K:'+',NH4:'+',Mg:'2+',Fe:'3+',Ba:'2+',Cl:'-',SO4:'2-',PO4:'3-',CrO4:'2-',NO3:'-',OH:'-'};
const ion=n=>U(n+'^'+ichg[n]);
G.reg(3,'ion',['m'],()=>{
  if(ri(0,1)){
    const [f,io]=pick(IONS),Mo=pick([0.05,0.1,0.2,0.25,0.5]),ks=Object.keys(io),t=pick(ks),v=Mo*io[t];
    const ob=numOpts(v,v2=>fn(v2,3)+' M',[Mo,Mo*Object.values(io).reduce((a,b)=>a+b,0),Mo/io[t],Mo*(io[ks[0]]+io[ks[1]]*0)*0+Mo*2,Mo*io[t]*2]);
    return mk(`Konsentrasi ion ${ion(t)} dalam larutan ${U(f)} ${fn(Mo,2)} M (terdisosiasi sempurna) adalah …`,ob,`${U(f)} → ${ks.map(k=>io[k]+' '+ion(k)).join(' + ')}. [${ion(t)}] = ${io[t]} × ${fn(Mo,2)} = ${fn(v,3)} M.`);
  }
  const V1=pick([50,100,150,200]),V2=pick([50,100,200,250]),M1=pick([0.1,0.2,0.5]),M2=pick([0.1,0.2,0.3]);
  const a=pick(['NaCl','KCl']),b=pick(['CaCl2','MgCl2','FeCl3']),kb=b==='FeCl3'?3:2;
  const n=M1*V1+kb*M2*V2,Vt=V1+V2,c=n/Vt;
  const ob=numOpts(c,v=>fn(v,3)+' M',[(M1+M2)/2,(M1+M2*kb)/2,n/V1,(M1*V1+M2*V2)/Vt,M1+kb*M2]);
  return mk(`Sebanyak ${V1} mL larutan ${a} ${fn(M1,2)} M dicampur dengan ${V2} mL larutan ${b} ${fn(M2,2)} M. Konsentrasi ion Cl⁻ dalam campuran (volume dianggap aditif) adalah …`,ob,
    `mmol Cl⁻ = ${V1}×${fn(M1,2)} + ${V2}×${fn(M2,2)}×${kb} = ${fn(n,1)} mmol; volume total = ${Vt} mL → [Cl⁻] = ${fn(c,3)} M.`);
});
/* 3. aturan kelarutan: endapan apa? */
const PP=[['AgNO3','NaCl','AgCl'],['BaCl2','Na2SO4','BaSO4'],['Pb(NO3)2','KI','PbI2'],['CaCl2','Na2CO3','CaCO3'],['FeCl3','NaOH','Fe(OH)3'],['CuSO4','Na2S','CuS'],['MgCl2','K3PO4','Mg3(PO4)2'],['ZnCl2','NaOH','Zn(OH)2'],['AgNO3','K2CrO4','Ag2CrO4'],['Pb(NO3)2','Na2SO4','PbSO4'],['Al(NO3)3','NaOH','Al(OH)3'],['Ba(NO3)2','Na2CO3','BaCO3'],['NaNO3','KCl',null],['Na2SO4','KNO3',null],['NH4Cl','NaNO3',null],['KBr','NaNO3',null],['CaCl2','KNO3',null]];
G.reg(3,'ppt',['e','m'],lv=>{
  const [a,b,p]=pick(PP);
  const all=[...new Set(PP.map(x=>x[2]).filter(Boolean))];
  if(p){
    const ob=build(U(p),shuffle(all.filter(x=>x!==p)).slice(0,3).map(U).concat([U('NaCl')]));
    return mk(`Larutan ${U(a)} dicampur dengan larutan ${U(b)}. Endapan yang terbentuk adalah …`,ob,`Tukar pasangan ion dan cek aturan kelarutan: hasil tukar yang tidak larut dalam air adalah ${U(p)} (endapan); pasangan lainnya larut (garam Na⁺/K⁺/NH₄⁺/NO₃⁻ umumnya larut).`);
  }
  const A=['tidak terbentuk endapan','terbentuk endapan AgCl','terbentuk endapan sulfat','terbentuk endapan hidroksida'];
  const ob=build(A[0],A.slice(1));
  return mk(`Larutan ${U(a)} dicampur dengan larutan ${U(b)}. Pernyataan yang benar adalah …`,ob,`Kedua kemungkinan produk tukar-pasangan (kation dari satu garam dengan anion dari garam lain) adalah garam Na⁺/K⁺/NH₄⁺/NO₃⁻ atau halida yang larut, sehingga semua ion tetap dalam larutan (ion spektator): tidak ada endapan.`);
});
/* 4. massa endapan dari dua larutan */
const PR=[['BaCl2','Na2SO4','BaSO4',1],['AgNO3','NaCl','AgCl',1],['Pb(NO3)2','KI','PbI2',2],['CaCl2','Na2CO3','CaCO3',1],['Ba(NO3)2','Na2SO4','BaSO4',1],['Pb(NO3)2','Na2SO4','PbSO4',1],['CaCl2','Na3PO4','Ca3(PO4)2',2/3]];
G.reg(3,'pptmass',['h'],()=>{
  const [a,b,p,rb]=pick(PR),V1=pick([25,50,75,100]),V2=pick([25,50,100,150]),M1=pick([0.1,0.2,0.25,0.5]),M2=pick([0.1,0.2,0.3,0.5]);
  /* rb = mol anion-garam per mol kation-garam; untuk fosfat: 3 CaCl2 + 2 Na3PO4 */
  const nA=M1*V1/1000,nB=M2*V2/1000,pa=p==='Ca3(PO4)2'?nA/3:nA,pb=p==='Ca3(PO4)2'?nB/2:rb===2?nB/2:nB;
  const pa2=p==='Pb(NO3)2'?nA:pa;
  let ex;
  if(p==='PbI2')ex=Math.min(nA,nB/2);else if(p==='Ca3(PO4)2')ex=Math.min(nA/3,nB/2);else ex=Math.min(nA,nB);
  if(Math.abs((p==='PbI2'?nA/(nB/2):p==='Ca3(PO4)2'?(nA/3)/(nB/2):nA/nB)-1)<0.15)throw new Error('r');
  const mp=ex*M(p);
  const alt=[(nA)*M(p),nB*M(p),(nA+nB)/2*M(p),Math.max(nA,nB)*M(p),(p==='PbI2'?Math.min(nA,nB):Math.min(nA,nB)/2)*M(p)].filter(v=>Math.abs(v-mp)>0.03*mp);
  const ob=numOpts(mp,v=>fn(v,3)+' g',alt);
  const eq=p==='PbI2'?'Pb(NO₃)₂ + 2KI → PbI₂ + 2KNO₃':p==='Ca3(PO4)2'?'3CaCl₂ + 2Na₃PO₄ → Ca₃(PO₄)₂ + 6NaCl':p==='BaSO4'?`${U(a)} + ${U(b)} → BaSO₄ + garam terlarut`:`${U(a)} + ${U(b)} → ${U(p)} + garam terlarut`;
  return mk(`Sebanyak ${V1} mL larutan ${U(a)} ${fn(M1,2)} M dicampur dengan ${V2} mL larutan ${U(b)} ${fn(M2,2)} M sehingga terbentuk endapan ${U(p)} (${eq}). Massa endapan maksimum yang diperoleh adalah … (M ${U(p)} = ${fn(M(p),2)} g/mol)`,ob,
    `mmol ${U(a)} = ${fn(M1*V1,1)}; mmol ${U(b)} = ${fn(M2*V2,1)}. Dengan stoikiometri persamaan, pereaksi pembatas menentukan mol endapan = ${fn(ex*1000,2)} mmol. Massa = ${fn(ex,5)} mol × ${fn(M(p),2)} = ${fn(mp,3)} g.`);
});
/* 5. titrasi asam-basa */
const AC=[['HCl',1],['HNO3',1],['H2SO4',2],['CH3COOH',1],['H3PO4',3]],BS=[['NaOH',1],['KOH',1],['Ba(OH)2',2]];
G.reg(3,'titr',['m','h'],lv=>{
  const [a,na]=lv==='m'?pick(AC.slice(0,2).concat([AC[3]])):pick(AC),[b,nb]=lv==='m'?BS[0]:pick(BS);
  const Va=pick([10,20,25]),Mb=pick([0.05,0.1,0.15,0.2]),Ma=pick([0.05,0.08,0.1,0.12,0.15,0.2]),Vb=r2(Ma*Va*na/(Mb*nb)*1,1);
  const Ma2=Mb*Vb*nb/(Va*na);
  const ob=numOpts(Ma2,v=>fn(v,4)+' M',[Mb*Vb/Va,Mb*Vb*nb/Va,Mb*Vb/(Va*na),Mb*Vb*nb*na/Va,Mb*Vb*2/(Va)]);
  return mk(`Sebanyak ${Va} mL larutan ${U(a)} dititrasi dengan larutan ${U(b)} ${fn(Mb,2)} M dan diperlukan ${fn(Vb,1)} mL ${U(b)} hingga titik ekuivalen (${na===3?'seluruh H⁺ ternetralkan, ':''}${U(a)} melepas ${na} H⁺ dan ${U(b)} melepas ${nb} OH⁻ per satuan rumus). Molaritas ${U(a)} adalah …`,ob,
    `Pada titik ekuivalen mol H⁺ = mol OH⁻: ${na}·M_a·${Va} = ${nb}·${fn(Mb,2)}·${fn(Vb,1)} → M_a = ${fn(Ma2,4)} M.`);
});
/* 6. HOTS: titrasi balik antasida */
G.reg(3,'backtitr',['x'],()=>{
  const Mh=pick([0.2,0.25,0.3]),Vh=pick([40,50]),Vna=r2(ri(60,150)/10,1),exs=0.1*Vna,tot=Mh*Vh,cons=tot-exs;
  if(cons<4)throw new Error('r');
  const mc=cons/2/1000*M('CaCO3'),T=r2(mc/pick([0.7,0.75,0.8,0.85,0.9]),3),p=mc/T*100;
  const ob=numOpts(p,v=>fn(v,1)+'%',[cons*M('CaCO3')/1000/T*100,tot/2/1000*M('CaCO3')/T*100,exs/2/1000*M('CaCO3')/T*100,cons/1000*M('CaCO3')/T*100]);
  return mk(`Sebuah tablet antasida bermassa ${fn(T,3)} g (mengandung CaCO₃ sebagai satu-satunya komponen basa) dilarutkan dalam ${Vh} mL HCl ${fn(Mh,2)} M berlebih. Kelebihan HCl dititrasi dengan NaOH 0,100 M dan memerlukan ${fn(Vna,1)} mL. Persentase massa CaCO₃ dalam tablet adalah … (M CaCO₃ = ${fn(M('CaCO3'),2)} g/mol)`,ob,
    `mmol HCl awal = ${Vh}×${fn(Mh,2)} = ${fn(tot,1)}; sisa (titrasi balik) = ${fn(Vna,1)}×0,100 = ${fn(exs,2)} mmol; HCl yang bereaksi = ${fn(cons,2)} mmol. CaCO₃ + 2HCl → … sehingga mmol CaCO₃ = ${fn(cons/2,3)} → massa ${fn(mc,4)} g → ${fn(p,1)}%.`);
});
/* 7. HOTS: ion tersisa setelah pengendapan */
G.reg(3,'remain',['x'],()=>{
  const V1=pick([50,100,150]),V2=pick([50,100,200]),M1=pick([0.1,0.2,0.3]),M2=pick([0.1,0.2,0.3]);
  if(Math.abs(M1*V1-M2*V2)<5)throw new Error('r');
  const nB=M1*V1,nS=M2*V2,Vt=V1+V2,exB=nB>nS,rem=Math.abs(nB-nS)/Vt;
  const t=exB?'Ba²⁺':'SO₄²⁻',w=[Math.abs(nB-nS)/V1,Math.abs(nB-nS)/V2,(nB+nS)/Vt,Math.min(nB,nS)/Vt,Math.abs(M1-M2)];
  const ob=numOpts(rem,v=>fn(v,3)+' M',w);
  return mk(`Sebanyak ${V1} mL larutan BaCl₂ ${fn(M1,2)} M dicampur dengan ${V2} mL larutan Na₂SO₄ ${fn(M2,2)} M. Setelah reaksi pengendapan BaSO₄ selesai (anggap endapan tidak larut sama sekali), konsentrasi ion ${t} yang tersisa dalam larutan adalah …`,ob,
    `Ba²⁺ + SO₄²⁻ → BaSO₄ (1 : 1). mmol Ba²⁺ = ${fn(nB,1)}; mmol SO₄²⁻ = ${fn(nS,1)}. Selisih = ${fn(Math.abs(nB-nS),1)} mmol ${t} tersisa dalam volume total ${Vt} mL → ${fn(rem,3)} M.`);
});
})();
