/* Topik 4 — Redoks */
(function(){
'use strict';
const G=window.GEN,H=G.H,B=G.B,{ri,pick,pickN,shuffle,U,fn,fs,build,numOpts,intOpts,mk,MINUS}=H;
const M=B.mass,r2=(x,d)=>Math.round(x*Math.pow(10,d))/Math.pow(10,d);
const fr=x=>{if(Math.abs(x-Math.round(x))<1e-9){const v=Math.round(x);return v>0?'+'+v:v<0?MINUS+(-v):'0'}
  if(Math.abs(x*2-Math.round(x*2))<1e-9)return(x>0?'+':MINUS)+fn(Math.abs(x),1);
  const n=Math.round(x*3);return(x>0?'+':MINUS)+Math.abs(n)+'/3'};
/* 1. bilangan oksidasi */
const OX=[
 ['KMnO4',0,'Mn',{K:1,O:-2},1],['K2Cr2O7',0,'Cr',{K:1,O:-2},1],['SO4^2-',-2,'S',{O:-2},1],['NO3^-',-1,'N',{O:-2},1],['NH4^+',1,'N',{H:1},1],['ClO3^-',-1,'Cl',{O:-2},1],['H3PO4',0,'P',{H:1,O:-2},1],['MnO4^2-',-2,'Mn',{O:-2},1],['Cr2O7^2-',-2,'Cr',{O:-2},1],['HNO3',0,'N',{H:1,O:-2},1],
 ['Na2S2O3',0,'S',{Na:1,O:-2},2],['H2SO3',0,'S',{H:1,O:-2},1],['NaHCO3',0,'C',{Na:1,H:1,O:-2},1],['CuSO4',0,'Cu',{S:6,O:-2},1],['KClO4',0,'Cl',{K:1,O:-2},1],['Cr(OH)3',0,'Cr',{H:1,O:-2},1],['IO3^-',-1,'I',{O:-2},1],
 ['H2O2',0,'O',{H:1},2],['NaH',0,'H',{Na:1},1],['Fe3O4',0,'Fe',{O:-2},3],['S4O6^2-',-2,'S',{O:-2},4],['CaC2',0,'C',{Ca:2},2],['OF2',0,'O',{F:-1},1],['C2H5OH',0,'C',{H:1,O:-2},2],['BaO2',0,'O',{Ba:2},2]];
const lvOX={e:[0,10],m:[10,17],h:[17,25]};
G.reg(4,'ox',['e','m','h'],lv=>{
  const [a,b]=lvOX[lv],[sp,ch,t,known]=pick(OX.slice(a,b));
  const fm=sp.replace(/\^.*$/,''),p=B.parse(fm),tk=Object.keys(known).reduce((s,k)=>s+known[k]*p[k],0),x=(ch-tk)/p[t];
  const ct=fr(x),opts=[x+1,x-1,-x,x*p[t],x+2,x-2,x/2].map(fr);
  const ob=build(ct,opts.filter(o=>o!==ct));
  const kn=Object.keys(known).map(k=>`${k} = ${fr(known[k])}`).join(', ');
  return mk(`Bilangan oksidasi ${t} dalam ${U(sp)} adalah …${(sp==='H2O2'||sp==='NaH'||sp==='BaO2'||sp==='CaC2'||sp==='OF2')?' (perhatikan pengecualian aturan umum)':''}`,ob,
    `Jumlah bilangan oksidasi semua atom = muatan spesies (${ch}). ${kn}: ${p[t]>1?p[t]+'·':''}x ${tk>=0?'+':'−'} ${Math.abs(tk)} = ${ch} → x = ${ct}${p[t]>1&&Math.abs(x-Math.round(x))>1e-9?' (bilangan oksidasi rata-rata)':''}.`);
});
/* 2. oksidator/reduktor */
const RD=[['Zn + CuSO4 → ZnSO4 + Cu','CuSO4','Zn'],['Cl2 + 2KBr → 2KCl + Br2','Cl2','KBr'],['Fe2O3 + 3CO → 2Fe + 3CO2','Fe2O3','CO'],['MnO2 + 4HCl → MnCl2 + Cl2 + 2H2O','MnO2','HCl'],['2H2S + SO2 → 3S + 2H2O','SO2','H2S'],['Cu + 4HNO3 → Cu(NO3)2 + 2NO2 + 2H2O','HNO3','Cu'],['Zn + 2HCl → ZnCl2 + H2','HCl','Zn'],['2Mg + O2 → 2MgO','O2','Mg'],['2KMnO4 + 5H2O2 + 3H2SO4 → 2MnSO4 + 5O2 + K2SO4 + 8H2O','KMnO4','H2O2'],['Cl2 + 2NaOH → NaCl + NaClO + H2O',null,null]];
G.reg(4,'agent',['e','m'],lv=>{
  const E=pick(RD.slice(0,9)),[eq,ox,re]=E,sp=eq.split(/ [+→] /).map(s=>s.replace(/^\d+/,'')).filter((v,i,a)=>a.indexOf(v)===i);
  const askOx=ri(0,1),ct=askOx?ox:re;
  const extra=['H2O','H2SO4','NaOH','KCl','N2','CO2','Br2'].filter(x=>sp.indexOf(x)<0);
  const cand=sp.filter(x=>x!==ct).concat(extra);
  const ob=build(U(ct),cand.map(U));
  return mk(`Pada reaksi redoks ${U(eq)}, yang bertindak sebagai ${askOx?'oksidator (pengoksidasi)':'reduktor (pereduksi)'} adalah …`,ob,
    `${askOx?`Oksidator mengalami reduksi (bilangan oksidasi turun) — dalam ${U(eq)} itu ${U(ct)}.`:`Reduktor mengalami oksidasi (bilangan oksidasi naik) — dalam ${U(eq)} itu ${U(ct)}.`} Periksa perubahan bilangan oksidasi tiap unsur.`);
});
/* 3. penyetaraan setengah reaksi/ion-elektron (suasana asam) */
const EQ=[
 ['MnO4^- + Fe^2+ → Mn^2+ + Fe^3+',[1,5,8,1,5,4],5],['Cr2O7^2- + Fe^2+ → Cr^3+ + Fe^3+',[1,6,14,2,6,7],6],['MnO4^- + H2C2O4 → Mn^2+ + CO2',[2,5,6,2,10,8],10],['Cr2O7^2- + SO3^2- → Cr^3+ + SO4^2-',[1,3,8,2,3,4],6],['MnO4^- + SO3^2- → Mn^2+ + SO4^2-',[2,5,6,2,5,3],10],['MnO4^- + I^- → Mn^2+ + I2',[2,10,16,2,5,8],10],['Cr2O7^2- + I^- → Cr^3+ + I2',[1,6,14,2,3,7],6],['ClO3^- + Fe^2+ → Cl^- + Fe^3+',[1,6,6,1,6,3],6],['NO3^- + Fe^2+ → NO + Fe^3+',[1,3,4,1,3,2],3],['MnO4^- + H2O2 → Mn^2+ + O2',[2,5,6,2,5,8],10]];
/* koefisien: oksidator, reduktor, H+, hasil-oks (produk 1), hasil-red (produk 2), H2O */
G.reg(4,'balance',['m','h'],lv=>{
  const [eq,c,e]=pick(EQ),what=lv==='m'?pick(['H+','H2O']):pick(['e','H+']);
  const val=what==='H+'?c[2]:what==='H2O'?c[5]:e;
  const ob=intOpts(val,null,[val+1,val-1,val*2,Math.round(val/2),val+2,val-2],1,40);
  const label=what==='H+'?'ion H⁺':what==='H2O'?'H₂O':'elektron yang dipindahkan (total)';
  return mk(`Reaksi berikut berlangsung dalam suasana asam: ${U(eq)}. Setelah disetarakan dengan koefisien bilangan bulat terkecil, ${lv==='m'?'koefisien':'jumlah'} ${label} adalah …`,ob,
    `Pisahkan setengah reaksi oksidasi dan reduksi, setarakan atom (O dengan H₂O, H dengan H⁺) dan muatan (dengan e⁻), samakan jumlah elektron lalu jumlahkan. Persamaan setara: oksidator ${c[0]}, reduktor ${c[1]}, H⁺ ${c[2]}, H₂O ${c[5]}.`);
});
/* 4. titrasi redoks */
const TIT=[['KMnO4','Fe^2+',1,5,'FeSO4'],['KMnO4','H2C2O4',2,5,'asam oksalat'],['KMnO4','H2O2',2,5,'H₂O₂'],['KMnO4','SO3^2-',2,5,'Na₂SO₃'],['K2Cr2O7','Fe^2+',1,6,'FeSO4'],['K2Cr2O7','I^-',1,6,'KI']];
G.reg(4,'titrredox',['m','h'],lv=>{
  const [t,a,nt,na,nm]=pick(lv==='m'?TIT.slice(0,2):TIT),Mt=pick([0.02,0.05,0.1]),Vt=r2(ri(100,300)/10,1),Va=pick([10,20,25]);
  const Ma=Mt*Vt*na/nt/Va;
  if(lv==='m'){
    const ob=numOpts(Ma,v=>fn(v,4)+' M',[Mt*Vt/Va,Mt*Vt*nt/na/Va,Mt*Vt*(na+nt)/Va,Mt*Vt*na/Va,Mt*Vt*na/nt/Va*2]);
    return mk(`Sebanyak ${Va} mL larutan ${a==='Fe^2+'?'Fe²⁺':'H₂C₂O₄'} dititrasi dengan ${U(t)} ${fn(Mt,3)} M dalam suasana asam dan memerlukan ${fn(Vt,1)} mL titran. Konsentrasi larutan ${a==='Fe^2+'?'Fe²⁺':'H₂C₂O₄'} adalah … (perbandingan mol oksidator : reduktor = ${nt} : ${na})`,ob,
      `mmol titran = ${fn(Mt,3)}×${fn(Vt,1)} = ${fn(Mt*Vt,3)}; mmol analit = ${fn(Mt*Vt,3)} × ${na}/${nt} = ${fn(Mt*Vt*na/nt,3)} → M = ${fn(Ma,4)} M.`);
  }
  const pcFe=a==='Fe^2+'?1:0;
  if(a==='Fe^2+'){
    const ms=pick([0.4,0.5,0.6,0.8]),pc=Mt*Vt*na/nt*55.85/1000/ms*100;
    const ob=numOpts(pc,v=>fn(v,1)+'%',[pc/5,pc*5,pc*2,pc/ (na/nt),pc*na/nt/ (na/nt)*0+Mt*Vt*55.85/1000/ms*100]);
    return mk(`Sebanyak ${fn(ms,2)} g bijih besi dilarutkan dalam asam, seluruh besi direduksi menjadi Fe²⁺, lalu dititrasi dengan ${U(t)} ${fn(Mt,3)} M (${nt} ${U(t)} bereaksi dengan ${na} Fe²⁺). Titran yang diperlukan ${fn(Vt,1)} mL. Kadar Fe dalam bijih adalah … (Ar Fe = 55,85)`,ob,
      `mmol titran = ${fn(Mt*Vt,3)} → mmol Fe²⁺ = ${fn(Mt*Vt*na/nt,3)} → massa Fe = ${fn(Mt*Vt*na/nt*55.85/1000,4)} g → kadar = ${fn(pc,1)}%.`);
  }
  const ob=numOpts(Ma,v=>fn(v,4)+' M',[Mt*Vt/Va,Mt*Vt*nt/na/Va,Mt*Vt*na/Va*2,Mt*Vt*(na+nt)/Va]);
  return mk(`Sebanyak ${Va} mL larutan ${nm} dititrasi dengan ${U(t)} ${fn(Mt,3)} M dan memerlukan ${fn(Vt,1)} mL (${nt} ${U(t)} bereaksi dengan ${na} ${U(a)}). Konsentrasi larutan adalah …`,ob,`mmol analit = ${fn(Mt*Vt,3)} × ${na}/${nt} = ${fn(Mt*Vt*na/nt,3)} → M = ${fn(Ma,4)} M.`);
});
/* 5. deret keaktifan */
const AS=['K','Ca','Na','Mg','Al','Zn','Fe','Ni','Sn','Pb','H','Cu','Ag','Au'];
const ac={K:'K',Ca:'Ca',Na:'Na',Mg:'Mg',Al:'Al',Zn:'Zn',Fe:'Fe',Ni:'Ni',Sn:'Sn',Pb:'Pb',Cu:'Cu',Ag:'Ag',Au:'Au'};
const sp=m=>({K:'K^+',Ca:'Ca^2+',Na:'Na^+',Mg:'Mg^2+',Al:'Al^3+',Zn:'Zn^2+',Fe:'Fe^2+',Ni:'Ni^2+',Sn:'Sn^2+',Pb:'Pb^2+',Cu:'Cu^2+',Ag:'Ag^+',Au:'Au^3+'}[m]);
G.reg(4,'activity',['e','m'],lv=>{
  if(lv==='e'){
    const ab=pick(['Zn','Mg','Fe','Al','Ni']),be=pickN(['Cu','Ag','Au'],3),ct=`${ab} + HCl encer`;
    const ob=build(ct,be.map(m=>`${m} + HCl encer`));
    return mk(`Dari kombinasi logam dan asam berikut, yang menghasilkan gas hidrogen adalah …`,ob,`Logam di sebelah kiri H dalam deret keaktifan (K Ca Na Mg Al Zn Fe Ni Sn Pb H Cu Ag Au) dapat mereduksi H⁺ menjadi H₂. ${ab} berada di atas H, sedangkan Cu, Ag, dan Au di bawah H.`);
  }
  const i=ri(0,AS.length-1),cands=AS.filter(x=>x!=='H');
  let a,b;for(let k=0;k<50;k++){a=pick(cands);b=pick(cands);if(AS.indexOf(a)<AS.indexOf(b))break}
  const good=`${a} dimasukkan ke larutan ${U(sp(b))}`;
  const w=[];for(let k=0;k<20;k++){let c=pick(cands),d=pick(cands);if(AS.indexOf(c)>AS.indexOf(d))w.push(`${c} dimasukkan ke larutan ${U(sp(d))}`)}
  const ob=build(good,w.filter(x=>x!==good));
  return mk(`Berdasarkan deret keaktifan logam, reaksi yang BERLANGSUNG spontan adalah …`,ob,`Logam yang lebih aktif (lebih kiri dalam deret) mendesak ion logam yang kurang aktif. ${a} lebih aktif dari ${b}, jadi ${a} + ${U(sp(b))} → ion ${a} + ${b}. Pilihan lain menempatkan logam kurang aktif pada ion logam yang lebih aktif (tidak bereaksi).`);
});
/* 6. HOTS: iodometri dikromat */
G.reg(4,'iodometry',['x'],()=>{
  const m=pick([0.2,0.25,0.3,0.4]),p0=pick([0.9,0.92,0.95,0.97,0.98]),Mt=pick([0.05,0.1]);
  const Vt=r2(m*p0/294.18*6/Mt*1000,1),p=(Mt*Vt/6)*294.18/1000/m*100;
  const ob=numOpts(p,v=>fn(v,1)+'%',[p*2,p/2,p*6/3,p*6,p/3]);
  return mk(`Sebanyak ${fn(m,3)} g sampel K₂Cr₂O₇ tidak murni dilarutkan, ditambah KI berlebih dalam suasana asam (Cr₂O₇²⁻ + 6I⁻ + 14H⁺ → 2Cr³⁺ + 3I₂ + 7H₂O). I₂ yang terbentuk dititrasi dengan Na₂S₂O₃ ${fn(Mt,2)} M (I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻) dan memerlukan ${fn(Vt,1)} mL. Kemurnian K₂Cr₂O₇ dalam sampel adalah … (M K₂Cr₂O₇ = 294,18 g/mol)`,ob,
    `1 Cr₂O₇²⁻ → 3 I₂ → 6 S₂O₃²⁻. mmol S₂O₃²⁻ = ${fn(Mt*Vt,3)} → mmol Cr₂O₇²⁻ = ${fn(Mt*Vt,3)}/6 = ${fn(Mt*Vt/6,4)} → massa = ${fn(Mt*Vt/6*294.18/1000,4)} g → kemurnian = ${fn(p,1)}%.`);
});
/* 7. HOTS: Fe²⁺ dan Fe³⁺ dalam campuran */
G.reg(4,'fe23',['x'],()=>{
  const Mt=pick([0.02,0.05,0.1]),V1=r2(ri(100,250)/10,1),V2=r2(V1+ri(60,200)/10,1),Va=25;
  const f2=5*Mt*V1/Va,ft=5*Mt*V2/Va,f3=ft-f2;
  const ob=numOpts(f3,v=>fn(v,4)+' M',[ft,f2,ft+f2,5*Mt*(V2-V1)/Va/5,f3/5]);
  return mk(`Larutan mengandung Fe²⁺ dan Fe³⁺. Sebanyak ${Va} mL dititrasi langsung dengan KMnO₄ ${fn(Mt,3)} M dan memerlukan ${fn(V1,1)} mL. Sebanyak ${Va} mL lain direduksi (seluruh Fe³⁺ → Fe²⁺) lalu dititrasi dengan KMnO₄ yang sama dan memerlukan ${fn(V2,1)} mL. Konsentrasi Fe³⁺ dalam larutan awal adalah … (MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O)`,ob,
    `Titrasi 1: Fe²⁺ = 5×${fn(Mt,3)}×${fn(V1,1)}/${Va} = ${fn(f2,4)} M. Titrasi 2: Fe total = 5×${fn(Mt,3)}×${fn(V2,1)}/${Va} = ${fn(ft,4)} M. Fe³⁺ = total − Fe²⁺ = ${fn(f3,4)} M.`);
});
})();
