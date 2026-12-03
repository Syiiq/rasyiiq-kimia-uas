(function(){
'use strict';
const T=window.TOPICS.slice().sort((a,b)=>a.no-b.no);
const BYID={};T.forEach(t=>BYID[t.id]=t);
const $=(s,r)=>(r||document).querySelector(s), $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
const app=$('#app');
const F=window.fmt;
const _sent=h=>String(h).split(/(?<=[\.\)])\s+(?=[A-ZΔ]|<b>)/).map(x=>x.trim()).filter(Boolean);
const fmtDK=h=>{const a=String(h).split(/;\s+|<br>\s*|\n/).map(x=>x.trim().replace(/[\.;]$/,'')).filter(Boolean);return '<ul class="dkl">'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>'};
const fmtJB=h=>_sent(String(h).replace(/<br>\s*/g,'\n').replace(/\n+/g,'\n').split('\n').join(' ¶ ')).flatMap(x=>x.split(' ¶ ')).map(x=>x.trim()).filter(Boolean).map(x=>'<div class="jl">'+x+'</div>').join('');
const fmtSol=h=>{
  h=String(h==null?'':h).replace(/(?!^)(<b>(?:Diketahui|Ditanya|Dijawab):<\/b>)/g,'<br>$1');
  return h.split(/<br>\s*/).filter(x=>x.trim()).map(seg=>{
    const m=seg.match(/^<b>(Diketahui|Ditanya|Dijawab):<\/b>\s*(.*)$/s);
    if(m){
      const body=m[2];let inner;
      if(m[1]==='Diketahui'){const a=body.split(/;\s+|,\s+(?=[^\s,=<]{1,12}\s*[=≈])/).map(x=>x.trim().replace(/[\.;,]$/,'')).filter(Boolean);inner='<ul class="dkl">'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>'}
      else inner=_sent(body).map(x=>'<div class="jl">'+x+'</div>').join('');
      return '<div class="sl"><div class="slh">'+m[1]+'</div>'+inner+'</div>';
    }
    return '<div class="sl">'+_sent(seg).map(x=>'<div class="jl">'+x+'</div>').join('')+'</div>';
  }).join('');
};

const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
/* ---------- storage ---------- */
let P={lat:{},quiz:{},fc:{}};
try{const r=localStorage.getItem('rkq3');if(r)P=Object.assign(P,JSON.parse(r))}catch(e){}
const save=()=>{try{localStorage.setItem('rkq3',JSON.stringify(P))}catch(e){}};
const recStat=(q,ok)=>{if(!q.topic||!q.lv)return;P.gs=P.gs||{};const k=q.topic+'|'+q.lv,a=P.gs[k]||[0,0];a[1]++;if(ok)a[0]++;P.gs[k]=a;save()};
const wbDel=q=>{P.wb=(P.wb||[]).filter(x=>x.q!==q.q)};
const wbAdd=q=>{wbDel(q);P.wb.unshift({q:q.q,o:q.o,a:q.a,e:q.e,tag:q.tag,fig:q.fig,gid:q.gid,lv:q.lv,topic:q.topic});if(P.wb.length>100)P.wb.length=100};
const tipHTML=q=>{const t=window.GEN&&GEN.TIPS&&GEN.TIPS[q.gid];return t?`<div class="expl" style="margin-top:6px">💡 <b>Jebakan umum:</b> ${esc(t)}</div>`:''};
const fmtT=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const latDone=id=>(P.lat[id]||[]);
const progressOf=t=>{const n=t.latihan.length;return n?Math.round(latDone(t.id).length/n*100):0};
/* ---------- constants ---------- */
const EXAM={uas:new Date('2026-12-07T07:00:00+07:00'),up:new Date('2026-12-21T07:00:00+07:00'),uts:new Date('2026-10-10T07:00:00+07:00')};
const LATPG={'M02':[0],'M03':[1],'M04':[2],'M05':[3],'M06':[4,5],'M08':[6],'M09':[7],'M10':[8],'M11':[9],'M14':[10,11],'M18':[12,13],'M20':[14,15],'M21-Latihan-Ikatan':[16,17],'M21-Latihan-Struktur':[18,19],'M22':[20,21],'M23':[22,23]};
const PDFRANGE={molekul:[1,25],teoriikatan:[26,74],cairan:[1,42],padatan:[43,68]};
const state={tab:'materi'};
/* ---------- pack viewer ---------- */
const packCache={};
async function loadPack(name){
  if(packCache[name])return packCache[name];
  packCache[name]=(async()=>{
    const r=await fetch('packs/'+name+'.txt');if(!r.ok)throw new Error('pack '+name+' '+r.status);
    const b64=await r.text();const bin=atob(b64);const u8=new Uint8Array(bin.length);for(let q=0;q<bin.length;q++)u8[q]=bin.charCodeAt(q);const buf=u8.buffer;const dv=new DataView(buf);const hl=dv.getUint32(0,true);
    const head=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,hl)));
    let off=4+hl;const offs=head.sizes.map(s=>{const o=off;off+=s;return o});
    return{buf,sizes:head.sizes,offs,n:head.n,urls:{}};
  })();
  return packCache[name];
}
function slideURL(p,i){if(!p.urls[i]){p.urls[i]=URL.createObjectURL(new Blob([p.buf.slice(p.offs[i],p.offs[i]+p.sizes[i])],{type:'image/webp'}))}return p.urls[i]}
function mountViewer(el,name,opt){
  opt=opt||{};el.innerHTML='<div class="slides"><div class="row"><span class="chip">Memuat…</span></div></div>';
  loadPack(name).then(p=>{
    const lo=Math.max(1,(opt.range&&opt.range[0])||1),hi=Math.min(p.n,(opt.range&&opt.range[1])||p.n);
    let cur=(opt.pages&&opt.pages[0]!=null?opt.pages[0]+1:lo);if(opt.start)cur=opt.start;
    const pages=opt.pages?opt.pages.map(x=>x+1):null;
    let zoom=false;
    const total=pages?pages.length:hi-lo+1;
    el.innerHTML=`<div class="slides"><div class="row" style="margin-bottom:8px"><button class="btn sm alt" data-a="prev">${ICON('prev',20)}</button><span class="chip" data-r="pos"></span><button class="btn sm" data-a="next">${ICON('next',20)}</button><input type="number" min="1" max="${total}" data-r="go" style="width:84px" placeholder="ke…"><button class="btn sm alt" data-a="zoom">${ICON('zoom',18)} Zoom</button><span style="color:var(--ink2);font-weight:700;font-size:.85rem">${opt.label||''}</span></div><div class="view"><img data-r="img" alt="slide"></div><div class="row" style="margin-top:8px;font-size:.8rem;color:var(--ink2);font-weight:700">Tips: gunakan tombol panah kiri/kanan di keyboard.</div></div>`;
    const img=$('[data-r=img]',el),pos=$('[data-r=pos]',el);
    const idxList=pages||Array.from({length:hi-lo+1},(_,i)=>lo+i);
    let k=Math.max(0,idxList.indexOf(cur));
    const show=()=>{k=Math.max(0,Math.min(idxList.length-1,k));img.src=slideURL(p,idxList[k]-1);pos.textContent=`${k+1} / ${idxList.length}`+(pages?'':` (hal. ${idxList[k]})`);img.className=zoom?'zoom':'';[k+1,k-1].forEach(j=>{if(j>=0&&j<idxList.length){const im=new Image();im.src=slideURL(p,idxList[j]-1)}})};
    el.onclick=e=>{const b=e.target.closest&&e.target.closest('[data-a]');if(!b||!el.contains(b))return;const a=b.dataset.a;if(a==='prev')k--;else if(a==='next')k++;else if(a==='zoom')zoom=!zoom;else return;show()};
    $('[data-r=go]',el).onchange=e=>{k=(+e.target.value||1)-1;show()};
    el.tabIndex=0;el.onkeydown=e=>{if(e.target.tagName==='INPUT')return;if(e.key==='ArrowRight'||e.key===' '){e.preventDefault();k++;show()}else if(e.key==='ArrowLeft'){k--;show()}};
    show();
  }).catch(err=>{el.innerHTML='<div class="warn">Gagal memuat berkas slide ('+esc(err.message)+'). Coba muat ulang halaman.</div>'});
}
/* ---------- nav / router ---------- */
$('#brand').innerHTML=LOGO(52)+'<span><b>RASYIIQ KIMIA UAS</b><small>KI1101 · Kimia Dasar 1 · ITB</small></span>';
const NAV=[['home',ICON('home',20)+' Beranda'],['ujian',ICON('exam',20)+' Simulasi'],['arsip',ICON('list',20)+' Arsip UAS'],['nilai',ICON('target',20)+' Nilai & Jadwal'],['sumber',ICON('books',20)+' Sumber']];
function setNav(r){$('#nav').innerHTML=NAV.map(n=>`<a href="#${n[0]}" class="${r===n[0]||(n[0]==='home'&&r.startsWith('bab'))||(n[0]==='arsip'&&r.startsWith('arsip'))?'on':''}">${n[1]}</a>`).join('')}
function route(){
  const h=(location.hash||'#home').slice(1)||'home';setNav(h);window.scrollTo(0,0);
  try{
    if(h.startsWith('bab-')){const t=T.find(x=>x.no===+h.slice(4));if(t)return viewTopic(t)}
    if(h==='ujian')return viewExam();
    if(h==='arsip')return viewArchive();
    if(h==='arsip-bab')return viewArchiveByTopic();
    if(h.startsWith('arsip-')){const q=h.slice(6).split('~');return viewArchiveExam(q[0],q[1])}
    if(h==='nilai')return viewGrades();
    if(h==='sumber')return viewSources();
    viewHome();
  }catch(e){app.innerHTML='<div class="warn">Terjadi kesalahan menampilkan halaman: '+esc(e.message)+'</div>';console.error(e)}
}
window.addEventListener('hashchange',()=>{state.tab='materi';route()});
/* ---------- home ---------- */
function cd(d){const ms=d-Date.now();if(ms<=0)return{d:0,h:0};return{d:Math.floor(ms/864e5),h:Math.floor(ms%864e5/36e5)}}
function viewHome(){
  const u=cd(EXAM.uas),p=cd(EXAM.up);
  const totalLat=T.reduce((s,t)=>s+t.latihan.length,0),done=T.reduce((s,t)=>s+latDone(t.id).length,0);
  const card=t=>`<a class="tcard" href="#bab-${t.no}"><span class="no">${t.no}</span><div class="em" style="background:${t.color}">${ICON("t"+t.no,40)}</div><h3>${esc(t.title)}${t.uas?'<span class="badge">UAS</span>':'<span class="badge g">UTS</span>'}</h3><p>${esc(t.short)}</p><div class="chips" style="margin-top:8px"><span class="chip">${ICON('book',16)} ${t.sections.length} materi</span><span class="chip">${ICON('quiz',16)} ${t.quiz.length} kuis</span><span class="chip">${ICON('pencil',16)} ${t.latihan.length} latihan</span><span class="chip">${ICON('play',16)} video</span></div><div class="bar"><i style="width:${progressOf(t)}%"></i></div></a>`;
  app.innerHTML=`<section class="hero"><div><div class="chips"><span class="chip hot">${ICON('star',16)} KI1101 · Semester 1 2026/2027</span></div><h1>RASYIIQ <span>KIMIA</span> UAS</h1><p>Belajar Kimia Dasar 1 bareng kucing putih berbercak abu-abu — materi lengkap, kuis, latihan berjawaban, slide asli, dan video motion graphic bernarasi.</p><div class="count"><div><b>${u.d}</b><span>hari ke UAS<br>Sen, 7 Des 2026</span></div><div><b>${p.d}</b><span>hari ke UP<br>Sen, 21 Des 2026</span></div><div><b>${done}/${totalLat}</b><span>latihan<br>dikerjakan</span></div></div></div><div class="cat">${catSVG('happy','bobbing')}</div></section>
  <div class="card pink"><b>${ICON('target',18)} UAS = topik 7–12</b> (Struktur atom, Ikatan kimia, Struktur molekul, Teori ikatan, Gaya antarmolekul & cairan, Padatan). UTS = topik 1–6. UP = semua topik. Kuis 1: topik 1–3; Kuis 2: topik 7–10.</div>
  <a class="card pink" href="#arsip" style="display:block;text-decoration:none;color:inherit"><b>${ICON('exam',18)} Arsip soal UAS 2010–2025</b> — semua soal dijawab, dibahas, dan bisa kamu coba jawab langsung. <u>Buka arsip</u></a>
  <a class="card" href="#arsip-bab" style="display:block;text-decoration:none;color:inherit"><b>${ICON('list',18)} Soal UAS per bab (7–12)</b> — lihat soal tiap bab dari 2010–2025 beserta nomornya. <u>Buka</u></a>
  <div class="sticky-search"><input type="search" id="q" placeholder="Cari materi, soal, rumus… (mis. VSEPR, Clausius, hibridisasi)"></div><div id="sres"></div>
  <h2 class="sec">${ICON('target',26)} Prioritas UAS · topik 7–12</h2><div class="grid">${T.filter(t=>t.uas).map(card).join('')}</div>
  <h2 class="sec">${ICON('books',26)} Topik 1–6 (UTS / UP)</h2><div class="grid">${T.filter(t=>!t.uas).map(card).join('')}</div>`;
  const idx=T.flatMap(t=>[...t.sections.map((s,i)=>({t,k:'Materi',title:s.h,txt:(s.h+' '+s.html).replace(/<[^>]+>/g,' ').toLowerCase(),tab:'materi'})),...t.latihan.map(l=>({t,k:'Latihan '+l.n,title:l.q,txt:(l.q+' '+l.jb+' '+l.ans).replace(/<[^>]+>/g,' ').toLowerCase(),tab:'latihan'})),...t.cards.map(c=>({t,k:'Kartu',title:c[0],txt:(c[0]+' '+c[1]).toLowerCase(),tab:'kartu'}))]);
  $('#q').oninput=e=>{const q=e.target.value.trim().toLowerCase();if(q.length<2){$('#sres').innerHTML='';return}
    const hits=idx.filter(x=>x.txt.includes(q)).slice(0,24);
    $('#sres').innerHTML=hits.length?hits.map(x=>`<a class="res" href="#bab-${x.t.no}" data-tab="${x.tab}"><small>Topik ${x.t.no} · ${esc(x.t.title)} · ${esc(x.k)}</small><br>${F(esc(x.title).slice(0,160))}</a>`).join(''):'<div class="card">Tidak ditemukan</div>';
    $$('.res',$('#sres')).forEach(a=>a.onclick=()=>{window._gotoTab=a.dataset.tab})};
}
/* ---------- topic view ---------- */
const TABS=[['materi',ICON('book',18)+' Materi'],['rumus',ICON('calc',18)+' Rumus'],['kartu',ICON('cards',18)+' Kartu'],['kuis',ICON('quiz',18)+' Kuis'],['latihan',ICON('pencil',18)+' Latihan'],['video',ICON('play',18)+' Video'],['slide',ICON('slides',18)+' Slide iSpring'],['pdf',ICON('pdf',18)+' PDF Kuliah']];
function viewTopic(t){
  if(window._gotoTab){state.tab=window._gotoTab;window._gotoTab=null}
  stopVideo();
  const head=`<a class="back" href="#home">← Beranda</a><div class="thead"><div class="em" style="background:${t.color}">${ICON("t"+t.no,48)}</div><div><h1>Topik ${t.no}: ${esc(t.title)} ${t.uas?'<span class="badge">UAS</span>':'<span class="badge g">UTS</span>'}</h1><div class="chips"><span class="chip">${esc(t.short)}</span></div></div></div>`;
  const draw=()=>{
    $('#tabs').innerHTML=TABS.map(x=>`<button class="tab ${state.tab===x[0]?'on':''}" data-t="${x[0]}">${x[1]}</button>`).join('');
    const box=$('#tbody');stopVideo();
    ({materi:tMateri,rumus:tRumus,kartu:tKartu,kuis:tKuis,latihan:tLatihan,video:tVideo,slide:tSlide,pdf:tPdf}[state.tab])(t,box);
  };
  app.innerHTML=head+'<div class="tabs" id="tabs"></div><div id="tbody"></div><div class="row" style="margin-top:24px">'+(T[t.no-2]?`<a class="btn alt" href="#bab-${t.no-1}">◀ Topik ${t.no-1}</a>`:'')+(T[t.no]?`<a class="btn" href="#bab-${t.no+1}">Topik ${t.no+1} ▶</a>`:'')+'</div>';
  $('#tabs').onclick=e=>{const b=e.target.closest('.tab');if(b){state.tab=b.dataset.t;draw()}};
  draw();
}
function tMateri(t,box){
  box.innerHTML=`<div class="card pink"><h3 style="margin-top:0">${ICON('target',18)} Tujuan belajar</h3><ul class="goals">${t.goals.map(g=>`<li>${F(g)}</li>`).join('')}</ul><div class="row"><button class="btn sm" id="oa">Buka semua</button><button class="btn sm alt" id="ca">Tutup semua</button></div></div>`+t.sections.map((s,i)=>`<div class="sec-card ${i===0?'open':''}"><button>${F(s.h)}<span>▾</span></button><div class="body prose">${F(s.html)}</div></div>`).join('')+`<div class="card"><b>Sumber materi:</b> ${esc(t.src.isName)} · ${esc(t.src.pdfName)}.<br><small>Latihan: ${t.src.lat.map(esc).join(' · ')}</small></div>`;
  $$('.sec-card>button',box).forEach(b=>b.onclick=()=>b.parentElement.classList.toggle('open'));
  $('#oa').onclick=()=>$$('.sec-card',box).forEach(x=>x.classList.add('open'));$('#ca').onclick=()=>$$('.sec-card',box).forEach(x=>x.classList.remove('open'));
}
function tRumus(t,box){
  box.innerHTML=`<div class="card"><h3 style="margin-top:0">${ICON('formula',18)} Rumus & aturan penting</h3><table class="tbl"><tr><th>Nama</th><th>Rumus</th><th>Keterangan</th></tr>${t.formulas.map(f=>`<tr><td><b>${F(f[0])}</b></td><td>${F(f[1])}</td><td>${F(f[2]||'')}</td></tr>`).join('')}</table></div>`;
}
function tKartu(t,box){
  let i=0,order=t.cards.map((_,k)=>k),known=new Set(P.fc[t.id]||[]);
  const draw=()=>{const c=t.cards[order[i]];
    box.innerHTML=`<div class="stat"><div><b>${i+1}/${order.length}</b>kartu</div><div><b>${known.size}</b>sudah hafal</div></div><div class="fcard-wrap"><div class="fcard" id="fc"><div><small>PERTANYAAN · klik untuk membalik</small>${F(c[0])}</div><div class="back"><small>JAWABAN</small>${F(c[1])}</div></div></div><div class="row" style="justify-content:center"><button class="btn alt" id="pv">${ICON('prev',20)}</button><button class="btn lav" id="kn">${known.has(order[i])?ICON('check',16)+' Hafal':'Tandai hafal'}</button><button class="btn" id="nx">${ICON('next',20)}</button><button class="btn alt" id="sh">${ICON('shuffle',16)} Acak</button></div>`;
    $('#fc').onclick=()=>$('#fc').classList.toggle('flip');
    $('#pv').onclick=()=>{i=(i-1+order.length)%order.length;draw()};$('#nx').onclick=()=>{i=(i+1)%order.length;draw()};
    $('#kn').onclick=()=>{const k=order[i];known.has(k)?known.delete(k):known.add(k);P.fc[t.id]=[...known];save();draw()};
    $('#sh').onclick=()=>{order.sort(()=>Math.random()-.5);i=0;draw()}};
  draw();
}
/* quiz engine */
function runQuiz(box,qs,title,onDone,opt){
  opt=opt||{};let left=opt.limit||0,timedOut=false;
  const Q=qs.map(q=>{const idx=q.o.map((_,k)=>k).sort(()=>Math.random()-.5);return Object.assign({},q,{ord:idx})});
  let i=0,score=0,wrong=[];
  const draw=()=>{
    if(i>=Q.length){const pct=Math.round(score/Q.length*100);
      box.innerHTML=`<div class="card" style="text-align:center">${catSVG(pct>=70?'happy':pct>=40?'wow':'sad','bobbing').replace('<svg','<svg style="width:150px"')}<h2>${title}: ${score}/${Q.length} (${pct}%)</h2>${timedOut?'<p><b>⏰ Waktu habis.</b></p>':''}<p>${pct>=80?'Hebat! Meong~':pct>=50?'Lumayan! Ulang bagian yang salah ya':'Tenang, ulangi materinya dulu lalu coba lagi'}</p>${wrong.length?`<div style="text-align:left"><h4>Yang perlu diulang:</h4>${wrong.map(w=>`<div class="expl"><b>${F(w.q)}</b><br>${ICON('check',16)} ${F(w.o[w.a])}<br>${F(w.e||'')}</div>`).join('')}</div>`:''}<div class="row" style="justify-content:center;margin-top:10px"><button class="btn" id="again">${ICON('shuffle',16)} Ulangi</button></div></div>`;
      $('#again').onclick=()=>runQuiz(box,qs,title,onDone,opt);onDone&&onDone(pct);return}
    const q=Q[i];
    box.innerHTML=`<div class="card"><div class="row" style="justify-content:space-between"><b>${title} · Soal ${i+1}/${Q.length}</b><span class="chip">Skor ${score}</span>${opt.limit?'<span class="chip" id="tm">'+fmtT(left)+'</span>':''}</div>${q.tag?`<span class="tag">${esc(q.tag)}</span>`:''}<h3>${F(q.q)}</h3>${q.fig||''}<div id="opts">${q.ord.map((k,n)=>`<button class="opt" data-k="${k}">${String.fromCharCode(65+n)}. ${F(q.o[k])}</button>`).join('')}</div><div id="fb"></div></div>`;
    $$('.opt',box).forEach(b=>b.onclick=()=>{const k=+b.dataset.k,ok=k===q.a;if(ok)score++;else wrong.push(q);opt.onAns&&opt.onAns(q,ok);
      $$('.opt',box).forEach(x=>{x.disabled=true;if(+x.dataset.k===q.a)x.classList.add('ok');else if(x===b)x.classList.add('no')});
      $('#fb').innerHTML=`<div class="expl">${ok?ICON('check',18)+' Benar! ':ICON('cross',18)+' Belum tepat. '}${F(q.e||'')}</div>${ok?'':tipHTML(q)}<div class="row" style="margin-top:8px"><button class="btn" id="nx">${i+1<Q.length?'Lanjut':'Lihat hasil'}</button></div>`;
      $('#nx').onclick=()=>{i++;draw()}});
  };
  draw();
  if(opt.limit){const iv=setInterval(()=>{if(!document.body.contains(box)||i>=Q.length){clearInterval(iv);return}left--;const t=$('#tm');if(t)t.textContent=fmtT(Math.max(left,0));if(left<=0){clearInterval(iv);timedOut=true;i=Q.length;draw()}},1000)}
}
function tKuis(t,box){
  const best=P.quiz[t.id];
  box.innerHTML=`<div class="card pink"><b>Kuis topik ${t.no}</b> · ${t.quiz.length} soal pilihan ganda (urutan pilihan diacak). ${best!=null?`Skor terbaikmu: <b>${best}%</b>`:''}<div class="row" style="margin-top:8px"><button class="btn" id="go">Mulai kuis</button></div></div><div id="qz"></div>`;
  $('#go').onclick=()=>{$('#go').parentElement.parentElement.style.display='none';runQuiz($('#qz'),t.quiz,'Kuis '+t.title,pct=>{if(pct>(P.quiz[t.id]||0)){P.quiz[t.id]=pct;save()}})};
}
function figHTML(l){return l.fig==='orbitals'?`<div class="fig">${orbitalFig()}<div style="font-size:.8rem;font-weight:700">Ilustrasi bentuk orbital: s bulat; p berbentuk dumbbell (3 arah); d berbentuk kelopak.</div></div>`:''}
function tLatihan(t,box){
  const done=new Set(latDone(t.id));
  const pages=[];t.src.lat.forEach(n=>{Object.keys(LATPG).forEach(k=>{if(n.startsWith(k)||(n.indexOf(k)===0))LATPG[k].forEach(p=>{if(!pages.includes(p))pages.push(p)})})});
  const render=filter=>{
    const items=t.latihan.map((l,i)=>({l,i})).filter(o=>!filter||(o.l.q+o.l.n+o.l.src).toLowerCase().includes(filter));
    $('#ll').innerHTML=items.map(({l,i})=>`<div class="latcard ${done.has(i)?'done':''}" data-i="${i}"><div class="meta">${esc(l.src)} · No. ${esc(l.n)}</div><div class="q">${F(l.q)}</div>${figHTML(l)}<div class="row" style="margin-top:8px"><button class="btn sm" data-a="show">Lihat Diketahui · Ditanya · Dijawab</button><label style="font-weight:800;font-size:.85rem"><input type="checkbox" data-a="chk" ${done.has(i)?'checked':''}> sudah paham</label></div><div class="dkdt" style="display:none"><div class="k"><h5>Diketahui</h5>${fmtDK(F(l.dk))}</div><div class="t"><h5>Ditanya</h5>${F(l.dt)}</div><div class="j"><h5>Dijawab</h5>${fmtJB(F(l.jb))}</div><div class="a">${ICON('check',18)} Jawaban: ${F(l.ans)}</div></div></div>`).join('')||'<div class="card">Tidak ada soal yang cocok.</div>';
  };
  box.innerHTML=`<div class="card pink"><b>${ICON('pencil',18)} ${t.latihan.length} soal latihan</b> lengkap dengan Diketahui, Ditanya, dan Dijawab. <span id="pc">${done.size}/${t.latihan.length}</span> sudah dipahami.<div class="bar"><i id="pb" style="width:${progressOf(t)}%"></i></div><div class="row" style="margin-top:8px"><input type="search" id="lf" placeholder="Cari soal…" style="flex:1;min-width:160px"><button class="btn sm alt" id="sa">Buka semua jawaban</button>${pages.length?'<button class="btn sm lav" id="orig">'+ICON('pdf',16)+' Lembar soal asli</button>':''}</div></div><div id="orgv"></div><div id="ll"></div>`;
  render('');
  $('#lf').oninput=e=>render(e.target.value.trim().toLowerCase());
  $('#sa').onclick=()=>$$('.dkdt',box).forEach(d=>d.style.display='grid');
  if($('#orig'))$('#orig').onclick=()=>{const v=$('#orgv');if(v.innerHTML){v.innerHTML='';return}mountViewer(v,'pdf_latihan',{pages:pages,label:'Lembar soal asli (gambar/grafik)'})};
  $('#ll').onclick=e=>{const c=e.target.closest('.latcard');if(!c)return;const a=e.target.dataset.a;
    if(a==='show'){const d=$('.dkdt',c);d.style.display=d.style.display==='none'?'grid':'none'}
    if(a==='chk'){const i=+c.dataset.i;e.target.checked?done.add(i):done.delete(i);P.lat[t.id]=[...done];save();c.classList.toggle('done',e.target.checked);$('#pc').textContent=done.size+'/'+t.latihan.length;$('#pb').style.width=progressOf(t)+'%'}};
}
function tSlide(t,box){
  if(!t.src.is){box.innerHTML=`<div class="card"><h3 style="margin-top:0">${ICON('slides',18)} ${esc(t.src.isName)}</h3><p>Berkas iSpring untuk topik Gas (<b>iSpring-Gas</b> dan <b>iSpring-Gas-Flash</b>) hanya berisi rangka kosong / konten Flash lama sehingga tidak dapat ditampilkan oleh peramban. Isinya setara dengan <b>M17 – Sifat-sifat Gas</b> (tab PDF Kuliah) dan sudah dijelaskan lengkap di tab Materi.</p></div>`;return}
  box.innerHTML=`<div class="card pink"><b>${esc(t.src.isName)}</b><br><small>Seluruh slide iSpring dari berkas zip-mu ditampilkan sebagai gambar halaman demi halaman.${t.src.is==='m'||t.src.is==='g'?' Satu paket iSpring ini mencakup dua topik (lihat bab '+(t.no<10?'9–10':'11–12')+').':''}</small></div><div id="sv"></div>`;
  mountViewer($('#sv'),'is_'+t.src.is,{label:'Slide iSpring'});
}
function tPdf(t,box){
  const r=PDFRANGE[t.id];
  box.innerHTML=`<div class="card pink"><b>${esc(t.src.pdfName)}</b></div><div id="pv"></div>`;
  mountViewer($('#pv'),'pdf_'+t.src.pdf,{range:r,label:'PDF materi kuliah'});
}
/* ---------- video ---------- */
let VID=null;
function stopVideo(){if(VID){VID.stop();VID=null}try{speechSynthesis.cancel()}catch(e){}try{if(window.__vaud){window.__vaud.pause();window.__vaud=null}}catch(e){}}
function words(s){return s.trim().split(/\s+/).length}
function tVideo(t,box){
  const sc=t.video.scenes,nk=i=>String(t.no).padStart(2,'0')+'_'+String(i).padStart(2,'0'),dur=sc.map((s,i)=>{const n=(window.NARR||{})[nk(i)];return n?n+.8:Math.max(s.dur||0,words(s.say)/2.4+1.6)});
  const total=dur.reduce((a,b)=>a+b,0);
  let cur=0,playing=false,timer=null,voice=true,tStart=0,elapsedBefore=0;
  const voiceAvail='speechSynthesis' in window;
  box.innerHTML=`<div class="vwrap"><div class="stage" id="stg"></div><div class="ctrl"><button class="btn" id="pp">${ICON('playc',20)} Putar</button><button class="btn alt sm" id="pv">${ICON('prev',18)}</button><button class="btn alt sm" id="nx">${ICON('next',18)}</button><div class="prog" id="pg"><i id="pgi"></i></div><span class="chip" id="tm">0:00 / ${Math.floor(total/60)}:${String(Math.round(total%60)).padStart(2,'0')}</span><label style="font-weight:800;font-size:.85rem"><input type="checkbox" id="vc" ${voiceAvail?'checked':'disabled'}> ${ICON('speaker',18)} Suara</label></div><div class="scenes" id="scs">${sc.map((s,i)=>`<button data-i="${i}">${i+1}. ${F(s.h)}</button>`).join('')}</div></div>
  <div class="card"><b>${ICON('speaker',18)} Narasi suara perempuan</b><p style="margin:4px 0">Saat ini narasi memakai suara perempuan bawaan peramban (bahasa Indonesia) bila tersedia. Naskah narasi di bawah sudah siap dimasukkan ke ElevenLabs (suara perempuan) — tinggal diganti menjadi berkas audio per adegan.</p><button class="btn sm lav" id="scr">${ICON('list',16)} Salin naskah narasi</button> <button class="btn sm alt" id="shs">Lihat naskah</button><div id="script" style="display:none;margin-top:8px"></div></div>`;
  const stg=$('#stg');
  function pickVoice(){if(!voiceAvail)return null;const vs=speechSynthesis.getVoices().filter(v=>/^id/i.test(v.lang));return vs.find(v=>/female|perempuan|damayanti|gadis|ardi.*f/i.test(v.name))||vs.find(v=>/google|gadis|damayanti/i.test(v.name))||vs[0]||null}
  function renderScene(i){
    const s=sc[i],f=window.VIZ[s.viz]||window.VIZ.bullets;let inner='';
    try{inner=f(s.d||{},s,t)}catch(e){inner='<div class="bigtitle">'+F(s.h)+'</div>'}
    stg.innerHTML=`<div class="sh">${F(s.h)}</div><div class="sc">${i+1}/${sc.length}</div><div class="viz">${s.viz==='title'?'':''}${inner}</div><div class="cat">${catSVG(i===sc.length-1?'wow':'happy')}</div><div class="sub">${F(s.say)}</div>`;
    $$('.bars i',stg).forEach(x=>setTimeout(()=>x.style.width=x.dataset.w+'%',60));
    $$('#scs button').forEach((b,k)=>b.classList.toggle('on',k===i));
  }
  function updateTime(){const e=elapsed();const cum=dur.slice(0,cur).reduce((a,b)=>a+b,0)+Math.min(e,dur[cur]);$('#pgi').style.width=(cum/total*100)+'%';const m=Math.floor(cum/60),s=String(Math.floor(cum%60)).padStart(2,'0');$('#tm').textContent=`${m}:${s} / ${Math.floor(total/60)}:${String(Math.round(total%60)).padStart(2,'0')}`}
  function elapsed(){return elapsedBefore+(playing?(Date.now()-tStart)/1000:0)}
  function speak(i){try{speechSynthesis.cancel()}catch(e){}try{if(window.__vaud){window.__vaud.pause();window.__vaud=null}}catch(e){}if(voice&&(window.NARR||{})[nk(i)]){const a=new Audio('audio/narr/'+nk(i)+'.mp3');window.__vaud=a;const el=elapsed();a.addEventListener('loadedmetadata',()=>{if(el>.3&&el<a.duration)a.currentTime=el},{once:true});a.play().catch(()=>{});return}if(!voice||!voiceAvail)return;const u=new SpeechSynthesisUtterance(sc[i].say.replace(/[→·]/g,' '));u.lang='id-ID';const v=pickVoice();if(v)u.voice=v;u.pitch=1.15;u.rate=1.0;speechSynthesis.speak(u)}
  function tick(){if(!playing)return;updateTime();if(elapsed()>=dur[cur]){if(cur<sc.length-1){goto(cur+1,true)}else{playing=false;$('#pp').innerHTML=ICON('shuffle',20)+' Ulang';try{speechSynthesis.cancel()}catch(e){};cur=0;elapsedBefore=0;updateTime();return}}timer=setTimeout(tick,200)}
  function goto(i,keep){cur=i;elapsedBefore=0;tStart=Date.now();renderScene(i);if(playing)speak(i);else try{speechSynthesis.cancel()}catch(e){}updateTime()}
  function play(){if(playing)return;playing=true;tStart=Date.now();$('#pp').innerHTML=ICON('pause',20)+' Jeda';speak(cur);tick()}
  function pause(){if(!playing)return;elapsedBefore=elapsed();playing=false;clearTimeout(timer);$('#pp').textContent='▶ Putar';try{speechSynthesis.pause();speechSynthesis.cancel()}catch(e){}try{window.__vaud&&window.__vaud.pause()}catch(e){}}
  $('#pp').onclick=()=>{playing?pause():play()};
  $('#pv').onclick=()=>goto(Math.max(0,cur-1));$('#nx').onclick=()=>goto(Math.min(sc.length-1,cur+1));
  $('#scs').onclick=e=>{const b=e.target.closest('button');if(b)goto(+b.dataset.i)};
  $('#pg').onclick=e=>{const r=e.currentTarget.getBoundingClientRect();let x=(e.clientX-r.left)/r.width*total,acc=0;for(let i=0;i<sc.length;i++){if(x<acc+dur[i]){goto(i);return}acc+=dur[i]}};
  $('#vc').onchange=e=>{voice=e.target.checked;if(!voice){try{speechSynthesis.cancel()}catch(_){}try{window.__vaud&&window.__vaud.pause()}catch(_){}}else if(playing)speak(cur)};
  const scriptText=t.title+' — naskah narasi\n\n'+sc.map((s,i)=>`Adegan ${i+1} · ${s.h}\n${s.say}`).join('\n\n');
  $('#shs').onclick=()=>{const d=$('#script');d.style.display=d.style.display==='none'?'block':'none';d.innerHTML=sc.map((s,i)=>`<p><b>${i+1}. ${F(s.h)}</b><br>${F(s.say)}</p>`).join('')};
  $('#scr').onclick=async()=>{try{await navigator.clipboard.writeText(scriptText);$('#scr').innerHTML=ICON('check',16)+' Tersalin!'}catch(e){const d=$('#script');d.style.display='block';d.innerHTML='<textarea style="width:100%;height:200px">'+esc(scriptText)+'</textarea>';$('#scr').textContent='Salin manual dari kotak'}};
  if(voiceAvail)speechSynthesis.onvoiceschanged=()=>{};
  renderScene(0);updateTime();
  VID={stop(){playing=false;clearTimeout(timer)}};
}
/* ---------- exam simulation ---------- */
function viewExam(){
  stopVideo();
  app.innerHTML=`<a class="back" href="#home">← Beranda</a><h2 class="sec">${ICON('exam',26)} Simulasi Kuis / Ujian</h2><div class="card pink"><div class="row"><label>Mode:&nbsp;<select id="md"><option value="bank">Bank soal (terbatas)</option><option value="inf">Tanpa batas ∞ (soal baru terus)</option><option value="exam">Mode ujian (timer, arsip + soal baru)</option><option value="wb">Ulang soal yang pernah salah</option></select></label><label>Cakupan:&nbsp;<select id="sc"></select></label><label id="nql">Jumlah soal:&nbsp;<select id="nq"><option>10</option><option selected>20</option><option>30</option><option>40</option></select></label><label id="lvl" style="display:none">Tingkat:&nbsp;<select id="lv"><option value="mix">Campur</option><option value="e">Mudah</option><option value="m">Sedang</option><option value="h">Sulit</option><option value="x">HOTS 🔥</option></select></label><button class="btn" id="go">Mulai</button></div><div id="mdn" style="font-size:.85rem;margin-top:6px"></div></div><div id="qz"></div><details class="card" id="stt" style="margin-top:12px"><summary><b>📊 Statistik latihanku</b></summary><div id="stb"></div></details>`;
  const BANK=[['uas','UAS · topik 7–12'],['k2','Kuis 2 · topik 7–10'],['uts','UTS · topik 1–6'],['k1','Kuis 1 · topik 1–3'],['all','UP · semua topik']];
  const INF=[['uas','UAS · topik 7–12'],['k2','Kuis 2 · topik 7–10'],['uts','UTS · topik 1–6'],['k1','Kuis 1 · topik 1–3'],['all','UP · semua topik 1–12']].concat([1,2,3,4,5,6,7,8,9,10,11,12].map(n=>['t'+n,'Topik '+n+' saja']));
  const fill=m=>{$('#sc').innerHTML=(m==='inf'?INF:BANK).map(o=>`<option value="${o[0]}">${o[1]}</option>`).join('');$('#nql').style.display=(m==='bank'||m==='exam')?'':'none';$('#lvl').style.display=m==='inf'?'':'none';$('#sc').parentNode.style.display=m==='wb'?'none':'';$('#mdn').textContent={inf:'Soal dibuat otomatis: tipe sama, angka & senyawa selalu berbeda. Mencakup topik 1–12.',exam:'Ujian: separuh soal arsip UAS, separuh soal baru (Mudah–HOTS), waktu 1,5 menit/soal. Waktu habis = otomatis selesai.',wb:`Berisi ${(P.wb||[]).length} soal yang pernah kamu jawab salah (maks 100). Jawab benar = soal dihapus dari daftar.`}[m]||''};
  const stats=()=>{const gs=P.gs||{};let h='<table style="width:100%;font-size:.85rem;border-collapse:collapse"><tr><th align="left">Topik</th>'+['e','m','h','x'].map(l=>`<th>${LVN[l]}</th>`).join('')+'</tr>',any=0;
    for(let t=1;t<=12;t++){const r=['e','m','h','x'].map(l=>{const a=gs[t+'|'+l];if(!a||!a[1])return '<td align="center">–</td>';any=1;const pc=Math.round(a[0]/a[1]*100);return `<td align="center" title="${a[0]}/${a[1]}" style="color:${pc>=70?'#1a8a4a':pc>=40?'#b8860b':'#c0392b'}">${pc}% <small>(${a[1]})</small></td>`}).join('');h+=`<tr><td>Topik ${t}</td>${r}</tr>`}
    h+='</table>';$('#stb').innerHTML=any?h+'<div class="row" style="margin-top:6px"><button class="btn sm" id="rst">Reset statistik</button></div>':'<p>Belum ada data. Kerjakan mode ∞ atau ujian dulu — statistik tersimpan di perangkat ini.</p>';const r=$('#rst');if(r)r.onclick=()=>{if(confirm('Hapus semua statistik?')){P.gs={};save();stats()}}};
  stats();
  fill('bank');$('#stt').ontoggle=stats;$('#md').onchange=e=>{fill(e.target.value);$('#qz').innerHTML=''};
  $('#go').onclick=()=>{
    const MAP={uas:[7,8,9,10,11,12],k2:[7,8,9,10],uts:[1,2,3,4,5,6],k1:[1,2,3],all:[1,2,3,4,5,6,7,8,9,10,11,12]};
    const mdv=$('#md').value,after=()=>stats(),onAns=(q,ok)=>{recStat(q,ok);ok?wbDel(q):wbAdd(q);save()};
    if(mdv==='wb'){const w=(P.wb||[]).slice();if(!w.length){$('#qz').innerHTML='<div class="card">Belum ada soal salah yang tersimpan. 🎉</div>';return}runQuiz($('#qz'),w.sort(()=>Math.random()-.5).slice(0,30),'Ulang soal salah',after,{onAns});return}
    if(mdv==='exam'){const m=MAP[$('#sc').value],N=+$('#nq').value,pool=T.filter(t=>m.includes(t.no)).flatMap(t=>t.quiz.map(q=>Object.assign({},q,{tag:'Arsip · Topik '+t.no}))).sort(()=>Math.random()-.5);const nb=Math.min(Math.ceil(N/2),pool.length),qs=pool.slice(0,nb),lvs=['e','m','h','h','x'];for(let k=0;qs.length<N&&k<N*3;k++){const g=GEN.make(m,lvs[k%5]);if(g)qs.push(g)}qs.sort(()=>Math.random()-.5);runQuiz($('#qz'),qs,'Ujian',after,{onAns,limit:Math.round(qs.length*90)});return}
    if($('#md').value==='inf'){const v=$('#sc').value;const m={uas:[7,8,9,10,11,12],k2:[7,8,9,10],uts:[1,2,3,4,5,6],k1:[1,2,3],all:[1,2,3,4,5,6,7,8,9,10,11,12]}[v]||[+v.slice(1)];runEndless($('#qz'),m,$('#lv').value);return}
    const m={uas:[7,8,9,10,11,12],k2:[7,8,9,10],uts:[1,2,3,4,5,6],k1:[1,2,3],all:[1,2,3,4,5,6,7,8,9,10,11,12]}[$('#sc').value];
    const pool=T.filter(t=>m.includes(t.no)).flatMap(t=>t.quiz.map(q=>Object.assign({},q,{tag:'Topik '+t.no})));
    const n=Math.min(+$('#nq').value,pool.length);const qs=pool.sort(()=>Math.random()-.5).slice(0,n);
    runQuiz($('#qz'),qs,'Simulasi',after,{onAns})};
}
const LVN={e:'Mudah',m:'Sedang',h:'Sulit',x:'HOTS'};
function runEndless(box,topics,level){
  let n=0,score=0,streak=0,best=0,cur=null;const wrong=[],by={e:[0,0],m:[0,0],h:[0,0],x:[0,0]};
  const next=()=>{
    cur=null;for(let k=0;k<20&&!cur;k++){try{cur=GEN.make(topics,level)}catch(e){}}
    if(!cur){box.innerHTML='<div class="card">Gagal membuat soal, coba lagi.</div>';return}
    const ord=cur.o.map((_,k)=>k).sort(()=>Math.random()-.5);
    box.innerHTML=`<div class="card"><div class="row" style="justify-content:space-between"><b>Simulasi ∞ · Soal ${n+1}</b><span class="chip">Skor ${score}/${n}</span><span class="chip">🔥 ${streak}</span></div><div class="row" style="margin:6px 0"><span class="tag">${esc(cur.tag)}</span><label style="font-size:.85rem">Tingkat:&nbsp;<select id="elv"><option value="mix">Campur</option><option value="e">Mudah</option><option value="m">Sedang</option><option value="h">Sulit</option><option value="x">HOTS 🔥</option></select></label></div><h3>${F(cur.q)}</h3>${cur.fig||''}<div id="opts">${ord.map((k,x)=>`<button class="opt" data-k="${k}">${String.fromCharCode(65+x)}. ${F(cur.o[k])}</button>`).join('')}</div><div id="fb"></div><div class="row" style="margin-top:8px"><button class="btn sm" id="fin">Selesai · lihat ringkasan</button></div></div>`;
    $('#elv').value=level;$('#elv').onchange=e=>{level=e.target.value;if(!cur.done)next()};
    $('#fin').onclick=sum;
    $$('.opt',box).forEach(b=>b.onclick=()=>{const k=+b.dataset.k,ok=k===cur.a;cur.done=1;n++;by[cur.lv][1]++;recStat(cur,ok);if(ok){score++;streak++;best=Math.max(best,streak);by[cur.lv][0]++;wbDel(cur);save()}else{streak=0;if(wrong.length<30)wrong.push(cur);wbAdd(cur);save()}
      $$('.opt',box).forEach(x=>{x.disabled=true;if(+x.dataset.k===cur.a)x.classList.add('ok');else if(x===b)x.classList.add('no')});
      $('#fb').innerHTML=`<div class="expl">${ok?ICON('check',18)+' Benar! ':ICON('cross',18)+' Belum tepat. '}${F(cur.e||'')}</div>${ok?'':tipHTML(cur)}<div class="row" style="margin-top:8px"><button class="btn" id="nx">Soal berikutnya</button></div>`;
      $('#nx').onclick=next})};
  const sum=()=>{const pct=n?Math.round(score/n*100):0;
    box.innerHTML=`<div class="card" style="text-align:center">${catSVG(pct>=70?'happy':pct>=40?'wow':'sad','bobbing').replace('<svg','<svg style="width:150px"')}<h2>Simulasi ∞: ${score}/${n} (${pct}%)</h2><p>Streak terbaik: <b>${best}</b> · ${['e','m','h','x'].filter(l=>by[l][1]).map(l=>LVN[l]+' '+by[l][0]+'/'+by[l][1]).join(' · ')}</p>${wrong.length?`<div style="text-align:left"><h4>Yang perlu diulang</h4>${wrong.map(q=>`<div class="expl"><span class="tag">${esc(q.tag)}</span><br>${F(q.q)}<br><b>Jawaban:</b> ${F(q.o[q.a])}<br>${F(q.e||'')}</div>`).join('')}</div>`:''}<div class="row" style="justify-content:center;margin-top:10px"><button class="btn" id="more">Lanjut lagi</button></div></div>`;
    $('#more').onclick=()=>runEndless(box,topics,level)};
  next();
}
/* ---------- arsip UAS 2010-2025 ---------- */
const SUP={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁻':'-','⁺':'+'};
function normT(s){return String(s).toLowerCase().replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]/g,c=>SUP[c]).replace(/[₀₁₂₃₄₅₆₇₈₉]/g,c=>String('₀₁₂₃₄₅₆₇₈₉'.indexOf(c))).replace(/[−–]/g,'-').replace(/\s+/g,'')}
function parseNum(str){
  let s=String(str).toLowerCase().replace(/[−–—]/g,'-').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]/g,c=>SUP[c]).replace(/,/g,'.');
  const m=s.match(/([-+]?\d*\.?\d+)(?:\s*(?:e|[x×*]\s*10\s*\^?)\s*([-+]?\d+))?/);
  if(!m)return null;let v=parseFloat(m[1]);if(m[2])v*=Math.pow(10,+m[2]);return isFinite(v)?v:null;
}
function uasList(){
  const out=(window.UAS||[]).map(e=>{const soal=[];e.soal.forEach(s=>{if(s.n%1&&soal.length){const p=soal[soal.length-1];soal[soal.length-1]=Object.assign({},p,{parts:p.parts.concat(s.parts),pts:p.pts+(s.pts||0)})}else soal.push(s)});return Object.assign({},e,{soal})});
  return out.sort((a,b)=>b.y-a.y||b.id.localeCompare(a.id));
}
function uasStat(e){let tot=0,done=0,ok=0;e.soal.forEach(s=>s.parts.forEach(p=>{tot++;const v=(P.uas||{})[e.id+'|'+s.n+p.k];if(v!=null){done++;if(v===1)ok++}}));return{tot,done,ok}}
function viewArchive(){
  stopVideo();P.uas=P.uas||{};
  const L=uasList();let ft='all';
  const draw=()=>{
    const items=L.filter(e=>ft==='all'||e.soal.some(s=>(s.tp||[]).includes(+ft)));
    $('#al').innerHTML=items.map(e=>{const st=uasStat(e);const pc=st.tot?Math.round(st.done/st.tot*100):0;return `<a class="tcard" href="#arsip-${e.id}"><div class="em" style="background:var(--pink2);font-weight:900;font-size:1.3rem;display:flex;align-items:center;justify-content:center">${e.y}</div><h3>${esc(e.t)}</h3><p>${esc(e.date||'')} · ${e.soal.length} soal · ${st.tot} bagian</p><div class="chips" style="margin-top:8px"><span class="chip">${ICON('check',16)} ${st.ok} benar</span><span class="chip">${ICON('pencil',16)} ${st.done}/${st.tot} dicoba</span></div><div class="bar"><i style="width:${pc}%"></i></div></a>`}).join('')||'<div class="card">Tidak ada soal untuk topik ini.</div>'};
  const tot=L.reduce((a,e)=>a+e.soal.reduce((b,s)=>b+s.parts.length,0),0);
  app.innerHTML=`<a class="back" href="#home">← Beranda</a><h2 class="sec">${ICON('exam',26)} Arsip Soal UAS 2010–2025</h2><div class="row" style="margin-bottom:10px"><a class="btn sm" href="#arsip">Per tahun</a><a class="btn sm alt" href="#arsip-bab">Per bab (7–12)</a></div><div class="card pink">${L.length} paket ujian, ${tot} bagian soal. Setiap bagian punya kolom jawaban untuk dicoba, tombol <b>Cek</b>, serta <b>pembahasan lengkap</b> (Diketahui, Ditanya, Dijawab). Jawaban angka dicek otomatis dengan toleransi pembulatan; jawaban uraian dicek dengan kata kunci, lalu bandingkan dengan kunci. Jawaban dan skor disimpan di perangkat ini.<br><small>Catatan: scan lama (2010–2012, 2016) sebagian halaman tidak terbaca/lengkap; kunci resmi hanya ada untuk beberapa tahun, selebihnya jawaban disusun dan dihitung ulang.</small></div>
  <div class="card"><div class="row"><label>Filter topik:&nbsp;<select id="aft"><option value="all">Semua topik</option>${[7,8,9,10,11,12].map(n=>`<option value="${n}">Topik ${n} · ${esc((T.find(t=>t.no===n)||{}).title||'')}</option>`).join('')}</select></label></div></div><div class="grid" id="al"></div>`;
  $('#aft').onchange=e=>{ft=e.target.value;draw()};draw();
}
function viewArchiveExam(id,focus){
  stopVideo();P.uas=P.uas||{};
  const e=uasList().find(x=>x.id===id);if(!e){app.innerHTML='<div class="warn">Paket ujian tidak ditemukan. <a href="#arsip">Kembali ke arsip</a></div>';return}
  const key=(s,p)=>e.id+'|'+s.n+p.k;
  const head=()=>{const st=uasStat(e);$('#ahd').innerHTML=`<span class="chip">${ICON('check',16)} ${st.ok} benar</span><span class="chip">${ICON('pencil',16)} ${st.done}/${st.tot} dicoba</span><div class="bar" style="flex:1;min-width:140px"><i style="width:${st.tot?Math.round(st.done/st.tot*100):0}%"></i></div>`};
  const partHTML=(s,p)=>{
    const kind=p.opts?'mcq':(p.n!=null?'num':(p.kw&&p.kw.length?'txt':'self'));
    const st=P.uas[key(s,p)];
    let inp='';
    if(kind==='mcq')inp=`<div class="opts">${p.opts.map((o,i)=>`<label class="opt"><input type="radio" name="r_${s.n}${p.k}" value="${i}"> ${F(esc(o))}</label>`).join('')}</div>`;
    else if(kind==='num')inp=`<div class="row"><input type="text" inputmode="decimal" class="ain" placeholder="Jawaban angka${p.u?' ('+esc(p.u)+')':''}…" autocomplete="off"><span class="chip">${esc(p.u||'angka')}</span></div>`;
    else inp=`<textarea class="ain" rows="2" placeholder="Tulis jawabanmu (singkat)…"></textarea>`;
    return `<div class="uq" data-s="${s.n}" data-k="${p.k}" data-kind="${kind}"><div class="uqh"><b>(${esc(p.k)})</b> <span class="chip">${p.pts} poin</span>${st===1?'<span class="chip hot">'+ICON('check',14)+' benar</span>':st===0?'<span class="chip">salah</span>':st===2?'<span class="chip">dilihat</span>':''}</div><div class="uqq">${p.q}</div>${inp}<div class="row" style="margin-top:8px">${kind!=='self'?'<button class="btn sm" data-a="chk">Cek jawaban</button>':''}<button class="btn sm alt" data-a="rev">${ICON('bulb',16)} Jawaban &amp; pembahasan</button></div><div class="uqf"></div><div class="uqa" hidden><div class="ans"><b>Jawaban:</b> ${p.a}</div><div class="sol">${fmtSol(p.s)}</div><div class="row" style="margin-top:8px"><span style="font-weight:800">Hasil kamu?</span><button class="btn sm lav" data-a="ok">Benar</button><button class="btn sm alt" data-a="no">Salah</button></div></div></div>`;
  };
  app.innerHTML=`<a class="back" href="#arsip">← Arsip UAS</a><h2 class="sec">${ICON('exam',26)} ${esc(e.t)}</h2><div class="card pink"><div class="row" id="ahd"></div><div style="margin-top:8px;font-size:.88rem">${esc(e.date||'')} · Ketik jawaban lalu tekan <b>Cek jawaban</b>. Buka <b>Jawaban &amp; pembahasan</b> bila sudah mencoba. <button class="btn sm alt" id="arst" style="float:right">Reset paket ini</button></div></div>`+
  e.soal.map((s,i)=>`<details class="card usoal" ${i===0?'open':''}><summary><b>Soal ${s.n}</b> · ${esc(s.ttl||'')} <span class="chip">${s.pts} poin</span>${(s.tp||[]).map(n=>`<a class="chip hot" href="#bab-${n}">Bab ${n}</a>`).join('')}${(window.v3dFor&&v3dFor(e.id,s.n))?'<span class="chip">&#129482; 3D</span>':''}</summary><div class="uintro" style="background:var(--pink2);border-radius:12px;padding:8px 12px;margin:8px 0"><b>Bab &amp; topik:</b> ${(s.tp||[]).map(n=>`<a href="#bab-${n}"><b>Bab ${n}</b></a> ${esc(((T.find(t=>t.no===n)||{}).title)||'')}${s.sub&&s.sub[n]?' &rarr; <i>'+esc(s.sub[n])+'</i>':''}`).join('<br>')||'-'}</div>${s.intro?`<div class="uintro">${s.intro}</div>`:''}<div class="uorig"><b>${ICON('slides',16)} Soal asli lengkap (hal. ${s.pg}, beserta gambar/grafik)</b><small> · soal bisa berlanjut ke halaman berikutnya: pakai tombol panah; tombol Zoom memperbesar.</small></div><div class="orgv" data-ov="${s.n}"></div>${(window.v3dFor&&v3dFor(e.id,s.n))?`<div class="v3dwrap" data-v3="${s.n}"><button class="btn sm v3dbtn" type="button">&#129482; Ilustrasi 3D interaktif (${v3dFor(e.id,s.n).length} adegan) &mdash; putar, zoom &amp; klik</button><div class="v3dhost" hidden></div></div>`:''}<div class="uhint">Kerjakan bagian-bagian di bawah ini sambil melihat soal asli di atas:</div>${s.parts.map(p=>partHTML(s,p)).join('')}</details>`).join('');
  head();
  const mountOrig=d=>{const v=$('.orgv',d);if(!v||v.dataset.m)return;v.dataset.m=1;const s=e.soal.find(x=>String(x.n)===v.dataset.ov);mountViewer(v,e.pack,{start:s.pg,label:'Lembar soal asli'})};
  $$('details.usoal').forEach(d=>{d.addEventListener('toggle',()=>{if(d.open)mountOrig(d)});if(d.open)mountOrig(d)});
  const loadV3D=()=>window.V3D&&V3D.ready?Promise.resolve():new Promise((ok,no)=>{const ld=u=>new Promise((r,j)=>{const x=document.createElement('script');x.src=u;x.onload=r;x.onerror=()=>j(new Error('gagal memuat '+u));document.head.appendChild(x)});(window.THREE?Promise.resolve():ld('js/three.min.js')).then(()=>ld('js/v3d.js')).then(ok,no)});
  $$('.v3dwrap').forEach(w=>{const btn=$('.v3dbtn',w),host=$('.v3dhost',w);btn.onclick=()=>{
    if(!host.hidden){if(window.V3D)V3D.close();host.hidden=true;host.innerHTML='';btn.classList.remove('on');return}
    host.hidden=false;host.innerHTML='<div class="v3d-load">Memuat 3D…</div>';btn.classList.add('on');
    loadV3D().then(()=>{if(host.hidden)return;V3D.open(host,v3dFor(e.id,w.dataset.v3))}).catch(err=>{host.innerHTML='<div class="v3d-load">Perangkat/peramban ini tidak dapat memuat 3D ('+esc(err.message)+').</div>'});
  }});
  if(focus){const fi=e.soal.findIndex(x=>String(x.n)===String(focus));if(fi>=0){const ds=$$('details.usoal');ds.forEach(d=>d.open=false);ds[fi].open=true;mountOrig(ds[fi]);setTimeout(()=>ds[fi].scrollIntoView({behavior:'smooth',block:'start'}),60)}}
  $('#arst').onclick=()=>{if(!confirm('Hapus semua jawaban paket ini?'))return;Object.keys(P.uas).forEach(k=>{if(k.startsWith(e.id+'|'))delete P.uas[k]});save();viewArchiveExam(id)};
  $$('.uq').forEach(box=>{
    const s=e.soal.find(x=>String(x.n)===box.dataset.s),p=s.parts.find(x=>x.k===box.dataset.k),kind=box.dataset.kind,fb=$('.uqf',box);
    const mark=v=>{P.uas[key(s,p)]=v;save();head();const h=$('.uqh',box);const old=$$('.chip:not(:first-of-type)',h);h.querySelectorAll('.chip.hot,.chip.tag').forEach(x=>x.remove());h.insertAdjacentHTML('beforeend',v===1?`<span class="chip hot tag">${ICON('check',14)} benar</span>`:v===0?'<span class="chip tag">salah</span>':'<span class="chip tag">dilihat</span>')};
    const say=(ok,msg)=>{fb.innerHTML=`<div class="${ok?'fbok':'fbno'}">${ok?ICON('check',18):ICON('cross',18)} ${msg}</div>`};
    box.onclick=ev=>{const a=ev.target.closest('[data-a]');if(!a)return;const act=a.dataset.a;
      if(act==='rev'){$('.uqa',box).hidden=false;if(P.uas[key(s,p)]==null)mark(2)}
      else if(act==='ok'){mark(1);say(true,'Dicatat benar. Bagus!')}
      else if(act==='no'){mark(0);say(false,'Dicatat salah. Pelajari pembahasannya, lalu coba lagi.')}
      else if(act==='chk'){
        if(kind==='mcq'){const r=$('input:checked',box);if(!r){fb.innerHTML='<div class="fbno">Pilih salah satu opsi dulu.</div>';return}const ok=+r.value===p.ai;mark(ok?1:0);say(ok,ok?'Benar!':'Belum tepat. Coba lagi atau buka pembahasan.');if(!ok)return;$('.uqa',box).hidden=false}
        else if(kind==='num'){const raw=$('.ain',box).value.trim();const x=parseNum(raw);if(x==null){fb.innerHTML='<div class="fbno">Isi dengan angka (contoh: 1,23 atau 1.2e5).</div>';return}
          const tol=Math.max(Math.abs(p.n)*(p.tol||.01),p.abs||0);const ok=Math.abs(x-p.n)<=tol;
          if(ok){mark(1);say(true,'Benar! Jawaban '+esc(raw)+' sesuai (toleransi pembulatan).');$('.uqa',box).hidden=false}
          else{mark(0);const flip=Math.abs(Math.abs(x)-Math.abs(p.n))<=tol&&p.n!==0;say(false,flip?'Besarnya benar, tetapi tanda (+/−) kurang tepat. Periksa tanda ΔH/ΔE.':'Belum tepat. Periksa satuan, pembulatan, dan langkah hitungnya.')}}
        else{const raw=normT($('.ain',box).value);if(!raw){fb.innerHTML='<div class="fbno">Tulis jawabanmu dulu.</div>';return}
          const ok=(p.kw||[]).some(k=>raw.includes(normT(k)));
          if(ok){mark(1);say(true,'Kata kunci cocok dengan kunci. Bandingkan juga dengan pembahasan.');$('.uqa',box).hidden=false}
          else{mark(0);say(false,'Kata kunci belum cocok. Mungkin bahasamu berbeda, jadi buka pembahasan lalu nilai sendiri dengan tombol Benar/Salah.')}}
      }};
  });
}
function viewArchiveByTopic(){
  stopVideo();P.uas=P.uas||{};
  const L=uasList().slice().sort((a,b)=>b.y-a.y||a.id.localeCompare(b.id));
  const clean=t=>String(t||'').replace(/^(Incorrect|Correct)\s*/,'').replace(/<[^>]+>/g,'').trim();
  const short=(t,n)=>{t=clean(t);return t.length>n?t.slice(0,n-1)+'…':t};
  const TOPS=[7,8,9,10,11,12];
  const rows={};TOPS.forEach(n=>rows[n]=[]);const other=[];
  L.forEach(e=>e.soal.forEach(s=>{const tp=(s.tp||[]);const inU=tp.filter(n=>n>=7);inU.forEach(n=>rows[n].push({e,s}));if(!inU.length)other.push({e,s})}));
  const lab=e=>e.id.includes('-')?e.y+' (paket '+e.id.split('-')[1]+')':String(e.y);
  const link=(e,s)=>`#arsip-${e.id}~${s.n}`;
  const ttl=n=>(T.find(t=>t.no===n)||{}).title||'';
  const matrix=`<table class="tbl"><tr><th>Tahun</th>${TOPS.map(n=>`<th><a href="#bab-bt${n}" data-go="bt${n}">Bab ${n}</a></th>`).join('')}</tr>`+L.map(e=>`<tr><td><b>${lab(e)}</b></td>${TOPS.map(n=>{const ss=e.soal.filter(s=>(s.tp||[]).includes(n));return `<td>${ss.map(s=>`<a href="${link(e,s)}" title="${esc((s.sub||{})[n]||'')}">${s.n}</a>`).join(', ')||'<span style="color:var(--gray)">–</span>'}</td>`}).join('')}</tr>`).join('')+`<tr><th>Jumlah soal</th>${TOPS.map(n=>`<th>${rows[n].length}</th>`).join('')}</tr></table>`;
  const sec=n=>{const r=rows[n];const pts=r.reduce((a,x)=>a+(x.s.pts||0),0);const yrs=new Set(r.map(x=>x.e.y)).size;
    return `<details class="card" id="bt${n}" ${n===7?'open':''}><summary style="cursor:pointer;font-size:1.05rem"><b>Bab ${n} · ${esc(ttl(n))}</b> <span class="chip hot">${r.length} soal</span><span class="chip">${yrs} tahun</span><span class="chip">${pts} poin</span> <a class="chip" href="#bab-${n}">Materi bab ${n}</a></summary><table class="tbl"><tr><th>Tahun</th><th>No.</th><th>Topik di bab ini</th><th>Isi soal</th><th>Poin</th><th>Bab lain</th></tr>`+
    r.map(x=>`<tr><td>${lab(x.e)}</td><td><a href="${link(x.e,x.s)}"><b>${x.s.n}</b></a></td><td><b>${esc((x.s.sub||{})[n]||'')}</b></td><td><a href="${link(x.e,x.s)}" style="color:inherit">${esc(short(x.s.ttl||(x.s.intro||''),110))}</a></td><td>${x.s.pts||''}</td><td>${(x.s.tp||[]).filter(k=>k!==n).map(k=>'Bab '+k).join(', ')}</td></tr>`).join('')+`</table></details>`};
  const oth=other.length?`<details class="card"><summary style="cursor:pointer"><b>Di luar bab 7–12</b> (gas, termokimia, redoks, dll.) <span class="chip">${other.length} soal</span></summary><table class="tbl"><tr><th>Tahun</th><th>No.</th><th>Bab &amp; topik</th><th>Isi soal</th></tr>${other.map(x=>`<tr><td>${lab(x.e)}</td><td><a href="${link(x.e,x.s)}"><b>${x.s.n}</b></a></td><td>${(x.s.tp||[]).map(k=>'<b>Bab '+k+'</b> '+esc(((x.s.sub||{})[k])||'')).join('<br>')||'–'}</td><td>${esc(short(x.s.ttl,100))}</td></tr>`).join('')}</table></details>`:'';
  const tot=TOPS.reduce((a,n)=>a+rows[n].length,0);
  app.innerHTML=`<a class="back" href="#home">← Beranda</a><h2 class="sec">${ICON('exam',26)} Arsip UAS dikelompokkan per bab</h2><div class="row" style="margin-bottom:10px"><a class="btn sm alt" href="#arsip">Per tahun</a><a class="btn sm" href="#arsip-bab">Per bab (7–12)</a></div>
  <div class="card pink">Semua soal UAS 2010–2025 dibagi menurut bab materi. Angka di tabel adalah <b>nomor soal</b>; klik angkanya untuk langsung membuka soal itu (lengkap dengan soal asli dan pembahasan). Soal yang memuat dua bab ditampilkan di kedua bab. Pembagian bab berdasarkan isi soal; sebagian soal campuran bisa diperdebatkan.</div>
  <div class="card"><h3 style="margin-top:0">Peta soal: tahun × bab</h3>${matrix}<small>${tot} entri soal untuk bab 7–12 dari ${L.length} paket ujian.</small></div>
  ${TOPS.map(sec).join('')}${oth}`;
  $$('a[data-go]').forEach(a=>a.onclick=ev=>{ev.preventDefault();const d=document.getElementById(a.dataset.go);if(d){d.open=true;d.scrollIntoView({behavior:'smooth'})}});
}
/* ---------- grades & schedule ---------- */
function idx(na){return na>=75?'A':na>=68?'AB':na>=60?'B':na>=53?'BC':na>=45?'C':na>=38?'D':'E'}
function viewGrades(){
  stopVideo();
  const rows=[['Kuis 1 (minggu 5)','Topik 1, 2, 3'],['Kuis 2 (minggu 12)','Topik 7, 8, 9, 10'],['UTS · Sabtu, 10 Oktober 2026','Topik 1–6'],['UAS · Senin, 7 Desember 2026','Topik 7–12'],['UP · Senin, 21 Desember 2026','Seluruh topik (hanya untuk indeks sementara D/E; maks. C; tidak wajib)']];
  app.innerHTML=`<a class="back" href="#home">← Beranda</a><h2 class="sec">${ICON('target',26)} Jadwal, Aturan & Kalkulator Nilai</h2>
  <div class="card pink" id="plan"></div>
  <div class="card"><table class="tbl"><tr><th>Kegiatan</th><th>Materi</th></tr>${rows.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join('')}</table>
  <p>Kuis = rerata 2 kuis (kuis yang tidak diikuti = 0). TUGAS = Kuis Mandiri di EDUNEX KI1101 General Chemistry I [Parent Class] (token pendaftaran: <b>TCEG2F</b>). Wajib ikut minimal 2 kali ujian. Tidak ada kuis/ujian susulan.</p>
  <p><b>NA tanpa UP</b> = 0,05·TUGAS + 0,25·Kuis + 0,35·UTS + 0,35·UAS<br><b>NA dengan UP</b> = 0,05·TUGAS + 0,25·Kuis + 0,10·UTS + 0,10·UAS + 0,50·UP (NA akhir = yang lebih baik; indeks maks. C bila memakai UP)</p>
  <p><b>Konversi:</b> NA ≥ 75 → A · 68–74,9 → AB · 60–67,9 → B · 53–59,9 → BC · 45–52,9 → C · 38–44,9 → D · &lt; 38 → E</p></div>
  <div class="card pink"><h3 style="margin-top:0">${ICON('calc',18)} Kalkulator NA</h3><div class="row"><label>Tugas <input type="number" id="g1" value="80" style="width:90px"></label><label>Kuis 1 <input type="number" id="g2" value="70" style="width:90px"></label><label>Kuis 2 <input type="number" id="g3" value="70" style="width:90px"></label><label>UTS <input type="number" id="g4" value="70" style="width:90px"></label><label>UAS <input type="number" id="g5" value="70" style="width:90px"></label><label>UP (opsional) <input type="number" id="g6" placeholder="—" style="width:90px"></label></div><div class="stat" id="gr" style="margin-top:10px"></div></div>
  <div class="card"><h3 style="margin-top:0">${ICON('target',18)} Target: UAS berapa yang kubutuhkan?</h3><div class="row"><label>Target indeks <select id="tg"><option value="75">A (≥75)</option><option value="68">AB (≥68)</option><option value="60">B (≥60)</option><option value="53">BC (≥53)</option><option value="45">C (≥45)</option></select></label><span id="tgr" style="font-weight:900"></span></div><small>Memakai nilai tugas, kuis, dan UTS pada kalkulator di atas (skema tanpa UP).</small></div>`;
  const PL=[['Kamis 3 Des','Topik 7 (struktur atom) & 8 (ikatan): ringkasan + Simulasi ∞ Mudah ±15 soal tiap topik. Hafal E foton, Bohr, konfigurasi, Born–Haber, energi kisi.'],['Jumat 4 Des','Topik 9 (VSEPR, polaritas) & 10 (hibridisasi, MO): ringkasan + ∞ Sedang. Malam: Ulang soal yang pernah salah.'],['Sabtu 5 Des','Topik 11 (gaya antarmolekul, diagram fasa, Clausius–Clapeyron) & 12 (sel satuan, densitas, Bragg). ∞ Sedang lalu Sulit. Sore: arsip UAS 2–3 tahun terakhir.'],['Minggu 6 Des','Pagi: Mode ujian cakupan UAS 30 soal + timer. Siang: Ulang soal salah + baca “jebakan umum”. Sore: HOTS topik 8–12. Malam: tidur cukup.'],['Senin 7 Des (UAS)','Pagi: baca ulang daftar soal salah & rumus kunci saja. Jangan materi baru.']];
  const hd=Math.ceil((new Date('2026-12-07T00:00:00+07:00')-Date.now())/864e5);
  const drawPlan=()=>{P.plan=P.plan||{};$('#plan').innerHTML=`<h3 style="margin-top:0">📅 Rencana belajar UAS (topik 7–12) · ${hd>0?'H-'+hd:hd===0?'HARI INI':'selesai'}</h3>${PL.map((r,i)=>`<label style="display:flex;gap:8px;align-items:flex-start;margin:6px 0"><input type="checkbox" data-i="${i}" ${P.plan[i]?'checked':''} style="margin-top:4px"><span><b>${r[0]}</b> — ${r[1]}</span></label>`).join('')}<div class="row" style="margin-top:8px"><a class="btn sm" href="#ujian">Mulai latihan →</a></div>`;$$('#plan input').forEach(c=>c.onchange=()=>{P.plan[c.dataset.i]=c.checked;save()})};
  drawPlan();
  const calc=()=>{const v=i=>+($('#g'+i).value)||0,T_=v(1),K=(v(2)+v(3))/2,UT=v(4),UA=v(5);const na=.05*T_+.25*K+.35*UT+.35*UA;let h=`<div><b>${na.toFixed(1)}</b>NA tanpa UP · indeks ${idx(na)}</div>`;
    if($('#g6').value!==''){const nu=.05*T_+.25*K+.1*UT+.1*UA+.5*v(6);let ix=idx(nu);if('ABABC'.includes(ix)&&ix!=='C')ix='C';const best=Math.max(na,nu);h+=`<div><b>${nu.toFixed(1)}</b>NA dengan UP · indeks maks. C (${idx(nu)}→${ix})</div><div><b>${best.toFixed(1)}</b>NA yang dipakai</div>`}
    $('#gr').innerHTML=h;const tg=+$('#tg').value,need=(tg-.05*T_-.25*K-.35*UT)/.35;$('#tgr').textContent=need>100?`Butuh UAS ≈ ${need.toFixed(1)} (>100: sulit dicapai tanpa UP)`:need<=0?'Sudah aman: UAS berapa pun tercapai':`Butuh UAS ≥ ${need.toFixed(1)}`};
  $$('input,select',app).forEach(e=>e.oninput=calc);$('#tg').onchange=calc;calc();
}
/* ---------- sources checklist ---------- */
function viewSources(){
  stopVideo();
  const pdfs=['M02-Latihan-Atom-Molekul','M03-Latihan-Konsep-Mol','M04-Latihan-Stoikiometri','M05-Latihan-Gas','M06-Latihan-Termokimia','M08-Latihan-Struktur-Atom','M09-Latihan-Struktur-Molekul-1','M10-Latihan-Struktur-Molekul-2','M11-Latihan-Padatan-Interaksi','M13-Materi-Unsur-Senyawa-Tabel-Periodik','M14-Latihan-Stoikiometri','M14-Materi-Konsep-Mol-Stoikiometri','M15-Materi-Stoikiometri-Larutan','M16-Materi-Redoks-Stoikiometri','M17-Materi-Gas','M18-Latihan-Termokimia-Termodinamika','M18-Materi-Energi','M19-Materi-Struktur-Atom','M20-Latihan-Ikatan-1','M20-Materi-Ikatan-Kimia','M21-Latihan-Ikatan-1-2','M21-Latihan-Struktur-Atom-Molekul','M21-Materi-Struktur-Molekul-Teori-Ikatan','M22-Latihan-Gaya-Antarmolekul','M22-Materi-Sifat-Cairan-Padatan','M23-Soal-UTS-UAS-Gas-Cairan-Padatan'];
  const zips=[['iSpring-Unsur','u','Unsur, Senyawa dan Tabel Periodik (zip-mu)'],['iSpring-Stoikiometri','s','Stoikiometri (zip-mu)'],['iSpring-Stoikiometri-Larutan','sl','Stoikiometri Larutan'],['iSpring-Redoks','r','Redoks & Stoikiometri'],['iSpring-Energi','e','Energi dan Perubahannya'],['iSpring-Struktur-Atom','a','Struktur Atom'],['iSpring-Ikatan-Kimia','i','Ikatan Kimia'],['iSpring-Struktur-Molekul','m','Struktur Molekul (zip-mu)'],['iSpring-Gaya-Antarmolekul','g','Gaya Antarmolekul, Sifat Cairan & Struktur Padatan (zip-mu)'],['iSpring-Gas','-','Gas (rangka kosong)'],['iSpring-Gas-Flash','-','Gas Flash (konten Flash)']];
  const where=f=>T.filter(t=>t.src.lat.some(l=>l.startsWith(f))||(f.includes('-Materi-')&&t.src.pdfName.startsWith(f.slice(0,3)))||(f.startsWith('M23')&&t.src.lat.some(l=>l.startsWith('M23')))).map(t=>t.no);
  const pr=pdfs.map(f=>({f,w:where(f)}));
  app.innerHTML=`<a class="back" href="#home">← Beranda</a><h2 class="sec">${ICON('books',26)} Daftar Sumber & Pengecekan Kelengkapan</h2><div class="card pink">Semua berkas dari folder Google Drive dan 4 zip iSpring-mu dimasukkan. Kolom “Ada di topik” memperlihatkan bab yang memuat berkas itu (materi, latihan, atau slide). Tanda centang = sudah dimasukkan.</div>
  <div class="card"><h3 style="margin-top:0">PDF Drive (${pdfs.length} berkas)</h3><table class="tbl"><tr><th>Berkas</th><th>Ada di topik</th><th></th></tr>${pr.map(r=>`<tr><td>${esc(r.f)}</td><td>${r.w.length?r.w.map(n=>`<a href="#bab-${n}">${n}</a>`).join(', '):'—'}</td><td>${r.w.length?ICON('check',18):ICON('warn',18)}</td></tr>`).join('')}</table></div>
  <div class="card"><h3 style="margin-top:0">iSpring (${zips.length} zip)</h3><table class="tbl"><tr><th>Zip</th><th>Isi</th><th>Ada di topik</th><th></th></tr>${zips.map(z=>{const w=z[1]==='-'?[5]:T.filter(t=>t.src.is===z[1]).map(t=>t.no);return `<tr><td>${z[0]}.zip</td><td>${z[2]}</td><td>${w.map(n=>`<a href="#bab-${n}">${n}</a>`).join(', ')}</td><td>${z[1]==='-'?ICON('info',18)+' tak dapat dirender; isi setara M17':ICON('check',18)}</td></tr>`}).join('')}</table></div>
  <div class="card"><h3 style="margin-top:0">Catatan data soal</h3><ul><li>M06 no.8: kalor jenis besi tertulis 0,129 (salah ketik) → dipakai 0,449.</li><li>M06 no.9: kalor per gram alkohol tampak 10× terlalu besar; dijawab sesuai angka soal + catatan.</li><li>M18 no.10: kapasitas kalor 97 kJ/°C menghasilkan ΔE kecil (nilai nyata ≈ −2220 kJ/mol); dijawab sesuai data soal.</li><li>Slide kuliah gas (van der Waals Xe): suku koreksi 5,1 atm seharusnya 9,4 atm (hasil benar ≈ 10,6 atm).</li><li><b>Arsip UAS 2010–2025</b> (<a href="#arsip">buka</a>): 2018 kunci resmi a(SrTiO₃) = 116,4 pm keliru, dipakai 399 pm; 2021 energi kisi KF diterima 835–910 kJ/mol dan ΔHvap metanol diterima 36–40 kJ/mol (bergantung data); 2025 beberapa soal menyebut energi per atom/ekuivalen S₂, dijawab dengan catatan; 2016 soal CO₂ menukar titik tripel dan titik kritis (dipakai nilai yang benar); 2012 soal 2, 4, 5 dan 2011 soal 3–4 tidak terbaca di scan sehingga tidak dimasukkan; 2010–2012, 2016, 2017 tidak berkunci, jawaban dihitung ulang.</li></ul></div>`;
}
route();
})();
