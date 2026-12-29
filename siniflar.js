// SINIF VE TÜR BİLGİLERİ
// Her sınıfın (ametal, halojen, soy metal...) renkleri, açıklaması ve özellikleri burada.
// Metinleri düzenleyebilirsin. Sadece tırnak içindeki yazıları değiştir; çift tırnak (") kullanma, tek tırnak (') kullan.
//
// k       : kısa ad (QR adresinde kullanılır, DEĞİŞTİRME)
// ad      : sayfa başlığı          tek : küçük etiket / çip adı
// renk    : [açık renk, koyu renk]
// ust     : bu sınıfın hangi türün alt sınıfı olduğunu anlatan cümle
// ozet    : kısa tanıtım           ozellikler : madde madde özellikler        kullanim : nerelerde kullanılır
const CLASSES = [
  {k:'metal', ad:'Metaller', tek:'Metal', renk:['#dfe4ea','#64748b'], tur:true,
   ust:'Elementlerin üç ana türünden biridir (metal, ametal, yarı metal). Aşağıdaki metal sınıfları bu türün alt sınıflarıdır.',
   ozet:'Metaller, periyodik tablodaki elementlerin büyük çoğunluğunu oluşturur. Tablonun sol ve orta bölümünde yer alırlar.',
   ozellikler:['Parlaktır (metalik parlaklık).','Isıyı ve elektriği iyi iletir.','Tel ve levha hâline getirilebilir (işlenebilir); çekiçle dövülebilir.','Oda sıcaklığında cıva (Hg) dışında katıdır.','Elektron vererek pozitif (+) yüklü iyon (katyon) oluşturur.','Erime ve kaynama noktaları genellikle yüksektir.'],
   kullanim:'Kablo, yapı malzemesi, taşıt, takı, pil ve makine yapımı.'},

  {k:'alkali', ad:'Alkali metaller', tek:'Alkali metal', renk:['#f9c5c5','#c0392b'],
   ust:'Metal türünün bir alt sınıfıdır (1A grubu).',
   ozet:'Alkali metaller 1A grubunda yer alır: Li, Na, K, Rb, Cs ve Fr. Hidrojen de 1A grubunda yazılır ama alkali metal değil, ametaldir.',
   ozellikler:['Yumuşaktır; bıçakla kesilebilir. Gümüşi renkli ve parlaktır.','Yoğunlukları ve erime noktaları metaller arasında düşüktür. Li, Na ve K sudan hafiftir.','Son katmanlarında 1 elektron vardır; elektron verip +1 yüklü iyon oluştururlar.','Çok aktiftir: havada hızla matlaşır, su ile şiddetle tepkimeye girip bazik bir çözelti (hidroksit) ve hidrojen gazı oluşturur.','Aktif oldukları için doğada serbest değil, bileşikleri hâlinde bulunur. Laboratuvarda gazyağı gibi bir sıvı altında saklanır.','Alev renkleri: Li kırmızı, Na sarı, K mor.'],
   kullanim:'Sofra tuzu (NaCl), piller (Li), gübre (K) ve sokak lambaları (Na). Fransiyum (Fr) çok kararsızdır ve radyoaktiftir.'},

  {k:'toprak', ad:'Toprak alkali metaller', tek:'Toprak alkali metal', renk:['#fbd9a8','#c26a10'],
   ust:'Metal türünün bir alt sınıfıdır (2A grubu).',
   ozet:'Toprak alkali metaller 2A grubundadır: Be, Mg, Ca, Sr, Ba ve Ra.',
   ozellikler:['Alkali metallerden daha sert ve daha yoğundur; erime noktaları daha yüksektir.','Son katmanlarında 2 elektron vardır; elektron verip +2 yüklü iyon oluştururlar.','Alkali metallerden daha az aktiftir ama doğada yine serbest bulunmazlar.','Ca, Sr ve Ba soğuk suyla tepkimeye girer; Mg sıcak suyla yavaş tepkime verir, Be ise su ile tepkime vermez.','Alev renkleri: Ca turuncu-kırmızı, Sr kırmızı, Ba yeşil.'],
   kullanim:'Kemik ve diş yapısı (Ca), hafif alaşımlar ve havai fişek (Mg), kırmızı havai fişek (Sr), röntgen kontrast maddesi (baryum sülfat). Radyum (Ra) radyoaktiftir.'},

  {k:'gecis', ad:'Geçiş metalleri', tek:'Geçiş metali', renk:['#f7ecab','#9a8500'],
   ust:'Metal türünün bir alt sınıfıdır (B grupları, d bloğu).',
   ozet:'Geçiş metalleri periyodik tablonun ortasındaki B gruplarında yer alır: Sc–Zn, Y–Cd, Hf–Hg ve yapay Rf–Cn.',
   ozellikler:['Sert, yoğun ve erime noktaları yüksektir (cıva hariç).','Isıyı ve elektriği iyi iletir; çoğu parlaktır.','Bileşiklerinde birden fazla değerlik (yükseltgenme basamağı) alabilir. Örneğin demir +2 ve +3 olabilir.','Bileşiklerinin çoğu renklidir.','Birçoğu tepkimeleri hızlandıran katalizör olarak kullanılır (Pt, Ni, Fe...).'],
   kullanim:'Demir ve çelik, bakır tel, altın ve gümüş takı, titanyum implant, çinko kaplama.'},

  {k:'diger', ad:'Diğer metaller', tek:'Diğer metal', renk:['#cfe8c4','#468a2e'],
   ust:'Metal türünün bir alt sınıfıdır (geçiş metallerinden sonra gelen metaller).',
   ozet:'Diğer metaller, geçiş metallerinden sonra tablonun sağ tarafında, yarı metallere yakın bölgede yer alır: Al, Ga, In, Sn, Tl, Pb, Bi, Po ve yapay Nh, Fl, Mc, Lv.',
   ozellikler:['Geçiş metallerine göre daha yumuşaktır ve erime noktaları daha düşüktür.','Isıyı ve elektriği iyi iletir, işlenebilir.','Alüminyum (Al) hafif, korozyona dirençli ve en çok kullanılan metallerden biridir.','Kalay (Sn) ve kurşun (Pb) düşük sıcaklıkta erir; lehim ve akülerde kullanılır. Kurşun zehirlidir.','Bazıları (Al, Sn, Pb) aynı zamanda amfoter metaldir.'],
   kullanim:'Alüminyum folyo ve kutu, lehim (Sn), akü (Pb), LED ve yarı iletkenler (Ga, In).'},

  {k:'yarimetal', ad:'Yarı metaller', tek:'Yarı metal', renk:['#b9e3d6','#1f8a7d'],
   ust:'Metaller ile ametaller arasında yer alan üçüncü bir türdür.',
   ozet:'Yarı metaller, metaller ile ametaller arasındaki merdiven biçimli bölgede yer alır: B, Si, Ge, As, Sb ve Te.',
   ozellikler:['Fiziksel özellikleri metallere benzer: parlak görünümlüdür ve katıdır.','Kimyasal özellikleri ametallere daha yakındır.','Kırılgandır; tel ve levha hâline getirilemez.','Yarı iletkendir: elektriği metaller kadar iyi iletmez ama yalıtkan da değildir. Isıtılınca iletkenlikleri artar (Si, Ge).'],
   kullanim:'Bilgisayar işlemcisi ve güneş paneli (silisyum), fiber optik ve kızılötesi optik (germanyum), cam ve temizlik ürünleri (bor).'},

  {k:'ametal', ad:'Ametaller', tek:'Ametal', renk:['#b8dcf3','#236fae'], tur:true,
   ust:'Elementlerin üç ana türünden biridir. Halojenler ve soy gazlar da ametaldir; tabloda mavi ile çizgili gösterilirler.',
   ozet:'Ametaller periyodik tablonun sağ üst bölgesinde yer alır; hidrojen ise tablonun sol üstündedir. Halojenler ve soy gazlar da ametal türüne girer.',
   ozellikler:['Çoğunlukla mat görünümlüdür; parlak değildir.','Isıyı ve elektriği iyi iletmez (grafit elektriği iletir, bu bir istisnadır).','Katı hâlde kırılgandır; tel ve levha hâline getirilemez.','Oda sıcaklığında katı (C, P, S, I), sıvı (Br) ya da gaz (H, N, O, F, Cl ve soy gazlar) olabilir.','Elektron alarak negatif (−) yüklü iyon (anyon) oluşturabilir.','Soy gazlar genellikle tepkimeye girmez; diğer ametaller metallerle iyonik, ametallerle kovalent bileşik yapar.'],
   kullanim:'Su (H₂O), hava (N₂, O₂), canlıları oluşturan karbon bileşikleri, gübre ve temizlik maddeleri.'},

  {k:'halojen', ad:'Halojenler', tek:'Halojen', renk:['#9d8cf0','#4a3fc0'],
   ust:'Ametal türünün bir alt sınıfıdır (7A grubu). Tabloda ametal ve halojen renkleri çizgili görünür.',
   ozet:'Halojenler 7A grubundadır: F, Cl, Br, I, At ve Ts. "Halojen", tuz yapan anlamına gelir.',
   ozellikler:['Son katmanlarında 7 elektron vardır; 1 elektron alıp −1 yüklü iyon (halür) oluştururlar.','Çok aktif ametallerdir; aktiflik florden iyota doğru azalır (flor en aktiftir).','Doğada iki atomlu moleküller hâlindedir: F₂, Cl₂, Br₂, I₂.','Oda sıcaklığında F₂ ve Cl₂ gaz, Br₂ sıvı, I₂ katıdır.','Renklidirler: flor açık sarı, klor sarı-yeşil, brom kırmızımsı kahverengi, iyot koyu mor-gri.','Metallerle tuz oluştururlar (NaCl gibi).'],
   kullanim:'Su dezenfeksiyonu (Cl), diş macunu (F), yara antiseptiği (I), sofra tuzu. Astatin (At) radyoaktiftir, tenesin (Ts) yapay olarak üretilmiştir.'},

  {k:'soygaz', ad:'Soy gazlar', tek:'Soy gaz', renk:['#e58fe0','#a62fa0'],
   ust:'Ametal türünün bir alt sınıfıdır (8A grubu). Tabloda ametal ve soy gaz renkleri çizgili görünür.',
   ozet:'Soy gazlar 8A grubundadır: He, Ne, Ar, Kr, Xe, Rn ve Og.',
   ozellikler:['Tek atomlu gazlardır; renksiz ve kokusuzdur.','Son katmanları doludur (helyumda 2, diğerlerinde 8 elektron); bu yüzden çok kararlıdır ve tepkimeye girmeye isteksizdir.','"Soy" (asal) adı bundan gelir. Ancak ağır olanlar (Xe, Kr) florla çok özel koşullarda bileşik oluşturabilir.','Erime ve kaynama noktaları çok düşüktür; helyum normal basınçta hiç katılaşmaz.','Radon (Rn) radyoaktiftir.'],
   kullanim:'Balon (He), neon tabela (Ne), ampul ve kaynakta koruyucu gaz (Ar), ksenon far (Xe).'},

  {k:'lantanit', ad:'Lantanitler', tek:'Lantanit', renk:['#f6c9e1','#b9468f'],
   ust:'Metal türünün bir alt sınıfıdır (iç geçiş metalleri).',
   ozet:'Lantanitler 57–71 numaralı elementlerdir (La\'dan Lu\'ya). 6. periyotta yer alırlar ve tablonun altında ayrı bir satırda gösterilirler.',
   ozellikler:['Gümüşi renkli, yumuşak ve parlak metallerdir; havada kolay kararır.','Kimyasal özellikleri birbirine çok benzer; doğada birlikte bulunur, birbirinden ayırmak zordur.','Genellikle +3 yüklü iyon oluştururlar.','"Nadir toprak elementleri" grubunun büyük bölümünü oluşturur.','Prometyum (Pm) radyoaktiftir ve kararlı izotopu yoktur.'],
   kullanim:'Güçlü mıknatıslar (Nd), MR kontrast maddesi (Gd), lazerler, ekranlar ve çakmak taşları (Ce).'},

  {k:'aktinit', ad:'Aktinitler', tek:'Aktinit', renk:['#e6d3bf','#8d5f33'],
   ust:'Metal türünün bir alt sınıfıdır (iç geçiş metalleri).',
   ozet:'Aktinitler 89–103 numaralı elementlerdir (Ac\'den Lr\'ye). 7. periyotta yer alırlar ve tablonun altında ayrı bir satırda gösterilirler.',
   ozellikler:['Hepsi radyoaktiftir; kararlı izotopları yoktur.','Toryum (Th) ve uranyum (U) doğada bulunur; aktinyum (Ac) ve protaktinyum (Pa) çok az bulunur.','Neptünyumdan (93) sonrakiler çoğunlukla laboratuvarda yapay olarak üretilir.','Gümüşi renkli ağır metallerdir.'],
   kullanim:'Nükleer enerji santralleri (U, Pu), duman dedektörü (Am) ve uzay araçları için nükleer pil (Pu).'},

  {k:'soymetal', ad:'Soy metaller', tek:'Soy metal', renk:['#e3b505','#8a6d00'],
   ust:'Metal türünün bir alt sınıfıdır. Altın ve platin geçiş metalidir; tabloda iki rengin çizgisi görünür.',
   ozet:'Soy metaller, kimyasal tepkimelere en dirençli metallerdir. Ders kitaplarında altın (Au) ve platin (Pt) soy metal olarak verilir.',
   ozellikler:['Elektron verme eğilimleri hidrojenden küçüktür (pasif metallerdir).','Oksijenle, nemli havada ve ısıtıldığında bile yükseltgenmezler; paslanmazlar.','HCl, H₂SO₄ ve HNO₃ gibi asitlerle tek başlarına tepkime vermezler; "kral suyu" (derişik HCl ve HNO₃ karışımı) ile çözünürler.','Bazlarla tepkime vermezler.','Doğada çoğunlukla serbest (element) hâlinde bulunabilirler.','Bazı kaynaklar Pd, Ir gibi diğer platin grubu metalleri de soy metal sayar; bu sitede derslerde en sık verilen örnekler (Au, Pt) esas alınmıştır.'],
   kullanim:'Takı ve yatırım (Au), elektronik devreler (Au), katalitik konvertör ve laboratuvar eşyaları (Pt).'},

  {k:'yarisoy', ad:'Yarı soy metaller', tek:'Yarı soy metal', renk:['#cd7f32','#7a4513'],
   ust:'Metal türünün bir alt sınıfıdır. Bakır, gümüş ve cıva geçiş metalidir; tabloda iki rengin çizgisi görünür.',
   ozet:'Yarı soy metaller, soy metaller kadar dirençli olmayan ama aktif metaller kadar da kolay tepkime vermeyen pasif metallerdir. Ders kitaplarında bakır (Cu), gümüş (Ag) ve cıva (Hg) yarı soy metal olarak verilir.',
   ozellikler:['Elektron verme eğilimleri hidrojenden küçüktür (pasif metallerdir).','Oda sıcaklığında kuru havadan etkilenmezler; ısıtılınca oksijenle yükseltgenirler. Bakır, nemli havada zamanla yeşil bir tabaka (patina) oluşturur.','Seyreltik HCl ve H₂SO₄ gibi asitlerle hidrojen gazı açığa çıkarmazlar.','Yükseltgen asitlerle (HNO₃, derişik H₂SO₄) tepkime verirler.','Bazlarla tepkime vermezler; bu yüzden amfoter değildirler.'],
   kullanim:'Elektrik kablosu (Cu), takı ve ayna (Ag), termometre (Hg; zehirli olduğu için artık sınırlı kullanılır).'},

  {k:'amfoter', ad:'Amfoter metaller', tek:'Amfoter metal', renk:['#4cc9e0','#0e7490'],
   ust:'Metal türünün bir alt sınıfıdır. Be, Al, Zn, Sn, Pb ve Cr farklı sınıflardan gelir; tabloda iki rengin çizgisi görünür.',
   ozet:'Amfoter metaller hem asitlerle hem kuvvetli bazlarla tepkime verip hidrojen gazı açığa çıkaran metallerdir. Ders kitaplarında Be, Al, Zn, Sn, Pb ve Cr bu grupta verilir; en bilinenleri alüminyum (Al) ve çinkodur (Zn).',
   ozellikler:['Asitlerle tepkimeye girip tuz ve H₂ gazı oluştururlar.','Kuvvetli bazlarla (NaOH, KOH gibi) da tepkimeye girip H₂ gazı oluştururlar.','Oksitleri ve hidroksitleri de hem asit hem baz gibi davranır.','"Amfoter" sözcüğü, Yunanca "her ikisi de" anlamındaki sözcükten gelir.','Periyodik tabloda farklı yerlerdedirler: Be (2A), Al (3A), Sn ve Pb (4A), Zn ve Cr (geçiş metali).','Listeye hangi metallerin girdiği kaynaklara göre biraz değişebilir; ders kitabınla karşılaştır.'],
   kullanim:'Alüminyum folyo, kutu ve uçak gövdesi (Al), çinko kaplama (Zn), lehim ve akü (Sn, Pb).'},

  {k:'radyoaktif', ad:'Radyoaktif elementler', tek:'Radyoaktif', renk:['#b6f06a','#3d6b00'], ozel:true,
   ust:'Bu sınıf bir "ek özelliktir": radyoaktif elementler aynı zamanda metal, ametal ya da başka bir sınıfa girer. Tabloda radyoaktif elementlerin kutusunun köşesinde küçük bir nokta bulunur. Radyoaktif elementlerin büyük çoğunluğu metaldir (At ametaldir, Rn soy gazdır).',
   ozet:'Radyoaktif elementlerin çekirdeği kararsızdır; kendiliğinden bozunarak ışıma yapar. Sitede teknesyum (Tc), prometyum (Pm) ve polonyumdan (Po, 84) oganessona (Og, 118) kadar olan elementler radyoaktif olarak işaretlenmiştir.',
   ozellikler:['Çekirdekleri kararsızdır; alfa (α), beta (β) ya da gama (γ) ışıması yaparak daha kararlı çekirdeğe dönüşür. Buna radyoaktif bozunma denir.','Bozunma hızı yarı ömür ile anlatılır: yarı ömür, atomların yarısının bozunması için geçen süredir (uranyum-238 için yaklaşık 4,5 milyar yıl, bazı yapay elementlerde saniyenin binde biri).','Doğal radyoaktif elementler: Po, Rn, Ra, Ac, Th, Pa ve U. Fr ve At çok az bulunur.','Yapay (laboratuvarda üretilen) radyoaktif elementler: Tc, Pm ve uranyumdan sonra gelen Np ile Og arasındaki tüm elementler.','Radyoaktif ışımalar canlı dokulara zarar verebilir; bu yüzden çok dikkatli ve korumalı çalışılır.','Radyoaktif atomlar kimyasal özellikleri bakımından kararlı eşleniklerine benzer davranır.','Not: Bizmut (Bi) kararlı sayılır; yarı ömrü evrenin yaşından milyarlarca kat uzundur.'],
   kullanim:'Nükleer enerji santralleri (U, Pu), tıpta görüntüleme ve kanser tedavisi (Tc-99m, I-131), duman dedektörleri (Am), uzay araçlarında nükleer pil (Pu-238) ve arkeolojik yaş tayini (C-14).'}
];

// Bir elementin ana sınıfına ek olarak girdiği sınıflar (atom numaralarıyla). Burayı değiştirerek listeyi ders kitabına uydurabilirsin.
const EXTRA_MEMBERS = {
  soymetal: [78, 79],
  yarisoy:  [29, 47, 80],
  amfoter:  [4, 13, 24, 30, 50, 82]
};
