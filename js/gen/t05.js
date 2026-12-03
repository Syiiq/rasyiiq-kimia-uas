/* Topik 5 — Gas */
(function(){
'use strict';
const G=window.GEN,H=G.H,B=G.B,{ri,pick,pickN,shuffle,U,fn,fs,sci,build,numOpts,intOpts,mk,MINUS}=H;
const M=B.mass,r2=(x,d)=>Math.round(x*Math.pow(10,d))/Math.pow(10,d),R=0.08206;
const PW={20:17.5,25:23.8,30:31.8,35:42.2,40:55.3};
/* 1. hukum-hukum gas */
G.reg(5,'gaslaw',['e','m'],lv=>{
  if(lv==='e'){
    const t=ri(0,2);
    if(t===0){const P1=pick([1,2,3,4]),V1=pick([2,4,5,6,10]),P2=pick([0.5,1.5,2,5,6,8]),V2=P1*V1/P2;
      const ob=numOpts(V2,v=>fn(v,2)+' L',[P2*V1/P1,P1*V1*P2,V1+P2-P1,V1*P1/(P2*2)]);
      return mk(`Gas pada suhu tetap menempati ${V1} L pada tekanan ${P1} atm. Volume gas jika tekanan diubah menjadi ${fn(P2,1)} atm adalah …`,ob,`Hukum Boyle: P₁V₁ = P₂V₂ → V₂ = ${P1}×${V1}/${fn(P2,1)} = ${fn(V2,2)} L.`)}
    if(t===1){const V1=pick([2,4,5,10]),T1=pick([0,17,27,47,77]),T2=pick([87,127,177,227]),V2=V1*(T2+273)/(T1+273);
      const ob=numOpts(V2,v=>fn(v,2)+' L',[V1*T2/T1||V1*2,V1*(T2/ (T1+273)),V1*(T1+273)/(T2+273),V1*(T2+273)/(T1+273)*0+V1+(T2-T1)/100]);
      return mk(`Sebanyak ${V1} L gas pada ${T1} °C dipanaskan pada tekanan tetap hingga ${T2} °C. Volume gas sekarang … (suhu harus dalam Kelvin)`,ob,`Hukum Charles: V₁/T₁ = V₂/T₂ dengan T dalam K: T₁ = ${T1+273} K, T₂ = ${T2+273} K → V₂ = ${V1}×${T2+273}/${T1+273} = ${fn(V2,2)} L.`)}
    const P1=pick([1,2,3]),T1=pick([27,47,127]),T2=pick([227,327,427]),P2=P1*(T2+273)/(T1+273);
    const ob=numOpts(P2,v=>fn(v,2)+' atm',[P1*T2/T1,P1*(T1+273)/(T2+273),P1+(T2-T1)/100,P1*2]);
    return mk(`Gas dalam wadah tertutup bervolume tetap bertekanan ${P1} atm pada ${T1} °C. Tekanannya pada ${T2} °C adalah …`,ob,`Gay-Lussac: P₁/T₁ = P₂/T₂ (T dalam K): P₂ = ${P1}×${T2+273}/${T1+273} = ${fn(P2,2)} atm.`);
  }
  const P1=pick([1,2,0.5,3]),V1=pick([2,3,5,10]),T1=pick([27,47,127]),P2=pick([0.5,1.5,2,4]),T2=pick([-23,77,127,227]),V2=P1*V1*(T2+273)/((T1+273)*P2);
  const ob=numOpts(V2,v=>fn(v,2)+' L',[P1*V1*T2/(T1*P2)||V1,P1*V1*(T1+273)/((T2+273)*P2),P1*V1*P2*(T2+273)/(T1+273),P2*V1*(T2+273)/((T1+273)*P1)]);
  return mk(`Sebanyak ${V1} L gas pada ${fn(P1,1)} atm dan ${T1} °C diubah keadaannya menjadi ${fn(P2,1)} atm dan ${T2<0?MINUS+(-T2):T2} °C. Volume akhir gas adalah …`,ob,`P₁V₁/T₁ = P₂V₂/T₂ (T dalam K): V₂ = ${fn(P1,1)}×${V1}×${T2+273}/(${T1+273}×${fn(P2,1)}) = ${fn(V2,2)} L.`);
});
/* 2. gas ideal */
const GS=['O2','N2','CO2','NH3','CH4','He','Cl2','SO2','H2','C3H8'];
G.reg(5,'ideal',['m'],()=>{
  const g=pick(GS),mm=M(g),t=ri(0,2),V=pick([2,5,10,20]),T=pick([0,25,27,50,127]);
  if(t===0){const n=pick([0.5,1,2,3]),P=n*R*(T+273.15)/V;
    const ob=numOpts(P,v=>fn(v,2)+' atm',[n*R*T/V||P*2,P*V/10,n*R*(T+273)/ (V*V),P/ (T+273)*273]);
    return mk(`Sebanyak ${fn(n,1)} mol gas ${U(g)} berada dalam wadah ${V} L pada ${T} °C. Tekanan gas adalah … (R = 0,08206 L·atm/mol·K)`,ob,`PV = nRT → P = nRT/V = ${fn(n,1)}×0,08206×${fn(T+273.15,2)}/${V} = ${fn(P,2)} atm.`)}
  if(t===1){const w=pick([4,8,10,16,20]),P=pick([0.5,1,1.5,2]),n=P*V/(R*(T+273.15)),Mm=w/n;
    const ob=numOpts(Mm,v=>fn(v,1)+' g/mol',[w*R*T/(P*V),w*P*V/(R*(T+273.15)),w/ (P*V)*R*(T+273.15)/2,Mm*2]);
    return mk(`Sebanyak ${w} g suatu gas menempati ${V} L pada tekanan ${fn(P,1)} atm dan ${T} °C. Massa molar gas tersebut ≈ … (R = 0,08206 L·atm/mol·K)`,ob,`n = PV/RT = ${fn(P,1)}×${V}/(0,08206×${fn(T+273.15,2)}) = ${fn(n,4)} mol; M = massa/n = ${w}/${fn(n,4)} = ${fn(Mm,1)} g/mol.`)}
  const P=pick([0.5,1,2,3]),d=P*mm/(R*(T+273.15));
  const ob=numOpts(d,v=>fn(v,3)+' g/L',[P*mm/(R*T)||d*2,mm/(R*(T+273.15)),P*(T+273.15)/(R*mm),d*2,d/2]);
  return mk(`Massa jenis gas ${U(g)} pada tekanan ${fn(P,1)} atm dan ${T} °C adalah … (M ${U(g)} = ${fn(mm,2)} g/mol; R = 0,08206 L·atm/mol·K)`,ob,`ρ = PM/(RT) = ${fn(P,1)}×${fn(mm,2)}/(0,08206×${fn(T+273.15,2)}) = ${fn(d,3)} g/L.`);
});
/* 3. Dalton */
G.reg(5,'dalton',['m','h'],lv=>{
  if(lv==='m'){
    const [a,b]=pickN(GS,2),ma=ri(2,20),mb=ri(2,20),Pt=pick([1,2,3,4]),na=ma/M(a),nb=mb/M(b),Pa=na/(na+nb)*Pt;
    const ob=numOpts(Pa,v=>fn(v,3)+' atm',[ma/(ma+mb)*Pt,Pt/2,nb/(na+nb)*Pt,na/nb*Pt]);
    return mk(`Campuran gas terdiri dari ${ma} g ${U(a)} dan ${mb} g ${U(b)} dengan tekanan total ${Pt} atm. Tekanan parsial ${U(a)} adalah … (${B.arOfAll([a,b])})`,ob,`n ${U(a)} = ${ma}/${fn(M(a),2)} = ${fn(na,4)} mol; n ${U(b)} = ${fn(nb,4)} mol. X = ${fn(na/(na+nb),4)} → P parsial = X × P total = ${fn(Pa,3)} atm.`);
  }
  const T=pick([20,25,30,35,40]),Pa=pick([740,750,760,765]),V=pick([100,150,200,250,300]),Pg=Pa-PW[T],n=Pg/760*V/1000/(R*(T+273.15));
  const g=pick(['O2','H2','CO2']);
  const ob=numOpts(n*1000,v=>fn(v,2)+' mmol',[Pa/760*V/1000/(R*(T+273.15))*1000,Pg/760*V/1000/(R*T)*1000,n*1000*Pa/Pg*0+Pg/760*V/ (R*(T+273.15)),(Pa+PW[T])/760*V/1000/(R*(T+273.15))*1000]);
  return mk(`Gas ${U(g)} ditampung di atas air pada ${T} °C. Volume gas yang terkumpul ${V} mL dan tekanan atmosfer ${Pa} torr (tekanan uap air pada ${T} °C = ${fn(PW[T],1)} torr). Banyaknya gas ${U(g)} kering yang terkumpul adalah … (R = 0,08206 L·atm/mol·K)`,ob,`P gas = ${Pa} − ${fn(PW[T],1)} = ${fn(Pg,1)} torr = ${fn(Pg/760,4)} atm. n = PV/RT = ${fn(Pg/760,4)}×${fn(V/1000,3)}/(0,08206×${fn(T+273.15,2)}) = ${fn(n*1000,2)} mmol.`);
});
/* 4. Graham */
G.reg(5,'graham',['m','h'],lv=>{
  const [a,b]=pickN(['H2','He','CH4','NH3','N2','O2','CO2','SO2','Cl2','HCl','Ne'],2);
  if(lv==='m'){
    const r=Math.sqrt(M(b)/M(a)),ob=numOpts(r,v=>fn(v,2),[M(b)/M(a),Math.sqrt(M(a)/M(b)),M(a)/M(b),r*r*0+(M(b)/M(a))/2]);
    return mk(`Perbandingan laju efusi ${U(a)} terhadap ${U(b)} pada suhu dan tekanan yang sama (v${U(a)} : v${U(b)}) adalah … (${B.arOfAll([a,b])})`,ob,`Hukum Graham: v₁/v₂ = √(M₂/M₁) = √(${fn(M(b),2)}/${fn(M(a),2)}) = ${fn(r,2)}.`);
  }
  if(ri(0,1)){
    const L=pick([60,80,100,120]),d1=M('HCl')/M('NH3'),dN=L/(1+Math.sqrt(M('HCl')/M('NH3'))*0+1/Math.sqrt(M('HCl')/M('NH3')))*0;
    const r=Math.sqrt(M('HCl')/M('NH3')),x=L*r/(1+r);
    const ob=numOpts(x,v=>fn(v,1)+' cm',[L*M('HCl')/(M('HCl')+M('NH3')),L/2,L/(1+r),L*M('NH3')/(M('HCl')+M('NH3'))]);
    return mk(`Tabung kaca sepanjang ${L} cm disumbat kapas berisi NH₃ pada salah satu ujung dan kapas berisi HCl pada ujung lainnya. Kedua gas mulai berdifusi bersamaan dan bertemu (membentuk NH₄Cl putih) pada jarak … dari ujung NH₃. (Ar: N = 14,01; H = 1,008; Cl = 35,45)`,ob,`v(NH₃)/v(HCl) = √(M_HCl/M_NH₃) = √(${fn(M('HCl'),2)}/${fn(M('NH3'),2)}) = ${fn(r,3)}. Jarak ∝ laju: d_NH₃ : d_HCl = ${fn(r,3)} : 1 → d_NH₃ = ${L}×${fn(r,3)}/${fn(1+r,3)} = ${fn(x,1)} cm.`);
  }
  const ref=pick(['He','CH4','O2','N2']),ts=pick([20,30,40,50]),tx=ts*Math.sqrt(M(b)/M(ref)),X=M(b);
  const Mx=M(ref)*Math.pow(r2(tx,1)/ts,2);
  const ob=numOpts(Mx,v=>fn(v,1)+' g/mol',[M(ref)*r2(tx,1)/ts,M(ref)*Math.sqrt(r2(tx,1)/ts),M(ref)*(ts/r2(tx,1))**2,M(ref)/Math.pow(r2(tx,1)/ts,2)]);
  return mk(`Sebanyak ${U(ref)} (M = ${fn(M(ref),2)} g/mol) membutuhkan ${ts} detik untuk berefusi lewat lubang kecil, sedangkan gas X dengan volume sama membutuhkan ${fn(r2(tx,1),1)} detik pada kondisi yang sama. Massa molar gas X ≈ …`,ob,`Waktu efusi t ∝ √M: t_X/t_ref = √(M_X/M_ref) → M_X = ${fn(M(ref),2)} × (${fn(r2(tx,1),1)}/${ts})² = ${fn(Mx,1)} g/mol.`);
});
/* 5. teori kinetik */
G.reg(5,'kinetic',['h'],()=>{
  const g=pick(['H2','He','N2','O2','CH4','CO2','Ne']),T=pick([200,300,400,500,600]),Mm=M(g)/1000,v=Math.sqrt(3*8.314*T/Mm);
  if(ri(0,1)){
    const ob=numOpts(v,x=>fn(x,0)+' m/s',[Math.sqrt(3*8.314*T/M(g)),Math.sqrt(8.314*T/Mm),Math.sqrt(3*0.08206*T/Mm),3*8.314*T/Mm,v/2]);
    return mk(`Laju akar-rata-rata kuadrat (v_rms) molekul ${U(g)} pada ${T} K adalah … (R = 8,314 J/mol·K; M ${U(g)} = ${fn(M(g),2)} g/mol)`,ob,`v_rms = √(3RT/M) dengan M dalam kg/mol: √(3×8,314×${T}/${fn(Mm,5)}) = ${fn(v,0)} m/s.`);
  }
  const T1=pick([200,300]),T2=pick([600,800,1200]),[a,b]=pickN(['H2','He','N2','O2','CH4','CO2'],2),r=Math.sqrt((T2/M(a))/(T1/M(b)));
  if(Math.abs(r-1)<0.1)throw new Error('r');
  const ob=numOpts(r,x=>fn(x,2),[T2/T1*M(b)/M(a),Math.sqrt(T2/T1),Math.sqrt(M(b)/M(a)),r*r,1/r]);
  return mk(`Perbandingan v_rms ${U(a)} pada ${T2} K terhadap v_rms ${U(b)} pada ${T1} K adalah … (${B.arOfAll([a,b])})`,ob,`v_rms ∝ √(T/M): rasio = √((${T2}/${fn(M(a),2)})/(${T1}/${fn(M(b),2)})) = ${fn(r,2)}.`);
});
/* 6. van der Waals */
const VW={CO2:[3.59,0.0427],N2:[1.39,0.0391],NH3:[4.17,0.0371],He:[0.034,0.0237],Cl2:[6.49,0.0562],CH4:[2.25,0.0428],H2:[0.244,0.0266],O2:[1.36,0.0318],H2O:[5.46,0.0305]};
G.reg(5,'vdw',['h'],()=>{
  const g=pick(Object.keys(VW)),[a,b]=VW[g],n=pick([1,2,3]),V=pick([0.5,1,2,5]),T=pick([250,300,350,400]);
  const Pi=n*R*T/V,Pv=n*R*T/(V-n*b)-a*n*n/(V*V);
  if(V<n*b*5)throw new Error('r');
  const ob=numOpts(Pv,x=>fn(x,2)+' atm',[Pi,n*R*T/(V-n*b),Pi-a*n*n/(V*V),n*R*T/(V-n*b)+a*n*n/(V*V),Pi*0+n*R*T/V+a*n*n/(V*V)]);
  return mk(`Sebanyak ${n} mol ${U(g)} berada dalam wadah ${fn(V,1)} L pada ${T} K. Dengan persamaan van der Waals (a = ${fn(a,3)} L²·atm/mol²; b = ${fn(b,4)} L/mol), tekanan gas ≈ … (R = 0,08206 L·atm/mol·K)`,ob,
    `P = nRT/(V − nb) − an²/V² = ${n}×0,08206×${T}/(${fn(V,1)} − ${fn(n*b,4)}) − ${fn(a,3)}×${n*n}/${fn(V*V,2)} = ${fn(n*R*T/(V-n*b),2)} − ${fn(a*n*n/(V*V),2)} = ${fn(Pv,2)} atm (gas ideal: ${fn(Pi,2)} atm).`);
});
/* 7. HOTS: stoikiometri gas di atas air */
const GR=[['KClO3','O2',1.5,'2KClO₃ → 2KCl + 3O₂'],['CaCO3','CO2',1,'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂'],['Zn','H2',1,'Zn + 2HCl → ZnCl₂ + H₂'],['Mg','H2',1,'Mg + 2HCl → MgCl₂ + H₂'],['Al','H2',1.5,'2Al + 6HCl → 2AlCl₃ + 3H₂']];
G.reg(5,'gasstoich',['x'],()=>{
  const [s,g,k,eq]=pick(GR),T=pick([20,25,30,35]),Pa=pick([745,750,755,760]),V=pick([120,180,250,300]),Pg=Pa-PW[T];
  const n=Pg/760*V/1000/(R*(T+273.15)),ns=n/ (k),mass=ns*M(s);
  const ob=numOpts(mass,v=>fn(v,3)+' g',[Pa/760*V/1000/(R*(T+273.15))/k*M(s),n*M(s),n*k*M(s),Pg/760*V/1000/(R*T)/k*M(s),n/k*M(s)*0+n*M(s)/k*1.0*1.0*0+mass*Pa/ Pg*0+mass*2]);
  return mk(`Gas ${U(g)} hasil reaksi ${eq} ditampung di atas air pada ${T} °C. Volume gas ${V} mL, tekanan atmosfer ${Pa} torr, dan tekanan uap air ${fn(PW[T],1)} torr. Massa ${U(s)} yang bereaksi adalah … (M ${U(s)} = ${fn(M(s),2)} g/mol; R = 0,08206 L·atm/mol·K)`,ob,
    `P gas ${U(g)} = ${Pa} − ${fn(PW[T],1)} = ${fn(Pg,1)} torr. n ${U(g)} = PV/RT = ${fn(Pg/760,4)}×${fn(V/1000,3)}/(0,08206×${fn(T+273.15,2)}) = ${fn(n*1000,3)} mmol. Perbandingan mol ${U(s)} : ${U(g)} = 1 : ${fn(k,1)} → n ${U(s)} = ${fn(ns*1000,3)} mmol → massa = ${fn(mass,3)} g.`);
});
/* 8. HOTS: dua labu dihubungkan */
G.reg(5,'flasks',['x'],()=>{
  const [a,b]=pickN(['N2','O2','He','Ar'.replace('Ar','CH4'),'CO2'],2),VA=pick([1,2,3,4]),VB=pick([1,2,3,5]),PA=pick([0.5,1,2,3]),PB=pick([0.5,1,1.5,4]);
  const Vt=VA+VB,Pa=PA*VA/Vt,Pb=PB*VB/Vt,tot=Pa+Pb,askT=ri(0,1);
  const ans=askT?tot:Pa;
  const ob=numOpts(ans,v=>fn(v,3)+' atm',[(PA+PB)/2,PA+PB,Pb,PA*VA/VB,askT?Pa:tot,PA*VA/VB+PB]);
  return mk(`Labu A (${VA} L) berisi ${U(a)} pada ${fn(PA,1)} atm dan labu B (${VB} L) berisi ${U(b)} pada ${fn(PB,1)} atm, keduanya pada suhu yang sama. Keran penghubung dibuka dan gas bercampur sempurna (suhu tetap). ${askT?'Tekanan total':`Tekanan parsial ${U(a)}`} dalam sistem sekarang adalah …`,ob,
    `Volume total = ${Vt} L. Tiap gas memuai ke seluruh volume: P(${U(a)}) = ${fn(PA,1)}×${VA}/${Vt} = ${fn(Pa,3)} atm; P(${U(b)}) = ${fn(PB,1)}×${VB}/${Vt} = ${fn(Pb,3)} atm. Tekanan total = ${fn(tot,3)} atm (hukum Dalton).`);
});
})();
