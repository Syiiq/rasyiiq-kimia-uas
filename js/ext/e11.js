(function(){
const T=window.TOPICS.find(t=>t.no===11);if(!T)return;
T.sections.push(
{h:'7. Perhitungan: Clausius–Clapeyron dan kurva pemanasan',html:`<p><b>Clausius–Clapeyron:</b> ln(P₂/P₁) = −(ΔH_vap/R)(1/T₂ − 1/T₁).</p>
<p><b>Contoh 1:</b> air, ΔH_vap = 40,7 kJ/mol; P₁ = 1 atm pada 373,15 K. Tekanan uap pada 90 °C (363,15 K): ln(P₂/P₁) = −(40700/8,314)(1/363,15 − 1/373,15) = −4895,3 × 7,38×10⁻⁵ = −0,361 → P₂ = <b>0,697 atm</b> (data: 0,692 atm).</p>
<p><b>Contoh 2 (kurva pemanasan):</b> 36,0 g es −10 °C dipanaskan menjadi uap 110 °C (c es = 2,09; c air = 4,184; c uap = 2,01 J/g·°C; ΔH_fus = 6,01; ΔH_vap = 40,7 kJ/mol; n = 2,00 mol).</p>
<table class="tbl"><tr><th>Tahap</th><th>Rumus</th><th>q (kJ)</th></tr><tr><td>es −10 → 0 °C</td><td>m c ΔT = 36 × 2,09 × 10</td><td>0,75</td></tr><tr><td>melebur</td><td>n ΔH_fus = 2,00 × 6,01</td><td>12,0</td></tr><tr><td>air 0 → 100 °C</td><td>36 × 4,184 × 100</td><td>15,1</td></tr><tr><td>menguap</td><td>2,00 × 40,7</td><td>81,4</td></tr><tr><td>uap 100 → 110 °C</td><td>36 × 2,01 × 10</td><td>0,72</td></tr><tr><td colspan="2"><b>Total</b></td><td><b>≈ 110 kJ</b></td></tr></table>
<p>Tahap perubahan fasa (dataran) menyerap kalor paling besar, terutama penguapan.</p>`},
{h:'8. Tren titik didih dan trik membandingkan zat',html:`<ul><li><b>Hidrida golongan 14, 15, 16, 17:</b> titik didih naik dengan massa (London), kecuali NH₃, H₂O, HF yang anomali tinggi karena ikatan hidrogen. H₂O (2 H dan 2 pb per molekul) &gt; HF &gt; NH₃ dalam titik didih.</li>
<li><b>Isomer:</b> n-pentana (36 °C) &gt; isopentana (28 °C) &gt; neopentana (9,5 °C): bentuk memanjang punya luas permukaan kontak lebih besar, dispersi lebih kuat.</li>
<li><b>Massa mirip:</b> ikatan hidrogen &gt; dipol–dipol &gt; London. Etanol (78 °C, ikatan H) &gt; dimetil eter (−24 °C); propana (−42 °C) &lt; asetaldehida (21 °C) &lt; etanol.</li>
<li><b>Gas mulia & halogen:</b> He −269 → Xe −108 °C; F₂ −188 → I₂ 184 °C: polarisabilitas naik dengan jumlah elektron.</li>
<li><b>Viskositas dan tegangan permukaan</b> naik dengan gaya antarmolekul dan panjang rantai; turun dengan kenaikan suhu. Air membentuk meniskus cekung (adhesi &gt; kohesi), merkuri cembung.</li>
<li><b>Tekanan uap:</b> makin lemah gaya antarmolekul, makin tinggi tekanan uap pada suhu yang sama dan makin rendah titik didih. Titik didih turun di dataran tinggi karena tekanan luar lebih rendah.</li>
<li><b>Diagram fasa:</b> kemiringan garis padat–cair negatif pada air (es kurang rapat dari air), positif pada CO₂ dan sebagian besar zat. CO₂ menyublim pada 1 atm karena tekanan titik tripel (5,11 atm) &gt; 1 atm.</li></ul>`}
);
T.cards.push(['Rumus Clausius–Clapeyron?','ln(P₂/P₁) = −(ΔH_vap/R)(1/T₂ − 1/T₁).'],['Mengapa neopentana didih rendah?','Bentuk bulat, luas kontak kecil, dispersi London lemah.'],['Mengapa CO₂ menyublim di 1 atm?','Tekanan titik tripel 5,11 atm > 1 atm.'],['Kemiringan garis padat–cair air?','Negatif (es kurang rapat dari air).'],['Tahap kurva pemanasan paling besar kalor?','Penguapan (ΔH_vap ≫ ΔH_fus).']);
T.quiz.push(
{q:'Zat dengan titik didih paling tinggi adalah …',o:['CH₃OCH₃','CH₃CH₂OH','CH₃CH₂CH₃','CH₃CHO'],a:1,e:'Ikatan hidrogen pada etanol.'},
{q:'Isomer pentana dengan titik didih terendah adalah …',o:['n-pentana','isopentana','neopentana','semua sama'],a:2,e:'Neopentana bentuk bulat, kontak sedikit.'},
{q:'Tekanan uap air 90 °C jika ΔH_vap = 40,7 kJ/mol dan 1 atm pada 100 °C adalah …',o:['0,35 atm','0,70 atm','0,90 atm','1,40 atm'],a:1,e:'ln(P₂) = −0,361 → 0,697 atm.'},
{q:'Garis padat–cair pada diagram fasa air condong ke …',o:['kanan','kiri','vertikal tepat','tidak ada'],a:1,e:'Kemiringan negatif.'},
{q:'Tahap yang menyerap kalor terbesar saat memanaskan 1 mol es −10 °C ke uap 110 °C adalah …',o:['pelelehan','pemanasan air','penguapan','pemanasan uap'],a:2,e:'ΔH_vap = 40,7 kJ/mol.'}
);
T.latihan.push(
{src:'Pendalaman',n:'D1',q:'Titik didih normal etanol 78 °C dan ΔH_vap = 38,6 kJ/mol. Hitung tekanan uap etanol pada 50 °C.',dk:'T₁ = 351,15 K (1 atm); T₂ = 323,15 K.',dt:'P₂.',jb:'ln(P₂/1) = −(38600/8,314)(1/323,15 − 1/351,15) = −4642,7 × 2,468×10⁻⁴ = −1,146 → P₂ = <b>0,318 atm</b>.',ans:'0,32 atm'},
{src:'Pendalaman',n:'D2',q:'Hitung kalor untuk mengubah 18,0 g es 0 °C menjadi uap 100 °C.',dk:'ΔH_fus = 6,01; c air = 4,184; ΔH_vap = 40,7 kJ/mol; n = 1,00 mol.',dt:'q total.',jb:'q = 6,01 + (18,0 × 4,184 × 100/1000 = 7,53) + 40,7 = <b>54,2 kJ</b>.',ans:'54,2 kJ'},
{src:'Pendalaman',n:'D3',q:'Urutkan titik didih: HF, HCl, HBr, HI dan jelaskan anomalinya.',dk:'Data: HF 19,5; HCl −85; HBr −67; HI −35 °C.',dt:'Urutan.',jb:'HCl &lt; HBr &lt; HI &lt; HF. HCl→HI naik karena London (massa/polarisabilitas naik); HF anomali tinggi karena ikatan hidrogen kuat (F kecil, sangat elektronegatif).',ans:'HCl < HBr < HI < HF'}
);
})();
