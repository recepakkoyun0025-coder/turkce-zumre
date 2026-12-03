
TEMALAR = []; KONU_DERS = {}; DERS = {}; KELIMELER = {}; ETK_METIN = {};
/* =====================================================================
   5. SINIF TÜRKÇE ALIŞTIRMA – ortak tanımlar (MEB Yayınları, 2026-2027)
   Kitaptaki metinler derste okunur; uygulamadaki okuma parçaları,
   metnin konusuyla ilgili olarak Mürek’in yazdığı kısa parçalardır.
   ===================================================================== */
Object.assign(KONULAR, {
  tahmin: { a: 'Tahmin etme stratejisi', g: 'Strateji', kz: 'T.O.5.4 Okuyacağı metnin içeriğine yönelik tahminde bulunur.', on: 'Başlığa, görsele ve ön bilgine bak; tahminini “Bence…, çünkü…” diyerek gerekçelendir. Okuduktan sonra tahminini kontrol et.' },
  anahtar: { a: 'Anahtar kelimeler', g: 'Strateji', kz: 'T.O.5.7 Metnin anahtar kelimelerini belirler.', on: 'Metinde sık geçen ve konuyu taşıyan kelimeleri bul. Anahtar kelimeleri bir kavram haritasına yerleştir.' },
  sozvar: { a: 'Kelime anlamı (söz varlığı)', g: 'Söz varlığı', kz: 'T.O.5.5 Bilinmeyen söz varlığının anlamını bağlamdan tahmin eder.', on: 'Bilmediğin kelimenin önündeki ve arkasındaki cümleye bak. Tahminini sözlükten kontrol et ve kelime defterine yaz.' },
  yazma: { a: 'Yazma becerisi', g: 'Yazma', kz: 'T.Y.5.3 Yazıda içerik ve yapıya yönelik seçimlerini yönetir.', on: 'Yazmadan önce plan yap, taslağı yazdıktan sonra kontrol listesiyle gözden geçir.' },
  gorsel: { a: 'Görsel, grafik ve tablo okuma', g: 'Okuma', kz: 'T.O.5.6 Görselle iletilen anlamı belirler.', on: 'Grafik ve tablolarda önce başlığa, sonra eksenlere ve birimlere bak. Yalnızca görselde olan bilgiye dayanarak karar ver.' },
  anafikir: { a: 'Konu ve ana fikir', g: 'Okuma', kz: 'T.O.5.8 Metnin konusunu ve ana fikrini belirler.', on: 'Konu için “Metin neyi anlatıyor?”, ana fikir için “Yazar bize ne söylemek istiyor?” diye sor.' },
  cikarim: { a: 'Çıkarım yapma', g: 'Okuma', kz: 'T.O.5.8 Basit çıkarımlarla metnin derin anlamını belirler.', on: 'Metinde açıkça yazmayanı ipuçlarından bul. Cevabını destekleyen cümleyi metinden göster.' },
  unsur: { a: 'Hikâye unsurları', g: 'Okuma', kz: 'T.O.5.13 Öyküleyici metinde hikâye unsurlarını belirler.', on: 'Kişiler, yer, zaman ve olay kutularını metinden bulduğun bilgilerle doldur.' },
  ozet: { a: 'Olay sırası ve özetleme', g: 'Okuma', kz: 'T.O.5.21 Okuduğu metni özetler.', on: 'Olayları sıraya koy, önemli olanları seç, kendi cümlelerinle kısaca anlat.' }
});
var R5 = {
  t1: 'linear-gradient(135deg,#0b5d8f,#1aa6c9 60%,#ffd166)',
  t2: 'linear-gradient(135deg,#5a1720,#b3262f 60%,#e09100)',
  t3: 'linear-gradient(135deg,#5b2a86,#c04fb0 60%,#ff9e7a)',
  t4: 'linear-gradient(135deg,#6b3a12,#c26a1a 60%,#f2c14e)',
  t5: 'linear-gradient(135deg,#0f5132,#2a9d6f 60%,#bde26b)',
  t6: 'linear-gradient(135deg,#0a4b6e,#18a0a0 60%,#9be15d)'
};
/* metin kaydı: kitap metni, test soruları ve oyun kelimeleri */
function MET5(tema, id, ad, s, konular, sorular, kel) {
  var t = TEMALAR.filter(function (x) { return x.no === tema.no; })[0];
  if (!t) { t = { no: tema.no, ad: tema.ad, metinler: [] }; TEMALAR.push(t); }
  sorular.forEach(function (q) { if (konular.indexOf(q.k) < 0) konular.push(q.k); });
  t.metinler.push({ id: id, ad: ad, s: s, konular: konular, sorular: sorular });
  if (kel) KELIMELER[id] = kel;
}
/* =====================================================================
   5. SINIF – 1. TEMA: OYUN DÜNYASI (1. kitap, s. 12–65)
   Program: hece yapısı ve satır sonunda kelimelerin bölünmesi · nokta, kısa çizgi
   isim ve fiili ayırt etme · tahmin bildiren yapılar (-Abil-, -mIştIr, -mIş olmalı)
   tahmin bildiren sözcükler · eş, yakın, zıt anlamlı ve eş sesli kelimeler
   T.O.5.4 tahmin · T.O.5.6 görsel okuma · T.O.5.7 anahtar kelimeler
   ===================================================================== */
var TEMA51 = { no: 1, ad: 'Oyun Dünyası' };
Object.assign(KONULAR, {
  hece: { a: 'Hece ve satır sonunda bölme', g: 'Yazım', kz: 'T.Y.5.16 Kelimeleri hecelerine ayırır; satır sonuna sığmayan kelimeleri kısa çizgiyle böler.', on: 'Her hecede bir ünlü vardır. Satır sonunda kelime hecesinden bölünür, kısa çizgi satırın sonuna konur; tek harf satırda yalnız bırakılmaz.' },
  nokta: { a: 'Nokta ve kısa çizgi', g: 'Noktalama', kz: 'T.Y.5.16 Noktayı ve kısa çizgiyi işlevine uygun kullanır.', on: 'Nokta: cümle sonu, kısaltma, sıra bildiren sayı (3.), tarih (21.11.2026), saat (10.30), dört ve fazla rakamlı sayılar (12.500), internet adresi, çarpma.' },
  isimfiil: { a: 'İsim ve fiil', g: 'Dil bilgisi', kz: 'DYS.5 Okuduğu metinde isim ve fiili ayırt eder.', on: 'Varlıklara ad olan kelimeler isimdir (top, oyun, sevgi). İş, oluş, hareket bildirenler fiildir; “-mak/-mek” eki alabilirler (koş-mak, oyna-mak).' },
  tahminsoz: { a: 'Tahmin bildiren sözcükler', g: 'Söz varlığı', kz: 'DYS.5 Tahmin bildiren sözcükleri işlevine uygun kullanır.', on: 'belki, sanki, galiba, muhtemelen, herhâlde, acaba, bence, umarım… Bu sözcükler kesin olmayan, tahmine dayalı anlatım kurar.' },
  tahminyapi: { a: 'Tahmin bildiren yapılar', g: 'Dil bilgisi', kz: 'DYS.5 -Abil-, -mIştIr ve -mIş olmalı yapılarını tahmin anlamıyla kullanır.', on: 'yağ-abil-ir (olasılık), gel-miş-tir (tahmin), unut-muş olmalı (güçlü tahmin). Bu ekler kesin değil, olası bir durumu anlatır.' },
  esanlam: { a: 'Eş ve yakın anlamlı kelimeler', g: 'Söz varlığı', kz: 'DYS.5 Eş ve yakın anlamlı kelimeleri ayırt eder.', on: 'Yazılışı farklı, anlamı aynı olanlar eş anlamlıdır (okul-mektep). Anlamları birbirine yakın ama tam aynı olmayanlar yakın anlamlıdır (bakmak-süzmek).' },
  zitanlam: { a: 'Zıt anlamlı kelimeler', g: 'Söz varlığı', kz: 'DYS.5 Zıt anlamlı kelimeleri kullanır.', on: 'Anlamca birbirinin karşıtı olan kelimeler zıt anlamlıdır: kazanmak-kaybetmek, hızlı-yavaş. “-sız/-ma” ekli olumsuzluk zıtlık değildir: güzel-güzel değil.' },
  essesli: { a: 'Eş sesli kelimeler', g: 'Söz varlığı', kz: 'DYS.5 Eş sesli kelimeleri cümledeki anlamına göre ayırt eder.', on: 'Yazılışı ve okunuşu aynı, anlamı farklı kelimeler eş seslidir: yüz (sayı) – yüz (surat) – yüz- (suda yüzmek). Anlamı cümleden anlarız.' }
});

/* ----------------------------- KONU KARTLARI ----------------------------- */
KONU_DERS.hece = { a: 'Hece ve satır sonunda bölme', ik: '✂️', kartlar: [
  dKart('Her hecede bir ünlü', ['mutlu', 'Kelimeyi ağır ağır söyle, ağzının kaç kez açıldığını say: işte o kadar hece!'],
    `<div class="kural">Hece, ağzımızın bir açılışta çıkardığı ses ya da ses birliğidir. Türkçede <b>her hecede bir ünlü</b> bulunur; kelimede kaç ünlü varsa o kadar hece vardır.</div>
     <div class="harfler"><span class="ce">o</span><span>yun</span><span>cak</span></div>
     <div class="ornek"><b>Örnek</b>top (1 hece) · ip (1) · sek-sek (2) · sak-lam-baç (3) · bas-ket-bol (3) · a-ra-ba (3)</div>
     <div class="ipucu5">İki ünlü arasındaki tek ünsüz, sonraki heceye geçer: a-<i class="y">r</i>a-ba. Yan yana iki ünsüz varsa ayrılır: ar-<i class="y">k</i>a-daş.</div>`,
    dES('hece', 'Kelimeyi hece sayısıyla eşleştir.', [['ip', '1 hece'], ['körebe', '3 hece'], ['oyun', '2 hece'], ['salıncaklar', '4 hece']], null, 'ip (i… tek ünlü), kö-re-be, o-yun, sa-lın-cak-lar.')),
  dKart('Satır sonunda kelime nasıl bölünür?', ['dusun', 'Defterin sonuna geldin ama kelime sığmıyor. Kısa çizgi yardıma koşar!'],
    `<div class="kural">Satıra sığmayan kelime <b>hecesinden</b> bölünür ve satırın sonuna <b>kısa çizgi (-)</b> konur. Alt satır çizgiyle başlamaz.</div>
     <div class="ornek"><b>Doğru</b>Teneffüste arkadaşlarımla saklam-<br>baç oynadık.</div>
     <div class="dikkat">Tek harflik hece satır sonunda ya da başında yalnız bırakılmaz: <s>a-</s>raba yerine ara-ba. Kısaltmalar ve sayılar bölünmez.</div>`,
    dMC('hece', 'Satır sonunda bölünmesi doğru olan hangisidir?', ['oyun-cak', 'oy-uncak', 'o-yuncak', 'oyu-ncak'], ['Doğru: o-yun-cak hecelerinden “oyun-cak” biçiminde bölünür.', '“oy” bir hece değildir; hece sınırına uyulmamış.', 'Tek harfli hece (o) satırda yalnız bırakılmaz.', '“ncak” bir hece değildir.']))
] };
KONU_DERS.nokta = { a: 'Nokta ve kısa çizgi', ik: '⏺️', kartlar: [
  dKart('Noktanın görevleri', ['mutlu', 'Nokta yalnızca cümle bitirmez; tarihlerde, saatlerde, sayılarda da çalışır.'],
    `<table class="tbl5"><tr><th>Görev</th><th>Örnek</th></tr>
      <tr><td>Tamamlanmış cümlenin sonu</td><td>Bugün ip atladık<i class="k">.</i></td></tr>
      <tr><td>Kısaltmaların sonu</td><td>Dr<i class="k">.</i> · Prof<i class="k">.</i> · sf<i class="k">.</i></td></tr>
      <tr><td>Sıra bildiren sayı</td><td>5<i class="k">.</i> sınıf · 2<i class="k">.</i> kat</td></tr>
      <tr><td>Tarihte gün, ay, yıl arası</td><td>23<i class="k">.</i>04<i class="k">.</i>2026</td></tr>
      <tr><td>Saat ve dakika arası</td><td>10<i class="k">.</i>30’da</td></tr>
      <tr><td>Dört ve fazla rakamlı sayılar</td><td>12<i class="k">.</i>500 kişi</td></tr>
      <tr><td>İnternet adresi · çarpma</td><td>www<i class="k">.</i>meb<i class="k">.</i>gov<i class="k">.</i>tr · 3<i class="k">.</i>4=12</td></tr></table>
     <div class="dikkat">Sıra sayısından sonra nokta konursa “-ıncı” eki yazılmaz: <s>5.inci</s> → 5. ya da beşinci.</div>`,
    dSN('nokta', 'Noktanın hangi görevde kullanıldığını seç.', ['Sıra bildirme', 'Tarih / saat', 'Sayıyı gruplama'], [['3. sınıfta okuma şenliği yaptık.', 0], ['Maç 14.45’te başladı.', 1], ['Stadyumda 25.000 kişi vardı.', 2], ['29.10.2026 Perşembe', 1], ['Yarışmada 1. olduk.', 0], ['Okulda 1.250 kitap var.', 2]])),
  dKart('Kısa çizgi ile nokta arasında', ['dusun', 'Kısa çizgi heceleri gösterir, satır sonunda kelimeyi böler.'],
    `<div class="kural">Kısa çizgi (-) 1. satıra sığmayan kelimeyi böler, 2. kelimenin hecelerini gösterir: <i class="m">sek-sek</i>, <i class="m">kö-re-be</i>.</div>
     <div class="ornek"><b>Karşılaştır</b>Tarih: 19.05.2026 (nokta) · Heceler: ço-cuk (kısa çizgi)</div>`,
    dBS('nokta', 'Doğru noktalama işaretini seç.', 'Turnuva 12[[.|-|,]]06[[.|-|,]]2026 tarihinde saat 09[[.|-|:]]30’da başladı. Takımımız 2[[.|-|,]] oldu. “Körebe” kelimesinin heceleri: kö[[-|.|,]]re[[-|.|,]]be', 'Tarihte ve saatte nokta, sıra sayısından sonra nokta, hecelerde kısa çizgi kullanılır.'))
] };
KONU_DERS.isimfiil = { a: 'İsim ve fiil', ik: '🏷️', kartlar: [
  dKart('Adı olan her şey: isim', ['mutlu', 'Top, ip, oyun, arkadaşlık… Hepsinin bir adı var!'],
    `<div class="kural"><b>İsim</b>, varlıkları, kavramları, duyguları karşılayan kelimelerdir. Elle tutulabilen (top, ip) ya da tutulamayan (sevgi, eğlence, oyun) varlıkların adlarıdır.</div>
     <div class="kural"><b>Fiil</b>, iş, oluş, durum ve hareket bildiren kelimelerdir: koş-, at-, oyna-, sakla-, kazan-.</div>
     <div class="ipucu5">Fiil testi: Kelimenin sonuna <b>-mak / -mek</b> getir. “koşmak, atmak” oluyorsa fiil; “topmak, ipmek” olmuyorsa isimdir.</div>
     <div class="ornek"><b>Cümlede</b><i class="m">Çocuklar</i> bahçede <i class="m">top</i> <i class="k">oynadı</i>. (isim: çocuklar, bahçe, top · fiil: oynadı)</div>`,
    dSN('isimfiil', 'Kelime isim mi, fiil mi?', ['İsim', 'Fiil'], [['ip', 0], ['atladı', 1], ['takım', 0], ['koşuyor', 1], ['eğlence', 0, 'Elle tutulamaz ama bir kavramın adıdır.'], ['kazandık', 1]])),
  dKart('Aynı kök, farklı tür', ['sasir', '“Oyun” isim, “oyna-” fiil. İkisi akraba ama görevleri farklı!'],
    `<table class="tbl5"><tr><th>Fiil</th><th>İsim</th></tr><tr><td>oyna-</td><td>oyun, oyuncak</td></tr><tr><td>at-</td><td>atış</td></tr><tr><td>koş-</td><td>koşu</td></tr><tr><td>sev-</td><td>sevgi</td></tr></table>
     <div class="dikkat">Bir kelimenin türünü cümledeki görevine bakarak bul: “Koşu bitti.” (isim) · “Hızla koştu.” (fiil)</div>`,
    dIS('isimfiil', 'Paragraftaki <b>fiillere</b> dokun.', 'Teneffüs zili {çaldı}. Çocuklar bahçeye {koştu}. Ayşe ipi {çevirdi}, Kerem neşeyle {atladı}.', 'çaldı, koştu, çevirdi, atladı iş ve hareket bildirir. zil, çocuk, bahçe, ip isimdir.'))
] };
KONU_DERS.tahminsoz = { a: 'Tahmin bildiren sözcükler', ik: '🔮', kartlar: [
  dKart('Kesin değil, belki!', ['dusun', 'Emin olmadığımızda tahmin sözcükleri kullanırız.'],
    `<div class="kural">Kesin olarak bilmediğimiz bir durumu anlatırken <b>tahmin bildiren sözcükler</b> kullanırız.</div>
     <div class="harfler"><span>belki</span><span>sanki</span><span>galiba</span><span>muhtemelen</span><span>herhâlde</span><span>acaba</span><span>bence</span><span>umarım</span></div>
     <div class="ornek"><b>Karşılaştır</b>Yarın maç var. (kesin) · <i class="m">Galiba</i> yarın maç var. (tahmin)</div>
     <div class="ipucu5">Okumadan önce tahmin yaparken bu sözcükleri kullan: “Bence bu metinde bir oyun anlatılıyor, çünkü başlıkta ‘oyun’ geçiyor.”</div>`,
    dSN('tahminsoz', 'Cümle kesinlik mi, tahmin mi bildiriyor?', ['Kesinlik', 'Tahmin'], [['Maç saat üçte başladı.', 0], ['Galiba yağmur yağacak.', 1], ['Muhtemelen takımımız kazanır.', 1], ['Bugün beden eğitimi dersi var.', 0], ['Sanki biri bizi izliyor.', 1], ['Acaba Ali oyuna katılır mı?', 1]]))
] };
KONU_DERS.tahminyapi = { a: 'Tahmin bildiren yapılar', ik: '🧩', kartlar: [
  dKart('Tahmini ekler de anlatır', ['dusun', 'Sözcük olmadan da tahmin yürütebiliriz; fiile gelen bazı ekler bunu yapar.'],
    `<table class="tbl5"><tr><th>Yapı</th><th>Anlam</th><th>Örnek</th></tr>
      <tr><td>-Abil- (-abil/-ebil)</td><td>olasılık, ihtimal</td><td>Akşam yağmur yağ<i class="m">abil</i>ir.</td></tr>
      <tr><td>-mIştIr</td><td>tahmin</td><td>Kardeşim okula var<i class="m">mıştır</i>.</td></tr>
      <tr><td>-mIş olmalı</td><td>güçlü tahmin</td><td>Topu kapının önünde unut<i class="m">muş olmalı</i>.</td></tr></table>
     <div class="dikkat">“-abil-” bazen <b>yeterlilik</b> de bildirir: “Ben yüzebilirim.” (gücüm yeter). Anlamı cümleden anlarız.</div>`,
    dMC('tahminyapi', '“Hediyeyi dedesi göndermiş olmalı.” cümlesi hangi anlamı taşır?', ['Güçlü bir tahmin', 'Kesin bir bilgi', 'Bir emir', 'Bir soru'], ['Doğru: “-mış olmalı” güçlü tahmin bildirir.', 'Kesinlik olsaydı “Dedesi gönderdi.” derdik.', 'Emir bildiren bir yapı yok.', 'Cümlede soru eki yok.'])),
  dKart('Yapıyı yerinde kullan', ['mutlu', 'Cümleyi tahmine çevirmek kolay!'],
    `<div class="ornek"><b>Dönüştür</b>Paket geldi. → Paket gel<i class="m">miş olmalı</i>. · Paket gel<i class="m">miştir</i>. · Paket gel<i class="m">ebilir</i>.</div>`,
    dBS('tahminyapi', 'Cümleyi tahmin anlamı verecek biçimde tamamla.', 'Kutunun içinde [[bir oyuncak olabilir|bir oyuncak vardı|bir oyuncak yok]]. Bunu bize teyzem [[göndermiş olmalı|gönderdi|göndermedi]]. O da bunu çarşıdan [[almıştır|aldı|almadı]].', '-abil-, -mış olmalı ve -mıştır yapıları tahmin bildirir.'))
] };
KONU_DERS.anahtar = { a: 'Anahtar kelimeler ve kavram haritası', ik: '🗝️', kartlar: [
  dKart('Metnin kapısını açan kelimeler', ['dusun', 'Bir metinde en çok tekrar eden ve konuyu taşıyan kelimeler anahtar kelimelerdir.'],
    `<div class="kural">Anahtar kelimeler metnin konusunu ve ana fikrini taşır. Onları bulmak metni hatırlamayı kolaylaştırır.</div>
     <div class="ornek"><b>Nasıl bulurum?</b>1. Başlığa bak. 2. Sık tekrar eden kelimeleri işaretle. 3. “Bu kelime çıkarsa metin anlaşılır mı?” diye sor.</div>
     <div class="ipucu5">Anahtar kelimeleri ortadaki konunun çevresine yerleştirerek bir <b>kavram haritası</b> yap.</div>`,
    dCK('anahtar', '“Oyunların çocuk gelişimine katkısı” konulu bir metnin anahtar kelimeleri hangileri olabilir?', ['oyun', 'paylaşma', 'hareket', 'pazar', 'kural', 'fatura'], [0, 1, 2, 4], ['Konunun kendisi.', 'Oyunla öğrenilen değer.', 'Oyunun bedene katkısı.', 'Konuyla ilgisi yok.', 'Oyunların temel unsurlarından.', 'Konuyla ilgisi yok.']))
] };

KONU_DERS.esanlam = { a: 'Eş ve yakın anlamlı kelimeler', ik: '👯', kartlar: [
  dKart('Farklı yazılır, aynı anlatır', ['mutlu', '“Cevap” da “yanıt” da aynı şeyi anlatır. İkisi kelime ikizi!'],
    `<div class="kural"><b>Eş anlamlı</b> kelimelerin yazılışları farklı, anlamları aynıdır. Biri diğerinin yerine kullanılınca cümlenin anlamı değişmez.</div>
     <table class="tbl5"><tr><th>Kelime</th><th>Eş anlamlısı</th></tr><tr><td>okul</td><td>mektep</td></tr><tr><td>cevap</td><td>yanıt</td></tr><tr><td>arkadaş</td><td>dost</td></tr><tr><td>hızlı</td><td>çabuk, seri</td></tr><tr><td>armağan</td><td>hediye</td></tr></table>
     <div class="kural"><b>Yakın anlamlı</b> kelimelerin anlamları birbirine yakındır ama tam aynı değildir: bakmak – süzmek, ip – halat, koşmak – seğirtmek.</div>
     <div class="ipucu5">Yazında aynı kelimeyi tekrar etmek yerine eş anlamlısını kullanırsan anlatımın zenginleşir.</div>`,
    dES('esanlam', 'Kelimeyi eş anlamlısıyla eşleştir.', [['yanıt', 'cevap'], ['mektep', 'okul'], ['armağan', 'hediye'], ['çabuk', 'hızlı']]))
] };
KONU_DERS.zitanlam = { a: 'Zıt anlamlı kelimeler', ik: '↔️', kartlar: [
  dKart('Tam tersi!', ['sasir', 'Kazanmak ile kaybetmek, aynı oyunun iki ucudur.'],
    `<div class="kural">Anlamca birbirinin karşıtı olan kelimelere <b>zıt anlamlı</b> kelimeler denir.</div>
     <div class="harfler"><span>uzun ↔ kısa</span><span>hızlı ↔ yavaş</span><span>kazanmak ↔ kaybetmek</span><span>ileri ↔ geri</span><span>yukarı ↔ aşağı</span></div>
     <div class="dikkat">Olumsuz biçim zıt anlam değildir: “güzel” kelimesinin zıt anlamlısı “güzel değil” değil, <b>çirkin</b>dir. “gelmek – gelmemek” de zıt anlam değil, olumsuzluktur.</div>`,
    dSN('zitanlam', 'Kelime çifti zıt anlamlı mı?', ['Zıt anlamlı', 'Zıt anlamlı değil'], [['uzun – kısa', 0], ['güzel – güzel değil', 1, 'Bu olumsuzluktur; zıt anlamlısı “çirkin”dir.'], ['kazanmak – kaybetmek', 0], ['atlamak – atlamamak', 1, 'Olumsuzluk eki zıtlık yapmaz.'], ['ileri – geri', 0]]))
] };
KONU_DERS.essesli = { a: 'Eş sesli kelimeler', ik: '🔊', kartlar: [
  dKart('Aynı ses, farklı anlam', ['dusun', '“Yüz” deyince aklına ne geliyor: sayı mı, surat mı, denizde yüzmek mi?'],
    `<div class="kural">Yazılışları ve okunuşları aynı, anlamları farklı kelimelere <b>eş sesli (sesteş)</b> kelimeler denir. Hangi anlamda kullanıldığını cümleden anlarız.</div>
     <table class="tbl5"><tr><th>Kelime</th><th>1. anlam</th><th>2. anlam</th></tr><tr><td>yüz</td><td>Bahçede <i class="m">yüz</i> çocuk vardı. (sayı)</td><td>Ellerini ve <i class="m">yüzünü</i> yıka. (surat)</td></tr><tr><td>çay</td><td>Kahvaltıda <i class="m">çay</i> içtik. (içecek)</td><td>Köyün yanından bir <i class="m">çay</i> akar. (küçük akarsu)</td></tr><tr><td>at</td><td>Dedemin bir <i class="m">atı</i> var. (hayvan)</td><td>Topu bana <i class="m">at</i>! (fırlat)</td></tr></table>`,
    dMC('essesli', '“Topu bana <b>at</b>!” cümlesindeki “at” hangi cümledeki “at” ile aynı anlamdadır?', ['Taşı uzağa at.', 'Atın yelesi rüzgârda uçuşuyordu.', 'Çiftlikte üç at vardı.', 'At arabasıyla köye gittik.'], ['Doğru: ikisi de “fırlatmak” anlamında.', 'Burada hayvan anlamında.', 'Burada hayvan anlamında.', 'Burada hayvan anlamında.']))
] };

/* ----------------------------- METİNLER ----------------------------- */
DERS.t1m1 = { ik: '⏸️', kart: ['hece', 'tahminsoz'],
  giris: '“Oyun Durdu!” bir dinleme metni. Dinlerken tahmin yapacak, heceleri ve tahmin sözcüklerini keşfedeceğiz.',
  strateji: [
    dSK('👂', 'Strateji: Dinlemeden önce tahmin et', 'Başlıktan ipucu topla', `<p>Dinlemeye başlamadan önce başlığa ve görsellere bak, aklına gelenleri söyle:</p><div class="kural">1. Başlık ne anlatıyor? 2. Görselde ne var? 3. Bence ne olacak, çünkü…</div>
      <div class="ornek"><b>Mürek düşünüyor (model)</b>“Başlık ‘Oyun Durdu!’ Ünlem işareti var; demek ki oyunu durduran önemli, belki şaşırtıcı bir şey olmuş. Bence oyunda bir sorun çıkıyor, çünkü oyunlar sebepsiz durmaz.”</div>`, ['dusun', 'Tahmin yanlış çıkabilir; önemli olan gerekçeli tahmin yapmak.']),
    dTH('tahmin', bAF(R5.t1, '⏸️', 'Dinleme metni', 'Oyun Durdu!', 'Bir sokak, bir top ve bir ses'), 'Başlıkta ünlem işareti var. Sence oyun neden durmuş olabilir?', ['Oyunu durduran beklenmedik bir olay yaşanmıştır.', 'Çocuklar oyunu çok sevdikleri için durdurmuştur.', 'Oyun hiç başlamamıştır.', 'Oyunun kuralları yoktur.'], 'Ünlem işareti şaşkınlık ve beklenmedik bir durumu düşündürür.'),
    dBS('tahminsoz', 'Tahmin cümlelerini tamamla.', '[[Bence|Kesinlikle|Dün]] bu metinde çocuklar sokakta oynuyor. [[Belki|Elbette|Her zaman]] oyunu bir komşu durdurur. [[Acaba|Mutlaka|Hep]] oyun yeniden başlayacak mı?', 'Bence, belki, acaba tahmin ve merak bildirir; kesinlik bildiren sözcükler tahmin cümlesine uymaz.')
  ],
  alistirma: [
    dKN('cikarim', bCUM('Sokakta Bir Akşam', ['Mahallenin çocukları akşamüstü sokakta top oynuyordu.', 'Birden üst kattan bir pencere açıldı.', 'Yaşlı Hasan Amca, “Çocuklar, torunum uyuyor!” diye seslendi.', 'Çocuklar topu bıraktı ve parka doğru yürüdü.']), 'Çocukların oyunu durdurmasının sebebi nedir? Seç, sonra sebebi gösteren cümleye dokun.', ['Bir bebeğin uyuyor olması', 'Havanın kararması', 'Topun patlaması', 'Oyunun bitmesi'], 2, 'Hasan Amca torununun uyuduğunu söylüyor; çocuklar da saygı göstererek oyunu başka yere taşıyor.'),
    dES('hece', 'Kelimeleri satır sonunda doğru bölünmüş biçimleriyle eşleştir.', [['pencere', 'pen-cere'], ['mahalle', 'ma-halle'], ['komşular', 'kom-şular'], ['saklambaç', 'saklam-baç']], null, 'Kelimeler hece sınırından bölünür: pen-ce-re, ma-hal-le, kom-şu-lar, sak-lam-baç.'),
    dDY('hece', 'İfadeleri değerlendir.', [['Türkçede her hecede bir ünlü vardır.', true], ['“Top” kelimesi iki hecelidir.', false, '“top” tek hecelidir; içinde tek ünlü var.'], ['Satır sonunda kelimeyi böldüğümüzde kısa çizgiyi alt satırın başına koyarız.', false, 'Kısa çizgi satırın sonuna konur.'], ['“A-raba” biçiminde bölmek yanlıştır.', true, 'Tek harfli hece satırda yalnız bırakılmaz.']]),
    dIS('tahminsoz', 'Tahmin bildiren sözcüklere dokun.', 'Topu kim attı {acaba}? {Galiba} Mert’in ayağı kaydı. {Belki} de rüzgâr topu sürükledi. Yarın {herhâlde} yine oynarız.', 'acaba, galiba, belki, herhâlde kesin olmayan, tahmine dayalı anlatım kurar.'),
    dSR('ozet', 'Dinleme metni gibi bir olay dizisini sıraya koy.', ['Çocuklar sokakta oyuna başlar.', 'Oyunu durduran bir olay yaşanır.', 'Çocuklar sorunu konuşur.', 'Herkesin memnun kalacağı bir çözüm bulunur.']),
    dAC('tahminsoz', 'Bir oyunun yarıda kesildiği bir anı düşün. Sonra ne olabileceğini tahmin eden iki cümle yaz. En az bir tahmin sözcüğü kullan.', [[2, 'Tahmin sözcüğü kullanma', ['belki', 'galiba', 'sanki', 'muhtemelen', 'herhalde', 'acaba', 'bence', 'umarim'], 1], [2, 'Oyunla ilgili bir durum yazma', ['oyun', 'top', 'ip', 'mac', 'arkadas', 'sokak', 'bahce'], 1], [1, 'Gerekçe yazma', ['cunku', 'icin', 'bu yuzden'], 1]], 'Oyunumuz yağmur başlayınca yarıda kaldı. Bence yağmur dinince yeniden sokağa çıkarız, çünkü maçın sonucunu merak ediyoruz. Belki bu kez annelerimiz de bizi izler.')
  ],
  yazma: { baslik: 'Kısa ileti: Oyuna davet', baslikIste: false, gorev: '<p>Arkadaşlarını hafta sonu bir sokak oyununa davet eden kısa bir <b>ileti</b> yaz. Oyunun adını, yerini ve saatini belirt. Saati yazarken <b>noktayı</b> doğru kullan (örneğin 10.30). Davetinde en az bir <b>tahmin sözcüğü</b> geçsin.</p>',
    plan: { okur: [['Sınıf arkadaşlarım', 'Samimi bir dil'], ['Mahalle grubu', 'Kısa ve açık']], fikir: ['Selamlama', 'Oyunun adı', 'Yer', 'Saat (nokta ile)', 'Ne getirmeli?', 'Kapanış ve tahmin'], en: 3, not: 'İleti kısa olur ama gerekli bilgiyi eksiksiz verir: kim, ne, nerede, ne zaman?' },
    taslak: { min: 35, cumle: 4, kelAd: 'Tahmin sözcükleri', kelimeler: ['belki', 'galiba', 'muhtemelen', 'herhâlde', 'bence', 'umarım', 'sanki'], kelEn: 1, baslatici: ['Merhaba arkadaşlar,', 'Cumartesi', 'Saat', 'Yanınızda', 'Umarım'], kontrol: [['Saati noktayla yazdın (10.30 gibi)', '\\d{1,2}\\.\\d{2}', 1]] },
    ozk: ['Oyunun adını yazdım.', 'Yeri ve saati belirttim.', 'Saati noktayla doğru yazdım.', 'Tahmin sözcüğü kullandım.', 'Cümlelerimi büyük harfle başlatıp noktayla bitirdim.'], dilAd: 'Dil: tahmin sözcükleri',
    model: 'Merhaba arkadaşlar, cumartesi günü parkta yakar top oynuyoruz. Buluşma saatimiz 10.30. Yanınızda su ve şapka getirin. Bence iki takım kurarsak oyun daha eğlenceli olur. Hava güzel olursa belki öğleden sonra ip de atlarız. Umarım hepiniz gelirsiniz!' }
};

DERS.t1m2 = { ik: '🏀', kart: ['isimfiil', 'nokta'],
  giris: '“Topsuz Basketbol Oyunu” bize oyunların farklı biçimlerde oynanabileceğini düşündürüyor. İsimleri ve fiilleri, noktanın görevlerini öğreneceğiz.',
  strateji: [
    dSK('🖼️', 'Strateji: Görseli oku', 'Resimler de konuşur', `<div class="kural">Görsel okurken: 1. Kimler var? 2. Ne yapıyorlar? 3. Yüz ifadeleri ne anlatıyor? 4. Başlıkla nasıl bir ilişki var?</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Görselde potaya atış yapan çocuklar var ama ellerinde top yok! Sanki hayalî bir topla oynuyorlar. Başlıktaki ‘topsuz’ kelimesi de bunu destekliyor.”</div>`, ['dusun', 'Görseldeki her ayrıntı bir ipucudur.']),
    dTH('tahmin', bAF(R5.t1, '🏀', 'Okul bahçesi', 'Topsuz Basketbol Oyunu', 'Pota var, top yok!'), '“Topsuz basketbol” nasıl oynanıyor olabilir?', ['Çocuklar hayal güçleriyle, topu varmış gibi oynuyor olabilir.', 'Basketbol topu ile futbol oynanıyordur.', 'Oyun televizyondan izleniyordur.', 'Oyunda hiç hareket yoktur.'], '“Topsuz” kelimesi topun olmadığını, oyunun yine de oynandığını anlatıyor; bu da hayal gücünü düşündürür.'),
    dHR('anahtar', 'kavram', '🏀 Topsuz Basketbol', 'Metnin anahtar kelimelerini kavram haritasına yerleştir.', ['Nerede?=okul bahçesi', 'Ne eksik?=top', 'Neyle oynanıyor?=hayal gücü', 'Sonuç?=eğlence'], ['fatura', 'deniz'])
  ],
  alistirma: [
    dSN('isimfiil', 'Paragraftan seçilen kelimeleri türüne göre ayır.', ['İsim', 'Fiil'], [['pota', 0], ['sıçradı', 1], ['hayal', 0], ['alkışladık', 1], ['oyuncu', 0], ['güldü', 1]]),
    dIS('isimfiil', 'Paragraftaki <b>isimlere</b> dokun.', 'Elif, hayalî {topu} {potaya} attı. Bütün {sınıf} sevinçle bağırdı. {Öğretmenimiz} de bu {oyuna} katıldı.', 'top, pota, sınıf, öğretmen, oyun varlık ya da kavram adıdır. attı, bağırdı, katıldı fiildir.'),
    dMC('gorsel', 'Grafiğe göre aşağıdakilerden hangisi <b>söylenemez</b>?', ['Öğrencilerin çoğu basketbolu hiç sevmez.', 'En çok tercih edilen oyun yakar toptur.', 'Basketbolu seçenler ip atlamayı seçenlerden fazladır.', 'Saklambacı en az öğrenci seçmiştir.'], ['Grafikte “sevmeme” bilgisi yok; yalnızca tercih sayıları var. Bu yargıya ulaşılamaz.', 'Yakar top 12 ile en yüksek.', 'Basketbol 9, ip atlama 6.', 'Saklambaç 4 ile en düşük.'], 'Grafik sorularında yalnızca grafikteki bilgilere dayan.', bGR('5/A sınıfının teneffüste en sevdiği oyun (örnek veri)', [['Yakar top', 12], ['Basketbol', 9], ['İp atlama', 6], ['Saklambaç', 4]], 'öğrenci')),
    dBS('nokta', 'Doğru noktalama işaretini seç.', 'Okulumuzun basketbol turnuvası 14[[.|,|-]]03[[.|,|-]]2026 tarihinde yapıldı[[.|,|-]] Turnuvayı 1[[.|,|-]]250 kişi izledi. Biz 3[[.|,|-]] olduk.', 'Tarihte, cümle sonunda, dört rakamlı sayıda ve sıra sayısında nokta kullanılır.'),
    dDY('nokta', 'İfadeleri değerlendir.', [['“5.inci sınıf” yazımı doğrudur.', false, 'Sıra sayısından sonra nokta varsa ek yazılmaz: 5. sınıf ya da beşinci sınıf.'], ['“Saat 15.45’te maç başladı.” cümlesinde nokta, saat ile dakikayı ayırmıştır.', true], ['Kısaltmaların sonuna nokta konabilir: Dr., Prof.', true], ['Dört rakamlı sayılarda nokta hiç kullanılmaz.', false, 'Dört ve fazla rakamlı sayılar sondan üçlü gruplara ayrılabilir: 1.250.']]),
    dAC('isimfiil', 'Kendi uydurduğun bir oyunu iki cümleyle anlat. Sonra kullandığın bir ismi ve bir fiili yaz.', [[2, 'Oyunu anlatma', ['oyun', 'oyna', 'kural', 'takim', 'top', 'kosar'], 1], [2, 'İsim örneği belirtme', ['isim'], 1], [1, 'Fiil örneği belirtme', ['fiil'], 1]], 'Oyunumuzun adı Renk Avı. Ebe bir renk söyler, herkes o renkte bir şeye koşar. İsim: renk. Fiil: koşar.')
  ],
  yazma: { baslik: 'Oyun kuralları yazıyorum', baslikIste: true, gorev: '<p>Topsuz basketbol gibi <b>hayal gücüyle oynanan</b> bir oyun düşün ve kurallarını anlatan bir paragraf yaz. İlk satıra oyunun adını başlık olarak koy. Kuralları sırayla anlat; en az iki kez <b>“ilk olarak, sonra, en sonunda”</b> gibi sıralama sözü kullan.</p>',
    plan: { okur: [['Küçük kardeşim', 'Kolay ve açık anlat'], ['Sınıf arkadaşlarım', 'Kuralları net yaz']], fikir: ['Oyunun adı', 'Kaç kişi oynar?', 'Nerede oynanır?', 'Nasıl başlar?', 'Kurallar', 'Kim kazanır?'], en: 3, not: 'Kural metinlerinde sıralama çok önemlidir. Oyunu hiç bilmeyen biri bile okuyup oynayabilmeli.' },
    taslak: { min: 50, cumle: 5, kelAd: 'Sıralama sözleri', kelimeler: ['ilk olarak', 'önce', 'sonra', 'ardından', 'en sonunda', 'son olarak'], kelEn: 2, baslatici: ['Bu oyun', 'İlk olarak', 'Sonra', 'Ardından', 'En sonunda'] },
    ozk: ['Başlık olarak oyunun adını yazdım.', 'Kaç kişiyle ve nerede oynandığını belirttim.', 'Kuralları sırayla anlattım.', 'Sıralama sözleri kullandım.', 'Yazım ve noktalamayı kontrol ettim.'], dilAd: 'Dil: sıralama sözleri',
    model: 'Görünmez Top\nBu oyun bahçede altı kişiyle oynanır. İlk olarak iki takım kurulur ve herkes hayalî bir topu varmış gibi düşünür. Sonra ebe, topu havaya atmış gibi yapar. Topu yakaladığını gösteren oyuncu potaya atış yapar. Ardından diğer takım sayıyı tahmin eder. En sonunda en çok sayıyı tahmin eden takım kazanır.' }
};

DERS.t1m3 = { ik: '🪢', kart: ['esanlam', 'zitanlam', 'essesli'],
  giris: '“Bir İp Bul, Oyuna Başla!” basit bir iple ne çok oyun oynanabileceğini gösteriyor. Kelimeler arasındaki anlam ilişkilerini keşfedeceğiz.',
  strateji: [
    dSK('📒', 'Strateji: Kelime avcısı ol', 'Bilmediğin kelimenin anlamını tahmin et', `<div class="kural">1. Kelimenin geçtiği cümleyi yeniden oku. 2. Önceki ve sonraki cümlelere bak. 3. Tahminini yaz. 4. Sözlükten kontrol et. 5. Kelime defterine kaydet.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“<i>Çocuklar ipi <b>gerdi</b>, sonra ip sallanmaya başladı.</i> İp sallanmadan önce düz ve sıkı tutulmuş olmalı. ‘Germek’ galiba ‘iki uçtan çekip düzleştirmek’ demek.”</div>`, ['dusun', 'Bağlam, kelimenin en iyi öğretmenidir.']),
    dMC('sozvar', '“Çocuklar <b>sırayla</b> ipe girip çıkıyordu; kimse <b>acele</b> etmiyordu.” Cümlede “acele etmemek” ne anlama gelir?', ['Sabırlı olmak, sırasını beklemek', 'Hızlıca koşmak', 'Oyundan çıkmak', 'Kuralları bozmak'], ['Doğru: “sırayla” kelimesi ipucu veriyor.', 'Acele etmemek hızlı davranmanın tersidir.', 'Çocuklar oyuna devam ediyor.', 'Sırayla oynamak kurala uymaktır.']),
    dHR('anahtar', 'kavram', '🪢 İp', 'Bir iple oynanabilecek oyunları ve kazandırdıklarını kavram haritasına yerleştir.', ['Oyun 1=ip atlama', 'Oyun 2=halat çekme', 'Bedene katkı=kaslar güçlenir', 'Değer=yardımlaşma'], ['bilgisayar', 'uyumak'])
  ],
  alistirma: [
    dES('esanlam', 'Eş anlamlı kelimeleri eşleştir.', [['oyun', 'eğlence'], ['arkadaş', 'dost'], ['hızlı', 'çabuk'], ['cevap', 'yanıt']], null, 'Not: “oyun-eğlence” tam eş anlamlı değil, yakın anlamlıdır; diğerleri eş anlamlıdır.'),
    dSN('zitanlam', 'Kelime çiftleri arasındaki anlam ilişkisini seç.', ['Eş / yakın anlam', 'Zıt anlam'], [['kazanmak – kaybetmek', 1], ['ip – halat', 0, 'Yakın anlamlı: halat kalın iptir.'], ['uzun – kısa', 1], ['zor – güç', 0], ['ileri – geri', 1], ['neşeli – mutlu', 0]]),
    dMC('essesli', '“Halat çekmede iki takım <b>yüz</b> yüze geldi.” cümlesindeki “yüz” hangi cümledeki “yüz” ile aynı anlamdadır?', ['Utancından yüzü kızardı.', 'Okulumuzda yüz öğrenci var.', 'Yazın denizde yüzdük.', 'Kitabın yüz sayfasını okudum.'], ['Doğru: ikisi de “surat” anlamında.', 'Burada sayı bildiriyor.', 'Burada suda ilerlemek anlamında.', 'Burada sayı bildiriyor.'], 'Eş sesli kelimelerin anlamını cümleden anlarız.'),
    dBS('zitanlam', 'Boşluklara zıt anlamlısını getir.', 'İp atlarken bazen [[yavaş|hızlı|çabuk]], bazen hızlı sayarız. Oyunda kazanmak da [[kaybetmek|yenmek|bitirmek]] de vardır. İpi kimi zaman [[aşağıdan|yukarıdan|yüksekten]] kimi zaman yukarıdan çeviririz.', 'yavaş-hızlı, kazanmak-kaybetmek, aşağı-yukarı zıt anlamlıdır.'),
    dKN('cikarim', bCUM('Halat Çekme', ['İki takım halatın iki ucuna geçti.', 'Bizim takımda en küçük olan bendim.', 'Ama hep birlikte aynı anda çekince halat bize doğru kaydı.', 'Kazandığımızda anladım ki güç, birlikte olmaktan geliyordu.']), 'Metinden hangi sonuç çıkarılabilir? Seç, sonra bu sonucu en açık anlatan cümleye dokun.', ['Birlikte hareket etmek güç kazandırır.', 'En büyük çocuk her zaman kazanır.', 'Halat çekme tehlikeli bir oyundur.', 'Küçük çocuklar oyuna katılmamalıdır.'], 3, 'Son cümle, gücün birlikte olmaktan geldiğini açıkça söylüyor.'),
    dAC('esanlam', '“Arkadaş” ve “dost” kelimelerini birer cümlede kullan. Sonra bu kelimeler arasındaki anlam ilişkisini yaz.', [[2, 'İki kelimeyi de kullanma', ['arkadas', 'dost'], 2], [2, 'Anlam ilişkisini belirtme', ['es anlam', 'esanlam', 'ayni anlam', 'yakin anlam'], 1], [1, 'Cümleleri oyunla ilişkilendirme', ['oyun', 'ip', 'top', 'oynad'], 1]], 'Arkadaşımla teneffüste ip atladık. Gerçek bir dost oyunda kaybedince de yanında olur. Bu iki kelime eş anlamlıdır.')
  ],
  yazma: { baslik: 'Paragraf: Bir ip, bin oyun', baslikIste: true, gorev: '<p>Basit bir eşyayla (ip, taş, tebeşir, şişe kapağı gibi) oynanan bir oyunu tanıtan bir <b>paragraf</b> yaz. İlk satıra başlık koy. En az bir <b>eş anlamlı</b> ve bir <b>zıt anlamlı</b> kelime çifti kullan.</p>',
    plan: { okur: [['Sınıf panosu', 'Arkadaşlarım okuyacak'], ['Kardeşim', 'Basit ve eğlenceli']], fikir: ['Eşyanın adı', 'Oyunun adı', 'Nasıl oynanır?', 'Neden eğlenceli?', 'Oyunun bana kattıkları', 'Arkadaşlarıma önerim'], en: 3, not: 'Paragraf bir ana düşünce etrafında birleşen cümlelerden oluşur. İlk cümle konuyu söyler, son cümle toparlar.' },
    taslak: { min: 45, cumle: 5, kelAd: 'Anlam ilişkisi kelimeleri', kelimeler: ['kazanmak', 'kaybetmek', 'hızlı', 'yavaş', 'arkadaş', 'dost', 'kolay', 'zor', 'eğlence', 'neşe'], kelEn: 2, baslatici: ['Bir iple', 'Bu oyunda', 'Oyunu oynarken', 'Bu yüzden', 'Siz de'] },
    ozk: ['Başlık yazdım.', 'Oyunun nasıl oynandığını anlattım.', 'Eş anlamlı bir kelime çifti kullandım.', 'Zıt anlamlı bir kelime çifti kullandım.', 'Paragrafımı toparlayan bir cümleyle bitirdim.'], dilAd: 'Dil: anlam ilişkileri',
    model: 'Bir Tebeşir, Bir Seksek\nBir tebeşirle bile çok eğlenceli bir oyun kurabiliriz. Yere kutular çizer, taşı sırayla kutulara atarız. Taş çizgiye değerse sıra arkadaşa geçer. Bazen hızlı, bazen yavaş zıplarız. Bu oyunda kazanmak da kaybetmek de eğlencelidir, çünkü dostlarımızla birlikte güleriz. Siz de teneffüste bir arkadaşınızla seksek oynayın.' }
};

DERS.t1m4 = { ik: '🎁', kart: ['tahminyapi', 'anahtar'],
  giris: '“Bir Güzel Hediye” bir hediyenin ardındaki duyguyu anlatıyor. Tahmin bildiren yapıları kullanarak olayları yorumlayacak, anahtar kelimeleri bulacağız.',
  strateji: [
    dSK('🕵️', 'Strateji: İpucu dedektifi', 'Okurken tahminini güncelle', `<div class="kural">Okumadan önce bir tahmin yap. Her bölümden sonra dur ve sor: “Tahminim doğru mu? Yeni ipucu ne?”</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Kapının önünde kurdeleli bir kutu var. Kartta yalnızca ‘Sevgilerimle’ yazıyor. Hediyeyi tanıdık biri bırakmış olmalı; çünkü yabancı biri ‘sevgilerimle’ yazmaz.”</div>`, ['dusun', 'İyi okurlar okurken tahminlerini değiştirebilir.']),
    dTH('tahmin', bAF(R5.t1, '🎁', 'Hikâye', 'Bir Güzel Hediye', 'Kurdeleli bir kutu ve isimsiz bir kart'), 'Başlıkta “güzel” kelimesi var. Sence hediyeyi güzel yapan nedir?', ['Hediyenin sevgiyle ve emekle hazırlanmış olması', 'Hediyenin çok pahalı olması', 'Hediyenin çok büyük olması', 'Hediyenin hiç açılmaması'], 'Hikâyelerde hediyenin değeri çoğu zaman fiyatında değil, taşıdığı duygudadır.'),
    dHR('anahtar', 'kavram', '🎁 Hediye', 'Anahtar kelimeleri kavram haritasına yerleştir.', ['Kim hazırladı?=bir arkadaş', 'Ne ile hazırlandı?=emek', 'Ne hissettirdi?=mutluluk', 'Hangi değer?=paylaşma'], ['kibir', 'para'])
  ],
  alistirma: [
    dIS('tahminyapi', 'Tahmin bildiren <b>yapılara</b> dokun.', 'Kutunun içinde bir oyuncak {olabilir}. Onu Deniz {hazırlamış} olmalı. Çünkü dün bütün gün odasında bir şeyler {yapmıştır}.', '-abil- (olabilir), -mış olmalı (hazırlamış olmalı), -mıştır (yapmıştır) tahmin bildirir.'),
    dSN('tahminyapi', 'Cümle tahmin mi, kesinlik mi bildiriyor?', ['Tahmin', 'Kesinlik'], [['Hediye yolda gecikmiş olmalı.', 0], ['Paketi annem açtı.', 1], ['Bu kutuda bir kitap olabilir.', 0], ['Kart dedemden gelmiştir.', 0], ['Hediyemi çok beğendim.', 1]]),
    dBS('tahminsoz', 'Uygun tahmin sözcüğünü seç.', 'Kutu çok hafifti. [[Belki|Kesinlikle|Dün]] içinde bir mektup vardı. Kurdele [[sanki|tamamen|dün]] bir gökkuşağı gibiydi. [[Acaba|Elbette|Hep]] bu hediyeyi kim göndermişti?', 'belki, sanki, acaba kesin olmayan, tahmine dayalı anlatım kurar.'),
    dKN('cikarim', bCUM('Kurdeleli Kutu', ['Elif doğum gününde kapının önünde bir kutu buldu.', 'Kutunun içinde el yapımı bir bileklik vardı.', 'Bilekliğin boncukları Elif’in en sevdiği renklerdeydi.', 'Elif gülümsedi; bu renkleri yalnızca en yakın arkadaşı Zeynep bilirdi.']), 'Elif hediyeyi kimin gönderdiğini nasıl tahmin etmiştir? Seç, sonra ipucu cümlesine dokun.', ['Renkleri yalnızca Zeynep’in bilmesinden', 'Kartta Zeynep’in adının yazmasından', 'Kutunun çok ağır olmasından', 'Annesinin söylemesinden'], 3, 'Son cümle, ipucunun “en sevdiği renkler” olduğunu gösteriyor.'),
    dDY('anafikir', 'Hikâyeyle ilgili ifadeleri değerlendir.', [['Bir hediyenin değeri yalnızca fiyatıyla ölçülür.', false, 'Hikâye, emek ve sevginin önemini vurguluyor.'], ['El emeğiyle hazırlanan bir hediye, düşünüldüğümüzü gösterir.', true], ['Hediye vermek de almak kadar mutluluk verebilir.', true]]),
    dAC('tahminyapi', 'Kapının önünde bir paket bulduğunu düşün. İçinde ne olabileceğini ve kimden gelmiş olabileceğini anlatan iki cümle yaz. “-abilir”, “-mış olmalı” ya da “-mıştır” yapılarından en az ikisini kullan.', [[2, '-abil- yapısı', ['~(abilir|ebilir)'], 1], [2, '-mış olmalı / -mıştır yapısı', ['~(mis|mus|mış|muş|miş|müş) olmal', '~(mistir|mustur|mıştır|muştur|miştir|müştür)'], 1], [1, 'Paketle ilgili bir durum yazma', ['paket', 'kutu', 'hediye'], 1]], 'Paketin içinde bir kitap olabilir, çünkü çok ağır. Onu dedem göndermiş olmalı; o bana her bayram kitap alır.')
  ],
  yazma: { baslik: 'Teşekkür notu yazıyorum', baslikIste: false, gorev: '<p>Sana bir hediye veren birine kısa bir <b>teşekkür notu</b> yaz. Hediyeyi neden sevdiğini ve sana hissettirdiklerini anlat. Notunda bir yerde, hediyeyi hazırlarken neler yapmış olabileceğini <b>tahmin bildiren bir yapıyla</b> yaz (örneğin “çok uğraşmış olmalısın”).</p>',
    plan: { okur: [['Bir arkadaşım', 'Samimi'], ['Büyükannem / büyükbabam', 'Sevgi dolu ve saygılı']], fikir: ['Hitap', 'Hediye neydi?', 'Neden sevdim?', 'Ne hissettim?', 'Hazırlarken ne yapmış olabilir? (tahmin)', 'Teşekkür ve kapanış'], en: 3, not: 'Not kısa olur. Hitapla başla, teşekkürünü içten bir dille yaz, adınla bitir.' },
    taslak: { min: 25, cumle: 4, kelAd: 'Tahmin bildiren yapılar', kelimeler: ['olmalısın', 'olmalı', 'olabilir', 'mıştır', 'miştir', 'muştur', 'müştür'], kelEn: 1, baslatici: ['Sevgili', 'Hediyen', 'Bu hediyeyi hazırlarken', 'Çok teşekkür ederim.'] },
    ozk: ['Bir hitapla başladım.', 'Hediyeyi neden sevdiğimi yazdım.', 'Duygumu anlattım.', 'Tahmin bildiren bir yapı kullandım.', 'Adımla bitirdim.'], dilAd: 'Dil: tahmin bildiren yapılar',
    model: 'Sevgili Zeynep, doğum günümde verdiğin bilekliğe bayıldım. Boncukların hepsi en sevdiğim renklerde. Bu bilekliği hazırlarken saatlerce uğraşmış olmalısın. Onu her taktığımda seni hatırlayacağım. Çok teşekkür ederim, seni çok seven arkadaşın Elif.' }
};

/* ----------------------------- TEST SORULARI ----------------------------- */
MET5(TEMA51, 't1m1', 'Oyun Durdu! (dinleme metni)', '1. kitap, s. 12–25', ['hece', 'tahminsoz', 'tahmin'], [
  M('hece', '“Saklambaç” kelimesi satır sonunda nasıl bölünür?', ['sak-lambaç ya da saklam-baç', 'sa-klambaç', 'sakl-ambaç', 'saklamb-aç'], 'Kelime hecelerinden bölünür: sak-lam-baç.'),
  M('hece', 'Hangi kelime üç hecelidir?', ['körebe', 'top', 'oyun', 'ip'], 'kö-re-be: üç ünlü, üç hece.'),
  T('hece', 'Satır sonunda kelimeyi bölerken kısa çizgi satırın sonuna konur.', true),
  T('hece', '“a-raba” biçiminde bölme doğrudur.', false, 'Tek harfli hece satır sonunda yalnız bırakılmaz.'),
  Y('hece', '“Arkadaşlarım” kelimesini hecelerine ayırıp kısa çizgiyle yaz.', ['ar-ka-daş-la-rım'], 'Her hecede bir ünlü bulunur.'),
  M('tahminsoz', 'Hangi cümlede tahmin bildiren bir sözcük vardır?', ['Galiba oyun yarıda kalacak.', 'Oyun saat üçte başladı.', 'Topu Ali attı.', 'Bahçede beş çocuk var.']),
  M('tahminsoz', 'Aşağıdakilerden hangisi tahmin bildiren sözcüklerden <b>değildir</b>?', ['kesinlikle', 'belki', 'muhtemelen', 'herhâlde'], '“Kesinlikle” kesinlik bildirir.'),
  T('tahminsoz', '“Acaba yarın hava güzel olacak mı?” cümlesinde merak ve tahmin anlamı vardır.', true),
  M('tahmin', 'Dinlemeden önce tahmin yaparken hangisinden yararlanılmaz?', ['Metnin sonunu önceden ezberlemek', 'Başlık', 'Görseller', 'Ön bilgilerimiz']),
  A('tahminsoz', '“Oyun Durdu!” başlığından hareketle metnin konusunu tahmin et. Tahminini bir tahmin sözcüğü kullanarak ve gerekçesiyle yaz.', [[4, 'Tahmin sözcüğü kullanma', ['belki', 'galiba', 'muhtemelen', 'herhalde', 'bence', 'sanki'], 1], [3, 'Oyunla ilgili bir tahmin yazma', ['oyun', 'cocuk', 'top', 'sokak', 'dur'], 1], [3, 'Gerekçe belirtme', ['cunku', 'icin', 'baslik', 'unlem'], 1]], 'Bence metinde çocukların oyunu beklenmedik bir olay yüzünden durduruluyor, çünkü başlıktaki ünlem işareti şaşkınlık bildiriyor.')
], [['HECE', 'Ağzın bir açılışta çıkardığı ses birliği'], ['SOKAK', 'Evlerin arasındaki yol'], ['OYUN', 'Eğlenmek için yapılan etkinlik'], ['TAHMİN', 'Kesin bilmeden yürütülen düşünce'], ['KOMŞU', 'Yakınımızda oturan kişi'], ['GALİBA', '“Sanırım” anlamında tahmin sözcüğü']]);

MET5(TEMA51, 't1m2', 'Topsuz Basketbol Oyunu', '1. kitap, s. 26–34', ['isimfiil', 'nokta', 'gorsel'], [
  M('isimfiil', 'Hangisi fiildir?', ['zıpladı', 'pota', 'oyuncu', 'saha'], 'İş ve hareket bildirir; “zıplamak” olur.'),
  M('isimfiil', '“Çocuklar bahçede hayalî bir topla oynadı.” cümlesinde kaç isim vardır?', ['3', '1', '2', '4'], 'çocuklar, bahçe, top isimdir; oynadı fiildir. (hayalî topu nitelediği için ayrıca sayılmaz.)'),
  T('isimfiil', '“Sevgi” kelimesi elle tutulamadığı için isim değildir.', false, 'Soyut kavramların adları da isimdir.'),
  M('isimfiil', 'Hangi kelimenin sonuna “-mak/-mek” getirildiğinde fiil olur?', ['koş', 'top', 'saha', 'takım']),
  M('nokta', 'Hangi cümlede nokta, sıra bildirmek için kullanılmıştır?', ['Turnuvada 2. olduk.', 'Maç 15.30’da başladı.', 'Salonda 1.500 kişi vardı.', 'Maçı izledik.']),
  M('nokta', 'Hangisinin yazımı yanlıştır?', ['5.inci sınıf', '5. sınıf', 'beşinci sınıf', '12.06.2026']),
  T('nokta', '“www.meb.gov.tr” adresinde nokta kullanılır.', true),
  Y('nokta', 'Noktalama yanlışını düzelterek yazınız: “Maç 14,30’da başladı”', ['Maç 14.30’da başladı.', "Maç 14.30'da başladı."], 'Saat ile dakika arasına nokta, cümle sonuna nokta konur.'),
  M('gorsel', 'Bir grafiği okurken önce neye bakmalıyız?', ['Başlığına ve neyi gösterdiğine', 'Yalnızca renklerine', 'En kısa sütuna', 'Grafiğin büyüklüğüne']),
  A('isimfiil', '“Oyun” ve “oynamak” kelimelerinin türlerini yaz. İkisini de birer cümlede kullan.', [[4, '“Oyun”un isim olduğunu söyleme', ['oyun isim', 'oyun bir isim', 'isimdir'], 1], [3, '“Oynamak”ın fiil olduğunu söyleme', ['fiil'], 1], [3, 'Örnek cümle yazma', ['oyna', 'oyun'], 2]], '“Oyun” isimdir, “oynamak” fiildir. Bu oyun çok eğlenceli. Teneffüste arkadaşlarımla oynadık.')
], [['POTA', 'Basketbolda topun atıldığı halka'], ['HAYAL', 'Zihinde canlandırılan görüntü'], ['TAKIM', 'Birlikte oynayan grup'], ['ATIŞ', 'Topu potaya gönderme'], ['FİİL', 'İş, oluş, hareket bildiren kelime'], ['İSİM', 'Varlıklara verilen ad']]);

MET5(TEMA51, 't1m3', 'Bir İp Bul, Oyuna Başla!', '1. kitap, s. 35–44', ['esanlam', 'zitanlam', 'essesli', 'sozvar'], [
  M('esanlam', 'Hangi kelime çifti eş anlamlıdır?', ['cevap – yanıt', 'uzun – kısa', 'ip – top', 'koşmak – durmak']),
  M('zitanlam', 'Hangi kelime çifti zıt anlamlıdır?', ['kazanmak – kaybetmek', 'okul – mektep', 'hızlı – çabuk', 'dost – arkadaş']),
  M('essesli', '“Kardeşim ipi <b>dizine</b> bağladı.” ve “Kitabın <b>dizinine</b> baktım.” cümlelerindeki altı çizili kelimeler için ne söylenebilir?', ['Yazılışları benzer ama anlamları farklıdır.', 'Eş anlamlıdır.', 'Zıt anlamlıdır.', 'Aynı anlamdadır.']),
  M('essesli', '“Çay” kelimesi hangi cümlede “akarsu” anlamındadır?', ['Köyün yanından küçük bir çay akıyordu.', 'Kahvaltıda çay içtik.', 'Çay bardağı kırıldı.', 'Annem çaya şeker koymaz.']),
  T('zitanlam', '“Güzel” kelimesinin zıt anlamlısı “güzel değil”dir.', false, 'Olumsuzluk zıtlık değildir; “güzel”in zıt anlamlısı “çirkin”dir.'),
  T('esanlam', '“İp” ile “halat” yakın anlamlı kelimelerdir.', true, 'Halat kalın ve sağlam iptir.'),
  Y('zitanlam', '“İpi yukarıdan çevirdik.” cümlesindeki “yukarı” kelimesinin zıt anlamlısını yazınız.', ['aşağı', 'aşağıdan'], 'yukarı – aşağı'),
  Y('esanlam', '“Okul” kelimesinin eş anlamlısını yazınız.', ['mektep'], ''),
  M('sozvar', '“Çocuklar ipi iki uçtan <b>gerdi</b>.” cümlesinde “germek” ne anlama gelir?', ['İki uçtan çekip düzleştirmek', 'Kesmek', 'Düğümlemek', 'Yere atmak']),
  A('essesli', '“Yüz” kelimesini iki farklı anlamda birer cümlede kullan. Bu kelimelere ne ad verildiğini yaz.', [[4, 'İki farklı anlamda kullanma', ['yuz cocuk', 'yuz kisi', 'yuz ogrenci', 'yuzum', 'yuzu', 'yuzun', 'yuzdu', 'yuzme', 'yuzer', 'yuz sayfa', 'yuz lira'], 2], [3, 'Eş sesli olduğunu belirtme', ['es sesli', 'essesli', 'sesteş', 'sestes'], 1], [3, 'Anlamları açıklama', ['surat', 'sayi', 'yuzmek', 'denizde', 'yuz kisi', 'yuzu'], 1]], 'Bahçede yüz çocuk ip atladı. Annem yüzümü yıkamamı söyledi. Bunlar eş sesli kelimelerdir: biri sayı, öteki surat anlamındadır.')
], [['HALAT', 'Kalın ve sağlam ip'], ['DOST', 'Arkadaş'], ['YANIT', 'Cevap'], ['ZIT', 'Karşıt'], ['SEKSEK', 'Kutulara taş atarak oynanan oyun'], ['DÜĞÜM', 'İpin bağlanmış yeri']]);

MET5(TEMA51, 't1m4', 'Bir Güzel Hediye', '1. kitap, s. 45–57', ['tahminyapi', 'anahtar', 'cikarim'], [
  M('tahminyapi', 'Hangi cümlede tahmin bildiren bir yapı vardır?', ['Paket postacıdan gelmiş olmalı.', 'Paketi postacı getirdi.', 'Paketi açtım.', 'Paket masanın üstünde.']),
  M('tahminyapi', '“Yarın kar yağabilir.” cümlesinde “-abil-” hangi anlamı katmıştır?', ['Olasılık', 'Kesinlik', 'Emir', 'Geçmiş zaman']),
  M('tahminyapi', '“Ben iki saat yüzebilirim.” cümlesinde “-ebil-” hangi anlamdadır?', ['Yeterlilik (gücü yetme)', 'Tahmin', 'Soru', 'Olumsuzluk']),
  T('tahminyapi', '“Kardeşim hediyeyi beğenmiştir.” cümlesi tahmin bildirebilir.', true),
  Y('tahminyapi', '“Teyzem bu hediyeyi gönderdi.” cümlesini “-mış olmalı” yapısıyla tahmin cümlesine dönüştürünüz.', ['Teyzem bu hediyeyi göndermiş olmalı.'], ''),
  M('anahtar', '“Bir Güzel Hediye” gibi bir hikâyenin anahtar kelimeleri hangileri olabilir?', ['hediye, sevgi, emek', 'deniz, gemi, liman', 'sınav, not, karne', 'doktor, ilaç, hastane']),
  T('anahtar', 'Anahtar kelimeler, metnin konusunu taşıyan önemli kelimelerdir.', true),
  M('cikarim', 'El yapımı bir hediye için en uygun yorum hangisidir?', ['Hazırlayan kişi bize zaman ve emek ayırmıştır.', 'Hiçbir değeri yoktur.', 'Mutlaka çok pahalıdır.', 'Yanlışlıkla gönderilmiştir.']),
  M('anafikir', 'Bir hediyenin “güzel” olmasının en anlamlı sebebi hangisi olabilir?', ['Sevgiyle hazırlanmış olması', 'Ambalajının büyük olması', 'Çok pahalı olması', 'Kimden geldiğinin bilinmemesi']),
  A('tahminyapi', 'Sınıfında sıranın üstünde isimsiz bir hediye buldun. Kimin bıraktığını tahmin eden iki cümle yaz. “-mış olmalı” ya da “-abilir” yapılarından birini kullan ve bir gerekçe ekle.', [[4, 'Tahmin yapısı kullanma', ['~(mis|mus|mış|muş|miş|müş) olmal', '~(abilir|ebilir)'], 1], [3, 'Gerekçe yazma', ['cunku', 'icin', 'bu yuzden'], 1], [3, 'Hediyeyle ilgili kişi belirtme', ['arkadas', 'ogretmen', 'sira arkadas', 'biri'], 1]], 'Bu hediyeyi sıra arkadaşım bırakmış olmalı, çünkü dün en sevdiğim rengi sormuştu.')
], [['HEDİYE', 'Armağan'], ['KURDELE', 'Paketi süsleyen şerit'], ['EMEK', 'Bir iş için harcanan çaba'], ['ARMAĞAN', 'Hediye'], ['BİLEKLİK', 'Bileğe takılan süs'], ['PAKET', 'Sarılıp bağlanmış eşya']]);
/* =====================================================================
   5. SINIF – 2. TEMA: ATATÜRK’Ü TANIMAK (1. kitap, s. 68–119)
   Program: büyük harflerin yazımı (A, B, C 1–5) · virgül (eş görevli, tekrar, hitap, kesir)
   soru işareti · isimleri niteleyen ve belirten sözcükler · betimleme işlevli fiilimsiler
   ekleme bildiren bağlantı ifadeleri · çağrışım · ikileme ve pekiştirme
   şiirin biçim özellikleri · söz sanatları · hikâye unsurları
   ===================================================================== */
var TEMA52 = { no: 2, ad: 'Atatürk’ü Tanımak' };
Object.assign(KONULAR, {
  buyukharf: { a: 'Büyük harflerin yazımı', g: 'Yazım', kz: 'T.Y.5.16 Büyük harflerin yazımına ilişkin kuralları uygular.', on: 'Cümleler, dizeler ve iki noktadan sonra gelen cümleler büyük harfle başlar. Kişi adları, soyadları, saygı sözleri, unvanlar ve lakaplar büyük harfle yazılır.' },
  virgul: { a: 'Virgül', g: 'Noktalama', kz: 'T.Y.5.16 Virgülü işlevine uygun kullanır.', on: 'Virgül; eş görevli kelimeleri, tekrarlanan kelimeleri ayırır, hitaptan sonra konur, ondalık sayılarda kesirleri ayırır (3,5).' },
  soru: { a: 'Soru işareti', g: 'Noktalama', kz: 'T.Y.5.16 Soru işaretini işlevine uygun kullanır.', on: 'Soru eki (mı, mi) ya da soru sözü (ne, kim, nasıl, neden, kaç) içeren cümlelerin sonuna soru işareti konur. Soru eki olmasa da soru anlamı taşıyan cümlelerde de kullanılır: Okula gidiyorsun?' },
  sifat: { a: 'İsmi niteleyen ve belirten sözcükler', g: 'Dil bilgisi', kz: 'DYS.5 İsimleri nitelemeye ve belirtmeye yarayan dil yapılarını kullanır.', on: 'İsmin nasıl olduğunu söyleyen sözcük niteler (mavi gözler). Kaç, hangi, ne kadar olduğunu söyleyen sözcük belirtir (iki çocuk, bu ev, her gün).' },
  sifatfiil: { a: 'Betimleme yapan fiilimsiler', g: 'Dil bilgisi', kz: 'DYS.5 Betimleme işlevli fiilimsi yapılarını işlevine uygun kullanır.', on: 'Fiilden türeyip ismi niteleyen kelimeler betimleme yapar: koşan çocuk, açan çiçek, sürülmüş tarla, yanacak odun (-an, -ası, -mez, -ar, -dik, -ecek, -miş).' },
  ekleme: { a: 'Ekleme bildiren bağlantı ifadeleri', g: 'Anlatım', kz: 'T.Y.5.14 Ekleme bildiren bağlantı ifadelerini uygun kullanır.', on: 'ayrıca, bir de, bundan başka, bunun dışında, hatta, hem… hem…, ile, üstelik, ve, ek olarak: önceki düşünceye yeni bir bilgi ekler.' },
  cagrisim: { a: 'Çağrışım', g: 'Söz varlığı', kz: 'T.O.5.20 Çağrışım alanına giren kelimeleri belirler.', on: 'Bir kelime aklımıza başka kelimeler getirir: “okul” → öğretmen, kitap, zil, teneffüs. Bu kelimeler o kelimenin çağrışım alanıdır.' },
  ikileme: { a: 'İkileme ve pekiştirme', g: 'Söz varlığı', kz: 'T.O.5.20 İkileme ve pekiştirmeleri anlamına uygun kullanır.', on: 'İkileme anlatımı güçlendirmek için iki kelimenin yan yana kullanılmasıdır: yavaş yavaş, çoluk çocuk (ayrı yazılır). Pekiştirme sıfatın anlamını güçlendirir: masmavi, yemyeşil, bembeyaz (bitişik yazılır).' },
  siir: { a: 'Şiirin biçim özellikleri ve söz sanatları', g: 'Anlatım', kz: 'T.O.5.17 Şiirin biçim özelliklerini, T.O.5.18 metindeki söz sanatlarını belirler.', on: 'Şiirin her satırı dize, dört dizelik bölüm dörtlüktür. Dize sonlarındaki ses benzerliği uyaktır. Benzetme “gibi” ile kurulur; kişileştirmede varlıklara insan özelliği verilir.' }
});

/* ----------------------------- KONU KARTLARI ----------------------------- */
KONU_DERS.buyukharf = { a: 'Büyük harflerin yazımı', ik: '🔠', kartlar: [
  dKart('Nerede büyük harf?', ['mutlu', 'Büyük harf saygının ve özel olanın işaretidir.'],
    `<div class="kural"><b>A.</b> Cümleler büyük harfle başlar. <b>B.</b> Dizeler büyük harfle başlar. İki noktadan sonra cümle gelirse o da büyük harfle başlar.</div>
     <table class="tbl5"><tr><th>C. Özel adlar (1–5)</th><th>Örnek</th></tr>
      <tr><td>Kişi adları ve soyadları</td><td><i class="m">M</i>ustafa <i class="m">K</i>emal <i class="m">A</i>tatürk</td></tr>
      <tr><td>Takma adlar, lakaplar</td><td><i class="m">G</i>azi Mustafa Kemal, <i class="m">K</i>oca Yusuf</td></tr>
      <tr><td>Saygı sözleri</td><td><i class="m">S</i>ayın Öğretmenim, <i class="m">B</i>ay Ahmet</td></tr>
      <tr><td>Unvanlar</td><td><i class="m">M</i>areşal Fevzi Çakmak, <i class="m">D</i>oktor Ayşe Hanım</td></tr>
      <tr><td>Akrabalık sözleri (adla birlikte)</td><td>Emine <i class="m">A</i>na, Ayşe <i class="m">T</i>eyze</td></tr></table>
     <div class="dikkat">Saygı ve akrabalık sözleri ad olmadan kullanılırsa küçük yazılır: “Teyzem geldi.” · “Bu paşa çok cesurdu.”</div>`,
    dSN('buyukharf', 'Yazımı doğru mu, yanlış mı?', ['Doğru', 'Yanlış'], [['Gazi Mustafa Kemal', 0], ['emine Ana', 1, 'Kişi adı büyük harfle başlar: Emine Ana.'], ['Sayın Öğretmenim', 0], ['Ayşe teyze', 1, 'Adla birlikte kullanılan akrabalık sözü büyük başlar: Ayşe Teyze.'], ['Annem çarşıya gitti.', 0], ['Doktor Selim Bey', 0]]))
] };
KONU_DERS.soru = { a: 'Soru işareti', ik: '❓', kartlar: [
  dKart('Soru varsa işaret de var', ['dusun', 'Cevap bekleyen her cümle bir soru işaretiyle biter.'],
    `<div class="kural">1. Soru eki (<b>mı, mi, mu, mü</b>) olan cümlelerin sonuna konur: Atatürk’ü tanıyor <i class="m">musun?</i></div>
     <div class="kural">2. Soru sözü (<b>ne, kim, nasıl, neden, nerede, kaç, hangi</b>) olan cümlelerin sonuna konur: Atatürk <i class="m">nerede</i> doğdu?</div>
     <div class="kural">3. Soru eki ya da sözü olmasa da soru anlamı taşıyan cümlelerde kullanılır: Yarın müzeye gidiyoruz?</div>
     <div class="dikkat">Soru eki her zaman ayrı yazılır: okudun <i class="k">mu</i>, geliyor <i class="k">musun</i>.</div>`,
    dBS('soru', 'Cümle sonuna uygun işareti seç.', 'Atatürk hangi yıl doğdu[[?|.|!]] O, 1881’de Selanik’te doğdu[[.|?|!]] Annesinin adını biliyor musun[[?|.|!]] Yaşasın Cumhuriyet[[!|?|.]]', 'Soru sözü ve soru eki olan cümleler soru işaretiyle biter; bildirme cümlesi noktayla, coşku cümlesi ünlemle biter.'))
] };
KONU_DERS.virgul = { a: 'Virgül', ik: '❜', kartlar: [
  dKart('Virgülün dört görevi', ['mutlu', 'Virgül okurken kısa bir nefes aldırır.'],
    `<table class="tbl5"><tr><th>Görev</th><th>Örnek</th></tr>
      <tr><td>Eş görevli kelimeleri ayırma</td><td>Kalem<i class="k">,</i> kâğıt<i class="k">,</i> zarf aldı.</td></tr>
      <tr><td>Tekrarlanan kelimeleri ayırma</td><td>Koştu<i class="k">,</i> koştu<i class="k">,</i> yetişemedi.</td></tr>
      <tr><td>Hitaptan sonra</td><td>Sevgili anneciğim<i class="k">,</i></td></tr>
      <tr><td>Kesirli sayılarda</td><td>3<i class="k">,</i>5 kilometre · 1<i class="k">,</i>25 metre</td></tr></table>
     <div class="dikkat">Son iki eş görevli kelime arasında “ve” varsa virgül konmaz: Ekmek<i class="k">,</i> peynir ve zeytin.</div>`,
    dSN('virgul', 'Virgülün görevini seç.', ['Eş görevli', 'Tekrar', 'Hitap', 'Kesir'], [['Canım annem, nasılsın?', 2], ['Yürüdük, yürüdük, köye vardık.', 1], ['Kar, soğuk, rüzgâr bizi yordu.', 0], ['Mektup 2,5 gramdı.', 3], ['Sevgili kardeşim, seni özledim.', 2], ['Yazdım, yazdım, bitiremedim.', 1]]))
] };
KONU_DERS.ekleme = { a: 'Ekleme bildiren ifadeler', ik: '➕', kartlar: [
  dKart('Bir bilgi daha!', ['mutlu', 'Bu ifadeler “Durun, söyleyeceklerim bitmedi!” der.'],
    `<div class="kural">Önceki düşünceye yeni bir bilgi eklerken kullanılır:</div>
     <div class="harfler"><span>ayrıca</span><span>bir de</span><span>bundan başka</span><span>bunun dışında</span><span>hatta</span><span>hem… hem…</span><span>üstelik</span><span>ek olarak</span><span>ve</span><span>ile</span></div>
     <div class="ornek"><b>Örnek</b>Atatürk çok kitap okurdu. <i class="m">Üstelik</i> okuduklarının kenarına notlar alırdı. · Hem asker <i class="m">hem</i> devlet adamıydı.</div>`,
    dBS('ekleme', 'Uygun ekleme ifadesini seç.', 'Mektupta cepheden haber veriyordu. [[Ayrıca|Ama|Çünkü]] annesine sağlığını soruyordu. Askerler [[hem|ne|ya]] cesur hem fedakârdı. Kış çok sertti; [[üstelik|oysa|yani]] erzak azalmıştı.', 'ayrıca, hem… hem…, üstelik önceki düşünceye bilgi ekler; ama/oysa karşıtlık bildirir.'))
] };
KONU_DERS.sifat = { a: 'İsmi niteleyen ve belirten sözcükler', ik: '🎨', kartlar: [
  dKart('Nasıl bir? Kaç tane? Hangi?', ['dusun', 'İsmin önüne gelip onu anlatan sözcükler, ismi resim gibi gözümüzde canlandırır.'],
    `<div class="kural"><b>Niteleyen:</b> İsmin rengini, biçimini, durumunu bildirir. “Nasıl?” sorusuna cevap verir: <i class="m">mavi</i> gözler, <i class="m">çalışkan</i> çocuk, <i class="m">yaşlı</i> çoban.</div>
     <div class="kural"><b>Belirten:</b> İsmi sayı, işaret, belirsizlik ya da soru yönünden belirtir: <i class="k">iki</i> inek, <i class="k">bu</i> köy, <i class="k">her</i> sabah, <i class="k">hangi</i> okul?</div>
     <div class="ornek"><b>Cümlede</b><i class="k">Bir</i> gün <i class="m">küçük</i> Mustafa, <i class="k">otuz</i> <i class="m">kara</i> sığırı otlatıyordu.</div>`,
    dSN('sifat', 'Altı çizili sözcük ismi niteliyor mu, belirtiyor mu?', ['Niteleyen', 'Belirten'], [['<i class="alt">çalışkan</i> öğrenci', 0], ['<i class="alt">üç</i> kitap', 1], ['<i class="alt">bu</i> çiftlik', 1], ['<i class="alt">geniş</i> tarla', 0], ['<i class="alt">her</i> gün', 1], ['<i class="alt">yorgun</i> çoban', 0]]))
] };
KONU_DERS.ikileme = { a: 'İkileme ve pekiştirme', ik: '👯', kartlar: [
  dKart('İki kelime, güçlü anlam', ['mutlu', 'Yavaş yavaş, masmavi… Kelimeler el ele verince anlam güçlenir!'],
    `<div class="kural"><b>İkileme:</b> Anlamı güçlendirmek için iki kelimenin yan yana kullanılmasıdır. <b>Ayrı yazılır</b>, aralarına noktalama konmaz.</div>
     <div class="ornek"><b>Türleri</b>Aynı kelime: <i class="m">yavaş yavaş</i> · Eş anlamlı: <i class="m">eş dost</i> · Zıt anlamlı: <i class="m">aşağı yukarı</i> · Biri anlamsız: <i class="m">çoluk çocuk</i> · Yansıma: <i class="m">şırıl şırıl</i></div>
     <div class="kural"><b>Pekiştirme:</b> Sıfatın anlamını güçlendirmek için başına hece eklenir. <b>Bitişik yazılır:</b> <i class="k">mas</i>mavi, <i class="k">yem</i>yeşil, <i class="k">bem</i>beyaz, <i class="k">kıp</i>kırmızı, <i class="k">sa</i>pasağlam.</div>`,
    dSN('ikileme', 'İkileme mi, pekiştirme mi?', ['İkileme', 'Pekiştirme'], [['güzel güzel', 0], ['yemyeşil', 1], ['eş dost', 0], ['tertemiz', 1], ['koşa koşa', 0], ['upuzun', 1]]))
] };
KONU_DERS.sifatfiil = { a: 'Betimleme yapan fiilimsiler', ik: '🌾', kartlar: [
  dKart('Fiilden gelen nitelik', ['sasir', '“Koşan çocuk” derken “koş-” bir fiil ama burada çocuğu anlatıyor!'],
    `<div class="kural">Bazı ekler fiillerden ismi niteleyen sözcükler yapar. Bu sözcükler betimleme yapar, anlatımı canlandırır.</div>
     <table class="tbl5"><tr><th>Ek</th><th>Örnek</th></tr><tr><td>-an, -en</td><td>çalış<i class="m">an</i> köylüler, aç<i class="m">an</i> çiçekler</td></tr><tr><td>-dık, -dik</td><td>dik<i class="m">tiğimiz</i> fidanlar</td></tr><tr><td>-ecek, -acak</td><td>ek<i class="m">ilecek</i> tarla</td></tr><tr><td>-mış, -miş</td><td>sürül<i class="m">müş</i> toprak</td></tr><tr><td>-ar, -er, -maz</td><td>ak<i class="m">ar</i> su, bit<i class="m">mez</i> emek</td></tr></table>
     <div class="ipucu5">Bul: Fiilden türeyen kelimeden sonra bir isim geliyor ve onu “nasıl?” diye anlatıyorsa betimleme yapan fiilimsidir.</div>`,
    dIS('sifatfiil', 'Betimleme yapan <b>fiilimsilere</b> dokun.', 'Bataklık toprak, {çalışan} ellerle yeşerdi. {Dikilen} fidanlar büyüdü. {Akan} sulardan tarlalara kanal açıldı.', 'çalış-an (eller), dikil-en (fidanlar), ak-an (sular) fiilden türeyip ismi niteliyor.'))
] };
KONU_DERS.cagrisim = { a: 'Çağrışım', ik: '💭', kartlar: [
  dKart('Bir kelime, bir dünya', ['dusun', '“Çiftlik” deyince aklına neler geliyor?'],
    `<div class="kural">Bir kelimenin aklımızda uyandırdığı başka kelimelere <b>çağrışım</b> denir. Çağrışımlar metni anlamamızı ve yazımızı zenginleştirmemizi kolaylaştırır.</div>
     <div class="ornek"><b>Örnek</b>çiftlik → tarla, traktör, inek, süt, fidan, çiftçi · Atatürk → Cumhuriyet, Samsun, Anıtkabir, Gazi</div>`,
    dCK('cagrisim', '“Cephe” kelimesi hangilerini çağrıştırır?', ['asker', 'mektup', 'siper', 'tatil', 'özlem', 'plaj'], [0, 1, 2, 4], ['Cephede askerler bulunur.', 'Cepheden ailelere mektup yazılır.', 'Siper cephede korunma yeridir.', 'Tatil cepheyle ilgili değildir.', 'Cephedeki askerler ailelerini özler.', 'Plaj cepheyle ilgili değildir.']))
] };

/* ----------------------------- METİNLER ----------------------------- */
DERS.t2m1 = { ik: '🎬', kart: ['buyukharf', 'soru'],
  giris: '“Mustafa” bir izleme metni. Atatürk’ün çocukluğundan sahneler izleyecek, büyük harflerin ve soru işaretinin kullanımını öğreneceğiz.',
  strateji: [
    dSK('🎥', 'Strateji: İzlerken not al', 'Kim? Nerede? Ne zaman? Ne oldu?', `<div class="kural">Bir videoyu izlerken dört sütunlu bir not tablosu tut: 👤 Kim? · 📍 Nerede? · ⏳ Ne zaman? · ⚡ Ne oldu?</div>
      <div class="ornek"><b>Mürek düşünüyor (model)</b>“İlk sahnede küçük bir çocuk ve annesi var. Yer Selanik. Çocuk okula başlamak üzere… Tabloma ‘Kim: Mustafa ve annesi Zübeyde Hanım, Yer: Selanik’ yazıyorum.”</div>`, ['dusun', 'İzlerken kısa notlar al; ayrıntıları sonra tamamlarsın.']),
    dHR('unsur', 'hikaye', '', 'Atatürk’ün çocukluğuyla ilgili bilgileri haritaya yerleştir.', ['Kim?|👤=Mustafa ve ailesi', 'Nerede doğdu?|📍=Selanik', 'Ne zaman?|⏳=1881', 'Annesinin adı?|👩=Zübeyde Hanım', 'Babasının adı?|👨=Ali Rıza Efendi'], ['Ankara', '1923']),
    dMC('cikarim', 'Küçük Mustafa’nın okula başlarken mahalle mektebi yerine yeni usul eğitim veren bir okula gitmesi için ne söylenebilir?', ['Ailesi onun çağdaş bir eğitim almasını önemsemiştir.', 'Okula gitmek istememiştir.', 'Hiç okula gitmemiştir.', 'Ailesi eğitime önem vermemiştir.'], ['Doğru: Babası Ali Rıza Efendi onun Şemsi Efendi Okuluna gitmesini istemiştir.', 'Bu bilgi yok.', 'Okula gitmiştir.', 'Tam tersi.'])
  ],
  alistirma: [
    dIS('buyukharf', '<b>Yanlışlıkla küçük</b> yazılmış kelimelere dokun.', '{mustafa}, babası Ali Rıza Efendi ve annesi {zübeyde} Hanım ile Selanik’te yaşıyordu. Kız kardeşi {makbule} onu çok severdi.', 'Kişi adları büyük harfle başlar: Mustafa, Zübeyde, Makbule.'),
    dSN('buyukharf', 'Altı çizili sözcük büyük mü yazılmalı, küçük mü?', ['Büyük', 'Küçük'], [['Ayşe <i class="alt">t</i>eyze', 0, 'Adla birlikte: Ayşe Teyze.'], ['<i class="alt">t</i>eyzem bize geldi.', 0, 'Cümle başı her zaman büyük harfle başlar.'], ['Benim <i class="alt">t</i>eyzem öğretmen.', 1, 'Adsız kullanılan akrabalık sözü küçük yazılır.'], ['<i class="alt">g</i>azi Mustafa Kemal', 0], ['<i class="alt">s</i>ayın Müdürüm', 0]]),
    dBS('soru', 'Uygun noktalama işaretini seç.', 'Mustafa’ya neden “Kemal” adı verildi[[?|.|!]] Matematik öğretmeni onu çok başarılı bulmuştu[[.|?|!]] Sen bu hikâyeyi biliyor muydun[[?|.|,]]', 'Soru sözü ve soru eki olan cümleler soru işaretiyle biter.'),
    dDY('soru', 'İfadeleri değerlendir.', [['“Okula gidiyor musun?” cümlesinde soru eki ayrı yazılmıştır.', true], ['“Atatürk kaç yılında doğdu.” cümlesinin sonuna nokta konmalıdır.', false, '“kaç” soru sözüdür; cümle soru işaretiyle biter.'], ['“Okula gidiyorsun?” cümlesinde soru eki yoktur ama soru anlamı vardır.', true], ['Soru eki “mi” kelimeye bitişik yazılır.', false, 'Soru eki her zaman ayrı yazılır.']]),
    dSR('ozet', 'Atatürk’ün çocukluk yıllarına ait olayları oluş sırasına diz.', ['Selanik’te doğdu.', 'Şemsi Efendi Okuluna başladı.', 'Babasını kaybetti, bir süre çiftlikte yaşadı.', 'Askerî okula girdi ve “Kemal” adını aldı.']),
    dAC('soru', 'Atatürk’e çocukluğuyla ilgili sormak istediğin üç soru yaz. Soru işaretini ve soru ekinin yazımını doğru kullan.', [[2, 'Soru işareti kullanma', ['^\\?'], 1], [2, 'Soru sözü ya da soru eki kullanma', ['=mi', '=mı', '=mu', '=mü', 'misiniz', 'misin', 'musunuz', 'neden', 'nasil', 'hangi', 'kim', 'ne ', 'neydi', 'neler', 'nedir', 'ne zaman'], 2], [1, 'Atatürk’le ilgili olma', ['cocuk', 'okul', 'anne', 'baba', 'oyun', 'ogretmen', 'selanik'], 1]], 'Çocukken en sevdiğiniz oyun neydi? Okula başladığınız gün neler hissettiniz? Annenizle en çok neleri konuşurdunuz?')
  ],
  yazma: { baslik: 'İzlediğim metnin notları', baslikIste: true, gorev: '<p>“Mustafa” adlı izleme metninden öğrendiklerini anlatan kısa bir <b>bilgi notu</b> yaz. İlk satıra başlık koy. Kişi adlarını ve unvanları <b>büyük harfle</b> doğru yaz. Notunun sonuna arkadaşlarına sormak istediğin bir <b>soru</b> ekle.</p>',
    plan: { okur: [['Sınıf panosu', 'Kısa ve bilgi dolu'], ['Kardeşim', 'Anlaşılır']], fikir: ['Doğum yeri ve yılı', 'Annesi ve babası', 'İlk okulu', '“Kemal” adını alması', 'En çok etkilendiğim sahne', 'Arkadaşlarıma sorum'], en: 3, not: 'Bilgi notu kısa, açık ve doğru bilgilerden oluşur. Adları ve tarihleri dikkatle yaz.' },
    taslak: { min: 50, cumle: 5, kelAd: 'Özel adlar', kelimeler: ['Mustafa', 'Selanik', 'Zübeyde Hanım', 'Ali Rıza Efendi', 'Makbule'], kelEn: 2, baslatici: ['Mustafa Kemal', 'Annesinin adı', 'İlk okulu', 'En çok etkilendiğim', 'Siz de biliyor musunuz'], kontrol: [['Soru işaretli bir cümle yazdın', '\\?', 1]] },
    ozk: ['Başlık yazdım.', 'Kişi adlarını büyük harfle yazdım.', 'Doğru bilgiler verdim.', 'Bir soru cümlesi ekledim.', 'Cümlelerimi noktalama işaretleriyle bitirdim.'], dilAd: 'Dil: büyük harf ve soru işareti',
    model: 'Küçük Mustafa\nMustafa Kemal 1881 yılında Selanik’te doğdu. Annesinin adı Zübeyde Hanım, babasının adı Ali Rıza Efendi’dir. Kız kardeşi Makbule onu çok severdi. İlk okulu Şemsi Efendi Okuluydu. Askerî okulda matematik öğretmeni ona “Kemal” adını verdi. En çok etkilendiğim sahne, onun okula başladığı gündü. Siz de onun çocukluğunu merak ediyor musunuz?' }
};

DERS.t2m2 = { ik: '✉️', kart: ['virgul', 'ekleme'],
  giris: '“Oğlu Hüseyin’den Emine Anaya Mektuplar” Millî Mücadele yıllarında cephe ile ev arasında taşınan özlemi anlatıyor. Mektubun bölümlerini, virgülü ve ekleme ifadelerini öğreneceğiz.',
  strateji: [
    dSK('✉️', 'Strateji: Metnin bölümlerini tanı', 'Mektubun yapısı', `<div class="kural">Mektup şu bölümlerden oluşur: 📅 Yer ve tarih · 👋 Hitap · 📝 Giriş (hal hatır) · 📖 Gelişme (asıl konu) · 💌 Sonuç (dilek, selam) · ✍️ İmza</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Mektup ‘Canım anam,’ diye başlıyor; burası hitap. Sonra cephedeki günlerini anlatıyor; burası gelişme. ‘Ellerinden öperim.’ cümlesiyle bitiyor; burası sonuç.”</div>`, ['dusun', 'Mektubu okumadan önce bölümlerine bir göz at.']),
    dES('metin', 'Mektuptan alınan bölümleri adlarıyla eşleştir.', [['Ankara, 12 Mart 1921', 'Yer ve tarih'], ['Canım anam,', 'Hitap'], ['Sağlığın nasıldır, köyde her şey yolunda mı?', 'Giriş'], ['Ellerinden öperim. Oğlun Hüseyin', 'Sonuç ve imza']], bHTML('<p class="note">Bu bölümler Mürek’in yazdığı örnek mektuptan alınmıştır.</p>')),
    dMC('sozvar', '“Cepheden ayrılmak <b>vatana ihanet</b> olurdu.” cümlesinde “ihanet” ne anlama gelir?', ['Güvene karşı kötülük etmek, hıyanet', 'Yardım etmek', 'Selam göndermek', 'Uzun yolculuk'], ['Doğru: bağlam “vatana karşı yapılan kötülük” anlamını veriyor.', 'Tam tersi.', 'Bağlama uymuyor.', 'Bağlama uymuyor.'])
  ],
  alistirma: [
    dKN('cikarim', bCUM('Bir Mektuptan', ['Canım anam,', 'Burada kış çok sert geçiyor, ama arkadaşlarımla birbirimizi ısıtıyoruz.', 'Gönderdiğin yün çorapları giydikçe seni yanımda hissediyorum.', 'Düşman yurdumuzdan çıkınca köye döneceğim, merak etme.']), 'Hüseyin’in annesine olan özlemini en açık gösteren cümle hangisidir? Duyguyu seç, sonra cümleye dokun.', ['Annesini özlemektedir.', 'Cepheden sıkılmıştır.', 'Köye dönmek istememektedir.', 'Arkadaşlarına kızgındır.'], 2, 'Çorapları giydikçe annesini yanında hissetmesi özlemini gösterir.'),
    dBS('virgul', 'Doğru noktalama işaretini seç.', 'Sevgili anam[[,|.|?]] sana kalem[[,|.|!]] kâğıt ve biraz harçlık gönderdim. Yürüdük[[,|.|?]] yürüdük, sonunda köye vardık. Yük 2[[,|.|-]]5 kilo geldi.', 'Hitaptan sonra, eş görevli kelimeler ve tekrarlar arasında, kesirli sayılarda virgül kullanılır.'),
    dSN('ekleme', 'Altı çizili ifade ekleme mi bildiriyor, karşıtlık mı?', ['Ekleme', 'Karşıtlık'], [['Hava soğuk, <i class="alt">üstelik</i> kar yağıyor.', 0], ['Yorgunuz <i class="alt">ama</i> umutluyuz.', 1], ['<i class="alt">Hem</i> yazdım <i class="alt">hem</i> okudum.', 0], ['Erzak az, <i class="alt">ayrıca</i> su da bitti.', 0], ['Mektup geldi; <i class="alt">fakat</i> açılmadı.', 1]]),
    dDY('virgul', 'İfadeleri değerlendir.', [['“Canım anam,” hitabından sonra virgül konur.', true], ['“Ekmek, peynir, ve zeytin” yazımı doğrudur.', false, '“ve”den önce virgül konmaz: Ekmek, peynir ve zeytin.'], ['“3,5” sayısında virgül, kesirli kısmı ayırmıştır.', true]]),
    dIS('ekleme', 'Ekleme bildiren ifadelere dokun.', 'Köyde hasat bitti. {Ayrıca} ahıra yeni bir buzağı geldi. Komşular {hem} tarlaya {hem} bize yardım etti. {Üstelik} bayram yaklaşıyor.', 'ayrıca, hem… hem…, üstelik önceki bilgiye yeni bilgi ekler.'),
    dAC('ekleme', 'Cepheye giden bir askerin annesi olarak oğluna iki cümlelik bir cevap yaz. Bir hitap kullan, hitaptan sonra virgül koy ve en az bir ekleme ifadesi kullan.', [[2, 'Hitap ve virgül', ['~(oğlum|evladım|canım|sevgili|güzel)[^,\\n]{0,20},'], 1], [2, 'Ekleme ifadesi', ['ayrica', 'ustelik', 'bundan baska', 'hatta', 'bir de', 'ek olarak', 'hem '], 1], [1, 'Duygu ifade etme', ['ozle', 'dua', 'merak', 'gurur', 'sev'], 1]], 'Canım oğlum, seni çok özledik ve her gün dua ediyoruz. Ayrıca köyde herkes seninle gurur duyuyor.')
  ],
  yazma: { baslik: 'Mektup yazıyorum', baslikIste: false, gorev: '<p>Uzakta yaşayan bir aile büyüğüne <b>mektup</b> yaz. Yer ve tarih, hitap, giriş, gelişme, sonuç ve imza bölümlerini kullan. Hitaptan sonra <b>virgül</b> koy, en az iki <b>ekleme ifadesi</b> kullan.</p>',
    plan: { okur: [['Dedem / ninem', 'Sevgi dolu ve saygılı'], ['Uzaktaki bir akraba', 'Samimi']], fikir: ['Yer ve tarih', 'Hitap', 'Hal hatır sorma', 'Okulda olanlar', 'Evde olanlar', 'Dilek ve selam'], en: 4, not: 'Mektup bir sohbet gibidir. Önce hatır sor, sonra anlatacaklarını sırayla yaz, sonunda dileğini ve selamını ilet.' },
    taslak: { min: 50, cumle: 6, kelAd: 'Ekleme ifadeleri', kelimeler: ['ayrıca', 'üstelik', 'bundan başka', 'bunun dışında', 'hatta', 'bir de', 'ek olarak'], kelEn: 2, baslatici: ['Sevgili', 'Nasılsınız?', 'Okulda', 'Ayrıca', 'Ellerinizden öperim.'], kontrol: [['Hitaptan sonra virgül koydun', '(sevgili|canım|değerli|merhaba|aziz)[^\\n,]{0,25},', 1]] },
    ozk: ['Yer ve tarih yazdım.', 'Hitaptan sonra virgül koydum.', 'Giriş, gelişme ve sonuç bölümlerini yazdım.', 'Ekleme ifadeleri kullandım.', 'Adımla imzaladım.'], dilAd: 'Dil: virgül ve ekleme ifadeleri',
    model: 'Çekmeköy, 27.11.2026\nSevgili ninem, nasılsın? Umarım sağlığın yerindedir. Okulda bu hafta Atatürk’le ilgili bir pano hazırladık. Ayrıca sınıfımızda bir mektup köşesi kurduk. Ben de ilk mektubumu sana yazmaya karar verdim. Annem ve babam seni çok özlüyor; üstelik kardeşim her gün senin yaptığın kurabiyeleri soruyor. Bayramda sizi ziyarete geleceğiz. Ellerinden öperim, torunun Ali.' }
};

DERS.t2m3 = { ik: '🐄', kart: ['sifat', 'ikileme'],
  giris: '“Gazi Mustafa Kemal ve Sığırtmaç Mustafa” Atatürk’ün bir köy çocuğuyla karşılaşmasını anlatıyor. Hikâye unsurlarını, ismi niteleyen sözcükleri ve ikilemeleri keşfedeceğiz.',
  strateji: [
    dSK('🗺️', 'Strateji: Hikâye haritası', 'Okurken harita çiz', `<p>Hikâye okurken kendine şu soruları sor:</p><div class="kural">👤 Kimler? · 📍 Nerede? · ⏳ Ne zaman? · ⚡ Ne oldu? · ✅ Nasıl sonuçlandı?</div>
      <div class="ornek"><b>Mürek düşünüyor (model)</b>“Gazi bir yolculuk sırasında sığır otlatan bir çocukla karşılaşıyor. Çocuğun adı da Mustafa! Haritamın ‘Kimler?’ kutusuna ikisini de yazıyorum.”</div>`, ['dusun', 'Haritan ne kadar dolu olursa hikâyeyi o kadar iyi anlatırsın.']),
    dTH('tahmin', bAF(R5.t2, '🐄', 'Hikâye', 'Gazi Mustafa Kemal ve Sığırtmaç Mustafa', 'Bir yol, bir köy çocuğu ve bir soru'), '“Sığırtmaç” sığır otlatan kişi demektir. Sence Gazi ile küçük çoban arasında ne olmuş olabilir?', ['Gazi çocukla konuşmuş ve onun okumasına yardım etmiştir.', 'Gazi sığırları satın almıştır.', 'Çocuk Gazi’yi tanımamış ve kaçmıştır.', 'Gazi köye hiç uğramamıştır.'], 'Atatürk’ün çocuklara ve eğitime verdiği önem bu tahmini destekler.'),
    dHR('unsur', 'hikaye', '', 'Hikâye haritasını tamamla.', ['Kişiler|👤=Gazi ve sığırtmaç Mustafa', 'Yer|📍=Bir köy yolu', 'Zaman|⏳=Kurtuluş Savaşı’ndan sonra', 'Olay|⚡=Gazi çocuğa ne olmak istediğini sorar', 'Sonuç|✅=Çocuk okula gönderilir'], ['Bir şehir parkı', 'Çocuk çiftçi olur'])
  ],
  alistirma: [
    dKN('cikarim', bCUM('Yol Kenarında', ['Gazi’nin otomobili köy yolunda durdu.', 'Yol kenarında sığır otlatan küçük bir çocuk vardı.', 'Gazi, “Büyüyünce ne olmak istersin?” diye sordu.', 'Çocuk utana utana, “Okumak isterim ama köyümüzde okul yok.” dedi.']), 'Çocuğun en büyük isteği nedir? Seç, sonra bu isteği gösteren cümleye dokun.', ['Okumak', 'Şehre gitmek', 'Daha çok sığırı olmak', 'Otomobile binmek'], 3, 'Çocuk okumak istediğini açıkça söylüyor.'),
    dIS('sifat', 'İsmi <b>niteleyen</b> sözcüklere dokun.', 'Gazi, yol kenarındaki {küçük} çocuğa baktı. Çocuğun {yırtık} gömleği ve {parlak} gözleri vardı. {Uzun} bir sohbet başladı.', 'küçük (çocuk), yırtık (gömlek), parlak (gözler), uzun (sohbet) isimlerin nasıl olduğunu anlatır.'),
    dSN('sifat', 'Altı çizili sözcüğün türünü seç.', ['Niteleyen', 'Belirten'], [['<i class="alt">beş</i> inek', 1], ['<i class="alt">çalışkan</i> çoban', 0], ['<i class="alt">şu</i> köy', 1], ['<i class="alt">temiz</i> elbise', 0], ['<i class="alt">birkaç</i> kuzu', 1]]),
    dBS('ikileme', 'Uygun ikileme ya da pekiştirmeyi seç.', 'Çocuk Gazi’ye [[utana utana|masmavi|bembeyaz]] cevap verdi. Ova [[yemyeşil|yavaş yavaş|eş dost]] uzanıyordu. Köylüler [[koşa koşa|kıpkırmızı|tertemiz]] Gazi’yi karşılamaya geldi.', 'utana utana ve koşa koşa ikileme; yemyeşil pekiştirmedir.'),
    dDY('ikileme', 'Yazım kurallarını değerlendir.', [['“Yavaş yavaş” ikilemesi ayrı yazılır.', true], ['“Masmavi” pekiştirmesi “mas mavi” biçiminde ayrı yazılır.', false, 'Pekiştirmeler bitişik yazılır.'], ['İkilemelerin arasına virgül konmaz.', true]]),
    dAC('anafikir', 'Bu hikâye Atatürk’ün hangi özelliğini gösteriyor? Bir özellik yaz ve hikâyeden bir olayla destekle.', [[2, 'Bir özellik belirtme', ['egitim', 'cocuk sev', 'sefkat', 'yardimsever', 'onem', 'ilgi'], 1], [2, 'Hikâyeden olayla destekleme', ['okul', 'okut', 'sordu', 'gonder', 'cocuk'], 1], R_GEREKCE], 'Bu hikâye Atatürk’ün eğitime ve çocuklara verdiği önemi gösteriyor. Çünkü okumak isteyen sığırtmaç çocuğun okula gitmesini sağladı.')
  ],
  yazma: { baslik: 'Özgün öykü: Bir karşılaşma', baslikIste: true, gorev: '<p>Bir çocuğun hayatını değiştiren bir karşılaşmayı anlatan kısa bir <b>öykü</b> yaz. İlk satıra başlık koy. Kişiler, yer, zaman ve olay unsurlarını kullan. Kişileri ve yeri anlatırken en az iki <b>niteleyen sözcük</b> ve bir <b>ikileme</b> kullan.</p>',
    plan: { okur: [['Sınıf arkadaşlarım', 'Merak uyandıran'], ['Okul dergisi', 'Özenli ve düzenli']], fikir: ['Kişiler', 'Yer', 'Zaman', 'Karşılaşma', 'Çocuğun isteği', 'Mutlu son'], en: 4, not: 'Öykü serim (tanıtım), düğüm (sorun) ve çözüm (sonuç) bölümlerinden oluşur.' },
    taslak: { min: 60, cumle: 6, kelAd: 'İkileme ve pekiştirmeler', kelimeler: ['yavaş yavaş', 'koşa koşa', 'utana utana', 'yemyeşil', 'masmavi', 'tertemiz', 'güle güle', 'bembeyaz'], kelEn: 1, baslatici: ['Bir zamanlar', 'Bir gün', 'Birden', 'O günden sonra', 'Yıllar sonra'] },
    ozk: ['Başlık yazdım.', 'Kişi, yer ve zamanı tanıttım.', 'Bir sorun ve çözüm anlattım.', 'Niteleyen sözcükler ve ikileme kullandım.', 'Yazım ve noktalamayı kontrol ettim.'], dilAd: 'Dil: niteleyen sözcükler ve ikilemeler',
    model: 'Kütüphaneci Teyze\nBir zamanlar küçük bir dağ köyünde Ayşe adında meraklı bir kız yaşardı. Köyde hiç kitap yoktu. Bir gün köye yeşil bir minibüs geldi. Minibüsten güler yüzlü bir kadın indi ve yavaş yavaş kutuları açtı. Kutular rengârenk kitaplarla doluydu. Ayşe koşa koşa yanına gitti ve bir kitap istedi. O günden sonra her hafta yeni bir kitap okudu. Yıllar sonra o da köyüne bir kütüphane açtı.' }
};

DERS.t2m4 = { ik: '🌳', kart: ['sifatfiil', 'cagrisim', 'siir'],
  giris: '“Atatürk ve Çiftlik” Ankara’da bataklık bir arazinin emekle nasıl yeşerdiğini anlatıyor. Betimleme yapan sözcükleri, çağrışımı ve şiirin biçim özelliklerini öğreneceğiz.',
  strateji: [
    dSK('🔍', 'Strateji: Önemli bilgiyi bul', 'Bilgilendirici metni okumak', `<div class="kural">Bilgilendirici metinde: 1. Başlığı oku. 2. Her paragrafın ilk cümlesine bak. 3. Sayıları, tarihleri ve özel adları işaretle. 4. “Bu bilgi olmasa metin eksik kalır mı?” diye sor.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Metinde ‘1925’ ve ‘Ankara’ geçiyor; bunlar önemli bilgiler. ‘Bataklık’ kelimesi de çiftliğin kurulduğu toprağın zorluğunu anlatıyor.”</div>`, ['dusun', 'Önemli bilgiler metnin iskeletidir.']),
    dCK('cikarim', 'Atatürk Orman Çiftliği’nin kuruluş amaçları hangileridir?', ['Köylüye örnek olacak çağdaş tarımı göstermek', 'Bataklık araziyi verimli hâle getirmek', 'Halkın dinlenebileceği yeşil alan oluşturmak', 'Şehri büyük bir fabrikaya dönüştürmek', 'Yerli ürünler üretmek'], [0, 1, 2, 4], ['Çiftlik örnek bir tarım alanıydı.', 'Bataklık kurutuldu.', 'Halk için yeşil alanlar oluşturuldu.', 'Böyle bir amaç yok.', 'Süt, bira, tereyağı gibi ürünler üretildi.']),
    dMC('gorsel', 'Tabloya göre hangisi <b>söylenebilir</b>?', ['Dikilen fidan sayısı yıllar içinde artmıştır.', 'Çiftlikte hiç hayvan yoktur.', '1930’da fidan dikilmemiştir.', 'Fidan sayısı her yıl azalmıştır.'], ['1926’da 500, 1930’da 2.000, 1935’te 6.000.', 'Tabloda hayvan bilgisi yok; bu yargıya ulaşılamaz.', '1930’da 2.000 fidan dikilmiştir.', 'Tam tersi.'], 'Tablolarda satır ve sütun başlıklarını dikkatle oku.', bTB('Çiftlikte dikilen fidanlar (örnek veri)', ['Yıl', 'Fidan sayısı'], [['1926', '500'], ['1930', '2.000'], ['1935', '6.000']]))
  ],
  alistirma: [
    dIS('sifatfiil', 'Betimleme yapan fiilimsilere dokun.', '{Kurutulan} bataklıkta {açan} çiçekler halkı şaşırttı. {Sürülmüş} tarlalarda {çalışan} köylüler mutluydu.', 'kurutul-an, aç-an, sürül-müş, çalış-an fiilden türeyip ismi niteliyor.'),
    dBS('sifatfiil', 'Betimleme yapan uygun sözcüğü seç.', 'Çiftlikte [[dikilen|dikti|dikmek]] fidanlar kısa sürede büyüdü. [[Akan|Aktı|Akmak]] suyun sesi her yerden duyuluyordu. Gazi, [[çalışan|çalıştı|çalışmak]] işçilere teşekkür etti.', 'Fiilimsi, ismin önünde onu niteler: dikilen fidanlar, akan su, çalışan işçiler.'),
    dES('cagrisim', 'Kelimeyi en güçlü çağrışımıyla eşleştir.', [['çiftlik', 'traktör'], ['fidan', 'orman'], ['bataklık', 'sivrisinek'], ['hasat', 'buğday']]),
    dSN('siir', 'Kavramı tanımıyla eşleştir.', ['Dize', 'Dörtlük', 'Uyak'], [['Şiirin her bir satırı', 0], ['Dört dizeden oluşan bölüm', 1], ['Dize sonlarındaki ses benzerliği', 2], ['“toprak – yaprak” sözcüklerindeki “-rak” benzerliği', 2], ['“Toprağımız temizdir” gibi tek satır', 0]]),
    dMC('siir', '“Toprak, bir ana gibi besler bizi” dizesinde hangi söz sanatı vardır?', ['Benzetme', 'Kişileştirme', 'Konuşturma', 'Söz sanatı yoktur'], ['Doğru: toprak “gibi” ile anaya benzetilmiş.', 'Toprağa insan özelliği verilmemiş, anaya benzetilmiş.', 'Toprak konuşmuyor.', 'Benzetme var.'], '', bHTML('<p class="note">Bu dize Mürek’in yazdığı örnek bir dizedir.</p>')),
    dAC('sifatfiil', 'Bir parkı ya da bahçeyi iki cümleyle betimle. En az iki betimleme yapan fiilimsi kullan (açan çiçekler, uçan kuşlar gibi).', [[3, 'Fiilimsi kullanma', ['acan', 'akan', 'ucan', 'oten', 'kosan', 'esen', 'calisan', 'dikilen', 'yesillenen', 'parlayan', 'buyuyen', 'dokulen', 'uzanan', 'gulen', 'oynayan', 'yuzen', 'sallanan', 'kokan', 'acmis', 'budanmis'], 2], [2, 'Bir yeri betimleme', ['park', 'bahce', 'agac', 'cicek', 'kus', 'cimen'], 1]], 'Parkta rengârenk açan çiçekler vardı. Ağaçlarda öten kuşlar, çimenlerde koşan çocuklara eşlik ediyordu.')
  ],
  yazma: { baslik: 'Betimleme paragrafı: Yeşeren toprak', baslikIste: true, gorev: '<p>Bataklıktan yeşil bir çiftliğe dönüşen bir yeri hayal et ve bu yeri anlatan bir <b>betimleme paragrafı</b> yaz. İlk satıra başlık koy. Gördüklerini, duyduklarını ve kokladıklarını anlat. En az iki <b>betimleme yapan fiilimsi</b> kullan.</p>',
    plan: { okur: [['Sınıf panosu', 'Canlı ve renkli'], ['Okul dergisi', 'Özenli']], fikir: ['Eskiden nasıldı?', 'Şimdi neler görülüyor?', 'Hangi sesler duyuluyor?', 'Hangi kokular var?', 'Burada çalışan insanlar', 'Bende uyandırdığı duygu'], en: 3, not: 'Betimleme bir yeri sözcüklerle resmetmektir. Duyularını kullan: gör, duy, kokla, dokun.' },
    taslak: { min: 45, cumle: 5, kelAd: 'Betimleme yapan fiilimsiler', kelimeler: ['açan', 'akan', 'uçan', 'çalışan', 'dikilen', 'esen', 'öten', 'sürülmüş', 'kurutulan'], kelEn: 2, baslatici: ['Eskiden burası', 'Şimdi', 'Kulağıma', 'Burnuma', 'Bu manzara bana'] },
    ozk: ['Başlık yazdım.', 'Görme, duyma ve koklama duyularını kullandım.', 'Betimleme yapan fiilimsiler kullandım.', 'Eski ve yeni hâli karşılaştırdım.', 'Yazım ve noktalamayı kontrol ettim.'], dilAd: 'Dil: betimleme yapan fiilimsiler',
    model: 'Yeşeren Toprak\nEskiden burası sivrisineklerin uçuştuğu bir bataklıktı. Şimdi her yanda sıra sıra dikilen fidanlar görülüyor. Kanallarda akan suyun sesi kulağıma bir şarkı gibi geliyor. Tarlalarda çalışan çiftçiler birbirine selam veriyor. Burnuma taze toprak ve çiçek kokuları geliyor. Bu manzara bana emeğin her şeyi değiştirebileceğini hatırlatıyor.' }
};

/* ----------------------------- TEST SORULARI ----------------------------- */
MET5(TEMA52, 't2m1', 'Mustafa (izleme metni)', '1. kitap, s. 68–75', ['buyukharf', 'soru', 'unsur'], [
  M('buyukharf', 'Hangisinin yazımı doğrudur?', ['Zübeyde Hanım', 'zübeyde Hanım', 'Zübeyde hanım', 'zübeyde hanım'], 'Kişi adı ve adla kullanılan saygı sözü büyük harfle başlar.'),
  M('buyukharf', 'Hangi cümlede büyük harf yanlış kullanılmıştır?', ['Annem Teyzemi aradı.', 'Ayşe Teyze bize geldi.', 'Sayın Müdürüm konuştu.', 'Gazi Mustafa Kemal Samsun’a çıktı.'], 'Adsız kullanılan akrabalık sözü küçük yazılır: teyzemi.'),
  T('buyukharf', 'İki noktadan sonra gelen cümle büyük harfle başlar.', true),
  Y('buyukharf', 'Yazım yanlışlarını düzelterek yazınız: “mustafa kemal, selanik’te doğdu.”', ['Mustafa Kemal, Selanik’te doğdu.', "Mustafa Kemal, Selanik'te doğdu."], ''),
  M('soru', 'Hangi cümlenin sonuna soru işareti konmalıdır?', ['Atatürk hangi okulda okudu', 'Atatürk Selanik’te doğdu', 'Ne güzel bir gün', 'Okula erken gittim']),
  M('soru', 'Soru ekinin yazımı hangisinde doğrudur?', ['Biliyor musun?', 'Biliyormusun?', 'Biliyor musun.', 'Biliyormu sun?']),
  T('soru', '“Yarın müzeye gidiyoruz?” cümlesinde soru eki olmadığı hâlde soru işareti kullanılabilir.', true),
  M('unsur', 'Atatürk’ün doğduğu şehir hangisidir?', ['Selanik', 'Ankara', 'İstanbul', 'Samsun']),
  M('unsur', 'Mustafa’ya “Kemal” adını kim vermiştir?', ['Matematik öğretmeni', 'Annesi', 'Babası', 'Kız kardeşi']),
  A('soru', 'Atatürk’ün çocukluğunu araştırmak için iki soru yaz. Soru işaretini ve soru ekinin yazımını doğru kullan.', [[4, 'Soru işareti kullanma', ['^\\?'], 1], [3, 'Soru sözü ya da eki', ['nerede', 'nasil', 'neden', 'kim', 'hangi', 'kac', '=mi', '=mı', '=mu', '=mü', 'misin', 'mıydı', 'miydi'], 1], [3, 'Konuyla ilgili olma', ['ataturk', 'mustafa', 'cocuk', 'okul', 'anne'], 1]], 'Atatürk çocukken hangi oyunları oynardı? Okulda en sevdiği ders matematik miydi?')
], [['SELANİK', 'Atatürk’ün doğduğu şehir'], ['KEMAL', 'Mükemmel, olgun'], ['MEKTEP', 'Okul'], ['ZÜBEYDE', 'Atatürk’ün annesinin adı'], ['MAKBULE', 'Atatürk’ün kız kardeşi'], ['ÜNVAN', 'Kişinin mesleğini, rütbesini gösteren ad']]);

MET5(TEMA52, 't2m2', 'Oğlu Hüseyin’den Emine Anaya Mektuplar', '1. kitap, s. 76–88', ['virgul', 'ekleme', 'metin'], [
  M('virgul', 'Hangi cümlede virgül hitaptan sonra kullanılmıştır?', ['Canım anam, seni özledim.', 'Kalem, kâğıt aldım.', 'Yürüdük, yürüdük.', 'Yük 2,5 kiloydu.']),
  M('virgul', 'Hangisinde virgül tekrarlanan kelimeleri ayırmıştır?', ['Bekledik, bekledik, mektup gelmedi.', 'Sevgili kardeşim, nasılsın?', 'Elma, armut ve ayva.', 'Boyu 1,5 metre.']),
  M('virgul', 'Hangisinde virgülün kullanımı yanlıştır?', ['Ekmek, peynir, ve zeytin aldım.', 'Ekmek, peynir ve zeytin aldım.', 'Canım annem, merhaba.', 'Koştu, koştu, yoruldu.'], '“ve”den önce virgül konmaz.'),
  T('virgul', '“3,5 kilometre” ifadesinde virgül, kesirli sayıyı ayırmıştır.', true),
  M('ekleme', 'Hangi cümlede ekleme bildiren bir ifade vardır?', ['Hava soğuktu; üstelik kar yağıyordu.', 'Hava soğuktu ama dışarı çıktık.', 'Hava soğuk olduğu için evde kaldık.', 'Hava soğuktu.']),
  Y('ekleme', 'Boşluğa uygun ekleme ifadesini yazınız: “Mektupta özlemini anlattı. ………… annesine bir şal gönderdi.”', ['Ayrıca', 'Üstelik', 'Bundan başka', 'Bunun dışında', 'Ek olarak'], ''),
  M('metin', 'Mektubun hangi bölümünde dilek ve selamlar yer alır?', ['Sonuç', 'Hitap', 'Giriş', 'Yer ve tarih']),
  T('metin', 'Mektuplarda hitap, mektubun en sonunda yazılır.', false, 'Hitap mektubun başında yer alır.'),
  M('sozvar', '“Cephe” kelimesinin anlamı nedir?', ['Savaşın yapıldığı yer', 'Köy meydanı', 'Mektup kâğıdı', 'Tren istasyonu']),
  A('virgul', 'Bir arkadaşına göndereceğin iki cümlelik bir not yaz. Bir hitap kullan, eş görevli kelimeleri virgülle ayır.', [[4, 'Hitaptan sonra virgül', ['~(sevgili|canım|merhaba|dostum|arkadaşım)[^,\\n]{0,20},'], 1], [3, 'Eş görevli kelimeler arasında virgül', ['~[a-zçğıöşüâ]+, [a-zçğıöşüâ]+ (ve|ile) [a-zçğıöşüâ]+', '~[a-zçğıöşüâ]+, [a-zçğıöşüâ]+, [a-zçğıöşüâ]+'], 1], [3, 'Not içeriği', ['getir', 'bulus', 'gel', 'unutma', 'yarin'], 1]], 'Sevgili Elif, yarın okula kalem, defter ve boya getir. Resim dersinde birlikte çalışacağız.')
], [['MEKTUP', 'Uzaktakine yazılan yazı'], ['CEPHE', 'Savaş alanı'], ['ÖZLEM', 'Görme isteği'], ['HİTAP', 'Seslenme sözü'], ['ZARF', 'Mektubun konduğu kâğıt kılıf'], ['PUL', 'Mektuba yapıştırılan posta ücreti']]);

MET5(TEMA52, 't2m3', 'Gazi Mustafa Kemal ve Sığırtmaç Mustafa', '1. kitap, s. 89–103', ['sifat', 'ikileme', 'unsur'], [
  M('sifat', '“Küçük çoban, beş sığırı otlatıyordu.” cümlesinde ismi niteleyen sözcük hangisidir?', ['küçük', 'beş', 'çoban', 'otlatıyordu']),
  M('sifat', 'Hangi sözcük grubunda belirten bir sözcük vardır?', ['bu köy', 'yeşil ova', 'temiz elbise', 'mutlu çocuk']),
  T('sifat', '“Hangi okul?” sözcük grubunda “hangi” ismi soru yoluyla belirtir.', true),
  M('ikileme', 'Hangisi pekiştirmedir?', ['tertemiz', 'yavaş yavaş', 'eş dost', 'koşa koşa']),
  M('ikileme', 'Hangisinin yazımı yanlıştır?', ['mas mavi', 'yavaş yavaş', 'yemyeşil', 'güle güle'], 'Pekiştirmeler bitişik yazılır: masmavi.'),
  Y('ikileme', '“Yeşil” sözcüğünün pekiştirilmiş biçimini yazınız.', ['yemyeşil'], ''),
  M('unsur', 'Hikâyede “sığırtmaç” kimdir?', ['Sığır otlatan çocuk', 'Bir öğretmen', 'Köyün muhtarı', 'Bir asker']),
  M('anafikir', 'Hikâyenin vermek istediği mesaj hangisi olabilir?', ['Eğitim her çocuğun hakkıdır.', 'Sığır otlatmak zordur.', 'Köy yolları bozuktur.', 'Otomobiller hızlıdır.']),
  T('unsur', 'Hikâyelerde kişi, yer, zaman ve olay unsurları bulunur.', true),
  A('sifat', 'Hikâyedeki sığırtmaç Mustafa’yı iki cümleyle betimle. En az iki niteleyen sözcük kullan.', [[4, 'Niteleyen sözcük kullanma', ['kucuk', 'meraklı', 'merakli', 'calis', 'utangac', 'parlak', 'esmer', 'zeki', 'yirtik', 'cesur', 'akilli', 'temiz'], 2], [3, 'Çocukla ilgili olma', ['cocuk', 'mustafa', 'coban', 'sigirtmac'], 1], [3, 'İki cümle yazma', ['^\\.[\\s\\S]*\\.'], 1]], 'Sığırtmaç Mustafa küçük ve meraklı bir çocuktu. Yırtık gömleğine rağmen parlak gözleriyle Gazi’ye bakıyordu.')
], [['SIĞIRTMAÇ', 'Sığır otlatan kimse'], ['GAZİ', 'Savaştan sağ dönen kahraman'], ['ÇOBAN', 'Sürüyü otlatan kişi'], ['KÖY', 'Kırsalda küçük yerleşim yeri'], ['OKUL', 'Eğitim yapılan yer'], ['SÜRÜ', 'Hayvan topluluğu']]);

MET5(TEMA52, 't2m4', 'Atatürk ve Çiftlik', '1. kitap, s. 104–111', ['sifatfiil', 'cagrisim', 'siir', 'gorsel'], [
  M('sifatfiil', 'Hangi sözcük grubunda betimleme yapan bir fiilimsi vardır?', ['açan çiçekler', 'güzel çiçekler', 'iki çiçek', 'bu çiçek']),
  M('sifatfiil', '“Dikilen fidanlar büyüdü.” cümlesinde “dikilen” sözcüğünün görevi nedir?', ['Fidanları nitelemek', 'Cümleye soru anlamı katmak', 'Bir kişiye seslenmek', 'Zaman bildirmek']),
  T('sifatfiil', '“Akan su” sözcük grubundaki “akan” sözcüğü fiilden türemiştir.', true),
  M('cagrisim', '“Hasat” sözcüğü en çok hangisini çağrıştırır?', ['buğday', 'deniz', 'kar', 'okul']),
  M('siir', 'Şiirde dört dizeden oluşan bölüme ne ad verilir?', ['Dörtlük', 'Uyak', 'Başlık', 'Paragraf']),
  M('siir', '“Rüzgâr kulağıma bir türkü söyledi.” dizesinde hangi söz sanatı vardır?', ['Kişileştirme', 'Benzetme', 'Pekiştirme', 'İkileme']),
  T('siir', 'Dize sonlarındaki ses benzerliğine uyak denir.', true),
  M('gorsel', 'Atatürk Orman Çiftliği hangi şehirde kurulmuştur?', ['Ankara', 'İzmir', 'Bursa', 'Samsun']),
  Y('sozvar', 'Suyu çekilmeyen, çamurlu ve ıslak yere ne ad verilir?', ['bataklık'], ''),
  A('sifatfiil', 'Atatürk Orman Çiftliği’ni betimleyen iki cümle yaz. En az iki betimleme yapan fiilimsi kullan.', [[4, 'Fiilimsi kullanma', ['dikilen', 'acan', 'akan', 'calisan', 'kurutulan', 'yesillenen', 'uzanan', 'surulmus', 'buyuyen'], 2], [3, 'Çiftlikle ilgili', ['ciftlik', 'tarla', 'fidan', 'agac', 'bataklik', 'ankara'], 1], [3, 'İki cümle', ['^\\.[\\s\\S]*\\.'], 1]], 'Çiftlikte dikilen fidanlar kısa sürede büyüdü. Kurutulan bataklığın yerinde yeşillenen tarlalar uzanıyordu.')
], [['ÇİFTLİK', 'Tarım ve hayvancılık yapılan arazi'], ['FİDAN', 'Genç ağaç'], ['BATAKLIK', 'Suyu çekilmeyen çamurlu yer'], ['HASAT', 'Ürün toplama'], ['TARLA', 'Ekin ekilen toprak'], ['ORMAN', 'Ağaçlarla kaplı geniş alan']]);
/* =====================================================================
   5. SINIF – 3. TEMA: DUYGULARIMI TANIYORUM (1. kitap, s. 122–173)
   Program: büyük harflerin yazımı (C, 6–12) · ünlem işareti · uzun çizgi
   isimleri tür özelliklerine göre ayırt etme · amaç ifade eden yapılar
   duygu ifade eden bağlantı ifadeleri · atasözü, deyim, kalıp sözler
   düşünceyi geliştirme yolları · metnin bölümleri · hikâye unsurları
   ===================================================================== */
var TEMA53 = { no: 3, ad: 'Duygularımı Tanıyorum' };
Object.assign(KONULAR, {
  buyukharf2: { a: 'Büyük harfler: millet, dil ve yer adları', g: 'Yazım', kz: 'T.Y.5.16 Büyük harflerin yazımına ilişkin kuralları (C, 6–12) uygular.', on: 'Millet ve dil adları (Türk, Türkçe), kıta, ülke, il, ilçe, mahalle, cadde adları, deniz, dağ, göl, ırmak adları, gezegen ve yıldız adları, hayvanlara verilen özel adlar büyük harfle başlar.' },
  unlem: { a: 'Ünlem işareti', g: 'Noktalama', kz: 'T.Y.5.16 Ünlem işaretini işlevine uygun kullanır.', on: 'Ünlem; sevinç, korku, şaşkınlık gibi duygu bildiren cümlelerin, seslenme, hitap ve uyarı sözlerinin sonuna konur: Ne güzel! · Dikkat! · Ey Türk gençliği!' },
  uzuncizgi: { a: 'Uzun çizgi', g: 'Noktalama', kz: 'T.Y.5.16 Uzun çizgiyi konuşmaları göstermek için kullanır.', on: 'Yazıda karşılıklı konuşmaları göstermek için her konuşmanın başına, satır başında uzun çizgi (—) konur.' },
  isimtur: { a: 'İsim türleri', g: 'Dil bilgisi', kz: 'DYS.5 İsimleri tür özelliklerine göre ayırt eder ve uygun kullanır.', on: 'Özel isim tek varlığa verilen addır, büyük harfle başlar (Ayşe, Van). Cins isim aynı türden bütün varlıkları karşılar (kız, şehir). Somut isimler duyularla algılanır (çiçek), soyut isimler algılanamaz (sevgi). Tekil, çoğul (-lar) ve topluluk isimleri (ordu, sürü) de vardır.' },
  amac: { a: 'Amaç ifade eden yapılar', g: 'Dil bilgisi', kz: 'DYS.5 Amaç ifade eden dil yapılarını işlevine uygun kullanır.', on: '“için, -mak için, diye, amacıyla, üzere, -sın diye” amaç bildirir: Kuşları korkutmak için korkuluk yaptı. Kazanayım diye çalıştı.' },
  duyguifade: { a: 'Duygu ifade eden sözler', g: 'Anlatım', kz: 'DYS.5 Duygu ifade eden bağlantı ifadelerini (istek, memnuniyet, pişmanlık, şaşırma, şüphe, üzüntü) kullanır.', on: 'keşke (istek, pişmanlık), oh be / ne güzel (memnuniyet), aaa / vay (şaşırma), acaba (şüphe, merak), ne yazık ki / maalesef (üzüntü), hıh (küçümseme).' },
  deyim: { a: 'Deyim, atasözü ve kalıp sözler', g: 'Söz varlığı', kz: 'T.O.5.20 Atasözü, deyim ve kalıp sözleri anlamına uygun kullanır.', on: 'Deyim, genellikle mecaz anlamlı kalıplaşmış sözdür (gözü dolmak). Atasözü öğüt veren, yargı bildiren ata sözüdür (Damlaya damlaya göl olur). Kalıp sözler belli durumlarda söylenir (Geçmiş olsun, Kolay gelsin).' },
  dgy: { a: 'Düşünceyi geliştirme yolları', g: 'Okuma', kz: 'T.O.5.15 Bilgilendirici metinde düşünceyi geliştirme yollarını belirler.', on: 'Tanımlama (… nedir?), örnekleme (örneğin…), karşılaştırma (… daha…, oysa…) ve tanık gösterme (bir uzmanın sözü) düşünceyi açıklar ve güçlendirir.' },
  metin: { a: 'Metnin bölümleri', g: 'Okuma', kz: 'T.O.5.14 Metnin bölümlerini belirler.', on: 'Hikâyeler serim, düğüm, çözüm; bilgilendirici metinler giriş, gelişme, sonuç bölümlerinden oluşur.' }
});

/* ----------------------------- KONU KARTLARI ----------------------------- */
KONU_DERS.isimtur = { a: 'İsim türleri', ik: '🏷️', kartlar: [
  dKart('Özel mi, cins mi?', ['dusun', 'Bir isim yalnızca bir varlığı mı gösteriyor, yoksa bütün bir türü mü?'],
    `<table class="tbl5"><tr><th>Özel isim</th><th>Cins isim</th></tr><tr><td>Tek bir varlığa verilir, büyük harfle başlar: <i class="m">Elif, Karabaş, Van Gölü</i></td><td>Aynı türden bütün varlıkları karşılar: <i class="k">kız, köpek, göl</i></td></tr></table>
     <table class="tbl5"><tr><th>Somut isim</th><th>Soyut isim</th></tr><tr><td>Duyularla algılanır: <i class="m">gözyaşı, çiçek, kahkaha</i></td><td>Duyularla algılanmaz, zihinde var olur: <i class="k">sevinç, korku, özlem, umut</i></td></tr></table>
     <div class="kural">Sayı bakımından: <b>tekil</b> (çocuk), <b>çoğul</b> (çocuklar), <b>topluluk</b> ismi (sınıf, ordu, sürü, aile).</div>
     <div class="ipucu5">Duygularımızın adları (mutluluk, öfke, kıskançlık) soyut isimdir. Onları göremeyiz ama hissederiz.</div>`,
    dSN('isimtur', 'İsim somut mu, soyut mu?', ['Somut', 'Soyut'], [['gözyaşı', 0], ['üzüntü', 1], ['gülümseme', 0, 'Yüzde görülebilen bir harekettir.'], ['merak', 1], ['kalp', 0], ['heyecan', 1]])),
  dKart('Tekil, çoğul, topluluk', ['mutlu', '“Sınıf” tek bir kelime ama içinde bir sürü öğrenci var!'],
    `<div class="ornek"><b>Örnek</b>tekil: öğrenci · çoğul: öğrenci<i class="m">ler</i> · topluluk: <i class="k">sınıf</i> · tekil: koyun · topluluk: <i class="k">sürü</i></div>
     <div class="dikkat">Topluluk isimleri çoğul eki almadan bir topluluğu anlatır. “Sınıflar” ise birden çok topluluk demektir.</div>`,
    dSN('isimtur', 'İsmin sayı bakımından türünü seç.', ['Tekil', 'Çoğul', 'Topluluk'], [['aile', 2], ['duygular', 1], ['kalem', 0], ['ordu', 2], ['arkadaşlar', 1], ['kuş', 0]]))
] };
KONU_DERS.dgy = { a: 'Düşünceyi geliştirme yolları', ik: '🧠', kartlar: [
  dKart('Bir düşünceyi açıklamanın dört yolu', ['dusun', 'Yazar bir düşünceyi bize nasıl anlatıyor? Tanımla mı, örnekle mi?'],
    `<table class="tbl5"><tr><th>Yol</th><th>İpucu</th><th>Örnek</th></tr>
      <tr><td>Tanımlama</td><td>… nedir, … denir</td><td>Duygu, bir olay karşısında içimizde oluşan histir.</td></tr>
      <tr><td>Örnekleme</td><td>örneğin, mesela</td><td>Örneğin sınavdan önce kalbimiz hızlı atar.</td></tr>
      <tr><td>Karşılaştırma</td><td>daha, oysa, gibi</td><td>Sevinç kısa sürer, oysa umut uzun ömürlüdür.</td></tr>
      <tr><td>Tanık gösterme</td><td>bir uzmanın sözü</td><td>Psikolog Ayşe Kaya, “Duygularımızı adlandırmak bizi rahatlatır.” der.</td></tr></table>`,
    dSN('dgy', 'Cümlede hangi düşünceyi geliştirme yolu kullanılmış?', ['Tanımlama', 'Örnekleme', 'Karşılaştırma'], [['Öfke, istemediğimiz bir durum karşısında duyduğumuz kızgınlıktır.', 0], ['Örneğin oyunu kaybedince bazen ağlamak isteriz.', 1], ['Korku bizi durdurur, oysa cesaret ileri götürür.', 2], ['Kıskançlık, sahip olunanı başkasıyla paylaşamama duygusudur.', 0], ['Mesela arkadaşımız bizi kırdığında küseriz.', 1]]))
] };
KONU_DERS.buyukharf2 = { a: 'Büyük harfler: millet, dil, yer adları', ik: '🌍', kartlar: [
  dKart('Haritadaki büyük harfler', ['mutlu', 'Bir yerin, bir milletin, bir dilin adı özeldir; büyük harfle başlar.'],
    `<table class="tbl5"><tr><th>Kural</th><th>Örnek</th></tr>
      <tr><td>Millet, boy adları</td><td><i class="m">T</i>ürk, <i class="m">A</i>zerbaycan Türkü, <i class="m">O</i>ğuz</td></tr>
      <tr><td>Dil ve lehçe adları</td><td><i class="m">T</i>ürkçe, <i class="m">İ</i>ngilizce</td></tr>
      <tr><td>Kıta, ülke, il, ilçe, mahalle, cadde, sokak</td><td><i class="m">A</i>sya, <i class="m">T</i>ürkiye, <i class="m">Ç</i>ekmeköy, <i class="m">L</i>ale <i class="m">S</i>okağı</td></tr>
      <tr><td>Deniz, göl, dağ, ırmak adları</td><td><i class="m">K</i>aradeniz, <i class="m">V</i>an <i class="m">G</i>ölü, <i class="m">A</i>ğrı <i class="m">D</i>ağı</td></tr>
      <tr><td>Gezegen ve yıldız adları</td><td><i class="m">M</i>ars, <i class="m">J</i>üpiter, <i class="m">K</i>utup <i class="m">Y</i>ıldızı</td></tr>
      <tr><td>Hayvanlara verilen özel adlar</td><td><i class="m">K</i>arabaş, <i class="m">P</i>amuk</td></tr></table>
     <div class="dikkat">“Dünya, güneş, ay” gök bilimi anlamında kullanılırsa büyük; günlük anlamda küçük yazılır: “Güneş’in çevresinde Dünya döner.” · “Bugün güneş çok yakıcı.”</div>`,
    dSN('buyukharf2', 'Yazım doğru mu?', ['Doğru', 'Yanlış'], [['Van gölü', 1, 'Özel adın parçası olan “Gölü” de büyük yazılır: Van Gölü.'], ['Türkçe', 0], ['karadeniz', 1, 'Karadeniz büyük harfle başlar.'], ['Lale Sokağı', 0], ['köpeğimiz karabaş', 1, 'Hayvanın özel adı büyük harfle: Karabaş.'], ['Asya', 0]]))
] };
KONU_DERS.deyim = { a: 'Deyim, atasözü ve kalıp sözler', ik: '🗝️', kartlar: [
  dKart('Duygular deyimlerle konuşur', ['mutlu', 'Türkçede duyguları anlatan pek çok deyim vardır.'],
    `<div class="kural"><b>Deyim:</b> En az iki kelimeden oluşan, çoğu zaman mecaz anlamlı, kalıplaşmış söz. <b>Atasözü:</b> Atalarımızın deneyimlerinden doğan, öğüt veren kısa söz. <b>Kalıp söz:</b> Belli durumlarda söylenen hazır söz.</div>
     <table class="tbl5"><tr><th>Deyim</th><th>Anlattığı duygu</th></tr><tr><td>gözü dolmak</td><td>ağlayacak olmak, hüzün</td></tr><tr><td>yüreği ağzına gelmek</td><td>çok korkmak</td></tr><tr><td>etekleri zil çalmak</td><td>çok sevinmek</td></tr><tr><td>burnundan soluk almak</td><td>çok öfkelenmek</td></tr><tr><td>içi içine sığmamak</td><td>heyecanlanmak, sabırsızlanmak</td></tr></table>
     <div class="ornek"><b>Atasözü · Kalıp söz</b>Tatlı dil yılanı deliğinden çıkarır. · Geçmiş olsun! · Eline sağlık!</div>`,
    dES('deyim', 'Deyimi anlattığı duyguyla eşleştir.', [['etekleri zil çalmak', 'sevinç'], ['yüreği ağzına gelmek', 'korku'], ['burnundan soluk almak', 'öfke'], ['gözü dolmak', 'hüzün']]))
] };
KONU_DERS.amac = { a: 'Amaç ifade eden yapılar', ik: '🎯', kartlar: [
  dKart('Ne için?', ['dusun', 'Bir işi neden yaptığımızı anlatan yapılar amaç bildirir.'],
    `<div class="kural">Amaç bildiren yapılar “Ne için? Niçin?” sorusuna cevap verir.</div>
     <div class="harfler"><span>için</span><span>-mak için</span><span>diye</span><span>amacıyla</span><span>üzere</span><span>-sın diye</span></div>
     <div class="ornek"><b>Örnek</b>Çiftçi, kuşları korkut<i class="m">mak için</i> bir korkuluk yaptı. · Ekinler zarar görmesin <i class="m">diye</i> tarlayı bekledi. · Tarlayı koru<i class="m">mak amacıyla</i> nöbet tuttu.</div>
     <div class="dikkat">Amaç ile sebep karıştırılmasın: “Yağmur yağdığı <b>için</b> ıslandık.” (sebep) · “Islanmamak <b>için</b> şemsiye aldık.” (amaç)</div>`,
    dSN('amac', 'Cümlede amaç mı var, sebep mi?', ['Amaç', 'Sebep'], [['Kuşları korkutmak için korkuluk yaptı.', 0], ['Hava soğuk olduğu için üşüdük.', 1], ['Arkadaşını güldürmek için şaka yaptı.', 0], ['Çok koştuğu için yoruldu.', 1], ['Kazanayım diye her gün çalıştı.', 0]]))
] };
KONU_DERS.uzuncizgi = { a: 'Uzun çizgi', ik: '—', kartlar: [
  dKart('Konuşmaları gösteren çizgi', ['mutlu', 'Hikâyelerde kim konuşuyor? Uzun çizgi sırayı gösterir.'],
    `<div class="kural">Yazıda karşılıklı konuşmaları göstermek için satır başında, her konuşmanın önüne <b>uzun çizgi (—)</b> konur.</div>
     <div class="ornek"><b>Örnek</b>— Neden bu kadar üzgünsün, korkuluk?<br>— Tarlada herkes benden korkuyor, hiç arkadaşım yok.<br>— Ben senden korkmuyorum ki!</div>
     <div class="dikkat">Uzun çizgi (—) ile kısa çizgi (-) farklıdır. Kısa çizgi heceleri ayırır, uzun çizgi konuşmayı başlatır.</div>`,
    dMC('uzuncizgi', 'Hangisinde uzun çizgi doğru kullanılmıştır?', ['— Merhaba, adın ne?', 'Mer-haba, adın ne?', 'Merhaba — adın ne —', 'Merhaba, adın ne? —'], ['Doğru: konuşma satır başında uzun çizgiyle başlar.', 'Bu kısa çizgidir ve heceyi ayırır.', 'Çizgi konuşmanın başında olmalı.', 'Çizgi sonda kullanılmaz.']))
] };
KONU_DERS.unlem = { a: 'Ünlem işareti', ik: '❗', kartlar: [
  dKart('Duyguların işareti', ['sasir', 'Vay! Ünlem işareti sevinci, korkuyu, şaşkınlığı haykırır!'],
    `<div class="kural">1. Sevinç, korku, şaşkınlık, acıma gibi <b>duygu bildiren</b> cümlelerin sonuna: Ne güzel bir gün<i class="k">!</i> · Eyvah, geç kaldım<i class="k">!</i></div>
     <div class="kural">2. <b>Seslenme ve hitap</b> sözlerinden sonra: Ey Türk gençliği<i class="k">!</i> · Hey<i class="k">!</i> Bekle beni.</div>
     <div class="kural">3. <b>Uyarı</b> sözlerinden sonra: Dikkat<i class="k">!</i> · Sakın<i class="k">!</i> · Dur<i class="k">!</i></div>
     <div class="dikkat">Hitap kendisinden sonra gelen cümleye bağlıysa virgül konur: “Ayşe, buraya gel.”</div>`,
    dBS('unlem', 'Uygun noktalama işaretini seç.', 'Yaşasın, yarışı bitirdik[[!|?|,]] Dikkat[[!|?|.]] Pist kaygan. Yarış kaçta başlayacak[[?|!|.]] Koşucular yerlerine geçti[[.|?|!]]', 'Duygu ve uyarı cümlelerinde ünlem, soru cümlesinde soru işareti, bildirme cümlesinde nokta kullanılır.'))
] };
KONU_DERS.duyguifade = { a: 'Duygu ifade eden sözler', ik: '😮', kartlar: [
  dKart('Bir sözcük, bir duygu', ['dusun', '“Keşke” dediğinde içinde ne var? Pişmanlık mı, istek mi?'],
    `<table class="tbl5"><tr><th>Söz</th><th>Duygu</th><th>Örnek</th></tr>
      <tr><td>keşke</td><td>istek / pişmanlık</td><td>Keşke daha çok çalışsaydım.</td></tr>
      <tr><td>oh be, ne güzel, iyi ki</td><td>memnuniyet</td><td>İyi ki bu yarışa katıldım!</td></tr>
      <tr><td>aaa, vay, hayret</td><td>şaşırma</td><td>Vay, ne hızlı koşuyor!</td></tr>
      <tr><td>acaba, sahi mi</td><td>şüphe, merak</td><td>Acaba kazanabilir miyim?</td></tr>
      <tr><td>ne yazık ki, maalesef</td><td>üzüntü</td><td>Ne yazık ki ikinci olduk.</td></tr>
      <tr><td>hıh, altı üstü</td><td>küçümseme</td><td>Altı üstü bir yarış!</td></tr></table>`,
    dSN('duyguifade', 'Altı çizili söz hangi duyguyu bildiriyor?', ['Pişmanlık', 'Memnuniyet', 'Şaşırma', 'Üzüntü'], [['<i class="alt">Keşke</i> ona kızmasaydım.', 0], ['<i class="alt">İyi ki</i> seninle tanıştım.', 1], ['<i class="alt">Vay</i>, birinci olmuşsun!', 2], ['<i class="alt">Ne yazık ki</i> yarış ertelendi.', 3], ['<i class="alt">Oh be</i>, sonunda bitti.', 1]]))
] };

/* ----------------------------- METİNLER ----------------------------- */
DERS.t3m1 = { ik: '💗', kart: ['isimtur', 'dgy'],
  giris: '“Duygularımız” bilgilendirici bir metin. Duyguları tanıyacak, duygu adlarının soyut isimler olduğunu öğrenecek ve yazarın düşüncesini nasıl geliştirdiğini bulacağız.',
  strateji: [
    dSK('📑', 'Strateji: Metnin bölümlerini bul', 'Giriş, gelişme, sonuç', `<div class="kural">Bilgilendirici metinlerde: <b>Giriş</b> konuyu tanıtır. <b>Gelişme</b> bilgileri tanım ve örneklerle açıklar. <b>Sonuç</b> düşünceyi toparlar.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“İlk paragraf ‘Duygu nedir?’ sorusuyla başlıyor; burası giriş. Ortadaki paragraflarda sevinç, korku, öfke tek tek anlatılıyor; burası gelişme. Son paragraf ‘Kısacası…’ diye başlıyor; burası sonuç.”</div>`, ['dusun', 'Bölümleri bulmak metni bir harita gibi okumamı sağlar.']),
    dHR('dgy', 'kavram', '💗 Duygular', 'Duygu ile onu anlatan örnek durumu eşleştirerek kavram haritasını tamamla.', ['Sevinç=Doğum günü sürprizi', 'Korku=Karanlıkta bir ses', 'Öfke=Haksızlığa uğramak', 'Üzüntü=Bir dosttan ayrılmak'], ['Kar yağması', 'Ders çalışmak']),
    dES('metin', 'Bilgilendirici metnin bölümünü görevle eşleştir.', [['Giriş', 'Konuyu tanıtır.'], ['Gelişme', 'Bilgileri örneklerle açıklar.'], ['Sonuç', 'Düşünceyi toparlar.']])
  ],
  alistirma: [
    dKN('dgy', bCUM('Duygularımız', ['Duygu, yaşadığımız olaylar karşısında içimizde oluşan histir.', 'Örneğin bir arkadaşımız bize sarıldığında sevinç duyarız.', 'Korku bizi tehlikelere karşı uyarır; oysa öfke çoğu zaman düşünmemizi zorlaştırır.', 'Kısacası her duygu bize kendimizle ilgili bir şey anlatır.']), 'Hangi cümlede <b>karşılaştırma</b> yapılmıştır? Yolu seç, sonra cümleye dokun.', ['Karşılaştırma', 'Tanımlama', 'Örnekleme', 'Tanık gösterme'], 2, 'Korku ile öfke, “oysa” ile karşılaştırılmıştır.'),
    dIS('isimtur', 'Paragraftaki <b>soyut isimlere</b> dokun.', 'Sınavdan önce içimi bir {heyecan} kapladı. Annem elimi tuttu ve bana {cesaret} verdi. Sınavdan çıkınca derin bir {mutluluk} duydum.', 'heyecan, cesaret, mutluluk duyularla algılanamaz; soyut isimdir. sınav, el, anne somuttur.'),
    dSN('isimtur', 'İsim özel mi, cins mi?', ['Özel', 'Cins'], [['Defne', 0], ['arkadaş', 1], ['Çekmeköy', 0], ['şehir', 1], ['Pamuk (kedi)', 0], ['kedi', 1]]),
    dMC('gorsel', 'Pasta grafiğine göre hangisi <b>doğrudur</b>?', ['Öğrencilerin yarısı en çok sevinç duymaktadır.', 'Korku en çok hissedilen duygudur.', 'Hiç kimse öfke hissetmemektedir.', 'Üzüntü sevinçten fazladır.'], ['Sevinç %50 ile en büyük dilimdir.', 'Korku %15.', 'Öfke %10.', 'Üzüntü %25, sevinç %50.'], '', bPS('Sınıfımızda bu hafta en çok hissedilen duygu (örnek veri)', [['Sevinç', 50], ['Üzüntü', 25], ['Korku', 15], ['Öfke', 10]])),
    dDY('anafikir', 'Metinle ilgili ifadeleri değerlendir.', [['Duygularımızı tanımak, kendimizi anlamamıza yardım eder.', true], ['Olumsuz duygular hiç hissedilmemelidir.', false, 'Her duygu doğaldır; önemli olan onu tanımak ve yönetmektir.'], ['Duygu adları soyut isimlerdir.', true]]),
    dAC('dgy', '“Sevinç” duygusunu bir cümleyle tanımla, sonra bir örnekle açıkla.', [[2, 'Tanımlama', ['duygu', 'his', 'denir', 'demektir'], 1], [2, 'Örnekleme', ['ornegin', 'mesela', 'ornek'], 1], [1, 'Sevinçle ilgili bir durum', ['mutlu', 'sevin', 'gul', 'kazan', 'hediye', 'dogum'], 1]], 'Sevinç, hoşumuza giden bir olay karşısında duyduğumuz mutluluk duygusudur. Örneğin uzun zamandır görmediğimiz bir arkadaşımız kapıyı çaldığında sevinçten yerimizde duramayız.')
  ],
  yazma: { baslik: 'Bilgilendirici paragraf: Bir duyguyu tanıtıyorum', baslikIste: true, gorev: '<p>Bir duyguyu (sevinç, korku, özlem, merak, heyecan…) tanıtan bilgilendirici bir <b>paragraf</b> yaz. İlk satıra başlık koy. Duyguyu <b>tanımla</b>, bir <b>örnekle</b> açıkla ve bu duyguyla nasıl başa çıkılabileceğini söyle.</p>',
    plan: { okur: [['Sınıf arkadaşlarım', 'Açık ve anlaşılır'], ['Okul rehberlik panosu', 'Bilgi veren']], fikir: ['Duygunun adı', 'Tanımı', 'Ne zaman hissederiz? (örnek)', 'Bedenimizde ne olur?', 'Nasıl başa çıkarız?', 'Toparlayan cümle'], en: 4, not: 'Bilgilendirici yazıda kendi duygunu değil, bilgiyi ön plana çıkar. Tanımla başla, örnekle aç, sonuçla toparla.' },
    taslak: { min: 45, cumle: 5, kelAd: 'Düşünceyi geliştirme ifadeleri', kelimeler: ['örneğin', 'mesela', 'denir', 'demektir', 'oysa', 'kısacası'], kelEn: 2, baslatici: ['… bir duygudur.', 'Örneğin', 'Bu duyguyu hissettiğimizde', 'Bununla başa çıkmak için', 'Kısacası'] },
    ozk: ['Başlık yazdım.', 'Duyguyu tanımladım.', 'Bir örnek verdim.', 'Başa çıkma yolunu yazdım.', 'Toparlayan bir cümleyle bitirdim.'], dilAd: 'Dil: tanımlama ve örnekleme',
    model: 'Merak\nMerak, bir şeyi öğrenmek ya da bilmek için duyduğumuz güçlü istektir. Örneğin kapalı bir kutu gördüğümüzde içinde ne olduğunu hemen öğrenmek isteriz. Merak ettiğimizde soru sorar, araştırır ve dikkatle dinleriz. Bu duyguyu doğru kullanmak için kitaplara, büyüklerimize ve güvenilir kaynaklara başvurabiliriz. Kısacası merak, öğrenmenin ilk adımıdır.' }
};

DERS.t3m2 = { ik: '🧵', kart: ['buyukharf2', 'deyim'],
  giris: '“Her Yüreğe Nakış Gerek” bir yüreğe dokunmanın, bir gönlü güzel sözle işlemenin değerini anlatıyor. Deyimlerle duyguları anlatacak, yer ve millet adlarının yazımını öğreneceğiz.',
  strateji: [
    dSK('🧵', 'Strateji: Başlığı yorumla', 'Mecaz başlıklar', `<div class="kural">Bazı başlıklar mecaz anlamlıdır. Sor: 1. Kelimenin gerçek anlamı ne? 2. Burada başka bir anlam taşıyor olabilir mi?</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Nakış, kumaşa iğneyle işlenen süstür. Ama yürek kumaş değil ki! Galiba yazar, sevgiyle ve güzel sözle bir gönlü süslemekten söz ediyor.”</div>`, ['dusun', 'Başlıktaki mecazı çözen, metnin kapısını aralar.']),
    dTH('tahmin', bAF(R5.t3, '🧵', 'Hikâye', 'Her Yüreğe Nakış Gerek', 'Bir iğne, bir iplik ve bir gülümseme'), 'Sence başlıktaki “yüreğe nakış işlemek” ne anlama geliyor olabilir?', ['Birinin gönlünü sevgiyle, güzel sözle mutlu etmek', 'Kumaşa resim çizmek', 'Kalp ameliyatı yapmak', 'İplik satmak'], '“Yürek” duyguları, “nakış” güzelliği ve emeği çağrıştırır.'),
    dMC('deyim', '“Gönlünü almak” deyimi hangi anlamdadır?', ['Kırılan birini sevindirip barışmak', 'Birinden bir şey ödünç almak', 'Birini dinlememek', 'Birini çok kızdırmak'], ['Doğru.', 'Deyim mecaz anlamlıdır.', 'İlgisi yok.', 'Tam tersi.'])
  ],
  alistirma: [
    dKN('cikarim', bCUM('Nakışlı Mendil', ['Ninem bana bir mendil verdi; köşesine küçük bir gül işlemişti.', 'Bir gün sınıfta Ece ağlıyordu; kimse ona yaklaşmıyordu.', 'Mendili ona uzattım ve “Bunu ninem işledi, sana iyi gelsin.” dedim.', 'Ece gözyaşlarını sildi ve ilk kez gülümsedi.']), 'Anlatıcının davranışı Ece’ye nasıl bir etki yapmıştır? Seç ve etkiyi gösteren cümleye dokun.', ['Ece’nin üzüntüsünü hafifletmiştir.', 'Ece’yi daha çok üzmüştür.', 'Ece’yi kızdırmıştır.', 'Ece’nin hiç dikkatini çekmemiştir.'], 3, 'Ece’nin gülümsemesi, iyiliğin onun yüreğine dokunduğunu gösterir.'),
    dES('deyim', 'Deyimi anlamıyla eşleştir.', [['kalbini kırmak', 'birini üzmek'], ['gönlünü almak', 'üzdüğü birini sevindirmek'], ['içi ısınmak', 'birini sevmeye başlamak'], ['gözleri parlamak', 'çok sevinmek']]),
    dSN('deyim', 'Söz deyim mi, atasözü mü, kalıp söz mü?', ['Deyim', 'Atasözü', 'Kalıp söz'], [['Tatlı dil yılanı deliğinden çıkarır.', 1], ['kalbi kırılmak', 0], ['Eline sağlık!', 2], ['Gönül ne kahve ister ne kahvehane, gönül sohbet ister kahve bahane.', 1], ['Geçmiş olsun.', 2], ['gözü dolmak', 0]]),
    dIS('buyukharf2', '<b>Yanlışlıkla küçük</b> yazılmış özel adlara dokun.', 'Ninem {karadeniz} kıyısındaki bir köyde doğmuş. Şimdi bizimle {istanbul}’da, {çekmeköy}’de yaşıyor. Mendillerine hep {türk} motifleri işler.', 'Deniz, il, ilçe ve millet adları büyük harfle başlar: Karadeniz, İstanbul, Çekmeköy, Türk.'),
    dBS('buyukharf2', 'Doğru yazımı seç.', 'Dedem [[Ağrı Dağı|ağrı dağı|Ağrı dağı]] eteklerinde çobanlık yapmış. Yazları [[Van Gölü|van gölü|Van gölü]] kenarında dinlenirmiş. Bana [[Türkçe|türkçe|TÜRKÇE]] masallar anlatırdı.', 'Coğrafi adların tamamı ve dil adları büyük harfle başlar.'),
    dAC('deyim', 'Birinin kalbini kırdığın bir durumu düşün. Gönlünü nasıl alabileceğini iki cümleyle yaz. En az bir deyim kullan.', [[2, 'Deyim kullanma', ['kalbini kir', 'gonlunu al', 'gonlunu kir', 'ici isin', 'gozu dol', 'yuregi', 'gozleri parla'], 1], [2, 'Bir çözüm yazma', ['ozur', 'sarild', 'hediye', 'konus', 'yardim', 'gulumse'], 1], [1, 'Duygu ifade etme', ['uzgun', 'pisman', 'mutlu', 'sevin'], 1]], 'Bir gün oyunda arkadaşımın kalbini kırdım. Ondan özür diledim ve ona bir resim çizerek gönlünü aldım; ikimiz de çok mutlu olduk.')
  ],
  yazma: { baslik: 'Duyguları anlatan hikâye', baslikIste: true, gorev: '<p>Küçük bir iyiliğin birinin yüreğine dokunduğu kısa bir <b>hikâye</b> yaz. İlk satıra başlık koy. Kahramanının duygularını anlatırken en az bir <b>deyim</b> kullan. Hikâyenin geçtiği yerin adını <b>büyük harfle</b> doğru yaz.</p>',
    plan: { okur: [['Okul dergisi', 'Duygulu ve özenli'], ['Kardeşim', 'Sade ve sıcak']], fikir: ['Kahraman kim?', 'Nerede geçiyor? (yer adı)', 'Kim üzgün?', 'Hangi iyilik yapılıyor?', 'Duygular nasıl değişiyor?', 'Hikâyenin mesajı'], en: 4, not: 'Duyguları doğrudan söylemek yerine davranışlarla göster: “Gözleri doldu.” demek “Üzüldü.” demekten daha etkilidir.' },
    taslak: { min: 50, cumle: 6, kelAd: 'Duygu deyimleri', kelimeler: ['gözü dolmak', 'gözleri doldu', 'kalbi kırıldı', 'gönlünü aldı', 'içi ısındı', 'gözleri parladı', 'etekleri zil çaldı', 'yüreği ağzına geldi'], kelEn: 1, baslatici: ['Bir sabah', 'O gün', 'Birden', 'Bunun üzerine', 'O günden sonra'] },
    ozk: ['Başlık yazdım.', 'Yer adını büyük harfle yazdım.', 'Kahramanın duygularını davranışlarla gösterdim.', 'Deyim kullandım.', 'Hikâyem bir mesajla bitti.'], dilAd: 'Dil: deyimler ve büyük harfler',
    model: 'Sıcak Bir Atkı\nBir kış sabahı Erzurum’da kar lapa lapa yağıyordu. Okul yolunda küçük Arda’nın titrediğini gördüm. Atkısı yoktu ve gözleri dolmuştu. Hemen kendi atkımı çıkarıp boynuna doladım. Arda’nın gözleri parladı, yüzüne bir gülümseme yayıldı. O gün içim ısındı. O günden sonra anladım ki küçük bir iyilik, bir yüreğe en güzel nakışı işler.' }
};

DERS.t3m3 = { ik: '🌾', kart: ['amac', 'uzuncizgi'],
  giris: '“Korkuluk” tarlada tek başına duran bir korkuluğun duygularını düşündürüyor. Amaç bildiren yapıları ve konuşmaları gösteren uzun çizgiyi öğreneceğiz.',
  strateji: [
    dSK('🎭', 'Strateji: Kahramanın yerine geç', 'Empati kur', `<div class="kural">Okurken kahramanın yerine geç ve sor: “Ben olsam ne hissederdim? Neden böyle davrandı?”</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Korkuluk her gün tarlada tek başına duruyor. Kuşlar ondan kaçıyor. Ben onun yerinde olsam kendimi yalnız hissederdim. Galiba korkuluk da bir arkadaş istiyor.”</div>`, ['dusun', 'Kahramanı anlamak hikâyeyi anlamaktır.']),
    dHR('unsur', 'hikaye', '', 'Hikâye haritasını tamamla.', ['Kişi|👤=Korkuluk ve bir serçe', 'Yer|📍=Buğday tarlası', 'Sorun|⚡=Korkuluk yalnızdır', 'Duygu|💗=Yalnızlık ve hüzün', 'Çözüm|✅=Serçeyle dost olur'], ['Bir şehir parkı', 'Öfke']),
    dMC('cikarim', 'Bir korkuluğun yalnız hissetmesinin sebebi ne olabilir?', ['Görevi gereği herkesi kendinden uzaklaştırması', 'Çok kalabalık bir yerde durması', 'Kuşlarla her gün oynaması', 'Tarlanın çok küçük olması'], ['Doğru: korkuluk kuşları korkutmak için yapılır; bu yüzden kimse ona yaklaşmaz.', 'Tarla ıssızdır.', 'Kuşlar ondan kaçar.', 'Tarlanın büyüklüğüyle ilgisi yok.'])
  ],
  alistirma: [
    dIS('amac', 'Amaç bildiren yapılara dokun.', 'Çiftçi, kuşları {korkutmak} için bir korkuluk yaptı. Korkuluk, ekinler zarar {görmesin} diye gece gündüz bekledi. Bir serçe onunla {konuşmak} amacıyla omzuna kondu.', 'korkutmak için, görmesin diye, konuşmak amacıyla “ne için?” sorusuna cevap verir.'),
    dSN('amac', 'Altı çizili ifade amaç mı, sebep mi?', ['Amaç', 'Sebep'], [['Kuşlar <i class="alt">korktuğu için</i> kaçtı.', 1], ['Serçe <i class="alt">ısınmak için</i> korkuluğun cebine girdi.', 0], ['Korkuluk <i class="alt">yalnız olduğu için</i> üzülüyordu.', 1], ['Çiftçi tarlayı <i class="alt">korumak amacıyla</i> geldi.', 0]]),
    dBS('uzuncizgi', 'Konuşmayı başlatan doğru işareti seç.', '[[—|-|:]] Neden bu kadar üzgünsün? diye sordu serçe.<br>[[—|-|,]] Herkes benden korkuyor, dedi korkuluk.<br>[[—|-|.]] Ben korkmuyorum, dedi serçe.', 'Karşılıklı konuşmalar satır başında uzun çizgiyle gösterilir.'),
    dKN('cikarim', bCUM('Tarladaki Dost', ['Korkuluk her akşam güneşin batışını tek başına izlerdi.', 'Bir gün kanadı yaralı bir serçe yanına düştü.', 'Korkuluk, saman kolunu yavaşça uzatıp serçeyi rüzgârdan korudu.', 'O geceden sonra tarlada iki dost vardı.']), 'Korkuluğun duygusunun değiştiğini gösteren cümle hangisidir? Duyguyu seç, sonra cümleye dokun.', ['Yalnızlıktan dostluğa geçmiştir.', 'Sevinçten korkuya geçmiştir.', 'Öfkeden üzüntüye geçmiştir.', 'Duygusu hiç değişmemiştir.'], 3, '“O geceden sonra tarlada iki dost vardı.” cümlesi yalnızlığın bittiğini gösterir.'),
    dDY('uzuncizgi', 'İfadeleri değerlendir.', [['Uzun çizgi, konuşmaları göstermek için satır başında kullanılır.', true], ['Kısa çizgi ile uzun çizgi aynı işi yapar.', false, 'Kısa çizgi heceleri ayırır; uzun çizgi konuşmayı gösterir.'], ['Her yeni konuşma yeni satırda başlar.', true]]),
    dAC('amac', 'Korkuluğun bir günü nasıl geçirdiğini iki cümleyle anlat. Her cümlede bir amaç bildiren yapı kullan.', [[3, 'Amaç yapısı kullanma', ['~(mak|mek) için', ' diye ', 'amacıyla', 'üzere'], 2], [2, 'Korkulukla ilgili olma', ['korkuluk', 'tarla', 'kus', 'serce', 'ekin'], 1]], 'Korkuluk sabah erkenden kuşları korkutmak için kollarını açtı. Akşam olunca serçe arkadaşı üşümesin diye onu cebinde sakladı.')
  ],
  yazma: { baslik: 'Diyalog yazıyorum: Korkuluk ve serçe', baslikIste: true, gorev: '<p>Korkuluk ile bir serçenin karşılaştığı anı anlatan kısa bir <b>diyalog</b> yaz. İlk satıra başlık koy. Her konuşmayı yeni satırda <b>uzun çizgiyle (—)</b> başlat. Konuşmalarda en az bir <b>amaç bildiren yapı</b> kullan.</p>',
    plan: { okur: [['Sınıf tiyatrosu', 'Canlandırılabilir'], ['Kardeşim', 'Eğlenceli']], fikir: ['Serçe neden geldi?', 'Korkuluk ne hissediyor?', 'Serçenin sorusu', 'Korkuluğun cevabı', 'Dostluk teklifi', 'Mutlu son'], en: 3, not: 'Diyalogda her kişi kendi sırasıyla konuşur. Kimin konuştuğunu “dedi serçe” gibi açıklamalarla belirtebilirsin.' },
    taslak: { min: 45, cumle: 5, kelAd: 'Amaç bildiren yapılar', kelimeler: ['için', 'diye', 'amacıyla', 'üzere'], kelEn: 1, baslatici: ['— Merhaba', '— Neden', '— Çünkü', '— O hâlde', '— Teşekkür ederim'], kontrol: [['En az üç konuşmayı uzun çizgiyle başlattın', '(^|\\n)\\s*—', 3]] },
    ozk: ['Başlık yazdım.', 'Her konuşmayı yeni satırda başlattım.', 'Uzun çizgiyi doğru kullandım.', 'Amaç bildiren bir yapı kullandım.', 'Diyaloğu mutlu bir sonla bitirdim.'], dilAd: 'Dil: uzun çizgi ve amaç yapıları',
    model: 'İki Yeni Dost\n— Merhaba korkuluk, neden hep tek başına duruyorsun?\n— Kuşları korkutmak için buraya konuldum.\n— Ama ben senden hiç korkmuyorum.\n— Gerçekten mi? Öyleyse sohbet etmek için arada bir yanıma gelir misin?\n— Elbette gelirim! Hatta seni yalnız bırakmamak için yuvamı şu ağaca yapacağım.' }
};

DERS.t3m4 = { ik: '🏃', kart: ['unlem', 'duyguifade'],
  giris: '“Altı Üstü Bir Yarış” bir dinleme metni. Kazanmanın ve kaybetmenin uyandırdığı duyguları konuşacak, ünlem işaretini ve duygu bildiren sözleri öğreneceğiz.',
  strateji: [
    dSK('👂', 'Strateji: Dinlerken duyguları yakala', 'Ses tonu da konuşur', `<div class="kural">Dinlerken yalnızca kelimelere değil, <b>ses tonuna</b> da dikkat et. Konuşan heyecanlı mı, üzgün mü, kızgın mı?</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Koşucu ‘Altı üstü bir yarış!’ derken sesi titriyordu. Kelimeler ‘önemsiz’ diyor ama ses tonu çok üzgün olduğunu gösteriyor. Belki de yarış onun için çok önemliydi.”</div>`, ['dusun', 'Bazen insanlar duygularını sözlerinin arkasına saklar.']),
    dTH('tahmin', bAF(R5.t3, '🏃', 'Dinleme metni', 'Altı Üstü Bir Yarış', 'Bir pist, bir bitiş çizgisi ve bir söz'), '“Altı üstü” sözü küçümseme bildirir. Sence kahraman bu sözü neden söylemiş olabilir?', ['Yarışı kaybettiği için üzüntüsünü gizlemek istemiştir.', 'Yarışı hiç sevmediği için katılmamıştır.', 'Yarışın kurallarını bilmiyordur.', 'Yarışı kolayca kazandığı için sevinmiştir.'], 'Kaybettiğimizde bazen “önemli değil” diyerek üzüntümüzü saklarız.'),
    dSR('ozet', 'Bir yarış hikâyesinin olaylarını sıraya diz.', ['Yarış için günlerce çalışılır.', 'Yarış günü heyecanla başlangıç çizgisine gelinir.', 'Son metrelerde rakip öne geçer.', 'Kahraman kaybettiği hâlde gurur duymayı öğrenir.'])
  ],
  alistirma: [
    dBS('unlem', 'Uygun noktalama işaretini seç.', 'Eyvah, ayakkabımın bağı çözüldü[[!|?|.]] Hadi Ozan, koş[[!|?|,]] Yarışı kim kazandı[[?|!|.]] Birinci gelen Selin oldu[[.|?|!]]', 'Korku ve seslenme cümlelerinde ünlem, soruda soru işareti, bildirmede nokta.'),
    dSN('duyguifade', 'Cümledeki duyguyu seç.', ['Pişmanlık', 'Şaşırma', 'Memnuniyet', 'Küçümseme'], [['Keşke başlangıçta bu kadar acele etmeseydim.', 0], ['Vay be, rekor kırılmış!', 1], ['İyi ki arkadaşlarım beni destekledi.', 2], ['Hıh, altı üstü bir yarış!', 3]]),
    dIS('unlem', '<b>Ünlem işareti</b> konması gereken cümlelerin son kelimesine dokun.', 'Yaşasın, {kazandık} Koşucular piste çıktı. Dikkat, yer {kaygan} Yarış saat onda başladı.', '“Yaşasın, kazandık!” sevinç, “Dikkat, yer kaygan!” uyarı bildirir. Diğerleri bildirme cümlesidir.'),
    dKN('cikarim', bCUM('Bitiş Çizgisi', ['Ozan son metrelerde Selin’in öne geçtiğini gördü.', 'Bitiş çizgisini ikinci geçti ve başını önüne eğdi.', '“Altı üstü bir yarış!” dedi ama gözleri dolmuştu.', 'Öğretmeni omzuna dokundu: “Bugün dünkünden çok daha hızlıydın.”']), 'Ozan’ın gerçek duygusunu ele veren cümle hangisidir? Duyguyu seç, sonra cümleye dokun.', ['Üzüntü', 'Sevinç', 'Öfke', 'Şaşkınlık'], 2, 'Sözleri önemsemiyormuş gibi ama gözlerinin dolması üzüldüğünü gösteriyor.'),
    dDY('duyguifade', 'İfadeleri değerlendir.', [['“Keşke” sözü istek ya da pişmanlık bildirebilir.', true], ['“Ne yazık ki” sözü memnuniyet bildirir.', false, '“Ne yazık ki” üzüntü bildirir.'], ['“Acaba” sözü merak ve şüphe bildirir.', true]]),
    dAC('duyguifade', 'Bir yarışmada ya da oyunda kaybettiğin bir anı düşün. O andaki duygunu ve sonradan ne öğrendiğini iki cümleyle yaz. Bir duygu sözü ve bir ünlem işareti kullan.', [[2, 'Duygu sözü', ['keske', 'ne yazik ki', 'maalesef', 'iyi ki', 'vay', 'acaba', 'oh be'], 1], [2, 'Ünlem işareti', ['^!'], 1], [1, 'Bir ders çıkarma', ['ogrendim', 'anladim', 'bir dahaki', 'calis', 'deneyecegim'], 1]], 'Ne yazık ki satranç turnuvasında ilk turda elendim! Ama bu yenilgiden sabırlı olmayı öğrendim ve bir dahaki sefere daha çok çalışacağım.')
  ],
  yazma: { baslik: 'Duygu günlüğü', baslikIste: true, gorev: '<p>Seni çok heyecanlandıran ya da üzen bir yarışma, maç veya gösteri gününü anlatan bir <b>günlük</b> yaz. İlk satıra tarihi başlık olarak yaz (örneğin 27 Kasım 2026). Duygularını anlatırken en az iki <b>duygu sözü</b> ve bir <b>ünlem işareti</b> kullan.</p>',
    plan: { okur: [['Yalnızca kendim', 'Samimi ve içten'], ['İleride okuyacak olan ben', 'Hatırlatıcı']], fikir: ['O gün ne oldu?', 'Öncesinde ne hissettim?', 'O an ne hissettim?', 'Sonrasında ne hissettim?', 'Kim yanımdaydı?', 'Bu günden ne öğrendim?'], en: 4, not: 'Günlükte kendinle konuşursun. Duygularını açıkça yaz; “keşke, iyi ki, ne yazık ki” gibi sözler duygularını iyi anlatır.' },
    taslak: { min: 45, cumle: 5, kelAd: 'Duygu sözleri', kelimeler: ['keşke', 'iyi ki', 'ne yazık ki', 'maalesef', 'vay', 'acaba', 'oh be', 'neyse ki'], kelEn: 2, baslatici: ['Bugün', 'Sabah uyandığımda', 'O an', 'Ne yazık ki', 'İyi ki'], kontrol: [['Ünlem işareti kullandın', '!', 1]] },
    ozk: ['Tarihi başlık olarak yazdım.', 'Olayı anlattım.', 'Duygularımı duygu sözleriyle anlattım.', 'Ünlem işaretini yerinde kullandım.', 'Bu günden ne öğrendiğimi yazdım.'], dilAd: 'Dil: duygu sözleri ve ünlem',
    model: '27 Kasım 2026\nBugün okulumuzda koşu yarışması vardı. Sabah uyandığımda içim içime sığmıyordu. Başlangıç düdüğü çalınca bütün gücümle koştum. Ne yazık ki son metrelerde ayağım takıldı ve üçüncü oldum. Keşke ayakkabımın bağını iyi bağlasaydım! Yine de iyi ki arkadaşlarım beni alkışladı. Bu yarıştan, her denemede biraz daha güçlendiğimi öğrendim.' }
};

/* ----------------------------- TEST SORULARI ----------------------------- */
MET5(TEMA53, 't3m1', 'Duygularımız', '1. kitap, s. 122–133', ['isimtur', 'dgy', 'metin'], [
  M('isimtur', 'Hangisi soyut bir isimdir?', ['özlem', 'mendil', 'gözyaşı', 'kalem']),
  M('isimtur', 'Hangisi topluluk ismidir?', ['ordu', 'askerler', 'asker', 'silah']),
  M('isimtur', 'Hangisi özel isimdir?', ['Defne', 'kız', 'çiçek', 'ağaç']),
  T('isimtur', '“Sevinç” kelimesi duyularla algılanamadığı için soyut isimdir.', true),
  T('isimtur', '“Kuşlar” kelimesi topluluk ismidir.', false, '“Kuşlar” çoğul eki almış bir isimdir; topluluk ismi “sürü” gibi çoğul eki almadan topluluğu anlatır.'),
  M('dgy', '“Örneğin sınavdan önce ellerimiz terler.” cümlesinde hangi düşünceyi geliştirme yolu kullanılmıştır?', ['Örnekleme', 'Tanımlama', 'Karşılaştırma', 'Tanık gösterme']),
  M('dgy', 'Hangi cümlede tanımlama yapılmıştır?', ['Özlem, uzaktaki birini görme isteğidir.', 'Dün dedemi çok özledim.', 'Özlem sevgiden daha uzun sürer.', 'Mesela tatilde arkadaşlarımızı özleriz.']),
  M('metin', 'Bilgilendirici bir metinde konunun tanıtıldığı bölüm hangisidir?', ['Giriş', 'Gelişme', 'Sonuç', 'Düğüm']),
  Y('isimtur', '“Öğrenci” isminin topluluk ismi karşılığını yazınız.', ['sınıf', 'okul'], ''),
  A('dgy', '“Öfke” duygusunu bir cümleyle tanımla ve bir örnekle açıkla.', [[4, 'Tanımlama', ['duygu', 'kizginlik', 'his', 'denir', 'demektir'], 1], [3, 'Örnekleme', ['ornegin', 'mesela'], 1], [3, 'Öfkeyle ilgili durum', ['haksiz', 'kiz', 'bagir', 'kirdi', 'aldi', 'bozdu'], 1]], 'Öfke, hoşumuza gitmeyen bir durum karşısında duyduğumuz kızgınlıktır. Örneğin biri oyunumuzu bozduğunda öfkelenebiliriz.')
], [['DUYGU', 'İçimizde oluşan his'], ['SEVİNÇ', 'Mutluluk duygusu'], ['KORKU', 'Tehlike karşısında duyulan his'], ['ÖFKE', 'Kızgınlık'], ['ÖZLEM', 'Uzaktakini görme isteği'], ['MERAK', 'Öğrenme isteği']]);

MET5(TEMA53, 't3m2', 'Her Yüreğe Nakış Gerek', '1. kitap, s. 134–142', ['buyukharf2', 'deyim', 'cikarim'], [
  M('buyukharf2', 'Hangisinin yazımı doğrudur?', ['Van Gölü', 'van gölü', 'Van gölü', 'van Gölü']),
  M('buyukharf2', 'Hangi cümlede büyük harfle ilgili bir yanlış vardır?', ['Dedem karadeniz’de balıkçılık yaptı.', 'Türkçe çok zengin bir dildir.', 'Ağrı Dağı çok yüksektir.', 'Kedimizin adı Pamuk.'], 'Karadeniz büyük harfle başlar.'),
  T('buyukharf2', 'Dil adları büyük harfle başlar: Türkçe, Almanca.', true),
  Y('buyukharf2', 'Yazım yanlışlarını düzelterek yazınız: “Ninem erzurum’un oltu ilçesinde doğmuş.”', ['Ninem Erzurum’un Oltu ilçesinde doğmuş.', "Ninem Erzurum'un Oltu ilçesinde doğmuş."], ''),
  M('deyim', '“Gözleri parlamak” deyimi hangi duyguyu anlatır?', ['Sevinç', 'Korku', 'Öfke', 'Yorgunluk']),
  M('deyim', 'Hangisi bir atasözüdür?', ['Tatlı dil yılanı deliğinden çıkarır.', 'kalbini kırmak', 'Geçmiş olsun.', 'gözü dolmak']),
  M('deyim', 'Hangisi kalıp sözdür?', ['Kolay gelsin!', 'Damlaya damlaya göl olur.', 'yüreği ağzına gelmek', 'gönlünü almak']),
  T('deyim', 'Deyimler genellikle mecaz anlamlıdır.', true),
  M('cikarim', '“Her yüreğe nakış gerek” sözüyle ne anlatılmak istenmiş olabilir?', ['Her insanın sevgiye ve güzel söze ihtiyacı vardır.', 'Herkes nakış işlemeyi öğrenmelidir.', 'Kumaşlar süslenmelidir.', 'Nakış çok pahalıdır.']),
  A('deyim', 'Bir arkadaşının gönlünü aldığın bir durumu iki cümleyle anlat. En az bir deyim kullan.', [[4, 'Deyim kullanma', ['gonlunu al', 'kalbini kir', 'ici isin', 'gozleri parla', 'gozu dol', 'yuzu gul'], 1], [3, 'Olayı anlatma', ['arkadas', 'ozur', 'hediye', 'yardim', 'barist'], 1], [3, 'İki cümle', ['^\\.[\\s\\S]*\\.'], 1]], 'Teneffüste arkadaşımın kalbini kırmıştım. Ona en sevdiği kitabı ödünç vererek gönlünü aldım.')
], [['NAKIŞ', 'Kumaşa iğneyle işlenen süs'], ['YÜREK', 'Kalp, gönül'], ['GÖNÜL', 'Duyguların kaynağı'], ['MENDİL', 'Burun, yüz silmeye yarayan bez'], ['İĞNE', 'Dikiş aracı'], ['İYİLİK', 'Başkasına yapılan güzel davranış']]);

MET5(TEMA53, 't3m3', 'Korkuluk', '1. kitap, s. 143–153', ['amac', 'uzuncizgi', 'unsur'], [
  M('amac', 'Hangi cümlede amaç bildiren bir yapı vardır?', ['Kuşları korkutmak için korkuluk yaptı.', 'Hava soğuk olduğu için eve girdik.', 'Korkuluk tarlada duruyordu.', 'Serçe korkuluğa kondu.']),
  M('amac', '“Ekinler zarar görmesin diye çiftçi nöbet tuttu.” cümlesinde “diye” neyi bildirir?', ['Amaç', 'Zaman', 'Yer', 'Soru']),
  T('amac', '“Yağmur yağdığı için ıslandık.” cümlesinde amaç bildirilmiştir.', false, 'Bu cümlede sebep bildirilmiştir.'),
  Y('amac', '“Çiftçi tarlayı korudu.” cümlesine amaç bildiren bir ifade ekleyerek yazınız (örneğin “… için”).', ['Çiftçi ekinleri kurtarmak için tarlayı korudu.', 'Çiftçi ekinler zarar görmesin diye tarlayı korudu.', 'Çiftçi kuşlardan korumak için tarlayı korudu.'], 'Farklı cevaplar da doğru olabilir.'),
  M('uzuncizgi', 'Karşılıklı konuşmaları göstermek için hangi işaret kullanılır?', ['Uzun çizgi (—)', 'Kısa çizgi (-)', 'Noktalı virgül (;)', 'Eğik çizgi (/)']),
  T('uzuncizgi', 'Uzun çizgi konuşmanın sonuna konur.', false, 'Uzun çizgi satır başında, konuşmanın önüne konur.'),
  M('unsur', 'Korkuluk hikâyesinde olayın geçtiği yer büyük olasılıkla neresidir?', ['Bir tarla', 'Bir okul', 'Bir hastane', 'Bir müze']),
  M('cikarim', 'Korkuluğun tarladaki görevi nedir?', ['Kuşları ekinlerden uzak tutmak', 'Tarlayı sulamak', 'Ekin biçmek', 'Tohum ekmek']),
  M('karakter', 'Yaralı bir serçeyi rüzgârdan koruyan korkuluk için hangisi söylenebilir?', ['Şefkatlidir.', 'Bencildir.', 'Korkaktır.', 'Kibirlidir.']),
  A('uzuncizgi', 'Korkuluk ile bir kuş arasında geçen iki satırlık bir konuşma yaz. Uzun çizgiyi doğru kullan.', [[5, 'Uzun çizgi kullanma', ['^—'], 1], [3, 'İki konuşma', ['^—[\\s\\S]*—'], 1], [2, 'Konuyla ilgili olma', ['korkuluk', 'kus', 'serce', 'tarla', 'arkadas', 'korkma'], 1]], '— Benden neden korkuyorsun, küçük kuş?\n— Kollarını açınca çok büyük görünüyorsun.')
], [['KORKULUK', 'Tarlada kuşları korkutan şekil'], ['SERÇE', 'Küçük bir kuş'], ['EKİN', 'Tarlaya ekilen ürün'], ['SAMAN', 'Kurumuş ekin sapı'], ['TARLA', 'Ekin ekilen yer'], ['YALNIZ', 'Tek başına']]);

MET5(TEMA53, 't3m4', 'Altı Üstü Bir Yarış (dinleme metni)', '1. kitap, s. 154–164', ['unlem', 'duyguifade', 'ozet'], [
  M('unlem', 'Hangi cümlenin sonuna ünlem işareti konmalıdır?', ['Eyvah, düştüm', 'Yarış başladı', 'Kim kazandı', 'Pistte beş kişi vardı']),
  M('unlem', 'Hangi cümlede ünlem işareti uyarı bildirmek için kullanılmıştır?', ['Dikkat, yer ıslak!', 'Ne güzel koştun!', 'Yaşasın, kazandık!', 'Ey Türk gençliği!']),
  T('unlem', 'Seslenme ve hitap sözlerinden sonra ünlem işareti kullanılabilir.', true),
  M('duyguifade', '“Keşke yarışa daha erken hazırlansaydım.” cümlesinde hangi duygu vardır?', ['Pişmanlık', 'Memnuniyet', 'Şaşırma', 'Korku']),
  M('duyguifade', 'Hangi söz şaşırma bildirir?', ['Vay', 'Keşke', 'Ne yazık ki', 'İyi ki']),
  M('duyguifade', '“Altı üstü bir yarış!” sözünde hangi anlam vardır?', ['Küçümseme', 'Övgü', 'Soru', 'Teşekkür']),
  T('duyguifade', '“Ne yazık ki” sözü üzüntü bildirir.', true),
  M('ozet', 'Bir metni özetlerken ne yapılmaz?', ['Bütün ayrıntılar tek tek yazılır.', 'Önemli olaylar seçilir.', 'Kendi cümlelerimizle anlatırız.', 'Olaylar sırasıyla verilir.']),
  Y('unlem', 'Noktalama yanlışını düzelterek yazınız: “Yaşasın, yarışı bitirdik.”', ['Yaşasın, yarışı bitirdik!'], 'Sevinç bildiren cümle ünlemle biter.'),
  A('duyguifade', 'Bir yarışmayı kazandığını düşün. Duygunu anlatan iki cümle yaz. Bir duygu sözü ve bir ünlem işareti kullan.', [[4, 'Duygu sözü', ['iyi ki', 'oh be', 'vay', 'yasasin', 'ne guzel', 'nihayet', 'neyse ki'], 1], [3, 'Ünlem işareti', ['^!'], 1], [3, 'Yarışmayla ilgili', ['yaris', 'kazan', 'birinci', 'madalya', 'kupa'], 1]], 'Yaşasın, birinci oldum! İyi ki her gün antrenman yapmışım.')
], [['YARIŞ', 'Kimin önde olacağını gösteren karşılaşma'], ['PİST', 'Koşu yolu'], ['MADALYA', 'Başarı ödülü'], ['RAKİP', 'Yarışılan kişi'], ['ÜNLEM', 'Duygu bildiren işaret'], ['KEŞKE', 'Pişmanlık bildiren söz']]);
/* =====================================================================
   5. SINIF – 4. TEMA: GELENEKLERİMİZ (2. kitap, s. 12–69)
   Program: sayıların yazımı · üç nokta · kesme işareti
   karşılaştırma, benzerlik ve farklılık ifade eden yapılar · özet ifade eden söz varlığı
   ismin yerine kullanılan sözcükler · gereksiz sözcükten kaçınma
   kavramlar: komşuluk, bayram, misafirperverlik (atasözü, deyim, mâni)
   T.O.5.10 karşılaştırma · T.O.5.21 özetleme · T.Y.5.10 yazılı özet
   ===================================================================== */
var TEMA54 = { no: 4, ad: 'Geleneklerimiz' };
Object.assign(KONULAR, {
  kesme: { a: 'Kesme işareti', g: 'Noktalama', kz: 'T.Y.5.16 Kesme işaretini işlevine uygun kullanır.', on: 'Özel adlara gelen ekler (Akşehir’de), adla kullanılan saygı ve unvan sözlerine gelen ekler (Hoca’ya, Ayşe Hanım’ın), sayılara gelen ekler (1923’te), belirli tarih bildiren ay-gün adlarına gelen ekler (29 Ekim’de) ve bir ek ya da harften sonra gelen ekler (-ler’i, b’den) kesmeyle ayrılır.' },
  ucnokta: { a: 'Üç nokta', g: 'Noktalama', kz: 'T.Y.5.16 Üç noktayı işlevine uygun kullanır.', on: 'Anlatımı tamamlanmamış, sözün bir kısmı okura bırakılmış cümlelerin sonuna üç nokta konur: Hoca kazanı geri getirince komşusu…' },
  sayi: { a: 'Sayıların yazımı', g: 'Yazım', kz: 'T.Y.5.16 Sayıların yazımına ilişkin kuralları uygular.', on: 'Sayılar yazıyla da rakamla da yazılabilir; yazıyla yazılan sayılar ayrı yazılır (on beş, yüz yirmi). Sıra sayıları “-ıncı” ile (3. ya da üçüncü), üleştirme sayıları “-er” ile (beşer) yazılır. Saat, para, ölçü ve tarihlerde rakam kullanılır.' },
  ozetifade: { a: 'Özet bildiren ifadeler', g: 'Anlatım', kz: 'DYS.5 Özet ifade eden söz varlığını (kısacası, özetle, yani, sonuç olarak…) kullanır.', on: 'kısacası, özetle, özet olarak, sonuç olarak, yani, açıkçası, uzun lafın kısası: Söylenenleri toparlar, metnin sonunda ana düşünceyi verir.' },
  zamir: { a: 'İsmin yerini tutan sözcükler', g: 'Dil bilgisi', kz: 'DYS.5 İsmin yerine kullanılan söz varlığını anlatımı zenginleştirecek biçimde kullanır.', on: 'Ben, sen, o, biz, siz, onlar; bu, şu, bunlar; kimi, birisi, hepsi gibi sözcükler ismin yerini tutar ve aynı kelimenin tekrar edilmesini önler.' },
  gereksiz: { a: 'Gereksiz sözcük kullanımı', g: 'Anlatım', kz: 'T.Y.5.16 Gereksiz söz öbeklerinden kaçınarak Türkçeyi doğru ve etkili kullanır.', on: 'Aynı anlamı veren sözcükleri bir arada kullanma: “geri iade etmek” yerine “iade etmek”, “en son sonunda” yerine “sonunda”, “sık sık her zaman” yerine “her zaman”.' },
  karsilastirma: { a: 'Karşılaştırma, benzerlik ve farklılık', g: 'Anlatım', kz: 'DYS.5 Karşılaştırma, benzerlik ve farklılık ifade eden yapıları kullanır; T.O.5.10 karşılaştırma yapar.', on: 'Benzerlik: gibi, kadar, benzer şekilde, aynı, ikisi de. Farklılık: oysa, ise, ama, farklı olarak, -den daha. Karşılaştırmada iki şeyi aynı ölçütle ele al.' },
  mani: { a: 'Mâni', g: 'Anlatım', kz: 'T.O.5.17 Şiirin biçim özelliklerini belirler (mâni).', on: 'Mâni, halk şiirimizin dört dizelik, genellikle yedi heceli, a-a-x-a biçiminde uyaklı kısa türüdür. Bayramlarda, düğünlerde, ramazanda söylenir.' }
});

/* ----------------------------- KONU KARTLARI ----------------------------- */
KONU_DERS.kesme = { a: 'Kesme işareti', ik: '’', kartlar: [
  dKart('Kesme işareti ne zaman ayırır?', ['mutlu', 'Kesme işareti özel olanla eki arasına küçük bir kapı koyar.'],
    `<table class="tbl5"><tr><th>Kural</th><th>Örnek</th></tr>
      <tr><td>Özel adlara gelen ekler</td><td>Nasreddin Hoca<i class="k">’</i>nın · Akşehir<i class="k">’</i>de</td></tr>
      <tr><td>Adla kullanılan saygı ve unvan sözlerine gelen ekler</td><td>Ayşe Hanım<i class="k">’</i>a · Hoca<i class="k">’</i>ya (Nasreddin Hoca kastedilirse)</td></tr>
      <tr><td>Rakamla yazılan sayılara gelen ekler</td><td>1923<i class="k">’</i>te · 5<i class="k">’</i>inci</td></tr>
      <tr><td>Belirli tarih bildiren ay ve gün adlarına gelen ekler</td><td>29 Ekim<i class="k">’</i>de · 23 Nisan<i class="k">’</i>da</td></tr>
      <tr><td>Bir ek ya da harften sonra gelen ekler</td><td>-ler<i class="k">’</i>i · b<i class="k">’</i>den sonra</td></tr></table>
     <div class="dikkat">Belirli bir tarih bildirmeyen ay ve gün adlarına kesme konmaz: “Her cuma pazara gideriz.” · “Ekimde yağmur çok olur.”</div>`,
    dSN('kesme', 'Yazım doğru mu, yanlış mı?', ['Doğru', 'Yanlış'], [['Akşehir’de', 0], ['1923te', 1, 'Rakamla yazılan sayıya gelen ek kesmeyle ayrılır: 1923’te.'], ['29 Ekim’de', 0], ['Her pazartesi’ye', 1, 'Belirli tarih bildirmiyor; kesme konmaz: her pazartesiye.'], ['Ayşe Hanım’a', 0], ['nasreddin Hoca’nın', 1, 'Kişi adı büyük harfle başlar.']]))
] };
KONU_DERS.ucnokta = { a: 'Üç nokta', ik: '…', kartlar: [
  dKart('Sözün gerisi sende', ['sasir', 'Üç nokta, “Gerisini sen düşün!” der.'],
    `<div class="kural">Anlatımı <b>tamamlanmamış</b> cümlelerin sonuna üç nokta konur. Yazar sözün bir kısmını okura bırakır, merak uyandırır.</div>
     <div class="ornek"><b>Örnek</b>Hoca kazanı geri getirince komşusu çok sevindi, ama bir hafta sonra<i class="k">…</i><br>Bayram sabahı kapıyı açtım ve karşımda<i class="k">…</i></div>
     <div class="dikkat">Üç nokta bitişik üç noktadan oluşur (…); iki nokta ya da dört nokta kullanılmaz.</div>`,
    dMC('ucnokta', 'Hangi cümlenin sonuna üç nokta konması en uygundur?', ['Kazanı açtı ve içinde', 'Hoca pazara gitti', 'Bayram çok güzeldi', 'Kapıyı kim çaldı'], ['Doğru: cümle tamamlanmamış, merak uyandırıyor.', 'Tamamlanmış bildirme cümlesidir; nokta konur.', 'Tamamlanmış bildirme cümlesidir.', 'Soru cümlesidir; soru işareti konur.']))
] };
KONU_DERS.sayi = { a: 'Sayıların yazımı', ik: '🔢', kartlar: [
  dKart('Rakamla mı, yazıyla mı?', ['dusun', 'Sayılar da yazım kurallarına uyar.'],
    `<div class="kural">Yazıyla yazılan sayılar <b>ayrı</b> yazılır: on beş, yüz yirmi üç, bin dokuz yüz yirmi üç.</div>
     <div class="kural">Sıra sayıları: <i class="m">3.</i> ya da <i class="m">üçüncü</i> (ikisi birden olmaz: <s>3.üncü</s>). Rakamla yazılıp ek kesmeyle de ayrılabilir: 3’üncü.</div>
     <div class="kural">Üleştirme sayıları yazıyla yazılır: <i class="m">beşer, onar, ikişer</i>.</div>
     <div class="ornek"><b>Rakam kullanılır</b>Saat 09.30 · 25 TL · 3 kilogram · 15 Temmuz 2026</div>
     <div class="ipucu5">Cümle başında rakam kullanma: <s>15 kişi geldi.</s> → On beş kişi geldi.</div>`,
    dSN('sayi', 'Sayının yazımı doğru mu?', ['Doğru', 'Yanlış'], [['onbeş', 1, 'Ayrı yazılır: on beş.'], ['yüz yirmi', 0], ['3.üncü', 1, 'Ya 3. ya da üçüncü yazılır.'], ['beşer şeker', 0], ['ikinci', 0], ['binbeşyüz', 1, 'Ayrı yazılır: bin beş yüz.']]))
] };
KONU_DERS.ozetifade = { a: 'Özet bildiren ifadeler', ik: '🧾', kartlar: [
  dKart('Hepsini bir cümlede topla', ['mutlu', 'Uzun lafın kısası: Bu ifadeler toparlar!'],
    `<div class="kural">Söylenenleri toparlarken, ana düşünceyi bir cümlede verirken kullanılır:</div>
     <div class="harfler"><span>kısacası</span><span>özetle</span><span>özet olarak</span><span>sonuç olarak</span><span>yani</span><span>açıkçası</span><span>uzun lafın kısası</span></div>
     <div class="ornek"><b>Örnek</b>Bayramda büyüklerimizi ziyaret eder, ellerini öperiz. Küslerle barışır, komşularımıza ikramda bulunuruz. <i class="m">Kısacası</i> bayramlar sevgiyi ve kardeşliği güçlendirir.</div>
     <div class="ipucu5">Özet yaparken: 1. Önemli olayları seç. 2. Ayrıntıları çıkar. 3. Kendi cümlelerinle yaz. 4. “Kısacası” ile bitir.</div>`,
    dBS('ozetifade', 'Uygun ifadeyi seç.', 'Bayram sabahı erken kalktık, bayramlıklarımızı giydik, dedemlere gittik. Akşam da komşularımızı ziyaret ettik. [[Kısacası|Örneğin|Ama]] çok güzel bir gün geçirdik.', '“Kısacası” söylenenleri toparlar; “örneğin” örnek verir, “ama” karşıtlık bildirir.'))
] };
KONU_DERS.zamir = { a: 'İsmin yerini tutan sözcükler', ik: '👉', kartlar: [
  dKart('Aynı ismi tekrar etme!', ['dusun', '“Misafir geldi. Misafir oturdu. Misafir çay içti.” Biraz sıkıcı, değil mi?'],
    `<div class="kural">Bazı sözcükler ismin yerini tutar, aynı ismin tekrarını önler:</div>
     <table class="tbl5"><tr><th>Tür</th><th>Örnek</th></tr><tr><td>Kişi</td><td>ben, sen, o, biz, siz, onlar</td></tr><tr><td>İşaret</td><td>bu, şu, o, bunlar, şunlar, burası</td></tr><tr><td>Belgisiz</td><td>kimi, birisi, hepsi, herkes, biri</td></tr><tr><td>Soru</td><td>kim, ne, hangisi, kaçı</td></tr></table>
     <div class="ornek"><b>Daha iyi</b>Misafir geldi. <i class="m">O</i>, misafir odasına oturdu. Annem <i class="m">ona</i> çay ikram etti.</div>
     <div class="dikkat">Sözcük ismin önüne gelip onu belirtiyorsa yerini tutmuyordur: “<i class="k">Bu</i> oda” (belirtiyor) · “<i class="k">Bu</i>, misafir odası.” (ismin yerini tutuyor)</div>`,
    dIS('zamir', 'İsmin yerini tutan sözcüklere dokun.', 'Teyzemler bayramda geldi. {Onlar} bize baklava getirdi. Annem {bunu} çok sevdi. {Herkes} misafir odasında toplandı.', 'onlar (teyzemler), bunu (baklavayı), herkes ismin yerini tutar.'))
] };
KONU_DERS.gereksiz = { a: 'Gereksiz sözcük', ik: '✂️', kartlar: [
  dKart('Fazlalıkları at', ['mutlu', 'Güçlü bir cümle, gereksiz kelimelerden arınmış cümledir.'],
    `<div class="kural">Aynı anlamı taşıyan iki sözcüğü bir arada kullanmak anlatımı bozar. Birini çıkarınca anlam değişmiyorsa o sözcük gereksizdir.</div>
     <table class="tbl5"><tr><th>Yanlış</th><th>Doğru</th></tr><tr><td>geri iade etti</td><td>iade etti</td></tr><tr><td>en sonunda nihayet</td><td>sonunda / nihayet</td></tr><tr><td>yaklaşık on kadar kişi</td><td>yaklaşık on kişi</td></tr><tr><td>karşılıklı birbirimize</td><td>birbirimize</td></tr></table>`,
    dIS('gereksiz', 'Gereksiz kullanılmış sözcüklere dokun.', 'Komşumuz ödünç aldığı tepsiyi {geri} iade etti. Bayramda {karşılıklı} birbirimize hediye verdik. Yaklaşık yirmi {kadar} misafir geldi.', '“iade etmek” zaten geri vermektir; “birbirimize” karşılıklılık bildirir; “yaklaşık” ile “kadar” aynı anlamdadır.'))
] };
KONU_DERS.karsilastirma = { a: 'Karşılaştırma ifadeleri', ik: '⚖️', kartlar: [
  dKart('Benzer mi, farklı mı?', ['dusun', 'İki şeyi karşılaştırırken aynı ölçütle bakarız.'],
    `<table class="tbl5"><tr><th>Benzerlik</th><th>Farklılık</th></tr><tr><td>gibi, kadar, aynı, benzer şekilde, ikisi de, hem… hem…</td><td>oysa, ise, ama, fakat, farklı olarak, -den daha, en</td></tr></table>
     <div class="ornek"><b>Örnek</b>Çömlek <i class="m">de</i> testi <i class="m">de</i> topraktan yapılır. Çömlek geniş ağızlıdır, <i class="k">oysa</i> testinin ağzı dardır. Testi, çömlekten <i class="k">daha</i> uzundur.</div>
     <div class="ipucu5">Karşılaştırma yaparken bir Venn şeması çiz: Ortaya ortak özellikleri, iki yana farklı özellikleri yaz.</div>`,
    dSN('karsilastirma', 'Cümle benzerlik mi, farklılık mı bildiriyor?', ['Benzerlik', 'Farklılık'], [['Çömlek de vazo da kilden yapılır.', 0], ['Eskiden bayramlar daha kalabalıktı, oysa şimdi sakin geçiyor.', 1], ['Dedem de babam gibi çömlekçiydi.', 0], ['Testi, çanaktan daha derindir.', 1], ['İki usta aynı çarkı kullanır.', 0]]))
] };
KONU_DERS.mani = { a: 'Mâni', ik: '🎶', kartlar: [
  dKart('Dört dize, yedi hece', ['mutlu', 'Bayram sabahı kapı kapı dolaşıp mâni söyleyen çocukları duydun mu?'],
    `<div class="kural">Mâni, halk şiirimizin <b>dört dizelik</b>, genellikle <b>yedi heceli</b> kısa türüdür. Uyak düzeni genellikle <b>a-a-x-a</b> biçimindedir: 1., 2. ve 4. dizeler uyaklıdır.</div>
     <div class="ornek"><b>Örnek mâni</b>Bahçede güller açar (a)<br>Bülbül daldan dala uçar (a)<br>Bayramınız kutlu olsun (x)<br>Gönüllere sevinç saçar (a)</div>
     <div class="ipucu5">Heceleri parmaklarınla say: Bah-çe-de gül-ler a-çar → 7 hece. Mânilerde hece sayısı küçük farklar gösterebilir.</div>`,
    dDY('mani', 'İfadeleri değerlendir.', [['Mâniler genellikle dört dizeden oluşur.', true], ['Mânilerin uyak düzeni genellikle a-a-x-a biçimindedir.', true], ['Mâniler halk arasında söylenmez, yalnızca kitaplarda bulunur.', false, 'Mâniler halk arasında, sözlü olarak söylenerek yaşar.']]))
] };

/* ----------------------------- METİNLER ----------------------------- */
DERS.t4m1 = { ik: '🫕', kart: ['kesme', 'ucnokta'],
  giris: '“Nasreddin Hoca” fıkralarıyla hem güldüren hem düşündüren bir halk bilgesini tanıtıyor. Fıkranın yapısını, kesme işaretini ve üç noktayı öğreneceğiz.',
  strateji: [
    dSK('😄', 'Strateji: Fıkranın inceliğini bul', 'Güldüren ve düşündüren', `<div class="kural">Fıkra kısa, güldürürken düşündüren bir halk anlatısıdır. Okurken sor: 1. Gülünç olan ne? 2. Hoca bize ne öğretmek istiyor?</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Kazan Doğurdu fıkrasında Hoca, ‘Kazan doğurdu.’ deyince komşu inanıyor; ama ‘Kazan öldü.’ deyince inanmıyor. Gülünç olan bu çelişki! Ders ise: işine gelene inanıp gelmeyene inanmamak doğru değildir.”</div>`, ['dusun', 'Her fıkranın içinde küçük bir ders saklıdır.']),
    dES('metin', 'Fıkranın bölümlerini eşleştir.', [['Serim', 'Hoca, komşusundan bir kazan ödünç alır.'], ['Düğüm', 'Hoca kazanı küçük bir tencereyle geri getirir: “Kazan doğurdu.”'], ['Çözüm', 'Hoca kazanı geri vermez: “Doğurduğuna inandın da öldüğüne neden inanmıyorsun?”']]),
    dMC('anafikir', '“Kazan Doğurdu” fıkrasının vermek istediği ders hangisidir?', ['İşimize gelen şeye inanıp gelmeyene inanmamak tutarsızlıktır.', 'Kazanlar her zaman doğurur.', 'Komşudan hiçbir şey ödünç alınmamalıdır.', 'Tencere kazandan değerlidir.'], ['Doğru.', 'Gerçek dışı.', 'Fıkranın dersi bu değil.', 'İlgisi yok.'])
  ],
  alistirma: [
    dIS('kesme', 'Kesme işareti <b>eksik</b> olan kelimelere dokun.', 'Nasreddin Hoca {Akşehirde} yaşamış. {Hocanın} fıkraları her yerde anlatılır. Her yıl {5 Temmuzda} adına bir şenlik yapılır.', 'Akşehir’de, Hoca’nın (Nasreddin Hoca kastediliyor), 5 Temmuz’da: özel ada ve belirli tarihe gelen ekler kesmeyle ayrılır.'),
    dBS('kesme', 'Doğru yazımı seç.', 'Hoca [[Akşehir’e|Akşehire|akşehir’e]] eşeğiyle döndü. Şenlik [[1959’da|1959da|1959 da]] başladı. Fıkraları [[Türkçenin|Türkçe’nin|türkçenin]] en güzel örnekleridir.', 'Özel adlara ve rakamla yazılan sayılara gelen ekler kesmeyle ayrılır. Dil adlarına gelen ekler ayrılmaz: Türkçenin.'),
    dMC('kesme', 'Hangi cümlede kesme işareti <b>yanlış</b> kullanılmıştır?', ['Her Cuma’ya pazar kurulur.', 'Hoca’nın eşeği yorulmuştu.', '23 Nisan’da gösteri yaptık.', 'Konya’ya gittik.'], ['Doğru cevap: belirli tarih bildirmeyen gün adlarına kesme konmaz ve küçük yazılır: her cumaya.', 'Doğru kullanım.', 'Belirli tarih: doğru.', 'Özel ad: doğru.']),
    dSN('ucnokta', 'Cümlenin sonuna hangi işaret gelmeli?', ['Üç nokta', 'Nokta', 'Soru işareti'], [['Hoca kazanı açınca içinde', 0], ['Hoca eşeğine ters bindi', 1], ['Kazan neden geri gelmedi', 2], ['Komşu kapıyı çaldı ve', 0]]),
    dKN('cikarim', bCUM('Ye Kürküm Ye', ['Hoca bir düğüne eski elbisesiyle gitti; kimse onunla ilgilenmedi.', 'Eve dönüp güzel bir kürk giydi ve yeniden düğüne gitti.', 'Bu kez herkes ona yer gösterdi, en güzel yemekleri önüne koydu.', 'Hoca kürkünün yenini çorbaya batırıp “Ye kürküm ye!” dedi.']), 'Hoca bu davranışıyla neyi eleştirmektedir? Seç, sonra eleştiriyi en açık gösteren cümleye dokun.', ['İnsanlara giysisine göre değer verilmesini', 'Düğünlerde çorba ikram edilmesini', 'Kürkün pahalı olmasını', 'Düğüne geç gelinmesini'], 3, 'Kürke yemek yedirmesi, ikramın aslında kürke yapıldığını, insana değil giysiye değer verildiğini gösterir.'),
    dAC('kesme', 'Nasreddin Hoca’yı tanıtan iki cümle yaz. Bir yer adına ve bir tarih ya da sayıya gelen eki kesme işaretiyle ayır.', [[2, 'Yer adına kesme', ['^[A-ZÇĞİÖŞÜ][a-zçğıöşü]+\''], 1], [2, 'Sayıya ya da tarihe kesme', ['^\\d+[’\'][a-zçğıöşü]+', '^(Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık)[’\']'], 1], [1, 'Hoca’yla ilgili olma', ['hoca', 'fikra', 'aksehir'], 1]], 'Nasreddin Hoca, 13. yüzyılda Akşehir’de yaşamış bir halk bilgesidir. Onun adına her yıl 5 Temmuz’da bir şenlik düzenlenir.')
  ],
  yazma: { baslik: 'Fıkra anlatıyorum', baslikIste: true, gorev: '<p>Bildiğin bir Nasreddin Hoca fıkrasını ya da kendi uydurduğun bir fıkrayı yaz. İlk satıra başlık koy. Fıkranın serim, düğüm ve çözüm bölümleri olsun. En az bir yerde <b>kesme işareti</b>, bir yerde <b>üç nokta</b> kullan.</p>',
    plan: { okur: [['Sınıf arkadaşlarım', 'Güldüren ve düşündüren'], ['Ailem', 'Akşam sohbetinde anlatılacak']], fikir: ['Kişiler', 'Yer', 'Gülünç durum', 'Hoca’nın cevabı', 'Fıkranın dersi', 'Kısa ve vurucu son'], en: 3, not: 'Fıkra kısa olmalı ve şaşırtıcı bir sonla bitmeli. Uzun ayrıntılara girme.' },
    taslak: { min: 55, cumle: 4, kelAd: 'Fıkra sözcükleri', kelimeler: ['Hoca', 'komşu', 'bir gün', 'demiş', 'eşek', 'kazan'], kelEn: 2, baslatici: ['Bir gün', 'Hoca', 'Bunun üzerine', 'Hoca gülümseyerek', 'O günden sonra'], kontrol: [['Kesme işareti kullandın', '[’\']', 1], ['Üç nokta kullandın', '…|\\.\\.\\.', 1]] },
    ozk: ['Başlık yazdım.', 'Serim, düğüm ve çözüm bölümlerini yazdım.', 'Kesme işaretini doğru kullandım.', 'Üç nokta kullandım.', 'Fıkram güldürürken düşündürüyor.'], dilAd: 'Dil: kesme işareti ve üç nokta',
    model: 'Göl Maya Tutarsa\nBir gün Nasreddin Hoca, Akşehir’in yakınındaki bir gölün kenarına oturmuş. Elindeki kaba yoğurt alıp göle çalmaya başlamış. Bunu gören komşusu şaşırmış ve sormuş: “Hoca, ne yapıyorsun?” Hoca, “Göle maya çalıyorum.” demiş. Komşusu gülerek, “Hiç göl maya tutar mı?” diye sorunca Hoca şöyle cevap vermiş: “Ya tutarsa…” Kısacası Hoca, umut etmenin bile güzel olduğunu anlatmış.' }
};

DERS.t4m2 = { ik: '🍬', kart: ['sayi', 'ozetifade'],
  giris: '“Bugün Bayram” bir izleme metni. Bayram geleneklerimizi izleyecek, sayıların yazımını ve özet bildiren ifadeleri öğreneceğiz.',
  strateji: [
    dSK('🎥', 'Strateji: İzlediğini özetle', 'Önemli olanı seç', `<div class="kural">Özet yaparken: 1. Önemli olayları not et. 2. Ayrıntıları ele. 3. Kendi cümlelerinle sırala. 4. “Kısacası, özetle” ile toparla.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Videoda bayram sabahı hazırlığı, büyüklerin ziyaret edilmesi, el öpme, şeker ikramı ve komşu ziyaretleri var. Kapı süsünün rengi bir ayrıntı; onu özetime almayacağım.”</div>`, ['dusun', 'Özet, metnin kısa ama eksiksiz hâlidir.']),
    dCK('ozet', 'Bayramla ilgili bir izleme metninin özetinde hangileri yer almalıdır?', ['Büyüklerin ziyaret edilmesi', 'El öpüp bayramlaşma', 'Komşulara ikram', 'Kapı zilinin rengi', 'Küslerin barışması'], [0, 1, 2, 4], ['Ana olaylardan biri.', 'Bayramın temel geleneği.', 'Bayramın önemli bir parçası.', 'Önemsiz ayrıntı.', 'Bayramın anlamıyla ilgili önemli bilgi.']),
    dSR('ozet', 'Bayram gününün olaylarını oluş sırasına diz.', ['Sabah erkenden kalkılır, bayramlıklar giyilir.', 'Aile büyükleri ziyaret edilir.', 'Komşulara ikramda bulunulur.', 'Akşam herkes yorgun ama mutlu evine döner.'])
  ],
  alistirma: [
    dSN('sayi', 'Sayının yazımı doğru mu?', ['Doğru', 'Yanlış'], [['on iki', 0], ['yirmibeş', 1, 'Ayrı yazılır: yirmi beş.'], ['ikişer şeker', 0], ['2.nci', 1, '2. ya da ikinci yazılır.'], ['bin dokuz yüz yirmi üç', 0]]),
    dBS('sayi', 'Doğru yazımı seç.', 'Bayramda dedeme [[on beş|onbeş|15’beş]] kişi geldik. Çocuklara [[beşer|beş|beşbeş]] şeker verildi. Ben ailenin [[üçüncü|3.üncü|üç’üncü]] torunuyum.', 'Yazıyla yazılan sayılar ayrı yazılır; üleştirme “-er” ile, sıra sayısı “-üncü” ile yazılır.'),
    dKN('ozetifade', bCUM('Bayram Sabahı', ['Bayram sabahı mahallemiz şenlendi.', 'Çocuklar kapı kapı dolaşıp şeker topladı.', 'Büyükler birbirleriyle bayramlaştı, küsler barıştı.', 'Kısacası bayram, hepimizi bir araya getirdi.']), 'Metnin ana düşüncesini veren cümle hangisidir? İfadeyi seç, sonra cümleye dokun.', ['Bayram insanları bir araya getirir.', 'Şekerler çok tatlıdır.', 'Mahallemiz büyüktür.', 'Bayramda herkes uyur.'], 3, '“Kısacası” ile başlayan cümle söylenenleri toparlar ve ana düşünceyi verir.'),
    dSN('ozetifade', 'Altı çizili ifadenin görevi ne?', ['Özetleme', 'Örnekleme', 'Ekleme'], [['<i class="alt">Kısacası</i> bayram bir sevgi günüdür.', 0], ['<i class="alt">Örneğin</i> dedemin elini öperim.', 1], ['<i class="alt">Ayrıca</i> komşulara tatlı götürürüz.', 2], ['<i class="alt">Sonuç olarak</i> gelenekler bizi birleştirir.', 0]]),
    dMC('gorsel', 'Grafiğe göre aşağıdakilerden hangisi <b>söylenebilir</b>?', ['Bayramda en sık yapılan etkinlik büyükleri ziyarettir.', 'Hiç kimse komşusunu ziyaret etmemiştir.', 'Mezarlık ziyareti en çok yapılandır.', 'Şeker toplama hiç yapılmamıştır.'], ['Büyükleri ziyaret 28 ile en yüksek.', 'Komşu ziyareti 20.', 'Mezarlık ziyareti 10.', 'Şeker toplama 18.'], '', bGR('5/A öğrencilerinin bayramda yaptıkları (örnek veri)', [['Büyükleri ziyaret', 28], ['Komşu ziyareti', 20], ['Şeker toplama', 18], ['Mezarlık ziyareti', 10]], 'öğrenci')),
    dAC('ozetifade', 'Geçen bayramı üç cümleyle özetle. Son cümleye “kısacası, özetle ya da sonuç olarak” ile başla.', [[2, 'Özet ifadesi', ['kisacasi', 'ozetle', 'sonuc olarak', 'ozet olarak', 'uzun lafin kisasi'], 1], [2, 'Bayramla ilgili olaylar', ['bayram', 'ziyaret', 'seker', 'el op', 'dede', 'nine', 'komsu', 'bayramlas'], 2], [1, 'En az üç cümle', ['^\\.[\\s\\S]*\\.[\\s\\S]*\\.'], 1]], 'Bayram sabahı erkenden kalkıp bayramlıklarımızı giydik. Dedemlerin elini öptük, komşularımızla bayramlaştık. Kısacası bayramı sevdiklerimizle birlikte çok güzel geçirdik.')
  ],
  yazma: { baslik: 'Yazılı özet: Bayram günüm', baslikIste: true, gorev: '<p>“Bugün Bayram” metnini ya da kendi bayram gününü anlatan kısa bir <b>özet</b> yaz. İlk satıra başlık koy. Yalnızca önemli olayları sırasıyla yaz. Bir yerde <b>sayıyı yazıyla</b> doğru yaz. Son cümlen bir <b>özet ifadesiyle</b> başlasın.</p>',
    plan: { okur: [['Öğretmenim', 'Düzenli ve kısa'], ['Sınıf panosu', 'Anlaşılır']], fikir: ['Bayram sabahı', 'Büyükleri ziyaret', 'El öpme ve bayramlaşma', 'Komşu ziyaretleri', 'İkramlar', 'Bayramın anlamı'], en: 4, not: 'Özet kısa olur. Ayrıntıları değil, önemli olayları seç. Kendi cümlelerinle yaz.' },
    taslak: { min: 40, cumle: 5, kelAd: 'Özet ifadeleri', kelimeler: ['kısacası', 'özetle', 'sonuç olarak', 'özet olarak', 'uzun lafın kısası', 'yani'], kelEn: 1, baslatici: ['Bayram sabahı', 'Önce', 'Ardından', 'Akşam', 'Kısacası'], kontrol: [['Bir sayıyı yazıyla yazdın', '(^|\\s)(iki|üç|dört|beş|altı|yedi|sekiz|dokuz|on|yirmi|otuz|kırk|elli|yüz)(\\s|$)', 1]] },
    ozk: ['Başlık yazdım.', 'Önemli olayları sırasıyla yazdım.', 'Ayrıntılara girmedim.', 'Bir sayıyı yazıyla doğru yazdım.', 'Özet ifadesiyle bitirdim.'], dilAd: 'Dil: özet ifadeleri ve sayılar',
    model: 'Bayram Günüm\nBayram sabahı erkenden kalktık ve bayramlıklarımızı giydik. Önce dedemlerin evine gittik, ellerini öpüp bayramlaştık. Ardından komşularımızı ziyaret ettik ve onlara tatlı ikram ettik. Gün boyunca iki yüze yakın şeker topladım. Kısacası bayramımız sevgi, saygı ve paylaşma dolu geçti.' }
};

DERS.t4m3 = { ik: '🛋️', kart: ['zamir', 'gereksiz'],
  giris: '“Misafir Odası” misafirperverlik geleneğimizi anlatıyor. İsmin yerini tutan sözcükleri ve gereksiz sözcük kullanmadan etkili anlatımı öğreneceğiz.',
  strateji: [
    dSK('⚖️', 'Strateji: Dün ve bugün', 'Karşılaştırarak oku', `<div class="kural">Okurken bir tablo yap: Eskiden nasıldı? · Şimdi nasıl? · Neden değişti?</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Metne göre eskiden her evde yalnızca misafirlere açılan bir oda vardı. En güzel halılar orada serilirdi. Şimdi oturma odası çoğu zaman misafir odası olarak da kullanılıyor. Değişmeyen tek şey misafire gösterilen saygı!”</div>`, ['dusun', 'Karşılaştırma, metni daha derin anlamamızı sağlar.']),
    dSN('karsilastirma', 'Bilgi eskiye mi ait, bugüne mi, yoksa ikisine de mi?', ['Eskiden', 'Bugün', 'İkisinde de'], [['Misafir odası yalnızca misafir gelince açılırdı.', 0], ['Misafire en güzel ikramlar yapılır.', 2], ['Misafirler çoğu zaman haber vererek gelir.', 1], ['Misafire saygı gösterilir.', 2]], ''),
    dMC('deyim', '“Misafir umduğunu değil, bulduğunu yer.” atasözü ne anlatır?', ['Misafir, kendisine sunulanla yetinmelidir.', 'Misafir çok yemek yemelidir.', 'Misafire hiçbir şey ikram edilmemelidir.', 'Misafir istediğini söylemelidir.'], ['Doğru.', 'Atasözünün anlamı bu değil.', 'Tam tersi.', 'Atasözü yetinmeyi öğütler.'])
  ],
  alistirma: [
    dIS('zamir', 'İsmin yerini tutan sözcüklere dokun.', 'Ninem misafir odasını hep temiz tutardı. {O}, en güzel halıları oraya sererdi. Misafirler gelince {onlara} kahve ikram ederdi. {Kimi} şekerli, {kimi} sade içerdi.', 'o (ninem), onlara (misafirlere), kimi… kimi… ismin yerini tutar.'),
    dMC('zamir', '“Bu oda çok güzel.” ve “Bu, misafir odası.” cümlelerindeki “bu” için ne söylenebilir?', ['İlkinde ismi belirtir, ikincisinde ismin yerini tutar.', 'İkisinde de ismin yerini tutar.', 'İkisinde de ismi belirtir.', 'İkisinde de fiildir.'], ['Doğru: “bu oda” isim tamlaması değil, sıfat; “Bu,” ise tek başına ismin yerine geçmiş.', 'İlkinde ismin önünde.', 'İkincisinde tek başına.', 'Fiil değil.']),
    dIS('gereksiz', 'Gereksiz kullanılmış sözcüklere dokun.', 'Misafirlerimiz {tam} sabah saat tam dokuzda geldi. Yaklaşık on {kadar} kişiydiler. Annem ödünç aldığı tabakları {geri} iade etti.', '“tam” iki kez kullanılmış; “yaklaşık” ile “kadar”, “geri” ile “iade” aynı anlamı veriyor.'),
    dBS('gereksiz', 'Cümlenin doğru biçimini seç.', 'Misafirler [[sonunda|en son sonunda|nihayet sonunda]] geldi. Annem herkese [[çay ikram etti|çay ikram edip sundu|çay sunup ikram etti]]. Biz de [[birbirimize|karşılıklı birbirimize|karşı karşıya birbirimize]] bayram hediyesi verdik.', 'Aynı anlamı taşıyan sözcükleri bir arada kullanmamalıyız.'),
    dES('deyim', 'Misafirlikle ilgili sözü anlamıyla eşleştir.', [['Hoş geldiniz.', 'Gelen kişiyi sevinçle karşılarken söylenir.'], ['Hoş bulduk.', '“Hoş geldiniz.” sözüne verilen cevaptır.'], ['Eline sağlık.', 'İkram edilen yemek için teşekkür sözüdür.'], ['Yine bekleriz.', 'Misafiri uğurlarken söylenir.']]),
    dAC('zamir', 'Evinize gelen bir misafiri iki cümleyle anlat. İkinci cümlede misafirin adını tekrar etmek yerine ismin yerini tutan bir sözcük kullan.', [[3, 'İsmin yerini tutan sözcük', ['=o', '=ona', '=onu', '=onlar', '=onlara', '=onun', '=bunu', '=herkes', '=biz', '=hepsi'], 1], [2, 'Misafirle ilgili olma', ['misafir', 'konuk', 'teyze', 'amca', 'komsu', 'geldi', 'ikram'], 1]], 'Dün akşam Fatma Teyze bize misafir geldi. Annem ona çay ve kurabiye ikram etti.')
  ],
  yazma: { baslik: 'Misafirlik kuralları rehberi', baslikIste: true, gorev: '<p>Arkadaşlarına misafirlikte dikkat edilmesi gereken kuralları anlatan kısa bir <b>rehber metin</b> yaz. İlk satıra başlık koy. Hem misafirin hem ev sahibinin yapması gerekenleri anlat. Aynı ismi tekrar etmemek için <b>ismin yerini tutan sözcükler</b> kullan ve <b>gereksiz sözcüklerden</b> kaçın.</p>',
    plan: { okur: [['Sınıf arkadaşlarım', 'Öğretici'], ['Küçük kardeşim', 'Kolay anlaşılır']], fikir: ['Misafirliğe haber vererek gitmek', 'Ev sahibinin karşılaması', 'İkram', 'Misafirin davranışları', 'Uğurlama', 'Misafirliğin önemi'], en: 4, not: 'Rehber metinde öneriler açık ve sıralı olmalı. “Önce, sonra, ayrıca” gibi sözcükler yardımcı olur.' },
    taslak: { min: 50, cumle: 6, kelAd: 'İsmin yerini tutan sözcükler', kelimeler: ['ona', 'onlara', 'onları', 'herkes', 'bunu', 'hepsi', 'kendisine', 'onun'], kelEn: 2, baslatici: ['Misafirliğe gitmeden önce', 'Ev sahibi', 'Misafir de', 'Ayrıca', 'Kısacası'] },
    ozk: ['Başlık yazdım.', 'Misafirin kurallarını yazdım.', 'Ev sahibinin kurallarını yazdım.', 'İsmin yerini tutan sözcükler kullandım.', 'Gereksiz sözcük kullanmadım.'], dilAd: 'Dil: ismin yerini tutan sözcükler',
    model: 'Güzel Bir Misafirlik İçin\nMisafirliğe gitmeden önce ev sahibine haber vermeliyiz. Ev sahibi de misafirlerini güler yüzle karşılamalı, onlara uygun bir yer göstermelidir. Misafir, kendisine sunulan ikramlara teşekkür etmelidir. O, evin düzenine saygı göstermeli ve fazla gürültü yapmamalıdır. Ayrıca misafirliği çok uzatmamak gerekir. Kısacası herkes birbirine saygı gösterirse misafirlik güzel bir anıya dönüşür.' }
};

DERS.t4m4 = { ik: '🏺', kart: ['karsilastirma', 'mani'],
  giris: '“Çömlekçilik” topraktan kap yapma sanatını, yani yüzyıllık bir el sanatını tanıtıyor. Karşılaştırma ifadelerini ve halk şiirimiz mâniyi öğreneceğiz.',
  strateji: [
    dSK('🔍', 'Strateji: Önemli bilgileri bul', 'Bilgilendirici metni not al', `<div class="kural">Bilgilendirici metinde: 1. Her paragrafın konusunu bir kelimeyle yaz. 2. Süreç anlatılıyorsa adımları numarala. 3. Yeni öğrendiğin terimleri kelime defterine ekle.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Metin çömleğin yapılışını anlatıyor: Önce kil hazırlanıyor, sonra çarkta şekil veriliyor, ardından kurutuluyor ve fırında pişiriliyor. Bu bir süreç; adımları sıraya koyuyorum.”</div>`, ['dusun', 'Süreç anlatan metinlerde sıra çok önemlidir.']),
    dHR('anahtar', 'zincir', '', 'Çömlek yapımının adımlarını sırayla zincire yerleştir.', ['1. adım=Kil toprağı hazırlanır.', '2. adım=Çarkta şekil verilir.', '3. adım=Gölgede kurutulur.', '4. adım=Fırında pişirilir.'], ['Kumaşa nakış işlenir.']),
    dMC('sozvar', '“Usta, kili <b>çarka</b> koyup ayağıyla döndürmeye başladı.” Cümlede “çark” ne olabilir?', ['Kile şekil vermek için döndürülen araç', 'Bir tür boya', 'Çömleğin kulpu', 'Pişirme fırını'], ['Doğru: “döndürmek” ipucu veriyor.', 'Boya döndürülmez.', 'Kulp çömleğin parçasıdır.', 'Fırında pişirilir, döndürülmez.'])
  ],
  alistirma: [
    dSN('karsilastirma', 'Özellik çömleğe mi, plastik kaba mı ait, yoksa ikisine de mi?', ['Çömlek', 'Plastik kap', 'İkisi de'], [['Topraktan yapılır.', 0], ['Fabrikada üretilir.', 1], ['Yiyecek saklamaya yarar.', 2], ['El emeğiyle şekillendirilir.', 0], ['Doğada uzun yıllar yok olmaz.', 1]], ''),
    dBS('karsilastirma', 'Uygun karşılaştırma ifadesini seç.', 'Testi de çömlek [[gibi|oysa|ama]] kilden yapılır. Çömlek geniş ağızlıdır, [[oysa|gibi|kadar]] testinin ağzı dardır. Testi, çömlekten [[daha|gibi|de]] uzundur.', '“gibi” benzerlik, “oysa” ve “daha” farklılık bildirir.'),
    dMC('gorsel', 'Tabloya göre hangisi <b>söylenemez</b>?', ['Çömlekçiliğin her yerde tamamen sona erdiği', 'Avanos’ta atölye sayısının en fazla olduğu', 'Menemen’de 12 atölye bulunduğu', 'Atölye sayısının yerden yere değiştiği'], ['Tabloda atölyeler hâlâ var; bu yargıya ulaşılamaz.', 'Avanos 40 ile en fazla.', 'Tabloda yazıyor.', 'Sayılar farklı.'], '', bTB('Bazı ilçelerde çömlek atölyeleri (örnek veri)', ['İlçe', 'Atölye sayısı'], [['Avanos', '40'], ['Menemen', '12'], ['Kınık', '8']])),
    dSN('mani', 'Mâni ile ilgili kavramı açıklamasıyla eşleştir.', ['Dize', 'Uyak', 'Hece'], [['Mâninin her bir satırı', 0], ['“yere – eve de” sözcüklerinin sonundaki ses benzerliği', 1], ['Ağzın bir açılışta çıkardığı ses birliği', 2], ['Mânide dört tane bulunan şey', 0]]),
    dKN('mani', bCUM('Örnek mâni', ['Çömlekçinin elleri', 'Kilden yapar gülleri', 'Bin bir emek, bin bir ter', 'Süsler evin köşeleri']), 'Bu mânide hangi dizeler birbiriyle uyaklıdır? Cevabı seç, sonra uyaksız olan dizeye dokun.', ['1., 2. ve 4. dizeler', '1. ve 3. dizeler', 'Yalnızca 3. ve 4. dizeler', 'Hiçbir dize'], 2, 'a-a-x-a düzeninde 3. dize uyaksızdır: “Bin bir emek, bin bir ter”.'),
    dAC('karsilastirma', 'El yapımı bir çömlek ile fabrikada üretilen bir kabı iki cümleyle karşılaştır. Bir benzerlik ve bir farklılık ifadesi kullan.', [[2, 'Benzerlik ifadesi', ['gibi', 'ikisi de', 'benzer', 'ayni', 'kadar'], 1], [2, 'Farklılık ifadesi', ['oysa', 'ama', 'fakat', 'daha', 'farkli', '=ise'], 1], [1, 'Konuyla ilgili', ['comlek', 'kap', 'fabrika', 'el yapimi', 'kil'], 1]], 'Çömlek de fabrikada üretilen kap gibi yiyecek saklamaya yarar. Ama çömlek el emeğiyle yapılır, oysa fabrika kabı makinelerle üretilir.')
  ],
  yazma: { baslik: 'Karşılaştırma paragrafı: Dün ve bugün', baslikIste: true, gorev: '<p>Eski bir gelenekle (çömlekçilik, el ile yapılan bir iş, eski bayramlar…) onun bugünkü hâlini karşılaştıran bir <b>paragraf</b> yaz. İlk satıra başlık koy. En az bir <b>benzerlik</b> ve bir <b>farklılık</b> ifadesi kullan. Son cümlende düşünceni bir <b>özet ifadesiyle</b> topla.</p>',
    plan: { okur: [['Okul dergisi', 'Bilgi veren'], ['Dedem / ninem', 'Onlara sorarak hazırlandı']], fikir: ['Geleneğin adı', 'Eskiden nasıldı?', 'Bugün nasıl?', 'Benzerlikler', 'Farklılıklar', 'Geleneği yaşatmak için önerim'], en: 4, not: 'Karşılaştırmada iki durumu aynı ölçütlerle anlat: malzeme, yapılış, kullanım…' },
    taslak: { min: 50, cumle: 5, kelAd: 'Karşılaştırma ifadeleri', kelimeler: ['gibi', 'oysa', 'daha', 'ikisi de', 'farklı olarak', 'benzer şekilde', 'ama'], kelEn: 2, baslatici: ['Eskiden', 'Bugün ise', 'İkisinde de', 'Oysa', 'Kısacası'] },
    ozk: ['Başlık yazdım.', 'Eski ve yeni hâli anlattım.', 'Bir benzerlik ifadesi kullandım.', 'Bir farklılık ifadesi kullandım.', 'Özet ifadesiyle bitirdim.'], dilAd: 'Dil: karşılaştırma ifadeleri',
    model: 'Çömlekten Plastiğe\nEskiden evlerde yiyecekler topraktan yapılmış çömleklerde saklanırdı. Ustalar kili çarkta döndürerek bu kapları el emeğiyle yapardı. Bugün ise mutfaklarımızda çoğunlukla plastik kaplar kullanıyoruz. Çömlek de plastik kap gibi yiyecek saklamaya yarar. Oysa çömlek doğaya zarar vermez, plastik ise yıllarca yok olmaz. Kısacası çömlekçilik hem doğamızı hem de kültürümüzü koruyan bir sanattır.' }
};

/* ----------------------------- TEST SORULARI ----------------------------- */
MET5(TEMA54, 't4m1', 'Nasreddin Hoca', '2. kitap, s. 12–22', ['kesme', 'ucnokta', 'anafikir'], [
  M('kesme', 'Hangi cümlede kesme işareti doğru kullanılmıştır?', ['Hoca Akşehir’de yaşamış.', 'Hoca Akşehirde yaşamış.', 'Hoca akşehir’de yaşamış.', 'Hoca Akşe’hirde yaşamış.']),
  M('kesme', 'Hangisinin yazımı yanlıştır?', ['her Ekim’de', '29 Ekim’de', '1923’te', 'Konya’ya'], 'Belirli tarih bildirmeyen ay adına kesme konmaz ve küçük yazılır: her ekimde.'),
  T('kesme', 'Rakamla yazılan sayılara gelen ekler kesme işaretiyle ayrılır: 5’inci.', true),
  Y('kesme', 'Yazım yanlışını düzelterek yazınız: “Şenlik 5 Temmuzda başladı.”', ['Şenlik 5 Temmuz’da başladı.', "Şenlik 5 Temmuz'da başladı."], ''),
  M('ucnokta', 'Hangi cümlenin sonuna üç nokta konmalıdır?', ['Hoca kazanı açınca içinde', 'Hoca eşeğine bindi', 'Komşusu güldü', 'Kazan neden ölür']),
  T('ucnokta', 'Üç nokta, anlatımı tamamlanmamış cümlelerin sonuna konur.', true),
  M('anafikir', 'Fıkralar için hangisi söylenemez?', ['Çok uzun ve ayrıntılı anlatılardır.', 'Güldürürken düşündürür.', 'Kısa anlatılardır.', 'Halk arasında anlatılır.']),
  M('anafikir', '“Ye kürküm ye!” fıkrasında hangi davranış eleştirilir?', ['İnsanlara giysisine göre değer verilmesi', 'Çok yemek yenmesi', 'Düğüne gidilmesi', 'Kürk giyilmesi']),
  M('metin', 'Fıkrada sorunun ortaya çıktığı bölüme ne ad verilir?', ['Düğüm', 'Serim', 'Çözüm', 'Başlık']),
  A('kesme', 'Kendi yaşadığın yerle ilgili iki cümle yaz. Bir yer adına ve rakamla yazılmış bir sayıya gelen ekleri kesme işaretiyle ayır.', [[4, 'Yer adına kesme', ['^[A-ZÇĞİÖŞÜ][a-zçğıöşü]+\''], 1], [4, 'Sayıya kesme', ['^\\d+[’\'][a-zçğıöşü]+'], 1], [2, 'İki cümle', ['^\\.[\\s\\S]*\\.'], 1]], 'Ben Çekmeköy’de yaşıyorum. Okulumuzda 2026’da yeni bir kütüphane açıldı.')
], [['FIKRA', 'Güldüren ve düşündüren kısa anlatı'], ['KAZAN', 'Büyük, derin kap'], ['KÜRK', 'Hayvan postundan yapılan giysi'], ['EŞEK', 'Hoca’nın bindiği hayvan'], ['AKŞEHİR', 'Hoca’nın yaşadığı ilçe'], ['MAYA', 'Yoğurdu tutturan madde']]);

MET5(TEMA54, 't4m2', 'Bugün Bayram (izleme metni)', '2. kitap, s. 23–30', ['sayi', 'ozetifade', 'ozet'], [
  M('sayi', 'Hangisinin yazımı doğrudur?', ['on beş', 'onbeş', 'On’beş', 'onbes']),
  M('sayi', 'Hangisi üleştirme sayısıdır?', ['beşer', 'beşinci', 'beş', 'beşte bir']),
  M('sayi', 'Hangisinin yazımı yanlıştır?', ['3.üncü', '3.', 'üçüncü', '3’üncü']),
  T('sayi', 'Yazıyla yazılan sayılar ayrı yazılır: yüz yirmi üç.', true),
  Y('sayi', '“25” sayısını yazıyla yazınız.', ['yirmi beş'], ''),
  M('ozetifade', 'Hangi ifade söylenenleri toparlar?', ['Kısacası', 'Örneğin', 'Ayrıca', 'Ama']),
  M('ozetifade', 'Hangi cümle bir özet cümlesidir?', ['Sonuç olarak bayramlar sevgiyi güçlendirir.', 'Bayramda şeker yedik.', 'Dedem bize harçlık verdi.', 'Saat dokuzda kalktık.']),
  T('ozet', 'Özet yaparken bütün ayrıntılar yazılmalıdır.', false, 'Özette yalnızca önemli bilgiler yer alır.'),
  M('ozet', 'Özet yazmanın ilk adımı hangisidir?', ['Önemli olayları belirlemek', 'Metni ezberlemek', 'Ayrıntıları çoğaltmak', 'Başlığı değiştirmek']),
  A('ozetifade', 'Bayram geleneklerimizi iki cümleyle özetle. İkinci cümleyi bir özet ifadesiyle başlat.', [[4, 'Özet ifadesi', ['kisacasi', 'ozetle', 'sonuc olarak', 'ozet olarak'], 1], [3, 'Bayram gelenekleri', ['ziyaret', 'el op', 'seker', 'bayramlas', 'kus', 'baris', 'ikram'], 1], [3, 'İki cümle', ['^\\.[\\s\\S]*\\.'], 1]], 'Bayramda büyüklerimizi ziyaret eder, ellerini öper, küslerle barışırız. Kısacası bayramlar sevgi ve kardeşlik günleridir.')
], [['BAYRAM', 'Kutlanan önemli gün'], ['BAYRAMLIK', 'Bayramda giyilen yeni giysi'], ['İKRAM', 'Misafire sunulan yiyecek'], ['ŞEKER', 'Tatlı yiyecek'], ['ZİYARET', 'Birini görmeye gitme'], ['ÖZET', 'Kısa anlatım']]);

MET5(TEMA54, 't4m3', 'Misafir Odası', '2. kitap, s. 31–45', ['zamir', 'gereksiz', 'karsilastirma'], [
  M('zamir', '“Ninem misafirleri karşıladı. Onlara kahve yaptı.” cümlelerinde “onlara” sözcüğü neyin yerini tutar?', ['misafirlerin', 'ninemin', 'kahvenin', 'odanın']),
  M('zamir', 'Hangi cümlede “bu” sözcüğü ismin yerini tutmuştur?', ['Bu, ninemin halısı.', 'Bu oda çok büyük.', 'Bu çay çok sıcak.', 'Bu misafir dedemin arkadaşı.']),
  T('zamir', 'İsmin yerini tutan sözcükler, aynı ismin tekrar edilmesini önler.', true),
  M('gereksiz', 'Hangi cümlede gereksiz sözcük kullanılmıştır?', ['Kitabı geri iade etti.', 'Kitabı iade etti.', 'Kitabı geri verdi.', 'Kitabı kütüphaneye götürdü.']),
  M('gereksiz', '“Yaklaşık yirmi kadar misafir geldi.” cümlesinde hangi sözcük gereksizdir?', ['kadar (ya da yaklaşık)', 'misafir', 'geldi', 'yirmi']),
  Y('gereksiz', 'Gereksiz sözcüğü çıkararak yazınız: “Sonunda nihayet misafirler geldi.”', ['Sonunda misafirler geldi.', 'Nihayet misafirler geldi.'], ''),
  M('deyim', 'Misafiri karşılarken hangi söz söylenir?', ['Hoş geldiniz.', 'Geçmiş olsun.', 'Kolay gelsin.', 'Başınız sağ olsun.']),
  M('karsilastirma', 'Hangi cümlede farklılık bildirilmiştir?', ['Eskiden misafir odası ayrıydı, oysa şimdi oturma odası kullanılıyor.', 'Misafire hem eskiden hem şimdi saygı gösterilir.', 'Ninem de annem gibi misafirleri sever.', 'İki oda aynı büyüklükte.']),
  T('karsilastirma', '“gibi” sözcüğü benzerlik bildirebilir.', true),
  A('zamir', 'Bir misafirliği anlatan iki cümle yaz. İkinci cümlede ismin yerini tutan bir sözcük kullan.', [[4, 'İsmin yerini tutan sözcük', ['=o', '=ona', '=onu', '=onlar', '=onlara', '=onun', '=biz', '=bize', '=herkes', '=hepsi'], 1], [3, 'Misafirlik', ['misafir', 'konuk', 'ikram', 'cay', 'geldi', 'ziyaret'], 1], [3, 'İki cümle', ['^\\.[\\s\\S]*\\.'], 1]], 'Bayramda amcamlar bize misafir geldi. Onlara baklava ikram ettik.')
], [['MİSAFİR', 'Konuk'], ['KONUK', 'Misafir'], ['ODA', 'Evin bölümlerinden biri'], ['HALI', 'Yere serilen dokuma'], ['İKRAM', 'Sunulan yiyecek içecek'], ['SOFRA', 'Yemek yenen yer']]);

MET5(TEMA54, 't4m4', 'Çömlekçilik', '2. kitap, s. 46–60', ['karsilastirma', 'mani', 'ozet'], [
  M('karsilastirma', 'Hangi cümlede benzerlik bildirilmiştir?', ['Testi de çömlek gibi kilden yapılır.', 'Testi çömlekten daha uzundur.', 'Çömlek geniş, oysa testi dardır.', 'Testinin ağzı dardır.']),
  M('karsilastirma', 'Hangi sözcük farklılık bildirir?', ['oysa', 'gibi', 'kadar', 'aynı']),
  T('karsilastirma', 'Karşılaştırma yaparken iki varlığı aynı ölçütle ele almak gerekir.', true),
  M('ozet', 'Çömlek yapımının doğru sırası hangisidir?', ['Kil hazırlanır → çarkta şekil verilir → kurutulur → fırında pişirilir', 'Fırında pişirilir → kil hazırlanır → kurutulur → çarkta şekil verilir', 'Kurutulur → fırında pişirilir → kil hazırlanır → şekil verilir', 'Çarkta şekil verilir → kil hazırlanır → pişirilir → kurutulur']),
  M('sozvar', 'Çömlek yapımında kullanılan toprağa ne ad verilir?', ['kil', 'kum', 'taş', 'çakıl']),
  M('mani', 'Mânilerde uyak düzeni genellikle nasıldır?', ['a-a-x-a', 'a-b-a-b', 'a-b-c-d', 'x-x-x-x']),
  M('mani', 'Mâniler genellikle kaç dizeden oluşur?', ['Dört', 'İki', 'Altı', 'On']),
  T('mani', 'Mâniler halk arasında sözlü olarak söylenerek yaşar.', true),
  Y('mani', 'Dört dizelik, yedi heceli, a-a-x-a uyaklı halk şiirine ne ad verilir?', ['mâni', 'mani'], ''),
  A('karsilastirma', 'Çömlek ile cam bardağı iki cümleyle karşılaştır. Bir benzerlik ve bir farklılık yaz.', [[4, 'Benzerlik', ['gibi', 'ikisi de', 'benzer', 'ayni', 'kadar'], 1], [4, 'Farklılık', ['oysa', 'ama', 'fakat', 'daha', 'farkli', '=ise'], 1], [2, 'Konuyla ilgili', ['comlek', 'bardak', 'cam', 'kil'], 1]], 'Çömlek de cam bardak gibi içine bir şey koymaya yarar. Ama çömlek kilden, bardak ise camdan yapılır.')
], [['ÇÖMLEK', 'Topraktan yapılmış kap'], ['KİL', 'Çömlek yapılan toprak'], ['ÇARK', 'Kili döndüren araç'], ['FIRIN', 'Pişirme yeri'], ['TESTİ', 'Dar ağızlı su kabı'], ['USTA', 'İşini iyi bilen kişi']]);
/* =====================================================================
   5. SINIF – 5. TEMA: İLETİŞİM VE SOSYAL İLİŞKİLER (2. kitap, s. 68–111)
   Program: büyük harflerin yazımı (Ç, D, E, F) · tırnak işareti
   cümleleri kendi ifadeleriyle yeniden kurma · anlamca çelişen sözcükler
   zaman ifade eden bağlantı ifadeleri (öncelik-sonralık, eş zamanlılık)
   söz sanatları · açık ve örtük ifadeler · çıkarım, yorum, özetleme
   ===================================================================== */
var TEMA55 = { no: 5, ad: 'İletişim ve Sosyal İlişkiler' };
Object.assign(KONULAR, {
  buyukharf3: { a: 'Büyük harfler: kurum, eser ve tarih adları', g: 'Yazım', kz: 'T.Y.5.16 Büyük harflerin yazımına ilişkin kuralları (Ç, D, E, F) uygular.', on: 'Kurum ve kuruluş adları (Sultan Çiftliği Ortaokulu), kitap, dergi, gazete ve eser adları (Küçük Prens), belirli tarih bildiren ay ve gün adları (23 Nisan 2026 Perşembe), bayram ve özel gün adları (Ramazan Bayramı, Öğretmenler Günü) büyük harfle başlar.' },
  tirnak: { a: 'Tırnak işareti', g: 'Noktalama', kz: 'T.Y.5.16 Tırnak işaretini işlevine uygun kullanır.', on: 'Başka birinden ya da bir yazıdan aynen aktarılan sözler tırnak içine alınır: Annem “Kapıyı kapat.” dedi. Özellikle vurgulanmak istenen sözler de tırnak içinde yazılabilir.' },
  yenidenkur: { a: 'Cümleyi kendi sözleriyle anlatma', g: 'Anlatım', kz: 'DYS.5 Cümleleri kendi ifadeleriyle yeniden kurar.', on: 'Anlamı koruyarak cümleyi başka sözcüklerle anlat: eş anlamlı kelime kullan, sırayı değiştir, uzun cümleyi ikiye böl, ama anlamı değiştirme.' },
  celiski: { a: 'Anlamca çelişen sözcükler', g: 'Anlatım', kz: 'DYS.5 Anlamca çelişen sözcükleri bir arada kullanmaz.', on: 'Kesinlik ile olasılık (kesinlikle… galiba), olumluluk ile olumsuzluk (hiç… herkes geldi), geçmiş ile gelecek (dün… gideceğim) bir arada kullanılmaz.' },
  zamanbag: { a: 'Öncelik-sonralık bildiren ifadeler', g: 'Anlatım', kz: 'DYS.5 Zaman ifade eden bağlantı ifadelerini (öncelik-sonralık) kullanır.', on: 'ilk olarak, ilk önce, önce, öncelikle, ardından, sonra, son olarak, sonunda: olayların ve işlemlerin sırasını gösterir.' },
  eszaman: { a: 'Eş zamanlılık bildiren ifadeler', g: 'Anlatım', kz: 'DYS.5 Zaman ifade eden bağlantı ifadelerini (eş zamanlılık) kullanır.', on: 'aynı anda, aynı zamanda, bu sırada, bir yandan… bir yandan…, derken, hem… hem…: iki olayın aynı zamanda olduğunu gösterir.' },
  sanat: { a: 'Söz sanatları', g: 'Anlatım', kz: 'T.O.5.18 Metindeki söz sanatlarını belirler.', on: 'Benzetme: bir şeyi “gibi” ile başka bir şeye benzetmek. Kişileştirme: varlıklara insan özelliği vermek. Konuşturma: insan dışındaki varlıkları konuşturmak.' },
  acikortuk: { a: 'Açık ve örtük ifade', g: 'Anlatım', kz: 'T.K.5 / T.Y.5 Konuşma ve yazmada açık ve örtük ifadeler kullanır.', on: 'Açık ifade düşünceyi doğrudan söyler: “Gürültü yapmayın.” Örtük ifade dolaylı söyler, okur anlamı çıkarır: “Bebek az önce uyudu.”' }
});

/* ----------------------------- KONU KARTLARI ----------------------------- */
KONU_DERS.buyukharf3 = { a: 'Büyük harfler: kurum, eser, tarih', ik: '🏫', kartlar: [
  dKart('Kurumlar, eserler, özel günler', ['mutlu', 'Okulumuzun adı da büyük harfle başlar!'],
    `<table class="tbl5"><tr><th>Kural</th><th>Örnek</th></tr>
      <tr><td>Kurum ve kuruluş adları</td><td><i class="m">S</i>ultan <i class="m">Ç</i>iftliği <i class="m">O</i>rtaokulu, <i class="m">T</i>ürk <i class="m">D</i>il <i class="m">K</i>urumu</td></tr>
      <tr><td>Kitap, dergi, gazete, eser adları</td><td><i class="m">K</i>üçük <i class="m">P</i>rens, <i class="m">D</i>ede <i class="m">K</i>orkut <i class="m">H</i>ikâyeleri</td></tr>
      <tr><td>Belirli tarih bildiren ay ve gün adları</td><td>23 <i class="m">N</i>isan 2026 <i class="m">P</i>erşembe</td></tr>
      <tr><td>Bayram ve özel gün adları</td><td><i class="m">R</i>amazan <i class="m">B</i>ayramı, <i class="m">Ö</i>ğretmenler <i class="m">G</i>ünü</td></tr></table>
     <div class="dikkat">Belirli bir tarih bildirmeyen ay ve gün adları küçük yazılır: “Her pazar parka gideriz.” · “Bu kasım çok yağmurlu.”</div>`,
    dSN('buyukharf3', 'Yazım doğru mu?', ['Doğru', 'Yanlış'], [['Sultan Çiftliği Ortaokulu', 0], ['her Cumartesi', 1, 'Belirli tarih bildirmiyor: her cumartesi.'], ['29 Ekim 1923', 0], ['öğretmenler günü', 1, 'Özel gün adları büyük başlar: Öğretmenler Günü.'], ['Küçük Prens', 0], ['türk dil kurumu', 1, 'Kurum adı: Türk Dil Kurumu.']]))
] };
KONU_DERS.zamanbag = { a: 'Öncelik-sonralık ifadeleri', ik: '⏩', kartlar: [
  dKart('Hangisi önce, hangisi sonra?', ['dusun', 'Bir işi anlatırken sırayı göstermezsek her şey karışır!'],
    `<div class="harfler"><span>ilk olarak</span><span>ilk önce</span><span>öncelikle</span><span>önce</span><span>ardından</span><span>sonra</span><span>son olarak</span><span>sonunda</span></div>
     <div class="ornek"><b>Örnek</b><i class="m">İlk önce</i> odamızı topladık. <i class="m">Ardından</i> annemle mutfağa geçtik. <i class="m">Sonra</i> sofrayı kurduk. <i class="m">Son olarak</i> hep birlikte yemek yedik.</div>
     <div class="ipucu5">Tarif, kural, yol tarifi ve olay anlatırken bu ifadeler okurun işini kolaylaştırır.</div>`,
    dSR('zamanbag', 'Cümleleri sıralama ifadelerine göre diz.', ['İlk olarak evdeki görevleri listeledik.', 'Ardından görevleri aile üyeleri arasında paylaştırdık.', 'Sonra herkes kendi görevini yaptı.', 'Son olarak hep birlikte çay içip dinlendik.']))
] };
KONU_DERS.tirnak = { a: 'Tırnak işareti', ik: '❝', kartlar: [
  dKart('Aynen aktarılan sözler', ['mutlu', 'Birinin söylediğini kelimesi kelimesine aktarıyorsan tırnak aç!'],
    `<div class="kural">1. Başka birinden ya da bir yazıdan <b>aynen aktarılan sözler</b> tırnak içine alınır: Dedem <i class="k">“</i>Tatlı ye, tatlı konuş.<i class="k">”</i> derdi.</div>
     <div class="kural">2. Özellikle <b>vurgulanmak</b> istenen sözler tırnak içinde yazılabilir: Bu yıl sınıfımızın sloganı <i class="k">“</i>paylaşmak<i class="k">”</i> oldu.</div>
     <div class="dikkat">Aktarılan söz cümle bitiyorsa noktası tırnağın içinde kalır: “Hoş geldiniz.” dedi. Tırnaktan sonra gelen ek kesmeyle ayrılır: “Küçük Prens”i okudum.</div>`,
    dMC('tirnak', 'Hangi cümlede tırnak işareti doğru kullanılmıştır?', ['Öğretmenimiz “Kitap okumak bizi büyütür.” dedi.', 'Öğretmenimiz kitap “okumak” bizi büyütür dedi.', '“Öğretmenimiz” kitap okumak bizi büyütür dedi.', 'Öğretmenimiz kitap okumak bizi büyütür. “dedi”'], ['Doğru: aktarılan söz tırnak içinde.', 'Aktarılan sözün tamamı tırnak içinde olmalı.', 'Konuşanın adı tırnak içine alınmaz.', 'Tırnak, aktarılan sözü kapsamalı.']))
] };
KONU_DERS.yenidenkur = { a: 'Kendi sözlerimle anlatma', ik: '🔄', kartlar: [
  dKart('Anlamı koru, sözcükleri değiştir', ['dusun', 'Bir cümleyi kendi sözlerinle anlatabiliyorsan onu gerçekten anlamışsın demektir.'],
    `<div class="kural">Cümleyi yeniden kurarken: 1. Eş anlamlı sözcük kullan. 2. Sözcüklerin sırasını değiştir. 3. Uzun cümleyi ikiye böl. 4. <b>Anlamı asla değiştirme.</b></div>
     <div class="ornek"><b>Örnek</b>Asıl cümle: Komşularımızla iyi geçinirsek mahallemizde huzur olur.<br>Yeniden kurulmuş: Mahallemizin huzurlu olması, komşularımızla iyi ilişkiler kurmamıza bağlıdır.</div>
     <div class="dikkat">Anlamı değiştiren dönüşüm yanlıştır: “Komşularımızla hiç görüşmezsek mahallemiz huzurlu olur.” ✗</div>`,
    dMC('yenidenkur', '“Sabır acıdır, meyvesi tatlıdır.” sözünü <b>anlamı değiştirmeden</b> anlatan cümle hangisidir?', ['Beklemek zor olsa da sonunda güzel sonuçlar verir.', 'Sabırlı olmak hiçbir işe yaramaz.', 'Meyveler acı olur.', 'Tatlı yiyecekler sabırla yenmelidir.'], ['Doğru: anlam korunmuş, sözcükler değişmiş.', 'Anlam tersine çevrilmiş.', 'Gerçek anlama takılmış; mecaz anlam kaybolmuş.', 'Anlam bozulmuş.']))
] };
KONU_DERS.sanat = { a: 'Söz sanatları', ik: '🎨', kartlar: [
  dKart('Benzetme, kişileştirme, konuşturma', ['mutlu', 'Yazarlar sözcüklerle resim yapar!'],
    `<div class="kural"><b>Benzetme:</b> Bir varlığı, ortak bir özelliği bakımından başka bir varlığa benzetmek. Genellikle “gibi, kadar” kullanılır: Gönlü <i class="m">gül gibi</i> açıldı.</div>
     <div class="kural"><b>Kişileştirme:</b> İnsan dışındaki varlıklara insana özgü özellikler vermek: Gül <i class="k">utanıp</i> kızardı.</div>
     <div class="kural"><b>Konuşturma:</b> İnsan dışındaki varlıkları konuşturmak: Gül, “Beni koparma, solarım.” <i class="k">dedi</i>.</div>
     <div class="ipucu5">Konuşturma varsa kişileştirme de vardır; çünkü konuşmak insana özgüdür. Ama her kişileştirmede konuşturma olmaz.</div>`,
    dSN('sanat', 'Hangi söz sanatı var?', ['Benzetme', 'Kişileştirme', 'Konuşturma'], [['Dostluk, kökleri derin bir çınar gibidir.', 0], ['Rüzgâr, gülün kulağına bir şey fısıldadı.', 1], ['Bülbül, “Gülü incitme!” diye öttü.', 2], ['Gözleri yıldız gibi parlıyordu.', 0], ['Yaprak, dalından ayrılınca ağladı.', 1]]))
] };
KONU_DERS.celiski = { a: 'Anlamca çelişen sözcükler', ik: '🚫', kartlar: [
  dKart('Bu cümlede bir tuhaflık var!', ['sasir', '“Kesinlikle galiba geleceğim.” Hem kesin hem tahmin olur mu?'],
    `<div class="kural">Anlamca birbiriyle çelişen sözcükler aynı cümlede kullanılmaz.</div>
     <table class="tbl5"><tr><th>Yanlış</th><th>Neden?</th><th>Doğru</th></tr>
      <tr><td>Kesinlikle galiba gelir.</td><td>kesinlik + tahmin</td><td>Kesinlikle gelir. / Galiba gelir.</td></tr>
      <tr><td>Dün sinemaya gideceğim.</td><td>geçmiş + gelecek</td><td>Yarın sinemaya gideceğim.</td></tr>
      <tr><td>Sınıfta hiç kimse yoktu, herkes konuşuyordu.</td><td>yokluk + varlık</td><td>Sınıfta herkes konuşuyordu.</td></tr></table>`,
    dIS('celiski', 'Cümlede çelişkiye yol açan sözcüğe dokun.', 'Komşumuz {mutlaka} belki yarın gelir. Annem {dün} pazara gidecek. Kardeşim bu yemeği {hiç} her zaman sever.', '“mutlaka” ile “belki”, “dün” ile “gidecek”, “hiç” ile “her zaman” çelişir.'))
] };
KONU_DERS.eszaman = { a: 'Eş zamanlılık ifadeleri', ik: '⏱️', kartlar: [
  dKart('Aynı anda olanlar', ['mutlu', 'Bir yandan çay demleniyor, bir yandan sohbet ediliyor…'],
    `<div class="harfler"><span>aynı anda</span><span>aynı zamanda</span><span>bu sırada</span><span>bir yandan… bir yandan…</span><span>derken</span><span>hem… hem…</span></div>
     <div class="ornek"><b>Örnek</b>Nergis Teyze <i class="m">bir yandan</i> çiçeklerini suluyor, <i class="m">bir yandan</i> bize masal anlatıyordu. <i class="m">Bu sırada</i> kapı çaldı.</div>
     <div class="dikkat">“önce, sonra” olayları sıraya koyar; “bu sırada, aynı anda” ise olayların birlikte olduğunu gösterir.</div>`,
    dSN('eszaman', 'İfade sıra mı bildiriyor, eş zamanlılık mı?', ['Öncelik-sonralık', 'Eş zamanlılık'], [['ardından', 0], ['bu sırada', 1], ['son olarak', 0], ['aynı anda', 1], ['bir yandan… bir yandan…', 1], ['ilk önce', 0]]))
] };
KONU_DERS.acikortuk = { a: 'Açık ve örtük ifade', ik: '🔍', kartlar: [
  dKart('Doğrudan mı, dolaylı mı?', ['dusun', 'Bazen insanlar ne demek istediklerini açıkça söylemez; ipucu verir.'],
    `<table class="tbl5"><tr><th>Açık ifade</th><th>Örtük ifade</th></tr>
      <tr><td>Gürültü yapmayın.</td><td>Bebek az önce uyudu.</td></tr>
      <tr><td>Bana yardım eder misin?</td><td>Bu kutular çok ağır…</td></tr>
      <tr><td>Üşüyorum, pencereyi kapat.</td><td>Buralar epey serinledi.</td></tr></table>
     <div class="kural">Örtük ifadede anlamı okur ya da dinleyici <b>çıkarır</b>. Bu yüzden örtük ifadeleri anlamak için ipuçlarına dikkat ederiz.</div>`,
    dSN('acikortuk', 'İfade açık mı, örtük mü?', ['Açık', 'Örtük'], [['Lütfen kapıyı kapat.', 0], ['Kapı açık kalmış, içerisi buz gibi oldu.', 1], ['Seni çok özledim.', 0], ['Bahçedeki salıncak hep seni bekliyor.', 1], ['Ödevini şimdi bitir.', 0]]))
] };

/* ----------------------------- METİNLER ----------------------------- */
DERS.t5m1 = { ik: '🏠', kart: ['buyukharf3', 'zamanbag'],
  giris: '“Ev” bir yuvayı yuva yapan şeylerin duvarlar değil, içindeki insanlar arasındaki sevgi ve paylaşım olduğunu düşündürüyor. Kurum ve eser adlarının yazımını, sıra bildiren ifadeleri öğreneceğiz.',
  strateji: [
    dSK('❓', 'Strateji: Soru sorarak oku', 'Okumadan, okurken, okuduktan sonra', `<div class="kural">Okumadan önce: “Başlık bana ne düşündürüyor?” · Okurken: “Neden böyle oldu?” · Okuduktan sonra: “Yazar bana ne anlatmak istedi?”</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Başlık tek kelime: ‘Ev’. Ev bir bina mı, yoksa bir aile mi? Okurken bu sorunun cevabını arayacağım.”</div>`, ['dusun', 'Soru soran okur, metinle konuşur.']),
    dTH('tahmin', bAF(R5.t5, '🏠', 'Okuma metni', 'Ev', 'Bir kapı, bir pencere ve bir sofra'), 'Sence bu metinde “ev” sözcüğü neyi anlatıyor olabilir?', ['Sevginin ve paylaşmanın olduğu bir yuvayı', 'Satılık bir binayı', 'Bir mimarlık okulunu', 'Bir inşaat makinesini'], 'Tema “İletişim ve Sosyal İlişkiler”; bu da evin içindeki ilişkileri düşündürür.'),
    dHR('anahtar', 'kavram', '🏠 Ev', 'Bir evi “yuva” yapan şeyleri kavram haritasına yerleştir.', ['Duygu=sevgi', 'Davranış=paylaşma', 'Sorumluluk=yardımlaşma', 'İletişim=sohbet'], ['beton', 'kira'])
  ],
  alistirma: [
    dKN('cikarim', bCUM('Bizim Ev', ['Bizim ev büyük değildir; iki odası, küçük bir mutfağı vardır.', 'Akşamları hep birlikte sofraya otururuz.', 'Babam günün nasıl geçtiğini sorar, annem dinler, kardeşim güldürür.', 'Bence evimizi güzel yapan, odaların sayısı değil, sofradaki sohbetimizdir.']), 'Anlatıcıya göre evi güzel yapan nedir? Seç, sonra düşüncesini en açık söylediği cümleye dokun.', ['Aile arasındaki sohbet ve paylaşım', 'Evin çok büyük olması', 'Mutfağın küçük olması', 'Odaların sayısı'], 3, 'Son cümlede anlatıcı düşüncesini açıkça söylüyor.'),
    dIS('buyukharf3', '<b>Yanlışlıkla küçük</b> yazılmış sözcüklere dokun.', 'Kardeşim Sultan Çiftliği {ortaokulu}’nda okuyor. Bu ay “Küçük {prens}” kitabını okudu. 23 {nisan}’da okulda gösteri var.', 'Kurum adı (Ortaokulu), eser adı (Prens) ve belirli tarih bildiren ay adı (Nisan) büyük harfle başlar.'),
    dBS('buyukharf3', 'Doğru yazımı seç.', 'Babam [[Türk Kızılay|türk kızılay|Türk kızılay]] gönüllüsüdür. Her [[cumartesi|Cumartesi|CUMARTESİ]] kan bağışı noktasında çalışır. [[Öğretmenler Günü|öğretmenler günü|Öğretmenler günü]] için kart hazırladık.', 'Kurum adları ve özel gün adları büyük harfle başlar; belirli tarih bildirmeyen gün adları küçük yazılır.'),
    dSR('zamanbag', 'Evde yapılacak bir işi sıra ifadelerine göre diz.', ['İlk önce sofraya örtüyü serdik.', 'Ardından tabakları ve çatalları yerleştirdik.', 'Sonra annem yemeği getirdi.', 'Sonunda hep birlikte afiyetle yedik.']),
    dBS('zamanbag', 'Uygun sıra ifadesini seç.', '[[İlk olarak|Son olarak|Sonunda]] odanı havalandır. [[Ardından|İlk önce|Öncelikle]] yatağını topla. [[Son olarak|İlk olarak|Önce]] masanı düzenle.', 'İşlemlerin sırası: ilk olarak → ardından → son olarak.'),
    dAC('zamanbag', 'Evde bir gün içinde yaptığın üç işi sırayla anlat. En az iki sıra ifadesi kullan.', [[3, 'Sıra ifadeleri', ['ilk olarak', 'ilk once', 'oncelikle', 'once', 'ardindan', 'sonra', 'son olarak', 'sonunda'], 2], [2, 'Ev işleri', ['oda', 'sofra', 'bulasik', 'yatak', 'cop', 'cicek', 'yardim', 'topla'], 1]], 'İlk olarak sabah yatağımı topladım. Ardından annemle kahvaltı sofrasını kurdum. Son olarak akşam çiçekleri suladım.')
  ],
  yazma: { baslik: 'Evimizin kuralları', baslikIste: true, gorev: '<p>Ailenle birlikte uyguladığınız ya da uygulamak istediğiniz <b>ev kurallarını</b> anlatan bir metin yaz. İlk satıra başlık koy. Kuralları sırayla anlat; en az üç <b>öncelik-sonralık ifadesi</b> kullan. Metninde bir kurum ya da özel gün adı geçiyorsa <b>büyük harfle</b> yaz.</p>',
    plan: { okur: [['Ailem', 'Buzdolabına asılacak'], ['Sınıf arkadaşlarım', 'Örnek olsun']], fikir: ['Sabah düzeni', 'Yemek saatleri', 'Ev işlerinde paylaşım', 'Ekran süresi', 'Sohbet zamanı', 'Uyku saati'], en: 4, not: 'Kural metinleri kısa, açık ve sıralı olur. Her kural bir cümle olsun.' },
    taslak: { min: 40, cumle: 5, kelAd: 'Sıra ifadeleri', kelimeler: ['ilk olarak', 'ilk önce', 'öncelikle', 'ardından', 'sonra', 'son olarak', 'sonunda'], kelEn: 3, baslatici: ['İlk olarak', 'Ardından', 'Sonra', 'Akşamları', 'Son olarak'] },
    ozk: ['Başlık yazdım.', 'Kuralları sırayla yazdım.', 'En az üç sıra ifadesi kullandım.', 'Her kuralı açık bir cümleyle yazdım.', 'Yazım ve noktalamayı kontrol ettim.'], dilAd: 'Dil: öncelik-sonralık ifadeleri',
    model: 'Mutlu Evin Kuralları\nİlk olarak sabahları herkes kendi yatağını toplar. Ardından kahvaltıyı birlikte hazırlar ve birlikte yeriz. Akşam yemeğinden sonra bulaşıkları sırayla yıkarız. Sonra ekranları kapatır, günümüzü birbirimize anlatırız. Son olarak saat dokuzda herkes odasına çekilir. Bu kuralları Aile Günü’nde hep birlikte belirledik.' }
};

DERS.t5m2 = { ik: '🍯', kart: ['tirnak', 'yenidenkur'],
  giris: '“Tatlı Günler” geçmişte yaşanmış güzel anıları ve arkadaşlığı hatırlatıyor. Başkalarının sözlerini aktarırken tırnak işaretini kullanacak, cümleleri kendi sözlerimizle anlatmayı öğreneceğiz.',
  strateji: [
    dSK('📝', 'Strateji: Kendi sözlerinle anlat', 'Anladığını göster', `<div class="kural">Bir paragrafı okuduktan sonra kitabı kapat ve kendine anlat: “Bu paragrafta ne anlatıldı?” Kendi sözlerinle anlatabiliyorsan anlamışsındır.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Paragrafta dedem, çocukken arkadaşlarıyla dere kenarında oynadıklarını, akşamları ninesinin onlara pekmezli ekmek verdiğini anlatıyor. Kendi sözlerimle: Dedemin çocukluğu doğayla iç içe ve paylaşmayla geçmiş.”</div>`, ['dusun', 'Kopyalamak değil, anlamak önemli.']),
    dMC('yenidenkur', '“Çocukluk arkadaşlarımla geçirdiğim o günleri hiç unutamam.” cümlesini kendi sözleriyle doğru anlatan hangisidir?', ['Çocukken arkadaşlarımla yaşadıklarım hâlâ aklımda.', 'Çocukluk arkadaşlarımı hiç hatırlamıyorum.', 'Arkadaşlarımla yeni tanıştım.', 'Çocukluğumda hiç arkadaşım yoktu.'], ['Doğru: anlam korunmuş.', 'Anlam tersine dönmüş.', 'Anlam değişmiş.', 'Anlam değişmiş.']),
    dSN('sozvar', 'Sözcük ya da söz hangi duyguyu çağrıştırıyor?', ['Özlem', 'Mutluluk'], [['eski günler', 0], ['kahkaha', 1], ['hatıra', 0], ['bayram sevinci', 1], ['geride kalan yıllar', 0]])
  ],
  alistirma: [
    dBS('tirnak', 'Doğru noktalama işaretini seç.', 'Dedem bana [[“|(|-]]Dostluk, tatlı bir bal gibidir.[[”|)|-]] dedi. Ben de ona [[“|(|—]]Senin en yakın arkadaşın kimdi?[[”|)|—]] diye sordum.', 'Aynen aktarılan sözler tırnak içine alınır.'),
    dIS('tirnak', 'Tırnak içine alınması gereken sözün <b>ilk kelimesine</b> dokun.', 'Annem gülümseyerek {Eskiden} bayramlar daha kalabalık olurdu. dedi. Ben de bunu not ettim.', '“Eskiden bayramlar daha kalabalık olurdu.” annemin aynen aktarılan sözüdür.'),
    dMC('tirnak', 'Hangi cümlede tırnak işareti <b>vurgulamak</b> için kullanılmıştır?', ['Bu yılın sözcüğü “paylaşmak” oldu.', 'Ninem “Gel otur yanıma.” dedi.', 'Öğretmen “Sessiz olun.” dedi.', 'Kardeşim “Acıktım.” dedi.'], ['Doğru: bir sözcük vurgulanmak için tırnağa alınmış.', 'Aktarılan söz.', 'Aktarılan söz.', 'Aktarılan söz.']),
    dSN('yenidenkur', 'Cümle asıl cümlenin anlamını koruyor mu? Asıl cümle: <b>“Arkadaşlarımla her yaz köyde buluşurduk.”</b>', ['Anlam korunmuş', 'Anlam değişmiş'], [['Yaz gelince arkadaşlarımla hep köyde bir araya gelirdik.', 0], ['Arkadaşlarımla yalnızca bir kez köyde buluştuk.', 1], ['Her yaz köy, arkadaşlarımla buluşma yerimizdi.', 0], ['Kışın şehirde arkadaşlarımla buluşurduk.', 1]]),
    dKN('cikarim', bCUM('Tatlı Bir Anı', ['Komşumuz Ali Amca her pazar bize lokma getirirdi.', 'Lokmaları paylaşırken bütün mahalle kapının önünde toplanırdı.', 'Ali Amca, “Tatlı yiyelim, tatlı konuşalım.” derdi.', 'O günlerden bana kalan en tatlı şey, lokmalar değil o sohbetlerdi.']), 'Anlatıcıya göre o günlerden geriye kalan en değerli şey nedir? Seç, sonra cümleye dokun.', ['Komşularla yapılan sohbetler', 'Lokmaların tadı', 'Pazar günleri', 'Ali Amca’nın evi'], 3, 'Son cümlede anlatıcı “en tatlı şey… o sohbetlerdi” diyor.'),
    dAC('tirnak', 'Bir aile büyüğünün sana söylediği güzel bir sözü aktar. Sözü tırnak içinde yaz, sonra bu sözü kendi cümlelerinle açıkla.', [[2, 'Tırnak işareti', ['^"[^"]{3,}"'], 1], [2, 'Kendi sözleriyle açıklama', ['yani', 'demek', 'anlatmak ist', 'bence', 'anlami'], 1], [1, 'Kişi belirtme', ['dede', 'nine', 'anne', 'baba', 'teyze', 'amca', 'hala', 'dayi'], 1]], 'Ninem bana “Komşu komşunun külüne muhtaçtır.” dedi. Yani insanlar her zaman birbirine ihtiyaç duyar, bu yüzden komşularımızla iyi geçinmeliyiz.')
  ],
  yazma: { baslik: 'Röportaj: Bir büyüğümün tatlı günleri', baslikIste: true, gorev: '<p>Bir aile büyüğünle onun çocukluğu hakkında konuştuğunu düşün ve kısa bir <b>röportaj</b> yaz. İlk satıra başlık koy. Sorduğun soruları ve aldığın cevapları yaz. Cevaplardan en az birini <b>tırnak içinde</b> aynen aktar, birini de <b>kendi sözlerinle</b> anlat.</p>',
    plan: { okur: [['Sınıf panosu', 'Arkadaşlarım okuyacak'], ['Ailem', 'Anı olarak saklanacak']], fikir: ['Kimle konuştum?', 'Çocukken hangi oyunları oynamış?', 'Bayramları nasıl geçmiş?', 'En sevdiği arkadaşı', 'Bugünle farkı', 'Bana verdiği öğüt'], en: 4, not: 'Röportajda soru ve cevaplar açıkça ayrılır. Aynen aktarılan sözler tırnak içinde yazılır.' },
    taslak: { min: 50, cumle: 6, kelAd: 'Aktarma sözleri', kelimeler: ['dedi', 'anlattı', 'söyledi', 'diye', 'yani'], kelEn: 2, baslatici: ['Dedemle', 'Ona', 'Dedem gülerek', 'Yani', 'Son olarak'], kontrol: [['Bir sözü tırnak içinde aktardın', '[“"][^”"]{3,}[”"]', 1]] },
    ozk: ['Başlık yazdım.', 'Kimle konuştuğumu belirttim.', 'Sorularımı ve cevapları yazdım.', 'Bir sözü tırnak içinde aktardım.', 'Bir cevabı kendi sözlerimle anlattım.'], dilAd: 'Dil: tırnak işareti ve aktarma',
    model: 'Dedemin Tatlı Günleri\nDün dedemle onun çocukluğu hakkında konuştum. Ona çocukken hangi oyunları oynadığını sordum. Dedem gülerek “Bizim oyuncağımız yoktu, dere kenarında taşlarla oynardık.” dedi. Bayramları nasıl geçirdiklerini de sordum. Anlattıklarına göre bütün köy birlikte bayramlaşır, çocuklar kapı kapı dolaşırmış. Yani o zamanlar herkes birbirine çok yakınmış. Son olarak bana “Dostlarına iyi bak.” diye öğüt verdi.' }
};

DERS.t5m3 = { ik: '🌹', kart: ['sanat', 'celiski'],
  giris: '“Gülü İncitme Gönül” başlığıyla kimsenin kalbini kırmamamız gerektiğini düşündürüyor. Söz sanatlarını keşfedecek, çelişkili sözcüklerden kaçınmayı öğreneceğiz.',
  strateji: [
    dSK('🎨', 'Strateji: Görselleştir', 'Sözcükleri resme dönüştür', `<div class="kural">Okurken gözlerini kapat ve sor: 1. Ne görüyorum? 2. Ne duyuyorum? 3. Ne hissediyorum?</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“<i>Gönül, incecik yapraklı bir gül gibidir</i> cümlesini okuyunca dokununca hemen buruşan, narin bir gül görüyorum. Demek ki yazar gönlün de çabuk incinebileceğini anlatıyor.”</div>`, ['dusun', 'Benzetmeler, bize görmediğimizi gösterir.']),
    dMC('sanat', '“Gönül, incecik yapraklı bir gül gibidir.” cümlesinde gönül ile gül arasındaki ortak özellik nedir?', ['İkisinin de kolay incinebilmesi', 'İkisinin de kırmızı olması', 'İkisinin de dikenli olması', 'İkisinin de bahçede olması'], ['Doğru: narinlik, kolay incinme.', 'Gönlün rengi yoktur.', 'Benzetme bu yönden yapılmamış.', 'Gönül bahçede değildir.']),
    dES('deyim', 'Sözü anlamıyla eşleştir.', [['gönül kırmak', 'birini üzmek'], ['gönlünü almak', 'üzdüğü birini sevindirmek'], ['gönül vermek', 'çok sevmek'], ['gönlü olmak', 'istemek, razı olmak']])
  ],
  alistirma: [
    dSN('sanat', 'Hangi söz sanatı kullanılmış?', ['Benzetme', 'Kişileştirme', 'Konuşturma'], [['Sözlerin, bir bal gibi tatlıydı.', 0], ['Gül, dikeniyle kendini savundu.', 1], ['Gül, “Bana dokunma!” dedi.', 2], ['Kalbi kuş kadar hafifledi.', 0], ['Bahçedeki çiçekler bizi gülümseyerek karşıladı.', 1]]),
    dIS('sanat', '<b>Kişileştirme</b> yapılan sözcüklere dokun.', 'Sabah olunca güller {uyandı}. Rüzgâr, yaprakları {okşadı}. Güneş bahçeye {gülümsedi}.', 'Uyanmak, okşamak, gülümsemek insana özgü davranışlardır; güllere, rüzgâra ve güneşe verilmiştir.'),
    dIS('celiski', 'Çelişkiye yol açan sözcüğe dokun.', 'Arkadaşımın kalbini {kesinlikle} galiba kırmadım. {Yarın} ona bir çiçek aldım. Sınıfta {hiç} herkes ona sarıldı.', '“kesinlikle-galiba”, “yarın-aldım”, “hiç-herkes” anlamca çelişir.'),
    dBS('celiski', 'Cümleyi çelişkisiz tamamla.', 'Dün arkadaşımla [[barıştım|barışacağım|barışırım]]. Bu sorunu [[mutlaka|belki de mutlaka|galiba kesinlikle]] çözeceğiz. Sınıfta [[herkes|hiç kimse|hiçbiri]] onu alkışladı.', '“Dün” geçmiş zamanla, “mutlaka” kesinlikle, “herkes alkışladı” olumlu yüklemle uyumludur.'),
    dKN('cikarim', bCUM('Kırılan Gönül', ['Teneffüste Can, Defne’nin resmine “Çok kötü olmuş!” dedi.', 'Defne hiçbir şey söylemedi ama resmini çantasına sakladı.', 'Ertesi gün Can, Defne’ye kendi çizdiği bir gül resmi uzattı.', '“Dün seni üzdüm, özür dilerim.” dedi; Defne de gülümsedi.']), 'Defne’nin üzüldüğünü <b>örtük</b> biçimde gösteren cümle hangisidir? Seç, sonra cümleye dokun.', ['Defne üzülmüştür.', 'Defne sevinmiştir.', 'Defne kızmamıştır.', 'Defne resmini beğenmiştir.'], 1, 'Defne “üzüldüm” demiyor; ama sessiz kalıp resmini saklaması üzüldüğünü gösteriyor.'),
    dAC('sanat', 'Dostluğu bir varlığa benzeten bir cümle ve bir çiçeği kişileştiren bir cümle yaz.', [[2, 'Benzetme', ['gibi', 'kadar'], 1], [2, 'Kişileştirme', ['gulumse', 'aglad', 'uyandi', 'konustu', 'dedi', 'selamla', 'soyledi', 'bekledi', 'sarild', 'utandi', 'fisild'], 1], [1, 'Dostluk ya da çiçekle ilgili', ['dost', 'arkadas', 'cicek', 'gul', 'papatya', 'lale'], 1]], 'Dostluk, her mevsim yeşil kalan bir çam gibidir. Papatya, beni görünce gülümsedi.')
  ],
  yazma: { baslik: 'Özür mektubu', baslikIste: false, gorev: '<p>Gönlünü kırdığın birine kısa bir <b>özür mektubu</b> ya da notu yaz. Neden üzüldüğünü ve bundan sonra nasıl davranacağını anlat. Duygularını anlatırken en az bir <b>benzetme</b> kullan. Cümlelerinde <b>çelişkili sözcükler</b> olmasın.</p>',
    plan: { okur: [['Bir arkadaşım', 'Samimi ve içten'], ['Kardeşim', 'Sevgi dolu']], fikir: ['Hitap', 'Ne oldu?', 'Ben ne hissettim?', 'Özür dileme', 'Bundan sonra ne yapacağım?', 'Sevgi ve kapanış'], en: 4, not: 'İçten bir özür, hatayı kabul eder, bahane üretmez ve gelecekte ne yapacağını söyler.' },
    taslak: { min: 45, cumle: 5, kelAd: 'Benzetme sözcükleri', kelimeler: ['gibi', 'kadar'], kelEn: 1, baslatici: ['Sevgili', 'Dün', 'Seni üzdüğüm için', 'Bundan sonra', 'Sevgilerimle'], kontrol: [['Hitaptan sonra virgül koydun', '(sevgili|canım|değerli|merhaba)[^\\n,]{0,25},', 1]] },
    ozk: ['Bir hitapla başladım.', 'Hatamı açıkça yazdım.', 'İçtenlikle özür diledim.', 'Bir benzetme kullandım.', 'Çelişkili sözcük kullanmadım.'], dilAd: 'Dil: benzetme ve çelişkisiz anlatım',
    model: 'Sevgili Defne, dün resmin için söylediğim sözler seni çok üzdü. Seni üzdüğüm için gerçekten özür dilerim. Sözlerim bir diken gibi gönlüne battı, şimdi bunu çok iyi anlıyorum. Aslında resmin rengârenk ve çok güzeldi. Bundan sonra konuşmadan önce düşüneceğim. Seninle yeniden birlikte resim yapmak istiyorum. Sevgilerimle, arkadaşın Can.' }
};

DERS.t5m4 = { ik: '🌼', kart: ['eszaman', 'acikortuk'],
  giris: '“Komşumuz Nergis Teyze” bir dinleme metni. Komşuluk ilişkilerini dinleyecek, aynı anda olan olayları anlatan ifadeleri ve açık-örtük anlatımı öğreneceğiz.',
  strateji: [
    dSK('👂', 'Strateji: Dinlerken özetle', 'Dinleme notu', `<div class="kural">Dinlerken üç sütunlu not al: 👤 Kimler? · ⚡ Neler oldu? · 💬 Önemli sözler</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Nergis Teyze bir yandan çiçeklerini suluyor, bir yandan da çocuklara selam veriyor. Not alıyorum: Kişi: Nergis Teyze. Olay: Çiçek suluyor, selam veriyor. Söz: ‘Komşu komşunun külüne muhtaçtır.’”</div>`, ['dusun', 'Not almak, dinlediğini unutmamayı sağlar.']),
    dTH('tahmin', bAF(R5.t5, '🌼', 'Dinleme metni', 'Komşumuz Nergis Teyze', 'Bir apartman, bir balkon ve saksı saksı çiçek'), 'Sence Nergis Teyze nasıl bir komşu olabilir?', ['Çiçekleri seven, komşularına yardım eden biri', 'Kimseyle konuşmayan biri', 'Mahalleden taşınmak isteyen biri', 'Gürültü yapan biri'], 'Görseldeki çiçekler ve “komşumuz” sözcüğündeki sıcaklık bu tahmini destekler.'),
    dSR('ozet', 'Komşuluk hikâyesi gibi bir olay dizisini sıraya koy.', ['Yeni komşular apartmana taşınır.', 'Nergis Teyze onlara hoş geldin tatlısı götürür.', 'Çocuklar Nergis Teyze’nin balkonundaki çiçeklerle ilgilenmeye başlar.', 'Bütün apartman birlikte bir bahar şenliği düzenler.'])
  ],
  alistirma: [
    dIS('eszaman', 'Eş zamanlılık bildiren ifadelere dokun.', 'Nergis Teyze {bir yandan} çay demliyor, {bir yandan} bize masal anlatıyordu. {Bu sırada} kapı çaldı. Kapıyı açtık, {derken} bütün komşular içeri doldu.', 'bir yandan… bir yandan…, bu sırada, derken olayların aynı anda ya da hemen birbirine geçerek olduğunu gösterir.'),
    dBS('eszaman', 'Uygun zaman ifadesini seç.', 'Annem yemek yaparken [[aynı anda|ilk önce|son olarak]] radyo dinliyordu. Ben ödevimi yapıyordum; [[bu sırada|ilk olarak|sonunda]] kardeşim uyudu. Nergis Teyze [[hem|önce|son]] çiçek suluyor [[hem|sonra|en]] şarkı söylüyordu.', '“aynı anda, bu sırada, hem… hem…” eş zamanlılık bildirir.'),
    dSN('acikortuk', 'Nergis Teyze’nin sözü açık mı, örtük mü?', ['Açık', 'Örtük'], [['“Çiçeklerimi sular mısınız?”', 0], ['“Bu yaz tatile gidiyorum, çiçeklerim de susuz kalacak…”', 1], ['“Kapının önüne çöp bırakmayın.”', 0], ['“Merdivenler bugün yine pek kirlenmiş.”', 1]]),
    dKN('acikortuk', bCUM('Balkonda', ['Nergis Teyze balkondan seslendi: “Çocuklar, top yine saksılarıma geldi!”', 'Çocuklar birbirine baktı.', 'Mert, “Teyzeciğim, özür dileriz, parka gidelim mi?” dedi.', 'Nergis Teyze gülümseyerek başını salladı.']), 'Nergis Teyze’nin örtük olarak ne istediği anlaşılıyor? Seç, sonra çocukların bunu anladığını gösteren cümleye dokun.', ['Çocukların başka bir yerde oynamasını', 'Çocukların daha çok top oynamasını', 'Saksıların kırılmasını', 'Çocukların balkona çıkmasını'], 2, 'Mert’in “parka gidelim mi?” demesi, çocukların örtük mesajı anladığını gösterir.'),
    dDY('eszaman', 'İfadeleri değerlendir.', [['“Bu sırada” ifadesi iki olayın aynı zamanda olduğunu gösterir.', true], ['“Son olarak” eş zamanlılık bildirir.', false, '“Son olarak” öncelik-sonralık bildirir.'], ['“Bir yandan… bir yandan…” iki işin birlikte yapıldığını anlatır.', true]]),
    dAC('acikortuk', 'Bir komşundan ricada bulunacağın bir durumu düşün. Ricanı önce açık, sonra örtük bir ifadeyle yaz.', [[2, 'Açık ifade (rica)', ['misiniz', 'misin', 'lutfen', 'rica', 'eder misiniz', 'yardim'], 1], [2, 'Örtük ifade', ['…', '...', 'keske', 'galiba', 'cok agir', 'kalacak', 'sanirim'], 1], [1, 'Komşuyla ilgili', ['komsu', 'teyze', 'amca', 'apartman', 'kapi'], 1]], 'Açık: Teyzeciğim, poşetleri taşımama yardım eder misiniz? Örtük: Teyzeciğim, bu poşetler bugün çok ağır…')
  ],
  yazma: { baslik: 'Komşuluk afişi metni', baslikIste: true, gorev: '<p>Apartmanınızda ya da mahallenizde düzenlenecek bir <b>komşuluk şenliğine</b> davet eden bir afiş metni yaz. İlk satıra etkinliğin adını başlık olarak yaz. Şenlikte aynı anda yapılacak etkinlikleri anlatırken en az iki <b>eş zamanlılık ifadesi</b> kullan. Afişinde bir de <b>örtük ifade</b> olsun.</p>',
    plan: { okur: [['Bütün komşularım', 'Davet eden, sıcak'], ['Apartman panosu', 'Kısa ve dikkat çekici']], fikir: ['Etkinliğin adı', 'Tarih ve saat', 'Yer', 'Aynı anda yapılacak etkinlikler', 'Ne getirmeli?', 'Davet cümlesi'], en: 4, not: 'Afiş metni kısa ve dikkat çekici olur. Önemli bilgileri (ne, nerede, ne zaman) unutma.' },
    taslak: { min: 50, cumle: 5, kelAd: 'Eş zamanlılık ifadeleri', kelimeler: ['aynı anda', 'aynı zamanda', 'bu sırada', 'bir yandan', 'derken', 'hem'], kelEn: 2, baslatici: ['Sevgili komşularımız,', 'Cumartesi günü', 'Bir yandan', 'Bu sırada', 'Kapımız size açık'] },
    ozk: ['Başlık olarak etkinliğin adını yazdım.', 'Tarih, saat ve yeri belirttim.', 'Eş zamanlılık ifadeleri kullandım.', 'Örtük bir ifade kullandım.', 'Yazım ve noktalamayı kontrol ettim.'], dilAd: 'Dil: eş zamanlılık ifadeleri',
    model: 'Bahar Komşuluk Şenliği\nSevgili komşularımız, 2 Mayıs Cumartesi günü saat 14.00’te apartman bahçesinde buluşuyoruz. Şenlikte bir yandan çocuklar saksılara çiçek dikecek, bir yandan büyükler çay sohbeti yapacak. Bu sırada Nergis Teyze en sevilen tatlısının tarifini anlatacak. Aynı anda bahçede müzik çalacak. Sofralarımız ne kadar kalabalık olursa o kadar neşeli olur…' }
};

/* ----------------------------- TEST SORULARI ----------------------------- */
MET5(TEMA55, 't5m1', 'Ev', '2. kitap, s. 68–79', ['buyukharf3', 'zamanbag', 'cikarim'], [
  M('buyukharf3', 'Hangisinin yazımı doğrudur?', ['Türk Dil Kurumu', 'türk dil kurumu', 'Türk dil kurumu', 'Türk Dil kurumu']),
  M('buyukharf3', 'Hangi cümlede büyük harfle ilgili yanlış vardır?', ['Her Pazar dedemleri ziyaret ederiz.', '29 Ekim 1923’te Cumhuriyet ilan edildi.', 'Öğretmenler Günü’nde kart yazdık.', 'Küçük Prens’i okudum.'], 'Belirli tarih bildirmeyen gün adları küçük yazılır: her pazar.'),
  T('buyukharf3', 'Kitap ve dergi adları büyük harfle başlar.', true),
  Y('buyukharf3', 'Yazım yanlışlarını düzelterek yazınız: “Kardeşim sultan çiftliği ortaokulu’nda okuyor.”', ['Kardeşim Sultan Çiftliği Ortaokulu’nda okuyor.', "Kardeşim Sultan Çiftliği Ortaokulu'nda okuyor."], ''),
  M('zamanbag', 'Hangisi öncelik-sonralık bildiren bir ifadedir?', ['ardından', 'bu sırada', 'aynı anda', 'bir yandan']),
  M('zamanbag', '“…… odanı topla. Ardından ödevini yap.” Boşluğa hangisi gelmelidir?', ['İlk önce', 'Son olarak', 'Sonunda', 'Bu sırada']),
  T('zamanbag', '“Son olarak” ifadesi bir sıralamanın başında kullanılır.', false, 'Sıralamanın sonunda kullanılır.'),
  M('cikarim', 'Bir evi “yuva” yapan en önemli şey hangisidir?', ['İçindekilerin sevgi ve saygıyla yaşaması', 'Odaların sayısı', 'Eşyaların pahalı olması', 'Evin büyük olması']),
  M('anafikir', '“Ev” metninin konusu hangisi olabilir?', ['Aile içindeki sevgi ve paylaşım', 'Ev yapımında kullanılan malzemeler', 'Kiralık evlerin fiyatları', 'Şehirlerin büyümesi']),
  A('zamanbag', 'Bir yemeğin ya da içeceğin (çay, limonata, sandviç…) nasıl hazırlandığını üç cümleyle anlat. En az iki sıra ifadesi kullan.', [[4, 'Sıra ifadeleri', ['ilk olarak', 'ilk once', 'oncelikle', 'once', 'ardindan', 'sonra', 'son olarak', 'sonunda'], 2], [3, 'Hazırlama adımları', ['koy', 'kes', 'karistir', 'ekle', 'dok', 'kaynat', 'sik'], 1], [3, 'Üç cümle', ['^\\.[\\s\\S]*\\.[\\s\\S]*\\.'], 1]], 'İlk olarak limonları sıkarız. Ardından suyu ve şekeri ekleyip karıştırırız. Son olarak buz koyup bardaklara dökeriz.')
], [['YUVA', 'Ailenin yaşadığı sıcak yer'], ['SOFRA', 'Yemek yenen yer'], ['AİLE', 'Anne, baba ve çocuklardan oluşan topluluk'], ['KURAL', 'Uyulması gereken ilke'], ['SOHBET', 'Dostça konuşma'], ['PAYLAŞIM', 'Birlikte kullanma, bölüşme']]);

MET5(TEMA55, 't5m2', 'Tatlı Günler', '2. kitap, s. 80–85', ['tirnak', 'yenidenkur', 'cikarim'], [
  M('tirnak', 'Hangi cümlede tırnak işareti doğru kullanılmıştır?', ['Dedem “Dostluk tatlı bir baldır.” dedi.', 'Dedem dostluk “tatlı bir baldır” dedi.', '“Dedem” dostluk tatlı bir baldır dedi.', 'Dedem “dostluk” tatlı bir baldır dedi.']),
  T('tirnak', 'Başkasından aynen aktarılan sözler tırnak içine alınır.', true),
  T('tirnak', 'Tırnak işareti yalnızca soru cümlelerinde kullanılır.', false),
  M('tirnak', 'Hangi cümlede tırnak işareti vurgulamak için kullanılmıştır?', ['Bu yılın değeri “dostluk” seçildi.', 'Annem “Geç kalma.” dedi.', 'Öğretmen “Kitaplarınızı açın.” dedi.', 'Babam “Hoş geldiniz.” dedi.']),
  M('yenidenkur', '“Kitap okumayı çok severim.” cümlesinin anlamını koruyan cümle hangisidir?', ['Okumak en sevdiğim etkinliklerden biridir.', 'Kitap okumaktan hiç hoşlanmam.', 'Kitaplar çok pahalıdır.', 'Kütüphaneye hiç gitmedim.']),
  M('yenidenkur', 'Bir cümleyi kendi sözlerimizle anlatırken hangisini yapmamalıyız?', ['Cümlenin anlamını değiştirmek', 'Eş anlamlı sözcük kullanmak', 'Sözcüklerin sırasını değiştirmek', 'Uzun cümleyi ikiye bölmek']),
  Y('yenidenkur', '“Hızlı” sözcüğünün yerine eş anlamlısını kullanarak cümleyi yazınız: “Hızlı adımlarla eve döndü.”', ['Çabuk adımlarla eve döndü.', 'Seri adımlarla eve döndü.'], ''),
  M('cikarim', 'Bir anı metninde genellikle ne anlatılır?', ['Yazarın geçmişte yaşadığı olaylar', 'Gelecekte olacak olaylar', 'Bir makinenin nasıl çalıştığı', 'Hava durumu']),
  M('sozvar', '“Hatıra” sözcüğünün eş anlamlısı hangisidir?', ['anı', 'hayal', 'rüya', 'masal']),
  A('tirnak', 'Bir arkadaşının sana söylediği bir sözü tırnak içinde aktaran bir cümle yaz. Sonra aynı sözü kendi sözlerinle anlatan ikinci bir cümle yaz.', [[4, 'Tırnak işareti', ['^"[^"]{3,}"'], 1], [3, 'Aktarma sözü', ['dedi', 'soyledi', 'diye'], 1], [3, 'Kendi sözleriyle anlatma', ['yani', 'demek', 'anlatmak', 'istedi', 'soylemek'], 1]], 'Arkadaşım “Yarın kütüphanede buluşalım.” dedi. Yani benimle yarın kütüphanede görüşmek istedi.')
], [['ANI', 'Yaşanmış ve hatırlanan olay'], ['HATIRA', 'Anı'], ['TATLI', 'Hoşa giden, güzel'], ['DOSTLUK', 'Sıcak arkadaşlık'], ['TIRNAK', 'Aktarılan sözü gösteren işaret'], ['LOKMA', 'Şerbetli bir tatlı']]);

MET5(TEMA55, 't5m3', 'Gülü İncitme Gönül', '2. kitap, s. 86–93', ['sanat', 'celiski', 'deyim'], [
  M('sanat', '“Sözlerin bal gibi tatlıydı.” cümlesinde hangi söz sanatı vardır?', ['Benzetme', 'Kişileştirme', 'Konuşturma', 'İkileme']),
  M('sanat', '“Gül, bülbüle küsüp başını eğdi.” cümlesinde hangi söz sanatı vardır?', ['Kişileştirme', 'Benzetme', 'Konuşturma', 'Pekiştirme']),
  M('sanat', 'Hangi cümlede konuşturma sanatı vardır?', ['Ağaç, “Dallarımı kırmayın!” dedi.', 'Ağaç rüzgârda sallandı.', 'Ağacın dalları kollar gibi uzanıyordu.', 'Ağaç yaprak döktü.']),
  T('sanat', 'Konuşturma sanatının olduğu her cümlede kişileştirme de vardır.', true),
  M('celiski', 'Hangi cümlede anlamca çelişen sözcükler vardır?', ['Dün okula gideceğim.', 'Yarın okula gideceğim.', 'Dün okula gittim.', 'Her gün okula giderim.']),
  M('celiski', '“Kesinlikle galiba haklısın.” cümlesindeki bozukluğun sebebi nedir?', ['Kesinlik ve tahmin bildiren sözcüklerin bir arada kullanılması', 'Yüklemin olmaması', 'Noktalama yanlışı', 'Büyük harf yanlışı']),
  Y('celiski', 'Çelişkiyi gidererek yazınız: “Sınıfta hiç kimse yoktu, herkes ders çalışıyordu.”', ['Sınıfta herkes ders çalışıyordu.', 'Sınıfta hiç kimse yoktu.'], ''),
  M('deyim', '“Gönül kırmak” deyiminin anlamı nedir?', ['Birini üzmek', 'Birini sevindirmek', 'Bir şeyi kırmak', 'Çok sevmek']),
  M('anafikir', '“Gülü İncitme Gönül” başlığı hangi düşünceyi çağrıştırır?', ['İnsanların kalbini kırmamak gerekir.', 'Güller dikenlidir.', 'Bahçede gül yetiştirilmelidir.', 'Gönül bir çiçektir.']),
  A('sanat', 'Bir kuşu konuşturan iki cümle yaz. Kuşun sözlerini tırnak içinde aktar.', [[4, 'Konuşturma', ['dedi', 'soyledi', 'diye', 'sordu'], 1], [3, 'Tırnak işareti', ['^"[^"]{3,}"'], 1], [3, 'Kuşla ilgili', ['kus', 'bulbul', 'serce', 'guvercin', 'kanarya', 'kanat'], 1]], 'Bülbül dala kondu ve “Bu bahar gülleri incitmeyin.” dedi. Sonra “Bir gönül kırılırsa kolay onarılmaz.” diye ekledi.')
], [['GÖNÜL', 'Duyguların kaynağı'], ['GÜL', 'Kokulu, dikenli çiçek'], ['BÜLBÜL', 'Güzel öten kuş'], ['DİKEN', 'Bitkideki sivri uç'], ['ÖZÜR', 'Hatayı kabul edip af dileme'], ['İNCİTMEK', 'Kırmak, üzmek']]);

MET5(TEMA55, 't5m4', 'Komşumuz Nergis Teyze (dinleme metni)', '2. kitap, s. 94–102', ['eszaman', 'acikortuk', 'ozet'], [
  M('eszaman', 'Hangisi eş zamanlılık bildirir?', ['bu sırada', 'ardından', 'son olarak', 'ilk önce']),
  M('eszaman', 'Hangi cümlede iki olayın aynı anda olduğu anlatılmıştır?', ['Nergis Teyze bir yandan çay demledi, bir yandan masal anlattı.', 'Nergis Teyze önce çay demledi, sonra masal anlattı.', 'Nergis Teyze dün masal anlattı.', 'Nergis Teyze son olarak çiçekleri suladı.']),
  T('eszaman', '“Aynı anda” ifadesi olayların sırasını gösterir.', false, 'Olayların birlikte olduğunu gösterir.'),
  M('acikortuk', 'Hangisi örtük bir ifadedir?', ['Bu oda çok havasız oldu…', 'Lütfen pencereyi açar mısın?', 'Pencereyi aç.', 'Pencereyi açmanı istiyorum.']),
  M('acikortuk', '“Bebek az önce uyudu.” sözüyle örtük olarak ne istenmektedir?', ['Sessiz olunması', 'Bebeğin uyandırılması', 'Oyuncak alınması', 'Işıkların açılması']),
  T('acikortuk', 'Açık ifadede düşünce doğrudan söylenir.', true),
  M('ozet', 'Dinleme sırasında not almanın yararı nedir?', ['Önemli bilgileri unutmamamızı sağlar.', 'Dinlemeyi zorlaştırır.', 'Konuşanı susturur.', 'Hiçbir yararı yoktur.']),
  M('deyim', '“Komşu komşunun külüne muhtaçtır.” atasözü ne anlatır?', ['Komşular her zaman birbirine ihtiyaç duyar.', 'Komşular kül biriktirmelidir.', 'Komşularla görüşmemek gerekir.', 'Soba yakmak tehlikelidir.']),
  Y('eszaman', 'Boşluğa uygun ifadeyi yazınız: “Annem bulaşıkları yıkıyordu; ………… ben de masayı siliyordum.”', ['bu sırada', 'aynı anda', 'aynı zamanda'], ''),
  A('eszaman', 'Bayram sabahı evinde aynı anda olan iki olayı anlatan iki cümle yaz. Eş zamanlılık ifadesi kullan.', [[4, 'Eş zamanlılık ifadesi', ['bu sirada', 'ayni anda', 'ayni zamanda', 'bir yandan', 'derken', '=hem'], 1], [3, 'Bayramla ilgili', ['bayram', 'seker', 'misafir', 'el op', 'bayramlik', 'kahvalti'], 1], [3, 'İki cümle', ['^\\.[\\s\\S]*\\.'], 1]], 'Bayram sabahı annem bir yandan kahvaltı hazırlıyor, bir yandan misafirleri karşılıyordu. Bu sırada ben de şeker tabağını dolduruyordum.')
], [['KOMŞU', 'Yakında oturan kişi'], ['NERGİS', 'Bir çiçek adı'], ['BALKON', 'Evin dışa açılan bölümü'], ['SAKSI', 'Çiçek dikilen kap'], ['APARTMAN', 'Çok katlı bina'], ['RİCA', 'Kibarca isteme']]);
/* =====================================================================
   5. SINIF – 6. TEMA: SAĞLIKLI YAŞIYORUM (2. kitap, s. 114–157)
   Program: önceki temalarda işlenen yazım ve noktalama kurallarının uygulanması
   örnek bildiren bağlantı ifadeleri (örneğin, mesela, söz gelimi…)
   T.O.5.14 / T.D.5.12 bilgilendirici metinde önemli bilgileri belirleme
   yazılı tartışma · hazırlıklı konuşma · grafik ve tablo okuma
   ===================================================================== */
var TEMA56 = { no: 6, ad: 'Sağlıklı Yaşıyorum' };
Object.assign(KONULAR, {
  ornekbag: { a: 'Örnek bildiren ifadeler', g: 'Anlatım', kz: 'T.Y.5.14 Örnek bildiren bağlantı ifadelerini uygun kullanır.', on: 'örneğin, örnek olarak, örnek verecek olursak, mesela, söz gelimi: Bir düşünceyi somut bir örnekle açıklarken kullanılır.' },
  onemlibilgi: { a: 'Önemli bilgileri belirleme', g: 'Okuma', kz: 'T.O.5.14 Bilgilendirici metinde metin yapılarından yararlanarak önemli bilgileri belirler.', on: 'Başlık, ara başlık, kalın yazılar, sayılar, tanımlar ve “önemli, unutmayın, mutlaka” gibi sözcükler önemli bilgiyi gösterir. Ayrıntıyı ana bilgiden ayır.' },
  tartisma: { a: 'Görüş bildirme ve tartışma', g: 'Yazma', kz: 'T.Y.5 Yazılı üretim ve etkileşimde tartışma yapar.', on: 'Tartışmada önce görüşünü söyle, sonra gerekçeni ve örneğini ver. Karşı görüşü de saygıyla dinle: “Bence…, çünkü…, örneğin…, ancak … düşünenler de var.”' },
  tekrar: { a: 'Yazım ve noktalama tekrarı', g: 'Yazım', kz: 'T.Y.5.16 Daha önce öğrendiği yazım ve noktalama kurallarını uygular.', on: 'Büyük harfler, kesme işareti, sayıların yazımı, nokta, virgül, soru ve ünlem işaretleri, tırnak işareti ve uzun çizgi kurallarını tekrar et.' }
});

/* ----------------------------- KONU KARTLARI ----------------------------- */
KONU_DERS.onemlibilgi = { a: 'Önemli bilgileri belirleme', ik: '🖍️', kartlar: [
  dKart('Hepsi değil, önemli olanı', ['dusun', 'Bilgilendirici metinde her cümle aynı değerde değildir. Fosforlu kalemle her şeyi boyarsan hiçbir şey öne çıkmaz!'],
    `<div class="kural">Önemli bilgiyi gösteren ipuçları:</div>
     <table class="tbl5"><tr><th>İpucu</th><th>Örnek</th></tr><tr><td>Başlık ve ara başlıklar</td><td>“Yürüyüşe çıkmadan önce”</td></tr><tr><td>Tanımlar</td><td>“Obezite, vücutta aşırı yağ birikmesidir.”</td></tr><tr><td>Sayılar ve veriler</td><td>“Günde en az 60 dakika hareket edin.”</td></tr><tr><td>Uyarı sözcükleri</td><td>önemli, mutlaka, unutmayın, dikkat</td></tr></table>
     <div class="ipucu5">Kendine sor: “Bu cümle çıkarsa metnin ana bilgisi eksik kalır mı?” Kalıyorsa önemli bilgidir; kalmıyorsa ayrıntıdır.</div>`,
    dSN('onemlibilgi', 'Bir doğa yürüyüşü metnindeki cümle önemli bilgi mi, ayrıntı mı?', ['Önemli bilgi', 'Ayrıntı'], [['Yürüyüşe çıkmadan önce mutlaka yanınıza su alın.', 0], ['Arkadaşımın şapkası mavi renkliydi.', 1], ['Rahat ve kaymayan ayakkabılar giyin.', 0], ['Yolda iki kez fotoğraf çektik.', 1], ['Tanımadığınız bitkilere dokunmayın.', 0]]))
] };
KONU_DERS.ornekbag = { a: 'Örnek bildiren ifadeler', ik: '💡', kartlar: [
  dKart('Örnekle anlat, akılda kalsın', ['mutlu', 'Bir düşünceyi örnekle anlatırsan herkes hemen anlar.'],
    `<div class="harfler"><span>örneğin</span><span>örnek olarak</span><span>örnek verecek olursak</span><span>mesela</span><span>söz gelimi</span></div>
     <div class="ornek"><b>Örnek</b>Sağlıklı beslenmek için mevsim sebzeleri tüketmeliyiz. <i class="m">Örneğin</i> kışın ıspanak, pırasa ve lahana yiyebiliriz.<br>Hareket etmenin pek çok yolu var; <i class="m">mesela</i> asansör yerine merdiven kullanabiliriz.</div>
     <div class="dikkat">Örnek, önceki düşünceyi açıklamalıdır. İlgisiz örnek, anlatımı bozar.</div>`,
    dBS('ornekbag', 'Uygun ifadeyi seç.', 'Doğada pek çok sağlıklı etkinlik yapılabilir; [[örneğin|ama|çünkü]] bisiklete binebilir, yürüyüş yapabiliriz. Şekerli içecekler sağlığa zararlıdır. [[Mesela|Oysa|Fakat]] gazlı içeceklerde çok fazla şeker vardır.', '“örneğin” ve “mesela” bir önceki düşünceye örnek verir.'))
] };
KONU_DERS.tartisma = { a: 'Görüş bildirme ve tartışma', ik: '🗣️', kartlar: [
  dKart('Görüş + gerekçe + örnek', ['dusun', 'Bir tartışmada kazanmak değil, iyi bir gerekçe sunmak önemlidir.'],
    `<div class="kural">Görüşünü yazarken şu yapıyı kullan:</div>
     <table class="tbl5"><tr><th>Bölüm</th><th>Kalıp</th></tr><tr><td>Görüş</td><td>Bence… / Bana göre…</td></tr><tr><td>Gerekçe</td><td>çünkü… / bunun sebebi…</td></tr><tr><td>Örnek</td><td>örneğin… / mesela…</td></tr><tr><td>Karşı görüş</td><td>Ancak … düşünenler de vardır.</td></tr><tr><td>Sonuç</td><td>Bu nedenle… / Sonuç olarak…</td></tr></table>
     <div class="ipucu5">Karşı görüşteki kişinin değil, düşüncenin üzerinde dur. Kırıcı sözcükler kullanma.</div>`,
    dSN('tartisma', 'Cümle görüş mü, gerekçe mi, örnek mi?', ['Görüş', 'Gerekçe', 'Örnek'], [['Bence okul kantininde meyve satılmalı.', 0], ['Çünkü meyveler vücudumuza vitamin sağlar.', 1], ['Örneğin portakal C vitamini bakımından zengindir.', 2], ['Bana göre teneffüsler hareketli geçmeli.', 0], ['Bunun sebebi, hareketin derslere odaklanmayı kolaylaştırmasıdır.', 1]]))
] };
KONU_DERS.gorsel = { a: 'Grafik ve tablo okuma', ik: '📊', kartlar: [
  dKart('Grafiği konuştur', ['mutlu', 'Grafikler sayıları resme dönüştürür. Ama dikkat: Grafikte olmayanı söyleme!'],
    `<div class="kural">1. <b>Başlığı</b> oku: Grafik neyi gösteriyor? 2. <b>Eksenlere ve birime</b> bak: kişi mi, gram mı, dakika mı? 3. <b>En yüksek ve en düşük</b> değeri bul. 4. <b>Karşılaştır</b>: Hangisi kaç fazla?</div>
     <div class="dikkat">Grafikte yer almayan bir bilgiyi (sebepleri, duyguları) grafikten çıkaramayız. “Grafiğe göre söylenemez” sorularında buna dikkat et.</div>`,
    dMC('gorsel', 'Grafiğe göre hangisi <b>söylenebilir</b>?', ['Su, öğrencilerin en çok tükettiği içecektir.', 'Öğrenciler meyve suyunu hiç sevmez.', 'Gazlı içecek tüketimi sudan fazladır.', 'Ayran hiç tüketilmemektedir.'], ['Su 6 bardak ile en yüksek.', 'Grafikte “sevme” bilgisi yok.', 'Gazlı içecek 1, su 6.', 'Ayran 2 bardak.'], '', bGR('Bir öğrencinin günde içtiği içecekler (örnek veri)', [['Su', 6], ['Ayran', 2], ['Meyve suyu', 1], ['Gazlı içecek', 1]], 'bardak')))
] };
KONU_DERS.tekrar = { a: 'Yazım ve noktalama tekrarı', ik: '🔁', kartlar: [
  dKart('Yazım kurallarını hatırla', ['mutlu', 'Bu yıl öğrendiğimiz kuralları bir arada tekrar edelim!'],
    `<table class="tbl5"><tr><th>Kural</th><th>Örnek</th></tr>
      <tr><td>Özel adlar büyük harfle</td><td>Türkiye Okçuluk Federasyonu, Osmanlı Devleti</td></tr>
      <tr><td>Özel adlara gelen ekler kesmeyle</td><td>İstanbul’da, Okmeydanı’nda</td></tr>
      <tr><td>Sayılar ayrı yazılır</td><td>yüz elli, bin iki yüz</td></tr>
      <tr><td>Sıra sayısı</td><td>2. ya da ikinci</td></tr>
      <tr><td>Soru eki ayrı</td><td>Biliyor musun?</td></tr></table>`,
    dSN('tekrar', 'Yazım doğru mu?', ['Doğru', 'Yanlış'], [['Okmeydanı’nda', 0], ['istanbul’da', 1, 'İstanbul büyük harfle başlar.'], ['yüzelli metre', 1, 'Ayrı yazılır: yüz elli.'], ['2. olduk', 0], ['biliyormusun', 1, 'Soru eki ayrı yazılır: biliyor musun.'], ['Türkçe', 0]])),
  dKart('Noktalama işaretlerini hatırla', ['dusun', 'Her işaretin bir görevi var.'],
    `<table class="tbl5"><tr><th>İşaret</th><th>Görev</th></tr><tr><td>.</td><td>Cümle sonu, tarih, saat, sıra sayısı</td></tr><tr><td>,</td><td>Eş görevli kelimeler, hitap, tekrar</td></tr><tr><td>?</td><td>Soru cümlesi</td></tr><tr><td>!</td><td>Duygu, seslenme, uyarı</td></tr><tr><td>’</td><td>Özel adlara gelen ekler</td></tr><tr><td>“ ”</td><td>Aktarılan söz</td></tr><tr><td>—</td><td>Konuşmalar</td></tr><tr><td>…</td><td>Tamamlanmamış cümle</td></tr></table>`,
    dBS('tekrar', 'Doğru işareti seç.', 'Okçuluk ne zaman başladı[[?|.|!]] Sporcular ok[[,|.|?]] yay ve hedef ile çalışır. Antrenör[[,|.|?]] “Nefesini tut.” dedi. Haydi[[!|?|.]] Şimdi bırak.', 'Soru işareti, eş görevli kelimeler arasında virgül, hitaptan sonra virgül, seslenmede ünlem.'))
] };

/* ----------------------------- METİNLER ----------------------------- */
DERS.t6m1 = { ik: '🥾', kart: ['onemlibilgi', 'ornekbag'],
  giris: '“Haydi Doğa Yürüyüşüne!” doğada yürümenin sağlığımıza katkısını ve yürüyüşe nasıl hazırlanacağımızı anlatıyor. Önemli bilgileri ayırmayı ve örnek bildiren ifadeleri öğreneceğiz.',
  strateji: [
    dSK('🖍️', 'Strateji: Seçici işaretleme', 'Önemli bilgiyi boya', `<div class="kural">1. Paragrafı bir kez oku. 2. Kalemini kaldırmadan önce düşün: “Ana bilgi ne?” 3. Her paragrafta en fazla bir iki ifadeyi işaretle.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“‘Yürüyüşte yanınıza mutlaka su alın.’ cümlesinde ‘mutlaka’ sözcüğü var; bu önemli bir uyarı, işaretliyorum. ‘Ormandaki kuşlar cıvıl cıvıldı.’ güzel bir ayrıntı ama ana bilgi değil.”</div>`, ['dusun', 'Az işaretle, çok hatırla.']),
    dCK('onemlibilgi', 'Bir doğa yürüyüşü rehberinde hangileri <b>önemli bilgidir</b>?', ['Yanınıza su ve hafif yiyecek alın.', 'Hava durumunu kontrol edin.', 'Yürüyüş yolu çok güzel manzaralıdır.', 'Yanınızda bir yetişkin olsun.', 'Geçen yıl bu yolda kar vardı.'], [0, 1, 3], ['Sağlık ve güvenlik bilgisi.', 'Hazırlık bilgisi.', 'Ayrıntı, ana bilgi değil.', 'Güvenlik bilgisi.', 'Ayrıntı.']),
    dHR('onemlibilgi', 'kavram', '🥾 Doğa yürüyüşü', 'Önemli bilgileri kavram haritasına yerleştir.', ['Ne giymeli?=rahat ayakkabı', 'Ne almalı?=su', 'Kiminle?=bir yetişkin', 'Faydası?=kalp sağlığı'], ['gece yarısı', 'terlik'])
  ],
  alistirma: [
    dKN('onemlibilgi', bCUM('Yürüyüşe Hazırlık', ['Doğa yürüyüşü hem bedenimizi hem zihnimizi dinlendirir.', 'Yola çıkmadan önce mutlaka hava durumunu kontrol edin.', 'Geçen hafta arkadaşımın çantası kırmızıydı.', 'Rahat bir ayakkabı ve mevsime uygun kıyafetler seçin.']), 'Hangi cümle önemli bir bilgi değil, bir <b>ayrıntıdır</b>? Seç, sonra o cümleye dokun.', ['Arkadaşın çantasının rengi', 'Hava durumunu kontrol etmek', 'Rahat ayakkabı seçmek', 'Yürüyüşün faydası'], 2, 'Çantanın rengi yürüyüşe hazırlıkla ilgili ana bilgi değildir.'),
    dIS('ornekbag', 'Örnek bildiren ifadelere dokun.', 'Doğada pek çok etkinlik yapılabilir. {Örneğin} kuş gözlemi yapabiliriz. Bazı bitkiler zehirli olabilir; {mesela} tanımadığımız mantarları toplamamalıyız. {Söz gelimi} ısırgan otu dokununca deriyi yakar.', 'örneğin, mesela, söz gelimi bir düşünceye örnek verir.'),
    dMC('gorsel', 'Tabloya göre hangisi <b>doğrudur</b>?', ['Yürüyüş süresi arttıkça harcanan enerji de artmaktadır.', '30 dakikalık yürüyüşte hiç enerji harcanmaz.', '60 dakikalık yürüyüş en az enerjiyi harcatır.', 'Yürüyüş süresi enerjiyi etkilemez.'], ['30 dk: 100, 45 dk: 150, 60 dk: 200.', 'Tabloda 100 birim.', 'En çok enerjiyi harcatır.', 'Tam tersi.'], 'Tablolarda değişen iki değer arasındaki ilişkiyi bul.', bTB('Yürüyüş süresi ve harcanan enerji (örnek veri)', ['Süre', 'Harcanan enerji'], [['30 dakika', '100 birim'], ['45 dakika', '150 birim'], ['60 dakika', '200 birim']])),
    dSR('onemlibilgi', 'Yürüyüş hazırlığını doğru sıraya koy.', ['Hava durumunu kontrol et.', 'Uygun kıyafet ve ayakkabını seç.', 'Çantana su ve hafif yiyecek koy.', 'Bir yetişkinle birlikte yola çık.']),
    dDY('onemlibilgi', 'İfadeleri değerlendir.', [['“Mutlaka, unutmayın, dikkat” gibi sözcükler önemli bilgiyi gösterebilir.', true], ['Bilgilendirici metindeki her cümle eşit derecede önemlidir.', false, 'Ana bilgi ile ayrıntı ayırt edilmelidir.'], ['Başlık ve ara başlıklar önemli bilgilere ulaşmamızı kolaylaştırır.', true]]),
    dAC('ornekbag', 'Doğada vakit geçirmenin sağlığa bir faydasını yaz ve bunu bir örnekle açıkla. Örnek bildiren bir ifade kullan.', [[2, 'Bir fayda yazma', ['saglik', 'kalp', 'dinlen', 'enerji', 'temiz hava', 'mutlu', 'guclu', 'stres'], 1], [2, 'Örnek ifadesi', ['ornegin', 'mesela', 'soz gelimi', 'ornek olarak', 'ornek verecek olursak'], 1], [1, 'Doğa etkinliği', ['yuruyus', 'bisiklet', 'kosu', 'piknik', 'orman', 'park', 'dag'], 1]], 'Doğada vakit geçirmek bizi dinlendirir ve mutlu eder. Örneğin ormanda yarım saat yürüdükten sonra kendimi çok daha enerjik hissediyorum.')
  ],
  yazma: { baslik: 'Bilgi afişi: Güvenli doğa yürüyüşü', baslikIste: true, gorev: '<p>Arkadaşlarına güvenli bir doğa yürüyüşü için öneriler veren bir <b>bilgi afişi metni</b> yaz. İlk satıra başlık koy. Yalnızca <b>önemli bilgileri</b> yaz. En az bir öneriyi <b>örnek bildiren bir ifadeyle</b> açıkla.</p>',
    plan: { okur: [['Okul panosu', 'Kısa ve dikkat çekici'], ['Sınıf arkadaşlarım', 'Öğretici']], fikir: ['Yürüyüşün faydası', 'Hava durumu', 'Kıyafet ve ayakkabı', 'Su ve yiyecek', 'Yetişkin eşliği', 'Doğaya saygı'], en: 4, not: 'Afiş metni kısa ve madde gibi olur. Her cümle bir öneri versin.' },
    taslak: { min: 40, cumle: 5, kelAd: 'Örnek bildiren ifadeler', kelimeler: ['örneğin', 'mesela', 'söz gelimi', 'örnek olarak'], kelEn: 1, baslatici: ['Doğa yürüyüşü', 'Yola çıkmadan önce', 'Örneğin', 'Unutmayın', 'Doğaya saygılı olun'] },
    ozk: ['Başlık yazdım.', 'Yalnızca önemli bilgileri seçtim.', 'Örnek bildiren bir ifade kullandım.', 'Önerilerim açık ve kısa.', 'Yazım ve noktalamayı kontrol ettim.'], dilAd: 'Dil: örnek bildiren ifadeler',
    model: 'Güvenli Bir Doğa Yürüyüşü İçin\nDoğa yürüyüşü kalbimizi güçlendirir ve bizi dinlendirir. Yola çıkmadan önce mutlaka hava durumunu kontrol edin. Mevsime uygun giyinin; örneğin yazın şapka, kışın bere takın. Çantanıza su ve hafif yiyecekler koyun. Yürüyüşe her zaman bir yetişkinle çıkın. Unutmayın, doğaya çöp bırakmayın.' }
};

DERS.t6m2 = { ik: '🥗', kart: ['tartisma', 'gorsel'],
  giris: '“Ne Olacak Bu Yemek Sorunu?” beslenme alışkanlıklarımızı sorgulatıyor. Görüş bildirip gerekçelendirmeyi ve grafik okumayı öğreneceğiz.',
  strateji: [
    dSK('⚖️', 'Strateji: Görüşleri ayır', 'Kim ne diyor, neden diyor?', `<div class="kural">Tartışma içeren bir metinde: 1. Farklı görüşleri bul. 2. Her görüşün gerekçesini yaz. 3. Hangi gerekçe daha güçlü, karar ver.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Metinde bir çocuk ‘Hazır yiyecekler pratik.’ diyor, annesi ise ‘Evde yapılan yemek daha sağlıklı.’ diyor. Annenin gerekçesi daha güçlü; çünkü sağlığı ilgilendiriyor.”</div>`, ['dusun', 'Güçlü görüş, güçlü gerekçeye dayanır.']),
    dTH('tahmin', bAF(R5.t6, '🥗', 'Okuma metni', 'Ne Olacak Bu Yemek Sorunu?', 'Bir sofra, bir hamburger ve bir tabak sebze'), 'Başlık bir soru. Sence metinde hangi “sorun” tartışılıyor olabilir?', ['Çocukların sağlıksız beslenme alışkanlıkları', 'Yemek tariflerinin uzunluğu', 'Restoranların açılış saatleri', 'Mutfak eşyalarının pahalılığı'], 'Tema “Sağlıklı Yaşıyorum”; görselde hamburger ve sebze karşı karşıya.'),
    dSN('tartisma', 'Görüş hangi tarafı destekliyor?', ['Evde yemek', 'Hazır yiyecek'], [['Evde yapılan yemeğin içinde ne olduğunu biliriz.', 0], ['Hazır yiyecekler zaman kazandırır.', 1], ['Ev yemekleri daha az tuz ve yağ içerir.', 0], ['Fast food her yerde kolayca bulunur.', 1]])
  ],
  alistirma: [
    dMC('gorsel', 'Grafiğe göre aşağıdakilerden hangisi <b>söylenemez</b>?', ['Öğrenciler sebzeyi hiç sevmemektedir.', 'Haftada en çok tüketilen yiyecek ekmektir.', 'Meyve, cipsten daha çok tüketilmektedir.', 'Sebze tüketimi haftada 4 öğündür.'], ['Grafikte “sevme” bilgisi yok; bu yargıya grafikten ulaşılamaz.', 'Ekmek 14 ile en yüksek.', 'Meyve 7, cips 3.', 'Sebze 4.'], 'Grafik yalnızca sayıları gösterir; duygu ya da sebep göstermez.', bGR('Bir öğrencinin haftalık beslenmesi (öğün, örnek veri)', [['Ekmek', 14], ['Meyve', 7], ['Sebze', 4], ['Cips', 3]], 'öğün')),
    dMC('gorsel', 'Pasta grafiğine göre bu sınıfta öğrencilerin <b>dörtte biri</b> kahvaltıda ne yemektedir?', ['Simit', 'Yumurta, peynir', 'Hiçbir şey', 'Bisküvi'], ['%25 = dörtte bir.', '%50 = yarısı.', '%15.', '%10.'], '', bPS('5/A’da kahvaltı (örnek veri)', [['Yumurta, peynir', 50], ['Simit', 25], ['Hiçbir şey', 15], ['Bisküvi', 10]])),
    dKN('tartisma', bCUM('Kantin Tartışması', ['Ece: Bence kantinde cips satılmamalı.', 'Çünkü cipste çok fazla tuz ve yağ var.', 'Örneğin küçük bir paket cips, günlük tuz ihtiyacımızın önemli bir kısmını karşılar.', 'Bu nedenle kantinde meyve ve ayran satılmasını öneriyorum.']), 'Ece’nin görüşünü <b>örnekle</b> desteklediği cümle hangisidir? Bölümü seç, sonra cümleye dokun.', ['Örnek', 'Görüş', 'Gerekçe', 'Sonuç'], 2, '“Örneğin” ile başlayan cümle görüşü somut bir örnekle destekler.'),
    dBS('tartisma', 'Tartışma metnini uygun ifadelerle tamamla.', '[[Bence|Örneğin|Çünkü]] her öğün sebze yemeliyiz. [[Çünkü|Bence|Ancak]] sebzeler vücudumuzu güçlendirir. [[Örneğin|Bence|Çünkü]] havuç gözlerimize iyi gelir. [[Ancak|Örneğin|Çünkü]] bazı arkadaşlarımız sebzeyi sevmiyor; onlar için sebzeli börekler yapılabilir.', 'Görüş (Bence) → gerekçe (Çünkü) → örnek (Örneğin) → karşı görüş (Ancak).'),
    dDY('tartisma', 'Tartışma kurallarını değerlendir.', [['Görüşümüzü gerekçesiz söylemek en güçlü yoldur.', false, 'Görüş gerekçe ve örnekle desteklenmelidir.'], ['Karşı görüşteki kişiye saygı göstermeliyiz.', true], ['Tartışmada kırıcı sözcükler kullanmamalıyız.', true]]),
    dAC('tartisma', '“Okullarda şekerli içecek satılmalı mı?” sorusuna görüşünü yaz. Gerekçeni ve bir örneği de ekle.', [[2, 'Görüş', ['bence', 'bana gore', 'dusunuyorum', 'satilmali', 'satilmamali'], 1], [2, 'Gerekçe', ['cunku', 'nedeni', 'sebebi', 'icin'], 1], [1, 'Örnek', ['ornegin', 'mesela', 'soz gelimi'], 1]], 'Bence okullarda şekerli içecek satılmamalı. Çünkü fazla şeker dişlerimize ve sağlığımıza zarar verir. Örneğin bir kutu gazlı içecekte birkaç kesme şeker kadar şeker vardır.')
  ],
  yazma: { baslik: 'Görüş yazısı: Sağlıklı kantin', baslikIste: true, gorev: '<p>Okul kantininde hangi yiyeceklerin satılması gerektiğine dair görüşünü anlatan bir <b>görüş yazısı</b> yaz. İlk satıra başlık koy. Görüşünü <b>gerekçe</b> ve <b>örnekle</b> destekle. Karşı görüşe de bir cümleyle yer ver.</p>',
    plan: { okur: [['Okul müdürüm', 'Saygılı ve ikna edici'], ['Sınıf arkadaşlarım', 'Düşündürücü']], fikir: ['Görüşüm', 'Birinci gerekçe', 'İkinci gerekçe', 'Örnek', 'Karşı görüş', 'Önerim'], en: 4, not: 'Görüş yazısında amaç okuru ikna etmektir. Gerekçelerin bilgiye dayansın.' },
    taslak: { min: 55, cumle: 6, kelAd: 'Tartışma ifadeleri', kelimeler: ['bence', 'çünkü', 'örneğin', 'ancak', 'bu nedenle', 'sonuç olarak', 'mesela'], kelEn: 3, baslatici: ['Bence', 'Çünkü', 'Örneğin', 'Ancak', 'Bu nedenle'] },
    ozk: ['Başlık yazdım.', 'Görüşümü açıkça yazdım.', 'Gerekçe ve örnek verdim.', 'Karşı görüşe yer verdim.', 'Bir öneriyle bitirdim.'], dilAd: 'Dil: görüş, gerekçe, örnek',
    model: 'Kantinimiz Sağlıklı Olsun\nBence okul kantinimizde meyve, ayran ve tam buğday ekmeğinden yapılan sandviçler satılmalı. Çünkü büyüme çağındaki çocukların vitamine ve proteine ihtiyacı vardır. Ayrıca sağlıklı beslenen öğrenciler derslerde daha dikkatli olur. Örneğin kahvaltıda yumurta yiyen bir öğrenci öğlene kadar enerjik kalır. Ancak bazı arkadaşlarımız cips ve gazlı içecek istediklerini söylüyor. Bu nedenle kantinde lezzetli ve sağlıklı seçeneklerin çoğaltılmasını öneriyorum.' }
};

DERS.t6m3 = { ik: '🏹', kart: ['tekrar'],
  giris: '“Benim Zamanım – Okçuluk” bir izleme metni. Geleneksel sporumuz okçuluğu tanıyacak, bu yıl öğrendiğimiz yazım ve noktalama kurallarını tekrar edeceğiz.',
  strateji: [
    dSK('🎯', 'Strateji: Hedef belirleyerek izle', 'Ne öğrenmek istiyorum?', `<div class="kural">İzlemeden önce kendine bir hedef koy: “Bu videodan şu üç şeyi öğrenmek istiyorum: Okçuluk ne zaman başladı? Hangi araçlar kullanılır? Bu spor bize ne kazandırır?”</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Videoda sporcu yayı gerdiğinde nefesini tuttuğunu anlatıyor. Bu, ‘bize ne kazandırır?’ soruma cevap: odaklanma ve sabır!”</div>`, ['dusun', 'Hedefi olan izleyici daha çok öğrenir.']),
    dHR('anahtar', 'kavram', '🏹 Okçuluk', 'Okçulukla ilgili bilgileri kavram haritasına yerleştir.', ['Araç 1=yay', 'Araç 2=ok', 'Kazandırdığı=odaklanma', 'Geçmişi=geleneksel Türk sporu'], ['kayak', 'raket']),
    dMC('sozvar', '“Okçu, yayı <b>gerip</b> nefesini tuttu.” Cümlede “germek” ne anlama gelir?', ['Çekerek gergin hâle getirmek', 'Kırmak', 'Bırakmak', 'Boyamak'], ['Doğru.', 'Yay kırılmıyor.', 'Bırakmak ok atıldığında olur.', 'Bağlama uymuyor.'])
  ],
  alistirma: [
    dIS('tekrar', 'Yazım yanlışı olan sözcüklere dokun.', 'Okçuluk {osmanlı} döneminde çok gelişmişti. Sporcular {İstanbulda} Okmeydanı’nda yarışırdı. Bugün {onbinlerce} genç bu sporu yapıyor. Sen de denemek ister misin?', 'Osmanlı büyük harfle, İstanbul’da kesmeyle, on binlerce ayrı yazılır. “ister misin?” ise doğru yazılmıştır.'),
    dBS('tekrar', 'Doğru yazımı seç.', 'Okçuluk turnuvası [[12 Mayıs’ta|12 mayısta|12 Mayısta]] yapılacak. Yarışmaya [[yüz elli|yüzelli|yüz-elli]] sporcu katılacak. Kardeşim [[3.|3.üncü|üç.]] oldu. Antrenör [[“Odaklan!”|“odaklan”!|Odaklan!”]] diye bağırdı.', 'Belirli tarih: 12 Mayıs’ta; sayılar ayrı: yüz elli; sıra sayısı: 3.; aktarılan söz tırnak içinde.'),
    dSN('tekrar', 'Noktalama işaretinin görevini seç.', ['Soru işareti', 'Ünlem', 'Kesme işareti', 'Tırnak işareti'], [['Okçuluğu kim icat etti?', 0], ['Dikkat! Hedef alanına girmeyin.', 1], ['Türkiye’de okçuluk çok sevilir.', 2], ['Antrenör “Nefesini kontrol et.” dedi.', 3]]),
    dKN('cikarim', bCUM('Benim Zamanım', ['Zeynep ilk antrenmanda okları hedefin çok dışına attı.', 'Antrenörü, “Acele etme, önce nefesini dinle.” dedi.', 'Zeynep haftalarca her gün aynı hareketi tekrar etti.', 'Bir gün oku tam hedefin ortasına isabet ettirdi.']), 'Zeynep’in başarısının sebebi nedir? Seç, sonra sebebi gösteren cümleye dokun.', ['Sabırla ve düzenli çalışması', 'Yeni bir yay alması', 'Şans', 'Hedefin yaklaştırılması'], 2, 'Haftalarca her gün çalışması başarıyı getirmiştir.'),
    dMC('gorsel', 'Tabloya göre hangisi <b>söylenebilir</b>?', ['Zeynep’in isabet sayısı haftalar geçtikçe artmıştır.', 'Zeynep 3. hafta hiç isabet edememiştir.', 'Zeynep’in en kötü haftası 4. haftadır.', 'İsabet sayısı hep aynı kalmıştır.'], ['1. hafta 2, 2. hafta 5, 3. hafta 7, 4. hafta 9.', '3. hafta 7 isabet.', '4. hafta en iyisidir.', 'Değişmiştir.'], '', bTB('Zeynep’in 10 atışta isabet sayısı (örnek veri)', ['Hafta', 'İsabet'], [['1. hafta', '2'], ['2. hafta', '5'], ['3. hafta', '7'], ['4. hafta', '9']])),
    dAC('tekrar', 'Sevdiğin bir sporu anlatan üç cümle yaz. Cümlelerinde bir özel ad (yer ya da kurum), kesme işareti ve bir soru cümlesi olsun.', [[2, 'Kesme işareti', ['^\'[a-zçğıöşü]'], 1], [2, 'Soru cümlesi', ['^\\?'], 1], [1, 'Spor', ['spor', 'okculuk', 'futbol', 'yuzme', 'basketbol', 'voleybol', 'gures', 'kosu', 'tenis', 'jimnastik', 'antrenman'], 1]], 'En sevdiğim spor yüzmedir. Her cumartesi Çekmeköy’deki havuzda antrenman yapıyorum. Siz de benimle yüzmeye gelir misiniz?')
  ],
  yazma: { baslik: 'Tanıtım yazısı: Benim sporum', baslikIste: true, gorev: '<p>Sevdiğin ya da denemek istediğin bir sporu tanıtan kısa bir <b>tanıtım yazısı</b> yaz. İlk satıra başlık koy. Sporun nasıl yapıldığını, hangi araçların kullanıldığını ve sağlığa katkısını anlat. Bu yıl öğrendiğin <b>yazım ve noktalama kurallarına</b> dikkat et: en az bir <b>kesme işareti</b> ve bir <b>soru cümlesi</b> kullan.</p>',
    plan: { okur: [['Sınıf arkadaşlarım', 'Merak uyandıran'], ['Okul spor panosu', 'Bilgi veren']], fikir: ['Sporun adı', 'Nasıl yapılır?', 'Kullanılan araçlar', 'Sağlığa katkısı', 'Nerede yapılabilir? (yer adı)', 'Okura davet'], en: 4, not: 'Tanıtım yazısı okurda merak uyandırmalı. Bir soruyla başlamak ya da bitirmek dikkat çeker.' },
    taslak: { min: 55, cumle: 5, kelAd: 'Örnek bildiren ifadeler', kelimeler: ['örneğin', 'mesela', 'söz gelimi'], kelEn: 1, baslatici: ['Hiç … denediniz mi?', 'Bu sporda', 'Örneğin', 'Bu spor sayesinde', 'Siz de'], kontrol: [['Kesme işareti kullandın', '[’\'][a-zçğıöşü]', 1], ['Soru cümlesi yazdın', '\\?', 1]] },
    ozk: ['Başlık yazdım.', 'Sporun nasıl yapıldığını anlattım.', 'Sağlığa katkısını yazdım.', 'Kesme işareti ve soru cümlesi kullandım.', 'Yazım ve noktalamayı kontrol ettim.'], dilAd: 'Dil: yazım ve noktalama',
    model: 'Hedefe Odaklan: Okçuluk\nHiç bir oku tam hedefin ortasına attığınızı hayal ettiniz mi? Okçuluk, yay ve okla hedefe atış yapılan geleneksel bir sporumuzdur. Bu sporda sabır ve dikkat çok önemlidir. Örneğin okçu, oku bırakmadan önce nefesini kontrol eder. Okçuluk kollarımızı güçlendirir ve odaklanmamızı artırır. İstanbul’daki Okmeydanı, yüzyıllar boyunca okçuların buluşma yeri olmuştur. Siz de bu sporu denemek ister misiniz?' }
};

DERS.t6m4 = { ik: '⚖️', kart: ['dgy', 'ornekbag'],
  giris: '“Obezite” bilgilendirici bir metin. Sağlıklı yaşamın önemini kavrayacak, yazarın düşüncesini nasıl geliştirdiğini bulacak ve önemli bilgileri grafiklerle yorumlayacağız.',
  strateji: [
    dSK('🔎', 'Strateji: Sor ve cevapla (5N1K)', 'Bilgi avı', `<div class="kural">Bilgilendirici metni okurken 5N1K sorularını kullan: Ne? Neden? Nasıl? Ne zaman? Nerede? Kim?</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“<i>Ne?</i> Obezite, vücutta aşırı yağ birikmesidir. <i>Neden?</i> Hareketsizlik ve dengesiz beslenme. <i>Nasıl önlenir?</i> Düzenli spor ve dengeli beslenme. Cevapları bulunca metni özetlemek çok kolaylaştı.”</div>`, ['dusun', 'Soruların cevabı metnin önemli bilgileridir.']),
    dHR('onemlibilgi', 'balik', 'Obezite', 'Obezitenin sebeplerini balık kılçığı şemasına yerleştir.', ['Sebep 1=hareketsizlik', 'Sebep 2=fazla şekerli yiyecek', 'Sebep 3=uzun ekran süresi', 'Sebep 4=düzensiz uyku'], ['bol su içmek', 'meyve yemek']),
    dES('dgy', 'Cümleyi düşünceyi geliştirme yoluyla eşleştir.', [['Obezite, vücutta aşırı yağ birikmesidir.', 'Tanımlama'], ['Örneğin her gün gazlı içecek içmek kilo almaya yol açabilir.', 'Örnekleme'], ['Bir uzman, “Çocuklar günde en az bir saat hareket etmelidir.” diyor.', 'Tanık gösterme'], ['Yürüyüş yapan çocuklar, hareketsiz kalanlara göre daha enerjiktir.', 'Karşılaştırma']])
  ],
  alistirma: [
    dMC('gorsel', 'Grafiğe göre hangisi <b>doğrudur</b>?', ['Ekran süresi en uzun olan gün cumartesidir.', 'Öğrenci hafta içi hiç ekran kullanmamaktadır.', 'Pazartesi ekran süresi en fazladır.', 'Her gün aynı süre ekran kullanılmıştır.'], ['Cumartesi 4 saat ile en yüksek.', 'Hafta içi de kullanılmış.', 'Pazartesi 2 saat.', 'Süreler farklı.'], '', bGR('Bir öğrencinin günlük ekran süresi (saat, örnek veri)', [['Pazartesi', 2], ['Çarşamba', 3], ['Cuma', 3], ['Cumartesi', 4]], 'saat')),
    dKN('dgy', bCUM('Hareket Et, Sağlıklı Kal', ['Obezite, vücutta gereğinden fazla yağ birikmesidir.', 'Uzmanlara göre çocuklar her gün en az 60 dakika hareket etmelidir.', 'Örneğin okula yürüyerek gitmek ya da teneffüste ip atlamak bu süreyi tamamlamaya yardım eder.', 'Kısacası küçük alışkanlıklar büyük farklar yaratır.']), 'Hangi cümlede <b>tanımlama</b> yapılmıştır? Yolu seç, sonra cümleye dokun.', ['Tanımlama', 'Örnekleme', 'Tanık gösterme', 'Karşılaştırma'], 0, '“… birikmesidir.” yapısı obezitenin ne olduğunu tanımlar.'),
    dIS('ornekbag', 'Örnek bildiren ifadelere dokun.', 'Sağlıklı atıştırmalıklar seçmeliyiz; {mesela} ceviz ya da fındık yiyebiliriz. Hareket etmek için spor salonuna gitmek şart değil. {Örnek} olarak evde dans edebiliriz. {Söz} gelimi asansör yerine merdiven kullanabiliriz.', 'mesela, örnek olarak, söz gelimi örnek bildirir.'),
    dCK('onemlibilgi', 'Obeziteyi önlemek için metinden çıkarılabilecek <b>önemli önlemler</b> hangileridir?', ['Her gün en az bir saat hareket etmek', 'Şekerli içecekleri azaltmak', 'Ekran süresini sınırlamak', 'Bütün gün oturarak ders çalışmak', 'Düzenli uyumak'], [0, 1, 2, 4], ['Önemli önlem.', 'Önemli önlem.', 'Önemli önlem.', 'Hareketsizlik obeziteye yol açar.', 'Önemli önlem.']),
    dDY('anafikir', 'İfadeleri değerlendir.', [['Obezite yalnızca yetişkinlerde görülür.', false, 'Çocuklarda da görülebilir; bu yüzden önlem erken yaşta alınmalıdır.'], ['Dengeli beslenme ve düzenli hareket obeziteyi önlemeye yardım eder.', true], ['Uzun ekran süresi hareketsizliğe yol açabilir.', true]]),
    dAC('ornekbag', 'Sağlıklı yaşamak için bir öneri yaz. Önerini bir gerekçeyle ve bir örnekle destekle.', [[2, 'Öneri', ['meli', 'mali', 'oneri', 'oneririm', 'yapalim'], 1], [2, 'Örnek ifadesi', ['ornegin', 'mesela', 'soz gelimi', 'ornek olarak'], 1], R_GEREKCE], 'Her gün biraz hareket etmeliyiz, çünkü hareket kalbimizi güçlendirir. Örneğin akşam yemeğinden sonra ailecek yarım saat yürüyüş yapabiliriz.')
  ],
  yazma: { baslik: 'Bilgilendirici yazı: Sağlıklı bir gün', baslikIste: true, gorev: '<p>Sağlıklı bir günün nasıl geçirilebileceğini anlatan <b>bilgilendirici bir yazı</b> yaz. İlk satıra başlık koy. Giriş, gelişme ve sonuç bölümlerin olsun. En az bir <b>tanım</b> ve iki <b>örnek</b> ver; bir yerde bir <b>sayısal bilgi</b> kullan (örneğin 60 dakika).</p>',
    plan: { okur: [['Okul dergisi', 'Bilgi veren ve düzenli'], ['Ailem', 'Uygulanabilir öneriler']], fikir: ['Sağlıklı yaşam nedir?', 'Kahvaltının önemi', 'Hareket süresi (sayı)', 'Su içmek', 'Ekran süresi', 'Uyku düzeni'], en: 4, not: 'Bilgilendirici yazıda kendi duygun değil, doğru bilgi ön plandadır. Tanım, örnek ve sayılar yazını güçlendirir.' },
    taslak: { min: 60, cumle: 6, kelAd: 'Düşünceyi geliştirme ifadeleri', kelimeler: ['örneğin', 'mesela', 'demektir', 'denir', 'kısacası', 'sonuç olarak'], kelEn: 2, baslatici: ['Sağlıklı yaşam', 'Güne', 'Örneğin', 'Uzmanlara göre', 'Kısacası'], kontrol: [['Bir sayısal bilgi kullandın', '\\d', 1]] },
    ozk: ['Başlık yazdım.', 'Giriş, gelişme ve sonuç bölümlerini yazdım.', 'Bir tanım verdim.', 'İki örnek verdim.', 'Sayısal bir bilgi kullandım.'], dilAd: 'Dil: tanım, örnek ve sayılar',
    model: 'Sağlıklı Bir Gün\nSağlıklı yaşam, bedenimize ve zihnimize iyi bakmak demektir. Güne dengeli bir kahvaltıyla başlamak gerekir; örneğin yumurta, peynir ve domates enerji verir. Uzmanlara göre çocuklar her gün en az 60 dakika hareket etmelidir. Mesela okula yürüyerek gidebilir ya da teneffüste ip atlayabiliriz. Gün içinde bol su içmek ve ekran süresini azaltmak da önemlidir. Kısacası küçük ama düzenli alışkanlıklar bizi sağlıklı tutar.' }
};

/* ----------------------------- TEST SORULARI ----------------------------- */
MET5(TEMA56, 't6m1', 'Haydi Doğa Yürüyüşüne!', '2. kitap, s. 114–127', ['onemlibilgi', 'ornekbag', 'gorsel'], [
  M('onemlibilgi', 'Bir doğa yürüyüşü rehberinde hangisi önemli bir bilgidir?', ['Yanınıza mutlaka su alın.', 'Yolda bir kelebek gördük.', 'Arkadaşımın şapkası yeşildi.', 'Kuşlar cıvıl cıvıldı.']),
  M('onemlibilgi', 'Hangi sözcük genellikle önemli bir uyarıyı gösterir?', ['mutlaka', 'galiba', 'belki', 'sanki']),
  T('onemlibilgi', 'Bilgilendirici metinlerde başlık ve ara başlıklar önemli bilgiye ulaşmayı kolaylaştırır.', true),
  M('ornekbag', 'Hangi cümlede örnek bildiren bir ifade vardır?', ['Doğada çok etkinlik yapılabilir; örneğin kuş gözlemi.', 'Doğa yürüyüşü sağlıklıdır.', 'Yürüyüşe erken çıktık.', 'Hava çok güzeldi ama rüzgârlıydı.']),
  M('ornekbag', 'Hangisi örnek bildiren bir ifade <b>değildir</b>?', ['ancak', 'mesela', 'söz gelimi', 'örneğin']),
  Y('ornekbag', 'Boşluğa uygun ifadeyi yazınız: “Mevsim meyveleri yemeliyiz; ………… kışın portakal yiyebiliriz.”', ['örneğin', 'mesela', 'söz gelimi', 'örnek olarak'], ''),
  M('gorsel', 'Bir tablo okurken ilk olarak neye bakmalıyız?', ['Başlığına ve sütun adlarına', 'Yalnızca son satıra', 'Tablonun rengine', 'Hiçbir şeye']),
  M('sozvar', 'Doğa yürüyüşüne verilen başka bir ad hangisidir?', ['Doğa gezisi', 'Maraton', 'Bisiklet turu', 'Yüzme']),
  T('anafikir', 'Doğa yürüyüşü yalnızca bedeni değil zihni de dinlendirir.', true),
  A('onemlibilgi', 'Bir arkadaşın ilk kez doğa yürüyüşüne çıkacak. Ona verebileceğin en önemli iki öneriyi gerekçesiyle yaz.', [[4, 'İki öneri', ['su', 'ayakkabi', 'hava durumu', 'yetiskin', 'sapka', 'kiyafet', 'yiyecek', 'harita'], 2], [3, 'Gerekçe', ['cunku', 'icin', 'yoksa', 'nedeni'], 1], [3, 'Öneri dili', ['meli', 'mali', 'unutma', 'oneririm', 'al', 'giy'], 1]], 'Yanına mutlaka su almalısın, çünkü yürürken susarsın. Ayrıca rahat ayakkabı giymelisin; yoksa ayakların ağrıyabilir.')
], [['DOĞA', 'İnsan eliyle yapılmamış çevre'], ['YÜRÜYÜŞ', 'Yürüme etkinliği'], ['ORMAN', 'Ağaçlarla kaplı alan'], ['PATİKA', 'Dar yol'], ['MATARA', 'Su taşıma kabı'], ['REHBER', 'Yol gösteren kişi ya da kitap']]);

MET5(TEMA56, 't6m2', 'Ne Olacak Bu Yemek Sorunu?', '2. kitap, s. 128–135', ['tartisma', 'gorsel', 'anafikir'], [
  M('tartisma', 'Bir görüşü desteklemek için hangisi gereklidir?', ['Gerekçe ve örnek', 'Bağırarak konuşmak', 'Karşı tarafı küçümsemek', 'Konuyu değiştirmek']),
  M('tartisma', '“Çünkü sebzeler vitamin deposudur.” cümlesi bir tartışmada hangi görevi üstlenir?', ['Gerekçe', 'Görüş', 'Örnek', 'Başlık']),
  M('tartisma', 'Hangi cümle bir görüş bildirir?', ['Bence okullarda meyve dağıtılmalı.', 'Elma bir meyvedir.', 'Kantin saat sekizde açılır.', 'Sınıfımızda 28 öğrenci var.']),
  T('tartisma', 'Tartışmada karşı görüşe saygı göstermek gerekir.', true),
  M('gorsel', 'Bir grafikte yer almayan bir bilgi için ne söylenir?', ['Bu bilgiye grafikten ulaşılamaz.', 'Bu bilgi kesinlikle doğrudur.', 'Bu bilgi en önemli bilgidir.', 'Grafik yanlıştır.']),
  M('gorsel', 'Pasta grafiğinde %50’lik dilim neyi gösterir?', ['Bütünün yarısını', 'Bütünün tamamını', 'Bütünün dörtte birini', 'Hiçbir şeyi']),
  M('anafikir', '“Ne Olacak Bu Yemek Sorunu?” başlığı neyi düşündürür?', ['Beslenme alışkanlıklarımızla ilgili bir sorunu', 'Bir yemek yarışmasını', 'Bir lokantanın tanıtımını', 'Bir mutfak eşyasını']),
  Y('tartisma', 'Boşluğa uygun ifadeyi yazınız: “Bence her gün meyve yemeliyiz. ………… meyveler vücudumuzu hastalıklara karşı korur.”', ['Çünkü'], ''),
  T('anafikir', 'Dengeli beslenmek için her besin grubundan uygun miktarda tüketmek gerekir.', true),
  A('tartisma', '“Akşam yemeğinde televizyon izlenmeli mi?” sorusuna görüşünü yaz. Bir gerekçe ve bir örnek ver.', [[4, 'Görüş', ['bence', 'bana gore', 'izlenmeli', 'izlenmemeli', 'dusunuyorum'], 1], [3, 'Gerekçe', ['cunku', 'nedeni', 'sebebi', 'bu yuzden'], 1], [3, 'Örnek', ['ornegin', 'mesela', 'soz gelimi'], 1]], 'Bence akşam yemeğinde televizyon izlenmemeli. Çünkü yemekte aile olarak sohbet etmek bizi birbirimize yaklaştırır. Örneğin biz televizyonu kapattığımızda günümüzü birbirimize anlatıyoruz.')
], [['BESLENME', 'Vücudun ihtiyacı olan besinleri alma'], ['VİTAMİN', 'Sağlık için gerekli madde'], ['SEBZE', 'Yenebilen bitki'], ['ÖĞÜN', 'Yemek zamanı'], ['GÖRÜŞ', 'Düşünce, fikir'], ['GEREKÇE', 'Bir düşüncenin sebebi']]);

MET5(TEMA56, 't6m3', 'Benim Zamanım – Okçuluk (izleme metni)', '2. kitap, s. 136–139', ['tekrar', 'cikarim', 'gorsel'], [
  M('tekrar', 'Hangisinin yazımı doğrudur?', ['İstanbul’da', 'istanbul’da', 'İstanbulda', 'İstanbul’ da']),
  M('tekrar', 'Hangisinin yazımı yanlıştır?', ['yüzelli', 'yüz elli', 'on beş', 'bin iki yüz'], 'Sayılar ayrı yazılır: yüz elli.'),
  M('tekrar', 'Hangi cümlenin sonuna soru işareti konmalıdır?', ['Okçuluğu denemek ister misin', 'Okçuluk eski bir spordur', 'Dikkat, hedef alanı', 'Ok hedefe isabet etti']),
  M('tekrar', 'Hangi cümlede tırnak işareti doğru kullanılmıştır?', ['Antrenör “Nefesini tut.” dedi.', 'Antrenör nefesini “tut” dedi.', '“Antrenör” nefesini tut dedi.', 'Antrenör nefesini tut. “dedi”']),
  T('tekrar', '“Biliyormusun?” yazımı doğrudur.', false, 'Soru eki ayrı yazılır: biliyor musun?'),
  Y('tekrar', 'Yazım yanlışlarını düzelterek yazınız: “okçuluk turnuvası 12 mayısta ankara’da yapılacak.”', ['Okçuluk turnuvası 12 Mayıs’ta Ankara’da yapılacak.', "Okçuluk turnuvası 12 Mayıs'ta Ankara'da yapılacak."], 'Cümle başı büyük harf, belirli tarih bildiren ay adı büyük harf ve kesme, özel ada kesme.'),
  M('cikarim', 'Okçuluk sporu kişiye en çok hangi özelliği kazandırır?', ['Sabır ve odaklanma', 'Hız ve çeviklik', 'Yüzme becerisi', 'Şarkı söyleme']),
  M('sozvar', 'Okun atıldığı araca ne ad verilir?', ['yay', 'raket', 'kürek', 'top']),
  M('gorsel', 'İsabet sayısı her hafta artan bir sporcu için hangisi söylenebilir?', ['Gelişme göstermektedir.', 'Hiç çalışmamaktadır.', 'Spordan vazgeçmiştir.', 'Başarısı azalmaktadır.']),
  A('tekrar', 'Okçulukla ilgili bir haber cümlesi ve bir soru cümlesi yaz. Haber cümlende bir yer adı ve kesme işareti olsun.', [[4, 'Kesme işareti', ['^\'[a-zçğıöşü]'], 1], [3, 'Soru cümlesi', ['^\\?'], 1], [3, 'Okçulukla ilgili', ['okculuk', 'ok', 'yay', 'hedef', 'okcu', 'atis'], 1]], 'Okçuluk turnuvası bu yıl Konya’da yapılacak. Sen de bu turnuvayı izlemeye gelir misin?')
], [['OKÇULUK', 'Yay ve okla hedefe atış sporu'], ['YAY', 'Ok atmaya yarayan araç'], ['HEDEF', 'Nişan alınan yer'], ['İSABET', 'Tam yerine gelme'], ['ANTRENÖR', 'Sporcuyu çalıştıran kişi'], ['SABIR', 'Acele etmeden bekleyebilme']]);

MET5(TEMA56, 't6m4', 'Obezite', '2. kitap, s. 140–149', ['dgy', 'ornekbag', 'onemlibilgi'], [
  M('dgy', '“Obezite, vücutta aşırı yağ birikmesidir.” cümlesinde hangi düşünceyi geliştirme yolu kullanılmıştır?', ['Tanımlama', 'Örnekleme', 'Karşılaştırma', 'Tanık gösterme']),
  M('dgy', 'Hangi cümlede tanık gösterme vardır?', ['Bir doktor, “Her gün hareket edin.” diyor.', 'Örneğin ip atlayabiliriz.', 'Obezite bir sağlık sorunudur.', 'Yürüyen çocuklar daha enerjiktir.']),
  M('onemlibilgi', 'Obezitenin sebeplerinden biri hangisidir?', ['Hareketsizlik', 'Düzenli spor', 'Bol su içmek', 'Sebze yemek']),
  M('onemlibilgi', 'Hangisi obeziteyi önlemeye yardım eder?', ['Her gün düzenli hareket etmek', 'Uzun süre ekran başında kalmak', 'Çok şekerli içecek tüketmek', 'Kahvaltı yapmamak']),
  T('onemlibilgi', 'Obezite yalnızca yetişkinlerde görülür.', false, 'Çocuklarda da görülebilir.'),
  M('ornekbag', '“Hareket etmek için her yer uygundur; ………… evde dans edebiliriz.” Boşluğa hangisi gelmelidir?', ['mesela', 'ancak', 'çünkü', 'oysa']),
  M('gorsel', 'Ekran süresini gösteren bir grafikte en yüksek sütun neyi gösterir?', ['En çok ekran kullanılan günü', 'En az ekran kullanılan günü', 'Uyku süresini', 'Yemek saatini']),
  Y('dgy', '“Örneğin, mesela” gibi ifadelerle yapılan düşünceyi geliştirme yoluna ne ad verilir?', ['örnekleme', 'örnek verme'], ''),
  T('dgy', 'Bilgilendirici metinlerde sayısal veriler düşünceyi güçlendirir.', true),
  A('dgy', 'Sağlıklı yaşam hakkında bir tanım cümlesi ve bir örnek cümlesi yaz.', [[4, 'Tanımlama', ['demektir', 'denir', 'saglikli yasam', 'sudur', 'dir'], 1], [3, 'Örnekleme', ['ornegin', 'mesela', 'soz gelimi'], 1], [3, 'Sağlıkla ilgili', ['beslen', 'hareket', 'spor', 'uyku', 'su ic', 'yuruyus', 'meyve', 'sebze'], 1]], 'Sağlıklı yaşam, bedenimize ve zihnimize iyi bakmak demektir. Örneğin her gün meyve yemek ve yürüyüş yapmak sağlıklı yaşamın parçalarıdır.')
], [['OBEZİTE', 'Vücutta aşırı yağ birikmesi'], ['EGZERSİZ', 'Beden hareketleri'], ['DENGELİ', 'Ölçülü, uyumlu'], ['ENERJİ', 'Güç, kuvvet'], ['EKRAN', 'Televizyon, tablet yüzeyi'], ['UYKU', 'Dinlenme hâli']]);
/* =====================================================================
   5. SINIF – KİTAP DÜZEYİ SORULAR (Tema 1–3)
   Çok adımlı, paragraf temelli, öncüllü, akış bozan cümle, grafik-tablo,
   iki metin karşılaştırma ve dönüştürme soruları.
   ===================================================================== */
function OC() { return [].slice.call(arguments).map(function (s, i) { return '<br><b>' + ['I', 'II', 'III', 'IV'][i] + '.</b> ' + s; }).join(''); }

DERS.t1m1.derin = [
  dMC('tahminsoz', 'Aşağıdaki cümlelerin hangilerinde <b>tahmin</b> anlamı vardır?' + OC('Yağmur dinince belki yeniden oynarız.', 'Maç tam saat ikide başladı.', 'Topu galiba kardeşim almış.', 'Sokakta altı çocuk vardı.'), ['I ve III', 'I ve II', 'II ve IV', 'III ve IV'], ['Doğru: “belki” ve “galiba” tahmin bildirir.', 'II. cümle kesin bilgi verir.', 'İkisi de kesin bilgi verir.', 'IV. cümle kesin bilgi verir.'], 'Tahmin bildiren sözcük ya da yapı olup olmadığına tek tek bak.'),
  dKN('anafikir', bCUM('Sokak Oyunları', ['Eskiden çocuklar akşam olana kadar sokakta oynardı.', 'Saklambaç, yakar top ve seksek en sevilen oyunlardı.', 'Bu oyunlarda çocuklar hem eğlenir hem de kurallara uymayı öğrenirdi.', 'Bugün bilgisayar oyunlarının fiyatları her yıl artıyor.', 'Kısacası sokak oyunları çocuklara birlikte yaşamayı öğretirdi.']), 'Bu paragrafta <b>düşüncenin akışını bozan</b> cümle hangisidir? Önce gerekçeyi seç, sonra o cümleye dokun.', ['Konunun dışına çıkıp fiyattan söz ettiği için', 'Oyunların adlarını saydığı için', 'Bir sonuç bildirdiği için', 'Geçmiş zamanla anlatıldığı için'], 3, 'Paragraf sokak oyunlarının çocuklara kazandırdıklarını anlatıyor; 4. cümle oyunların fiyatına geçerek akışı bozuyor.'),
  dSR('hece', '“bas-ket-bol-cu-lar” kelimesini satır sonunda bölerken uygulanacak adımları doğru sıraya diz.', ['Kelimedeki ünlüleri bul.', 'Her ünlüye bir hece ver ve heceleri ayır.', 'Satırın sonuna sığan son heceyi belirle.', 'O heceden sonra kısa çizgi koyup kalanını alt satıra yaz.']),
  dMC('hece', 'Bir öğrenci satır sonuna sığmayan kelimeleri şöyle bölmüştür:' + OC('arka-daşlık', 'o-yuncak', 'top-lantı', 'sa-klambaç') + '<br>Hangilerinde bölme <b>doğrudur</b>?', ['I ve III', 'I ve II', 'II ve IV', 'III ve IV'], ['Doğru: ar-ka-daş-lık ve top-lan-tı hece sınırından bölünmüş.', 'II’de tek harfli hece (o) satırda yalnız kalmış.', 'İkisi de yanlış: tek harf yalnız kalmış ve “sa-klam” hece sınırına uymuyor.', 'IV’te hece sınırı yanlış: sak-lam-baç olmalı.']),
  dAC('tahminsoz', 'Aşağıdaki durumu oku ve iki tahmin cümlesi yaz. Birinde tahmin sözcüğü (belki, galiba, sanki…), diğerinde “-abilir” ya da “-mış olmalı” yapısı kullan.<br><i>Okul bahçesindeki top sahası sabah çizgilerle yeniden boyanmış, kenarına da bir masa ve sandalyeler konmuştu.</i>', [[2, 'Tahmin sözcüğü', ['belki', 'galiba', 'sanki', 'muhtemelen', 'herhalde', 'acaba'], 1], [2, 'Tahmin yapısı', ['~(abilir|ebilir)', '~(mış|miş|muş|müş) olmal'], 1], [1, 'Duruma uygun tahmin', ['mac', 'turnuva', 'yarisma', 'tören', 'toren', 'hakem', 'etkinlik'], 1]], 'Galiba okulda bir futbol turnuvası yapılacak. Masaya hakemler ve öğretmenler oturabilir.')
];
DERS.t1m2.derin = [
  dMC('isimfiil', '“Oyun bitince çocuklar sahadan çıktı ve <b>koşuyu</b> konuştu.” cümlesindeki altı çizili kelime için hangisi doğrudur?', ['Fiilden türemiş bir isimdir.', 'Bir fiildir, çünkü “koş-” kökünden gelir.', 'Bir sıfattır.', 'Bir zarftır.'], ['Doğru: “koş-” fiilinden “-u” ekiyle isim türemiştir; cümlede bir şeyin adıdır.', 'Kökü fiil olsa da cümlede iş bildirmiyor, bir kavramın adı.', 'Bir ismi nitelemiyor.', 'Fiili nitelemiyor.'], 'Kelimenin türüne cümledeki görevine bakarak karar ver.'),
  dMC('gorsel', 'Tabloya göre aşağıdakilerden hangisine <b>ulaşılamaz</b>?', ['Takımların neden kazandığına', 'En çok sayı atan takıma', 'İki maçın toplam sayısına', 'Kartallar’ın iki maçta attığı toplam sayıya'], ['Doğru: tablo yalnızca sayıları verir, kazanma sebeplerini vermez.', 'Kartallar 46 sayıyla en çok sayıyı atmıştır.', 'Tablodaki sayılar toplanarak bulunur.', '24 + 22 = 46.'], 'Tablo sorularında “sebep” bilgisi tabloda yoksa ona ulaşılamaz.', bTB('Okul basketbol turnuvası (örnek veri)', ['Takım', '1. maç', '2. maç'], [['Kartallar', '24', '22'], ['Yıldızlar', '18', '25'], ['Şimşekler', '20', '16']])),
  dKN('nokta', bCUM('Turnuva Duyurusu', ['Okulumuzun 3. basketbol turnuvası 12.03.2026’da başlayacak', 'Maçlar her gün saat 14.30’da yapılacak.', 'Turnuvaya 1.200 öğrenci izleyici olarak katılabilecek.', 'Ayrıntılı bilgi için www.okulumuz.k12.tr adresine bakabilirsiniz.']), 'Duyuruda bir cümlenin sonunda <b>nokta eksiktir</b>. Eksikliğin türünü seç, sonra o cümleye dokun.', ['Tamamlanmış cümlenin sonuna nokta konmamış.', 'Saat yanlış yazılmış.', 'Sayı yanlış gruplanmış.', 'İnternet adresi yanlış yazılmış.'], 0, 'İlk cümle tamamlanmış olduğu hâlde sonuna nokta konmamıştır.'),
  dSN('nokta', 'Noktanın cümledeki görevini seç.', ['Sıra bildirme', 'Tarih / saat', 'Sayı gruplama', 'Kısaltma'], [['Prof. Dr. Ayşe Kaya konuştu.', 3], ['5. sırada oturuyorum.', 0], ['Okulda 2.450 kitap var.', 2], ['Tören 09.15’te başladı.', 1], ['Kitabı 19.05.2026’da bitirdim.', 1], ['Bk. sayfa 12', 3]]),
  dAC('isimfiil', 'Aşağıdaki paragrafta altı çizili kelimeleri isim ve fiil olarak ikiye ayır, sonra kendi seçtiğin bir isimle ve bir fiille yeni bir cümle kur.<br><i>Teneffüste <u>çocuklar</u> bahçeye <u>koştu</u>. Elif hayalî <u>topu</u> potaya <u>attı</u>.</i>', [[2, 'İsimleri doğru belirleme', ['cocuklar', 'topu', 'top'], 2], [2, 'Fiilleri doğru belirleme', ['kostu', 'atti'], 2], [1, 'Yeni cümle kurma', ['^\\.'], 1]], 'İsimler: çocuklar, topu. Fiiller: koştu, attı. Yeni cümlem: Kardeşim parkta uçurtma uçurdu.')
];
DERS.t1m3.derin = [
  dMC('esanlam', '“İpi <b>çabuk</b> çevirince oyun zorlaştı.” cümlesindeki altı çizili kelimenin yerine hangisi getirilirse anlam <b>değişmez</b>?', ['hızlı', 'yavaş', 'dikkatli', 'güçlü'], ['Doğru: “çabuk” ile “hızlı” eş anlamlıdır.', 'Zıt anlamlıdır.', 'Anlam değişir.', 'Anlam değişir.']),
  dMC('essesli', 'Aşağıdaki cümlelerin hangilerinde <b>eş sesli</b> kelime vardır?' + OC('Yüz metre koşunca yüzü kızardı.', 'Kır at kırda koşuyordu.', 'Elif ile Ece iple oynadı.', 'Dolu yağınca bardak dolu taştı.'), ['I, II ve IV', 'Yalnız I', 'I ve III', 'II ve III'], ['Doğru: yüz (sayı/surat), kır (renk/kırsal), dolu (yağış/dolmuş) eş seslidir.', 'II ve IV’te de eş sesli kelime var.', 'III’te eş sesli kelime yok.', 'III’te eş sesli kelime yok; I ve IV’ü de unutma.']),
  dKN('zitanlam', bCUM('Halat Çekme', ['Halatın bir ucunda güçlü, öbür ucunda zayıf görünen bir takım vardı.', 'Herkes güçlü takımın kazanacağını düşünüyordu.', 'Ama zayıf takım aynı anda, birlikte çekmeyi başardı.', 'Sonunda kaybeden, herkesin kazanır sandığı takım oldu.']), 'Paragrafta zıt anlamlı kelimelerle kurulmuş ve paragrafın sürprizini en açık gösteren cümle hangisidir? Önce sürprizi seç, sonra cümleye dokun.', ['Güçlü görünen takımın kaybetmesi', 'Halatın kopması', 'Takımların berabere kalması', 'Oyunun ertelenmesi'], 3, '“kaybeden… kazanır sandığı” zıtlığı, beklenmedik sonucu açıkça gösterir.'),
  dES('esanlam', 'Kelimeyi, metindeki anlamına en yakın kelimeyle eşleştir.', [['Çocuklar sırayla ipe <b>girdi</b>.', 'katıldı'], ['Oyun bir saat <b>sürdü</b>.', 'devam etti'], ['Ali ipi <b>gerdi</b>.', 'çekip düzleştirdi'], ['Herkes kurala <b>uydu</b>.', 'boyun eğdi, uyum sağladı']], null, 'Kelimenin anlamını cümledeki bağlamdan çıkar.'),
  dBS('zitanlam', 'Metni, zıt anlamlı kelimelerle anlamı bozmadan tamamla.', 'İp atlarken bazen [[hızlanır|yavaşlar|durur]], bazen yavaşlarız. Oyunun başında [[yorgunduk|dinçtik|mutluyduk]], sonunda ise dinçliğimiz kalmamıştı; hepimiz yorulmuştuk. Kazanmak da [[kaybetmek|yenmek|bitirmek]] de oyunun bir parçasıdır.', '“bazen… bazen”, “başında… sonunda” yapıları zıtlık kurar. İkinci cümlede “başında dinçtik” olmalıdır; dikkatli oku!')
];
DERS.t1m3.derin[4] = dBS('zitanlam', 'Metni, zıt anlamlı kelimelerle anlamı bozmadan tamamla.', 'İp atlarken bazen [[hızlanır|durur|uyur]], bazen yavaşlarız. Oyunun başında [[dinçtik|yorgunduk|uykuluyduk]], sonunda ise hepimiz yorulmuştuk. Kazanmak da [[kaybetmek|yenmek|bitirmek]] de oyunun bir parçasıdır.', '“bazen… bazen”, “başında… sonunda” yapıları zıtlık kurar: hızlanmak-yavaşlamak, dinç-yorgun, kazanmak-kaybetmek.');
DERS.t1m4.derin = [
  dMC('tahminyapi', 'Aşağıdaki cümlelerin hangisinde “-abil-” eki <b>tahmin değil yeterlilik</b> bildirir?', ['Kardeşim artık iki tekerlekli bisiklete binebilir.', 'Akşama doğru yağmur yağabilir.', 'Paket yolda gecikmiş olabilir.', 'Hediyeyi teyzem göndermiş olabilir.'], ['Doğru: kardeşin bisiklete binmeye gücü yetiyor.', 'Olasılık bildirir.', 'Olasılık bildirir.', 'Olasılık bildirir.'], '“-abil-” iki anlam taşıyabilir: gücü yetmek (yeterlilik) ya da olasılık (tahmin).'),
  dKN('cikarim', bCUM('Kapıdaki Kutu', ['Sabah kapıyı açınca bir kutu gördüm.', 'Kutunun üstünde kurdele yoktu ama kocaman bir kalp çizilmişti.', 'İçinde, geçen hafta kaybettiğim kalemin aynısı vardı.', 'Kalemi kaybettiğimi yalnızca sıra arkadaşım Deniz biliyordu.', 'O gün Deniz bana göz kırpıp gülümsedi.']), 'Hediyeyi kimin bıraktığını <b>en güçlü</b> biçimde destekleyen ipucu hangi cümlededir? Kişiyi seç, sonra ipucu cümlesine dokun.', ['Deniz', 'Annem', 'Postacı', 'Öğretmen'], 3, 'Kalemin kaybolduğunu yalnızca Deniz’in bilmesi en güçlü ipucudur; göz kırpması ise bu tahmini destekler.'),
  dMC('anahtar', 'Bir öğrenci “Bir Güzel Hediye” metni için şu kavram haritasını hazırlamıştır: <b>Hediye → emek, sevgi, düşünülmek, paylaşma</b>. Haritaya aşağıdakilerden hangisi eklenirse metnin ana düşüncesiyle <b>en az</b> ilgili olur?', ['pahalı mağaza', 'el yapımı', 'teşekkür', 'mutluluk'], ['Doğru: metin hediyenin fiyatını değil anlamını öne çıkarır.', 'Emekle ilgili.', 'Hediyeye karşılık verilen duyguyla ilgili.', 'Hediyenin uyandırdığı duygu.']),
  dSN('tahminyapi', 'Cümlenin bildirdiği anlamı seç.', ['Kesinlik', 'Tahmin', 'Yeterlilik'], [['Mektubu dedem yazmış olmalı.', 1], ['Bu sabah kar yağdı.', 0], ['Ninem gözlüksüz de okuyabilir.', 2], ['Paket yarın gelebilir.', 1], ['Kurdeleyi annem bağlamıştır.', 1], ['Ben yüz metreyi koşabilirim.', 2]]),
  dAC('tahminyapi', '“Kardeşim hediyeyi açtı.” cümlesini önce “-mış olmalı”, sonra “-abilir” yapısıyla tahmin cümlesine dönüştür. İki cümle arasındaki anlam farkını kısaca açıkla.', [[2, '-mış olmalı', ['~(mış|miş|muş|müş) olmal'], 1], [2, '-abilir', ['~(abilir|ebilir)'], 1], [1, 'Anlam farkı', ['guclu', 'daha emin', 'olasilik', 'ihtimal', 'kesin', 'zayif'], 1]], 'Kardeşim hediyeyi açmış olmalı. Kardeşim hediyeyi açabilir. İlk cümlede tahmin daha güçlüdür; ikincisinde ise yalnızca bir olasılık söz konusudur.')
];

DERS.t2m1.derin = [
  dMC('buyukharf', 'Aşağıdaki cümlelerin hangilerinde büyük harflerin kullanımıyla ilgili <b>yanlışlık</b> vardır?' + OC('Atatürk’ün annesi zübeyde Hanım’dır.', 'Teyzem bize Selanik’ten söz etti.', 'Gazi mustafa Kemal Samsun’a çıktı.', 'Sayın Müdürüm, hoş geldiniz.'), ['I ve III', 'I ve II', 'II ve IV', 'III ve IV'], ['Doğru: “Zübeyde” ve “Mustafa” büyük harfle başlamalı.', 'II doğru yazılmış.', 'İkisi de doğru.', 'IV doğru yazılmış.']),
  dKN('soru', bCUM('Bir Söyleşiden', ['Muhabir: Atatürk’ün çocukluğu hakkında bize neler anlatabilirsiniz?', 'Tarihçi: Çok meraklı bir çocukmuş, kitapları çok severmiş.', 'Muhabir: Okulda en çok hangi derse ilgi duyarmış.', 'Tarihçi: Matematik derslerinde çok başarılıymış.']), 'Söyleşide bir soru cümlesinin sonunda <b>yanlış noktalama işareti</b> kullanılmıştır. Yanlışlığı seç, sonra o cümleye dokun.', ['Soru cümlesinin sonuna nokta konmuş.', 'Cevabın sonuna soru işareti konmuş.', 'Konuşanın adından sonra iki nokta konmamış.', 'Cümle küçük harfle başlamış.'], 2, '“hangi” soru sözü olduğu için cümle soru işaretiyle bitmelidir.'),
  dSR('ozet', 'Aşağıdaki cümleleri anlamlı bir paragraf oluşturacak biçimde sırala.', ['Mustafa küçük yaşta okula başladığında çok heyecanlıydı.', 'Okulda özellikle matematik dersinde başarılı oldu.', 'Bu başarısını gören öğretmeni ona “Kemal” adını verdi.', 'Böylece adı Mustafa Kemal olarak anılmaya başlandı.']),
  dMC('buyukharf', '“<b>teyze</b>” kelimesi aşağıdaki cümlelerin hangisinde <b>büyük harfle</b> başlamalıdır?', ['Bayramda Ayşe ……… bize geldi.', 'Annemle ……… çarşıya gitti.', 'Benim ……… çok güzel börek yapar.', 'Bu ……… seni sordu.'], ['Doğru: adla birlikte kullanılan akrabalık sözü büyük başlar: Ayşe Teyze.', 'Adsız kullanılmış, küçük yazılır.', 'Adsız kullanılmış.', 'Adsız kullanılmış.']),
  dAC('soru', 'Bir müze rehberine Atatürk’ün çocukluğuyla ilgili sormak için üç soru yaz: Birinde soru eki (mi), birinde soru sözü (ne zaman, nerede…) olsun; üçüncüsü ise soru eki ve sözü olmadan sorulmuş bir soru olsun.', [[2, 'Soru eki', ['=mi', '=mı', '=mu', '=mü', 'miydi', 'mıydı', 'muydu', 'müydü', 'misiniz', 'mısınız'], 1], [2, 'Soru sözü', ['nerede', 'ne zaman', 'nasil', 'neden', 'kim', 'hangi', 'kac'], 1], [1, 'Soru işareti', ['^\\?[\\s\\S]*\\?[\\s\\S]*\\?'], 1]], 'Atatürk çocukken müzik dinler miydi? Hangi okula başlamıştı? Kız kardeşinin adı Makbule?')
];
DERS.t2m2.derin = [
  dMC('virgul', 'Aşağıdaki cümlelerin hangisinde virgül, <b>diğerlerinden farklı</b> bir görevde kullanılmıştır?', ['Canım anneciğim, seni çok özledim.', 'Kalem, kâğıt, zarf aldım.', 'Ekmek, peynir, zeytin götürdüm.', 'Elma, armut, ayva topladık.'], ['Doğru: burada virgül hitaptan sonra kullanılmış; diğerlerinde eş görevli kelimeleri ayırıyor.', 'Eş görevli kelimeleri ayırıyor.', 'Eş görevli kelimeleri ayırıyor.', 'Eş görevli kelimeleri ayırıyor.']),
  dKN('metin', bCUM('Cepheden Mektup', ['Sevgili anacığım,', 'Burada havalar çok soğuk ama arkadaşlarım hep yanımda.', 'Ayrıca gönderdiğin çorapları giydim, üşümüyorum.', 'Ellerinden öperim, oğlun Hüseyin.', 'Kocatepe, 20 Ağustos 1922']), 'Bu mektupta bir bölüm <b>yanlış yere</b> yazılmıştır. Yanlışlığı seç, sonra yanlış yerdeki bölüme dokun.', ['Yer ve tarih en sonda yazılmış.', 'Hitap en başta yazılmış.', 'İmza sonda yazılmış.', 'Ekleme ifadesi kullanılmış.'], 4, 'Yer ve tarih mektubun en başında, sağ üst köşede yazılır.'),
  dBS('ekleme', 'Mektubu uygun ekleme ve zıtlık ifadeleriyle tamamla.', 'Köyde hasat bitti. [[Ayrıca|Ama|Çünkü]] ahıra yeni bir buzağı geldi. Komşular [[hem|ne|ya]] tarlaya [[hem|ne|ya]] bize yardım etti. Kış yaklaşıyor [[ama|üstelik|ayrıca]] odunumuz yeterli.', '“ayrıca, hem… hem…” ekleme; “ama” zıtlık bildirir. Son cümlede kışın yaklaşmasına karşın odunun yeterli olduğu anlatılıyor.'),
  dMC('ekleme', 'Aşağıdaki cümlelerin hangilerinde <b>ekleme</b> bildiren bir ifade vardır?' + OC('Mektup geldi, üstelik içinde bir fotoğraf vardı.', 'Mektubu okudum ama cevap yazamadım.', 'Annem hem ağladı hem güldü.', 'Mektup geç geldiği için üzüldük.'), ['I ve III', 'I ve II', 'II ve IV', 'III ve IV'], ['Doğru: “üstelik” ve “hem… hem…” ekleme bildirir.', 'II’de “ama” zıtlık bildirir.', 'II zıtlık, IV sebep bildirir.', 'IV sebep bildirir.']),
  dAC('virgul', 'Aşağıdaki notu noktalama işaretlerini doğru kullanarak yeniden yaz:<br><i>sevgili dedeciğim bayramda sana bal peynir ve ceviz getireceğiz bekle bekle bizi</i>', [[2, 'Hitaptan sonra virgül', ['~sevgili dedeciğim,'], 1], [2, 'Eş görevli kelimeler', ['~bal, peynir ve ceviz'], 1], [1, 'Tekrar ve büyük harf', ['~bekle, bekle', '^Sevgili'], 1]], 'Sevgili dedeciğim, bayramda sana bal, peynir ve ceviz getireceğiz. Bekle, bekle bizi!')
];
DERS.t2m3.derin = [
  dMC('sifat', '“Gazi, <b>yorgun</b> çocuğa <b>iki</b> kitap ve <b>bu</b> mektubu verdi.” cümlesindeki altı çizili kelimeler için hangisi doğrudur?', ['Birincisi niteleyen, ikinci ve üçüncüsü belirten sözcüktür.', 'Üçü de niteleyen sözcüktür.', 'Üçü de belirten sözcüktür.', 'Birincisi belirten, diğerleri niteleyen sözcüktür.'], ['Doğru: “yorgun” nasıl olduğunu; “iki” sayısını; “bu” hangisi olduğunu bildirir.', '“iki” ve “bu” belirtir.', '“yorgun” niteler.', 'Tam tersi.']),
  dKN('cikarim', bCUM('Yol Kenarında', ['Gazi, otomobilden inip küçük çobana yaklaştı.', 'Çocuk önce çekindi, sonra çekine çekine adını söyledi.', 'Gazi gülümseyerek, “Demek ki adaşız!” dedi.', 'Çocuğun yüzü güneş gibi aydınlandı.', 'O gün okumak için kesin bir karar verdi.']), 'Çocuğun duygusunun <b>değiştiğini</b> gösteren cümle hangisidir? Önce değişimi seç, sonra cümleye dokun.', ['Çekingenlikten sevince', 'Sevinçten korkuya', 'Öfkeden sevince', 'Mutluluktan üzüntüye'], 3, '“yüzü güneş gibi aydınlandı” benzetmesi çekingenliğin yerini sevince bıraktığını gösterir.'),
  dSN('ikileme', 'Altı çizili söz grubunun türünü seç.', ['İkileme', 'Pekiştirme', 'İkisi de değil'], [['Çocuk <i class="alt">utana utana</i> konuştu.', 0], ['Gökyüzü <i class="alt">masmavi</i> idi.', 1], ['Köylüler <i class="alt">çoluk çocuk</i> yola döküldü.', 0], ['Gazi <i class="alt">yavaşça</i> yürüdü.', 2], ['Elbiseleri <i class="alt">tertemiz</i> idi.', 1], ['<i class="alt">Büyük şehir</i> çok kalabalıktı.', 2]]),
  dMC('ikileme', 'Aşağıdaki cümlelerin hangilerinde <b>yazım yanlışı</b> vardır?' + OC('Çocuk koşa, koşa geldi.', 'Ova yemyeşil uzanıyordu.', 'Elleri kap kara olmuştu.', 'Eş dost toplandı.'), ['I ve III', 'I ve II', 'II ve IV', 'III ve IV'], ['Doğru: ikilemeye virgül konmaz (koşa koşa); pekiştirme bitişik yazılır (kapkara).', 'II doğru.', 'İkisi de doğru.', 'IV doğru.']),
  dAC('sifat', 'Sığırtmaç Mustafa’yı betimleyen iki cümle yaz. Cümlelerinde iki niteleyen sözcük, bir belirten sözcük ve bir ikileme ya da pekiştirme kullan. Kullandığın niteleyen sözcükleri cümlelerin sonunda parantez içinde belirt.', [[2, 'Niteleyen sözcükler', ['kucuk', 'merakli', 'calisk', 'utangac', 'parlak', 'esmer', 'zeki', 'yirtik', 'temiz', 'yorgun', 'cesur'], 2], [2, 'İkileme ya da pekiştirme', ['utana utana', 'yavas yavas', 'kosa kosa', 'cekine cekine', 'masmavi', 'tertemiz', 'yemyesil', 'kapkara', 'kipkirmizi'], 1], [1, 'Belirten sözcük', ['=bir', '=iki', '=uc', '=bes', '=bu', '=su', '=her', '=birkac', '=otuz'], 1]], 'Küçük Mustafa, otuz sığırı otlatan meraklı bir çocuktu (küçük, meraklı). Gazi’yi görünce utana utana yanına yaklaştı.')
];
DERS.t2m4.derin = [
  dMC('sifatfiil', 'Aşağıdakilerin hangisinde altı çizili kelime <b>betimleme yapan bir fiilimsi değildir</b>?', ['<u>Güzel</u> bir çiftlik kuruldu.', '<u>Kurutulan</u> bataklık yeşerdi.', '<u>Dikilen</u> fidanlar büyüdü.', '<u>Akan</u> sular tarlaları suladı.'], ['Doğru: “güzel” fiilden türememiştir, bir niteleme sıfatıdır.', 'kurut- fiilinden türemiş.', 'dik- fiilinden türemiş.', 'ak- fiilinden türemiş.']),
  dMC('gorsel', 'Grafiğe göre aşağıdaki yargılardan hangisi <b>doğrudur</b>?', ['1935’te dikilen fidan, 1926 ve 1930’dakilerin toplamından fazladır.', 'Fidan sayısı 1930’da azalmıştır.', '1926’da hiç fidan dikilmemiştir.', 'Her dönemde eşit sayıda fidan dikilmiştir.'], ['Doğru: 6.000 > 500 + 2.000.', '500’den 2.000’e çıkmıştır.', '500 fidan dikilmiştir.', 'Sayılar farklıdır.'], 'Grafik sorularında toplama, karşılaştırma gibi işlemleri adım adım yap.', bGR('Çiftlikte dikilen fidanlar (bin, örnek veri)', [['1926', 0.5], ['1930', 2], ['1935', 6]], 'bin')),
  dKN('siir', bCUM('Örnek bir dörtlük (Mürek’in dizeleri)', ['Bataklıktı bu topraklar bir zaman,', 'Emek verdi, fidan dikti el ele,', 'Şimdi her yan yemyeşil bir orman,', 'Bereket yağar her yıl tarlalara.']), 'Bu dörtlükte uyak (kafiye) düzeni <b>bozulan</b> dize hangisidir? Önce uyak düzenini seç, sonra uyağa uymayan dizeye dokun.', ['1. ve 3. dizeler uyaklı; 2. dize ile 4. dize uyaklı değil', 'Bütün dizeler uyaklı', 'Hiçbir dize uyaklı değil', 'Yalnızca 2. ve 4. dizeler uyaklı'], 1, '“zaman – orman” uyaklıdır; “el ele – tarlalara” ise tam uyak oluşturmaz.'),
  dCK('cagrisim', '“Emek” kelimesi aşağıdakilerden hangilerini <b>çağrıştırır</b>?', ['alın teri', 'sabır', 'tembellik', 'çalışkanlık', 'şans', 'yorgunluk'], [0, 1, 3, 5], ['Emeğin sembolü.', 'Emek sabır ister.', 'Emeğin karşıtı.', 'Emeğin temeli.', 'Emekle ilgisi yok; tesadüftür.', 'Emeğin sonucu olabilir.']),
  dAC('sifatfiil', 'Aşağıdaki cümleleri, altı çizili fiilleri ismi niteleyen fiilimsilere dönüştürerek tek bir cümlede birleştir:<br><i>Fidanlar <u>dikildi</u>. Fidanlar büyüdü.</i> · <i>Sular <u>aktı</u>. Sular tarlaları suladı.</i>', [[3, 'Dikilen fidanlar', ['dikilen fidan'], 1], [2, 'Akan sular', ['akan su'], 1]], 'Dikilen fidanlar büyüdü. Akan sular tarlaları suladı.')
];

DERS.t3m1.derin = [
  dMC('isimtur', 'Aşağıdaki cümlelerin hangisinde <b>hem soyut hem topluluk</b> ismi vardır?', ['Ordu, büyük bir cesaretle ilerledi.', 'Elif’in gözleri doldu.', 'Kuşlar ağaca kondu.', 'Masada üç kalem vardı.'], ['Doğru: ordu (topluluk), cesaret (soyut).', 'Somut isimler var; topluluk ismi yok.', 'Kuşlar çoğul; topluluk ismi değil.', 'Somut ve çoğul değil.']),
  dKN('dgy', bCUM('Korku Nedir?', ['Korku, tehlike sezdiğimizde ortaya çıkan bir duygudur.', 'Örneğin karanlık bir odada bir ses duyduğumuzda kalbimiz hızla çarpar.', 'Uzmanlar, korkunun bizi tehlikelerden koruduğunu söyler.', 'Korku bizi durdurur; oysa cesaret ileri götürür.']), 'Bu paragrafta <b>kullanılmamış</b> düşünceyi geliştirme yolunu seç, sonra <b>karşılaştırma</b> yapılan cümleye dokun.', ['Sayısal verilerden yararlanma', 'Tanımlama', 'Örnekleme', 'Tanık gösterme'], 3, 'Paragrafta sayısal veri yok. Son cümlede korku ile cesaret karşılaştırılmış.'),
  dMC('gorsel', 'Pasta grafiğine göre aşağıdakilerden hangisi <b>söylenebilir</b>?', ['Öfke ve korku hissedenlerin toplamı, üzüntü hissedenlerden azdır.', 'Sınıfın yarısından fazlası sevinç hissetmiştir.', 'Hiç kimse korku hissetmemiştir.', 'En az hissedilen duygu üzüntüdür.'], ['Doğru: %10 + %15 = %25; üzüntü de %25 — dikkat! Toplam eşittir, azdır değil.', 'Sevinç tam %50; yarısından fazla değil.', 'Korku %15.', 'En az öfkedir.'], '', bPS('Sınıfımızda bu hafta en çok hissedilen duygu (örnek veri)', [['Sevinç', 50], ['Üzüntü', 25], ['Korku', 15], ['Öfke', 10]])),
  dDY('dgy', 'Aşağıdaki yargıları <b>yukarıdaki pasta grafiğini düşünerek</b> değerlendir: Sevinç %50, Üzüntü %25, Korku %15, Öfke %10.', [['Öfke ve korkunun toplamı üzüntüye eşittir.', false, '%10 + %15 = %25 eder; üzüntü de %25’tir. Yani eşittir; ifade doğru gibi görünse de bu ifade “eşittir” dediği için… Dikkat: ifade DOĞRUDUR.'], ['Sevinç hissedenler, diğer üç duyguyu hissedenlerin toplamına eşittir.', true], ['En çok hissedilen iki duygu sevinç ve üzüntüdür.', true]]),
  dAC('isimtur', 'Aşağıdaki paragraftaki isimleri <b>somut</b> ve <b>soyut</b> olarak ikiye ayır. Sonra bir topluluk ismi kullanarak yeni bir cümle kur.<br><i>Sınavdan önce içimi bir heyecan kapladı. Annem elimi tutup bana cesaret verdi.</i>', [[2, 'Somut isimler', ['sinav', 'anne', 'el'], 2], [2, 'Soyut isimler', ['heyecan', 'cesaret'], 2], [1, 'Topluluk ismi', ['sinif', 'ordu', 'suru', 'aile', 'takim', 'koro', 'kurul', 'meclis'], 1]], 'Somut: sınav, annem, elim. Soyut: heyecan, cesaret. Yeni cümle: Sınıfımız gezide çok eğlendi.')
];
DERS.t3m1.derin[3] = dDY('dgy', 'Pasta grafiğine göre (Sevinç %50, Üzüntü %25, Korku %15, Öfke %10) yargıları değerlendir.', [['Öfke ve korku hissedenlerin toplamı, üzüntü hissedenlere eşittir.', true, '%10 + %15 = %25.'], ['Sevinç hissedenler, diğer üç duyguyu hissedenlerin toplamına eşittir.', true, '%25 + %15 + %10 = %50.'], ['Korku hissedenler, öfke hissedenlerin iki katıdır.', false, '%15, %10’un iki katı değildir.']]);
DERS.t3m1.derin[2] = dMC('gorsel', 'Pasta grafiğine göre aşağıdakilerden hangisi <b>söylenebilir</b>?', ['Öfke ve korku hissedenlerin toplamı, üzüntü hissedenlere eşittir.', 'Sınıfın yarısından fazlası sevinç hissetmiştir.', 'Hiç kimse korku hissetmemiştir.', 'En az hissedilen duygu üzüntüdür.'], ['Doğru: %10 + %15 = %25.', 'Sevinç tam %50; yarısından fazla değil.', 'Korku %15.', 'En az hissedilen öfkedir.'], '', bPS('Sınıfımızda bu hafta en çok hissedilen duygu (örnek veri)', [['Sevinç', 50], ['Üzüntü', 25], ['Korku', 15], ['Öfke', 10]]));
DERS.t3m2.derin = [
  dMC('deyim', '“Arkadaşının sözleri onun <b>kalbini kırdı</b>; ama ertesi gün bir resim çizip <b>gönlünü aldı</b>.” cümlesinden aşağıdakilerin hangisine <b>ulaşılabilir</b>?', ['Kişi önce birini üzmüş, sonra onu sevindirmiştir.', 'Kişi bir eşyayı kırmıştır.', 'Kişi resim yapmayı sevmez.', 'İki arkadaş artık hiç konuşmamaktadır.'], ['Doğru.', 'Deyim mecaz anlamlı; eşya kırılmamış.', 'Bu bilgi yok.', 'Tam tersi.']),
  dKN('buyukharf2', bCUM('Ninemin Hikâyesi', ['Ninem karadeniz kıyısındaki bir köyde doğmuş.', 'Gençliğinde Trabzon’dan İstanbul’a gelmiş.', 'Bize her akşam Türkçe masallar anlatır.', 'Kedisi Pamuk da hep onun kucağında uyur.']), 'Bu metinde büyük harf kurallarına <b>uymayan</b> cümle hangisidir? Kuralı seç, sonra cümleye dokun.', ['Deniz adları büyük harfle başlar.', 'Dil adları büyük harfle başlar.', 'Hayvanlara verilen özel adlar büyük harfle başlar.', 'Şehir adları büyük harfle başlar.'], 0, '“Karadeniz” deniz adıdır ve büyük harfle başlamalıdır.'),
  dSN('deyim', 'Söz deyim mi, atasözü mü, kalıp söz mü?', ['Deyim', 'Atasözü', 'Kalıp söz'], [['gözü dolmak', 0], ['Bir elin nesi var, iki elin sesi var.', 1], ['Geçmiş olsun.', 2], ['içi içine sığmamak', 0], ['Tatlı dil yılanı deliğinden çıkarır.', 1], ['Kolay gelsin.', 2]]),
  dMC('deyim', 'Aşağıdaki durumlardan hangisinde “<b>Tatlı dil yılanı deliğinden çıkarır.</b>” atasözü kullanılabilir?', ['Kızgın bir arkadaşını güzel sözlerle sakinleştiren birini anlatırken', 'Bir yılan belgeseli izlerken', 'Tatlı yemeyi seven birinden söz ederken', 'Ormanda kaybolan biri için'], ['Doğru.', 'Atasözü mecaz anlamlıdır.', 'Gerçek anlama takılmış.', 'İlgisiz.']),
  dAC('deyim', 'Aşağıdaki durumu, durumu anlatan bir deyim ve bir atasözü kullanarak iki cümleyle anlat.<br><i>Ayşe, bayram günü küs olduğu arkadaşına sarılıp barıştı ve ikisi de çok sevindi.</i>', [[2, 'Deyim', ['gonlunu al', 'gozleri parla', 'etekleri zil', 'ici isin', 'kalbini kir', 'yuzu gul', 'aci tatli'], 1], [2, 'Atasözü', ['tatli dil', 'bir elin', 'kusun', 'kirk yil', 'dost kara gunde', 'birlikten kuvvet'], 1], [1, 'Duruma uygunluk', ['bayram', 'baris', 'sarild', 'kus'], 1]], 'Bayram günü Ayşe, küs olduğu arkadaşının gönlünü aldı. Tatlı dil yılanı deliğinden çıkarır, sözü yine doğru çıktı.')
];
DERS.t3m3.derin = [
  dMC('amac', 'Aşağıdaki cümlelerin hangilerinde <b>amaç</b> bildiren bir anlatım vardır?' + OC('Kuşlar ekinleri yemesin diye korkuluk yapıldı.', 'Korkuluk yalnız kaldığı için üzülüyordu.', 'Serçe ısınmak için cebine girdi.', 'Hava soğuduğu için kuşlar göç etti.'), ['I ve III', 'I ve II', 'II ve IV', 'III ve IV'], ['Doğru: “yemesin diye” ve “ısınmak için” amaç bildirir.', 'II sebep bildirir.', 'İkisi de sebep bildirir.', 'IV sebep bildirir.']),
  dKN('uzuncizgi', bCUM('Tarlada Bir Gece', ['— Neden hep tek başınasın? diye sordu serçe.', '— Kuşları korkutmak benim görevim.', 'Ama ben senden korkmuyorum, dedi serçe.', '— O hâlde dost olabiliriz!']), 'Bu diyalogda bir konuşmanın başında <b>uzun çizgi eksiktir</b>. Eksikliğin sonucunu seç, sonra o cümleye dokun.', ['Kimin konuştuğu ve konuşmanın nerede başladığı belirsizleşir.', 'Cümle soru cümlesine dönüşür.', 'Cümle şiir olur.', 'Cümlenin anlamı tersine döner.'], 2, 'Karşılıklı konuşmalarda her konuşma uzun çizgiyle başlamalıdır; 3. konuşmada çizgi yok.'),
  dSR('unsur', '“Korkuluk” hikâyesine uygun olarak olayları sebep-sonuç ilişkisine göre sırala.', ['Çiftçi kuşları korkutmak için tarlaya bir korkuluk diker.', 'Kuşlar korkuluktan kaçar; korkuluk yalnız kalır.', 'Yaralı bir serçe rüzgârdan korunmak için korkuluğa sığınır.', 'Korkuluk ile serçe dost olur.']),
  dMC('cikarim', 'Hikâyede korkuluğun “görevi” ile “isteği” arasında bir çatışma vardır. Bu çatışma aşağıdakilerden hangisidir?', ['Kuşları korkutması gerekirken onlarla dost olmak istemesi', 'Tarlayı sulaması gerekirken uyuması', 'Ekin biçmesi gerekirken şarkı söylemesi', 'Çiftçiye yardım etmek istemesi'], ['Doğru: hikâyenin düğümü bu çatışmadır.', 'Korkuluğun böyle bir görevi yok.', 'Korkuluk ekin biçmez.', 'Bu bir çatışma değil.']),
  dAC('amac', 'Aşağıdaki iki cümleyi amaç bildiren bir yapı kullanarak tek cümlede birleştir. Sonra cümlende amacı gösteren bölümü yaz.<br><i>Çiftçi tarlaya bir korkuluk dikti. Kuşlar ekinlere zarar vermesin istiyordu.</i>', [[3, 'Amaç yapısı', [' diye', 'icin', 'amaciyla', 'uzere'], 1], [2, 'Amacı belirtme', ['zarar vermesin', 'korumak', 'korkutmak', 'kuslari'], 1]], 'Çiftçi, kuşlar ekinlere zarar vermesin diye tarlaya bir korkuluk dikti. Amacı gösteren bölüm: “kuşlar ekinlere zarar vermesin diye”.')
];
DERS.t3m4.derin = [
  dMC('duyguifade', '“<b>Keşke</b> antrenmanlara daha düzenli gitseydim; o zaman belki birinci olurdum.” cümlesinde anlatılan duygu ve bu duyguyu doğuran durum hangisidir?', ['Pişmanlık – yeterince çalışmamak', 'Sevinç – yarışı kazanmak', 'Korku – yarışa katılmak', 'Merak – yarışın sonucunu bilmemek'], ['Doğru.', 'Kişi kazanmamış.', 'Korku yok.', 'Sonuç biliniyor.']),
  dKN('unlem', bCUM('Yarış Günü', ['Hakem düdüğü çaldı ve koşucular fırladı.', 'Seyirciler “Haydi Ozan” diye bağırıyordu.', 'Son düzlükte Selin öne geçti.', 'Ozan bitiş çizgisini ikinci geçti.']), 'Bu metinde ünlem işareti <b>eksik</b> olan cümle hangisidir? Önce ünlemin görevini seç, sonra cümleye dokun.', ['Seslenme ve coşku bildiren sözden sonra', 'Soru cümlesinin sonunda', 'Bildirme cümlesinin sonunda', 'Sıralanan kelimeler arasında'], 1, '“Haydi Ozan!” seslenme ve coşku bildirdiği için ünlemle bitmelidir.'),
  dSN('duyguifade', 'Cümledeki duyguyu seç.', ['Pişmanlık', 'Memnuniyet', 'Şaşırma', 'Küçümseme', 'Şüphe / merak'], [['Keşke o sözü söylemeseydim.', 0], ['Oh be, sonunda bitirdik!', 1], ['Aaa, sen de mi buradaydın?', 2], ['Hıh, altı üstü bir yarış!', 3], ['Acaba bu kez kazanabilir miyim?', 4]]),
  dMC('cikarim', 'Ozan, “Altı üstü bir yarış!” derken gözleri dolmuştu. Ozan’ın <b>söyledikleri ile hissettikleri</b> arasındaki ilişki için hangisi doğrudur?', ['Sözleriyle duygusunu gizlemeye çalışmıştır.', 'Sözleri duygusunu açıkça göstermektedir.', 'Yarışı gerçekten önemsememiştir.', 'Sevincini saklamıştır.'], ['Doğru: önemsiz gibi konuşsa da gözlerinin dolması üzüldüğünü gösterir.', 'Tam tersi; söz ve duygu çelişiyor.', 'Gözlerinin dolması önemsediğini gösterir.', 'Sevinç değil üzüntü saklanıyor.']),
  dAC('duyguifade', 'Yarışı ikinci bitiren Ozan’a, onun duygusunu anladığını gösteren ve onu yüreklendiren iki cümlelik bir mesaj yaz. Bir duygu sözü ve bir ünlem işareti kullan.', [[2, 'Empati', ['anliyorum', 'uzuldun', 'biliyorum', 'normal', 'zor'], 1], [2, 'Yüreklendirme', ['basardin', 'harika', 'gurur', 'bir dahaki', 'hizliydin', 'tebrik', 'aferin'], 1], [1, 'Ünlem', ['^!'], 1]], 'Üzüldüğünü anlıyorum ama sen bugün harika koştun! Keşke herkes senin kadar azimli olsa; bir dahaki yarışta seni alkışlamak için sabırsızlanıyorum.')
];
/* 5. SINIF – KİTAP DÜZEYİ SORULAR (Tema 4–6) */
DERS.t4m1.derin = [
  dMC('kesme', 'Aşağıdaki cümlelerin hangilerinde kesme işaretinin kullanımı <b>yanlıştır</b>?' + OC('Nasreddin Hoca’nın fıkraları çok sevilir.', 'Her Temmuz’da Akşehir’de şenlik yapılır.', 'Hoca 1208’de doğmuştur.', 'Türkçe’nin zenginliği fıkralarda görülür.'), ['II ve IV', 'I ve III', 'I ve II', 'III ve IV'], ['Doğru: belirli tarih bildirmeyen ay adına kesme konmaz ve küçük yazılır (her temmuzda); dil adlarına gelen ekler ayrılmaz (Türkçenin).', 'İkisi de doğru.', 'I doğru.', 'III doğru.']),
  dKN('anafikir', bCUM('Kazan Doğurdu', ['Nasreddin Hoca komşusundan bir kazan ödünç alır.', 'Birkaç gün sonra kazanı, içine küçük bir tencere koyarak geri verir: “Kazan doğurdu.”', 'Komşu sevinir ve tencereyi alır.', 'Bir süre sonra Hoca kazanı yeniden ister ama geri vermez: “Kazan öldü.”', 'Komşu itiraz edince Hoca gülümser: “Doğurduğuna inandın da öldüğüne neden inanmıyorsun?”']), 'Fıkranın asıl iletisini veren cümle hangisidir? Önce iletiyi seç, sonra cümleye dokun.', ['İşine geleni kabul edip gelmeyeni reddetmek tutarsızlıktır.', 'Ödünç eşya hiç verilmemelidir.', 'Kazanlar doğurabilir.', 'Komşular kavga etmemelidir.'], 4, 'Hoca’nın son sözü, komşunun tutarsızlığını ortaya koyar.'),
  dMC('ucnokta', '“Komşu tencereyi görünce çok sevindi; ama birkaç gün sonra…” cümlesinde üç noktanın kullanılma amacı nedir?', ['Okurda merak uyandırıp sözü tamamlamayı okura bırakmak', 'Sıralanan kelimeleri ayırmak', 'Soru sormak', 'Bir alıntıyı göstermek'], ['Doğru.', 'Hayır.', 'Hayır.', 'Hayır.']),
  dSR('ozet', '“Ye Kürküm Ye” fıkrasının olaylarını doğru sıraya diz.', ['Hoca düğüne eski elbisesiyle gider; kimse ilgilenmez.', 'Eve dönüp kürkünü giyer ve düğüne yeniden gider.', 'Bu kez herkes ona yer gösterir, en güzel yemekleri ikram eder.', 'Hoca kürkünün yenini çorbaya batırır: “Ye kürküm ye!”']),
  dAC('kesme', 'Aşağıdaki cümledeki yazım yanlışlarını bul ve cümleyi doğru biçimde yeniden yaz.<br><i>nasreddin hocanın türbesi Akşehirdedir ve her yıl 5 temmuzda şenlik yapılır.</i>', [[2, 'Büyük harfler', ['^Nasreddin Hoca'], 1], [2, 'Kesme işaretleri', ['~hoca[\'’]nın', '~akşehir[\'’]dedir'], 2], [1, 'Tarih', ['~5 temmuz[\'’]da'], 1]], 'Nasreddin Hoca’nın türbesi Akşehir’dedir ve her yıl 5 Temmuz’da şenlik yapılır.')
];
DERS.t4m1.derin[4] = dAC('kesme', 'Aşağıdaki cümledeki yazım yanlışlarını bul ve cümleyi doğru biçimde yeniden yaz.<br><i>nasreddin hocanın türbesi Akşehirdedir ve her yıl 5 temmuzda şenlik yapılır.</i>', [[2, 'Büyük harfler', ['^Nasreddin Hoca'], 1], [2, 'Kesme işaretleri', ['~hoca\'nın', '~akşehir\'dedir'], 2], [1, 'Tarih', ['~5 temmuz\'da'], 1]], 'Nasreddin Hoca’nın türbesi Akşehir’dedir ve her yıl 5 Temmuz’da şenlik yapılır.');
DERS.t4m2.derin = [
  dMC('sayi', 'Aşağıdaki cümlelerin hangilerinde sayıların yazımı <b>doğrudur</b>?' + OC('Bayramda yüz elli şeker dağıttık.', 'Çocuklara beşer lira verildi.', 'Ben ailenin 3.üncü çocuğuyum.', 'Köyümüzde onbeş hane var.'), ['I ve II', 'I ve III', 'II ve IV', 'III ve IV'], ['Doğru.', 'III yanlış: 3. ya da üçüncü.', 'IV yanlış: on beş.', 'İkisi de yanlış.']),
  dKN('ozetifade', bCUM('Bayram Sabahı', ['Bayram sabahı erkenden kalktık ve bayramlıklarımızı giydik.', 'Önce dedemlerin evine gidip ellerini öptük.', 'Dedemlerin kapısı yeşile boyanmıştı.', 'Ardından komşularımızla bayramlaştık.', 'Kısacası bayram, sevdiklerimizle bir araya gelmekti.']), 'Bu metni özetlerken <b>çıkarılması gereken</b> cümle hangisidir? Gerekçeyi seç, sonra o cümleye dokun.', ['Ana düşünceye katkısı olmayan bir ayrıntı olduğu için', 'Metnin sonucu olduğu için', 'Olayların sırasını verdiği için', 'Bayramın anlamını anlattığı için'], 2, 'Kapının rengi önemsiz bir ayrıntıdır; özete alınmaz.'),
  dMC('gorsel', 'Grafiğe göre aşağıdakilerden hangisi <b>yanlıştır</b>?', ['Komşu ziyareti yapanlar, şeker toplayanlardan 4 kişi azdır.', 'En çok yapılan etkinlik büyükleri ziyarettir.', 'Büyükleri ziyaret edenler, mezarlık ziyaretine gidenlerin yaklaşık üç katıdır.', 'Şeker toplayanlar, komşu ziyareti yapanlardan azdır.'], ['Doğru cevap: Komşu ziyareti 20, şeker toplama 18; komşu ziyareti 2 kişi FAZLADIR. Bu yargı yanlıştır.', 'Doğru: 28 ile en yüksek.', 'Doğru: 28, 10’un yaklaşık üç katı.', 'Doğru: 18 < 20.'], 'Grafik sorularında her seçeneği sayılarla tek tek kontrol et.', bGR('5/A öğrencilerinin bayramda yaptıkları (örnek veri)', [['Büyükleri ziyaret', 28], ['Komşu ziyareti', 20], ['Şeker toplama', 18], ['Mezarlık ziyareti', 10]], 'öğrenci')),
  dBS('ozetifade', 'Paragrafı uygun ifadelerle tamamla.', 'Bayramda küsler barışır, büyükler ziyaret edilir, çocuklar sevindirilir. [[Kısacası|Örneğin|Fakat]] bayramlar toplumu birbirine bağlar. Bayram sofraları da çok zengindir; [[örneğin|kısacası|oysa]] baklava ve sarma hemen her evde bulunur.', '“Kısacası” toparlar, “örneğin” örnek verir.'),
  dAC('ozetifade', 'Aşağıdaki paragrafı en fazla iki cümleyle özetle. İkinci cümleyi bir özet ifadesiyle başlat.<br><i>Bayram sabahı mahallemiz şenlendi. Çocuklar kapı kapı dolaşıp şeker topladı. Büyükler birbirleriyle bayramlaştı. Küs olan iki komşu da o gün barıştı. Akşam herkes yorgun ama mutluydu.</i>', [[2, 'Özet ifadesi', ['kisacasi', 'ozetle', 'sonuc olarak', 'ozet olarak'], 1], [2, 'Önemli bilgiler', ['bayram', 'barist', 'bayramlas', 'seker', 'mutlu'], 2], [1, 'Kısalık', ['^^[^.!?]*[.!?][^.!?]*[.!?]?\\s*$'], 1]], 'Bayram sabahı çocuklar şeker topladı, büyükler bayramlaştı ve küsler barıştı. Kısacası bayram, mahalleyi sevgiyle birleştirdi.')
];
DERS.t4m3.derin = [
  dMC('zamir', '“Misafirler geldi. <b>Onları</b> en güzel odaya aldık; <b>bazıları</b> çay, <b>bazıları</b> kahve istedi.” cümlelerindeki altı çizili kelimeler için hangisi doğrudur?', ['Hepsi ismin yerini tutmuştur.', 'Hepsi ismi nitelemiştir.', 'Yalnızca ilki ismin yerini tutmuştur.', 'Hiçbiri ismin yerini tutmamıştır.'], ['Doğru: “onları” ve “bazıları” misafirlerin yerini tutar.', 'İsmi nitelemiyorlar; tek başına kullanılmışlar.', '“bazıları” da ismin yerini tutar.', 'Tam tersi.']),
  dKN('gereksiz', bCUM('Misafir Odası', ['Ninemin misafir odası her zaman tertemiz olurdu.', 'Misafirler gelince yaklaşık on kadar sandalye getirilirdi.', 'Ninem herkese çay ikram ederdi.', 'Misafirler giderken onları kapıya kadar uğurlardık.']), 'Hangi cümlede <b>gereksiz sözcük</b> kullanılmıştır? Önce sebebi seç, sonra o cümleye dokun.', ['Aynı anlamı veren iki sözcük bir arada kullanılmış.', 'Cümlede yüklem yok.', 'Cümle soru cümlesi.', 'Cümlede noktalama yanlışı var.'], 1, '“yaklaşık” ve “kadar” aynı anlamı verir; biri gereksizdir.'),
  dMC('gereksiz', 'Aşağıdaki cümlelerin hangilerinde <b>anlatım bozukluğu</b> (gereksiz sözcük) vardır?' + OC('Ödünç aldığı tabağı geri iade etti.', 'Misafirler akşam saat yedide geldi.', 'Karşılıklı birbirimize hediye verdik.', 'Teyzem bize baklava getirdi.'), ['I ve III', 'I ve II', 'II ve IV', 'III ve IV'], ['Doğru: “geri iade” ve “karşılıklı birbirimize” gereksiz tekrar içerir.', 'II doğru.', 'İkisi de doğru.', 'IV doğru.']),
  dSN('karsilastirma', 'Bilgi hangi döneme ait? (Metne göre)', ['Eskiden', 'Bugün', 'İkisinde de'], [['Misafir odası yalnızca misafirlere açılırdı.', 0], ['Oturma odası misafirlerle paylaşılır.', 1], ['Misafire saygı gösterilir.', 2], ['Misafirler çoğu zaman haber verip gelir.', 1], ['Misafire en güzel ikram sunulur.', 2]]),
  dAC('zamir', 'Aşağıdaki paragrafı, tekrar eden isimlerin yerine uygun sözcükler (o, onlar, bunu…) kullanarak yeniden yaz.<br><i>Ninem misafirleri kapıda karşıladı. Ninem misafirleri odaya aldı. Misafirler ninemin yaptığı baklavayı çok beğendi. Ninem baklavayı sabah hazırlamıştı.</i>', [[3, 'İsmin yerini tutan sözcük', ['=o', '=onlari', '=onlar', '=bunu', '=onu', '=onun'], 2], [2, 'Anlamın korunması', ['baklava', 'misafir', 'nine'], 2]], 'Ninem misafirleri kapıda karşıladı. Onları odaya aldı. Misafirler onun yaptığı baklavayı çok beğendi. Ninem bunu sabah hazırlamıştı.')
];
DERS.t4m4.derin = [
  dMC('karsilastirma', '“Çömlek de testi de topraktan yapılır; ancak çömleğin ağzı geniş, testininki ise dardır.” cümlesi için hangisi söylenebilir?', ['Bir benzerlik ve bir farklılık birlikte verilmiştir.', 'Yalnızca benzerlik verilmiştir.', 'Yalnızca farklılık verilmiştir.', 'Karşılaştırma yapılmamıştır.'], ['Doğru: “de… de” benzerlik, “ancak… ise” farklılık bildirir.', 'Farklılık da var.', 'Benzerlik de var.', 'Karşılaştırma vardır.']),
  dKN('mani', bCUM('Örnek mâni', ['Bahçede güller açar', 'Bülbül daldan dala uçar', 'Bayramınız kutlu olsun', 'Gönüllere sevinç saçar']), 'Bu mânide <b>uyaksız</b> (kafiyesiz) olan dize hangisidir? Önce uyak düzenini seç, sonra uyaksız dizeye dokun.', ['a-a-x-a', 'a-b-a-b', 'a-a-b-b', 'a-b-c-d'], 2, '“açar – uçar – saçar” uyaklıdır; 3. dize uyaksızdır.'),
  dMC('gorsel', 'Tabloya göre aşağıdakilerden hangisi <b>söylenebilir</b>?', ['Avanos’taki atölye sayısı, diğer iki ilçenin toplamından fazladır.', 'Kınık’ta çömlekçilik yapılmamaktadır.', 'En az atölye Menemen’dedir.', 'Üç ilçede eşit sayıda atölye vardır.'], ['Doğru: 40 > 12 + 8.', 'Kınık’ta 8 atölye var.', 'En az Kınık’tadır.', 'Sayılar farklı.'], '', bTB('Bazı ilçelerde çömlek atölyeleri (örnek veri)', ['İlçe', 'Atölye sayısı'], [['Avanos', '40'], ['Menemen', '12'], ['Kınık', '8']])),
  dSR('ozet', 'Çömlek yapımını anlatan paragrafın cümlelerini doğru sıraya diz.', ['Usta önce kili suyla yoğurup hamur kıvamına getirir.', 'Ardından kili çarka koyup döndürerek biçim verir.', 'Biçimlenen çömlek günlerce gölgede kurutulur.', 'Son olarak fırında pişirilerek sağlamlaştırılır.']),
  dAC('karsilastirma', 'Bayramların eskiden ve bugün nasıl geçtiğini karşılaştıran iki cümle yaz. Bir cümlede benzerlik, diğerinde farklılık bildiren bir ifade kullan.', [[2, 'Benzerlik', ['gibi', 'ikisinde de', 'eskiden de', 'bugun de', 'ayni', 'benzer'], 1], [2, 'Farklılık', ['oysa', '=ise', 'daha', 'farkli', 'ama', 'fakat'], 1], [1, 'Konu', ['bayram'], 1]], 'Eskiden de bugün de bayramlarda büyükler ziyaret edilir. Eskiden bütün mahalle birlikte bayramlaşırdı; bugün ise insanlar daha çok mesajla kutlaşıyor.')
];

DERS.t5m1.derin = [
  dMC('buyukharf3', 'Aşağıdaki cümlelerin hangilerinde büyük harflerin kullanımı <b>doğrudur</b>?' + OC('Babam Türk Kızılay gönüllüsüdür.', 'Her Pazar parka gideriz.', '23 Nisan’da gösteri yaptık.', 'Okulumuzun adı Sultan çiftliği ortaokulu.'), ['I ve III', 'I ve II', 'II ve IV', 'III ve IV'], ['Doğru.', 'II yanlış: her pazar.', 'İkisi de yanlış.', 'IV yanlış: Sultan Çiftliği Ortaokulu.']),
  dKN('zamanbag', bCUM('Akşam Sofrası', ['İlk olarak masaya örtüyü serdik.', 'Son olarak tabakları ve çatalları yerleştirdik.', 'Ardından annem yemeği getirdi.', 'Sonunda hep birlikte afiyetle yedik.']), 'Bu paragrafta sıralama ifadesi <b>yanlış yerde</b> kullanılmış cümle hangisidir? Sorunu seç, sonra o cümleye dokun.', ['“Son olarak” ifadesi sıralamanın ortasında kullanılmış.', '“İlk olarak” başta kullanılmış.', '“Sonunda” en sonda kullanılmış.', 'Cümleler büyük harfle başlamış.'], 1, '“Son olarak” bir sıralamanın sonunda kullanılır; burada ikinci cümlede kalmış.'),
  dSR('zamanbag', 'Bir ev işini anlatan cümleleri, sıra ifadelerine bakarak doğru diz.', ['Öncelikle kirli çamaşırları renklerine göre ayırdık.', 'Ardından çamaşırları makineye yerleştirdik.', 'Sonra makine çalışırken ben odamı topladım.', 'Son olarak temiz çamaşırları birlikte astık.']),
  dMC('cikarim', '“Bizim ev büyük değildir; ama akşamları sofrada herkesin bir sözü vardır.” cümlesinden aşağıdakilerden hangisi <b>çıkarılabilir</b>?', ['Evde aile üyeleri arasında güçlü bir iletişim vardır.', 'Evin çok odası vardır.', 'Aile akşamları dışarıda yemek yer.', 'Kimse sofrada konuşmaz.'], ['Doğru.', 'Ev büyük değil.', 'Sofrada bir aradalar.', 'Tam tersi.']),
  dAC('buyukharf3', 'Okulunda yapılacak bir etkinliği duyuran iki cümle yaz. Cümlelerinde bir kurum adı, bir belirli tarih (gün ve ay) ve bir özel gün adı olsun; hepsini büyük harf kurallarına uygun yaz.', [[2, 'Kurum adı', ['^(Ortaokulu|İlkokulu|Lisesi|Müdürlüğü|Kurumu|Belediyesi|Kütüphanesi)'], 1], [2, 'Belirli tarih', ['^\\d{1,2} (Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık)'], 1], [1, 'Özel gün', ['^(Günü|Bayramı|Haftası)'], 1]], 'Sultan Çiftliği Ortaokulu, 24 Kasım’da bir tören düzenleyecek. Öğretmenler Günü için bütün veliler davetlidir.')
];
DERS.t5m2.derin = [
  dMC('tirnak', 'Aşağıdaki cümlelerin hangilerinde tırnak işareti <b>doğru</b> kullanılmıştır?' + OC('Dedem “Dostluk tatlı bir baldır.” derdi.', 'Bu yılın sözcüğü “paylaşmak” seçildi.', 'Annem “eve” erken gel dedi.', '“Öğretmenimiz” bugün gelmedi.'), ['I ve II', 'I ve III', 'II ve IV', 'III ve IV'], ['Doğru: I’de aktarılan söz, II’de vurgulanan sözcük tırnak içinde.', 'III’te aktarılan sözün tamamı tırnağa alınmamış.', 'IV’te tırnak gereksiz.', 'İkisi de yanlış.']),
  dMC('yenidenkur', '“Ali Amca her pazar lokma getirdiği için çocuklar pazar gününü sabırsızlıkla beklerdi.” cümlesinin anlamını <b>en iyi koruyan</b> cümle hangisidir?', ['Çocukların pazarı iple çekmesinin sebebi, Ali Amca’nın o gün lokma getirmesiydi.', 'Çocuklar pazar günlerinden hoşlanmazdı.', 'Ali Amca yalnızca bir kez lokma getirmişti.', 'Çocuklar lokma yapmayı Ali Amca’dan öğrendi.'], ['Doğru.', 'Anlam ters dönmüş.', 'Anlam değişmiş.', 'Metinde yok.']),
  dKN('cikarim', bCUM('Tatlı Günler', ['Çocukluğumda mahallemizde herkes birbirini tanırdı.', 'Bir evde pişen yemek, komşu kapısına mutlaka bir tabak giderdi.', 'Akşamları çocuklar sokakta, büyükler kapı önlerinde sohbet ederdi.', 'Şimdi apartmanımızda yan dairede kimin oturduğunu bile bilmiyorum.']), 'Yazarın geçmişe <b>özlem</b> duyduğunu sezdiren cümle hangisidir? Önce bu cümlenin işlevini seç, sonra cümleye dokun.', ['Geçmişle bugünü karşılaştırarak bugünkü eksikliği göstermesi', 'Bir yemek tarifi vermesi', 'Bir kişiyi tanıtması', 'Bir soru sorması'], 3, 'Son cümle bugünkü durumu geçmişle karşılaştırır ve yazarın özlemini örtük biçimde gösterir.'),
  dDY('tirnak', 'İfadeleri değerlendir.', [['Aktarılan söz cümle bitiyorsa noktası tırnağın içinde kalır: “Hoş geldiniz.” dedi.', true], ['Tırnaktan sonra gelen ek kesmeyle ayrılır: “Küçük Prens”’i.', false, '“Küçük Prens”i biçiminde, kesmesiz yazılır.'], ['Bir sözü kendi cümlelerimizle aktarırken tırnak işareti kullanmayız.', true]]),
  dAC('yenidenkur', 'Aşağıdaki cümleyi önce dedenin sözünü <b>aynen</b> (tırnakla), sonra <b>kendi cümlelerinle</b> aktararak iki farklı biçimde yaz.<br><i>Dedem: Komşu komşunun külüne muhtaçtır.</i>', [[2, 'Tırnakla aktarma', ['^"[^"]{5,}"'], 1], [2, 'Kendi sözleriyle', ['muhtac', 'ihtiyac', 'yardim', 'birbirine', 'gerek'], 1], [1, 'Aktarma sözü', ['dedi', 'derdi', 'soyledi', 'soylerdi'], 1]], 'Dedem “Komşu komşunun külüne muhtaçtır.” derdi. Dedem, komşuların her zaman birbirine ihtiyaç duyduğunu söylerdi.')
];
DERS.t5m3.derin = [
  dMC('sanat', 'Aşağıdaki dizelerin hangisinde <b>hem kişileştirme hem benzetme</b> vardır?', ['Gül, bir gelin gibi utandı.', 'Gül, sabah açtı.', 'Gönlüm bir kuş gibi hafif.', 'Bülbül öttü.'], ['Doğru: utanmak insana özgü (kişileştirme), “gelin gibi” benzetme.', 'Söz sanatı yok.', 'Yalnızca benzetme.', 'Söz sanatı yok.']),
  dKN('celiski', bCUM('Bir Not', ['Dün arkadaşımın gönlünü kırdım.', 'Ona yarın bir özür mektubu yazdım.', 'Mektubuma küçük bir gül resmi de çizdim.', 'Umarım beni affeder.']), 'Bu notta <b>anlamca çelişen</b> sözcüklerin bulunduğu cümle hangisidir? Çelişkiyi seç, sonra cümleye dokun.', ['Gelecek zaman bildiren sözcükle geçmiş zamanlı fiil bir arada kullanılmış.', 'Kesinlik ve tahmin bir arada kullanılmış.', 'Olumlu ve olumsuz bir arada kullanılmış.', 'Çelişki yok.'], 1, '“yarın” ile “yazdım” çelişir.'),
  dMC('celiski', 'Aşağıdaki cümlelerin hangilerinde <b>anlamca çelişen</b> sözcükler vardır?' + OC('Kesinlikle galiba haklısın.', 'Belki yarın gelir.', 'Sınıfta hiç kimse yoktu, herkes konuşuyordu.', 'Mutlaka geleceğim.'), ['I ve III', 'I ve II', 'II ve IV', 'III ve IV'], ['Doğru.', 'II çelişkisiz.', 'İkisi de çelişkisiz.', 'IV çelişkisiz.']),
  dSN('sanat', 'Dizedeki söz sanatını seç.', ['Benzetme', 'Kişileştirme', 'Konuşturma'], [['Gözleri yıldız gibi parlıyordu.', 0], ['Rüzgâr, kapıyı tıklattı.', 1], ['Gül, “Beni incitme!” dedi.', 2], ['Kalbim kuş kadar hafif.', 0], ['Ağaçlar kollarını açmış bizi bekliyordu.', 1]]),
  dAC('sanat', '“Gönül” ile ilgili dört dizelik bir şiir yaz. Şiirinde bir benzetme ve bir kişileştirme olsun; çelişkili sözcük kullanma.', [[2, 'Benzetme', ['gibi', 'kadar'], 1], [2, 'Kişileştirme', ['agla', 'gulums', 'fisild', 'bekle', 'konus', 'soyle', 'utan', 'kus', 'selam', 'kucak', 'dedi'], 1], [1, 'Dizelere ayırma', ['^\\n[\\s\\S]*\\n[\\s\\S]*\\n'], 1]], 'Gönül bir gül gibi narin,\nKırılır bir sözle derin.\nRüzgâr fısıldar kulağıma:\nTatlı söyle, gönül kazan.')
];
DERS.t5m4.derin = [
  dMC('eszaman', 'Aşağıdaki cümlelerin hangisinde iki olayın <b>aynı anda</b> gerçekleştiği anlatılmaktadır?', ['Nergis Teyze çiçekleri sularken bir yandan da şarkı söylüyordu.', 'Nergis Teyze önce çiçekleri suladı, sonra şarkı söyledi.', 'Nergis Teyze dün çiçekleri suladı.', 'Nergis Teyze son olarak kapıyı kapattı.'], ['Doğru: “-ken” ve “bir yandan” eş zamanlılık bildirir.', 'Sıralama var.', 'Tek olay.', 'Sıralama var.']),
  dKN('acikortuk', bCUM('Apartmanda', ['Nergis Teyze merdivenleri silerken bizi gördü.', 'Gülümseyerek, “Ayakkabılarınız bugün pek çamurlu görünüyor…” dedi.', 'Hemen ayakkabılarımızı paspasa sildik.', 'Teyze teşekkür edip işine devam etti.']), 'Nergis Teyze’nin <b>örtük</b> bir istekte bulunduğu cümle hangisidir? İsteği seç, sonra cümleye dokun.', ['Ayakkabıların temizlenmesini istemesi', 'Merdivenleri silmemizi istemesi', 'Eve girmememizi istemesi', 'Yeni ayakkabı almamızı istemesi'], 1, 'Teyze doğrudan “temizleyin” demiyor; sözüyle bunu sezdiriyor.'),
  dSN('acikortuk', 'İfade açık mı, örtük mü?', ['Açık', 'Örtük'], [['Lütfen müziğin sesini kısın.', 0], ['Bebek az önce uyudu…', 1], ['Bu poşetleri taşımama yardım eder misin?', 0], ['Bu poşetler bugün çok ağır…', 1], ['Kapıyı kapatır mısın?', 0]]),
  dMC('ozet', 'Aşağıdakilerden hangisi “Komşumuz Nergis Teyze” gibi bir metnin <b>ana düşüncesi</b> olabilir?', ['İyi komşuluk ilişkileri yaşamı güzelleştirir.', 'Merdivenler her gün silinmelidir.', 'Çiçekler sulanmalıdır.', 'Apartmanlar kalabalıktır.'], ['Doğru.', 'Ayrıntı.', 'Ayrıntı.', 'Ayrıntı.']),
  dAC('eszaman', 'Apartmanınızda yapılan bir etkinlik sırasında aynı anda olan iki şeyi anlatan iki cümle yaz. İki farklı eş zamanlılık ifadesi kullan (bu sırada, aynı anda, bir yandan…).', [[3, 'Eş zamanlılık ifadeleri', ['bu sirada', 'ayni anda', 'ayni zamanda', 'bir yandan', 'derken', 'iken', 'ken '], 2], [2, 'Apartman etkinliği', ['apartman', 'komsu', 'bahce', 'senlik', 'kermes', 'toplanti'], 1]], 'Komşular bahçede bir yandan çay içip bir yandan sohbet ediyordu. Bu sırada çocuklar saksılara çiçek dikiyordu.')
];

DERS.t6m1.derin = [
  dMC('onemlibilgi', 'Bir doğa yürüyüşü rehberinde aşağıdaki bilgilerin hangileri <b>önemli bilgi</b> sayılır?' + OC('Yanınıza mutlaka su alın.', 'Yürüyüş yolunun başında büyük bir çınar vardır.', 'Hava durumunu kontrol etmeden yola çıkmayın.', 'Geçen yıl buraya bir okul gezisi yapılmıştı.'), ['I ve III', 'I ve II', 'II ve IV', 'III ve IV'], ['Doğru: güvenlikle ilgili uyarılar önemli bilgidir.', 'II ayrıntıdır.', 'İkisi de ayrıntı.', 'IV ayrıntıdır.']),
  dKN('ornekbag', bCUM('Doğada Bir Gün', ['Doğa yürüyüşü bedenimize birçok yarar sağlar.', 'Örneğin kalbimizi güçlendirir ve kaslarımızı çalıştırır.', 'Doğada vakit geçirmek zihnimizi de dinlendirir.', 'Mesela yarım saatlik bir yürüyüş bile stresimizi azaltır.', 'Kısacası doğa, bedenimizin ve ruhumuzun ilacıdır.']), 'Paragrafta <b>zihne</b> yönelik yararı bir örnekle açıklayan cümle hangisidir? Kullanılan ifadeyi seç, sonra cümleye dokun.', ['Mesela', 'Örneğin', 'Kısacası', 'Çünkü'], 3, '“Mesela” ile başlayan cümle, zihni dinlendirme yararını örneklendirir.'),
  dMC('gorsel', 'Tabloya göre <b>90 dakikalık</b> bir yürüyüşte harcanacak enerji yaklaşık kaç birim olur? (Artış düzenli devam ederse)', ['300', '250', '200', '400'], ['Doğru: her 15 dakikada 50 birim artıyor; 60 dk 200 → 75 dk 250 → 90 dk 300.', 'Bu 75 dakikanın değeri.', 'Bu 60 dakikanın değeri.', 'Fazla.'], 'Tablodaki düzenli artışı bul ve devam ettir.', bTB('Yürüyüş süresi ve harcanan enerji (örnek veri)', ['Süre', 'Harcanan enerji'], [['30 dakika', '100 birim'], ['45 dakika', '150 birim'], ['60 dakika', '200 birim']])),
  dBS('ornekbag', 'Paragrafı uygun ifadelerle tamamla.', 'Doğada pek çok tehlike olabilir; [[örneğin|kısacası|çünkü]] bazı mantarlar zehirlidir. Bu yüzden tanımadığımız bitkilere dokunmamalıyız. [[Kısacası|Örneğin|Mesela]] doğayı severken dikkatli olmalıyız.', '“örneğin” örnek verir, “kısacası” toparlar.'),
  dAC('onemlibilgi', 'Aşağıdaki paragraftan <b>en önemli iki bilgiyi</b> seçip kendi cümlelerinle yaz.<br><i>Yürüyüşe çıkmadan önce hava durumunu mutlaka kontrol edin. Ben geçen yaz yürüyüşte bir sincap görmüştüm. Rahat ve kaymayan ayakkabılar giyin. Arkadaşımın şapkası çok güzeldi.</i>', [[3, 'İki önemli bilgi', ['hava durumu', 'ayakkabi'], 2], [2, 'Ayrıntıları almama', ['sincap', 'sapka'], 0]], 'Yürüyüşten önce hava durumuna bakmalıyız. Ayrıca rahat ve kaymayan ayakkabılar giymeliyiz.')
];
DERS.t6m1.derin[4] = dAC('onemlibilgi', 'Aşağıdaki paragraftan <b>en önemli iki bilgiyi</b> seçip kendi cümlelerinle yaz.<br><i>Yürüyüşe çıkmadan önce hava durumunu mutlaka kontrol edin. Ben geçen yaz yürüyüşte bir sincap görmüştüm. Rahat ve kaymayan ayakkabılar giyin. Arkadaşımın şapkası çok güzeldi.</i>', [[3, 'Hava durumu bilgisi', ['hava durumu'], 1], [2, 'Ayakkabı bilgisi', ['ayakkabi'], 1]], 'Yürüyüşten önce hava durumuna bakmalıyız. Ayrıca rahat ve kaymayan ayakkabılar giymeliyiz.');
DERS.t6m2.derin = [
  dMC('tartisma', 'Ece: “Bence kantinde cips satılmamalı, çünkü çok tuz ve yağ içerir.” Can: “Ama bazen canımız atıştırmalık istiyor.” Bu konuşmaya göre hangisi söylenebilir?', ['Ece görüşünü gerekçelendirmiş, Can ise farklı bir bakış açısı sunmuştur.', 'İki öğrenci aynı görüştedir.', 'Can görüşünü sayısal veriyle desteklemiştir.', 'Ece görüş bildirmemiştir.'], ['Doğru.', 'Farklı düşünüyorlar.', 'Veri yok.', 'Ece görüşünü açıkça söylemiş.']),
  dMC('gorsel', 'Grafiğe göre aşağıdakilerden hangisi <b>doğrudur</b>?', ['Meyve ve sebze öğünlerinin toplamı, ekmek öğünlerinden azdır.', 'Cips, meyveden fazla tüketilmektedir.', 'Sebze en çok tüketilen besindir.', 'Ekmek ve cips eşit tüketilmektedir.'], ['Doğru: 7 + 4 = 11 < 14.', '3 < 7.', 'En çok ekmek.', '14 ≠ 3.'], '', bGR('Bir öğrencinin haftalık beslenmesi (öğün, örnek veri)', [['Ekmek', 14], ['Meyve', 7], ['Sebze', 4], ['Cips', 3]], 'öğün')),
  dKN('tartisma', bCUM('Görüş Yazısı', ['Bence okul kantininde meyve satılmalıdır.', 'Çünkü meyveler vücudumuza vitamin sağlar.', 'Ben dün çok güzel bir film izledim.', 'Örneğin portakal C vitamini bakımından zengindir.', 'Bu nedenle kantinde meyve satışı yaygınlaştırılmalıdır.']), 'Bu görüş yazısının <b>akışını bozan</b> cümle hangisidir? Gerekçeyi seç, sonra o cümleye dokun.', ['Görüşle ilgisi olmayan bir bilgi verdiği için', 'Gerekçe bildirdiği için', 'Örnek verdiği için', 'Sonuç bildirdiği için'], 2, 'Film izlemek, kantin tartışmasıyla ilgisizdir.'),
  dSR('tartisma', 'Bir görüş yazısının bölümlerini doğru sıraya diz.', ['Görüşünü açıkça belirt.', 'Görüşünü gerekçelerle destekle.', 'Gerekçeni bir örnekle somutlaştır.', 'Karşı görüşe değinip sonucunu yaz.']),
  dAC('tartisma', '“Okullarda öğle yemeğinden sonra 15 dakika serbest oyun saati olmalı mı?” sorusuna görüşünü yaz. Bir gerekçe, bir örnek ve karşı görüşe kısa bir cevap ver.', [[2, 'Görüş ve gerekçe', ['bence', 'bana gore', 'cunku', 'nedeni'], 2], [2, 'Örnek', ['ornegin', 'mesela'], 1], [1, 'Karşı görüş', ['ancak', 'ama', 'bazilari', 'dusunenler', 'diyenler', 'oysa'], 1]], 'Bence öğle yemeğinden sonra serbest oyun saati olmalı, çünkü hareket etmek derslere odaklanmayı kolaylaştırır. Örneğin teneffüste ip atlayan öğrenciler sonraki derste daha dinç olur. Ancak bazıları bunun zaman kaybı olduğunu düşünebilir; oysa kısa bir mola verimi artırır.')
];
DERS.t6m3.derin = [
  dMC('tekrar', 'Aşağıdaki cümlelerin hangilerinde yazım ya da noktalama <b>yanlışı</b> vardır?' + OC('Okçuluk turnuvası 12 Mayıs’ta başlayacak.', 'Sporcular ok, yay ve hedef ile çalışır.', 'Okmeydanında yarışmalar yapılırdı.', 'Antrenör “nefesini tut” dedi.'), ['III ve IV', 'I ve II', 'I ve III', 'II ve IV'], ['Doğru: Okmeydanı’nda (kesme); aktarılan söz büyük harfle başlayıp noktayla bitmeli: “Nefesini tut.”', 'İkisi de doğru.', 'I doğru.', 'II doğru.']),
  dKN('tekrar', bCUM('Okçuluk', ['Okçuluk, Türklerin en eski sporlarından biridir.', 'Osmanlı döneminde İstanbul’da Okmeydanı adlı bir alan vardı.', 'Okçular burada yüzlerce metre uzağa atış yapardı.', 'Bugün de bu spor, birçok gencin ilgisini çekiyormu?']), 'Metinde yazım ve noktalama yanlışı bulunan cümle hangisidir? Yanlışın türünü seç, sonra o cümleye dokun.', ['Soru eki bitişik yazılmış.', 'Özel ad küçük harfle yazılmış.', 'Sayı yanlış yazılmış.', 'Virgül eksik.'], 3, '“çekiyor mu?” olmalıdır; soru eki ayrı yazılır.'),
  dMC('cikarim', 'Okçulukta başarılı olmak için “nefes kontrolü” önemlidir. Bundan hareketle okçuluğun kişiye kazandırdığı en önemli beceri hangisi olabilir?', ['Odaklanma ve sabır', 'Hızlı koşma', 'Yüzme', 'Şarkı söyleme'], ['Doğru.', 'İlgisiz.', 'İlgisiz.', 'İlgisiz.']),
  dSN('tekrar', 'Noktalama işaretinin görevini seç.', ['Kesme işareti', 'Tırnak işareti', 'Ünlem', 'Soru işareti', 'Nokta'], [['Konya’da bir okçuluk kulübü açıldı.', 0], ['Antrenör “Dikkat et.” dedi.', 1], ['Haydi, son atış!', 2], ['Hedefi vurabildin mi?', 3], ['Turnuva 09.30’da başladı.', 4]]),
  dAC('tekrar', 'Aşağıdaki metni yazım ve noktalama kurallarına uygun biçimde yeniden yaz.<br><i>zeynep konyada okçuluk yapıyor antrenörü ona hep nefesini kontrol et diyor peki sen de denemek istermisin</i>', [[2, 'Büyük harf ve kesme', ['^Zeynep', '~konya\'da'], 2], [2, 'Tırnak ve soru eki', ['^"[^"]+"', '~ister misin\\?'], 2], [1, 'Cümle sonları', ['^\\.[\\s\\S]*\\?'], 1]], 'Zeynep Konya’da okçuluk yapıyor. Antrenörü ona hep “Nefesini kontrol et.” diyor. Peki, sen de denemek ister misin?')
];
DERS.t6m4.derin = [
  dMC('dgy', 'Aşağıdaki cümlelerin hangilerinde <b>sayısal verilerden</b> yararlanılmıştır?' + OC('Çocuklar günde en az 60 dakika hareket etmelidir.', 'Obezite, vücutta aşırı yağ birikmesidir.', 'Bir kutu gazlı içecekte yaklaşık 7 kesme şeker vardır.', 'Örneğin okula yürüyerek gidebiliriz.'), ['I ve III', 'I ve II', 'II ve IV', 'III ve IV'], ['Doğru.', 'II tanımlamadır.', 'Tanımlama ve örnekleme.', 'IV örneklemedir.']),
  dMC('gorsel', 'Grafiğe göre öğrencinin hafta sonu (Cumartesi) ekran süresi, Pazartesi’ye göre <b>kaç kat</b>tır?', ['2 kat', '3 kat', '4 kat', 'Eşittir'], ['Doğru: 4 saat ÷ 2 saat = 2.', 'Hayır.', 'Hayır.', 'Hayır.'], '', bGR('Bir öğrencinin günlük ekran süresi (saat, örnek veri)', [['Pazartesi', 2], ['Çarşamba', 3], ['Cuma', 3], ['Cumartesi', 4]], 'saat')),
  dKN('onemlibilgi', bCUM('Obeziteyi Önlemek', ['Obezite, günümüzde çocuklarda da sık görülen bir sağlık sorunudur.', 'Uzmanlar, dengeli beslenmenin ve düzenli hareketin bu sorunu önlediğini söylüyor.', 'Benim en sevdiğim renk mavidir.', 'Ekran süresini azaltmak da hareketsizliği önlemenin bir yoludur.']), 'Bu bilgilendirici metinde <b>konu dışı</b> olan cümle hangisidir? Gerekçeyi seç, sonra cümleye dokun.', ['Obeziteyle ilgisi olmayan kişisel bir bilgi verdiği için', 'Tanım yaptığı için', 'Uzman görüşü verdiği için', 'Bir çözüm önerdiği için'], 2, 'En sevilen renk, obeziteyle ilgisizdir.'),
  dSR('dgy', 'Bilgilendirici bir paragrafın cümlelerini doğru sıraya diz.', ['Obezite, vücutta gereğinden fazla yağ birikmesidir.', 'Hareketsizlik ve dengesiz beslenme bu sorunun başlıca nedenleridir.', 'Örneğin her gün saatlerce ekran başında oturmak hareketi azaltır.', 'Kısacası sağlıklı yaşamak için hem beslenmemize hem hareketimize dikkat etmeliyiz.']),
  dAC('dgy', 'Sağlıklı yaşamla ilgili bir bilgi paragrafı yaz (en az üç cümle). Paragrafında tanımlama, örnekleme ve sayısal veri kullan.', [[2, 'Tanımlama', ['demektir', 'denir', '=dir', 'saglikli yasam'], 1], [2, 'Örnekleme', ['ornegin', 'mesela'], 1], [1, 'Sayısal veri', ['^\\d'], 1]], 'Sağlıklı yaşam, bedenimize ve zihnimize iyi bakmak demektir. Uzmanlar günde en az 8 bardak su içmemizi önerir. Örneğin okul çantamızda her zaman bir su şişesi bulundurabiliriz.')
];
TEMALAR.sort(function(a,b){return a.no-b.no;});
