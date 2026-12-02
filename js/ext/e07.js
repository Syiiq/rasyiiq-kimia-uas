(function(){
const T=window.TOPICS.find(t=>t.no===7);if(!T)return;
T.sections.push(
{h:'11. Contoh perhitungan lengkap (konstanta: h = 6,626×10⁻³⁴ J·s; c = 3,00×10⁸ m/s; R_H = 1,097×10⁷ m⁻¹; mₑ = 9,109×10⁻³¹ kg)',html:`<p><b>(a) Garis Balmer n = 3 → 2:</b> 1/λ = R(1/2² − 1/3²) = 1,097×10⁷ × 0,1389 = 1,524×10⁶ m⁻¹ → λ = <b>656,3 nm</b> (merah).</p>
<p><b>(b) Energi tingkat Bohr:</b> Eₙ = −2,18×10⁻¹⁸ Z²/n² J. Untuk He⁺ (Z = 2) transisi 3 → 2: ΔE = 2,18×10⁻¹⁸ × 4 × (1/4 − 1/9) = 1,211×10⁻¹⁸ J; λ = hc/ΔE = (6,626×10⁻³⁴)(3,00×10⁸)/1,211×10⁻¹⁸ = <b>164 nm</b> (ultraviolet).</p>
<p><b>(c) Energi ionisasi spesi mirip hidrogen:</b> Li²⁺ keadaan dasar: E = 2,18×10⁻¹⁸ × 3² = 1,96×10⁻¹⁷ J per ion = 1,96×10⁻¹⁷ × 6,022×10²³ = <b>1,18×10⁷ J/mol ≈ 11.800 kJ/mol</b> (EI₃ Li).</p>
<p><b>(d) de Broglie:</b> elektron v = 1,0×10⁶ m/s → λ = h/(mv) = 6,626×10⁻³⁴/(9,109×10⁻³¹ × 1,0×10⁶) = 7,27×10⁻¹⁰ m = <b>727 pm</b>. Bola 0,145 kg pada 40 m/s: λ = 1,1×10⁻³⁴ m (tak teramati).</p>
<p><b>(e) Heisenberg:</b> Δx · Δp ≥ h/4π. Elektron dalam atom Δx = 0,10 nm → Δp ≥ 5,27×10⁻²⁵ kg·m/s → Δv ≥ <b>5,8×10⁵ m/s</b>.</p>
<p><b>(f) Efek fotolistrik:</b> cahaya 300 nm pada logam dengan Φ = 3,0×10⁻¹⁹ J: E_foton = hc/λ = 6,62×10⁻¹⁹ J; E_k = 6,62×10⁻¹⁹ − 3,0×10⁻¹⁹ = 3,62×10⁻¹⁹ J; v = √(2E_k/m) = <b>8,9×10⁵ m/s</b>; panjang gelombang ambang λ₀ = hc/Φ = <b>662 nm</b>.</p>
<p><b>(g) Muatan inti efektif (aturan Slater):</b> Z_eff = Z − S. Elektron 2p pada O: S = 5 × 0,35 + 2 × 0,85 = 3,45 → Z_eff = 8 − 3,45 = <b>4,55</b>. Elektron 3s pada Na: S = 8 × 0,85 + 2 × 1,00 = 8,8 → Z_eff = <b>2,2</b>.</p>`},
{h:'12. Sifat periodik: pengecualian dan trik pengerjaan',html:`<ul><li><b>Energi ionisasi pertama</b> naik ke kanan dan ke atas, tetapi: <b>Be &gt; B</b> (elektron 2p lebih tinggi dari 2s dan terperisai), <b>N &gt; O</b> (konfigurasi p³ setengah penuh; pada O ada tolakan pasangan elektron), juga Mg &gt; Al, P &gt; S.</li>
<li><b>Energi ionisasi berurutan:</b> lonjakan besar menunjukkan pengupasan kulit dalam. Jika lonjakan antara EI₂ dan EI₃ → golongan 2 (2 elektron valensi); antara EI₃ dan EI₄ → golongan 13 atau 3 elektron valensi, dst.</li>
<li><b>Afinitas elektron:</b> Cl paling eksotermik (bukan F karena F kecil dan tolakan antar-elektron padat); golongan 2, 18 dan N hampir nol atau positif (subkulit penuh/setengah penuh).</li>
<li><b>Jari-jari:</b> kation &lt; atom netralnya; anion &gt; atom netralnya. <b>Isoelektron:</b> makin besar Z makin kecil jari-jari: N³⁻ &gt; O²⁻ &gt; F⁻ &gt; Na⁺ &gt; Mg²⁺ &gt; Al³⁺.</li>
<li><b>Konfigurasi pengecualian:</b> Cr = [Ar]3d⁵4s¹, Cu = [Ar]3d¹⁰4s¹ (subkulit d setengah penuh/penuh lebih stabil). Pada pembentukan ion, elektron dilepas dari <b>4s dahulu</b>: Fe³⁺ = [Ar]3d⁵; Cu²⁺ = [Ar]3d⁹; Zn²⁺ = [Ar]3d¹⁰.</li>
<li><b>Paramagnetik:</b> ada elektron tak berpasangan (Fe³⁺ 5 elektron tak berpasangan); <b>diamagnetik:</b> semua berpasangan (Zn²⁺, Cu⁺).</li>
<li><b>Jumlah orbital dan elektron:</b> kulit n memiliki n² orbital dan maksimal 2n² elektron; subkulit s, p, d, f berisi 1, 3, 5, 7 orbital; jumlah simpul radial = n − ℓ − 1.</li></ul>
<table class="tbl"><tr><th>n</th><th>ℓ</th><th>Subkulit</th><th>Jumlah orbital</th><th>Simpul radial</th></tr><tr><td>1</td><td>0</td><td>1s</td><td>1</td><td>0</td></tr><tr><td>2</td><td>0 / 1</td><td>2s / 2p</td><td>1 / 3</td><td>1 / 0</td></tr><tr><td>3</td><td>0 / 1 / 2</td><td>3s / 3p / 3d</td><td>1 / 3 / 5</td><td>2 / 1 / 0</td></tr><tr><td>4</td><td>0–3</td><td>4s 4p 4d 4f</td><td>1 3 5 7</td><td>3 2 1 0</td></tr></table>`}
);
T.cards.push(['Garis Balmer n=3→2?','λ = 656,3 nm (merah); R = 1,097×10⁷ m⁻¹.'],['Energi Bohr Zⁿ?','Eₙ = −2,18×10⁻¹⁸ Z²/n² J.'],['Mengapa N > O dalam EI?','N p³ setengah penuh; O ada tolakan pasangan elektron 2p.'],['Mengapa Be > B dalam EI?','2p lebih tinggi dan terperisai 2s.'],['Urutan jari-jari isoelektron?','N³⁻ > O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺.'],['Elektron mana lepas dahulu dari ion transisi?','4s sebelum 3d (Fe³⁺ = [Ar]3d⁵).'],['Aturan Slater 2p O?','S = 5(0,35) + 2(0,85) = 3,45; Z_eff = 4,55.'],['λ de Broglie?','λ = h/(mv).']);
T.quiz.push(
{q:'Panjang gelombang transisi n = 3 → 2 He⁺ (Z = 2) adalah …',o:['656 nm','164 nm','486 nm','97 nm'],a:1,e:'ΔE = 2,18×10⁻¹⁸ × 4 × (1/4 − 1/9) = 1,21×10⁻¹⁸ J → 164 nm.'},
{q:'Pernyataan yang benar tentang energi ionisasi pertama adalah …',o:['B > Be','Be > B','O > N','Al > Mg'],a:1,e:'Be (2s²) > B (2p¹) karena 2p lebih tinggi dan terperisai; N > O dan Mg > Al juga.'},
{q:'Konfigurasi Fe³⁺ adalah …',o:['[Ar]3d⁵','[Ar]3d⁴4s¹','[Ar]3d³4s²','[Ar]3d⁶'],a:0,e:'Fe = [Ar]3d⁶4s²; lepas 4s² dan satu 3d → 3d⁵ (5 elektron tak berpasangan).'},
{q:'Jari-jari terbesar di antara spesi isoelektron berikut adalah …',o:['Na⁺','Mg²⁺','O²⁻','F⁻'],a:2,e:'Z terkecil (8) → tarikan inti terlemah → O²⁻ terbesar.'},
{q:'Lonjakan besar antara EI₂ dan EI₃ menunjukkan unsur golongan …',o:['1','2','13','14'],a:1,e:'Dua elektron valensi; EI₃ mengupas kulit dalam.'},
{q:'Panjang gelombang de Broglie elektron v = 1,0×10⁶ m/s adalah …',o:['7,3×10⁻¹⁰ m','7,3×10⁻⁷ m','1,1×10⁻³⁴ m','7,3×10⁻¹² m'],a:0,e:'λ = h/mv = 727 pm.'}
);
T.latihan.push(
{src:'Pendalaman',n:'D1',q:'Hitung λ transisi Balmer n = 4 → 2 dan sebutkan warnanya.',dk:'R_H = 1,097×10⁷ m⁻¹.',dt:'λ (nm).',jb:'1/λ = R(1/4 − 1/16) = 1,097×10⁷ × 0,1875 = 2,057×10⁶ m⁻¹ → λ = <b>486,2 nm</b> (biru-hijau).',ans:'486 nm'},
{src:'Pendalaman',n:'D2',q:'Hitung EI₃ Li (energi ionisasi Li²⁺ → Li³⁺) dalam kJ/mol.',dk:'Li²⁺ hidrogenik Z = 3, n = 1.',dt:'E (kJ/mol).',jb:'E = 2,18×10⁻¹⁸ × 3² = 1,962×10⁻¹⁷ J per ion; ×6,022×10²³ = 1,18×10⁷ J/mol = <b>11.800 kJ/mol</b>.',ans:'≈ 11.800 kJ/mol'},
{src:'Pendalaman',n:'D3',q:'Hitung energi kinetik dan kecepatan fotoelektron cahaya 300 nm pada Φ = 3,0×10⁻¹⁹ J.',dk:'h = 6,626×10⁻³⁴; c = 3,00×10⁸; m = 9,109×10⁻³¹.',dt:'E_k dan v.',jb:'E = hc/λ = 6,62×10⁻¹⁹ J. E_k = 3,62×10⁻¹⁹ J. v = √(2E_k/m) = 8,9×10⁵ m/s.',ans:'3,62×10⁻¹⁹ J; 8,9×10⁵ m/s'},
{src:'Pendalaman',n:'D4',q:'Mengapa EI pertama N lebih besar daripada O?',dk:'N: 2p³; O: 2p⁴.',dt:'Alasan.',jb:'N memiliki subkulit 2p setengah penuh (tiga elektron tak berpasangan) yang stabil. Pada O ada pasangan elektron pada satu orbital 2p; tolakan antar-elektron memudahkan pelepasan satu elektron sehingga EI O lebih kecil.',ans:'N p³ setengah penuh stabil; O ada tolakan pasangan'},
{src:'Pendalaman',n:'D5',q:'Hitung Z_eff elektron 3p pada Cl dengan aturan Slater.',dk:'Cl: 1s²2s²2p⁶3s²3p⁵. Aturan: elektron kulit yang sama 0,35; n−1: 0,85; n−2: 1,00.',dt:'Z_eff.',jb:'S = 6 × 0,35 + 8 × 0,85 + 2 × 1,00 = 2,10 + 6,80 + 2,00 = 10,90 → Z_eff = 17 − 10,90 = <b>6,10</b>.',ans:'6,10'}
);
})();
