(function(){
const T=window.TOPICS.find(t=>t.no===8);if(!T)return;
T.sections.push(
{h:'10. Siklus Born–Haber: contoh dikerjakan dan tren energi kisi',html:`<p><b>NaCl(s):</b> ΔHf° = ΔH_sub(Na) + EI₁(Na) + ½ D(Cl–Cl) + EA(Cl) + U (energi kisi, negatif).</p>
<p>Data: ΔHf° = −411; ΔH_sub = +107; EI₁ = +496; ½D = +122; EA = −349 (kJ/mol). U = −411 − (107 + 496 + 122 − 349) = −411 − 376 = <b>−787 kJ/mol</b>.</p>
<p><b>Tren energi kisi:</b> |U| ∝ (q₊ × q₋)/(r₊ + r₋). Makin besar muatan dan makin kecil jari-jari, |U| makin besar sehingga titik leleh dan kekerasan makin tinggi.</p>
<table class="tbl"><tr><th>Senyawa</th><th>q₊q₋</th><th>|U| (kJ/mol)</th><th>Titik leleh (°C)</th></tr><tr><td>NaCl</td><td>1×1</td><td>≈787</td><td>801</td></tr><tr><td>LiF</td><td>1×1</td><td>≈1036 (r kecil)</td><td>845</td></tr><tr><td>MgO</td><td>2×2</td><td>≈3850</td><td>2852</td></tr><tr><td>CaO</td><td>2×2</td><td>≈3400</td><td>2613</td></tr><tr><td>Al₂O₃</td><td>3×2</td><td>≈15.000</td><td>2072</td></tr></table>
<p>Urutan |U|: MgO &gt; CaO &gt; LiF &gt; NaCl &gt; KBr. Ion Mg²⁺ lebih kecil dari Ca²⁺ sehingga MgO lebih besar dari CaO.</p>
<p><b>Mengapa senyawa ionik Na₂Cl (Na⁺ Cl²⁻) atau NaCl₂ tidak ada?</b> Untuk NaCl₂ EI₂ Na sangat besar (4562 kJ/mol; mengupas kulit dalam), U tidak cukup mengimbanginya → ΔHf positif.</p>`},
{h:'11. Orde ikatan resonansi, panjang ikatan, dan energi ikatan',html:`<table class="tbl"><tr><th>Spesi</th><th>Orde ikatan rata-rata</th><th>Catatan</th></tr><tr><td>O₃, NO₂⁻, SO₂ (struktur tanpa perluasan oktet)</td><td>1,5</td><td>2 struktur resonansi</td></tr><tr><td>CO₃²⁻, NO₃⁻ (3 struktur resonansi)</td><td>4/3</td><td>(2 + 1 + 1)/3</td></tr><tr><td>SO₄²⁻</td><td>1 (oktet S, muatan formal) sampai 1,5 (S=O diperluas)</td><td>tergantung struktur yang dipilih</td></tr><tr><td>benzena</td><td>1,5</td><td>C–C 140 pm antara 154 dan 134</td></tr></table>
<p><b>Panjang ikatan:</b> OI naik → panjang turun, energi naik. C–C 154 pm (348 kJ/mol), C=C 134 (614), C≡C 120 (839); C–O 143 (358), C=O 123 (745; CO₂ 799); N–N 145 (163), N=N 123 (418), N≡N 110 (945).</p>
<p><b>Estimasi ΔH dari energi ikatan:</b> ΔH ≈ Σ(ikatan putus) − Σ(ikatan terbentuk). Contoh CH₄ + 2O₂ → CO₂ + 2H₂O(g): putus 4(413) + 2(498) = 2648; terbentuk 2(799) + 4(463) = 3450; ΔH ≈ <b>−802 kJ</b>.</p>
<p><b>Ketidaksesuaian dengan oktet:</b> (1) kekurangan elektron (BF₃, BeCl₂, B₂H₆); (2) jumlah ganjil (NO, NO₂, ClO₂); (3) perluasan oktet pada periode ≥ 3 (PCl₅, SF₆, ClF₃, XeF₂, I₃⁻). <b>Kovalen koordinasi:</b> kedua elektron ikatan dari satu atom: NH₄⁺, H₃O⁺, BF₃·NH₃, CO.</p>`}
);
T.cards.push(['Siklus Born–Haber NaCl?','U = ΔHf − (sub + EI + ½D + EA) = −787 kJ/mol.'],['|U| bergantung?','q₊q₋/(r₊ + r₋).'],['Orde ikatan CO₃²⁻?','4/3 (satu ikatan rangkap dibagi tiga posisi).'],['C–C, C=C, C≡C energi?','348, 614, 839 kJ/mol.'],['Oktet tak penuh?','BF₃, BeCl₂, B₂H₆; radikal NO, NO₂.'],['Mengapa NaCl₂ tak ada?','EI₂ Na terlalu besar, tak terkompensasi U.']);
T.quiz.push(
{q:'Senyawa dengan energi kisi terbesar adalah …',o:['NaCl','MgO','LiF','KBr'],a:1,e:'Muatan 2+/2− dan jari-jari kecil.'},
{q:'Orde ikatan rata-rata N–O pada NO₃⁻ adalah …',o:['1','4/3','1,5','2'],a:1,e:'3 struktur resonansi: (2+1+1)/3 = 4/3.'},
{q:'ΔHf NaCl −411, sub Na +107, EI +496, ½D +122, EA −349 → U = …',o:['−411','−787','−376','+787'],a:1,e:'U = −411 − 376 = −787 kJ/mol.'},
{q:'Spesi yang tidak memenuhi aturan oktet karena jumlah elektron ganjil adalah …',o:['BF₃','NO','SF₆','XeF₂'],a:1,e:'NO punya 11 elektron valensi.'},
{q:'Ikatan terpendek adalah …',o:['C–C','C=C','C≡C','C–H'],a:2,e:'Orde ikatan 3.'}
);
T.latihan.push(
{src:'Pendalaman',n:'D1',q:'Hitung energi kisi LiF: ΔHf = −617; sub Li +159; EI Li +520; ½D(F₂) +79; EA F −328 (kJ/mol).',dk:'Data di atas.',dt:'U.',jb:'U = −617 − (159 + 520 + 79 − 328) = −617 − 430 = <b>−1047 kJ/mol</b>.',ans:'−1047 kJ/mol'},
{src:'Pendalaman',n:'D2',q:'Perkirakan ΔH reaksi H₂ + Cl₂ → 2HCl dengan energi ikatan H–H 436; Cl–Cl 243; H–Cl 431.',dk:'Energi ikatan.',dt:'ΔH.',jb:'Putus: 436 + 243 = 679. Terbentuk: 2 × 431 = 862. ΔH = 679 − 862 = <b>−183 kJ</b>.',ans:'−183 kJ'},
{src:'Pendalaman',n:'D3',q:'Mengapa titik leleh MgO (2852 °C) jauh lebih tinggi dari NaCl (801 °C)?',dk:'Mg²⁺ dan O²⁻ vs Na⁺ dan Cl⁻.',dt:'Alasan.',jb:'Energi kisi ∝ q₊q₋/(r₊+r₋). MgO memiliki muatan 2+/2− (hasil kali 4) dan jarak ion lebih kecil, sehingga |U| ≈ 3850 kJ/mol jauh lebih besar dari NaCl (≈787), dan lebih banyak energi diperlukan untuk melelehkan kisi.',ans:'|U| MgO ≫ NaCl'}
);
})();
