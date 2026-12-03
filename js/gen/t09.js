/* Generator topik 9 — VSEPR & kepolaran molekul */
(function(){
'use strict';
const G=window.GEN,H=G.H,{ri,pick,pickN,shuffle,U,build,intOpts,mk}=H;

/* geometri berdasarkan AXnEm */
const SH={
  '2,0':{sh:'linear',ang:'180°',hy:'sp',dom:'linear',sym:true},
  '3,0':{sh:'segitiga planar',ang:'120°',hy:'sp²',dom:'segitiga planar',sym:true},
  '2,1':{sh:'bengkok (V)',ang:'sedikit < 120°',hy:'sp²',dom:'segitiga planar'},
  '4,0':{sh:'tetrahedral',ang:'109,5°',hy:'sp³',dom:'tetrahedral',sym:true},
  '3,1':{sh:'piramida trigonal',ang:'sedikit < 109,5°',hy:'sp³',dom:'tetrahedral'},
  '2,2':{sh:'bengkok (V)',ang:'sedikit < 109,5°',hy:'sp³',dom:'tetrahedral'},
  '5,0':{sh:'trigonal bipiramida',ang:'90°, 120°, dan 180°',hy:'sp³d',dom:'trigonal bipiramida',sym:true},
  '4,1':{sh:'jungkat-jungkit (seesaw)',ang:'sedikit < 90°, sedikit < 120°, dan sedikit < 180°',hy:'sp³d',dom:'trigonal bipiramida'},
  '3,2':{sh:'bentuk T',ang:'sedikit < 90° dan sedikit < 180°',hy:'sp³d',dom:'trigonal bipiramida'},
  '2,3':{sh:'linear',ang:'180°',hy:'sp³d',dom:'trigonal bipiramida',sym:true},
  '6,0':{sh:'oktahedral',ang:'90° dan 180°',hy:'sp³d²',dom:'oktahedral',sym:true},
  '5,1':{sh:'piramida segiempat',ang:'sedikit < 90° dan sedikit < 180°',hy:'sp³d²',dom:'oktahedral'},
  '4,2':{sh:'segiempat planar',ang:'90° dan 180°',hy:'sp³d²',dom:'oktahedral',sym:true}
};
const ALLSH=['linear','segitiga planar','bengkok (V)','tetrahedral','piramida trigonal','trigonal bipiramida','jungkat-jungkit (seesaw)','bentuk T','oktahedral','piramida segiempat','segiempat planar'];
/* [rumus, atom pusat, X, E, bendera] ; i = ion, m = terminal berbeda */
const T=[
 ['BeCl2','Be',2,0],['BeF2','Be',2,0],['CO2','C',2,0],['CS2','C',2,0],['BeBr2','Be',2,0],['HCN','C',2,0,'m'],['OCS','C',2,0,'m'],
 ['BF3','B',3,0],['BCl3','B',3,0],['BBr3','B',3,0],['SO3','S',3,0],['NO3^-','N',3,0,'i'],['CO3^2-','C',3,0,'i'],['CH2O','C',3,0,'m'],['COCl2','C',3,0,'m'],['AlCl3','Al',3,0],
 ['SO2','S',2,1],['O3','O',2,1],['NO2^-','N',2,1,'i'],['SnCl2','Sn',2,1],['SeO2','Se',2,1],['NOCl','N',2,1],
 ['CH4','C',4,0],['CCl4','C',4,0],['SiF4','Si',4,0],['SiH4','Si',4,0],['GeCl4','Ge',4,0],['NH4^+','N',4,0,'i'],['BF4^-','B',4,0,'i'],['SO4^2-','S',4,0,'i'],['ClO4^-','Cl',4,0,'i'],['PO4^3-','P',4,0,'i'],['XeO4','Xe',4,0],['CH3Cl','C',4,0,'m'],['CH2Cl2','C',4,0,'m'],['CHCl3','C',4,0,'m'],['CH2F2','C',4,0,'m'],['SiHCl3','Si',4,0,'m'],
 ['NH3','N',3,1],['PCl3','P',3,1],['NF3','N',3,1],['PH3','P',3,1],['AsH3','As',3,1],['PF3','P',3,1],['ClO3^-','Cl',3,1,'i'],['SO3^2-','S',3,1,'i'],['BrO3^-','Br',3,1,'i'],['IO3^-','I',3,1,'i'],['H3O^+','O',3,1,'i'],['XeO3','Xe',3,1],['SOCl2','S',3,1],['PBr3','P',3,1],
 ['H2O','O',2,2],['H2S','S',2,2],['OF2','O',2,2],['SCl2','S',2,2],['Cl2O','O',2,2],['SeH2','Se',2,2],['SF2','S',2,2],['NH2^-','N',2,2,'i'],
 ['PCl5','P',5,0],['PF5','P',5,0],['AsF5','As',5,0],['SbCl5','Sb',5,0],
 ['SF4','S',4,1],['SeF4','Se',4,1],['TeCl4','Te',4,1],['XeO2F2','Xe',4,1],['IF4^+','I',4,1,'i'],['SCl4','S',4,1],
 ['ClF3','Cl',3,2],['BrF3','Br',3,2],['ICl3','I',3,2],['XeF3^+','Xe',3,2,'i'],
 ['XeF2','Xe',2,3],['I3^-','I',2,3,'i'],['ICl2^-','I',2,3,'i'],['IBr2^-','I',2,3,'i'],['KrF2','Kr',2,3],
 ['SF6','S',6,0],['SeF6','Se',6,0],['TeF6','Te',6,0],['PF6^-','P',6,0,'i'],['SiF6^2-','Si',6,0,'i'],['SF5Cl','S',6,0,'m'],
 ['BrF5','Br',5,1],['ClF5','Cl',5,1],['IF5','I',5,1],['XeOF4','Xe',5,1],['XeF5^+','Xe',5,1,'i'],['TeF5^-','Te',5,1,'i'],
 ['XeF4','Xe',4,2],['ICl4^-','I',4,2,'i'],['BrF4^-','Br',4,2,'i']
].map(a=>({f:a[0],c:a[1],X:a[2],E:a[3],ion:a[4]==='i',mixed:a[4]==='m',key:a[2]+','+a[3],g:SH[a[2]+','+a[3]]}));
const polar=s=>s.mixed||!s.g.sym;
const isE=s=>s.X+s.E<=4&&(s.X+s.E)>=2&&!(s.X===2&&s.E===1&&false);
const EASY=T.filter(s=>['2,0','3,0','4,0','3,1','2,2','2,1'].indexOf(s.key)>=0);
const HARD=T.filter(s=>['4,1','3,2','2,3','5,1','4,2'].indexOf(s.key)>=0);
const nm=s=>s.ion?'ion':'molekul';
const why=s=>`${U(s.f)}: atom pusat ${s.c} punya ${s.X} domain ikatan (X) dan ${s.E} pasangan bebas (E) → AX${s.X>1?s.X:''}${s.E?'E'+(s.E>1?s.E:''):''}; geometri domain ${s.g.dom}, bentuk ${s.g.sh}`;
window.GEN.SP9=T;window.GEN.SH9=SH;

G.reg(9,'shape',['e','m','h'],lv=>{
  const s=pick(lv==='e'?EASY:lv==='m'?T:HARD);
  const ob=build(s.g.sh,ALLSH.filter(x=>x!==s.g.sh));
  return mk(`Bentuk ${nm(s)} ${U(s.f)} adalah …`,ob,`${why(s)}.`);
});
G.reg(9,'domain',['e','m','h'],lv=>{
  const s=pick(lv==='e'?EASY:lv==='m'?T:HARD),{X,E}=s;
  const ob=build(`${X} dan ${E}`,[`${X+E} dan 0`,`${X} dan ${E+1}`,`${Math.max(1,X-1)} dan ${E+1}`,`${X+1} dan ${Math.max(0,E-1)}`,`${X} dan ${Math.max(0,E-1)}`,`${E} dan ${X}`,`${X+1} dan ${E}`,`${X-1<1?X+2:X-1} dan ${E}`]);
  return mk(`${U(s.f)} memiliki … domain ikatan dan … domain nonikatan (pasangan bebas) pada atom pusatnya.`,ob,`${why(s)}. Ikatan rangkap dihitung sebagai satu domain. Jawab: ${X} dan ${E}.`);
});
G.reg(9,'angle',['e','m','h'],lv=>{
  const s=pick(lv==='e'?EASY.filter(x=>x.key!=='2,1'&&x.key!=='2,2'):lv==='m'?T.filter(x=>x.key!=='4,1'&&x.key!=='3,2'):HARD);
  const pool=Object.keys(SH).map(k=>SH[k].ang);
  const ob=build(s.g.ang,pool.filter(x=>x!==s.g.ang));
  return mk(`Sudut ikatan X–${s.c}–X pada ${nm(s)} ${U(s.f)} adalah …`,ob,`${why(s)}. Sudut ikatan: ${s.g.ang}${s.E?' (pasangan bebas menolak lebih kuat sehingga sudut mengecil)':''}.`);
});
G.reg(9,'polar',['e','m','h'],lv=>{
  const base=T.filter(s=>!s.ion);
  const pool=lv==='e'?base.filter(s=>s.g&&['2,0','3,0','4,0','3,1','2,2','2,1'].indexOf(s.key)>=0&&!s.mixed):base;
  const wantPolar=ri(0,1)===1;
  const P=pool.filter(polar),N=pool.filter(s=>!polar(s));
  for(let k=0;k<50;k++){
    const a=pick(wantPolar?P:N),w=pickN(wantPolar?N:P,3);
    const all=[a].concat(w);if(new Set(all.map(x=>x.f)).size<4)continue;
    const ob=build(U(a.f),w.map(x=>U(x.f)));
    return mk(`Molekul ${wantPolar?'polar':'nonpolar'} di antara berikut adalah …`,ob,
      all.map(x=>`${U(x.f)}: ${x.g.sh} → ${polar(x)?'polar':'nonpolar'}${x.mixed?' (atom terminal berbeda, momen dipol tidak saling meniadakan)':(!x.g.sym?' (bentuk tak simetris)':' (simetris, momen dipol saling meniadakan)')}`).join('; ')+`.`);
  }
  throw new Error('retry');
});
G.reg(9,'odd',['m','h'],lv=>{
  const byKey={};T.filter(s=>!s.mixed).forEach(s=>{(byKey[s.key]=byKey[s.key]||[]).push(s)});
  const keys=Object.keys(byKey).filter(k=>byKey[k].length>=3);
  for(let k=0;k<100;k++){
    const kA=pick(keys),kB=pick(Object.keys(byKey));
    const A=byKey[kA],B=byKey[kB];
    if(SH[kA].sh===SH[kB].sh)continue;
    const three=pickN(A,3),one=pick(B);
    const ob=build(U(one.f),three.map(x=>U(x.f)));
    return mk('Spesi yang bentuknya BERBEDA dari tiga spesi lainnya adalah …',ob,
      three.map(x=>`${U(x.f)} = ${x.g.sh}`).join('; ')+`; sedangkan ${U(one.f)} = ${one.g.sh} (AX${one.X}${one.E?'E'+(one.E>1?one.E:''):''}).`);
  }
  throw new Error('retry');
});
})();
