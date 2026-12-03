/* Generator HOTS (level 'x') — soal multi-langkah, analisis, dan penalaran konsep, topik 7–12 */
(function(){
'use strict';
const G=window.GEN,H=G.H,{ri,pick,pickN,shuffle,U,fn,fs,build,numOpts,intOpts,mk,MINUS}=H;
const NA=6.022e23,deg=x=>x*Math.PI/180;
const X=['x'];

/* ===== TOPIK 7 ===== */
/* 1. Efek fotolistrik: Φ tidak diketahui, harus dicari dulu dari data pertama */
G.reg(7,'hots_photo',X,()=>{
  const l1=pick([200,220,240,250,275]),l2=pick([100,125,150,160]);
  const E1=1240/l1,E2=1240/l2,phi=pick([2.28,2.90,3.66,4.08,4.33,4.65,5.10]);
  if(phi>E1-0.5)throw new Error('retry');
  const K1=Math.round((E1-phi)*100)/100,Ph=E1-K1,K2=E2-Ph;
  const ob=numOpts(K2,v=>fn(v,2)+' eV',[E2-K1,K1*E2/E1,K1*l1/l2,K1*2,E2,K1+E2]);
  return mk(`Cahaya ${l1} nm menyinari logam X dan melepaskan fotoelektron dengan energi kinetik maksimum ${fn(K1,2)} eV. Jika logam yang sama disinari cahaya ${l2} nm, energi kinetik maksimum fotoelektronnya menjadi … (hc = 1240 eV·nm)`,ob,
    `Fungsi kerja belum diketahui, cari dulu: E₁ = 1240/${l1} = ${fn(E1,2)} eV → Φ = E₁ − K₁ = ${fn(E1,2)} − ${fn(K1,2)} = ${fn(Ph,2)} eV. Lalu E₂ = 1240/${l2} = ${fn(E2,2)} eV → K₂ = E₂ − Φ = ${fn(K2,2)} eV. (Energi kinetik TIDAK berbanding lurus dengan 1/λ.)`);
});
/* 2. Ion mirip-hidrogen: transisi yang setara */
G.reg(7,'hots_bohr',X,()=>{
  const [sy,Z]=pick([['He^+',2],['Li^2+',3],['Be^3+',4]]);
  const a=ri(3,5),b=ri(1,a-2);
  const ct=`n = ${Z*a} → n = ${Z*b}`;
  const ob=build(ct,[`n = ${a} → n = ${b}`,`n = ${Z*Z*a} → n = ${Z*Z*b}`,`n = ${a+Z} → n = ${b+Z}`,`n = ${Z*a} → n = ${b}`,`n = ${a} → n = ${Z*b}`]);
  return mk(`Atom hidrogen memancarkan foton pada transisi n = ${a} → n = ${b}. Transisi ion ${U(sy)} (mirip-hidrogen) yang memancarkan foton dengan energi SAMA adalah …`,ob,
    `E = 13,6·Z²(1/n_f² − 1/n_i²) eV. Untuk ${U(sy)}, Z = ${Z} sehingga faktor Z² = ${Z*Z} harus dihapus oleh n yang naik ${Z}×: dengan n = ${Z}a dan ${Z}b, Z²/(${Z}b)² − Z²/(${Z}a)² = 1/b² − 1/a². Jadi transisi ${ct}.`);
});
/* 3. Energi ionisasi berurutan → golongan / rumus */
const IEL=[['Li',1,[520,7298,11815]],['Na',1,[496,4562,6912]],['K',1,[419,3052,4420]],['Be',2,[900,1757,14849,21007]],['Mg',2,[738,1451,7733,10543]],['Ca',2,[590,1145,4912,6491]],['B',3,[801,2427,3660,25026]],['Al',3,[578,1817,2745,11577,14842]],['Si',4,[786,1577,3232,4356,16091]],['P',5,[1012,1907,2914,4964,6274,21267]]];
G.reg(7,'hots_iesucc',X,()=>{
  const [el,v,arr]=pick(IEL),show=arr.slice(0,Math.min(arr.length,v+2));
  let jm=0,ji=0;for(let i=0;i<show.length-1;i++){const r=show[i+1]/show[i];if(r>jm){jm=r;ji=i+1}}
  if(ji!==v)throw new Error('retry');
  const gol=['IA','IIA','IIIA (13)','IVA (14)','VA (15)'],gi=v-1;
  if(ri(0,1)){
    const f=n=>'XCl'+(n>1?U(String(n)):'');
    const ob=build(f(v),[1,2,3,4,5].filter(n=>n!==v).map(f));
    return mk(`Energi ionisasi berurutan (kJ/mol) suatu unsur utama X adalah: ${show.join('; ')}. Rumus klorida X yang paling mungkin adalah …`,ob,
      `Lonjakan terbesar terjadi setelah elektron ke-${v} (${show[v-1]} → ${show[v]}, ×${fn(jm,1)}): elektron ke-${v+1} berasal dari kulit dalam. Jadi X punya ${v} elektron valensi, membentuk X${v>1?U('^'+v+'+'):'⁺'} sehingga kloridanya ${f(v)}.`);
  }
  const ob=build('golongan '+gol[gi],gol.filter((x,i)=>i!==gi).map(x=>'golongan '+x));
  return mk(`Energi ionisasi berurutan (kJ/mol) suatu unsur utama X adalah: ${show.join('; ')}. Unsur X terletak pada …`,ob,
    `Lonjakan besar antara IE${v} (${show[v-1]}) dan IE${v+1} (${show[v]}) menandakan elektron ke-${v+1} diambil dari kulit dalam → ${v} elektron valensi → golongan ${gol[gi]}.`);
});

/* ===== TOPIK 8 ===== */
/* 4. Mengapa NaCl₂ tidak terbentuk: siklus Born–Haber hipotetis */
const HM={Na:[108,496,4562],K:[89,419,3052],Rb:[81,403,2633]};
G.reg(8,'hots_bornhyp',X,()=>{
  const m=pick(Object.keys(HM)),[sub,i1,i2]=HM[m],U0=-pick([2400,2425,2450,2475,2500,2525,2550,2575,2600]);
  const dH=sub+i1+i2+244+2*(-349)+U0;
  const ob=numOpts(dH,v=>fs(v)+' kJ/mol',[dH-i2,dH+2*349-349,sub+i1+i2+122-349+U0,dH+4*349,-dH,sub+i1+244-698+U0,dH-244+122]);
  return mk(`Data (kJ/mol): ΔH sublimasi ${m} = ${sub}; IE₁ ${m} = ${i1}; IE₂ ${m} = ${i2}; energi ikat Cl₂ = 244; afinitas elektron Cl = ${MINUS}349; energi kisi ${m}Cl₂ hipotetis = ${fn(U0,0)}. ΔH pembentukan ${m}Cl₂ dari unsur-unsurnya adalah …`,ob,
    `Jumlahkan semua tahap: sublimasi ${sub} + IE₁ ${i1} + IE₂ ${i2} + ikat Cl₂ 244 + 2×EA (2×${MINUS}349) + kisi (${fn(U0,0)}) = ${fs(dH)} kJ/mol. Sangat endotermik karena IE₂ ${m} (elektron kulit dalam) terlalu besar → ${m}Cl₂ tidak terbentuk; yang stabil ${m}Cl.`);
});
/* 5. Struktur Lewis dengan muatan formal pusat nol (oksoanion) */
const OXA=[['SO4^2-',6,4,0],['PO4^3-',5,4,0],['ClO4^-',7,4,0],['SiO4^4-',4,4,0],['SO3^2-',6,3,1],['ClO3^-',7,3,1],['BrO3^-',7,3,1],['IO4^-',7,4,0],['ClO2^-',7,2,2]];
G.reg(8,'hots_formalox',X,()=>{
  const [sp,v,n,L]=pick(OXA),d=v-2*L-n,s=n-d;
  if(d<0||s<0)throw new Error('retry');
  const f=(a,b)=>`${a} ikatan rangkap X=O dan ${b} atom O bermuatan formal ${MINUS}1`;
  const ob=build(f(d,s),[[s,d],[d+1,s-1],[d-1,s+1],[n,0],[0,n],[d+2,s-2],[d-2,s+2]].filter(p=>p[0]>=0&&p[1]>=0&&p[0]+p[1]===n).map(p=>f(p[0],p[1])));
  return mk(`Pada struktur Lewis ${U(sp)} yang meminimalkan muatan formal (atom pusat diberi muatan formal nol, boleh melebihi oktet), terdapat …`,ob,
    `Muatan formal pusat = elektron valensi − elektron bebas − jumlah ikatan = ${v} − ${2*L} − (${n} + d) = 0 → d = ${d} ikatan rangkap. Sisanya ${n} − ${d} = ${s} atom O berikatan tunggal, masing-masing bermuatan formal ${MINUS}1 (jumlahnya sama dengan muatan ion).`);
});

/* ===== TOPIK 9 ===== */
const ADD=[['NH3','H^+','NH4^+','trigonal piramida','tetrahedral'],['H2O','H^+','H3O^+','bengkok','trigonal piramida'],['BF3','F^-','BF4^-','trigonal planar','tetrahedral'],['SF4','F^-','SF5^-','jungkat-jungkit','piramida segiempat'],['ClF3','F^-','ClF4^-','bentuk T','segiempat planar'],['XeF4','F^-','XeF5^-','segiempat planar','pentagonal planar'],['PCl3','Cl2','PCl5','trigonal piramida','bipiramida trigonal'],['XeF2','F^-','XeF3^-','linear','bentuk T'],['SO2','O','SO3','bengkok','trigonal planar']];
const SHP=['linear','bengkok','trigonal planar','trigonal piramida','tetrahedral','jungkat-jungkit','bentuk T','bipiramida trigonal','segiempat planar','piramida segiempat','oktahedral','pentagonal planar'];
G.reg(9,'hots_adduct',X,()=>{
  const [a,b,c,sa,sc]=pick(ADD);
  const ct=`${sa} → ${sc}`;
  const oth=SHP.filter(x=>x!==sa&&x!==sc);
  const ob=build(ct,[`${sc} → ${sa}`,`${sa} → ${pick(oth)}`,`${pick(oth)} → ${sc}`,`${sa} → ${pick(oth)}`,`${sa} → ${oth[0]}`,`${sa} → ${oth[1]}`,`${sa} → ${oth[2]}`]);
  return mk(`Pada reaksi ${U(a)} + ${U(b)} → ${U(c)}, perubahan bentuk geometri (atom pusat sama) dari ${U(a)} menjadi ${U(c)} adalah …`,ob,
    `Hitung domain elektron atom pusat sebelum dan sesudah reaksi. ${U(a)}: ${sa}. Setelah ${U(c)} terbentuk, jumlah pasangan terikat/bebas berubah sehingga bentuknya menjadi ${sc}.`);
});

/* ===== TOPIK 10 ===== */
/* 6. σ dan π pada molekul organik + hibridisasi */
const ORG=[
 ['CH₃–CH=CH₂ (propena)',8,1,['sp³','sp²','sp²']],['CH₃–C≡CH (propuna)',6,2,['sp³','sp','sp']],['CH₂=CH–C≡N (akrilonitril)',6,3,['sp²','sp²','sp']],
 ['CH₂=CH–CH=CH₂ (1,3-butadiena)',9,2,['sp²','sp²','sp²','sp²']],['CH₃–CO–CH₃ (aseton)',9,1,['sp³','sp²','sp³']],['CH₃–COOH (asam asetat)',7,1,['sp³','sp²']],
 ['CH₂=CH–C≡CH (vinilasetilena)',7,3,['sp²','sp²','sp','sp']],['CH₃–C≡N (asetonitril)',5,2,['sp³','sp']]];
G.reg(10,'hots_sigpi',X,()=>{
  const [nm,s,p,hy]=pick(ORG);
  if(ri(0,1)){
    const f=(a,b)=>`${a} ikatan σ dan ${b} ikatan π`;
    const ob=build(f(s,p),[[s+p,p],[s-1,p+1],[s,p+1],[s+1,p],[s-p,p],[s,p-1],[s+1,p-1]].filter(q=>q[0]>=0&&q[1]>=0).map(q=>f(q[0],q[1])));
    return mk(`Jumlah ikatan σ dan π dalam satu molekul ${nm} adalah …`,ob,
      `Setiap ikatan tunggal = 1σ; rangkap dua = 1σ + 1π; rangkap tiga = 1σ + 2π. Hitung semua ikatan C–H, C–C, C–O/C–N: total σ = ${s}, π = ${p}.`);
  }
  const k=ri(0,hy.length-1),h=hy[k];
  const ob=build(h,['sp','sp²','sp³','sp³d'].filter(x=>x!==h));
  return mk(`Pada molekul ${nm}, atom C ke-${k+1} (dihitung dari kiri) berhibridisasi …`,ob,
    `Hibridisasi ditentukan oleh jumlah domain elektron (σ + pasangan bebas) di sekitar atom: 4 → sp³, 3 → sp², 2 → sp. Atom C ke-${k+1} memiliki ${h==='sp³'?4:h==='sp²'?3:2} ikatan σ → ${h}.`);
});
/* 7. Perubahan orde ikatan & magnetik saat ion terbentuk */
const MOD={O2:[2,2],'O2^+':[2.5,1],'O2^-':[1.5,1],N2:[3,0],'N2^+':[2.5,1],'N2^-':[2.5,1],C2:[2,0],'C2^+':[1.5,1],'C2^-':[2.5,1],B2:[1,2],'B2^+':[0.5,1],'B2^-':[1.5,1],NO:[2.5,1],'NO^+':[3,0],'NO^-':[2,2],CN:[2.5,1],'CN^-':[3,0],F2:[1,0],'F2^+':[1.5,1],'F2^-':[0.5,1],Li2:[1,0],'Li2^+':[0.5,1]};
const PAIRS=[['O2','O2^+'],['O2','O2^-'],['N2','N2^+'],['N2','N2^-'],['C2','C2^+'],['C2','C2^-'],['B2','B2^+'],['B2','B2^-'],['NO','NO^+'],['NO','NO^-'],['CN','CN^-'],['F2','F2^+'],['F2','F2^-'],['Li2','Li2^+']];
const chg=n=>n.indexOf('^+')>=0?1:n.indexOf('^-')>=0?-1:0;
G.reg(10,'hots_moion',X,()=>{
  let [a,b]=pick(PAIRS);if(ri(0,1))[a,b]=[b,a];
  const A=MOD[a],B=MOD[b];if(A[0]===B[0])throw new Error('retry');
  const st=B[0]>A[0]?'lebih kuat dan lebih pendek':'lebih lemah dan lebih panjang',mg=B[1]>0?'paramagnetik':'diamagnetik';
  const ct=`${st}, ${mg}`;
  const ob=build(ct,[`${B[0]>A[0]?'lebih lemah dan lebih panjang':'lebih kuat dan lebih pendek'}, ${mg}`,`${st}, ${mg==='paramagnetik'?'diamagnetik':'paramagnetik'}`,`${B[0]>A[0]?'lebih lemah dan lebih panjang':'lebih kuat dan lebih pendek'}, ${mg==='paramagnetik'?'diamagnetik':'paramagnetik'}`]);
  return mk(`Spesies ${U(a)} berubah menjadi ${U(b)} (${chg(b)<chg(a)?'menerima':'melepas'} satu elektron). Dibandingkan ${U(a)}, ikatan pada ${U(b)} …`,ob,
    `Orde ikatan ${U(a)} = ${fn(A[0],1)} (elektron tak berpasangan: ${A[1]}); ${U(b)} = ${fn(B[0],1)} (tak berpasangan: ${B[1]}). Orde ikatan ${B[0]>A[0]?'naik':'turun'} → ikatan ${st}; ${B[1]>0?'ada elektron tak berpasangan':'semua elektron berpasangan'} → ${mg}.`);
});

/* ===== TOPIK 11 ===== */
/* 8. Titik didih di ketinggian (Clausius–Clapeyron) */
const BPS=[['air',40.7,373.15],['etanol',38.6,351.5],['aseton',29.1,329.2],['benzena',30.8,353.2],['kloroform',29.4,334.3],['metanol',35.2,337.7]];
G.reg(11,'hots_altboil',X,()=>{
  const [nm,dh,tb]=pick(BPS),P=ri(25,70)*10,R=8.314;
  const T=1/(1/tb-R*Math.log(P/760)/(dh*1000)),C=T-273.15;
  const ob=numOpts(C,v=>fn(v,0)+' °C',[T,(tb-273.15)*P/760,2*tb-T-273.15,tb-273.15-(760-P)*0.1,T-273.15+ (tb-T)*2]);
  return mk(`Di sebuah pegunungan tekanan atmosfer hanya ${P} torr. Jika ΔH penguapan ${nm} = ${fn(dh,1)} kJ/mol dan titik didih normalnya ${fn(tb,1)} K, titik didih ${nm} di tempat itu ≈ … (R = 8,314 J/mol·K)`,ob,
    `ln(P₂/P₁) = −(ΔH/R)(1/T₂ − 1/T₁), dengan P₁ = 760 torr, T₁ = ${fn(tb,1)} K (SUHU HARUS DALAM KELVIN). ln(${P}/760) = ${fn(Math.log(P/760),3)} → 1/T₂ = 1/${fn(tb,1)} − (8,314 × ${fn(Math.log(P/760),3)})/${fn(dh*1000,0)} → T₂ = ${fn(T,1)} K = ${fn(C,0)} °C. Tekanan lebih rendah → titik didih turun.`);
});
/* 9. Jalur pemanasan pada diagram fase */
const PHS=[['CO₂',5.11,72.8],['H₂O',0.006,218],['I₂',0.12,116],['CH₄',0.115,45.4],['N₂',0.124,33.5],['NH₃',0.060,111.3],['Ar',0.68,48.1]];
G.reg(11,'hots_phasepath',X,()=>{
  const [nm,ptp,pc]=pick(PHS),c=ri(0,2);
  const r2=x=>+x.toPrecision(2);
  const P=c===0?r2(ptp*pick([0.1,0.2,0.5])):c===1?r2(ptp*pick([2,3,5,8])):r2(pc*pick([1.2,1.5,2]));
  if(c===1&&P>=pc)throw new Error('retry');
  const A=['menyublim langsung dari padat menjadi gas','melebur (padat → cair) lalu mendidih (cair → gas)','melebur lalu menjadi fluida superkritis tanpa pendidihan tegas','hanya mendidih (cair → gas) tanpa pernah melebur'];
  const ob=build(A[c],A.filter((x,i)=>i!==c));
  const fp=x=>x<0.1?String(x).replace('.',','):fn(x,x<1?2:x<10?1:0);
  const R0=mk(`Titik tripel ${nm} berada pada ${fp(ptp)} atm dan titik kritisnya pada ${fp(pc)} atm. Zat ${nm} dipanaskan dari suhu sangat rendah pada tekanan tetap ${fp(P)} atm. Perubahan yang terjadi adalah …`,ob,
    `Bandingkan tekanan dengan titik tripel dan titik kritis. ${c===0?`${fp(P)} atm < ${fp(ptp)} atm (di bawah titik tripel) → fase cair tidak pernah stabil → sublimasi.`:c===1?`${fp(ptp)} atm < ${fp(P)} atm < ${fp(pc)} atm → melewati garis lebur lalu garis didih.`:`${fp(P)} atm > ${fp(pc)} atm (di atas titik kritis) → setelah melebur, cairan berubah kontinu menjadi fluida superkritis (tidak ada batas cair–gas).`}`);
  R0.fig=GEN.FIG.phase(c);return R0;
});
/* 10. Isomer: titik didih dan alasan */
const ISO=[['etanol',78,'dimetil eter',-24,'ia dapat membentuk ikatan hidrogen antarmolekul (gugus O–H), sedangkan pasangannya tidak'],['n-pentana',36,'neopentana',9.5,'bentuknya memanjang sehingga luas kontak antarmolekul lebih besar dan gaya dispersi London lebih kuat'],['p-nitrofenol',279,'o-nitrofenol',216,'pasangannya (ortho) membentuk ikatan hidrogen intramolekul sehingga ikatan hidrogen antarmolekulnya berkurang'],['cis-1,2-dikloroetena',60,'trans-1,2-dikloroetena',48,'molekulnya polar (momen dipol tidak saling meniadakan) sehingga ada gaya dipol–dipol tambahan'],['1-propanol',97,'2-propanol',82,'bentuknya lebih memanjang (tidak bercabang) sehingga luas kontak antarmolekul lebih besar'],['asam asetat',118,'metil format',32,'ia membentuk ikatan hidrogen antarmolekul (bahkan dimer), sedangkan pasangannya tidak punya gugus O–H']];
G.reg(11,'hots_isomer',X,()=>{
  const [hi,th,lo,tl,why]=pick(ISO),sw=ri(0,1);
  const A=sw?lo:hi,B=sw?hi:lo;
  const wrong='massa molarnya lebih besar sehingga gaya dispersinya lebih kuat';
  const f=(n,r)=>`${n}, karena ${r}`;
  const ob=build(f(hi,why),[f(lo,why),f(hi,wrong),f(lo,wrong)]);
  return mk(`${A.charAt(0).toUpperCase()+A.slice(1)} dan ${B} adalah isomer (massa molar sama). Manakah yang titik didihnya lebih tinggi, dan apa alasan utamanya?`,ob,
    `Titik didih ${hi} = ${fn(th,0)} °C, ${lo} = ${fn(tl,tl%1?1:0)} °C. Karena massa molar kedua isomer sama, perbedaannya berasal dari jenis/kekuatan gaya antarmolekul, bukan dari massa.`);
});

/* ===== TOPIK 12 ===== */
/* 11. Perubahan kerapatan akibat transformasi struktur (jari-jari tetap) */
const EF={SC:Math.PI/6,BCC:Math.PI*Math.sqrt(3)/8,FCC:Math.PI*Math.sqrt(2)/6},ZZ={SC:1,BCC:2,FCC:4},AA={SC:2,BCC:4/Math.sqrt(3),FCC:2*Math.sqrt(2)};
G.reg(12,'hots_poly',X,()=>{
  const [f,t]=pick([['BCC','FCC'],['FCC','BCC'],['SC','BCC'],['BCC','SC'],['SC','FCC'],['FCC','SC']]);
  const ch=(EF[t]/EF[f]-1)*100;
  const ob=numOpts(ch,v=>fs(v,1)+'%',[(ZZ[t]/ZZ[f]-1)*100,(AA[t]/AA[f]-1)*100,-ch,(EF[t]-EF[f])*100,(ZZ[t]/ZZ[f]-1)*50]);
  return mk(`Suatu logam bertransformasi dari struktur ${f} menjadi ${t} (polimorfisme) dan jari-jari atomnya dianggap tidak berubah. Kerapatan (massa jenis) logam tersebut berubah sekitar …`,ob,
    `Massa per atom tetap, jadi ρ ∝ efisiensi pengisian (fraksi volume terisi). Efisiensi: SC = π/6 = 0,524; BCC = π√3/8 = 0,680; FCC = π√2/6 = 0,740. ρ(${t})/ρ(${f}) = ${fn(EF[t],3)}/${fn(EF[f],3)} = ${fn(EF[t]/EF[f],3)} → ${fs(ch,1)}%.`);
});
/* 12. Nisbah jari-jari → struktur → kerapatan */
const CAT={Li:[76,6.94],Na:[102,22.99],K:[138,39.10],Rb:[152,85.47],Cs:[167,132.9],Mg:[72,24.31],Ca:[100,40.08],Sr:[118,87.62]};
const AN={F:[133,19.00],Cl:[181,35.45],Br:[196,79.90],I:[220,126.9],O:[140,16.00],S:[184,32.06]};
const CMP=[['Li','F'],['Na','Cl'],['Na','Br'],['Na','I'],['K','I'],['Rb','I'],['Mg','O'],['Ca','S'],['Sr','S'],['Cs','Cl'],['Cs','Br'],['Cs','I']];
G.reg(12,'hots_radratio',X,()=>{
  const [c,a]=pick(CMP),[rc,mc]=CAT[c],[ra,ma]=AN[a],ratio=rc/ra,Mw=mc+ma;
  const cs=ratio>=0.732,s=rc+ra;
  const aL=cs?2*s/Math.sqrt(3):2*s,Z=cs?1:4;
  const rho=Z*Mw/(NA*Math.pow(aL*1e-10,3));
  const alt=cs?[2*Mw/(NA*Math.pow(aL*1e-10,3)),Mw/(NA*Math.pow(s*1e-10,3)),4*Mw/(NA*Math.pow(2*s*1e-10,3))]:[2*Mw/(NA*Math.pow(aL*1e-10,3)),4*Mw/(NA*Math.pow(s*1e-10,3)),Mw/(NA*Math.pow(aL*1e-10,3))];
  const ob=numOpts(rho,v=>fn(v,2)+' g/cm³',alt.concat([rho*1.5,rho/1.5]));
  return mk(`Jari-jari ion: ${c} = ${rc} pm, ${a} = ${ra} pm. Senyawa ${U(c+a)} (massa rumus ${fn(Mw,2)} g/mol) mengkristal dalam struktur yang ditentukan oleh nisbah jari-jari (r₊/r₋ ≥ 0,732 → tipe CsCl; 0,414–0,732 → tipe NaCl). Kerapatan kristalnya ≈ … (N_A = 6,022×10²³)`,ob,
    `r₊/r₋ = ${rc}/${ra} = ${fn(ratio,3)} → ${cs?'tipe CsCl (CN 8, Z = 1 pasang ion; ion bersentuhan sepanjang diagonal ruang: a√3 = 2(r₊ + r₋))':'tipe NaCl (CN 6, Z = 4 pasang ion; ion bersentuhan sepanjang rusuk: a = 2(r₊ + r₋))'}. a = ${fn(aL,0)} pm. ρ = Z·M/(N_A·a³) = ${Z}×${fn(Mw,2)}/(6,022×10²³ × (${fn(aL/100,2)}×10⁻⁸ cm)³) = ${fn(rho,2)} g/cm³.`);
});
/* 13. Bragg dengan 2θ dari difraktogram + indeks Miller → jari-jari atom */
const FCCM={Cu:361,Ag:409,Au:408,Al:405,Ni:352,Pb:495,Pt:392},BCCM={Fe:287,Cr:291,W:316,Mo:315,V:303,K:533};
G.reg(12,'hots_braggr',X,()=>{
  const [tube,lam]=pick([['Cu Kα',154.2],['Co Kα',179.0],['Cr Kα',229.1],['Mo Kα',71.1]]);
  const fcc=ri(0,1)===1,[m,a0]=pick(Object.entries(fcc?FCCM:BCCM));
  const d=fcc?a0/Math.sqrt(3):a0/Math.sqrt(2),s=lam/(2*d);
  if(s<0.12||s>0.92)throw new Error('retry');
  const tt=Math.round(2*Math.asin(s)*180/Math.PI*10)/10,th=tt/2,dd=lam/(2*Math.sin(deg(th)));
  const aL=fcc?dd*Math.sqrt(3):dd*Math.sqrt(2),r=fcc?aL*Math.sqrt(2)/4:aL*Math.sqrt(3)/4;
  const d2=lam/(2*Math.sin(deg(tt)));
  const ob=numOpts(r,v=>fn(v,0)+' pm',[(fcc?d2*Math.sqrt(3):d2*Math.sqrt(2))*(fcc?Math.sqrt(2)/4:Math.sqrt(3)/4),dd/2,fcc?dd*Math.sqrt(3)/2:dd*Math.sqrt(2)/2,aL/2,aL*(fcc?Math.sqrt(3):Math.sqrt(2))/4,dd]);
  return mk(`Difraktogram logam kubik ${fcc?'FCC':'BCC'} dengan sinar-X ${tube} (λ = ${fn(lam,1)} pm) menunjukkan puncak pertama pada 2θ = ${fn(tt,1)}°, yaitu pantulan bidang (${fcc?'111':'110'}) orde pertama. Jari-jari atom logam tersebut ≈ …`,ob,
    `Posisi puncak dinyatakan dalam 2θ, jadi θ = ${fn(tt,1)}°/2 = ${fn(th,2)}°. d = λ/(2 sin θ) = ${fn(lam,1)}/(2×${fn(Math.sin(deg(th)),4)}) = ${fn(dd,1)} pm. Untuk (${fcc?'111':'110'}) kubik: a = d√${fcc?'3':'2'} = ${fn(aL,1)} pm. ${fcc?'FCC: r = a√2/4':'BCC: r = a√3/4'} = ${fn(r,0)} pm.`);
});

/* tambahan topik 8: cari afinitas elektron dari siklus Born–Haber (arah terbalik) */
const BHM={Li:[159,520],Na:[108,496],K:[89,419],Rb:[81,403]},BHX={F:[79,-328],Cl:[122,-349],Br:[112,-325]};
const BHF={LiF:-617,LiCl:-408,LiBr:-351,NaF:-574,NaCl:-411,NaBr:-361,KF:-568,KCl:-437,KBr:-394,RbF:-558,RbCl:-435,RbBr:-395};
G.reg(8,'hots_bhea',X,()=>{
  const m=pick(Object.keys(BHM)),x=pick(Object.keys(BHX)),[sub,ie]=BHM[m],[at,ea]=BHX[x],hf=BHF[m+x];
  const Ul=hf-(sub+ie+at+ea),dm=U(m+x);
  const ob=numOpts(ea,v=>fs(v)+' kJ/mol',[ea+at,hf-sub-ie-2*at-Ul,-ea,hf-sub-ie-at+Ul,hf+sub+ie+at+Ul,ea-2*at]);
  return mk(`Untuk pembentukan ${dm}(s) dari unsur-unsurnya (kJ/mol): ΔH_f = ${fn(hf,0)}; ΔH sublimasi ${m} = ${sub}; IE₁ ${m} = ${ie}; ΔH atomisasi ½${U(x+'2')}(g) → ${x}(g) = ${at}; energi kisi ${dm} = ${fn(Ul,0)}. Afinitas elektron ${x} (ΔH untuk ${x}(g) + e⁻ → ${x}⁻(g)) adalah …`,ob,
    `Hukum Hess: ΔH_f = sublimasi + IE₁ + atomisasi + EA + energi kisi → EA = ΔH_f − sublimasi − IE₁ − atomisasi − kisi = ${fn(hf,0)} − ${sub} − ${ie} − ${at} − (${fn(Ul,0)}) = ${fs(ea)} kJ/mol (eksotermik).`);
});

/* tambahan topik 9: kepolaran dan bentuk yang sama */
const NPL=['CO2','BF3','CCl4','XeF4','SF6','PF5','XeF2','BeCl2','SiF4','SO3','CH4'],PL=['SO2','NH3','H2O','SF4','ClF3','PCl3','CH2Cl2','CHCl3','OF2','NF3','H2S','SOCl2'];
G.reg(9,'hots_nonpolar',X,()=>{
  const c=pick(NPL),w=pickN(PL,3);
  const ob=build(U(c),w.map(U));
  return mk(`Semua molekul berikut mengandung ikatan polar. Manakah yang TIDAK memiliki momen dipol (molekul nonpolar)?`,ob.o?{o:shuffle([U(c)].concat(w.map(U))),a:0,...{}}.o&&ob:ob,
    `${U(c)} memiliki geometri simetris sehingga momen dipol ikatan saling meniadakan. Tiga lainnya (${w.map(U).join(', ')}) berbentuk tidak simetris (karena pasangan elektron bebas atau substituen berbeda) sehingga momen dipolnya tidak nol.`);
});
const SHG=[['segiempat planar',['XeF4','ICl4^-','BrF4^-']],['bentuk T',['ClF3','BrF3','XeF3^-']],['linear',['XeF2','I3^-','ICl2^-','CO2','BeCl2']],['trigonal piramida',['NH3','PCl3','H3O^+','SO3^2-','ClO3^-']],['tetrahedral',['CH4','NH4^+','SO4^2-','ClO4^-','SiF4']],['bengkok',['H2O','SO2','OF2','NO2^-']],['jungkat-jungkit',['SF4','IF4^+','XeO2F2']],['trigonal planar',['BF3','SO3','NO3^-','CO3^2-']]];
G.reg(9,'hots_sameshape',X,()=>{
  const gi=ri(0,SHG.length-1),g=SHG[gi],[p,q]=pickN(g[1],2),ct=`${U(p)} dan ${U(q)}`;
  const wr=[];for(let k=0;k<30;k++){const a=pick(SHG),b=pick(SHG);if(a===b)continue;wr.push(`${U(pick(a[1]))} dan ${U(pick(b[1]))}`)}
  const ob=build(ct,wr.filter(t=>t!==ct));
  return mk(`Pasangan spesies berikut yang memiliki bentuk molekul/ion SAMA adalah …`,ob,
    `${U(p)} dan ${U(q)} sama-sama berbentuk ${g[0]} (jumlah domain elektron dan pasangan bebas yang sama). Spesies lain dalam pilihan memiliki jumlah pasangan terikat/bebas yang berbeda sehingga bentuknya berbeda.`);
});
})();
