(function(){
const T=window.TOPICS.find(t=>t.no===9);if(!T)return;
T.sections.push(
{h:'5. Cara menghitung domain: aturan rinci dan jebakan',html:`<p><b>Langkah baku (hafalkan urutannya):</b></p>
<ol><li><b>Pilih atom pusat</b> — biasanya atom yang paling elektropositif dan bukan H/F (H dan F selalu di pinggir). Contoh: pada SOCl₂ pusatnya S; pada ClO₃⁻ pusatnya Cl.</li>
<li><b>Hitung elektron valensi total</b> = jumlah elektron valensi semua atom ± muatan (anion: tambah; kation: kurangi).</li>
<li><b>Gambar rangka</b> lalu lengkapi oktet atom pinggir; sisa elektron ditaruh di atom pusat sebagai pasangan bebas (atom periode 3 ke atas boleh melebihi oktet).</li>
<li><b>Hitung domain pusat</b>: tiap ikatan (tunggal, rangkap dua, rangkap tiga) = <b>1 domain</b>; tiap pasangan bebas = 1 domain; satu elektron tunggal (radikal, mis. NO₂) dihitung <b>1 domain</b> (tolakannya lebih kecil dari pasangan bebas).</li>
<li><b>Pilih geometri domain</b> (2 linier, 3 segitiga datar, 4 tetrahedral, 5 bipiramida segitiga, 6 oktahedral), lalu <b>bentuk molekul</b> hanya dari posisi inti.</li></ol>
<p><b>Aturan posisi pasangan bebas:</b></p>
<ul><li><b>5 domain</b>: pasangan bebas menempati posisi <b>ekuatorial</b> (tolakan 90° lebih sedikit: 2 tetangga pada 90°, bukan 3). Jadi 1 pb → <i>see-saw</i>, 2 pb → bentuk T, 3 pb → linier.</li>
<li><b>6 domain</b>: 1 pb → piramida segiempat; 2 pb saling <b>trans</b> (berseberangan, 180°) → <b>segiempat datar</b>.</li>
<li>Substituen paling elektronegatif cenderung di posisi <b>aksial</b> pada bipiramida segitiga (mis. F pada PF₃Cl₂: Cl di ekuatorial).</li></ul>
<p><b>Jebakan yang sering muncul di UAS:</b></p>
<ul><li>Ikatan rangkap hanya menghitung <b>satu domain</b> (CO₂ → 2 domain → linier; SO₃ → 3 domain → segitiga datar).</li>
<li>Jangan menyebut “bentuk molekul” memakai geometri domain: H₂O geometri domain tetrahedral, tetapi bentuk molekul <b>bengkok</b>.</li>
<li>Pada ion poliatom, muatan mengubah jumlah elektron (NH₄⁺ 8 e⁻ valensi → 4 domain ikatan; NH₂⁻ 8 e⁻ → bengkok).</li>
<li>Struktur resonansi tidak mengubah bentuk (SO₄²⁻, NO₃⁻ tetap sama untuk semua struktur resonansi).</li></ul>`},
{h:'6. Tabel contoh lengkap (X = domain ikatan, E = pasangan bebas)',html:`<table class="tbl"><tr><th>Spesi</th><th>e⁻ valensi</th><th>Pusat: X, E</th><th>Geometri domain</th><th>Bentuk molekul</th><th>Polar?</th></tr>
<tr><td>BeCl₂</td><td>16</td><td>2, 0</td><td>linier</td><td>linier</td><td>tidak</td></tr>
<tr><td>CO₂</td><td>16</td><td>2, 0</td><td>linier</td><td>linier</td><td>tidak</td></tr>
<tr><td>BF₃</td><td>24</td><td>3, 0</td><td>segitiga datar</td><td>segitiga datar</td><td>tidak</td></tr>
<tr><td>SO₃</td><td>24</td><td>3, 0</td><td>segitiga datar</td><td>segitiga datar</td><td>tidak</td></tr>
<tr><td>NO₃⁻</td><td>24</td><td>3, 0</td><td>segitiga datar</td><td>segitiga datar</td><td>– (ion)</td></tr>
<tr><td>SO₂</td><td>18</td><td>2, 1</td><td>segitiga datar</td><td>bengkok (≈119°)</td><td>ya</td></tr>
<tr><td>O₃</td><td>18</td><td>2, 1</td><td>segitiga datar</td><td>bengkok (≈117°)</td><td>ya (kecil)</td></tr>
<tr><td>NO₂ (radikal)</td><td>17</td><td>2, ½ e⁻</td><td>segitiga datar</td><td>bengkok (≈134°)</td><td>ya</td></tr>
<tr><td>CH₄, CCl₄, SiF₄</td><td>8, 32, 32</td><td>4, 0</td><td>tetrahedral</td><td>tetrahedral</td><td>tidak</td></tr>
<tr><td>CH₃Cl, CHCl₃</td><td>14, 26</td><td>4, 0</td><td>tetrahedral</td><td>tetrahedral (terdistorsi)</td><td>ya</td></tr>
<tr><td>NH₃, PCl₃, NF₃</td><td>8, 26, 26</td><td>3, 1</td><td>tetrahedral</td><td>piramida segitiga</td><td>ya</td></tr>
<tr><td>H₂O, OF₂, H₂S</td><td>8, 20, 8</td><td>2, 2</td><td>tetrahedral</td><td>bengkok</td><td>ya</td></tr>
<tr><td>ClO₃⁻, SO₃²⁻, XeO₃</td><td>26, 26, 26</td><td>3, 1</td><td>tetrahedral</td><td>piramida segitiga</td><td>–/ya</td></tr>
<tr><td>ClO₄⁻, SO₄²⁻, PO₄³⁻</td><td>32</td><td>4, 0</td><td>tetrahedral</td><td>tetrahedral</td><td>–</td></tr>
<tr><td>PCl₅</td><td>40</td><td>5, 0</td><td>bipiramida segitiga</td><td>bipiramida segitiga</td><td>tidak</td></tr>
<tr><td>SF₄</td><td>34</td><td>4, 1</td><td>bipiramida segitiga</td><td>see-saw</td><td>ya</td></tr>
<tr><td>ClF₃</td><td>28</td><td>3, 2</td><td>bipiramida segitiga</td><td>bentuk T</td><td>ya</td></tr>
<tr><td>XeF₂, I₃⁻</td><td>22</td><td>2, 3</td><td>bipiramida segitiga</td><td>linier</td><td>tidak / –</td></tr>
<tr><td>SF₆</td><td>48</td><td>6, 0</td><td>oktahedral</td><td>oktahedral</td><td>tidak</td></tr>
<tr><td>BrF₅, IF₅</td><td>42</td><td>5, 1</td><td>oktahedral</td><td>piramida segiempat</td><td>ya</td></tr>
<tr><td>XeF₄, ICl₄⁻</td><td>36</td><td>4, 2</td><td>oktahedral</td><td>segiempat datar</td><td>tidak / –</td></tr>
<tr><td>XeOF₄</td><td>42</td><td>5, 1</td><td>oktahedral</td><td>piramida segiempat</td><td>ya</td></tr></table>
<p><b>Contoh dikerjakan penuh — ICl₄⁻:</b> e⁻ valensi = 7 + 4(7) + 1 = 36. Rangka: I di pusat dengan 4 Cl (4 ikatan = 8 e⁻), tiap Cl melengkapi oktet (4 × 6 = 24 e⁻), sisa 36 − 8 − 24 = 4 e⁻ = <b>2 pasangan bebas pada I</b>. Domain = 4 + 2 = 6 → oktahedral; dua pb saling trans → <b>segiempat datar</b>, sudut Cl–I–Cl 90°, hibridisasi sp³d².</p>
<p><b>Contoh — ClF₃:</b> e⁻ = 7 + 21 = 28; 3 ikatan (6 e⁻) + 3 F × 6 = 18 → sisa 4 e⁻ = 2 pb. 5 domain, 2 pb ekuatorial → bentuk T (sudut F–Cl–F aksial–ekuatorial sedikit &lt; 90°, ≈87,5°). Polar karena 2 pb tidak meniadakan dipol.</p>`},
{h:'7. Tren sudut ikatan dan alasannya',html:`<table class="tbl"><tr><th>Perbandingan</th><th>Data</th><th>Penjelasan</th></tr>
<tr><td>CH₄ → NH₃ → H₂O</td><td>109,5° → 107° → 104,5°</td><td>Pasangan bebas menolak lebih kuat dari pasangan ikatan; makin banyak pb, makin kecil sudut H–X–H.</td></tr>
<tr><td>NH₃ → PH₃ → AsH₃</td><td>107° → 93,5° → ≈92°</td><td>Atom pusat makin besar dan kurang elektronegatif: pasangan ikatan lebih dekat ke H, ruang pasangan bebas makin dominan, hibridisasi makin tidak berperan (hampir p murni, ≈90°).</td></tr>
<tr><td>H₂O → H₂S</td><td>104,5° → 92°</td><td>Alasan sama seperti di atas.</td></tr>
<tr><td>OF₂ → H₂O → Cl₂O</td><td>103° → 104,5° → 111°</td><td>Ligan sangat elektronegatif (F) menarik pasangan ikatan menjauhi pusat sehingga tolakan ikatan–ikatan kecil; ligan besar (Cl) saling tolak karena sterik.</td></tr>
<tr><td>NO₂⁺ → NO₂ → NO₂⁻</td><td>180° → ≈134° → ≈115°</td><td>0, 1 elektron tunggal, 1 pasangan bebas pada N: makin banyak tolakan non-ikatan, sudut makin kecil.</td></tr>
<tr><td>H₂C=O</td><td>H–C–H 116°, H–C=O 122°</td><td>Ikatan rangkap (kerapatan lebih besar) menolak lebih kuat dari ikatan tunggal, sehingga sudut yang melibatkan C=O lebih besar.</td></tr>
<tr><td>PF₃ vs PCl₃ vs PBr₃</td><td>97° &lt; 100° &lt; 101°</td><td>Ligan makin besar/kurang elektronegatif → sudut makin besar.</td></tr></table>
<p><b>Aturan ringkas:</b> (1) lebih banyak pb → sudut lebih kecil; (2) pusat lebih besar/kurang elektronegatif → sudut lebih kecil (jika ada pb); (3) ligan lebih elektronegatif → sudut lebih kecil; (4) ikatan rangkap → sudut yang berdekatan lebih besar.</p>`},
{h:'8. Kepolaran: momen dipol, vektor, dan kasus khusus',html:`<p><b>Momen dipol</b> μ = Q × r (satuan debye, 1 D = 3,336 × 10⁻³⁰ C·m). Molekul <b>nonpolar</b> bila resultan vektor momen ikatan = 0 (simetris dan semua substituen identik), <b>polar</b> bila resultan ≠ 0.</p>
<p><b>Syarat nonpolar meski ikatan polar:</b> bentuk simetris dan pb pada atom pusat meniadakan satu sama lain atau tidak ada: linier AX₂, segitiga datar AX₃, tetrahedral AX₄, bipiramida AX₅, oktahedral AX₆, segiempat datar AX₄E₂, linier AX₂E₃ (semua dengan ligan identik).</p>
<table class="tbl"><tr><th>Molekul</th><th>μ (D)</th><th>Keterangan</th></tr>
<tr><td>H₂O</td><td>1,85</td><td>bengkok, dipol O–H tidak saling meniadakan</td></tr><tr><td>NH₃</td><td>1,47</td><td>piramida; dipol N–H dan pb searah (menambah)</td></tr><tr><td>NF₃</td><td>0,23</td><td>dipol N–F berlawanan arah dengan pb → saling mengurangi, meski F jauh lebih elektronegatif</td></tr>
<tr><td>HF / HCl / HBr / HI</td><td>1,82 / 1,08 / 0,82 / 0,44</td><td>turun mengikuti selisih keelektronegatifan</td></tr>
<tr><td>CH₃Cl / CH₂Cl₂ / CHCl₃ / CCl₄</td><td>1,92 / 1,60 / 1,04 / 0</td><td>CCl₄ simetris → nol</td></tr>
<tr><td>CO₂ / CS₂</td><td>0 / 0</td><td>linier simetris</td></tr><tr><td>SO₂</td><td>1,63</td><td>bengkok</td></tr><tr><td>CO</td><td>0,11</td><td>sangat kecil karena OM (pb pada C mengimbangi dipol ikatan)</td></tr>
<tr><td>cis-1,2-dikloroetena / trans</td><td>1,90 / 0</td><td>isomer geometri: dipol C–Cl searah (cis) atau berlawanan (trans)</td></tr>
<tr><td>o- / m- / p-diklorobenzena</td><td>≈2,5 / ≈1,5 / 0</td><td>sudut antara dua dipol C–Cl: 60° / 120° / 180°</td></tr></table>
<p><b>Rumus dua dipol yang sama dengan sudut θ:</b> μ_total = 2 μ_ikatan cos(θ/2). Contoh H₂O: μ_total = 1,85 D, θ = 104,5° → μ(O–H) = 1,85/(2 cos 52,25°) ≈ <b>1,5 D</b>.</p>
<p><b>Sifat ionik persen:</b> %ionik = (μ_terukur / μ_ionik penuh) × 100, dengan μ_ionik penuh = e·d. Contoh HCl: d = 127,4 pm → e·d = (1,602×10⁻¹⁹ C)(127,4×10⁻¹² m) = 2,04×10⁻²⁹ C·m = 6,12 D; μ_terukur = 1,08 D → %ionik = 17,6%.</p>
<p><b>Dampak kepolaran:</b> molekul polar saling tarik dipol–dipol (titik didih lebih tinggi daripada nonpolar bermassa mirip), larut dalam pelarut polar (“sejenis melarutkan sejenis”), dan membelok dalam medan listrik.</p>`},
{h:'9. Menghubungkan VSEPR dengan hibridisasi dan Lewis',html:`<table class="tbl"><tr><th>Domain pusat</th><th>Hibridisasi</th><th>Contoh</th></tr><tr><td>2</td><td>sp</td><td>BeCl₂, CO₂, HCN (C), C₂H₂</td></tr><tr><td>3</td><td>sp²</td><td>BF₃, SO₃, C₂H₄, SO₂ (S), NO₂⁻</td></tr><tr><td>4</td><td>sp³</td><td>CH₄, NH₃, H₂O, ClO₄⁻</td></tr><tr><td>5</td><td>sp³d</td><td>PCl₅, SF₄, ClF₃, XeF₂, I₃⁻</td></tr><tr><td>6</td><td>sp³d²</td><td>SF₆, BrF₅, XeF₄, ICl₄⁻</td></tr></table>
<p>Aturan praktis: <b>hibridisasi ditentukan oleh jumlah domain</b> (bukan jumlah ikatan). Contoh: NH₃ (3 ikatan + 1 pb) sp³; H₂O sp³; XeF₂ sp³d; CO₂ sp. Ingat bahwa model hibridisasi dengan orbital d untuk periode 3 hanyalah model sederhana; untuk soal UAS cukup mengikuti aturan tabel di atas.</p>`}
);
T.cards.push(
['Urutan kerja VSEPR?','Lewis → hitung domain pusat → geometri domain → bentuk molekul (inti saja) → simetri → polar/nonpolar.'],
['Ikatan rangkap dihitung berapa domain?','Satu domain (tunggal, ganda, dan tiga sama-sama 1).'],
['Posisi pasangan bebas di bipiramida segitiga?','Ekuatorial. 1 pb: see-saw; 2 pb: T; 3 pb: linier.'],
['Dua pb di oktahedral → bentuk?','Segiempat datar (kedua pb trans, 180°), contoh XeF₄, ICl₄⁻.'],
['Mengapa NH₃ sudutnya 107° dan H₂O 104,5°?','Pasangan bebas menolak lebih kuat dari pasangan ikatan; H₂O punya 2 pb, NH₃ 1 pb.'],
['Mengapa PH₃ (93,5°) < NH₃ (107°)?','Pusat P lebih besar & kurang elektronegatif: pasangan ikatan jauh dari pusat, tolakan ikatan–ikatan kecil.'],
['NF₃ vs NH₃: mana lebih polar?','NH₃ (1,47 D) > NF₃ (0,23 D): pada NF₃ dipol N–F berlawanan arah dengan pb.'],
['Isomer cis vs trans-1,2-dikloroetena?','cis polar (1,90 D); trans nonpolar (0) karena dipol saling meniadakan.'],
['Rumus μ dua dipol sama sudut θ?','μ = 2μ₁cos(θ/2).'],
['Kapan molekul ikatan polar bersifat nonpolar?','Bila bentuknya simetris dan substituen identik sehingga vektor dipol saling meniadakan (CO₂, BF₃, CCl₄, PCl₅, SF₆, XeF₄).'],
['Hibridisasi dari domain?','2 sp; 3 sp²; 4 sp³; 5 sp³d; 6 sp³d².'],
['Bentuk NO₂⁺, NO₂, NO₂⁻?','Linier (180°), bengkok ≈134°, bengkok ≈115°.']
);
T.quiz.push(
{q:'Bentuk molekul XeF₄ adalah …',o:['tetrahedral','segiempat datar','see-saw','piramida segiempat'],a:1,e:'XeF₄: 4 ikatan + 2 pb = 6 domain (oktahedral); dua pb trans → segiempat datar.'},
{q:'Molekul yang polar di antara berikut ini adalah …',o:['SF₆','XeF₂','SF₄','BF₃'],a:2,e:'SF₄ berbentuk see-saw (AX₄E), dipol tidak saling meniadakan; yang lain simetris.'},
{q:'Jumlah pasangan bebas pada atom pusat ClF₃ dan bentuknya adalah …',o:['1, see-saw','2, bentuk T','3, linier','0, segitiga datar'],a:1,e:'ClF₃: 3 ikatan + 2 pb = 5 domain → bentuk T.'},
{q:'Urutan sudut ikatan yang benar adalah …',o:['H₂O > NH₃ > CH₄','CH₄ > NH₃ > H₂O','NH₃ > CH₄ > H₂O','CH₄ > H₂O > NH₃'],a:1,e:'109,5° > 107° > 104,5° (makin banyak pb, makin kecil).'},
{q:'Mengapa momen dipol NF₃ jauh lebih kecil daripada NH₃?',o:['F kurang elektronegatif dari H','dipol ikatan N–F berlawanan arah dengan pasangan bebas','NF₃ berbentuk datar','NF₃ memiliki 2 pb'],a:1,e:'Pada NH₃ dipol N–H dan pb searah (saling menambah); pada NF₃ dipol N–F berlawanan dengan pb (saling mengurangi).'},
{q:'Isomer yang nonpolar adalah …',o:['cis-1,2-dikloroetena','trans-1,2-dikloroetena','o-diklorobenzena','m-diklorobenzena'],a:1,e:'Dipol C–Cl saling meniadakan pada isomer trans dan para.'},
{q:'Bentuk ICl₄⁻ adalah …',o:['tetrahedral','see-saw','segiempat datar','piramida segiempat'],a:2,e:'4 ikatan + 2 pb → 6 domain → segiempat datar; hibridisasi sp³d².'},
{q:'Sudut H–C–H pada H₂C=O (≈116°) lebih kecil dari H–C=O (≈122°) karena …',o:['C=O lebih pendek','ikatan rangkap menolak lebih kuat dari ikatan tunggal','ada pb pada C','O lebih elektronegatif dari H sehingga ikatan lebih panjang'],a:1,e:'Kerapatan elektron ikatan rangkap lebih besar sehingga menolak lebih kuat.'},
{q:'Bentuk I₃⁻ adalah …',o:['bengkok','segitiga datar','linier','bentuk T'],a:2,e:'Pusat I: 2 ikatan + 3 pb = 5 domain → 3 pb ekuatorial → linier.'},
{q:'Spesi dengan hibridisasi sp³d pada atom pusat dan bersifat nonpolar adalah …',o:['SF₄','ClF₃','XeF₂','BrF₅'],a:2,e:'XeF₂: 5 domain (sp³d), linier simetris → nonpolar.'},
{q:'Untuk molekul AX₂E₂, bentuk dan hibridisasi atom pusat adalah …',o:['linier, sp','bengkok, sp²','bengkok, sp³','piramida, sp³'],a:2,e:'4 domain → sp³; dua pb → bengkok (H₂O).'},
{q:'HCl memiliki μ = 1,08 D dan e·d = 6,12 D. Persen sifat ioniknya …',o:['5%','18%','50%','82%'],a:1,e:'1,08/6,12 × 100% = 17,6% ≈ 18%.'}
);
T.latihan.push(
{src:'Pendalaman',n:'D1',q:'Tentukan struktur Lewis, jumlah domain, geometri domain, bentuk molekul, hibridisasi, dan kepolaran SF₄.',dk:'S (6 e⁻) + 4 F (4×7 = 28) = 34 e⁻ valensi.',dt:'Bentuk, hibridisasi, dan kepolaran SF₄.',jb:'Rangka: S pusat, 4 ikatan S–F memakai 8 e⁻; tiap F melengkapi oktet (4 × 6 = 24 e⁻); sisa 34 − 8 − 24 = 2 e⁻ = <b>1 pasangan bebas</b> pada S. Domain = 4 + 1 = 5 → geometri domain <b>bipiramida segitiga</b>; pb di posisi ekuatorial → bentuk <b>see-saw</b> (AX₄E); hibridisasi <b>sp³d</b>; dipol S–F tidak saling meniadakan → <b>polar</b>.',ans:'See-saw, sp³d, polar'},
{src:'Pendalaman',n:'D2',q:'Tentukan bentuk dan kepolaran XeF₄ dan jelaskan mengapa nonpolar meski ikatan Xe–F polar.',dk:'Xe (8) + 4 F (28) = 36 e⁻.',dt:'Bentuk dan kepolaran.',jb:'4 ikatan Xe–F (8 e⁻) + 4 F × 6 = 24 → sisa 4 e⁻ = <b>2 pb</b> pada Xe. 6 domain → oktahedral; kedua pb ditempatkan saling <b>trans</b> untuk meminimalkan tolakan → <b>segiempat datar</b>. Keempat dipol Xe–F berpasangan berlawanan arah → resultan = 0 → <b>nonpolar</b>.',ans:'Segiempat datar; nonpolar'},
{src:'Pendalaman',n:'D3',q:'Tentukan bentuk ion SO₃²⁻ dan ClO₃⁻ dan bandingkan sudut ikatannya dengan SO₃.',dk:'SO₃²⁻: 6 + 18 + 2 = 26 e⁻; ClO₃⁻: 7 + 18 + 1 = 26 e⁻; SO₃: 24 e⁻.',dt:'Bentuk dan perbandingan sudut.',jb:'SO₃²⁻ dan ClO₃⁻: 3 ikatan + 1 pb = 4 domain → <b>piramida segitiga</b> (sudut ≈ 106–107°, &lt; 109,5°). SO₃: 3 domain tanpa pb → segitiga datar 120°. Jadi sudut O–S–O: SO₃ (120°) &gt; SO₃²⁻ (≈106°).',ans:'Piramida segitiga (≈106°) vs SO₃ datar 120°'},
{src:'Pendalaman',n:'D4',q:'Mengapa μ NH₃ (1,47 D) jauh lebih besar daripada NF₃ (0,23 D)?',dk:'Keelektronegatifan N 3,0; H 2,1; F 4,0.',dt:'Alasan perbedaan momen dipol.',jb:'Pada NH₃ N lebih elektronegatif dari H, sehingga dipol ikatan menunjuk ke N dan searah dengan momen dipol pasangan bebas → saling menambah. Pada NF₃ F lebih elektronegatif dari N, dipol ikatan menunjuk ke F (menjauhi N), berlawanan dengan arah pasangan bebas → saling mengurangi. Karena itu μ(NF₃) sangat kecil walau selisih keelektronegatifan N–F lebih besar.',ans:'Dipol ikatan dan pb searah di NH₃, berlawanan di NF₃'},
{src:'Pendalaman',n:'D5',q:'Hitung momen dipol H₂O bila momen ikatan O–H = 1,5 D dan sudut H–O–H = 104,5°.',dk:'μ(O–H) = 1,5 D; θ = 104,5°.',dt:'μ total (D).',jb:'μ = 2 μ₁ cos(θ/2) = 2 × 1,5 × cos 52,25° = 3,0 × 0,612 = <b>1,84 D</b> (nilai eksperimen 1,85 D).',ans:'≈ 1,84 D'},
{src:'Pendalaman',n:'D6',q:'Hitung persen sifat ionik HCl bila μ = 1,08 D dan panjang ikatan 127,4 pm.',dk:'μ = 1,08 D; d = 127,4 pm = 1,274×10⁻¹⁰ m; e = 1,602×10⁻¹⁹ C; 1 D = 3,336×10⁻³⁰ C·m.',dt:'Persen ionik.',jb:'μ ionik penuh = e·d = (1,602×10⁻¹⁹)(1,274×10⁻¹⁰) = 2,041×10⁻²⁹ C·m = 6,12 D. %ionik = 1,08/6,12 × 100% = <b>17,6%</b>.',ans:'17,6%'},
{src:'Pendalaman',n:'D7',q:'Urutkan sudut ikatan: NH₃, PH₃, AsH₃, dan jelaskan.',dk:'Data: NH₃ 107°, PH₃ 93,5°, AsH₃ ≈92°.',dt:'Urutan dan alasan.',jb:'NH₃ &gt; PH₃ &gt; AsH₃. Makin besar atom pusat dan makin kecil keelektronegatifannya, makin jauh pasangan ikatan dari inti pusat dan makin kecil tolakan ikatan–ikatan, sedangkan pb (orbital s-karakter tinggi) lebih dekat inti. Akibatnya sudut menuju 90° (orbital p hampir murni).',ans:'NH₃ > PH₃ > AsH₃'},
{src:'Pendalaman',n:'D8',q:'Isomer manakah dari C₂H₂Cl₂ yang polar? Gambarkan dan jelaskan.',dk:'Tiga isomer: 1,1-dikloroetena, cis-1,2-, trans-1,2-.',dt:'Isomer polar/nonpolar.',jb:'1,1-dikloroetena (Cl₂C=CH₂): dua dipol C–Cl di satu karbon → resultan tidak nol → polar. cis-1,2: dipol C–Cl searah → polar (1,90 D). trans-1,2: dipol berlawanan, saling meniadakan → <b>nonpolar</b> (0 D). Perbedaan polaritas menjelaskan titik didih cis (60 °C) &gt; trans (48 °C).',ans:'cis dan 1,1 polar; trans nonpolar'},
{src:'Pendalaman',n:'D9',q:'Tentukan bentuk dan hibridisasi atom pusat pada XeO₃, XeOF₄, dan BrF₃.',dk:'XeO₃: 8 + 18 = 26 e⁻ (3 ikatan Xe=O + 1 pb); XeOF₄: 8 + 6 + 28 = 42 e⁻; BrF₃: 7 + 21 = 28 e⁻.',dt:'Bentuk dan hibridisasi.',jb:'<b>XeO₃</b>: 3 ikatan + 1 pb = 4 domain → piramida segitiga, sp³. <b>XeOF₄</b>: 5 ikatan (4 Xe–F + Xe=O) + 1 pb = 6 domain → piramida segiempat, sp³d². <b>BrF₃</b>: 3 ikatan + 2 pb = 5 domain → bentuk T, sp³d.',ans:'Piramida segitiga sp³; piramida segiempat sp³d²; bentuk T sp³d'},
{src:'Pendalaman',n:'D10',q:'Jelaskan mengapa CO₂ nonpolar sedangkan SO₂ polar padahal keduanya AX₂ pada tingkat rumus.',dk:'CO₂: 16 e⁻; SO₂: 18 e⁻.',dt:'Perbedaan kepolaran.',jb:'CO₂: C punya 2 domain (tanpa pb) → linier; dua dipol C=O berlawanan, resultan 0 → nonpolar. SO₂: S punya 2 ikatan + 1 pb = 3 domain → bengkok (≈119°); dua dipol S=O tidak saling meniadakan → polar (1,63 D). Pasangan bebas yang mengubah bentuk menentukan kepolaran.',ans:'CO₂ linier; SO₂ bengkok karena 1 pb'}
);
})();
