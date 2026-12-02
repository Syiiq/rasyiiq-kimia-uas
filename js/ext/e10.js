(function(){
const T=window.TOPICS.find(t=>t.no===10);if(!T)return;
T.sections.push(
{h:'7. Hibridisasi dan menghitung σ/π pada molekul besar',html:`<table class="tbl"><tr><th>Hibridisasi</th><th>Orbital sisa (tak terhibridisasi)</th><th>Ikatan yang bisa dibentuk</th><th>Sudut / bentuk</th></tr>
<tr><td>sp</td><td>2 orbital p</td><td>2σ + hingga 2π</td><td>180°, linier</td></tr>
<tr><td>sp²</td><td>1 orbital p</td><td>3σ + 1π</td><td>120°, datar</td></tr>
<tr><td>sp³</td><td>tidak ada</td><td>4σ</td><td>109,5°, tetrahedral</td></tr>
<tr><td>sp³d</td><td>–</td><td>5σ (termasuk pb)</td><td>bipiramida segitiga</td></tr>
<tr><td>sp³d²</td><td>–</td><td>6σ (termasuk pb)</td><td>oktahedral</td></tr></table>
<p><b>Aturan penghitungan:</b> setiap ikatan tunggal = 1σ; ikatan rangkap dua = 1σ + 1π; ikatan rangkap tiga = 1σ + 2π. Hibridisasi tiap atom = jumlah domain atom itu (σ + pb), bukan jumlah ikatan total.</p>
<table class="tbl"><tr><th>Molekul</th><th>Hibridisasi atom</th><th>Total σ</th><th>Total π</th></tr>
<tr><td>C₂H₄ (etena)</td><td>C: sp²</td><td>5</td><td>1</td></tr>
<tr><td>C₂H₂ (etuna)</td><td>C: sp</td><td>3</td><td>2</td></tr>
<tr><td>C₆H₆ (benzena)</td><td>C: sp²</td><td>12</td><td>3 (terdelokalisasi)</td></tr>
<tr><td>HCN</td><td>C: sp; N: sp</td><td>2</td><td>2</td></tr>
<tr><td>CH₃COOH</td><td>CH₃: sp³; C karbonil: sp²</td><td>7</td><td>1</td></tr>
<tr><td>CH₂=CH–C≡N (akrilonitril)</td><td>CH₂, CH: sp²; C≡N: sp, sp</td><td>6</td><td>3</td></tr>
<tr><td>CH₂=C=CH₂ (alena)</td><td>C tengah: sp; C ujung: sp²</td><td>6</td><td>2</td></tr>
<tr><td>C₆H₅COOH (asam benzoat)</td><td>cincin & C karbonil: sp²</td><td>15</td><td>4</td></tr></table>
<p><b>Alena tidak planar:</b> C tengah sp membentuk dua ikatan π pada bidang saling tegak lurus, sehingga dua ujung CH₂ berada pada bidang yang saling tegak lurus.</p>
<p><b>Mengapa isomer cis/trans stabil?</b> Ikatan π adalah tumpang tindih samping orbital p; memutar ikatan C=C memutus tumpang tindih itu, sehingga isomer geometri tidak saling berubah pada suhu biasa.</p>`},
{h:'8. Orbital molekul: prosedur lengkap dan contoh dikerjakan',html:`<p><b>Langkah:</b> (1) hitung elektron valensi total (± muatan); (2) pilih urutan OM: bila <b>Z ≤ 7</b> (Li₂ sampai N₂ dan ion turunannya) π2p <b>di bawah</b> σ2p; bila <b>Z ≥ 8</b> (O₂, F₂) σ2p di bawah π2p; (3) isi dari energi rendah dengan Aufbau, Pauli, Hund; (4) OI = ½(n_ikatan − n_anti); (5) ada elektron tak berpasangan → paramagnetik.</p>
<table class="tbl"><tr><th>Molekul</th><th>e⁻ valensi</th><th>OI</th><th>Magnet</th><th>Panjang ikatan (pm)</th><th>Energi ikatan (kJ/mol)</th></tr>
<tr><td>Li₂</td><td>2</td><td>1</td><td>dia</td><td>267</td><td>105</td></tr>
<tr><td>Be₂</td><td>4</td><td>0</td><td>–</td><td>tidak stabil</td><td>–</td></tr>
<tr><td>B₂</td><td>6</td><td>1</td><td>para (2 e⁻ di π, spin sejajar)</td><td>159</td><td>290</td></tr>
<tr><td>C₂</td><td>8</td><td>2</td><td>dia</td><td>124</td><td>602</td></tr>
<tr><td>N₂</td><td>10</td><td>3</td><td>dia</td><td>110</td><td>945</td></tr>
<tr><td>O₂</td><td>12</td><td>2</td><td>para</td><td>121</td><td>498</td></tr>
<tr><td>F₂</td><td>14</td><td>1</td><td>dia</td><td>142</td><td>≈155</td></tr>
<tr><td>Ne₂</td><td>16</td><td>0</td><td>–</td><td>tidak ada</td><td>–</td></tr></table>
<p><b>Pengaruh menambah/mengambil elektron:</b></p>
<ul><li><b>N₂ → N₂⁺</b>: elektron dilepas dari σ2p (<i>ikatan</i>) → OI 3 → 2,5; ikatan <b>memanjang</b> (110 → 112 pm) dan melemah.</li>
<li><b>O₂ → O₂⁺</b>: elektron dilepas dari π*2p (<i>anti-ikatan</i>) → OI 2 → 2,5; ikatan <b>memendek</b> (121 → 112 pm) dan menguat.</li>
<li><b>O₂ → O₂⁻ → O₂²⁻</b>: elektron masuk π*2p → OI 1,5 → 1; panjang 121 → 134 → 149 pm. Urutan panjang: O₂⁺ &lt; O₂ &lt; O₂⁻ &lt; O₂²⁻.</li>
<li><b>Isoelektron (10 e⁻ valensi, OI = 3):</b> N₂, CO, CN⁻, NO⁺, C₂²⁻ — semua diamagnetik.</li></ul>
<p><b>Heteronuklir:</b> atom lebih elektronegatif punya orbital atom lebih rendah, sehingga OM ikatan lebih mirip orbital atom itu.</p>
<ul><li><b>CO</b> (10 e⁻): OI = 3; HOMO adalah σ yang sebagian besar pb di C (CO mendonorkan pasangan lewat C ke logam); LUMO π* (menerima donasi balik dari logam).</li>
<li><b>NO</b> (11 e⁻): OI = 2,5; satu elektron di π*; paramagnetik; NO⁺ OI = 3 (ikatan memendek); NO⁻ (12 e⁻) OI = 2 dengan 2 e⁻ tak berpasangan seperti O₂.</li>
<li><b>HF</b> (8 e⁻ valensi): hanya 2p_z F + 1s H membentuk σ (2 e⁻); 2s, 2p_x, 2p_y F nonikatan. OI = 1.</li>
<li><b>H₂⁺ dan He₂⁺</b>: OI = 0,5.</li></ul>`},
{h:'9. Membandingkan teori Lewis, VB, dan MO',html:`<table class="tbl"><tr><th>Pertanyaan</th><th>Lewis</th><th>VB + hibridisasi</th><th>MO</th></tr>
<tr><td>Bentuk molekul</td><td>tidak</td><td>ya (dengan VSEPR)</td><td>tidak langsung</td></tr>
<tr><td>Paramagnetisme O₂</td><td>gagal</td><td>gagal</td><td><b>berhasil</b> (2 e⁻ di π*)</td></tr>
<tr><td>Orde ikatan pecahan</td><td>tidak</td><td>lewat resonansi</td><td>langsung (1,5; 2,5)</td></tr>
<tr><td>Delokalisasi (benzena, O₃, NO₃⁻)</td><td>resonansi</td><td>resonansi + π</td><td>OM π terdelokalisasi</td></tr>
<tr><td>Spektrum, warna, konduktor</td><td>tidak</td><td>tidak</td><td>ya (HOMO–LUMO, pita)</td></tr></table>
<p><b>Memilih teori di soal UAS:</b> bentuk molekul/σ–π/sudut → VSEPR + VB; magnetisme, orde ikatan, panjang/energi ikatan ion diatomik → MO; padatan, konduktor/semikonduktor → teori pita.</p>`},
{h:'10. Tambahan: senyawa koordinasi dan teori medan kristal (muncul di arsip UAS 2017–2025)',html:`<p><b>Istilah:</b> kompleks terdiri atas <b>logam pusat</b> dan <b>ligan</b> (pendonor pasangan elektron, basa Lewis). <b>Bilangan koordinasi</b> = jumlah atom donor yang terikat pada logam. <b>Muatan kompleks</b> = muatan logam + jumlah muatan ligan.</p>
<table class="tbl"><tr><th>Ligan</th><th>Tipe</th><th>Atom donor</th></tr>
<tr><td>H₂O (akua), NH₃ (amina), Cl⁻, CN⁻, CO, F⁻</td><td>monodentat</td><td>O, N, Cl, C, C, F</td></tr>
<tr><td>etilendiamina (en), oksalat (ox²⁻), bipiridina</td><td>bidentat</td><td>2 N / 2 O / 2 N</td></tr>
<tr><td>dietilentriamina (dien)</td><td>tridentat</td><td>3 N</td></tr>
<tr><td>EDTA⁴⁻</td><td>heksadentat</td><td>2 N + 4 O</td></tr></table>
<p><b>Tata nama:</b> ligan disebut dahulu (urut abjad), lalu logam; angka romawi = bilangan oksidasi logam; kompleks anion berakhiran <b>-at</b>. Awalan di, tri, tetra, penta, heksa; untuk ligan yang sudah mengandung awalan (etilendiamina) pakai bis, tris. Anion berakhiran -o (kloro, bromo, siano), netral: akua, amina, karbonil.</p>
<ul><li>[Co(NH₃)₆]Cl₃ — heksaamminkobalt(III) klorida</li><li>[Co(NH₃)₅Cl]Cl₂ — pentaamminklorokobalt(III) klorida</li><li>K₄[Fe(CN)₆] — kalium heksasianoferat(II)</li><li>[Co(en)₂Cl₂]⁺ — ion diklorobis(etilendiamina)kobalt(III)</li><li>[Co(dien)(NH₃)Br₂]⁺ — ion amminadibromo(dietilentriamina)kobalt(III)</li></ul>
<h4>Teori medan kristal (CFT), oktahedral</h4>
<p>Lima orbital d pecah menjadi <b>t₂g</b> (3 orbital, −0,4Δₒ) dan <b>e_g</b> (2 orbital, +0,6Δₒ). Δₒ makin besar dengan ligan <b>medan kuat</b>, muatan logam lebih tinggi, dan periode lebih bawah (3d &lt; 4d &lt; 5d).</p>
<p><b>Deret spektrokimia (Δ naik):</b> I⁻ &lt; Br⁻ &lt; Cl⁻ &lt; F⁻ &lt; OH⁻ &lt; H₂O &lt; NH₃ &lt; en &lt; NO₂⁻ &lt; CN⁻ &lt; CO.</p>
<p><b>Spin tinggi vs rendah</b> (hanya d⁴–d⁷): Δₒ &lt; P (energi pemasangan) → spin tinggi (ligan lemah: F⁻, H₂O, Br⁻); Δₒ &gt; P → spin rendah (ligan kuat: CN⁻, CO, en, NH₃). <b>CFSE</b> = (−0,4 n_t2g + 0,6 n_eg)Δₒ + (pasangan tambahan)·P.</p>
<table class="tbl"><tr><th>d^n</th><th>Spin tinggi</th><th>CFSE (Δₒ)</th><th>Spin rendah</th><th>CFSE (Δₒ)</th></tr>
<tr><td>d¹</td><td>t₂g¹</td><td>−0,4</td><td colspan="2">sama</td></tr><tr><td>d²</td><td>t₂g²</td><td>−0,8</td><td colspan="2">sama</td></tr><tr><td>d³</td><td>t₂g³</td><td>−1,2</td><td colspan="2">sama</td></tr>
<tr><td>d⁴</td><td>t₂g³e_g¹ (4 e⁻ ganjil)</td><td>−0,6</td><td>t₂g⁴ (2)</td><td>−1,6 + P</td></tr>
<tr><td>d⁵</td><td>t₂g³e_g² (5)</td><td>0</td><td>t₂g⁵ (1)</td><td>−2,0 + 2P</td></tr>
<tr><td>d⁶</td><td>t₂g⁴e_g² (4)</td><td>−0,4</td><td>t₂g⁶ (0)</td><td>−2,4 + 2P</td></tr>
<tr><td>d⁷</td><td>t₂g⁵e_g² (3)</td><td>−0,8</td><td>t₂g⁶e_g¹ (1)</td><td>−1,8 + P</td></tr>
<tr><td>d⁸</td><td>t₂g⁶e_g² (2)</td><td>−1,2</td><td colspan="2">sama</td></tr><tr><td>d⁹</td><td>t₂g⁶e_g³ (1)</td><td>−0,6</td><td colspan="2">sama</td></tr><tr><td>d¹⁰</td><td>t₂g⁶e_g⁴ (0)</td><td>0</td><td colspan="2">sama</td></tr></table>
<p><b>Momen magnet spin-saja:</b> μ = √(n(n+2)) BM (n = 1: 1,73; 2: 2,83; 3: 3,87; 4: 4,90; 5: 5,92).</p>
<p><b>Warna:</b> kompleks menyerap foton dengan E = Δₒ = hc/λ dan tampak berwarna <b>komplementer</b> dari warna yang diserap. Δₒ lebih besar → λ serapan <b>lebih pendek</b>.</p>
<p><b>Tetrahedral:</b> Δₜ = 4/9 Δₒ, selalu spin tinggi. <b>Segiempat datar:</b> d⁸ ligan kuat (Pt²⁺, Pd²⁺, Ni²⁺ dengan CN⁻) diamagnetik.</p>
<p><b>VB untuk kompleks:</b> oktahedral spin tinggi sp³d²; spin rendah d²sp³; tetrahedral sp³; segiempat datar dsp².</p>
<p><b>Aturan 18 elektron (karbonil logam):</b> e⁻ valensi logam + 2 per ligan = 18: Cr(CO)₆ (6 + 12), Fe(CO)₅ (8 + 10), Ni(CO)₄ (10 + 8). Ikatan CO–logam: <b>donasi σ</b> dari pb C ke logam dan <b>donasi balik π</b> dari orbital d logam ke π* CO.</p>
<p><b>Efek kelat:</b> ligan polidentat membentuk kompleks jauh lebih stabil daripada ligan monodentat setara karena entropi meningkat (ΔS positif besar).</p>
<p><b>Isomerisme:</b> geometri (cis/trans) pada [Pt(NH₃)₂Cl₂] dan [Co(NH₃)₄Cl₂]⁺; optik pada [Co(en)₃]³⁺ dan cis-[Co(en)₂Cl₂]⁺; ionisasi ([Co(NH₃)₅Br]SO₄ vs [Co(NH₃)₅SO₄]Br).</p>`}
);
T.formulas.push(
['Orde ikatan','OI = ½(n_ikatan − n_anti-ikatan)',''],
['CFSE oktahedral','(−0,4 n_t2g + 0,6 n_eg)Δₒ + pasangan·P',''],
['Spin-only','μ = √(n(n+2)) BM','n = e⁻ tak berpasangan'],
['Δ dan λ','Δₒ = hc/λ (λ ↓ saat Δ ↑)',''],
['Δ tetrahedral','Δₜ = 4/9 Δₒ','']
);
T.cards.push(
['Urutan OM Z ≤ 7 vs Z ≥ 8?','Z ≤ 7: π2p di bawah σ2p (B₂, C₂, N₂). Z ≥ 8: σ2p di bawah π2p (O₂, F₂).'],
['Mengapa B₂ paramagnetik?','Dua elektron terakhir mengisi π2p setingkat satu-satu (Hund), spin sejajar.'],
['N₂⁺ vs N₂?','N₂⁺ OI 2,5, ikatan lebih panjang (e⁻ ikatan hilang).'],
['O₂⁺ vs O₂?','O₂⁺ OI 2,5, ikatan lebih pendek (e⁻ anti-ikatan hilang).'],
['Isoelektron N₂?','CO, CN⁻, NO⁺, C₂²⁻: OI = 3, diamagnetik.'],
['HOMO CO?','σ dengan pb pada C → CO mendonor lewat C.'],
['σ dan π pada C₆H₆?','12σ, 3π (terdelokalisasi).'],
['Alena planar?','Tidak, dua ujung CH₂ saling tegak lurus.'],
['Spin tinggi atau rendah?','Δₒ < P → spin tinggi (ligan lemah); Δₒ > P → spin rendah (ligan kuat). Hanya d⁴–d⁷.'],
['Deret spektrokimia?','I⁻ < Br⁻ < Cl⁻ < F⁻ < OH⁻ < H₂O < NH₃ < en < CN⁻ < CO'],
['Δₒ naik → λ serapan?','Lebih pendek (E = hc/λ).'],
['Aturan 18 elektron?','e⁻ valensi logam + 2 per ligan = 18 (Cr(CO)₆, Fe(CO)₅, Ni(CO)₄).']
);
T.quiz.push(
{q:'Spesi dengan ikatan terpendek adalah …',o:['O₂','O₂⁻','O₂⁺','O₂²⁻'],a:2,e:'O₂⁺ OI 2,5 (112 pm); O₂ 2 (121); O₂⁻ 1,5 (134); O₂²⁻ 1 (149).'},
{q:'N₂⁺ dibandingkan N₂ memiliki …',o:['OI lebih besar','ikatan lebih panjang','bersifat diamagnetik','energi ikatan lebih besar'],a:1,e:'e⁻ dilepas dari σ2p (ikatan): OI 2,5 < 3.'},
{q:'Jumlah σ dan π pada CH₃COOH adalah …',o:['6σ, 2π','7σ, 1π','8σ, 1π','7σ, 2π'],a:1,e:'7σ: 3 C–H, C–C, C=O, C–O, O–H; 1π pada C=O.'},
{q:'Hibridisasi C pusat pada alena (CH₂=C=CH₂) adalah …',o:['sp³','sp²','sp','sp³d'],a:2,e:'C tengah: 2 domain → sp.'},
{q:'[Fe(CN)₆]⁴⁻ adalah …',o:['d⁶ spin tinggi','d⁶ spin rendah','d⁵ spin rendah','d⁴ spin tinggi'],a:1,e:'Fe²⁺ d⁶; CN⁻ ligan kuat → t₂g⁶, diamagnetik.'},
{q:'Momen magnet spin-saja [CoF₆]³⁻ (Co³⁺ d⁶, F⁻ lemah) adalah …',o:['0','2,83 BM','4,90 BM','5,92 BM'],a:2,e:'t₂g⁴e_g²: 4 e⁻ tak berpasangan → √24 = 4,90 BM.'},
{q:'Kompleks yang menyerap λ paling pendek …',o:['[CoF₆]³⁻','[Co(H₂O)₆]³⁺','[Co(NH₃)₆]³⁺','[CoCl₆]³⁻'],a:2,e:'NH₃ ligan terkuat di antara pilihan → Δₒ terbesar.'},
{q:'Bilangan koordinasi dan muatan [Co(en)₂Cl₂]⁺ …',o:['4 dan +1','6 dan +1','6 dan +3','4 dan +3'],a:1,e:'2 en × 2 + 2 Cl = 6; Co³⁺ + 2(−1) = +1.'},
{q:'Aturan 18 elektron dipenuhi oleh …',o:['Cr(CO)₆','Cr(CO)₄','Fe(CO)₆','Ni(CO)₆'],a:0,e:'Cr: 6 + 12 = 18.'},
{q:'HOMO CO terutama terlokalisasi pada …',o:['atom O','atom C','tengah ikatan','tidak terlokalisasi'],a:1,e:'σ HOMO = pb pada C; CO berkoordinasi lewat C.'},
{q:'Paramagnetisme O₂ menurut MO disebabkan …',o:['ikatan rangkap dua','dua e⁻ tak berpasangan di π*2p','ikatan ionik','pb pada O'],a:1,e:'Dua e⁻ terakhir mengisi dua π* setingkat satu-satu.'},
{q:'Isoelektron dengan N₂ (10 e⁻ valensi) adalah …',o:['NO','CN⁻','O₂','NO⁻'],a:1,e:'CN⁻ = 4 + 5 + 1 = 10 e⁻ valensi.'}
);
T.latihan.push(
{src:'Pendalaman',n:'D1',q:'Tuliskan konfigurasi OM, orde ikatan, dan sifat magnetik O₂²⁻, O₂⁻, O₂, O₂⁺.',dk:'e⁻ valensi 14, 13, 12, 11. Urutan: σ2s σ*2s σ2p π2p π*2p σ*2p.',dt:'Konfigurasi, OI, magnetik.',jb:'Semua dimulai (σ2s)²(σ*2s)²(σ2p)²(π2p)⁴ lalu: <b>O₂⁺</b> (π*)¹ → OI 2,5, para; <b>O₂</b> (π*)² → OI 2, para; <b>O₂⁻</b> (π*)³ → OI 1,5, para; <b>O₂²⁻</b> (π*)⁴ → OI 1, dia.',ans:'OI: 2,5; 2; 1,5; 1. Para, para, para, dia'},
{src:'Pendalaman',n:'D2',q:'Mengapa C₂ diamagnetik dan memiliki orde ikatan 2 dengan dua ikatan π?',dk:'C₂: 8 e⁻ valensi; Z ≤ 7 sehingga π2p < σ2p.',dt:'Konfigurasi dan alasan.',jb:'(σ2s)²(σ*2s)²(π2p)⁴: dua pasang elektron mengisi dua OM π ikatan, semua berpasangan → diamagnetik. σ2s dan σ*2s saling meniadakan, sehingga ikatan netto berasal dari π: OI = ½(6 − 2) = 2.',ans:'(σ2s)²(σ*2s)²(π2p)⁴; OI 2; diamagnetik'},
{src:'Pendalaman',n:'D3',q:'Tentukan hibridisasi tiap atom, total σ dan π pada CH₂=CH–C≡N.',dk:'Rumus struktur CH₂=CH–C≡N.',dt:'Hibridisasi, σ, π.',jb:'CH₂ dan CH: 3 domain → sp²; C≡N: C 2 domain → sp; N (1σ + 1 pb) → sp. σ: 3 C–H + 2 C–C + 1 C–N = 6; π: 1 (C=C) + 2 (C≡N) = 3.',ans:'6σ, 3π'},
{src:'Pendalaman',n:'D4',q:'Hitung σ dan π serta hibridisasi tiap C pada asam benzoat (C₆H₅COOH).',dk:'Cincin benzena terikat pada –COOH.',dt:'σ, π, hibridisasi.',jb:'6 C cincin sp² dan C karbonil sp². σ: 6 C–C cincin + 5 C–H + 1 C(cincin)–C(karboksil) + 1 C=O + 1 C–O + 1 O–H = 15; π: 3 (cincin) + 1 (C=O) = 4.',ans:'15σ, 4π; semua C sp²'},
{src:'Pendalaman',n:'D5',q:'Tentukan konfigurasi d, spin, e⁻ tak berpasangan, μ, dan CFSE [Fe(H₂O)₆]²⁺ dan [Fe(CN)₆]⁴⁻.',dk:'Fe²⁺ = d⁶. H₂O: ligan lemah-menengah (Δₒ < P untuk Fe²⁺); CN⁻: kuat.',dt:'Konfigurasi, spin, μ, CFSE.',jb:'<b>[Fe(H₂O)₆]²⁺</b>: spin tinggi t₂g⁴e_g², 4 e⁻ tak berpasangan, μ = √24 = 4,90 BM, CFSE = −0,4Δₒ. <b>[Fe(CN)₆]⁴⁻</b>: spin rendah t₂g⁶, 0 e⁻ tak berpasangan, diamagnetik, CFSE = −2,4Δₒ + 2P.',ans:'4,90 BM dan 0 BM'},
{src:'Pendalaman',n:'D6',q:'Kompleks menyerap cahaya pada Δₒ = 20.000 cm⁻¹. Hitung λ dan perkirakan warna kompleks.',dk:'ν̃ = 1/λ = 20.000 cm⁻¹.',dt:'λ (nm) dan warna.',jb:'λ = 1/20.000 cm⁻¹ = 5,00×10⁻⁵ cm = <b>500 nm</b> (hijau). Warna tampak = komplementer hijau → <b>merah–ungu</b>.',ans:'500 nm; tampak merah-ungu'},
{src:'Pendalaman',n:'D7',q:'Urutkan Δₒ: [CoF₆]³⁻, [Co(CN)₆]³⁻, [Co(H₂O)₆]³⁺, [Co(NH₃)₆]³⁺, dan λ serapannya.',dk:'Deret spektrokimia: F⁻ < H₂O < NH₃ < CN⁻.',dt:'Urutan Δₒ dan λ.',jb:'Δₒ: [CoF₆]³⁻ &lt; [Co(H₂O)₆]³⁺ &lt; [Co(NH₃)₆]³⁺ &lt; [Co(CN)₆]³⁻. λ serapan berbanding terbalik, sehingga [Co(CN)₆]³⁻ menyerap λ terpendek.',ans:'Δₒ: F < H₂O < NH₃ < CN'},
{src:'Pendalaman',n:'D8',q:'Beri nama dan tentukan biloks logam, BK, dan jumlah e⁻ d: (a) [Co(NH₃)₅Cl]Cl₂; (b) K₃[Fe(CN)₆].',dk:'Cl di luar kurung = ion klorida bebas.',dt:'Nama, biloks, BK, d^n.',jb:'(a) Pentaamminklorokobalt(III) klorida; Co³⁺, BK 6, d⁶. (b) Kalium heksasianoferat(III); Fe³⁺, BK 6, d⁵ (spin rendah, 1 e⁻ tak berpasangan, μ = 1,73 BM).',ans:'(a) Co(III) d⁶; (b) Fe(III) d⁵'},
{src:'Pendalaman',n:'D9',q:'Periksa aturan 18 e⁻ pada Fe(CO)₅, Cr(CO)₆, dan V(CO)₆.',dk:'Fe 8 e⁻, Cr 6, V 5; tiap CO donor 2 e⁻.',dt:'Jumlah e⁻.',jb:'Fe(CO)₅: 8 + 10 = 18 ✓. Cr(CO)₆: 6 + 12 = 18 ✓. V(CO)₆: 5 + 12 = 17 ✗ (radikal 17 e⁻, mudah direduksi menjadi [V(CO)₆]⁻ 18 e⁻).',ans:'18, 18, 17'},
{src:'Pendalaman',n:'D10',q:'Bandingkan panjang dan kekuatan ikatan NO, NO⁺, dan NO⁻ dengan orde ikatan.',dk:'e⁻ valensi: NO 11, NO⁺ 10, NO⁻ 12.',dt:'OI dan panjang ikatan.',jb:'NO⁺ (10 e⁻): OI = 3 (terpendek, terkuat). NO (11 e⁻): OI = 2,5. NO⁻ (12 e⁻): OI = 2 (terpanjang, terlemah). Panjang: NO⁺ &lt; NO &lt; NO⁻.',ans:'OI 3 > 2,5 > 2'}
);
})();
