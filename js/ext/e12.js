(function(){
const T=window.TOPICS.find(t=>t.no===12);if(!T)return;
T.sections.push(
{h:'7. Rangkuman parameter sel satuan kubus dan contoh perhitungan',html:`<table class="tbl"><tr><th>Sel</th><th>Atom/sel</th><th>Bil. koordinasi</th><th>Rusuk a terhadap r</th><th>Fraksi kemasan</th></tr><tr><td>Kubus sederhana (SC)</td><td>1</td><td>6</td><td>a = 2r</td><td>52,4%</td></tr><tr><td>Kubus berpusat badan (BCC)</td><td>2</td><td>8</td><td>a = 4r/√3</td><td>68,0%</td></tr><tr><td>Kubus berpusat muka (FCC)</td><td>4</td><td>12</td><td>a = 4r/√2 = 2√2 r</td><td>74,0%</td></tr></table>
<p><b>Rapat massa:</b> ρ = Z·M/(N_A·a³).</p>
<p><b>Contoh Cu (FCC, r = 127,8 pm, M = 63,55):</b> a = 4(127,8)/√2 = 361,5 pm = 3,615×10⁻⁸ cm; ρ = 4(63,55)/[6,022×10²³ × (3,615×10⁻⁸)³] = <b>8,94 g/cm³</b>.</p>
<p><b>Contoh Fe (BCC, r = 124 pm, M = 55,85):</b> a = 4(124)/√3 = 286,4 pm; ρ = 2(55,85)/[6,022×10²³ × (2,864×10⁻⁸)³] = <b>7,90 g/cm³</b>.</p>
<p><b>Contoh NaCl (a = 2(r₊ + r₋) = 2(102 + 181) = 566 pm):</b> ρ = 4(58,44)/[6,022×10²³ × (5,66×10⁻⁸)³] = <b>2,14 g/cm³</b>.</p>
<p><b>Menentukan jari-jari dari rapat massa:</b> a = (Z M/(ρ N_A))^{1/3}, lalu r dari hubungan a–r sesuai jenis kisi.</p>`},
{h:'8. Struktur ionik, rasio jari-jari, dan celah',html:`<table class="tbl"><tr><th>r₊/r₋</th><th>Bil. koordinasi kation</th><th>Struktur</th><th>Contoh</th></tr><tr><td>0,225–0,414</td><td>4</td><td>seng blenda (ZnS), wurtzit</td><td>ZnS, CdS, BeO</td></tr><tr><td>0,414–0,732</td><td>6</td><td>NaCl (rock salt)</td><td>NaCl, KCl, MgO</td></tr><tr><td>0,732–1,0</td><td>8</td><td>CsCl</td><td>CsCl, CsBr</td></tr></table>
<table class="tbl"><tr><th>Struktur</th><th>Ion per sel</th><th>BK</th><th>Susunan</th></tr><tr><td>NaCl</td><td>4 Na⁺ + 4 Cl⁻</td><td>6 : 6</td><td>anion FCC, kation di semua lubang oktahedral</td></tr><tr><td>CsCl</td><td>1 Cs⁺ + 1 Cl⁻</td><td>8 : 8</td><td>kubus sederhana, ion lawan di pusat</td></tr><tr><td>ZnS (blenda)</td><td>4 Zn²⁺ + 4 S²⁻</td><td>4 : 4</td><td>S²⁻ FCC, Zn²⁺ di ½ lubang tetrahedral</td></tr><tr><td>CaF₂ (fluorit)</td><td>4 Ca²⁺ + 8 F⁻</td><td>8 : 4</td><td>Ca²⁺ FCC, F⁻ di semua lubang tetrahedral</td></tr><tr><td>Na₂O (anti-fluorit)</td><td>4 O²⁻ + 8 Na⁺</td><td>4 : 8</td><td>kebalikan fluorit</td></tr></table>
<p><b>Lubang:</b> setiap atom pada kisi rapat (FCC/HCP) menghasilkan <b>1 lubang oktahedral</b> dan <b>2 lubang tetrahedral</b>. Dalam FCC: 4 atom, 4 oktahedral, 8 tetrahedral.</p>
<p><b>Menentukan kontak ion:</b> NaCl: kation–anion bersentuhan sepanjang rusuk: a = 2(r₊ + r₋). CsCl: sepanjang diagonal ruang: a√3 = 2(r₊ + r₋). ZnS: sepanjang diagonal ruang: a√3/4 = r₊ + r₋. CaF₂: a√3/4 = r(Ca²⁺) + r(F⁻).</p>
<p><b>Bragg untuk kubus:</b> nλ = 2d sinθ; d = a/√(h² + k² + l²). Contoh Al (FCC, a = 404,9 pm, λ = 154 pm): d₁₁₁ = 233,8 pm; θ₁₁₁ = sin⁻¹(154/(2×233,8)) = <b>19,2°</b>. Pada FCC hanya bidang h, k, l semuanya ganjil atau semuanya genap yang muncul; BCC: h + k + l genap.</p>`}
);
T.cards.push(['Fraksi kemasan SC, BCC, FCC?','52,4%; 68,0%; 74,0%.'],['a terhadap r BCC dan FCC?','BCC a = 4r/√3; FCC a = 4r/√2.'],['Lubang per atom di FCC?','1 oktahedral dan 2 tetrahedral.'],['Rasio jari-jari untuk NaCl?','0,414–0,732 (BK 6).'],['BK CaF₂?','Ca²⁺ 8; F⁻ 4.'],['d untuk kubus?','d = a/√(h²+k²+l²).'],['Aturan refleksi FCC/BCC?','FCC: h,k,l semua ganjil atau semua genap; BCC: h+k+l genap.']);
T.quiz.push(
{q:'Fraksi kemasan sel FCC adalah …',o:['52%','68%','74%','81%'],a:2,e:'FCC 74% (BK 12).'},
{q:'Jumlah ion pada sel satuan CaF₂ adalah …',o:['4 Ca²⁺, 4 F⁻','4 Ca²⁺, 8 F⁻','8 Ca²⁺, 4 F⁻','1 Ca²⁺, 2 F⁻'],a:1,e:'Ca²⁺ FCC (4); F⁻ di 8 lubang tetrahedral.'},
{q:'Rasio r₊/r₋ = 0,52 memprediksi struktur …',o:['ZnS','NaCl','CsCl','CaF₂'],a:1,e:'0,414–0,732 → BK 6, NaCl.'},
{q:'Rapat massa Cu (FCC, r = 127,8 pm, M = 63,55) kira-kira …',o:['7,2','8,9','9,6','10,5'],a:1,e:'a = 361,5 pm; ρ = 8,94 g/cm³.'},
{q:'Jumlah lubang tetrahedral dalam satu sel FCC adalah …',o:['4','6','8','12'],a:2,e:'2 per atom × 4 atom.'}
);
T.latihan.push(
{src:'Pendalaman',n:'D1',q:'Logam FCC memiliki ρ = 2,70 g/cm³ dan M = 26,98. Hitung rusuk a dan jari-jari atom.',dk:'Z = 4; N_A = 6,022×10²³.',dt:'a dan r.',jb:'a³ = ZM/(ρN_A) = 4(26,98)/(2,70 × 6,022×10²³) = 6,637×10⁻²³ cm³ → a = 4,05×10⁻⁸ cm = <b>405 pm</b>. r = a√2/4 = <b>143 pm</b> (Al).',ans:'a = 405 pm; r = 143 pm'},
{src:'Pendalaman',n:'D2',q:'Logam BCC dengan r = 124 pm dan M = 55,85 g/mol. Hitung ρ.',dk:'Z = 2; a = 4r/√3.',dt:'ρ.',jb:'a = 286,4 pm. ρ = 2(55,85)/(6,022×10²³ × (2,864×10⁻⁸)³) = <b>7,90 g/cm³</b>.',ans:'7,90 g/cm³'},
{src:'Pendalaman',n:'D3',q:'CaF₂: r(Ca²⁺) = 99 pm; r(F⁻) = 133 pm. Hitung a dan ρ (M = 78,08).',dk:'Kontak ion di diagonal ruang: a√3/4 = r₊ + r₋.',dt:'a dan ρ.',jb:'a = 4(232)/√3 = 535,8 pm. ρ = 4(78,08)/(6,022×10²³ × (5,358×10⁻⁸)³) = <b>3,37 g/cm³</b> (data ≈ 3,18).',ans:'a ≈ 536 pm; ρ ≈ 3,4 g/cm³'},
{src:'Pendalaman',n:'D4',q:'Sinar-X λ = 154 pm pada kristal kubus a = 404,9 pm. Hitung sudut difraksi orde 1 bidang (200).',dk:'d = a/√(4) = 202,5 pm.',dt:'θ.',jb:'sinθ = 154/(2 × 202,5) = 0,380 → θ = <b>22,3°</b>.',ans:'22,3°'}
);
})();
