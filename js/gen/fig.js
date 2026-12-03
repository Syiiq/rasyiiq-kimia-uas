/* Gambar SVG kecil untuk soal generator (skema, bukan skala) */
(function(){
const W=window;W.GEN=W.GEN||{};
const wrap=(w,h,body,cap)=>`<figure class="gfig"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${cap}" style="width:100%;max-width:${w}px;height:auto;color:inherit;font:11px sans-serif">${body}</svg><figcaption>${cap}</figcaption></figure>`;
/* diagram fasa skematis; pos: 0 = di bawah titik tripel, 1 = di antara, 2 = di atas titik kritis */
function phase(pos){
  const yT=150,yC=70,xT=90,xC=230,yL=pos===0?185:pos===1?110:35;
  const body=`<g fill="none" stroke="currentColor" stroke-width="1.6">
  <path d="M30 10V200H270"/>
  <path d="M${xT} ${yT}L${xT+8} 30"/>
  <path d="M${xT} ${yT}Q${xT+70} ${yT-5} ${xC} ${yC}"/>
  <path d="M${xT} ${yT}Q${xT-30} ${yT+25} 40 ${195}"/></g>
  <circle cx="${xT}" cy="${yT}" r="3.5" fill="currentColor"/><circle cx="${xC}" cy="${yC}" r="3.5" fill="currentColor"/>
  <line x1="30" x2="270" y1="${yL}" y2="${yL}" stroke="#e0457b" stroke-dasharray="5 4" stroke-width="1.6"/>
  <polygon points="262,${yL-4} 270,${yL} 262,${yL+4}" fill="#e0457b"/>
  <text x="${xT+14}" y="${yT+14}">titik tripel</text><text x="${xC-30}" y="${yC-8}">titik kritis</text>
  <text x="62" y="60">padat</text><text x="140" y="60">cair</text><text x="190" y="150">gas</text>
  <text x="4" y="14">P</text><text x="258" y="196">T</text>
  <text x="34" y="${yL-5}" fill="#e0457b">P soal (dipanaskan →)</text>`;
  return wrap(280,210,body,'Diagram fasa skematis (tidak berskala)');
}
/* sel satuan kubik: SC/BCC/FCC */
function cell(type){
  const f=[[40,60],[130,60],[130,150],[40,150]],b=[[70,30],[160,30],[160,120],[70,120]];
  const ed=[[f[0],f[1]],[f[1],f[2]],[f[2],f[3]],[f[3],f[0]],[b[0],b[1]],[b[1],b[2]],[b[2],b[3]],[b[3],b[0]],[f[0],b[0]],[f[1],b[1]],[f[2],b[2]],[f[3],b[3]]];
  const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
  let at=f.concat(b),extra=[];
  if(type==='BCC')extra=[mid(f[0],b[2])];
  if(type==='FCC')extra=[mid(f[0],f[2]),mid(b[0],b[2]),mid(f[0],b[3]),mid(f[1],b[2]),mid(f[0],b[1]),mid(f[3],b[2])];
  const body=`<g stroke="currentColor" stroke-width="1.4" fill="none">${ed.map(([p,q],i)=>`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}"${i>=4&&i<8||i>=8&&i<12&&0?' stroke-dasharray="3 3"':''}/>`).join('')}</g>`+
   at.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="#6a8dff" fill-opacity=".75" stroke="currentColor"/>`).join('')+
   extra.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="#e0457b" fill-opacity=".75" stroke="currentColor"/>`).join('')+
   `<text x="180" y="95">biru = pojok</text>${extra.length?'<text x="180" y="112" fill="#e0457b">merah = '+(type==='BCC'?'pusat sel':'pusat muka')+'</text>':''}`;
  return wrap(280,175,body,'Sel satuan '+type+' (skema)');
}
W.GEN.FIG={phase,cell};
})();
