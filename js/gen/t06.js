/* Topik 6 — Termokimia */
(function(){
'use strict';
const G=window.GEN,H=G.H,B=G.B,{ri,pick,pickN,shuffle,U,fn,fs,sci,build,numOpts,intOpts,mk,MINUS}=H;
const M=B.mass,r2=(x,d)=>Math.round(x*Math.pow(10,d))/Math.pow(10,d);
const kj=v=>fs(v,v%1?1:0)+' kJ/mol';
const kjn=(v,d)=>fn(v,d==null?1:d)+' kJ';
/* 1. kalor, kalorimetri sederhana */
const CS={aluminium:0.897,tembaga:0.385,besi:0.449,timbal:0.129,perak:0.235,seng:0.388,emas:0.129};
G.reg(6,'q',['e','m'],lv=>{
  const [nm,c]=pick(Object.entries(CS));
  if(lv==='e'){
    const m=pick([20,50,100,150,200]),T1=pick([20,25,30]),T2=T1+pick([20,35,50,75]),q=m*c*(T2-T1);
    const ob=numOpts(q/1000,v=>fn(v,2)+' kJ',[q,m*(T2-T1)/1000*4.184,m*c*(T2+T1)/1000,m*c*(T2-T1)/1000*(c<1?10:1)*0+q/100,q/1000/2]);
    return mk(`Kalor yang diperlukan untuk menaikkan suhu ${m} g ${nm} (kalor jenis ${fn(c,3)} J/g·°C) dari ${T1} °C menjadi ${T2} °C adalah …`,ob,`q = m·c·ΔT = ${m} × ${fn(c,3)} × (${T2} − ${T1}) = ${fn(q,0)} J = ${fn(q/1000,2)} kJ.`);
  }
  const mm=pick([50,100,150]),mw=pick([100,150,200,250]),Tm=pick([80,90,100,120]),Tw=pick([20,22,25]),Tf=(mm*c*Tm+mw*4.184*Tw)/(mm*c+mw*4.184);
  const ob=numOpts(Tf,v=>fn(v,1)+' °C',[(Tm+Tw)/2,(mm*Tm+mw*Tw)/(mm+mw),(mm*c*Tm-mw*4.184*Tw)/(mm*c+mw*4.184)||Tm/2,Tw+(Tm-Tw)*mm/(mm+mw)*0.5]);
  return mk(`Sebongkah ${nm} ${mm} g (c = ${fn(c,3)} J/g·°C) bersuhu ${Tm} °C dimasukkan ke dalam ${mw} g air bersuhu ${Tw} °C (c air = 4,184 J/g·°C) dalam kalorimeter ideal. Suhu akhir campuran adalah …`,ob,`Kalor dilepas logam = kalor diserap air: ${mm}×${fn(c,3)}×(${Tm} − T) = ${mw}×4,184×(T − ${Tw}) → T = ${fn(Tf,1)} °C.`);
});
/* 2. kalorimeter cangkir kopi */
G.reg(6,'coffee',['m','h'],lv=>{
  if(lv==='m'){
    const V1=pick([50,100]),M1=pick([1.0,2.0]),dHn=-56,n=M1*V1/1000,q=-dHn*1000*n,dT=r2(q/((V1*2)*4.184),1),dH=-(V1*2*4.184*dT)/n/1000;
    const ob=numOpts(dH,v=>fn(v,1)+' kJ/mol',[-(V1*4.184*dT)/n/1000,-(V1*2*4.184*dT)/n,-(V1*2*dT)/n/1000,V1*2*4.184*dT/n/1000,-(V1*2*4.184*dT)/(2*n)/1000]);
    return mk(`Sebanyak ${V1} mL HCl ${fn(M1,1)} M dicampur dengan ${V1} mL NaOH ${fn(M1,1)} M dalam kalorimeter cangkir kopi. Suhu naik sebesar ${fn(dT,1)} °C. Anggap massa jenis larutan 1,00 g/mL dan kalor jenis 4,184 J/g·°C. ΔH netralisasi per mol air adalah …`,ob,`q = (${V1*2} g)(4,184)(${fn(dT,1)}) = ${fn(V1*2*4.184*dT,0)} J. n air = ${fn(n,3)} mol. ΔH = −q/n = ${fn(dH,1)} kJ/mol (eksotermik).`);
  }
  const f=pick(['NH4NO3','NH4Cl','KNO3','NaOH','CaCl2']),m=pick([4,5,8,10]),V=pick([75,100,150]);
  const dHs={NH4NO3:25.7,NH4Cl:14.8,KNO3:34.9,NaOH:-44.5,CaCl2:-82.8}[f],n=m/M(f),q=dHs*1000*n,dT=r2(-q/((V+m)*4.184),1),dH=-((V+m)*4.184*dT)/n/1000;
  if(Math.abs(dT)<0.8)throw new Error('r');
  const ob=numOpts(dH,v=>fs(v,1)+' kJ/mol',[-(V*4.184*dT)/n/1000,((V+m)*4.184*dT)/n/1000,-((V+m)*4.184*dT)/n,-((V+m)*dT)/n/1000,dH/2]);
  return mk(`Sebanyak ${m} g ${U(f)} dilarutkan dalam ${V} g air di dalam kalorimeter cangkir kopi. Suhu larutan ${dT<0?'turun':'naik'} ${fn(Math.abs(dT),1)} °C. Anggap kalor jenis larutan 4,184 J/g·°C dan kalorimeter tidak menyerap kalor. ΔH pelarutan ${U(f)} adalah … (M ${U(f)} = ${fn(M(f),2)} g/mol)`,ob,
    `Massa larutan = ${V} + ${m} = ${V+m} g. q_larutan = ${V+m}×4,184×(${fn(dT,1)}) = ${fn((V+m)*4.184*dT,0)} J. ΔH = −q/n = −(${fn((V+m)*4.184*dT,0)} J)/${fn(n,4)} mol = ${fs(dH,1)} kJ/mol (${dH>0?'endotermik':'eksotermik'}).`);
});
/* 3. kalorimeter bom */
const CMP=[['C6H6',49.0,-3267,'benzena'],['C2H5OH',-277.7,-1367,'etanol'],['C6H14',-198.7,-4163,'heksana'],['CH3OH',-238.7,-726,'metanol'],['C10H8',78.5,-5157,'naftalena'],['C12H22O11',-2222,-5640,'sukrosa'],['C6H12O6',-1273,-2803,'glukosa']];
const hf={CO2:-393.5,H2O:-285.8};
G.reg(6,'bomb',['h'],()=>{
  const [f,,dHc,nm]=pick(CMP),Cc=pick([8.5,9.2,10.5,11.7]),mm=M(f),m=pick([0.8,1.0,1.2,1.5]);
  const dU=dHc-0;const n=m/mm,q=-dHc*1000*n/1000;const dT=r2(q/Cc,3);
  const dUm=-Cc*dT/n;
  const ob=numOpts(dUm,v=>fn(v,0)+' kJ/mol',[-Cc*dT*mm/m*0+(-Cc*dT/ m),-Cc*dT*n,Cc*dT/n,-Cc*dT/(n*2),-Cc*dT*1000/n]);
  return mk(`Sebanyak ${fn(m,2)} g ${nm} (${U(f)}, M = ${fn(mm,2)} g/mol) dibakar sempurna dalam kalorimeter bom yang kapasitas kalornya ${fn(Cc,1)} kJ/°C. Suhu kalorimeter naik ${fn(dT,3)} °C. Perubahan energi dalam pembakaran (ΔU) per mol ${nm} adalah …`,ob,
    `q kalorimeter = C·ΔT = ${fn(Cc,1)} × ${fn(dT,3)} = ${fn(Cc*dT,2)} kJ (diserap kalorimeter, dilepas reaksi). n = ${fn(m,2)}/${fn(mm,2)} = ${fn(n,5)} mol. ΔU = −q/n = ${fn(dUm,0)} kJ/mol.`);
});
/* 4. ΔH reaksi dari ΔHf (pembakaran) */
const HF={CH4:-74.8,C2H6:-84.7,C3H8:-103.8,C4H10:-125.7,C2H4:52.3,C2H2:226.7,C6H6:49.0};
G.reg(6,'hf',['m','h'],lv=>{
  const f=pick(Object.keys(HF)),p=B.parse(f),x=p.C,y=p.H,a=x+y/4;
  const dH=x*hf.CO2+y/2*hf.H2O-HF[f];
  const k=y%2===0&&a%1===0?1:2;
  if(lv==='m'){
    const nz=v=>fn(v,2).replace(/(,\d*?)0+$/,'$1').replace(/,$/,'');
    const ob=numOpts(dH,v=>fn(v,0)+' kJ/mol',[x*hf.CO2+y/2*hf.H2O+HF[f],HF[f]-(x*hf.CO2+y/2*hf.H2O),x*hf.CO2+y*hf.H2O-HF[f],x*hf.CO2+y/2*hf.H2O,dH+2*HF[f]]);
    return mk(`Diketahui ΔH°f (kJ/mol): ${U(f)} = ${fs(HF[f],1)}; CO₂ = ${MINUS}393,5; H₂O(l) = ${MINUS}285,8. Entalpi pembakaran standar ${U(f)} (menghasilkan CO₂ dan H₂O(l)) per mol adalah …`,ob,`${U(f)} + ${nz(a)} O₂ → ${x} CO₂ + ${y/2} H₂O. ΔH = Σn·ΔH°f(produk) − Σn·ΔH°f(pereaksi) = (${x})(${MINUS}393,5) + (${y/2})(${MINUS}285,8) − (${fs(HF[f],1)}) = ${fn(dH,0)} kJ/mol.`);
  }
  const m=pick([5,10,15,20]),n=m/M(f),q=-dH*n;
  const ob=numOpts(q,v=>fn(v,1)+' kJ',[-dH/M(f)*0+dH*m/M(f)*-1*-1,-dH*m,dH*n*0+(-dH)/n,-dH*n/2,-dH*n*M(f)]);
  return mk(`Dengan data ΔH°f ${U(f)} = ${fs(HF[f],1)}; CO₂ = ${MINUS}393,5; H₂O(l) = ${MINUS}285,8 (kJ/mol), kalor yang dilepaskan pada pembakaran sempurna ${m} g ${U(f)} adalah … (${B.arOf(f)})`,ob,`ΔH pembakaran = ${x}(${MINUS}393,5) + ${y/2}(${MINUS}285,8) − (${fs(HF[f],1)}) = ${fn(dH,0)} kJ/mol. n = ${m}/${fn(M(f),2)} = ${fn(n,3)} mol → kalor dilepas = ${fn(n,3)} × ${fn(-dH,0)} = ${fn(q,1)} kJ.`);
});
/* 5. hukum Hess abstrak */
G.reg(6,'hess',['m','h'],lv=>{
  const k=pick([2,3]),h1=pick([-100,-120,-150,-180,-200,-240,-60,-90]),h2=pick([-50,-80,-110,-130,40,60,90]),h3=pick([-210,-250,-300,-170,70,110,150]);
  const t=k*h1+h2-h3,L=pickN(['A','B','C','D','X','Y','Z'],4);
  const [a,b,c,d]=L,kk=k;
  const ob=numOpts(t,v=>fs(v,0)+' kJ',[h1+h2-h3,k*h1+h2+h3,k*h1-h2-h3,k*(h1+h2)-h3,-t]);
  if(lv==='h'){
    const A2=pickN(['A','B','C','D','X','Y','Z'],4),[a2,b2,c2,d2]=A2;
    const H1=pick([-100,-120,-150,-180,-200,-90,-60]),H2=pick([-300,-250,-220,-180,150,200,260]),H3=pick([-210,-170,-130,70,110,150]);
    const T=-2*H1+H2-H3;if(T===0)throw new Error('r');
    const ob2=numOpts(T,v=>fs(v,0)+' kJ',[2*H1+H2-H3,-H1+H2-H3,-2*H1+H2+H3,-2*H1-H2-H3,-T]);
    return mk(`Diketahui:\n(1) ${b2} → ${a2}   ΔH₁ = ${fs(H1,0)} kJ\n(2) 2${b2} → ${c2}   ΔH₂ = ${fs(H2,0)} kJ\n(3) ${d2} → ${c2}   ΔH₃ = ${fs(H3,0)} kJ\nΔH untuk reaksi 2${a2} → ${d2} adalah …`,ob2,
      `Reaksi (1) harus DIBALIK lalu dikali 2: 2${a2} → 2${b2} (ΔH = −2×(${fs(H1,0)}) = ${fs(-2*H1,0)}); (2) tetap: 2${b2} → ${c2} (${fs(H2,0)}); (3) dibalik: ${c2} → ${d2} (${fs(-H3,0)}). Jumlah: ΔH = ${fs(-2*H1,0)} + ${fs(H2,0)} + ${fs(-H3,0)} = ${fs(T,0)} kJ. (Membalik reaksi = mengganti tanda ΔH; mengalikan reaksi = mengalikan ΔH.)`);
  }
  return mk(`Diketahui:\n(1) ${a} → ${b}   ΔH₁ = ${fs(h1,0)} kJ\n(2) ${k>1?k:''}${b} → ${c}   ΔH₂ = ${fs(h2,0)} kJ\n(3) ${d} → ${c}   ΔH₃ = ${fs(h3,0)} kJ\nΔH untuk reaksi ${k>1?k:''}${a} → ${d} adalah …`,ob,
    `Susun ulang: (1)×${k}: ${k}${a} → ${k}${b} (${fs(k*h1,0)}); (2): ${k}${b} → ${c} (${fs(h2,0)}); (3) dibalik: ${c} → ${d} (${fs(-h3,0)}). Jumlah: ${k}${a} → ${d}, ΔH = ${fs(k*h1,0)} + ${fs(h2,0)} + ${fs(-h3,0)} = ${fs(t,0)} kJ.`);
});
/* 6. energi ikatan */
const BE={'H–H':436,'Cl–Cl':242,'H–Cl':431,'C–H':413,'C–Cl':328,'N≡N':945,'N–H':391,'C=C':614,'C–C':348,'O=O':498,'C=O':799,'O–H':463,'C≡C':839};
const BR=[['H₂ + Cl₂ → 2HCl',[['H–H',1],['Cl–Cl',1]],[['H–Cl',2]]],['CH₄ + Cl₂ → CH₃Cl + HCl',[['C–H',1],['Cl–Cl',1]],[['C–Cl',1],['H–Cl',1]]],['N₂ + 3H₂ → 2NH₃',[['N≡N',1],['H–H',3]],[['N–H',6]]],['C₂H₄ + H₂ → C₂H₆',[['C=C',1],['H–H',1]],[['C–C',1],['C–H',2]]],['CH₄ + 2O₂ → CO₂ + 2H₂O',[['C–H',4],['O=O',2]],[['C=O',2],['O–H',4]]],['2H₂ + O₂ → 2H₂O',[['H–H',2],['O=O',1]],[['O–H',4]]],['C₂H₂ + 2H₂ → C₂H₆',[['C≡C',1],['H–H',2]],[['C–C',1],['C–H',4]]],['C₂H₄ + HCl → C₂H₅Cl',[['C=C',1],['H–Cl',1]],[['C–C',1],['C–H',1],['C–Cl',1]]]];
const sumB=l=>l.reduce((s,[b,n])=>s+BE[b]*n,0);
G.reg(6,'bond',['m','h'],lv=>{
  const [eq,br,fo]=pick(BR),dH=sumB(br)-sumB(fo);
  if(lv==='m'){
    const ob=numOpts(dH,v=>fs(v,0)+' kJ',[-dH,sumB(br)+sumB(fo),sumB(br),sumB(fo),dH+BE[br[0][0]]]);
    const tbl=[...new Set(br.concat(fo).map(x=>x[0]))].map(b=>`${b} = ${BE[b]}`).join('; ');
    return mk(`Dengan energi ikatan rata-rata (kJ/mol): ${tbl}, perkiraan ΔH reaksi ${eq} adalah …`,ob,`ΔH = Σ energi ikatan putus − Σ energi ikatan terbentuk. Putus: ${br.map(([b,n])=>n+'×'+b).join(' + ')} = ${sumB(br)} kJ. Terbentuk: ${fo.map(([b,n])=>n+'×'+b).join(' + ')} = ${sumB(fo)} kJ. ΔH = ${sumB(br)} − ${sumB(fo)} = ${fs(dH,0)} kJ.`);
  }
  const [ub,un]=pick(fo),rest=sumB(fo)-BE[ub]*un,eb=BE[ub];
  const ob=numOpts(eb,v=>fn(v,0)+' kJ/mol',[(sumB(br)+dH-rest)/un,(sumB(br)-dH-rest),(sumB(br)-dH-rest)/(un+1),(sumB(br)+dH)/un,eb+100]);
  const tbl=[...new Set(br.concat(fo).map(x=>x[0]))].filter(b=>b!==ub).map(b=>`${b} = ${BE[b]}`).join('; ');
  return mk(`Reaksi ${eq} memiliki ΔH = ${fs(dH,0)} kJ. Jika energi ikatan (kJ/mol): ${tbl}${tbl?'':'—'}, energi ikatan rata-rata ${ub} adalah …`,ob,`ΔH = Σ putus − Σ terbentuk → Σ terbentuk = ${sumB(br)} − (${fs(dH,0)}) = ${sumB(br)-dH}. Bagian yang diketahui = ${rest}, sisa untuk ${un}×${ub} = ${sumB(br)-dH-rest} → ${ub} = ${fn(eb,0)} kJ/mol.`);
});
/* 7. hukum I */
G.reg(6,'first',['e','m'],lv=>{
  if(lv==='e'){
    const q=pick([100,150,200,300,-120,-250]),w=pick([-50,-80,40,60,90,-30]),du=q+w;
    const ob=numOpts(du,v=>fs(v,0)+' J',[q-w,-q-w,w-q,q*w*0+q,w]);
    return mk(`Sistem ${q>0?'menyerap':'melepas'} kalor ${Math.abs(q)} J dan kerja yang terlibat w = ${fs(w,0)} J (w positif bila kerja dilakukan pada sistem). Perubahan energi dalam ΔU adalah …`,ob,`Hukum I: ΔU = q + w = ${fs(q,0)} + (${fs(w,0)}) = ${fs(du,0)} J.`);
  }
  const P=pick([1,2,3,0.5]),dV=pick([2,3,5,10]),q=pick([500,800,1000,1500]),w=-P*dV*101.3,du=q+w;
  const ob=numOpts(du,v=>fs(v,0)+' J',[q+P*dV*101.3,q-P*dV,q+P*dV,q-w*0+q,P*dV*101.3]);
  return mk(`Gas mengembang melawan tekanan luar tetap ${fn(P,1)} atm sehingga volume bertambah ${dV} L, sambil menyerap kalor ${q} J. Perubahan energi dalam gas ≈ … (1 L·atm = 101,3 J)`,ob,`w = −P_luar ΔV = −${fn(P,1)}×${dV} = ${fn(-P*dV,1)} L·atm = ${fn(w,0)} J. ΔU = q + w = ${q} + (${fn(w,0)}) = ${fs(du,0)} J.`);
});
/* 8. ΔH vs ΔU */
const DN=[['N₂(g) + 3H₂(g) → 2NH₃(g)',-2],['2CO(g) + O₂(g) → 2CO₂(g)',-1],['CaCO₃(s) → CaO(s) + CO₂(g)',1],['2H₂O₂(l) → 2H₂O(l) + O₂(g)',1],['C₂H₄(g) + H₂(g) → C₂H₆(g)',-1],['2H₂(g) + O₂(g) → 2H₂O(l)',-3],['PCl₅(g) → PCl₃(g) + Cl₂(g)',1]];
G.reg(6,'dhdu',['h'],()=>{
  const [eq,dn]=pick(DN),T=pick([298,400,500,600]),dU=pick([-92,-120,-180,-566,-285,90,178,60]),dH=dU+dn*8.314*T/1000;
  const ob=numOpts(dH,v=>fs(v,1)+' kJ',[dU-dn*8.314*T/1000,dU+dn*8.314*T,dU+Math.abs(dn)*8.314*T/1000,dU,dU+dn*0.08206*T]);
  return mk(`Pada ${T} K, ΔU reaksi ${eq} = ${fs(dU,0)} kJ. Nilai ΔH reaksi tersebut adalah … (R = 8,314 J/mol·K)`,ob,`ΔH = ΔU + Δn_gas·RT, Δn_gas = ${dn>0?'+':MINUS}${Math.abs(dn)}. ΔH = ${fs(dU,0)} + (${dn})(8,314×10⁻³)(${T}) = ${fs(dH,1)} kJ.`);
});
/* 9. Gibbs */
G.reg(6,'gibbs',['h'],()=>{
  const dH=pick([-92,-180,-45,60,120,178,-280]),dS=pick([-200,-120,-75,80,150,160,250]),T=pick([298,350,500,800]),dG=dH-T*dS/1000;
  const ob=numOpts(dG,v=>fs(v,1)+' kJ',[dH-T*dS,dH+T*dS/1000,dH-dS/1000,-dG,dH-T*dS/100]);
  return mk(`Suatu reaksi memiliki ΔH = ${fs(dH,0)} kJ dan ΔS = ${fs(dS,0)} J/K. Nilai ΔG pada ${T} K adalah …`,ob,`ΔG = ΔH − TΔS. Ubah ΔS ke kJ/K: ${fs(dS,0)} J/K = ${fn(dS/1000,3)} kJ/K. ΔG = ${fs(dH,0)} − (${T})(${fn(dS/1000,3)}) = ${fs(dG,1)} kJ → ${dG<0?'spontan':'tidak spontan'}.`);
});
/* 10. HOTS: suhu balik spontanitas */
G.reg(6,'tswitch',['x'],()=>{
  const pos=ri(0,1),dH=pos?pick([40,60,90,120,178,200]):pick([-40,-60,-90,-120,-180]),dS=pos?pick([100,150,200,250,160]):pick([-100,-150,-200,-250,-160]),Ts=r2(Math.abs(dH)*1000/Math.abs(dS),0);
  const ct=pos?`spontan pada T > ${fn(Ts,0)} K`:`spontan pada T < ${fn(Ts,0)} K`;
  const ob=build(ct,[pos?`spontan pada T < ${fn(Ts,0)} K`:`spontan pada T > ${fn(Ts,0)} K`,`spontan pada T > ${fn(Math.round(Math.abs(dH)/Math.abs(dS)*10)/10*1,1)} K`,`spontan pada semua suhu`,`tidak spontan pada semua suhu`,pos?`spontan pada T < ${fn(Math.round(Ts/1000*10)/10,1)} K`:`spontan pada T > ${fn(Math.round(Ts*1.5),0)} K`]);
  return mk(`Suatu reaksi memiliki ΔH = ${fs(dH,0)} kJ dan ΔS = ${fs(dS,0)} J/K (dianggap tidak bergantung suhu). Pernyataan yang benar mengenai spontanitas reaksi adalah …`,ob,
    `ΔG = ΔH − TΔS = 0 pada T = ΔH/ΔS = ${fn(Math.abs(dH)*1000,0)} J/${fn(Math.abs(dS),0)} J/K = ${fn(Ts,0)} K (ΔH harus diubah ke J). ${pos?'ΔH > 0 dan ΔS > 0: ΔG negatif bila TΔS > ΔH, yaitu pada suhu tinggi (T > '+fn(Ts,0)+' K).':'ΔH < 0 dan ΔS < 0: ΔG negatif bila |ΔH| > T|ΔS|, yaitu pada suhu rendah (T < '+fn(Ts,0)+' K).'}`);
});
/* 11. HOTS: ΔHf dari kalorimeter bom */
G.reg(6,'bomb_hf',['x'],()=>{
  const [f,hfx,dHc,nm]=pick(CMP.slice(0,5)),p=B.parse(f),x=p.C,y=p.H,z=p.O||0,Cc=pick([8.5,9.5,10.5,12.0]),mm=M(f),ms=pick([1.0,1.2,1.5]);
  const dn=x-(x+y/4-z/2),n=ms/mm,dTr=r2((-dHc*n+ (dn*8.314*298/1000)*n*0)/Cc*0+(-(dHc-dn*8.314*298/1000))*n/Cc,3);
  const dU=-Cc*dTr/n,dH=dU+dn*8.314*298/1000,hfx2=x*hf.CO2+y/2*hf.H2O-dH;
  const ob=numOpts(hfx2,v=>fs(v,0)+' kJ/mol',[x*hf.CO2+y/2*hf.H2O-dU,x*hf.CO2+y/2*hf.H2O+dH,dH-(x*hf.CO2+y/2*hf.H2O),-hfx2,x*hf.CO2+y*hf.H2O-dH]);
  return mk(`Sebanyak ${fn(ms,2)} g ${nm} (${U(f)}, M = ${fn(mm,2)} g/mol) dibakar sempurna dalam kalorimeter bom (C = ${fn(Cc,1)} kJ/°C) pada 298 K; suhu naik ${fn(dTr,3)} °C. Produk: CO₂(g) dan H₂O(l). Diketahui ΔH°f CO₂ = ${MINUS}393,5 dan H₂O(l) = ${MINUS}285,8 kJ/mol. Perkirakan ΔH°f ${nm} (R = 8,314 J/mol·K)`,ob,
    `q = ${fn(Cc,1)}×${fn(dTr,3)} = ${fn(Cc*dTr,2)} kJ; n = ${fn(n,5)} mol → ΔU = ${fn(dU,0)} kJ/mol. Δn_gas = ${x} − (${x} + ${y}/4 − ${z}/2) = ${fn(dn,2)} → ΔH = ΔU + Δn·RT = ${fn(dH,0)} kJ/mol. ΔH°f = Σ ΔH°f produk − ΔH_c = ${x}(${MINUS}393,5) + ${y/2}(${MINUS}285,8) − (${fn(dH,0)}) = ${fs(hfx2,0)} kJ/mol.`);
});
/* 12. HOTS: pemuaian isoterm */
G.reg(6,'isoth',['x'],()=>{
  const P=pick([1,2,3,5]),dV=pick([2,4,5,10]),w=-P*dV*101.3;
  const A=[`q = +${fn(-w,0)} J (menyerap kalor), ΔU = 0`,`q = ${MINUS}${fn(-w,0)} J (melepas kalor), ΔU = 0`,`q = 0, ΔU = ${MINUS}${fn(-w,0)} J`,`q = +${fn(-w,0)} J, ΔU = +${fn(-w,0)} J`];
  const ob=build(A[0],A.slice(1));
  return mk(`Satu mol gas ideal memuai secara isoterm melawan tekanan luar tetap ${P} atm sehingga volumenya bertambah ${dV} L (1 L·atm = 101,3 J). Pernyataan yang benar mengenai q dan ΔU adalah …`,ob,`Gas ideal isoterm: energi dalam hanya bergantung suhu → ΔU = 0. Kerja oleh sistem w = −PΔV = −${P}×${dV}×101,3 = ${MINUS}${fn(-w,0)} J. ΔU = q + w = 0 → q = −w = +${fn(-w,0)} J (sistem menyerap kalor sebesar kerja yang dilakukannya).`);
});
})();
