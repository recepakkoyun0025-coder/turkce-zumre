
TEMALAR = []; KONU_DERS = {}; DERS = {}; KELIMELER = {}; ETK_METIN = {};
/* =====================================================================
   7. SINIF TÜRKÇE ALIŞTIRMA – ortak tanımlar (MEB Yayınları, 2026-2027)
   Kitaptaki metinler derste okunur; uygulamadaki okuma parçaları,
   metnin konusuyla ilgili olarak Mürek’in yazdığı kısa parçalardır.
   ===================================================================== */
Object.assign(KONULAR, {
  tahmin: { a: 'Tahmin etme stratejisi', g: 'Strateji', kz: 'T.O.7.4 Okuyacağı metnin içeriğine yönelik tahminde bulunur.', on: 'Başlığa, görsele ve ön bilgine bak; tahminini “Bence…, çünkü…” diyerek gerekçelendir. Okuduktan sonra tahminini kontrol et.' },
  anahtar: { a: 'Anahtar kelimeler', g: 'Strateji', kz: 'T.O.7.7 Metnin anahtar kelimelerini belirler.', on: 'Metinde sık geçen ve konuyu taşıyan kelimeleri bul. Anahtar kelimeleri bir kavram haritasına yerleştir.' },
  sozvar: { a: 'Kelime anlamı (söz varlığı)', g: 'Söz varlığı', kz: 'T.O.7.5 Bilinmeyen söz varlığının anlamını bağlamdan tahmin eder.', on: 'Bilmediğin kelimenin önündeki ve arkasındaki cümleye bak. Tahminini sözlükten kontrol et ve kelime defterine yaz.' },
  yazma: { a: 'Yazma becerisi', g: 'Yazma', kz: 'T.Y.7.3 Yazıda içerik ve yapıya yönelik seçimlerini yönetir.', on: 'Yazmadan önce plan yap, taslağı yazdıktan sonra kontrol listesiyle gözden geçir.' },
  gorsel: { a: 'Görsel, grafik ve tablo okuma', g: 'Okuma', kz: 'T.O.7.6 Görselle iletilen anlamı belirler.', on: 'Grafik ve tablolarda önce başlığa, sonra eksenlere ve birimlere bak. Yalnızca görselde olan bilgiye dayanarak karar ver.' },
  anafikir: { a: 'Konu ve ana fikir', g: 'Okuma', kz: 'T.O.7.8 Metnin konusunu ve ana fikrini belirler.', on: 'Konu için “Metin neyi anlatıyor?”, ana fikir için “Yazar bize ne söylemek istiyor?” diye sor.' },
  cikarim: { a: 'Çıkarım yapma', g: 'Okuma', kz: 'T.O.7.8 Basit çıkarımlarla metnin derin anlamını belirler.', on: 'Metinde açıkça yazmayanı ipuçlarından bul. Cevabını destekleyen cümleyi metinden göster.' },
  unsur: { a: 'Hikâye unsurları', g: 'Okuma', kz: 'T.O.7.13 Öyküleyici metinde hikâye unsurlarını belirler.', on: 'Kişiler, yer, zaman ve olay kutularını metinden bulduğun bilgilerle doldur.' },
  ozet: { a: 'Olay sırası ve özetleme', g: 'Okuma', kz: 'T.O.7.21 Okuduğu metni özetler.', on: 'Olayları sıraya koy, önemli olanları seç, kendi cümlelerinle kısaca anlat.' }
});
var R7 = {
  t1: 'linear-gradient(135deg,#0b5d8f,#1aa6c9 60%,#ffd166)',
  t2: 'linear-gradient(135deg,#5a1720,#b3262f 60%,#e09100)',
  t3: 'linear-gradient(135deg,#5b2a86,#c04fb0 60%,#ff9e7a)',
  t4: 'linear-gradient(135deg,#6b3a12,#c26a1a 60%,#f2c14e)',
  t5: 'linear-gradient(135deg,#0f5132,#2a9d6f 60%,#bde26b)',
  t6: 'linear-gradient(135deg,#0a4b6e,#18a0a0 60%,#9be15d)'
};
/* metin kaydı: kitap metni, test soruları ve oyun kelimeleri */
function MET7(tema, id, ad, s, konular, sorular, kel) {
  var t = TEMALAR.filter(function (x) { return x.no === tema.no; })[0];
  if (!t) { t = { no: tema.no, ad: tema.ad, metinler: [] }; TEMALAR.push(t); }
  sorular.forEach(function (q) { if (konular.indexOf(q.k) < 0) konular.push(q.k); });
  t.metinler.push({ id: id, ad: ad, s: s, konular: konular, sorular: sorular });
  if (kel) KELIMELER[id] = kel;
}
/* =====================================================================
   7. SINIF – 1. TEMA: HAYAT BOYU GELİŞİM (1. kitap, s. 10–73)
   Program: ikilemelerin yazımı · noktalı virgül · virgül (sıralı cümleler, özneyi ayırma)
   üç nokta (pekiştirme, eksik bırakılan cevaplar) · içeriği tahmin etme
   metnin bölümleri · sebep-sonuç paragrafı · ikna paragrafı
   ===================================================================== */
var TEMA71 = { no: 1, ad: 'Hayat Boyu Gelişim' };
Object.assign(KONULAR, {
  noktalivirgul: { a: 'Noktalı virgül', g: 'Noktalama', kz: 'T.Y.7.21 Noktalı virgülü virgüllerle ayrılmış tür ve takımları ayırmak için kullanır.', on: 'Ögeleri virgülle ayrılmış tür ya da takımları birbirinden ayırmak için noktalı virgül kullanılır: Kırmızı, beyaz; sarı, lacivert; yeşil, beyaz renkli formalar vardı.' },
  virgul: { a: 'Virgül: sıralı cümleler ve özne', g: 'Noktalama', kz: 'T.Y.7.21 Virgülü sıralı cümleleri ve özneyi ayırmak için kullanır.', on: 'Ögeleri arasında virgül bulunan sıralı cümleler noktalı virgülle ya da virgülle ayrılır. Uzun ve birden çok eş değer öge içeren cümlelerde özneden sonra virgül konarak özne belirginleştirilir: Jonathan, hızlı, yüksek ve özgür uçmayı hayal ediyordu.' },
  ucnokta: { a: 'Üç nokta', g: 'Noktalama', kz: 'T.Y.7.21 Üç noktayı pekiştirme ve eksik bırakılan cevaplar için kullanır.', on: 'Ünlem ve seslenmelerde anlatımı pekiştirmek için (Hey… Bekle!), karşılıklı konuşmalarda cevap verilmeyen yeri göstermek için (— Neden geç kaldın? — …) üç nokta kullanılır.' },
  ikileme: { a: 'İkilemelerin yazımı', g: 'Yazım', kz: 'T.Y.7.21 İkilemelerin yazım kurallarını uygular.', on: 'İkilemeler ayrı yazılır ve aralarına noktalama konmaz: yavaş yavaş, er geç, çoluk çocuk, paldır küldür. Pekiştirmelerle (darmadağın, çarçabuk) karıştırma; onlar bitişik yazılır.' },
  tahmin: { a: 'İçeriği tahmin edip doğrulama', g: 'Strateji', kz: 'T.O.7.3 Metnin içeriğini tahmin eder ve tahminini doğrular.', on: 'Başlık, görsel ve ilk paragraftan ipucu topla. Tahminini yaz, okudukça “doğrulandı / değişti” diye işaretle.' },
  sebepsonuc: { a: 'Sebep-sonuç ilişkisi', g: 'Anlatım', kz: 'T.Y.7 Sebep-sonuç metin yapısına dayalı paragraf yazar.', on: 'Sebep “neden?” sorusuna, sonuç “ne oldu?” sorusuna cevap verir. çünkü, için, -dığı için, bu yüzden, bu sebeple, dolayısıyla, -dan dolayı sebep-sonuç bağlar.' },
  ikna: { a: 'İkna paragrafı ve ikna teknikleri', g: 'Anlatım', kz: 'T.Y.7 İkna paragrafı yazar; T.O.7.20 ikna etme tekniklerini belirler.', on: 'İkna etmek için: açık bir görüş, güçlü gerekçeler, örnek ya da sayısal veri, uzman görüşü ve okura seslenen bir sonuç kullan.' },
  bolumler: { a: 'Metnin bölümleri', g: 'Okuma', kz: 'T.O.7 Metnin bölümlerini belirlemek için çözümleme yapar.', on: 'Öyküleyici metin: serim (kişi, yer, zaman tanıtılır), düğüm (sorun ve merak), çözüm (sonuç). Bilgilendirici metin: giriş, gelişme, sonuç.' }
});

/* ----------------------------- KONU KARTLARI ----------------------------- */
KONU_DERS.noktalivirgul = { a: 'Noktalı virgül', ik: '⁏', kartlar: [
  dKart('Takımları ayıran işaret', ['dusun', 'Virgüller kalabalıklaşınca hangi kelimenin hangi grupta olduğu karışır. Noktalı virgül grupları ayırır!'],
    `<div class="kural">Ögeleri virgülle ayrılmış <b>tür ya da takımları</b> birbirinden ayırmak için noktalı virgül kullanılır.</div>
     <div class="ornek"><b>Örnek</b>Martılar balıkçı teknesini sardı: gümüş, gri<i class="k">;</i> beyaz, siyah tüylü kuşlar çığlık çığlığaydı.<br>Takımda Elif, Can<i class="k">;</i> Ayşe, Mert<i class="k">;</i> Zeynep, Efe vardı.</div>
     <div class="kural">Ögeleri arasında virgül bulunan <b>sıralı cümleleri</b> ayırmak için de kullanılabilir: Jonathan sabah erken, kimse görmeden kalktı<i class="k">;</i> bütün gün tek başına, durmadan uçtu.</div>
     <div class="dikkat">Noktalı virgül virgülden güçlü, noktadan zayıf bir duraktır. Sonraki cümle küçük harfle başlar.</div>`,
    dBS('noktalivirgul', 'Doğru işareti seç.', 'Sınıfta Efe, Can[[;|,|.]] Zeynep, Ayşe[[;|,|:]] Mert, Elif ikili gruplar kurdu. Jonathan alçaktan, yavaşça uçtu[[;|.|?]] sonra yükseklere, hızla tırmandı.', 'Virgüllerle ayrılmış takımlar ve ögeleri arasında virgül bulunan sıralı cümleler noktalı virgülle ayrılır.')),
] };
KONU_DERS.tahmin = { a: 'Tahmin et, doğrula', ik: '🔮', kartlar: [
  dKart('İyi okur tahmin eder', ['dusun', 'Okumaya başlamadan önce bir tahmin yap, okudukça kontrol et.'],
    `<table class="tbl5"><tr><th>Aşama</th><th>Ne yaparım?</th></tr>
      <tr><td>Okumadan önce</td><td>Başlık, görsel ve ilk cümleden ipucu toplarım: “Bence…, çünkü…”</td></tr>
      <tr><td>Okurken</td><td>Her bölümden sonra dururum: Tahminim doğrulandı mı, değişti mi?</td></tr>
      <tr><td>Okuduktan sonra</td><td>Tahminimle metni karşılaştırırım; ipuçlarını neden yanlış ya da doğru yorumladığımı düşünürüm.</td></tr></table>
     <div class="ipucu5">Yanlış çıkan tahmin başarısızlık değildir; metni daha dikkatli okuduğunu gösterir.</div>`,
    dSN('tahmin', 'Okuma sürecinin hangi aşamasına aittir?', ['Okumadan önce', 'Okurken', 'Okuduktan sonra'], [['Başlığa bakıp konu hakkında fikir yürütürüm.', 0], ['Yeni bir olay olunca tahminimi güncellerim.', 1], ['Tahminimle metnin sonunu karşılaştırırım.', 2], ['Kapak görselindeki ipuçlarını incelerim.', 0]]))
] };
KONU_DERS.virgul = { a: 'Virgül: sıralı cümleler ve özne', ik: '❜', kartlar: [
  dKart('Virgülün iki yeni görevi', ['mutlu', 'Virgül, cümlenin kahramanını öne çıkarabilir!'],
    `<div class="kural"><b>1. Sıralı cümleleri ayırma:</b> Gençlik çabuk geçer<i class="k">,</i> zaman geri gelmez<i class="k">,</i> fırsatlar kaçmaz bekler sanma.</div>
     <div class="kural"><b>2. Özneyi ayırma:</b> İkiden fazla eş değer öge bulunan cümlelerde özne virgülle ayrılır; böylece kimin ne yaptığı karışmaz.</div>
     <div class="ornek"><b>Örnek</b>Dedem<i class="k">,</i> kitap okumayı, yürüyüş yapmayı ve bahçeyle uğraşmayı çok severdi.<br>Gençler<i class="k">,</i> zamanı iyi kullanmalı, hedef koymalı ve vazgeçmemelidir.</div>
     <div class="dikkat">Özne kısa ve cümle basitse virgül gerekmez: “Ali koştu.”</div>`,
    dMC('virgul', 'Hangi cümlede virgül <b>özneyi</b> ayırmak için kullanılmıştır?', ['Annem, dikiş dikmeyi, resim yapmayı ve ney çalmayı bilir.', 'Erken kalktım, kahvaltı yaptım, okula gittim.', 'Kalem, defter ve silgi aldım.', 'Evet, seninle geleceğim.'], ['Doğru: özne “annem” eş değer ögelerden ayrılmış.', 'Sıralı cümleleri ayırıyor.', 'Eş görevli kelimeleri ayırıyor.', 'Cevap bildiren kelimeden sonra kullanılmış.']))
] };
KONU_DERS.ikileme = { a: 'İkilemelerin yazımı', ik: '👯', kartlar: [
  dKart('Yan yana ama ayrı', ['mutlu', 'İkilemeler el ele tutuşur ama araya virgül sokmaz!'],
    `<div class="kural">İkilemeler <b>ayrı</b> yazılır ve aralarına <b>noktalama işareti konmaz</b>.</div>
     <table class="tbl5"><tr><th>Türü</th><th>Örnek</th></tr><tr><td>Aynı kelimenin tekrarı</td><td>adım adım, güzel güzel</td></tr><tr><td>Eş ya da yakın anlamlı</td><td>eş dost, yorgun argın</td></tr><tr><td>Zıt anlamlı</td><td>er geç, aşağı yukarı</td></tr><tr><td>Biri ya da ikisi anlamsız</td><td>çoluk çocuk, abur cubur</td></tr><tr><td>Yansıma</td><td>şırıl şırıl, paldır küldür</td></tr></table>
     <div class="dikkat">İkilemeyi pekiştirmeyle karıştırma: pekiştirmeler bitişik yazılır (darmadağın, çarçabuk, yemyeşil).</div>`,
    dSN('ikileme', 'Yazım doğru mu?', ['Doğru', 'Yanlış'], [['adım adım', 0], ['yavaş, yavaş', 1, 'İkilemelerin arasına virgül konmaz.'], ['erken geç', 1, 'Doğrusu “er geç”tir.'], ['çoluk çocuk', 0], ['eşdost', 1, 'Ayrı yazılır: eş dost.'], ['darmadağın', 0]]))
] };
KONU_DERS.ucnokta = { a: 'Üç nokta', ik: '…', kartlar: [
  dKart('Üç noktanın iki yeni görevi', ['sasir', 'Bazen susmak da bir cevaptır…'],
    `<div class="kural"><b>1.</b> Ünlem ve seslenmelerde anlatımı <b>pekiştirmek</b> için: Hey<i class="k">…</i> Dikkat et! · Of<i class="k">…</i> Ne kadar yoruldum!</div>
     <div class="kural"><b>2.</b> Karşılıklı konuşmalarda <b>cevap verilmeyip</b> susulduğunu göstermek için:<br>— Antrenmana neden gelmedin?<br>— <i class="k">…</i></div>
     <div class="ornek"><b>Hatırla</b>Tamamlanmamış cümlelerin sonuna da üç nokta konur: Biraz daha çalışsaydım<i class="k">…</i></div>`,
    dSN('ucnokta', 'Üç nokta hangi görevde kullanılmış?', ['Pekiştirme', 'Cevapsız kalma', 'Tamamlanmamış cümle'], [['Eyvah… Topu kaçırdım!', 0], ['— Hedefini yazdın mı?<br>— …', 1], ['Keşke daha erken başlasaydım…', 2], ['Hey… Buraya bak!', 0]]))
] };
KONU_DERS.ikna = { a: 'İkna etme teknikleri', ik: '📣', kartlar: [
  dKart('Okuru nasıl ikna ederim?', ['dusun', 'İkna etmek bağırmak değil, güçlü kanıt sunmaktır.'],
    `<table class="tbl5"><tr><th>Teknik</th><th>Örnek</th></tr>
      <tr><td>Açık görüş</td><td>Her gün en az yarım saat kitap okumalıyız.</td></tr>
      <tr><td>Gerekçe</td><td>Çünkü okuma, düşünme becerimizi geliştirir.</td></tr>
      <tr><td>Sayısal veri</td><td>Araştırmalar, düzenli okuyanların kelime dağarcığının daha geniş olduğunu gösteriyor.</td></tr>
      <tr><td>Uzman görüşü</td><td>Bir eğitimci, “Kitap, çocuğun en iyi öğretmenidir.” diyor.</td></tr>
      <tr><td>Okura seslenme</td><td>Sen de bugün ilk sayfayı çevir!</td></tr></table>
     <div class="dikkat">Kanıtı olmayan abartılı sözler (“Herkes bunu yapıyor!”) ikna gücünü azaltır.</div>`,
    dSN('ikna', 'Cümlede hangi ikna tekniği kullanılmış?', ['Gerekçe', 'Uzman görüşü', 'Okura seslenme'], [['Çünkü düzenli spor kalbimizi güçlendirir.', 0], ['Bir antrenör, “Hedefsiz sporcu pusulasız gemiye benzer.” diyor.', 1], ['Haydi, sen de bugün ilk adımı at!', 2], ['Bunun sebebi, hedeflerin bize yön vermesidir.', 0]]))
] };
KONU_DERS.sebepsonuc = { a: 'Sebep-sonuç ilişkisi', ik: '🔗', kartlar: [
  dKart('Neden oldu, ne oldu?', ['dusun', 'Her sonucun arkasında bir sebep vardır.'],
    `<div class="kural"><b>Sebep</b> bir olayın neden olduğunu, <b>sonuç</b> olayın ardından ne olduğunu anlatır.</div>
     <div class="harfler"><span>çünkü</span><span>için</span><span>-dığı için</span><span>-dan dolayı</span><span>bu yüzden</span><span>bu sebeple</span><span>dolayısıyla</span><span>sonuç olarak</span></div>
     <div class="ornek"><b>Örnek</b>Her gün düzenli çalıştı<i class="m">ğı için</i> (sebep) yarışmayı kazandı (sonuç).<br>Hedefini kâğıda yazdı; <i class="m">bu yüzden</i> hiç unutmadı.</div>
     <div class="ipucu5">Sebep-sonuç paragrafı yazarken bir olayın birden çok sebebini ya da birden çok sonucunu sırayla açıkla.</div>`,
    dSN('sebepsonuc', 'Altı çizili bölüm sebep mi, sonuç mu?', ['Sebep', 'Sonuç'], [['<i class="alt">Çok çalıştığı için</i> başarılı oldu.', 0], ['Hedef koymadı; bu yüzden <i class="alt">yolunu kaybetti</i>.', 1], ['<i class="alt">Yorgunluktan dolayı</i> erken uyudu.', 0], ['Zamanını iyi kullandı, dolayısıyla <i class="alt">her işini bitirdi</i>.', 1]]))
] };
KONU_DERS.bolumler = { a: 'Metnin bölümleri', ik: '🧱', kartlar: [
  dKart('Serim, düğüm, çözüm', ['mutlu', 'Bir öykü üç katlı bir binaya benzer.'],
    `<table class="tbl5"><tr><th>Bölüm</th><th>Ne olur?</th></tr><tr><td>Serim</td><td>Kişi, yer, zaman tanıtılır; okur hikâyenin dünyasına girer.</td></tr><tr><td>Düğüm</td><td>Bir sorun ortaya çıkar; merak ve gerilim artar.</td></tr><tr><td>Çözüm</td><td>Sorun çözülür ya da sonuçlanır; hikâye biter.</td></tr></table>
     <div class="kural">Bilgilendirici metinler ise <b>giriş</b> (konu tanıtılır), <b>gelişme</b> (bilgiler açıklanır), <b>sonuç</b> (düşünce toparlanır) bölümlerinden oluşur.</div>`,
    dES('bolumler', 'Cümleyi ait olduğu bölümle eşleştir.', [['Küçük bir kasabada uçmayı hayal eden bir çocuk yaşardı.', 'Serim'], ['Ailesi onun hayaline gülüyor, kimse ona inanmıyordu.', 'Düğüm'], ['Yıllar sonra kendi yaptığı uçakla gökyüzüne yükseldi.', 'Çözüm']]))
] };

/* ----------------------------- METİNLER ----------------------------- */
DERS.t1m1 = { ik: '🕊️', kart: ['noktalivirgul', 'tahmin'],
  giris: '“Martı Jonathan Livingston” sıradan bir martı olmak istemeyen, uçmanın sınırlarını zorlayan bir martının öyküsü. Tahmin yapıp doğrulayacak, noktalı virgülü öğreneceğiz.',
  strateji: [
    dSK('🔮', 'Strateji: Tahmin et, doğrula', 'Tahmin tablosu', `<div class="kural">Tahmin tablosu: <b>Tahminim</b> · <b>İpucum</b> · <b>Doğrulandı mı?</b></div>
      <div class="ornek"><b>Mürek düşünüyor (model)</b>“Başlıkta bir martının adı var; martılar genellikle yiyecek peşinde koşar. Ama bu martının bir adı ve soyadı varsa sıradan bir martı olmayabilir. Tahminim: Bu martı diğerlerinden farklı bir şey istiyor. Okurken bunu kontrol edeceğim.”</div>`, ['dusun', 'Tahminin yanlış çıkarsa ipuçlarını yeniden yorumla.']),
    dTH('tahmin', bAF(R7.t1, '🕊️', 'Öykü', 'Martı Jonathan Livingston', 'Rüzgâr, deniz ve gökyüzünde tek bir martı'), 'Martıların çoğu yalnızca yiyecek bulmak için uçar. Sence Jonathan’ı diğerlerinden farklı yapan ne olabilir?', ['Uçmayı yiyecek için değil, uçmanın kendisi için öğrenmek istemesi', 'Balık avlamayı hiç sevmemesi', 'Sürüsünü terk edip şehre gitmesi', 'Kanatlarının kırık olması'], 'Başlık bir martıya ad ve soyadı veriyor; bu, onun “sıradan” olmadığını düşündürür.'),
    dKN('cikarim', bCUM('Gökyüzünde Tek Başına', ['Martıların çoğu yalnızca kıyıdan balıkçı teknesine, tekneden kıyıya uçuyordu.', 'Jonathan için önemli olan yemek değil, uçmaktı.', 'Annesi, “Neden diğerleri gibi olmuyorsun?” diye soruyordu.', 'Jonathan ise her gün biraz daha hızlı, biraz daha yükseğe uçmayı deniyordu.']), 'Tahminimizi <b>doğrulayan</b> cümle hangisidir? Seç, sonra cümleye dokun.', ['Jonathan uçmayı uçmanın kendisi için seviyor.', 'Jonathan yemek bulmak için uçuyor.', 'Jonathan annesini dinliyor.', 'Jonathan uçmaktan korkuyor.'], 1, '“Jonathan için önemli olan yemek değil, uçmaktı.” cümlesi tahmini doğrular.')
  ],
  alistirma: [
    dBS('noktalivirgul', 'Doğru işareti seç.', 'Sürüde gri, beyaz[[;|.|:]] siyah, kahverengi martılar vardı. Jonathan sabahları hızlı, yüksek uçtu[[;|:|?]] akşamları alçaktan, yavaş süzüldü. Eğitmen martılar Sullivan, Chiang[[;|.|!]] Fletcher, Jonathan’dı.', 'Virgüllerle ayrılmış takımları ve ögeleri arasında virgül bulunan sıralı cümleleri noktalı virgül ayırır.'),
    dDY('noktalivirgul', 'İfadeleri değerlendir.', [['Noktalı virgülden sonra gelen cümle büyük harfle başlar.', false, 'Noktalı virgülden sonra küçük harfle devam edilir.'], ['Noktalı virgül, virgülden daha uzun bir durak bildirir.', true], ['“Elma, armut; erik, kiraz” örneğinde noktalı virgül iki takımı ayırmıştır.', true]]),
    dSN('cikarim', 'Bu davranış Jonathan’ın hangi özelliğini gösterir?', ['Azim', 'Merak', 'Bağımsızlık'], [['Düşse de her gün yeniden denemesi', 0], ['Uçmanın sırlarını öğrenmek istemesi', 1], ['Sürünün kurallarına uymak yerine kendi yolunu seçmesi', 2], ['Gece bile antrenmana devam etmesi', 0]]),
    dSR('ozet', 'Öykünün olaylarını sıraya diz.', ['Jonathan diğer martılardan farklı olarak uçmayı öğrenmek ister.', 'Defalarca düşer ama vazgeçmez.', 'Sürü onu kurallara uymadığı için dışlar.', 'Jonathan kendini geliştirir ve başkalarına da öğretmeye başlar.']),
    dMC('sozvar', '“Jonathan, sürünün <b>alay</b> dolu bakışlarına aldırmadı.” Cümlede “alay” ne anlama gelir?', ['Biriyle eğlenme, küçümseme', 'Sevgi gösterme', 'Yardım etme', 'Korkma'], ['Doğru.', 'Bağlama uymuyor; “aldırmadı” ifadesi olumsuz bir tutumu gösteriyor.', 'Bağlama uymuyor.', 'Bağlama uymuyor.']),
    dAC('tahmin', 'Öykünün sonunu okumadan önce Jonathan’a ne olacağını tahmin et. Tahminini ve dayandığın ipucunu yaz.', [[2, 'Tahmin', ['bence', 'tahmin', 'sanirim', 'galiba', 'belki', 'muhtemelen'], 1], [2, 'İpucu ya da gerekçe', ['cunku', 'ipucu', 'baslik', 'davranis', 'azim', 'vazgecmedi', 'icin'], 1], [1, 'Jonathan’la ilgili olma', ['jonathan', 'marti', 'ucmak', 'ucar', 'surü', 'suru'], 1]], 'Bence Jonathan sonunda en iyi uçan martı olacak; çünkü defalarca düşmesine rağmen hiç vazgeçmiyor.')
  ],
  yazma: { baslik: 'Sebep-sonuç paragrafı: Neden vazgeçmedi?', baslikIste: true, gorev: '<p>Jonathan’ın ya da tanıdığın birinin bir hedeften vazgeçmemesinin <b>sebeplerini ve sonuçlarını</b> anlatan bir paragraf yaz. İlk satıra başlık koy. En az iki <b>sebep-sonuç ifadesi</b> kullan. Bir yerde <b>noktalı virgül</b> kullan.</p>',
    plan: { okur: [['Sınıf arkadaşlarım', 'İlham verici'], ['Okul dergisi', 'Düzenli ve özenli']], fikir: ['Hedef neydi?', 'Karşılaştığı zorluklar', 'Vazgeçmemesinin sebebi', 'Çalışma yöntemi', 'Sonuç', 'Benim çıkardığım ders'], en: 4, not: 'Sebep-sonuç paragrafında olayların birbirine nasıl bağlandığını göster: “çünkü, bu yüzden, dolayısıyla”.' },
    taslak: { min: 60, cumle: 5, kelAd: 'Sebep-sonuç ifadeleri', kelimeler: ['çünkü', 'bu yüzden', 'bu sebeple', 'dolayısıyla', 'için', 'sonuç olarak'], kelEn: 2, baslatici: ['Jonathan', 'Çünkü', 'Bu yüzden', 'Dolayısıyla', 'Sonuç olarak'], kontrol: [['Noktalı virgül kullandın', ';', 1]] },
    ozk: ['Başlık yazdım.', 'Sebepleri açıkladım.', 'Sonuçları açıkladım.', 'Sebep-sonuç ifadeleri kullandım.', 'Noktalı virgülü doğru kullandım.'], dilAd: 'Dil: sebep-sonuç ifadeleri',
    model: 'Düşmekten Korkmayan Martı\nJonathan sıradan bir martı olmak istemiyordu; uçmanın sınırlarını keşfetmek istiyordu. Çünkü onun için uçmak yalnızca yiyecek bulmanın bir yolu değildi. Her denemede düştü, kanatları yoruldu, sürüsü onunla alay etti. Ancak hedefi çok açıktı; bu yüzden pes etmedi. Her gün biraz daha hızlı ve yüksek uçtu. Sonuç olarak hem kendini geliştirdi hem de başka martılara ilham oldu.' }
};

DERS.t1m2 = { ik: '⏳', kart: ['virgul', 'ikileme'],
  giris: '“Gençliğin Kıymeti” zamanın ve gençlik yıllarının değerini düşündürüyor. Virgülün yeni görevlerini ve ikilemelerin yazımını öğreneceğiz.',
  strateji: [
    dSK('🧠', 'Strateji: Ön bilgini kullan', 'Bildiklerinle bağ kur', `<div class="kural">Okumadan önce kendine sor: “Bu konu hakkında ne biliyorum? Ne yaşadım? Ne öğrenmek istiyorum?” (B-İ-Ö tablosu)</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“‘Kıymet’ değer demek. Büyüklerimiz hep ‘Gençliğinin kıymetini bil.’ der. Ben de tatilde zamanımı boşa harcadığım günleri hatırlıyorum. Acaba yazar zamanı nasıl değerlendirmemizi öneriyor?”</div>`, ['dusun', 'Ön bilgin, metne açılan bir kapıdır.']),
    dSN('tahmin', 'B-İ-Ö tablosunda bu cümle hangi sütuna yazılır?', ['Biliyorum', 'İstiyorum (merak)', 'Öğrendim'], [['Gençlik yılları hızlı geçer.', 0], ['Zamanımı daha verimli nasıl kullanabilirim?', 1], ['Metne göre gençlikte edinilen alışkanlıklar ömür boyu sürer.', 2]]),
    dMC('sozvar', '“Gençlik, insan ömrünün <b>baharıdır</b>.” cümlesinde “bahar” hangi anlamda kullanılmıştır?', ['En canlı ve verimli dönem', 'İlkbahar mevsimi', 'Çiçek açma zamanı', 'Yağmurlu hava'], ['Doğru: mecaz anlam.', 'Gerçek anlam; burada uygun değil.', 'Gerçek anlama yakın; burada mecaz anlam var.', 'İlgisi yok.'])
  ],
  alistirma: [
    dKN('anafikir', bCUM('Zamanın Değeri', ['Gençlik yılları insana bir kez verilen değerli bir hazinedir.', 'Bu yıllarda edinilen alışkanlıklar, ömür boyu bizimle yürür.', 'Kitap okuyan, spor yapan, hedef koyan genç, yarınını bugünden kurar.', 'Öyleyse gençliğin kıymetini bilmek, geleceğimize yatırım yapmaktır.']), 'Metnin ana düşüncesini veren cümle hangisidir? Seç, sonra cümleye dokun.', ['Gençlik yıllarını iyi değerlendirmek geleceği güzelleştirir.', 'Gençler çok spor yapmalıdır.', 'Hazineler değerlidir.', 'Alışkanlıklar değişmez.'], 3, '“Öyleyse” ile başlayan son cümle düşünceyi toparlıyor.'),
    dBS('virgul', 'Virgül gereken yeri seç.', 'Dedem[[,| |;]] sabah yürüyüşü yapmayı, kitap okumayı ve fidan dikmeyi çok severdi. Erken kalktım[[,|;|:]] planımı yaptım[[,|;|:]] işe koyuldum.', 'Özne eş değer ögelerden virgülle ayrılır; sıralı cümleler virgülle ayrılır.'),
    dSN('ikileme', 'Yazım doğru mu?', ['Doğru', 'Yanlış'], [['er geç', 0], ['yorgun, argın', 1, 'Araya virgül konmaz: yorgun argın.'], ['adım adım', 0], ['ileri-geri', 1, 'Kısa çizgi konmaz: ileri geri.'], ['abur cubur', 0]]),
    dIS('ikileme', 'Cümlelerdeki <b>ikilemelere</b> dokun.', 'Gençlik yılları {göz açıp} kapayıncaya kadar geçer. Hedefine {adım} adım ilerle. {Er} geç emeğinin karşılığını alırsın.', 'göz açıp kapayıncaya (ikileme kalıbı), adım adım, er geç.'),
    dMC('virgul', 'Hangi cümlede virgül <b>sıralı cümleleri</b> ayırmıştır?', ['Zaman geçti, fırsat kaçtı, pişmanlık kaldı.', 'Annem, örgü örmeyi ve okumayı sever.', 'Sevgili kardeşim, nasılsın?', 'Evet, yarın gelirim.'], ['Doğru: üç ayrı yargı virgülle ayrılmış.', 'Özneyi ayırıyor.', 'Hitaptan sonra.', 'Cevap kelimesinden sonra.']),
    dAC('ikileme', 'Gençlik yıllarını iyi değerlendirmek için iki öneri yaz. Önerilerinde en az iki ikileme kullan.', [[3, 'İkileme kullanma', ['adim adim', 'er gec', 'yavas yavas', 'gun gun', 'az az', 'yorgun argin', 'eş dost', 'es dost', 'gece gunduz', 'ileri geri', 'bol bol', 'saat saat'], 2], [2, 'Öneri', ['meli', 'mali', 'oneri', 'oneririm'], 1]], 'Hedeflerimize adım adım ilerlemeliyiz. Gece gündüz ekran başında oturmak yerine bol bol kitap okumalıyız.')
  ],
  yazma: { baslik: 'İkna paragrafı: Zamanını değerlendir', baslikIste: true, gorev: '<p>Yaşıtlarını zamanlarını daha verimli kullanmaya ikna eden bir <b>paragraf</b> yaz. İlk satıra başlık koy. Görüşünü gerekçe ve örnekle destekle. En az bir <b>ikileme</b> kullan; bir yerde <b>özneyi virgülle</b> ayır.</p>',
    plan: { okur: [['Yaşıtlarım', 'Samimi ve ikna edici'], ['Okul panosu', 'Kısa ve etkili']], fikir: ['Görüşüm', 'Birinci gerekçe', 'İkinci gerekçe', 'Örnek ya da veri', 'Okura seslenme', 'Sonuç'], en: 4, not: 'İkna paragrafı açık bir görüşle başlar, gerekçelerle güçlenir, okura seslenen bir sonuçla biter.' },
    taslak: { min: 60, cumle: 5, kelAd: 'İkna ifadeleri', kelimeler: ['bence', 'çünkü', 'örneğin', 'unutmayın', 'haydi', 'öyleyse', 'bu yüzden'], kelEn: 2, baslatici: ['Bence', 'Çünkü', 'Örneğin', 'Unutmayın', 'Haydi'] },
    ozk: ['Başlık yazdım.', 'Görüşümü açıkça söyledim.', 'Gerekçe ve örnek verdim.', 'İkileme kullandım.', 'Okura seslenen bir sonuç yazdım.'], dilAd: 'Dil: ikna ifadeleri ve ikilemeler',
    model: 'Zaman Bir Hazinedir\nBence gençlik yıllarımızı ekran başında harcamamalıyız. Çünkü bu yıllarda edindiğimiz alışkanlıklar ömür boyu bizimle kalır. Örneğin her gün yarım saat kitap okuyan bir öğrenci, yıl sonunda onlarca kitap bitirmiş olur. Dedem, kitap okumayı, yürüyüş yapmayı ve fidan dikmeyi gençken öğrenmiş. Hedeflerimize adım adım ilerlersek er geç başarıya ulaşırız. Haydi, bugünden bir plan yapalım!' }
};

DERS.t1m3 = { ik: '🎯', kart: ['ucnokta', 'ikna'],
  giris: '“Sen Sor O Yanıtlasın: Sporda ve Yaşamda Hedefe Odaklan” bir dinleme/izleme metni. Bir sporcuyla yapılan söyleşiden hedef koymayı öğrenecek, üç noktanın görevlerini ve ikna tekniklerini keşfedeceğiz.',
  strateji: [
    dSK('🎧', 'Strateji: Söyleşiyi dinlerken not al', 'Soru-cevap tablosu', `<div class="kural">Söyleşi dinlerken iki sütun kullan: ❓ Sorulan soru · 💬 Verilen cevabın özü. Önemli sözleri tırnak içinde not et.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Muhabir sporcuya ‘Zor anlarda ne yapıyorsunuz?’ diye sordu. Cevabın özü: Küçük hedeflere bölmek. Önemli söz: ‘Her gün bir adım.’”</div>`, ['dusun', 'Not alırken her şeyi değil, özü yaz.']),
    dCK('ikna', 'Bir sporcunun gençlere hedef koymayı önerirken kullanabileceği <b>ikna teknikleri</b> hangileridir?', ['Kendi deneyiminden örnek vermek', 'Sayısal veri sunmak', 'Okura doğrudan seslenmek', 'Konuyu değiştirmek', 'Gerekçe göstermek'], [0, 1, 2, 4], ['Örnekleme güçlü bir tekniktir.', 'Veriler inandırıcılığı artırır.', '“Sen de yapabilirsin!” dinleyiciyi harekete geçirir.', 'İkna etmez, dikkati dağıtır.', 'Gerekçe görüşü destekler.']),
    dSR('ozet', 'Hedefe ulaşma adımlarını sıraya diz.', ['Büyük hedefini belirle.', 'Hedefi küçük adımlara böl.', 'Her gün düzenli çalış ve ilerlemeni kaydet.', 'Sonuçları değerlendirip yeni hedef koy.'])
  ],
  alistirma: [
    dSN('ucnokta', 'Üç nokta hangi görevde kullanılmış?', ['Pekiştirme', 'Cevapsız kalma', 'Tamamlanmamış cümle'], [['Haydi… Son tur!', 0], ['— Neden antrenmanı bıraktın?<br>— …', 1], ['Bir gün olimpiyatlarda yarışırsam…', 2], ['Ah… Ne güzel bir zafer!', 0]]),
    dBS('ucnokta', 'Uygun noktalama işaretini seç.', '— Hedefini kimseye söylemedin mi?<br>— [[…|.|?]]<br>Hey[[…|.|;]] Pes etmek yok!', 'Cevapsız kalan yerde ve seslenmeyi pekiştirmek için üç nokta kullanılır.'),
    dKN('ikna', bCUM('Antrenörün Sözleri', ['Hedefi olmayan sporcu, rüzgârda savrulan yaprak gibidir.', 'Ben de ilk yarışımda sonuncu oldum.', 'Ama her gün on dakika fazla çalıştım ve iki yıl sonra kürsüye çıktım.', 'Sen de bugün kendine küçük bir hedef koy!']), 'Antrenörün <b>kendi deneyiminden örnek</b> verdiği cümle hangisidir? Tekniği seç, sonra cümleye dokun.', ['Deneyimden örnek', 'Okura seslenme', 'Benzetme', 'Uzman görüşü'], 2, 'Antrenör kendi çalışmasını ve sonucunu örnek gösteriyor.'),
    dDY('ikna', 'İfadeleri değerlendir.', [['İkna edici metinde görüş gerekçeyle desteklenmelidir.', true], ['“Herkes bunu biliyor!” gibi kanıtsız sözler en güçlü ikna tekniğidir.', false, 'Kanıtsız genellemeler ikna gücünü azaltır.'], ['Okura seslenmek onu harekete geçirebilir.', true]]),
    dMC('gorsel', 'Grafiğe göre aşağıdakilerden hangisi <b>söylenebilir</b>?', ['Hedef belirleyen öğrencilerin düzenli çalışma oranı daha yüksektir.', 'Hedef belirlemeyen hiç kimse çalışmaz.', 'Hedef koymak başarıyı kesin olarak garanti eder.', 'Öğrencilerin hiçbiri hedef koymamıştır.'], ['80’e karşı 35.', 'Hedefsizlerin %35’i de çalışıyor.', 'Grafik yalnızca çalışma oranını gösteriyor, başarı garantisi değil.', 'Grafikte hedef koyanlar var.'], 'Grafiklerden kesin yargı çıkarmadan önce neyin ölçüldüğüne bak.', bGR('Düzenli çalışan öğrenci oranı (% , örnek veri)', [['Hedef koyanlar', 80], ['Hedef koymayanlar', 35]], '%')),
    dAC('ikna', 'Bir arkadaşını spora başlamaya ikna edecek iki cümle yaz. Bir gerekçe kullan ve arkadaşına doğrudan seslen.', [[2, 'Gerekçe', ['cunku', 'nedeni', 'sebebi', 'icin', 'sayesinde'], 1], [2, 'Seslenme', ['haydi', 'sen de', 'gel', 'baslayalim', 'birlikte'], 1], [1, 'Sporla ilgili', ['spor', 'kos', 'yuz', 'antrenman', 'basketbol', 'futbol', 'voleybol', 'yuruyus'], 1]], 'Spor yapmalısın; çünkü düzenli hareket hem bedenini hem zihnini güçlendirir. Haydi, yarın sabah birlikte koşmaya başlayalım!')
  ],
  yazma: { baslik: 'Hedef kartım', baslikIste: true, gorev: '<p>Bu yıl için kendine bir <b>hedef kartı</b> yaz. İlk satıra hedefini başlık olarak koy. Hedefini neden seçtiğini, hangi küçük adımlarla ilerleyeceğini ve zorlandığında ne yapacağını anlat. Bir yerde <b>üç noktayı</b> pekiştirme ya da tamamlanmamış cümle için kullan.</p>',
    plan: { okur: [['Kendim', 'Her gün bakacağım'], ['Ailem', 'Bana destek olacaklar']], fikir: ['Hedefim', 'Neden önemli?', '1. adım', '2. adım', 'Zorlanınca ne yapacağım?', 'Hedefe ulaşınca ne hissedeceğim?'], en: 4, not: 'İyi bir hedef açık, ölçülebilir ve zamanı belli olandır: “Daha çok okuyacağım.” yerine “Her gün 20 sayfa okuyacağım.”' },
    taslak: { min: 55, cumle: 5, kelAd: 'Hedef sözcükleri', kelimeler: ['hedef', 'adım', 'her gün', 'düzenli', 'başaracağım', 'plan'], kelEn: 2, baslatici: ['Bu yıl', 'Bu hedefi seçtim, çünkü', 'İlk adımım', 'Zorlandığımda', 'Hedefime ulaştığımda'], kontrol: [['Üç nokta kullandın', '…|\\.\\.\\.', 1]] },
    ozk: ['Hedefimi başlık olarak yazdım.', 'Hedefimin önemini anlattım.', 'Küçük adımlar belirledim.', 'Zorlandığımda ne yapacağımı yazdım.', 'Üç noktayı doğru kullandım.'], dilAd: 'Dil: üç nokta ve hedef sözcükleri',
    model: 'Her Gün 20 Sayfa\nBu yıl her gün en az yirmi sayfa kitap okuyacağım. Bu hedefi seçtim, çünkü okudukça kelime dağarcığım ve hayal gücüm gelişiyor. İlk adımım, yatmadan önce telefonu bırakıp kitabımı elime almak olacak. Her ay bitirdiğim kitapları bir deftere yazacağım. Zorlandığımda kendime şunu söyleyeceğim: Haydi… Sadece bir sayfa daha! Yıl sonunda raflarım dolarsa…' }
};

DERS.t1m4 = { ik: '✈️', kart: ['sebepsonuc', 'bolumler'],
  giris: '“Adını Göklere Yazdıran Çocuk” küçük yaşta büyük hayaller kuran ve bu hayalin peşinden giden bir çocuğun öyküsü. Metnin bölümlerini çözümleyecek, sebep-sonuç ilişkilerini bulacağız.',
  strateji: [
    dSK('🗺️', 'Strateji: Öyküyü bölümlere ayır', 'Serim · düğüm · çözüm', `<div class="kural">Okurken kenara not al: <b>S</b> (serim: kişiler, yer, zaman) · <b>D</b> (düğüm: sorun) · <b>Ç</b> (çözüm: sonuç).</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“İlk paragraflarda çocuk, ailesi ve yaşadığı yer tanıtılıyor: S. Sonra çocuğun hayaline kimse inanmıyor ve imkânları yok: D. Sonunda emeğiyle hayalini gerçekleştiriyor: Ç.”</div>`, ['dusun', 'Bölümleri bulmak öykünün iskeletini görmektir.']),
    dTH('tahmin', bAF(R7.t1, '✈️', 'Öykü', 'Adını Göklere Yazdıran Çocuk', 'Bir kâğıt uçak, bir atölye ve gökyüzü'), 'Başlıkta “adını göklere yazdırmak” deniyor. Sence bu çocuk nasıl bir başarı elde etmiş olabilir?', ['Havacılıkta önemli bir başarı kazanmış olabilir.', 'Gökyüzüne yazı yazan bir ressam olmuştur.', 'Uçaktan korkmuştur.', 'Hiç okula gitmemiştir.'], '“Gökler” ve kâğıt uçak görseli havacılığı çağrıştırır.'),
    dHR('bolumler', 'zincir', '', 'Öykünün bölümlerini zincire yerleştir.', ['Serim=Uçmayı hayal eden bir çocuk tanıtılır.', 'Düğüm=İmkânsızlıklar ve inanmayan insanlar engel olur.', 'Çözüm=Emeğiyle hayalini gerçekleştirir.'], ['Çocuk hayalinden vazgeçer.'])
  ],
  alistirma: [
    dKN('sebepsonuc', bCUM('Atölyede', ['Çocuk, uçakların nasıl uçtuğunu merak ediyordu.', 'Bu yüzden eline geçen her kitabı okuyor, modeller yapıyordu.', 'Bir gün yaptığı model uçak, okul bahçesinde yüzlerce metre süzüldü.', 'Öğretmeni bu başarıyı görünce onu havacılık kursuna yazdırdı.']), 'Çocuğun havacılık kursuna yazdırılmasının <b>sebebi</b> nedir? Seç, sonra sebebi gösteren cümleye dokun.', ['Model uçağının başarıyla uçması', 'Kitap okumayı sevmesi', 'Okul bahçesinin büyük olması', 'Ailesinin zengin olması'], 2, 'Öğretmen, model uçağın uçuşunu görünce onu kursa yazdırıyor.'),
    dSN('sebepsonuc', 'Altı çizili bölüm sebep mi, sonuç mu?', ['Sebep', 'Sonuç'], [['<i class="alt">Merakı yüzünden</i> her kitabı okudu.', 0], ['Çok çalıştığı için <i class="alt">sınavı kazandı</i>.', 1], ['<i class="alt">Pes etmediğinden</i> hayaline ulaştı.', 0], ['Model uçağı uçtu; bu yüzden <i class="alt">herkes onu alkışladı</i>.', 1]]),
    dES('bolumler', 'Cümleyi bölümle eşleştir.', [['Yıllar önce Anadolu’nun küçük bir kasabasında meraklı bir çocuk yaşardı.', 'Serim'], ['Ama kasabada ne bir kütüphane ne de bir atölye vardı.', 'Düğüm'], ['Sonunda kendi tasarladığı uçakla göklere yükseldi.', 'Çözüm']]),
    dDY('bolumler', 'İfadeleri değerlendir.', [['Serim bölümünde genellikle kişiler, yer ve zaman tanıtılır.', true], ['Düğüm bölümünde hikâye sona erer.', false, 'Düğümde sorun ortaya çıkar, merak artar.'], ['Çözüm bölümünde sorun sonuçlanır.', true]]),
    dMC('anafikir', 'Öykünün vermek istediği iletiye en yakın cümle hangisidir?', ['Merak ve emekle desteklenen hayaller gerçekleşebilir.', 'Uçaklar çok hızlıdır.', 'Küçük kasabalarda yaşamak zordur.', 'Hayal kurmak zaman kaybıdır.'], ['Doğru.', 'Ayrıntı.', 'Ana ileti değil.', 'Tam tersi.']),
    dAC('sebepsonuc', 'Bir hayalinin gerçekleşmesi için yapman gerekenleri sebep-sonuç ilişkisi kurarak iki cümleyle yaz.', [[3, 'Sebep-sonuç ifadesi', ['cunku', 'bu yuzden', 'dolayisiyla', 'icin', 'bu sebeple', 'sayesinde'], 1], [2, 'Hayal ya da hedef', ['hayal', 'hedef', 'olmak ist', 'istiyorum', 'meslek'], 1]], 'Ben mimar olmak istiyorum; bu yüzden matematiğe ve resme çok çalışıyorum. Her hafta bir bina çizdiğim için çizimlerim giderek gelişiyor.')
  ],
  yazma: { baslik: 'Öykü: Bir hayalin peşinde', baslikIste: true, gorev: '<p>Bir hayalinin peşinden giden bir kahramanın kısa <b>öyküsünü</b> yaz. İlk satıra başlık koy. Öykün serim, düğüm ve çözüm bölümlerinden oluşsun. En az iki <b>sebep-sonuç ifadesi</b> kullan.</p>',
    plan: { okur: [['Okul dergisi', 'Özenli ve etkileyici'], ['Sınıf arkadaşlarım', 'Merak uyandıran']], fikir: ['Kahraman ve hayali', 'Yer ve zaman', 'Karşılaştığı engel', 'Engeli aşmak için yaptıkları', 'Sonuç', 'Öyküden çıkan ders'], en: 4, not: 'Düğüm bölümünde merak uyandır; okur “Şimdi ne olacak?” diye sormalı.' },
    taslak: { min: 75, cumle: 6, kelAd: 'Sebep-sonuç ifadeleri', kelimeler: ['çünkü', 'bu yüzden', 'bu sebeple', 'dolayısıyla', 'için', 'sayesinde'], kelEn: 2, baslatici: ['Yıllar önce', 'Ne var ki', 'Bu yüzden', 'Bir gün', 'Sonunda'] },
    ozk: ['Başlık yazdım.', 'Serim bölümünde kişi, yer ve zamanı tanıttım.', 'Düğümde bir engel anlattım.', 'Çözümde sonucu yazdım.', 'Sebep-sonuç ifadeleri kullandım.'], dilAd: 'Dil: sebep-sonuç ifadeleri',
    model: 'Notalarla Uçan Kız\nYıllar önce küçük bir köyde Defne adında müziği çok seven bir kız yaşardı. Keman çalmayı hayal ediyordu; ne var ki köyde ne bir keman ne de bir öğretmen vardı. Bu yüzden radyodan dinlediği melodileri bir tahta parçası üzerinde çalıyormuş gibi yapıyordu. Bir gün köye gelen bir müzik öğretmeni onun yeteneğini fark etti. Öğretmen sayesinde Defne şehirdeki konservatuvara girdi. Yıllarca gece gündüz çalıştığı için sonunda büyük bir orkestrada keman çaldı. Adını notalarla göklere yazdırdı.' }
};

/* ----------------------------- TEST SORULARI ----------------------------- */
MET7(TEMA71, 't1m1', 'Martı Jonathan Livingston', '1. kitap, s. 10–29', ['noktalivirgul', 'tahmin', 'cikarim'], [
  M('noktalivirgul', 'Hangi cümlede noktalı virgül doğru kullanılmıştır?', ['Sürüde beyaz, gri; siyah, kahverengi martılar vardı.', 'Sürüde; beyaz martılar vardı.', 'Jonathan; uçtu.', 'Martılar uçtu; Uçtu; Uçtu.']),
  M('noktalivirgul', 'Noktalı virgülden sonra gelen cümle nasıl başlar?', ['Küçük harfle', 'Büyük harfle', 'Tırnakla', 'Kısa çizgiyle']),
  T('noktalivirgul', 'Noktalı virgül, virgüllerle ayrılmış takımları birbirinden ayırır.', true),
  Y('noktalivirgul', 'Uygun yere noktalı virgül koyarak yazınız: “Kırmızı, beyaz, sarı, lacivert takımlar sahadaydı.” (iki takım: kırmızı-beyaz ve sarı-lacivert)', ['Kırmızı, beyaz; sarı, lacivert takımlar sahadaydı.'], ''),
  M('tahmin', 'Metnin içeriğini tahmin ederken hangisinden yararlanılmaz?', ['Metnin son cümlesini önceden okuyup ezberlemek', 'Başlık', 'Görseller', 'Ön bilgiler']),
  T('tahmin', 'Okurken tahminlerimizi değiştirebiliriz.', true),
  M('cikarim', 'Jonathan’ın sürüden farkı nedir?', ['Uçmayı uçmanın kendisi için sevmesi', 'Yalnızca yiyecek için uçması', 'Hiç uçmaması', 'Sürüsüne uyması']),
  M('karakter', 'Defalarca düşmesine rağmen yeniden deneyen Jonathan için hangisi söylenebilir?', ['Azimlidir.', 'Tembeldir.', 'Korkaktır.', 'Kibirlidir.']),
  M('anafikir', 'Öykünün ana düşüncesine en yakın cümle hangisidir?', ['İnsan kendini geliştirmek için sınırlarını zorlamalıdır.', 'Martılar balık yer.', 'Sürüye uymak her zaman doğrudur.', 'Uçmak tehlikelidir.']),
  A('noktalivirgul', 'Sınıfındaki ikili çalışma gruplarını noktalı virgül kullanarak bir cümleyle yaz. Sonra noktalı virgülün bu cümledeki görevini açıkla.', [[4, 'Noktalı virgül kullanma', ['^;'], 1], [3, 'Görevini açıklama', ['takim', 'grup', 'ayir', 'virgul'], 2], [3, 'Grup örneği', ['^[A-ZÇĞİÖŞÜ][a-zçğıöşü]+, [A-ZÇĞİÖŞÜ][a-zçğıöşü]+;'], 1]], 'Ali, Efe; Zeynep, Duru; Can, Mert gruplar oluşturdu. Burada noktalı virgül, virgülle ayrılmış grupları birbirinden ayırmıştır.')
], [['MARTI', 'Deniz kuşu'], ['SÜRÜ', 'Hayvan topluluğu'], ['AZİM', 'Kararlılıkla çalışma'], ['KANAT', 'Kuşun uçma organı'], ['SINIR', 'Bir şeyin bittiği yer'], ['ÖZGÜR', 'Bağımsız']]);

MET7(TEMA71, 't1m2', 'Gençliğin Kıymeti', '1. kitap, s. 30–41', ['virgul', 'ikileme', 'anafikir'], [
  M('virgul', 'Hangi cümlede virgül özneyi ayırmak için kullanılmıştır?', ['Ninem, örgü örmeyi, kitap okumayı ve dua etmeyi severdi.', 'Erken kalktım, yüzümü yıkadım.', 'Evet, geliyorum.', 'Sevgili kardeşim, merhaba.']),
  M('virgul', 'Hangi cümlede virgül sıralı cümleleri ayırmıştır?', ['Ders bitti, zil çaldı, herkes bahçeye koştu.', 'Annem, kitap okumayı ve yürüyüşü sever.', 'Tamam, yarın görüşürüz.', 'Kalem, silgi aldım.']),
  T('virgul', 'Kısa ve basit cümlelerde de özneden sonra mutlaka virgül konur.', false, 'Özneyi ayırma, eş değer ögelerin çok olduğu uzun cümlelerde yapılır.'),
  M('ikileme', 'Hangisinin yazımı doğrudur?', ['er geç', 'er, geç', 'er-geç', 'ergeç']),
  M('ikileme', 'Hangisi zıt anlamlı kelimelerden oluşan bir ikilemedir?', ['aşağı yukarı', 'eş dost', 'adım adım', 'çoluk çocuk']),
  Y('ikileme', 'Yazım yanlışını düzelterek yazınız: “Hedefine yavaş, yavaş ilerle.”', ['Hedefine yavaş yavaş ilerle.'], 'İkilemelerin arasına virgül konmaz.'),
  M('sozvar', '“Gençlik ömrün baharıdır.” cümlesinde “bahar” sözcüğü hangi anlamda kullanılmıştır?', ['Mecaz', 'Gerçek', 'Terim', 'Yansıma']),
  M('anafikir', 'Metnin ana düşüncesi hangisi olabilir?', ['Gençlik yıllarını verimli kullanmak geleceği şekillendirir.', 'Gençler çok uyumalıdır.', 'Yaşlılık güzel bir dönemdir.', 'Zaman hiç geçmez.']),
  T('anafikir', 'Gençlikte edinilen alışkanlıklar genellikle ömür boyu sürer.', true),
  A('virgul', 'Kendini anlatan bir cümle kur. Cümlede kendi adını özne olarak kullan, en az üç eş değer ögeyi sırala ve özneyi virgülle ayır.', [[5, 'Özneyi virgülle ayırma', ['^[A-ZÇĞİÖŞÜ][a-zçğıöşü]+, '], 1], [3, 'Eş değer ögeler', ['^, [^,]+, [^,]+ (ve|ile) '], 1], [2, 'Kendisiyle ilgili', ['sever', 'seviyor', 'yapar', 'ister', 'hoslanir'], 1]], 'Defne, resim yapmayı, gitar çalmayı ve doğa yürüyüşlerine katılmayı çok sever.')
], [['KIYMET', 'Değer'], ['GENÇLİK', 'İnsan ömrünün baharı'], ['ALIŞKANLIK', 'Sürekli yapılan davranış'], ['ZAMAN', 'Saatin ölçtüğü süre'], ['FIRSAT', 'Uygun durum'], ['HEDEF', 'Ulaşılmak istenen amaç']]);

MET7(TEMA71, 't1m3', 'Sen Sor O Yanıtlasın: Sporda ve Yaşamda Hedefe Odaklan (dinleme/izleme)', '1. kitap, s. 42–50', ['ucnokta', 'ikna', 'gorsel'], [
  M('ucnokta', 'Hangi cümlede üç nokta, seslenmeyi pekiştirmek için kullanılmıştır?', ['Hey… Bekle beni!', 'Keşke daha erken başlasaydım…', 'Kalem, silgi, defter…', 'Ve sonra…']),
  M('ucnokta', 'Karşılıklı konuşmada “— …” biçimindeki üç nokta neyi gösterir?', ['Cevap verilmediğini', 'Sevinci', 'Soruyu', 'Sıralamayı']),
  T('ucnokta', 'Üç nokta tamamlanmamış cümlelerin sonunda da kullanılabilir.', true),
  M('ikna', 'Hangi cümlede uzman görüşüne başvurulmuştur?', ['Bir spor hekimi, “Günde bir saat hareket şarttır.” diyor.', 'Sen de bugün başla!', 'Ben de ilk yarışımda sonuncuydum.', 'Spor çok güzeldir.']),
  M('ikna', 'İkna edici bir metinde hangisi bulunmaz?', ['Kanıtsız ve abartılı genellemeler', 'Gerekçe', 'Örnek', 'Açık bir görüş']),
  T('ikna', 'Okura doğrudan seslenmek bir ikna tekniğidir.', true),
  M('gorsel', 'Bir grafikte iki sütundan biri 80, diğeri 35 ise hangisi söylenebilir?', ['Birinci değer ikincisinden 45 fazladır.', 'İkisi eşittir.', 'İkinci değer daha büyüktür.', 'Grafik yanlıştır.']),
  M('ozet', 'Hedefe ulaşmak için ilk adım hangisidir?', ['Hedefi belirlemek', 'Ödül almak', 'Hedeften vazgeçmek', 'Sonucu değerlendirmek']),
  Y('ucnokta', 'Üç noktayı pekiştirme için kullanarak cümleyi yazınız: “Haydi Son tur!”', ['Haydi… Son tur!', 'Haydi... Son tur!'], ''),
  A('ikna', 'Yaşıtlarını hedef koymaya ikna eden iki cümle yaz. Bir gerekçe ve bir örnek kullan.', [[4, 'Gerekçe', ['cunku', 'nedeni', 'sebebi', 'sayesinde', 'icin'], 1], [3, 'Örnek', ['ornegin', 'mesela', 'soz gelimi'], 1], [3, 'Hedef', ['hedef', 'amac', 'plan'], 1]], 'Hedef koymalıyız, çünkü hedef bize yön verir. Örneğin her gün yirmi sayfa okumayı hedefleyen biri, yıl sonunda onlarca kitap bitirir.')
], [['HEDEF', 'Ulaşılmak istenen amaç'], ['SPORCU', 'Spor yapan kişi'], ['ODAK', 'Dikkatin toplandığı yer'], ['AZİM', 'Kararlılık'], ['KÜRSÜ', 'Derece alanların çıktığı yer'], ['SÖYLEŞİ', 'Röportaj']]);

MET7(TEMA71, 't1m4', 'Adını Göklere Yazdıran Çocuk', '1. kitap, s. 51–64', ['sebepsonuc', 'bolumler', 'anafikir'], [
  M('sebepsonuc', '“Çok çalıştığı için yarışmayı kazandı.” cümlesinde sebep hangisidir?', ['çok çalışması', 'yarışmayı kazanması', 'yarışma', 'kazanmak']),
  M('sebepsonuc', 'Hangi cümlede sebep-sonuç ilişkisi vardır?', ['Hayaline inandığı için hiç vazgeçmedi.', 'Bir gün okula gitti.', 'Gökyüzü masmaviydi.', 'Uçak beyazdı.']),
  T('sebepsonuc', '“Bu yüzden” ifadesi sonuç bildiren cümleleri bağlar.', true),
  M('bolumler', 'Öykülerde sorunun ortaya çıktığı bölüm hangisidir?', ['Düğüm', 'Serim', 'Çözüm', 'Başlık']),
  M('bolumler', 'Bilgilendirici metinlerin bölümleri hangileridir?', ['Giriş, gelişme, sonuç', 'Serim, düğüm, çözüm', 'Dize, dörtlük, uyak', 'Hitap, imza, tarih']),
  T('bolumler', 'Serim bölümünde kişiler, yer ve zaman tanıtılır.', true),
  M('anafikir', '“Adını göklere yazdırmak” sözü bu metinde neyi anlatır?', ['Havacılıkta büyük bir başarı elde edip tanınmayı', 'Gökyüzüne boya ile yazı yazmayı', 'Uçaktan korkmayı', 'Bulutları saymayı']),
  M('cikarim', 'Hayalinin peşinden giden bir çocuğun en önemli özelliği hangisidir?', ['Azim ve merak', 'Tembellik', 'Kıskançlık', 'Korku']),
  Y('sebepsonuc', 'Boşluğa sonuç bildiren uygun ifadeyi yazınız: “Her gün model uçak yaptı; ………… çok usta oldu.”', ['bu yüzden', 'bu sebeple', 'dolayısıyla', 'bundan dolayı', 'sonuç olarak'], ''),
  A('sebepsonuc', 'Bir başarının sebeplerini ve sonuçlarını anlatan iki cümle yaz.', [[4, 'Sebep ifadesi', ['cunku', 'icin', 'dolayi', 'sayesinde', 'nedeniyle'], 1], [4, 'Sonuç ifadesi', ['bu yuzden', 'bu sebeple', 'dolayisiyla', 'sonuc olarak', 'sonunda'], 1], [2, 'Başarı', ['basar', 'kazan', 'odul', 'birinci', 'derece'], 1]], 'Her gün düzenli çalıştığı için matematik olimpiyatında derece aldı. Bu yüzden okulu onunla gurur duydu.')
], [['HAVACI', 'Uçak kullanan kişi'], ['ATÖLYE', 'Üretim yapılan küçük işyeri'], ['MODEL', 'Küçük örnek yapı'], ['HAYAL', 'Zihinde kurulan düş'], ['GÖKYÜZÜ', 'Sema'], ['PERVANE', 'Dönen kanat']]);
/* =====================================================================
   7. SINIF – 2. TEMA: BİR HİLAL UĞRUNA (1. kitap, s. 74–119)
   Program: isim çekim ekleri (çoğul, hâl, ilgi, iyelik, soru eki) · fiil çekim ekleri (kip ve kişi)
   anlamca çelişen kelimeler · gerçek, mecaz, yan, eş ve zıt anlam · söz sanatları
   düşünceyi geliştirme yolları · ikna teknikleri · medya içeriğini değerlendirme
   ===================================================================== */
var TEMA72 = { no: 2, ad: 'Bir Hilal Uğruna' };
Object.assign(KONULAR, {
  isimcekim: { a: 'İsim çekim ekleri', g: 'Dil bilgisi', kz: 'DYS.7 İsim çekim eklerini (çoğul, hâl, ilgi, iyelik) ayırt eder ve işlevine uygun kullanır.', on: 'Çoğul: -lAr · Hâl: -(y)I belirtme, -(y)A yönelme, -DA bulunma, -DAn ayrılma, -(y)lA vasıta · İlgi: -(n)In · İyelik: -(I)m, -(I)n, -(s)I, -(I)mIz, -(I)nIz, -lArI. Soru eki “mi” ayrı yazılır.' },
  fiilcekim: { a: 'Fiil çekim ekleri: kip ve kişi', g: 'Dil bilgisi', kz: 'DYS.7 Fiil çekim eklerini (kip ve kişi ekleri) ayırt eder ve işlevine uygun kullanır.', on: 'Haber kipleri: -DI (görülen geçmiş), -mIş (öğrenilen geçmiş), -(I)yor (şimdiki), -AcAk (gelecek), -r/-Ar (geniş). Dilek kipleri: -A (istek), -sA (şart), -mAlI (gereklilik), emir. Kişi ekleri işi kimin yaptığını gösterir: geldi-m, geldi-n, geldi-k.' },
  anlam: { a: 'Gerçek, mecaz, yan, eş ve zıt anlam', g: 'Söz varlığı', kz: 'T.O.7 Kelimelerin gerçek, mecaz, yan, eş ve zıt anlamlarını belirler.', on: 'Gerçek anlam akla gelen ilk anlamdır (sıcak çay). Mecaz anlam gerçek anlamdan uzaklaşır (sıcak bir karşılama). Yan anlam gerçek anlamla ilgisini koruyan yeni anlamdır (masanın ayağı).' },
  sanat: { a: 'Söz sanatları', g: 'Anlatım', kz: 'T.D.7.18 Söz sanatlarını belirler.', on: 'Benzetme (gibi), kişileştirme (insan özelliği verme), konuşturma, abartma (mübalağa): “Gözyaşlarım sel oldu.”' },
  dgy: { a: 'Düşünceyi geliştirme yolları', g: 'Okuma', kz: 'T.D.7.17 Düşünceyi geliştirme yollarını belirler.', on: 'Tanımlama, örnekleme, karşılaştırma, tanık gösterme, sayısal verilerden yararlanma, benzetme.' },
  medya: { a: 'Medya içeriğini değerlendirme', g: 'Okuma', kz: 'T.D.7.24 Medya içeriğini değerlendirir.', on: 'Kaynak kim? Bilgi doğrulanabiliyor mu? Görsel ve başlık abartılı mı? Bilgi ile yorumu ayır, güvenilir kaynaklarla karşılaştır.' },
  celiski: { a: 'Anlamca çelişen kelimeler', g: 'Anlatım', kz: 'DYS.7 Anlamca çelişen kelimeleri bir arada kullanmaz.', on: 'Kesinlik-olasılık (kesinlikle… galiba), geçmiş-gelecek (dün… gideceğiz), olumluluk-olumsuzluk (hiç… herkes) aynı cümlede bulunmaz.' },
  siir: { a: 'Şiirin biçim ve anlam özellikleri', g: 'Anlatım', kz: 'T.O.7 Şiirin biçim özelliklerini ve söz sanatlarını belirler.', on: 'Dize, bent/dörtlük, uyak, redif ve şiirin duygusu (ana duygu). Şiirde konuşan kişiye şairin sesi denir.' }
});

/* ----------------------------- KONU KARTLARI ----------------------------- */
KONU_DERS.isimcekim = { a: 'İsim çekim ekleri', ik: '🧩', kartlar: [
  dKart('İsme gelen çekim ekleri', ['dusun', 'Çekim ekleri kelimenin anlamını değiştirmez; onu cümleye bağlar.'],
    `<table class="tbl5"><tr><th>Ek</th><th>Görevi</th><th>Örnek</th></tr>
      <tr><td>-lAr</td><td>Çoğul</td><td>asker<i class="m">ler</i></td></tr>
      <tr><td>-(y)I</td><td>Belirtme hâli</td><td>bayrağ<i class="m">ı</i> gördüm</td></tr>
      <tr><td>-(y)A</td><td>Yönelme hâli</td><td>cephe<i class="m">ye</i> gitti</td></tr>
      <tr><td>-DA</td><td>Bulunma hâli</td><td>Çanakkale’<i class="m">de</i></td></tr>
      <tr><td>-DAn</td><td>Ayrılma hâli</td><td>Samsun’<i class="m">dan</i></td></tr>
      <tr><td>-(y)lA</td><td>Vasıta</td><td>kağnı<i class="m">yla</i></td></tr>
      <tr><td>-(n)In</td><td>İlgi eki</td><td>vatan<i class="m">ın</i> toprağı</td></tr>
      <tr><td>-(I)m, -(I)n, -(s)I…</td><td>İyelik</td><td>bayrağ<i class="m">ım</i>, yurd<i class="m">umuz</i></td></tr></table>
     <div class="dikkat">Soru eki “mi” de bir çekim ekidir ama <b>ayrı</b> yazılır: Bayrağı gördün <i class="k">mü</i>?</div>`,
    dSN('isimcekim', 'Altı çizili ek hangi ektir?', ['Hâl eki', 'İyelik eki', 'Çoğul eki', 'İlgi eki'], [['cephe<i class="alt">ye</i>', 0], ['bayrağ<i class="alt">ım</i>', 1], ['şehit<i class="alt">ler</i>', 2], ['milletimiz<i class="alt">in</i> azmi', 3], ['Ankara’<i class="alt">dan</i>', 0], ['yurd<i class="alt">umuz</i>', 1]]))
] };
KONU_DERS.sanat = { a: 'Söz sanatları', ik: '🎨', kartlar: [
  dKart('Dört söz sanatı', ['mutlu', 'Şairler duygularını söz sanatlarıyla güçlendirir.'],
    `<table class="tbl5"><tr><th>Sanat</th><th>Tanım</th><th>Örnek</th></tr>
      <tr><td>Benzetme</td><td>Bir şeyi “gibi, kadar” ile başka bir şeye benzetme</td><td>Bayrak, <i class="m">şafak gibi</i> dalgalanıyor.</td></tr>
      <tr><td>Kişileştirme</td><td>Varlıklara insan özelliği verme</td><td>Dağlar <i class="k">ağladı</i>.</td></tr>
      <tr><td>Konuşturma</td><td>İnsan dışındaki varlıkları konuşturma</td><td>Hilal, “Beni indirmeyin!” <i class="k">dedi</i>.</td></tr>
      <tr><td>Abartma</td><td>Bir şeyi olduğundan çok büyük ya da küçük gösterme</td><td>Gözyaşlarım <i class="m">sel oldu</i>.</td></tr></table>`,
    dSN('sanat', 'Hangi söz sanatı var?', ['Benzetme', 'Kişileştirme', 'Konuşturma', 'Abartma'], [['Bayrak, al bir gül gibi açılmış.', 0], ['Toprak, kahramanlarını bağrına bastı.', 1], ['Rüzgâr, “Bu bayrak hep dalgalanacak!” dedi.', 2], ['Bin yıl bekledim seni bu kapıda.', 3], ['Ay yıldız, gökte iki kardeş gibi.', 0]]))
] };
KONU_DERS.fiilcekim = { a: 'Kip ve kişi ekleri', ik: '⏱️', kartlar: [
  dKart('Haber kipleri', ['dusun', 'Haber kipleri işin zamanını bildirir.'],
    `<table class="tbl5"><tr><th>Kip</th><th>Ek</th><th>Örnek</th></tr>
      <tr><td>Görülen geçmiş</td><td>-DI</td><td>Samsun’a çık<i class="m">tı</i>.</td></tr>
      <tr><td>Öğrenilen geçmiş</td><td>-mIş</td><td>Selanik’te doğ<i class="m">muş</i>.</td></tr>
      <tr><td>Şimdiki zaman</td><td>-(I)yor</td><td>Bayrak dalgalan<i class="m">ıyor</i>.</td></tr>
      <tr><td>Gelecek zaman</td><td>-(y)AcAk</td><td>Cumhuriyet yaşa<i class="m">yacak</i>.</td></tr>
      <tr><td>Geniş zaman</td><td>-r, -Ar</td><td>Millet bağımsızlığını korur.</td></tr></table>`,
    dSN('fiilcekim', 'Fiilin kipini seç.', ['Görülen geçmiş', 'Öğrenilen geçmiş', 'Şimdiki', 'Gelecek'], [['yürüdü', 0], ['başlamış', 1], ['okuyor', 2], ['kazanacak', 3], ['kurtuldu', 0], ['savaşmış', 1]])),
  dKart('Dilek kipleri ve kişi ekleri', ['mutlu', 'Dilek kipleri dilek, şart, gereklilik ve emir bildirir.'],
    `<table class="tbl5"><tr><th>Kip</th><th>Ek</th><th>Örnek</th></tr><tr><td>İstek</td><td>-(y)A</td><td>Birlikte çalış<i class="m">alım</i>.</td></tr><tr><td>Şart</td><td>-sA</td><td>Çalış<i class="m">sa</i>n başarırsın.</td></tr><tr><td>Gereklilik</td><td>-mAlI</td><td>Vatanı koru<i class="m">malıyız</i>.</td></tr><tr><td>Emir</td><td>—</td><td>Dur! Bak! Gelsin!</td></tr></table>
     <div class="kural"><b>Kişi ekleri</b> işi yapanı gösterir: gel-di-<i class="k">m</i> (ben), gel-di-<i class="k">n</i> (sen), gel-di (o), gel-di-<i class="k">k</i> (biz), gel-di-<i class="k">niz</i> (siz), gel-di-<i class="k">ler</i> (onlar).</div>`,
    dSN('fiilcekim', 'Altı çizili ekin bildirdiği kipi seç.', ['İstek', 'Şart', 'Gereklilik'], [['koru<i class="alt">malı</i>yız', 2], ['gel<i class="alt">se</i>ydin', 1], ['okuy<i class="alt">a</i>lım', 0], ['bil<i class="alt">meli</i>sin', 2], ['çalış<i class="alt">sa</i>k', 1]]))
] };
KONU_DERS.dgy = { a: 'Düşünceyi geliştirme yolları', ik: '🧠', kartlar: [
  dKart('Yazar düşüncesini nasıl destekliyor?', ['dusun', 'Bir düşünceyi kanıtlamanın birçok yolu var.'],
    `<table class="tbl5"><tr><th>Yol</th><th>İpucu</th><th>Örnek</th></tr>
      <tr><td>Tanımlama</td><td>… dır, … denir</td><td>Millî Mücadele, Türk milletinin bağımsızlık savaşıdır.</td></tr>
      <tr><td>Örnekleme</td><td>örneğin, mesela</td><td>Örneğin kadınlar kağnılarla cephane taşıdı.</td></tr>
      <tr><td>Karşılaştırma</td><td>daha, oysa, gibi</td><td>Düşmanın silahı çoktu, oysa milletin inancı daha güçlüydü.</td></tr>
      <tr><td>Tanık gösterme</td><td>“…” diyor</td><td>Atatürk, “Ya istiklal ya ölüm!” demiştir.</td></tr>
      <tr><td>Sayısal veri</td><td>rakamlar, oranlar</td><td>Kurtuluş Savaşı 1919-1922 yılları arasında yapıldı.</td></tr></table>`,
    dSN('dgy', 'Hangi düşünceyi geliştirme yolu kullanılmış?', ['Tanımlama', 'Örnekleme', 'Tanık gösterme', 'Sayısal veri'], [['Kağnı, öküz ya da mandaların çektiği iki tekerlekli arabadır.', 0], ['Örneğin Şerife Bacı, cephaneyi kar altında taşıdı.', 1], ['Atatürk, “Egemenlik kayıtsız şartsız milletindir.” demiştir.', 2], ['TBMM 23 Nisan 1920’de açıldı.', 3]]))
] };
KONU_DERS.anlam = { a: 'Gerçek, mecaz ve yan anlam', ik: '🎭', kartlar: [
  dKart('Bir kelime, birçok anlam', ['sasir', '“Ağır” bir yük de olur, “ağır” bir söz de!'],
    `<table class="tbl5"><tr><th>Anlam</th><th>Açıklama</th><th>Örnek</th></tr>
      <tr><td>Gerçek</td><td>Kelimenin akla gelen ilk anlamı</td><td><i class="m">Ağır</i> bir sandık taşıdı.</td></tr>
      <tr><td>Mecaz</td><td>Gerçek anlamdan tamamen uzaklaşmış anlam</td><td>Bu <i class="m">ağır</i> söz onu üzdü.</td></tr>
      <tr><td>Yan</td><td>Gerçek anlamla bağını koruyan yeni anlam</td><td>Kağnının <i class="m">kolu</i> kırıldı.</td></tr></table>
     <div class="ornek"><b>Hatırla</b>Eş anlam: yurt – vatan · Zıt anlam: esaret – özgürlük</div>`,
    dSN('anlam', 'Altı çizili kelime hangi anlamda?', ['Gerçek', 'Mecaz', 'Yan'], [['Kar <i class="alt">soğuk</i> ve yoğundu.', 0], ['Düşmana <i class="alt">soğuk</i> davrandılar.', 1], ['Dağın <i class="alt">eteğinde</i> küçük bir köy vardı.', 2], ['Annesinin <i class="alt">eteğine</i> sarıldı.', 0], ['Bu haber <i class="alt">yüreğini yaktı</i>.', 1]]))
] };
KONU_DERS.medya = { a: 'Medya içeriğini değerlendirme', ik: '📺', kartlar: [
  dKart('Gördüğün her şeye inanma', ['dusun', 'Bir videoyu ya da paylaşımı izlerken dedektif gibi düşün.'],
    `<div class="kural">Medya içeriğini değerlendirirken sor:</div>
     <table class="tbl5"><tr><th>Soru</th><th>Neden?</th></tr><tr><td>Kaynak kim?</td><td>Müze, üniversite, resmî kurum daha güvenilirdir.</td></tr><tr><td>Tarih var mı?</td><td>Eski bilgi yanıltıcı olabilir.</td></tr><tr><td>Başlık abartılı mı?</td><td>“İnanamayacaksınız!” gibi başlıklar dikkat çekmek içindir.</td></tr><tr><td>Bilgi mi, yorum mu?</td><td>“1920’de açıldı.” bilgi; “En güzel gün buydu.” yorum.</td></tr></table>`,
    dSN('medya', 'İfade bilgi mi, yorum mu?', ['Bilgi', 'Yorum'], [['Sergide Millî Mücadele’ye ait 120 belge var.', 0], ['Bu sergi şimdiye kadar gördüğüm en etkileyici sergi.', 1], ['Serginin kapanış tarihi 30 Haziran’dır.', 0], ['Kahraman çocukların öyküleri herkesi duygulandırır.', 1]]))
] };
KONU_DERS.siir = { a: 'Şiir bilgisi', ik: '📜', kartlar: [
  dKart('Şiirin yapısı', ['mutlu', 'Şiir hem bir yapı hem de bir duygudur.'],
    `<table class="tbl5"><tr><th>Kavram</th><th>Açıklama</th></tr><tr><td>Dize</td><td>Şiirin her bir satırı</td></tr><tr><td>Bent / dörtlük</td><td>Dizelerden oluşan bölüm; dört dizeliğe dörtlük denir</td></tr><tr><td>Uyak (kafiye)</td><td>Dize sonlarındaki ses benzerliği</td></tr><tr><td>Redif</td><td>Dize sonlarında tekrar eden aynı görevli ek ya da kelime</td></tr><tr><td>Ana duygu</td><td>Şiirin okura geçirdiği temel duygu</td></tr></table>
     <div class="ornek"><b>Örnek (Mürek’in dizeleri)</b>Karlı yollarda kağnı<i class="k">lar</i> (redif: -lar)<br>Cepheye taşır umu<i class="m">du</i>…</div>`,
    dES('siir', 'Kavramı tanımıyla eşleştir.', [['Dize', 'Şiirin her satırı'], ['Uyak', 'Dize sonundaki ses benzerliği'], ['Redif', 'Dize sonunda tekrar eden aynı ek ya da kelime'], ['Ana duygu', 'Şiirin okura geçirdiği temel duygu']]))
] };
KONU_DERS.celiski = { a: 'Anlamca çelişen kelimeler', ik: '🚫', kartlar: [
  dKart('Çelişkiyi yakala', ['sasir', '“Mutlaka belki gelir.” Hem kesin hem olası olur mu?'],
    `<table class="tbl5"><tr><th>Çelişkili</th><th>Neden?</th><th>Doğru</th></tr>
      <tr><td>Dün cepheye gidecekler.</td><td>geçmiş + gelecek</td><td>Yarın cepheye gidecekler.</td></tr>
      <tr><td>Kesinlikle galiba kazanırız.</td><td>kesinlik + tahmin</td><td>Kesinlikle kazanırız.</td></tr>
      <tr><td>Köyde hiç kimse kalmadı, herkes yardım etti.</td><td>yokluk + varlık</td><td>Köyde herkes yardım etti.</td></tr></table>`,
    dIS('celiski', 'Çelişkiye yol açan kelimeye dokun.', 'Kağnılar {geçen} hafta cepheye ulaşacak. Asker {kesinlikle} belki gelir. Köyde {hiç} herkes yardıma koştu.', '“geçen hafta” ile “ulaşacak”, “kesinlikle” ile “belki”, “hiç” ile “herkes” çelişir.'))
] };

/* ----------------------------- METİNLER ----------------------------- */
DERS.t2m1 = { ik: '🇹🇷', kart: ['isimcekim', 'sanat'],
  giris: '“Bayrağımızın Altında” bayrağımızın ve onun için verilen mücadelenin anlamını düşündürüyor. İsim çekim eklerini ve söz sanatlarını keşfedeceğiz.',
  strateji: [
    dSK('🖼️', 'Strateji: Görselle iletilen anlamı bul', 'Görsel okuma', `<div class="kural">Görseli okurken: 1. Ne görüyorum? 2. Renkler ve semboller ne anlatıyor? 3. Görsel metinle nasıl ilişkili?</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Görselde rüzgârda dalgalanan bir bayrak ve onu selamlayan çocuklar var. Kırmızı renk şehitlerin kanını, hilal ve yıldız bağımsızlığı simgeliyor. Görsel bize bayrağa duyulan saygıyı anlatıyor.”</div>`, ['dusun', 'Görseller sessiz ama çok şey anlatır.']),
    dTH('tahmin', bAF(R7.t2, '🇹🇷', 'Okuma metni', 'Bayrağımızın Altında', 'Bir gönder, bir hilal, bir yıldız'), 'Başlık “Bayrağımızın Altında”. Sence metin hangi duyguyu ön plana çıkarıyor olabilir?', ['Birlik ve beraberlik içinde bağımsızlık sevgisini', 'Bir bayrağın nasıl dikildiğini', 'Bayrak satan bir dükkânı', 'Rüzgârın hızını'], '“Altında” sözü, bayrağın çatısı altında birleşen bir milleti düşündürür.'),
    dCK('sanat', 'Hangi dizelerde <b>kişileştirme</b> vardır?', ['Bayrak, rüzgâra selam verdi.', 'Gönder, gökyüzüne uzanan bir kol gibiydi.', 'Hilal, şehitlerin adını fısıldadı.', 'Bayrak kırmızı ve beyazdır.', 'Yıldız, gece boyunca nöbet tuttu.'], [0, 2, 4], ['Selam vermek insana özgü.', 'Bu benzetmedir.', 'Fısıldamak insana özgü.', 'Söz sanatı yok.', 'Nöbet tutmak insana özgü.'], bHTML('<p class="note">Dizeler Mürek’in yazdığı örneklerdir.</p>'))
  ],
  alistirma: [
    dIS('isimcekim', '<b>Hâl eki</b> almış kelimelere dokun.', 'Bayrak, okulumuzun {gönderinde} dalgalanıyor. Öğrenciler {bahçede} sıraya girdi. Hepimiz {bayrağı} selamladık ve {göklere} baktık.', 'gönder-i-n-de ve bahçe-de (bulunma), bayrağ-ı (belirtme), gökler-e (yönelme hâli). “okulumuzun” ise iyelik ve ilgi eki almıştır; hâl eki değildir.'),
    dSN('isimcekim', 'Altı çizili ek hangi ektir?', ['Çoğul', 'Hâl', 'İyelik', 'İlgi'], [['şehit<i class="alt">ler</i>imiz', 0], ['bayrak<i class="alt">ımız</i>', 2], ['vatan<i class="alt">ın</i> bağrı', 3], ['gönder<i class="alt">e</i>', 1], ['millet<i class="alt">ler</i>', 0], ['al rengi<i class="alt">nden</i>', 1]]),
    dMC('isimcekim', '“Bayrağımızı” kelimesindeki ekler sırasıyla hangileridir?', ['iyelik (-ımız) + belirtme hâli (-ı)', 'çoğul + iyelik', 'ilgi + yönelme', 'yapım + çekim'], ['Doğru: bayrağ-ımız-ı.', 'Çoğul eki yok.', 'İlgi ve yönelme eki yok.', 'Yapım eki yok.']),
    dSN('sanat', 'Hangi söz sanatı var?', ['Benzetme', 'Kişileştirme', 'Abartma'], [['Bayrak, al bir şafak gibi doğdu.', 0], ['Rüzgâr, bayrağı okşadı.', 1], ['Bin kere ölsem yine bu bayrak için.', 2], ['Gönder, uzun bir çınar gibi yükseldi.', 0]]),
    dKN('cikarim', bCUM('Bayrak Töreni', ['Pazartesi sabahı bütün okul bahçede toplandı.', 'İstiklal Marşı başlayınca herkes sustu.', 'Küçük Emir, bayrak göndere çekilirken elini göğsüne koydu.', 'Gözleri doldu; o an dedesinin anlattığı Çanakkale hatıraları aklına geldi.']), 'Emir’in bayrağa duyduğu saygıyı en açık gösteren cümle hangisidir? Duyguyu seç, sonra cümleye dokun.', ['Saygı ve gurur', 'Korku', 'Sıkıntı', 'Öfke'], 2, 'Elini göğsüne koyması saygı ve bağlılık gösterir.'),
    dAC('isimcekim', 'Bayrağımızla ilgili iki cümle yaz. Cümlelerinde en az bir hâl eki ve bir iyelik eki kullan; bu ekleri cümlenin sonunda parantez içinde belirt.', [[2, 'Hâl eki belirtme', ['hal eki', 'bulunma', 'yonelme', 'ayrilma', 'belirtme'], 1], [2, 'İyelik eki belirtme', ['iyelik'], 1], [1, 'Bayrakla ilgili', ['bayrak', 'hilal', 'yildiz', 'gonder', 'al '], 1]], 'Bayrağımız okulun gönderinde dalgalanıyor (iyelik: -ımız). Her sabah bayrağa saygıyla bakarız (yönelme hâli: -a).')
  ],
  yazma: { baslik: 'Özgün düşünce yazısı: Bayrak benim için…', baslikIste: true, gorev: '<p>Bayrağımızın senin için ne ifade ettiğini anlatan özgün bir <b>düşünce yazısı</b> yaz. İlk satıra başlık koy. Duygularını anlatırken en az bir <b>benzetme</b> ve bir <b>kişileştirme</b> kullan.</p>',
    plan: { okur: [['Okul panosu', 'Etkileyici'], ['Sınıf arkadaşlarım', 'İçten']], fikir: ['Bayrağın renkleri ve sembolleri', 'Bayrak için verilen mücadele', 'Bayrağı gördüğümde hissettiklerim', 'Bir hatıram', 'Bayrağa karşı sorumluluklarım', 'Sonuç'], en: 4, not: 'Düşünce yazısında kendi düşüncelerini ve duygularını içtenlikle, gerekçeleriyle anlatırsın.' },
    taslak: { min: 50, cumle: 5, kelAd: 'Söz sanatı kelimeleri', kelimeler: ['gibi', 'kadar', 'selamladı', 'fısıldadı', 'gülümsedi', 'seslenir'], kelEn: 2, baslatici: ['Bayrağımız', 'Onu her gördüğümde', 'Bir gün', 'Bu yüzden', 'Sonuç olarak'] },
    ozk: ['Başlık yazdım.', 'Bayrağın benim için anlamını anlattım.', 'Benzetme kullandım.', 'Kişileştirme kullandım.', 'Yazım ve noktalamayı kontrol ettim.'], dilAd: 'Dil: söz sanatları',
    model: 'Göklerdeki Al Renk\nBayrağımız benim için bağımsızlığın ve birliğin simgesidir. Onu her gördüğümde içimde bir gurur ve heyecan dalgası yükselir. Al rengi, vatan için canını veren şehitlerimizi hatırlatır. Rüzgârda dalgalanırken sanki bize “Birlik olun!” diye seslenir. Gökyüzünde bir kızıl şafak gibi parlar. Bu yüzden bayrağımıza her zaman saygı göstermeli ve onu korumalıyız.' }
};

DERS.t2m2 = { ik: '✍️', kart: ['fiilcekim', 'dgy'],
  giris: '“Mustafa 1881-1920 Tarihe Atılan İmza” Mustafa Kemal’in doğumundan Türkiye Büyük Millet Meclisinin açılışına uzanan yıllarını anlatıyor. Kip ve kişi eklerini, düşünceyi geliştirme yollarını öğreneceğiz.',
  strateji: [
    dSK('📅', 'Strateji: Zaman çizelgesi', 'Tarihleri sıraya diz', `<div class="kural">Biyografik ve tarihî metinlerde bir zaman çizelgesi çiz: yıl · olay · önemi.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“1881: Selanik’te doğdu. 1915: Çanakkale’de ‘Anafartalar Kahramanı’ oldu. 1919: Samsun’a çıktı. 1920: TBMM açıldı. Çizelgeye bakınca her olayın bir sonrakini nasıl hazırladığını görüyorum.”</div>`, ['dusun', 'Tarihler bir zincirin halkaları gibidir.']),
    dSR('ozet', 'Olayları tarih sırasına diz.', ['1881: Selanik’te doğdu.', '1915: Çanakkale’de Anafartalar’da düşmanı durdurdu.', '19 Mayıs 1919: Samsun’a çıktı.', '23 Nisan 1920: Türkiye Büyük Millet Meclisi açıldı.']),
    dMC('sozvar', '“Tarihe imza atmak” sözü hangi anlamda kullanılır?', ['Tarihte iz bırakan önemli bir iş yapmak', 'Bir belgeyi imzalamak', 'Tarih dersine çalışmak', 'Takvime not almak'], ['Doğru: deyim, mecaz anlam.', 'Gerçek anlam; burada mecaz var.', 'İlgisi yok.', 'İlgisi yok.'])
  ],
  alistirma: [
    dSN('fiilcekim', 'Fiilin kipini seç.', ['Görülen geçmiş', 'Öğrenilen geçmiş', 'Gelecek', 'Geniş'], [['Samsun’a çıktı.', 0], ['Selanik’te doğmuş.', 1], ['Bu millet bağımsız yaşayacak.', 2], ['Türk milleti zorluklara boyun eğmez.', 3], ['Meclis açıldı.', 0]]),
    dIS('fiilcekim', '<b>Gereklilik kipi</b> almış fiillere dokun.', 'Bağımsızlığımızı {korumalıyız}. Tarihimizi iyi {bilmeliyiz}. Atatürk 1919’da Samsun’a çıktı. Onun izinden {gitmeliyiz}.', 'koru-malı-yız, bil-meli-yiz, git-meli-yiz gereklilik bildirir.'),
    dMC('fiilcekim', '“Gelecek nesiller bu fedakârlığı unutmayacak.” cümlesindeki yüklemin kipi ve kişisi hangisidir?', ['Gelecek zaman, 3. tekil kişi', 'Geniş zaman, 1. çoğul kişi', 'Şimdiki zaman, 2. tekil kişi', 'Görülen geçmiş, 3. çoğul kişi'], ['Doğru: unut-ma-yacak (o).', 'Geniş zaman eki yok.', '-yor yok.', '-dı yok.']),
    dSN('dgy', 'Hangi düşünceyi geliştirme yolu kullanılmış?', ['Tanımlama', 'Tanık gösterme', 'Sayısal veri', 'Karşılaştırma'], [['Kurtuluş Savaşı, işgallere karşı yapılan bağımsızlık savaşıdır.', 0], ['Atatürk, “Ya istiklal ya ölüm!” demiştir.', 1], ['Sakarya Meydan Muharebesi 22 gün 22 gece sürdü.', 2], ['Düşman sayıca üstündü, oysa milletin inancı daha güçlüydü.', 3]]),
    dKN('dgy', bCUM('Tarihe Atılan İmza', ['Millî egemenlik, yönetme gücünün millete ait olmasıdır.', '23 Nisan 1920’de Ankara’da Büyük Millet Meclisi açıldı.', 'Atatürk, “Egemenlik kayıtsız şartsız milletindir.” diyordu.', 'Böylece millet, kendi geleceğine kendisi karar vermeye başladı.']), 'Hangi cümlede <b>tanık gösterme</b> yapılmıştır? Yolu seç, sonra cümleye dokun.', ['Tanık gösterme', 'Tanımlama', 'Sayısal veri', 'Örnekleme'], 2, 'Atatürk’ün sözü aktarılarak düşünce desteklenmiş.'),
    dAC('fiilcekim', 'Atatürk’ün hayatından iki olayı anlat. Bir cümlede görülen geçmiş, diğerinde öğrenilen geçmiş zaman kullan.', [[2, 'Görülen geçmiş (-dı)', ['~(dı|di|du|dü|tı|ti|tu|tü)[ .,!]'], 1], [2, 'Öğrenilen geçmiş (-mış)', ['~(mış|miş|muş|müş)[ .,!]'], 1], [1, 'Atatürk’le ilgili', ['ataturk', 'mustafa', 'samsun', 'selanik', 'meclis', 'canakkale'], 1]], 'Mustafa Kemal 1919’da Samsun’a çıktı. Çocukken matematik derslerinde çok başarılıymış.')
  ],
  yazma: { baslik: 'Zaman çizelgesi metni: Bir kahramanın yolu', baslikIste: true, gorev: '<p>Mustafa Kemal’in 1881-1920 yılları arasındaki hayatını tarih sırasıyla anlatan kısa bir <b>bilgilendirici metin</b> yaz. İlk satıra başlık koy. En az iki tarihi rakamla yaz. Bir yerde <b>tanık gösterme</b> (bir sözü aktarma) yap.</p>',
    plan: { okur: [['Atatürk Köşesi panosu', 'Bilgi dolu'], ['Alt sınıflar', 'Anlaşılır']], fikir: ['Doğumu (1881)', 'Okul yılları', 'Çanakkale (1915)', 'Samsun’a çıkış (1919)', 'TBMM’nin açılışı (1920)', 'Bir sözü'], en: 4, not: 'Bilgilendirici metinde bilgiler doğru, tarihler sıralı olmalı. Bir sözü aktarırken tırnak işareti kullan.' },
    taslak: { min: 45, cumle: 5, kelAd: 'Zaman sözcükleri', kelimeler: ['yılında', 'sonra', 'ardından', 'böylece', 'önce'], kelEn: 2, baslatici: ['Mustafa Kemal', 'Okul yıllarında', '1915’te', 'Ardından', 'Böylece'], kontrol: [['En az iki tarih yazdın', '\\d{4}', 2], ['Bir sözü tırnak içinde aktardın', '[“"][^”"]{3,}[”"]', 1]] },
    ozk: ['Başlık yazdım.', 'Olayları tarih sırasıyla yazdım.', 'Tarihleri doğru yazdım.', 'Bir sözü tırnak içinde aktardım.', 'Kip eklerini doğru kullandım.'], dilAd: 'Dil: zaman sözcükleri ve tanık gösterme',
    model: 'Bir Kahramanın Yolu\nMustafa Kemal 1881 yılında Selanik’te doğdu. Askerî okullarda okudu ve başarılı bir subay oldu. 1915’te Çanakkale’de Anafartalar’da düşmanı durdurdu. Ardından 19 Mayıs 1919’da Samsun’a çıkarak Millî Mücadele’yi başlattı. 23 Nisan 1920’de Ankara’da Büyük Millet Meclisi açıldı. Böylece onun “Egemenlik kayıtsız şartsız milletindir.” sözü hayata geçti.' }
};

DERS.t2m3 = { ik: '🏛️', kart: ['anlam', 'medya'],
  giris: '“Millî Mücadele Sergisi: Kahraman Çocuklar” bir dinleme/izleme metni. Millî Mücadele’de görev alan çocukların öykülerini dinleyecek, kelimelerin farklı anlamlarını ve medya içeriğini değerlendirmeyi öğreneceğiz.',
  strateji: [
    dSK('🎧', 'Strateji: İzlerken soru sor', 'Medya dedektifi', `<div class="kural">İzlerken sor: Kim anlatıyor? Hangi kaynaklara dayanıyor? Görüntüler gerçek belge mi, canlandırma mı? Bilgi mi veriliyor, yorum mu yapılıyor?</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Videodaki sunucu bir müze görevlisi; sergideki belgeler gösteriliyor. Kaynak güvenilir. Ama müzik ve ağır çekim görüntüler duyguyu güçlendirmek için eklenmiş; bunlar bilgi değil.”</div>`, ['dusun', 'İyi izleyici sorgulayan izleyicidir.']),
    dCK('medya', 'Bir medya içeriğinin güvenilir olup olmadığını anlamak için hangilerine bakarız?', ['Kaynağın kim olduğu', 'Tarih bilgisi', 'Başka kaynaklarla karşılaştırma', 'Beğeni sayısının çokluğu', 'Belge ve kanıt gösterilmesi'], [0, 1, 2, 4], ['Önemli.', 'Önemli.', 'Önemli.', 'Beğeni sayısı doğruluğu göstermez.', 'Önemli.']),
    dMC('sozvar', '“Çocuklar da cepheye <b>omuz verdi</b>.” cümlesinde “omuz vermek” ne anlama gelir?', ['Yardım etmek, destek olmak', 'Omuzlarını göstermek', 'Yük taşımaktan kaçmak', 'Yorulmak'], ['Doğru: mecaz anlamlı deyim.', 'Gerçek anlam değil.', 'Tam tersi.', 'İlgisi yok.'])
  ],
  alistirma: [
    dSN('anlam', 'Altı çizili kelime hangi anlamda?', ['Gerçek', 'Mecaz', 'Yan'], [['Kağnının <i class="alt">tekerleği</i> çamura gömüldü.', 0], ['Çocukların <i class="alt">yüreği</i> taş kesilmişti.', 1], ['Tepenin <i class="alt">sırtında</i> nöbet tuttular.', 2], ['Annesi onu <i class="alt">sırtında</i> taşıdı.', 0], ['Bu haber herkesi <i class="alt">yaktı</i>.', 1]]),
    dES('anlam', 'Kelimeyi eş ya da zıt anlamlısıyla eşleştir.', [['bağımsızlık (eş)', 'istiklal'], ['esaret (zıt)', 'özgürlük'], ['yurt (eş)', 'vatan'], ['zafer (zıt)', 'yenilgi']]),
    dSN('medya', 'İfade bilgi mi, yorum mu?', ['Bilgi', 'Yorum'], [['Sergide 9-15 yaş arası 12 çocuğun öyküsü anlatılıyor.', 0], ['Bu çocuklar tarihin en cesur kahramanlarıdır.', 1], ['Sergi Ankara’da açılmıştır.', 0], ['Serginin müziği çok duygusaldı.', 1]]),
    dKN('medya', bCUM('Bir Paylaşım', ['“İNANAMAYACAKSINIZ! Bu çocuk tek başına bir orduyu durdurdu!!!”', 'Paylaşımda kaynak ya da tarih belirtilmemiş.', 'Görsel, başka bir filmden alınmış bir sahneye benziyor.', 'Müze ise bu çocuğun cepheye mektup taşıdığını belgeleriyle anlatıyor.']), 'Paylaşımın güvenilir olmadığını en açık gösteren cümle hangisidir? Gerekçeyi seç, sonra cümleye dokun.', ['Kaynak ve tarih olmaması', 'Büyük harflerle yazılması', 'Çocuktan söz etmesi', 'Kısa olması'], 1, 'Kaynak ve tarih olmayan bilgi doğrulanamaz; büyük harf ve ünlemler de abartıyı gösterir.'),
    dDY('anlam', 'İfadeleri değerlendir.', [['“Ağır bir söz” sözcük grubunda “ağır” mecaz anlamdadır.', true], ['Yan anlam gerçek anlamla hiçbir ilgisi olmayan anlamdır.', false, 'Yan anlam gerçek anlamla ilgisini korur.'], ['“Masanın ayağı” sözcük grubunda “ayak” yan anlamdadır.', true]]),
    dAC('anlam', '“Ağır” kelimesini önce gerçek, sonra mecaz anlamda birer cümlede kullan.', [[3, 'İki cümlede kullanma', ['agir'], 1], [2, 'Mecaz kullanım', ['agir soz', 'agir bir soz', 'agir kayip', 'agir bir yuk', 'agir sorumluluk', 'agir bir sorumluluk', 'agir geldi', 'agir bir gorev', 'agir hasta'], 1]], 'Askerler ağır cephane sandıklarını kağnılara yükledi. Vatanı korumak onlar için ağır bir sorumluluktu.')
  ],
  yazma: { baslik: 'Sergi tanıtım yazısı', baslikIste: true, gorev: '<p>Millî Mücadele’nin kahraman çocuklarını anlatan bir sergiyi tanıtan kısa bir <b>yazı</b> yaz. İlk satıra başlık koy. Bilgi veren cümlelerle yorum yapan cümleleri dengeli kullan. En az bir kelimeyi <b>mecaz anlamda</b> kullan.</p>',
    plan: { okur: [['Okul web sitesi', 'Bilgi veren'], ['Veliler', 'Davet eden']], fikir: ['Serginin konusu', 'Nerede, ne zaman?', 'Neler sergileniyor?', 'Bir çocuğun öyküsü', 'Benim yorumum', 'Davet'], en: 4, not: 'Tanıtım yazısında bilgi (ne, nerede, ne zaman) eksiksiz olmalı; yorumlarını bilgiden ayır.' },
    taslak: { min: 55, cumle: 5, kelAd: 'Mecaz anlamlı sözler', kelimeler: ['omuz verdi', 'yüreği', 'ateş', 'ışık', 'iz bıraktı', 'can verdi', 'kalbimize'], kelEn: 1, baslatici: ['Bu sergide', 'Sergi', 'En çok etkilendiğim', 'Bence', 'Siz de'] },
    ozk: ['Başlık yazdım.', 'Sergiyle ilgili bilgileri verdim.', 'Yorumumu ayrıca belirttim.', 'Mecaz anlamlı bir söz kullandım.', 'Yazım ve noktalamayı kontrol ettim.'], dilAd: 'Dil: bilgi, yorum ve mecaz anlam',
    model: 'Küçük Eller, Büyük Zafer\nBu sergide Millî Mücadele yıllarında cepheye yardım eden çocukların öyküleri anlatılıyor. Sergi, okulumuzun kütüphanesinde bir ay boyunca açık kalacak. Mektuplar, fotoğraflar ve cephane taşıyan kağnıların modelleri sergileniyor. En çok etkilendiğim öykü, karlı dağ yollarında askerlere ekmek taşıyan on iki yaşındaki bir çocuğun öyküsüydü. Bence bu çocuklar, bağımsızlığımıza küçük elleriyle omuz verdi. Siz de bu sergiyi mutlaka ziyaret edin.' }
};

DERS.t2m4 = { ik: '🐂', kart: ['siir', 'celiski'],
  giris: '“Mustafa Kemal’in Kağnısı” Millî Mücadele’de cepheye cephane taşıyan kağnıları ve Anadolu insanının fedakârlığını anlatan bir şiir. Şiirin biçim özelliklerini ve çelişkisiz anlatımı öğreneceğiz.',
  strateji: [
    dSK('🎵', 'Strateji: Şiiri sesli oku', 'Ritim ve duygu', `<div class="kural">Şiiri önce sessiz, sonra sesli oku. Dize sonlarında kısa dur, vurgulu kelimeleri belirle. Kendine sor: “Bu şiir bana hangi duyguyu geçiriyor?”</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Şiirde karlı yollar, yorgun bir öküz, yaşlı bir kadın ve cephane sandıkları var. Sesli okuyunca kağnının gıcırtısını duyar gibi oluyorum. Ana duygu: fedakârlık ve vatan sevgisi.”</div>`, ['dusun', 'Şiir kulakla da okunur.']),
    dMC('sozvar', '“Kağnı” ne demektir?', ['Öküz ya da manda koşulan iki tekerlekli yük arabası', 'Bir tür top', 'Asker çantası', 'Köy evi'], ['Doğru.', 'Hayır.', 'Hayır.', 'Hayır.']),
    dHR('cikarim', 'kavram', '🐂 Kağnı', 'Şiirde kağnıyla ilgili kavramları haritaya yerleştir.', ['Ne taşıyor?=cephane', 'Kim sürüyor?=Anadolu kadını', 'Nereye?=cepheye', 'Hangi değer?=fedakârlık'], ['tatile', 'oyuncak'])
  ],
  alistirma: [
    dKN('siir', bCUM('Örnek bir bent (Mürek’in dizeleri)', ['Karlı yollarda gıcırdar kağnılar', 'Sandıklarda umut, yüreklerde ışık', 'Yorgun öküz durmaz, ana durmaz', 'Cepheye varmalı bu yük, bu aşk']), 'Bu bentte “durmaz” kelimesi tekrar ediyor. Bu tekrar hangi duyguyu güçlendiriyor? Seç, sonra tekrarın olduğu dizeye dokun.', ['Kararlılık ve azim', 'Korku', 'Neşe', 'Yorgunluktan vazgeçme'], 2, '“durmaz” tekrarı, ne kadar zor olursa olsun yolun sürdürüleceğini, yani kararlılığı vurgular.'),
    dES('siir', 'Kavramı eşleştir.', [['Dize', 'Şiirin her bir satırı'], ['Bent', 'Şiirin dizelerden oluşan bölümü'], ['Ana duygu', 'Şiirin okura geçirdiği temel duygu'], ['Redif', 'Dize sonlarında tekrar eden aynı ek ya da kelime']]),
    dIS('celiski', 'Çelişkiye yol açan kelimeye dokun.', 'Kağnılar {yarın} cepheye ulaştı. Ana, yükü {kesinlikle} belki teslim eder. Köyde {hiç} herkes kağnıya cephane yükledi.', '“yarın” ile “ulaştı”, “kesinlikle” ile “belki”, “hiç” ile “herkes” çelişir.'),
    dBS('celiski', 'Cümleyi çelişkisiz tamamla.', 'Kağnılar dün gece cepheye [[ulaştı|ulaşacak|ulaşır]]. Bu yükü [[mutlaka|galiba mutlaka|belki kesinlikle]] teslim etmeliyiz. Köyde [[herkes|hiç kimse|hiçbiri]] yardıma koştu.', '“dün” geçmişle, “mutlaka” kesinlikle uyumlu; “herkes koştu” tutarlı.'),
    dSN('sanat', 'Dizede hangi söz sanatı var?', ['Benzetme', 'Kişileştirme', 'Abartma'], [['Kağnı, inleyerek ağır ağır yürüdü.', 1], ['Ana, bir dağ gibi dimdik duruyordu.', 0], ['Bin yıl sürse de bu yol bitecek.', 2], ['Kar, yorgun yolcuları kucakladı.', 1]]),
    dAC('siir', 'Şiirin sana geçirdiği ana duyguyu yaz ve bu duyguyu hangi kelimelerin uyandırdığını belirt.', [[3, 'Ana duygu', ['fedakarlik', 'vatan sevgisi', 'gurur', 'huzun', 'kararlilik', 'azim', 'minnet'], 1], [2, 'Kelime ya da dize gösterme', ['kelime', 'dize', 'kagni', 'kar', 'cephane', 'yorgun', 'ana'], 1]], 'Şiir bana fedakârlık ve vatan sevgisi duygusunu geçiriyor. Özellikle “karlı yollar”, “yorgun öküz” ve “cephane” kelimeleri bu duyguyu güçlendiriyor.')
  ],
  yazma: { baslik: 'Şiir yazıyorum: Cepheye giden yol', baslikIste: true, gorev: '<p>Millî Mücadele’de cepheye yardım eden Anadolu insanını anlatan en az iki bentlik (sekiz dizelik) bir <b>şiir</b> yaz. İlk satıra başlık koy. Şiirinde bir <b>söz sanatı</b> ve bir <b>tekrar</b> kullan. Dizelerinde çelişkili kelimeler olmasın.</p>',
    plan: { okur: [['Okul dinletisi', 'Sesli okunacak'], ['Şiir antolojisi', 'Kalıcı ve özenli']], fikir: ['Yer ve mevsim', 'Kahraman kim?', 'Ne taşıyor?', 'Zorluklar', 'Duygular', 'Umut dolu son'], en: 4, not: 'Şiirde her kelime değerlidir. Kısa dizeler, güçlü imgeler ve bir tekrar şiirine ritim kazandırır.' },
    taslak: { min: 35, cumle: 2, kelAd: 'Şiir sözcükleri', kelimeler: ['kağnı', 'kar', 'yol', 'ana', 'cephe', 'umut', 'gibi'], kelEn: 3, baslatici: ['Karlı', 'Yorgun', 'Ana', 'Durmaz', 'Cepheye'] },
    ozk: ['Başlık yazdım.', 'En az iki bent yazdım.', 'Bir söz sanatı kullandım.', 'Bir tekrar kullandım.', 'Şiirimin bir ana duygusu var.'], dilAd: 'Dil: şiir dili ve söz sanatları',
    model: 'Cepheye Giden Yol\nKarlı dağlardan iner kağnılar,\nGıcırtısı bir ninni gibi yollarda.\nAna yürür, yorgun öküz yürür,\nUmut taşır sandıklar kollarda.\nDurmaz bu yol, durmaz bu yürek,\nCepheye varmalı her bir mermi.\nKar susar, rüzgâr susar, dağ susar;\nYalnızca bir millet söyler türküsünü.' }
};

/* ----------------------------- TEST SORULARI ----------------------------- */
MET7(TEMA72, 't2m1', 'Bayrağımızın Altında', '1. kitap, s. 74–84', ['isimcekim', 'sanat', 'gorsel'], [
  M('isimcekim', '“Bayrağımızı” kelimesinde hangi çekim ekleri vardır?', ['İyelik ve belirtme hâli eki', 'Çoğul ve ilgi eki', 'Yönelme ve bulunma eki', 'Yalnızca çoğul eki']),
  M('isimcekim', 'Hangi kelimede ilgi eki vardır?', ['vatanın (toprağı)', 'vatana', 'vatanda', 'vatandan']),
  M('isimcekim', 'Hangisinde bulunma hâli eki vardır?', ['Çanakkale’de', 'Çanakkale’ye', 'Çanakkale’den', 'Çanakkale’yi']),
  T('isimcekim', 'Soru eki “mi” bir çekim ekidir ve ayrı yazılır.', true),
  M('sanat', '“Bayrak, al bir şafak gibi doğdu.” cümlesinde hangi söz sanatı vardır?', ['Benzetme', 'Kişileştirme', 'Abartma', 'Konuşturma']),
  M('sanat', 'Hangi cümlede abartma vardır?', ['Gözyaşlarım sel oldu.', 'Bayrak dalgalanıyor.', 'Rüzgâr esiyor.', 'Hilal beyazdır.']),
  T('sanat', '“Rüzgâr bayrağı okşadı.” cümlesinde kişileştirme vardır.', true),
  M('gorsel', 'Bayrağımızdaki kırmızı renk genellikle neyi simgeler?', ['Şehitlerin kanını', 'Denizi', 'Toprağı', 'Geceyi']),
  Y('isimcekim', '“Okulumuzda” kelimesindeki hâl ekini yazınız.', ['-da', 'da'], 'okul-umuz-da: -da bulunma hâli ekidir.'),
  A('sanat', 'Bayrağımızı anlatan iki cümle yaz. Birinde benzetme, diğerinde kişileştirme kullan.', [[4, 'Benzetme', ['gibi', 'kadar'], 1], [4, 'Kişileştirme', ['selam', 'gulumse', 'fisild', 'agla', 'kucak', 'soyle', 'bekle', 'nobet', 'sesleni', 'okşa', 'oksa'], 1], [2, 'Bayrakla ilgili', ['bayrak', 'hilal', 'yildiz', 'al '], 1]], 'Bayrağımız gökyüzünde bir kızıl şafak gibi parlıyor. Rüzgâr, onu her sabah sevgiyle selamlıyor.')
], [['BAYRAK', 'Bir devletin sembolü olan sancak'], ['HİLAL', 'Yeni ay'], ['GÖNDER', 'Bayrak direği'], ['ŞEHİT', 'Vatan için can veren'], ['İSTİKLAL', 'Bağımsızlık'], ['SANCAK', 'Bayrak']]);

MET7(TEMA72, 't2m2', 'Mustafa 1881-1920 Tarihe Atılan İmza', '1. kitap, s. 85–94', ['fiilcekim', 'dgy', 'ozet'], [
  M('fiilcekim', '“Samsun’a çıktı.” cümlesindeki yüklem hangi kiptedir?', ['Görülen geçmiş', 'Öğrenilen geçmiş', 'Gelecek', 'Şimdiki']),
  M('fiilcekim', '“Tarihimizi bilmeliyiz.” cümlesindeki yüklem hangi kiptedir?', ['Gereklilik', 'Şart', 'İstek', 'Geniş']),
  M('fiilcekim', 'Hangi fiil öğrenilen geçmiş zaman kipindedir?', ['doğmuş', 'doğdu', 'doğacak', 'doğar']),
  T('fiilcekim', '“geldik” kelimesindeki “-k” eki 1. çoğul kişiyi gösterir.', true),
  M('dgy', '“Atatürk, ‘Ya istiklal ya ölüm!’ demiştir.” cümlesinde hangi düşünceyi geliştirme yolu kullanılmıştır?', ['Tanık gösterme', 'Tanımlama', 'Karşılaştırma', 'Örnekleme']),
  M('dgy', 'Hangi cümlede sayısal veriden yararlanılmıştır?', ['Sakarya Savaşı 22 gün 22 gece sürdü.', 'Savaş çok zordu.', 'Askerler cesurdu.', 'Millet birleşti.']),
  M('ozet', 'TBMM hangi tarihte açılmıştır?', ['23 Nisan 1920', '19 Mayıs 1919', '29 Ekim 1923', '30 Ağustos 1922']),
  M('ozet', 'Mustafa Kemal hangi yıl doğmuştur?', ['1881', '1919', '1920', '1923']),
  Y('fiilcekim', '“Çalışırsan başarırsın.” cümlesinde şart kipi almış fiili yazınız.', ['çalışırsan'], ''),
  A('fiilcekim', 'Atatürk’e duyduğun minneti anlatan iki cümle yaz. Bir cümlede gereklilik kipi, diğerinde gelecek zaman kullan.', [[4, 'Gereklilik kipi', ['~(malı|meli)'], 1], [4, 'Gelecek zaman', ['~(acak|ecek|acağ|eceğ)'], 1], [2, 'Atatürk’le ilgili', ['ataturk', 'mustafa kemal', 'onu', 'onun'], 1]], 'Atatürk’ün emanetini korumalıyız. Onun ilkelerini hiçbir zaman unutmayacağız.')
], [['İMZA', 'Kişinin adını gösteren işaret'], ['MECLİS', 'Milletvekillerinin toplandığı yer'], ['EGEMENLİK', 'Hâkimiyet'], ['SAMSUN', 'Millî Mücadele’nin başladığı şehir'], ['SELANİK', 'Atatürk’ün doğduğu şehir'], ['KİP', 'Fiilin zaman ve dilek bildiren eki']]);

MET7(TEMA72, 't2m3', 'Millî Mücadele Sergisi: Kahraman Çocuklar (dinleme/izleme)', '1. kitap, s. 95–101', ['anlam', 'medya', 'cikarim'], [
  M('anlam', 'Hangi cümlede “sıcak” kelimesi mecaz anlamda kullanılmıştır?', ['Bizi sıcak bir gülümsemeyle karşıladı.', 'Çorba çok sıcaktı.', 'Yazın hava sıcak olur.', 'Sıcak suyla yıkandı.']),
  M('anlam', 'Hangi cümlede “ağız” kelimesi yan anlamda kullanılmıştır?', ['Mağaranın ağzı karla kapanmıştı.', 'Ağzını açıp konuşmadı.', 'Yemeği ağzına götürdü.', 'Ağzı kurumuştu.']),
  M('anlam', '“İstiklal” kelimesinin eş anlamlısı hangisidir?', ['bağımsızlık', 'esaret', 'zafer', 'barış']),
  M('medya', 'Hangisi bir bilgidir?', ['Sergi 1 Ekim’de açıldı.', 'Sergi çok etkileyiciydi.', 'Bence en güzel bölüm mektuplardı.', 'Müziği muhteşemdi.']),
  M('medya', 'Bir paylaşımın güvenilirliğini sorgulamak için hangisi yapılmalıdır?', ['Kaynağı ve tarihi kontrol etmek', 'Beğeni sayısına bakmak', 'Hemen paylaşmak', 'Yalnızca başlığı okumak']),
  T('medya', 'Kaynağı belli olmayan bilgiler doğrulanmadan paylaşılmamalıdır.', true),
  T('anlam', 'Yan anlam, gerçek anlamla ilgisini korur.', true),
  M('cikarim', 'Millî Mücadele’de çocukların yaptığı yardımlar hangi değeri gösterir?', ['Vatan sevgisi ve fedakârlık', 'Bencillik', 'Kıskançlık', 'Tembellik']),
  Y('anlam', '“Esaret” kelimesinin zıt anlamlısını yazınız.', ['özgürlük', 'hürriyet', 'bağımsızlık'], ''),
  A('medya', 'İnternette gördüğün bir haberin doğru olup olmadığını nasıl anlarsın? İki yol yaz.', [[5, 'Kaynak kontrolü', ['kaynak', 'kim yazmis', 'resmi', 'kurum', 'site'], 1], [5, 'Başka yol', ['tarih', 'karsilastir', 'baska kaynak', 'kanit', 'belge', 'arastir'], 1]], 'Önce haberin kaynağına bakarım; resmî bir kurum mu, tanınmış bir gazete mi? Sonra aynı bilgiyi başka güvenilir kaynaklarla karşılaştırırım.')
], [['SERGİ', 'Eserlerin gösterildiği yer'], ['MÜZE', 'Tarihî eserlerin korunduğu yer'], ['CEPHE', 'Savaş alanı'], ['MEDYA', 'İletişim araçları'], ['KAYNAK', 'Bilginin alındığı yer'], ['KAHRAMAN', 'Yiğit kişi']]);

MET7(TEMA72, 't2m4', 'Mustafa Kemal’in Kağnısı', '1. kitap, s. 102–111', ['siir', 'celiski', 'sanat'], [
  M('siir', 'Şiirin her bir satırına ne ad verilir?', ['Dize', 'Bent', 'Uyak', 'Redif']),
  M('siir', 'Dize sonlarında tekrar eden aynı görevli ek ya da kelimeye ne denir?', ['Redif', 'Uyak', 'Dörtlük', 'Başlık']),
  T('siir', 'Bir şiirin okura geçirdiği temel duyguya ana duygu denir.', true),
  M('celiski', 'Hangi cümlede anlamca çelişen kelimeler vardır?', ['Kağnılar yarın cepheye ulaştı.', 'Kağnılar dün cepheye ulaştı.', 'Kağnılar yarın cepheye ulaşacak.', 'Kağnılar her gün yola çıkar.']),
  M('celiski', '“Kesinlikle galiba kazanacağız.” cümlesinin bozukluk sebebi nedir?', ['Kesinlik ve tahmin bildiren kelimelerin bir arada kullanılması', 'Yüklem eksikliği', 'Noktalama yanlışı', 'Yazım yanlışı']),
  Y('celiski', 'Çelişkiyi gidererek yazınız: “Köyde hiç kimse kalmadı, herkes yardım etti.”', ['Köyde herkes yardım etti.', 'Köyde hiç kimse kalmadı.'], ''),
  M('sanat', '“Kağnı inleyerek yürüdü.” cümlesinde hangi söz sanatı vardır?', ['Kişileştirme', 'Benzetme', 'Abartma', 'Konuşturma']),
  M('sozvar', '“Kağnı” hangi hayvanlarla çekilir?', ['Öküz ya da manda', 'Kedi', 'Kuş', 'Balık']),
  M('anafikir', '“Mustafa Kemal’in Kağnısı” şiirinin işlediği değer hangisidir?', ['Fedakârlık', 'Kıskançlık', 'Bencillik', 'Savurganlık']),
  A('siir', 'Millî Mücadele’yi anlatan dört dizelik bir bent yaz. En az bir benzetme kullan.', [[5, 'Benzetme', ['gibi', 'kadar'], 1], [3, 'Konuyla ilgili', ['kagni', 'cephe', 'asker', 'vatan', 'bayrak', 'ana', 'kar'], 1], [2, 'Dizelere ayırma', ['^\\n[\\s\\S]*\\n[\\s\\S]*\\n'], 1]], 'Karlı yollarda bir kağnı yürür,\nAna bir dağ gibi dimdik durur.\nSandıklarda umut, gözlerde ışık,\nBu millet yenilmez, bu millet durur.')
], [['KAĞNI', 'İki tekerlekli yük arabası'], ['CEPHANE', 'Savaşta kullanılan mermi ve top'], ['ÖKÜZ', 'Kağnıyı çeken hayvan'], ['DİZE', 'Şiir satırı'], ['BENT', 'Şiir bölümü'], ['FEDAKÂR', 'Başkası için kendinden veren']]);
/* =====================================================================
   7. SINIF – 3. TEMA: İLETİŞİM VE SOSYAL İLİŞKİLER (1. kitap, s. 122–173)
   Program: pekiştirmelerin yazımı · ünlem işaretinin yay ayraç içinde kullanımı
   kısa çizgi (aralık) · eğik çizgi (adres, tarih, ek biçimleri)
   zaman yapıları: gerçekleşme anı, öncesi, sonrası, süreklilik
   iletişim ve nezaket kalıp sözleri · özetleme · karşılaştırma · ikna
   ===================================================================== */
var TEMA73 = { no: 3, ad: 'İletişim ve Sosyal İlişkiler' };
Object.assign(KONULAR, {
  pekistirme: { a: 'Pekiştirmelerin yazımı', g: 'Yazım', kz: 'T.Y.7.21 Pekiştirmelerin yazım kurallarını uygular.', on: 'Pekiştirmeler bitişik yazılır: masmavi, yemyeşil, kapkara, sapasağlam, çırılçıplak, büsbütün, darmadağın, çarçabuk.' },
  zaman: { a: 'Zaman bildiren yapılar (şimdi ve öncesi)', g: 'Dil bilgisi', kz: 'DYS.7 Gerçekleşme anını ve öncesini gösteren yapıları ayırt eder.', on: 'Gerçekleşme anı: -(I)yor, -mAktA (okuyor, okumakta). Öncesi: -DI, -mIş, -(I)yordu, -(I)yormuş (okudu, okumuş, okuyordu).' },
  zaman2: { a: 'Zaman bildiren yapılar (sonrası ve süreklilik)', g: 'Dil bilgisi', kz: 'DYS.7 Gerçekleşme anından sonrasını ve sürekliliği gösteren yapıları ayırt eder.', on: 'Sonrası: -AcAk (okuyacak), bazen -(I)yor ve -r (Yarın gidiyoruz. Akşam ararım.). Süreklilik: -r, -Ar, -mAz (Dünya döner. Su akar. Yalan söylemez.).' },
  unlemayrac: { a: 'Yay ayraç içinde ünlem (!)', g: 'Noktalama', kz: 'T.Y.7.21 Alay, kinaye ve küçümseme bildiren sözden sonra yay ayraç içinde ünlem kullanır.', on: 'Bir sözün alay, kinaye ya da küçümseme yoluyla söylendiğini göstermek için o sözden sonra (!) konur: Bu “komik” (!) paylaşım herkesi üzdü.' },
  kisaegik: { a: 'Kısa çizgi ve eğik çizgi', g: 'Noktalama', kz: 'T.Y.7.21 Kısa çizgiyi aralık anlamında, eğik çizgiyi adres, tarih ve ek biçimlerinde kullanır.', on: 'Kısa çizgi “arası, ile, -den -e kadar” anlamı verir: 2024-2025 öğretim yılı, Ankara-İstanbul yolu. Eğik çizgi adreste (Lale Sokak No: 5/3), tarihte (27/11/2026) ve ek biçimlerinde (-da/-de) kullanılır.' },
  nezaket: { a: 'İletişim ve nezaket ifadeleri', g: 'Söz varlığı', kz: 'T.K.7 İletişim ve nezaket ile ilgili kalıp sözleri yerinde kullanır.', on: 'Lütfen, rica ederim, teşekkür ederim, kusura bakmayın, özür dilerim, kolay gelsin, afiyet olsun… Ben dili (“Ben üzüldüm, çünkü…”) suçlamadan duygu anlatır.' },
  ozet: { a: 'Özetleme', g: 'Okuma', kz: 'T.O.7 Okuduğu metni özetler.', on: 'Önemli bilgileri seç, ayrıntıları ele, kendi cümlelerinle ve metindeki sırayla yaz. Özet asıl metnin yaklaşık üçte biri kadar olmalıdır.' },
  karsilastirma: { a: 'Karşılaştırma', g: 'Okuma', kz: 'T.O.7 Metinler arasında ve metin içinde karşılaştırma yapar.', on: 'İki şeyi aynı ölçütlerle ele al: benzerlik (gibi, de… de, ikisi de), farklılık (oysa, ise, -den daha, aksine).' }
});

/* ----------------------------- KONU KARTLARI ----------------------------- */
KONU_DERS.zaman = { a: 'Zaman bildiren yapılar (şimdi ve öncesi)', ik: '⏳', kartlar: [
  dKart('Olay şimdi mi oluyor, önce mi oldu?', ['dusun', 'Fiile gelen ekler bize olayın zamanını söyler.'],
    `<table class="tbl5"><tr><th>Zaman</th><th>Yapı</th><th>Örnek</th></tr>
      <tr><td rowspan="2">Gerçekleşme anı</td><td>-(I)yor</td><td>Eskici dükkânında saat <i class="m">tamir ediyor</i>.</td></tr>
      <tr><td>-mAktA</td><td>Çocuk eskiciyi <i class="m">izlemekte</i>.</td></tr>
      <tr><td rowspan="4">Öncesi</td><td>-DI</td><td>Kırık oyuncağı <i class="k">getirdi</i>.</td></tr>
      <tr><td>-mIş</td><td>Eskici çok eskiden bu sokağa <i class="k">gelmiş</i>.</td></tr>
      <tr><td>-(I)yordu</td><td>O sırada yağmur <i class="k">yağıyordu</i>.</td></tr>
      <tr><td>-(I)yormuş</td><td>Meğer eskici her şeyi <i class="k">biliyormuş</i>.</td></tr></table>`,
    dSN('zaman', 'Yüklem gerçekleşme anını mı, öncesini mi gösteriyor?', ['Gerçekleşme anı', 'Öncesi'], [['Eskici şemsiyeyi onarıyor.', 0], ['Dün dükkâna uğradık.', 1], ['Çocuk sessizce beklemekte.', 0], ['Eskici o sokakta yıllarca yaşamış.', 1], ['O gün kar yağıyordu.', 1]]))
] };
KONU_DERS.zaman2 = { a: 'Zaman bildiren yapılar (sonrası ve süreklilik)', ik: '🔜', kartlar: [
  dKart('Sonra olacak, hep olan', ['mutlu', '“Yarın gideceğim.” ile “Su yokuş aşağı akar.” arasındaki farkı düşün.'],
    `<table class="tbl5"><tr><th>Zaman</th><th>Yapı</th><th>Örnek</th></tr>
      <tr><td rowspan="3">Gerçekleşme anından sonrası</td><td>-AcAk</td><td>Ona “hayır” <i class="m">diyeceğim</i>.</td></tr>
      <tr><td>-(I)yor</td><td>Yarın sınava <i class="m">giriyoruz</i>.</td></tr>
      <tr><td>-r, -Ar</td><td>Akşam seni <i class="m">ararım</i>.</td></tr>
      <tr><td>Süreklilik</td><td>-r, -Ar, -mAz</td><td>Gerçek dost seni <i class="k">anlar</i>. Dürüst insan yalan <i class="k">söylemez</i>.</td></tr></table>
     <div class="dikkat">Aynı ek farklı zamanları gösterebilir; zamanı cümledeki “yarın, her zaman, şimdi” gibi sözcüklerden de anlarız.</div>`,
    dSN('zaman2', 'Yüklem sonrasını mı, sürekliliği mi gösteriyor?', ['Sonrası', 'Süreklilik'], [['Hafta sonu kitabı bitireceğim.', 0], ['Güneş doğudan doğar.', 1], ['Yarın sabah yola çıkıyoruz.', 0], ['İyi dost kötü günde belli olur.', 1], ['Dürüst insan söz verdiğini unutmaz.', 1]]))
] };
KONU_DERS.pekistirme = { a: 'Pekiştirmelerin yazımı', ik: '💥', kartlar: [
  dKart('Bitişik yazılan güç', ['mutlu', 'Mavi değil masmavi, yeşil değil yemyeşil!'],
    `<div class="kural">Pekiştirme, bir sıfatın ya da zarfın anlamını güçlendirmek için başına ek hece getirilerek yapılır. <b>Bitişik yazılır.</b></div>
     <div class="harfler"><span>masmavi</span><span>yemyeşil</span><span>kapkara</span><span>tertemiz</span><span>sapasağlam</span><span>büsbütün</span><span>darmadağın</span><span>çarçabuk</span></div>
     <div class="dikkat">İkileme (yavaş yavaş) ayrı, pekiştirme (yapayalnız) bitişik yazılır.</div>`,
    dSN('pekistirme', 'Yazım doğru mu?', ['Doğru', 'Yanlış'], [['yemyeşil', 0], ['sap sağlam', 1, 'Bitişik: sapasağlam.'], ['kapkara', 0], ['dar ma dağın', 1, 'Bitişik: darmadağın.'], ['yapayalnız', 0], ['tert temiz', 1, 'Bitişik: tertemiz.']]))
] };
KONU_DERS.kisaegik = { a: 'Kısa çizgi ve eğik çizgi', ik: '／', kartlar: [
  dKart('İki çizgi, farklı görevler', ['dusun', 'Biri “arası” der, öbürü adresleri ve tarihleri düzenler.'],
    `<table class="tbl5"><tr><th>İşaret</th><th>Görev</th><th>Örnek</th></tr>
      <tr><td>Kısa çizgi (-)</td><td>“arası, ile, -den -e kadar” anlamı</td><td>2026<i class="k">-</i>2027 öğretim yılı · Ankara<i class="k">-</i>İzmir yolu · 9.00<i class="k">-</i>10.00 arası</td></tr>
      <tr><td rowspan="3">Eğik çizgi (/)</td><td>Adreste apartman ve daire numarası</td><td>Gül Sokak No: 12<i class="k">/</i>4 Çekmeköy<i class="k">/</i>İstanbul</td></tr>
      <tr><td>Tarihte gün, ay, yıl</td><td>27<i class="k">/</i>11<i class="k">/</i>2026</td></tr>
      <tr><td>Ek biçimleri</td><td>-da<i class="k">/</i>-de, -lar<i class="k">/</i>-ler</td></tr></table>`,
    dBS('kisaegik', 'Doğru işareti seç.', 'Toplantı 14.00[[-|/|;]]15.00 arasında. Adres: Lale Sokak No: 7[[/|-|;]]2 Çekmeköy[[/|-|,]]İstanbul. Tarih: 05[[/|-|;]]12[[/|-|;]]2026', 'Aralıkta kısa çizgi; adreste ve tarihte eğik çizgi kullanılır.'))
] };
KONU_DERS.unlemayrac = { a: 'Yay ayraç içinde ünlem (!)', ik: '(!)', kartlar: [
  dKart('Gerçekten mi? (!)', ['sasir', 'Bazen bir söz tam tersini kastederek söylenir. Bunu (!) ile gösteririz.'],
    `<div class="kural">Alay, kinaye ya da küçümseme yoluyla söylenen bir sözden sonra <b>yay ayraç içinde ünlem (!)</b> konur. Okur, sözün gerçek anlamda kullanılmadığını anlar.</div>
     <div class="ornek"><b>Örnek</b>Arkadaşının fotoğrafıyla dalga geçen bu “komik” <i class="k">(!)</i> video kimseyi güldürmedi.<br>Çok “cesur” <i class="k">(!)</i> kullanıcı, sahte hesabın arkasına saklanmıştı.</div>
     <div class="dikkat">Bu kullanım yazara bir tutum ekler. Gerçek bir duyguyu bildirirken (Yaşasın!) ayraç kullanılmaz.</div>`,
    dMC('unlemayrac', 'Hangi cümlede (!) doğru kullanılmıştır?', ['Başkasını küçümseyen bu “şaka” (!) herkesi üzdü.', 'Yaşasın (!) kazandık.', 'Dikkat (!) yol kaygan.', 'Merhaba (!) nasılsın?'], ['Doğru: “şaka” sözü alayla kullanılmış.', 'Gerçek sevinçte yalnız ünlem konur: Yaşasın!', 'Uyarıda yalnız ünlem konur: Dikkat!', 'Selamlaşmada ayraç gerekmez.']))
] };
KONU_DERS.nezaket = { a: 'Nezaketli iletişim', ik: '🤝', kartlar: [
  dKart('Kırmadan söylemek', ['mutlu', 'Ne söylediğin kadar nasıl söylediğin de önemlidir.'],
    `<div class="kural"><b>Nezaket kalıp sözleri:</b> lütfen, rica ederim, teşekkür ederim, kusura bakmayın, özür dilerim, kolay gelsin, geçmiş olsun, ellerinize sağlık.</div>
     <table class="tbl5"><tr><th>Sen dili (suçlayıcı)</th><th>Ben dili (yapıcı)</th></tr><tr><td>Sen hep sözümü kesiyorsun!</td><td>Sözüm kesilince üzülüyorum; bitirmeme izin verir misin?</td></tr><tr><td>Sen bencilsin!</td><td>Bu konuda benim de fikrimin sorulmasını isterim.</td></tr></table>
     <div class="ipucu5">Bir isteği reddederken de kibar olabilirsin: “Teşekkür ederim ama bu kez katılamayacağım.”</div>`,
    dSN('nezaket', 'İfade ben dili mi, sen dili mi?', ['Ben dili', 'Sen dili'], [['Mesajıma cevap verilmeyince endişeleniyorum.', 0], ['Sen hiç kimseyi dinlemiyorsun!', 1], ['Bu şaka beni kırdı, lütfen tekrarlama.', 0], ['Senin yüzünden her şey bozuldu!', 1]]))
] };
KONU_DERS.ozet = { a: 'Özetleme', ik: '🧾', kartlar: [
  dKart('Az söz, tam anlam', ['dusun', 'Özet, metnin küçük ama eksiksiz bir fotoğrafıdır.'],
    `<div class="kural">Özetleme adımları: 1. Metni oku, konusunu belirle. 2. Her paragrafın ana fikrini bir cümleyle yaz. 3. Örnekleri, tekrarları ve ayrıntıları çıkar. 4. Kendi cümlelerinle, metindeki sıraya uyarak birleştir.</div>
     <div class="dikkat">Özete kendi yorumunu ekleme ve metinde olmayan bilgi yazma.</div>`,
    dCK('ozet', 'Bir öğüt metninin özetinde hangileri yer <b>almamalıdır</b>?', ['Okurun kendi yorumu', 'Metinde verilen ana öğütler', 'Tekrar edilen örnekler', 'Metnin konusu', 'Metinde geçmeyen yeni bilgiler'], [0, 2, 4], ['Özete yorum eklenmez.', 'Ana öğütler yer almalı.', 'Tekrarlar çıkarılır.', 'Konu yer almalı.', 'Metinde olmayan bilgi eklenmez.']))
] };
KONU_DERS.karsilastirma = { a: 'Karşılaştırma', ik: '⚖️', kartlar: [
  dKart('Benzer ve farklı', ['dusun', 'İki şeyi karşılaştırırken aynı terazide tartarız.'],
    `<table class="tbl5"><tr><th>Benzerlik</th><th>Farklılık</th></tr><tr><td>gibi, kadar, de… de, ikisi de, benzer şekilde</td><td>oysa, ise, -den daha, aksine, farklı olarak</td></tr></table>
     <div class="ornek"><b>Örnek</b>Yüz yüze iletişim <i class="m">de</i> dijital iletişim <i class="m">de</i> bilgi paylaşmamızı sağlar. Yüz yüze konuşmada ses tonunu ve beden dilini görürüz; <i class="k">oysa</i> mesajlarda bunlar kaybolur.</div>`,
    dSN('karsilastirma', 'Özellik hangisine aittir?', ['Yüz yüze iletişim', 'Dijital mesajlaşma', 'İkisi de'], [['Beden dili görülür.', 0], ['Uzaktaki biriyle anında iletişim kurulur.', 1], ['Nezaket kurallarına uyulmalıdır.', 2], ['Emojilerle duygu gösterilir.', 1], ['Yanlış anlaşılma olabilir.', 2]]))
] };

/* ----------------------------- METİNLER ----------------------------- */
DERS.t3m1 = { ik: '🛠️', kart: ['zaman', 'pekistirme'],
  giris: '“Eskici” eski eşyaları onaran bir ustayla bir çocuk arasında kurulan sıcak bir ilişkiyi anlatıyor. Zaman bildiren yapıları ve pekiştirmelerin yazımını öğreneceğiz.',
  strateji: [
    dSK('🗺️', 'Strateji: Hikâye haritası', 'Kişiler arası ilişkiyi bul', `<div class="kural">Hikâye haritasına bir kutu daha ekle: <b>İlişki</b>. Kişiler birbirine nasıl davranıyor? İlişki nasıl değişiyor?</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Başta çocuk eskiciden çekiniyor; eskici de az konuşan, sert görünüşlü biri. Ama eskici kırık oyuncağı sabırla onarınca aralarında bir dostluk başlıyor. İlişki: çekingenlik → güven.”</div>`, ['dusun', 'İletişim, ilişkileri değiştirir.']),
    dHR('unsur', 'hikaye', '', 'Hikâye haritasını tamamla.', ['Kişiler|👤=Eskici ve bir çocuk', 'Yer|📍=Bir mahalle ve küçük bir dükkân', 'Sorun|⚡=Çocuğun değerli eşyası kırılır', 'İlişki|🤝=Çekingenlik güvene dönüşür', 'Çözüm|✅=Eşya onarılır, dostluk başlar'], ['Büyük bir fabrika', 'Kavga eder']),
    dMC('sozvar', '“Eskici” kimdir?', ['Eski eşyaları onaran ya da alıp satan kişi', 'Eskiden yaşamış kişi', 'Yaşlı öğretmen', 'Antika koleksiyoncusu'], ['Doğru.', 'Hayır.', 'Hayır.', 'Yakın ama tam karşılığı değil.'])
  ],
  alistirma: [
    dKN('cikarim', bCUM('Dükkânda', ['Çocuk, kırık müzik kutusunu titreyen elleriyle uzattı.', 'Eskici gözlüğünü taktı, kutuyu uzun uzun inceledi.', 'Sonra hiçbir şey söylemeden çalışmaya başladı.', 'Ertesi gün kutudan yeniden o tanıdık melodi yükseliyordu.']), 'Çocuğun müzik kutusuna verdiği önemi gösteren ipucu hangi cümlededir? Seç, sonra cümleye dokun.', ['Çocuk için müzik kutusu çok değerlidir.', 'Çocuk müzik kutusundan sıkılmıştır.', 'Çocuk eskiciye kızgındır.', 'Müzik kutusu yenidir.'], 0, '“titreyen elleriyle” ifadesi kutunun onun için ne kadar önemli olduğunu ve heyecanını gösterir.'),
    dSN('zaman', 'Altı çizili yapı hangi zamanı gösteriyor?', ['Gerçekleşme anı', 'Öncesi'], [['Eskici çekici <i class="alt">sallıyor</i>.', 0], ['Çocuk kutuyu <i class="alt">getirmiş</i>.', 1], ['O sırada sokakta kar <i class="alt">yağıyordu</i>.', 1], ['Usta dikkatle <i class="alt">çalışmakta</i>.', 0], ['Dün akşam dükkân <i class="alt">kapandı</i>.', 1]]),
    dIS('pekistirme', '<b>Pekiştirmelere</b> dokun.', 'Dükkân {darmadağın} görünüyordu ama eskici her şeyin yerini biliyordu. Müzik kutusu {tertemiz} oldu. Çocuğun gözleri {masmavi} bir sevinçle parladı.', 'darmadağın, tertemiz, masmavi pekiştirmedir ve bitişik yazılır.'),
    dBS('pekistirme', 'Doğru yazımı seç.', 'Eskici kutuyu [[sapasağlam|sap sağlam|sapa sağlam]] hâle getirdi. Dükkânın camları [[tertemiz|tert temiz|ter temiz]] parlıyordu. Çocuk eve [[çarçabuk|çar çabuk|çarça buk]] koştu.', 'Pekiştirmeler bitişik yazılır.'),
    dDY('zaman', 'İfadeleri değerlendir.', [['“-mAktA” eki gerçekleşme anını gösterebilir.', true], ['“gelmiş” kelimesi gerçekleşme anından sonrasını gösterir.', false, '“-mış” öncesini (geçmişi) gösterir.'], ['“-(I)yordu” geçmişte süren bir olayı anlatır.', true]]),
    dAC('zaman', 'Eskici dükkânını önce şu an oradaymışsın gibi, sonra geçmişte görmüşsün gibi birer cümleyle anlat.', [[2, 'Gerçekleşme anı (-yor/-makta)', ['~(ıyor|iyor|uyor|üyor|yor|makta|mekte)'], 1], [2, 'Öncesi (-dı/-mış/-yordu)', ['~(dı|di|du|dü|tı|ti|tu|tü|mış|miş|muş|müş|yordu)[ .,]'], 1], [1, 'Dükkânla ilgili', ['dukkan', 'eskici', 'usta', 'tamir', 'onar', 'raf'], 1]], 'Eskici şu anda eski bir radyoyu onarıyor. Geçen hafta dükkânın rafları eski saatlerle doluydu.')
  ],
  yazma: { baslik: 'Betimleme: Bir ustanın dükkânı', baslikIste: true, gorev: '<p>Bir ustanın (eskici, terzi, ayakkabıcı, saatçi…) dükkânını betimleyen bir <b>paragraf</b> yaz. İlk satıra başlık koy. Gördüklerini, duyduklarını ve kokladıklarını anlat. En az iki <b>pekiştirme</b> kullan ve bir cümlede gerçekleşme anını (-yor, -makta) göster.</p>',
    plan: { okur: [['Okul dergisi', 'Canlı ve ayrıntılı'], ['Sınıf arkadaşlarım', 'İlgi çekici']], fikir: ['Dükkânın yeri', 'İlk izlenimim', 'Raflarda neler var?', 'Sesler', 'Kokular', 'Ustanın kendisi'], en: 4, not: 'Betimleme yaparken okurun o yeri gözünde canlandırmasını sağla: renkler, sesler, kokular.' },
    taslak: { min: 50, cumle: 5, kelAd: 'Pekiştirmeler', kelimeler: ['tertemiz', 'darmadağın', 'kapkaranlık', 'masmavi', 'sapasağlam', 'yemyeşil', 'kıpkırmızı', 'bembeyaz', 'upuzun', 'yepyeni'], kelEn: 2, baslatici: ['Mahallemizin köşesinde', 'İçeri girince', 'Raflarda', 'Kulağıma', 'Usta'] },
    ozk: ['Başlık yazdım.', 'Görme, duyma ve koklama duyularını kullandım.', 'Pekiştirmeleri bitişik yazdım.', 'Gerçekleşme anını gösteren bir yapı kullandım.', 'Yazım ve noktalamayı kontrol ettim.'], dilAd: 'Dil: pekiştirme ve zaman yapıları',
    model: 'Saatçi Dede\nMahallemizin köşesinde küçücük bir saatçi dükkânı var. İçeri girince burnuma eski tahta ve makine yağı kokusu geliyor. Raflarda yüzlerce saat tıkırdıyor; hepsi farklı bir şarkı söylüyor gibi. Vitrin tertemiz, ama tezgâhın üstü darmadağın. Saatçi dede şu anda kapkara bir cep saatini dikkatle onarıyor. Onu izlerken zamanın bile bu dükkânda yavaşladığını hissediyorum.' }
};

DERS.t3m2 = { ik: '🙅', kart: ['zaman2', 'kisaegik'],
  giris: '“Ya Hayır Söyle” istemediğimiz bir şeye kırmadan ama net biçimde “hayır” demenin önemini anlatıyor. Gelecek ve süreklilik bildiren yapıları, kısa çizgiyi ve eğik çizgiyi öğreneceğiz.',
  strateji: [
    dSK('⚖️', 'Strateji: Farklı görüşleri değerlendir', 'Eleştirel okuma', `<div class="kural">Okurken sor: Yazar ne öneriyor? Gerekçesi ne? Ben de aynı fikirde miyim? Farklı bir bakış açısı olabilir mi?</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Yazar, ‘hayır’ diyememenin bizi yorduğunu söylüyor. Katılıyorum; ama bazen arkadaşımıza yardım etmek için ‘evet’ demek de doğru olabilir. Önemli olan neye, neden evet ya da hayır dediğimizi bilmek.”</div>`, ['dusun', 'Eleştirel okur, metinle konuşur.']),
    dSN('nezaket', 'Reddetme cümlesi kibar mı, kırıcı mı?', ['Kibar ve net', 'Kırıcı'], [['Teşekkür ederim ama bu akşam katılamayacağım.', 0], ['Saçma bir fikir, gelmem!', 1], ['Beni düşündüğün için sağ ol; bu konuda “hayır” demek zorundayım.', 0], ['Sana ne!', 1]]),
    dMC('anafikir', 'Bu metnin ana düşüncesine en yakın cümle hangisidir?', ['Gerektiğinde kibarca “hayır” diyebilmek sağlıklı iletişimin bir parçasıdır.', 'Her isteğe “evet” denmelidir.', 'Arkadaşlarımızla hiç konuşmamalıyız.', '“Hayır” demek kabalıktır.'], ['Doğru.', 'Tam tersi.', 'İlgisi yok.', 'Kibar bir “hayır” kabalık değildir.'])
  ],
  alistirma: [
    dSN('zaman2', 'Yüklem sonrasını mı, sürekliliği mi gösteriyor?', ['Sonrası', 'Süreklilik'], [['Yarın ona fikrimi söyleyeceğim.', 0], ['Gerçek dost seni yargılamaz.', 1], ['Akşam seni ararım.', 0], ['Saygı, saygıyı doğurur.', 1], ['Hafta sonu kampa gidiyoruz.', 0]]),
    dIS('zaman2', '<b>Sürekliliği</b> gösteren yüklemlere dokun.', 'İyi bir arkadaş sınırlarına saygı {gösterir}. Yarın ona kararımı açıklayacağım. Kibar bir “hayır” kimseyi {kırmaz}. Dürüstlük her zaman {kazanır}.', 'gösterir, kırmaz, kazanır her zaman geçerli olan durumları anlatır.'),
    dBS('kisaegik', 'Doğru işareti seç.', 'Proje teslimi 1[[-|/|;]]5 Aralık arasında. Adres: Menekşe Sokak No: 3[[/|-|:]]8. Bu kural -da[[/|-|;]]-de ekleri için de geçerlidir.', 'Aralık bildiren yerde kısa çizgi; daire numarasında ve ek biçimlerinde eğik çizgi kullanılır.'),
    dSN('kisaegik', 'Hangi işaret kullanılmalı?', ['Kısa çizgi (-)', 'Eğik çizgi (/)'], [['2026 ? 2027 öğretim yılı', 0], ['27 ? 11 ? 2026', 1], ['Ankara ? İzmir otobüsü', 0], ['No: 12 ? 4', 1], ['-lar ? -ler', 1]]),
    dKN('nezaket', bCUM('Zor Bir Karar', ['Elif’in arkadaşları onun ödevini kopyalamak istedi.', 'Elif bir an duraksadı; arkadaşlarını kırmak istemiyordu.', 'Sonra gülümseyerek, “Ödevi birlikte yapabiliriz ama kopyalamanızı istemem.” dedi.', 'Arkadaşları önce şaşırdı, sonra onun önerisini kabul etti.']), 'Elif’in hem kibar hem de net olduğunu gösteren cümle hangisidir? Davranışı seç, sonra cümleye dokun.', ['Bir öneri sunarak reddetmesi', 'Bağırarak reddetmesi', 'Hiç cevap vermemesi', 'Ödevi vermesi'], 2, 'Elif hem “hayır” diyor hem de birlikte çalışmayı önererek kırıcı olmuyor.'),
    dAC('nezaket', 'Bir arkadaşın senden istemediğin bir şey istedi. Ona kibar ama net bir “hayır” cevabı yaz. Bir nezaket sözü ve ben dili kullan.', [[2, 'Nezaket sözü', ['tesekkur', 'kusura bakma', 'rica', 'lutfen', 'sag ol', 'anlayisin'], 1], [2, 'Net ret', ['hayir', 'istemiyorum', 'yapamam', 'katilamam', 'kabul edemem', 'zorundayim'], 1], [1, 'Ben dili', ['ben ', 'benim', 'hissediyorum', 'istemem', 'isterim', 'uzulurum'], 1]], 'Teşekkür ederim ama bu konuda sana “hayır” demek zorundayım. Ben kurallara uymayınca kendimi rahatsız hissediyorum; istersen başka bir şey birlikte yapalım.')
  ],
  yazma: { baslik: 'İkna edici paragraf: “Hayır” demeyi öğrenmek', baslikIste: true, gorev: '<p>Yaşıtlarına gerektiğinde kibarca “hayır” demenin önemini anlatan bir <b>paragraf</b> yaz. İlk satıra başlık koy. Görüşünü gerekçe ve örnekle destekle. Bir cümlede <b>süreklilik</b> (-r, -ar, -maz), bir cümlede <b>gelecek</b> (-acak, -ecek) bildiren yapı kullan.</p>',
    plan: { okur: [['Yaşıtlarım', 'Samimi ve ikna edici'], ['Rehberlik panosu', 'Yol gösteren']], fikir: ['Görüşüm', '“Hayır” diyememenin sonuçları', 'Kibar ret yolları', 'Bir örnek', 'Ben dili', 'Sonuç ve öneri'], en: 4, not: 'İkna edici yazıda görüşünü açıkça söyle, gerekçeyle destekle, örnekle somutlaştır.' },
    taslak: { min: 55, cumle: 5, kelAd: 'İkna ifadeleri', kelimeler: ['bence', 'çünkü', 'örneğin', 'bu yüzden', 'unutmayalım'], kelEn: 2, baslatici: ['Bence', 'Çünkü', 'Örneğin', 'Kibar bir “hayır”', 'Bundan sonra'] },
    ozk: ['Başlık yazdım.', 'Görüşümü açıkça yazdım.', 'Gerekçe ve örnek verdim.', 'Süreklilik ve gelecek bildiren yapılar kullandım.', 'Yazım ve noktalamayı kontrol ettim.'], dilAd: 'Dil: zaman yapıları ve ikna ifadeleri',
    model: 'Hayır Demek Bir Cesarettir\nBence gerektiğinde kibarca “hayır” diyebilmek, sağlıklı arkadaşlığın temelidir. Çünkü her isteğe “evet” diyen biri, bir süre sonra kendi isteklerini unutur. Örneğin istemediği hâlde ödevini paylaşan bir öğrenci hem kendini hem de arkadaşını zor durumda bırakır. Kibar bir “hayır” kimsenin kalbini kırmaz. Ben bundan sonra istemediğim durumlarda nezaketle ama açıkça fikrimi söyleyeceğim.' }
};

DERS.t3m3 = { ik: '📱', kart: ['unlemayrac', 'nezaket'],
  giris: '“Dijital Tayfa – Komik mi Şimdi?” bir dinleme/izleme metni. Dijital ortamda yapılan “şakaların” başkalarını nasıl üzebileceğini sorgulayacak, yay ayraç içindeki ünlemi ve nezaketli iletişimi öğreneceğiz.',
  strateji: [
    dSK('👀', 'Strateji: Çoklu ortam ögelerini çözümle', 'Görüntü, ses, yazı', `<div class="kural">Bir videoyu izlerken üç kanala dikkat et: 🎞️ Görüntü (yüz ifadeleri, renkler) · 🔊 Ses (müzik, ses tonu) · 🔤 Yazı (ekrandaki mesajlar, emojiler).</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Ekranda gülen emojiler var ama karakterin yüzü üzgün. Müzik de hüzünlü. Demek ki paylaşım komik gibi görünse de birini incitiyor.”</div>`, ['dusun', 'Görüntü ve ses bazen sözcüklerden fazlasını söyler.']),
    dCK('nezaket', 'Dijital ortamda nezaket kurallarına uygun davranışlar hangileridir?', ['İzin almadan başkasının fotoğrafını paylaşmamak', 'Kırıcı yorumlar yazmamak', 'Büyük harflerle bağırır gibi yazmak', 'Birini gruptan dışlamak için alay etmek', 'Yanlış anlaşıldığımızda özür dilemek'], [0, 1, 4], ['Doğru.', 'Doğru.', 'Büyük harf bağırmak gibi algılanır.', 'Siber zorbalıktır.', 'Doğru.']),
    dMC('cikarim', '“Komik mi Şimdi?” başlığındaki soru ne anlatmak istiyor olabilir?', ['Bazı “şakaların” aslında komik olmadığını, insanları üzdüğünü', 'Bir komedi filminin tanıtımını', 'Şakanın her zaman eğlenceli olduğunu', 'Telefonların ucuz olduğunu'], ['Doğru: soru, eleştirel bir tutum taşıyor.', 'İlgisi yok.', 'Tam tersi.', 'İlgisi yok.'])
  ],
  alistirma: [
    dMC('unlemayrac', 'Hangi cümlede (!) alay ya da küçümseme bildirmek için doğru kullanılmıştır?', ['Arkadaşının hatasını herkese gösteren bu “esprili” (!) paylaşım, kimseyi güldürmedi.', 'Yaşasın (!) tatil başladı.', 'Eyvah (!) unuttum.', 'Merhaba (!) arkadaşlar.'], ['Doğru.', 'Gerçek sevinç: Yaşasın!', 'Gerçek duygu: Eyvah!', 'Selamlaşma, ayraç gerekmez.']),
    dIS('unlemayrac', 'Alay ya da küçümseme yoluyla kullanıldığı için arkasına (!) konması gereken kelimeye dokun.', 'Herkesin önünde arkadaşıyla dalga geçen o {“kibar”} kullanıcı, sonunda özür dilemek zorunda kaldı. Gerçekten kibar insanlar başkalarını üzmez.', '“kibar” sözü tersini kastederek kullanılmış: “kibar” (!) kullanıcı.'),
    dSN('nezaket', 'Mesaj nezaketli mi?', ['Nezaketli', 'Nezaketsiz'], [['Fotoğrafını paylaşabilir miyim? İzin verirsen sevinirim.', 0], ['HERKES BUNA BAKSIN, ÇOK KOMİK!!!', 1], ['Yanlış anlaşıldıysam özür dilerim.', 0], ['Sen bu gruba ait değilsin, çık.', 1]]),
    dKN('cikarim', bCUM('Grup Sohbetinde', ['Sınıf grubunda biri, Can’ın sahnede takıldığı anın videosunu paylaştı.', 'Altına onlarca gülme emojisi yazıldı.', 'Can o akşam hiçbir mesaja cevap vermedi.', 'Ertesi gün okula gelirken başı öne eğikti.']), 'Paylaşımın Can üzerindeki etkisini gösteren ipucu hangi cümlededir? Etkiyi seç, sonra cümleye dokun.', ['Can üzülmüş ve utanmıştır.', 'Can çok eğlenmiştir.', 'Can videoyu beğenmiştir.', 'Can kimseyi tanımamaktadır.'], 3, '“Başı öne eğikti” ifadesi üzüntüsünü ve utancını örtük biçimde gösterir.'),
    dDY('nezaket', 'İfadeleri değerlendir.', [['İzin almadan başkasının görüntüsünü paylaşmak onun haklarını çiğner.', true], ['Ekranın arkasında olduğumuz için yazdıklarımız kimseyi üzmez.', false, 'Dijital ortamdaki sözler de gerçek insanları etkiler.'], ['Büyük harflerle yazmak bağırmak gibi algılanabilir.', true]]),
    dAC('nezaket', 'Can’a yazılmış kırıcı bir yorumun yerine nezaketli ve destekleyici bir mesaj yaz.', [[2, 'Destekleyici söz', ['merak etme', 'herkes', 'olur', 'yaninda', 'destek', 'basarili', 'cesur', 'bir dahaki'], 1], [2, 'Nezaket ifadesi', ['ozur', 'lutfen', 'tesekkur', 'sevgiyle', 'iyi ki', 'gecmis olsun'], 1], [1, 'Can’a hitap', ['can'], 1]], 'Can, sahneye çıkmak büyük cesaret ister; herkes bazen takılabilir. Bu videonun paylaşılmasına üzüldüm, özür dileriz. Bir dahaki gösterinde ön sırada seni alkışlayacağım.')
  ],
  yazma: { baslik: 'Afiş metni: Dijital nezaket kuralları', baslikIste: true, gorev: '<p>Okul panosu için “Dijital Nezaket Kuralları” başlıklı bir <b>afiş metni</b> yaz. En az dört kural yaz; her kuralı kısa bir gerekçeyle açıkla. Bir yerde (!) işaretini alay ya da küçümseme anlamında kullan.</p>',
    plan: { okur: [['Bütün okul', 'Kısa ve dikkat çekici'], ['Sınıf grubu', 'Samimi']], fikir: ['İzin almadan paylaşma', 'Kırıcı yorum yazma', 'Büyük harfle bağırma', 'Dışlama yapma', 'Özür dileme', 'Kişisel bilgileri koruma'], en: 4, not: 'Afiş metni kısa olur. Her kural bir cümle, her gerekçe kısa olsun.' },
    taslak: { min: 55, cumle: 5, kelAd: 'Nezaket sözcükleri', kelimeler: ['lütfen', 'izin', 'saygı', 'özür', 'teşekkür', 'nezaket'], kelEn: 2, baslatici: ['Paylaşmadan önce', 'Yorum yazarken', 'Unutma', 'Bir “şaka” (!)', 'Ekranın arkasında'], kontrol: [['(!) kullandın', '\\(!\\)', 1]] },
    ozk: ['Başlık yazdım.', 'En az dört kural yazdım.', 'Kurallarımı gerekçelendirdim.', '(!) işaretini doğru kullandım.', 'Yazım ve noktalamayı kontrol ettim.'], dilAd: 'Dil: nezaket ve (!) kullanımı',
    model: 'Dijital Nezaket Kuralları\nPaylaşmadan önce izin iste; çünkü herkesin görüntüsü kendisine aittir. Yorum yazarken yüz yüze söyleyemeyeceğin bir şeyi yazma. Büyük harflerle yazma; bu, bağırmak gibi algılanır. Birini gruptan dışlama, çünkü dışlanmak insanı derinden yaralar. Unutma, birini üzen bir “şaka” (!) aslında şaka değildir. Yanlış anlaşıldığında özür dilemekten çekinme. Ekranın arkasında da gerçek bir kalp vardır.' }
};

DERS.t3m4 = { ik: '📜', kart: ['ozet', 'karsilastirma'],
  giris: '“Öğüt” büyüklerimizin deneyimlerinden süzülen tavsiyeleri ve bu tavsiyelerin iletişimimize katkısını düşündürüyor. Özetlemeyi ve karşılaştırma yapmayı öğreneceğiz.',
  strateji: [
    dSK('✂️', 'Strateji: Yapılandırılmış özet', 'Önemli · önemsiz', `<div class="kural">Paragrafları tek tek oku ve her biri için kendine sor: “Bu paragrafın ana öğüdü ne?” Bunu bir cümleyle yaz. Örnekleri ve tekrarları ele.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“1. paragraf: Az konuş, çok dinle. 2. paragraf: Sözünü tut. 3. paragraf: Kimseyi küçümseme. Bu üç cümleyi birleştirince özetim hazır!”</div>`, ['dusun', 'Özet, metnin iskeletidir.']),
    dSN('ozet', 'Bilgi özette yer almalı mı?', ['Özette yer alır', 'Özette yer almaz'], [['Metnin ana öğüdü', 0], ['Yazarın verdiği uzun bir örnek', 1], ['Metindeki önemli bir uyarı', 0], ['Okurun kendi yorumu', 1], ['Tekrar eden cümleler', 1]]),
    dMC('deyim', '“Söz gümüşse sükût altındır.” atasözü hangi öğüdü verir?', ['Bazen susmak konuşmaktan daha değerlidir.', 'Gümüş altından değerlidir.', 'Her zaman konuşmalıyız.', 'Altın biriktirmeliyiz.'], ['Doğru.', 'Gerçek anlama takılmış.', 'Tam tersi.', 'İlgisi yok.'])
  ],
  alistirma: [
    dKN('ozet', bCUM('Dedemin Öğütleri', ['Dedem bana hep, “Önce dinle, sonra konuş.” derdi.', 'Bir gün pazarda saatlerce bir esnafın anlattığı hikâyeleri dinlemiştik; dönüşte çok gülmüştük.', '“Verdiğin sözü tut; sözü tutulmayanın dostu kalmaz.” diye eklerdi.', 'Kısacası dedem, iyi iletişimin dinlemek ve güvenilir olmaktan geçtiğini öğretti.']), 'Hangi cümle özete <b>alınmamalıdır</b>? Seç, sonra o cümleye dokun.', ['Ayrıntı veren pazar anısı', 'Dinlemeyle ilgili öğüt', 'Sözünü tutmayla ilgili öğüt', 'Toparlayan sonuç cümlesi'], 1, 'Pazar anısı ayrıntıdır; özetin ana düşüncesine katkı sağlamaz.'),
    dSN('karsilastirma', 'Özellik hangisine aittir?', ['Öğüt', 'Emir', 'İkisi de'], [['Deneyime dayanır, tavsiye niteliğindedir.', 0], ['Yapılması zorunlu tutulur.', 1], ['Bir davranışın yapılmasını ister.', 2], ['Dinleyene seçme özgürlüğü bırakır.', 0]]),
    dBS('karsilastirma', 'Uygun karşılaştırma ifadesini seç.', 'Dedem [[de|ise|oysa]] babam [[da|ise|oysa]] dinlemenin önemini anlatırdı. Dedem öğütlerini hikâyelerle anlatırdı; babam [[ise|de|gibi]] kısa ve net cümleler kurardı.', '“de… de” benzerlik, “ise” farklılık bildirir.'),
    dDY('ozet', 'İfadeleri değerlendir.', [['Özet, asıl metinden kısa olmalıdır.', true], ['Özete metinde olmayan yeni bilgiler eklenebilir.', false, 'Özet yalnızca metindeki bilgilere dayanır.'], ['Özet yazarken metindeki sıraya uyulur.', true]]),
    dSR('ozet', 'Özet yazma adımlarını sıraya diz.', ['Metni dikkatle okumak', 'Her paragrafın ana düşüncesini belirlemek', 'Ayrıntıları ve tekrarları çıkarmak', 'Kendi cümlelerimle birleştirmek']),
    dAC('karsilastirma', 'Bir büyüğünün öğütleriyle bir arkadaşının tavsiyelerini iki cümleyle karşılaştır. Bir benzerlik ve bir farklılık yaz.', [[2, 'Benzerlik', ['ikisi de', 'gibi', 'benzer', 'de ', 'ayni'], 1], [2, 'Farklılık', ['oysa', '=ise', 'daha', 'farkli', 'aksine', 'ama'], 1], [1, 'Konu', ['ogut', 'tavsiye', 'dede', 'nine', 'arkadas', 'anne', 'baba'], 1]], 'Ninemin öğütleri de arkadaşımın tavsiyeleri de bana yol gösterir. Ninem deneyimlerine dayanarak konuşur, oysa arkadaşım daha çok kendi yaşadıklarından örnek verir.')
  ],
  yazma: { baslik: 'Yapılandırılmış özet', baslikIste: true, gorev: '<p>Bir büyüğünden aldığın öğütleri ya da “Öğüt” metnini özetleyen bir <b>özet metin</b> yaz. İlk satıra başlık koy. Yalnızca önemli öğütleri sırasıyla yaz; ayrıntıları çıkar. Son cümleni bir <b>özet ifadesiyle</b> (kısacası, özetle, sonuç olarak) başlat.</p>',
    plan: { okur: [['Öğretmenim', 'Kısa ve düzenli'], ['Kendim', 'Unutmamak için']], fikir: ['Öğüdü veren kişi', '1. öğüt', '2. öğüt', '3. öğüt', 'Öğütlerin ortak noktası', 'Toparlayan cümle'], en: 4, not: 'Özet kısa olmalı. Kendi yorumunu ekleme; yalnızca öğütleri sırasıyla ver.' },
    taslak: { min: 45, cumle: 4, kelAd: 'Özet ifadeleri', kelimeler: ['kısacası', 'özetle', 'sonuç olarak', 'özet olarak'], kelEn: 1, baslatici: ['Ninem bana', 'İlk olarak', 'Ayrıca', 'Son olarak', 'Kısacası'] },
    ozk: ['Başlık yazdım.', 'Yalnızca önemli öğütleri yazdım.', 'Öğütleri sırasıyla verdim.', 'Kendi yorumumu eklemedim.', 'Özet ifadesiyle bitirdim.'], dilAd: 'Dil: özet ifadeleri',
    model: 'Ninemin Öğütleri\nNinem bana iyi bir insan olmak için üç öğüt verdi. İlk olarak, konuşmadan önce karşımdakini dikkatle dinlememi söyledi. Ayrıca verdiğim sözü mutlaka tutmamı istedi. Son olarak hiç kimseyi küçümsememem gerektiğini anlattı. Kısacası ninem, iyi iletişimin dinlemek, güvenilir olmak ve saygı göstermekten geçtiğini öğretti.' }
};

/* ----------------------------- TEST SORULARI ----------------------------- */
MET7(TEMA73, 't3m1', 'Eskici', '1. kitap, s. 122–133', ['zaman', 'pekistirme', 'unsur'], [
  M('zaman', 'Hangi cümlede gerçekleşme anı anlatılmaktadır?', ['Eskici şemsiyeyi onarıyor.', 'Eskici şemsiyeyi onardı.', 'Eskici şemsiyeyi onaracak.', 'Eskici şemsiyeyi onarmış.']),
  M('zaman', '“Meğer eskici her şeyi biliyormuş.” cümlesindeki yüklem hangi zamanı gösterir?', ['Gerçekleşme anından öncesini', 'Gerçekleşme anını', 'Sonrasını', 'Sürekliliği']),
  T('zaman', '“-mAktA” eki gerçekleşme anını gösterebilir.', true),
  M('pekistirme', 'Hangisinin yazımı doğrudur?', ['tertemiz', 'tert temiz', 'ter temiz', 'tert-temiz']),
  M('pekistirme', 'Hangisi pekiştirmedir?', ['kapkara', 'yavaş yavaş', 'eş dost', 'koşa koşa']),
  Y('pekistirme', '“Yeşil” sıfatının pekiştirmeli biçimini yazınız.', ['yemyeşil'], ''),
  M('unsur', '“Eskici” öyküsünde kişiler arasındaki ilişki nasıl değişir?', ['Çekingenlikten güvene', 'Dostluktan düşmanlığa', 'Sevgiden nefrete', 'Hiç değişmez']),
  M('sozvar', '“Eskici” kelimesinin anlamı nedir?', ['Eski eşyaları onaran ya da alıp satan kişi', 'Eski zamanlarda yaşamış kişi', 'Yaşlı bir komşu', 'Kitapçı']),
  T('unsur', 'Hikâyelerde kişiler arasındaki ilişkiler olayların gelişimini etkiler.', true),
  A('zaman', 'Bir ustayı çalışırken anlatan bir cümle (gerçekleşme anı) ve aynı ustanın dün yaptığı bir işi anlatan bir cümle yaz.', [[5, 'Gerçekleşme anı', ['~(ıyor|iyor|uyor|üyor|yor|makta|mekte)'], 1], [3, 'Geçmiş', ['~(dı|di|du|dü|tı|ti|tu|tü)[ .,]'], 1], [2, 'Usta', ['usta', 'eskici', 'terzi', 'saatci', 'ayakkabici', 'marangoz'], 1]], 'Marangoz şu anda bir sandalyeyi zımparalıyor. Dün de eski bir dolabı onardı.')
], [['ESKİCİ', 'Eski eşyaları onaran kişi'], ['DÜKKÂN', 'Küçük işyeri'], ['TAMİR', 'Onarım'], ['USTA', 'İşini iyi bilen kişi'], ['GÜVEN', 'İnanma, itimat'], ['TEZGÂH', 'Çalışma masası']]);

MET7(TEMA73, 't3m2', 'Ya Hayır Söyle', '1. kitap, s. 134–143', ['zaman2', 'kisaegik', 'nezaket'], [
  M('zaman2', 'Hangi cümlede süreklilik bildirilmiştir?', ['Gerçek dost seni yargılamaz.', 'Yarın ona söyleyeceğim.', 'Dün fikrimi söyledim.', 'Şu anda düşünüyorum.']),
  M('zaman2', '“Akşam seni ararım.” cümlesindeki yüklem hangi zamanı gösterir?', ['Gerçekleşme anından sonrasını', 'Öncesini', 'Gerçekleşme anını', 'Hiçbirini']),
  T('zaman2', '“-AcAk” eki gerçekleşme anından sonrasını gösterir.', true),
  M('kisaegik', 'Hangisinde kısa çizgi doğru kullanılmıştır?', ['2026-2027 öğretim yılı', 'No: 12-4', '27-11-2026 / tarihinde', '-da-de ekleri']),
  M('kisaegik', 'Adreste daire numarasını ayırmak için hangi işaret kullanılır?', ['Eğik çizgi', 'Kısa çizgi', 'Noktalı virgül', 'Uzun çizgi']),
  Y('kisaegik', 'Tarihi eğik çizgi kullanarak yazınız: 27 Kasım 2026', ['27/11/2026', '27/11/26'], ''),
  M('nezaket', 'Hangisi kibar ve net bir reddetme cümlesidir?', ['Teşekkür ederim ama bu kez katılamayacağım.', 'Hayır, saçma!', 'Sana ne!', 'Asla, git başımdan!']),
  M('nezaket', 'Hangisi “ben dili”yle kurulmuştur?', ['Sözüm kesilince üzülüyorum.', 'Sen hep sözümü kesiyorsun!', 'Sen kabasın.', 'Senin yüzünden oldu.']),
  T('nezaket', 'Kibar bir “hayır” her zaman kabalıktır.', false),
  A('nezaket', 'Bir arkadaşının teklifini kibarca reddeden iki cümle yaz. Bir nezaket sözü ve bir gerekçe kullan.', [[4, 'Nezaket sözü', ['tesekkur', 'kusura bakma', 'sag ol', 'rica', 'anlayisin'], 1], [4, 'Gerekçe', ['cunku', 'icin', 'nedeni', 'zira'], 1], [2, 'Ret', ['katilamam', 'gelemem', 'yapamam', 'hayir', 'istemiyorum', 'katilamayacagim', 'gelemeyecegim'], 1]], 'Teşekkür ederim ama bu akşam sinemaya gelemeyeceğim. Çünkü yarınki sunuma hazırlanmam gerekiyor.')
], [['RET', 'Kabul etmeme'], ['NEZAKET', 'Kibarlık'], ['SINIR', 'Bir şeyin bittiği çizgi'], ['KARAR', 'Kesin düşünce'], ['SAYGI', 'Değer verme'], ['ARALIK', 'İki şeyin arası']]);

MET7(TEMA73, 't3m3', 'Dijital Tayfa – Komik mi Şimdi? (dinleme/izleme)', '1. kitap, s. 144–155', ['unlemayrac', 'nezaket', 'cikarim'], [
  M('unlemayrac', 'Hangi cümlede (!) doğru kullanılmıştır?', ['Bu “komik” (!) video birini çok üzdü.', 'Yaşasın (!) kazandık.', 'Dikkat (!) dur.', 'Günaydın (!) çocuklar.']),
  M('unlemayrac', 'Yay ayraç içindeki ünlem (!) neyi bildirir?', ['Alay, kinaye ya da küçümsemeyi', 'Gerçek sevinci', 'Soruyu', 'Sıralamayı']),
  T('unlemayrac', 'Gerçek bir sevinci bildirirken (!) kullanılır.', false, 'Gerçek sevinçte yalnızca ünlem konur: Yaşasın!'),
  M('nezaket', 'Hangisi dijital nezakete uygundur?', ['Paylaşmadan önce izin almak', 'Herkesi etiketleyip alay etmek', 'Büyük harflerle bağırarak yazmak', 'Kırıcı yorum yapmak']),
  M('nezaket', 'Birini izinsiz görüntüleyip alay ederek paylaşmak neye örnektir?', ['Siber zorbalık', 'Nezaket', 'Yardımlaşma', 'Haber']),
  T('nezaket', 'Dijital ortamdaki sözler de gerçek insanları etkiler.', true),
  M('cikarim', '“Komik mi şimdi?” sorusunda hangi tutum vardır?', ['Eleştirel tutum', 'Övgü', 'Kayıtsızlık', 'Sevinç']),
  M('gorsel', 'Bir videoda gülen emojiler varken karakterin yüzü üzgünse ne çıkarılabilir?', ['Paylaşım eğlenceli görünse de birini üzmüştür.', 'Herkes çok mutludur.', 'Video sessizdir.', 'Emoji kullanmak yasaktır.']),
  Y('unlemayrac', 'Uygun yere (!) koyarak yazınız: “Bu “şaka” herkesi üzdü.”', ['Bu “şaka” (!) herkesi üzdü.', 'Bu "şaka" (!) herkesi üzdü.'], ''),
  A('nezaket', 'Dijital ortamda uyulması gereken iki nezaket kuralını gerekçeleriyle yaz.', [[4, 'İki kural', ['izin', 'kirici', 'buyuk harf', 'dislama', 'ozur', 'saygi', 'alay', 'kisisel bilgi'], 2], [4, 'Gerekçe', ['cunku', 'icin', 'nedeni', 'yoksa'], 1], [2, 'Dijital ortam', ['paylas', 'mesaj', 'yorum', 'grup', 'internet', 'sosyal medya', 'cevrim'], 1]], 'Paylaşmadan önce izin almalıyız, çünkü herkesin görüntüsü kendisine aittir. Kırıcı yorumlar yazmamalıyız; çünkü ekranın arkasında da gerçek bir insan vardır.')
], [['DİJİTAL', 'Sayısal ortamla ilgili'], ['ŞAKA', 'Güldürmek için yapılan söz ya da davranış'], ['ZORBALIK', 'Başkasını sürekli inciten davranış'], ['İZİN', 'Onay, müsaade'], ['EMOJİ', 'Duygu bildiren küçük simge'], ['NEZAKET', 'Kibarlık']]);

MET7(TEMA73, 't3m4', 'Öğüt', '1. kitap, s. 156–164', ['ozet', 'karsilastirma', 'deyim'], [
  M('ozet', 'Özet yazarken hangisi yapılmaz?', ['Metne kendi yorumumuzu ekleriz.', 'Önemli bilgileri seçeriz.', 'Kendi cümlelerimizi kullanırız.', 'Metindeki sıraya uyarız.']),
  M('ozet', 'Özetin ilk adımı hangisidir?', ['Metni dikkatle okumak', 'Başlığı değiştirmek', 'Yorum yazmak', 'Ayrıntıları çoğaltmak']),
  T('ozet', 'Özet, metnin ana düşüncesini ve önemli bilgilerini kısaca verir.', true),
  M('karsilastirma', 'Hangi cümlede farklılık bildirilmiştir?', ['Dedem hikâyelerle anlatır, babam ise kısa konuşur.', 'Dedem de babam da dinlemeyi önemser.', 'İkisi de bilgedir.', 'Dedem babam gibi konuşur.']),
  M('karsilastirma', 'Hangisi benzerlik bildiren bir ifadedir?', ['ikisi de', 'oysa', 'aksine', '-den daha']),
  M('deyim', '“Söz gümüşse sükût altındır.” atasözü hangi öğüdü verir?', ['Gerektiğinde susmak daha değerlidir.', 'Altın biriktirmek gerekir.', 'Hep konuşmalıyız.', 'Gümüş değerlidir.']),
  M('deyim', '“Bin düşün, bir söyle.” atasözüyle anlamca en yakın öğüt hangisidir?', ['Konuşmadan önce iyice düşünmek gerekir.', 'Çok konuşmak iyidir.', 'Sayı saymak önemlidir.', 'Düşünmek gereksizdir.']),
  T('karsilastirma', 'Karşılaştırma yaparken iki şeyi aynı ölçütlerle ele almak gerekir.', true),
  Y('ozet', 'Özetin sonunda toparlamak için kullanılan bir ifade yazınız.', ['kısacası', 'özetle', 'sonuç olarak', 'özet olarak', 'uzun lafın kısası'], ''),
  A('ozet', 'Bir büyüğünden aldığın bir öğüdü ve bu öğüdün sana ne kazandırdığını iki cümleyle özetle.', [[4, 'Öğüt', ['ogut', 'soyledi', 'derdi', 'tavsiye', 'ogretti'], 1], [4, 'Kazanım', ['kazandir', 'ogrendim', 'sayesinde', 'yardim etti', 'anladim'], 1], [2, 'Büyük', ['dede', 'nine', 'anne', 'baba', 'ogretmen', 'amca', 'teyze', 'abla', 'agabey'], 1]], 'Babam bana her zaman “Önce dinle, sonra konuş.” derdi. Bu öğüt sayesinde arkadaşlarımı daha iyi anlamayı öğrendim.')
], [['ÖĞÜT', 'Tavsiye, nasihat'], ['NASİHAT', 'Öğüt'], ['DİNLEMEK', 'Kulak vermek'], ['SÖZ', 'Söylenen ya da verilen vaat'], ['SÜKÛT', 'Susma, sessizlik'], ['ÖZET', 'Kısa anlatım']]);
/* =====================================================================
   7. SINIF – 4. TEMA: TÜRK SANATI (2. kitap, s. 10–65)
   Program: zıtlık işlevli dil yapıları (oysaki, yalnız, meğerse, -A karşın, gelgelelim,
   her ne kadar, -(y)ken, -(n)A rağmen…) · açık ve örtük ifade · sınıflandırma
   karşılaştırma · çoklu ortam ögeleri · problem-çözüm · tartışma paragrafı · özet
   ===================================================================== */
var TEMA74 = { no: 4, ad: 'Türk Sanatı' };
Object.assign(KONULAR, {
  zitlik: { a: 'Zıtlık bildiren yapılar', g: 'Dil bilgisi', kz: 'DYS.7 Zıtlık işlevli dil yapılarını işlevine uygun kullanır.', on: 'oysa(ki), yalnız, meğerse, gelgelelim, her ne kadar… -sa da, -(y)ken, -(n)A rağmen, -A karşın: iki düşünce arasındaki karşıtlığı gösterir.' },
  siniflama: { a: 'Sınıflandırma', g: 'Okuma', kz: 'T.O.7 Metindeki bilgileri ortak özelliklerine göre sınıflandırır.', on: 'Önce bir ölçüt belirle (malzeme, teknik, bölge…), sonra her bilgiyi o ölçüte göre gruplara yerleştir.' },
  acikortuk: { a: 'Açık ve örtük ifade', g: 'Anlatım', kz: 'DYS.7 Açık ve örtük ifade yapılarını ayırt eder ve kullanır.', on: 'Açık ifade düşünceyi doğrudan söyler. Örtük ifade dolaylı söyler; okur ipuçlarından anlam çıkarır. Karagöz ve Hacivat’ın sözlerindeki imalar örtük ifadeye örnektir.' },
  coklu: { a: 'Çoklu ortam ögeleri ve görsel okuma', g: 'Okuma', kz: 'T.D.7 Çoklu ortam ögelerini çözümler; T.O.7.6 görselle iletilen anlamı belirler.', on: 'Bir video ya da sunuda görüntü, ses, müzik, yazı ve renklerin anlama nasıl katkı sağladığını incele.' },
  problemcozum: { a: 'Problem-çözüm metin yapısı', g: 'Yazma', kz: 'T.Y.7 Problem-çözüm metin yapısında yazar.', on: 'Problemi tanımla → sebeplerini açıkla → çözüm önerileri sun → en uygun çözümü gerekçelendir.' },
  tartisma: { a: 'Tartışma paragrafı', g: 'Yazma', kz: 'T.Y.7 Tartışma paragrafı yazar; T.K.7 hazırlıklı konuşmada tartışmacı anlatım kullanır.', on: 'Görüş + gerekçe + kanıt (örnek, veri, uzman) + karşı görüşe cevap + sonuç.' },
  betimleme: { a: 'Betimleme', g: 'Yazma', kz: 'T.Y.7 Betimleyici anlatım kullanır.', on: 'Bir varlığı, yeri ya da yapıyı okurun gözünde canlandıracak biçimde duyulara seslenerek anlat: renk, biçim, ses, ışık, koku.' }
});

/* ----------------------------- KONU KARTLARI ----------------------------- */
KONU_DERS.zitlik = { a: 'Zıtlık bildiren yapılar', ik: '↔️', kartlar: [
  dKart('Ama’dan fazlası', ['dusun', 'Karşıtlığı anlatmanın “ama, fakat”tan çok daha zengin yolları var!'],
    `<table class="tbl5"><tr><th>Yapı</th><th>Örnek</th></tr>
      <tr><td>oysa(ki)</td><td>Kilim basit görünür, <i class="m">oysaki</i> her motifin bir anlamı vardır.</td></tr>
      <tr><td>yalnız</td><td>Dokuma çok güzel, <i class="m">yalnız</i> renkleri biraz soluk.</td></tr>
      <tr><td>meğerse</td><td>Sıradan bir desen sanıyordum; <i class="m">meğerse</i> bir dilek anlatıyormuş.</td></tr>
      <tr><td>gelgelelim</td><td>Ustalar çok emek verdi; <i class="m">gelgelelim</i> bu sanat unutulmaya yüz tuttu.</td></tr>
      <tr><td>her ne kadar … -sa da</td><td><i class="m">Her ne kadar</i> makineler hızlı <i class="m">olsa da</i> el dokuması eşsizdir.</td></tr>
      <tr><td>-(y)ken / -(n)A rağmen / -A karşın</td><td>Yorgun<i class="m">ken</i> bile dokudu. · Zorluklar<i class="m">a rağmen</i> / zorluklar<i class="m">a karşın</i> vazgeçmedi.</td></tr></table>`,
    dIS('zitlik', 'Zıtlık bildiren yapılara dokun.', 'Kilim sıradan bir yaygı gibi görünür; {oysaki} her motif bir duyguyu anlatır. Ninem gözleri yorgun {olmasına} rağmen dokumaya devam etti. {Meğerse} bu desen bir “bereket” dileğiymiş.', 'oysaki, -(s)ına rağmen ve meğerse zıtlık ya da beklenmedik durum bildirir.'))
] };
KONU_DERS.siniflama = { a: 'Sınıflandırma', ik: '🗂️', kartlar: [
  dKart('Önce ölçüt, sonra grup', ['mutlu', 'Sınıflandırmak, düşünceyi düzenlemenin en kolay yoludur.'],
    `<div class="kural">Sınıflandırma yaparken önce bir <b>ölçüt</b> seçeriz: malzeme, yapılış tekniği, kullanım alanı, bölge…</div>
     <table class="tbl5"><tr><th>Ölçüt: Türk sanatlarının türü</th><th>Örnekler</th></tr><tr><td>Geleneksel el sanatları</td><td>kilim, çini, ebru, bakırcılık</td></tr><tr><td>Klasik Türk sanatları</td><td>hat, tezhip, minyatür</td></tr><tr><td>Mimari</td><td>cami, köprü, kervansaray</td></tr><tr><td>Sahne sanatları</td><td>Karagöz, ortaoyunu, meddah</td></tr></table>`,
    dSN('siniflama', 'Sanat dalını uygun gruba yerleştir.', ['El sanatları', 'Klasik sanatlar', 'Sahne sanatları'], [['kilim', 0], ['hat', 1], ['meddah', 2], ['çini', 0], ['minyatür', 1], ['Karagöz', 2]]))
] };
KONU_DERS.acikortuk = { a: 'Açık ve örtük ifade', ik: '🔍', kartlar: [
  dKart('Söylenen ve sezdirilen', ['dusun', 'Karagöz’ün sözlerinin arkasında hep başka bir anlam saklıdır.'],
    `<table class="tbl5"><tr><th>Açık ifade</th><th>Örtük ifade</th></tr>
      <tr><td>Bu oyun çok uzun sürdü.</td><td>Galiba sabaha kadar burada oturacağız…</td></tr>
      <tr><td>Hacivat çok kitabi konuşuyor.</td><td>Hacivat konuşunca sözlük açmam gerekiyor.</td></tr></table>
     <div class="kural">Örtük ifadede düşünce dolaylı söylenir; okur ya da dinleyici ipuçlarından anlamı <b>çıkarır</b>. Mizah, eleştiri ve nezaket çoğu zaman örtük ifadeyle yapılır.</div>`,
    dSN('acikortuk', 'İfade açık mı, örtük mü?', ['Açık', 'Örtük'], [['Lütfen sesi kısar mısın?', 0], ['Kulaklarım bugün biraz hassas…', 1], ['Bu gösteri beni çok etkiledi.', 0], ['Gösteriden sonra saatlerce konuşamadım.', 1]]))
] };
KONU_DERS.coklu = { a: 'Çoklu ortam ögeleri', ik: '🎞️', kartlar: [
  dKart('Görüntü, ses, yazı', ['mutlu', 'Bir video birçok “dil” ile aynı anda konuşur.'],
    `<table class="tbl5"><tr><th>Öge</th><th>Ne katar?</th></tr><tr><td>Görüntü</td><td>Bilgiyi somutlaştırır (boyanın suya damlaması).</td></tr><tr><td>Müzik</td><td>Duyguyu ve atmosferi güçlendirir.</td></tr><tr><td>Anlatıcı sesi</td><td>Açıklama yapar, yönlendirir.</td></tr><tr><td>Ekrandaki yazı</td><td>Önemli terimi ya da bilgiyi vurgular.</td></tr><tr><td>Renk ve ışık</td><td>Dikkati belli bir noktaya çeker.</td></tr></table>`,
    dES('coklu', 'Ebru videosundaki ögeyi katkısıyla eşleştir.', [['Ağır çekim damla görüntüsü', 'Tekniği ayrıntılı gösterir.'], ['Ney müziği', 'Sakin, huzurlu bir atmosfer oluşturur.'], ['Ekranda “battal” yazısı', 'Yeni terimi vurgular.'], ['Ustanın sesi', 'Yapılanları açıklar.']]))
] };
KONU_DERS.problemcozum = { a: 'Problem-çözüm yapısı', ik: '🧩', kartlar: [
  dKart('Sorun var, çözüm de var', ['dusun', 'Bir sorunu çözmenin ilk adımı onu doğru tanımlamaktır.'],
    `<table class="tbl5"><tr><th>Bölüm</th><th>Örnek</th></tr><tr><td>Problem</td><td>Ebru sanatını bilen ustaların sayısı azalıyor.</td></tr><tr><td>Sebep</td><td>Gençler bu sanatla tanışma fırsatı bulamıyor.</td></tr><tr><td>Çözüm önerileri</td><td>Okullarda ebru atölyeleri açmak; dijital eğitim videoları hazırlamak.</td></tr><tr><td>Gerekçe</td><td>Çünkü bir sanat ancak yeni ellere geçerse yaşar.</td></tr></table>`,
    dSR('problemcozum', 'Problem-çözüm metninin bölümlerini sıraya diz.', ['Problemi tanımlamak', 'Problemin sebeplerini açıklamak', 'Çözüm önerileri sunmak', 'En uygun çözümü gerekçelendirmek']))
] };
KONU_DERS.tartisma = { a: 'Tartışma paragrafı', ik: '🗣️', kartlar: [
  dKart('Görüşünü savun, karşı görüşü dinle', ['dusun', 'Tartışma, kavga değil; düşüncelerin karşılaşmasıdır.'],
    `<table class="tbl5"><tr><th>Bölüm</th><th>Kalıp</th></tr><tr><td>Görüş</td><td>Bence…</td></tr><tr><td>Gerekçe</td><td>Çünkü… / Bunun nedeni…</td></tr><tr><td>Kanıt</td><td>Örneğin… / Araştırmalara göre…</td></tr><tr><td>Karşı görüş</td><td>Her ne kadar … düşünenler olsa da…</td></tr><tr><td>Sonuç</td><td>Bu nedenle… / Sonuç olarak…</td></tr></table>`,
    dSN('tartisma', 'Cümle hangi bölüme aittir?', ['Görüş', 'Gerekçe', 'Karşı görüşe cevap'], [['Bence tarihî yapılar en iyi şekilde korunmalıdır.', 0], ['Çünkü bu yapılar geçmişimizin canlı tanıklarıdır.', 1], ['Her ne kadar restorasyon pahalı olsa da kaybettiğimiz eser geri gelmez.', 2], ['Bana göre okul gezileri tarihî yapılara yapılmalıdır.', 0]]))
] };
KONU_DERS.betimleme = { a: 'Betimleme', ik: '🖌️', kartlar: [
  dKart('Sözcüklerle resim yap', ['mutlu', 'İyi bir betimleme okuru oraya götürür.'],
    `<div class="kural">Betimlemede duyulara seslen: 👁️ renk, biçim, ışık · 👂 ses · 👃 koku · ✋ dokunma.</div>
     <div class="ornek"><b>Örnek</b>Süleymaniye’nin kubbesi, gökyüzüne açılmış dev bir şemsiye gibi yükseliyordu. İçeride yüzlerce pencereden süzülen ışık, halıların üzerine renkli lekeler düşürüyordu. Ayak seslerimiz kubbede yankılanıyordu.</div>
     <div class="ipucu5">Genelden özele git: Önce yapının bütününü, sonra ayrıntılarını anlat.</div>`,
    dSN('betimleme', 'Cümle hangi duyuya sesleniyor?', ['Görme', 'İşitme', 'Dokunma'], [['Kubbedeki çiniler masmavi parlıyordu.', 0], ['Avludaki çeşmenin şırıltısı duyuluyordu.', 1], ['Mermer sütunlar avucumda buz gibiydi.', 2], ['Ayak seslerimiz kubbede yankılandı.', 1]]))
] };

/* ----------------------------- METİNLER ----------------------------- */
DERS.t4m1 = { ik: '🧶', kart: ['zitlik', 'siniflama'],
  giris: '“Anadolu’da Kilim Demek” kilimin yalnızca bir yaygı değil, motifleriyle konuşan bir sanat olduğunu anlatıyor. Zıtlık bildiren yapıları ve sınıflandırmayı öğreneceğiz.',
  strateji: [
    dSK('🗂️', 'Strateji: Bilgileri sınıflandır', 'Tablo ile oku', `<div class="kural">Bilgilendirici metni okurken bir tablo yap: <b>Motif</b> · <b>Anlamı</b>. Böylece bilgileri gruplar hâlinde hatırlarsın.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Metinde ‘elibelinde’, ‘göz’ ve ‘bereket’ motiflerinden söz ediliyor. Tabloma yazıyorum: elibelinde → annelik ve bereket, göz → kötülüklerden korunma…”</div>`, ['dusun', 'Tablo, kalabalık bilgileri düzenler.']),
    dES('siniflama', 'Kilim motifini anlamıyla eşleştir.', [['Elibelinde', 'Annelik, bereket'], ['Göz', 'Kötülüklerden korunma'], ['Koçboynuzu', 'Güç ve kahramanlık'], ['Hayat ağacı', 'Ölümsüzlük, sonsuzluk']]),
    dMC('sozvar', '“Kilim, Anadolu kadınının <b>dilsiz</b> mektubudur.” cümlesinde “dilsiz mektup” ne anlatmaktadır?', ['Kadınların duygularını sözle değil motiflerle anlatması', 'Kilimin üzerine mektup yazılması', 'Kadınların konuşamaması', 'Kilimlerin posta ile gönderilmesi'], ['Doğru: mecaz anlatım.', 'Gerçek anlama takılmış.', 'Yanlış yorum.', 'İlgisi yok.'])
  ],
  alistirma: [
    dSN('zitlik', 'Altı çizili ifade zıtlık mı, ekleme mi bildiriyor?', ['Zıtlık', 'Ekleme'], [['Kilim basit görünür, <i class="alt">oysaki</i> çok emek ister.', 0], ['Desenler güzel, <i class="alt">üstelik</i> anlamlıdır.', 1], ['Yorgun <i class="alt">olmasına rağmen</i> dokudu.', 0], ['<i class="alt">Gelgelelim</i> bu sanat azalıyor.', 0], ['<i class="alt">Ayrıca</i> renkler doğal boyalardan elde edilir.', 1]]),
    dBS('zitlik', 'Uygun zıtlık ifadesini seç.', 'Makine halıları ucuzdur; [[oysaki|üstelik|ayrıca]] el dokuması kilimler yüzyıllarca dayanır. Ninem gözleri yorgun [[olmasına rağmen|olduğu için|olarak]] dokumaya devam etti. Sıradan bir desen sanmıştım; [[meğerse|üstelik|çünkü]] bir bereket dileğiymiş.', 'oysaki, -masına rağmen ve meğerse zıtlık ya da beklenmedik durum bildirir.'),
    dKN('cikarim', bCUM('Ninemin Tezgâhı', ['Ninemin tezgâhı yıllardır odanın köşesinde durur.', 'Her ilmeği atarken dudaklarında bir türkü olurdu.', 'Bir gün bana “Bu kilimde senin doğduğun bahar var.” dedi.', 'Meğerse motiflere torunlarının hikâyesini işliyormuş.']), 'Ninenin kilimi nasıl gördüğünü <b>örtük</b> biçimde anlatan cümle hangisidir? Seç, sonra cümleye dokun.', ['Kilimi bir anı defteri gibi görür.', 'Kilimi satmak ister.', 'Kilimden sıkılmıştır.', 'Kilimi yalnızca yaygı olarak görür.'], 2, '“Bu kilimde senin doğduğun bahar var.” sözü kilimi bir anı ve duygu taşıyıcısı olarak gördüğünü sezdirir.'),
    dSN('siniflama', 'Bilgiyi uygun gruba yerleştir.', ['Malzeme', 'Teknik', 'Anlam'], [['Yün ve keçi kılı', 0], ['Atkı ve çözgü iplikleriyle dokuma', 1], ['Elibelinde motifi annelik bildirir.', 2], ['Kök boya ile renklendirilmiş iplik', 0], ['İlmekler sıkıca vurularak sıkıştırılır.', 1]]),
    dDY('zitlik', 'İfadeleri değerlendir.', [['“Meğerse” sözcüğü beklenmedik bir durumun sonradan anlaşıldığını gösterir.', true], ['“Üstelik” zıtlık bildirir.', false, '“Üstelik” ekleme bildirir.'], ['“-A rağmen” iki durum arasındaki karşıtlığı gösterir.', true]]),
    dAC('zitlik', 'El yapımı bir kilim ile fabrika halısını iki cümleyle karşılaştır. En az iki farklı zıtlık yapısı kullan (oysaki, -e rağmen, her ne kadar… -sa da, gelgelelim…).', [[3, 'Zıtlık yapıları', ['oysa', 'ragmen', 'karsin', 'her ne kadar', 'gelgelelim', 'meger', 'yalniz', 'iken', '-ken'], 2], [2, 'Konuyla ilgili', ['kilim', 'hali', 'fabrika', 'el ', 'dokuma', 'makine'], 1]], 'Fabrika halısı çabucak üretilir; oysaki bir kilimi dokumak aylar sürer. Her ne kadar el dokuması kilimler pahalı olsa da yıllarca eskimez.')
  ],
  yazma: { baslik: 'Tartışma paragrafı: El sanatlarımız yaşamalı mı?', baslikIste: true, gorev: '<p>“Kilim gibi geleneksel el sanatlarımız makineleşen dünyada yaşatılmalı mı?” sorusuna cevap veren bir <b>tartışma paragrafı</b> yaz. İlk satıra başlık koy. Görüşünü gerekçe ve örnekle destekle, karşı görüşe cevap ver. En az iki <b>zıtlık yapısı</b> kullan.</p>',
    plan: { okur: [['Okul dergisi', 'Düşündürücü'], ['Belediye kültür müdürlüğü', 'Resmî ve ikna edici']], fikir: ['Görüşüm', 'Gerekçe: kültürel miras', 'Gerekçe: ekonomik katkı', 'Örnek', 'Karşı görüş: makine üretimi ucuz', 'Sonuç ve öneri'], en: 4, not: 'Tartışma paragrafında karşı görüşü görmezden gelme; onu kabul edip neden yetersiz olduğunu göster.' },
    taslak: { min: 70, cumle: 6, kelAd: 'Zıtlık yapıları', kelimeler: ['oysaki', 'oysa', 'rağmen', 'karşın', 'her ne kadar', 'gelgelelim', 'yalnız', 'meğerse'], kelEn: 2, baslatici: ['Bence', 'Çünkü', 'Örneğin', 'Her ne kadar', 'Bu nedenle'] },
    ozk: ['Başlık yazdım.', 'Görüşümü açıkça yazdım.', 'Gerekçe ve örnek verdim.', 'Karşı görüşe cevap verdim.', 'Zıtlık yapıları kullandım.'], dilAd: 'Dil: zıtlık yapıları',
    model: 'Motiflerdeki Hafıza\nBence kilim gibi el sanatlarımız mutlaka yaşatılmalıdır. Çünkü her kilim, onu dokuyan insanların duygularını ve hikâyelerini taşır. Örneğin elibelinde motifi yüzyıllardır annelik ve bereketi anlatır. Her ne kadar fabrika halıları daha ucuz olsa da bu halılar bir hafıza taşımaz. Makineler hızlıdır; oysaki el emeği eşsizdir. Bu nedenle okullarda dokuma atölyeleri açılmalı ve ustalar desteklenmelidir.' }
};

DERS.t4m2 = { ik: '🎭', kart: ['acikortuk', 'karsilastirma'],
  giris: '“Geleneksel Türk Tiyatrosu” Karagöz, ortaoyunu ve meddah gibi sanatlarımızı tanıtıyor. Açık ve örtük ifadeyi ve karşılaştırma yapmayı öğreneceğiz.',
  strateji: [
    dSK('⚖️', 'Strateji: Venn ile karşılaştır', 'Benzer ve farklı yönler', `<div class="kural">İki şeyi karşılaştırırken bir Venn şeması kullan: sol daire yalnız birincinin, sağ daire yalnız ikincinin, ortası ikisinin ortak özellikleri.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Karagöz bir perde arkasında tasvirlerle oynanır; ortaoyunu ise açık alanda, gerçek oyuncularla. İkisinde de iki ana karakter vardır ve ikisi de güldürürken eleştirir.”</div>`, ['dusun', 'Karşılaştırma, iki şeyi de daha iyi anlamamızı sağlar.']),
    dSN('karsilastirma', 'Özellik hangisine aittir?', ['Karagöz', 'Meddah', 'İkisi de'], [['Perde ve deriden tasvirlerle oynanır.', 0], ['Tek bir anlatıcı bütün karakterleri canlandırır.', 1], ['Seyirciyi güldürürken düşündürür.', 2], ['Elinde mendil ve sopa bulunur.', 1], ['Geleneksel Türk tiyatrosunun türüdür.', 2]]),
    dMC('sozvar', '“Hayal perdesi” hangi sanatla ilgilidir?', ['Karagöz (gölge oyunu)', 'Kilim', 'Ebru', 'Hat'], ['Doğru: Karagöz oyununun oynandığı beyaz perdeye “hayal perdesi” denir.', 'Hayır.', 'Hayır.', 'Hayır.'])
  ],
  alistirma: [
    dKN('acikortuk', bCUM('Perdede Bir Sahne', ['Hacivat: “Efendim, bu sabah bahçede bir kuş gördüm; ötüşü bir senfoni gibiydi.”', 'Karagöz: “Senfoni mi? Bizim horoz da sabah ötüyor, ona da mı senfoni diyeceğiz?”', 'Hacivat: “Sen hiç incelikten anlamaz mısın?”', 'Karagöz: “Anlarım anlamasına da, karnım acıkınca ince bir pide en güzel senfonidir!”']), 'Karagöz’ün Hacivat’ın süslü konuşmasıyla örtük biçimde alay ettiği cümle hangisidir? İfade türünü seç, sonra cümleye dokun.', ['Örtük ifade (ima)', 'Açık ifade', 'Soru cümlesi', 'Tanımlama'], 1, 'Karagöz, “horoza da senfoni mi diyeceğiz?” diyerek süslü konuşmayı açıkça söylemeden alaya alır.'),
    dSN('acikortuk', 'İfade açık mı, örtük mü?', ['Açık', 'Örtük'], [['Bu oyun çok uzundu.', 0], ['Oyun bittiğinde dışarıda gün doğmuştu.', 1], ['Hacivat’ın sözlerini anlamadım.', 0], ['Hacivat konuşunca yanımdakiler sözlüğe bakıyordu.', 1]]),
    dES('karsilastirma', 'Geleneksel tiyatro türünü özelliğiyle eşleştir.', [['Karagöz', 'Perdede deri tasvirlerle oynanan gölge oyunu'], ['Ortaoyunu', 'Meydanda, seyircinin ortasında oynanan oyun'], ['Meddah', 'Tek kişinin hikâye anlattığı gösteri'], ['Kukla', 'İplerle ya da elle oynatılan figürlerle yapılan oyun']]),
    dBS('karsilastirma', 'Uygun karşılaştırma ifadesini seç.', 'Karagöz [[de|ise|oysa]] ortaoyunu [[da|ise|yalnız]] seyirciyi güldürür. Karagöz perde arkasında oynanır; ortaoyunu [[ise|de|gibi]] açık alanda oynanır.', '“de… de” benzerlik, “ise” farklılık bildirir.'),
    dDY('acikortuk', 'İfadeleri değerlendir.', [['Örtük ifadede okur anlamı ipuçlarından çıkarır.', true], ['Mizah yalnızca açık ifadelerle yapılır.', false, 'Mizah çoğu zaman ima, yani örtük ifadeyle yapılır.'], ['“Kulaklarım biraz hassas…” sözü, sesin kısılmasını örtük biçimde isteyebilir.', true]]),
    dAC('acikortuk', 'Karagöz ile Hacivat arasında geçen iki satırlık bir konuşma yaz. Karagöz’ün sözünde örtük bir eleştiri olsun.', [[3, 'İki karakterin konuşması', ['karagoz', 'hacivat'], 2], [2, 'Örtük ifade ya da ima', ['^(…|\\.\\.\\.|\\?)', 'sanki', 'acaba', 'galiba', 'herhalde'], 1]], 'Hacivat: Efendim, bugün sizinle edebiyat üzerine uzun bir sohbet etmek isterim.\nKaragöz: Aman Hacivat, senin “kısa” sohbetin bile sabaha kadar sürüyor…')
  ],
  yazma: { baslik: 'Karşılaştırma yazısı: Dünün ve bugünün tiyatrosu', baslikIste: true, gorev: '<p>Geleneksel Türk tiyatrosunu (Karagöz, ortaoyunu ya da meddah) bugünkü tiyatro, sinema ya da dizilerle karşılaştıran bir <b>yazı</b> yaz. İlk satıra başlık koy. Benzer ve farklı yönleri aynı ölçütlerle anlat. En az bir <b>örtük ifade</b> kullan.</p>',
    plan: { okur: [['Okul dergisi', 'Bilgi veren'], ['Sınıf arkadaşlarım', 'İlgi çekici']], fikir: ['Nerede oynanır?', 'Karakterler', 'Seyirciyle ilişki', 'Mizah ve eleştiri', 'Teknoloji', 'Sonuç'], en: 4, not: 'Karşılaştırmada aynı ölçütü iki taraf için de kullan: “Karagöz’de karakterler…, dizilerde ise karakterler…”' },
    taslak: { min: 65, cumle: 6, kelAd: 'Karşılaştırma ifadeleri', kelimeler: ['oysa', 'ise', 'gibi', 'ikisi de', 'daha', 'aksine', 'benzer şekilde'], kelEn: 2, baslatici: ['Karagöz', 'Bugünkü diziler ise', 'İkisinde de', 'Oysa', 'Sonuç olarak'] },
    ozk: ['Başlık yazdım.', 'Aynı ölçütlerle karşılaştırdım.', 'Benzerlikleri yazdım.', 'Farklılıkları yazdım.', 'Bir örtük ifade kullandım.'], dilAd: 'Dil: karşılaştırma ifadeleri ve örtük anlatım',
    model: 'Perdeden Ekrana\nKaragöz, bir perde arkasında deri tasvirlerle oynanan geleneksel bir gölge oyunudur. Bugünkü diziler ise kameralar ve gerçek oyuncularla çekilir. İkisinde de seyirci hem güler hem de düşünür. Karagöz’de seyirci perdenin hemen önündedir; oysa dizileri evimizde, ekranın karşısında izleriz. Eskiden bir oyun için bütün mahalle bir araya gelirdi; şimdi herkes kendi telefonuna bakıyor… Sonuç olarak araçlar değişse de insanın hikâyeye duyduğu ihtiyaç hiç değişmedi.' }
};

DERS.t4m3 = { ik: '🌊', kart: ['coklu', 'problemcozum'],
  giris: '“Ebru: Türk Kâğıt Süsleme Sanatı” bir dinleme/izleme metni. Suyun üzerinde boyalarla yapılan bu büyüleyici sanatı izleyecek, çoklu ortam ögelerini çözümleyecek ve problem-çözüm yapısını öğreneceğiz.',
  strateji: [
    dSK('🎞️', 'Strateji: İzlerken üç kanal', 'Gör · duy · oku', `<div class="kural">Videoyu izlerken üç sütunlu not al: 👁️ Gördüklerim · 👂 Duyduklarım · 🔤 Ekranda okuduklarım.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Gördüğüm: Usta fırçadan suya boya serpiyor, boyalar dağılıyor. Duyduğum: Arkada ney sesi var, huzur veriyor. Okuduğum: Ekranda ‘tekne’ ve ‘battal ebru’ yazıyor. Bunlar yeni terimler!”</div>`, ['dusun', 'Her kanal farklı bir bilgi taşır.']),
    dSR('ozet', 'Ebru yapımının adımlarını sıraya diz.', ['Tekneye kitre ile koyulaştırılmış su konur.', 'Fırçayla suyun yüzüne boyalar serpilir.', 'Bizle desenler oluşturulur.', 'Kâğıt suyun üzerine yatırılıp desen kâğıda alınır.']),
    dMC('sozvar', 'Ebru yapılan, içinde koyulaştırılmış su bulunan kaba ne ad verilir?', ['Tekne', 'Tezgâh', 'Kazan', 'Çanak'], ['Doğru.', 'Dokumada kullanılır.', 'Hayır.', 'Hayır.'])
  ],
  alistirma: [
    dES('coklu', 'Videodaki ögeyi katkısıyla eşleştir.', [['Ağır çekimde damlayan boya', 'Tekniği ayrıntılı gösterir.'], ['Ney sesi', 'Huzurlu bir atmosfer oluşturur.'], ['Ekranda çıkan terim', 'Yeni kavramı vurgular.'], ['Ustanın yakın plan elleri', 'Emeği ve ustalığı hissettirir.']]),
    dMC('gorsel', 'Grafiğe göre aşağıdakilerden hangisi <b>söylenebilir</b>?', ['Ebru kursuna katılanların sayısı yıllar içinde artmıştır.', 'Ebru sanatı tamamen unutulmuştur.', '2024’te hiç kursiyer yoktur.', 'Kursiyer sayısı her yıl azalmıştır.'], ['40 → 75 → 120.', 'Tam tersi, ilgi artıyor.', '2024’te 75 kursiyer var.', 'Artmıştır.'], '', bGR('Bir ilçedeki ebru kursiyeri sayısı (örnek veri)', [['2022', 40], ['2024', 75], ['2026', 120]], 'kişi')),
    dKN('problemcozum', bCUM('Ebru Ustası Anlatıyor', ['Eskiden her semtte birkaç ebru ustası vardı.', 'Bugün ise bu sanatı bilen usta sayısı oldukça azaldı.', 'Bunun en büyük nedeni gençlerin bu sanatla tanışma fırsatı bulamamasıdır.', 'Okullarda açılacak atölyeler bu sanatı yeniden yaşatabilir.']), 'Ustanın önerdiği <b>çözüm</b> hangi cümlede yer alır? Bölümü seç, sonra cümleye dokun.', ['Çözüm önerisi', 'Problem', 'Sebep', 'Giriş'], 3, 'Son cümle bir çözüm önerisi sunuyor.'),
    dSN('problemcozum', 'Cümle problem-çözüm metninin hangi bölümüne aittir?', ['Problem', 'Sebep', 'Çözüm'], [['Geleneksel sanatlarımızı bilenlerin sayısı azalıyor.', 0], ['Çünkü gençler bu sanatları tanıma fırsatı bulamıyor.', 1], ['Okullarda ücretsiz atölyeler açılmalıdır.', 2], ['Ustalar, video derslerle bilgilerini paylaşabilir.', 2]]),
    dDY('coklu', 'İfadeleri değerlendir.', [['Müzik, bir videonun duygusal etkisini güçlendirebilir.', true], ['Ekrandaki yazılar izleyicinin dikkatini dağıtmak için kullanılır.', false, 'Önemli bilgileri vurgulamak için kullanılır.'], ['Yakın plan çekimler ayrıntıları görmemizi sağlar.', true]]),
    dAC('problemcozum', 'Geleneksel bir sanatımızın unutulmaması için bir problem ve iki çözüm önerisi yaz.', [[2, 'Problem', ['azal', 'unut', 'kaybol', 'ilgi yok', 'bilen yok', 'sorun'], 1], [3, 'Çözüm önerileri', ['atolye', 'kurs', 'video', 'sergi', 'okul', 'destek', 'tanitim', 'festival'], 2]], 'Problem: Çini ustalarının sayısı giderek azalıyor. Çözüm olarak okullarda çini atölyeleri açılabilir ve ustaların anlattığı eğitim videoları hazırlanabilir.')
  ],
  yazma: { baslik: 'Problem-çözüm yazısı: Ebruyu yaşatalım', baslikIste: true, gorev: '<p>Ebru ya da başka bir geleneksel Türk sanatının unutulma sorununu ele alan bir <b>problem-çözüm yazısı</b> yaz. İlk satıra başlık koy. Problemi tanımla, sebebini açıkla, en az iki çözüm önerisi sun ve en uygun çözümü gerekçelendir.</p>',
    plan: { okur: [['Okul müdürüm', 'Resmî ve ikna edici'], ['Okul dergisi', 'Bilgi veren']], fikir: ['Problem', 'Sebep', '1. çözüm', '2. çözüm', 'En uygun çözüm', 'Gerekçe'], en: 4, not: 'Problem-çözüm yazısında çözümlerin uygulanabilir olmasına dikkat et.' },
    taslak: { min: 55, cumle: 5, kelAd: 'Problem-çözüm ifadeleri', kelimeler: ['sorun', 'nedeni', 'çözüm', 'öneri', 'bu nedenle', 'çünkü', 'bence'], kelEn: 2, baslatici: ['Günümüzde', 'Bunun en önemli nedeni', 'Bu sorunu çözmek için', 'Bence en uygun çözüm', 'Çünkü'] },
    ozk: ['Başlık yazdım.', 'Problemi tanımladım.', 'Sebebini açıkladım.', 'En az iki çözüm önerdim.', 'En uygun çözümü gerekçelendirdim.'], dilAd: 'Dil: problem-çözüm ifadeleri',
    model: 'Suyun Üzerindeki Sanatı Yaşatalım\nGünümüzde ebru sanatını bilen ustaların sayısı giderek azalıyor. Bunun en önemli nedeni, gençlerin bu sanatla tanışma fırsatı bulamamasıdır. Bu sorunu çözmek için okullarda ebru atölyeleri açılabilir. Ayrıca ustaların anlattığı kısa eğitim videoları hazırlanabilir. Bence en uygun çözüm okul atölyeleridir. Çünkü öğrenciler bu sanatı ustanın yanında, kendi elleriyle deneyerek öğrenir ve sever.' }
};

DERS.t4m4 = { ik: '🕌', kart: ['betimleme', 'tartisma'],
  giris: '“Süleymaniye” Mimar Sinan’ın İstanbul’daki ustalık eserlerinden Süleymaniye Camii ve Külliyesini tanıtıyor. Betimlemeyi ve tartışma paragrafı yazmayı öğreneceğiz.',
  strateji: [
    dSK('🔭', 'Strateji: Genelden özele oku', 'Bütün, sonra ayrıntı', `<div class="kural">Betimleyici metinlerde yazar çoğu zaman önce bütünü, sonra ayrıntıları anlatır. Okurken bir “zoom” yaptığını düşün: uzak görünüş → bina → iç mekân → ayrıntı.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Önce Haliç’ten bakınca tepedeki silüeti anlatılıyor. Sonra avlu, kubbe ve minareler… En sonunda pencerelerden süzülen ışık. Yazar beni adım adım içeri götürüyor!”</div>`, ['dusun', 'Betimleme okuru bir yolculuğa çıkarır.']),
    dHR('anahtar', 'kavram', '🕌 Süleymaniye', 'Süleymaniye ile ilgili bilgileri kavram haritasına yerleştir.', ['Mimarı=Mimar Sinan', 'Şehir=İstanbul', 'Yapı türü=külliye', 'Öne çıkan özellik=büyük kubbe'], ['Ankara', 'saray'])
    ,
    dMC('sozvar', '“Külliye” ne demektir?', ['Cami çevresinde medrese, kütüphane, aşevi gibi yapılardan oluşan yapı topluluğu', 'Tek bir minare', 'Bir tür halı', 'Saray bahçesi'], ['Doğru.', 'Hayır.', 'Hayır.', 'Hayır.'])
  ],
  alistirma: [
    dSN('betimleme', 'Cümle hangi duyuya sesleniyor?', ['Görme', 'İşitme', 'Dokunma'], [['Kubbenin altında yüzlerce pencereden ışık süzülüyordu.', 0], ['Avludaki şadırvanın şırıltısı yankılanıyordu.', 1], ['Mermer sütunlar serin ve pürüzsüzdü.', 2], ['Martıların çığlıkları minarelerin etrafında dolaşıyordu.', 1]]),
    dKN('betimleme', bCUM('Süleymaniye’de Bir Sabah', ['Haliç’ten bakınca Süleymaniye, tepede oturan bir dev gibi görünür.', 'Avluya girdiğimde mermer taşların serinliği ayaklarıma işledi.', 'İçeride kubbe, gökyüzü kadar yüksek ve geniş görünüyordu.', 'Yüzlerce pencereden süzülen ışık, halıların üzerine altın lekeler düşürüyordu.']), 'Hangi cümlede <b>dokunma</b> duyusuna seslenilmiştir? Duyuyu seç, sonra cümleye dokun.', ['Dokunma', 'Görme', 'İşitme', 'Koklama'], 1, '“mermer taşların serinliği ayaklarıma işledi” dokunma duyusuna seslenir.'),
    dSN('tartisma', 'Cümle hangi bölüme aittir?', ['Görüş', 'Gerekçe / kanıt', 'Karşı görüşe cevap'], [['Bence tarihî yapıların çevresinde yeni binalar yapılmamalıdır.', 0], ['Çünkü yüksek binalar şehrin tarihî silüetini bozar.', 1], ['Örneğin Süleymaniye’nin görüntüsü yüzyıllardır İstanbul’un simgesidir.', 1], ['Her ne kadar şehirlerin büyümesi gerekse de tarihî dokuyu korumak zorundayız.', 2]]),
    dIS('sanat', 'Betimlemede <b>benzetme</b> yapılan sözleri içeren kelimelere dokun.', 'Kubbe, gökyüzüne açılmış dev bir şemsiye {gibi} yükseliyordu. Minareler dört nöbetçi {gibi} avluyu bekliyordu. Pencereler ışığı içeri çağırıyordu.', 'İki “gibi” benzetme kurar. Son cümlede ise kişileştirme vardır (pencerelerin ışığı çağırması).'),
    dDY('betimleme', 'İfadeleri değerlendir.', [['Betimlemede beş duyudan yararlanılabilir.', true], ['Betimleme yalnızca görme duyusuna seslenir.', false, 'İşitme, dokunma, koklama gibi duyulara da seslenebilir.'], ['Betimlemede genelden özele gitmek okurun zihninde düzen kurar.', true]]),
    dAC('betimleme', 'Gördüğün tarihî bir yapıyı (cami, köprü, kale, han…) iki cümleyle betimle. En az iki duyuya seslen.', [[2, 'Görme', ['renk', 'isik', 'kubbe', 'tas', 'yuksek', 'genis', 'parli', 'gorun', 'bembeyaz', 'mavi'], 1], [2, 'Başka bir duyu', ['ses', 'yanki', 'serin', 'soguk', 'koku', 'kokusu', 'sirilti', 'pürüzsüz', 'puruzsuz', 'duyul'], 1], [1, 'Tarihî yapı', ['cami', 'kopru', 'kale', 'han', 'kervansaray', 'medrese', 'saray', 'bedesten'], 1]], 'Taş köprü, nehrin üzerinde gri bir yay gibi uzanıyordu. Altından akan suyun şırıltısı, köprünün taşlarında yankılanıyordu.')
  ],
  yazma: { baslik: 'Betimleme: Bir tarihî yapı', baslikIste: true, gorev: '<p>Gördüğün ya da fotoğraflarından tanıdığın bir tarihî yapıyı betimleyen bir <b>paragraf</b> yaz. İlk satıra başlık koy. Genelden özele git: önce yapının bütününü, sonra ayrıntılarını anlat. En az üç duyuya seslen ve bir <b>benzetme</b> kullan.</p>',
    plan: { okur: [['Gezi blogu', 'Canlı ve davet edici'], ['Sınıf arkadaşlarım', 'Gözlerinde canlansın']], fikir: ['Yapının adı ve yeri', 'Uzaktan görünüşü', 'Giriş ve avlu', 'İç mekân', 'Sesler ve kokular', 'Bende uyandırdığı duygu'], en: 4, not: 'Betimlemede ayrıntıların sırası önemlidir; okuru adım adım yapının içine götür.' },
    taslak: { min: 55, cumle: 5, kelAd: 'Betimleme sözcükleri', kelimeler: ['gibi', 'ışık', 'ses', 'serin', 'koku', 'yankı', 'renk'], kelEn: 3, baslatici: ['Uzaktan bakınca', 'Avluya girdiğimde', 'İçeride', 'Kulağıma', 'Bu yapı bana'] },
    ozk: ['Başlık yazdım.', 'Genelden özele doğru anlattım.', 'En az üç duyuya seslendim.', 'Bir benzetme kullandım.', 'Yazım ve noktalamayı kontrol ettim.'], dilAd: 'Dil: betimleme ve benzetme',
    model: 'Taşların Şiiri: Süleymaniye\nUzaktan bakınca Süleymaniye, İstanbul’un tepesinde oturan bilge bir dev gibi görünür. Avluya girdiğimde mermer taşların serinliği ayaklarıma işledi. Şadırvanın şırıltısı, kubbede yankılanan ayak seslerine karışıyordu. İçeride kubbe gökyüzü kadar yüksek, pencerelerden süzülen ışık altın renginde parlıyordu. Burnuma eski halıların ve taşın kokusu geldi. Bu yapı bana sabrın ve emeğin yüzyıllar boyu yaşayabileceğini düşündürdü.' }
};

/* ----------------------------- TEST SORULARI ----------------------------- */
MET7(TEMA74, 't4m1', 'Anadolu’da Kilim Demek', '2. kitap, s. 10–23', ['zitlik', 'siniflama', 'cikarim'], [
  M('zitlik', 'Hangi cümlede zıtlık bildiren bir yapı vardır?', ['Kilim sade görünür, oysaki her motif anlamlıdır.', 'Kilim yünden dokunur ve kök boyayla renklenir.', 'Ninem kilim dokudu.', 'Kilimin renkleri canlıdır.']),
  M('zitlik', '“Meğerse” sözcüğü hangi anlamı katar?', ['Beklenmedik bir durumun sonradan anlaşılması', 'Ekleme', 'Sebep', 'Örnek verme']),
  M('zitlik', 'Hangisi zıtlık bildirmez?', ['üstelik', 'oysaki', 'gelgelelim', '-A rağmen']),
  T('zitlik', '“Yorgun olmasına rağmen dokumaya devam etti.” cümlesinde zıtlık vardır.', true),
  M('siniflama', 'Hangisi geleneksel el sanatlarından biridir?', ['kilim', 'roman', 'senfoni', 'bale']),
  M('siniflama', 'Sınıflandırma yaparken ilk adım hangisidir?', ['Bir ölçüt belirlemek', 'Bilgileri ezberlemek', 'Rastgele gruplamak', 'Başlığı değiştirmek']),
  M('cikarim', '“Kilim, Anadolu kadınının dilsiz mektubudur.” sözüyle ne anlatılmak istenir?', ['Kadınlar duygularını motiflerle anlatır.', 'Kilimler mektupla gönderilir.', 'Kadınlar konuşamaz.', 'Kilim üzerine yazı yazılır.']),
  Y('zitlik', 'Boşluğa uygun zıtlık ifadesini yazınız: “Makine halısı çabuk üretilir; ………… kilim aylarca dokunur.”', ['oysaki', 'oysa', 'ama', 'fakat', 'ancak', 'gelgelelim'], ''),
  T('siniflama', 'Hat, tezhip ve minyatür klasik Türk sanatlarındandır.', true),
  A('zitlik', 'Geleneksel el sanatlarının günümüzdeki durumunu anlatan iki cümle yaz. İki farklı zıtlık yapısı kullan.', [[5, 'Zıtlık yapıları', ['oysa', 'ragmen', 'karsin', 'her ne kadar', 'gelgelelim', 'meger', 'yalniz', 'ken '], 2], [3, 'El sanatı', ['kilim', 'cini', 'ebru', 'bakir', 'el sanat', 'dokuma', 'usta'], 1], [2, 'İki cümle', ['^\\.[\\s\\S]*\\.'], 1]], 'El sanatları çok değerlidir; oysaki bu sanatları bilen ustalar azalıyor. Her ne kadar makineler hızlı üretse de el emeğinin yerini tutamaz.')
], [['KİLİM', 'Düz dokunan yaygı'], ['MOTİF', 'Süsleme deseni'], ['TEZGÂH', 'Dokuma aracı'], ['İLMEK', 'İpliğin düğümü'], ['YÜN', 'Koyun kılı'], ['KÖKBOYA', 'Bitkilerden elde edilen boya']]);

MET7(TEMA74, 't4m2', 'Geleneksel Türk Tiyatrosu', '2. kitap, s. 24–37', ['acikortuk', 'karsilastirma', 'siniflama'], [
  M('acikortuk', 'Hangisi örtük bir ifadedir?', ['Oyun bittiğinde dışarıda sabah olmuştu.', 'Oyun çok uzundu.', 'Oyunu beğendim.', 'Oyun saat sekizde başladı.']),
  M('acikortuk', 'Örtük ifadede anlam nasıl anlaşılır?', ['İpuçlarından çıkarım yapılarak', 'Doğrudan söylenerek', 'Sözlüğe bakarak', 'Hiç anlaşılmaz']),
  T('acikortuk', 'Mizah çoğu zaman ima yoluyla, yani örtük ifadeyle yapılır.', true),
  M('karsilastirma', 'Karagöz oyunu nerede oynanır?', ['Perde arkasında, tasvirlerle', 'Meydanda, gerçek oyuncularla', 'Sinemada', 'Radyoda']),
  M('karsilastirma', 'Meddahı diğer geleneksel tiyatro türlerinden ayıran özellik hangisidir?', ['Tek kişinin bütün karakterleri canlandırması', 'Perde kullanılması', 'Kuklaların kullanılması', 'Hiç konuşulmaması']),
  M('siniflama', 'Hangisi geleneksel Türk tiyatrosunun türlerinden değildir?', ['opera', 'Karagöz', 'ortaoyunu', 'meddah']),
  T('karsilastirma', 'Karagöz ve ortaoyununda iki ana karakter bulunur.', true),
  M('sozvar', 'Karagöz oyununda kullanılan deriden yapılmış figürlere ne ad verilir?', ['tasvir', 'kukla', 'maske', 'heykel']),
  Y('karsilastirma', 'Karagöz’ün karşısındaki, süslü konuşan karakterin adını yazınız.', ['Hacivat'], ''),
  A('karsilastirma', 'Meddah ile bugünkü stand-up gösterilerini iki cümleyle karşılaştır. Bir benzerlik ve bir farklılık yaz.', [[4, 'Benzerlik', ['ikisi de', 'gibi', 'benzer', 'ayni', 'tek kisi', 'de '], 1], [4, 'Farklılık', ['oysa', '=ise', 'daha', 'farkli', 'aksine', 'ama'], 1], [2, 'Konu', ['meddah', 'stand', 'gosteri', 'sahne'], 1]], 'Meddah da stand-up sanatçısı gibi sahnede tek başına seyirciyi güldürür. Meddah elinde mendil ve sopa ile hikâye anlatır; oysa stand-up sanatçısı çoğunlukla mikrofonla güncel konulardan söz eder.')
], [['KARAGÖZ', 'Gölge oyunu karakteri'], ['HACİVAT', 'Karagöz’ün arkadaşı'], ['MEDDAH', 'Tek başına hikâye anlatan sanatçı'], ['PERDE', 'Karagöz’ün oynandığı beyaz bez'], ['TASVİR', 'Deriden yapılmış figür'], ['ORTAOYUNU', 'Meydanda oynanan oyun']]);

MET7(TEMA74, 't4m3', 'Ebru: Türk Kâğıt Süsleme Sanatı (dinleme/izleme)', '2. kitap, s. 38–46', ['coklu', 'problemcozum', 'ozet'], [
  M('coklu', 'Bir videoda arka planda çalan sakin bir müziğin işlevi ne olabilir?', ['Huzurlu bir atmosfer oluşturmak', 'Bilgiyi tamamen değiştirmek', 'İzleyiciyi korkutmak', 'Sesi kapatmak']),
  M('coklu', 'Ekranda çıkan “battal ebru” yazısı ne işe yarar?', ['Yeni bir terimi vurgular.', 'Dikkati dağıtır.', 'Müziği değiştirir.', 'Videoyu bitirir.']),
  M('ozet', 'Ebru yapımında boyalar nereye serpilir?', ['Koyulaştırılmış suyun yüzeyine', 'Doğrudan kâğıda', 'Kumaşa', 'Tahtaya']),
  M('sozvar', 'Ebru suyunu koyulaştırmak için kullanılan madde hangisidir?', ['kitre', 'tuz', 'şeker', 'un']),
  M('problemcozum', 'Problem-çözüm metninde ilk adım hangisidir?', ['Problemi tanımlamak', 'Çözüm önermek', 'Sonucu değerlendirmek', 'Başlık koymak']),
  T('problemcozum', 'Problem-çözüm metninde önerilen çözümlerin uygulanabilir olması gerekir.', true),
  T('coklu', 'Yakın plan çekimler ayrıntıları görmemizi sağlar.', true),
  M('ozet', 'Ebru yapımında desen kâğıda nasıl aktarılır?', ['Kâğıt suyun üzerine yatırılarak', 'Fırça ile çizilerek', 'Kâğıt ütülenerek', 'Boyalar kâğıda dökülerek']),
  Y('sozvar', 'Ebrunun yapıldığı, içinde koyulaştırılmış su bulunan kabın adını yazınız.', ['tekne', 'ebru teknesi'], ''),
  A('problemcozum', 'Gençlerin geleneksel sanatlara ilgisinin az olması sorununa iki çözüm önerisi yaz ve birini gerekçelendir.', [[4, 'İki çözüm', ['atolye', 'kurs', 'video', 'sergi', 'festival', 'okul', 'sosyal medya', 'yarisma'], 2], [4, 'Gerekçe', ['cunku', 'nedeni', 'icin', 'sayesinde'], 1], [2, 'Konu', ['genc', 'sanat', 'ebru', 'cini', 'hat', 'kilim'], 1]], 'Okullarda ebru atölyeleri açılabilir ve sosyal medyada kısa tanıtım videoları paylaşılabilir. Bence atölyeler daha etkilidir; çünkü gençler sanatı kendi elleriyle deneyerek sever.')
], [['EBRU', 'Su üzerine boyayla yapılan sanat'], ['TEKNE', 'Ebru suyunun konduğu kap'], ['KİTRE', 'Suyu koyulaştıran madde'], ['FIRÇA', 'Boya serpmeye yarayan araç'], ['DESEN', 'Süsleme biçimi'], ['BİZ', 'Sivri uçlu araç']]);

MET7(TEMA74, 't4m4', 'Süleymaniye', '2. kitap, s. 47–57', ['betimleme', 'tartisma', 'sanat'], [
  M('betimleme', 'Süleymaniye Camii’nin mimarı kimdir?', ['Mimar Sinan', 'Mimar Kemaleddin', 'Sedefkâr Mehmet Ağa', 'Mimar Vedat Tek']),
  M('betimleme', '“Şadırvanın şırıltısı avluda yankılanıyordu.” cümlesi hangi duyuya seslenir?', ['İşitme', 'Görme', 'Dokunma', 'Tat alma']),
  T('betimleme', 'Betimlemede genelden özele gitmek okurun zihninde düzen kurar.', true),
  M('sanat', '“Kubbe, gökyüzüne açılmış dev bir şemsiye gibiydi.” cümlesinde hangi söz sanatı vardır?', ['Benzetme', 'Kişileştirme', 'Abartma', 'Konuşturma']),
  M('tartisma', 'Tartışma paragrafında karşı görüşe nasıl yaklaşılmalıdır?', ['Kabul edilip neden yetersiz olduğu gösterilmelidir.', 'Görmezden gelinmelidir.', 'Alay edilmelidir.', 'Hiç yazılmamalıdır.']),
  M('tartisma', 'Hangisi bir görüş cümlesidir?', ['Bence tarihî yapıların çevresi korunmalıdır.', 'Süleymaniye İstanbul’dadır.', 'Caminin dört minaresi vardır.', 'Külliyede medreseler bulunur.']),
  M('sozvar', '“Külliye” hangi anlamdadır?', ['Cami çevresindeki yapılar topluluğu', 'Tek bir oda', 'Bir tür çini', 'Minare']),
  T('tartisma', 'Tartışma paragrafında görüş, gerekçe ve kanıtla desteklenir.', true),
  Y('betimleme', 'Süleymaniye Camii hangi şehirdedir?', ['İstanbul'], ''),
  A('tartisma', '“Tarihî yapıların yakınına yüksek binalar yapılmalı mı?” sorusuna görüşünü yaz. Bir gerekçe ve bir karşı görüşe cevap ekle.', [[4, 'Görüş ve gerekçe', ['bence', 'bana gore', 'cunku', 'nedeni'], 2], [4, 'Karşı görüşe cevap', ['her ne kadar', 'ragmen', 'oysa', 'bazilari', 'diyenler', 'dusunenler', 'karsin'], 1], [2, 'Konu', ['tarihi', 'bina', 'yapi', 'silüet', 'siluet', 'sehir'], 1]], 'Bence tarihî yapıların yakınına yüksek binalar yapılmamalıdır; çünkü bu binalar şehrin tarihî görüntüsünü bozar. Her ne kadar şehirlerin büyümesi gerektiğini düşünenler olsa da yeni binalar başka alanlarda yapılabilir.')
], [['SİNAN', 'Ünlü Osmanlı mimarı'], ['KUBBE', 'Yarım küre biçimli çatı'], ['MİNARE', 'Caminin ince, uzun kulesi'], ['AVLU', 'Duvarla çevrili açık alan'], ['KÜLLİYE', 'Yapılar topluluğu'], ['ŞADIRVAN', 'Avludaki çeşme']]);
/* =====================================================================
   7. SINIF – 5. TEMA: OKUMA KÜLTÜRÜ (2. kitap, s. 66–115)
   Program: sayıların yazımı · tırnak işareti · kesme işareti · yay ayraç · köşeli ayraç
   zarflar (durum, zaman, miktar, yer-yön, soru) · istek işlevli yapılar (-sA, -sAnA, -A, keşke, bari…)
   anahtar kelime · yapılandırılmış özetleme · karşılaştırma · rapor, deneme
   ===================================================================== */
var TEMA75 = { no: 5, ad: 'Okuma Kültürü' };
Object.assign(KONULAR, {
  zarf: { a: 'Zarflar', g: 'Dil bilgisi', kz: 'DYS.7 Durum, zaman, miktar, yer-yön ve soru zarflarını ayırt eder ve kullanır.', on: 'Zarf fiilin, sıfatın ya da başka bir zarfın anlamını belirtir. Durum: hızlıca okudu. Zaman: dün okudu. Miktar: çok okudu. Yer-yön: içeri girdi. Soru: nasıl, ne zaman, ne kadar okudu?' },
  ayrac: { a: 'Yay ayraç ve köşeli ayraç', g: 'Noktalama', kz: 'T.Y.7.21 Yay ayraç ve köşeli ayracı işlevine uygun kullanır.', on: 'Yay ayraç ( ) açıklama, tarih ve yazar bilgisi için kullanılır: Nutuk (1927). Köşeli ayraç [ ] ayraç içinde yeniden ayraç gerekince ya da alıntıya eklenen açıklamayı göstermek için kullanılır.' },
  istek: { a: 'İstek bildiren yapılar', g: 'Dil bilgisi', kz: 'DYS.7 İstek işlevli dil yapılarını işlevine uygun kullanır.', on: '-sA (okusam), -sAnA (okusana), -(y)A (okuyalım), -Ar mIsIn (okur musun), keşke, ne olur, bari, bir de, dahi: istek, rica ve dilek bildirir.' },
  tirnakkesme: { a: 'Tırnak ve kesme işareti', g: 'Noktalama', kz: 'T.Y.7.21 Tırnak ve kesme işaretlerini işlevine uygun kullanır.', on: 'Tırnak: aktarılan söz ve eser adları (“Kitap okumak bir yolculuktur.”). Eser adına gelen ek kesmeyle ayrılır: “Çalıkuşu”nu okudum ya da Çalıkuşu’nu okudum.' },
  sayi: { a: 'Sayıların yazımı', g: 'Yazım', kz: 'T.Y.7.21 Sayıların yazım kurallarını uygular.', on: 'Yazıyla yazılan sayılar ayrı yazılır (yüz yirmi beş). Dört ve daha fazla basamaklı sayılar sondan üçlü gruplanır (12.500). Rakamla yazılan sayılara gelen ekler kesmeyle ayrılır (1923’te). Sıra sayıları 5. ya da beşinci; üleştirme sayıları beşer.' },
  anahtar: { a: 'Anahtar kelime', g: 'Okuma', kz: 'T.O.7.15 Metnin anahtar kelimelerini belirler.', on: 'Metinde sık geçen, konuyu taşıyan ve çıkarıldığında anlamın eksik kalacağı kelimeler anahtar kelimelerdir.' },
  ozetyap: { a: 'Yapılandırılmış özetleme', g: 'Okuma', kz: 'T.O.7.21 Yapılandırılmış özetleme yapar.', on: 'Bilgileri önemli ve önemsiz olarak sınıflandır, önemli bilgileri bir tabloya yerleştir, sonra kendi cümlelerinle sırayla birleştir.' }
});

/* ----------------------------- KONU KARTLARI ----------------------------- */
KONU_DERS.zarf = { a: 'Zarflar', ik: '🧭', kartlar: [
  dKart('Fiili anlatan kelimeler', ['dusun', 'Zarf, bir işin nasıl, ne zaman, ne kadar ve nereye yapıldığını söyler.'],
    `<table class="tbl5"><tr><th>Zarf türü</th><th>Soru</th><th>Örnek</th></tr>
      <tr><td>Durum</td><td>Nasıl?</td><td>Kitabı <i class="m">dikkatle</i> okudu.</td></tr>
      <tr><td>Zaman</td><td>Ne zaman?</td><td><i class="m">Akşam</i> kütüphaneye gitti.</td></tr>
      <tr><td>Miktar (azlık-çokluk)</td><td>Ne kadar?</td><td><i class="m">Çok</i> okur, <i class="m">az</i> konuşur.</td></tr>
      <tr><td>Yer-yön</td><td>Nereye?</td><td>Kütüphaneye <i class="m">içeri</i> girdi.</td></tr>
      <tr><td>Soru</td><td>—</td><td><i class="m">Nasıl</i> bu kadar hızlı okuyorsun?</td></tr></table>
     <div class="dikkat">Yer-yön zarfları ek almaz: “içeri girdi” (zarf) · “içeriye girdi” (isim, yönelme eki aldığı için zarf değildir).</div>`,
    dSN('zarf', 'Altı çizili zarfın türünü seç.', ['Durum', 'Zaman', 'Miktar', 'Yer-yön'], [['Kitabı <i class="alt">sessizce</i> okudu.', 0], ['<i class="alt">Yarın</i> kütüphaneye gideceğiz.', 1], ['Bu yaz <i class="alt">çok</i> kitap okudum.', 2], ['Kitapçıya <i class="alt">içeri</i> girdik.', 3], ['<i class="alt">Hızlı</i> okuma bazen anlamayı zorlaştırır.', 0], ['<i class="alt">Az</i> okuyan az bilir.', 2]]))
] };
KONU_DERS.ayrac = { a: 'Yay ayraç ve köşeli ayraç', ik: '( )', kartlar: [
  dKart('Ayraçların görevleri', ['mutlu', 'Ayraç, cümlenin içine küçük bir açıklama penceresi açar.'],
    `<table class="tbl5"><tr><th>İşaret</th><th>Görev</th><th>Örnek</th></tr>
      <tr><td rowspan="3">Yay ayraç ( )</td><td>Açıklama</td><td>Atatürk’ün en sevdiği kitaplardan biri Nutuk’tur <i class="k">(</i>1927<i class="k">)</i>.</td></tr>
      <tr><td>Eserin yazarı ya da tarihi</td><td>Çalıkuşu <i class="k">(</i>Reşat Nuri Güntekin<i class="k">)</i></td></tr>
      <tr><td>Alay, kinaye (!) · tereddüt (?)</td><td>Bu “kitap kurdu” <i class="k">(!)</i> bir sayfa okumadı.</td></tr>
      <tr><td>Köşeli ayraç [ ]</td><td>Ayraç içinde yeniden ayraç</td><td>Gazi <i class="k">(</i>Mustafa Kemal <i class="k">[</i>Atatürk<i class="k">]</i><i class="k">)</i></td></tr></table>`,
    dMC('ayrac', 'Hangi cümlede yay ayraç doğru kullanılmıştır?', ['Nutuk (1927) Atatürk’ün en önemli eserlerinden biridir.', 'Nutuk 1927 (Atatürk’ün) en önemli eseridir.', '(Nutuk) 1927 Atatürk’ün eseridir.', 'Nutuk 1927 Atatürk (’ün) eseridir.'], ['Doğru: tarih bilgisi ayraç içinde.', 'Ayraç yanlış yerde.', 'Eser adı ayraç içine alınmaz.', 'Ek ayraç içine alınmaz.']))
] };
KONU_DERS.istek = { a: 'İstek bildiren yapılar', ik: '🙏', kartlar: [
  dKart('Keşke, bari, ne olur…', ['dusun', 'İsteklerimizi anlatmanın pek çok yolu var.'],
    `<table class="tbl5"><tr><th>Yapı</th><th>Örnek</th></tr>
      <tr><td>-sA</td><td>Bu kitabı bir okusam!</td></tr>
      <tr><td>-sAnA</td><td>Şu kitabı bana versene.</td></tr>
      <tr><td>-(y)A</td><td>Hep birlikte okuyalım.</td></tr>
      <tr><td>-Ar mIsIn</td><td>Bu kitabı bana önerir misin?</td></tr>
      <tr><td>keşke</td><td>Keşke daha erken okumaya başlasaydım.</td></tr>
      <tr><td>bari</td><td>Bari bir sayfa oku.</td></tr>
      <tr><td>ne olur / bir de</td><td>Ne olur bana da anlat. · Bir de şunu oku.</td></tr></table>`,
    dIS('istek', 'İstek bildiren yapılara dokun.', '{Keşke} bu kitabı daha önce okusaydım. Bana da bir sayfa {okusana}! Kütüphaneye hep birlikte {gidelim}. Kitabını bana {verir} misin?', 'keşke, okusana (-sana), gidelim (-a istek), verir misin (-ar mısın) istek bildirir.'))
] };
KONU_DERS.tirnakkesme = { a: 'Tırnak ve kesme işareti', ik: '❝', kartlar: [
  dKart('Aktarılan söz ve eser adları', ['mutlu', 'Bir yazarın sözünü aktarırken onun sözlerine dokunmayız; tırnak içine alırız.'],
    `<div class="kural"><b>Tırnak işareti:</b> Başkasından aynen aktarılan sözler ve vurgulanmak istenen eser adları tırnak içine alınır.</div>
     <div class="ornek"><b>Örnek</b>Öğretmenim bize <i class="k">“</i>Okuyan insan bin hayat yaşar.<i class="k">”</i> derdi.<br><i class="k">“</i>Küçük Prens<i class="k">”</i>i üç günde bitirdim.</div>
     <div class="kural"><b>Kesme işareti:</b> Özel adlara (kişi, eser, kurum) gelen ekleri ayırır: Ömer Seyfettin<i class="k">’</i>in hikâyeleri · Millî Kütüphane<i class="k">’</i>ye gittik.</div>
     <div class="dikkat">Tırnak içindeki eser adına gelen ek kesmeyle ayrılmaz: “Küçük Prens”i (doğru).</div>`,
    dSN('tirnakkesme', 'Yazım doğru mu?', ['Doğru', 'Yanlış'], [['Ömer Seyfettin’in kitapları', 0], ['Millî Kütüphaneye gittik.', 1, 'Kurum adı: Millî Kütüphane’ye.'], ['“Küçük Prens”i okudum.', 0], ['Ahmet Haşim’in şiirleri', 0], ['Dede Korkutu okudum.', 1, 'Eser adına gelen ek ayrılır: Dede Korkut’u.']]))
] };
KONU_DERS.sayi = { a: 'Sayıların yazımı', ik: '🔢', kartlar: [
  dKart('Rakam mı, yazı mı?', ['dusun', 'Sayılar da yazım kurallarına uyar.'],
    `<table class="tbl5"><tr><th>Kural</th><th>Örnek</th></tr>
      <tr><td>Yazıyla yazılan sayılar ayrı</td><td>yüz yirmi beş, iki bin yirmi altı</td></tr>
      <tr><td>Dört ve fazla basamak sondan üçlü gruplanır</td><td>12.500 kitap, 1.250.000 okur</td></tr>
      <tr><td>Rakama gelen ek kesmeyle ayrılır</td><td>1923’te, 5’inci kat</td></tr>
      <tr><td>Sıra sayısı</td><td>3. ya da üçüncü (<s>3.üncü</s> yanlış)</td></tr>
      <tr><td>Üleştirme sayısı yazıyla</td><td>ikişer kitap, beşer sayfa</td></tr></table>`,
    dSN('sayi', 'Yazım doğru mu?', ['Doğru', 'Yanlış'], [['yüzelli kitap', 1, 'Ayrı yazılır: yüz elli.'], ['12.500 kitap', 0], ['1950’de açıldı', 0], ['2.nci kat', 1, '2. ya da ikinci.'], ['onar sayfa', 0], ['1950de', 1, 'Kesme gerekir: 1950’de.']]))
] };
KONU_DERS.anahtar = { a: 'Anahtar kelime', ik: '🗝️', kartlar: [
  dKart('Metni açan kelimeler', ['mutlu', 'Anahtar kelimeler metnin kapısını açar.'],
    `<div class="kural">Anahtar kelime bulmak için: 1. Başlığa bak. 2. Sık tekrar eden kelimeleri işaretle. 3. Sor: “Bu kelime çıkarsa metin anlaşılır mı?”</div>
     <div class="ornek"><b>Örnek</b>Kütüphaneler hakkındaki bir metnin anahtar kelimeleri: kütüphane, kitap, bilgi, paylaşım, okur.</div>`,
    dCK('anahtar', '“Kütüphanelerin tarihi” konulu bir metnin anahtar kelimeleri hangileri olabilir?', ['kütüphane', 'el yazması', 'kitap', 'futbol', 'bilgi', 'pazar'], [0, 1, 2, 4], ['Konunun kendisi.', 'Eski kütüphanelerin temel kaynağı.', 'Konuyla doğrudan ilgili.', 'İlgisiz.', 'Kütüphanenin amacı.', 'İlgisiz.']))
] };
KONU_DERS.ozetyap = { a: 'Yapılandırılmış özetleme', ik: '🧾', kartlar: [
  dKart('Tabloyla özetle', ['dusun', 'Önce sınıflandır, sonra yaz!'],
    `<table class="tbl5"><tr><th>Adım</th><th>Ne yaparım?</th></tr><tr><td>1. Oku</td><td>Metnin konusunu belirlerim.</td></tr><tr><td>2. Sınıflandır</td><td>Bilgileri “önemli” ve “önemsiz” olarak ayırırım.</td></tr><tr><td>3. Tabloya yerleştir</td><td>Kim? Ne? Neden? Nasıl? Sonuç?</td></tr><tr><td>4. Yaz</td><td>Önemli bilgileri kendi cümlelerimle, sırasıyla birleştiririm.</td></tr></table>`,
    dSN('ozetyap', 'Bilgi özette yer almalı mı?', ['Önemli (özete alınır)', 'Önemsiz (alınmaz)'], [['Yazarın kitap okumayı alışkanlık hâline getirmesi', 0], ['Kitabının kapağının mavi olması', 1], ['Okumanın ona kazandırdıkları', 0], ['O gün havanın yağmurlu olması', 1], ['Okuma alışkanlığı kazanmak için önerileri', 0]]))
] };

/* ----------------------------- METİNLER ----------------------------- */
DERS.t5m1 = { ik: '🧑‍🏫', kart: ['zarf', 'ayrac'],
  giris: '“Çocuklar Soruyor İlber Hoca Cevaplıyor: Gazi Mustafa Kemal Atatürk” soru-cevap biçiminde yazılmış bir metin. Atatürk’ün okumaya verdiği önemi konuşacak, zarfları ve ayraçları öğreneceğiz.',
  strateji: [
    dSK('❓', 'Strateji: Soru-cevap metnini oku', 'Soruyu oku, cevabı tahmin et', `<div class="kural">Soru-cevap biçimindeki metinlerde önce soruyu oku, cevabı kendin tahmin et; sonra metindeki cevapla karşılaştır.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Soru: Atatürk çocukken kitap okumayı sever miydi? Tahminim: Evet, çünkü çok bilgili bir liderdi. Cevabı okuyunca tahminimin doğru çıktığını, üstelik binlerce kitap okuduğunu öğreniyorum.”</div>`, ['dusun', 'Soru sormak, öğrenmenin ilk adımıdır.']),
    dMC('cikarim', 'Atatürk’ün okumaya verdiği önemi en iyi gösteren davranış hangisi olabilir?', ['Savaş yıllarında bile yanında kitap taşıması', 'Hiç kütüphane kurmaması', 'Yalnızca gazete okuması', 'Kitapları hediye etmemesi'], ['Doğru.', 'Tersine, Atatürk kütüphanelere önem vermiştir.', 'Yeterli değil.', 'Bilgi yok.']),
    dES('ayrac', 'Ayraç içindeki bilginin türünü eşleştir.', [['Nutuk (1927)', 'Eserin tarihi'], ['Çalıkuşu (Reşat Nuri Güntekin)', 'Eserin yazarı'], ['Bu “kitap sever” (!) bir sayfa okumadı.', 'Alay, kinaye'], ['Atatürk (1881-1938)', 'Doğum ve ölüm yılları']])
  ],
  alistirma: [
    dSN('zarf', 'Altı çizili zarfın türünü seç.', ['Durum', 'Zaman', 'Miktar', 'Soru'], [['Atatürk kitapları <i class="alt">dikkatle</i> okurdu.', 0], ['<i class="alt">Geceleri</i> geç saatlere kadar okurdu.', 1], ['<i class="alt">Çok</i> okur, okuduklarının kenarına notlar alırdı.', 2], ['<i class="alt">Nasıl</i> bu kadar çok okuyabildi?', 3], ['Satırların altını <i class="alt">özenle</i> çizerdi.', 0]]),
    dIS('zarf', '<b>Zaman zarflarına</b> dokun.', 'Atatürk {sabahları} erken kalkardı. Önemli kararlarını {önce} kitaplardan araştırır, {sonra} uygulardı. {Şimdi} onun kütüphanesi Anıtkabir’de korunuyor.', 'sabahları, önce, sonra, şimdi fiillerin zamanını bildirir.'),
    dBS('ayrac', 'Doğru işareti seç.', 'Atatürk[[ (|, |: ]]1881-1938[[) |, |: ]]binlerce kitap okumuştur. Ünlü eseri Nutuk[[ (|, |; ]]1927[[) |, |; ]]Türk tarihinin önemli belgelerindendir.', 'Doğum-ölüm yılları ve eserin tarihi yay ayraç içinde verilir.'),
    dKN('cikarim', bCUM('Soru-Cevap', ['Soru: Atatürk hangi konularda kitap okurdu?', 'Cevap: Tarihten dile, ekonomiden askerlik sanatına kadar çok farklı alanlarda okurdu.', 'Okuduklarının kenarına notlar alır, önemli yerlerin altını çizerdi.', 'Bu notlar onun nasıl derinlemesine düşündüğünü gösterir.']), 'Atatürk’ün <b>okuma biçimi</b> hakkında bilgi veren cümle hangisidir? Seç, sonra cümleye dokun.', ['Notlar alarak, dikkatle okuması', 'Hızlıca göz gezdirmesi', 'Yalnızca tek bir konuda okuması', 'Kitapları hiç bitirmemesi'], 2, 'Kenara not alması ve altını çizmesi dikkatli, derinlemesine okuduğunu gösterir.'),
    dDY('zarf', 'İfadeleri değerlendir.', [['Zarflar fiilin anlamını belirtir.', true], ['“İçeriye girdi.” cümlesinde “içeriye” yer-yön zarfıdır.', false, 'Yönelme eki aldığı için isimdir; “içeri girdi” olsaydı zarf olurdu.'], ['“Nasıl” bir soru zarfı olabilir.', true]]),
    dAC('zarf', 'Kendi okuma alışkanlığını anlatan iki cümle yaz. En az bir durum, bir zaman ve bir miktar zarfı kullan.', [[2, 'Zaman zarfı', ['aksam', 'sabah', 'gece', 'her gun', 'yarin', 'dun', 'simdi', 'once', 'sonra', 'hafta sonu'], 1], [2, 'Miktar zarfı', ['=cok', '=az', 'biraz', 'daha', 'en ', 'fazla', 'pek'], 1], [1, 'Durum zarfı', ['dikkatle', 'sessizce', 'hizli', 'yavas', 'ozenle', 'severek', 'keyifle', 'merakla'], 1]], 'Akşamları yatmadan önce kitabımı keyifle okurum. Hafta sonları ise daha çok okuyorum.')
  ],
  yazma: { baslik: 'Soru-cevap metni: Bir okurla söyleşi', baslikIste: true, gorev: '<p>Çok kitap okuyan bir arkadaşınla ya da bir aile büyüğünle okuma alışkanlığı üzerine kısa bir <b>soru-cevap metni</b> yaz. İlk satıra başlık koy. En az üç soru sor. Cevaplarda <b>zarf</b> kullan; bir yerde bir kitabın yazarını ya da tarihini <b>yay ayraç</b> içinde ver.</p>',
    plan: { okur: [['Okul dergisi', 'Söyleşi köşesi'], ['Sınıf panosu', 'İlgi çekici']], fikir: ['Ne zaman okumaya başladı?', 'Ne kadar okuyor?', 'Nasıl okuyor?', 'En sevdiği kitap', 'Önerileri', 'Kapanış'], en: 4, not: 'Soru-cevap metninde sorular kısa ve açık, cevaplar bilgi verici olmalıdır.' },
    taslak: { min: 50, cumle: 6, kelAd: 'Zarflar', kelimeler: ['her gün', 'akşamları', 'çok', 'dikkatle', 'keyifle', 'yavaş yavaş', 'nasıl', 'ne zaman'], kelEn: 2, baslatici: ['Soru:', 'Cevap:', 'Ne zaman', 'Nasıl', 'En sevdiğin kitap'], kontrol: [['Yay ayraç kullandın', '\\(', 1], ['En az üç soru sordun', '\\?', 3]] },
    ozk: ['Başlık yazdım.', 'En az üç soru sordum.', 'Cevaplarda zarf kullandım.', 'Yay ayracı doğru kullandım.', 'Yazım ve noktalamayı kontrol ettim.'], dilAd: 'Dil: zarflar ve ayraç',
    model: 'Ablamla Okuma Söyleşisi\nSoru: Kitap okumaya ne zaman başladın?\nCevap: Daha ilkokuldayken her akşam annemle birlikte okurdum.\nSoru: Şimdi ne kadar okuyorsun?\nCevap: Her gün en az yarım saat, hafta sonları ise çok daha fazla okuyorum.\nSoru: En sevdiğin kitap hangisi?\nCevap: Çalıkuşu (Reşat Nuri Güntekin). Onu yavaş yavaş, keyifle okudum.' }
};

DERS.t5m2 = { ik: '📖', kart: ['istek', 'tirnakkesme'],
  giris: '“Kitap” okumanın insana kazandırdıklarını ve kitapla kurulan özel bağı anlatıyor. İstek bildiren yapıları, tırnak ve kesme işaretini öğreneceğiz.',
  strateji: [
    dSK('🗝️', 'Strateji: Anahtar kelimelerle oku', 'Konuyu taşıyan kelimeler', `<div class="kural">Okurken her paragrafta bir iki anahtar kelimeyi işaretle. Sonunda bu kelimeleri birleştirerek metnin ana düşüncesini bul.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“1. paragraf: dost. 2. paragraf: yolculuk, hayal. 3. paragraf: düşünce, özgürlük. Birleştirince: Kitap, insanı hayal ve düşünce yolculuğuna çıkaran bir dosttur.”</div>`, ['dusun', 'Anahtar kelimeler ana düşünceye giden yolu gösterir.']),
    dCK('anahtar', 'Kitap okumanın faydalarını anlatan bir metinde hangileri anahtar kelime olabilir?', ['hayal gücü', 'düşünme', 'dost', 'kahvaltı', 'kelime hazinesi', 'trafik'], [0, 1, 2, 4], ['İlgili.', 'İlgili.', 'Kitap insanın dostudur.', 'İlgisiz.', 'Okumanın kazandırdığı.', 'İlgisiz.']),
    dMC('anafikir', '“Kitap, insanı yerinden kalkmadan dünyayı dolaştıran sihirli bir halıdır.” cümlesiyle anlatılmak istenen nedir?', ['Kitaplar insana farklı yerleri ve hayatları tanıtır.', 'Kitaplar halıdan yapılır.', 'Okumak yorucudur.', 'Seyahat etmek gereksizdir.'], ['Doğru: benzetme yoluyla anlatılmış.', 'Gerçek anlama takılmış.', 'İlgisi yok.', 'Yanlış yorum.'])
  ],
  alistirma: [
    dSN('istek', 'Cümlede hangi istek yapısı kullanılmış?', ['-sA / keşke (dilek)', '-sAnA (rica, emir)', '-(y)A (öneri)'], [['Keşke her gün bir saat okuyabilsem.', 0], ['Şu kitabı bana versene.', 1], ['Haydi, kütüphaneye gidelim.', 2], ['Bu kitabı bir okusam!', 0], ['Bana da okusana.', 1]]),
    dBS('istek', 'Uygun istek yapısını seç.', '[[Keşke|Çünkü|Ama]] bu kitabı daha önce okusaydım. Hep birlikte bir okuma kulübü [[kuralım|kurduk|kuracaktık]]. [[Bari|Ayrıca|Oysa]] her gün on sayfa oku.', '“keşke” dilek, “-alım” öneri, “bari” en azından yapılması istenen şeyi bildirir.'),
    dSN('tirnakkesme', 'Yazım doğru mu?', ['Doğru', 'Yanlış'], [['Sait Faik’in hikâyeleri', 0], ['“Küçük Ağa”yı bitirdim.', 0], ['Çalıkuşunu okudum.', 1, 'Eser adına gelen ek kesmeyle ayrılır: Çalıkuşu’nu.'], ['Yazar “Kitap bir dosttur.” demiş.', 0], ['Yazar kitap bir dosttur demiş.', 1, 'Aynen aktarılan söz tırnak içine alınmalı.']]),
    dKN('anafikir', bCUM('Bir Okurun Günlüğü', ['Bu yaz ilk kez bir kitabı bir solukta bitirdim.', 'Kahramanla birlikte dağlara tırmandım, denizleri aştım.', 'Kitabı kapattığımda sanki uzun bir yolculuktan dönmüştüm.', 'Anladım ki kitaplar, insanı yerinden kalkmadan dünyayı dolaştırır.']), 'Metnin ana düşüncesini veren cümle hangisidir? Seç, sonra cümleye dokun.', ['Kitaplar insana yeni dünyalar açar.', 'Yazın dağa tırmanılır.', 'Denizler geniştir.', 'Kitap bir günde okunmalıdır.'], 3, 'Son cümle, yaşanan deneyimden çıkarılan genel yargıyı verir.'),
    dDY('tirnakkesme', 'İfadeleri değerlendir.', [['Aynen aktarılan sözler tırnak içine alınır.', true], ['Tırnak içindeki eser adına gelen ek kesmeyle ayrılır: “Küçük Prens”’i.', false, 'Tırnaktan sonra gelen ek kesmesiz yazılır: “Küçük Prens”i.'], ['Yazar adlarına gelen ekler kesmeyle ayrılır.', true]]),
    dAC('istek', 'Bir arkadaşına kitap okumayı öneren iki cümle yaz. En az iki farklı istek yapısı kullan (keşke, -sana, -alım, bari, -ar mısın…).', [[3, 'İstek yapıları', ['keske', 'sana', 'alim', 'elim', 'bari', 'misin', 'ne olur', 'bir de'], 2], [2, 'Kitapla ilgili', ['kitap', 'oku', 'sayfa', 'kutuphane', 'roman', 'hikaye'], 1]], 'Bu romanı mutlaka okusana; çok seveceğine eminim. Haftaya birlikte kütüphaneye gidelim ve yeni kitaplar seçelim.')
  ],
  yazma: { baslik: 'Deneme: Kitap benim için…', baslikIste: true, gorev: '<p>“Kitap benim için…” cümlesiyle başlayan kısa bir <b>deneme</b> yaz. İlk satıra başlık koy. Kitapla ilgili düşüncelerini samimi bir dille anlat. Bir yazarın ya da büyüğünün sözünü <b>tırnak içinde</b> aktar ve en az bir <b>istek yapısı</b> kullan.</p>',
    plan: { okur: [['Okul dergisi', 'Samimi ve düşündürücü'], ['Kendim', 'İçten']], fikir: ['Kitap benim için ne?', 'İlk sevdiğim kitap', 'Okumanın bana kazandırdıkları', 'Bir alıntı', 'Okumayan biri için dileğim', 'Sonuç'], en: 4, not: 'Deneme, bir konudaki kişisel düşüncelerin samimi bir dille, sohbet eder gibi anlatıldığı yazıdır.' },
    taslak: { min: 55, cumle: 5, kelAd: 'İstek yapıları', kelimeler: ['keşke', 'bari', 'okusana', 'okuyalım', 'ne olur', 'okusak'], kelEn: 1, baslatici: ['Kitap benim için', 'İlk kez', 'Bir yazar', 'Keşke', 'Kısacası'], kontrol: [['Bir sözü tırnak içinde aktardın', '[“"][^”"]{3,}[”"]', 1]] },
    ozk: ['Başlık yazdım.', 'Kitapla ilgili kişisel düşüncelerimi yazdım.', 'Bir sözü tırnak içinde aktardım.', 'İstek yapısı kullandım.', 'Samimi bir dil kullandım.'], dilAd: 'Dil: istek yapıları ve tırnak işareti',
    model: 'Sessiz Dostum\nKitap benim için hiç sıkılmayan, hiç kırılmayan sessiz bir dosttur. İlk kez bir romanı bitirdiğimde sanki uzun bir yolculuktan dönmüş gibiydim. Okudukça yeni kelimeler öğrendim, başka insanların hayatlarını anladım. Öğretmenim bir gün bize “Okuyan insan bin hayat yaşar.” demişti. Keşke herkes bu sihri bir kez tatsa. Kısacası kitap, kapısı her zaman açık bir evdir.' }
};

DERS.t5m3 = { ik: '🏛️', kart: ['sayi', 'anahtar'],
  giris: '“Küçük Şeylerin Hikâyesi: Kütüphaneler” bir dinleme/izleme metni. Kütüphanelerin tarihini dinleyecek, sayıların yazımını ve anahtar kelimeleri bulmayı öğreneceğiz.',
  strateji: [
    dSK('📝', 'Strateji: Sayıları ve kavramları not al', 'Bilgi notu', `<div class="kural">Bilgilendirici bir video izlerken iki sütun kullan: 🔢 Sayılar ve tarihler · 🗝️ Anahtar kavramlar.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Videoda çok eski kütüphanelerden, kil tabletlerden ve el yazmalarından söz ediliyor. Sayılar sütunuma rakamları, kavramlar sütunuma ‘kil tablet’, ‘el yazması’, ‘matbaa’ yazıyorum.”</div>`, ['dusun', 'Sayılar ve kavramlar bilgilendirici metnin iskeletidir.']),
    dSR('ozet', 'Yazılı bilginin saklanma biçimlerini tarih sırasına diz.', ['Kil tabletler', 'El yazması kitaplar', 'Matbaada basılan kitaplar', 'E-kitaplar ve dijital arşivler']),
    dMC('sozvar', '“Arşiv” ne demektir?', ['Belge ve kayıtların düzenli olarak saklandığı yer', 'Bir tür kitap kapağı', 'Okuma salonu', 'Yazar adı'], ['Doğru.', 'Hayır.', 'Hayır.', 'Hayır.'])
  ],
  alistirma: [
    dSN('sayi', 'Yazım doğru mu?', ['Doğru', 'Yanlış'], [['15.000 kitap', 0], ['onbeş bin kitap', 1, 'Ayrı yazılır: on beş bin.'], ['1923’te açıldı', 0], ['3.üncü kat', 1, '3. ya da üçüncü.'], ['beşer kitap', 0], ['iki bin yirmi altı', 0]]),
    dBS('sayi', 'Doğru yazımı seç.', 'Kütüphanede [[12.500|12500|12,500]] kitap var. Kütüphane [[1950’de|1950de|1950 de]] açıldı. Okuma salonu [[ikinci|2.nci|2.inci]] kattadır. Her öğrenci [[ikişer|iki|ikiler]] kitap ödünç alabilir.', 'Dört basamaklı sayılar noktayla gruplanır; rakama gelen ek kesmeyle ayrılır; sıra ve üleştirme sayıları doğru yazılır.'),
    dCK('anahtar', 'Kütüphanelerin tarihini anlatan bir videonun anahtar kelimeleri hangileridir?', ['kil tablet', 'el yazması', 'matbaa', 'dondurma', 'okur', 'stadyum'], [0, 1, 2, 4], ['İlgili.', 'İlgili.', 'İlgili.', 'İlgisiz.', 'İlgili.', 'İlgisiz.']),
    dMC('gorsel', 'Grafiğe göre aşağıdakilerden hangisi <b>söylenebilir</b>?', ['E-kitap ödünç alma sayısı yıllar içinde artmıştır.', 'Basılı kitap tamamen bırakılmıştır.', '2024’te e-kitap okunmamıştır.', 'E-kitap basılı kitaptan her zaman fazladır.'], ['200 → 500 → 900.', 'Grafikte basılı kitap bilgisi yok.', '2024’te 500.', 'Basılı kitapla ilgili veri yok.'], 'Grafik yalnızca kendi gösterdiğini söyler.', bGR('Bir okul kütüphanesinde e-kitap ödünç alma (örnek veri)', [['2022', 200], ['2024', 500], ['2026', 900]], 'adet')),
    dDY('sayi', 'İfadeleri değerlendir.', [['Dört ve daha fazla basamaklı sayılar sondan üçlü gruplanabilir.', true], ['Yazıyla yazılan sayılar bitişik yazılır: yüzelli.', false, 'Ayrı yazılır: yüz elli.'], ['Rakamla yazılan sayılara gelen ekler kesmeyle ayrılır.', true]]),
    dAC('sayi', 'Okulunun ya da semtinin kütüphanesini tanıtan iki cümle yaz. Bir sayıyı rakamla (ekiyle birlikte), bir sayıyı yazıyla yaz.', [[2, 'Rakam ve kesme', ['^\\d+[\'’][a-zçğıöşü]', '^\\d{1,3}\\.\\d{3}'], 1], [2, 'Yazıyla sayı', ['=iki', '=uc', '=dort', '=bes', '=on', '=yirmi', '=otuz', '=elli', '=yuz', '=bin'], 1], [1, 'Kütüphane', ['kutuphane', 'kitap', 'raf', 'okuma'], 1]], 'Okulumuzun kütüphanesi 2019’da açıldı. Kütüphanede yaklaşık iki bin kitap ve on beş bilgisayar var.')
  ],
  yazma: { baslik: 'Rapor: Okul kütüphanemiz', baslikIste: true, gorev: '<p>Okulunun kütüphanesini inceleyerek kısa bir <b>rapor</b> yaz. İlk satıra başlık koy. Kütüphanenin durumunu sayısal bilgilerle anlat, eksikleri belirt ve önerilerde bulun. Sayıların yazımına dikkat et.</p>',
    plan: { okur: [['Okul müdürüm', 'Resmî ve düzenli'], ['Kütüphane kulübü', 'Bilgi veren']], fikir: ['Kütüphanenin yeri ve açılış yılı', 'Kitap sayısı', 'Kullanım saatleri', 'Öğrencilerin ilgisi', 'Eksikler', 'Öneriler'], en: 4, not: 'Rapor nesnel bir dille yazılır: önce durum, sonra değerlendirme, en sonda öneriler.' },
    taslak: { min: 55, cumle: 5, kelAd: 'Rapor sözcükleri', kelimeler: ['incelendi', 'bulunmaktadır', 'öneri', 'sonuç olarak', 'tespit', 'yaklaşık'], kelEn: 2, baslatici: ['Okulumuzun kütüphanesi', 'Kütüphanede', 'İncelemede', 'Bu nedenle', 'Sonuç olarak'], kontrol: [['Rakamla bir sayı yazdın', '\\d', 1]] },
    ozk: ['Başlık yazdım.', 'Durumu sayısal bilgilerle anlattım.', 'Eksikleri belirttim.', 'Öneriler sundum.', 'Sayıları doğru yazdım.'], dilAd: 'Dil: rapor dili ve sayıların yazımı',
    model: 'Okul Kütüphanemiz Hakkında Rapor\nOkulumuzun kütüphanesi 2019’da açılmış olup giriş katında bulunmaktadır. Kütüphanede yaklaşık 2.400 kitap ve iki bilgisayar vardır. İncelemede, öğrencilerin özellikle macera ve bilim kitaplarına ilgi gösterdiği tespit edilmiştir. Ancak okuma salonunda yalnızca on iki sandalye vardır. Ayrıca kütüphane öğle arasında kapalıdır. Sonuç olarak oturma alanının genişletilmesi ve öğle arasında da açık tutulması önerilmektedir.' }
};

DERS.t5m4 = { ik: '🤝', kart: ['ozetyap', 'karsilastirma'],
  giris: '“Kitaplarla Kurulan Dostluk” kitapların insanlar arasında nasıl dostluklar kurduğunu anlatıyor. Yapılandırılmış özetlemeyi ve karşılaştırmayı öğreneceğiz.',
  strateji: [
    dSK('📊', 'Strateji: Önemli mi, önemsiz mi?', 'Bilgileri ayır', `<div class="kural">Her bilgiyi okurken “Bu bilgi olmasa metnin ana düşüncesi eksik kalır mı?” diye sor. Kalırsa önemli, kalmazsa ayrıntıdır.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“İki çocuğun aynı kitabı sevdiği için arkadaş olması önemli bir bilgi. Kitabın kapağının sarı olması ise ayrıntı; özete almayacağım.”</div>`, ['dusun', 'Her bilgi aynı ağırlıkta değildir.']),
    dSN('ozetyap', 'Bilgi önemli mi, ayrıntı mı?', ['Önemli', 'Ayrıntı'], [['İki çocuk aynı kitabı sevdikleri için arkadaş olur.', 0], ['Kitabın kapağı sarıdır.', 1], ['Birlikte bir okuma kulübü kurarlar.', 0], ['O gün okulda pilav çıkmıştır.', 1], ['Kulüp zamanla bütün okula yayılır.', 0]]),
    dMC('anafikir', '“Kitaplarla Kurulan Dostluk” başlığı neyi düşündürür?', ['Kitapların insanları bir araya getirebileceğini', 'Kitapların satıldığını', 'Kitapların kırılabildiğini', 'Dostlukların kısa sürdüğünü'], ['Doğru.', 'İlgisi yok.', 'İlgisi yok.', 'İlgisi yok.'])
  ],
  alistirma: [
    dHR('ozetyap', 'hikaye', '', 'Yapılandırılmış özet tablosunu doldur.', ['Kimler?|👤=İki öğrenci: Ece ve Arda', 'Ne oldu?|⚡=Aynı kitabı sevdikleri için tanıştılar', 'Ne yaptılar?|🛠️=Bir okuma kulübü kurdular', 'Sonuç?|✅=Kulüp bütün okula yayıldı'], ['Kitabın rengi sarıydı', 'Kavga ettiler']),
    dKN('ozetyap', bCUM('Okuma Kulübü', ['Ece ile Arda, kütüphanede aynı kitabı almak için uzandıklarında tanıştılar.', 'Kitabın kapağı sarıydı ve köşesi biraz yırtılmıştı.', 'Okuduktan sonra saatlerce kitap üzerine konuştular ve bir okuma kulübü kurdular.', 'Kısa sürede kulübe bütün sınıflardan öğrenciler katıldı.']), 'Hangi cümle özete <b>alınmamalıdır</b>? Seç, sonra o cümleye dokun.', ['Kitabın görünüşünü anlatan ayrıntı', 'Tanışma', 'Kulübün kurulması', 'Kulübün yayılması'], 1, 'Kapağın rengi ve yırtığı ana düşünceye katkı sağlamayan bir ayrıntıdır.'),
    dSN('karsilastirma', 'Özellik hangisine aittir?', ['Basılı kitap', 'E-kitap', 'İkisi de'], [['Sayfaları elle çevrilir, kâğıt kokusu vardır.', 0], ['Yüzlerce kitap tek bir cihazda taşınabilir.', 1], ['Bilgi ve hayal dünyası sunar.', 2], ['Pil bitince okunamaz.', 1], ['Okurlar arasında paylaşılabilir.', 2]]),
    dBS('karsilastirma', 'Uygun karşılaştırma ifadesini seç.', 'Basılı kitap [[da|ise|oysa]] e-kitap [[da|ise|oysa]] okuma zevki verir. E-kitap hafiftir; basılı kitap [[ise|de|gibi]] kâğıdın dokusunu hissettirir.', '“de… de” benzerlik, “ise” farklılık bildirir.'),
    dDY('ozetyap', 'İfadeleri değerlendir.', [['Yapılandırılmış özette bilgiler önce önemli ve önemsiz olarak ayrılır.', true], ['Özet asıl metinden uzun olabilir.', false, 'Özet her zaman asıl metinden kısadır.'], ['Özette bilgiler kendi cümlelerimizle verilir.', true]]),
    dAC('ozetyap', 'Okuduğun bir kitabı üç cümleyle özetle: kimler, ne oldu, nasıl sonuçlandı?', [[2, 'Kişiler', ['kahraman', 'cocuk', 'kiz', 'oglan', 'adli', 'adinda', 'ailesi'], 1], [2, 'Olay ve sonuç', ['sonunda', 'sonucta', 'en sonunda', 'bitti', 'basardi', 'buldu', 'anladi', 'ogrendi'], 1], [1, 'En az üç cümle', ['^\\.[\\s\\S]*\\.[\\s\\S]*\\.'], 1]], 'Kitapta Feride adında genç bir öğretmen Anadolu’nun farklı köylerinde görev yapar. Gittiği her yerde çocuklara sevgiyle öğretir ve birçok zorlukla karşılaşır. Sonunda yaşadıkları ona hayatı ve insanları daha iyi anlamayı öğretir.')
  ],
  yazma: { baslik: 'Kitap özeti ve önerisi', baslikIste: true, gorev: '<p>Okuduğun ve sevdiğin bir kitabın <b>yapılandırılmış özetini</b> yaz. İlk satıra kitabın adını ve yazarını (yay ayraç içinde) başlık olarak koy. Kimler, ne oldu, nasıl sonuçlandı sorularına cevap ver; ayrıntılara girme. Son cümlende kitabı neden önerdiğini yaz.</p>',
    plan: { okur: [['Okuma kulübü', 'Kitap önerisi'], ['Sınıf panosu', 'Kısa ve merak uyandıran']], fikir: ['Kitabın adı ve yazarı', 'Ana karakter', 'Temel olay', 'Gelişme', 'Sonuç', 'Neden öneriyorum?'], en: 4, not: 'Özette sonu söylemek istemiyorsan “Sonunu öğrenmek için kitabı okumalısınız!” diyebilirsin.' },
    taslak: { min: 60, cumle: 5, kelAd: 'Özet sözcükleri', kelimeler: ['kitapta', 'kahraman', 'sonunda', 'öneririm', 'çünkü', 'kısacası'], kelEn: 2, baslatici: ['Bu kitapta', 'Kahramanımız', 'Bir gün', 'Sonunda', 'Bu kitabı öneririm, çünkü'], kontrol: [['Başlıkta yay ayraç kullandın', '\\(', 1]] },
    ozk: ['Kitabın adını ve yazarını başlık olarak yazdım.', 'Kimler, ne oldu, nasıl sonuçlandı sorularını cevapladım.', 'Ayrıntılara girmedim.', 'Kendi cümlelerimi kullandım.', 'Kitabı neden önerdiğimi yazdım.'], dilAd: 'Dil: özet dili',
    model: 'Küçük Prens (Antoine de Saint-Exupéry)\nBu kitapta çölde uçağı bozulan bir pilot, başka bir gezegenden gelen Küçük Prens’le tanışır. Küçük Prens ona yolculuğu boyunca gittiği gezegenleri ve tanıştığı tuhaf yetişkinleri anlatır. Bir tilkiyle kurduğu dostluk, ona sevmenin ve sorumluluğun anlamını öğretir. Sonunda pilot, asıl önemli olanın gözle görülmediğini anlar. Bu kitabı öneririm, çünkü dostluk ve sevgi üzerine sade ama derin düşünceler sunuyor.' }
};

/* ----------------------------- TEST SORULARI ----------------------------- */
MET7(TEMA75, 't5m1', 'Çocuklar Soruyor İlber Hoca Cevaplıyor: Gazi Mustafa Kemal Atatürk', '2. kitap, s. 66–78', ['zarf', 'ayrac', 'cikarim'], [
  M('zarf', '“Atatürk kitapları dikkatle okurdu.” cümlesindeki zarf hangisidir?', ['dikkatle', 'kitapları', 'Atatürk', 'okurdu']),
  M('zarf', 'Hangi cümlede zaman zarfı vardır?', ['Akşam kütüphaneye gitti.', 'Çok kitap okudu.', 'Sessizce okudu.', 'İçeri girdi.']),
  M('zarf', '“Çok okuyan çok bilir.” cümlesindeki “çok” sözcüğü hangi zarftır?', ['Miktar zarfı', 'Zaman zarfı', 'Yer-yön zarfı', 'Soru zarfı']),
  T('zarf', '“İçeriye girdi.” cümlesinde “içeriye” yer-yön zarfıdır.', false, 'Ek aldığı için isimdir.'),
  M('ayrac', 'Hangi cümlede yay ayraç doğru kullanılmıştır?', ['Atatürk (1881-1938) okumayı çok severdi.', 'Atatürk 1881-1938 (okumayı) çok severdi.', '(Atatürk) okumayı severdi.', 'Atatürk okumayı (çok) (severdi).']),
  M('ayrac', 'Ayraç içinde yeniden ayraç gerektiğinde hangi işaret kullanılır?', ['Köşeli ayraç', 'Tırnak', 'Kısa çizgi', 'Noktalı virgül']),
  M('cikarim', 'Atatürk’ün okuduğu kitapların kenarına notlar alması neyi gösterir?', ['Dikkatli ve derinlemesine okuduğunu', 'Kitapları sevmediğini', 'Hızlı okuduğunu', 'Kitapları satmak istediğini']),
  T('cikarim', 'Soru-cevap biçimindeki metinlerde bilgi, sorulara verilen cevaplarla aktarılır.', true),
  Y('zarf', '“Nasıl bu kadar çok okuyabildi?” cümlesindeki soru zarfını yazınız.', ['nasıl'], ''),
  A('zarf', 'Okuma alışkanlığını anlatan iki cümle yaz. Bir durum zarfı ve bir zaman zarfı kullan, bunları parantez içinde belirt.', [[4, 'Zaman zarfı', ['aksam', 'sabah', 'gece', 'her gun', 'yarin', 'dun', 'simdi', 'once', 'sonra', 'hafta sonu'], 1], [4, 'Durum zarfı', ['dikkatle', 'sessizce', 'hizli', 'yavas', 'ozenle', 'severek', 'keyifle', 'merakla'], 1], [2, 'Belirtme', ['zarf'], 1]], 'Akşamları (zaman zarfı) kitap okurum. Kitabımı keyifle (durum zarfı) okurum.')
], [['ZARF', 'Fiilin anlamını belirten kelime'], ['AYRAÇ', 'Parantez'], ['NUTUK', 'Atatürk’ün büyük söylevi'], ['KÜTÜPHANE', 'Kitapların saklandığı yer'], ['NOT', 'Kısaca yazılan bilgi'], ['OKUR', 'Okuyan kişi']]);

MET7(TEMA75, 't5m2', 'Kitap', '2. kitap, s. 79–89', ['istek', 'tirnakkesme', 'anahtar'], [
  M('istek', 'Hangi cümlede istek bildiren bir yapı vardır?', ['Keşke daha çok okusaydım.', 'Dün kitap okudum.', 'Kitap masada.', 'Yarın okuyacağım.']),
  M('istek', '“Bari bir sayfa oku.” cümlesinde “bari” hangi anlamı katar?', ['En azından yapılması istenen bir şey', 'Kesinlik', 'Soru', 'Zıtlık']),
  M('istek', 'Hangisi “-sAnA” ekiyle kurulmuş bir rica cümlesidir?', ['Bana da okusana.', 'Hep birlikte okuyalım.', 'Keşke okusam.', 'Okur musun?']),
  M('tirnakkesme', 'Hangisinin yazımı doğrudur?', ['Çalıkuşu’nu okudum.', 'Çalıkuşunu okudum.', 'çalıkuşu’nu okudum.', 'Çalıkuşu nu okudum.']),
  M('tirnakkesme', 'Hangi cümlede tırnak işareti doğru kullanılmıştır?', ['Yazar “Kitap bir dosttur.” demiştir.', 'Yazar kitap “bir” dosttur demiştir.', '“Yazar” kitap bir dosttur demiştir.', 'Yazar kitap bir dosttur “demiştir.”']),
  T('tirnakkesme', 'Tırnak içindeki eser adına gelen ek kesmesiz yazılır: “Küçük Prens”i.', true),
  M('anahtar', 'Kitap okumanın faydalarını anlatan bir metnin anahtar kelimesi hangisi olamaz?', ['otobüs', 'hayal gücü', 'düşünme', 'kelime hazinesi']),
  T('anahtar', 'Anahtar kelimeler metnin konusunu taşır.', true),
  Y('istek', 'Boşluğa uygun istek sözcüğünü yazınız: “………… bu kitabı daha önce okusaydım.”', ['Keşke'], ''),
  A('tirnakkesme', 'Sevdiğin bir kitabın adını ve yazarını anarak iki cümle yaz. Yazar adına gelen eki kesmeyle ayır ve kitaptan ya da yazardan bir sözü tırnak içinde aktar.', [[4, 'Kesme işareti', ['^[A-ZÇĞİÖŞÜ][a-zçğıöşü]+\'[a-zçğıöşü]+'], 1], [4, 'Tırnak', ['^"[^"]{3,}"'], 1], [2, 'Kitap', ['kitap', 'roman', 'hikaye', 'yazar', 'okudum'], 1]], 'Sait Faik’in hikâyelerini çok seviyorum. Bir hikâyesinde “Bir insanı sevmekle başlar her şey.” der.')
], [['KİTAP', 'Basılı ya da yazılı eser'], ['DENEME', 'Kişisel düşüncelerin samimi anlatımı'], ['YAZAR', 'Eser yazan kişi'], ['ROMAN', 'Uzun öyküleyici eser'], ['KEŞKE', 'İstek bildiren söz'], ['ALINTI', 'Başka bir yerden aktarılan söz']]);

MET7(TEMA75, 't5m3', 'Küçük Şeylerin Hikâyesi: Kütüphaneler (dinleme/izleme)', '2. kitap, s. 90–99', ['sayi', 'anahtar', 'gorsel'], [
  M('sayi', 'Hangisinin yazımı doğrudur?', ['on beş bin', 'onbeş bin', 'onbeşbin', 'on beşbin']),
  M('sayi', 'Hangisinin yazımı yanlıştır?', ['1950de', '1950’de', '12.500', 'ikişer']),
  M('sayi', 'Hangisi üleştirme sayısıdır?', ['beşer', 'beşinci', 'beş', 'beşte bir']),
  T('sayi', 'Dört ve daha fazla basamaklı sayılar sondan üçlü gruplanabilir: 12.500.', true),
  M('anahtar', 'Kütüphanelerin tarihini anlatan bir metnin anahtar kelimesi hangisidir?', ['el yazması', 'futbol', 'dondurma', 'tatil']),
  M('ozet', 'Yazılı bilginin saklanma biçimlerinden en eskisi hangisidir?', ['Kil tablet', 'E-kitap', 'Matbaa baskısı', 'Gazete']),
  M('gorsel', 'Bir grafikte sütunlar yıllar içinde yükseliyorsa ne söylenebilir?', ['Gösterilen değer artmıştır.', 'Değer azalmıştır.', 'Değer aynı kalmıştır.', 'Grafik yanlıştır.']),
  M('sozvar', '“Arşiv” ne demektir?', ['Belgelerin düzenli saklandığı yer', 'Bir tür kalem', 'Kitap kapağı', 'Okuma gözlüğü']),
  Y('sayi', '“150” sayısını yazıyla yazınız.', ['yüz elli'], ''),
  A('sayi', 'Okul kütüphanenle ilgili iki cümle yaz. Bir cümlede rakamla yazılmış bir sayıya ek getirip kesmeyle ayır, diğerinde bir sayıyı yazıyla yaz.', [[4, 'Rakam ve kesme', ['^\\d+[\'’][a-zçğıöşü]'], 1], [4, 'Yazıyla sayı', ['=iki', '=uc', '=dort', '=bes', '=on', '=yirmi', '=otuz', '=elli', '=yuz', '=bin', '=alti', '=yedi', '=sekiz', '=dokuz'], 1], [2, 'Kütüphane', ['kutuphane', 'kitap', 'raf'], 1]], 'Kütüphanemiz 2018’de yenilendi. Rafta yüz elli yeni kitap var.')
], [['ARŞİV', 'Belge deposu'], ['TABLET', 'Üzerine yazı yazılan levha'], ['MATBAA', 'Basımevi'], ['RAF', 'Kitap konan bölme'], ['E-KİTAP', 'Dijital kitap'], ['KATALOG', 'Kitap listesi']]);

MET7(TEMA75, 't5m4', 'Kitaplarla Kurulan Dostluk', '2. kitap, s. 100–107', ['ozetyap', 'karsilastirma', 'anafikir'], [
  M('ozetyap', 'Yapılandırılmış özetlemede ilk adım hangisidir?', ['Metni okuyup konusunu belirlemek', 'Ayrıntıları çoğaltmak', 'Yorum eklemek', 'Başlığı değiştirmek']),
  M('ozetyap', 'Hangisi bir özette yer almamalıdır?', ['Kitabın kapağının rengi', 'Ana karakter', 'Temel olay', 'Sonuç']),
  T('ozetyap', 'Özet, asıl metinden kısa olmalıdır.', true),
  M('karsilastirma', 'Hangi cümlede farklılık bildirilmiştir?', ['E-kitap hafiftir; basılı kitap ise kâğıdın dokusunu hissettirir.', 'İkisi de okuma zevki verir.', 'Basılı kitap da e-kitap da bilgi sunar.', 'E-kitap da paylaşılabilir.']),
  M('karsilastirma', 'Hangisi benzerlik bildirir?', ['ikisi de', 'oysa', 'aksine', 'ise']),
  M('anafikir', 'Metnin ana düşüncesi hangisi olabilir?', ['Kitaplar insanlar arasında dostluk köprüsü kurabilir.', 'Kitaplar pahalıdır.', 'Kütüphaneler sessizdir.', 'E-kitap daha iyidir.']),
  T('anafikir', 'Ortak okuma deneyimleri arkadaşlıkları güçlendirebilir.', true),
  M('cikarim', 'Okuma kulübü kuran öğrenciler için hangisi söylenebilir?', ['Girişkendirler.', 'Bencildirler.', 'Okumayı sevmezler.', 'Yalnız kalmak isterler.']),
  Y('ozetyap', 'Özetin sonunda kullanılabilecek bir toparlama ifadesi yazınız.', ['kısacası', 'özetle', 'sonuç olarak', 'özet olarak'], ''),
  A('ozetyap', 'Bir arkadaşınla ortak bir kitap ya da okuma deneyimini iki cümleyle özetle.', [[4, 'Ortak deneyim', ['birlikte', 'arkadas', 'ikimiz', 'beraber', 'kulup'], 1], [4, 'Kitap', ['kitap', 'roman', 'hikaye', 'okuduk', 'okumak'], 1], [2, 'Sonuç', ['sonunda', 'boylece', 'kisacasi', 'bu sayede', 'sayesinde', 'dostlugumuz'], 1]], 'Arkadaşım Ece ile aynı romanı birlikte okuduk ve her akşam bölümleri konuştuk. Bu sayede hem kitabı daha iyi anladık hem de dostluğumuz güçlendi.')
], [['DOSTLUK', 'Sıcak arkadaşlık'], ['KULÜP', 'Ortak ilgi grubu'], ['ÖZET', 'Kısa anlatım'], ['OKUR', 'Okuyan kişi'], ['ÖNERİ', 'Tavsiye'], ['PAYLAŞIM', 'Bölüşme']]);
/* =====================================================================
   7. SINIF – 6. TEMA: HAK VE SORUMLULUKLAR (2. kitap, s. 116–167)
   Program: olumsuzluk işlevli yapılar (güya, ne fayda, ne… ne, -mAdAn) · sınırlama işlevli yapılar
   (-A kadar, -A dek, sadece, yalnız, ancak, fakat) · açık ve örtük, mecazlı ve dolaylı anlatım
   geçiş ve bağlantı ifadeleri · hikâye unsurları arasındaki ilişki · önceki noktalama ve yazım kuralları
   ===================================================================== */
var TEMA76 = { no: 6, ad: 'Hak ve Sorumluluklar' };
Object.assign(KONULAR, {
  olumsuzluk: { a: 'Olumsuzluk bildiren yapılar', g: 'Dil bilgisi', kz: 'DYS.7 Olumsuzluk işlevli dil yapılarını işlevine uygun kullanır.', on: 'değil, yok, -mA (gelme), -mAdAn (sormadan), ne… ne… (ne güldü ne konuştu), güya (sözde), ne fayda (yararı yok): bir yargıyı olumsuz kılar ya da olumsuz anlam katar.' },
  sinirlama: { a: 'Sınırlama bildiren yapılar', g: 'Dil bilgisi', kz: 'DYS.7 Sınırlama işlevli dil yapılarını işlevine uygun kullanır.', on: '-A kadar, -A dek, sadece, yalnız, yalnızca, ancak, fakat: bir durumu belli bir zamanla, yerle, kişiyle ya da koşulla sınırlar.' },
  dolayli: { a: 'Mecazlı ve dolaylı anlatım', g: 'Anlatım', kz: 'DYS.7 Açık ve örtük ifadeleri, mecazlı ve dolaylı anlatımı ayırt eder.', on: 'Dolaylı anlatımda düşünce doğrudan söylenmez; benzetme, örnek ya da hikâye yoluyla sezdirilir: “Adalet, bir ülkenin temelidir.”' },
  gecis: { a: 'Geçiş ve bağlantı ifadeleri', g: 'Anlatım', kz: 'T.Y.7 Uygun geçiş ve bağlantı ifadelerini kullanır.', on: 'Ekleme (ayrıca, üstelik), zıtlık (ancak, oysa), sebep-sonuç (çünkü, bu nedenle), örnekleme (örneğin), özetleme (kısacası), sıralama (ilk olarak, son olarak).' },
  unsur: { a: 'Hikâye unsurları ve ilişkileri', g: 'Okuma', kz: 'T.O.7 Hikâye unsurlarını belirler ve aralarındaki ilişkiyi ortaya koyar.', on: 'Kişi, yer, zaman, olay ve anlatıcı birbirini etkiler: Zaman ve yer olayları, olaylar da kişilerin duygularını değiştirir.' },
  tekrar: { a: 'Yazım ve noktalama tekrarı', g: 'Yazım', kz: 'T.Y.7.21 Daha önce işlenen yazım ve noktalama kurallarını uygular.', on: 'Noktalı virgül, üç nokta, eğik çizgi, kısa çizgi, yay ve köşeli ayraç, tırnak, kesme; ikileme ve pekiştirmelerin, sayıların yazımı.' }
});

/* ----------------------------- KONU KARTLARI ----------------------------- */
KONU_DERS.olumsuzluk = { a: 'Olumsuzluk bildiren yapılar', ik: '🚫', kartlar: [
  dKart('Hayır demenin yolları', ['dusun', 'Olumsuzluk yalnızca “değil” ile kurulmaz.'],
    `<table class="tbl5"><tr><th>Yapı</th><th>Örnek</th></tr>
      <tr><td>-mA</td><td>Haksızlığa göz yum<i class="m">ma</i>.</td></tr>
      <tr><td>değil / yok</td><td>Adalet bir lütuf <i class="m">değil</i>, haktır. · Adaletsiz yerde huzur <i class="m">yok</i>tur.</td></tr>
      <tr><td>-mAdAn</td><td>Dinle<i class="m">meden</i> karar verme.</td></tr>
      <tr><td>ne… ne…</td><td>Hükümdar <i class="m">ne</i> zengini <i class="m">ne</i> yoksulu kayırdı.</td></tr>
      <tr><td>güya</td><td><i class="m">Güya</i> herkese eşit davranıyordu. (sözde, aslında öyle değil)</td></tr>
      <tr><td>ne fayda</td><td>Sonradan pişman oldu, <i class="m">ne fayda</i>!</td></tr></table>
     <div class="dikkat">“ne… ne…” yapısında yüklem olumlu olur: <s>Ne geldi ne gitmedi.</s> → Ne geldi ne gitti.</div>`,
    dIS('olumsuzluk', 'Olumsuzluk bildiren yapılara dokun.', 'İyi bir yönetici {dinlemeden} hüküm vermez. Hükümdar {ne} zengini ne yoksulu kayırırdı. {Güya} herkes eşitti; ama bazıları hep önce geliyordu.', '-madan, ne… ne…, güya olumsuz anlam katar. (“vermez” de olumsuzdur.)'))
] };
KONU_DERS.dolayli = { a: 'Mecazlı ve dolaylı anlatım', ik: '🎭', kartlar: [
  dKart('Söylemeden anlatmak', ['dusun', 'Bilge kişiler çoğu zaman öğütlerini benzetmelerle verir.'],
    `<table class="tbl5"><tr><th>Doğrudan anlatım</th><th>Dolaylı / mecazlı anlatım</th></tr>
      <tr><td>Hükümdar adil olmalıdır.</td><td>Adalet, bir devletin temel taşıdır.</td></tr>
      <tr><td>Dikkatsiz konuşmak zarar verir.</td><td>Dil, insanın hem dostu hem düşmanıdır.</td></tr>
      <tr><td>Bilgili insan değerlidir.</td><td>Bilgi, karanlıkta yanan bir çıradır.</td></tr></table>
     <div class="kural">Dolaylı anlatımda okur, benzetmenin ya da sözün arkasındaki düşünceyi <b>çıkarır</b>.</div>`,
    dSN('dolayli', 'Anlatım doğrudan mı, dolaylı mı?', ['Doğrudan', 'Dolaylı'], [['Yöneticiler adil olmalıdır.', 0], ['Adalet, devlet ağacının köküdür.', 1], ['Konuşurken dikkatli ol.', 0], ['Dil, kılıçtan keskindir.', 1], ['Bilgi bir ışıktır; yolunu ancak o aydınlatır.', 1]]))
] };
KONU_DERS.sinirlama = { a: 'Sınırlama bildiren yapılar', ik: '📏', kartlar: [
  dKart('Nereye kadar? Kim için?', ['dusun', 'Sınırlama yapıları bir durumu belli bir çerçeveye koyar.'],
    `<table class="tbl5"><tr><th>Yapı</th><th>Örnek</th></tr>
      <tr><td>-A kadar / -A dek</td><td>Akşam<i class="m">a kadar</i> çalıştı. · Kapı<i class="m">ya dek</i> yürüdü.</td></tr>
      <tr><td>sadece / yalnız(ca)</td><td><i class="m">Sadece</i> bir dost istiyordu. · <i class="m">Yalnızca</i> sahibine güvenirdi.</td></tr>
      <tr><td>ancak</td><td>Hayvanlar <i class="m">ancak</i> sevgiyle eğitilir.</td></tr>
      <tr><td>fakat (sınırlayıcı)</td><td>Atı satabilirsin <i class="m">fakat</i> ona iyi bakılacağına emin olmalısın.</td></tr></table>
     <div class="dikkat">“yalnız” ve “ancak” zıtlık da bildirebilir; anlamı cümleden anlarız.</div>`,
    dSN('sinirlama', 'Altı çizili ifade sınırlama mı bildiriyor?', ['Sınırlama', 'Sınırlama değil'], [['Akşam<i class="alt">a kadar</i> tarlada çalıştı.', 0], ['Siyah İnci <i class="alt">sadece</i> sevgiyle davranana güvenirdi.', 0], ['Hava güzeldi <i class="alt">ve</i> yola çıktık.', 1], ['<i class="alt">Ancak</i> sabırla eğitilen at sakinleşir.', 0], ['Atlar <i class="alt">da</i> acı hisseder.', 1]]))
] };
KONU_DERS.unsur = { a: 'Hikâye unsurları ve ilişkileri', ik: '🗺️', kartlar: [
  dKart('Unsurlar birbirini etkiler', ['mutlu', 'Yer değişince olay, olay değişince kişi değişir.'],
    `<table class="tbl5"><tr><th>Unsur</th><th>Soru</th></tr><tr><td>👤 Kişiler</td><td>Kimler? Nasıl insanlar (ya da hayvanlar)?</td></tr><tr><td>📍 Yer · ⏳ Zaman</td><td>Nerede, ne zaman geçiyor?</td></tr><tr><td>⚡ Olay</td><td>Ne oluyor?</td></tr><tr><td>🗣️ Anlatıcı</td><td>Kim anlatıyor? (ben anlatıcı / o anlatıcı)</td></tr></table>
     <div class="ornek"><b>İlişki örneği</b>Siyah İnci, sevgi dolu bir çiftlikten (yer) sert bir arabacının yanına geçince (olay) korkmaya ve güvensizleşmeye başlar (kişinin duygusu).</div>`,
    dES('unsur', 'Unsuru soruyla eşleştir.', [['Kişi', 'Kimler?'], ['Yer', 'Nerede?'], ['Zaman', 'Ne zaman?'], ['Anlatıcı', 'Olayları kim anlatıyor?']]))
] };
KONU_DERS.gecis = { a: 'Geçiş ve bağlantı ifadeleri', ik: '🔗', kartlar: [
  dKart('Cümleleri birbirine bağla', ['mutlu', 'Bağlantı ifadeleri yazının köprüleridir.'],
    `<table class="tbl5"><tr><th>İşlev</th><th>İfadeler</th></tr>
      <tr><td>Ekleme</td><td>ayrıca, üstelik, bunun yanında</td></tr>
      <tr><td>Zıtlık</td><td>ancak, oysa, buna karşın</td></tr>
      <tr><td>Sebep-sonuç</td><td>çünkü, bu nedenle, dolayısıyla</td></tr>
      <tr><td>Örnekleme</td><td>örneğin, mesela</td></tr>
      <tr><td>Sıralama</td><td>ilk olarak, ardından, son olarak</td></tr>
      <tr><td>Özetleme</td><td>kısacası, sonuç olarak</td></tr></table>`,
    dSN('gecis', 'Altı çizili ifadenin işlevini seç.', ['Ekleme', 'Zıtlık', 'Sebep-sonuç', 'Örnekleme'], [['Her çocuğun eğitim hakkı vardır; <i class="alt">ayrıca</i> oyun hakkı da vardır.', 0], ['Haklarımızı biliriz; <i class="alt">ancak</i> sorumluluklarımızı unutmamalıyız.', 1], ['Çocuklar korunmalıdır; <i class="alt">çünkü</i> onlar geleceğimizdir.', 2], ['Bazı haklar temeldir; <i class="alt">örneğin</i> sağlık hakkı.', 3], ['Sözleşme imzalandı; <i class="alt">bu nedenle</i> devletler sorumluluk aldı.', 2]]))
] };
KONU_DERS.tekrar = { a: 'Yazım ve noktalama tekrarı', ik: '🔁', kartlar: [
  dKart('Bu yıl öğrendiklerimiz', ['mutlu', 'Bir yılın noktalama hazinesini bir arada görelim!'],
    `<table class="tbl5"><tr><th>İşaret / kural</th><th>Örnek</th></tr>
      <tr><td>Noktalı virgül</td><td>Ali, Can; Ece, Su gruplara ayrıldı.</td></tr>
      <tr><td>Üç nokta</td><td>Hey… Dur!</td></tr>
      <tr><td>Kısa çizgi (aralık)</td><td>2026-2027 öğretim yılı</td></tr>
      <tr><td>Eğik çizgi</td><td>No: 5/3 · 27/11/2026</td></tr>
      <tr><td>Yay ayraç / (!)</td><td>Tolstoy (1828-1910) · “şaka” (!)</td></tr>
      <tr><td>İkileme / pekiştirme</td><td>yavaş yavaş · tertemiz</td></tr></table>`,
    dSN('tekrar', 'Yazım doğru mu?', ['Doğru', 'Yanlış'], [['Tolstoy (1828-1910)', 0], ['yavaş, yavaş', 1, 'İkilemelerin arasına virgül konmaz.'], ['sap sağlam', 1, 'Pekiştirme bitişik: sapasağlam.'], ['2026-2027 öğretim yılı', 0], ['1989’da', 0], ['onbeş', 1, 'Ayrı yazılır: on beş.']]))
] };

/* ----------------------------- METİNLER ----------------------------- */
DERS.t6m1 = { ik: '📜', kart: ['olumsuzluk', 'dolayli'],
  giris: '“Kutadgu Bilig” Yusuf Has Hacib’in 11. yüzyılda yazdığı, “mutluluk veren bilgi” anlamına gelen eserinden alınmış bir metin. Adalet ve yöneticinin sorumluluklarını konuşacak; olumsuzluk yapılarını ve dolaylı anlatımı öğreneceğiz.',
  strateji: [
    dSK('🏺', 'Strateji: Eski metni bugüne taşı', 'Sözcükleri günümüz Türkçesiyle düşün', `<div class="kural">Eski bir metni okurken: 1. Bilmediğin sözcükleri bağlamdan tahmin et. 2. Her bölümün ana düşüncesini bugünün diliyle yaz. 3. “Bu öğüt bugün de geçerli mi?” diye sor.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Metinde hükümdarın adaletli olması gerektiği anlatılıyor. Bugünün diliyle: Yöneten kişi herkese eşit davranmalı. Bu öğüt sınıf başkanı seçerken bile geçerli!”</div>`, ['dusun', 'Bilgece sözler yüzyıllar geçse de eskimez.']),
    dMC('sozvar', '“Kutadgu Bilig” adı ne anlama gelir?', ['Mutluluk veren bilgi', 'Savaş sanatı', 'Kahramanlık destanı', 'Yolculuk kitabı'], ['Doğru.', 'Hayır.', 'Hayır.', 'Hayır.']),
    dES('dolayli', 'Eserdeki kişiyi sembolize ettiği kavramla eşleştir.', [['Kün Togdı (hükümdar)', 'Adalet'], ['Ay Toldı (vezir)', 'Devlet, talih'], ['Ögdülmiş (vezirin oğlu)', 'Akıl'], ['Odgurmış (derviş)', 'Akıbet (hayatın sonu)']])
  ],
  alistirma: [
    dSN('olumsuzluk', 'Cümlede hangi olumsuzluk yapısı var?', ['-mAdAn', 'ne… ne…', 'güya', 'ne fayda'], [['Halkı dinlemeden karar veren yönetici yanılır.', 0], ['Hükümdar ne zengini ne yoksulu kayırdı.', 1], ['Güya herkese eşit davranıyordu.', 2], ['Sonradan anladı ama ne fayda!', 3]]),
    dBS('olumsuzluk', 'Uygun olumsuzluk yapısını seç.', 'İyi bir yönetici halkını [[dinlemeden|dinleyerek|dinlediği için]] karar vermez. Adil hâkim [[ne|hem|ya]] zengini [[ne|hem|ya]] yoksulu kayırır. Haksızlık yapıp sonra pişman olmanın [[ne faydası var|faydası çok|çok yararı var]]?', '-madan, ne… ne… ve ne fayda olumsuz anlam taşır.'),
    dKN('dolayli', bCUM('Bilge Söz', ['Adalet, bir ülkenin temel taşıdır.', 'Temel sağlam olmazsa en güzel saray bile yıkılır.', 'Yönetici, halkına bir babanın çocuklarına baktığı gibi bakmalıdır.', 'Dil, insanın hem dostu hem düşmanıdır; ona dikkat et.']), 'Dilin <b>dolaylı</b> anlatıldığı cümle hangisidir? Anlamı seç, sonra cümleye dokun.', ['Söz, iyi kullanılırsa yarar, kötü kullanılırsa zarar verir.', 'Dil öğrenmek gerekir.', 'Dil konuşmaya yarar.', 'Dilin rengi kırmızıdır.'], 3, 'Dilin “hem dost hem düşman” olması, sözün yararlı ya da zararlı olabileceğini dolaylı anlatır.'),
    dSN('dolayli', 'Anlatım doğrudan mı, dolaylı mı?', ['Doğrudan', 'Dolaylı'], [['Yönetici adil olmalıdır.', 0], ['Adalet, devlet ağacının köküdür.', 1], ['Bilgi insana yol gösterir.', 0], ['Bilgi, karanlıkta yanan bir çıradır.', 1]]),
    dDY('olumsuzluk', 'İfadeleri değerlendir.', [['“Güya” sözcüğü “sözde, öyle görünse de değil” anlamı katar.', true], ['“Ne geldi ne gitmedi.” cümlesi doğru kurulmuştur.', false, '“ne… ne…” ile yüklem olumlu olur: Ne geldi ne gitti.'], ['“-mAdAn” eki olumsuzluk bildirir.', true]]),
    dAC('dolayli', 'İyi bir yöneticinin özelliklerini bir cümleyle doğrudan, bir cümleyle dolaylı (benzetme kullanarak) anlat.', [[2, 'Doğrudan anlatım', ['adil', 'esit', 'dinlemeli', 'durust', 'sorumlu', 'olmalidir', 'olmali'], 1], [2, 'Dolaylı / benzetme', ['gibi', 'kadar', 'tas', 'kok', 'isik', 'cinar', 'pusula', 'gunes'], 1], [1, 'Yönetici', ['yonetici', 'hukumdar', 'lider', 'baskan', 'yoneten'], 1]], 'İyi bir yönetici herkese eşit ve adil davranmalıdır. O, gemisini fırtınada bile doğru limana götüren bir kaptan gibidir.')
  ],
  yazma: { baslik: 'Değerlendirme yazısı: Adalet her yerde', baslikIste: true, gorev: '<p>“Adalet” kavramını günlük hayatından (sınıf, aile, oyun, spor) örneklerle değerlendiren bir <b>yazı</b> yaz. İlk satıra başlık koy. En az bir <b>dolaylı anlatım</b> (benzetme ya da bilgece bir söz) ve iki farklı <b>olumsuzluk yapısı</b> kullan.</p>',
    plan: { okur: [['Okul dergisi', 'Düşündürücü'], ['Sınıf arkadaşlarım', 'Örneklerle anlaşılır']], fikir: ['Adalet nedir?', 'Sınıfta adalet', 'Oyunda/sporda adalet', 'Adaletsizliğin sonuçları', 'Kutadgu Bilig’den bir düşünce', 'Sonuç'], en: 4, not: 'Değerlendirme yazısında bir kavramı kendi deneyimlerinle ve örneklerle tartarsın.' },
    taslak: { min: 60, cumle: 5, kelAd: 'Olumsuzluk yapıları', kelimeler: ['değil', 'yok', 'madan', 'meden', 'ne fayda', 'güya'], kelEn: 2, baslatici: ['Adalet', 'Örneğin', 'Dinlemeden', 'Ne… ne…', 'Kısacası'] },
    ozk: ['Başlık yazdım.', 'Adaleti günlük hayattan örneklerle değerlendirdim.', 'Dolaylı bir anlatım kullandım.', 'Olumsuzluk yapıları kullandım.', 'Yazım ve noktalamayı kontrol ettim.'], dilAd: 'Dil: olumsuzluk yapıları ve dolaylı anlatım',
    model: 'Adalet Her Yerde\nAdalet, yalnızca mahkemelerde değil, hayatımızın her yerinde gereklidir. Örneğin bir öğretmen, öğrencilerini dinlemeden karar verirse sınıfta güven kalmaz. Bir hakem de ne ev sahibini ne de konuk takımı kayırmalıdır. Kutadgu Bilig’de adaletin bir ülkenin temel taşı olduğu anlatılır. Temeli çürük bir ev nasıl ayakta duramazsa adaletsiz bir toplum da öyle dağılır. Kısacası adalet, birlikte yaşamanın en sağlam köprüsüdür.' }
};

DERS.t6m2 = { ik: '🐎', kart: ['sinirlama', 'unsur'],
  giris: '“Siyah İnci” Anna Sewell’in, bir atın gözünden hayvanlara gösterilen sevgiyi ve kötü muameleyi anlattığı romanından alınmış bir metin. Hayvan haklarını konuşacak, sınırlama yapılarını ve hikâye unsurlarının ilişkisini öğreneceğiz.',
  strateji: [
    dSK('🐴', 'Strateji: Anlatıcıyı tanı', 'Kim anlatıyor?', `<div class="kural">Okumaya başlarken sor: Olayları kim anlatıyor? Anlatıcı olayların içinde mi (ben), dışında mı (o)? Bu seçim okura ne hissettiriyor?</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Metin ‘Ben doğduğumda…’ diye başlıyor ve anlatan bir at! Olayları onun gözünden görünce, bir hayvanın neler hissettiğini daha iyi anlıyorum.”</div>`, ['dusun', 'Anlatıcı, olaylara açılan penceredir.']),
    dTH('tahmin', bAF(R7.t6, '🐎', 'Roman', 'Siyah İnci', 'Bir atın kendi ağzından hayat hikâyesi'), 'Olayları bir atın anlattığı bir romanda sence hangi konu öne çıkar?', ['Hayvanlara iyi ve kötü davranılmasının sonuçları', 'At yarışlarının kuralları', 'Çiftlik ekonomisi', 'Araba fabrikaları'], 'Bir hayvanın kendi ağzından anlatması, okurun onun duygularını anlamasını amaçlar.'),
    dHR('unsur', 'hikaye', '', 'Hikâye haritasını tamamla.', ['Kişi|👤=Siyah İnci adlı bir at', 'Anlatıcı|🗣️=Siyah İnci (ben anlatıcı)', 'Yer|📍=Çiftlikler ve şehir sokakları', 'Olay|⚡=Farklı sahiplerin yanında yaşadıkları', 'İleti|💡=Hayvanlara şefkatle davranılmalı'], ['Bir uzay gemisi', 'Hayvanlara sert davranılmalı'])
  ],
  alistirma: [
    dKN('unsur', bCUM('Yeni Sahip', ['İlk çiftliğimizde sahibim bana hep yumuşak sesle konuşurdu.', 'Sonra şehirde, arabacıya satıldım.', 'Arabacı beni sabahtan akşama kadar dinlenmeden çalıştırıyordu.', 'O günlerde insanlara olan güvenimi yavaş yavaş kaybettim.']), 'Yer ve olay değişikliğinin kahramanın duygusunu nasıl etkilediğini gösteren cümle hangisidir? Etkiyi seç, sonra cümleye dokun.', ['Güvenini kaybetmesi', 'Daha mutlu olması', 'Hiç değişmemesi', 'Arabacıyı sevmesi'], 3, 'Yeni yer ve kötü muamele, Siyah İnci’nin insanlara güvenini sarsmıştır.'),
    dIS('sinirlama', 'Sınırlama bildiren ifadelere dokun.', 'Arabacı onu sabahtan akşama {kadar} çalıştırdı. Siyah İnci {sadece} şefkatli sahiplerine güvenirdi. Yaralı at {ancak} uzun bir dinlenmeyle iyileşebilirdi.', '-a kadar, sadece, ancak bir durumu sınırlar.'),
    dBS('sinirlama', 'Uygun sınırlama ifadesini seç.', 'Atlar [[ancak|üstelik|çünkü]] sevgiyle eğitilirse güvenir. Çiftlik sahibi gün batana [[dek|ile|için]] atlara baktı. Bu ahıra [[yalnızca|ayrıca|hatta]] bakıcılar girebilir.', 'ancak, -a dek, yalnızca sınırlama bildirir.'),
    dSN('unsur', 'Bilgi hangi hikâye unsuruna ait?', ['Kişi', 'Yer', 'Anlatıcı', 'Olay'], [['Siyah İnci ve sahipleri', 0], ['Çiftlik ve şehir sokakları', 1], ['Olayları atın kendisinin anlatması', 2], ['Atın farklı sahiplere satılması', 3]]),
    dDY('sinirlama', 'İfadeleri değerlendir.', [['“-A kadar” ve “-A dek” zaman ya da yer sınırı bildirebilir.', true], ['“Ayrıca” sınırlama bildirir.', false, '“Ayrıca” ekleme bildirir.'], ['“Sadece” bir durumu tek bir şeyle sınırlar.', true]]),
    dAC('sinirlama', 'Evcil hayvan sahiplerinin sorumluluklarını anlatan iki cümle yaz. En az iki farklı sınırlama yapısı kullan.', [[3, 'Sınırlama yapıları', ['kadar', '=dek', 'sadece', 'yalniz', 'ancak', 'yalnizca'], 2], [2, 'Sorumluluk', ['bakmali', 'beslemeli', 'veteriner', 'sorumlu', 'ilgilen', 'temiz', 'mama', 'su '], 1]], 'Evcil hayvanlar ancak düzenli bakımla sağlıklı kalır. Onları sadece sevmek yetmez; akşama kadar aç ya da susuz bırakmamalıyız.')
  ],
  yazma: { baslik: 'Hikâye: Bir hayvanın gözünden', baslikIste: true, gorev: '<p>Bir hayvanın (kedi, köpek, kuş, at…) kendi ağzından, <b>ben anlatıcıyla</b> anlattığı kısa bir <b>öykü</b> yaz. İlk satıra başlık koy. Öykünde yer ya da olay değişikliğinin kahramanın duygularını nasıl etkilediğini göster. En az bir <b>sınırlama</b> yapısı kullan.</p>',
    plan: { okur: [['Okul dergisi', 'Duygulu'], ['Hayvan hakları panosu', 'Farkındalık oluşturan']], fikir: ['Ben kimim?', 'İlk yuvam', 'Değişen yer ya da olay', 'Duygularım nasıl değişti?', 'Bana iyi davranan biri', 'İletim'], en: 4, not: 'Ben anlatıcıyla yazarken her şeyi hayvanın gözünden anlat: “Ben…, benim…”' },
    taslak: { min: 70, cumle: 6, kelAd: 'Sınırlama yapıları', kelimeler: ['kadar', 'dek', 'sadece', 'yalnızca', 'ancak', 'yalnız'], kelEn: 1, baslatici: ['Benim adım', 'İlk yuvam', 'Bir gün', 'O günden sonra', 'Şimdi'], kontrol: [['Ben anlatıcı kullandın', '\\b(Ben|ben|benim|Benim|beni)\\b', 2]] },
    ozk: ['Başlık yazdım.', 'Ben anlatıcıyla yazdım.', 'Yer ya da olay değişikliğini anlattım.', 'Kahramanın duygularının değiştiğini gösterdim.', 'Sınırlama yapısı kullandım.'], dilAd: 'Dil: ben anlatıcı ve sınırlama',
    model: 'Pati’nin Kışı\nBenim adım Pati; bir sokak kedisiyim. İlk yuvam, bir fırının sıcak bacasının yanıydı. Fırıncı her sabah bana bir parça peynir bırakırdı. Bir gün fırın kapandı ve ben karlı sokaklarda yapayalnız kaldım. Akşama kadar bir kuytu aradım; kimse bana bakmıyordu bile. O günlerde insanlardan korkar oldum. Sonra küçük bir kız beni gördü, sadece bir battaniye ve bir kap su getirdi. Şimdi onun balkonunda, ancak sevginin verebileceği bir huzurla uyuyorum.' }
};

DERS.t6m3 = { ik: '🧒', kart: ['gecis'],
  giris: '“Çocuk Hakları Sözleşmesi” bir dinleme/izleme metni. Birleşmiş Milletler Çocuk Hakları Sözleşmesi’nde yer alan temel hakları ve bu haklarla birlikte gelen sorumlulukları öğrenecek, geçiş ve bağlantı ifadelerini kullanacağız.',
  strateji: [
    dSK('🎧', 'Strateji: Dinlerken kavram haritası', 'Hak → örnek → sorumluluk', `<div class="kural">Dinlerken bir kavram haritası çiz: ortaya “Çocuk Hakları”nı yaz; çevresine her hakkı, hakkın altına bir örnek ve bir sorumluluk ekle.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Eğitim hakkı: Her çocuk okula gidebilmeli. Sorumluluğum: Derslerime özen göstermek ve arkadaşlarımın öğrenmesine engel olmamak.”</div>`, ['dusun', 'Hak ve sorumluluk bir madalyonun iki yüzüdür.']),
    dHR('anahtar', 'kavram', '🧒 Çocuk Hakları', 'Hakları örnekleriyle kavram haritasına yerleştir.', ['Eğitim hakkı=okula gitmek', 'Sağlık hakkı=aşı ve tedavi', 'Oyun hakkı=dinlenmek, oynamak', 'Görüş bildirme hakkı=fikrini söylemek'], ['otomobil kullanmak', 'oy vermek']),
    dMC('sozvar', 'Birleşmiş Milletler Çocuk Hakları Sözleşmesi kaç yaşın altındaki herkesi çocuk kabul eder?', ['18', '12', '15', '21'], ['Doğru: 18 yaşın altındaki herkes çocuk sayılır.', 'Hayır.', 'Hayır.', 'Hayır.'])
  ],
  alistirma: [
    dSN('gecis', 'Altı çizili ifadenin işlevini seç.', ['Ekleme', 'Zıtlık', 'Sebep-sonuç', 'Özetleme'], [['Eğitim bir haktır; <i class="alt">üstelik</i> geleceğin anahtarıdır.', 0], ['Hakkımızı isteriz; <i class="alt">ancak</i> başkalarının hakkına da saygı duymalıyız.', 1], ['Çocuklar korunmalıdır; <i class="alt">bu nedenle</i> sözleşme hazırlanmıştır.', 2], ['<i class="alt">Kısacası</i> her hak bir sorumlulukla birlikte gelir.', 3]]),
    dBS('gecis', 'Uygun bağlantı ifadesini seç.', 'Her çocuğun oyun oynama hakkı vardır; [[ancak|üstelik|örneğin]] oynarken başkalarını rahatsız etmemelidir. Sağlık hakkı da temeldir; [[örneğin|ancak|oysa]] her çocuk aşılarını olabilmelidir. [[Kısacası|Çünkü|Oysa]] haklar ve sorumluluklar birbirini tamamlar.', 'ancak zıtlık, örneğin örnekleme, kısacası özetleme bildirir.'),
    dSN('cikarim', 'Hak mı, sorumluluk mu?', ['Hak', 'Sorumluluk'], [['Okula gidebilmek', 0], ['Okul eşyalarını özenle kullanmak', 1], ['Fikrini söyleyebilmek', 0], ['Başkalarının fikrine saygı göstermek', 1], ['Oyun oynayabilmek', 0]]),
    dKN('gecis', bCUM('Sınıf Sözleşmemiz', ['İlk olarak herkesin fikrini söyleme hakkı olduğunu kabul ettik.', 'Ayrıca konuşan arkadaşımızı sonuna kadar dinlemeyi kararlaştırdık.', 'Ancak bazen bu kurala uymakta zorlandık.', 'Kısacası haklarımızı korumak için sorumluluklarımızı da yerine getirmemiz gerektiğini anladık.']), 'Sınıfın karşılaştığı zorluk hangi cümlede <b>zıtlık</b> bildiren bir ifadeyle anlatılmıştır? İşlevi seç, sonra cümleye dokun.', ['Zıtlık', 'Ekleme', 'Özetleme', 'Sıralama'], 2, '“Ancak” ile başlayan cümle, kararlara rağmen yaşanan zorluğu anlatır.'),
    dDY('gecis', 'İfadeleri değerlendir.', [['“Üstelik” ekleme bildirir.', true], ['“Kısacası” sebep bildirir.', false, '“Kısacası” özetleme bildirir.'], ['“Bu nedenle” bir sonucu bağlar.', true]]),
    dAC('gecis', 'Bir çocuk hakkını ve bu hakla ilgili bir sorumluluğu anlatan iki cümle yaz. En az iki farklı bağlantı ifadesi kullan.', [[3, 'Bağlantı ifadeleri', ['ancak', 'ayrica', 'ustelik', 'cunku', 'bu nedenle', 'ornegin', 'kisacasi', 'oysa', 'dolayisiyla'], 2], [2, 'Hak ve sorumluluk', ['hak', 'sorumlu'], 2]], 'Her çocuğun eğitim hakkı vardır; çünkü eğitim geleceğin anahtarıdır. Ancak bu hakkın bir sorumluluğu da vardır: derslerimize özen göstermek.')
  ],
  yazma: { baslik: 'Afiş metni: Hakkım ve sorumluluğum', baslikIste: true, gorev: '<p>Okul panosu için “Haklarım ve Sorumluluklarım” konulu bir <b>afiş metni</b> yaz. İlk satıra başlık koy. En az üç hakkı ve her birine bağlı bir sorumluluğu yaz. En az üç farklı <b>bağlantı ifadesi</b> kullan.</p>',
    plan: { okur: [['Bütün okul', 'Kısa ve etkili'], ['Alt sınıflar', 'Anlaşılır']], fikir: ['Eğitim hakkı', 'Sağlık hakkı', 'Oyun hakkı', 'Görüş bildirme hakkı', 'Her hakka bağlı sorumluluk', 'Toparlayan slogan'], en: 4, not: 'Afiş metninde cümleler kısa olur. Bağlantı ifadeleri haklarla sorumlulukları birbirine bağlasın.' },
    taslak: { min: 50, cumle: 5, kelAd: 'Bağlantı ifadeleri', kelimeler: ['ancak', 'ayrıca', 'üstelik', 'çünkü', 'bu nedenle', 'kısacası', 'örneğin'], kelEn: 3, baslatici: ['Her çocuğun', 'Ancak', 'Ayrıca', 'Örneğin', 'Kısacası'] },
    ozk: ['Başlık yazdım.', 'En az üç hak yazdım.', 'Her hakka bir sorumluluk bağladım.', 'En az üç bağlantı ifadesi kullandım.', 'Yazım ve noktalamayı kontrol ettim.'], dilAd: 'Dil: geçiş ve bağlantı ifadeleri',
    model: 'Haklarım ve Sorumluluklarım\nHer çocuğun eğitim hakkı vardır; bu nedenle derslerime özenle hazırlanırım. Fikrimi özgürce söyleme hakkım var; ancak başkalarının fikrine de saygı gösteririm. Ayrıca oyun oynama hakkım var; oynarken kimseyi dışlamam. Sağlık hakkım için de temiz ve düzenli yaşarım; örneğin ellerimi sık sık yıkarım. Kısacası her hak, yanında bir sorumlulukla gelir.' }
};

DERS.t6m4 = { ik: '❓', kart: ['unsur', 'tekrar'],
  giris: '“Üç Soru” Lev Tolstoy’un, bir kralın hayatın en önemli üç sorusuna cevap aradığı öyküsü. Hikâye unsurlarını ve aralarındaki ilişkiyi inceleyecek, bu yıl öğrendiğimiz yazım ve noktalama kurallarını tekrar edeceğiz.',
  strateji: [
    dSK('🔎', 'Strateji: Sorudan cevaba', 'Öykünün sorusunu takip et', `<div class="kural">Öykü bir soruyla başlıyorsa okurken bir tablo tut: <b>Soru</b> · <b>Önerilen cevaplar</b> · <b>Öykünün verdiği cevap</b>.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Kral üç soru soruyor: En önemli zaman ne? En önemli kişi kim? En önemli iş ne? Bilginler farklı cevaplar veriyor ama hiçbiri kralı tatmin etmiyor. Asıl cevabı olaylar verecek gibi.”</div>`, ['dusun', 'Bazen cevabı sözler değil, olaylar verir.']),
    dHR('unsur', 'zincir', '', 'Öykünün olay zincirini tamamla.', ['Başlangıç=Kral üç soruya cevap arar.', 'Gelişme=Bilge bir kişiyi ziyaret eder, ona yardım eder.', 'Düğüm=Yaralı bir adamın hayatını kurtarır.', 'Çözüm=Soruların cevabını yaşayarak öğrenir.'], ['Kral sorularından vazgeçer.']),
    dMC('anafikir', 'Öykünün verdiği cevaba göre “en önemli zaman” hangisidir?', ['Şimdi', 'Gelecek yıl', 'Geçmiş', 'Hiçbir zaman'], ['Doğru: Tolstoy’un öyküsünde en önemli zaman “şimdi”dir.', 'Hayır.', 'Hayır.', 'Hayır.'])
  ],
  alistirma: [
    dKN('unsur', bCUM('Bilgenin Cevabı', ['Kral, bilgenin bahçesini kazarken yaralı bir adam koşarak geldi.', 'Kral onun yarasını sardı ve geceyi yanında geçirdi.', 'Sabah adam, aslında krala zarar vermek için geldiğini itiraf edip af diledi.', 'Bilge gülümsedi: “En önemli zaman şimdi, en önemli kişi yanındaki, en önemli iş ona iyilik yapmaktır.”']), 'Olayın kralın sorularına cevap olduğunu gösteren cümle hangisidir? Seç, sonra cümleye dokun.', ['Bilgenin sorulara verdiği son cevap', 'Kralın bahçe kazması', 'Adamın koşarak gelmesi', 'Kralın uyuması'], 3, 'Bilgenin sözleri, yaşanan olaydan çıkan cevabı açıkça ortaya koyar.'),
    dSN('unsur', 'Bilgi hangi hikâye unsuruna ait?', ['Kişi', 'Yer', 'Olay', 'Anlatıcı'], [['Kral ve bilge', 0], ['Bilgenin bahçesi', 1], ['Yaralı adamın hayatının kurtarılması', 2], ['Olayları dışarıdan anlatan “o” anlatıcı', 3]]),
    dIS('tekrar', 'Yazım ya da noktalama yanlışı olan kelimelere dokun.', 'Tolstoy 1828’de doğdu. Kral bilgenin yanına {yavaş,} yavaş yürüdü. Bahçe {sap} sağlam bir çitle çevriliydi. Öykü 1903’te yayımlandı.', 'İkilemelerin arasına virgül konmaz (yavaş yavaş); pekiştirmeler bitişik yazılır (sapasağlam). 1828’de ve 1903’te doğru yazılmıştır.'),
    dBS('tekrar', 'Doğru yazımı ya da işareti seç.', 'Tolstoy [[(1828-1910)|1828-1910)|(1828/1910)]] büyük bir yazardır. Öykünün kahramanları kral, bilge[[;|:|.]] yaralı adam, oğlu gibi kişilerdir. Kral [[yavaş yavaş|yavaş, yavaş|yavaşyavaş]] bahçeyi kazdı. Bahçe [[tertemiz|tert temiz|ter-temiz]] görünüyordu.', 'Doğum-ölüm yılları ayraç içinde, takımlar noktalı virgülle ayrılır; ikileme ayrı, pekiştirme bitişik yazılır.'),
    dDY('anafikir', 'İfadeleri değerlendir.', [['Öyküye göre en önemli kişi, o anda yanımızda bulunan kişidir.', true], ['Öyküde kral sorularının cevabını kitaplardan öğrenir.', false, 'Cevabı yaşadığı olaylardan öğrenir.'], ['Öykü, iyiliği ertelememek gerektiğini düşündürür.', true]]),
    dAC('anafikir', 'Senin için “en önemli zaman, en önemli kişi ve en önemli iş” nedir? Üç soruya kendi cevaplarını gerekçeleriyle yaz.', [[2, 'Üç cevap', ['zaman', 'kisi', 'is '], 2], [2, 'Gerekçe', ['cunku', 'icin', 'nedeni', 'sebebi'], 1], [1, 'Öyküyle bağ', ['simdi', 'yanimdaki', 'iyilik', 'yardim'], 1]], 'Benim için en önemli zaman şimdidir, çünkü geçmişi değiştiremem. En önemli kişi yanımdaki kişidir. En önemli iş ise ona yardım etmektir.')
  ],
  yazma: { baslik: 'Değerlendirme yazısı: Üç soruya benim cevabım', baslikIste: true, gorev: '<p>“Üç Soru” öyküsünü değerlendiren bir <b>yazı</b> yaz. İlk satıra başlık koy. Öykünün kısa bir özetini ver, öyküdeki cevaplara katılıp katılmadığını gerekçeleriyle anlat ve kendi hayatından bir örnek ver. Bu yıl öğrendiğin <b>noktalama işaretlerine</b> dikkat et: en az bir <b>yay ayraç</b> ve bir <b>noktalı virgül</b> kullan.</p>',
    plan: { okur: [['Okul dergisi', 'Kitap köşesi'], ['Öğretmenim', 'Düzenli ve gerekçeli']], fikir: ['Yazar ve öykü', 'Kısa özet', 'Öykünün cevapları', 'Katılıyor muyum?', 'Hayatımdan bir örnek', 'Sonuç'], en: 4, not: 'Değerlendirme yazısında önce eseri tanıt, sonra kendi düşünceni gerekçe ve örnekle yaz.' },
    taslak: { min: 70, cumle: 6, kelAd: 'Değerlendirme ifadeleri', kelimeler: ['bence', 'katılıyorum', 'çünkü', 'örneğin', 'kısacası', 'ancak'], kelEn: 2, baslatici: ['Tolstoy', 'Öyküde', 'Bence', 'Örneğin', 'Kısacası'], kontrol: [['Yay ayraç kullandın', '\\(', 1], ['Noktalı virgül kullandın', ';', 1]] },
    ozk: ['Başlık yazdım.', 'Öyküyü kısaca özetledim.', 'Görüşümü gerekçelendirdim.', 'Hayatımdan bir örnek verdim.', 'Yay ayraç ve noktalı virgül kullandım.'], dilAd: 'Dil: noktalama tekrarı ve değerlendirme',
    model: 'Şimdi, Yanımdaki, İyilik\nTolstoy (1828-1910) “Üç Soru” öyküsünde hayatın en önemli sorularına cevap arayan bir kralı anlatır. Kral, bilge bir kişinin yanında yaralı bir adamın hayatını kurtarır; cevabı da bu olaydan öğrenir. Öyküye göre en önemli zaman şimdi, en önemli kişi yanımızdaki kişidir. Bence bu cevaplar çok doğru; çünkü iyiliği ertelersek fırsatı kaçırabiliriz. Örneğin geçen hafta sınıfa yeni gelen bir arkadaşa hemen yardım ettim ve iyi bir dost kazandım. Kısacası öykü, hayatın anlamının küçük iyiliklerde saklı olduğunu gösteriyor.' }
};

/* ----------------------------- TEST SORULARI ----------------------------- */
MET7(TEMA76, 't6m1', 'Kutadgu Bilig', '2. kitap, s. 116–129', ['olumsuzluk', 'dolayli', 'sozvar'], [
  M('olumsuzluk', 'Hangi cümlede “ne… ne…” yapısı doğru kullanılmıştır?', ['Hükümdar ne zengini ne yoksulu kayırdı.', 'Hükümdar ne zengini ne yoksulu kayırmadı.', 'Hükümdar ne zengin kayırdı.', 'Hükümdar zengini ne kayırdı.']),
  M('olumsuzluk', '“Güya” sözcüğü hangi anlamı katar?', ['Sözde, aslında öyle olmadığı', 'Kesinlik', 'Sebep', 'Zaman']),
  M('olumsuzluk', 'Hangi cümlede “-mAdAn” eki vardır?', ['Dinlemeden karar verme.', 'Dinleyerek karar ver.', 'Dinlediği için karar verdi.', 'Dinleyince karar verdi.']),
  T('olumsuzluk', '“Ne fayda” sözü bir şeyin yararsız olduğunu anlatır.', true),
  M('dolayli', 'Hangi cümlede dolaylı anlatım vardır?', ['Adalet, bir ülkenin temel taşıdır.', 'Yönetici adil olmalıdır.', 'Herkese eşit davran.', 'Adaletli ol.']),
  T('dolayli', 'Dolaylı anlatımda düşünce benzetme ya da örnek yoluyla sezdirilir.', true),
  M('sozvar', '“Kutadgu Bilig” adı ne anlama gelir?', ['Mutluluk veren bilgi', 'Kahramanlık destanı', 'Savaş sanatı', 'Yolculuk kitabı']),
  M('sozvar', 'Kutadgu Bilig’in yazarı kimdir?', ['Yusuf Has Hacib', 'Kaşgarlı Mahmut', 'Yunus Emre', 'Ahmet Yesevi']),
  M('sozvar', 'Eserde hükümdar Kün Togdı hangi kavramı sembolize eder?', ['Adalet', 'Akıl', 'Talih', 'Akıbet']),
  A('dolayli', '“Bilgi” kavramını önce doğrudan, sonra dolaylı (benzetmeli) anlatan iki cümle yaz.', [[4, 'Doğrudan', ['bilgi', 'ogrenmek', 'yol gosterir', 'ise yarar', 'degerlidir', 'gereklidir'], 1], [4, 'Dolaylı / benzetme', ['gibi', 'kadar', 'isik', 'cira', 'anahtar', 'hazine', 'pusula', 'kandil'], 1], [2, 'İki cümle', ['^\\.[\\s\\S]*\\.'], 1]], 'Bilgi, insanın doğru kararlar vermesini sağlar. Bilgi, karanlık bir yolda insanın elinde yanan bir kandil gibidir.')
], [['ADALET', 'Hakkı gözetme'], ['HÜKÜMDAR', 'Devlet yöneticisi'], ['BİLGE', 'Çok bilen, akıllı kişi'], ['VEZİR', 'Hükümdarın yardımcısı'], ['ÖĞÜT', 'Nasihat'], ['KUTADGU', 'Mutluluk veren']]);

MET7(TEMA76, 't6m2', 'Siyah İnci', '2. kitap, s. 130–138', ['sinirlama', 'unsur', 'cikarim'], [
  M('sinirlama', 'Hangi cümlede sınırlama bildiren bir ifade vardır?', ['At akşama kadar çalıştı.', 'At çok yorgundu.', 'At ve sahibi yola çıktı.', 'At hızla koştu.']),
  M('sinirlama', 'Hangisi sınırlama bildirmez?', ['ayrıca', 'sadece', 'ancak', '-A dek']),
  T('sinirlama', '“Sadece” sözcüğü bir durumu tek bir şeyle sınırlar.', true),
  M('unsur', '“Siyah İnci” romanında olayları kim anlatır?', ['Siyah İnci adlı at', 'Arabacı', 'Çiftlik sahibi', 'Bir veteriner']),
  M('unsur', 'Ben anlatıcının özelliği hangisidir?', ['Olayları yaşayan kişi anlatır.', 'Olayları dışarıdan biri anlatır.', 'Hiç anlatıcı yoktur.', 'Olaylar yalnızca diyalogla verilir.']),
  M('cikarim', 'Kötü muamele gören bir atın insanlara güvenini kaybetmesi hangi unsurlar arasındaki ilişkiyi gösterir?', ['Olay ile kişinin duyguları', 'Yer ile zaman', 'Başlık ile yazar', 'Anlatıcı ile başlık']),
  M('anafikir', 'Romanın verdiği ileti hangisidir?', ['Hayvanlara şefkatle davranılmalıdır.', 'Atlar çok hızlıdır.', 'Şehir hayatı güzeldir.', 'Arabacılık kolay bir iştir.']),
  M('sozvar', '“Siyah İnci” romanının yazarı kimdir?', ['Anna Sewell', 'Lev Tolstoy', 'Jules Verne', 'Charles Dickens']),
  Y('sinirlama', 'Boşluğa uygun sınırlama ifadesini yazınız: “Yaralı at ………… uzun bir dinlenmeyle iyileşebilir.”', ['ancak', 'sadece', 'yalnızca', 'yalnız'], ''),
  A('sinirlama', 'Hayvan haklarıyla ilgili iki cümle yaz. İki farklı sınırlama yapısı kullan.', [[5, 'Sınırlama yapıları', ['kadar', '=dek', 'sadece', 'yalniz', 'ancak', 'yalnizca'], 2], [3, 'Hayvan hakları', ['hayvan', 'kedi', 'kopek', 'at ', 'kus', 'sahip', 'barinak'], 1], [2, 'İki cümle', ['^\\.[\\s\\S]*\\.'], 1]], 'Hayvanlar ancak sevgiyle büyütülürse insanlara güvenir. Sokak hayvanlarına sadece kışın değil, yıl boyunca su ve mama bırakmalıyız.')
], [['SİYAH İNCİ', 'Romanın kahramanı olan at'], ['ARABACI', 'At arabası süren kişi'], ['AHIR', 'Hayvanların barındığı yer'], ['ŞEFKAT', 'Sevgi ve koruma duygusu'], ['EYER', 'Atın sırtına konan oturak'], ['GEM', 'Atın ağzına takılan demir']]);

MET7(TEMA76, 't6m3', 'Çocuk Hakları Sözleşmesi (dinleme/izleme)', '2. kitap, s. 139–147', ['gecis', 'cikarim', 'anahtar'], [
  M('gecis', '“Hakkımızı isteriz; ancak başkalarının hakkına da saygı duymalıyız.” cümlesinde “ancak” hangi işlevdedir?', ['Zıtlık', 'Ekleme', 'Örnekleme', 'Özetleme']),
  M('gecis', 'Hangisi özetleme bildiren bir ifadedir?', ['kısacası', 'örneğin', 'üstelik', 'çünkü']),
  M('gecis', 'Hangi cümlede sebep-sonuç bildiren bir bağlantı ifadesi vardır?', ['Çocuklar korunmalıdır; bu nedenle sözleşme hazırlanmıştır.', 'Eğitim önemlidir; ayrıca sağlık da önemlidir.', 'Örneğin her çocuk okula gitmelidir.', 'Kısacası haklar önemlidir.']),
  T('gecis', '“Üstelik” ekleme bildirir.', true),
  M('cikarim', 'Aşağıdakilerden hangisi bir haktır?', ['Eğitim alabilmek', 'Okul eşyalarını özenle kullanmak', 'Başkalarını dinlemek', 'Kurallara uymak']),
  M('cikarim', 'Aşağıdakilerden hangisi bir sorumluluktur?', ['Başkalarının görüşüne saygı göstermek', 'Oyun oynayabilmek', 'Sağlık hizmeti alabilmek', 'Fikrini söyleyebilmek']),
  M('sozvar', 'Çocuk Hakları Sözleşmesi’ne göre kaç yaşın altındaki herkes çocuk sayılır?', ['18', '12', '15', '21']),
  T('cikarim', 'Her hak, yanında bir sorumluluk da getirir.', true),
  Y('gecis', 'Boşluğa örnek bildiren bir ifade yazınız: “Sağlık hakkı temeldir; ………… her çocuk aşılarını olabilmelidir.”', ['örneğin', 'mesela', 'söz gelimi', 'örnek olarak'], ''),
  A('gecis', 'Oyun oynama hakkını ve bu hakla ilgili bir sorumluluğu iki cümleyle anlat. Bir zıtlık ve bir sebep-sonuç ifadesi kullan.', [[4, 'Zıtlık', ['ancak', 'oysa', 'fakat', 'ama', 'buna karsin'], 1], [4, 'Sebep-sonuç', ['cunku', 'bu nedenle', 'dolayisiyla', 'bu yuzden'], 1], [2, 'Oyun hakkı', ['oyun', 'oyna'], 1]], 'Her çocuğun oyun oynama hakkı vardır; çünkü oyun hem bedeni hem zihni geliştirir. Ancak oynarken başkalarını rahatsız etmemeye dikkat etmeliyiz.')
], [['HAK', 'Bir kişiye ait olan yetki'], ['SORUMLULUK', 'Üstlenilen görev'], ['SÖZLEŞME', 'Anlaşma metni'], ['EĞİTİM', 'Öğretim, yetiştirme'], ['EŞİTLİK', 'Herkesin aynı haklara sahip olması'], ['ÖZGÜRLÜK', 'Hürriyet']]);

MET7(TEMA76, 't6m4', 'Üç Soru', '2. kitap, s. 148–158', ['unsur', 'tekrar', 'anafikir'], [
  M('unsur', '“Üç Soru” öyküsünün yazarı kimdir?', ['Lev Tolstoy', 'Anna Sewell', 'Ömer Seyfettin', 'Sait Faik']),
  M('anafikir', 'Öyküye göre en önemli kişi kimdir?', ['O anda yanımızda bulunan kişi', 'En zengin kişi', 'Kral', 'Bilge']),
  M('anafikir', 'Öyküye göre en önemli iş nedir?', ['Yanımızdaki kişiye iyilik yapmak', 'Zengin olmak', 'Savaş kazanmak', 'Kitap yazmak']),
  T('unsur', 'Öyküde kral, soruların cevabını yaşadığı olaylardan öğrenir.', true),
  M('tekrar', 'Hangisinin yazımı doğrudur?', ['yavaş yavaş', 'yavaş, yavaş', 'yavaşyavaş', 'yavaş-yavaş']),
  M('tekrar', 'Hangisinin yazımı yanlıştır?', ['sap sağlam', 'sapasağlam', 'tertemiz', 'yemyeşil']),
  M('tekrar', 'Hangi cümlede yay ayraç doğru kullanılmıştır?', ['Tolstoy (1828-1910) Rus yazardır.', 'Tolstoy 1828-1910 (Rus) yazardır.', '(Tolstoy) Rus yazardır.', 'Tolstoy Rus (yazardır).']),
  M('tekrar', 'Virgüllerle ayrılmış takımları ayırmak için hangi işaret kullanılır?', ['Noktalı virgül', 'Üç nokta', 'Eğik çizgi', 'Kısa çizgi']),
  Y('tekrar', 'Tarihi eğik çizgiyle yazınız: 23 Nisan 2027', ['23/04/2027', '23/4/2027'], ''),
  A('anafikir', 'Öyküdeki üç sorudan birine kendi cevabını ver ve bunu hayatından bir örnekle açıkla.', [[4, 'Cevap', ['en onemli', 'simdi', 'yanimdaki', 'iyilik', 'yardim', 'zaman', 'kisi'], 1], [4, 'Örnek', ['ornegin', 'mesela', 'gecen', 'bir gun', 'dun'], 1], [2, 'Gerekçe', ['cunku', 'icin', 'nedeni'], 1]], 'Benim için en önemli zaman şimdidir; çünkü yapılacak iyiliği ertelersek fırsat kaçar. Örneğin dün sınıfta düşen bir arkadaşıma hemen yardım ettim ve o çok mutlu oldu.')
], [['KRAL', 'Hükümdar'], ['BİLGE', 'Akıllı, bilgili kişi'], ['SORU', 'Cevap bekleyen söz'], ['İYİLİK', 'Güzel davranış'], ['TOLSTOY', 'Üç Soru öyküsünün yazarı'], ['ŞİMDİ', 'Bu an']]);
/* 7. SINIF – KİTAP DÜZEYİ SORULAR (Tema 1–3) */
function OC() { return [].slice.call(arguments).map(function (s, i) { return '<br><b>' + ['I', 'II', 'III', 'IV'][i] + '.</b> ' + s; }).join(''); }

DERS.t1m1.derin = [
  dMC('noktalivirgul', 'Aşağıdaki cümlelerin hangilerinde noktalı virgül <b>yerinde</b> kullanılmıştır?' + OC('Sürüde gri, beyaz; siyah, kahverengi martılar vardı.', 'Jonathan; uçmayı çok seviyordu.', 'Sabah alçaktan, yavaşça uçtu; akşam yükseklere, hızla tırmandı.', 'Martılar; balıkçı teknesinin peşindeydi.'), ['I ve III', 'I ve II', 'II ve IV', 'III ve IV'], ['Doğru: I’de takımları, III’te ögeleri virgülle ayrılmış sıralı cümleleri ayırıyor.', 'II’de özne ile yüklem arasına konmuş; yanlış.', 'İkisi de yanlış.', 'IV yanlış.']),
  dKN('tahmin', bCUM('Martı Jonathan', ['Jonathan her sabah sürüden uzakta, tek başına uçuş denemeleri yapıyordu.', 'Bir gün denize çakılıp kanadını incitti.', 'Annesi ona, “Sen de diğerleri gibi ol, yalnızca yiyecek için uç.” dedi.', 'Jonathan birkaç gün kıyıda dinlendi.', 'Sonra bir sabah, gün doğmadan yeniden havalandı.']), 'Okurken “Jonathan uçmaktan vazgeçer.” diye tahmin eden bir öğrencinin tahmini hangi cümlede <b>yanlışlanmıştır</b>? Önce sonucu seç, sonra cümleye dokun.', ['Jonathan denemeye devam eder.', 'Jonathan sürüye katılır.', 'Jonathan annesini dinler.', 'Jonathan uçmayı bırakır.'], 4, 'Son cümle, Jonathan’ın kararlılığını ve yeniden havalandığını gösterir.'),
  dMC('cikarim', '“Sürü, kurallara uymayan Jonathan’ı aralarından uzaklaştırdı; ama Jonathan yalnızlığı, hayallerinden vazgeçmeye tercih etti.” cümlesinden aşağıdakilerden hangisi <b>çıkarılamaz</b>?', ['Jonathan sürüye dönmek için kurallara uymaya karar vermiştir.', 'Sürü kurallara önem vermektedir.', 'Jonathan için hayalleri çok değerlidir.', 'Jonathan bir bedel ödemeyi göze almıştır.'], ['Doğru: Jonathan kurallara uymayı değil, yalnızlığı seçmiştir.', 'Çıkarılabilir.', 'Çıkarılabilir.', 'Çıkarılabilir (yalnızlık bedeli).']),
  dSR('ozet', 'Aşağıdaki cümleleri anlamlı ve tutarlı bir paragraf oluşturacak biçimde sırala.', ['Jonathan diğer martılardan farklı olarak uçmanın sırlarını öğrenmek istiyordu.', 'Bu yüzden her gün saatlerce tek başına uçuş denemeleri yaptı.', 'Defalarca düşmesine rağmen pes etmedi.', 'Sonunda hiçbir martının ulaşamadığı hızlara ulaştı.']),
  dAC('noktalivirgul', 'Aşağıdaki cümleleri noktalı virgül kullanarak <b>tek cümlede</b> birleştir. Sonra noktalı virgülün bu cümledeki görevini yaz.<br><i>Jonathan sabah erken, kimse görmeden kalktı. Bütün gün tek başına, durmadan uçtu.</i>', [[3, 'Noktalı virgülle birleştirme', ['~kalktı; bütün gün'], 1], [2, 'Görevini açıklama', ['virgul', 'siralı', 'sirali', 'ayir'], 2]], 'Jonathan sabah erken, kimse görmeden kalktı; bütün gün tek başına, durmadan uçtu. Noktalı virgül, ögeleri arasında virgül bulunan sıralı cümleleri ayırmıştır.')
];
DERS.t1m2.derin = [
  dMC('virgul', 'Aşağıdaki cümlelerin hangisinde virgül, <b>diğerlerinden farklı</b> bir görevde kullanılmıştır?', ['Dedem, kitap okumayı, bahçeyle uğraşmayı ve yürümeyi severdi.', 'Gençlik çabuk geçer, zaman geri gelmez, fırsatlar beklemez.', 'Erken kalktı, kahvaltısını yaptı, işe koyuldu.', 'Ders bitti, zil çaldı, herkes bahçeye koştu.'], ['Doğru: burada virgül özneyi ayırıyor; diğerlerinde sıralı cümleleri ayırıyor.', 'Sıralı cümleler.', 'Sıralı cümleler.', 'Sıralı cümleler.']),
  dKN('anafikir', bCUM('Gençliğin Kıymeti', ['Gençlik, insanın en verimli yıllarıdır.', 'Bu yıllarda kazanılan alışkanlıklar ömür boyu sürer.', 'Kitap okuyan, spor yapan, hedef koyan genç yarınını bugünden kurar.', 'Gençliğini boşa harcayan ise sonradan pişmanlık duyar.', 'Öyleyse zamanı bir hazine gibi korumalıyız.']), 'Paragrafın <b>ana düşüncesini</b> veren cümle hangisidir? Önce ana düşünceyi seç, sonra cümleye dokun.', ['Gençlik yılları iyi değerlendirilmelidir.', 'Gençler kitap okumalıdır.', 'Pişmanlık kaçınılmazdır.', 'Spor sağlıklıdır.'], 4, '“Öyleyse” ile başlayan son cümle, paragrafın vardığı sonucu ve ana düşünceyi verir.'),
  dMC('ikileme', 'Aşağıdaki cümlelerin hangilerinde <b>yazım yanlışı</b> vardır?' + OC('Hedefine adım adım ilerle.', 'Er, geç emeğinin karşılığını alırsın.', 'Abur cubur yerine meyve ye.', 'Ödevlerini yavaş-yavaş bitirdi.'), ['II ve IV', 'I ve III', 'I ve II', 'III ve IV'], ['Doğru: ikilemelerin arasına virgül ya da kısa çizgi konmaz.', 'İkisi de doğru.', 'I doğru.', 'III doğru.']),
  dMC('sozvar', '“Gençlik ömrün <b>baharıdır</b>.” cümlesindeki altı çizili kelimeyle anlam ilişkisi bakımından <b>aynı</b> özellikte kullanılan kelime hangisidir?', ['Bu acı haber hepimizi <b>yaktı</b>.', 'Bahçedeki çiçekler <b>açtı</b>.', 'Masanın <b>ayağı</b> kırıldı.', 'Çay çok <b>sıcak</b>.'], ['Doğru: ikisi de mecaz anlamlı.', 'Gerçek anlam.', 'Yan anlam.', 'Gerçek anlam.']),
  dAC('virgul', 'Kendini ya da bir yakınını anlatan bir cümle kur: cümlede <b>özneyi virgülle ayır</b> ve en az üç eş değer öge sırala. Ardından aynı cümlede bir <b>ikileme</b> kullan.', [[2, 'Özneyi ayırma', ['^[A-ZÇĞİÖŞÜ][a-zçğıöşü]+, '], 1], [2, 'Eş değer ögeler', ['~, [a-zçğıöşü ]+, [a-zçğıöşü ]+ (ve|ile) '], 1], [1, 'İkileme', ['adim adim', 'yavas yavas', 'gun gun', 'bol bol', 'guzel guzel', 'er gec', 'gece gunduz', 'keyif keyif', 'tatli tatli'], 1]], 'Ablam, kitap okumayı, resim yapmayı ve gitar çalmayı gece gündüz büyük bir keyifle sürdürür.')
];
DERS.t1m3.derin = [
  dMC('ucnokta', 'Aşağıdaki cümlelerin hangilerinde üç nokta, <b>pekiştirme</b> amacıyla kullanılmıştır?' + OC('Haydi… Son tur!', 'Keşke biraz daha çalışsaydım…', 'Of… Çok yoruldum!', 'Kalem, defter, silgi…'), ['I ve III', 'I ve II', 'II ve IV', 'III ve IV'], ['Doğru: ünlem ve seslenmelerde anlatımı pekiştirir.', 'II tamamlanmamış cümle.', 'II ve IV farklı görevlerde.', 'IV sıralamanın sürdüğünü gösterir.']),
  dKN('ikna', bCUM('Antrenörün Konuşması', ['Hedefi olmayan sporcu, pusulasız bir gemiye benzer.', 'Araştırmalar, hedef koyan sporcuların daha düzenli antrenman yaptığını gösteriyor.', 'Ben de ilk yarışımda sonuncu oldum, ama hedeflerimi yazmaya başladım.', 'Haydi, sen de bugün kendine bir hedef koy!']), 'Konuşmada <b>sayısal veri ya da araştırma sonucuna</b> dayanan ikna tekniği hangi cümlede kullanılmıştır? Tekniği seç, sonra cümleye dokun.', ['Araştırma sonucuna dayanma', 'Benzetme', 'Kişisel deneyim', 'Okura seslenme'], 1, '2. cümle bir araştırma sonucuna dayanarak ikna etmeye çalışır.'),
  dMC('ikna', 'Aşağıdaki cümlelerden hangisi ikna edici bir metinde <b>kullanılmamalıdır</b>?', ['Herkes bunu yapıyor, sen de yapmalısın!', 'Uzmanlara göre düzenli uyku başarıyı artırır.', 'Örneğin her gün 20 dakika kitap okuyan biri yılda yaklaşık 15 kitap bitirir.', 'Bunun sebebi, hedeflerin bize yön vermesidir.'], ['Doğru: kanıtsız genelleme ikna gücünü azaltır.', 'Uzman görüşü.', 'Örnek ve veri.', 'Gerekçe.']),
  dMC('gorsel', 'Grafiğe göre hedef koyanlarla koymayanlar arasındaki düzenli çalışma oranı farkı <b>yüzde kaçtır</b>?', ['45', '35', '80', '115'], ['Doğru: 80 − 35 = 45.', 'Bu, hedef koymayanların oranı.', 'Bu, hedef koyanların oranı.', 'Toplam, fark değil.'], '', bGR('Düzenli çalışan öğrenci oranı (% , örnek veri)', [['Hedef koyanlar', 80], ['Hedef koymayanlar', 35]], '%')),
  dAC('ucnokta', 'Bir koçla sporcu arasında geçen dört satırlık bir konuşma yaz. Konuşmada üç noktayı <b>iki farklı görevde</b> kullan: biri pekiştirme, biri cevapsız kalma olsun.', [[3, 'Cevapsız kalma', ['^—\\s*…', '^-\\s*…', '^:\\s*…', '^— \\.\\.\\.'], 1], [2, 'Pekiştirme', ['^(Haydi|Hey|Of|Ah|Aman|Eyvah)…', '^(Haydi|Hey|Of|Ah|Aman|Eyvah)\\.\\.\\.'], 1]], '— Antrenmana neden gelmedin?\n— …\n— Haydi… Bugün yeniden başlıyoruz!\n— Tamam hocam, söz veriyorum.')
];
DERS.t1m4.derin = [
  dMC('sebepsonuc', 'Aşağıdaki cümlelerin hangilerinde <b>sebep-sonuç</b> ilişkisi vardır?' + OC('Merakı yüzünden eline geçen her kitabı okudu.', 'Model uçak yapmak için atölyeye gitti.', 'Çok çalıştığından sınavı kazandı.', 'Yarın yeni bir uçak yapacak.'), ['I ve III', 'I ve II', 'II ve IV', 'III ve IV'], ['Doğru: “yüzünden” ve “-dığından” sebep bildirir.', 'II amaç bildirir.', 'II amaç, IV gelecek bildirir.', 'IV sebep-sonuç içermez.']),
  dKN('bolumler', bCUM('Kâğıttan Kanatlar', ['Kasabanın en meraklı çocuğu Kerem’di.', 'Kerem’in tek hayali uçak yapmaktı ama elinde ne malzeme ne de bir usta vardı.', 'Bir gün okula gelen bir mühendis, Kerem’in çizimlerini gördü.', 'Yıllar sonra Kerem’in tasarladığı uçak gökyüzüne yükseldi.']), 'Öykünün <b>düğüm</b> bölümüne ait cümle hangisidir? Bölümün özelliğini seç, sonra cümleye dokun.', ['Sorunun ortaya çıktığı bölüm', 'Kişilerin tanıtıldığı bölüm', 'Sorunun çözüldüğü bölüm', 'Başlığın verildiği bölüm'], 1, 'Malzeme ve usta olmaması, hikâyenin sorunudur.'),
  dMC('sebepsonuc', '“Hayaline inandığı için yılmadı; bu yüzden sonunda başardı.” cümlesinde aşağıdakilerden hangisi <b>yoktur</b>?', ['Amaç', 'Sebep', 'Sonuç', 'Sebep-sonuç zinciri'], ['Doğru: “… için” burada amaç değil sebep bildirir.', 'Var: inandığı için.', 'Var: başardı.', 'Var: inanmak → yılmamak → başarmak.']),
  dSR('sebepsonuc', 'Olayları sebep-sonuç zincirine göre sırala.', ['Çocuk uçakların nasıl uçtuğunu merak etti.', 'Merakı yüzünden havacılık kitapları okudu.', 'Okudukları sayesinde model uçaklar yapmaya başladı.', 'Model uçakları dikkat çekince havacılık okuluna kabul edildi.']),
  dAC('sebepsonuc', 'Aşağıdaki sonuca götüren iki sebep yaz ve bunları sebep-sonuç ifadeleriyle bağlayarak bir paragraf oluştur.<br><b>Sonuç:</b> <i>Defne okulun bilim yarışmasında birinci oldu.</i>', [[3, 'Sebep-sonuç ifadeleri', ['cunku', 'icin', 'bu yuzden', 'dolayisiyla', 'sayesinde', 'bu sebeple', 'dolayi'], 2], [2, 'Sonucu yazma', ['birinci'], 1]], 'Defne aylarca düzenli olarak deney yaptı; ayrıca öğretmeninden her hafta geri bildirim aldı. Bu sayede projesini sürekli geliştirdi. Dolayısıyla okulun bilim yarışmasında birinci oldu.')
];

DERS.t2m1.derin = [
  dMC('isimcekim', '“Milletimizin bayrağına duyduğu sevgi sonsuzdur.” cümlesindeki “<b>milletimizin</b>” kelimesinin aldığı ekler sırasıyla hangileridir?', ['iyelik eki + ilgi eki', 'çoğul eki + iyelik eki', 'ilgi eki + hâl eki', 'yapım eki + çekim eki'], ['Doğru: millet-imiz-in.', 'Çoğul eki yok.', 'Sıralama yanlış.', 'Yapım eki yok.']),
  dMC('isimcekim', 'Aşağıdaki cümlelerin hangilerinde <b>ayrılma hâli</b> eki almış bir kelime vardır?' + OC('Atatürk Samsun’dan Amasya’ya geçti.', 'Bayrak gönderde dalgalanıyor.', 'Cepheden gelen mektup okundu.', 'Askerler köye ulaştı.'), ['I ve III', 'I ve II', 'II ve IV', 'III ve IV'], ['Doğru: Samsun’dan, cepheden.', 'II’de bulunma hâli var.', 'İkisinde de ayrılma hâli yok.', 'IV’te yönelme hâli var.']),
  dKN('sanat', bCUM('Bayrak Töreni (örnek metin)', ['Sabah güneşi okul bahçesini altın renge boyadı.', 'Bayrak, rüzgârda bir kızıl kartal gibi kanat çırptı.', 'Öğrenciler hazırolda bekliyordu.', 'İstiklal Marşı başlayınca bütün okul tek bir yürek oldu.']), 'Hangi cümlede <b>benzetme</b> yapılmıştır? Önce benzetmenin ögesini seç, sonra cümleye dokun.', ['Bayrak, kızıl bir kartala benzetilmiştir.', 'Güneş bir ressama benzetilmiştir.', 'Öğrenciler askere benzetilmiştir.', 'Okul bir yüreğe benzetilmiştir.'], 1, '“kartal gibi” benzetmesi 2. cümlededir. (1. cümlede güneşe boyama işi verilerek kişileştirme yapılmıştır.)'),
  dSN('sanat', 'Cümledeki söz sanatını seç.', ['Benzetme', 'Kişileştirme', 'Konuşturma', 'Abartma'], [['Gönder, gökyüzüne uzanan bir kol gibiydi.', 0], ['Dağlar, şehitlerin ardından ağladı.', 1], ['Hilal, “Beni indirmeyin!” dedi.', 2], ['Bin kere ölsem yine bu bayrak için.', 3], ['Rüzgâr bayrağı şefkatle okşadı.', 1]]),
  dAC('isimcekim', 'Aşağıdaki cümledeki kelimelerin aldığı çekim eklerini tek tek göster.<br><i>Bayrağımızı okulumuzun gönderinde gördük.</i>', [[2, 'Bayrağımızı', ['iyelik', 'belirtme'], 2], [2, 'Okulumuzun', ['ilgi'], 1], [1, 'Gönderinde', ['bulunma'], 1]], 'bayrağ-ımız-ı: iyelik eki + belirtme hâli eki. okul-umuz-un: iyelik eki + ilgi eki. gönder-i-n-de: iyelik eki + bulunma hâli eki. gör-dü-k: kip ve kişi ekleri.')
];
DERS.t2m2.derin = [
  dMC('fiilcekim', 'Aşağıdaki cümlelerin hangilerinde yüklem <b>haber kiplerinden</b> biriyle çekimlenmiştir?' + OC('Mustafa Kemal 1919’da Samsun’a çıktı.', 'Tarihimizi iyi bilmeliyiz.', 'Selanik’te doğmuş.', 'Keşke o günleri görseydim.'), ['I ve III', 'I ve II', 'II ve IV', 'III ve IV'], ['Doğru: -dı ve -mış haber kipleridir.', 'II gereklilik (dilek kipi).', 'İkisi de dilek kipi.', 'IV şart/istek (dilek kipi).']),
  dKN('dgy', bCUM('Tarihe Atılan İmza', ['Millî egemenlik, yönetme gücünün millete ait olmasıdır.', 'Bu ilke 23 Nisan 1920’de Büyük Millet Meclisinin açılmasıyla hayata geçti.', 'Atatürk, “Egemenlik kayıtsız şartsız milletindir.” diyordu.', 'Böylece Osmanlı’daki tek kişilik yönetimin aksine, millet kendi geleceğine karar vermeye başladı.']), 'Bu paragrafta <b>karşılaştırma</b> yoluyla düşüncenin geliştirildiği cümle hangisidir? Yolu seç, sonra cümleye dokun.', ['Karşılaştırma', 'Tanık gösterme', 'Tanımlama', 'Sayısal veri'], 3, '“… yönetimin aksine” ifadesiyle iki yönetim biçimi karşılaştırılmıştır.'),
  dMC('fiilcekim', '“Gelecek nesiller bu fedakârlığı asla unutmayacak.” cümlesindeki yüklem için hangisi <b>doğrudur</b>?', ['Gelecek zaman kipi, 3. tekil kişi, olumsuz', 'Geniş zaman kipi, 3. çoğul kişi, olumlu', 'Şimdiki zaman kipi, 1. çoğul kişi, olumsuz', 'Gereklilik kipi, 3. tekil kişi, olumlu'], ['Doğru: unut-ma-yacak.', 'Geniş zaman eki yok.', '-yor yok.', '-malı yok.']),
  dSR('ozet', 'Olayları kronolojik sıraya diz.', ['Mustafa Kemal Selanik’te doğdu.', 'Çanakkale’de Anafartalar’da düşmanı durdurdu.', 'Samsun’a çıkarak Millî Mücadele’yi başlattı.', 'Ankara’da Büyük Millet Meclisi açıldı.']),
  dAC('fiilcekim', '“Çalışmak” fiilini birinci çoğul kişiyle (biz) dört farklı kipte çekimleyip her birini bir cümlede kullan: görülen geçmiş, gelecek, gereklilik ve şart.', [[2, 'Görülen geçmiş ve gelecek', ['calistik', 'calisacagiz'], 2], [2, 'Gereklilik', ['calismaliyiz'], 1], [1, 'Şart', ['calissak', 'calisirsak'], 1]], 'Dün kütüphanede birlikte çalıştık. Yarın da sınava çalışacağız. Hedefimize ulaşmak için düzenli çalışmalıyız. Her gün biraz çalışsak başarırız.')
];
DERS.t2m3.derin = [
  dMC('anlam', 'Aşağıdaki cümlelerin hangilerinde altı çizili kelime <b>yan anlamda</b> kullanılmıştır?' + OC('Dağın <u>eteğinde</u> bir köy vardı.', 'Annesinin <u>eteğine</u> sarıldı.', 'Kağnının <u>kolu</u> kırıldı.', 'Bu haber herkesi <u>yaktı</u>.'), ['I ve III', 'I ve II', 'II ve IV', 'III ve IV'], ['Doğru.', 'II gerçek anlam.', 'II gerçek, IV mecaz.', 'IV mecaz anlam.']),
  dKN('medya', bCUM('Bir Paylaşım', ['“ŞOK EDEN GERÇEK!!! Bu çocuk tek başına bir orduyu durdurdu!”', 'Paylaşımda ne kaynak ne de tarih belirtilmiş.', 'Fotoğraf, bir dizi sahnesinden alınmış gibi görünüyor.', 'Müzenin resmî sitesinde ise bu çocuğun cepheye mektup taşıdığı belgeleriyle anlatılıyor.']), 'Paylaşımın güvenilir olmadığını <b>doğrulayan</b> bilgi hangi cümlededir? Gerekçeyi seç, sonra cümleye dokun.', ['Güvenilir bir kaynağın farklı bilgi vermesi', 'Büyük harf kullanılması', 'Bir çocuktan söz edilmesi', 'Fotoğraf bulunması'], 3, 'Resmî kaynak, paylaşımdaki abartılı bilgiyi yalanlar; doğrulama en güçlü kanıttır.'),
  dSN('medya', 'İfade bilgi mi, yorum mu?', ['Bilgi', 'Yorum'], [['Sergide 12 çocuğun öyküsü anlatılıyor.', 0], ['Bu sergi kesinlikle kaçırılmamalı.', 1], ['Sergi 1 Ekim’de açıldı.', 0], ['Kahraman çocukların öyküleri çok duygulandırıcı.', 1], ['Sergiye girişler ücretsizdir.', 0]]),
  dMC('anlam', '“Sınavda <b>ağır</b> sorular vardı.” cümlesindeki altı çizili kelimenin anlamca <b>en yakın</b> kullanıldığı cümle hangisidir?', ['Bu görev onun için çok <b>ağır</b> bir sorumluluktu.', 'Sandık çok <b>ağır</b> olduğu için taşıyamadık.', '<b>Ağır</b> adımlarla yürüdü.', 'Kar <b>ağır</b> ağır yağıyordu.'], ['Doğru: ikisinde de “zor, güç” anlamı var.', 'Gerçek anlam: kilosu fazla.', '“yavaş” anlamı.', '“yavaş” anlamı.']),
  dAC('medya', 'İnternette “Bir köylü kadın tek başına yüz sandık cephane taşıdı!” diye bir paylaşım gördün. Bu bilginin doğruluğunu anlamak için yapacağın üç şeyi sırasıyla yaz.', [[2, 'Kaynak kontrolü', ['kaynak', 'kim paylas', 'resmi', 'site'], 1], [2, 'Karşılaştırma / doğrulama', ['baska kaynak', 'karsilastir', 'dogrula', 'arastir', 'kitap', 'muze', 'ansiklopedi'], 1], [1, 'Abartıya dikkat', ['abart', 'tarih', 'belge', 'kanit'], 1]], 'İlk olarak paylaşımı kimin yaptığına ve kaynak gösterilip gösterilmediğine bakarım. Ardından aynı bilgiyi müze ya da tarih kitapları gibi güvenilir kaynaklarla karşılaştırırım. Son olarak abartılı ifadelere ve belge olup olmadığına dikkat ederim.')
];
DERS.t2m4.derin = [
  dMC('siir', 'Aşağıdaki dörtlükle ilgili hangisi <b>söylenemez</b>?<br><i>Karlı dağlardan iner kağnılar,<br>Gıcırtısı bir ninni gibi yollarda.<br>Ana yürür, yorgun öküz yürür,<br>Umut taşır sandıklar kollarda.</i>', ['Dörtlükte konuşturma sanatı vardır.', 'Dörtlükte benzetme vardır.', 'Dize sonlarında redif ve uyak vardır.', 'Dörtlükte tekrar vardır.'], ['Doğru: kimse konuşturulmamıştır.', '“ninni gibi” benzetmedir.', '“yollarda – kollarda”: -larda redif, -ol uyak.', '“yürür” tekrar edilmiştir.'], '(Mürek’in yazdığı örnek dörtlük)'),
  dKN('celiski', bCUM('Cephe Yolunda', ['Kağnılar geçen hafta cepheye ulaşacak.', 'Yolda yaşlı bir kadın kağnısını sürüyordu.', 'Kar, yorgun yolcuları kucaklıyordu.', 'Herkes yükün zamanında yetişmesi için dua ediyordu.']), 'Bu metinde <b>anlamca çelişen</b> sözcükler hangi cümlededir? Çelişkiyi seç, sonra cümleye dokun.', ['Geçmiş zaman bildiren ifade ile gelecek zamanlı fiil', 'Kesinlik ile tahmin', 'Olumlu ile olumsuz', 'Çelişki yoktur'], 0, '“geçen hafta” ile “ulaşacak” çelişir.'),
  dMC('celiski', 'Aşağıdaki cümlelerin hangisinde <b>anlamca çelişki yoktur</b>?', ['Kağnılar yarın cepheye ulaşacak.', 'Kağnılar dün cepheye ulaşacak.', 'Köyde hiç kimse yoktu, herkes kağnıya yardım etti.', 'Kesinlikle galiba zamanında varırız.'], ['Doğru.', '“dün – ulaşacak” çelişir.', '“hiç kimse – herkes” çelişir.', '“kesinlikle – galiba” çelişir.']),
  dES('siir', 'Kavramı, örnek dörtlükteki karşılığıyla eşleştir.', [['Redif', '-larda'], ['Uyak', '-ol'], ['Benzetme', 'ninni gibi'], ['Tekrar', 'yürür … yürür']]),
  dAC('siir', 'Millî Mücadele’yi anlatan dört dizelik bir şiir yaz. Şiirinde bir benzetme, bir kişileştirme ve dize sonlarında bir redif olsun.', [[2, 'Benzetme', ['gibi', 'kadar'], 1], [2, 'Kişileştirme', ['agla', 'kucak', 'fisild', 'selam', 'bekle', 'soyle', 'gulums', 'susar', 'uyur', 'yorgun dag'], 1], [1, 'Dörtlük', ['^\\n[\\s\\S]*\\n[\\s\\S]*\\n'], 1]], 'Dağlar ağlar, ovalar ağlar,\nAna bir çınar gibi dimdik durur.\nKağnılar gıcırdar yollarda,\nUmut taşır her yürek, her vurur.')
];

DERS.t3m1.derin = [
  dMC('zaman', 'Aşağıdaki cümlelerin hangilerinde yüklem, olayın <b>gerçekleşme anından önce</b> olduğunu gösterir?' + OC('Eskici şemsiyeyi onarıyor.', 'Çocuk müzik kutusunu getirmiş.', 'O sırada kar yağıyordu.', 'Usta dikkatle çalışmakta.'), ['II ve III', 'I ve II', 'I ve IV', 'III ve IV'], ['Doğru: -mış ve -yordu öncesini gösterir.', 'I gerçekleşme anı.', 'İkisi de gerçekleşme anı.', 'IV gerçekleşme anı.']),
  dKN('cikarim', bCUM('Eskici', ['Mahallenin köşesindeki dükkânda yaşlı bir eskici vardı.', 'Çocuklar onun asık suratından korkar, dükkânın önünden koşarak geçerdi.', 'Bir gün Ali, kırılan oyuncak arabasını ona götürmek zorunda kaldı.', 'Eskici arabayı onarınca ilk kez gülümsedi.', 'O günden sonra Ali, okul dönüşü hep dükkâna uğradı.']), 'Ali ile eskici arasındaki ilişkinin <b>değiştiğini</b> gösteren cümle hangisidir? Değişimi seç, sonra cümleye dokun.', ['Korkudan dostluğa', 'Dostluktan düşmanlığa', 'Sevgiden kızgınlığa', 'Hiç değişmez'], 4, 'Ali’nin her gün dükkâna uğraması, korkunun yerini dostluğa bıraktığını gösterir.'),
  dMC('pekistirme', 'Aşağıdaki cümlelerin hangisinde <b>hem ikileme hem pekiştirme</b> vardır?', ['Eskici darmadağın tezgâhında yavaş yavaş çalışıyordu.', 'Dükkân tertemizdi.', 'Usta ağır ağır yürüdü.', 'Çocuk koşarak geldi.'], ['Doğru: darmadağın (pekiştirme), yavaş yavaş (ikileme).', 'Yalnızca pekiştirme.', 'Yalnızca ikileme.', 'İkisi de yok.']),
  dSN('zaman', 'Yüklemin gösterdiği zamanı seç.', ['Gerçekleşme anı', 'Öncesi', 'Sonrası'], [['Eskici şu anda bir radyo onarıyor.', 0], ['Dün dükkânı kapatmış.', 1], ['Yarın yeni bir tezgâh alacak.', 2], ['O gün yağmur yağıyordu.', 1], ['Usta yeni bir parça takmakta.', 0]]),
  dAC('zaman', 'Aşağıdaki cümleyi, yüklemini değiştirerek üç farklı zamanda yeniden yaz: gerçekleşme anı, öncesi (-mış) ve sonrası.<br><i>Eskici müzik kutusunu onarır.</i>', [[2, 'Gerçekleşme anı', ['onariyor', 'onarmakta'], 1], [2, 'Öncesi', ['onarmis'], 1], [1, 'Sonrası', ['onaracak'], 1]], 'Eskici müzik kutusunu onarıyor. Eskici müzik kutusunu onarmış. Eskici müzik kutusunu onaracak.')
];
DERS.t3m2.derin = [
  dMC('zaman2', 'Aşağıdaki cümlelerin hangisinde “<b>-r / -ar</b>” eki <b>süreklilik</b> değil, gerçekleşme anından sonrasını bildirir?', ['Akşam seni ararım.', 'Su yokuş aşağı akar.', 'Gerçek dost seni anlar.', 'Güneş doğudan doğar.'], ['Doğru: “akşam” sözcüğü gelecekteki bir zamanı gösterir.', 'Süreklilik (genel doğru).', 'Süreklilik.', 'Süreklilik.']),
  dKN('nezaket', bCUM('Zor Bir Hayır', ['Grup arkadaşları Ece’den ödevini paylaşmasını istedi.', 'Ece önce ne diyeceğini bilemedi.', 'Sonra sakin bir sesle, “Kopyalamanızı istemem ama ödevi birlikte yapabiliriz.” dedi.', 'Arkadaşları kısa bir sessizlikten sonra öneriyi kabul etti.']), 'Ece’nin <b>hem kibar hem net</b> bir “hayır” dediği cümle hangisidir? Tekniği seç, sonra cümleye dokun.', ['Reddederken alternatif önermek', 'Hiç cevap vermemek', 'Bağırarak reddetmek', 'İsteği kabul etmek'], 2, 'Ece reddediyor ama bir öneri sunarak ilişkiyi koruyor.'),
  dBS('kisaegik', 'Doğru işareti seç.', 'Proje haftası 1[[-|/|;]]5 Aralık tarihleri arasında yapılacak. Teslim adresi: Lale Sokak No: 7[[/|-|;]]3 Çekmeköy[[/|-|;]]İstanbul. Formun tarih kısmına 05[[/|-|;]]12[[/|-|;]]2026 yazın.', 'Aralıkta kısa çizgi; adreste ve tarihte eğik çizgi kullanılır.'),
  dMC('kisaegik', 'Aşağıdakilerin hangilerinde işaret <b>yanlış</b> kullanılmıştır?' + OC('2026/2027 öğretim yılı', 'No: 12/4', '27-11-2026 tarihli dilekçe', '-da/-de ekleri'), ['I ve III', 'I ve II', 'II ve IV', 'III ve IV'], ['Doğru: aralıkta kısa çizgi (2026-2027); tarihte eğik çizgi ya da nokta (27/11/2026) kullanılır.', 'II doğru.', 'İkisi de doğru.', 'IV doğru.']),
  dAC('zaman2', '“Hayır” demeyi öğrenmekle ilgili iki cümle yaz: birinde sürekliliği (her zaman geçerli bir durumu), diğerinde gerçekleşme anından sonrasını (gelecekte yapacağın bir şeyi) anlat.', [[3, 'Süreklilik', ['~(maz|mez|ar|er|ır|ir|ur|ür)[ .,]'], 1], [2, 'Sonrası', ['~(acak|ecek|acağ|eceğ)'], 1]], 'Gerçek bir arkadaş sınırlarına saygı gösterir. Bundan sonra istemediğim bir şey olduğunda kibarca “hayır” diyeceğim.')
];
DERS.t3m3.derin = [
  dMC('unlemayrac', 'Aşağıdaki cümlelerin hangilerinde (!) işareti <b>yerinde</b> kullanılmıştır?' + OC('Herkesi güldürmek(!) için arkadaşının fotoğrafını paylaştı.', 'Yaşasın (!) tatil başladı.', 'Bu “çok kibar” (!) yorum herkesi kırdı.', 'Eyvah (!) geç kaldım.'), ['I ve III', 'I ve II', 'II ve IV', 'III ve IV'], ['Doğru: alay ve kinaye bildiren sözlerden sonra.', 'II gerçek sevinç.', 'İkisi de gerçek duygu.', 'IV gerçek duygu.']),
  dKN('nezaket', bCUM('Grup Sohbeti', ['Can, sınıf gösterisinde sahnede takılıp düştü.', 'Biri bu anın videosunu grup sohbetinde paylaştı.', 'Altına onlarca gülme emojisi yazıldı.', 'Zeynep ise “Bu video Can’ı üzebilir, lütfen kaldıralım.” diye yazdı.', 'Kısa süre sonra video kaldırıldı.']), 'Dijital nezakete uygun davranışın sergilendiği cümle hangisidir? Davranışı seç, sonra cümleye dokun.', ['Başkasının duygusunu düşünerek uyarmak', 'Videoyu paylaşmak', 'Emojiyle gülmek', 'Sessiz kalmak'], 3, 'Zeynep empati kurarak nazikçe uyarıyor.'),
  dMC('cikarim', '“Komik mi şimdi?” sorusu bir dijital paylaşımın altına yazıldığında aşağıdakilerden hangisini <b>örtük</b> biçimde anlatır?', ['Paylaşımın komik olmadığını, birini incittiğini', 'Paylaşımın çok eğlenceli olduğunu', 'Paylaşımın kaynağını sorduğunu', 'Paylaşımı beğendiğini'], ['Doğru: soru biçiminde bir eleştiridir.', 'Tam tersi.', 'Kaynak sorulmuyor.', 'Tam tersi.']),
  dSN('nezaket', 'Mesaj dijital nezakete uygun mu?', ['Uygun', 'Uygun değil'], [['Fotoğrafını paylaşmadan önce izin verir misin?', 0], ['HERKES BUNA BAKSIN!!!', 1], ['Yanlış anlaşıldıysam özür dilerim.', 0], ['Sen bu gruba ait değilsin, çık.', 1], ['Bu yorum Ayşe’yi üzebilir, silelim mi?', 0]]),
  dAC('unlemayrac', 'Siber zorbalığı eleştiren iki cümle yaz. Bir cümlede (!) işaretini alay ya da kinaye anlamında doğru kullan; diğerinde bu davranış yerine ne yapılması gerektiğini öner.', [[3, '(!) kullanımı', ['^\\(!\\)'], 1], [2, 'Öneri', ['meli', 'mali', 'yerine', 'oneri', 'lutfen', 'saygi', 'izin'], 1]], 'Arkadaşının hatasını herkese gösteren bu “esprili” (!) paylaşım kimseyi güldürmedi. Bunun yerine paylaşmadan önce karşımızdakinin duygularını düşünmeliyiz.')
];
DERS.t3m4.derin = [
  dMC('ozet', 'Aşağıdakilerden hangisi bir metnin <b>özetinde</b> bulunmamalıdır?', ['Okurun metinle ilgili kişisel yorumu', 'Metnin ana düşüncesi', 'Metindeki önemli olaylar', 'Metnin konusu'], ['Doğru: özet nesneldir.', 'Bulunmalı.', 'Bulunmalı.', 'Bulunmalı.']),
  dKN('ozet', bCUM('Dedemin Öğütleri', ['Dedem bana hep “Önce dinle, sonra konuş.” derdi.', 'Bir gün pazarda saatlerce bir esnafı dinledik; dönüşte çok gülmüştük.', 'Dedem ayrıca verdiğim sözü mutlaka tutmamı isterdi.', 'Kısacası dedem, iyi iletişimin dinlemekten ve güvenilir olmaktan geçtiğini öğretti.']), 'Özetlenirken <b>çıkarılması gereken</b> cümle hangisidir? Gerekçeyi seç, sonra cümleye dokun.', ['Ana düşünceye katkısı olmayan bir anı ayrıntısı olduğu için', 'Bir öğüt içerdiği için', 'Sonuç bildirdiği için', 'Konuyu tanıttığı için'], 1, 'Pazar anısı ayrıntıdır.'),
  dMC('karsilastirma', '“Dedem öğütlerini hikâyelerle anlatırdı; babam ise kısa ve net cümleler kurardı. Ama ikisi de dinlemenin önemini vurgulardı.” Bu metinde aşağıdakilerden hangisi <b>yapılmıştır</b>?', ['İki kişinin anlatım biçimleri arasındaki farklılık ve benzerlik belirtilmiştir.', 'Yalnızca benzerlik belirtilmiştir.', 'Yalnızca farklılık belirtilmiştir.', 'Bir sebep-sonuç ilişkisi kurulmuştur.'], ['Doğru.', 'Farklılık da var.', 'Benzerlik de var.', 'Sebep-sonuç yok.']),
  dMC('deyim', '“Bin düşün, bir söyle.” atasözüyle anlamca <b>en yakın</b> olan söz hangisidir?', ['Söz gümüşse sükût altındır.', 'Damlaya damlaya göl olur.', 'Ak akçe kara gün içindir.', 'Bir elin nesi var, iki elin sesi var.'], ['Doğru: ikisi de dikkatli konuşmayı, gerekince susmayı öğütler.', 'Biriktirme.', 'Tasarruf.', 'Yardımlaşma.']),
  dAC('ozet', 'Aşağıdaki paragrafı en fazla iki cümleyle özetle. Kendi yorumunu katma.<br><i>Ninem bana iyi bir insan olmak için üç şey öğütlerdi. Önce karşımdakini dikkatle dinlememi isterdi. Sonra verdiğim sözü mutlaka tutmamı söylerdi. Bir gün bahçede birlikte domates toplarken kimseyi küçümsememem gerektiğini de anlatmıştı.</i>', [[2, 'Üç öğüt', ['dinle', 'soz', 'kucumse'], 3], [2, 'Ayrıntıyı almama', ['domates', 'bahce'], 0]], 'Ninem iyi bir insan olmam için dinlememi, sözümü tutmamı ve kimseyi küçümsememememi öğütlerdi.')
];
DERS.t3m4.derin[4] = dAC('ozet', 'Aşağıdaki paragrafı en fazla iki cümleyle özetle. Kendi yorumunu katma.<br><i>Ninem bana iyi bir insan olmak için üç şey öğütlerdi. Önce karşımdakini dikkatle dinlememi isterdi. Sonra verdiğim sözü mutlaka tutmamı söylerdi. Bir gün bahçede birlikte domates toplarken kimseyi küçümsememem gerektiğini de anlatmıştı.</i>', [[3, 'Üç öğüdü verme', ['dinle', 'soz', 'kucumse'], 3], [2, 'Kısa olma', ['^^[^.!?]*[.!?]([^.!?]*[.!?])?\\s*$'], 1]], 'Ninem iyi bir insan olmam için dinlememi, sözümü tutmamı ve kimseyi küçümsememememi öğütlerdi.');
/* 7. SINIF – KİTAP DÜZEYİ SORULAR (Tema 4–6) */
DERS.t4m1.derin = [
  dMC('zitlik', 'Aşağıdaki cümlelerin hangilerinde <b>zıtlık</b> bildiren bir yapı vardır?' + OC('Kilim basit görünür, oysaki her motif bir anlam taşır.', 'Kilimler yünden dokunur ve kök boyayla renklenir.', 'Ninem yorgun olmasına rağmen dokumaya devam etti.', 'Bu desen bereketi simgeler; üstelik çok eskidir.'), ['I ve III', 'I ve II', 'II ve IV', 'III ve IV'], ['Doğru: oysaki, -masına rağmen.', 'II ekleme/sıralama.', 'İkisi de ekleme.', 'IV’te “üstelik” ekleme bildirir.']),
  dKN('siniflama', bCUM('Anadolu’da Kilim', ['Kilim, atkı ve çözgü ipliklerinin birbirine geçirilmesiyle dokunur.', 'Dokumada genellikle yün ve keçi kılı kullanılır.', 'Renkler kök boya gibi doğal maddelerden elde edilir.', 'Elibelinde motifi annelik ve bereketi simgeler.']), 'Bilgileri “yapılış tekniği – malzeme – anlam” diye sınıflandırdığımızda <b>anlam</b> grubuna giren cümle hangisidir? Grubu seç, sonra cümleye dokun.', ['Anlam', 'Yapılış tekniği', 'Malzeme', 'Renk'], 3, 'Motifin neyi simgelediğini anlatan cümle anlam grubuna girer.'),
  dMC('zitlik', '“Ustalar yıllarca emek verdi; ……… bu sanat bugün unutulmaya yüz tuttu.” cümlesinde boş bırakılan yere aşağıdakilerden hangisi getirilirse anlam <b>bozulur</b>?', ['üstelik', 'gelgelelim', 'ne var ki', 'buna karşın'], ['Doğru: “üstelik” ekleme bildirir; cümlede zıtlık gerekir.', 'Uygun: zıtlık.', 'Uygun: zıtlık.', 'Uygun: zıtlık.']),
  dSN('siniflama', 'Sanat dalını uygun gruba yerleştir.', ['Geleneksel el sanatları', 'Klasik Türk sanatları', 'Mimari', 'Sahne sanatları'], [['kilim', 0], ['hat', 1], ['kervansaray', 2], ['meddah', 3], ['çini', 0], ['tezhip', 1], ['köprü', 2], ['ortaoyunu', 3]]),
  dAC('zitlik', 'Aşağıdaki iki cümleyi, aralarındaki zıtlığı gösteren <b>iki farklı</b> yapıyla (örneğin “oysaki” ve “-e rağmen”) ayrı ayrı birleştir.<br><i>Makine halısı çabuk üretilir. El dokuması kilim yüzyıllarca dayanır.</i>', [[3, 'İki farklı zıtlık yapısı', ['oysa', 'ragmen', 'karsin', 'gelgelelim', 'her ne kadar', 'ne var ki', 'iken', 'buna karsin'], 2], [2, 'Konu', ['makine', 'kilim'], 2]], 'Makine halısı çabuk üretilir; oysaki el dokuması kilim yüzyıllarca dayanır. Makine halısı çabuk üretilmesine rağmen el dokuması kilim kadar dayanıklı değildir.')
];
DERS.t4m2.derin = [
  dMC('acikortuk', 'Aşağıdaki cümlelerin hangilerinde düşünce <b>örtük</b> biçimde anlatılmıştır?' + OC('Bu oyun çok uzun sürdü.', 'Oyun bittiğinde dışarıda gün ağarıyordu.', 'Hacivat konuşunca yanımdakiler sözlük açtı.', 'Hacivat çok süslü konuşuyor.'), ['II ve III', 'I ve II', 'I ve IV', 'III ve IV'], ['Doğru: okur, oyunun uzunluğunu ve Hacivat’ın ağır dilini çıkarır.', 'I açık.', 'İkisi de açık.', 'IV açık.']),
  dKN('karsilastirma', bCUM('Perdeden Sahneye', ['Karagöz, perde arkasında deriden yapılmış tasvirlerle oynanır.', 'Ortaoyunu ise meydanda, seyircinin ortasında gerçek oyuncularla oynanır.', 'İki oyunda da birbirine zıt karakterli iki baş kahraman vardır.', 'Meddah ise tek kişinin bütün karakterleri canlandırdığı bir anlatı sanatıdır.']), 'Karagöz ile ortaoyunu arasındaki <b>benzerliği</b> belirten cümle hangisidir? Benzerliği seç, sonra cümleye dokun.', ['İkisinde de zıt karakterli iki baş kahramanın olması', 'İkisinin de perde arkasında oynanması', 'İkisinde de tek oyuncu olması', 'İkisinin de yalnızca radyoda yayımlanması'], 2, '“İki oyunda da” ifadesi benzerlik bildirir.'),
  dMC('karsilastirma', 'Yukarıdaki metne göre aşağıdakilerden hangisi <b>söylenemez</b>?', ['Meddah ile Karagöz aynı yerde, perde arkasında icra edilir.', 'Ortaoyunu açık alanda oynanır.', 'Karagöz’de tasvirler kullanılır.', 'Meddahta tek kişi bütün karakterleri canlandırır.'], ['Doğru: metinde meddahın perde arkasında icra edildiği söylenmez.', 'Söylenebilir.', 'Söylenebilir.', 'Söylenebilir.']),
  dES('acikortuk', 'Örtük sözü, sezdirdiği anlamla eşleştir.', [['“Kulaklarım bugün biraz hassas…”', 'Sesi kısın.'], ['“Galiba sabaha kadar burada oturacağız…”', 'Bu oyun çok uzun.'], ['“Bu poşetler bugün pek ağır…”', 'Bana yardım edin.'], ['“Buzdolabı yine bomboş…”', 'Alışverişe gitmeliyiz.']]),
  dAC('acikortuk', 'Aşağıdaki açık ifadeleri <b>örtük</b> ifadeye dönüştür.<br><i>1. Lütfen pencereyi kapatın, üşüyorum.<br>2. Bu film beni çok sıktı.</i>', [[3, 'Birinci dönüşüm', ['serin', 'soguk', 'buz', 'ruzgar', 'titri', 'usu'], 1], [2, 'İkinci dönüşüm', ['saat', 'uyu', 'esne', 'bitmek bilmedi', 'kac kere', 'telefon', 'dakika'], 1]], '1. Buralar epey serinledi, titremeye başladım… 2. Film bitene kadar saate on kez baktım.')
];
DERS.t4m3.derin = [
  dMC('coklu', 'Bir ebru videosunda <b>ney müziği</b>, <b>ağır çekim görüntüler</b> ve <b>ekranda beliren terimler</b> kullanılmıştır. Bu ögelerle ilgili hangisi <b>söylenemez</b>?', ['Ekrandaki terimler izleyicinin dikkatini dağıtmak için kullanılmıştır.', 'Müzik huzurlu bir atmosfer oluşturur.', 'Ağır çekim, tekniğin ayrıntılarını görmeyi sağlar.', 'Terimler yeni kavramları vurgular.'], ['Doğru: terimler dikkati dağıtmak için değil, vurgulamak içindir.', 'Söylenebilir.', 'Söylenebilir.', 'Söylenebilir.']),
  dKN('problemcozum', bCUM('Ustanın Kaygısı', ['Eskiden her semtte birkaç ebru ustası vardı.', 'Bugün bu sanatı bilen ustaların sayısı azaldı.', 'Bunun en önemli nedeni gençlerin bu sanatla tanışma fırsatı bulamamasıdır.', 'Okullarda açılacak atölyeler bu sanatı yeniden yaşatabilir.']), 'Problemin <b>sebebini</b> açıklayan cümle hangisidir? Bölümü seç, sonra cümleye dokun.', ['Sebep', 'Problem', 'Çözüm önerisi', 'Giriş'], 2, '“Bunun en önemli nedeni…” sebebi açıklar.'),
  dMC('gorsel', 'Grafiğe göre 2022–2026 yılları arasında ebru kursiyeri sayısı <b>kaç kat</b> artmıştır?', ['3 kat', '2 kat', '4 kat', '80 kat'], ['Doğru: 120 ÷ 40 = 3.', 'Hayır.', 'Hayır.', 'Fark 80’dir, kat değil.'], 'Kat hesaplarken bölme, fark hesaplarken çıkarma yapılır.', bGR('Bir ilçedeki ebru kursiyeri sayısı (örnek veri)', [['2022', 40], ['2024', 75], ['2026', 120]], 'kişi')),
  dSR('problemcozum', 'Problem-çözüm paragrafının cümlelerini doğru sıraya diz.', ['Çini ustalarının sayısı her geçen yıl azalıyor.', 'Bunun nedeni, gençlerin bu sanatı öğrenecek bir yer bulamamasıdır.', 'Belediyeler ücretsiz çini atölyeleri açabilir.', 'Böylece hem sanat yaşar hem de yeni ustalar yetişir.']),
  dAC('problemcozum', 'Okulunda karşılaştığın bir sorunu (örneğin kütüphanenin az kullanılması) problem-çözüm yapısında yaz: problemi, sebebini ve en az iki çözüm önerisini belirt.', [[2, 'Problem ve sebep', ['sorun', 'problem', 'nedeni', 'sebebi', 'cunku'], 2], [2, 'Çözüm önerileri', ['cozum', 'oneri', 'meli', 'mali', 'acilabilir', 'yapilabilir', 'duzenlenebilir', 'tutulabilir', 'olabilir'], 2], [1, 'Okulla ilgili', ['okul', 'kutuphane', 'sinif', 'kantin', 'bahce'], 1]], 'Okulumuzdaki en büyük sorun, kütüphanenin çok az kullanılmasıdır. Bunun nedeni, kütüphanenin öğle arasında kapalı olmasıdır. Çözüm olarak kütüphane öğle arasında da açık tutulabilir. Ayrıca her ay bir “kitap kurdu” yarışması düzenlenebilir.')
];
DERS.t4m4.derin = [
  dMC('betimleme', 'Aşağıdaki cümlelerin hangilerinde <b>işitme</b> duyusuna seslenilmiştir?' + OC('Şadırvanın şırıltısı avluda yankılanıyordu.', 'Kubbedeki çiniler masmavi parlıyordu.', 'Ayak seslerimiz mermer zeminde çınladı.', 'Mermer sütunlar avucumda buz gibiydi.'), ['I ve III', 'I ve II', 'II ve IV', 'III ve IV'], ['Doğru.', 'II görme.', 'Görme ve dokunma.', 'IV dokunma.']),
  dKN('betimleme', bCUM('Süleymaniye’de Bir Sabah', ['Haliç’ten bakınca Süleymaniye tepede oturan bilge bir dev gibi görünür.', 'Avluya girince mermer taşların serinliği ayaklarıma işledi.', 'Kubbenin altında yüzlerce pencereden ışık süzülüyordu.', 'Yapı, Mimar Sinan tarafından 16. yüzyılda yapılmıştır.']), 'Bu paragrafta <b>betimleme yapılmayan</b>, yalnızca bilgi veren cümle hangisidir? Cümlenin türünü seç, sonra cümleye dokun.', ['Bilgi veren cümle', 'Görmeye seslenen betimleme', 'Dokunmaya seslenen betimleme', 'Benzetmeli betimleme'], 3, 'Son cümle yalnızca mimar ve tarih bilgisi verir.'),
  dMC('tartisma', 'Bir tartışma paragrafında “<b>Her ne kadar restorasyon pahalı olsa da kaybettiğimiz eser bir daha geri gelmez.</b>” cümlesinin işlevi nedir?', ['Karşı görüşü kabul edip ona cevap vermek', 'Görüşü ilk kez açıklamak', 'Bir örnek vermek', 'Konuyu tanımlamak'], ['Doğru.', 'Görüş cümlesi değil.', 'Örnek yok.', 'Tanım yok.']),
  dSR('betimleme', 'Genelden özele giden bir betimleme paragrafını sırala.', ['Uzaktan bakınca cami, tepede yükselen dev bir silüet gibidir.', 'Yaklaştıkça dört minare ve büyük kubbe belirginleşir.', 'Avluda şadırvan ve çevresindeki revaklar dikkati çeker.', 'İçeride pencerelerden süzülen ışık halılara renkli lekeler düşürür.']),
  dAC('tartisma', '“Tarihî yapıların çevresinde yüksek binalar yapılmalı mı?” sorusu üzerine bir tartışma paragrafı yaz: görüşünü, iki gerekçeni ve karşı görüşe cevabını içersin.', [[2, 'Görüş', ['bence', 'bana gore', 'yapilmamali', 'yapilmali'], 1], [2, 'Gerekçeler', ['cunku', 'ayrica', 'nedeni', 'bunun yaninda', 'ustelik'], 2], [1, 'Karşı görüşe cevap', ['her ne kadar', 'ragmen', 'oysa', 'dusunenler', 'bazilari'], 1]], 'Bence tarihî yapıların çevresinde yüksek binalar yapılmamalıdır. Çünkü bu binalar şehrin tarihî silüetini bozar. Ayrıca turistler tarihî dokuyu görmek için gelir. Her ne kadar şehirlerin büyümesi gerektiğini düşünenler olsa da yeni binalar başka bölgelerde yapılabilir.')
];

DERS.t5m1.derin = [
  dMC('zarf', 'Aşağıdaki cümlelerin hangilerinde altı çizili kelime <b>zarf</b> görevindedir?' + OC('Atatürk kitapları <u>dikkatle</u> okurdu.', '<u>Dikkatli</u> bir okurdu.', 'Kütüphaneye <u>içeri</u> girdi.', '<u>İçeriye</u> girdi.'), ['I ve III', 'I ve II', 'II ve IV', 'III ve IV'], ['Doğru: fiili nitelerler. “içeri” ek almadığı için zarftır.', 'II sıfat (okuru niteliyor).', 'II sıfat, IV isim (yönelme eki almış).', 'IV isim.']),
  dKN('ayrac', bCUM('Atatürk ve Kitap', ['Atatürk (1881-1938) hayatı boyunca binlerce kitap okumuştur.', 'Nutuk (1927), onun en önemli eserlerinden biridir.', 'Okuduğu kitapların kenarına notlar alırdı (ki bu notlar bugün hâlâ incelenmektedir).', 'Kitaplarını Çankaya’daki (Ankara) kütüphanesinde saklardı.']), 'Bu metinde yay ayraç içinde <b>bir eserin yayım tarihi</b> verilen cümle hangisidir? Ayraç içindeki bilginin türünü seç, sonra cümleye dokun.', ['Eserin tarihi', 'Doğum ve ölüm yılları', 'Açıklama', 'Yer bilgisi'], 1, 'Nutuk (1927) eserin tarihini gösterir.'),
  dMC('zarf', '“Atatürk <b>çok</b> okur, <b>az</b> konuşurdu.” cümlesindeki altı çizili kelimeler için hangisi doğrudur?', ['İkisi de miktar zarfıdır.', 'İkisi de durum zarfıdır.', 'Birincisi zaman, ikincisi miktar zarfıdır.', 'İkisi de sıfattır.'], ['Doğru: fiillerin ne kadar yapıldığını bildirir.', 'Hayır.', 'Hayır.', 'İsmi nitelemiyorlar.']),
  dSN('zarf', 'Altı çizili zarfın türünü seç.', ['Durum', 'Zaman', 'Miktar', 'Yer-yön', 'Soru'], [['Kitabı <i class="alt">sessizce</i> okudu.', 0], ['<i class="alt">Akşam</i> kütüphaneye gitti.', 1], ['Bu yaz <i class="alt">fazla</i> okudum.', 2], ['Kütüphaneden <i class="alt">dışarı</i> çıktı.', 3], ['<i class="alt">Niçin</i> bu kadar erken kalktın?', 4]]),
  dAC('ayrac', 'Okuduğun bir kitabı tanıtan iki cümle yaz. Birinde yazarın adını, diğerinde kitabın ilk basım yılını ya da bir açıklamayı <b>yay ayraç</b> içinde ver.', [[3, 'Yay ayraç', ['^\\([^)]{2,}\\)'], 1], [2, 'Kitap tanıtımı', ['kitap', 'roman', 'hikaye', 'yazar', 'okudum'], 1]], 'Son okuduğum kitap Çalıkuşu (Reşat Nuri Güntekin) oldu. Kitap ilk kez 1922’de (gazetede tefrika olarak) yayımlanmıştır.')
];
DERS.t5m2.derin = [
  dMC('istek', 'Aşağıdaki cümlelerin hangilerinde <b>istek</b> bildiren bir yapı vardır?' + OC('Keşke bu kitabı daha önce okusaydım.', 'Kitabı dün bitirdim.', 'Bana da bir sayfa okusana.', 'Kitap masanın üstünde duruyor.'), ['I ve III', 'I ve II', 'II ve IV', 'III ve IV'], ['Doğru: “keşke” ve “-sana” istek bildirir.', 'II haber bildirir.', 'İkisi de haber.', 'IV haber.']),
  dKN('anahtar', bCUM('Kitap', ['Kitap, insanın en sadık dostudur.', 'Okudukça hayal gücümüz genişler, kelime hazinemiz zenginleşir.', 'Kitaplar bizi başka hayatlara, başka dünyalara götürür.', 'Ben en çok macera kitaplarını severim.', 'Kısacası okumak, yerimizden kalkmadan yapılan bir yolculuktur.']), 'Bu paragrafın ana düşüncesiyle <b>en az ilgili</b> olan cümle hangisidir? Gerekçeyi seç, sonra cümleye dokun.', ['Kişisel bir zevki dile getirip genel düşünceden uzaklaştığı için', 'Bir benzetme içerdiği için', 'Sonucu bildirdiği için', 'Okumanın faydasını anlattığı için'], 3, '4. cümle kişisel bir tercihtir; paragrafın genel düşüncesine katkı sağlamaz.'),
  dMC('tirnakkesme', 'Aşağıdaki cümlelerin hangisinde noktalama ya da yazım <b>yanlışı vardır</b>?', ['Ömer Seyfettinin hikâyelerini çok severim.', '“Küçük Prens”i üç günde bitirdim.', 'Yazar “Kitap bir dosttur.” demiştir.', 'Sait Faik’in denizle ilgili öyküleri ünlüdür.'], ['Doğru: Ömer Seyfettin’in olmalı.', 'Doğru yazılmış.', 'Doğru yazılmış.', 'Doğru yazılmış.']),
  dSN('istek', 'Cümlede hangi istek yapısı var?', ['keşke', '-sana / -sene', '-(y)alım', 'bari', '-ar mısın'], [['Keşke kütüphane daha geç kapansa.', 0], ['Şu kitabı bana uzatsana.', 1], ['Bu akşam birlikte okuyalım.', 2], ['Bari bir sayfa oku.', 3], ['Kitabını bana ödünç verir misin?', 4]]),
  dAC('istek', 'Kitap okumayı sevmeyen bir arkadaşına yazılmış kısa bir mesaj yaz. Mesajında <b>üç farklı</b> istek yapısı kullan.', [[3, 'Üç istek yapısı', ['keske', 'sana', 'sene', 'alim', 'elim', 'bari', 'misin', 'ne olur', 'bir de'], 3], [2, 'Kitapla ilgili', ['kitap', 'oku', 'sayfa', 'kutuphane'], 1]], 'Keşke sen de okumanın tadını bir kez alsan! Bu kitabı bir dene, en azından ilk bölümü okusana. Bari hafta sonu kütüphaneye birlikte gidelim.')
];
DERS.t5m3.derin = [
  dMC('sayi', 'Aşağıdaki cümlelerin hangilerinde sayıların yazımı <b>yanlıştır</b>?' + OC('Kütüphanede 12.500 kitap var.', 'Kütüphane 1950de açıldı.', 'Her öğrenciye ikişer kitap verildi.', 'Okuma salonu 2.nci kattadır.'), ['II ve IV', 'I ve III', 'I ve II', 'III ve IV'], ['Doğru: 1950’de; 2. ya da ikinci.', 'İkisi de doğru.', 'I doğru.', 'III doğru.']),
  dKN('anahtar', bCUM('Kütüphanelerin Hikâyesi', ['İnsanlar binlerce yıl önce bilgiyi kil tabletlere yazdı.', 'Sonra el yazması kitaplar ortaya çıktı.', 'Matbaanın icadıyla kitaplar çoğaldı ve kütüphaneler büyüdü.', 'Bugün e-kitaplar ve dijital arşivler bilgiye ulaşmayı kolaylaştırıyor.']), 'Bu metinde kitapların <b>çoğalmasının sebebini</b> veren cümle hangisidir? Anahtar kelimeyi seç, sonra cümleye dokun.', ['matbaa', 'kil tablet', 'el yazması', 'e-kitap'], 2, 'Matbaanın icadı kitapların çoğalmasını sağlamıştır.'),
  dMC('gorsel', 'Grafiğe göre 2024’ten 2026’ya e-kitap ödünç alma sayısındaki artış, 2022’den 2024’e olan artıştan <b>kaç fazladır</b>?', ['100', '300', '400', '700'], ['Doğru: (900 − 500) − (500 − 200) = 400 − 300 = 100.', 'Bu ilk dönemin artışı.', 'Bu ikinci dönemin artışı.', 'Toplam artış.'], 'Önce her dönemin artışını bul, sonra farkı hesapla.', bGR('Bir okul kütüphanesinde e-kitap ödünç alma (örnek veri)', [['2022', 200], ['2024', 500], ['2026', 900]], 'adet')),
  dSR('ozet', 'Yazılı bilginin saklanma biçimlerini eskiden yeniye sırala.', ['Kil tablet', 'El yazması kitap', 'Matbaada basılmış kitap', 'E-kitap']),
  dAC('sayi', 'Aşağıdaki cümlelerdeki sayı yazım yanlışlarını düzelterek yeniden yaz.<br><i>Kütüphane 1923de açıldı. İçinde onbeşbin kitap vardı. Her okura beş er kitap verilirdi.</i>', [[2, 'Kesme', ['~1923\'te'], 1], [2, 'Yazıyla sayı', ['on bes bin'], 1], [1, 'Üleştirme', ['beser'], 1]], 'Kütüphane 1923’te açıldı. İçinde on beş bin kitap vardı. Her okura beşer kitap verilirdi.')
];
DERS.t5m4.derin = [
  dMC('ozetyap', 'Yapılandırılmış özet hazırlarken aşağıdaki adımlardan hangisi <b>yanlıştır</b>?', ['Önemli bilgilere kendi yorumlarımızı eklemek', 'Bilgileri önemli ve önemsiz olarak ayırmak', 'Önemli bilgileri bir tabloya yerleştirmek', 'Önemli bilgileri kendi cümlelerimizle birleştirmek'], ['Doğru: özet nesneldir, yorum eklenmez.', 'Doğru adım.', 'Doğru adım.', 'Doğru adım.']),
  dKN('ozetyap', bCUM('Okuma Kulübü', ['Ece ile Arda, kütüphanede aynı kitaba uzandıklarında tanıştı.', 'Kitabın kapağı sarıydı ve köşesi biraz yırtıktı.', 'Kitabı okuduktan sonra saatlerce üzerine konuştular ve bir okuma kulübü kurdular.', 'Kısa sürede kulübe bütün sınıflardan öğrenciler katıldı.']), 'Bu metnin özetinde <b>yer almaması gereken</b> cümle hangisidir? Gerekçeyi seç, sonra cümleye dokun.', ['Ana düşünceye katkısı olmayan bir ayrıntı olduğu için', 'Tanışmayı anlattığı için', 'Kulübün kurulmasını anlattığı için', 'Sonucu verdiği için'], 1, 'Kapağın rengi ve yırtığı önemsiz bir ayrıntıdır.'),
  dMC('karsilastirma', 'Basılı kitap ile e-kitap karşılaştırılırken aşağıdakilerden hangisi <b>ortak özellik</b> olarak gösterilebilir?', ['Okura bilgi ve hayal dünyası sunması', 'Pil gerektirmesi', 'Sayfalarının elle çevrilmesi', 'Yüzlercesinin tek bir cihazda taşınabilmesi'], ['Doğru.', 'Yalnızca e-kitap.', 'Yalnızca basılı kitap.', 'Yalnızca e-kitap.']),
  dSN('karsilastirma', 'Özellik hangisine aittir?', ['Basılı kitap', 'E-kitap', 'İkisi de'], [['Kâğıt kokusu vardır.', 0], ['Yazı boyutu büyütülebilir.', 1], ['Okurla paylaşılabilir.', 2], ['Elektrik kesilince de okunabilir.', 0], ['Kelime aranabilir.', 1]]),
  dAC('ozetyap', 'Aşağıdaki paragrafın yapılandırılmış özetini yaz: Kim? Ne yaptı? Neden? Sonuç ne oldu?<br><i>Elif, sınıfında kitap okumayı sevmeyen çok arkadaşı olduğunu fark etti. Her hafta sınıfa en sevdiği kitaplardan birini getirip ilk bölümünü sesli okudu. Arkadaşları merak edip kitapları ödünç almaya başladı. Dönem sonunda sınıfta bir okuma kulübü kuruldu.</i>', [[2, 'Kim ve ne yaptı', ['elif', 'sesli', 'getirdi', 'okudu'], 2], [2, 'Neden ve sonuç', ['sevmeyen', 'sevmedig', 'kulup', 'merak'], 2], [1, 'Kısalık', ['^^[^.!?]*[.!?]([^.!?]*[.!?])?([^.!?]*[.!?])?\\s*$'], 1]], 'Elif, kitap okumayı sevmeyen arkadaşları için her hafta sınıfa bir kitap getirip ilk bölümünü sesli okudu. Arkadaşları merak edip kitap okumaya başladı ve dönem sonunda bir okuma kulübü kuruldu.')
];

DERS.t6m1.derin = [
  dMC('olumsuzluk', 'Aşağıdaki cümlelerin hangilerinde <b>olumsuz anlam</b> vardır?' + OC('Güya herkese eşit davranıyordu.', 'Hükümdar ne zengini ne yoksulu kayırdı.', 'Adil yönetici halkını dinler.', 'Sonradan pişman oldu ama ne fayda!'), ['I, II ve IV', 'Yalnız I', 'II ve III', 'III ve IV'], ['Doğru: güya (aslında öyle değil), ne… ne… (ikisini de kayırmadı), ne fayda (yararı yok).', 'II ve IV’te de olumsuz anlam var.', 'III olumlu.', 'III olumlu.']),
  dKN('dolayli', bCUM('Kutadgu Bilig’den Esintiler (Mürek’in yorumu)', ['Adalet, bir ülkenin temel taşıdır.', 'Temeli çürük bir saray en güzel süslerle bile ayakta kalamaz.', 'Yönetici halkını, bir bahçıvanın fidanlarına baktığı gibi gözetmelidir.', 'Dil ise insanın hem dostu hem düşmanıdır.']), '“Adaletsiz bir yönetim, ne kadar görkemli görünürse görünsün yıkılır.” düşüncesini <b>dolaylı</b> anlatan cümle hangisidir? Anlatım yolunu seç, sonra cümleye dokun.', ['Benzetme yoluyla dolaylı anlatım', 'Doğrudan anlatım', 'Sayısal veri', 'Tanık gösterme'], 1, 'Çürük temel–saray benzetmesi, adaletsiz yönetimin yıkılacağını dolaylı anlatır.'),
  dMC('olumsuzluk', '“Ne fazla konuştu ne de hiç susmadı.” cümlesindeki anlatım bozukluğunun sebebi nedir?', ['“ne… ne…” yapısıyla olumsuz fiil kullanılması', 'Özne eksikliği', 'Yüklemin olmaması', 'Noktalama yanlışı'], ['Doğru: “ne… ne…” ile yüklem olumlu olur: Ne fazla konuştu ne de hiç sustu.', 'Hayır.', 'Hayır.', 'Hayır.']),
  dES('dolayli', 'Dolaylı anlatımı, doğrudan karşılığıyla eşleştir.', [['Adalet, devlet ağacının köküdür.', 'Devlet adaletle ayakta durur.'], ['Dil, kılıçtan keskindir.', 'Sözler insanı derinden yaralayabilir.'], ['Bilgi, karanlıkta yanan bir çıradır.', 'Bilgi insana yol gösterir.'], ['Sabır, acı bir ağacın tatlı meyvesidir.', 'Beklemek zordur ama sonucu güzeldir.']]),
  dAC('olumsuzluk', 'İyi bir yöneticinin yapmaması gerekenleri anlatan iki cümle yaz. Cümlelerinde “-madan / -meden”, “ne… ne…” ve “güya” yapılarından en az ikisini kullan.', [[3, 'Olumsuzluk yapıları', ['~(madan|meden)', '~ne .+ ne ', 'guya'], 2], [2, 'Yönetici', ['yonetici', 'hukumdar', 'lider', 'baskan', 'yoneten'], 1]], 'İyi bir yönetici halkını dinlemeden karar vermez. O ne zengini ne de yoksulu kayırır.')
];
DERS.t6m2.derin = [
  dMC('sinirlama', 'Aşağıdaki cümlelerin hangilerinde <b>sınırlama</b> bildiren bir yapı vardır?' + OC('Arabacı onu sabahtan akşama kadar çalıştırdı.', 'Siyah İnci sadece şefkatli sahiplerine güvenirdi.', 'At hızla koşuyordu ve yorulmuştu.', 'Yaralı at ancak uzun bir dinlenmeyle iyileşebilirdi.'), ['I, II ve IV', 'I ve III', 'II ve III', 'Yalnız IV'], ['Doğru: -a kadar, sadece, ancak.', 'III’te sınırlama yok.', 'III’te sınırlama yok.', 'I ve II’de de var.']),
  dKN('unsur', bCUM('Siyah İnci Anlatıyor', ['İlk çiftliğimizde sahibim bana hep yumuşak sesle konuşurdu.', 'Sonra şehirde bir arabacıya satıldım.', 'Arabacı beni dinlenmeden, kırbaçla çalıştırıyordu.', 'O günlerde insanlara olan güvenimi yavaş yavaş kaybettim.']), 'Bu metinde <b>yer ve olaydaki değişimin</b> kahramanın duygusunu etkilediği cümle hangisidir? Etkiyi seç, sonra cümleye dokun.', ['Güvenini kaybetmesi', 'Daha mutlu olması', 'Arabacıyı sevmesi', 'Hiç etkilenmemesi'], 3, 'Kötü muamele ve yeni yer, kahramanın güvenini sarsmıştır.'),
  dMC('unsur', '“Siyah İnci” romanında olayların <b>bir at tarafından</b> anlatılmasının okura etkisi ne olabilir?', ['Okurun hayvanların duygularını daha iyi anlamasını sağlar.', 'Olayları daha komik hâle getirir.', 'Okuru olaylardan uzaklaştırır.', 'Romanı bir bilgi kitabına dönüştürür.'], ['Doğru: ben anlatıcı empatiyi güçlendirir.', 'Amaç mizah değil.', 'Tam tersi.', 'Hayır.']),
  dBS('sinirlama', 'Uygun sınırlama ifadesini seç.', 'At gün batana [[dek|ile|için]] çalıştı. Veteriner, atın [[ancak|üstelik|ayrıca]] bir ay dinlenirse iyileşeceğini söyledi. Ahıra [[yalnızca|ayrıca|hatta]] bakıcılar girebilir.', 'dek, ancak, yalnızca sınırlama bildirir.'),
  dAC('unsur', 'Bir sokak hayvanının gözünden (ben anlatıcıyla) kısa bir paragraf yaz. Paragrafında yer değişikliğinin kahramanın duygusunu nasıl etkilediğini göster ve bir sınırlama yapısı kullan.', [[2, 'Ben anlatıcı', ['=ben', 'benim', 'beni', 'bana'], 2], [2, 'Yer ve duygu değişimi', ['sonra', 'tasindim', 'getirdi', 'goturdu', 'artik', 'o gunden'], 1], [1, 'Sınırlama', ['kadar', '=dek', 'sadece', 'yalniz', 'ancak'], 1]], 'Ben, bir fırının sıcak bacasının yanında yaşayan bir kediydim. Fırın kapanınca karlı sokaklarda yapayalnız kaldım ve insanlardan korkmaya başladım. Akşama kadar bir kuytu aradım; sonunda küçük bir kız beni balkonuna aldı. Artık ancak onun yanında huzur buluyorum.')
];
DERS.t6m3.derin = [
  dMC('gecis', '“Her çocuğun eğitim hakkı vardır; ……… bu hak, düzenli çalışma sorumluluğunu da beraberinde getirir.” cümlesinde boş bırakılan yere hangisi getirilmelidir?', ['ancak', 'örneğin', 'kısacası', 'çünkü'], ['Doğru: hak ile sorumluluk arasında karşıtlık/sınırlama kurar.', 'Örnek verilmiyor.', 'Özetleme yapılmıyor.', 'Sebep bildirilmiyor.']),
  dKN('gecis', bCUM('Sınıf Sözleşmemiz', ['İlk olarak herkesin fikrini söyleme hakkı olduğunu kabul ettik.', 'Ayrıca konuşan arkadaşımızı sonuna kadar dinlemeyi kararlaştırdık.', 'Ancak ilk haftalarda bu kurala uymakta zorlandık.', 'Kısacası haklarımızı korumak için sorumluluklarımızı da yerine getirmeliyiz.']), 'Bu metinde <b>ekleme</b> işlevli bağlantı ifadesinin kullanıldığı cümle hangisidir? İfadeyi seç, sonra cümleye dokun.', ['Ayrıca', 'İlk olarak', 'Ancak', 'Kısacası'], 1, '“Ayrıca” önceki bilgiye yeni bir bilgi ekler.'),
  dMC('cikarim', 'Aşağıdakilerden hangisi bir <b>hak</b> değil, <b>sorumluluktur</b>?', ['Okul eşyalarını özenle kullanmak', 'Eğitim almak', 'Sağlık hizmetinden yararlanmak', 'Fikrini özgürce söylemek'], ['Doğru.', 'Hak.', 'Hak.', 'Hak.']),
  dSR('gecis', 'Bağlantı ifadelerine bakarak cümleleri anlamlı bir paragraf oluşturacak biçimde sırala.', ['Çocuk Hakları Sözleşmesi, çocukların temel haklarını güvence altına alır.', 'Örneğin eğitim, sağlık ve oyun hakkı bu sözleşmede yer alır.', 'Ancak her hak, bir sorumluluğu da beraberinde getirir.', 'Kısacası haklarımızı bilirken sorumluluklarımızı da unutmamalıyız.']),
  dAC('gecis', 'Oyun hakkını anlatan kısa bir paragraf yaz (en az üç cümle). Paragrafında ekleme, zıtlık ve özetleme bildiren üç farklı bağlantı ifadesi kullan.', [[3, 'Üç işlev', ['ayrica', 'ustelik', 'bunun yaninda', 'ancak', 'oysa', 'buna karsin', 'kisacasi', 'sonuc olarak'], 3], [2, 'Oyun hakkı', ['oyun', 'oyna'], 1]], 'Her çocuğun oyun oynama hakkı vardır. Ayrıca oyun, çocukların arkadaşlık kurmasını kolaylaştırır. Ancak oynarken başkalarının dinlenme hakkına da saygı göstermeliyiz. Kısacası oyun hem bir hak hem de bir sorumluluktur.')
];
DERS.t6m4.derin = [
  dMC('anafikir', '“Üç Soru” öyküsünde kral, sorularının cevabını <b>nasıl</b> öğrenir?', ['Yaşadığı bir olaydan ders çıkararak', 'Bilginlerin kitaplarını okuyarak', 'Bir yarışma düzenleyerek', 'Rüyasında görerek'], ['Doğru: yaralı adamın hayatını kurtardığı olay ona cevabı öğretir.', 'Bilginlerin cevapları onu tatmin etmez.', 'Hayır.', 'Hayır.']),
  dKN('unsur', bCUM('Bilgenin Bahçesi', ['Kral, bilgenin bahçesini kazarken yaralı bir adam koşarak geldi.', 'Kral adamın yarasını sardı ve geceyi yanında geçirdi.', 'Sabah adam, aslında krala zarar vermek için geldiğini itiraf etti.', 'Kral onu affetti ve dost oldular.']), 'Öyküdeki <b>beklenmedik gelişmeyi</b> (sürprizi) veren cümle hangisidir? Gelişmeyi seç, sonra cümleye dokun.', ['Yaralı adamın aslında düşman olduğunu itiraf etmesi', 'Kralın bahçe kazması', 'Kralın uyuması', 'Bilgenin ortadan kaybolması'], 2, 'Adamın itirafı okuru şaşırtan gelişmedir.'),
  dMC('tekrar', 'Aşağıdaki cümlelerin hangilerinde yazım ya da noktalama <b>yanlışı</b> vardır?' + OC('Tolstoy (1828-1910) büyük bir yazardır.', 'Kral bilgenin yanına yavaş, yavaş yürüdü.', 'Öykünün kahramanları kral, bilge; yaralı adam, oğlu gibi kişilerdir.', 'Bahçe sap sağlam bir çitle çevriliydi.'), ['II ve IV', 'I ve III', 'I ve II', 'III ve IV'], ['Doğru: ikilemeye virgül konmaz; pekiştirme bitişik yazılır (sapasağlam).', 'İkisi de doğru.', 'I doğru.', 'III doğru.']),
  dSN('unsur', 'Bilgi hangi hikâye unsuruna ait?', ['Kişi', 'Yer', 'Olay', 'Anlatıcı'], [['Kral ve bilge', 0], ['Bilgenin bahçesi', 1], ['Yaralı adamın hayatının kurtarılması', 2], ['Olayları dışarıdan anlatan “o” anlatıcı', 3], ['Kralın soruları için bilginleri çağırması', 2]]),
  dAC('anafikir', '“En önemli zaman şimdidir.” düşüncesine katılıp katılmadığını gerekçesiyle yaz ve bu düşünceyi kendi hayatından bir örnekle destekle.', [[2, 'Görüş', ['katiliyorum', 'katilmiyorum', 'bence', 'bana gore'], 1], [2, 'Gerekçe', ['cunku', 'nedeni', 'icin'], 1], [1, 'Örnek', ['ornegin', 'mesela', 'gecen', 'bir gun', 'dun'], 1]], 'Bu düşünceye katılıyorum, çünkü geçmişi değiştiremez, geleceği de bilemeyiz. Örneğin geçen hafta sınıfa yeni gelen bir arkadaşa hemen yardım ettim ve iyi bir dost kazandım.')
];
TEMALAR.sort(function(a,b){return a.no-b.no;});
