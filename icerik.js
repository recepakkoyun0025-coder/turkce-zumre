
/* =====================================================================
   6. SINIF TÜRKÇE ALIŞTIRMA – İÇERİK BANKASI (MEB Yayınları, 2026-2027)
   Metin adları ve sayfa aralıkları ders kitabına göredir.
   Soru türleri:
     M(konu, soru, [doğru, yanlış, yanlış, yanlış], açıklama)  çoktan seçmeli (ilk seçenek doğru; uygulama karıştırır)
     T(konu, soru, true/false, açıklama)                        doğru / yanlış
     Y(konu, soru, ["kabul edilen cevap", ...], açıklama)       yazarak cevap
     A(konu, soru, ölçütler, örnek cevap)                       açık uçlu (puanı ölçütlere göre verilir)
       ölçüt: [puan, "açıklama", [anahtar ifadeler], en az kaç tanesi]
       anahtar ifade: "kelime" (içinde geçsin), "=kelime" (tam kelime),
                      "~düzenli ifade" (küçük harfli metinde), "^düzenli ifade" (metnin aslında)
   ===================================================================== */
function M(k,q,o,x){return{t:'mc',k:k,q:q,o:o,x:x||''}}
function T(k,q,a,x){return{t:'tf',k:k,q:q,a:a,x:x||''}}
function Y(k,q,a,x){return{t:'yaz',k:k,q:q,a:a,x:x||''}}
function A(k,q,c,m){return{t:'acik',k:k,q:q,c:c,m:m}}

var KONULAR={
 virgul:{a:'Virgülün kullanımı',g:'Noktalama',kz:'Noktalama işaretlerini işlevine uygun kullanır.',on:'Virgülün kullanıldığı yerleri tekrar et: eş görevli kelimeler, sıralı cümleler, hitaptan sonra, “evet, hayır, peki” gibi sözlerden sonra, özne olan zamirden sonra, alıntı cümlesinden sonra.'},
 ikinokta:{a:'İki nokta',g:'Noktalama',kz:'Noktalama işaretlerini işlevine uygun kullanır.',on:'İki noktanın açıklama ve örnek vermeden önce, karşılıklı konuşmalarda konuşanın adından sonra kullanıldığını örneklerle tekrar et.'},
 unlem:{a:'Nokta, soru, ünlem ve tırnak işareti',g:'Noktalama',kz:'Noktalama işaretlerini işlevine uygun kullanır.',on:'Cümle türüne göre sonuna gelen işareti (nokta, soru, ünlem) ve aktarılan sözlerde tırnak işaretini örnek cümlelerle çalış.'},
 egik:{a:'Eğik çizgi ve kısa çizgi',g:'Noktalama',kz:'Noktalama işaretlerini işlevine uygun kullanır.',on:'Eğik çizginin yan yana yazılan dizeleri ayırdığını, kısa çizginin kök-eki ve heceleri ayırdığını tekrar et.'},
 dede:{a:'“de/da” bağlacı ve “-de/-da” eki',g:'Yazım',kz:'Yazım kurallarını uygular.',on:'“de”yi cümleden çıkar: anlam bozulmuyorsa bağlaçtır ve ayrı yazılır. Yer bildiriyorsa ektir ve bitişik yazılır.'},
 ki:{a:'“ki” bağlacı ve “-ki” eki',g:'Yazım',kz:'Yazım kurallarını uygular.',on:'İki cümleyi bağlayan “ki” ayrı; isme gelip aitlik ya da yer-zaman bildiren “-ki” bitişik yazılır. “belki, sanki, çünkü” kalıplaşmıştır.'},
 mi:{a:'Soru eki “mi”nin yazımı',g:'Yazım',kz:'Yazım kurallarını uygular.',on:'Soru eki her zaman ayrı yazılır; kendisinden sonra gelen ekler ona bitişir: geliyor musun, okudun mu.'},
 kesme:{a:'Büyük harf ve kesme işareti',g:'Yazım',kz:'Yazım kurallarını uygular.',on:'Özel adların büyük harfle başladığını, özel adlara gelen eklerin kesme işaretiyle ayrıldığını örneklerle tekrar et.'},
 kisaltma:{a:'Kısaltmalara gelen ekler',g:'Yazım',kz:'Yazım kurallarını uygular.',on:'Kısaltmaya gelen ek kesme işaretiyle ayrılır ve kısaltmanın okunuşuna göre getirilir: TDK\'den (ka), NATO\'dan.'},
 inceltme:{a:'Düzeltme (inceltme) işareti',g:'Yazım',kz:'Yazım kurallarını uygular.',on:'Şapkalı yazılan kelimeleri (hâlbuki, kâtip, harekât, fedakâr) sözlükten kontrol ederek bir liste hazırla.'},
 kokek:{a:'Kök ve ek',g:'Yapı bilgisi',kz:'Kelimenin kökünü ve eklerini belirler.',on:'Kök, kelimenin anlamlı en küçük parçasıdır ve kelimenin anlamıyla ilgili olmalıdır (balıkçı → balık). Fiil köklerini “-mak/-mek” getirerek dene.'},
 yapcek:{a:'Yapım eki – çekim eki',g:'Yapı bilgisi',kz:'Yapım ve çekim eklerini ayırt eder, işlevlerini belirler.',on:'Kendine sor: Ek yeni bir kelime mi türetti (yapım), yoksa sayı, aitlik, hâl, zaman, kişi mi bildirdi (çekim)?'},
 kaynastirma:{a:'Kaynaştırma ünsüzleri',g:'Ses bilgisi',kz:'Ses olaylarını ve kaynaştırma ünsüzlerini fark eder.',on:'İki ünlü yan yana gelmesin diye araya y, ş, s, n girer: araba-y-a, anne-s-i, iki-ş-er, bu-n-u.'},
 unludusme:{a:'Ünlü düşmesi',g:'Ses bilgisi',kz:'Ses olaylarını fark eder.',on:'İki heceli bazı kelimeler ünlüyle başlayan ek alınca ikinci hecedeki dar ünlü düşer: burun → burnu, ağız → ağzı, oğul → oğlu.'},
 unludaralma:{a:'Ünlü daralması',g:'Ses bilgisi',kz:'Ses olaylarını fark eder.',on:'a/e ile biten fiiller “-yor” alınca bu ünlüler ı, i, u, ü olur: bekle → bekliyor, ye → yiyor.'},
 yumusama:{a:'Ünsüz yumuşaması',g:'Ses bilgisi',kz:'Ses olaylarını fark eder.',on:'p, ç, t, k ile biten kelimeler ünlüyle başlayan ek alınca b, c, d, ğ olur: kitap → kitabı, ağaç → ağacı.'},
 benzesme:{a:'Ünsüz benzeşmesi',g:'Ses bilgisi',kz:'Ses olaylarını fark eder.',on:'Sert ünsüzle (Fıstıkçı Şahap) biten kelimeye c, d, g ile başlayan ek gelince ç, t, k olur: kitapçı, mutfakta, Sivas\'ta.'},
 unluture:{a:'Ünlü türemesi',g:'Ses bilgisi',kz:'Ses olaylarını fark eder.',on:'Küçültme eki alan bazı kelimelerde araya ünlü türer: dar → daracık, genç → gencecik, bir → biricik.'},
 unsuzture:{a:'Ünsüz türemesi',g:'Ses bilgisi',kz:'Ses olaylarını fark eder.',on:'Bazı kelimeler “etmek, olmak” ile birleşince ünsüz ikizleşir: his → hissetmek, af → affetmek.'},
 sozvar:{a:'Kelime anlamı (söz varlığı)',g:'Söz varlığı',kz:'Bilmediği kelimelerin anlamını bağlamdan tahmin eder, söz varlığını geliştirir.',on:'Metindeki yeni kelimeleri defterine yaz, anlamını sözlükten bul ve her biriyle bir cümle kur.'},
 deyim:{a:'Deyim, atasözü ve kalıp sözler',g:'Söz varlığı',kz:'Deyim, atasözü ve kalıp sözleri anlamına uygun kullanır.',on:'Öğrendiğin deyim ve atasözlerini anlamlarıyla bir kartta topla, her birini bir cümlede kullan.'},
 yabanci:{a:'Yabancı kelimelere Türkçe karşılık',g:'Söz varlığı',kz:'Yabancı kelimeler yerine Türkçe karşılıklarını kullanır.',on:'Günlük hayatta duyduğun yabancı kelimelerin Türkçe karşılıklarını bul ve konuşurken onları kullan.'},
 sanat:{a:'Söz sanatları',g:'Anlatım',kz:'Metindeki söz sanatlarını belirler.',on:'Benzetme (gibi), kişileştirme (insan özelliği verme), abartma (olduğundan büyük gösterme) örneklerini metinlerden bulup altını çiz.'},
 baglac:{a:'Bağlaç ve geçiş ifadeleri',g:'Anlatım',kz:'Uygun geçiş ve bağlantı ifadelerini kullanır.',on:'Bağlaçları anlamlarına göre grupla: zıtlık (ama, fakat, hâlbuki), sebep (çünkü, zira), sonuç (bu nedenle), amaç (için), şart (-sa/-se), sıra (önce, ardından).'},
 ozneyuklem:{a:'Özne-yüklem uyumu',g:'Anlatım',kz:'Cümlede özne ile yüklemin uyumuna dikkat eder.',on:'Özneleri say: “Ben ve arkadaşım” = biz → yüklem “-k” almalı (gittik).'},
 metin:{a:'Metin yapısı (serim, düğüm, çözüm)',g:'Anlatım',kz:'Metnin bölümlerini ve unsurlarını belirler.',on:'Okuduğun hikâyeyi üç kutuya ayır: serim (kişiler, yer, zaman), düğüm (sorun), çözüm (sonuç).'},
 siir:{a:'Şiir bilgisi',g:'Anlatım',kz:'Şiirin yapı unsurlarını (dize, dörtlük, uyak) belirler.',on:'Bir şiirde dizeleri, dörtlükleri ve uyakları renkli kalemle işaretle.'}
};

var TEMALAR=[
{no:1,ad:'Dilimizin Zenginliği',metinler:[
{id:'t1m1',ad:'Bir Kelime Seyyahı',s:'1. kitap, s. 12–23',konular:['virgul','sozvar','deyim'],sorular:[
 M('virgul','Hangi cümlede virgül, özne olarak kullanılan zamirden sonra konmuştur?',['O, sınıfımızın en çalışkan öğrencisidir.','Evet, yarın kütüphaneye gideceğiz.','Ödevimi bitirdim, dışarı çıktım.','Elma, armut, kiraz aldık.'],'Özne olan “o” zamirinden sonra virgül konur; böylece “o” kelimesinin sıfat sanılması önlenir.'),
 M('virgul','“Peki, seninle geliyorum.” cümlesinde virgülün görevi nedir?',['Kabul bildiren kelimeden sonra kullanılmıştır.','Sıralı cümleleri ayırmıştır.','Eş görevli kelimeleri ayırmıştır.','Hitaptan sonra kullanılmıştır.'],'“Evet, peki, tamam” gibi kabul bildiren sözlerden sonra virgül konur.'),
 M('virgul','Hangi cümlede virgül sıralı cümleleri ayırmak için kullanılmıştır?',['Ödevimi bitirdim, dışarı çıktım.','Evet, haklısın.','Bu, benim kitabım.','Ali, buraya gel.'],'İki ayrı yargı bildiren cümle virgülle ayrılmıştır.'),
 T('virgul','“Kalem, defter ve silgi aldım.” cümlesinde virgül, eş görevli kelimeleri ayırmıştır.',true,'Kalem, defter ve silgi aynı görevdeki kelimelerdir.'),
 Y('virgul','Virgül eksik olan cümleyi doğru yazınız: “Hayır bugün gelemem.”',['Hayır, bugün gelemem.'],'Ret bildiren “hayır” kelimesinden sonra virgül konur.'),
 M('sozvar','“Seyyah” kelimesinin anlamı nedir?',['Gezgin, yolcu','Hükümdar','Öğretmen','Tüccar']),
 M('sozvar','“Medrese” kelimesinin anlamı hangisidir?',['Eskiden eğitim verilen okul','Sarayın bahçesi','Pazar yeri','Kervanların konakladığı yer']),
 M('deyim','“Göz göze gelmek” deyiminin anlamı nedir?',['Birbirine bakarken bakışları karşılaşmak','Çok kızmak','Birini görmezden gelmek','Uzun süre uyumak']),
 M('sozvar','“Avlu” ne demektir?',['Bir yapının çevresi duvarla çevrili açık alanı','Evin çatı katı','Bir tür halı','Kale kapısı']),
 T('sozvar','“Tutku” kelimesi, bir şeye karşı duyulan güçlü istek ve bağlılık anlamına gelir.',true),
 A('virgul','“Evet, peki, hayır” gibi kelimelerden sonra neden virgül kullanılır? Kendi örnek cümlenle açıkla.',[
   [4,'Kabul, ret veya cevap bildiren kelimelerden sonra kullanıldığını söylemek',['kabul','ret','red','cevap','onay','tesvik','olumsuz','olumlu']],
   [3,'“Evet,” / “Peki,” / “Hayır,” ile başlayan bir örnek cümle yazmak',['~(evet|peki|hayır|hayir|tamam)\\s*,']],
   [3,'Virgülün okurken kısa bir duraklama sağladığını ya da anlamı netleştirdiğini söylemek',['durak','ara ver','anlam','vurgu','ayir']]],
  'Kabul, ret veya cevap bildiren kelimelerden sonra virgül konur; böylece bu kelime cümlenin geri kalanından ayrılır ve okurken kısa bir duraklama yapılır. Örnek: Evet, yarın erken kalkacağım.')
]},
{id:'t1m2',ad:'Türkçenin Beyliği',s:'1. kitap, s. 24–41',konular:['dede','virgul','sozvar','deyim'],sorular:[
 M('dede','Hangi cümlede “de” bağlaç olarak kullanılmıştır?',['Türküler de söylemişti.','Türkülerde neşe var.','Evde kimse yoktu.','Okulda tören yapıldı.'],'“de” çıkarıldığında anlam bozulmuyor ve yerine “dahi” getirilebiliyorsa bağlaçtır.'),
 M('dede','Hangi cümlede “de/da”nın yazımı yanlıştır?',['Sende gel bizimle.','Ben de seninle gelirim.','Kitabı masada unuttum.','Annem de evde bekliyor.'],'“Sen de gel bizimle.” olmalıdır; buradaki “de” bağlaçtır.'),
 T('dede','Bağlaç olan “de”, her zaman kendinden önceki kelimeden ayrı yazılır.',true),
 T('dede','“Türkülerde neşe var.” cümlesindeki “-de” bağlaçtır ve ayrı yazılmalıdır.',false,'Buradaki “-de” bulunma hâli ekidir, bitişik yazılır.'),
 Y('dede','Yazım yanlışını düzelterek cümleyi yazınız: “Kardeşimde bizimle sinemaya geldi.”',['Kardeşim de bizimle sinemaya geldi.'],'“de” burada bağlaçtır, ayrı yazılır.'),
 M('virgul','“Türkçe dersini severim, demiş.” cümlesinde virgül neden kullanılmıştır?',['Alıntı cümlesini ayırmak için','Hitaptan sonra kullanıldığı için','Sıralı cümleleri ayırmak için','Kabul bildiren kelimeden sonra geldiği için']),
 M('sozvar','“Töre” kelimesinin anlamı nedir?',['Toplumda eskiden beri uygulanan gelenek ve kurallar','Hükümdarın sarayı','Esnaf birliği','Dervişlerin toplandığı yer']),
 M('sozvar','“Lonca” ne demektir?',['Esnaf ve zanaatkârların oluşturduğu birlik','Bir ayakkabı türü','Dervişlerin toplandığı yer','Bir sözlük türü']),
 M('deyim','“Dili çözülmek” deyiminin anlamı hangisidir?',['Susan birinin konuşmaya başlaması','Yabancı dil öğrenmek','Çok hızlı konuşmak','Sır saklamak']),
 M('deyim','“Birlikten kuvvet doğar.” atasözü hangi düşünceyi anlatır?',['Birlik olanlar güçlü olur.','Güçlü olan her zaman kazanır.','Yalnız çalışmak daha iyidir.','Kuvvet her sorunu çözer.']),
 A('dede','“de” bağlacı ile “-de” ekini nasıl ayırt edersin? Birer örnek cümle yaz.',[
   [3,'Bağlacın ayrı, ekin bitişik yazıldığını söylemek',['ayri','bitisik'],2],
   [3,'Bağlacı cümleden çıkarınca anlamın bozulmadığını ya da yerine “dahi” getirilebildiğini söylemek',['cikar','dahi','atinca','anlam bozul','anlami bozul']],
   [2,'Ekin bulunma (yer) bildirdiğini söylemek',['bulunma','yer bild','yer gost','nerede','hal eki']],
   [2,'Örnek cümle yazmak',['~ (de|da) ','~(de|da|te|ta)[ .!?]']]],
  'Bağlaç olan “de” ayrı yazılır; cümleden çıkarıldığında anlam bozulmaz ve yerine “dahi” getirilebilir: Ben de geldim. Ek olan “-de” bitişik yazılır, bulunma (yer) bildirir: Kitap çantamda.')
]},
{id:'t1m3',ad:'Türküz, Türkçe Konuşuruz',s:'1. kitap, s. 42–49',konular:['mi','yabanci','sozvar','deyim','siir'],sorular:[
 M('mi','Soru eki “mi”nin yazımı hangi cümlede doğrudur?',['Yarın gelecek misin?','Yarın gelecekmisin?','Bu kitabı okudunmu?','Ödevini bitirdinmi?']),
 T('mi','Soru eki “mi” kelimeden ayrı yazılır; kendisinden sonra gelen ekler ona bitişik yazılır: gelir misin.',true),
 Y('mi','Yazım yanlışlarını düzelterek yazınız: “Okula sende gelecekmisin?”',['Okula sen de gelecek misin?'],'“de” bağlacı ve “mi” soru eki ayrı yazılır.'),
 M('mi','“Okur musun?” ifadesinde “-sun” eki nereye yazılmıştır?',['Soru ekine bitişik','Fiile bitişik','Ayrı bir kelime olarak','Hiç yazılmaz']),
 M('yabanci','“like” kelimesinin Türkçe karşılığı hangisidir?',['beğeni','paylaşım','yorum','takipçi']),
 M('sozvar','“Nasihat” kelimesinin eş anlamlısı hangisidir?',['öğüt','dost','bolluk','önce']),
 M('sozvar','“Yaren” kelimesinin anlamı nedir?',['Yakın arkadaş, dost','Yavaş','Bereket','Geçmiş zaman']),
 M('sozvar','“Aheste” kelimesinin anlamı hangisidir?',['Yavaş, ağır ağır','Hızlı','Neşeli','Yorgun']),
 M('deyim','“İğneyle kuyu kazmak” deyimi ne anlama gelir?',['Çok zor ve uzun süren bir işi sabırla yapmak','Boşuna uğraşmak','Bir işi hızla bitirmek','Tehlikeli bir işe girmek']),
 M('deyim','“Pot kırmak” deyiminin anlamı nedir?',['Yersiz bir söz ya da davranışla mahcup olmak','Bir eşyayı kırmak','Çok sevinmek','İnatlaşmak']),
 T('siir','Şiirde dört dizeden oluşan bölüme “dörtlük” denir.',true),
 A('yabanci','Günlük konuşmada kullandığımız yabancı kökenli bir kelimeyi yaz, Türkçe karşılığını ver ve neden Türkçesini kullanmamız gerektiğini açıkla.',[
   [3,'Yabancı kökenli bir kelime örneği vermek',['like','start','okey','=ok','mouse','link','story','selfie','online','sale','show','event','meeting','follower','download','mail','chat','level','game']],
   [4,'Türkçe karşılığını verdiğini belirtmek (“yerine”, “karşılığı”)',['yerine','karsilig','turkcesi']],
   [3,'Dilimizi koruma, yaşatma ya da kimlik gerekçesi yazmak',['koru','yasat','zengin','kimlik','kultur','yozlas','bozul','sahip cik']]],
  'Örneğin “start vermek” yerine “başlamak” diyebiliriz. Yabancı kelimeler yerine Türkçe karşılıklarını kullanmak dilimizi korur, zenginliğini yaşatır ve kültürel kimliğimize sahip çıkmamızı sağlar.')
]},
{id:'t1m4',ad:'Türk Dil Kurumu Sunar: Kaşık (Dinleme/İzleme)',s:'1. kitap, s. 50–58',konular:['ki','deyim','yabanci','sozvar'],sorular:[
 M('ki','Hangi cümlede “ki” bağlaçtır ve ayrı yazılmıştır?',['Duydum ki yarın tatilmiş.','Okuldaki öğretmenler toplandı.','Seninki daha güzel.','Yarınki maç ertelendi.']),
 M('ki','“Masadaki kaşıkları topla.” cümlesindeki “-ki”nin görevi nedir?',['İsme gelerek sıfat yapan ektir, bitişik yazılır.','İki cümleyi bağlayan bağlaçtır.','Soru ekidir.','Çokluk ekidir.']),
 T('ki','“Seninki”, “benimki” kelimelerindeki “-ki” ektir ve bitişik yazılır.',true),
 Y('ki','Yazım yanlışını düzelterek yazınız: “Biliyorumki bu sınavı geçeceksin.”',['Biliyorum ki bu sınavı geçeceksin.']),
 T('ki','“Belki, sanki, çünkü” gibi kalıplaşmış kelimelerde “ki” bitişik yazılır.',true),
 M('deyim','Yemek hazırlayan birine hangi kalıp söz söylenir?',['Eline sağlık','Gözünüz aydın','Yolun açık olsun','Geçmiş olsun']),
 M('deyim','“Gözünüz aydın” sözü hangi durumda söylenir?',['Sevindirici bir haber alındığında, örneğin bir bebek doğduğunda','Biri hastalandığında','Yolculuğa çıkarken','Yemekten sonra']),
 M('yabanci','“Yarışma start verdi.” cümlesindeki yabancı kelimenin yerine hangisi kullanılmalıdır?',['başladı','bitti','durdu','sürdü']),
 M('sozvar','“Prodüktör” kelimesinin Türkçe karşılığı nedir?',['yapımcı','yönetmen','sunucu','oyuncu']),
 M('deyim','“Mart kapıdan baktırır, kazma kürek yaktırır.” atasözü neyi anlatır?',['Mart ayında havanın beklenmedik şekilde soğuyabileceğini','Martta tarla sürüleceğini','Kışın bittiğini','Odun biriktirmenin gereksiz olduğunu']),
 A('ki','“ki” bağlacı ile “-ki” ekini nasıl ayırt edersin? Her biri için birer örnek cümle yaz.',[
   [3,'Bağlacın ayrı, ekin bitişik yazıldığını söylemek',['ayri','bitisik'],2],
   [3,'Ekin isme gelerek sıfat ya da aitlik yaptığını veya yer-zaman bildirdiğini söylemek',['sifat','ait','yer','zaman','nitel']],
   [2,'Bağlacın cümleleri bağladığını ya da çıkarınca anlamın bozulmadığını söylemek',['bagla','cikar','anlam bozul','anlami bozul']],
   [2,'Örnek cümle yazmak',['~ ki ','~(daki|deki|taki|teki|nki)[ .!?]']]],
  'Bağlaç olan “ki” ayrı yazılır ve cümleleri bağlar: Duydum ki tatil başlamış. Ek olan “-ki” bitişik yazılır; isme gelerek ona ait olanı ya da yer-zaman ilgisini gösterir: Bahçedeki çiçekler açtı.')
]}]},

{no:2,ad:'Bağımsızlık Yolu',metinler:[
{id:'t2m1',ad:'Cepheye Koşan At',s:'1. kitap, s. 68–77',konular:['yapcek','kokek','sanat','sozvar','inceltme','kaynastirma'],sorular:[
 M('yapcek','“Kitaplık” ve “kitapçı” kelimelerindeki ekler için hangisi doğrudur?',['İkisi de yapım ekidir, yeni kelime türetmiştir.','İkisi de çekim ekidir.','Biri yapım, biri çekim ekidir.','İkisi de soru ekidir.']),
 M('kokek','“Kitaplık” kelimesinin kökü hangisidir?',['kitap','kitaplı','ki','lık']),
 T('yapcek','“Cephe” kelimesine “-ler” getirildiğinde yeni bir kelime türemiş olur.',false,'“-ler” çokluk bildiren çekim ekidir; yeni kelime türetmez.'),
 M('sanat','“Karşılaştığı her bir yüzde bulut, her bir gözde yağmur vardı.” cümlesinde anlatılmak istenen nedir?',['İnsanların üzgün ve ağlamaklı olduğu','Havanın yağmurlu olduğu','Köyde bulutların alçak olduğu','İnsanların sevindiği']),
 M('sanat','“Her sözcük köylülerin yüreğine ateş gibi düştü.” cümlesinde hangi söz sanatı vardır?',['Benzetme','Kişileştirme','Abartma','Konuşturma']),
 M('sozvar','“Kaşağı” kelimesi hangi kavram alanıyla ilgilidir?',['At bakımı','Mutfak','Okul','Deniz'],'Kaşağı, atların tüylerini temizlemek için kullanılan taraktır.'),
 M('sozvar','“Fedakârlık” kelimesinin eş anlamlısı hangisidir?',['özveri','korku','cimrilik','bencillik']),
 M('yapcek','Aşağıdaki kelimelerden hangisi yapım eki almıştır?',['askerlik','askerler','askerin','askere']),
 T('inceltme','“Fedakârlık” kelimesindeki düzeltme işareti (â), “k” ünsüzünü ince okutmak için kullanılmıştır.',true),
 M('kaynastirma','“Cepheye” kelimesi için hangisi doğrudur?',['Yönelme hâli eki almıştır; araya “y” kaynaştırma ünsüzü girmiştir.','Yapım eki almıştır.','Çokluk eki almıştır.','Soru eki almıştır.']),
 A('yapcek','“Kitap” kelimesinden yapım ekleriyle iki yeni kelime türet. Bu eklerin neden yapım eki olduğunu açıkla.',[
   [5,'İki türemiş kelime yazmak',['kitaplik','kitapci','kitapsiz','kitapli','kitapcik','kitapsever'],2],
   [3,'Eklerin yeni kelime türettiğini söylemek',['yeni kelime','yeni bir kelime','turet','yeni sozcuk','yeni bir sozcuk','yeni bir varlik','yeni anlam']],
   [2,'Kökün “kitap” olduğunu belirtmek',['kok']]],
  '“Kitap” kelimesinden “kitaplık” ve “kitapçı” türetilebilir. -lık ve -çı ekleri, kitapla ilgili ama farklı varlıkları (kitap konan dolap, kitap satan kişi) karşılayan yeni kelimeler türettiği için yapım ekidir. Kök “kitap”tır.')
]},
{id:'t2m2',ad:'Vatan',s:'1. kitap, s. 78–89',konular:['dede','benzesme','yapcek','sanat','baglac','sozvar'],sorular:[
 M('dede','“Zonguldak\'ta bir maden işçisi vardır.” cümlesindeki “-ta” için hangisi doğrudur?',['Bulunma hâli ekidir; özel isme kesme işaretiyle ayrılarak yazılmıştır.','Bağlaçtır, ayrı yazılmalıdır.','Soru ekidir.','Yapım ekidir.']),
 Y('benzesme','Yazım yanlışını düzelterek yazınız: “Sivas\'da çok güzel yaylalar var.”',['Sivas\'ta çok güzel yaylalar var.'],'“Sivas” sert ünsüzle (s) bittiği için ek “-ta” olur.'),
 M('yapcek','Aşağıdakilerden hangisi “düşün-” kökünden türememiştir?',['düşmek','düşünce','düşünceli','düşünür'],'“Düşmek” “düş-” kökündendir; anlamca “düşün-” ile ilgisi yoktur.'),
 M('yapcek','“eski, eskimek, eskici” kelimeleri için hangisi doğrudur?',['Hepsi aynı kökten gelir.','Hepsinin kökü farklıdır.','Hepsi çekim eki almıştır.','Hiçbiri anlamlı değildir.']),
 M('sanat','“Vatan, karanlıkta yolumuzu aydınlatan bir güneş gibidir.” cümlesinde hangi söz sanatı vardır?',['Benzetme','Kişileştirme','Konuşturma','Karşıtlık']),
 M('sozvar','“Çorak” kelimesinin anlamı nedir?',['Verimsiz, bitki yetişmeyen','Suyu bol olan','Yüksek','Karanlık']),
 M('sozvar','“Süvari” kelimesinin anlamı nedir?',['Atlı asker','Denizci','Yaya asker','Kale bekçisi']),
 M('baglac','“Çok yorulmuştuk ___ yürümeye devam ettik.” boşluğa hangisi gelmelidir?',['fakat','çünkü','bu nedenle','örneğin']),
 M('baglac','“Hava çok soğuktu, ___ kalın giyindik.” boşluğa hangisi gelmelidir?',['bu nedenle','fakat','ancak','hâlbuki']),
 T('sozvar','“Duru” kelimesi “saf, temiz, berrak” anlamındadır.',true),
 A('sanat','“Vatan … gibidir.” cümlesini kendi benzetmenle tamamla ve neden bu benzetmeyi yaptığını açıkla.',[
   [4,'“gibi” ile bir benzetme cümlesi kurmak',['~vatan.*gibi']],
   [3,'Benzetmenin sebebini açıklamak',['cunku','icin','nedeni','sebebi','dolayi']],
   [3,'Vatanın değerine ilişkin bir özellik yazmak',['koru','sev','deger','huzur','bagimsiz','guven','yuva','anne','birlik','ozgur']]],
  'Vatan, bizi koruyan bir anne kucağı gibidir; çünkü bize güven, huzur ve bağımsızlık içinde yaşama imkânı verir.')
]},
{id:'t2m3',ad:'Rafadan Tayfa: İstiklâl Marşı (Dinleme/İzleme)',s:'1. kitap, s. 90–99',konular:['yapcek','kokek','sozvar'],sorular:[
 M('yapcek','“Marşımız duygu doludur.” cümlesindeki “duygu” kelimesinde “-gu” eki için hangisi doğrudur?',['Yapım ekidir; “duy-” fiilinden yeni bir isim türetmiştir.','Çekim ekidir.','Çokluk ekidir.','Zaman ekidir.']),
 M('yapcek','“Akşam oldu.” cümlesindeki “-du” eki için hangisi doğrudur?',['Geçmiş zaman bildiren çekim ekidir.','Yapım ekidir.','İyelik ekidir.','Soru ekidir.']),
 M('yapcek','“Güvercinler” kelimesindeki “-ler” ekinin görevi nedir?',['Çokluk bildirir.','Yeni kelime türetir.','Aitlik bildirir.','Zaman bildirir.']),
 M('yapcek','“Marşımız” kelimesindeki “-ımız” eki ne bildirir?',['Marşın bize ait olduğunu (iyelik)','Çokluk','Yön','Geçmiş zaman']),
 T('yapcek','“Dolu” kelimesinde “dol-” köküne gelen “-u” eki yeni bir kelime türettiği için yapım ekidir.',true),
 M('kokek','“Balıkçı” kelimesinin kökü hangisidir?',['balık','bal','balıkç','çı'],'Kök, kelimenin anlamıyla ilgili olmalıdır; “bal” balıkçının anlamıyla ilgili değildir.'),
 M('yapcek','Hangisi türemiş bir kelimedir?',['gözlükçü','kitaplarım','evler','geldim']),
 M('sozvar','“Bağımsızlık” kelimesinin zıt anlamlısı hangisidir?',['esaret','hürriyet','özgürlük','istiklal']),
 M('sozvar','“Bağımsızlık” kelimesinin eş anlamlısı hangisidir?',['istiklal','esaret','bağımlılık','yenilgi']),
 M('yapcek','Hangi kelimede hem yapım hem çekim eki vardır?',['kitapçılar','kitaplar','kitap','kitabım']),
 T('yapcek','“Kitaplarım” kelimesi çok ek aldığı için türemiş bir kelimedir.',false,'“-lar” ve “-ım” çekim ekidir; yapım eki almadığı için kelime basittir.'),
 A('yapcek','“Marşımız duygu doludur.” cümlesindeki “duygu” kelimesinin kökünü yaz. Aldığı “-gu” eki neden yapım ekidir? Açıkla.',[
   [3,'Kökü “duy-” olarak belirtmek',['=duy','duymak']],
   [4,'Ekin yeni bir kelime türettiğini söylemek',['yeni kelime','yeni bir kelime','yeni sozcuk','yeni bir sozcuk','turet','turemis','yeni isim','yeni bir isim']],
   [3,'Anlamın ya da türün değiştiğini (fiilden isim) belirtmek',['fiilden','isim','anlam','=tur','=turu','=turunu','his']]],
  'Kökü “duy-”dur. “Duymak” bir fiildir; “-gu” eki getirilince bir hissi anlatan “duygu” ismi oluşmuştur. Ek yeni bir kelime türettiği ve kelimenin türünü değiştirdiği için yapım ekidir.'),
 A('yapcek','“Kitaplarım” kelimesi neden basit, “kitapçı” kelimesi neden türemiş bir kelimedir? Açıkla.',[
   [4,'“Kitaplarım”ın yalnızca çekim eki aldığını söylemek',['cekim']],
   [4,'“Kitapçı”nın yapım eki aldığını söylemek',['yapim']],
   [2,'Basit kelimenin yapım eki almadığını ya da türemiş kelimenin yeni kelime olduğunu belirtmek',['almamis','almadigi','almaz','yeni kelime','yeni bir kelime','turet']]],
  '“Kitaplarım” çok ek almıştır ama “-lar” ve “-ım” çekim ekidir; yapım eki almadığı için basittir. “Kitapçı” kelimesindeki “-çı” yapım ekidir ve yeni bir kelime türetmiştir; bu yüzden türemiştir.'),
 A('yapcek','“Onun kitabı kayboldu.” ve “Kitabı okudum.” cümlelerindeki “-ı” eklerinin görevleri aynı mıdır? Açıkla.',[
   [3,'Görevlerin aynı olmadığını söylemek',['ayni degil','farkli','degildir','hayir']],
   [3,'Birinci cümlede iyelik (aitlik) eki olduğunu söylemek',['iyelik','ait','sahiplik']],
   [3,'İkinci cümlede belirtme hâli eki olduğunu söylemek',['belirtme']],
   [1,'Görevin cümlenin anlamına bakılarak bulunduğunu söylemek',['cumle','anlam']]],
  'Aynı değildir. “Onun kitabı kayboldu.” cümlesinde “-ı” kitabın ona ait olduğunu bildiren iyelik ekidir. “Kitabı okudum.” cümlesinde ise belirtme hâli ekidir. Ekin görevi cümlenin anlamına bakılarak belirlenir.')
]},
{id:'t2m4',ad:'1071\'den 1922\'ye Tek Millet İki Zafer',s:'1. kitap, s. 100–108',konular:['inceltme','kesme','benzesme','kisaltma','sozvar'],sorular:[
 M('inceltme','Hangi kelimenin yazımı doğrudur?',['harekât','harekat','harekâd','harakât']),
 M('kesme','Hangisinde yazım doğrudur?',['26 Ağustos 1922\'de Büyük Taarruz başladı.','26 Ağustos 1922 de Büyük Taarruz başladı.','26 ağustos 1922\'de büyük taarruz başladı.','26 Ağustos\'1922de Büyük Taarruz başladı.']),
 T('kesme','Belirli bir tarih bildiren ay adları büyük harfle başlar: 26 Ağustos 1071.',true),
 M('kesme','“Malazgirt” kelimesine “-de” bulunma eki nasıl yazılır?',['Malazgirt\'te','Malazgirtte','Malazgirt\'de','malazgirt\'te']),
 T('benzesme','“Malazgirt\'te” yazımında, kelime sert ünsüzle (t) bittiği için ek “-te” biçimini almıştır.',true),
 M('kesme','Hangisinde büyük harf kullanımı yanlıştır?',['türk milleti bağımsızlığını korudu.','Türk milleti bağımsızlığını korudu.','Büyük Taarruz 1922\'de başladı.','Mustafa Kemal Paşa orduyu yönetti.']),
 M('sozvar','“Zafer” kelimesinin eş anlamlısı hangisidir?',['utku','yenilgi','barış','ateşkes']),
 M('sozvar','“Taarruz” kelimesinin anlamı nedir?',['Saldırı','Savunma','Ateşkes','Geri çekilme']),
 T('kisaltma','“TBMM” kısaltmasına ilgi eki getirildiğinde “TBMM\'nin” biçiminde yazılır.',true,'Harf harf okunan kısaltmada son harfin okunuşu (me) esas alınır.'),
 A('kesme','Malazgirt Zaferi ile Büyük Taarruz arasındaki ortak noktayı bir iki cümleyle anlat. Cümlende en az bir tarihi ve bu tarihe gelen eki doğru yazmaya dikkat et.',[
   [4,'Ortak noktayı belirtmek (26 Ağustos, vatan, bağımsızlık)',['26 agustos','ayni gun','vatan','bagimsiz','zafer']],
   [3,'Tarihe gelen eki kesme işaretiyle yazmak',["~\\d{4}'"]],
   [3,'Ay adını büyük harfle yazmak',['^Ağustos']]],
  'Malazgirt Zaferi 26 Ağustos 1071\'de, Büyük Taarruz ise 26 Ağustos 1922\'de başlamıştır; ikisi de Türk milletinin vatanını ve bağımsızlığını koruma kararlılığını gösterir.')
]}]},

{no:3,ad:'Farklı Dünyalar',metinler:[
{id:'t3m1',ad:'Ova Çocuk',s:'1. kitap, s. 118–129',konular:['kaynastirma','unludusme','baglac','siir'],sorular:[
 M('kaynastirma','“arabaya” kelimesinde araya giren “y” sesine ne denir?',['Kaynaştırma (yardımcı) ünsüzü','Yapım eki','Çekim eki','Ünlü düşmesi']),
 M('kaynastirma','Hangi kelimede “s” kaynaştırma ünsüzü vardır?',['annesi','arabaya','ikişer','bunu']),
 M('kaynastirma','“İkişer” kelimesindeki kaynaştırma ünsüzü hangisidir?',['ş','k','r','e']),
 M('kaynastirma','“Bunu” kelimesinde hangi kaynaştırma ünsüzü kullanılmıştır?',['n','y','s','ş']),
 M('unludusme','“burun + um + a” birleşince hangi kelime oluşur?',['burnuma','burunuma','burunma','burnma']),
 M('unludusme','Hangisinde ünlü düşmesi vardır?',['aklınızı','kitabı','arabaya','annesi']),
 Y('unludusme','“gönül + üm + ce” birleşimini doğru yazınız.',['gönlümce']),
 T('unludusme','Ünlü düşmesinde kelimenin ikinci hecesindeki dar ünlü düşer: alın + ım → alnım.',true),
 M('baglac','Hangisi “çünkü” ile aynı anlam ilişkisini (sebep) kurar?',['zira','ama','ya da','hâlbuki']),
 M('siir','Şiirde her bir satıra ne ad verilir?',['Dize (mısra)','Bent','Paragraf','Başlık']),
 A('kaynastirma','Kaynaştırma ünsüzü nedir, neden kullanılır? İki örnekle açıkla.',[
   [4,'İki ünlünün yan yana gelmesini önlediğini söylemek',['iki unlu','unluler','yan yana']],
   [3,'Kaynaştırma ünsüzlerinden (y, ş, s, n) birini belirtmek',['=y','=s','=n']],
   [3,'İki örnek kelime vermek',['arabaya','annesi','ikiser','bunu','kapiya','suyu','altiser','onu','sunu','kediye','masaya','okulu','araya','evine'],2]],
  'Ünlüyle biten bir kelimeye ünlüyle başlayan bir ek geldiğinde iki ünlü yan yana gelmesin diye araya y, ş, s, n ünsüzlerinden biri girer: araba-y-a (arabaya), anne-s-i (annesi), iki-ş-er (ikişer), bu-n-u (bunu).')
]},
{id:'t3m2',ad:'Mısır – İspanya – Norveç',s:'1. kitap, s. 130–143',konular:['unludaralma','yumusama','ikinokta','kokek','baglac'],sorular:[
 M('unludaralma','“bekle- + -yor” birleşince hangi kelime oluşur?',['bekliyor','bekleyor','beklüyor','bekleiyor']),
 M('unludaralma','Hangisinde ünlü daralması vardır?',['temizliyor','geliyor','okuyor','koşuyor']),
 Y('unludaralma','“ye- + -yor” birleşimini doğru yazınız.',['yiyor']),
 M('yumusama','Hangisinde ünsüz yumuşaması vardır?',['kitabı','kitapçı','kitaplar','kitapta']),
 M('yumusama','“ağaç + ı” birleşince hangisi oluşur?',['ağacı','ağaçı','ağağı','ağacçı']),
 T('yumusama','p, ç, t, k ile biten bazı kelimeler ünlüyle başlayan ek aldığında bu sesler b, c, d, ğ olur.',true),
 M('ikinokta','Hangi cümlede iki nokta açıklama yapmak için kullanılmıştır?',['Paella: İspanya\'ya özgü pirinçli bir yemektir.','Ayşe gezi yazısı yazdı.','Norveç çok soğuktur.','Mısır\'ı gezdik, piramitleri gördük.']),
 M('ikinokta','“Norveç\'te görülmesi gereken iki yer şunlardır___ Oslo ve fiyortlar.” boşluğa hangi işaret gelmelidir?',[':',';',',','?']),
 M('baglac','“İspanya\'nın nüfusu Norveç\'in nüfusundan ___ fazladır.” boşluğa hangisi gelmelidir?',['daha','en','hiç','çok mu']),
 M('kokek','“Düşünüyor” kelimesinin fiil kökü hangisidir?',['düşün-','düş-','düşünü-','düşünüyor']),
 T('kokek','Bir kelimenin fiil olup olmadığını anlamak için sonuna “-mak/-mek” getirilebilir: selamla-mak.',true),
 A('yumusama','Ünsüz yumuşaması ile ünlü daralmasını birer örnekle açıkla.',[
   [3,'Yumuşamada p, ç, t, k seslerinin b, c, d, ğ olduğunu söylemek',['p c t k','b c d g','yumus']],
   [3,'Daralmada a/e ünlüsünün “-yor” ekiyle ı, i, u, ü olduğunu söylemek',['yor','dar','genis']],
   [4,'Her biri için doğru bir örnek vermek',['kitabi','agaci','gecidi','dolabi','kanadi','rengi','sokagi','bekliyor','temizliyor','yiyor','diyor','basliyor','agliyor','soyluyor','ogretiyor','isliyor','anliyor'],2]],
  'Ünsüz yumuşaması: p, ç, t, k ile biten kelimeler ünlüyle başlayan ek alınca bu sesler b, c, d, ğ olur (kitap → kitabı). Ünlü daralması: a/e ile biten fiiller “-yor” ekini alınca bu ünlüler ı, i, u, ü olur (bekle- → bekliyor).')
]},
{id:'t3m3',ad:'Çocuklar Neredeyse Okulları Orada (Dinleme/İzleme)',s:'1. kitap, s. 144–153',konular:['unsuzture','dede','ki','mi','baglac','sozvar','deyim'],sorular:[
 M('unsuzture','“his + etmek” birleşince hangi kelime oluşur?',['hissetmek','hisetmek','hissemek','his etmek']),
 Y('unsuzture','“af + etmek” birleşimini doğru yazınız.',['affetmek']),
 M('unsuzture','Hangisinde ünsüz türemesi vardır?',['hissetmek','kitabı','burnum','bekliyor']),
 M('dede','Hangi cümlenin yazımı yanlıştır?',['Okulda kitaplarımıda unuttum.','Ben de geliyorum.','Evde oturuyorum.','Geldin mi?'],'“kitaplarımı da” olmalıdır.'),
 M('ki','Hangi cümlede “ki”nin yazımı yanlıştır?',['Gelsinki görsün.','Okuldaki kitaplar yeni.','Biliyorum ki başaracaksın.','Seninki burada.'],'“Gelsin ki görsün.” olmalıdır.'),
 M('mi','Hangisinin yazımı doğrudur?',['Okula gittin mi?','Okula gittinmi?','Okula gittin-mi?','Okula gittinmı?']),
 M('baglac','Hangisi zıtlık bildiren bir ifadedir?',['hâlbuki','bu yüzden','çünkü','ardından']),
 M('baglac','“Okul çok uzaktı ___ çocuklar her gün gitti.” boşluğa hangisi gelmelidir?',['yine de','çünkü','bu nedenle','örneğin']),
 M('sozvar','“Göçebe” kelimesinin anlamı nedir?',['Yer değiştirerek yaşayan kişi veya topluluk','Bir yerde yerleşik yaşayan','Denizci','Çiftçi']),
 M('deyim','“Ön ayak olmak” deyiminin anlamı nedir?',['Bir işi başlatmaya öncülük etmek','Önden yürümek','Bir işten vazgeçmek','Acele etmek']),
 M('sozvar','“Muson” nedir?',['Mevsimlere bağlı, yoğun yağış getirebilen rüzgâr','Bir tekne türü','Bir okul türü','Bir geyik türü']),
 A('baglac','Eğitimin her çocuğa ulaşması neden önemlidir? Görüşünü yaz; cümlelerinde en az bir zıtlık bildiren ifade (ama, fakat, ancak, hâlbuki, yine de) kullan.',[
   [4,'Görüşünü gerekçesiyle yazmak',['cunku','icin','nedeniyle','sayesinde','bu yuzden']],
   [3,'Zıtlık bildiren bir ifade kullanmak',['=ama','fakat','ancak','halbuki','yine de','lakin','tam tersine']],
   [3,'Eğitimin önemine ilişkin bir kavram kullanmak',['gelecek','hak','firsat','esit','meslek','ogren','bilgi','hayal']]],
  'Eğitim her çocuğun hakkıdır; çünkü çocuklar okulda öğrendikleriyle geleceklerini kurar. Bazı çocuklar okuldan çok uzakta yaşar, yine de tekne ve otobüs okullar sayesinde eğitim onlara ulaşabilir.')
]},
{id:'t3m4',ad:'Ay Avcısı Eskimolar',s:'1. kitap, s. 154–163',konular:['benzesme','unluture','yapcek','deyim','sozvar'],sorular:[
 M('benzesme','“kitap + cı” birleşince hangisi oluşur?',['kitapçı','kitapcı','kitabcı','kitabçı']),
 Y('benzesme','“mutfak + da” birleşimini doğru yazınız.',['mutfakta']),
 T('benzesme','Sert ünsüzle biten kelimelere c, d, g ile başlayan ek gelince bu sesler ç, t, k olur.',true),
 M('benzesme','Sert ünsüzleri hatırlamak için kullanılan söz hangisidir?',['Fıstıkçı Şahap','Ilık su','Kaynaştırma','Büyük ünlü uyumu']),
 M('unluture','Hangisinde ünlü türemesi vardır?',['gencecik','burnum','kitabı','hissetmek']),
 M('unluture','“dar + cık” birleşince hangisi oluşur?',['daracık','darcık','dardık','darıcık']),
 M('yapcek','“Yağmurluk” kelimesindeki “-luk” eki nasıl bir kelime türetmiştir?',['Araç-gereç adı','Meslek adı','Dil adı','Küçültme']),
 M('yapcek','Hangisinde “-cık” eki küçültme anlamı katmıştır?',['yavrucuk','kızılcık','bademcik','bence'],'Kızılcık bitki, bademcik organ adıdır.'),
 M('deyim','“Göz atmak” deyiminin anlamı nedir?',['Bir şeye kısaca bakmak','Çok dikkatli incelemek','Göz kırpmak','Uyumak']),
 M('sozvar','“Koşa koşa” söz grubu nedir?',['İkileme','Deyim','Atasözü','Kısaltma']),
 A('benzesme','Ünsüz benzeşmesi nedir? “kitap, mutfak, çalış-” kelimelerinden yararlanarak açıkla.',[
   [4,'Sert ünsüzden sonra c, d, g seslerinin ç, t, k olduğunu söylemek',['sert','c d g','c t k','benzes','sertles']],
   [3,'Örnek kelimeleri doğru türetmek',['kitapci','mutfakta','caliskan'],2],
   [3,'Ekin ilk sesinin değiştiğini belirtmek',['ekin','ilk ses','degis','donus']]],
  'Sert ünsüzle (f, s, t, k, ç, ş, h, p) biten kelimelere c, d, g ile başlayan bir ek gelince ekin ilk sesi değişir ve ç, t, k olur: kitap + cı → kitapçı, mutfak + da → mutfakta, çalış + gan → çalışkan.')
]}]},

{no:4,ad:'İletişim ve Sosyal İlişkiler',metinler:[
{id:'t4m1',ad:'Yeni Mahalleye Alışma Kılavuzu',s:'2. kitap, s. 12–25',konular:['yumusama','benzesme','unludusme','sanat','baglac','metin','sozvar'],sorular:[
 Y('yumusama','Yanlış yazılan kelimeyi bul ve doğrusunu yaz (yalnızca kelimeyi): “Komşumuzun kapısını çaldık, ağaçın altında bekledik.”',['ağacın'],'ağaç + ın → ağacın (ünsüz yumuşaması).'),
 Y('benzesme','Yanlış yazılan kelimeyi bul ve doğrusunu yaz (yalnızca kelimeyi): “Bayramda sokakda çocuklar oynadı.”',['sokakta'],'sokak + da → sokakta (ünsüz benzeşmesi).'),
 Y('unludusme','Yanlış yazılan kelimeyi bul ve doğrusunu yaz (yalnızca kelimeyi): “Oğulumla birlikte yeni komşuları ziyaret ettik.”',['oğlumla'],'oğul + um → oğlum (ünlü düşmesi).'),
 M('yumusama','Hangisinde ünsüz yumuşaması yoktur?',['sokakta','sokağa','dolabı','rengi']),
 M('sanat','“Bunu sana bir milyonuncu kez söylüyorum!” cümlesinde hangi söz sanatı vardır?',['Abartma','Benzetme','Kişileştirme','Konuşturma']),
 M('sanat','Hangi cümlede abartma vardır?',['Yolculuk yüz yıl sürmüş gibiydi.','Yolculuk üç saat sürdü.','Yolculuğa sabah çıktık.','Yolculukta kitap okudum.']),
 M('baglac','Hangisi bir olaydan sonra gelen olayı bildiren geçiş ifadesidir?',['ardından','çünkü','ancak','örneğin']),
 M('sozvar','“İsrar etmek” ifadesine anlamca en yakın olan hangisidir?',['diretmek','vazgeçmek','unutmak','beklemek']),
 M('metin','Hikâyede kişilerin, yerin ve zamanın tanıtıldığı bölüme ne denir?',['Serim','Düğüm','Çözüm','Sonuç']),
 T('metin','Hikâyede merakın en yüksek olduğu bölüme “düğüm” denir.',true),
 A('baglac','Yeni bir ortama alışmayı kolaylaştıran iki davranışı yaz. Cümlelerinde “önce, ardından, ancak, derken” gibi geçiş ifadelerinden en az birini kullan.',[
   [4,'İki davranış önermek',['selam','tanis','yardim','konus','ziyaret','gulumse','paylas','oyun','davet','ikram','arkadas'],2],
   [3,'Geçiş ifadesi kullanmak',['ardindan','ancak','o esnada','derken','sonra','once']],
   [3,'Bu davranışların neden işe yaradığını açıklamak',['cunku','icin','sayesinde','boylece']]],
  'Önce komşularımızla selamlaşıp tanışabiliriz. Ardından onları çay içmeye davet edebiliriz. Böylece birbirimizi tanır, yeni mahalleye daha kolay alışırız.')
]},
{id:'t4m2',ad:'Ekrana Bakma Bana Bak!',s:'2. kitap, s. 26–35',konular:['baglac','unlem','kesme','deyim','sozvar'],sorular:[
 M('baglac','Hangi cümle bir şarta bağlı durumu anlatır?',['Hava güzel olursa parka gideriz.','Parka gittik.','Parkta çok eğlendik.','Park kalabalıktı.']),
 M('baglac','“Derslerimi ___ oyun oynayabilirim.” boşluğa hangisi gelmelidir?',['bitirirsem','bitirdim','bitiriyorum','bitirmiştim']),
 M('unlem','Hangi cümlenin sonuna soru işareti konmalıdır?',['Telefonu bırakır mısın','Telefonu bıraktım','Ne güzel bir gün','Ekrana az bak']),
 M('unlem','“Ne güzel bir gündü___” cümlesinin sonuna hangi işaret gelir?',['!','?',',',':']),
 M('kesme','Hangisinde büyük harf kullanımı doğrudur?',['Ayşe Hanım bizi kapıda karşıladı.','ayşe hanım bizi kapıda karşıladı.','Ayşe hanım bizi kapıda karşıladı.','ayşe Hanım bizi kapıda karşıladı.'],'Özel addan sonra gelen saygı sözleri (Hanım, Bey) büyük harfle başlar.'),
 M('kesme','“Mehmet ___ yarın gelecekmiş.” boşluğa hangisi doğru yazımla gelir?',['Bey','bey','BEY','bey\'']),
 M('deyim','“Ne ekersen onu biçersin.” atasözü ne anlatır?',['Yaptıklarımızın karşılığını görürüz.','Tarlaya her şey ekilir.','Çok çalışmak yorar.','Hasat zamanı önemlidir.']),
 M('sozvar','Hangisi bir hitap ifadesidir?',['Buyurun efendim','Hava güzel','Ekran parlak','Telefon çaldı']),
 T('unlem','Soru eki bulunan bir soru cümlesinin sonuna soru işareti konur.',true),
 A('baglac','Uzun süre ekrana bakmanın bir zararını ve yüz yüze iletişimin bir faydasını anlatan iki cümle yaz. Cümlelerinden biri şart bildirsin (… -sa/-se, … -rsa/-rse).',[
   [3,'Ekranın bir zararını yazmak',['goz','uyku','yalniz','bas agri','dikkat','bagimli','hareketsiz','zarar']],
   [3,'Yüz yüze iletişimin bir faydasını yazmak',['dost','arkadas','sevgi','gulumse','selam','mutlu','anlas','yuz yuze']],
   [4,'Şart bildiren bir yapı kullanmak',['~(rsa|rse|rsak|rsek|rsan|rsen|sak|sek|sa|se)[ ,.!]','eger']]],
  'Ekrana uzun süre bakarsak gözlerimiz yorulur ve uykumuz bozulur. Arkadaşlarımızla yüz yüze konuşursak dostluğumuz güçlenir ve kendimizi daha mutlu hissederiz.')
]},
{id:'t4m3',ad:'Zeynir ve Peytin',s:'2. kitap, s. 36–47',konular:['baglac','deyim','sozvar','yapcek','sanat'],sorular:[
 M('baglac','Hangisi amaç bildiren bir ifadedir?',['için','çünkü','fakat','örneğin']),
 M('baglac','“Etkili iletişim kurmak ___ birbirimizi dinlemeliyiz.” boşluğa hangisi gelmelidir?',['için','ama','çünkü','hâlbuki']),
 M('baglac','Hangisi örnek vermek için kullanılır?',['örneğin','bu nedenle','ancak','için']),
 M('deyim','“Orta yolu bulmak” deyiminin anlamı nedir?',['Anlaşmazlıkta karşılıklı ödün vererek ortak çözümde buluşmak','Yolun ortasında durmak','Kararsız kalmak','Tartışmayı kazanmak']),
 M('sozvar','“Benek” kelimesinin anlamı nedir?',['Bir yüzeydeki küçük, farklı renkli leke','Kedi tüyü','Büyük bir çizgi','Gölge']),
 M('sozvar','“Bilgelik” kelimesi hangi anlama gelir?',['Bilgi ve deneyime dayalı derin anlayış','Çok konuşmak','Yaşlı olmak','Okula gitmek']),
 M('yapcek','“Bilgelik” kelimesindeki “-lik” eki için hangisi doğrudur?',['Yapım ekidir.','Çekim ekidir.','Soru ekidir.','Hâl ekidir.']),
 T('baglac','“Teknolojiyi dengeli kullanmalıyız çünkü arkadaşlık birlikte vakit geçirmeyi gerektirir.” cümlesinde “çünkü” sebep bildirir.',true),
 M('sanat','Şiirde kedilerin insanlar gibi düşünüp konuşması hangi söz sanatlarıdır?',['Kişileştirme ve konuşturma','Abartma','Benzetme','Karşıtlık']),
 A('baglac','Arkadaşınla bir konuda farklı düşündüğünde orta yolu nasıl bulursun? Bir örnek ver; cümlelerinde amaç bildiren bir ifade (için, üzere, amacıyla) kullan.',[
   [4,'Orta yolu bulmanın bir yolunu yazmak',['dinle','odun','anlas','birlikte','sira','ikimiz','uzlas','fikir']],
   [3,'Amaç bildiren bir ifade kullanmak',['=icin','uzere','amaciyla']],
   [3,'Bir örnek vermek',['ornegin','mesela','bir gun','oyun','film','kitap','mac']]],
  'Örneğin arkadaşım futbol, ben basketbol oynamak istersem önce birbirimizi dinleriz. İkimizin de mutlu olması için bir gün futbol, bir gün basketbol oynamaya karar veririz.')
]},
{id:'t4m4',ad:'Gündelik Hayatın Bilimi (Dinleme/İzleme)',s:'2. kitap, s. 48–56',konular:['inceltme','baglac','unlem','yabanci','sozvar'],sorular:[
 M('inceltme','Hangisinin yazımı doğrudur?',['hâlbuki','halbuki','hal buki','hâl buki']),
 T('inceltme','“hâl” (durum) kelimesindeki düzeltme işareti, onu “hal” (sebze-meyve satılan yer) kelimesinden ayırır.',true),
 M('baglac','“Bitti bitmesine ___ bir işe yaramadı.” boşluğa hangisi gelmelidir?',['ancak','çünkü','bu yüzden','örneğin']),
 M('baglac','Hangisi diğerlerinden farklı bir anlam ilişkisi kurar?',['çünkü','ama','fakat','lâkin'],'“çünkü” sebep bildirir; diğerleri zıtlık bildirir.'),
 M('unlem','Bir konuşmayı aynen aktarırken hangi işaret kullanılır?',['Tırnak işareti','Kesme işareti','Eğik çizgi','Noktalı virgül']),
 M('unlem','“___Bunu mu arıyordun___ diye sordu.” boşluklara sırasıyla hangileri gelmelidir?',['“ ve ?”','( ve )','\' ve \'',': ve .']),
 M('yabanci','“download” kelimesinin Türkçe karşılığı hangisidir?',['indirmek','yüklemek','silmek','kaydetmek']),
 M('sozvar','Mors alfabesi ne için kullanılmıştır?',['İşaretlerle uzak mesafeye haber iletmek','Resim yapmak','Hesap yapmak','Şarkı söylemek']),
 T('baglac','“Hâlbuki” zıtlık bildiren bir bağlaçtır.',true),
 A('baglac','“hâlbuki, ancak, ama” bağlaçlarından ikisini kullanarak iletişim teknolojileriyle ilgili iki cümle yaz.',[
   [6,'İki farklı zıtlık bağlacı kullanmak',['halbuki','ancak','=ama','fakat','lakin'],2],
   [4,'Cümlelerin iletişim ya da teknolojiyle ilgili olması',['telefon','mesaj','internet','mektup','iletisim','haber','bilgisayar','ekran','tablet','video']]],
  'Eskiden insanlar mektupla haberleşirdi, hâlbuki bugün saniyeler içinde mesaj gönderiyoruz. Teknoloji iletişimi hızlandırdı ama yüz yüze konuşmanın yerini tutamaz.')
]}]},

{no:5,ad:'Bilim ve Teknoloji',metinler:[
{id:'t5m1',ad:'Dünya ve Zaman',s:'2. kitap, s. 66–75',konular:['kesme','egik','unlem','sanat','sozvar'],sorular:[
 M('kesme','Hangisinde büyük harf kullanımı doğrudur?',['Dünya, Güneş\'in çevresinde dolanır.','dünya, güneş\'in çevresinde dolanır.','Dünya, güneşin çevresinde dolanır.','dünya, Güneş\'in çevresinde dolanır.'],'Gök cismi olarak kullanılan Dünya, Güneş, Ay büyük harfle başlar.'),
 T('kesme','“Bugün güneş çok yakıyor.” cümlesinde “güneş”, gök cismi adı olarak değil “güneş ışığı” anlamında kullanıldığı için küçük harfle yazılmıştır.',true),
 M('egik','Şiir dizeleri yan yana yazılırken aralarına hangi işaret konur?',['Eğik çizgi (/)','Kısa çizgi (-)','İki nokta (:)','Noktalı virgül (;)']),
 Y('egik','Şu iki dizeyi eğik çizgiyle yan yana yazınız: “Güneşe bakar aydınlanır” ve “Yaşam alır güneşten”',['Güneşe bakar aydınlanır / Yaşam alır güneşten']),
 M('unlem','Tamamlanmamış, sürüp giden bir düşünceyi göstermek için hangi işaret kullanılır?',['Üç nokta (...)','Nokta','Virgül','Soru işareti']),
 M('sanat','“Gülümserken ay” dizesinde hangi söz sanatı vardır?',['Kişileştirme','Abartma','Benzetme','Karşıtlık']),
 M('sanat','Hangisinde zıt anlamlı kelimeler bir arada kullanılmıştır?',['küçülüp büyürken','dönüp dolanırken','koşup oynarken','gülüp eğlenirken']),
 M('sozvar','“Yörünge” kelimesinin anlamı nedir?',['Bir gök cisminin başka bir gök cisminin çevresinde izlediği yol','Hayali bir çizgi','Oval bir şekil','Bir yıldız kümesi']),
 M('sozvar','“Eksen” nedir?',['Bir cismin kendi etrafında döndüğü hayali çizgi','Gök cisimlerinin tümü','Bir yıldızın adı','Oval bir yol']),
 A('kesme','Dünya\'nın hareketlerini anlatan bir iki cümle yaz. “Dünya, Güneş, Ay” kelimelerinden en az ikisini gök cismi anlamında büyük harfle yaz ve bir kişileştirme yap.',[
   [4,'Gök cisimlerinden en az ikisini büyük harfle yazmak',['^Dünya','^Güneş','^\\bAy\\b'],2],
   [3,'Dünya\'nın bir hareketini anlatmak (döner, dolanır, gece-gündüz, mevsim)',['don','dolan','gece','gunduz','mevsim','eksen']],
   [3,'Bir kişileştirme yapmak (gülümser, uyur, dans eder, göz kırpar…)',['gulumse','uyu','kos','selam','dans','oyna','yorul','bekle','saril','kucak','goz kirp','konus','gul']]],
  'Dünya her gün kendi etrafında dans eder; Güneş\'e bir yüzünü dönünce gündüz, öbür yüzünü dönünce gece olur. Ay da geceleri bize gülümser.')
]},
{id:'t5m2',ad:'Sesli Asistan (Dinleme/İzleme)',s:'2. kitap, s. 76–83',konular:['kisaltma','unludusme','unluture','yumusama','unsuzture','kaynastirma'],sorular:[
 M('kisaltma','Hangisinin yazımı doğrudur?',['TDK\'den','TDK\'dan','TDK\'da\'n','TDKden']),
 M('kisaltma','“TRT” kısaltmasına “-e” yönelme eki nasıl getirilir?',['TRT\'ye','TRT\'ya','TRT\'e','TRTye']),
 M('kisaltma','“kg” kısaltmasına “-dan” eki nasıl getirilir?',['kg\'dan','kg\'den','kg\'dın','kgdan'],'Küçük harfli kısaltmalarda kelimenin okunuşu (kilogram) esas alınır.'),
 T('kisaltma','“NATO, ASELSAN” gibi kelime gibi okunan kısaltmalara ek getirilirken kısaltmanın okunuşu esas alınır: NATO\'dan.',true),
 Y('kisaltma','“THY” kısaltmasına “-de” bulunma ekini getirerek yazınız.',['THY\'de']),
 M('unludusme','“omuz + umuz + a” birleşince hangisi oluşur?',['omzumuza','omuzumuza','omzmuza','omuzmuza']),
 M('unluture','“biricik” kelimesinde hangi ses olayı vardır?',['Ünlü türemesi','Ünsüz yumuşaması','Ünlü düşmesi','Ünsüz türemesi']),
 M('yumusama','“odak + ı” birleşince hangisi oluşur?',['odağı','odakı','odaği','odagı']),
 M('unsuzture','Hangisinde ünsüz türemesi vardır?',['hissettiklerimizi','sorusu','biricik','omzumuza']),
 M('kaynastirma','“sorusu” kelimesinde araya giren “s” nedir?',['Kaynaştırma ünsüzü','Yapım eki','Ünlü türemesi','Ünsüz türemesi']),
 A('kisaltma','Kısaltmalara ek getirirken nelere dikkat ederiz? İki örnekle açıkla.',[
   [4,'Ekin kesme işaretiyle ayrıldığını söylemek',['kesme']],
   [3,'Ekin kısaltmanın okunuşuna göre getirildiğini söylemek',['okunus','son harf','soylenis']],
   [3,'İki doğru örnek yazmak',["~tdk'(den|de|nin|ye)","~trt'(ye|de|den|nin)","~thy'(de|den|ye|nin)","~nato'(dan|da|ya|nun)","~aselsan'(da|dan|a|ın)","~kg'(dan|a|ı)","~cm'(yi|ye|den)","~meb'(e|de|den|in)","~tbmm'(de|den|ye|nin)","~ttk'(nin|ye|de)","~km'(ye|den|de)"],2]],
  'Kısaltmalara gelen ekler kesme işaretiyle ayrılır ve ek, kısaltmanın okunuşuna göre getirilir. Harf harf okunanlarda son harfin okunuşu esas alınır: TDK\'den (ka). Kelime gibi okunanlarda kısaltmanın kendi okunuşu esas alınır: NATO\'dan.')
]},
{id:'t5m3',ad:'Bilimin İçinde Doğa Var',s:'2. kitap, s. 84–93',konular:['egik','kokek','yapcek','sozvar','sanat'],sorular:[
 M('egik','Kısa çizgi (-) hangi amaçla kullanılmaz?',['Soru sormak için','Kelimenin kök ve eklerini ayırmak için','Fiil köklerini göstermek için (sev-)','Satır sonunda kelimeyi bölmek için']),
 M('kokek','“Sevgi” kelimesinin kökü hangisidir?',['sev-','sevg-','se-','-gi']),
 M('kokek','“su + luk” birleşince hangi kelime oluşur?',['suluk','suyluk','sulık','suluğ']),
 T('egik','“çocuk-lar” yazımında kısa çizgi, kökü ekten ayırmak için kullanılmıştır.',true),
 M('yapcek','“Buluş” kelimesinin kökü hangisidir?',['bul- (fiil kökü)','buluş (isim kökü)','bu (isim kökü)','-luş (ek)']),
 M('sozvar','“Biyomimetik” ne demektir?',['Doğadaki canlıları inceleyerek sorunlara çözüm bulan bilim dalı','Bir hayvan türü','Bir uçak modeli','Hızlı tren']),
 M('sozvar','“Kamuflaj” kelimesinin anlamı nedir?',['Gizlenmek için çevreye benzeme','Uçmak','Hızlı koşmak','Ses çıkarmak']),
 M('kokek','Hangisi fiil köküdür?',['koş-','taş','güzel','kitap']),
 M('egik','“bi-yo-mi-mik-ri” yazımında kısa çizgi ne için kullanılmıştır?',['Heceleri ayırmak için','Ekleri ayırmak için','Dizeleri ayırmak için','Konuşmaları göstermek için']),
 A('sanat','Doğadan esinlenerek geliştirilmiş bir ürün düşün (gerçek ya da hayalî). Hangi canlıdan esinlendiğini ve ürünün ne işe yaradığını yaz. Cümlelerinden birinde “… gibi” benzetmesi kullan.',[
   [4,'Esinlenilen canlıyı belirtmek',['kus','balik','balina','kedi','=ari','yarasa','yaprak','kartal','albatros','yalicapkini','bocek','kopek','yilan','kaplumbaga','orumcek','kelebek','penguen','cita','aslan','karinca','bitki','cicek']],
   [3,'Ürünün işlevini yazmak',['yarar','yardim','icin','saglar','kullan','calisir']],
   [3,'Benzetme kullanmak',['=gibi']]],
  'Kuşların kanatlarından esinlenen bir planör tasarladım. Bu planör, rüzgârı bir kartal gibi kullanarak yakıtsız uçabilir ve ormanları havadan gözlemek için kullanılabilir.')
]},
{id:'t5m4',ad:'Bu Festival Bir Başka',s:'2. kitap, s. 94–104',konular:['ozneyuklem','kesme','virgul','unlem','baglac','sanat','deyim'],sorular:[
 M('ozneyuklem','“Annem, babam, kardeşim ve ben TeknoFest\'e ___.” boşluğa hangisi gelmelidir?',['gittik','gitti','gittiler','gittim']),
 M('ozneyuklem','Hangi cümlede özne-yüklem uyumsuzluğu vardır?',['Ben ve arkadaşım sinemaya gittiler.','Ben ve arkadaşım sinemaya gittik.','Sen ve Ali erken geldiniz.','Biz parkta oynadık.']),
 M('kesme','Hangisinin yazımı doğrudur?',['TeknoFest\'te','TeknoFestte','TeknoFest\'de','teknofest\'te']),
 M('virgul','Bir mektuba “Sayın Kaymakamım___” diye başlarken hangi işaret konur?',[',','.',':','!']),
 M('unlem','“Keşke biz de uçabilseydik___” cümlesinin sonuna hangi işaret konur?',['!','?',',',';']),
 M('unlem','Bir sloganı aynen aktarırken hangi işaret kullanılır?',['Tırnak işareti','Kesme işareti','Kısa çizgi','Eğik çizgi']),
 M('baglac','Hangisi şart (koşul) bildiren bir cümledir?',['Uçak icat edilmeseydi uzak yerlere gidemezdik.','Uçak gökyüzünde süzüldü.','Uçakları izledik.','Uçak çok hızlıydı.']),
 M('sanat','“Satürn bize göz kırptı.” cümlesinde hangi söz sanatı vardır?',['Kişileştirme','Abartma','Benzetme','Karşıtlık']),
 M('deyim','“Kıymet bilmek” deyiminin anlamı nedir?',['Değer vermek, önemsemek','Fiyat sormak','Hesap yapmak','Unutmak']),
 Y('ozneyuklem','Özne-yüklem uyumsuzluğunu düzelterek yazınız: “Sen ve ben bu projeyi birlikte hazırladınız.”',['Sen ve ben bu projeyi birlikte hazırladık.']),
 A('kesme','Bir bilim festivaline davet eden kısa bir metin yaz. Hitaptan sonra virgül kullan, bir özel ada gelen eki kesme işaretiyle yaz ve tırnak içinde bir slogan ekle.',[
   [3,'Hitap ve virgül kullanmak',['~(sayın|sevgili|değerli|merhaba)[^,\\n]{0,30},']],
   [3,'Bir özel ada gelen eki kesme işaretiyle yazmak',["^[A-ZÇĞİÖŞÜ][A-Za-zçğıöşüÇĞİÖŞÜ]+'[a-zçğıöşü]+"]],
   [2,'Tırnak içinde bir slogan yazmak',['~["“”]']],
   [2,'Davet ifadesi kullanmak',['davet','bekliyoruz','gelin','katil','buyur']]],
  'Sevgili arkadaşlar, 20 Mayıs\'ta okulumuzun bahçesinde Bilim Festivali düzenliyoruz. “Bilimle büyü, geleceği tasarla!” sloganıyla hazırlanan festivalimize hepinizi bekliyoruz. Saygılarımızla,')
]}]},

{no:6,ad:'Lider Ruhlar',metinler:[
{id:'t6m1',ad:'Avrupa Şampiyonu Dünya İkincisi Gönüllerin Birincisi Sümeyye Boyacı',s:'2. kitap, s. 114–121',konular:['virgul','ikinokta','egik','deyim'],sorular:[
 M('virgul','Hangi cümlede virgül kabul bildiren kelimeden sonra kullanılmıştır?',['Evet, bugün gerçekten çok güzel bir gündü.','Yüzdü, kazandı, sevindi.','Sümeyye ebru da yapar.','Ankara, İzmir ve Antalya\'ya gitti.']),
 M('ikinokta','“Şunu unutma___ Başarı sabırla kazanılır.” boşluğa hangisi gelmelidir?',[':',',',';','...']),
 M('ikinokta','İki noktadan sonra gelen cümle büyük harfle mi başlar?',['Evet, iki noktadan sonra cümle gelirse büyük harfle başlar.','Hayır, her zaman küçük harfle başlar.','Yalnızca soru cümlesi gelirse büyük harfle başlar.','Yalnızca özel ad varsa büyük harfle başlar.']),
 M('egik','“Kitap-lık” yazımında kısa çizgi ne için kullanılmıştır?',['Kök ile eki ayırmak için','Heceleri ayırmak için','Dizeleri ayırmak için','Konuşmayı göstermek için']),
 M('deyim','“Aklının ucundan bile geçmemek” deyiminin anlamı nedir?',['Hiç düşünmemek, akla hayale gelmemek','Çok düşünmek','Unutmak','Karar vermek']),
 M('deyim','“Dünyaya gelmek” deyiminin anlamı nedir?',['Doğmak','Gezmek','Ünlü olmak','Dünyayı dolaşmak']),
 M('deyim','“Dost kara günde belli olur.” atasözü ne anlatır?',['Gerçek dost zor zamanda yanımızda olandır.','Dostlar geceleri buluşur.','Kara günler hiç geçmez.','Herkes dosttur.']),
 M('deyim','“Sabır taşı çatlamak” deyimi ne anlama gelir?',['Sabrın tükenmesi','Taşın kırılması','Çok sabırlı olmak','Sevinmek']),
 T('egik','Şiir dizeleri yan yana yazılırken eğik çizgi kullanılır: Güneş doğar / Kuşlar uçar.',true),
 M('virgul','Hangi cümlede virgül ret bildiren kelimeden sonra kullanılmıştır?',['Hayır, pes etmeyeceğim.','Yüzme, resim ve ebruyla uğraştı.','Sümeyye çok çalıştı, kazandı.','Ah, ne güzel!']),
 A('ikinokta','Sümeyye Boyacı\'nın hayatından çıkardığın bir dersi yaz. Cümlende bir deyim ya da atasözü kullan ve iki noktayı doğru kullan (örneğin “Öğrendiğim ders şu: …”).',[
   [4,'Azim, sabır ya da emekle ilgili bir ders yazmak',['azim','sabir','pes etme','calis','emek','vazgec','engel','basari','umut']],
   [3,'İki noktayı doğru kullanmak',['~(şu|su|şunlar|sunlar|şudur|sudur|ders)\\s*:']],
   [3,'Bir deyim ya da atasözü kullanmak',['damlaya damlaya','sabrin sonu','pes etmek','dunyaya gel','aklinin ucundan','gonul ver','dost kara','el ele','bel bagla','emek ver','goze al','yuzunu gulduren','basini dik']]],
  'Öğrendiğim ders şu: Azimle çalışan kişi engelleri aşar. “Sabrın sonu selamettir.” atasözü de bunu anlatır.')
]},
{id:'t6m2',ad:'Dedemin Kırmızı Mızıkası',s:'2. kitap, s. 122–131',konular:['deyim','sozvar','metin','yapcek','benzesme'],sorular:[
 M('deyim','“Kulak vermek” deyiminin anlamı nedir?',['Dikkatle dinlemek','Kulağını göstermek','Duymazdan gelmek','Fısıldamak']),
 M('sozvar','“Hikmet” kelimesinin anlamı hangisidir?',['Öğüt verici, bilgece söz','Eğlence','Şarkı','Masal']),
 M('sozvar','“Mızıka” nedir?',['Küçük bir ağız çalgısı','Bir davul türü','Bir dans','Bir şarkı türü']),
 M('metin','Hikâyede olayların düğümlendiği, merakın en yüksek olduğu bölüme ne denir?',['Düğüm','Serim','Çözüm','Giriş']),
 M('metin','Hikâyenin kişi, yer ve zaman unsurları hangi bölümde tanıtılır?',['Serim','Düğüm','Çözüm','Başlık']),
 M('deyim','“Gönül vermek” deyiminin anlamı nedir?',['Çok sevmek, bağlanmak','Kızmak','Unutmak','Hediye vermek']),
 M('yapcek','“Sanatçı” kelimesindeki “-çı” eki için hangisi doğrudur?',['Yapım ekidir, meslek bildiren yeni bir kelime türetmiştir.','Çekim ekidir.','Çokluk ekidir.','Soru ekidir.']),
 M('benzesme','“sanat + cı” birleşince hangisi oluşur?',['sanatçı','sanatcı','sanadçı','sanadcı']),
 T('metin','Çözüm bölümünde olaylar sonuca bağlanır.',true),
 A('deyim','Dedenin mızıkası onun için neden değerlidir? Kendi ailende değer verilen bir eşyayı da anlat. Cümlelerinde bir deyim kullan.',[
   [4,'Dedenin mızıkaya değer verme sebebini yazmak',['hatira','ani','sevgi','baris manco','torun','cocuk','gecmis','muzik','mutlu']],
   [3,'Kendi ailesinden değerli bir eşyayı anlatmak',['benim','bizim','evimizde','ailemde','annem','babam','dedem','ninem','anneannem','babaannem']],
   [3,'Bir deyim kullanmak',['gonul ver','kulak ver','goz bebegi','goz gibi','gozu gibi','bas taci','dile getir','iz birak','canindan cok']]],
  'Mızıka, dedenin gençlik anılarını ve torunlarına duyduğu sevgiyi taşıdığı için onun için çok değerlidir. Bizim evde de babaannemin el işi örtüsü var; onu göz bebeğimiz gibi koruyoruz.')
]},
{id:'t6m3',ad:'Tarihimizin Gizli Kahramanları: Jale İnan (Dinleme/İzleme)',s:'2. kitap, s. 132–139',konular:['baglac','kesme','metin','sozvar'],sorular:[
 M('baglac','Olayların zaman sırasını gösteren sözcükler hangi seçenekte verilmiştir?',['önce, sonra, ardından, sonunda','ama, fakat, ancak','çünkü, zira','eğer, şayet']),
 M('baglac','“___ arkeoloji okudu, ___ kazılara katıldı.” boşluklara sırasıyla hangileri gelmelidir?',['Önce / ardından','Çünkü / ama','Eğer / fakat','Hâlbuki / zira']),
 M('kesme','Hangisinin yazımı doğrudur?',['Perge\'de kazı yaptı.','Perge de kazı yaptı.','perge\'de kazı yaptı.','Pergede kazı yaptı.']),
 M('kesme','Hangisinde özel ada gelen ek doğru yazılmıştır?',['Jale İnan\'ın','Jale İnanın','Jale inan\'ın','jale İnan\'ın']),
 M('sozvar','“Arkeolog” kimdir?',['Kazılarla geçmiş uygarlıkları inceleyen bilim insanı','Gök cisimlerini inceleyen kişi','Hastaları tedavi eden kişi','Harita çizen kişi']),
 M('sozvar','“Azim” kelimesinin eş anlamlısı hangisidir?',['kararlılık','tembellik','korku','şans']),
 M('metin','Bir metinde konunun tanıtıldığı ilk bölüme ne denir?',['Giriş','Gelişme','Sonuç','Özet']),
 T('metin','“Jale İnan\'ın çalışmaları kime miras kalmıştır?” sorusunun cevabı metnin sonuç bölümündedir.',true),
 A('baglac','Jale İnan\'ın hayatını “önce, sonra, ardından, sonunda” sözcüklerinden en az üçünü kullanarak kısaca anlat.',[
   [6,'Sıra bildiren sözcüklerden en az üçünü kullanmak',['once','sonra','ardindan','sonunda'],3],
   [4,'Jale İnan\'ın hayatına ait doğru bilgiler yazmak',['arkeolo','kazi','muze','side','perge','herkul','egitim','yurt disi']]],
  'Jale İnan önce çocukken tarihe merak duydu. Ardından yurt dışında arkeoloji eğitimi aldı. Sonra Side ve Perge kazılarını yönetti. Sonunda çalışmalarıyla müzelerimize ve genç arkeologlara büyük bir miras bıraktı.')
]},
{id:'t6m4',ad:'Türk Denizcileri: Piri Reis',s:'2. kitap, s. 140–150',konular:['baglac','kesme','ki','inceltme','sozvar'],sorular:[
 M('baglac','Hangisi olumsuzluk bildiren bir ifadedir?',['ne yazık ki','benzer şekilde','sanki','daha']),
 M('baglac','Hangisi benzerlik bildirir?',['sanki','maalesef','asla','hayır']),
 M('baglac','“Kâtip Çelebi\'nin kütüphanesi, padişahınkinden sonra İstanbul\'daki en geniş kütüphaneydi.” cümlesinde hangi anlatım vardır?',['Karşılaştırma','Şart','Amaç','Olumsuzluk']),
 M('kesme','Hangisinde yazım doğrudur?',['Piri Reis\'in haritası','Piri Reisin haritası','Piri reis\'in haritası','piri Reis\'in haritası']),
 M('ki','“padişahınkinden” kelimesindeki “-ki” için hangisi doğrudur?',['Ektir, bitişik yazılır.','Bağlaçtır, ayrı yazılmalıdır.','Soru ekidir.','Yazımı yanlıştır.']),
 M('sozvar','“Kitab-ı Bahriye” ne tür bir eserdir?',['Denizcilik kitabı','Şiir kitabı','Yemek kitabı','Masal kitabı']),
 M('sozvar','“Reis” kelimesi bu metinde hangi anlamda kullanılmıştır?',['Gemi kaptanı, deniz komutanı','Köy muhtarı','Öğretmen','Tüccar']),
 M('inceltme','Hangisinin yazımı doğrudur?',['Kâtip Çelebi','Katip çelebi','Kâtip çelebi','katip Çelebi']),
 T('baglac','“Maalesef bugün denize açılamayız.” cümlesinde olumsuzluk bildiren bir söz kullanılmıştır.',true),
 A('baglac','Piri Reis\'in başarısını anlatan iki cümle yaz: Birinde benzerlik (sanki, gibi), diğerinde olumsuzluk (ne yazık ki, maalesef, asla) bildiren bir ifade kullan.',[
   [4,'Benzerlik bildiren bir ifade kullanmak',['sanki','=gibi','benzer sekilde']],
   [4,'Olumsuzluk bildiren bir ifade kullanmak',['ne yazik ki','maalesef','asla','=hayir','degil']],
   [2,'Piri Reis\'in başarısına ait bir bilgi yazmak',['harita','kitab','bahriye','deniz','gemi','denizci']]],
  'Piri Reis, dünyayı sanki kuşbakışı görmüş gibi ayrıntılı bir harita çizdi. Ne yazık ki bu haritanın yalnızca bir bölümü günümüze ulaşabilmiştir.')
]}]}
];
/* ===== EK İÇERİK: Kitaptaki etkinliklere paralel yeni konular ve sorular ===== */
Object.assign(KONULAR, {
 anafikir:{a:"Konu, ana fikir ve başlık",g:"Okuma",kz:"Metnin konusunu ve ana fikrini/ana duygusunu belirler; metinle başlık arasındaki ilişkiyi değerlendirir.",on:"Konu için “Metin neyi anlatıyor?”, ana fikir için “Yazar bize ne söylemek istiyor?” diye sor. Ana fikir çoğu zaman metnin sonunda gizlidir."},
 unsur:{a:"Kişi, yer, zaman ve olay",g:"Okuma",kz:"Metindeki hikâye unsurlarını (kişi, yer, zaman, olay) belirler.",on:"Okuduğun her hikâye için dört kutu çiz: Kimler? Nerede? Ne zaman? Ne oldu? Kutuları metinden bulduğun bilgilerle doldur."},
 ozet:{a:"Olay sırası, önemli bilgi ve özet",g:"Okuma",kz:"Olayları oluş sırasına koyar; önemli ve önemsiz bilgileri ayırt eder; metni özetler.",on:"Olayları 1, 2, 3 diye numarala. Sonra “Bu olay olmasaydı hikâye değişir miydi?” diye sor; değişiyorsa olay önemlidir, özete onu yaz."},
 karakter:{a:"Karakter özellikleri ve duygular",g:"Okuma",kz:"Metindeki kişilerin özelliklerini ve duygularını davranışlarından çıkarır.",on:"Kişinin ne yaptığına bak: Yardım ediyorsa yardımsever, vazgeçmiyorsa azimli... Her özellik için metinden bir kanıt cümlesi bul."},
 cikarim:{a:"Çıkarım ve sebep bulma",g:"Okuma",kz:"Metinde açıkça söylenmeyenleri ipuçlarından çıkarır; olayların sebeplerini açıklar.",on:"“Neden böyle oldu?” sorusunu sor ve cevabı metindeki ipuçlarına dayandır. Tahminini metinden bir cümleyle destekle."},
 bakis:{a:"Anlatıcı ve bakış açısı",g:"Okuma",kz:"Metnin anlatıcısını belirler; olayları farklı bir bakış açısından yeniden anlatır.",on:"“Ben” diye anlatılıyorsa anlatıcı olayın içindedir (1. kişi). “O” diye anlatılıyorsa anlatıcı dışarıdan anlatır (3. kişi). Bir olayı başka bir kişinin ağzından yeniden yazmayı dene."},
 tur:{a:"Metin türleri",g:"Okuma",kz:"Metin türlerini (şiir, hikâye, masal, fabl, gezi yazısı, biyografi, mektup, günlük, haber, bilgilendirici metin) ayırt eder.",on:"Türü bulmak için sor: Dizeler var mı (şiir)? Olağanüstü olay var mı (masal)? Hayvanlar ders mi veriyor (fabl)? Bir kişinin hayatı mı anlatılıyor (biyografi)? Gezilen yer mi tanıtılıyor (gezi yazısı)?"},
 gorsel:{a:"Görsel ve çoklu ortam okuma",g:"Okuma",kz:"Görsel, grafik, tablo ve çoklu ortam ögelerinin metne katkısını yorumlar.",on:"Bir görsele bakarken sor: Ne görüyorum? Metindeki hangi cümleyi destekliyor? Görsel olmasa metni anlamak zorlaşır mıydı?"},
 dgy:{a:"Düşünceyi geliştirme yolları",g:"Okuma",kz:"Tanımlama, örnekleme, karşılaştırma, benzetme, sayısal verilerden yararlanma ve tanık göstermeyi belirler.",on:"İpuçları: “... demektir / denir” tanımlama; “örneğin” örnekleme; “daha, -e göre” karşılaştırma; “gibi” benzetme; sayı, yüzde tarih sayısal veri; ünlü birinin sözü tanık gösterme."},
 oznel:{a:"Öznel ve nesnel anlatım",g:"Okuma",kz:"Kanıtlanabilir (nesnel) ve kişisel görüş bildiren (öznel) yargıları ayırt eder.",on:"Cümle herkes için doğru ve kanıtlanabilir mi? Nesneldir. “Bence, güzel, harika, en iyi” gibi kişiden kişiye değişen bir görüş mü? Özneldir."},
 anlam:{a:"Anlam ilişkileri (sebep, amaç, şart, karşılaştırma)",g:"Anlatım",kz:"Cümlelerde sebep-sonuç, amaç-sonuç, şart, karşılaştırma ve zıtlık ilişkilerini belirler ve kullanır.",on:"Sebep: çünkü, -den dolayı, bu yüzden. Amaç: için, üzere, amacıyla. Şart: -sa/-se, eğer. Karşılaştırma: daha, -e göre, en. Zıtlık: ama, fakat, hâlbuki."},
 kelimeanlam:{a:"Gerçek, mecaz ve terim anlam; eş ve zıt anlam",g:"Söz varlığı",kz:"Kelimelerin gerçek, mecaz ve terim anlamlarını; eş ve zıt anlamlılarını ayırt eder.",on:"Gerçek anlam kelimenin ilk anlamıdır (soğuk su). Mecaz anlam başka bir anlamda kullanılmasıdır (soğuk insan). Terim bir bilim ya da sanat dalına aittir (yörünge, dörtlük)."},
 yansima:{a:"Yansıma kelimeler ve ikilemeler",g:"Söz varlığı",kz:"Yansıma kelimeleri ve ikilemeleri tanır, anlatımı güçlendirmek için kullanır.",on:"Yansıma kelimeler doğadaki sesleri taklit eder (şırıl şırıl, vız vız). İkileme aynı ya da yakın anlamlı kelimelerin tekrarıdır (koşa koşa, eğri büğrü)."}
});
KONULAR.metin.a = "Metnin yapısı (serim-düğüm-çözüm, giriş-gelişme-sonuç)";
KONULAR.metin.kz = "Metnin bölümlerini (serim, düğüm, çözüm ya da giriş, gelişme, sonuç) belirler.";

var EK = {};

/* ===================== 1. TEMA ===================== */
EK.t1m1 = {konular:["anafikir","unsur","karakter","cikarim","gorsel"], sorular:[
 M("anafikir","“Bir Kelime Seyyahı” metninin konusu hangisidir?",["Mahmut’un kelimelere olan merakı","Mahmut’un ok atma yarışması","Karahanlı sarayının yapılışı","Bir tüccarın kervan yolculuğu"]),
 M("unsur","“Bir Kelime Seyyahı” metninin başlıca kişileri kimlerdir?",["Mahmut ve dedesi","Mahmut ve öğretmeni","Mahmut ve kardeşi","Dede ve hükümdar"]),
 M("cikarim","Oyuna “tepük” adının verilmesinin sebebi nedir?",["Topa ayakla teperek oynanması","Topun çok hafif olması","Oyunun tepede oynanması","Oyunun elle oynanması"]),
 M("cikarim","Mahmut, öğrendiği bir bilgiden sonra neden telaşla odasına koşmuştur?",["Öğrendiğini unutmadan yazmak için","Oyuna geç kalmamak için","Dedesinden saklanmak için","Topunu bulmak için"]),
 T("unsur","Metne göre tepük oyunu elle oynanırdı.",false,"Tepük ayakla, topa teperek oynanırdı."),
 T("unsur","Mahmut ile dedesi bilmedikleri soruların cevaplarını dedesinin kütüphanesinde arardı.",true),
 T("unsur","Metinde Mahmut, Selçuklu Devleti’nin geleceği olarak anlatılır.",false,"Mahmut, Karahanlı Devleti’nin geleceği olarak anlatılır."),
 M("karakter","Mahmut’un metinde öne çıkan özelliği hangisidir?",["Meraklı ve araştırmacı olması","Tembel olması","Kavgacı olması","Hiç soru sormaması"]),
 M("karakter","Mahmut’un ok ve kargı kullanmayı sevmesi onun hakkında neyi gösterir?",["Kelimelerle uğraşırken hareketli oyunları da sevdiğini","Kitaplardan hoşlanmadığını","Dedesini dinlemediğini","Hiç arkadaşı olmadığını"]),
 M("gorsel","Eski Türk boylarının kendilerini tanıtmak için kullandıkları işarete ne denir?",["Damga (tamga)","Madalya","Mühür","Rozet"],"Metinde Kayı, Bayındır, Peçenek gibi boyların damgaları eşleştirilir."),
 M("cikarim","“Mantı” kelimesinin birçok Türk lehçesinde aynı ya da benzer söylenmesi neyi gösterir?",["Türk lehçelerinin ortak kelimeleri olduğunu","Mantının yalnızca Türkiye’de yapıldığını","Lehçelerin birbirine hiç benzemediğini","Kelimenin yeni uydurulduğunu"]),
 M("anafikir","Bulmacadan çıkan “Sözlük özgürlüktür.” sözüyle anlatılmak istenen nedir?",["Çok kelime bilen kişi kendini rahatça ifade eder.","Sözlükler çok pahalıdır.","Sözlük okumak zaman kaybıdır.","Sözlükler yalnızca yetişkinler içindir."]),
 M("virgul","Hangi cümlede virgül eş görevli kelimeleri ayırmıştır?",["Sepete elma, armut ve ayva koydum.","Evet, geliyorum.","O, çok çalışkandır.","Ali, bana bakar mısın?"]),
 M("virgul","“Bu, benim hazine sandığım.” cümlesinde virgül neden kullanılmıştır?",["“Bu” özne olan bir zamir olduğu için","Hitap bildirdiği için","Sıralı cümleleri ayırdığı için","Alıntıdan sonra geldiği için"],"Virgül, “bu”nun “bu sandık” gibi sıfat sanılmasını önler."),
 Y("virgul","Virgülü doğru yere koyarak yazınız: “Evet kelimeleri çok seviyorum.”",["Evet, kelimeleri çok seviyorum."]),
 Y("virgul","“O” özne olacak biçimde virgülü koyarak yazınız: “O kelimelerin peşinde koşan bir çocuktu.”",["O, kelimelerin peşinde koşan bir çocuktu."]),
 M("sozvar","“Bakakalmak” kelimesinin anlamı nedir?",["Şaşırıp bir süre kımıldamadan bakmak","Bir şeye hiç bakmamak","Hızla bakıp geçmek","Arkasına dönüp bakmak"]),
 M("sozvar","“Hükümdar” kelimesinin anlamı hangisidir?",["Bir devleti yöneten kişi","Okulda ders veren kişi","Kervanla yolculuk eden tüccar","Saray bahçıvanı"]),
 M("sozvar","“Torun” kimdir?",["Bir kimsenin çocuğunun çocuğu","Bir kimsenin kardeşi","Bir kimsenin amcası","Bir kimsenin komşusu"]),
 M("kelimeanlam","“Mükemmel” kelimesinin zıt anlamlısı hangisidir?",["kusurlu","kusursuz","eksiksiz","harika"]),
 M("deyim","“Göz göze geldiler.” cümlesindeki deyimin anlamı hangisidir?",["Bakışları karşılaştı.","Birbirine küstüler.","Gözlerini kapattılar.","Birbirini görmezden geldiler."]),
 A("anafikir","Kâşgarlı Mahmut’un kelimelere olan merakı bugün bize ne kazandırmıştır? Düşünceni gerekçesiyle yaz.",[
   [4,"Onun kelimeleri toplayıp bir sözlük/eser hazırladığını söylemek",["sozluk","divan","lugat","eser","kitap","topla"]],
   [3,"Türkçenin kelimelerinin korunduğunu, bugüne ulaştığını belirtmek",["koru","ulas","yasat","unutul","ogren","bugun"]],
   [3,"Düşünceni bir gerekçeyle desteklemek",["cunku","sayesinde","bu sayede","bu yuzden","bu nedenle","icin"]]],
  "Kâşgarlı Mahmut kelimeleri merak ettiği için Türk boylarını gezip kelimeleri topladı ve Dîvânu Lugâti’t-Türk’ü yazdı. Bu sayede pek çok eski Türkçe kelime unutulmadı ve bugüne kadar korundu.")
]};

EK.t1m2 = {konular:["anafikir","kelimeanlam","yansima","unsur","tur"], sorular:[
 M("anafikir","“Türkçenin Beyliği” metninin ana fikri hangisidir?",["Ortak dil, birlik ve beraberliği güçlendirir.","Yabancı dil öğrenmek gereksizdir.","Eskiden insanlar hiç kitap okumazdı.","Saraylar çok büyük yapılardır."]),
 M("anafikir","Metinde insanları birbirine bağlayan iki güç olarak hangileri anlatılır?",["Dil ve gönül","Para ve güç","Savaş ve barış","Saray ve ordu"]),
 M("sozvar","“Töre” kelimesinin anlamı nedir?",["Toplumda eskiden beri uygulanan gelenek ve kurallar","Esnafların toplandığı yer","Hükümdarın sarayı","Ayakkabı yapan kişi"]),
 M("sozvar","“Lonca” ne demektir?",["Esnaf ve zanaatkârların birliği","Dervişlerin toplandığı yer","Bir tür ayakkabı","Saray bahçesi"]),
 M("sozvar","“Dergâh” kelimesinin anlamı hangisidir?",["Dervişlerin toplandığı yer","Hükümdarın sarayı","Liman","Pazar yeri"]),
 M("sozvar","“Çedikçi” kimdir?",["Çedik denen ayakkabıyı yapan ya da satan kişi","Kumaş dokuyan kişi","Demir döven kişi","Kilim satan kişi"]),
 M("kelimeanlam","“Dil” kelimesinin eş anlamlısı hangisidir?",["lisan","yurt","gönül","töre"]),
 M("kelimeanlam","“Gönül” kelimesinin eş anlamlısı hangisidir?",["yürek","akıl","lisan","vatan"]),
 M("kelimeanlam","“Yurt” kelimesinin eş anlamlısı hangisidir?",["vatan","lisan","yürek","töre"]),
 M("deyim","“Gönül vermek” deyiminin anlamı nedir?",["Birini ya da bir şeyi çok sevmek","Birine kırılmak","Sözünü tutmamak","Çok yorulmak"]),
 M("deyim","“Lafla peynir gemisi yürümez.” sözü neyi anlatır?",["Bir iş yalnızca konuşarak yapılmaz, emek ister.","Peynir gemiyle taşınmaz.","Çok konuşan insan sevilir.","Gemiler rüzgârla yürür."]),
 M("unsur","“Lafla Peynir Gemisi Yürür mü?” hikâyesinin geçtiği yer neresidir?",["İstanbul limanı ve deniz yolu","Bir köy meydanı","Bir okul bahçesi","Sarayın mutfağı"]),
 M("yansima","Arının çıkardığı sesi anlatan yansıma kelime hangisidir?",["vız vız","şırıl şırıl","fokur fokur","hapşu"]),
 M("yansima","“Dere ___ akıyordu.” cümlesinde boşluğa hangi yansıma kelime gelmelidir?",["şırıl şırıl","vız vız","pat","hav hav"]),
 M("yansima","Hangisinde yansıma bir kelime yoktur?",["Yağmur bardaktan boşanırcasına yağdı.","Çaydanlık fokur fokur kaynıyordu.","Kapı gıcırdadı.","Arılar vızıldıyordu."],"“Bardaktan boşanırcasına” bir deyimdir, ses taklidi değildir."),
 M("yansima","Hangisi bir ikilemedir?",["koşa koşa","hazine sandığı","Türk dili","dil bağı"]),
 M("tur","Karagöz, Tonyukuk Yazıtı gibi bir konuyu tanıtıp bilgi veren metinlere ne ad verilir?",["Bilgilendirici (açıklayıcı) metin","Masal","Şiir","Fabl"]),
 M("anafikir","Tonyukuk Yazıtı’nda öne çıkan ileti hangisidir?",["Birlikten kuvvet doğar.","Sabreden derviş muradına ermiş.","Damlaya damlaya göl olur.","Ağaç yaşken eğilir."]),
 T("tur","Atasözleri ve Deyimler Sözlüğü, kalıp sözlerin anlamlarını öğrenmek için kullanılır.",true),
 T("dede","“Kitap da hediye etmiş.” cümlesindeki “da” bağlaçtır, bu yüzden ayrı yazılmıştır.",true),
 M("virgul","Hangisinde virgül alıntı cümlesinden sonra kullanılmıştır?",["Türkçe dersini severim, demiş.","Kalem, defter aldım.","Evet, geliyorum.","O, gelmedi."]),
 A("kelimeanlam","“Dil, gönül ve yurt” kelimelerinden birini seç. Bu kelimenin eş anlamlısını yaz ve kelimeyi kullanarak anlamlı bir cümle kur.",[
   [4,"Doğru eş anlamlıyı yazmak (lisan, yürek, vatan)",["lisan","yurek","vatan"]],
   [3,"Seçtiğin kelimeyi bir cümlede kullanmak",["dil","gonul","yurt"]],
   [3,"Cümlenin anlamlı ve en az birkaç kelimeden oluşması",["~[a-zçğıöşü]{3,}\\s+[a-zçğıöşü]{3,}\\s+[a-zçğıöşü]{3,}"]]],
  "Yurt kelimesinin eş anlamlısı vatandır. Örnek cümle: Yurdumuzu sevmek, onu temiz tutmakla başlar.")
]};

EK.t1m3 = {konular:["siir","tur","kelimeanlam","anafikir"], sorular:[
 M("siir","“Türküz, Türkçe Konuşuruz” şiirinde her dörtlüğün sonunda tekrar eden dizeye ne ad verilir?",["Nakarat","Başlık","Uyak","Paragraf"]),
 M("siir","Bir şiirdeki her bir satıra ne ad verilir?",["Dize (mısra)","Paragraf","Bölüm","Cümle"]),
 M("siir","Dört dizeden oluşan şiir bölümüne ne denir?",["Dörtlük","Beyit","Paragraf","Nakarat"]),
 M("siir","8 dörtlükten oluşan bir şiirde kaç dize vardır?",["32","24","16","40"]),
 M("anafikir","“Türküz, Türkçe Konuşuruz” şiirinin konusu nedir?",["Türkçe ve Türkçe sevgisi","Deniz ve gemiler","Bir köyün hikâyesi","Mevsimler"]),
 M("anafikir","Şiirde geçen “Atasözleri dilimizin süsüdür.” düşüncesinin anlamı nedir?",["Atasözleri dilimizi zenginleştirir ve güzelleştirir.","Atasözleri gereksizdir.","Atasözleri yalnızca yazıda kullanılır.","Atasözleri yabancı dillerden gelmiştir."]),
 M("tur","Şiiri düzyazıdan ayıran özellik hangisidir?",["Dizelerden oluşması ve ahenk (ritim, uyak) taşıması","Paragraflardan oluşması","Mutlaka bir haber vermesi","Kahramanlarının hayvan olması"]),
 M("yabanci","Sosyal medyada kullanılan “like” kelimesinin Türkçe karşılığı hangisidir?",["beğeni","paylaşım","takipçi","yorum"]),
 M("yabanci","Yapay ya da yabancı kelimelerin dilimize zararı hangisidir?",["Türkçe karşılıkları unutulur, doğru kullanım bozulur.","Dilimiz zenginleşir.","Konuşmalar daha anlaşılır olur.","Türkçe kelimeler artar."]),
 M("sozvar","“Aheste” kelimesinin anlamı nedir?",["Yavaş, ağır ağır","Hızlı","Gürültülü","Sevinçli"]),
 M("sozvar","“Yaren” kelimesinin anlamı nedir?",["Yakın arkadaş, dost","Komşu","Öğretmen","Düşman"]),
 M("sozvar","“Nasihat” kelimesinin eş anlamlısı hangisidir?",["öğüt","bereket","evvel","yaren"]),
 M("sozvar","“Evvel” kelimesinin anlamı hangisidir?",["Önce, eskiden","Sonra","Şimdi","Hiçbir zaman"]),
 M("deyim","Hangisi “umutsuz bir işe girişmek” anlamına gelen deyimdir?",["göle maya çalmak","kalp kırmak","ne var ne yok","bata çıka"]),
 M("deyim","“İğneyle kuyu kazmak” deyiminin anlamı nedir?",["Zor bir işi sabırla, az az yaparak başarmak","Çabuk sinirlenmek","Bir işi yarım bırakmak","Boş konuşmak"]),
 M("deyim","“Kalp kırmak” ile “pot kırmak” arasındaki fark hangisidir?",["Biri birini üzmek, diğeri yerinde olmayan bir söz söylemektir.","İkisi de aynı anlamdadır.","İkisi de sevindirmek anlamındadır.","İkisi de yemek yapmak anlamındadır."]),
 M("mi","Hangisinde soru ekinin yazımı doğrudur?",["Gelir misin?","Gelirmisin?","Gelir mi sin?","Gelirmi sin?"]),
 Y("mi","Soru ekini doğru yazarak düzeltiniz: “Türkçeyi seviyormusun?”",["Türkçeyi seviyor musun?"]),
 T("siir","Şiirde aynı dizenin tekrar edilmesi, söylenmek istenenin akılda kalmasını sağlar.",true),
 T("anafikir","Âşık Veysel, Sivas ile özdeşleşmiş bir halk ozanıdır.",true),
 A("yabanci","Günlük hayatta kullandığımız yabancı bir kelimeyi yaz, Türkçe karşılığını söyle ve neden Türkçesini kullanmamız gerektiğini açıkla.",[
   [3,"Yabancı bir kelime ve Türkçe karşılığını yazmak",["begeni","indirim","paylas","cevrim","sohbet","alisveris","tamam","merhaba","ileti","eposta","hosca kal","toplanti"]],
   [4,"Türkçesini kullanma gerekçesini açıklamak",["cunku","korumak","koru","zengin","unut","bozul","dilimiz"]],
   [3,"Düşünceni en az iki tam cümleyle yazmak",["~[.!?].+[.!?]"]]],
  "“Like” yerine “beğeni” demeliyiz. Çünkü Türkçe karşılığı varken yabancı kelime kullanırsak dilimizin kelimeleri unutulur ve Türkçe zarar görür.")
]};

EK.t1m4 = {konular:["bakis","metin","sozvar","anafikir"], sorular:[
 M("sozvar","“Karsanbaç” nedir?",["Kar ya da buzla pekmez kullanılarak yapılan tatlı","Tahtadan yapılmış kaşık","Bir halk oyunu","Bakırdan yapılmış kazan"]),
 M("sozvar","“Prodüktör” kelimesinin Türkçe karşılığı hangisidir?",["yapımcı","yönetmen","sunucu","oyuncu"]),
 M("sozvar","“Derlemeci” kimdir?",["Çeşitli kaynaklardan bilgi ya da ürün toplayan kişi","Kaşık yontan usta","Halk oyunları oynayan kişi","Radyo sunucusu"]),
 M("sozvar","“Hasır” nedir?",["Saz, kamış gibi bitkilerden örülen ürün","Kalayla kaplanmış kap","Meyve suyundan yapılan yiyecek","Halk oyunu müziği"]),
 M("sozvar","“Oyun havası” ne demektir?",["Halk oyunları için çalınan hareketli ezgi","Çocukların oyun oynadığı bahçe","Güzel ve güneşli hava","Bir tür masal"]),
 M("deyim","“Mart kapıdan baktırır, kazma kürek yaktırır.” atasözü neyi anlatır?",["Mart ayında havanın birden soğuyabileceğini","Martta tarla sürülmesi gerektiğini","Kazma ve küreğin değerli olduğunu","Kapıların hep açık tutulması gerektiğini"]),
 M("deyim","Yeni bebeği olan komşumuza hangi kalıp sözü söyleriz?",["Gözünüz aydın!","Kolay gelsin!","Yolun açık olsun!","Eline sağlık!"]),
 M("deyim","Yolculuğa çıkan birine hangi kalıp sözü söyleriz?",["Yolun açık olsun!","Eline sağlık!","Gözünüz aydın!","Hayırlı işler!"]),
 M("deyim","Yemek yapan birine teşekkür ederken hangi kalıp sözü kullanırız?",["Eline sağlık!","Gözün aydın!","Yolun açık olsun!","Geçmiş olsun!"]),
 M("bakis","Nasreddin Hoca’nın “Kazan Doğurdu” fıkrasını kazanın ağzından anlatırsak hangi anlatıcıyı kullanırız?",["Birinci kişi anlatıcı (ben)","Üçüncü kişi anlatıcı (o)","Hiç anlatıcı kullanmayız","İkinci kişi anlatıcı (sen)"]),
 M("bakis","Hangi cümle birinci kişi ağzından anlatılmıştır?",["Hoca beni komşusundan ödünç aldığında çok sevindim.","Hoca kazanı komşusundan ödünç aldı.","Komşu, Hoca’ya kızdı.","Kazan bir gün kayboldu."]),
 M("yabanci","“Yarışma start verdi.” cümlesinde yabancı kelime yerine hangisi kullanılmalıdır?",["Yarışma başladı.","Yarışma bitti.","Yarışma ertelendi.","Yarışma iptal edildi."]),
 M("ki","“Beldemizdeki kaşık ustası” sözündeki “-ki” hangi görevdedir?",["İsmi niteleyen ektir, bitişik yazılır.","Bağlaçtır, ayrı yazılır.","Soru ekidir.","Kalıplaşmış bir kelimedir."]),
 M("ki","Hangisinde “ki” iki cümleyi bağlamıştır?",["Öyle çalıştı ki herkes şaşırdı.","Bizimkiler geldi.","Sanki uçuyordu.","Masadaki kaşık kayboldu."]),
 M("ki","Hangisi kalıplaşmış, bitişik yazılan bir kelimedir?",["belki","geldi ki","dedi ki","biliyorum ki"]),
 M("metin","Açıklayıcı bir metnin sonunda genellikle ne yer alır?",["Ana fikir ya da varılan sonuç","Kişilerin tanıtılması","İlk olay","Başlık"]),
 M("anafikir","“Kaşık” izleme metninin amacı hangisidir?",["Kaşık kelimesini ve kültürümüzdeki yerini tanıtmak","Bir masal anlatmak","Bir yarışmanın sonucunu duyurmak","Bir şiiri tanıtmak"]),
 T("bakis","Bir fıkrayı başka bir varlığın ağzından anlatmak, olaya farklı bir bakış açısı kazandırır.",true),
 T("ki","“Mademki” kelimesindeki “ki” ayrı yazılmalıdır.",false,"“mademki, belki, sanki, çünkü” kalıplaşmıştır, bitişik yazılır."),
 Y("ki","Yazım yanlışını düzelterek yazınız: “Okuldaki kitaplar o kadar güzelki hepsini okudum.”",["Okuldaki kitaplar o kadar güzel ki hepsini okudum."]),
 A("bakis","Nasreddin Hoca’nın kazanını ödünç verdiği komşusunun ağzından iki üç cümleyle olayı anlat. Birinci kişi anlatıcı kullan.",[
   [5,"Birinci kişi (ben) ağzından anlatmak",["~\\b(ben|bana|benim|beni)\\b","~(dim|dım|dum|düm|tim|tım|tum|tüm)\\b"]],
   [3,"Kazan ve Hoca ile ilgili olayı anlatmak",["kazan","hoca","odunc","dogur","tencere"]],
   [2,"Duygularını belirtmek",["sevin","sasir","kiz","uzul","gul","merak"]]],
  "Bir gün Hoca kazanımı ödünç aldı. Geri getirdiğinde içinde küçük bir tencere vardı. Kazanın doğurduğunu söyleyince çok şaşırdım ama sevinerek tencereyi aldım.")
]};

/* ===================== 2. TEMA ===================== */
EK.t2m1 = {konular:["unsur","karakter","ozet","anafikir","tur"], sorular:[
 M("unsur","“Cepheye Koşan At” metninde Gülcemâl kimdir?",["Cepheye gönderilen bir at","Ahmet’in kız kardeşi","Köyün öğretmeni","Bir asker"]),
 M("unsur","Metindeki olaylar nerede geçmektedir?",["Kırıkkale’nin Bedesten Köyü’nde","İstanbul’da bir okulda","Çanakkale’de bir gemide","Ankara’da bir sarayda"]),
 M("unsur","Metindeki olayların zamanı hangisidir?",["Millî Mücadele yılları (1921)","Günümüz","Osmanlı’nın kuruluşu","Malazgirt Savaşı"]),
 M("unsur","Ahmet’in babası neden metinde yer almaz?",["Cephede (Kafkas Cephesi’nde) savaştığı için","Başka bir şehirde çalıştığı için","Ahmet’e küs olduğu için","Uzun bir yolculukta olduğu için"]),
 M("anafikir","Tekâlif-i Milliye nedir?",["Millî Mücadele’de halktan orduya yardım toplanması","Bir at yarışı","Bir köy düğünü","Bir okul töreni"]),
 M("anafikir","Metnin ana fikri hangisidir?",["Vatan için en değerli varlıklarımızdan bile fedakârlık yapılabilir.","Atlar çok hızlı koşar.","Köy hayatı zordur.","Savaşlar kısa sürer."]),
 M("karakter","Ahmet’in Gülcemâl’i cepheye vermeye karar vermesi hangi değeri gösterir?",["Vatan sevgisi ve fedakârlık","Kıskançlık","Tembellik","Bencillik"]),
 M("karakter","Gülcemâl’den ayrılırken Ahmet’in yaşadığı duygular hangileridir?",["Hüzün ve gurur","Öfke ve kıskançlık","Korku ve utanç","Sıkıntı ve kin"]),
 M("ozet","Bir metni özetlerken hangisine yer verilmez?",["Önemsiz ayrıntılara","Ana olaylara","Kişilere","Sonuca"]),
 M("ozet","Olay örgüsünde bir olay çıkarılırsa ve sonraki olaylar gerçekleşemezse bu olay için ne söylenir?",["Önemli bir olaydır.","Önemsiz bir olaydır.","Hayalî bir olaydır.","Gereksiz bir olaydır."]),
 M("karakter","Kara Fatma’yı en iyi anlatan özellik hangisidir?",["Cesaret ve vatanseverlik","Tembellik","Çekingenlik","Savurganlık"]),
 M("tur","Ahmet’in yerine geçip askere yazacağın yazı hangi türdedir?",["Mektup","Masal","Fabl","Haber"]),
 M("tur","Mektubun başında yer alan “Sevgili Asker Ağabey,” ifadesine ne ad verilir?",["Hitap","Kapanış","Tarih","İmza"]),
 M("sanat","“Haber köye ateş gibi düştü.” cümlesinde hangi söz sanatı vardır?",["Benzetme","Kişileştirme","Konuşturma","Abartma yoktur"]),
 M("yapcek","“kitap → kitapçı” örneğinde “-çı” eki ne yapmıştır?",["Yeni bir kelime türetmiştir (yapım eki).","Kelimeye çoğul anlamı katmıştır.","Kelimeyi soru yapmıştır.","Kelimeye zaman anlamı katmıştır."]),
 M("yapcek","Hangisinde çekim eki kullanılmıştır?",["atlar","atlı","atçı","atlık"],"“-lar” çoğul ekidir, yeni kelime türetmez; çekim ekidir."),
 Y("yapcek","“Kitaplık” kelimesindeki yapım ekini yazınız.",["-lık","lık"]),
 T("unsur","Metinde Gülcemâl, Ahmet’in çok sevdiği bir attır.",true),
 T("anafikir","Millî Mücadele’de yalnızca askerler değil kadınlar, yaşlılar ve çocuklar da vatan için çalışmıştır.",true),
 A("karakter","Ahmet’in yerinde olsaydın Gülcemâl’i cepheye verir miydin? Kararını ve duygularını gerekçesiyle yaz.",[
   [3,"Bir karar belirtmek",["verirdim","vermezdim","verir","~(evet|hayır|hayir)"]],
   [4,"Kararını gerekçelendirmek",["cunku","vatan","ordu","asker","ihtiyac","fedakar","bu yuzden"]],
   [3,"Duygularını anlatmak",["uzul","huzun","gurur","sevin","agla","ozle","zor"]]],
  "Evet, verirdim. Çünkü vatanın atlara ihtiyacı vardı. Gülcemâl’den ayrılmak beni çok üzerdi ama onun askerlere yardım edeceğini düşünüp gurur duyardım.")
]};

EK.t2m2 = {konular:["siir","tur","kelimeanlam","anafikir"], sorular:[
 M("anafikir","“Vatan” şiirinin ana duygusu hangisidir?",["Vatan sevgisi ve bağlılık","Korku","Kıskançlık","Merak"]),
 M("siir","Şiirde en sık tekrar edilen kelime hangisidir?",["vatan","deniz","dağ","bayrak"]),
 M("siir","Dize sonlarındaki ses benzerliğine ne ad verilir?",["Uyak (kafiye)","Nakarat","Başlık","Dörtlük"]),
 M("tur","Hangisi düzyazının özelliğidir?",["Paragraflardan oluşur.","Dizelerden oluşur.","Mutlaka uyak bulunur.","Dörtlüklere ayrılır."]),
 M("tur","Hangisi şiirin özelliğidir?",["Dizelerden oluşur ve duygu ön plandadır.","Paragraflardan oluşur.","Kişi, yer, zaman mutlaka verilir.","Yalnızca bilgi verir."]),
 M("sozvar","“Çorak” kelimesinin anlamı nedir?",["Verimsiz, bitki yetişmeyen","Çok sulak","Yemyeşil","Kalabalık"]),
 M("sozvar","“Burç” kelimesi şiirde hangi anlamdadır?",["Kale duvarındaki yüksek çıkıntı","Gökyüzündeki yıldız","Bir tür çiçek","Dağın eteği"]),
 M("sozvar","“Süvari” kimdir?",["Atlı asker","Gemi kaptanı","Çiftçi","Çoban"]),
 M("sozvar","“Şelale” nedir?",["Yüksekten dökülen su","Durgun göl","Küçük dere","Deniz dalgası"]),
 M("sozvar","“Duru” kelimesinin anlamı hangisidir?",["Saf, temiz","Bulanık","Kirli","Karanlık"]),
 M("kelimeanlam","“Ipıssız” kelimesi nasıl bir anlam taşır?",["Çok ıssız, hiç kimsenin olmadığı","Çok kalabalık","Biraz ıssız","Gürültülü"]),
 M("kelimeanlam","“Vatan, ince bir minaredir.” dizesinde “ince” kelimesi hangi anlamdadır?",["Güzel, zarif","Kalınlığı az","Zayıf","Hasta"]),
 M("sanat","“Vatan, karanlıkta yolumuzu aydınlatan bir güneş gibidir.” cümlesinde hangi söz sanatı vardır?",["Benzetme","Kişileştirme","Abartma","Konuşturma"]),
 M("dede","Hangisinde “-da/-de” bulunma eki olarak kullanılmıştır?",["Zonguldak’ta bir maden işçisi vardır.","Ben de seni seviyorum.","Vatan da bayrak da kutsaldır.","Sen de gel."]),
 M("dede","“Sivas Yaylası’nda” kelimesindeki “-da” için hangisi doğrudur?",["Bulunma ekidir, bitişik yazılır.","Bağlaçtır, ayrı yazılmalıdır.","Soru ekidir.","Kesme işareti gereksizdir."]),
 M("kesme","Hangisinin yazımı doğrudur?",["Ceylânpınar","Ceylan pınar","ceylânpınar","Ceylân Pınar"]),
 M("yapcek","“düşünce → düşünceli” örneğinde “-li” eki ne yapmıştır?",["İsimden yeni bir isim (sıfat) türetmiştir.","Çoğul anlamı katmıştır.","Zaman bildirmiştir.","Soru anlamı katmıştır."]),
 M("yapcek","“eski → eskimek → eskici” kelimeleri için hangisi doğrudur?",["Hepsi aynı kökten türemiştir.","Hepsinin kökü farklıdır.","Hiçbiri ek almamıştır.","Hepsi çekim eki almıştır."]),
 M("anafikir","“Allah bu millete bir daha İstiklâl Marşı yazdırmasın.” sözü kime aittir?",["Mehmet Âkif Ersoy","Yunus Emre","Âşık Veysel","Nasreddin Hoca"]),
 T("siir","Şiirde coğrafi yer adlarının (Harput, Rize, Antalya) kullanılması, vatanın her köşesinin sevildiğini gösterir.",true),
 A("anafikir","“Vatanını en çok seven, görevini en iyi yapandır.” sözünü bir meslekten örnek vererek açıkla.",[
   [3,"Bir meslek örneği vermek",["ogretmen","doktor","ciftci","muhendis","asker","polis","hemsire","isci","ogrenci","itfaiye"]],
   [4,"Görevini iyi yapmanın vatana katkısını açıklamak",["gorev","iyi yap","calis","katki","yarar","fayda","guclen","kalkin"]],
   [3,"Gerekçe sunmak",["cunku","boylece","bu sayede","bu yuzden","sayesinde"]]],
  "Bir öğretmen derslerine özenle hazırlanıp öğrencilerini iyi yetiştirirse vatanına büyük katkı sağlar. Çünkü iyi yetişen çocuklar ülkemizi geleceğe taşır.")
]};

EK.t2m3 = {konular:["unsur","anafikir","karakter","kelimeanlam"], sorular:[
 M("unsur","“Rafadan Tayfa: İstiklâl Marşı” içeriğindeki asıl sorun nedir?",["Çocukların marşı ezbere bilip anlamını bilmemesi","Kütüphanenin kapanması","Çocukların kavga etmesi","Bayrağın kaybolması"]),
 M("anafikir","İçeriğin ana fikri hangisidir?",["İstiklâl Marşı’nı ezberlemek yetmez, anlamını da kavramalıyız.","Elektrik kesintileri tehlikelidir.","Kütüphaneler sessiz olmalıdır.","Kuşlar özgürdür."]),
 M("unsur","Akın ve arkadaşlarına marşın anlamını öğrenmelerinde kim yardım eder?",["Kuşçu Baba","Mehmet Âkif Ersoy","Öğretmenleri","Muhtar"]),
 M("unsur","Hangisi içerikte olaylara katılmayıp yalnızca adı geçen kişilerdendir?",["Mehmet Âkif Ersoy","Akın","Hayri","Kuşçu Baba"]),
 M("unsur","Olayların bir bölümü nerede geçer?",["Kütüphanede","Stadyumda","Hastanede","Gemide"]),
 M("cikarim","Akın araştırmayı tek başına yapsaydı ne değişirdi?",["Olay örgüsü değişirdi.","Hiçbir şey değişmezdi.","Marşın sözleri değişirdi.","Kişiler çoğalırdı."]),
 M("karakter","Elektrik kesildikten sonra arkadaşlarını araştırmaya ikna eden Akın’ın özelliği nedir?",["İkna edici ve kararlı olması","Korkak olması","Tembel olması","Sabırsız olması"]),
 M("ozet","Problemi çözmek için hangisi uygun bir yol değildir?",["Anlamını öğrenmeden marşı tekrar tekrar söylemek","Bilinmeyen kelimelere sözlükten bakmak","Öğretmene ya da büyüklere sormak","Dizeleri tek tek araştırmak"]),
 M("kelimeanlam","“Bağımsızlık” kelimesinin eş anlamlısı hangisidir?",["özgürlük","esaret","bağımlılık","korku"]),
 M("kelimeanlam","“Bağımsızlık” kelimesinin zıt anlamlısı hangisidir?",["esaret","hürriyet","özgürlük","istiklal"]),
 M("deyim","Millî Mücadele’nin kararlılığını anlatan kalıp söz hangisidir?",["Ya istiklâl ya ölüm!","Kolay gelsin!","Gözünüz aydın!","Yolun açık olsun!"]),
 M("unsur","İstiklal Madalyası’nda kırmızı şerit kimlere verilmiştir?",["Cephede savaşanlara","Yalnızca TBMM üyelerine","Cephe gerisinde çalışanlara","Çocuklara"]),
 M("anlam","“Neredeyse bütün gün kütüphanede kaldık.” cümlesinde “neredeyse” kelimesi hangi anlamı katmıştır?",["Yaklaşık, az kalsın","Kesinlik","Karşıtlık","Amaç"]),
 M("anlam","“Her ne kadar yorulsak da araştırmayı bırakmadık.” cümlesinde “her ne kadar ... da” ne anlam katmıştır?",["Karşıtlık (yorgunluğa rağmen)","Sebep","Amaç","Şart"]),
 M("yapcek","“dol- + -u → dolu” örneğinde “-u” hangi ektir?",["Yapım eki","Çekim eki","Soru eki","Kaynaştırma ünsüzü"]),
 M("yapcek","“güvercin + -ler → güvercinler” örneğinde “-ler” hangi ektir?",["Çekim eki","Yapım eki","Yapım ve çekim eki","Ek değildir"]),
 T("anafikir","Mustafa Kemal Atatürk, düşman bayrağının çiğnenmesine izin vermemiştir; bu, sembollere saygıyı gösterir.",true),
 T("unsur","İçerikteki bütün olaylar aynı yerde geçer.",false,"Olaylar farklı yerlerde geçer; kişilerin hepsi de aynı yerde değildir."),
 A("anafikir","İstiklâl Marşı’nı ezberlemenin yanında anlamını bilmek neden önemlidir? İki gerekçe yaz.",[
   [4,"Marşın anlamını bilmenin önemini belirtmek",["anlam","anla","kavra","mesaj","ileti"]],
   [3,"Bağımsızlık, vatan, şehitler gibi değerlerle ilişki kurmak",["bagimsiz","istiklal","vatan","sehit","fedakar","millet","bayrak"]],
   [3,"Gerekçeleri açıkça sıralamak",["cunku","ayrica","birincisi","ikincisi","hem","boylece"]]],
  "Çünkü anlamını bilirsek marşı söylerken ne dediğimizi hissederiz. Ayrıca bağımsızlığımız için verilen mücadeleyi ve şehitlerimizin fedakârlığını daha iyi anlarız.")
]};

EK.t2m4 = {konular:["ozet","anafikir","tur","kelimeanlam"], sorular:[
 M("anafikir","Malazgirt Zaferi ile Büyük Taarruz’un ortak noktası hangisidir?",["İkisi de 26 Ağustos’ta başlamıştır.","İkisi de aynı yıl olmuştur.","İkisi de denizde olmuştur.","İkisinin komutanı aynıdır."]),
 M("unsur","Malazgirt Zaferi’ni kazanan hükümdar kimdir?",["Sultan Alp Arslan","Fatih Sultan Mehmet","Osman Bey","Kanuni Sultan Süleyman"]),
 M("unsur","Malazgirt Zaferi hangi yıl kazanılmıştır?",["1071","1453","1922","1299"]),
 M("unsur","Büyük Taarruz hangi yıl yapılmıştır?",["1922","1071","1919","1923"]),
 M("anafikir","“Türklere Anadolu’nun kapıları açıldı.” cümlesi neyi anlatır?",["Malazgirt’ten sonra Türklerin Anadolu’ya yerleşmeye başladığını","Anadolu’da kapı yapıldığını","Türklerin Anadolu’dan ayrıldığını","Anadolu’nun kapandığını"]),
 M("kelimeanlam","“Bir milletin küllerinden yeniden doğması” sözü hangi anlamda kullanılmıştır?",["Mecaz anlamda: Çok zor durumdan kurtulup yeniden güçlenmek","Gerçek anlamda: Ateşten çıkmak","Terim anlamında: Bir kimya olayı","Zıt anlamda: Yok olmak"]),
 M("ozet","Mustafa Kemal’in Millî Mücadele’yi başlatmak için Samsun’a çıktığı tarih hangisidir?",["19 Mayıs 1919","23 Nisan 1920","30 Ağustos 1922","29 Ekim 1923"]),
 M("ozet","Aşağıdaki olaylar oluş sırasına göre hangi seçenekte doğru verilmiştir? (I. TBMM’nin açılması, II. Samsun’a çıkış, III. Cumhuriyet’in ilanı)",["II – I – III","I – II – III","III – II – I","II – III – I"]),
 M("ozet","Bir metni kronolojik olarak özetlemek ne demektir?",["Olayları oluş (zaman) sırasına göre kısaca anlatmak","Olayları en sondan başlayarak anlatmak","Yalnızca kişileri sıralamak","Metni olduğu gibi yazmak"]),
 M("tur","Bir zaman yolcusunun gün gün yaşadıklarını ve duygularını yazdığı metin hangi türdedir?",["Günlük (anı defteri)","Haber","Fabl","Masal"]),
 M("tur","Hangisi günlüğün özelliğidir?",["Tarih atılır ve yaşananlar o günün duygularıyla yazılır.","Hayvanlar konuşturulur.","Dizelerden oluşur.","Yalnızca reklam amacı taşır."]),
 M("anafikir","12 Mart hangi önemli olayın yıl dönümüdür?",["İstiklâl Marşı’nın kabulü","Cumhuriyet’in ilanı","TBMM’nin açılışı","Samsun’a çıkış"]),
 M("anafikir","30 Ağustos hangi bayramdır?",["Zafer Bayramı","Cumhuriyet Bayramı","Ulusal Egemenlik ve Çocuk Bayramı","Gençlik ve Spor Bayramı"]),
 M("inceltme","Hangisinin yazımı doğrudur?",["harekât","harekat","hareket’ı","harakât"]),
 M("kesme","Hangisinde kesme işareti doğru kullanılmıştır?",["Malazgirt’te","Malazgirt’de","malazgirt’te","Malazgirtte"]),
 M("benzesme","Hangisinde ünsüz benzeşmesi vardır?",["Malazgirt’te","Samsun’dan","Havza’ya","Sakarya’da"],"Sert ünsüz “t” ile biten Malazgirt’e gelen “-de” eki “-te” olmuştur."),
 T("unsur","“Dağ Başını Duman Almış” bölümündeki olay sabaha karşı geçmektedir.",true),
 T("ozet","Bir özette metindeki bütün ayrıntılar mutlaka yer almalıdır.",false,"Özette yalnızca önemli bilgiler yer alır."),
 A("tur","26 Ağustos 1922 sabahı cephede bulunan bir asker olduğunu düşün. Günlüğüne o günü anlatan kısa bir yazı yaz (tarih, olay ve duygu bulunsun).",[
   [3,"Tarih yazmak",["26","agustos","1922","~\\d{1,2}[./]\\d{1,2}"]],
   [4,"O günün olayını anlatmak",["taarruz","saldir","dusman","cephe","zafer","asker","top","ileri"]],
   [3,"Duygularını yazmak",["heyecan","korku","gurur","sevin","umut","kork","mutlu"]]],
  "26 Ağustos 1922. Sabaha karşı top sesleriyle uyandık. Büyük Taarruz başladı. Çok heyecanlıydım ama vatanımı kurtaracağımıza inanıyordum. Akşam ilerlediğimizi duyunca gurur duydum.")
]};
/* ===================== 3. TEMA ===================== */
EK.t3m1 = {konular:["siir","dgy","anlam","tur","yumusama"], sorular:[
 M("siir","“Ova Çocuk” şiirinin şairi kimdir?",["Fazıl Hüsnü Dağlarca","Mehmet Âkif Ersoy","Yunus Emre","Nurettin Özdemir"]),
 M("siir","“Ova Çocuk” şiiri kaç dörtlükten oluşur?",["5","4","8","3"]),
 M("siir","Şiirde ahenk daha çok neyle sağlanmıştır?",["Bölüm sonlarındaki tekrarlarla","Paragraflarla","Sayısal verilerle","Diyaloglarla"]),
 M("siir","Hangisi şiirin bölümlerini anlatan bir terim değildir?",["Paragraf","Mısra","Bent","Dörtlük"]),
 M("anafikir","Şiirde süt ve peynir gibi kavramların tekrarı hangi temayı vurgular?",["Bolluk ve bereket","Yalnızlık","Savaş","Korku"]),
 M("gorsel","Danimarka’nın hangi özelliği bisiklet kullanımını kolaylaştırır?",["Arazisinin düz olması","Dağlık olması","Çok sıcak olması","Ormanlarla kaplı olması"]),
 M("dgy","“Kuzey Yıldızı, gökyüzünde kuzeyi gösteren parlak bir yıldızdır.” cümlesinde hangi düşünceyi geliştirme yolu kullanılmıştır?",["Tanımlama","Karşılaştırma","Tanık gösterme","Örnekleme"]),
 M("dgy","Bir metinde uzaklık, sayı, yüzde gibi bilgiler kullanılması hangi yoldur?",["Sayısal verilerden yararlanma","Benzetme","Tanımlama","Kişileştirme"]),
 M("dgy","“Kuzey Yıldızı, Danimarka’da Türkiye’ye göre daha yüksekte görünür.” cümlesinde hangi yol kullanılmıştır?",["Karşılaştırma","Tanımlama","Tanık gösterme","Sayısal veri"]),
 M("tur","Hans Christian Andersen’in hayatını anlatan metin hangi türdedir?",["Biyografi (yaşam öyküsü)","Masal","Şiir","Fabl"]),
 M("tur","Biyografi yazarken olaylar nasıl sıralanmalıdır?",["Zaman sırasına (kronolojik) göre","Rastgele","Sondan başa doğru","Yalnızca önemsiz olaylarla"]),
 M("anlam","“Danimarka’da bisiklet çok kullanılır çünkü arazi düzdür.” cümlesinde “arazi düzdür” bölümü neyi bildirir?",["Sebebi","Sonucu","Amacı","Şartı"]),
 M("anlam","Hangisi “çünkü” yerine kullanılabilecek bir ifade değildir?",["ama","zira","nedeniyle","sebebiyle"]),
 M("anlam","Hangi cümlede sebep-sonuç ilişkisi vardır?",["Yağmur yağdığı için maç ertelendi.","Ders çalışmak üzere kütüphaneye gitti.","Erken kalkarsan yetişirsin.","Ali, Ayşe’den daha uzundur."]),
 M("deyim","Türk kahvesini tanıtırken kullanılabilecek atasözü hangisidir?",["Bir fincan kahvenin kırk yıl hatırı vardır.","Damlaya damlaya göl olur.","Mart kapıdan baktırır.","Bin bilsen de bir bilene danış."]),
 M("kaynastirma","“Ankara’ya” kelimesinde araya giren kaynaştırma ünsüzü hangisidir?",["y","s","ş","n"]),
 M("kaynastirma","“ikişer” kelimesinde hangi kaynaştırma ünsüzü vardır?",["ş","y","n","s"]),
 M("unludusme","Hangisinde ünlü düşmesi vardır?",["alnıma","evime","kitabıma","okuluma"],"alın + ım → alnım: ikinci hecedeki “ı” düşmüştür."),
 Y("unludusme","“gönül + -ümce” birleşince nasıl yazılır?",["gönlümce"]),
 T("unludusme","“burun + -u” birleşince “burunu” olur.",false,"Doğrusu “burnu”dur; ünlü düşmesi olur."),
 A("dgy","Yaşadığın şehri tanıtan iki cümle yaz: Birinde tanımlama, diğerinde sayısal veri kullan.",[
   [4,"Tanımlama yapmak (... bir şehirdir / ... denir)",["bir sehirdir","bir ildir","sehridir","denir","demektir","~(şehirdir|ildir|yerdir)"]],
   [4,"Sayısal veri kullanmak",["~\\d"," bin ","milyon","yuz","yuzde"]],
   [2,"İki ayrı cümle yazmak",["~[.!?].+[.!?]"]]],
  "İstanbul, iki kıtayı birbirine bağlayan tarihî bir şehirdir. İstanbul’da 15 milyondan fazla insan yaşar.")
]};

EK.t3m2 = {konular:["tur","oznel","dgy","anlam","unludaralma"], sorular:[
 M("tur","“Mısır – İspanya – Norveç” metinleri hangi türdedir?",["Gezi yazısı","Masal","Fabl","Şiir"]),
 M("tur","Hangisi bir gezi yazısında bulunması beklenen bir özellik değildir?",["Olağanüstü kahramanlar","Gezilen yerin tarihî eserleri","Yöresel yemekler","Doğal güzellikler"]),
 M("anafikir","Mısır’ı en iyi temsil eden kelimeler hangi seçenekte verilmiştir?",["piramitler, Kahire, Nil Nehri","fiyortlar, kuzey ışıkları, Vikingler","El Hamra Sarayı, paella, Kurtuba","iglo, ren geyiği, kutup"]),
 M("anafikir","Norveç ile ilgili hangisi metinde geçen bir kavramdır?",["Fiyortlar","Piramitler","Paella","El Hamra Sarayı"]),
 M("anafikir","İspanya ile ilgili hangisi metinde geçer?",["Kurtuba Camisi","Nil Nehri","Kuzey ışıkları","Keops Piramidi"]),
 M("dgy","“Keops Piramidi 130 metreden yüksektir.” cümlesinde hangi düşünceyi geliştirme yolu vardır?",["Sayısal verilerden yararlanma","Tanık gösterme","Benzetme","Tanımlama"]),
 M("dgy","Sayısal verilerin bir metne katkısı nedir?",["Bilgiyi daha açık ve inandırıcı yapar.","Metni masala çevirir.","Metni şiirleştirir.","Okuru şaşırtıp konuyu karıştırır."]),
 M("oznel","Hangisi nesnel bir cümledir?",["Norveç bir İskandinav ülkesidir.","Norveç dünyanın en güzel ülkesidir.","Kuzey ışıkları büyüleyicidir.","Bence en lezzetli yemek paelladır."]),
 M("oznel","Hangisi öznel bir cümledir?",["Fiyortlar insanı büyüler.","Kahire, Mısır’ın başkentidir.","Nil, Afrika’da bir nehirdir.","İspanya Avrupa’dadır."]),
 T("oznel","“Piramitler taştan yapılmıştır.” cümlesi kanıtlanabildiği için nesneldir.",true),
 M("anlam","Hangi cümlede karşılaştırma vardır?",["İspanya’nın nüfusu Norveç’in nüfusundan daha fazladır.","Mısır’da piramitler vardır.","Norveç soğuk bir ülkedir.","Paella bir İspanyol yemeğidir."]),
 M("unludaralma","Hangisinde ünlü daralması vardır?",["başlıyor","başladı","başlamak","başlangıç"]),
 M("unludaralma","“ye- + -yor” birleşince nasıl yazılır?",["yiyor","yeyor","yiyior","yeiyor"]),
 Y("unludaralma","“bekle- + -yor” birleşince kelime nasıl yazılır?",["bekliyor"]),
 M("ikinokta","Hangi cümlede iki nokta yanlış kullanılmıştır?",["Mısır’a: gitmek istiyorum.","Şunları gördük: piramitler, Nil ve çarşılar.","Ayşe: Yarın geliyor musun?","Tek isteğim şu: Norveç’i gezmek."]),
 M("ikinokta","Karşılıklı konuşmalarda iki nokta nerede kullanılır?",["Konuşan kişinin adından sonra","Cümlenin en sonunda","Her kelimeden sonra","Soru kelimesinden önce"]),
 M("yumusama","Hangisinde ünsüz yumuşaması yoktur?",["zengini","kitabı","geçidi","ağacı"],"“zengin” kelimesi “g” ile biter; yumuşama olmaz."),
 M("yumusama","“geçit + -i” birleşince nasıl yazılır?",["geçidi","geçiti","geçidı","geçitdi"]),
 T("yumusama","“sıcaklığı” kelimesinde “k” ünsüzü “ğ”ye dönüşmüştür.",true),
 A("oznel","Gitmek istediğin bir ülkeyi tanıtan biri nesnel, biri öznel iki cümle yaz.",[
   [4,"Nesnel (kanıtlanabilir) bir bilgi vermek",["baskent","nufus","kita","ulke","~\\d","nehir","dag","deniz"]],
   [4,"Öznel bir görüş belirtmek",["bence","guzel","harika","muhtesem","en iyi","lezzetli","sevi","begen","buyuleyici","etkileyici"]],
   [2,"İki ayrı cümle yazmak",["~[.!?].+[.!?]"]]],
  "Japonya bir ada ülkesidir ve başkenti Tokyo’dur. Bence Japonya’nın kiraz çiçekleri dünyanın en güzel manzarasıdır.")
]};

EK.t3m3 = {konular:["dgy","metin","anafikir","kelimeanlam","dede"], sorular:[
 M("anafikir","“Çocuklar Neredeyse Okulları Orada” içeriğinin ana fikri hangisidir?",["Eğitim her koşulda her çocuğa ulaşmalıdır.","Tekneler okuldan hızlıdır.","Otobüsle seyahat yorucudur.","Ren geyikleri soğuğa dayanıklıdır."]),
 M("anafikir","İçerikte tanıtılan okul türlerinden biri hangisidir?",["Tekne okulu","Uzay okulu","Denizaltı okulu","Uçak okulu"]),
 M("sozvar","“Muson” nedir?",["Mevsimlik, bol yağmur getiren rüzgâr","Bir tür tekne","Kutup hayvanı","Güneş paneli"]),
 M("sozvar","“Antropolog” kimdir?",["İnsan kültürlerini inceleyen bilim insanı","Hayvanları tedavi eden kişi","Gemi kaptanı","Harita çizen kişi"]),
 M("sozvar","“Göçebe” kelimesinin anlamı nedir?",["Bir yere yerleşmeyip sürekli göç eden","Şehirde yaşayan","Denizde yaşayan","Çok zengin olan"]),
 M("deyim","“Ön ayak olmak” deyiminin anlamı nedir?",["Bir işin yapılmasına öncülük etmek","Çok hızlı yürümek","Birini engellemek","Ayağı incinmek"]),
 M("kelimeanlam","“Panel” kelimesi “güneş paneli” sözünde hangi anlamdadır?",["Güneş enerjisinden elektrik üreten levha","Tartışma toplantısı","Bir tür okul","Duvar resmi"]),
 M("metin","“Okul: Her Zaman, Her Yerde” metninde “sonuç olarak” ifadesi hangi bölümde kullanılır?",["Sonuç","Giriş","Gelişme","Başlık"]),
 M("metin","Bilgilendirici bir metnin bölümleri hangi seçenekte doğru sıralanmıştır?",["Giriş – gelişme – sonuç","Sonuç – giriş – gelişme","Düğüm – serim – çözüm","Gelişme – sonuç – giriş"]),
 M("dgy","Bir konuda ünlü ya da uzman birinin sözünü aktarmaya ne denir?",["Tanık gösterme","Tanımlama","Benzetme","Sayısal veri"]),
 M("dgy","Tanık göstermenin metne katkısı nedir?",["Düşünceyi daha inandırıcı yapar.","Metni masala dönüştürür.","Metni kısaltır.","Okuru güldürür."]),
 M("baglac","Hangisi zıtlık bildiren bir ifadedir?",["hâlbuki","bundan dolayı","ardından","sonuç olarak"]),
 M("baglac","“Yemek lezzetliydi ___ çok pahalıydı.” Boşluğa hangisi gelir?",["ama","çünkü","bu yüzden","ardından"]),
 M("unsuzture","“af + etmek” birleşince nasıl yazılır?",["affetmek","afetmek","af etmek","aftetmek"]),
 M("unsuzture","Hangisinde ünsüz türemesi vardır?",["hissetmek","yardım etmek","dans etmek","teşekkür etmek"]),
 M("dede","Hangisinin yazımı doğrudur?",["Ülkende okul var mı?","Ülken de okul var mı?","Ülkende okul varmı?","Ülken de okul varmı?"]),
 M("ki","Hangisinin yazımı doğrudur?",["Türkiye’deki okullar","Türkiye’de ki okullar","Türkiyedeki okullar","Türkiye’de-ki okullar"]),
 M("mi","Hangisinin yazımı doğrudur?",["Karnın doydu mu?","Karnın doydumu?","Karnın doy du mu?","Karnın doydu-mu?"]),
 Y("dede","Yazım yanlışını düzelterek yazınız: “Bu haberide okudum.”",["Bu haberi de okudum."]),
 T("anafikir","Göçebe okullarda öğrenciler ren geyiği bakımını da öğrenir, çünkü yaşamları buna bağlıdır.",true),
 A("anlam","Tekne, otobüs ya da göçebe okulundan birini seç. Bu okulun bir yararını ve bir zorluğunu “fakat” ya da “yine de” kullanarak yaz.",[
   [3,"Bir okul türü seçmek",["tekne","otobus","gocebe"]],
   [3,"Bir yarar belirtmek",["ulas","yarar","fayda","kolay","egitim","ogren","giden","gezen"]],
   [4,"Zıtlık ifadesi kullanarak bir zorluk belirtmek",["fakat","yine de","ama","ancak","halbuki"]]],
  "Otobüs okulu, okula gidemeyen çocuklara eğitimi ayağına götürür. Fakat sınıf çok dar olduğu için az öğrenci ders yapabilir.")
]};

EK.t3m4 = {konular:["metin","bakis","yansima","kelimeanlam","tur"], sorular:[
 M("anafikir","“Ay Avcısı Eskimolar” metninin konusu nedir?",["Eskimo gençlerinin dolunayı köylerine götürme çabası","Bir balıkçının denize açılması","Kutup ayılarının göçü","Bir okulun kuruluşu"]),
 M("tur","“Ay Avcısı Eskimolar” hangi türde bir metindir?",["Masal","Haber","Biyografi","Gezi yazısı"]),
 M("metin","Hikâyede kahramanların ve olayın tanıtıldığı bölüme ne denir?",["Serim","Düğüm","Çözüm","Sonuç"]),
 M("metin","Gençlerin Ay’ı yakalama çabalarının anlatıldığı bölüm hangisidir?",["Düğüm","Serim","Çözüm","Giriş"]),
 M("metin","Olayın sonuca bağlandığı bölüme ne denir?",["Çözüm","Serim","Düğüm","Gelişme"]),
 M("sozvar","“Dolunay” nedir?",["Ay’ın tam yuvarlak ve parlak göründüğü evre","Ay’ın hiç görünmediği gece","Güneş’in doğuşu","Bir kutup yıldızı"]),
 M("sozvar","“İglo” nedir?",["Sıkıştırılmış kar bloklarından yapılan barınak","Ağaçtan yapılan kulübe","Bir tür kızak","Deniz feneri"]),
 M("bakis","Masalı Ay’ın ağzından anlatmak istersek hangi cümle uygun olur?",["Gençler bana yaklaşmaya çalıştı ama ben çok uzaktaydım.","Gençler Ay’a yaklaşmaya çalıştı.","Ay çok uzaktaydı.","Köydekiler gençleri bekledi."]),
 M("deyim","“Göz atmak” deyiminin anlamı nedir?",["Bir şeye kısaca bakmak","Gözünü kırpmak","Birine kızmak","Uyumak"]),
 M("deyim","“Yoruldum” demeden yorgunluğu anlatan ifade hangisidir?",["Adım atacak hâlim kalmadı.","Kalbim hızla çarptı.","Gözüm yolda kaldı.","Ağzım kulaklarıma vardı."]),
 M("deyim","“Korktum” demeden korkuyu anlatan ifade hangisidir?",["Kalbim yerinden çıkacak gibi çarptı.","Ağzım kulaklarıma vardı.","Karnım zil çalıyor.","Gözüm tuttu."]),
 M("yansima","“Eve ___ geldim.” cümlesinde boşluğa hangi ikileme gelir?",["koşa koşa","şırıl şırıl","vız vız","pat pat"]),
 M("kelimeanlam","“Kolay” kelimesinin zıt anlamlısı hangisidir?",["zor","basit","rahat","hafif"]),
 M("tur","“Kutup Ayılarının Yaşam Alanları Daralıyor” başlıklı yazı hangi türdedir?",["Haber metni","Masal","Fabl","Şiir"]),
 M("benzesme","“çalış + -gan” birleşince ne olur?",["çalışkan","çalışgan","çalışhan","çalışıgan"]),
 M("benzesme","Hangisinde ünsüz benzeşmesi vardır?",["mutfakta","evde","okulda","bahçede"]),
 M("unluture","“genç + -cik” birleşince nasıl yazılır?",["gencecik","gençcik","gencik","gençecik"]),
 M("yapcek","“bademcik” kelimesindeki “-cik” eki hangi anlamı katmıştır?",["Organ adı türetmiştir.","Çoğul anlamı katmıştır.","Soru anlamı katmıştır.","Geçmiş zaman bildirmiştir."]),
 M("yapcek","“yağmurluk” kelimesindeki “-luk” eki ne yapmıştır?",["Araç-gereç adı türetmiştir.","Kelimeye çoğul anlamı katmıştır.","Kelimeyi fiil yapmıştır.","Çekim eki olarak kullanılmıştır."]),
 T("yapcek","“Türkçe” kelimesindeki “-çe” eki dil adı türeten bir yapım ekidir.",true),
 A("bakis","Masalın son bölümünü Ay’ın ağzından (ben diyerek) iki üç cümleyle anlat.",[
   [5,"Birinci kişi (ben) ağzından anlatmak",["~\\b(ben|bana|beni|benim)\\b","~(dim|dım|dum|düm|tim|tım|tum|tüm|yordum)\\b"]],
   [3,"Gençlerden ve onların çabasından söz etmek",["genc","eskimo","kizak","yakala","kos","yaklas"]],
   [2,"Neden yakalanamadığını açıklamak",["uzak","gokyuzu","yuksek","ulasilmaz","cunku"]]],
  "Gençler beni yakalamak için kızaklarıyla koştular. Onlara biraz yaklaşır gibi oldum ama ben gökyüzünde çok uzaktaydım. Bu yüzden beni hiçbir zaman yakalayamadılar.")
]};

/* ===================== 4. TEMA ===================== */
EK.t4m1 = {konular:["bakis","anafikir","karakter","yansima"], sorular:[
 M("anafikir","“Yeni Mahalleye Alışma Kılavuzu” metninin konusu nedir?",["Yeni bir mahalleye taşınan ailenin oraya alışması","Bir okul gezisi","Bir maç","Bir bilim insanının hayatı"]),
 M("anafikir","Metnin ana fikri hangisidir?",["İletişim ve iyi komşuluk yeni bir yere alışmayı kolaylaştırır.","Taşınmak her zaman kötüdür.","Perdeler evi güzelleştirir.","Bayramlar uzun sürmelidir."]),
 M("sanat","“Bunu sana bir milyonuncu kez söylüyorum!” cümlesinde hangi söz sanatı vardır?",["Abartma","Benzetme","Kişileştirme","Konuşturma"]),
 M("sanat","Hangisinde abartma vardır?",["Pencereler o kadar temizdi ki kuşlar çarpıp duruyordu.","Pencereler temizdi.","Pencereyi annem sildi.","Pencereler büyüktü."]),
 M("bakis","Metni annenin ağzından günlük olarak yazarsak nasıl bir anlatım kullanırız?",["Birinci kişi (ben) anlatımı","Üçüncü kişi anlatımı","Hiç anlatıcı yok","Haber dili"]),
 M("baglac","Hangisi zaman bildiren bir geçiş ifadesidir?",["ardından","ancak","çünkü","hâlbuki"]),
 M("baglac","“O esnada” ifadesi hangi anlamı taşır?",["O sırada","Bu yüzden","Ama","Eğer"]),
 M("deyim","Bayram ziyaretine gelen komşuyu kapıda karşılarken hangi kalıp sözü söyleriz?",["Hoş geldiniz!","Geçmiş olsun!","Kolay gelsin!","Yolun açık olsun!"]),
 M("deyim","Çalışan birine hangi kalıp sözü söyleriz?",["Kolay gelsin!","Afiyet olsun!","Gözün aydın!","İyi bayramlar!"]),
 M("kelimeanlam","“Komşu” kelimesi en çok hangi kavramları çağrıştırır?",["yardımlaşma, misafirlik","yalnızlık, kavga","savaş, düşman","uzay, gezegen"]),
 M("kelimeanlam","“Israr etmek” ifadesinin eş anlamlısı hangisidir?",["diretmek","vazgeçmek","unutmak","dinlenmek"]),
 M("karakter","Yeni mahallede yalnız hisseden bir çocuğa en uygun öneri hangisidir?",["Komşu çocuklarla tanışıp oyunlara katılmak","Evden hiç çıkmamak","Kimseyle konuşmamak","Eski mahallesini sürekli şikâyet etmek"]),
 M("yumusama","Hangisinin yazımı doğrudur?",["ağacı","ağaçı","ağaçi","ağacçı"]),
 M("unludusme","Hangisinin yazımı doğrudur?",["ağzım","ağızım","ağzim","ağızm"]),
 M("benzesme","Hangisinin yazımı doğrudur?",["sokakta","sokakda","sokağta","sokağda"]),
 M("metin","Bilgilendirici bir yazı planlarken hangi sıra izlenir?",["Giriş – gelişme – sonuç","Sonuç – gelişme – giriş","Gelişme – giriş – sonuç","Düğüm – serim – çözüm"]),
 M("anlam","Televizyon ile radyoyu karşılaştırırken hangisi ortak özellik olarak yazılabilir?",["İkisi de iletişim aracıdır.","İkisinde de görüntü vardır.","İkisi de yalnızca sesle çalışır.","İkisi de kâğıttan yapılır."]),
 T("bakis","Bir olayı başka birinin gözünden anlatmak, onun duygularını anlamamıza yardımcı olur.",true),
 Y("benzesme","Doğru yazınız: “mahalle + -de” → “Mahallede” gibi; “park + -de” → ?",["parkta"]),
 A("bakis","Yeni mahalleye taşınan ailedeki annenin yerine geç. Taşındığınız ilk günü onun ağzından bir günlük sayfası olarak yaz.",[
   [4,"Annenin ağzından birinci kişiyle anlatmak",["~\\b(ben|bana|benim|beni)\\b","~(dim|dım|dum|düm|tim|tım|tum|tüm)\\b"]],
   [3,"Taşınma ya da mahalleyle ilgili bir olay anlatmak",["tasin","mahalle","komsu","perde","ev","kapi","bayram"]],
   [3,"Duygu belirtmek",["yorgun","heyecan","endise","mutlu","sevin","uzgun","merak","yalniz"]]],
  "Bugün yeni evimize taşındık. Çok yorgundum ama çocukların heyecanını görünce mutlu oldum. Akşam üst kat komşumuz kapımızı çaldı ve bize çay getirdi.")
]};

EK.t4m2 = {konular:["anlam","anafikir","ozet","karakter"], sorular:[
 M("anafikir","“Ekrana Bakma Bana Bak!” metninin ana fikri hangisidir?",["Yüz yüze iletişim, ekran başında geçen zamandan daha değerlidir.","Telefonlar her zaman yararlıdır.","Selam vermek gereksizdir.","Gülümsemek sağlığa zararlıdır."]),
 M("anafikir","Metindeki bölüm başlıklarından biri hangisidir?",["Selam Ver!","Kitap Oku!","Spor Yap!","Uyu!"]),
 M("ozet","Metnin ana fikrine en yakın anahtar kelime hangisidir?",["iletişim","eşya","renk","tatil"]),
 M("ozet","“Gülümse!” bölümünde olaylar nasıl sıralanır?",["Gülümseriz → karşımızdaki de gülümser → ikimiz de iyi hissederiz → bağlarımız güçlenir.","Bağlar güçlenir → gülümseriz → kavga ederiz.","Ekrana bakarız → gülümseriz → uyuruz.","Kızarız → gülümseriz → ayrılırız."]),
 M("anlam","Hangi cümlede şart anlamı vardır?",["Ders çalışırsan konuyu anlarsın.","Ders çalıştığı için anladı.","Ders çalışmak üzere oturdu.","Ali, Ayşe’den daha çok çalışır."]),
 M("anlam","“Erken çıkarsak otobüse yetişiriz.” cümlesinde şart anlamını veren ek hangisidir?",["-sa (-sak)","-ir","-e","-iz"]),
 M("anlam","“Geldi mi, herkes susar.” cümlesinde “mi” hangi anlamı katmıştır?",["Şart (gelince, gelirse)","Soru","Olumsuzluk","Karşılaştırma"]),
 M("virgul","“Hem ders çalıştım hem de kitap okudum.” cümlesi için hangisi doğrudur?",["“hem ... hem de” arasına virgül konmaz.","“hem”den sonra virgül konmalıdır.","Cümle soru işaretiyle bitmelidir.","“de” bitişik yazılmalıdır."]),
 M("baglac","“Tanıdığımız kişiler ile konuştuk.” cümlesindeki “ile” nasıl yazılabilir?",["kişilerle","kişiler-le","kişilerile","kişi lerle"]),
 M("kelimeanlam","Hangisi “ortak alan”da kullanılan bir hitaptır?",["Hanımefendi","Anneciğim","Dostum","Kardeşim"]),
 M("kelimeanlam","Öğretmenimize nasıl hitap ederiz?",["Öğretmenim","Dostum","Anneciğim","Kuzum"]),
 M("deyim","“Teknoloji ile Yatan Uykusuz Kalkar” başlığı hangi atasözünden esinlenmiştir?",["İtle yatan bitle kalkar.","Erken kalkan yol alır.","Damlaya damlaya göl olur.","Ağaç yaşken eğilir."]),
 M("karakter","Hangisi olumlu bir yüz ifadesidir?",["neşeli","kızgın","korkmuş","üzgün"]),
 M("karakter","Hangisi olumsuz bir duygu bildirir?",["kızgın","mutlu","heyecanlı","neşeli"]),
 M("ozet","Bir paragrafta ana düşünceyi destekleyen cümlelere ne denir?",["Yardımcı düşünce","Başlık","Sonuç","Özet"]),
 T("anafikir","Metne göre selam vermek, insanlar arasında iletişimi başlatan bir davranıştır.",true),
 T("anlam","“İzin verirsen sana yardımcı olurum.” cümlesinde yardımcı olmak, izin verilmesi şartına bağlıdır.",true),
 Y("anlam","Şart eki kullanarak cümleyi tamamlayınız: “Erken uyu___ sabah dinç kalkarsın.”",["Erken uyursan sabah dinç kalkarsın.","uyursan"]),
 A("anlam","Ekransız geçireceğin bir günü “-sa/-se” şart ekini en az iki kez kullanarak anlat.",[
   [5,"Şart ekini en az iki kez kullanmak",["~(sa|se|san|sen|sak|sek|sam|sem|sanız|seniz)\\b[\\s\\S]*(sa|se|san|sen|sak|sek|sam|sem|sanız|seniz)\\b"]],
   [3,"Ekransız etkinlikler önermek",["kitap","oyun","yuru","park","satranc","arkadas","sohbet","bisiklet","resim","spor"]],
   [2,"Tam cümlelerle yazmak",["~[.!?].+[.!?]"]]],
  "Ekransız bir gün geçirirsem sabah parkta yürüyüş yaparım. Arkadaşlarım gelirse birlikte satranç oynarız. Hava güzel olursa bisiklete bineriz.")
]};

EK.t4m3 = {konular:["anlam","dgy","siir","kelimeanlam","anafikir"], sorular:[
 M("anafikir","“Zeynir ve Peytin” şiirinin iletisi hangisidir?",["Farklı düşünenler de birbirini anlayarak uzlaşabilir.","Kediler hiç anlaşamaz.","İnatçı olmak iyidir.","Herkes aynı düşünmelidir."]),
 M("unsur","Zeynir ve Peytin nasıl varlıklardır?",["İnatçı iki kedi","İki kardeş","İki kuş","İki öğretmen"]),
 M("siir","Şiirde geçen “evyır” ve “hayet” kelimeleri hangi kelimelerden türetilmiştir?",["evet ve hayır","ev ve hayat","eyvah ve hey","evvel ve hayır"]),
 M("siir","Şairin “evyır” ve “hayet” gibi uydurma kelimeler kullanması şiire ne katmıştır?",["Özgünlük ve mizah","Korku","Bilgi ve sayısal veri","Hüzün"]),
 M("sozvar","“Orta yolu bulmak” ne demektir?",["Karşılıklı uzlaşmayı sağlayan çözümü bulmak","Yolun tam ortasında yürümek","Kaybolmak","Kavga etmek"]),
 M("sozvar","“Benek” kelimesinin anlamı nedir?",["Küçük, ayrı renkli leke","Kedinin bıyığı","Büyük bir delik","Bir tür çiçek"]),
 M("sozvar","“Bilgelik” kelimesinin anlamı nedir?",["Bilge olma durumu","Bilgisiz olma","Çok konuşma","Hızlı olma"]),
 M("anlam","Hangi cümlede amaç bildiren bir ifade vardır?",["Etkili iletişim kurmak için birbirimizi dinlemeliyiz.","Yağmur yağdığı için ıslandık.","Erken gelirsen görüşürüz.","Ali Ayşe’den uzundur."]),
 M("anlam","Hangisi amaç bildiren bir ifade değildir?",["çünkü","için","üzere","amacıyla"]),
 M("anlam","“Bu nedenle” ifadesi hangi anlam ilişkisini kurar?",["Sebep-sonuç","Amaç-sonuç","Şart","Karşılaştırma"]),
 M("sanat","“Rüzgâr kulağıma bir sır fısıldadı.” cümlesinde hangi söz sanatı vardır?",["Kişileştirme","Benzetme","Abartma","Konuşturma yoktur"]),
 M("dgy","“İletişim, duygu ve düşüncelerin başkalarına aktarılmasıdır.” cümlesinde hangi yol kullanılmıştır?",["Tanımlama","Örnekleme","Karşılaştırma","Tanık gösterme"]),
 M("dgy","“Örneğin el sallamak, başını sallamak sözsüz iletişimdir.” cümlesinde hangi yol vardır?",["Örnekleme","Tanımlama","Sayısal veri","Benzetme"]),
 M("anafikir","Hangisi sözsüz iletişime örnektir?",["Gülümsemek","Mektup yazmak","Telefonla konuşmak","Sunum yapmak"]),
 M("karakter","Arkadaşlığa zarar veren davranış hangisidir?",["Arkadaşın sözünü sürekli kesmek","Arkadaşını dinlemek","Fikrine saygı duymak","Ortak karar almak"]),
 M("karakter","“Gördünüz mü, Gördünüz mü?” hikâyesinde Ayça’nın yaşadığı sorunun sebebi nedir?",["Gördüğü kuşu yeterince açık anlatmaması","Kuşu kafese koyması","Arkadaşlarına kızması","Okula geç kalması"]),
 T("anafikir","“Her konuda aynı fikirde olmak zorunda değiliz.” sözü şiirin iletisiyle uyumludur.",true),
 Y("anlam","“üzere” kelimesini kullanarak cümleyi tamamlayınız: “Kitap almak ___ kütüphaneye gitti.”",["Kitap almak üzere kütüphaneye gitti.","üzere"]),
 A("anlam","Arkadaşınla farklı düşündüğün bir konuda nasıl uzlaşırsın? “için” ve “çünkü” kelimelerini kullanarak yaz.",[
   [3,"“için” ile amaç bildirmek",["=icin"]],
   [3,"“çünkü” ile sebep bildirmek",["cunku"]],
   [4,"Uzlaşma yolu önermek",["dinle","uzlas","orta yol","saygi","konus","anla","birlikte","sira","karar"]]],
  "Arkadaşımla anlaşmak için önce onu sonuna kadar dinlerim. Sonra ikimizin de isteğini karşılayan bir orta yol buluruz. Çünkü arkadaşlığımız tartışmadan daha değerlidir.")
]};

EK.t4m4 = {konular:["anafikir","metin","baglac","yabanci"], sorular:[
 M("anafikir","“Gündelik Hayatın Bilimi” içeriğinin konusu nedir?",["İnsanların geçmişten bugüne iletişim ve kodlama yöntemleri","Dünyanın dönüşü","Bir festivalin tanıtımı","Bir sporcunun hayatı"]),
 M("anafikir","İçeriğin ana fikri hangisidir?",["İletişim yöntemleri değişse de amaç bilgiyi doğru aktarmaktır.","Güvercinler en hızlı habercilerdir.","Bilgisayarlar her şeyi bilir.","Mektup yazmak gereksizdir."]),
 M("metin","İçeriğin gelişme bölümünde ne anlatılır?",["Tarihteki kodlama ve haberleşme yöntemleri","İletişimin tanımı","Dijital kodlamayla varılan sonuç","Kaynakça"]),
 M("anafikir","Güvercinle haberleşmenin bir sakıncası hangisidir?",["Güvercinin kaybolabilmesi ya da yırtıcılara yakalanabilmesi","Çok pahalı olması","Elektrik gerektirmesi","Çok gürültülü olması"]),
 M("cikarim","İki arkadaşın farklı yerlerde birbirini beklemesinin sebebi nedir?",["Buluşma mesajının açık ve net yazılmaması","Saatlerinin bozuk olması","Yağmur yağması","Otobüsün gecikmesi"]),
 M("cikarim","Yanlış anlaşılmayı önlemek için mesajda ne yapılmalıdır?",["Yer ve saat açıkça yazılmalıdır.","Mesaj çok kısa tutulmalıdır.","Emoji kullanılmamalıdır.","Hiç mesaj atılmamalıdır."]),
 M("baglac","Hangisi karşıtlık bildiren bir ifadedir?",["lakin","ardından","bu yüzden","örneğin"]),
 M("baglac","“Haber ulaştı ___ çok geç kalmıştı.” Boşluğa hangisi gelir?",["ancak","çünkü","örneğin","ardından"]),
 M("baglac","“Senin mesajın gelince parka gittim ___ seni bulamadım.” Boşluğa hangisi gelir?",["ama","zira","üzere","için"]),
 M("yabanci","“Encoding” kelimesinin Türkçe karşılığı hangisidir?",["kodlama","kod çözme","şifre","ileti"]),
 M("yabanci","“Decoding” kelimesinin Türkçe karşılığı hangisidir?",["kod çözme","kodlama","bağlantı","indirme"]),
 M("anafikir","“Söz almak istiyorum.” demek için beden diliyle ne yaparız?",["El kaldırırız.","Başımızı sallarız.","Omuz silkeriz.","Göz kırparız."]),
 M("anafikir","Hangisi iletişimi kolaylaştıran bir ifadedir?",["Seni dinliyorum.","Sen anlamazsın.","Benim dediğim olacak.","Sus artık!"]),
 M("anafikir","Hangisi iletişimi zorlaştıran bir ifadedir?",["Benim dediğim olacak.","Bunu birlikte çözebiliriz.","Ne düşünüyorsun?","Seni anlıyorum."]),
 M("inceltme","Hangisinin yazımı doğrudur?",["hâlbuki","halbuki","hâl buki","hal buki"]),
 M("unlem","“Tebrikler, harika bir iş çıkardın!” cümlesinin sonuna ünlem konmasının sebebi nedir?",["Sevinç ve beğeni duygusu bildirmesi","Soru sorması","Bir haber vermesi","Açıklama yapması"]),
 T("metin","İçeriğin sonuç bölümünde dijital kodlamadan söz edilir.",true),
 T("yabanci","Teknik terimlerin Türkçe karşılıklarını kullanmak anlatımı daha anlaşılır yapar.",true),
 A("baglac","Bir haberin geç ulaşmasıyla ilgili iki cümle yaz. Birinde “ama”, diğerinde “hâlbuki” ya da “oysa” kullan.",[
   [4,"“ama” ya da “fakat” kullanmak",["=ama","fakat"]],
   [4,"“hâlbuki” ya da “oysa” kullanmak",["halbuki","oysa"]],
   [2,"Konuyla ilgili iki cümle yazmak",["~[.!?].+[.!?]"]]],
  "Mesajı sabah gönderdim ama arkadaşım akşam okudu. Hâlbuki buluşma öğlendi.")
]};
/* ===================== 5. TEMA ===================== */
EK.t5m1 = {konular:["siir","kelimeanlam","sanat","kesme","anafikir"], sorular:[
 M("anafikir","“Dünya ve Zaman” şiirinin konusu nedir?",["Dünya’nın hareketleri ve zamanın oluşumu","Bir çocuğun okul günü","Denizdeki balıklar","Bir köy düğünü"]),
 M("anafikir","Şiir için en uygun yeni başlık hangisi olabilir?",["Dünyanın Dönüşü","Pazar Yeri","Kayıp Kedi","Futbol Maçı"]),
 M("sozvar","“Yörünge” ne demektir?",["Bir gök cisminin başka bir gök cismi etrafında izlediği yol","Dünya’nın merkezi","Bir yıldızın parlaklığı","Gece ile gündüzün eşit olması"]),
 M("kelimeanlam","“Yörünge, eksen, elips” kelimeleri hangi türdendir?",["Terim anlamlı kelimeler","Mecaz anlamlı kelimeler","Yansıma kelimeler","İkilemeler"]),
 M("kelimeanlam","Hangisi zıt anlamlı kelimelerden oluşmuştur?",["kararırken – parlarken","dönmek – dolanmak","evren – kâinat","ışık – aydınlık"]),
 M("kelimeanlam","“küçülüp – büyürken” sözünde hangi anlam ilişkisi vardır?",["Zıt anlam","Eş anlam","Yakın anlam","Terim anlam"]),
 M("sanat","“Güneşe bakar aydınlanır” dizesinde Ay’a insan gibi davranış yüklenmesi hangi söz sanatıdır?",["Kişileştirme","Benzetme","Abartma","Konuşturma"]),
 M("sanat","“Afacan aydede” ifadesinde hangi söz sanatı vardır?",["Kişileştirme","Benzetme","Abartma","Yansıma"]),
 M("sanat","“Dünya, kocaman bir topaç gibi dönüyor.” cümlesinde hangi söz sanatı vardır?",["Benzetme","Kişileştirme","Abartma","Konuşturma"]),
 M("kesme","Hangi cümlede gök cisminin adı doğru yazılmıştır?",["Dünya, Güneş’in etrafında döner.","dünya, güneş’in etrafında döner.","Dünya, güneşin etrafında döner.","dünya, Güneş’in etrafında döner."]),
 M("kesme","Hangisinde “güneş” kelimesi küçük harfle yazılmalıdır?",["Bugün güneş çok yakıcı.","Güneş, bir yıldızdır.","Dünya, Güneş’e yaklaşıyor.","Güneş sistemindeki gezegenler"],"Gök cismi olarak kullanıldığında büyük harfle başlar; günlük anlamda “güneş ışığı” anlamındaysa küçük yazılır."),
 M("unlem","Şiirdeki “coşku alır..” dizesinde iki nokta yerine ne kullanılmalıdır?",["Üç nokta (...) ya da nokta","İki nokta üst üste","Virgül","Soru işareti"]),
 M("egik","Yan yana yazılan dizeleri ayırmak için hangi işaret kullanılır?",["Eğik çizgi (/)","Kısa çizgi (-)","İki nokta (:)","Virgül (,)"]),
 Y("egik","İki dizeyi eğik çizgiyle yan yana yazınız: “Dünya döner” ve “Zaman geçer”",["Dünya döner / Zaman geçer"]),
 M("anafikir","Türkiye’nin ilk astronotlarından biri kimdir?",["Alper Gezeravcı","Cahit Arf","Piri Reis","Jale İnan"]),
 M("anafikir","Dünya’nın kendi ekseni etrafında dönmesi neye yol açar?",["Gece ve gündüze","Mevsimlere","Gelgite","Depreme"]),
 M("tur","“Dünya ve Zaman” ile “Zeynir ve Peytin” şiirlerinin farkı nedir?",["Biri bilim ve doğayı, diğeri arkadaşlığı anlatır.","İkisi de savaşı anlatır.","İkisi de masaldır.","İkisi de haberdir."]),
 T("siir","Şiirde dizelerin okunurken duyguya uygun tonlanması anlamı güçlendirir.",true),
 T("kesme","“Ay’a ilk ayak basan insan” sözünde “Ay” gök cismi olduğu için büyük harfle yazılmıştır.",true),
 A("sanat","En sevdiğin mevsimi anlatan iki cümle yaz. Birinde benzetme, diğerinde kişileştirme kullan.",[
   [4,"Benzetme kullanmak (gibi, sanki, kadar)",["=gibi","sanki","kadar","benzer"]],
   [4,"Kişileştirme kullanmak (cansız varlığa insan özelliği vermek)",["gulumse","agla","fisilda","uyan","uyu","konus","selamla","sarki soyle","dans","kos","bak"]],
   [2,"Mevsimden söz etmek",["ilkbahar","bahar","yaz","sonbahar","kis"]]],
  "İlkbaharda çiçekler rengârenk bir halı gibi yeri kaplar. Güneş sabahları pencereme gülümser.")
]};

EK.t5m2 = {konular:["metin","unsur","anafikir","ozet","kisaltma"], sorular:[
 M("unsur","“Sesli Asistan” içeriğinin kişi ve varlık kadrosunda hangisi yoktur?",["Kuşçu Baba","Can","Aslı","Lugit"]),
 M("unsur","Lugit nedir?",["Sesli asistan cihazı","Can’ın köpeği","Bir oyun","Bir okul"]),
 M("metin","Can’ın sesli asistanla tanışması hikâyenin hangi bölümüdür?",["Serim","Düğüm","Çözüm","Sonuç"]),
 M("metin","Can’ın arkadaşlarını ihmal etmesi ve hastalandığında asistana ulaşamaması hangi bölümdedir?",["Düğüm","Serim","Çözüm","Giriş"]),
 M("metin","Aslı ve Mert’in Can’ı yalnız bırakmaması hangi bölümdedir?",["Çözüm","Serim","Düğüm","Başlık"]),
 M("anafikir","İçeriğin ana fikri hangisidir?",["Teknoloji yararlı olsa da gerçek arkadaşlığın yerini tutamaz.","Sesli asistanlar her sorunu çözer.","Hasta olunca dışarı çıkılmamalıdır.","Robotlar insanlardan akıllıdır."]),
 M("sozvar","“Empati” ne demektir?",["Kendini başkasının yerine koyarak onu anlamak","Başkasını kıskanmak","Bir cihazı kullanmak","Hızlı düşünmek"]),
 M("sozvar","“Asistan” kelimesinin bu içerikteki anlamı nedir?",["Yardım eden kişi ya da program","Doktor","Öğretmen","Satıcı"]),
 M("ozet","Hangisi içeriğin önemli olaylarından biridir?",["Can’ın asistana bağlanıp arkadaşlarından uzaklaşması","Can’ın kısa bir günlük konuşma yapması","Asistana havayı sorması","Can’ın kahvaltı etmesi"]),
 M("karakter","Can’ın yaptığı hata nedir?",["Teknolojiyi dengesiz kullanıp arkadaşlarını ihmal etmesi","Ders çalışması","Arkadaşlarına yardım etmesi","Spor yapması"]),
 M("siir","Her dizesi bir kelimenin harfleriyle başlayan şiire ne ad verilir?",["Akrostiş","Nakarat","Dörtlük","Masal"]),
 M("kisaltma","Hangisinin yazımı doğrudur?",["TRT’ye","TRT’ya","TRT’e","TRT ye"]),
 M("kisaltma","Hangisinin yazımı doğrudur?",["NATO’dan","NATO’den","NATO’ten","NATO dan"]),
 M("kisaltma","Hangisinin yazımı doğrudur?",["5 kg’dan","5 kg’den","5 kg’ten","5 kgdan"],"Küçük harfli kısaltmalarda ek, kısaltmanın okunuşuna (kilogramdan) göre getirilir."),
 M("kisaltma","Hangisinin yazımı doğrudur?",["TTK’nin","TTK’nın","TTK’nun","TTK’nün"],"Harf harf okunan kısaltmaya (te-te-ke) son harfin okunuşuna göre ek getirilir."),
 M("kaynastirma","“sorusu” kelimesinde hangi kaynaştırma ünsüzü vardır?",["s","y","ş","n"]),
 M("unludusme","Hangisinde ünlü düşmesi vardır?",["omzumuza","odağına","biricik","vermeye"]),
 M("unluture","“biricik” kelimesinde hangi ses olayı vardır?",["Ünlü türemesi","Ünsüz yumuşaması","Ünlü düşmesi","Ünsüz türemesi"]),
 M("yumusama","“odak + -ı” birleşince nasıl yazılır?",["odağı","odakı","odağa","odagı"]),
 T("anafikir","Lugit’in gerçek hayattaki asistanlardan daha gelişmiş gösterilmesi, içeriğin gerçekçi olmayan bir yönüdür.",true),
 A("anafikir","Teknolojik gelişmeler arkadaşlık ilişkilerini nasıl etkiler? Görüşünü “çünkü” ile gerekçelendirerek yaz.",[
   [3,"Bir görüş belirtmek",["olumlu","olumsuz","etkiler","zarar","yarar","uzaklas","yakinlas","azal","artir"]],
   [4,"Görüşünü “çünkü” ile gerekçelendirmek",["cunku"]],
   [3,"Dengeli kullanım ya da yüz yüze iletişimden söz etmek",["denge","yuz yuze","sinir","sure","bulus","arkadas","oyun"]]],
  "Teknolojik gelişmeler arkadaşlıkları bazen olumsuz etkiler. Çünkü insanlar yüz yüze buluşmak yerine ekrana bakarak vakit geçirir. Teknolojiyi dengeli kullanırsak arkadaşlıklarımız zarar görmez.")
]};

EK.t5m3 = {konular:["dgy","ozet","anafikir","kelimeanlam","egik"], sorular:[
 M("anafikir","“Bilimin İçinde Doğa Var” metninin ana fikri hangisidir?",["Doğa, bilim ve teknolojiye ilham kaynağıdır.","Hayvanlar insanlardan zekidir.","Teknoloji doğaya zarar vermez.","Bilim insanları doğayı sevmez."]),
 M("sozvar","“Biyomimetik” nedir?",["Doğayı inceleyerek sorunlara çözüm üreten bilim dalı","Hayvanları tedavi eden bilim dalı","Gezegenleri inceleyen bilim dalı","Bir tür robot"]),
 M("kelimeanlam","“Biyomimetik” kelimesi nasıl bir anlam taşır?",["Terim anlam","Mecaz anlam","Yansıma","İkileme"]),
 M("anafikir","Yalıçapkını kuşunun gagası hangi buluşa ilham olmuştur?",["Hızlı trenin burun yapısı","Helikopter","Cırt cırt bant","Planör"]),
 M("anafikir","Cırt cırt bantlara hangi bitki ilham olmuştur?",["Pıtrak","Gül","Papatya","Kaktüs"]),
 M("anafikir","Yusufçuk (kız böceği) hangi buluşla ilişkilendirilir?",["Helikopterin havada dengede durması","Hızlı tren","Denizaltı","Yapıştırıcı"]),
 M("anafikir","Salyangozdan esinlenerek geliştirilen ürün hangisidir?",["Yapıştırıcı","Uçak kanadı","Tren","Bilgisayar"]),
 M("dgy","“Örneğin albatros kuşu, planörlerin tasarımına ilham olmuştur.” cümlesinde hangi yol kullanılmıştır?",["Örnekleme","Tanımlama","Karşılaştırma","Sayısal veri"]),
 M("dgy","“Biyomimetik, doğayı taklit ederek çözüm üreten bilim dalıdır.” cümlesinde hangi yol kullanılmıştır?",["Tanımlama","Örnekleme","Tanık gösterme","Benzetme"]),
 M("dgy","Bir bilim insanının sözünü aktararak düşünceyi desteklemek hangi yoldur?",["Tanık gösterme","Benzetme","Tanımlama","Örnekleme"]),
 M("ozet","Özet yazarken ilk adım hangisidir?",["Önemli ve önemsiz bilgileri ayırmak","Metni olduğu gibi kopyalamak","Başlığı değiştirmek","Yeni bilgiler eklemek"]),
 M("ozet","Metnin anahtar kelimelerinden biri hangisi olabilir?",["doğa","futbol","tatil","yemek"]),
 M("egik","“sev-” yazımındaki kısa çizgi neyi gösterir?",["Bunun bir fiil kökü olduğunu","Cümlenin bittiğini","Bir soru olduğunu","Eğik çizgi yerine kullanıldığını"]),
 M("egik","Kısa çizgi hangi amaçla kullanılır?",["Kök ile eki ayırmak için","Cümle sonunda","Soru sormak için","Hitaptan sonra"]),
 M("egik","Hangisinde kısa çizgi doğru kullanılmıştır?",["çocuk-lar","çocuk/lar","çocuk:lar","çocuk,lar"]),
 Y("egik","Kök ile eki kısa çizgiyle ayırarak yazınız: “bilgi”",["bil-gi"]),
 M("yapcek","“sevgi” kelimesindeki “-gi” eki hangi ektir?",["Yapım eki","Çekim eki","Soru eki","Bağlaç"]),
 T("anafikir","Bir buluş yaygınlaşmadan önce denenip test edilir.",true),
 T("dgy","Bir metinde aynı anda birden fazla düşünceyi geliştirme yolu kullanılabilir.",true),
 A("dgy","Doğadaki bir canlıdan esinlenen bir buluş hayal et. Buluşunu bir tanımlama ve bir örnekleme cümlesiyle anlat.",[
   [4,"Buluşu tanımlamak (... bir araçtır / ... demektir)",["aractir","cihazdir","urundur","demektir","denir","~(dır|dir|dur|dür|tır|tir|tur|tür)\\b"]],
   [3,"Örnekleme yapmak (örneğin, mesela)",["ornegin","mesela","ornek"]],
   [3,"Esinlenilen canlıyı belirtmek",["kus","ari","karinca","orumcek","kelebek","balik","bitki","agac","yaprak","bocek","yunus","kertenkele","bukalemun","salyangoz","kedi"]]],
  "Kelebek Çatı, kelebek kanadından esinlenen ve güneş ışığını yansıtan bir çatı kaplamasıdır. Örneğin yazın evlerin çatısına kaplanırsa evler daha serin kalır.")
]};

EK.t5m4 = {konular:["unsur","anlam","ozet","tur","ozneyuklem"], sorular:[
 M("unsur","“Bu Festival Bir Başka” metninde Ali ile Ada hangi festivale giderler?",["TEKNOFEST","Kitap fuarı","Müzik festivali","Film festivali"]),
 M("unsur","Metindeki olay hangi gün geçer?",["Cumartesi","Pazartesi","Çarşamba","Cuma"]),
 M("unsur","Metnin kişi kadrosunda hangisi vardır?",["Kadın astronot","Kuşçu Baba","Lugit","Piri Reis"]),
 M("cikarim","Ali’nin anne babası gitmeseydi ne olurdu?",["Ali ve Ada festivale gidemezdi.","Festival ertelenirdi.","Astronot gelmezdi.","Roket gösterisi yapılmazdı."]),
 M("ozet","Hangisi metnin önemsiz olaylarından biridir?",["Kuyrukta beklemek","Festivale gitmek","Astronotla karşılaşmak","Roket gösterisini izlemek"]),
 M("sanat","Metinde insan dışındaki varlıkların konuşturulması hangi söz sanatıdır?",["Konuşturma (kişileştirme)","Benzetme","Abartma","Tanık gösterme"]),
 M("deyim","“Kıymet bilmek” ne demektir?",["Bir şeyin değerini anlamak","Fiyat sormak","Bir şeyi kaybetmek","Hediye vermek"]),
 M("anlam","Hangi cümlede şart anlamı vardır?",["Uçaklar icat edilmeseydi uzak yolculuklar çok zor olurdu.","Uçaklar icat edildiği için hızlı gidiyoruz.","Uçak görmek üzere festivale gittik.","Uçak, trenden daha hızlıdır."]),
 M("anlam","“TEKNOFEST hafta içinde olsaydı Ali katılamazdı.” cümlesinde Ali’nin katılamamasının şartı nedir?",["Festivalin hafta içinde olması","Ali’nin hasta olması","Hava durumu","Biletlerin bitmesi"]),
 M("ozneyuklem","“Ben de bu gösteriyi çok merak ___.” Boşluğa hangisi gelmelidir?",["ettim","ettik","etti","ettiler"]),
 M("ozneyuklem","“Biz roket gösterisini sabırsızlıkla ___.” Boşluğa hangisi gelmelidir?",["bekledik","bekledim","bekledi","beklediler"]),
 M("ozneyuklem","Hangi cümlede özne-yüklem uyumu bozuktur?",["Ali ve ben festivale gitti.","Ben eve döndüm.","Onlar uçağı izlediler.","Sen de geldin."]),
 M("tur","Kaymakama okul festivali için yazılan davet yazısı hangi türdedir?",["Resmî mektup (davet yazısı)","Masal","Şiir","Fabl"]),
 M("tur","Davet yazısında hangisi mutlaka bulunmalıdır?",["Tarih, yer ve etkinliğin adı","Bir masal kahramanı","Uyaklı dizeler","Bir atasözü"]),
 M("gorsel","Bir bilgilendirme görselinde sayıların ve grafiklerin görevi nedir?",["Bilgiyi kısa ve anlaşılır göstermek","Metni süslemek dışında görevi yoktur","Okuru yanıltmak","Başlığın yerini tutmak"]),
 M("ozneyuklem","“O, festivalde bir astronotla tanıştı.” cümlesinde “o” hangi görevdedir?",["Özne olan kişi zamiri","Sıfat","Bağlaç","Yüklem"]),
 T("ozneyuklem","“Ada ile Ali gösteriyi izledi.” cümlesinde özne iki kişi olduğu için “izlediler” de denebilir.",true),
 Y("ozneyuklem","Özne-yüklem uyumunu düzelterek yazınız: “Ben ve kardeşim festivale gitti.”",["Ben ve kardeşim festivale gittik."]),
 A("anlam","“... olmasaydı ...” kalıbıyla, hayatımızı kolaylaştıran bir buluşla ilgili iki şart cümlesi yaz.",[
   [5,"“-saydı/-seydi” ile şart cümlesi kurmak",["~(saydı|seydi|sa|se)\\b","olmasaydi","edilmeseydi","bulunmasaydi"]],
   [3,"Bir buluş adı vermek",["telefon","ampul","elektrik","ucak","tren","bilgisayar","internet","araba","tekerlek","buzdolabi","asi","radyo","televizyon"]],
   [2,"İki cümle yazmak",["~[.!?].+[.!?]"]]],
  "Ampul icat edilmeseydi geceleri mum ışığında ders çalışırdık. Telefon olmasaydı uzaktaki akrabalarımızla konuşamazdık.")
]};

/* ===================== 6. TEMA ===================== */
EK.t6m1 = {konular:["dgy","tur","karakter","gorsel","deyim"], sorular:[
 M("tur","Sümeyye Boyacı’nın hayatını ve başarılarını anlatan metin hangi türe yakındır?",["Biyografi (yaşam öyküsü)","Masal","Fabl","Şiir"]),
 M("unsur","Sümeyye Boyacı hangi spor dalında başarılı olmuştur?",["Yüzme","Okçuluk","Güreş","Satranç"]),
 M("karakter","Sümeyye Boyacı’yı en iyi anlatan özellik hangisidir?",["Azimli ve kararlı olması","Çabuk vazgeçmesi","Tembel olması","Kıskanç olması"]),
 M("karakter","Sümeyye’nin resim, ebru, yüzme gibi farklı alanlarda kendini geliştirmesi hangi özelliğini gösterir?",["Yaratıcılığını ve çok yönlülüğünü","Sabırsızlığını","Korkaklığını","Bencilliğini"]),
 M("deyim","“Aklının ucundan bile geçmemek” deyiminin anlamı nedir?",["Hiç düşünmemek, akla hayale gelmemek","Çok düşünmek","Bir şeyi unutmak","Akıllıca davranmak"]),
 M("deyim","“Dünyaya gelmek” deyiminin anlamı nedir?",["Doğmak","Dünyayı gezmek","Yeryüzüne inmek","Ünlü olmak"]),
 M("deyim","“Hayata gözlerini açmak” ifadesi hangi deyimle aynı anlamdadır?",["dünyaya gelmek","göz atmak","gözden düşmek","göz göze gelmek"]),
 M("dgy","“2019’da Londra’daki şampiyonada saniyenin onda üçüyle ikinci oldu.” cümlesinde hangi yol kullanılmıştır?",["Sayısal verilerden yararlanma","Tanımlama","Benzetme","Tanık gösterme"]),
 M("dgy","Sayısal verilerin bu metne katkısı nedir?",["Metni daha açık ve inandırıcı yapar.","Metni masala dönüştürür.","Metni kısaltır.","Metni şiirleştirir."]),
 M("gorsel","Metindeki fotoğrafların görevi nedir?",["Anlamı desteklemek ve olayları somutlaştırmak","Metni uzatmak","Okuru şaşırtmak","Başlığın yerine geçmek"]),
 M("virgul","Ret, kabul ya da teşvik bildiren kelimelerden sonra hangi işaret kullanılır?",["Virgül","İki nokta","Eğik çizgi","Kısa çizgi"]),
 M("ikinokta","Açıklama ya da örnek verilecek sözden önce hangi işaret kullanılır?",["İki nokta","Virgül","Eğik çizgi","Kısa çizgi"]),
 M("egik","“Kitap-lık” yazımında kullanılan işaret hangisidir?",["Kısa çizgi","Eğik çizgi","İki nokta","Virgül"]),
 M("egik","“Güneş doğar / Kuşlar uçar” yazımında kullanılan işaret neyi ayırır?",["Yan yana yazılan dizeleri","Kök ile eki","Hitabı","Sıralı cümleleri"]),
 Y("ikinokta","İki noktayı doğru yere koyarak yazınız: “Şunu unutma başarı sabırla kazanılır.”",["Şunu unutma: Başarı sabırla kazanılır.","Şunu unutma: başarı sabırla kazanılır."]),
 M("anafikir","Engelli bireylerin karşılaştığı sorunlara çözüm olarak hangisi önerilebilir?",["Rampaların önüne araç park etmemek ve farkındalığı artırmak","Rampaları kaldırmak","Engelli tuvaletlerini kilitlemek","Bu konuyu hiç konuşmamak"]),
 M("anafikir","Paralimpik oyunlar nedir?",["Engelli sporcuların katıldığı uluslararası yarışmalar","Yalnızca çocukların katıldığı oyunlar","Satranç turnuvası","Okul şenliği"]),
 T("karakter","Sümeyye Boyacı’nın hikâyesi, engellerin azimle aşılabileceğini gösterir.",true),
 A("karakter","Sümeyye Boyacı’dan öğrendiğin bir ilkeyi slogan gibi bir cümleyle yaz ve kendi hayatından bir örnekle açıkla.",[
   [3,"Kısa, akılda kalıcı bir ilke ya da slogan yazmak",["vazgec","azim","basar","engel","calis","pes etme","hedef","kararli"]],
   [4,"Kendi hayatından örnek vermek",["ben de","benim","~\\b(ben|bana|benim)\\b","ornegin","bir gun","gecen"]],
   [3,"Sümeyye Boyacı ile bağlantı kurmak",["sumeyye","yuzme","sampiyon","boyaci"]]],
  "“Azmini kaybetme, engelleri aş!” Sümeyye Boyacı yüzmeyi azmiyle öğrendi. Ben de matematikte zorlanınca vazgeçmedim; her gün biraz çalıştım ve notlarım yükseldi.")
]};

EK.t6m2 = {konular:["unsur","metin","ozet","karakter","tur"], sorular:[
 M("unsur","“Dedemin Kırmızı Mızıkası” metninin kişileri arasında kimler vardır?",["Turna, dedesi ve kasaba çocukları","Ali, Ada ve astronot","Can, Aslı ve Mert","Akın, Hayri ve Mert"]),
 M("unsur","Dede mızıkasını genellikle ne zaman çalar?",["Yaz akşamları","Kış sabahları","Bayram günleri","Gece yarısı"]),
 M("unsur","Dede mızıkasını nerede çalardı?",["Erik ağacının altında","Okulun bahçesinde","Bir sahnede","Camide"]),
 M("karakter","Dedenin mızıkasını satmasının sebebi nedir?",["Çocukları mutlu etmek","Yeni bir mızıka almak","Mızıkadan sıkılmak","Kasabadan taşınmak"]),
 M("karakter","Dedenin bu davranışı hangi değeri gösterir?",["Fedakârlık","Bencillik","Kıskançlık","Savurganlık"]),
 M("metin","Dedenin mızıkasını sattığının anlaşıldığı bölüm hangisidir?",["Düğüm","Serim","Çözüm","Başlık"]),
 M("metin","Kasabalıların mızıkayı geri alması hangi bölümdedir?",["Çözüm","Serim","Düğüm","Giriş"]),
 M("ozet","Turna’nın dedesinden öğrendiği şey nedir?",["Kuşları ve ağaçları dinlemeyi","Yüzmeyi","Harita çizmeyi","Bisiklet sürmeyi"]),
 M("sozvar","“Kulak vermek” deyiminin anlamı nedir?",["Dikkatle dinlemek","Kulağını göstermek","Duymazdan gelmek","Fısıldamak"]),
 M("sozvar","“Hikmet” kelimesinin anlamı nedir?",["Öğüt verici, bilgece söz","Kısa şarkı","Ağız mızıkası","Komik fıkra"]),
 M("sozvar","“Klasik” kelimesi “klasik bir eser” sözünde ne anlama gelir?",["Değerini yitirmeyen, zamana dayanan","Çok yeni","Kısa","Sıkıcı"]),
 M("anafikir","Barış Manço şarkılarında hangi söz varlıklarını sık kullanmıştır?",["Deyim ve atasözlerini","Yabancı kelimeleri","Bilimsel terimleri","Kısaltmaları"]),
 M("anafikir","Neşet Ertaş ile Barış Manço’nun ortak yönü hangisidir?",["Türkçenin zenginliğini eserlerinde kullanmaları","Aynı enstrümanı çalmaları","Aynı şehirde doğmaları","Yalnızca çocuk şarkısı yapmaları"]),
 M("tur","Hayvanların konuşturularak ders verildiği kısa hikâyelere ne ad verilir?",["Fabl","Biyografi","Haber","Gezi yazısı"]),
 M("tur","Fablın sonunda genellikle ne bulunur?",["Bir ders ya da öğüt","Bir haber","Bir tarif","Sayısal veriler"]),
 M("ozet","Bir hikâyeyi özetlemek için hangi cümleler seçilmelidir?",["Olay örgüsünü ilerleten önemli cümleler","En uzun cümleler","Yalnızca diyaloglar","Betimleme cümleleri"]),
 M("karakter","Dedenin gerçeği çocuklardan gizlemesi hakkında hangisi söylenebilir?",["Çocukları üzmemek için yapmıştır.","Çocuklara kızdığı için yapmıştır.","Mızıkayı sevmediği için yapmıştır.","Kasabadan ayrılmak istediği için yapmıştır."]),
 T("metin","Hikâyenin serim bölümünde dedenin yaz akşamları mızıka çaldığı anlatılır.",true),
 A("tur","Liderlik özelliklerini anlatan kısa bir fabl yaz: Hayvan kahramanlar olsun ve sonunda bir ders çıkarılsın.",[
   [3,"Hayvan kahramanlar kullanmak",["aslan","baykus","tavsan","kartal","karinca","ari","tilki","kurt","ayi","kaplumbaga","fil","sincap","kedi","kopek"]],
   [4,"Bir olay anlatmak",["bir gun","~(di|dı|du|dü|ti|tı|tu|tü|mış|miş|muş|müş)\\b"]],
   [3,"Sonunda bir ders/öğüt vermek",["ders","ogut","anladi","ogrendi","birlik","yardim","akil","cesaret","boylece"]]],
  "Bir gün ormanda fırtına çıktı. Aslan gücüyle ağaçları tuttu, baykuş aklıyla güvenli bir mağara buldu, tavşan hızıyla herkese haber verdi. Fırtına geçince hayvanlar anladı ki iyi bir lider herkesin yeteneğini birleştirir.")
]};

EK.t6m3 = {konular:["ozet","karakter","metin","anafikir","dgy"], sorular:[
 M("anafikir","Jale İnan kimdir?",["Türkiye’nin ilk kadın arkeoloğu","İlk kadın pilot","Bir şair","Bir yüzücü"]),
 M("unsur","Jale İnan arkeoloji eğitimini nerede almıştır?",["Almanya’da","Mısır’da","Norveç’te","Japonya’da"]),
 M("cikarim","Jale İnan’ın karşılaştığı ilk engel neydi?",["Türkiye’de o yıllarda arkeoloji bölümü olmaması","Para bulamaması","Hasta olması","Ailesinin karşı çıkması"]),
 M("unsur","Jale İnan’ın yönettiği kazılardan biri hangisidir?",["Perge","Göbeklitepe","Truva","Efes"]),
 M("anafikir","“Yorgun Herakles” heykeliyle ilgili hangisi doğrudur?",["Heykelin bir parçası yurt dışındaydı, sonra Türkiye’ye geri getirildi.","Heykel hiç bulunamadı.","Heykel Almanya’da yapıldı.","Heykel tek parçadır."]),
 M("ozet","Olayları zaman sırasına koyarken hangi sözcükler kullanılır?",["önce, sonra, ardından, sonunda","ama, fakat","çünkü, zira","gibi, sanki"]),
 M("ozet","Jale İnan’ın hayatındaki olaylar hangi sırayla gerçekleşmiştir?",["Merak – eğitim – kazılar – müze çalışmaları","Müze – merak – eğitim – kazı","Kazı – eğitim – merak – müze","Eğitim – müze – merak – kazı"]),
 M("karakter","Jale İnan’ın liderlik özelliği olarak hangisi gösterilebilir?",["Kararlılık ve azim","Sabırsızlık","Kıskançlık","Çekingenlik"]),
 M("metin","“Türkiye’nin ilk kadın arkeoloğu kimdir?” sorusunun cevabı metnin hangi bölümündedir?",["Giriş","Gelişme","Sonuç","Başlık"]),
 M("metin","“Jale İnan hangi müzelerin kurulmasına ön ayak olmuştur?” sorusunun cevabı hangi bölümdedir?",["Gelişme","Giriş","Sonuç","Özet"]),
 M("sozvar","“Kazı” kelimesi arkeolojide ne demektir?",["Eski eserleri bulmak için toprağı bilimsel yöntemle kazma","Tarlayı sürme","Kuyu açma","Maden çıkarma"]),
 M("sozvar","“Restoratör” kimdir?",["Eski eserleri onaran uzman","Lokanta sahibi","Harita çizen","Gemi kaptanı"]),
 M("anafikir","Hangisi geçmiş uygarlıkları inceleyen mesleklerden biri değildir?",["Pilot","Arkeolog","Tarihçi","Antropolog"]),
 M("bakis","“Yorgun Herakles” bölümünü müze ziyaretçisinin ağzından anlatırsak hangi cümle uygun olur?",["Müzeye girdiğimde heykelin iki parçasının birleştiğini gördüm.","Heykel müzeye getirildi.","Ziyaretçiler heykele baktı.","Jale İnan çalıştı."]),
 M("dgy","“Kültepe’de bulunan çıngırak yaklaşık 4000 yıllıktır.” cümlesinde hangi yol kullanılmıştır?",["Sayısal veri","Benzetme","Tanımlama","Tanık gösterme"]),
 T("anafikir","İçerikte müzik ve ses efektleri, duyguyu güçlendirmek için kullanılır.",true),
 T("ozet","Jale İnan eğitim almasaydı kazılarda başarılı olamazdı; bu olaylar birbirine bağlıdır.",true),
 Y("ozet","Boşluğa uygun sıra sözcüğünü yazınız: “Jale İnan ___ Almanya’da eğitim aldı, ardından kazılara katıldı.”",["önce"]),
 A("ozet","Bir arkeoloğun bir eseri bulup müzeye kazandırma sürecini “önce, ardından, sonra, sonunda” sözcüklerinden en az üçünü kullanarak anlat.",[
   [5,"Sıra bildiren sözcüklerden en az üçünü kullanmak",["once","ardindan","sonra","sonunda","en son"],3],
   [3,"Arkeoloji ile ilgili adımlar yazmak",["kazi","topra","bul","temizle","incele","onar","muze","sergi"]],
   [2,"Tam cümlelerle yazmak",["~[.!?].+[.!?]"]]],
  "Önce arkeolog kazı alanını belirler. Ardından toprağı dikkatle kazarak eseri bulur. Sonra eseri temizleyip inceler. Sonunda eser onarılır ve müzede sergilenir.")
]};

EK.t6m4 = {konular:["tur","ozet","anlam","karakter","anafikir"], sorular:[
 M("anafikir","Piri Reis’in denizcilik bilgilerini topladığı ünlü eseri hangisidir?",["Kitab-ı Bahriye","Dîvânu Lugâti’t-Türk","Cihannüma","Seyahatname"]),
 M("anafikir","Piri Reis denizciliğe kimin yanında başlamıştır?",["Kemal Reis","Barbaros Hayrettin Paşa","Turgut Reis","Kâtip Çelebi"]),
 M("anafikir","Piri Reis’in en ünlü haritası hangisidir?",["1513’te çizdiği dünya haritası","İstanbul şehir planı","Bir hazine haritası","Ay haritası"]),
 M("anafikir","Kâtip Çelebi’nin ünlü coğrafya eseri hangisidir?",["Cihannüma","Kitab-ı Bahriye","Seyahatname","Nutuk"]),
 M("tur","Piri Reis’in hayatını anlatan metin hangi türe yakındır?",["Biyografi","Fabl","Masal","Şiir"]),
 M("karakter","Piri Reis’in liderlik özelliklerinden biri değildir:",["Tembellik","Merak","Araştırmacılık","Azim"]),
 M("cikarim","Piri Reis bugün yaşasaydı hangi mesleği yapması beklenirdi?",["Harita mühendisi ya da deniz bilimci","Aşçı","Terzi","Futbolcu"]),
 M("ozet","Hangisi Piri Reis’in hayatındaki önemli olaylardan biridir?",["Kitab-ı Bahriye’yi yazması","Bir gün balık tutması","Bir arkadaşıyla sohbet etmesi","Bir gün geç uyanması"]),
 M("gorsel","Denizcilerin telsiz olmadan haberleşmek için kullandığı araç hangisidir?",["Kod bayrakları","Güvercin","Davul","Mektup"]),
 M("baglac","Hangisi olumsuzluk bildiren bir söz değildir?",["sanki","maalesef","asla","ne yazık ki"]),
 M("baglac","Daveti arkadaşını kırmadan reddetmek için hangisi uygundur?",["Maalesef bugün gelemem ama başka bir gün çok isterim.","Asla gelmem!","Hayır, istemiyorum.","Bana bir daha sorma."]),
 M("anlam","“Naim Süleymanoğlu sanki bir dev gibi halteri kaldırdı.” cümlesinde hangi ifadeler benzerlik bildirir?",["sanki, gibi","dev, halter","kaldırdı, bir","Naim, dev"]),
 M("anlam","Hangisi benzerlik bildiren bir söz varlığıdır?",["benzer şekilde","ne yazık ki","asla","çünkü"]),
 M("anafikir","Cahit Arf hangi alanda çalışmalar yapmıştır?",["Matematik","Denizcilik","Arkeoloji","Müzik"]),
 M("anafikir","Naim Süleymanoğlu’nun lakabı nedir?",["Cep Herkülü","Deniz Kurdu","Kara Kartal","Altın Kalp"]),
 M("anlam","“Çok okuyan mı bilir, çok gezen mi?” sorusuna cevap verirken düşüncemizi desteklemek için ne yapmalıyız?",["Gerekçe ve örnek sunmalıyız.","Yalnızca evet demeliyiz.","Konuyu değiştirmeliyiz.","Karşımızdakini susturmalıyız."]),
 T("anafikir","Kâtip Çelebi’nin kütüphanesi, padişahınkinden sonra İstanbul’un en geniş kütüphanesiydi.",true),
 Y("kesme","Yazım yanlışını düzelterek yazınız: “Piri reisin haritası çok ünlüdür.”",["Piri Reis’in haritası çok ünlüdür."]),
 A("anlam","“Çok okuyan bilir” ya da “çok gezen bilir” görüşlerinden birini seç ve bir gerekçe ile bir örnek vererek savun.",[
   [3,"Bir görüş seçmek",["okuyan","gezen"]],
   [4,"Görüşünü gerekçelendirmek",["cunku","zira","bu yuzden","nedeniyle"]],
   [3,"Örnek vermek",["ornegin","mesela","piri reis","katip celebi","kitap","seyahat","gezi"]]],
  "Bence çok gezen bilir. Çünkü insan gördüğü yerleri ve insanları daha iyi anlar. Örneğin Piri Reis farklı denizleri gezdiği için doğru haritalar çizebilmiştir.")
]};

/* ---------- Ekleri metinlere birleştir ---------- */
TEMALAR.forEach(function(t){ t.metinler.forEach(function(m){
  var e = EK[m.id]; if (!e) return;
  e.konular.forEach(function(k){ if (m.konular.indexOf(k) < 0) m.konular.push(k); });
  m.sorular = m.sorular.concat(e.sorular);
  m.sorular.forEach(function(q){ if (m.konular.indexOf(q.k) < 0) m.konular.push(q.k); });
});});
/* ===== OYUN BANKASI: kısa, hızlı oyun soruları (konuya göre) ===== */
/* O(konu, kısa yönerge, doğru, [yanlışlar]) */
var OYUN = [];
function O(k, q, a, w) { OYUN.push({ k: k, q: q, a: a, w: w }); }

/* Noktalama */
O("virgul","Virgülü doğru olanı seç","Evet, geliyorum.",["Evet geliyorum, .","Evet geliyorum."]);
O("virgul","Virgülü doğru olanı seç","O, çok çalışkan.",["O çok, çalışkan.","O çok çalışkan,"]);
O("virgul","Virgülü doğru olanı seç","Ali, buraya gel!",["Ali buraya, gel!","Ali buraya gel,"]);
O("virgul","Virgülü doğru olanı seç","Elma, armut aldım.",["Elma armut, aldım.","Elma armut aldım,"]);
O("virgul","Virgülü doğru olanı seç","Hayır, gelemem.",["Hayır gelemem,","Hayır gele, mem."]);
O("virgul","Virgülü doğru olanı seç","Peki, gidelim.",["Peki gidelim,","Pe, ki gidelim."]);
O("ikinokta","İki noktası doğru olanı seç","Şunu unutma: Sabret.",["Şunu: unutma sabret.","Şu: nu unutma."]);
O("ikinokta","İki noktası doğru olanı seç","Ayşe: Geliyor musun?",["Ayşe Geliyor: musun?","Ayşe geliyor mu: sun?"]);
O("ikinokta","İki noktası doğru olanı seç","Aldıklarım: kalem, silgi",["Aldıklarım kalem: silgi","Aldık: larım kalem"]);
O("unlem","Sonuna ne gelir? “Ne güzel bir gün”","!",["?","."]);
O("unlem","Sonuna ne gelir? “Saat kaç”","?",["!",":"]);
O("unlem","Sonuna ne gelir? “Okula erken gittim”",".",["?","!"]);
O("unlem","Sonuna ne gelir? “Eyvah, geç kaldım”","!",["?",":"]);
O("unlem","Sonuna ne gelir? “Bu kitabı okudun mu”","?",["!","."]);
O("egik","Dizeleri ayıran işaret","/",["-",":"]);
O("egik","Kök ile eki ayıran işaret","-",["/",","]);
O("egik","Doğru yazılanı seç","kitap-lık",["kitap/lık","kitap:lık"]);
O("egik","Doğru yazılanı seç","Dünya döner / Zaman geçer",["Dünya döner - Zaman geçer","Dünya döner : Zaman geçer"]);

/* Yazım */
O("dede","Doğru yazılanı seç","Sen de gel.",["Sende gel."]);
O("dede","Doğru yazılanı seç","Kitap evde kaldı.",["Kitap ev de kaldı."]);
O("dede","Doğru yazılanı seç","Ben de okudum.",["Bende okudum."]);
O("dede","Doğru yazılanı seç","Okulda tören var.",["Okul da tören var."]);
O("dede","Doğru yazılanı seç","Haberi de okudum.",["Haberide okudum."]);
O("dede","Doğru yazılanı seç","Parkta oynadık.",["Park ta oynadık.","Parkda oynadık."]);
O("dede","Doğru yazılanı seç","Annem de geldi.",["Annemde geldi."]);
O("dede","Doğru yazılanı seç","Ülkende kar var mı?",["Ülken de kar var mı?"]);
O("ki","Doğru yazılanı seç","Masadaki kalem",["Masada ki kalem"]);
O("ki","Doğru yazılanı seç","Duydum ki geliyormuş.",["Duydumki geliyormuş."]);
O("ki","Doğru yazılanı seç","belki",["bel ki"]);
O("ki","Doğru yazılanı seç","sanki",["san ki"]);
O("ki","Doğru yazılanı seç","Öyle yoruldum ki...",["Öyle yoruldumki..."]);
O("ki","Doğru yazılanı seç","Türkiye’deki okullar",["Türkiye’de ki okullar"]);
O("ki","Doğru yazılanı seç","Gelsin ki görsün.",["Gelsinki görsün."]);
O("ki","Doğru yazılanı seç","mademki",["madem ki"]);
O("mi","Doğru yazılanı seç","Geldin mi?",["Geldinmi?"]);
O("mi","Doğru yazılanı seç","Gelir misin?",["Gelirmisin?","Gelir mi sin?"]);
O("mi","Doğru yazılanı seç","Okudun mu?",["Okudunmu?"]);
O("mi","Doğru yazılanı seç","Güzel mi?",["Güzelmi?"]);
O("mi","Doğru yazılanı seç","Doydu mu?",["Doydumu?"]);
O("mi","Doğru yazılanı seç","Hazır mısın?",["Hazırmısın?","Hazır mı sın?"]);
O("kesme","Doğru yazılanı seç","Ankara’ya",["Ankaraya","ankara’ya"]);
O("kesme","Doğru yazılanı seç","Ali’nin",["Alinin","ali’nin"]);
O("kesme","Doğru yazılanı seç","Türkçe",["türkçe","Türk’çe"]);
O("kesme","Doğru yazılanı seç","İstanbul’da",["İstanbulda","istanbul’da"]);
O("kesme","Doğru yazılanı seç","Piri Reis’in",["Piri reis’in","Piri Reisin"]);
O("kesme","Doğru yazılanı seç","Dünya, Güneş’i döner.",["dünya, güneş’i döner."]);
O("kesme","Doğru yazılanı seç","Mehmet Âkif",["mehmet Âkif","Mehmet âkif"]);
O("kisaltma","Doğru yazılanı seç","TDK’den",["TDK’dan","TDKden"]);
O("kisaltma","Doğru yazılanı seç","TRT’ye",["TRT’ya","TRT’e"]);
O("kisaltma","Doğru yazılanı seç","NATO’dan",["NATO’den","NATO’ten"]);
O("kisaltma","Doğru yazılanı seç","5 kg’dan",["5 kg’den","5 kg’ten"]);
O("kisaltma","Doğru yazılanı seç","ASELSAN’da",["ASELSAN’de","ASELSAN’te"]);
O("kisaltma","Doğru yazılanı seç","TBMM’ye",["TBMM’ya","TBMM’e"]);
O("inceltme","Doğru yazılanı seç","hâlbuki",["halbuki"]);
O("inceltme","Doğru yazılanı seç","kâtip",["katip"]);
O("inceltme","Doğru yazılanı seç","harekât",["harekat"]);
O("inceltme","Doğru yazılanı seç","fedakâr",["fedakar"]);
O("inceltme","Doğru yazılanı seç","dükkân",["dükan","dükkan"]);

/* Yapı bilgisi */
O("kokek","Kökünü seç: “balıkçı”","balık",["balıkç","balı"]);
O("kokek","Kökünü seç: “gözlük”","göz",["gözl","gö"]);
O("kokek","Kökünü seç: “sevgi”","sev-",["sevg","se"]);
O("kokek","Kökünü seç: “yazar”","yaz-",["yaza","ya"]);
O("kokek","Kökünü seç: “kitaplık”","kitap",["kitapl","kita"]);
O("kokek","Kökünü seç: “düşünce”","düşün-",["düşü","düşünc"]);
O("kokek","Kökünü seç: “çiçekçi”","çiçek",["çiçekç","çiçe"]);
O("yapcek","Yapım eki alanı seç","gözlük",["gözler","gözüm"]);
O("yapcek","Yapım eki alanı seç","balıkçı",["balıklar","balığı"]);
O("yapcek","Yapım eki alanı seç","tuzluk",["tuzlar","tuzu"]);
O("yapcek","Çekim eki alanı seç","kitaplar",["kitaplık","kitapçı"]);
O("yapcek","Çekim eki alanı seç","evde",["evcil","evli"]);
O("yapcek","Çekim eki alanı seç","okulum",["okullu","okulsuz"]);
O("yapcek","Yapım eki alanı seç","sevgi",["sevdi","seviyor"]);
O("yapcek","Çekim eki alanı seç","geldi",["gelenek","geliş"]);

/* Ses bilgisi */
O("kaynastirma","araba + -a","arabaya",["arabaa","arabasa"]);
O("kaynastirma","anne + -i (onun annesi)","annesi",["annei","anneni"]);
O("kaynastirma","iki + -er","ikişer",["ikier","ikiyer"]);
O("kaynastirma","bu + -u","bunu",["buu","buyu"]);
O("kaynastirma","kapı + -a","kapıya",["kapıa","kapısa"]);
O("kaynastirma","Kaynaştırma ünsüzlerini seç","y, ş, s, n",["p, ç, t, k","c, d, g"]);
O("unludusme","Doğru yazılanı seç","burnu",["burunu"]);
O("unludusme","Doğru yazılanı seç","ağzı",["ağızı"]);
O("unludusme","Doğru yazılanı seç","oğlu",["oğulu"]);
O("unludusme","Doğru yazılanı seç","alnı",["alını"]);
O("unludusme","Doğru yazılanı seç","gönlü",["gönülü"]);
O("unludusme","Doğru yazılanı seç","aklı",["akılı"]);
O("unludusme","Doğru yazılanı seç","omzu",["omuzu"]);
O("unludaralma","Doğru yazılanı seç","bekliyor",["bekleyor"]);
O("unludaralma","Doğru yazılanı seç","başlıyor",["başlayor"]);
O("unludaralma","Doğru yazılanı seç","yiyor",["yeyor"]);
O("unludaralma","Doğru yazılanı seç","diyor",["deyor"]);
O("unludaralma","Doğru yazılanı seç","istiyor",["isteyor"]);
O("unludaralma","Doğru yazılanı seç","parlıyor",["parlayor"]);
O("yumusama","Doğru yazılanı seç","kitabı",["kitapı"]);
O("yumusama","Doğru yazılanı seç","ağacı",["ağaçı"]);
O("yumusama","Doğru yazılanı seç","geçidi",["geçiti"]);
O("yumusama","Doğru yazılanı seç","çocuğu",["çocuku"]);
O("yumusama","Doğru yazılanı seç","kanadı",["kanatı"]);
O("yumusama","Doğru yazılanı seç","odağı",["odakı"]);
O("benzesme","Doğru yazılanı seç","kitapçı",["kitapcı"]);
O("benzesme","Doğru yazılanı seç","mutfakta",["mutfakda"]);
O("benzesme","Doğru yazılanı seç","çalışkan",["çalışgan"]);
O("benzesme","Doğru yazılanı seç","sokaktan",["sokakdan"]);
O("benzesme","Doğru yazılanı seç","Sivas’ta",["Sivas’da"]);
O("benzesme","Doğru yazılanı seç","yaptı",["yapdı"]);
O("unluture","Doğru yazılanı seç","daracık",["darcık"]);
O("unluture","Doğru yazılanı seç","gencecik",["gençcik"]);
O("unluture","Doğru yazılanı seç","biricik",["bircik"]);
O("unluture","Doğru yazılanı seç","azıcık",["azcık"]);
O("unsuzture","Doğru yazılanı seç","hissetmek",["hisetmek"]);
O("unsuzture","Doğru yazılanı seç","affetmek",["afetmek"]);
O("unsuzture","Doğru yazılanı seç","hakkı",["hakı"]);
O("unsuzture","Doğru yazılanı seç","zannetmek",["zanetmek"]);

/* Söz varlığı ve anlatım */
O("deyim","“Göz atmak” ne demek?","kısaca bakmak",["göz kırpmak","uyumak"]);
O("deyim","“Kulak vermek” ne demek?","dikkatle dinlemek",["kulak takmak","fısıldamak"]);
O("deyim","“Gönül vermek” ne demek?","çok sevmek",["kırılmak","unutmak"]);
O("deyim","“Dünyaya gelmek” ne demek?","doğmak",["gezmek","ünlü olmak"]);
O("deyim","“Ön ayak olmak” ne demek?","öncülük etmek",["hızlı koşmak","engellemek"]);
O("deyim","“Orta yolu bulmak” ne demek?","uzlaşmak",["kaybolmak","kavga etmek"]);
O("deyim","Yolcuya ne denir?","Yolun açık olsun!",["Eline sağlık!","Gözün aydın!"]);
O("deyim","Yemek yapana ne denir?","Eline sağlık!",["Kolay gelsin!","Yolun açık olsun!"]);
O("deyim","Çalışana ne denir?","Kolay gelsin!",["Afiyet olsun!","Gözün aydın!"]);
O("yabanci","Türkçesi: “like”","beğeni",["paylaşım","yorum"]);
O("yabanci","Türkçesi: “prodüktör”","yapımcı",["oyuncu","sunucu"]);
O("yabanci","Türkçesi: “start vermek”","başlamak",["bitirmek","durmak"]);
O("yabanci","Türkçesi: “encoding”","kodlama",["kod çözme","indirme"]);
O("yabanci","Türkçesi: “online”","çevrim içi",["çevrim dışı","uzaktan"]);
O("yabanci","Türkçesi: “e-mail”","e-posta",["mesaj","ileti kutusu"]);
O("yabanci","Türkçesi: “selfie”","öz çekim",["fotoğraf albümü","kamera"]);
O("sanat","Hangisi benzetme?","Su gibi aktı.",["Ağaç güldü.","Bin kere dedim."]);
O("sanat","Hangisi kişileştirme?","Ay gülümsedi.",["Ay gibi parlak.","Ay büyüktü."]);
O("sanat","Hangisi abartma?","Bin kere söyledim!",["Bir kere söyledim.","Ay güldü."]);
O("sanat","Hangisi benzetme?","Aslan gibi güçlü",["Aslan konuştu.","Aslan koştu."]);
O("sanat","Hangisi kişileştirme?","Rüzgâr fısıldadı.",["Rüzgâr esti.","Rüzgâr gibi hızlı"]);
O("baglac","Zıtlık bildireni seç","ama",["çünkü","ardından"]);
O("baglac","Zıtlık bildireni seç","hâlbuki",["bu yüzden","sonra"]);
O("baglac","Zaman sırası bildireni seç","ardından",["fakat","zira"]);
O("baglac","Sebep bildireni seç","çünkü",["ama","sonra"]);
O("baglac","Sonuç bildireni seç","bu yüzden",["çünkü","ama"]);
O("baglac","Zıtlık bildireni seç","lakin",["ayrıca","önce"]);
O("anlam","Şart bildireni seç","Gelirsen gideriz.",["Geldiği için gittik.","Gitmek için geldi."]);
O("anlam","Amaç bildireni seç","Okumak için geldi.",["Okuduğu için geldi.","Okursa gelir."]);
O("anlam","Sebep bildireni seç","Yağmur yağdığı için ıslandık.",["Islanmak için çıktık.","Yağarsa ıslanırız."]);
O("anlam","Karşılaştırma bildireni seç","Ali, Can’dan uzun.",["Ali uzun diye geldi.","Ali gelirse."]);
O("anlam","Amaç bildireni seç","Görmek üzere geldi.",["Gördüğü için geldi.","Görürse gelir."]);
O("ozneyuklem","Doğru olanı seç","Ben ve sen gittik.",["Ben ve sen gitti.","Ben ve sen gittiler."]);
O("ozneyuklem","Doğru olanı seç","Biz bekledik.",["Biz bekledi.","Biz bekledim."]);
O("ozneyuklem","Doğru olanı seç","Ben merak ettim.",["Ben merak etti.","Ben merak ettik."]);
O("ozneyuklem","Doğru olanı seç","Onlar geldiler.",["Onlar geldim.","Onlar geldik."]);
O("metin","Kişilerin tanıtıldığı bölüm","serim",["düğüm","çözüm"]);
O("metin","Merakın en yüksek olduğu bölüm","düğüm",["serim","çözüm"]);
O("metin","Olayın sonuçlandığı bölüm","çözüm",["serim","düğüm"]);
O("metin","Bilgilendirici metnin ilk bölümü","giriş",["sonuç","gelişme"]);
O("siir","Şiirdeki her satır","dize",["paragraf","bölüm"]);
O("siir","Dört dizelik bölüm","dörtlük",["beyit","paragraf"]);
O("siir","Tekrarlanan dize","nakarat",["uyak","başlık"]);
O("siir","Dize sonu ses benzerliği","uyak",["nakarat","dörtlük"]);
O("dgy","“... demektir” hangi yol?","tanımlama",["örnekleme","benzetme"]);
O("dgy","“Örneğin ...” hangi yol?","örnekleme",["tanımlama","tanık gösterme"]);
O("dgy","“... daha büyüktür” hangi yol?","karşılaştırma",["benzetme","tanımlama"]);
O("dgy","Sayı ve yüzde kullanmak","sayısal veri",["benzetme","örnekleme"]);
O("dgy","Ünlü birinin sözünü aktarmak","tanık gösterme",["tanımlama","benzetme"]);
O("oznel","Nesnel olanı seç","Kahire Mısır’dadır.",["Kahire büyüleyicidir.","Bence en güzel şehir."]);
O("oznel","Öznel olanı seç","Bu film harika!",["Film iki saattir.","Film dün başladı."]);
O("oznel","Nesnel olanı seç","Su 100 °C’de kaynar.",["Su en güzel içecektir.","Bence su lezzetli."]);
O("oznel","Öznel olanı seç","Norveç çok güzel.",["Norveç Avrupa’dadır.","Norveç’in başkenti Oslo’dur."]);
O("tur","Hayvanlar ders veriyor","fabl",["biyografi","haber"]);
O("tur","Bir kişinin hayatı","biyografi",["masal","şiir"]);
O("tur","Gezilen yer tanıtılıyor","gezi yazısı",["fabl","günlük"]);
O("tur","Tarih atılıp gün anlatılıyor","günlük",["masal","haber"]);
O("tur","Olağanüstü olaylar var","masal",["haber","biyografi"]);
O("tur","Hitap ve imzası var","mektup",["şiir","fabl"]);
O("kelimeanlam","Zıt anlamlısı: “kolay”","zor",["basit","rahat"]);
O("kelimeanlam","Eş anlamlısı: “yurt”","vatan",["lisan","gönül"]);
O("kelimeanlam","Eş anlamlısı: “lisan”","dil",["yürek","töre"]);
O("kelimeanlam","Zıt anlamlısı: “esaret”","özgürlük",["bağımlılık","korku"]);
O("kelimeanlam","Eş anlamlısı: “nasihat”","öğüt",["yaren","evvel"]);
O("kelimeanlam","Zıt anlamlısı: “karanlık”","aydınlık",["gece","koyu"]);
O("kelimeanlam","Mecaz anlamlı olanı seç","soğuk bakış",["soğuk su","soğuk hava"]);
O("kelimeanlam","Terim anlamlı olanı seç","yörünge",["yolculuk","yürüyüş"]);
O("yansima","Arının sesi","vız vız",["şırıl şırıl","fokur fokur"]);
O("yansima","Derenin sesi","şırıl şırıl",["vız vız","hav hav"]);
O("yansima","Kaynayan tencere","fokur fokur",["pat pat","vız vız"]);
O("yansima","Hangisi ikileme?","koşa koşa",["koşu yolu","hızlı koş"]);
O("yansima","Hangisi ikileme?","yavaş yavaş",["yavaşça","yavaşla"]);
O("yansima","Hangisi yansıma?","gıcırdamak",["gülümsemek","güzelleşmek"]);

/* ===== Metinlere göre gizli kelimeler (Kelime Bulmaca) ve anlam kartları ===== */
var KELIMELER = {
 t1m1:[["SEYYAH","Gezgin, yolcu"],["TORUN","Çocuğun çocuğu"],["AVLU","Duvarla çevrili açık alan"],["SÖZLÜK","Kelimelerin anlamlarını veren kitap"],["TUTKU","Güçlü istek ve bağlılık"],["HAZİNE","Çok değerli şeylerin toplandığı yer"]],
 t1m2:[["TÖRE","Eskiden beri süren gelenek ve kurallar"],["LONCA","Esnaf ve zanaatkârların birliği"],["LİSAN","Dil"],["YURT","Vatan"],["GÖNÜL","Yürek"],["BİRLİK","... ten kuvvet doğar"]],
 t1m3:[["YAREN","Yakın arkadaş"],["EVVEL","Önce, eskiden"],["AHESTE","Yavaş, ağır ağır"],["NASİHAT","Öğüt"],["BEĞENİ","“like” kelimesinin Türkçesi"],["NAKARAT","Şiirde tekrarlanan dize"]],
 t1m4:[["KAŞIK","Yemek yemeye yarayan saplı araç"],["HASIR","Sazdan örülen ürün"],["PEKMEZ","Meyve suyunun koyulaştırılmasıyla yapılır"],["KEPÇE","Büyük, derin kaşık"],["YAPIMCI","Prodüktör"],["KAZAN","Fıkrada doğuran kap"]],
 t2m1:[["CEPHE","Savaşın yapıldığı yer"],["ASKER","Orduda görev yapan kişi"],["KAŞAĞI","Atı tımar etmeye yarayan araç"],["VATAN","Yurt"],["MEKTUP","Ahmet’in askere yazacağı yazı"],["ORDU","Bir ülkenin askerî gücü"]],
 t2m2:[["ÇORAK","Verimsiz toprak"],["BURÇ","Kale duvarındaki çıkıntı"],["DURU","Saf, temiz"],["HARE","Dalgalı parlak çizgi"],["ŞELALE","Yüksekten dökülen su"],["SÜVARİ","Atlı asker"],["MEŞALE","Ateşli aydınlatma aracı"]],
 t2m3:[["MARŞ","İstiklâl ..."],["BAYRAK","Bağımsızlığımızın sembolü"],["ESARET","Bağımsızlığın zıddı"],["HÜRRİYET","Özgürlük"],["MADALYA","İstiklal ..."],["KUŞÇU","... Baba"]],
 t2m4:[["ZAFER","Savaşta kazanılan başarı"],["SAMSUN","19 Mayıs 1919’da çıkılan şehir"],["HAVZA","Samsun’dan sonra gidilen ilçe"],["GÜNLÜK","Her gün yaşananların yazıldığı defter"],["TAARRUZ","Büyük ... (saldırı)"],["ÖZET","Metnin kısaltılmış hâli"]],
 t3m1:[["OVA","Geniş düzlük"],["DİZE","Şiirin satırı"],["MISRA","Dize"],["BENT","Şiirin bölümü"],["PEYNİR","Sütten yapılan yiyecek"],["ZİRA","Çünkü"]],
 t3m2:[["NİL","Mısır’daki ünlü nehir"],["KAHİRE","Mısır’ın başkenti"],["FİYORT","Norveç kıyısındaki derin koy"],["VİKİNG","Norveçlilerin ataları"],["PAELLA","İspanyol yemeği"],["NESNEL","Kanıtlanabilen"]],
 t3m3:[["MUSON","Yağmur getiren mevsimlik rüzgâr"],["GÖÇEBE","Sürekli göç eden"],["TEKNE","Okul olarak kullanılan küçük gemi"],["SULAK","Suyu bol"],["PANEL","Güneş enerjisi levhası"],["OKUL","Eğitim yeri"]],
 t3m4:[["İGLO","Kar bloklarından ev"],["DOLUNAY","Ay’ın tam yuvarlak hâli"],["MASAL","Olağanüstü olaylar anlatan tür"],["SERİM","Kişilerin tanıtıldığı bölüm"],["DÜĞÜM","Merakın arttığı bölüm"],["ÇÖZÜM","Sonucun anlatıldığı bölüm"]],
 t4m1:[["KOMŞU","Yakınımızda oturan kişi"],["PERDE","Pencereye takılan kumaş"],["MAHALLE","Semtin küçük bölümü"],["BAYRAM","Ziyaretleşilen özel gün"],["ABARTMA","Bir milyonuncu kez!"],["KILAVUZ","Yol gösteren rehber"]],
 t4m2:[["SELAM","İletişimi başlatan söz"],["EKRAN","Telefonun görüntü yüzeyi"],["GÜLÜMSE","Metindeki bir bölüm başlığı"],["HİTAP","Seslenme sözü"],["ŞART","-sa/-se ekinin kattığı anlam"],["SOHBET","Yüz yüze konuşma"]],
 t4m3:[["BENEK","Küçük renkli leke"],["KEDİ","Zeynir ile Peytin"],["UZLAŞ","Anlaşmaya varmak (fiil kökü)"],["AMAÇ","için, üzere, amacıyla"],["EVYIR","Evet + hayır"],["HAYET","Hayır + evet"]],
 t4m4:[["KOD","Şifreli işaret"],["GÜVERCİN","Mektup taşıyan kuş"],["MESAJ","İleti"],["İLETİ","Mesaj"],["LAKİN","Ama"],["KODLAMA","Encoding"]],
 t5m1:[["EVREN","Kâinat"],["ELİPS","Basık çember"],["EKSEN","Dünya’nın döndüğü hayalî çizgi"],["YÖRÜNGE","Gök cisminin izlediği yol"],["GÜNEŞ","Dünya’nın etrafında döndüğü yıldız"],["ZAMAN","Şiirin başlığındaki ikinci kelime"]],
 t5m2:[["EMPATİ","Kendini başkasının yerine koyma"],["ASİSTAN","Yardımcı"],["LUGİT","Sesli asistanın adı"],["MERAK","Akrostişte kullanılan kelime"],["MODEL","Küçük örnek"],["PROJE","Plan"]],
 t5m3:[["DOĞA","Bilimin ilham kaynağı"],["PITRAK","Cırt cırt banda ilham veren bitki"],["TREN","Yalıçapkınından esinlenen araç"],["ÖZET","Kısaltılmış anlatım"],["BULUŞ","İcat"],["KANAT","Kuşun uçma organı"]],
 t5m4:[["FESTİVAL","Şenlik"],["ROKET","Uzaya giden araç"],["UÇAK","Havada giden taşıt"],["ASTRONOT","Uzay yolcusu"],["DAVET","Çağrı"],["KIYMET","Değer"]],
 t6m1:[["YÜZME","Sümeyye’nin spor dalı"],["EBRU","Su üzerine resim sanatı"],["AZİM","Kararlılık"],["MADALYA","Şampiyona verilen ödül"],["ENGEL","Aşılması gereken zorluk"],["SLOGAN","Kısa, akılda kalıcı söz"]],
 t6m2:[["MIZIKA","Ağızla çalınan küçük çalgı"],["HİKMET","Öğüt verici söz"],["KLASİK","Zamana dayanan eser"],["FABL","Hayvanların konuştuğu öykü"],["TURNA","Metindeki kız"],["ERİK","Dedenin altında çaldığı ağaç"]],
 t6m3:[["ARKEOLOG","Kazılarla geçmişi inceleyen"],["KAZI","Toprağı bilimsel olarak kazma"],["MÜZE","Eserlerin sergilendiği yer"],["PERGE","Jale İnan’ın kazı yaptığı antik kent"],["AZİM","Vazgeçmeme gücü"],["ÖNCE","Sıra bildiren ilk sözcük"]],
 t6m4:[["HARİTA","Piri Reis’in ünlü eseri"],["DENİZ","Piri Reis’in çalıştığı alan"],["REİS","Gemi kaptanı"],["BAYRAK","Kod ... ile haberleşme"],["ASLA","Olumsuzluk sözü"],["SANKİ","Benzerlik sözü"]]
};
/* ===== ETKİLEŞİMLİ ETKİNLİKLER (çoklu zekâ) =====
   G(konu, görsel, soru, [doğru, yanlışlar...], açıklama)   görselli çoktan seçmeli
   P(konu, soru, "kök|ek|ek", açıklama)                     kelimeyi parçalarına ayır
   N(konu, soru, "Evet[,] yarın gelirim[.]")                noktalama yerleştir ([] boş kalır)
   S(konu, soru, [doğru sıradaki öğeler], açıklama)          sırala
   B(konu, soru, [[sepet, [öğeler]], ...], açıklama)        sepetlere ayır
*/
function G(k,g,q,o,x){return{t:'mc',k:k,g:g,q:q,o:o,x:x||''}}
function P(k,q,a,x){return{t:'parca',k:k,q:q,a:a,x:x||''}}
function N(k,q,s,x){return{t:'nokta',k:k,q:q,s:s,x:x||''}}
function S(k,q,a,x){return{t:'sira',k:k,q:q,a:a,x:x||''}}
function B(k,q,s,x){return{t:'sepet',k:k,q:q,s:s,x:x||''}}
KONULAR.hece = {a:"Hece bilgisi",g:"Ses bilgisi",kz:"Kelimeleri hecelerine doğru ayırır.",on:"Her hecede bir ünlü vardır. Ünlüden önceki ünsüz yeni heceyi başlatır: ki-tap-çı, ar-ka-daş."};

var ETK = [
/* ---- Görselli sorular (emoji sahneleri) ---- */
 G("deyim","👀 ↔️ 👀","Bu resim hangi deyimi anlatıyor?",["göz göze gelmek","göz atmak","gözden düşmek","göz yummak"]),
 G("deyim","👂 ➡️ 🗣️","Bu resim hangi deyimi anlatıyor?",["kulak vermek","kulak asmamak","kulağı delik","kulak misafiri olmak"]),
 G("deyim","❤️ 🎁 👧","Bu resim hangi deyimi anlatıyor?",["gönül vermek","gönül kırmak","gönlü kalmak","gönül almak"]),
 G("deyim","👶 🌍 ✨","Bu resim hangi deyimi anlatıyor?",["dünyaya gelmek","dünyayı gezmek","dünyası kararmak","dünyalar onun olmak"]),
 G("deyim","🤝 ⚖️ 🤝","İki arkadaş tartıştıktan sonra ikisini de mutlu eden bir çözüm buldu. Bu durum hangi deyimle anlatılır?",["orta yolu bulmak","ayak diremek","pabucu dama atılmak","kafa tutmak"]),
 G("deyim","👁️ 📄 ⏱️","Bu resim hangi deyimi anlatıyor?",["göz atmak","göz göze gelmek","gözü tutmak","göz koymak"]),
 G("deyim","🧀 🚢 💬","Bu resim hangi sözü hatırlatıyor?",["Lafla peynir gemisi yürümez.","Damlaya damlaya göl olur.","Ağaç yaşken eğilir.","Bin bilsen de bir bilene danış."]),
 G("deyim","☕ 🤝 4️⃣0️⃣","Bu resim hangi atasözünü hatırlatıyor?",["Bir fincan kahvenin kırk yıl hatırı vardır.","Mart kapıdan baktırır.","Sakla samanı gelir zamanı.","Komşu komşunun külüne muhtaçtır."]),
 G("deyim","🌱 ❄️ 🪓","Martta hava ısınınca odun bitti, sonra kar yağdı ve kazmanın sapı sobaya atıldı. Hangi atasözü?",["Mart kapıdan baktırır, kazma kürek yaktırır.","Damlaya damlaya göl olur.","Ayağını yorganına göre uzat.","Sabreden derviş muradına ermiş."]),
 G("yansima","🐝","Bu hayvanın çıkardığı sesi anlatan yansıma kelime hangisi?",["vız vız","şırıl şırıl","fokur fokur","miyav"]),
 G("yansima","🏞️ 💧","Derenin sesini anlatan yansıma kelime hangisi?",["şırıl şırıl","vız vız","hav hav","gürül gürül"]),
 G("yansima","🍲 🔥","Kaynayan tencerenin sesi hangisi?",["fokur fokur","şırıl şırıl","pıt pıt","vız vız"]),
 G("yansima","🎈 📌 💥","Balon patlayınca hangi ses çıkar?",["pat","vız","hışır","tık"]),
 G("yansima","🤧","Hapşıran çocuğun sesi hangisi?",["hapşu","fokur","vız","şırıl"]),
 G("sanat","🌙 😊","“Ay bize gülümsedi.” cümlesinde hangi söz sanatı var?",["Kişileştirme","Benzetme","Abartma","Yansıma"]),
 G("sanat","🦁 💪 👦","“Ali aslan gibi güçlü bir çocuktur.” cümlesinde hangi söz sanatı var?",["Benzetme","Kişileştirme","Abartma","Konuşturma"]),
 G("sanat","🗣️ 1️⃣0️⃣0️⃣0️⃣0️⃣0️⃣0️⃣","“Bunu sana milyon kere söyledim!” cümlesinde hangi söz sanatı var?",["Abartma","Benzetme","Kişileştirme","Tanımlama"]),
 G("sanat","🌬️ 🤫 🌳","“Rüzgâr ağaçlara bir sır fısıldadı.” cümlesinde hangi söz sanatı var?",["Kişileştirme","Benzetme","Abartma","Sayısal veri"]),
 G("tur","🦊 🍇 💬","Hayvanların konuşup ders verdiği kısa hikâyeye ne denir?",["Fabl","Biyografi","Gezi yazısı","Haber"]),
 G("tur","🗺️ 🧳 🏛️","Gezilip görülen yerleri tanıtan yazıya ne denir?",["Gezi yazısı","Fabl","Masal","Günlük"]),
 G("tur","📅 ✍️ 💭","Her gün yaşananların tarih atılarak yazıldığı türe ne denir?",["Günlük","Haber","Fabl","Biyografi"]),
 G("tur","👤 📜 🏅","Ünlü bir kişinin hayatını anlatan türe ne denir?",["Biyografi","Masal","Fabl","Şiir"]),
 G("tur","🧚 ✨ 🏰","Olağanüstü olayların ve kahramanların olduğu türe ne denir?",["Masal","Haber","Biyografi","Gezi yazısı"]),
 G("tur","✉️ 👋 ✍️","Hitapla başlayıp bir kişiye yazılan yazıya ne denir?",["Mektup","Haber","Masal","Şiir"]),
 G("anlam","🌧️ ➡️ ☂️","“Yağmur yağdığı için şemsiye aldı.” cümlesinde hangi anlam ilişkisi var?",["Sebep-sonuç","Amaç-sonuç","Şart","Karşılaştırma"]),
 G("anlam","📚 🎯 🏫","“Kitap okumak için kütüphaneye gitti.” cümlesinde hangi anlam ilişkisi var?",["Amaç-sonuç","Sebep-sonuç","Şart","Karşılaştırma"]),
 G("anlam","⏰ ❓ 🚌","“Erken kalkarsan otobüse yetişirsin.” cümlesinde hangi anlam ilişkisi var?",["Şart","Sebep-sonuç","Amaç-sonuç","Benzerlik"]),
 G("anlam","🐘 ⚖️ 🐭","“Fil, fareden çok daha ağırdır.” cümlesinde hangi anlam ilişkisi var?",["Karşılaştırma","Şart","Amaç","Sebep"]),
 G("karakter","😢","Bu yüz ifadesi hangi duyguyu anlatıyor?",["Üzüntü","Sevinç","Öfke","Şaşkınlık"]),
 G("karakter","😠","Bu yüz ifadesi hangi duyguyu anlatıyor?",["Öfke","Mutluluk","Korku","Hüzün"]),
 G("karakter","😲","Bu yüz ifadesi hangi duyguyu anlatıyor?",["Şaşkınlık","Üzüntü","Öfke","Mutluluk"]),
 G("karakter","😨","Bu yüz ifadesi hangi duyguyu anlatıyor?",["Korku","Sevinç","Gurur","Kıskançlık"]),
 G("karakter","🏃‍♀️ 🧗‍♀️ 🏆","Zorluklara rağmen vazgeçmeyip hedefine ulaşan kişiyi en iyi anlatan özellik hangisi?",["Azimli","Tembel","Kıskanç","Çekingen"]),
 G("kelimeanlam","❄️ 👀","“Bana soğuk soğuk baktı.” cümlesinde “soğuk” hangi anlamda?",["Mecaz anlam","Gerçek anlam","Terim anlam","Yansıma"]),
 G("kelimeanlam","🧊 🥤","“Soğuk su içtim.” cümlesinde “soğuk” hangi anlamda?",["Gerçek anlam","Mecaz anlam","Terim anlam","Deyim"]),
 G("kelimeanlam","🌍 🔄 ☀️","“Dünya, Güneş’in çevresinde bir yörüngede döner.” cümlesinde “yörünge” hangi anlamda?",["Terim anlam","Mecaz anlam","Deyim","Yansıma"]),
 G("dgy","📏 🔢 📊","“Keops Piramidi 146 metre yüksekliğindedir.” cümlesinde hangi düşünceyi geliştirme yolu var?",["Sayısal veri","Benzetme","Tanımlama","Tanık gösterme"]),
 G("dgy","🗣️ 👨‍🏫 💬","Bir metinde ünlü birinin sözünün aktarılmasına ne denir?",["Tanık gösterme","Tanımlama","Örnekleme","Karşılaştırma"]),
 G("oznel","🎬 ⭐⭐⭐⭐⭐ 😍","“Bu film dünyanın en güzel filmi!” cümlesi nasıldır?",["Öznel","Nesnel","Soru","Tanım"]),
 G("oznel","🎬 ⏱️ 2️⃣","“Film iki saat sürüyor.” cümlesi nasıldır?",["Nesnel","Öznel","Abartılı","Mecaz"]),

/* ---- Kelimeyi parçala (kök-ek) ---- */
 P("kokek","Kelimeyi kök ve eklerine ayır. Harflerin arasına dokun.","balık|çı|lar"),
 P("kokek","Kelimeyi kök ve eklerine ayır. Harflerin arasına dokun.","göz|lük|çü"),
 P("kokek","Kelimeyi kök ve eklerine ayır. Harflerin arasına dokun.","kitap|lık|lar"),
 P("kokek","Kelimeyi kök ve eklerine ayır. Harflerin arasına dokun.","sev|gi|ler"),
 P("kokek","Kelimeyi kök ve eklerine ayır. Harflerin arasına dokun.","çiçek|çi|den"),
 P("kokek","Kelimeyi kök ve eklerine ayır. Harflerin arasına dokun.","okul|lar|da"),
 P("yapcek","Kelimeyi kök ve eklerine ayır. Harflerin arasına dokun.","deniz|ci|ler"),
 P("yapcek","Kelimeyi kök ve eklerine ayır. Harflerin arasına dokun.","tuz|luk|lar"),
 P("yapcek","Kelimeyi kök ve eklerine ayır. Harflerin arasına dokun.","düşün|ce|li"),
 P("yapcek","Kelimeyi kök ve eklerine ayır. Harflerin arasına dokun.","yaz|ar|lar"),

/* ---- Noktalamayı yerleştir ---- */
 N("virgul","Kutulara dokun ve doğru noktalama işaretini yerleştir.","Evet[,] yarın erken kalkacağım[.]"),
 N("virgul","Kutulara dokun ve doğru noktalama işaretini yerleştir.","O[,] sınıfın en çalışkan öğrencisidir[.]"),
 N("virgul","Kutulara dokun ve doğru noktalama işaretini yerleştir.","Elma[,] armut[,] kiraz ve üzüm aldık[.]"),
 N("virgul","Kutulara dokun ve doğru noktalama işaretini yerleştir.","Ali[,] buraya gelir misin[?]"),
 N("virgul","Kutulara dokun ve doğru noktalama işaretini yerleştir.","Ödevimi bitirdim[,] kitabımı okudum[,] uyudum[.]"),
 N("virgul","Kutulara dokun ve doğru noktalama işaretini yerleştir.","Hayır[,] bugün gelemem[.]"),
 N("ikinokta","Kutulara dokun ve doğru noktalama işaretini yerleştir.","Çantama şunları koydum[:] kalem[,] defter ve silgi[.]"),
 N("ikinokta","Kutulara dokun ve doğru noktalama işaretini yerleştir.","Öğretmen[:] Kitaplarınızı açın[.]"),
 N("ikinokta","Kutulara dokun ve doğru noktalama işaretini yerleştir.","Tek bir isteğim var[:] Sağlıklı olmak[.]"),
 N("unlem","Kutulara dokun ve doğru noktalama işaretini yerleştir.","Ne güzel bir gün[!]"),
 N("unlem","Kutulara dokun ve doğru noktalama işaretini yerleştir.","Yarın okula gelecek misin[?]"),
 N("unlem","Kutulara dokun ve doğru noktalama işaretini yerleştir.","Eyvah[,] otobüsü kaçırdık[!]"),
 N("unlem","Kutulara dokun ve doğru noktalama işaretini yerleştir.","Kütüphane saat dokuzda açılır[.]"),
 N("kesme","Kutulara dokun ve doğru noktalama işaretini yerleştir.","Ankara[']ya gittik[.]"),
 N("kesme","Kutulara dokun ve doğru noktalama işaretini yerleştir.","Kâşgarlı Mahmut[']un sözlüğü çok ünlüdür[.]"),
 N("kesme","Kutulara dokun ve doğru noktalama işaretini yerleştir.","Piri Reis[']in haritası İstanbul[']da sergileniyor[.]"),
 N("kisaltma","Kutulara dokun ve doğru noktalama işaretini yerleştir.","Dün TRT[']ye konuk oldu[.]"),
 N("kisaltma","Kutulara dokun ve doğru noktalama işaretini yerleştir.","Bu bilgiyi TDK[']den öğrendim[.]"),
 N("egik","Kutulara dokun ve doğru işareti yerleştir.","Güneş doğar [/] Kuşlar uçar [/] Çocuklar koşar"),
 N("egik","Kutulara dokun ve kök ile eki ayıran işareti yerleştir.","kitap[-]lık"),

/* ---- Sepetlere ayır ---- */
 B("yapcek","Kelimeleri doğru sepete at.",[["Yapım eki almış",["gözlük","balıkçı","tuzluk","sevgi"]],["Çekim eki almış",["evde","kitaplar","okulum","geldi"]]]),
 B("yapcek","Kelimeleri doğru sepete at.",[["Yapım eki almış",["denizci","yazar","kitaplık","çalışkan"]],["Çekim eki almış",["denizde","yazdı","kitabı","okullar"]]]),
 B("oznel","Cümleleri doğru sepete at.",[["Nesnel",["Ankara Türkiye’nin başkentidir.","Su 100 derecede kaynar.","Kitap 120 sayfadır."]],["Öznel",["Bu kitap çok sıkıcı.","En güzel mevsim bahardır.","Bence pizza harika."]]]),
 B("kelimeanlam","Altı çizili sözlere göre sepete at.",[["Gerçek anlam",["soğuk su","tatlı elma","ağır çanta"]],["Mecaz anlam",["soğuk bakış","tatlı dil","ağır söz"]]]),
 B("kelimeanlam","Kelime çiftlerini doğru sepete at.",[["Eş anlamlı",["yurt – vatan","dil – lisan","öğüt – nasihat"]],["Zıt anlamlı",["kolay – zor","karanlık – aydınlık","esaret – özgürlük"]]]),
 B("yumusama","Kelimeleri ses olayına göre sepete at.",[["Ünsüz yumuşaması",["kitabı","ağacı","çocuğu"]],["Ünsüz benzeşmesi",["kitapçı","mutfakta","çalışkan"]]]),
 B("unludusme","Kelimeleri ses olayına göre sepete at.",[["Ünlü düşmesi",["burnu","ağzı","oğlu"]],["Ünlü daralması",["bekliyor","başlıyor","yiyor"]]]),
 B("dede","Cümleleri doğru sepete at.",[["“de” bağlaç (ayrı)",["Ben de geldim.","Sen de gel.","Kitap da aldım."]],["“-de” ek (bitişik)",["Evde kaldım.","Okulda oynadık.","Parkta koştuk."]]]),
 B("ki","Cümleleri doğru sepete at.",[["“ki” bağlaç (ayrı)",["Duydum ki gelmiş.","Öyle güzel ki!","Biliyorum ki başaracaksın."]],["“-ki” ek (bitişik)",["Masadaki kalem","Bizimkiler geldi.","Okuldaki kitaplar"]]]),
 B("anlam","Cümleleri anlam ilişkisine göre sepete at.",[["Sebep-sonuç",["Yağmur yağdığı için ıslandık.","Hasta olduğundan gelemedi."]],["Amaç-sonuç",["Okumak için kütüphaneye gitti.","Görmek üzere geldi."]],["Şart",["Çalışırsan başarırsın.","Erken gelirsen görüşürüz."]]]),
 B("baglac","Bağlaçları doğru sepete at.",[["Zıtlık bildirir",["ama","fakat","hâlbuki","lakin"]],["Sebep bildirir",["çünkü","zira"]]]),
 B("dgy","Cümleleri düşünceyi geliştirme yoluna göre sepete at.",[["Tanımlama",["Biyomimetik, doğayı taklit eden bilim dalıdır.","Fabl, hayvanların konuştuğu kısa öyküdür."]],["Örnekleme",["Örneğin yalıçapkını hızlı trene ilham verdi.","Mesela arılar petek yapar."]],["Sayısal veri",["Piramit 146 metre yüksekliğindedir.","Türkçeyi 220 milyon kişi konuşur."]]]),
 B("siir","Kavramları doğru sepete at.",[["Şiirde bulunur",["dize","dörtlük","uyak","nakarat"]],["Düzyazıda bulunur",["paragraf","giriş cümlesi"]]]),
 B("sanat","Cümleleri söz sanatına göre sepete at.",[["Benzetme",["Su gibi berrak bir göl.","Aslan gibi güçlü."]],["Kişileştirme",["Ay bize gülümsedi.","Rüzgâr fısıldadı."]],["Abartma",["Bin kere söyledim!","Gözyaşları sel oldu."]]]),
 B("tur","Özellikleri doğru türe at.",[["Masal",["Olağanüstü olaylar vardır.","“Bir varmış bir yokmuş” diye başlar."]],["Biyografi",["Gerçek bir kişinin hayatını anlatır.","Olaylar tarih sırasıyla verilir."]]]),
 B("yansima","Kelimeleri doğru sepete at.",[["Yansıma",["şırıl şırıl","vız vız","fokur fokur","hav hav"]],["Yansıma değil",["koşa koşa","yavaş yavaş","güzel","kitap"]]]),

/* ---- Sırala ---- */
 S("metin","Hikâyenin bölümlerini doğru sıraya diz.",["Serim: kişiler ve yer tanıtılır","Düğüm: sorun ortaya çıkar","Çözüm: sorun sonuca bağlanır"]),
 S("metin","Bilgilendirici metnin bölümlerini doğru sıraya diz.",["Giriş: konu tanıtılır","Gelişme: bilgiler ve örnekler verilir","Sonuç: ana düşünce vurgulanır"]),
 S("ozet","Özet yazmanın adımlarını sıraya diz.",["Metni dikkatlice oku","Önemli bilgileri seç","Bilgileri oluş sırasına koy","Kendi cümlelerinle kısaca yaz"]),
 S("tur","Bir mektubun bölümlerini sıraya diz.",["Yer ve tarih","Hitap (Sevgili ...,)","Mektubun asıl bölümü","Sevgi ya da saygı sözü","İmza"]),
 S("yapcek","Parçaları sıraya dizerek kelimeyi kur: “kitaplıklar”",["kitap","lık","lar"]),
 S("yapcek","Parçaları sıraya dizerek kelimeyi kur: “denizcilerden”",["deniz","ci","ler","den"]),
 S("kokek","Parçaları sıraya dizerek kelimeyi kur: “gözlükçüye”",["göz","lük","çü","ye"]),
 S("baglac","Zaman sırası bildiren sözcükleri doğru sıraya diz.",["önce","sonra","ardından","sonunda"])
];

/* ---- Metne özel sıralama ve görsel sorular ---- */
var ETK_METIN = {
 t1m1:[G("anafikir","🧒 📖 🔎 🗝️","Bu resim “Bir Kelime Seyyahı” metninin hangi düşüncesini anlatıyor?",["Kelimeleri merak edip araştırmak","Ok atmayı öğrenmek","Saray yapmak","Ticaret yapmak"]),
       S("ozet","Paragraf yazmanın adımlarını sıraya diz.",["Konuyu ve okuru belirle","Başlatma cümlesini yaz","Düşüncelerini geliştir","“Sonuç olarak” ile bitir"])],
 t1m2:[G("anafikir","🗣️ ❤️ 🏡 🤝","Bu resim “Türkçenin Beyliği” metninin hangi düşüncesini anlatıyor?",["Ortak dil ve gönül birliği insanları bir arada tutar.","Herkes ayrı dil konuşmalıdır.","Saraylar çok büyüktür.","Gemiler peynir taşır."])],
 t1m3:[G("siir","🎵 🔁 “Türküz, Türkçe konuşuruz”","Her dörtlüğün sonunda tekrar eden bu dizeye ne denir?",["Nakarat","Uyak","Başlık","Paragraf"])],
 t1m4:[G("bakis","🍲 ➡️ 👶🍲 🧔","Nasreddin Hoca’nın “Kazan Doğurdu” fıkrasını kazanın ağzından anlatırsak hangi anlatıcıyı kullanırız?",["Birinci kişi (ben)","Üçüncü kişi (o)","İkinci kişi (sen)","Anlatıcı olmaz"])],
 t2m1:[G("karakter","🐎 ➡️ 🎖️ 😢😊","Ahmet atı Gülcemâl’i cepheye gönderirken hangi duyguları birlikte yaşar?",["Hüzün ve gurur","Öfke ve kin","Korku ve utanç","Kıskançlık ve sıkıntı"])],
 t2m2:[G("sanat","🇹🇷 ☀️ 🌄","“Vatan, karanlıkta yolumuzu aydınlatan bir güneş gibidir.” cümlesinde hangi söz sanatı var?",["Benzetme","Kişileştirme","Abartma","Yansıma"])],
 t2m3:[S("ozet","Akın ve arkadaşlarının sorunu çözme adımlarını sıraya diz.",["Marşı ezbere bildiklerini ama anlamını bilmediklerini fark ederler","Bilmedikleri kelimeleri araştırmaya karar verirler","Kelimelere ve dizelere tek tek bakarlar","Marşın anlamını kavrarlar"])],
 t2m4:[S("ozet","Olayları tarih sırasına diz.",["Malazgirt Zaferi (1071)","Samsun’a çıkış (1919)","TBMM’nin açılışı (1920)","Büyük Taarruz (1922)","Cumhuriyet’in ilanı (1923)"])],
 t3m1:[G("gorsel","🇩🇰 🚲 🌾 🐄","Bu resimler Danimarka’nın hangi özelliğini anlatıyor?",["Düz arazisi, bisiklet ve hayvancılık","Yüksek dağları","Çölleri","Volkanları"])],
 t3m2:[G("anafikir","🏜️ 🔺 🐪 🌊","Bu resim hangi ülkeyi anlatıyor?",["Mısır","Norveç","İspanya","Danimarka"]), G("anafikir","🏔️ 🌌 ⛵ 🪓","Fiyortlar, kuzey ışıkları ve Vikingler hangi ülkeyi anlatıyor?",["Norveç","Mısır","İspanya","Japonya"])],
 t3m3:[G("anafikir","🚌 📚 / ⛵ 📚 / 🦌 📚","Otobüs, tekne ve göçebe okulları neyi anlatıyor?",["Eğitim her yerde her çocuğa ulaşmalıdır.","Okullar yalnızca şehirde olur.","Tekneler okuldan hızlıdır.","Ren geyikleri okula gider."])],
 t3m4:[S("metin","“Ay Avcısı Eskimolar” masalının olaylarını sıraya diz.",["Gençler gökyüzünde dolunayı görür","Ay’ı köylerine götürmeye karar verirler","Ay’a ulaşmak için uzun süre koşarlar","Ay’ı yakalayamazlar; Ay çok uzaktadır"])],
 t4m1:[G("bakis","👩 📔 🏠📦","Taşınma gününü annenin ağzından günlük olarak yazarsak hangi cümle uygun olur?",["Bugün yeni evimize taşındık, çok yorgunum.","Anne bugün çok yoruldu.","Aile yeni eve taşındı.","Komşular kapıyı çaldı."])],
 t4m2:[S("ozet","“Gülümse!” bölümündeki olayları sıraya diz.",["Biz gülümseriz","Karşımızdaki de gülümser","İkimiz de kendimizi iyi hissederiz","Aramızdaki bağ güçlenir"])],
 t4m3:[G("anafikir","🐱 ↔️ 🐱 🤝","Zeynir ile Peytin’in hikâyesinin iletisi nedir?",["Farklı düşünenler de anlaşabilir.","Kediler hiç anlaşamaz.","İnatçı olmak iyidir.","Herkes aynı düşünmelidir."])],
 t4m4:[S("ozet","İletişim yöntemlerini eskiden yeniye doğru sırala.",["Güvercinle mektup göndermek","Mektupla haberleşmek","Telefonla konuşmak","İnternetten anında mesaj göndermek"])],
 t5m1:[S("anafikir","Dünya kendi çevresinde dönerken günün bölümlerini sıraya diz.",["Sabah 🌅","Öğle ☀️","Akşam 🌇","Gece 🌙"])],
 t5m2:[S("metin","“Sesli Asistan” içeriğindeki olayları sıraya diz.",["Can sesli asistanla tanışır","Arkadaşlarını ihmal etmeye başlar","Hastalanınca asistana ulaşamaz","Aslı ve Mert onu yalnız bırakmaz","Can arkadaşlığın değerini anlar"])],
 t5m3:[B("anafikir","Buluşları ilham aldıkları canlıya göre eşleştir.",[["Kuşlardan",["Hızlı trenin burnu (yalıçapkını)","Planör (albatros)"]],["Böcek ve bitkilerden",["Helikopter dengesi (yusufçuk)","Cırt cırt bant (pıtrak)"]]])],
 t5m4:[G("unsur","🚀 🛩️ 👩‍🚀 🎡","Ali ile Ada’nın gittiği festivalde neler vardır?",["Uçaklar, roketler ve astronot","Yalnızca kitaplar","Hayvanlar ve tarlalar","Gemiler ve balıklar"])],
 t6m1:[G("karakter","🏊‍♀️ 🎨 🏅","Yüzme, resim ve ebruda başarılı olan Sümeyye Boyacı’yı en iyi anlatan özellik hangisi?",["Azimli ve yaratıcı","Tembel ve çekingen","Kıskanç","Sabırsız"])],
 t6m2:[S("metin","“Dedemin Kırmızı Mızıkası” olaylarını sıraya diz.",["Dede yaz akşamları erik ağacının altında mızıka çalar","Turna dedesinden kuşları ve ağaçları dinlemeyi öğrenir","Dede çocukları mutlu etmek için mızıkasını satar","Kasabalılar durumu öğrenir ve mızıkayı geri alır"])],
 t6m3:[S("ozet","Jale İnan’ın hayatındaki adımları sıraya diz.",["Çocukken tarihe ve arkeolojiye merak duyar","Almanya’da arkeoloji eğitimi alır","Türkiye’de Side ve Perge kazılarını yönetir","Eserler müzelerde korunur, gençlere ilham olur"])],
 t6m4:[S("ozet","Piri Reis’in hayatındaki olayları sıraya diz.",["Kemal Reis’in yanında denizciliğe başlar","1513’te ünlü dünya haritasını çizer","Kitab-ı Bahriye’yi yazar"]), G("gorsel","🚩🟨 / 🚩🟥⬜ ⚓","Denizciler telsiz olmadan haberleşmek için neyi kullanır?",["Kod bayraklarını","Güvercinleri","Davulları","Mektupları"])]
};
/* =====================================================================
   v5 DERS İÇERİĞİ – 1. TEMA: DİLİMİZİN ZENGİNLİĞİ
   Konular Türkiye Yüzyılı Maarif Modeli Ortaokul Türkçe Dersi Öğretim Programı (2026) 6. sınıf
   1. tema içeriği ve ders kitabındaki metin etkinlikleriyle uyumlu düzenlenmiştir.
   DYS.DO.6.5 ünlü-ünsüz nitelikleri ve büyük ünlü uyumu · Ek 4 büyük harfler · T.Y.6.18 virgül
   T.O.6.4 tahmin · T.O.6.7 görselle iletilen anlam · T.O.6.15 anahtar kelimeler · T.O.6.20 söz varlığı
   ===================================================================== */
var KONU_DERS = KONU_DERS || {}, DERS = DERS || {};
Object.assign(KONULAR, {
  unluler: { a: 'Ünlü ve ünsüzlerin nitelikleri', g: 'Ses bilgisi', kz: 'DYS.DO.6.5 Ünlü ve ünsüzlerin niteliklerini ayırt eder.', on: 'Konu kartlarındaki ünlü tablosunu tekrar et: kalın a ı o u, ince e i ö ü. Sert ünsüzler için “FıSTıKÇı ŞaHaP”ı hatırla.' },
  buyukunlu: { a: 'Büyük ünlü uyumu', g: 'Ses bilgisi', kz: 'DYS.DO.6.5 Büyük ünlü uyumunu kelimelerde gösterir.', on: 'Kelimenin ünlülerini sırayla yaz; hepsi kalın ya da hepsi ince mi diye bak. Yabancı kökenli kelimelerin çoğunun uymadığını unutma.' },
  buyukharf: { a: 'Büyük harflerin kullanımı', g: 'Yazım', kz: 'T.Y.6.18 Yazım kurallarını (büyük harfler) uygular.', on: 'Özel adları (kişi, yer, kurum, eser) ve belirli tarih bildiren gün-ay adlarını büyük harfle başlat. Tarih belirtmeyen ay adları küçük yazılır.' },
  tahmin: { a: 'Tahmin etme stratejisi', g: 'Strateji', kz: 'T.O.6.4 Okuyacağı metnin içeriğini tahmin eder.', on: 'Başlığa, görsele ve ön bilgine bak; tahminini “Çünkü…” diyerek bir ipucuna dayandır.' },
  anahtar: { a: 'Anahtar kelime ve ön bilgi', g: 'Strateji', kz: 'T.O.6.15 Metindeki anahtar kelimeleri belirler.', on: 'Metinde sık geçen ve konuyu taşıyan kelimeleri bul; başlıkla bağlantısını kur.' },
  yazma: { a: 'Yazma becerisi', g: 'Yazma', kz: 'T.Y.6.1 Yazma sürecini yönetir.', on: 'Yazmadan önce plan yap, taslağı yazdıktan sonra kontrol listesiyle gözden geçir.' }
});

/* yardımcılar: strateji kartı */
function SK(ik, ust, b, h, m, no, top) { return { t: 'kart', k: 'tahmin', ik: ik, ust: ust, b: b, h: h, m: m, no: no || 1, top: top || 1 }; }

/* ----------------------------- KONU KARTLARI ----------------------------- */
KONU_DERS.unluler = { a: 'Ünlü ve ünsüzler', ik: '🔤', kartlar: [
  { b: 'Sesler iki takımdır', m: ['mutlu', 'Ağzını aç ve “aaa” de. Hiç durmadan söyleyebildin, değil mi? İşte bu bir ünlü!'],
    h: `<p>Türk alfabesinde <b>29 harf</b> vardır. Bunların <i class="m">8’i ünlü</i>, <i class="y">21’i ünsüz</i>dür.</p>
     <div class="harfler"><span class="ka">a</span><span class="in">e</span><span class="ka">ı</span><span class="in">i</span><span class="ka">o</span><span class="in">ö</span><span class="ka">u</span><span class="in">ü</span></div>
     <div class="kural">Ünlüler (sesliler) tek başına söylenebilir ve her heceye bir tane düşer. Ünsüzler (sessizler) ancak bir ünlünün yardımıyla söylenebilir.</div>
     <div class="ornek"><b>Örnek</b>“kitap” kelimesinde iki ünlü var: <i class="m">i</i> ve <i class="m">a</i>. Bu yüzden iki hecesi vardır: ki-tap.</div>
     <div class="ipucu5">Bir kelimede kaç ünlü varsa o kadar hece vardır.</div>`,
    kontrol: { t: 'sinif', q: 'Harfleri doğru gruba yerleştir.', sut: ['Ünlü', 'Ünsüz'], s: [['ö', 0], ['ğ', 1], ['ı', 0], ['y', 1], ['u', 0], ['h', 1]], x: 'Türkçede yalnızca 8 ünlü vardır: a, e, ı, i, o, ö, u, ü. “ğ” ve “y” bazen ünlü gibi duyulsa da ünsüzdür.' } },
  { b: 'Ünlülerin nitelikleri', m: ['dusun', 'Ünlüleri üç soruyla sınıflandırırız: Dil geride mi önde mi? Dudaklar düz mü yuvarlak mı? Ağız geniş mi dar mı açılıyor?'],
    h: `<table class="tbl5"><tr><th>Soru</th><th>Takım 1</th><th>Takım 2</th></tr>
      <tr><td><b>Dilin yeri</b></td><td>Kalın: <i class="m">a ı o u</i></td><td>İnce: <i class="s">e i ö ü</i></td></tr>
      <tr><td><b>Dudaklar</b></td><td>Düz: <i class="m">a e ı i</i></td><td>Yuvarlak: <i class="s">o ö u ü</i></td></tr>
      <tr><td><b>Ağzın açıklığı</b></td><td>Geniş: <i class="m">a e o ö</i></td><td>Dar: <i class="s">ı i u ü</i></td></tr></table>
     <div class="ornek"><b>Örnek</b><i class="m">o</i> ünlüsü: kalın + yuvarlak + geniş. <i class="s">ü</i> ünlüsü: ince + yuvarlak + dar.</div>
     <div class="ipucu5">Kalın ünlüler “a-ı-o-u” diye bir tren gibi sıralanır; noktalı ve şapkalı kardeşleri (e-i-ö-ü) incedir.</div>`,
    kontrol: { t: 'dy', q: 'Bu ifadeler doğru mu, yanlış mı?', m: [['“a” kalın ve geniş bir ünlüdür.', true, 'a kalın, düz, geniştir.'], ['“i” yuvarlak bir ünlüdür.', false, 'i düz bir ünlüdür; yuvarlaklar o ö u ü.'], ['“ü” ince ve dar bir ünlüdür.', true, 'ü ince, yuvarlak, dardır.'], ['“o” dar bir ünlüdür.', false, 'o geniştir; dar ünlüler ı i u ü.']] } },
  { b: 'Sert ve yumuşak ünsüzler', m: ['kutla', 'Sana bir sır vereyim: Sert ünsüzleri tek bir kişinin adıyla hatırlayabilirsin!'],
    h: `<div class="kural">Sert ünsüzler sekiz tanedir: <i class="k">f, s, t, k, ç, ş, h, p</i>. Geri kalan ünsüzler yumuşaktır (b, c, d, g, ğ, j, l, m, n, r, v, y, z).</div>
     <div class="ipucu5">Sert ünsüzler “Fı<i class="k">S</i><i class="k">T</i>ı<i class="k">K</i><i class="k">Ç</i>ı <i class="k">Ş</i>a<i class="k">H</i>a<i class="k">P</i>” sözünün içinde saklıdır.</div>
     <div class="ornek"><b>Neden önemli?</b>Sert ünsüzle biten bir kelimeye “-da, -ca” gibi bir ek gelince ek de sertleşir: kitap<i class="k">ta</i>, ağaç<i class="k">ta</i>. Bu bilgi ileride ses olaylarını anlamanın anahtarı olacak.</div>`,
    kontrol: { t: 'mc', q: 'Hangi kelimedeki ünsüzlerin <b>hepsi</b> serttir?', o: ['kitap', 'kalem', 'defter', 'silgi'], ox: ['k, t, p: üçü de “FıSTıKÇı ŞaHaP”ta var.', 'l ve m yumuşaktır.', 'd ve r yumuşaktır.', 'l ve g yumuşaktır.'], x: 'Her ünsüzü “FıSTıKÇı ŞaHaP” sözünde ara: varsa serttir.' } }
] };
KONU_DERS.buyukunlu = { a: 'Büyük ünlü uyumu', ik: '🎶', kartlar: [
  { b: 'Kalınla kalın, inceyle ince', m: ['mutlu', 'Türkçe kelimeler bir orkestra gibidir: Ünlüler aynı takımdan çalarsa kulağa hoş gelir.'],
    h: `<div class="kural">Bir kelimenin ilk hecesinde <i class="m">kalın</i> ünlü varsa sonraki hecelerde de kalın; <i class="s">ince</i> ünlü varsa sonrakilerde de ince ünlü bulunur. Buna <b>büyük ünlü uyumu</b> denir.</div>
     <div class="harfler"><span class="ka">ka</span><span class="ka">pı</span><span class="ka">cı</span><span>→ a ı ı: hepsi kalın ✓</span></div>
     <div class="harfler"><span class="in">çi</span><span class="in">çek</span><span class="in">çi</span><span>→ i e i: hepsi ince ✓</span></div>
     <div class="ornek"><b>Uyanlar</b>yolculuk, dağlarımız, çiçekler, güneşli, oyuncak</div>`,
    kontrol: { t: 'coklu', q: 'Büyük ünlü uyumuna <b>uyan</b> kelimeleri seç.', o: ['yolculuk', 'kitap', 'güzellik', 'kardeş', 'ormanlar'], d: [0, 2, 4], ox: ['o-u-u: hepsi kalın.', 'i-a: önce ince sonra kalın.', 'ü-e-i: hepsi ince.', 'a-e: kalından inceye geçiyor.', 'o-a-a: hepsi kalın.'] } },
  { b: 'Uyuma girmeyenler', m: ['sasir', 'Ama dikkat! Her kelime bu kurala uymaz. “Kitap” da “kalem” de kurala uymuyor!'],
    h: `<p>Uyuma girmeyen kelimeler genellikle şunlardır:</p>
     <div class="kural">1. Başka dillerden gelen kelimelerin çoğu: <i class="k">kitap, kalem, otobüs, televizyon, mikrofon</i><br>2. Bazı Türkçe kelimeler: <i class="k">anne, kardeş, elma, hangi, şişman</i><br>3. Birleşik kelimeler: <i class="k">bilgisayar, Karadeniz, açıkgöz</i></div>
     <div class="dikkat">Bazı ekler hiç değişmez, bu yüzden kelimeyi uyumdan çıkarır: <b>-ken</b> (okurken), <b>-daş</b> (arkadaş), <b>-yor</b> (geliyor), <b>-gil</b> (teyzemgil).</div>
     <div class="ornek"><b>Ekler son heceye bakar</b>Uyuma girmeyen bir kelimeye ek gelince ek, son hecedeki ünlüye uyar: kitap-<i class="y">lar</i>, kalem-<i class="y">ler</i>, otobüs-<i class="y">te</i>.</div>`,
    kontrol: { t: 'isaret', q: 'Cümlede büyük ünlü uyumuna <b>uymayan</b> kelimelere dokun.', metin: 'Ablam yeni {kitaplarını} ve {kalemlerini} {otobüste} unuttu.', x: 'kitap (i-a), kalem (a-e), otobüs (o-ü) başka dillerden gelmiştir ve büyük ünlü uyumuna uymaz. Ablam (a-a), yeni (e-i), unuttu (u-u-u) uyar.' } },
  { b: 'Uyumu nasıl kontrol ederim?', m: ['dusun', 'Üç adımda dedektif ol!'],
    h: `<div class="kural">1. Kelimeyi hecelerine ayır.<br>2. Her hecenin ünlüsünü sırayla yaz.<br>3. Hepsi kalın takımdan mı (a ı o u), hepsi ince takımdan mı (e i ö ü)? Karışıksa uyum yoktur.</div>
     <div class="ornek"><b>Uygulama</b>“arkadaşlık” → ar-ka-daş-lık → a a a ı → hepsi kalın ✓<br>“öğretmen” → öğ-ret-men → ö e e → hepsi ince ✓<br>“tiyatro” → ti-yat-ro → i a o → karışık ✗</div>`,
    kontrol: { t: 'bosluk', q: 'Boşlukları doğru eklerle tamamla.', metin: 'Sınıfımızda yeni masa[[lar|ler]] ve kalem[[ler|lar]] var. Annem otobüs[[te|ta]] kitab[[ımı|imi]] okudu.', x: 'Ek, kelimenin son hecesindeki ünlüye uyar: masa (a) → -lar; kalem (e) → -ler; otobüs (ü) → -te; kitap (a) → -ımı.' } }
] };
KONU_DERS.buyukharf = { a: 'Büyük harflerin kullanımı', ik: '🔠', kartlar: [
  { b: 'Cümle başı ve kişi adları', m: ['mutlu', 'Büyük harf, okura “Burası önemli, burası özel!” diye seslenir.'],
    h: `<div class="kural">Cümleler büyük harfle başlar. Kişi adları, soyadları ve takma adlar büyük harfle yazılır.</div>
     <div class="ornek"><b>Örnek</b><i class="m">K</i>âşgarlı <i class="m">M</i>ahmut, <i class="m">D</i>ivanü Lugati’t-Türk’ü yazdı. <i class="m">Y</i>unus <i class="m">E</i>mre, <i class="m">N</i>asreddin <i class="m">H</i>oca</div>
     <div class="kural">Saygı sözleri ve unvanlar özel addan önce ya da sonra gelirse büyük harfle başlar.</div>
     <div class="ornek"><b>Örnek</b><i class="m">A</i>yşe <i class="m">H</i>anım, <i class="m">D</i>oktor <i class="m">S</i>elim <i class="m">B</i>ey, <i class="m">Ö</i>ğretmen <i class="m">R</i>ecep <i class="m">B</i>ey</div>
     <div class="dikkat">Unvan özel addan ayrı kullanılırsa küçük yazılır: “Bugün <b>doktora</b> gittik.”</div>`,
    kontrol: { t: 'mc', q: 'Hangi cümlede büyük harf yanlış kullanılmıştır?', o: ['Bugün Doktora gittik ve iğne olduk.', 'Ahmet Bey bize masal anlattı.', 'Kâşgarlı Mahmut kelimeleri derledi.', 'Ayşe Hanım çiçekleri suladı.'], ox: ['“doktor” burada bir kişinin adıyla kullanılmamış, küçük yazılmalı.', 'Unvan özel addan sonra geldiği için büyük.', 'Kişi adı büyük harfle.', 'Unvan özel addan sonra.'] } },
  { b: 'Yer, kurum ve eser adları', m: ['dusun', 'Haritada gösterebildiğin her özel yer ve tabelası olan her kurum büyük harfle başlar.'],
    h: `<div class="kural">Kıta, ülke, il, ilçe, köy, mahalle, cadde ve sokak adlarının her kelimesi büyük harfle başlar.</div>
     <div class="ornek"><b>Örnek</b><i class="m">A</i>sya, <i class="m">T</i>ürkiye, <i class="m">K</i>aramanoğlu, <i class="m">Ç</i>ekmeköy, <i class="m">S</i>ultan <i class="m">Ç</i>iftliği <i class="m">M</i>ahallesi, <i class="m">A</i>tatürk <i class="m">C</i>addesi</div>
     <div class="kural">Kurum, kuruluş ve kitap, dergi, gazete gibi eser adlarının her kelimesi büyük harfle başlar.</div>
     <div class="ornek"><b>Örnek</b><i class="m">T</i>ürk <i class="m">D</i>il <i class="m">K</i>urumu, <i class="m">M</i>illî <i class="m">E</i>ğitim <i class="m">B</i>akanlığı, <i class="m">S</i>afahat, <i class="m">D</i>ivanü <i class="m">L</i>ugati’t-<i class="m">T</i>ürk</div>
     <div class="dikkat">Özel ada gelen ek kesme işaretiyle ayrılır: Türkiye<b>’</b>nin, Kurum<b>’</b>a. Ama kurum adlarına gelen ekler ayrılmaz: Türk Dil Kurumunun.</div>`,
    kontrol: { t: 'isaret', q: 'Cümlede <b>büyük harfle başlaması gerektiği hâlde küçük yazılmış</b> kelimelere dokun.', metin: 'Geçen yaz {karadeniz} kıyısındaki {trabzon} şehrinde, {türk} {dil} {kurumu} tarafından hazırlanan sözlüğü inceledik.', x: 'Karadeniz ve Trabzon yer adı, Türk Dil Kurumu bir kurum adıdır; her kelimesi büyük harfle başlar.' } },
  { b: 'Tarihler, diller, milletler', m: ['sasir', 'Ay adları ne zaman büyük, ne zaman küçük? İpucu: Takvimde belli bir günü gösteriyor mu?'],
    h: `<div class="kural">Belirli bir tarih bildiren gün ve ay adları büyük harfle başlar.</div>
     <div class="ornek"><b>Örnek</b>29 <i class="m">E</i>kim 1923 <i class="m">P</i>azartesi · 1277’de <i class="m">K</i>aramanoğlu Mehmet Bey fermanını ilan etti.</div>
     <div class="dikkat">Belirli bir tarih bildirmiyorsa küçük yazılır: “Her yıl <b>ekim</b> ayında kitap fuarı açılır.” “<b>Pazartesi</b> günleri yüzmeye gideriz.” (cümle başı olduğu için büyük)</div>
     <div class="kural">Millet, boy, dil ve lehçe adları büyük harfle başlar: <i class="m">T</i>ürk, <i class="m">T</i>ürkçe, <i class="m">K</i>azak Türkçesi, <i class="m">O</i>ğuzlar.</div>`,
    kontrol: { t: 'dy', q: 'Yazımı doğru mu?', m: [['Her yıl Mayıs ayında bahar şenliği yapılır.', false, 'Belirli bir tarih yok, “mayıs” küçük yazılmalı.'], ['19 Mayıs 1919’da Atatürk Samsun’a çıktı.', true, 'Belirli tarih bildirdiği için büyük.'], ['Kazak türkçesinde de “mantı” kelimesi var.', false, 'Lehçe adı: “Kazak Türkçesi”.'], ['Oğuzlar Anadolu’ya yerleşti.', true, 'Boy ve yer adları büyük harfle başlar.']] } }
] };
KONU_DERS.virgul = { a: 'Virgülün kullanımı', ik: '✒️', kartlar: [
  { b: 'Sıralı cümleleri ayıran virgül', m: ['mutlu', 'Virgül, okurken kısa bir nefes aldığımız yerdir.'],
    h: `<div class="kural">Birbiriyle ilgili, art arda sıralanan cümleler virgülle ayrılır.</div>
     <div class="ornek"><b>Örnek</b>Mahmut sözlüğü açtı<i class="k">,</i> kelimeyi buldu<i class="k">,</i> anlamını defterine yazdı.</div>
     <div class="kural">Eş görevli kelimeler de virgülle ayrılır.</div>
     <div class="ornek"><b>Örnek</b>Türkü<i class="k">,</i> mâni<i class="k">,</i> tekerleme ve bilmece dilimizin hazineleridir.</div>
     <div class="dikkat">Son iki öge arasında “ve” varsa oraya virgül konmaz.</div>`,
    kontrol: { t: 'bosluk', q: 'Virgül gereken yerlere virgül, gerekmeyen yere boşluk (–) seç.', metin: 'Sabah erkenden kalktım[[,|–]] kahvaltımı yaptım[[,|–]] okula koştum. Çantama kitap[[,|–]] defter[[–|,]] ve kalem koydum.', x: '“ve”den önce virgül konmaz.' } },
  { b: 'Evet, hayır, peki, haydi', m: ['dusun', 'Bir isteği kabul ediyor ya da reddediyorsan virgül hemen arkandadır!'],
    h: `<div class="kural">Cümle içinde ret, kabul ve teşvik bildiren <b>evet, hayır, peki, tamam, olur, haydi</b> gibi kelimelerden sonra virgül konur.</div>
     <div class="ornek"><b>Örnek</b>Evet<i class="k">,</i> bu kelimenin anlamını biliyorum. · Hayır<i class="k">,</i> sözlüğü evde unutmadım. · Haydi<i class="k">,</i> kelime avına çıkalım!</div>
     <div class="kural">Hitap sözlerinden sonra da virgül konur: Sevgili arkadaşlar<i class="k">,</i> bugün sözlük haftası başlıyor.</div>`,
    kontrol: { t: 'isaret', q: 'Hangi kelimelerden <b>sonra</b> virgül unutulmuş? Dokun.', metin: '{Tamam} birlikte çalışalım. {Haydi} sözlüklerimizi açalım. Bu kelime çok eski. {Hayır} onu daha önce duymadım.', x: 'Tamam (kabul), Haydi (teşvik), Hayır (ret) kelimelerinden sonra virgül konmalıydı.' } },
  { b: 'Alıntı ve konuşma cümleleri', m: ['mutlu', 'Birinin sözünü tırnaksız aktarıyorsan virgül sözün bittiği yeri gösterir.'],
    h: `<div class="kural">Tırnak içine alınmayan alıntı cümlelerinden sonra virgül konur.</div>
     <div class="ornek"><b>Örnek</b>Sözlük özgürlüktür<i class="k">,</i> dedi öğretmenimiz.</div>
     <div class="kural">Hikâye gibi edebî eserlerde konuşma ifadesinden sonra, konuşanı gösteren kısımdan önce virgül konur.</div>
     <div class="ornek"><b>Örnek</b>— Bu kelimeyi nereden öğrendin<i class="k">,</i> diye sordu dedesi.</div>
     <div class="dikkat">Alıntı tırnak içindeyse virgül değil, tırnak kapanır: “Sözlük özgürlüktür.” dedi.</div>`,
    kontrol: { t: 'mc', q: 'Hangi cümlede virgül, tırnak içinde olmayan bir alıntıdan sonra kullanılmıştır?', o: ['Kelimeler yaşar ve yolculuk eder, demiş Kâşgarlı Mahmut.', 'Evet, sözlüğü ben hazırladım.', 'Sevgili dedeciğim, mektubumu okudun mu?', 'Kitabı aldım, okudum, arkadaşıma verdim.'], ox: ['Doğru: başkasının sözü tırnaksız aktarılmış.', 'Kabul bildiren kelimeden sonra.', 'Hitaptan sonra.', 'Sıralı cümleler.'] } }
] };
KONU_DERS.kelimeanlam = { a: 'Gerçek, mecaz ve terim anlam', ik: '🪄', kartlar: [
  { b: 'Bir kelime, birçok anlam', m: ['dusun', 'Bir kelime bazen kılık değiştirir. Hangi kılıkta olduğunu cümle söyler!'],
    h: `<table class="tbl5"><tr><th>Anlam</th><th>Ne demek?</th><th>Örnek</th></tr>
      <tr><td><b>Gerçek</b></td><td>Akla ilk gelen, sözlükteki ilk anlam</td><td>Bu <i class="m">soğuk</i> suyu iç.</td></tr>
      <tr><td><b>Mecaz</b></td><td>Gerçek anlamından uzaklaşıp yeni bir anlam kazanma</td><td>Bize çok <i class="k">soğuk</i> davrandı.</td></tr>
      <tr><td><b>Terim</b></td><td>Bir bilim, sanat ya da meslek alanına özgü anlam</td><td>Dik <i class="y">açı</i> 90 derecedir.</td></tr></table>
     <div class="ipucu5">Mecaz anlamı bulmak için “Bu kelime gerçekten bunu mu yapıyor?” diye sor. Bir davranış gerçekten soğuk olamaz; o hâlde mecaz!</div>`,
    kontrol: { t: 'sinif', q: 'Altı çizili kelimelerin anlamını seç.', sut: ['Gerçek', 'Mecaz', 'Terim'], s: [['Kelimeler arasında <i class="alt">yolculuk</i> ettik.', 1, 'Kelimelerin arasında gerçek bir yolculuk yapılmaz.'], ['Trenle uzun bir <i class="alt">yolculuk</i> yaptık.', 0], ['Bu cümlenin <i class="alt">öznesi</i> kim?', 2, 'Dil bilgisi terimi.'], ['Onun <i class="alt">tatlı</i> dili herkesi büyüledi.', 1], ['Kâğıdın <i class="alt">kenarını</i> kesti.', 0], ['Çemberin <i class="alt">çapı</i> 10 santimetre.', 2, 'Matematik terimi.']] } },
  { b: 'Sözlük nasıl okunur?', m: ['mutlu', 'Kâşgarlı Mahmut gibi bir kelime seyyahı olmak istiyorsan sözlük senin pasaportun!'],
    h: `<div class="ornek"><b>Bir sözlük maddesi</b><i class="m">seyyah</i> <span class="note">(isim, Arapça)</span><br>1. Gezgin, yolcu. <i>“Seyyahlar şehri hayranlıkla gezdi.”</i><br>2. <span class="note">mecaz</span> Bir konuyu merakla araştıran kimse.</div>
     <div class="kural">Sözlükte kelimenin önce <b>türü ve kökeni</b>, sonra <b>numaralı anlamları</b> verilir. İlk anlam genellikle gerçek anlamdır; “mecaz” ve terim alanları ayrıca belirtilir.</div>
     <div class="dikkat">Bir kelimenin anlamını bulduğunda cümleye yerleştirip dene: Anlam cümleye oturuyor mu?</div>`,
    kontrol: { t: 'mc', bag: { tur: 'html', h: `<div class="ornek"><b>Sözlükte “avlu”</b>1. Bir yapının çevresi duvarla çevrili açık alanı.<br>2. <span class="note">mimari</span> Cami, medrese gibi yapıların iç bahçesi.</div>` }, q: '“Mahmut, medresenin avlusunda arkadaşlarıyla tepük oynadı.” cümlesinde “avlu” kaçıncı anlamıyla kullanılmıştır?', o: ['2. anlamıyla, mimari terim olarak', '1. anlamıyla, mecaz olarak', 'Sözlükte bu anlamı yoktur.', 'Gerçek anlamından tamamen uzaklaşmıştır.'], x: 'Medrese bir yapı türüdür; avlu burada medresenin iç bahçesi anlamındadır.' } }
] };
KONU_DERS.deyim = { a: 'Deyim, atasözü ve kalıp sözler', ik: '🗝️', kartlar: [
  { b: 'Üç kardeş: deyim, atasözü, kalıp söz', m: ['mutlu', 'Bu üç kardeşin ortak özelliği: Hiçbirinin kelimelerini değiştiremezsin!'],
    h: `<table class="tbl5"><tr><th></th><th>Ne yapar?</th><th>Örnek</th></tr>
      <tr><td><b>Deyim</b></td><td>Bir durumu, hâli etkili ve kısa anlatır. Genellikle mastarla (-mak/-mek) biter.</td><td><i class="m">göz göze gelmek</i>, <i class="m">dili çözülmek</i></td></tr>
      <tr><td><b>Atasözü</b></td><td>Atalarımızın deneyimiyle oluşmuş, öğüt veren, yargı bildiren cümle.</td><td><i class="y">Birlikten kuvvet doğar.</i></td></tr>
      <tr><td><b>Kalıp söz</b></td><td>Belirli durumlarda söylenen, toplumca kabul görmüş söz.</td><td><i class="s">Kolay gelsin. Geçmiş olsun. Ellerinize sağlık.</i></td></tr></table>
     <div class="dikkat">Deyimin kelimelerini değiştiremezsin: “göz göze gelmek” yerine “göz göze bakışmak” diyemezsin.</div>`,
    kontrol: { t: 'sinif', q: 'Her sözü doğru gruba yerleştir.', sut: ['Deyim', 'Atasözü', 'Kalıp söz'], s: [['etekleri zil çalmak', 0], ['Damlaya damlaya göl olur.', 1], ['Hayırlı olsun.', 2], ['ağzı kulaklarına varmak', 0], ['Bilgi altından değerlidir.', 1, 'Yargı bildiren, öğüt veren bir söz.'], ['Afiyet olsun.', 2]] } },
  { b: 'Deyimin anlamını çözmek', m: ['dusun', 'Deyimin anlamını kelimelerde değil, cümlenin bütününde ara.'],
    h: `<div class="kural">Deyimlerin çoğu mecaz anlamlıdır. Anlamını bulmak için cümledeki durumu düşün.</div>
     <div class="ornek"><b>Örnek</b>“Sınav sonucunu duyunca <i class="m">etekleri zil çaldı</i>.” → Eteği yok ki zil çalsın! Demek ki çok sevindi.</div>
     <div class="ornek"><b>Örnek</b>“Yeni arkadaşıyla tanışınca <i class="m">dili çözüldü</i>.” → Önce susuyordu, sonra rahatça konuşmaya başladı.</div>`,
    kontrol: { t: 'eslestir', q: 'Deyimleri anlamlarıyla eşleştir.', c: [['göz göze gelmek', 'birbirine bakarken bakışları karşılaşmak'], ['pot kırmak', 'yanlışlıkla uygunsuz bir söz söylemek'], ['iğneyle kuyu kazmak', 'büyük bir işi az imkânla, sabırla yapmak'], ['gönül vermek', 'çok sevmek, bağlanmak']] } }
] };
KONU_DERS.dede = { a: '“de/da” bağlacı ve ek', ik: '🔍', kartlar: [
  { b: 'Bağlaç mı, ek mi?', m: ['dusun', 'Tek bir test var: “de”yi cümleden çıkar ve cümleyi yeniden oku!'],
    h: `<div class="kural"><b>Bağlaç olan “de/da”</b> “bile, dahi” anlamı katar; her zaman <i class="k">ayrı</i> yazılır. Cümleden çıkarınca anlam daralır ama cümle bozulmaz.</div>
     <div class="ornek"><b>Örnek</b>Kardeşim <i class="k">de</i> bizimle geldi. → Kardeşim bizimle geldi. ✓</div>
     <div class="kural"><b>Ek olan “-de/-da, -te/-ta”</b> yer, zaman bildirir; <i class="y">bitişik</i> yazılır. Çıkarınca cümle bozulur.</div>
     <div class="ornek"><b>Örnek</b>Kitap masa<i class="y">da</i>. → Kitap masa. ✗</div>
     <div class="ipucu5">Ek sert ünsüzden sonra “-te/-ta” olur (kitap<b>ta</b>); bağlaç hiçbir zaman “te/ta” olmaz!</div>`,
    kontrol: { t: 'sinif', q: '“de/da”nın görevini seç.', sut: ['Bağlaç (ayrı)', 'Ek (bitişik)'], s: [['Sen <i class="alt">de</i> gel.', 0], ['Okul<i class="alt">da</i> şenlik var.', 1], ['Türkçe<i class="alt">de</i> çok güzel atasözleri var.', 1], ['Kâşgarlı <i class="alt">da</i> kelimelere hayrandı.', 0], ['Sözlük çanta<i class="alt">da</i> duruyor.', 1]] } },
  { b: 'Sık yapılan yanlışlar', m: ['sasir', 'Mesajlaşırken en çok yapılan yanlışlardan biri budur!'],
    h: `<div class="ornek"><b>Yanlış → Doğru</b>Bende geleceğim. → Ben <i class="k">de</i> geleceğim.<br>Okulda de çalıştım. → Okulda <i class="k">da</i> çalıştım.<br>Evde ki kitaplar → Ev<i class="y">deki</i> kitaplar</div>
     <div class="dikkat">Bağlaç olan “de”, kendinden önceki kelimenin son ünlüsüne uyar ama asla ses değiştirip “te” olmaz: “Kitap <b>da</b> aldım.”</div>`,
    kontrol: { t: 'isaret', q: 'Yazımı <b>yanlış</b> olan kelimelere dokun.', metin: 'Dün {bende} kütüphaneye gittim. Orada eski bir sözlük buldum. {Sende} gelseydin {bende} çok sevinirdim. Kitaplıkta da yeni dergiler vardı.', x: '“Ben de”, “Sen de”: bağlaç ayrı yazılır. “Kitaplıkta” ise yer bildiren ektir.' } }
] };
KONU_DERS.mi = { a: 'Soru eki “mi”', ik: '❓', kartlar: [
  { b: 'Soru eki her zaman ayrı', m: ['mutlu', 'Soru eki “mi” biraz utangaçtır: Kelimeye yaklaşır ama ona hiç yapışmaz!'],
    h: `<div class="kural">Soru eki <b>mı, mi, mu, mü</b> her zaman ayrı yazılır. Kendinden önceki kelimenin son ünlüsüne uyar.</div>
     <div class="ornek"><b>Örnek</b>Okudun <i class="k">mu</i>? · Türkçe <i class="k">mi</i> konuşuyorsun? · Güzel <i class="k">mi</i>?</div>
     <div class="kural">Soru ekinden sonra gelen ekler soru ekine bitişik yazılır.</div>
     <div class="ornek"><b>Örnek</b>Geliyor <i class="k">musun</i>? · Hazır <i class="k">mıyız</i>? · Okul <i class="k">mudur</i>?</div>
     <div class="dikkat">“mi” bazen soru sormaz, pekiştirme yapar ama yine ayrı yazılır: “Güzel mi güzel bir gün!”</div>`,
    kontrol: { t: 'bosluk', q: 'Doğru yazımı seç.', metin: 'Atasözlerini [[biliyor musun|biliyormusun|biliyor mu sun]]? Bu şiiri sen [[mi|mı|mu]] yazdın? Yarın [[gelecek misiniz|gelecekmisiniz|gelecek mi siniz]]?', x: 'Soru eki ayrı, ondan sonraki ekler soru ekine bitişik yazılır.' } }
] };
KONU_DERS.siir = { a: 'Şiir bilgisi', ik: '🎼', kartlar: [
  { b: 'Şiirin yapı taşları', m: ['mutlu', 'Şiir, kelimelerin müzikle buluştuğu yerdir.'],
    h: `<div class="grafik5">${'' /* çizim aşağıda */}</div>
     <table class="tbl5"><tr><th>Kavram</th><th>Anlamı</th></tr>
      <tr><td><b>Dize (mısra)</b></td><td>Şiirdeki her bir satır</td></tr>
      <tr><td><b>Dörtlük (kıta)</b></td><td>Dört dizeden oluşan bölüm</td></tr>
      <tr><td><b>Nakarat</b></td><td>Her bölümün sonunda tekrar eden dize ya da dizeler</td></tr>
      <tr><td><b>Uyak (kafiye)</b></td><td>Dize sonlarındaki ses benzerliği: dil<i class="k">im</i> / gül<i class="k">üm</i></td></tr></table>
     <div class="ornek"><b>Hesap ipucu</b>5 dörtlükten oluşan bir şiirde 5 × 4 = <b>20 dize</b> vardır.</div>`,
    kontrol: { t: 'mc', bag: { tur: 'sahne', ad: 'siir' }, q: 'Görseldeki şiir bölümünde kırmızı yazılan ve her dörtlüğün sonunda yinelenen dizeye ne ad verilir?', o: ['Nakarat', 'Kıta', 'Uyak', 'Başlık'], ox: ['Doğru: tekrar eden dize nakarattır.', 'Kıta, dörtlüğün kendisidir.', 'Uyak, dize sonlarındaki ses benzerliğidir.', 'Başlık şiirin adıdır.'] } }
] };
KONU_DERS.siir.kartlar[0].h = KONU_DERS.siir.kartlar[0].h.replace('<div class="grafik5"></div>', '<div class="grafik5">' + SAHNE_T1_SIIR() + '</div>');
function SAHNE_T1_SIIR() { return `<svg viewBox="0 0 320 120" role="img" aria-label="Şiir ve dörtlük"><rect width="320" height="120" rx="16" fill="#fff3d6"/><g font-family="Nunito" font-weight="800" font-size="12" fill="#272a6e"><text x="24" y="30">Dilimiz bir çınar, kökü derinde</text><text x="24" y="50">Her dalı bir türkü, her yaprak söz</text><text x="24" y="70">Atalar söylemiş, biz de sevinçle</text><text x="24" y="90" fill="#e2533d">Türkçemiz ışıktır, yolumuza göz</text></g><path d="M264 20 v76" stroke="#7a3fd1" stroke-width="4" stroke-linecap="round"/><text x="272" y="62" font-family="Baloo 2" font-weight="800" font-size="13" fill="#7a3fd1">1 kıta</text><text x="24" y="110" font-family="Nunito" font-size="10" font-weight="700" fill="#a86a00">Örnek dörtlük (Mürek’in şiiri)</text></svg>`; }
KONU_DERS.ki = { a: '“ki” bağlacı ve “-ki” eki', ik: '🔗', kartlar: [
  { b: 'Bağlaç ki, ek -ki', m: ['dusun', '“ki”nin de bir testi var: Ek olan “-ki”, “-deki” sorusuna cevap verir!'],
    h: `<div class="kural"><b>Bağlaç olan “ki”</b> cümleleri ya da sözleri birbirine bağlar, <i class="k">ayrı</i> yazılır: Biliyorum <i class="k">ki</i> başaracaksın. Öyle yoruldum <i class="k">ki</i>…</div>
     <div class="kural"><b>Ek olan “-ki”</b> “bulunma, ait olma” anlamı katar, <i class="y">bitişik</i> yazılır: masada<i class="y">ki</i> kaşık, yarın<i class="y">ki</i> gösteri, benim<i class="y">ki</i>.</div>
     <div class="dikkat">Kalıplaşmış kelimeler bitişik yazılır: <b>belki, sanki, çünkü, oysaki, mademki, halbuki</b>.</div>
     <div class="ipucu5">“-ki”yi atıp yerine “-de bulunan” diyebiliyorsan ektir: masadaki kaşık = masada bulunan kaşık.</div>`,
    kontrol: { t: 'sinif', q: '“ki”nin yazımı doğru mu?', sut: ['Doğru', 'Yanlış'], s: [['Beldemizdeki kaşık ustası', 0], ['Biliyorumki bu işi sen yaptın.', 1, 'Bağlaç: “Biliyorum ki”'], ['Sanki rüya görüyorum.', 0, 'Kalıplaşmış, bitişik.'], ['Duvarda ki tablo çok eski.', 1, 'Ek: “Duvardaki”'], ['Öyle güzel konuştu ki herkes dinledi.', 0]] } }
] };
KONU_DERS.yabanci = { a: 'Yabancı kelimelere Türkçe karşılık', ik: '🛡️', kartlar: [
  { b: 'Türkçesi varken…', m: ['mutlu', 'Türkçenin söz varlığı çok zengin. Çoğu yabancı kelimenin güzel bir Türkçe karşılığı var!'],
    h: `<table class="tbl5"><tr><th>Yabancı söz</th><th>Türkçe karşılığı</th></tr>
      <tr><td>like</td><td>beğeni</td></tr><tr><td>start vermek</td><td>başlatmak</td></tr><tr><td>mouse</td><td>fare</td></tr><tr><td>online</td><td>çevrim içi</td></tr><tr><td>feedback</td><td>geri bildirim</td></tr><tr><td>full</td><td>dolu, tam</td></tr></table>
     <div class="kural">Türkçe karşılığı bulunan yabancı kelimeleri kullanmak yerine Türkçelerini tercih ederiz. Bu, dilimizi korumanın en kolay yoludur.</div>`,
    kontrol: { t: 'eslestir', q: 'Yabancı sözleri Türkçe karşılıklarıyla eşleştir.', c: [['selfie', 'özçekim'], ['e-mail', 'e-posta'], ['online', 'çevrim içi'], ['prodüktör', 'yapımcı']] } }
] };

/* ============================== METİNLER ============================== */
/* ---------- 1. Bir Kelime Seyyahı ---------- */
DERS.t1m1 = { ik: '🧳', kart: ['unluler', 'kelimeanlam', 'virgul'],
  giris: 'Bu metinde küçük Mahmut’un kelimelerin peşinde çıktığı yolculuğa tanık olacaksın. Önce ünlüleri ve ünsüzleri tanıyalım, sonra kelimelerin anlam dünyasına dalalım!',
  strateji: [
    SK('🧭', 'Strateji: Ön bilgiyi harekete geçir + Tahmin et', 'İyi okur, okumadan önce düşünür', `<p>Bir metne başlamadan önce kendine şunları sor:</p><div class="kural">1. Başlık bana ne söylüyor?<br>2. Görselde neler var?<br>3. Bu konuda daha önce ne biliyorum, ne yaşadım?</div>
      <div class="ornek"><b>Mürek düşünüyor (model)</b>“Başlık <i>Bir Kelime Seyyahı</i>. Seyyah gezgin demek. Ama kelime nasıl gezer? Belki biri kelimeleri toplamak için yolculuğa çıkıyordur. Görselde bir harita ve kitap var. Galiba bu bir sözlüğün hikâyesi!”</div>
      <div class="dikkat">Tahminin yanlış çıkabilir; önemli olan bir ipucuna dayanması. Okurken tahminini kontrol et.</div>`, ['dusun', 'Önce ben sesli düşüneyim, sonra birlikte yapalım, en sonunda sen tek başına yap!'], 1, 3),
    { t: 'tahmin', k: 'tahmin', bag: { tur: 'sahne', ad: 'seyyah' }, q: 'Başlık “Bir Kelime Seyyahı”, görselde bir harita ve kitap var. Bu metin büyük olasılıkla ne anlatıyor?', o: ['Kelimeleri derlemek için Türk boylarını gezen birinin hikâyesi', 'Dünyayı gemiyle dolaşan bir kaptanın maceraları', 'Bir kütüphanede kaybolan çocuğun korku hikâyesi', 'Haritaları nasıl okuyacağımızı anlatan bir rehber'], ipucu: ['Başlık', 'Görsel', 'Ön bilgim', 'Yaşantım'], yaz: 'Tahminini bir cümleyle gerekçelendir: “Bence…, çünkü…”', x: 'Mürek’in tahmini: Kelimeler (başlık) + harita ve kitap (görsel) → kelimeleri toplamak için yolculuk. Metin gerçekten de Kâşgarlı Mahmut’un Türk boylarının kelimelerini derlemesini anlatıyor.' },
    SK('🗝️', 'Strateji: Anahtar kelimeleri bul', 'Anahtar kelime nedir?', `<div class="kural">Anahtar kelimeler, metnin konusunu taşıyan, sık tekrar edilen ve çıkarıldığında metnin anlaşılmasını zorlaştıran kelimelerdir.</div>
      <div class="ornek"><b>Birlikte deneyelim</b>“Mahmut, Türk boylarını dolaşıp her boyun kullandığı <i class="alt">kelimeleri</i> deftere yazdı. Bu <i class="alt">kelimeler</i>den bir <i class="alt">sözlük</i> oluşturdu.” → Anahtar kelimeler: <b>kelime, sözlük, Türk boyları</b></div>
      <div class="ipucu5">Anahtar kelimeyi bulmak için: Hangi kelime tekrar ediyor? Başlıkla hangi kelime bağlantılı?</div>`, ['mutlu', 'Şimdi kavram haritası ile anahtar kelimeleri düzenleyelim.'], 2, 3),
    { t: 'isaret', k: 'anahtar', bag: null, q: 'Paragraftaki <b>anahtar kelimelere</b> dokun (3 tane).', metin: 'Küçük Mahmut her gün yeni {kelimeler} öğrenmek için çarşıya giderdi. Tüccarların, çobanların, ustaların kullandığı {kelimeleri} dinler, akşam olunca hepsini {sözlük} defterine yazardı. Yıllar sonra bu defter, Türk boylarının dilini anlatan büyük bir eser oldu.', ip: 'Hangi kelime iki kez geçiyor? Mahmut akşamları neye yazıyor?', x: 'Metin “kelime toplama” ve “sözlük” üzerine kurulu; çarşı, tüccar gibi kelimeler ayrıntıdır.' },
    { t: 'harita', k: 'anahtar', sekil: 'kavram', merkez: '📖 Kelime Seyyahı', q: 'Kavram haritasını tamamla: Kâşgarlı Mahmut’un yolculuğunda neler vardı?', kutular: [{ e: 'Kim?', a: 'Kâşgarlı Mahmut' }, { e: 'Ne yaptı?', a: 'Kelime derledi' }, { e: 'Nereleri gezdi?', a: 'Türk boylarını' }, { e: 'Ortaya ne çıktı?', a: 'Divanü Lugati’t-Türk' }], fazla: ['Evliya Çelebi', 'Para biriktirdi'], x: 'Divanü Lugati’t-Türk, Türkçenin ilk sözlüklerinden biridir (11. yüzyıl).' },
    { t: 'kanit', k: 'cikarim', bag: { tur: 'metin', baslik: 'Tepük oyunu', c: ['Mahmut ve arkadaşları avluda bir topla oynuyordu.', 'Top, deriden yapılmıştı ve ayakla tepilerek atılıyordu.', 'Mahmut oyunun adını sordu, çocuklar gülerek “Tepük!” dedi.', 'Mahmut hemen defterini çıkarıp bu kelimeyi yazdı.'] }, q: 'Oyuna “tepük” adının verilmesinin sebebi nedir? Cevabını seç, sonra kanıt cümlesine dokun.', o: ['Topun ayakla tepilerek oynanması', 'Topun deriden yapılması', 'Çocukların gülerek konuşması', 'Mahmut’un defterine yazması'], kanit: 1, x: '“tep-” (ayakla vurmak) fiilinden “tepük” kelimesi türemiştir. Kanıt 2. cümlede: “ayakla tepilerek atılıyordu.”' }
  ],
  alistirma: [
    { t: 'mc', k: 'unluler', bag: { tur: 'mesaj', kim: '6A Türkçe Kulübü', ik: '📚', m: [['Elif', 'Bugünün bulmacası: 2 heceli, ünlüleri “ince-ince”, ilk harfi “s” 😊'], ['Kerem', 'İpucu ver lütfen!'], ['Elif', 'Kâşgarlı Mahmut’un yazdığı eserin türü 📖'], ['Sen', 'Buldum galiba…', true]] }, q: 'Elif’in bulmacasının cevabı hangisidir?', o: ['sözlük', 'sanat', 'saray', 'sözcü'], ox: ['söz-lük: ö ve ü ince, 2 hece, eser türü ✓', 'a-a kalın ünlüler.', 'a-a kalın ve eser türü değil.', 'ö-ü ince ama eser türü değil, anlamı tutmuyor.'], x: 'Hem ses bilgisini (ince ünlüler) hem anlamı (eser türü) birlikte kullandın.' },
    { t: 'sinif', k: 'unluler', venn: true, q: 'Ünlüleri Venn şemasına yerleştir: Hangileri kalın, hangileri yuvarlak, hangileri ikisi birden?', sut: ['Yalnız kalın', 'Kalın ve yuvarlak', 'Yalnız yuvarlak'], s: [['a', 0], ['ı', 0], ['o', 1], ['u', 1], ['ö', 2], ['ü', 2]], x: 'Kalın ünlüler a ı o u; yuvarlak ünlüler o ö u ü. Kesişim: o ve u.' },
    { t: 'mc', k: 'gorsel', bag: { tur: 'grafik', baslik: 'Bir haftada sözlükte en çok aradığımız kelime türleri', v: [['Mecaz|anlam', 18], ['Terim|anlam', 11], ['Deyim', 25], ['Yabancı|kelime', 7]], birim: '', not: '6A sınıfının sözlük günlüğünden' }, q: 'Grafiğe göre aşağıdakilerden hangisi <b>söylenemez</b>?', o: ['Sınıfın en az aradığı tür terim anlamlı kelimelerdir.', 'En çok deyimlerin anlamı aranmıştır.', 'Mecaz anlamlı kelimeler terimlerden daha çok aranmıştır.', 'Yabancı kelimeler en az aranan türdür.'], ox: ['Yanlış bilgi: En az aranan yabancı kelimeler (7), terimler değil (11).', 'Deyim 25 ile en yüksek.', '18 > 11.', '7 ile en düşük.'], x: 'Grafik sorularında her seçeneği sütunlardaki sayılarla tek tek karşılaştır.' },
    { t: 'dy', k: 'kelimeanlam', bag: { tur: 'metin', p: ['Mahmut’un <i class="alt">kalbi</i> heyecanla çarpıyordu. Bu kelime <i class="alt">hazinesini</i> kimseye kaptırmayacaktı. Defterinin <i class="alt">sayfaları</i> doldukça yüzü <i class="alt">aydınlanıyordu</i>.'] }, q: 'Altı çizili kelimelerle ilgili yargıları değerlendir.', m: [['“kalbi” gerçek anlamda kullanılmıştır.', true, 'Kalp gerçekten çarpar.'], ['“hazine” gerçek anlamda kullanılmıştır.', false, 'Altın dolu sandık değil, değerli kelimeler kastediliyor: mecaz.'], ['“sayfalar” gerçek anlamdadır.', true], ['“yüzü aydınlanmak” mecaz anlamdadır.', true, 'Yüzüne ışık vurmuyor; mutlu oluyor.']] },
    { t: 'isaret', k: 'virgul', q: 'Bu mesajda virgül eksik olan yerlerden <b>önceki</b> kelimelere dokun.', bag: { tur: 'html', h: '<p class="note">Kerem’in sınıf grubuna yazdığı mesaj:</p>' }, metin: '{Evet} sözlük projesine ben de katılıyorum. Kelimeleri {toplayacağız} anlamlarını {yazacağız} örnek cümle kuracağız. {Haydi} hemen başlayalım!', x: 'Evet (kabul), Haydi (teşvik) sonrası virgül; sıralı cümleler (toplayacağız, yazacağız) arasında virgül.' },
    { t: 'sira', k: 'ozet', q: 'Mahmut’un kelime yolculuğundaki olayları oluş sırasına diz.', o: ['Mahmut avluda yeni bir oyun gördü.', 'Oyunun adını çocuklara sordu.', 'Öğrendiği kelimeyi defterine yazdı.', 'Yıllar boyunca topladığı kelimelerden bir sözlük oluşturdu.'] },
    { t: 'acik', k: 'kelimeanlam', q: '“Sözlük özgürlüktür.” sözünü nasıl yorumluyorsun? En az iki cümleyle açıkla.', c: [[2, 'Sözlüğün kelime/anlam öğrenmeyi sağladığını belirtme', ['kelime', 'anlam', 'ogren', 'bilgi'], 1], [2, 'Özgürlükle bağ kurma: kendini ifade etme, düşünme', ['ifade', 'anlat', 'dusun', 'ozgur', 'istedigim', 'kendimi'], 1], [1, 'Gerekçe ya da örnek verme', ['cunku', 'ornegin', 'mesela', 'icin'], 1]], m: 'Sözlük bize yeni kelimeler ve anlamlar öğretir. Ne kadar çok kelime bilirsek duygu ve düşüncelerimizi o kadar özgürce ifade ederiz. Çünkü kelimesi az olan kişi istediğini anlatmakta zorlanır.' }
  ],
  yazma: { baslik: 'Kelime Pasaportu: Bir kelimenin yolculuğu', gorev: '<p>Sen de bir kelime seyyahısın! Sevdiğin bir kelimeyi seç ve onu tanıtan <b>bir paragraf</b> yaz: Ne anlama geliyor, gerçek ve mecaz anlamı var mı, nerede kullanılıyor? Paragrafında en az bir yerde <b>sıralı cümleleri virgülle</b> ayır.</p>',
    plan: { okur: [['Sınıf arkadaşlarım', 'Panoda okuyacaklar'], ['Ailem', 'Akşam evde okuyacaklar'], ['Küçük kardeşim', 'Daha sade anlatmalıyım']], fikir: ['Kelimenin anlamı', 'Kelimenin mecaz anlamı', 'Kelimeyle örnek cümle', 'Kelimeyi nereden öğrendim', 'Kelimeyi neden seviyorum', 'Başka dillerdeki benzeri'], en: 3, not: 'Önce kelimeni seç. Sonra hangi bilgileri vereceğini planla. Okurunu düşün: Kime yazıyorsun?' },
    taslak: { min: 50, cumle: 4, baslatici: ['Benim kelimemin adı…', 'Sözlükte bu kelimenin…', 'Mecaz anlamda kullanıldığında…', 'Örneğin', 'Bu kelimeyi seviyorum çünkü'], kontrol: [['En az bir yerde virgül kullandın', ',\\s*\\S', 1]] },
    ozk: ['Kelimemin anlamını açıkladım.', 'Gerçek ve mecaz anlamını ayırdım ya da örnek verdim.', 'Cümlelerime büyük harfle başlayıp noktalama işaretiyle bitirdim.', 'Sıralı cümleleri virgülle ayırdım.', 'Okurumu düşünerek açık bir dille yazdım.'],
    model: '<b>Işık</b> benim en sevdiğim kelime. Sözlükte ilk anlamı, karanlığı aydınlatan şeydir. Mecaz anlamda ise umut demektir: “Sen bu ailenin ışığısın.” Bu kelimeyi dedemden öğrendim, ona sordum, sözlükten baktım, defterime yazdım. Işık kelimesini seviyorum çünkü bana hep güzel şeyleri hatırlatıyor. Sen de kendine bir kelime seç ve onun yolculuğuna çık!' }
};

/* ---------- 2. Türkçenin Beyliği ---------- */
DERS.t1m2 = { ik: '👑', kart: ['buyukunlu', 'dede', 'deyim'],
  giris: 'Bu metin Türkçenin tarih boyunca nasıl korunduğunu ve güçlendiğini anlatıyor. Kelimelerimizin ses uyumunu ve “de/da”nın sırrını çözeceğiz!',
  strateji: [
    SK('🖼️', 'Strateji: Görselle iletilen anlam', 'Görseller de konuşur', `<div class="kural">Fotoğraf, harita, tablo ve infografikler metnin söylediklerini destekler ya da yeni bilgi verir. Bir görseli okurken: Başlığına, sayılara, renklere ve açıklama yazısına bak.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Bu infografikte üç tarih var: 735, 1072, 1277. Sıralı yazılmış, demek ki Türkçenin yolculuğunu adım adım gösteriyor. Her birinin altında bir eser ya da olay var.”</div>`, ['dusun', 'Bir görsel, bin kelimeye bedeldir; ama onu okumayı bilene!'], 1, 2),
    { t: 'mc', k: 'gorsel', bag: { tur: 'info', baslik: 'Türkçenin zaman yolculuğu', k: [['🪨', '735', 'Göktürk yazıtları: Türkçe ilk kez taşa yazıldı'], ['📖', '1072', 'Divanü Lugati’t-Türk tamamlandı'], ['📜', '1277', 'Karamanoğlu Mehmet Bey’in Türkçe fermanı'], ['🏛️', '1932', 'Türk Dil Kurumu kuruldu']] }, q: 'İnfografiğe göre aşağıdakilerden hangisine <b>ulaşılamaz</b>?', o: ['Türk Dil Kurumunun ilk başkanının kim olduğuna', 'Türkçenin ilk yazılı belgelerinin taşa yazıldığına', 'Kâşgarlı Mahmut’un eserini 11. yüzyılda tamamladığına', 'Türkçeyle ilgili bir fermanın 13. yüzyılda ilan edildiğine'], ox: ['İnfografikte başkanla ilgili bilgi yok.', '735: taşa yazıldı.', '1072 = 11. yüzyıl.', '1277 = 13. yüzyıl.'], x: 'Yıldan yüzyıl bulmak için: 1072 → 1000’ler → 11. yüzyıl.' },
    { t: 'harita', k: 'anafikir', sekil: 'balik', merkez: 'Türkçe güçlü bir dil olarak yaşadı', q: 'Balık kılçığı şemasını tamamla: Türkçeyi yaşatan sebepler nelerdir?', kutular: [{ e: 'Yazıya geçirilmesi', a: 'Yazıtlar ve kitaplar' }, { e: 'Yöneticilerin desteği', a: 'Karamanoğlu fermanı' }, { e: 'Halkın kullanması', a: 'Türküler ve atasözleri' }, { e: 'Bilimsel çalışmalar', a: 'Sözlükler ve TDK' }], fazla: ['Yabancı kelimeler'], x: 'Sebep-sonuç ilişkisini gösteren balık kılçığı, bilgilendirici metinleri düzenlemek için harika bir araçtır.' }
  ],
  alistirma: [
    { t: 'kanit', k: 'anafikir', bag: { tur: 'metin', baslik: 'Bir ferman', c: ['Yıl 1277’ydi.', 'Karamanoğlu Mehmet Bey, divanda, dergâhta, mecliste ve meydanda Türkçeden başka dil konuşulmamasını istedi.', 'O dönemde resmî yazışmalarda başka diller kullanılıyordu.', 'Bu karar, Türkçeye “devlet dili” olma yolunda güç verdi.'] }, q: 'Bu metne göre Karamanoğlu Mehmet Bey’in kararının <b>sonucu</b> nedir? Cevabı seç ve kanıt cümlesine dokun.', o: ['Türkçenin devlet dili olarak güçlenmesi', 'Resmî yazışmaların yabancı dilde yapılması', 'Dergâhların kapatılması', 'Türkçenin yalnızca halk arasında kalması'], kanit: 3, x: 'Sonuç bildiren cümle 4. cümledir: “güç verdi”.' },
    { t: 'isaret', k: 'buyukunlu', q: 'Büyük ünlü uyumuna <b>uyan</b> kelimelere dokun (5 tane).', metin: '{Atalarımız} {dilimizi} {yüzyıllar} boyunca {korudu}. Kitap ve kalem bu yolda en büyük {yardımcıydı}.', x: 'Atalarımız (a-a-ı-ı), dilimizi (i-i-i-i), yüzyıllar (ü-ü-ı-a… dikkat: “yüzyıl” birleşik! ama ses olarak ü-ü-ı-a karışık) — Bu soruda yüzyıllar uymaz; aşağıya bak.' },
    { t: 'sinif', k: 'dede', bag: { tur: 'mesaj', kim: 'Ahilik Projesi Grubu', ik: '🛠️', m: [['Zeynep', 'Ben<i class="alt">de</i> lonca hakkında bilgi var, getiririm.'], ['Can', 'Ben <i class="alt">de</i> ahilik videosunu buldum!'], ['Zeynep', 'Okul<i class="alt">da</i> mı izleyelim?'], ['Can', 'Evet, kütüphane<i class="alt">de</i> projeksiyon var.'], ['Sen', 'Ben <i class="alt">de</i> sunumu hazırlarım 👍', true]] }, q: 'Mesajlardaki altı çizili “de/da”ları incele. Görevini seç.', sut: ['Bağlaç', 'Ek (yer)'], s: [['Zeynep: “Bende…”', 1, 'Bende = benim yanımda. Yer bildirir, bitişik doğru.'], ['Can: “Ben de videoyu…”', 0], ['Zeynep: “Okulda…”', 1], ['Can: “kütüphanede…”', 1], ['Sen: “Ben de sunumu…”', 0]], x: 'Zeynep’in “Bende bilgi var” cümlesi doğrudur: “benim yanımda bilgi var” demek.' },
    { t: 'eslestir', k: 'deyim', q: 'Hikâyedeki durumları uygun deyim ya da atasözüyle eşleştir.', c: [['Usta, çırağa yıllarca sabırla meslek öğretti.', 'Sabrın sonu selamettir.'], ['Esnaf hep birlikte çalışınca çarşı güçlendi.', 'Birlikten kuvvet doğar.'], ['Sadece konuşup hiçbir şey yapmayan tüccar zarar etti.', 'Lafla peynir gemisi yürümez.'], ['Çekingen çırak, ustası onu övünce rahatça konuştu.', 'dili çözülmek']] },
    { t: 'mc', k: 'deyim', bag: { tur: 'afis', renk: 'linear-gradient(135deg,#5a1720,#e09100)', ik: '🛠️', ust: 'Okulumuzda Ahilik Haftası', bas: '“Eline, beline, diline sahip ol!”', alt: 'Dürüstlük · Yardımlaşma · Çalışkanlık' }, q: 'Afişteki söz, okurlara hangi öğüdü vermektedir?', o: ['Davranışlarımızı ve sözlerimizi kontrol etmeliyiz.', 'Çok çalışıp zengin olmalıyız.', 'Ellerimizi her zaman temiz tutmalıyız.', 'Az konuşup çok uyumalıyız.'], ox: ['El (iş/davranış), bel ve dil (söz) sahip olunması gerekenlerdir: kendini kontrol.', 'Zenginlikten söz edilmiyor.', 'Kelimeyi gerçek anlamıyla düşünmek yanlış olur.', 'Uyku ile ilgisi yok.'], x: 'Ahilik ilkesi: başkasının malına el uzatmamak, ahlaklı yaşamak ve kötü söz söylememek.' },
    { t: 'bosluk', k: 'buyukunlu', q: 'Ekleri büyük ünlü uyumuna ya da son heceye göre seç.', metin: 'Ahi[[ler|lar]] çarşı[[da|de]] dükkân açardı. Usta[[lar|ler]] çırak[[ları|leri]] yetiştirir, kalfa[[lara|lere]] meslek öğretirdi.', x: 'Ahi (i) → -ler; çarşı (ı) → -da; usta (a) → -lar; çırak (a) → -ları; kalfa (a) → -lara.' },
    { t: 'acik', k: 'anafikir', q: 'Sence bugün Türkçeyi korumak için bir öğrenci neler yapabilir? İki öneri yaz ve birini gerekçelendir.', c: [[2, 'En az iki öneri', ['oku', 'yaz', 'kitap', 'turkce karsilik', 'sozluk', 'dogru konus', 'yabanci kelime', 'siir', 'atasoz'], 2], [2, 'Gerekçe bildirme', ['cunku', 'boylece', 'bu sayede', 'icin', 'sebeb'], 1], [1, 'Büyük harfle başlayan düzgün cümleler', ['^\\s[A-ZÇĞİÖŞÜ]'], 1]], m: 'Bir öğrenci her gün kitap okuyabilir ve yabancı kelimeler yerine Türkçe karşılıklarını kullanabilir. Çünkü kitap okudukça kelime hazinemiz genişler ve dilimizi daha doğru kullanırız.' }
  ],
  yazma: { baslik: 'Afiş metni: “Türkçemin Bekçisiyim”', baslikIste: true, gorev: '<p>Okul panosu için Türkçeyi doğru ve güzel kullanmaya çağıran bir <b>afiş metni</b> yaz. İlk satıra dikkat çekici bir <b>başlık (slogan)</b> koy. Metninde en az <b>bir deyim ya da atasözü</b> kullan ve ünlü uyumuna dikkat et.</p>',
    plan: { okurSoru: 'Afişin kimlere seslenecek?', okur: [['Okuldaki öğrenciler', 'Samimi bir dil'], ['Öğretmen ve veliler', 'Daha resmî bir dil'], ['Herkes', 'Kısa ve akılda kalıcı']], fikir: ['Türkçemiz zengin bir dildir', 'Yabancı kelime yerine Türkçesini kullan', 'Kitap okumak dili güçlendirir', 'Atalarımız dilimizi korudu', 'Mesajlaşırken de yazım kurallarına uy', 'Atasözü ve deyimleri kullan'], en: 3, not: 'Afiş metni kısa, etkili ve çağrı yapan bir metindir. Okurun bir şey yapmasını istersin: “Haydi…”, “Sen de…”' },
    taslak: { min: 35, cumle: 3, kelAd: 'Kullanabileceğin deyim ve atasözleri', kelimeler: ['Birlikten kuvvet doğar', 'Damlaya damlaya göl olur', 'dili çözülmek', 'gönül vermek', 'Lafla peynir gemisi yürümez', 'Tatlı dil yılanı deliğinden çıkarır'], kelEn: 1, baslatici: ['Haydi,', 'Sen de', 'Unutma ki', 'Atalarımız ne güzel söylemiş:', 'Türkçemiz'] },
    ozk: ['Başlığım kısa ve dikkat çekici.', 'Okura seslenen bir çağrı yaptım.', 'En az bir deyim ya da atasözü kullandım.', '“de/da”ları doğru yazdım.', 'Büyük harfleri ve noktalamayı kontrol ettim.'], dilAd: 'Dil: deyim/atasözü kullanımı',
    model: '<b>Türkçem Benim Sesim</b><br>Haydi, sen de Türkçenin bekçisi ol! Atalarımız ne güzel söylemiş: Damlaya damlaya göl olur. Her gün doğru kullandığın bir kelime, dilimizi biraz daha güçlendirir. Mesajlarında da yabancı kelimeler yerine Türkçesini seç.' }
};
/* isaret açıklamasını düzelt: yüzyıllar uyumsuzdur */
DERS.t1m2.alistirma[1] = { t: 'isaret', k: 'buyukunlu', q: 'Büyük ünlü uyumuna <b>uymayan</b> kelimelere dokun (3 tane).', metin: 'Dedem {mikrofonu} alıp {tiyatro} salonunda {kardeşime} şiir okudu.', ip: 'Her kelimenin ünlülerini sırayla söyle: kalın-ince karışıyor mu?', x: 'mikrofonu (i-o-o-u), tiyatro (i-a-o), kardeşime (a-e-i-e) karışıktır. Dedem (e-e), alıp (a-ı), salonunda (a-o-u-a), şiir (i-i), okudu (o-u-u) uyar.' };

/* ---------- 3. Türküz, Türkçe Konuşuruz ---------- */
DERS.t1m3 = { ik: '🎵', kart: ['buyukharf', 'mi', 'siir', 'yabanci'],
  giris: 'Bu bir şiir! Dizeler, dörtlükler ve nakaratla tanışacak, büyük harflerin ve soru ekinin kurallarını öğreneceksin.',
  strateji: [
    SK('🎨', 'Strateji: Görselleştirme', 'Okurken zihninde resim çiz', `<div class="kural">Şiir okurken dizelerin anlattığı görüntüleri gözünün önüne getir. Renkleri, sesleri, kokuları düşün. Sonra bunu bir çizimle ya da şemayla göster.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“<i>Dilimiz bir çınar, kökü derinde</i> dizesini okuyunca kocaman, yaşlı bir ağaç görüyorum. Kökleri toprağın altında uzanıyor. Demek ki şair Türkçenin çok eski ve güçlü olduğunu anlatmak istiyor.”</div>`, ['dusun', 'Gözlerini kapat ve dizeyi bir film sahnesi gibi izle!'], 1, 1),
    { t: 'eslestir', k: 'sanat', q: 'Örnek dizeleri, zihninde canlanan görüntüyle eşleştir.', c: [['Dilimiz bir çınar, kökü derinde', 'Toprağa derin kök salmış yaşlı bir ağaç'], ['Her dalı bir türkü, her yaprak söz', 'Rüzgârda şarkı söyler gibi hışırdayan yapraklar'], ['Türkçemiz ışıktır, yolumuza göz', 'Karanlık bir yolu aydınlatan fener']], x: 'Şair, dili ağaca ve ışığa benzeterek somut görüntüler oluşturmuş.' },
    { t: 'harita', k: 'siir', sekil: 'kavram', merkez: '🎼 Şiirin yapısı', q: 'Şiir bilgisi haritasını tamamla.', kutular: [{ e: 'Her bir satır', a: 'dize' }, { e: 'Dört dizelik bölüm', a: 'dörtlük' }, { e: 'Tekrar eden dize', a: 'nakarat' }, { e: 'Dize sonu ses benzerliği', a: 'uyak' }], fazla: ['paragraf', 'başlık'] }
  ],
  alistirma: [
    { t: 'mc', k: 'siir', bag: { tur: 'tablo', baslik: 'Sınıfımızın şiir defteri', b: ['Şiir', 'Dörtlük sayısı', 'Nakarat var mı?'], s: [['Türkçem', '4', 'Evet'], ['Bayrak', '3', 'Hayır'], ['Kelimeler', '5', 'Evet'], ['Annem', '2', 'Hayır']] }, q: 'Tabloya göre nakaratlı şiirlerin toplam dize sayısı kaçtır?', o: ['36', '20', '16', '56'], ox: ['Türkçem (4×4=16) + Kelimeler (5×4=20) = 36 ✓', 'Yalnızca “Kelimeler” şiiri.', 'Yalnızca “Türkçem” şiiri.', 'Bütün şiirlerin dörtlükleri (14×4).'], x: 'Önce nakaratlı şiirleri seç, sonra her dörtlüğün 4 dize olduğunu unutmadan hesapla.' },
    { t: 'isaret', k: 'buyukharf', bag: { tur: 'html', h: '<p class="note">Ayşe’nin şiir dinletisi için hazırladığı davetiye taslağı:</p>' }, q: 'Büyük harfle başlaması gereken kelimelere dokun.', metin: 'Sevgili veliler, 15 {kasım} {cuma} günü {sultan} {çiftliği} {ortaokulu} konferans salonunda şiir dinletimize sizleri bekliyoruz.', x: 'Belirli bir tarih bildiren ay ve gün adları (15 Kasım Cuma) ile kurum adının her kelimesi (Sultan Çiftliği Ortaokulu) büyük harfle başlar.' },
    { t: 'bosluk', k: 'mi', bag: { tur: 'mesaj', kim: 'Şiir Dinletisi', ik: '🎤', m: [['Öğretmen', 'Herkes dizelerini ezberledi mi?'], ['Ali', 'Ben ezberledim. Sen de hazır mısın Defne?'], ['Defne', 'Evet! Peki nakaratı birlikte mi okuyacağız?']] }, q: 'Mesajlardan sonra Ali’nin yazacağı cevabı doğru yazımla tamamla.', metin: 'Bence birlikte okuyalım. Provaya yarın [[gelecek misin|gelecekmisin|gelecek mi sin]]? Kostümleri getirmeyi [[unutmaz mısın|unutmazmısın|unutmaz mı sın]]?', x: 'Soru eki ve ondan sonra gelen kişi eki birlikte, kelimeden ayrı yazılır: gelecek misin.' },
    { t: 'dy', k: 'yabanci', bag: { tur: 'pasta', baslik: '6A’nın bir günlük mesajlarındaki yabancı kelimeler', v: [['ok', 34], ['like', 21], ['link', 15], ['story', 18], ['diğer', 12]] }, q: 'Grafiği yorumla.', m: [['En sık kullanılan yabancı kelime “ok”tur.', true, '%34 ile en büyük dilim.'], ['“like” yerine “beğeni” kullanılabilir.', true], ['“story” ve “link” birlikte grafiğin yarısından fazlasıdır.', false, '18 + 15 = 33; yarısı 50.'], ['Grafik, sınıfın Türkçe kelimeleri hiç kullanmadığını gösterir.', false, 'Grafik yalnızca yabancı kelimeleri gösteriyor; Türkçe kelimeler hakkında bilgi vermez.']] },
    { t: 'coklu', k: 'siir', bag: { tur: 'html', h: `<div class="kagit"><p><i>Bir dilim var, bal gibi tatlı<br>Kelimeleri renk renk, kanatlı<br>Konuşurum, gönlüm hep şen<br><b>Türküm, Türkçe konuşurum ben!</b></i></p><p class="note">Örnek dörtlük</p></div>` }, q: 'Dörtlükle ilgili hangileri <b>doğrudur</b>?', o: ['Dört dizeden oluşur.', 'Son dize nakarat olabilir.', 'Dilin tatlılığı bir benzetmeyle anlatılmıştır.', 'Dörtlükte hiç uyak yoktur.', 'Bir paragraftan oluşan düzyazıdır.'], d: [0, 1, 2], ox: ['4 satır var.', 'Kalın dize her dörtlükte tekrar ederse nakarattır.', '“bal gibi tatlı” benzetmedir.', '“tatlı / kanatlı” uyaklıdır.', 'Şiirdir, düzyazı değildir.'] },
    { t: 'acik', k: 'yabanci', q: 'Günlük konuşmada kullandığın bir yabancı kelimeyi yaz, Türkçe karşılığını ver ve onu bir cümlede kullan.', c: [[2, 'Yabancı kelime ve Türkçe karşılığı', ['karsilig', 'yerine', 'turkcesi', '='], 1], [2, 'Türkçe karşılığı cümlede kullanma', ['~[a-zçğıöşü]+\\s[a-zçğıöşü]+.*[.!?]'], 1], [1, 'Bir gerekçe', ['cunku', 'dilimiz', 'koru', 'icin'], 1]], m: '“Online” yerine “çevrim içi” diyebiliriz. Örnek: Ders bu akşam çevrim içi yapılacak. Türkçe karşılıkları kullanmak dilimizi korur.' }
  ],
  yazma: { baslik: 'Kendi dörtlüğümü yazıyorum', gorev: '<p>Türkçeyi anlatan <b>bir dörtlük</b> yaz. Her dizeyi ayrı bir satıra yaz. Dizelerden birinde <b>benzetme</b> kullan (… gibi). İstersen son dizeyi nakarat gibi düşün. Dizeleri büyük harfle başlat.</p>',
    plan: { okur: [['Şiir dinletisindeki dinleyiciler', 'Sesli okunacak'], ['Okul dergisi okurları', 'Yazılı yayımlanacak']], fikir: ['Türkçe bir ağaca benzer', 'Türkçe bal gibi tatlıdır', 'Kelimeler kuş gibi uçar', 'Atalardan miras kalmıştır', 'Türküler, maniler', 'Sevgimi anlatırım'], en: 2, not: 'Şiirde az kelimeyle çok şey anlatırız. Önce hangi benzetmeyi kullanacağını seç.' },
    taslak: { min: 16, cumle: 1, baslatici: ['Türkçem', 'gibi', 'Kelimelerim', 'Gönlümde'], kontrol: [['En az 4 dize (satır) var', '[^\\n]+(\\n|$)', 4], ['“gibi” ile bir benzetme yaptın', '\\bgibi\\b', 1]] },
    ozk: ['Dörtlüğüm dört dizeden oluşuyor.', 'Bir benzetme kullandım.', 'Dizeleri büyük harfle başlattım.', 'Dize sonlarında ses benzerliği (uyak) yakalamaya çalıştım.'], dilAd: 'Dil: dize ve benzetme',
    model: 'Türkçem bir ırmak, akar durur<br>Her kelimesi kuş gibi uçar<br>Atalarımdan kalan mirasım<br>Gönlümde Türkçem, dilimde baharım' }
};

/* ---------- 4. TDK Sunar: Kaşık (Dinleme/İzleme) ---------- */
DERS.t1m4 = { ik: '🥄', kart: ['ki', 'deyim'],
  giris: 'Bu bir izleme metni. Bir kaşığın hikâyesinden kalıp sözlere, “ki”nin yazımından not almaya kadar çok şey öğreneceğiz.',
  strateji: [
    SK('🎧', 'Strateji: Dinlerken/izlerken not al', 'Kulağın da bir kalem tutar', `<div class="kural">İzlerken her şeyi yazmaya çalışma. Yalnızca <b>anahtar kelimeleri</b>, <b>sayıları</b> ve <b>adları</b> not et. Kısaltmalar ve oklar kullan.</div>
      <div class="ornek"><b>Mürek’in notları</b>kaşık → tahta, şimşir 🌳<br>usta → oyma, el emeği<br>derlemeci → halktan kelime toplar<br>karsanbaç → ? (sözlüğe bak!)</div>
      <div class="ipucu5">Bilmediğin bir kelimeyi duyarsan yanına “?” koy, sonra sözlükten bak.</div>`, ['mutlu', 'Not almak, dinlediğini unutmamanın en iyi yoludur.'], 1, 1),
    { t: 'harita', k: 'ozet', sekil: 'zincir', merkez: '', q: 'Bir tahta kaşığın yapılış aşamalarını olay zincirine yerleştir.', bag: { tur: 'sahne', ad: 'kasik' }, kutular: [{ e: '1. adım', a: 'Uygun ağaç seçilir' }, { e: '2. adım', a: 'Odun kurutulur' }, { e: '3. adım', a: 'Kaşığın biçimi oyulur' }, { e: '4. adım', a: 'Zımparalanıp süslenir' }], x: 'Süreç anlatan metinlerde “önce, sonra, en sonunda” gibi sıra bildiren kelimelere dikkat et.' },
    { t: 'mc', k: 'anahtar', q: 'Mürek’in notlarında “derlemeci → halktan kelime toplar” yazıyor. Bu not hangi soruya cevap verir?', o: ['Derlemeci ne iş yapar?', 'Kaşık hangi ağaçtan yapılır?', 'Usta kaç yaşındadır?', 'Belgeseli kim çekmiştir?'], x: 'Kısa notlar, aklına gelen sorulara cevap verecek biçimde alınır.' }
  ],
  alistirma: [
    { t: 'eslestir', k: 'deyim', q: 'Durumlara uygun kalıp sözleri eşleştir.', c: [['Annen yemek hazırlıyor.', 'Ellerine sağlık.'], ['Komşunuz hastaneden taburcu oldu.', 'Geçmiş olsun.'], ['Usta kaşık oyuyor.', 'Kolay gelsin.'], ['Arkadaşın yolculuğa çıkıyor.', 'Hayırlı yolculuklar.'], ['Teyzenin bebeği oldu.', 'Allah analı babalı büyütsün.']] },
    { t: 'sinif', k: 'ki', bag: { tur: 'afis', renk: 'linear-gradient(135deg,#0d4f4b,#11857f)', ik: '🥄', ust: 'Belediye Kültür Merkezi', bas: 'Ustalardaki Sanat', alt: 'Beldemizdeki son kaşık ustasıyla söyleşi · Cumartesi 14.00' }, q: 'Afiş ve aşağıdaki cümlelerde “ki”nin türünü belirle.', sut: ['Ek (-ki)', 'Bağlaç (ki)', 'Kalıplaşmış'], s: [['Ustalar<i class="alt">daki</i> sanat', 0], ['Belde<i class="alt">mizdeki</i> usta', 0], ['Öyle güzel oydu <i class="alt">ki</i> herkes hayran kaldı.', 1], ['<i class="alt">Belki</i> ben de kaşık yaparım.', 2], ['Duydum <i class="alt">ki</i> söyleşi ücretsizmiş.', 1]] },
    { t: 'mc', k: 'bakis', bag: { tur: 'metin', baslik: 'Kazan doğurdu (kazanın ağzından)', p: ['Ben Hoca’nın bakır kazanıyım. Bir gün komşu beni ödünç aldı. Geri götürdüğünde içimde küçük bir tencere vardı. Hoca, “Kazanın doğurdu.” dedi ve gülümsedi.'] }, q: 'Bu metin hangi anlatıcının ağzından yazılmıştır?', o: ['Birinci kişi (ben) anlatıcı', 'Üçüncü kişi (o) anlatıcı', 'İkinci kişi (sen) anlatıcı', 'Anlatıcısı yoktur'], ox: ['“Ben… kazanıyım”: olayı yaşayan anlatıyor.', 'Üçüncü kişi olsaydı “Hoca’nın kazanı…” denirdi.', 'Kimseye “sen” diye seslenilmiyor.', 'Her hikâyenin bir anlatıcısı vardır.'] },
    { t: 'kanit', k: 'cikarim', bag: { tur: 'metin', baslik: 'Derlemeci', c: ['Derlemeciler köy köy dolaşır.', 'Yaşlılarla sohbet eder, unutulmaya yüz tutmuş kelimeleri not alırlar.', 'Bu kelimeler Derleme Sözlüğü’ne eklenir.', 'Böylece yalnızca bir köyde kullanılan bir kelime bile kaybolmaktan kurtulur.'] }, q: 'Derlemecilerin yaptığı işin en önemli <b>amacı</b> nedir?', o: ['Yöresel kelimelerin kaybolmasını önlemek', 'Köylerde yeni okullar açmak', 'Yaşlılara kitap okumak', 'Yabancı kelimeleri öğretmek'], kanit: 3, x: '“kaybolmaktan kurtulur” ifadesi amacı açıkça gösterir.' },
    { t: 'dy', k: 'yabanci', q: 'Bir izleme metnini değerlendiren arkadaşının yorumları doğru mu?', m: [['“Prodüktör” yerine “yapımcı” denebilir.', true], ['“Start verdi” yerine “başladı” demek daha doğrudur.', true], ['Yabancı kelime kullanmak her zaman dili zenginleştirir.', false, 'Türkçe karşılığı varken yabancı kelime kullanmak dili zayıflatır.'], ['“Karsanbaç” yöresel bir kelimedir ve sözlükten öğrenilebilir.', true]] },
    { t: 'acik', k: 'ki', q: '“ki” bağlacı ile “-ki” ekini kullanarak kaşık ustası hakkında iki cümle yaz.', c: [[2, 'Bağlaç olan “ki” ayrı yazılmış', ['^\\s[kK]i\\s', '~\\ski\\s'], 1], [2, 'Ek olan “-ki” bitişik yazılmış', ['~(daki|deki|taki|teki|ndaki|ndeki)\\b'], 1], [1, 'Kaşık ustasıyla ilgili', ['usta', 'kasik', 'oy'], 1]], m: 'Atölyedeki usta kaşığı büyük bir dikkatle oydu. Öyle güzel bir iş çıkardı ki herkes hayran kaldı.' }
  ],
  yazma: { baslik: 'Teşekkür mesajı', gorev: '<p>Okulunuza konuk olan kaşık ustasına <b>teşekkür mesajı</b> yaz. Mesajında en az <b>iki kalıp söz</b> kullan, ustaya hitap et (hitaptan sonra virgül!) ve öğrendiğin bir bilgiyi paylaş.</p>',
    plan: { okur: [['Kaşık ustası', 'Saygılı, sıcak bir dil']], fikir: ['Ustaya hitap', 'Söyleşi için teşekkür', 'Öğrendiğim bir bilgi', 'En çok beğendiğim şey', 'İyi dilekler', 'Yeniden görüşme isteği'], en: 3, not: 'Teşekkür mesajı kısa ama içten olmalı. Kime yazdığını unutma!' },
    taslak: { min: 40, cumle: 4, kelAd: 'Kalıp sözler', kelimeler: ['Kolay gelsin', 'Ellerinize sağlık', 'Emeğinize sağlık', 'Hayırlı işler', 'Sağ olun', 'Kalın sağlıcakla'], kelEn: 2, baslatici: ['Sevgili Usta,', 'Okulumuza geldiğiniz için', 'Sizden öğrendim ki', 'Ellerinize sağlık,'], kontrol: [['Hitaptan sonra virgül kullandın', '^\\s*[A-ZÇĞİÖŞÜ][^,\\n]{1,30},', 1]] },
    ozk: ['Ustaya saygıyla hitap ettim.', 'En az iki kalıp söz kullandım.', 'Öğrendiğim bir bilgiyi yazdım.', '“ki” ve “de”lerin yazımını kontrol ettim.'], dilAd: 'Dil: kalıp sözler ve hitap',
    model: 'Sevgili Kaşık Ustası,<br>Okulumuza geldiğiniz için çok teşekkür ederiz. Sizden öğrendim ki iyi bir kaşık için şimşir ağacı kurutuluyormuş. Oyduğunuz kaşıklar çok güzeldi, ellerinize sağlık! Yeni işlerinizde kolay gelsin.' }
};
/* v5 ders içeriği için kısa yazım yardımcıları (Tema 2–6) */
var KONU_DERS = KONU_DERS || {}, DERS = DERS || {};
function dKart(b, m, h, kontrol) { return { b: b, m: m, h: h, kontrol: kontrol }; }
function dMC(k, q, o, ox, x, bag) { return { t: 'mc', k: k, q: q, o: o, ox: ox, x: x, bag: bag }; }
function dCK(k, q, o, d, ox, bag) { return { t: 'coklu', k: k, q: q, o: o, d: d, ox: ox, bag: bag }; }
function dDY(k, q, m, bag) { return { t: 'dy', k: k, q: q, m: m, bag: bag }; }
function dSN(k, q, sut, s, x, bag, venn) { return { t: 'sinif', k: k, q: q, sut: sut, s: s, x: x, bag: bag, venn: venn }; }
function dIS(k, q, metin, x, bag, ip) { return { t: 'isaret', k: k, q: q, metin: metin, x: x, bag: bag, ip: ip }; }
function dBS(k, q, metin, x, bag) { return { t: 'bosluk', k: k, q: q, metin: metin, x: x, bag: bag }; }
function dES(k, q, c, bag, x) { return { t: 'eslestir', k: k, q: q, c: c, bag: bag, x: x }; }
function dSR(k, q, o, bag, x) { return { t: 'sira', k: k, q: q, o: o, bag: bag, x: x }; }
function dKN(k, bag, q, o, kanit, x) { return { t: 'kanit', k: k, bag: bag, q: q, o: o, kanit: kanit, x: x }; }
function dHR(k, sekil, merkez, q, kutular, fazla, bag, x) { return { t: 'harita', k: k, sekil: sekil, merkez: merkez, q: q, kutular: kutular.map(function (s) { var p = s.split('='); var e = p[0].split('|'); return { e: e[0], ik: e[1], a: p[1] }; }), fazla: fazla, bag: bag, x: x }; }
function dAC(k, q, c, m) { return { t: 'acik', k: k, q: q, c: c, m: m }; }
function dTH(k, bag, q, o, x, yaz) { return { t: 'tahmin', k: k, bag: bag, q: q, o: o, x: x, yaz: yaz || 'Tahminini bir cümleyle gerekçelendir: “Bence…, çünkü…”' }; }
function dSK(ik, ust, b, h, m) { return { t: 'kart', k: 'tahmin', ik: ik, ust: ust, b: b, h: h, m: m, no: 1, top: 1 }; }
/* bağlamlar */
function bMET(baslik) { return { tur: 'metin', baslik: baslik, p: [].slice.call(arguments, 1) }; }
function bCUM(baslik, c) { return { tur: 'metin', baslik: baslik, c: c }; }
function bMSJ(kim, ik, m) { return { tur: 'mesaj', kim: kim, ik: ik, m: m }; }
function bAF(renk, ik, ust, bas, alt) { return { tur: 'afis', renk: renk, ik: ik, ust: ust, bas: bas, alt: alt }; }
function bINF(baslik, k) { return { tur: 'info', baslik: baslik, k: k }; }
function bGR(baslik, v, birim, not) { return { tur: 'grafik', baslik: baslik, v: v, birim: birim, not: not }; }
function bPS(baslik, v) { return { tur: 'pasta', baslik: baslik, v: v }; }
function bTB(baslik, b, s) { return { tur: 'tablo', baslik: baslik, b: b, s: s }; }
function bIKI(a1, p1, a2, p2) { return { tur: 'iki', a: { baslik: a1, p: [p1] }, b: { baslik: a2, p: [p2] } }; }
function bHTML(h) { return { tur: 'html', h: h }; }
/* yazma atölyesi */
function dYZ(o) { return o; }
/* rubrik kısayolları */
var R_GEREKCE = [1, 'Gerekçe ya da örnek verme', ['cunku', 'ornegin', 'mesela', 'icin', 'bu yuzden', 'nedeni'], 1];
/* =====================================================================
   v5 DERS İÇERİĞİ – 2. TEMA: BAĞIMSIZLIK YOLU
   Program: DYS.DO.6.1 kök-ek, DYS.DO.6.2 yapım-çekim eki · T.Y.6.18 noktalı virgül, kısa çizgi
   T.K.6.22/T.Y.6.17 vurgulama ve kesinlik ifadeleri · T.D.6.11/T.O.6.13 hikâye unsurları
   T.O.6.17 şiirin biçim özellikleri · T.D.6.16 söz sanatları · T.Y.6.11 değerlendirme yazma (rapor)
   ===================================================================== */
Object.assign(KONULAR, {
  noktalivirgul: { a: 'Noktalı virgül', g: 'Noktalama', kz: 'T.Y.6.18 Noktalı virgülü cümle içinde doğru kullanır.', on: 'Noktalı virgül, ögeleri virgülle ayrılmış eş görevli grupları ve “ama, fakat” ile başlayan cümleleri ayırır.' },
  kisacizgi: { a: 'Kısa çizgi', g: 'Noktalama', kz: 'T.Y.6.18 Kısa çizgiyi kök, gövde ve ekleri ayırmak için kullanır.', on: 'Kısa çizgi kök ile ekleri (göz-lük-çü), satır sonunda bölünen kelimeyi ve “ile, ila” anlamında iki sayıyı ayırır.' },
  vurgu: { a: 'Vurgulama ve kesinlik ifadeleri', g: 'Anlatım', kz: 'T.Y.6.17 Vurgulama ve kesinlik bildiren ifadeleri yerinde kullanır.', on: '“aslında, bile, hatta, sadece” vurgu yapar; “elbette, kesinlikle, mutlaka” kesinlik bildirir.' }
});

KONU_DERS.kokek = { a: 'Kök ve ek', ik: '🌱', kartlar: [
  dKart('Kelimenin kökü: anlamın tohumu', ['mutlu', 'Her kelimenin bir kökü vardır; ekler o kökten dal budak salar.'],
    `<div class="kural">Kök, kelimenin parçalanamayan, anlamlı en küçük parçasıdır. Ekler köke eklenerek yeni anlamlar ya da görevler kazandırır.</div>
     <div class="harfler"><span class="ce">göz</span><span>+ lük</span><span>+ çü</span><span>+ ler</span></div>
     <div class="ornek"><b>Örnek</b><i class="y">yurt</i>-ta-ş-lar · <i class="y">sev</i>-gi-li · <i class="y">bağım</i>sız-lık → kök: <b>bağ</b> (bağ-ım-sız-lık)</div>
     <div class="ipucu5">Kökü bulmak için kelimenin sonundan başlayıp ekleri tek tek at. Anlamlı ve daha fazla bölünemeyen parça köktür.</div>`,
    dSN('kokek', 'Kelimelerin kökünü seç.', ['göz', 'yurt', 'bağ'], [['gözlükçü', 0], ['yurttaşlık', 1], ['bağımsızlık', 2], ['gözcü', 0], ['bağlılık', 2], ['yurtsever', 1]])),
  dKart('Kök ve gövde', ['dusun', 'Kökten sonra yapım eki gelirse elimizde bir gövde olur.'],
    `<div class="kural">Köke yapım eki gelince oluşan yeni kelimeye <b>gövde</b> denir. Gövdeye yeni ekler gelebilir.</div>
     <table class="tbl5"><tr><th>Kelime</th><th>Kök</th><th>Gövde</th></tr><tr><td>savaşçılar</td><td>sav- (savaş)</td><td>savaşçı</td></tr><tr><td>Bedesten köyü-lü</td><td>köy</td><td>köylü</td></tr><tr><td>cephanelik</td><td>cephane</td><td>cephanelik</td></tr></table>
     <div class="dikkat">Kök değişse de ses düşebilir: ağız → ağzı. Kök yine “ağız”dır.</div>`,
    dIS('kokek', 'Cümlede <b>kökü “yurt”</b> olan kelimelere dokun.', 'Bütün {yurttaşlar} cephedeki askerlere yardım etti; {yurdunu} seven her köylü elindekini paylaştı.', 'yurttaş-lar (yurt), yurd-u-nu (yurt; t → d yumuşaması). “köylü”nün kökü köydür.'))
] };
KONU_DERS.yapcek = { a: 'Yapım eki – çekim eki', ik: '🧩', kartlar: [
  dKart('İki farklı ek ailesi', ['mutlu', 'Yapım eki yeni bir kelime kurar; çekim eki kelimeyi cümleye bağlar.'],
    `<table class="tbl5"><tr><th>Yapım eki</th><th>Çekim eki</th></tr>
      <tr><td>Yeni anlamlı kelime türetir: göz → göz<i class="y">lük</i></td><td>Anlamı değiştirmez, görev kazandırır: göz → göz<i class="m">ler</i></td></tr>
      <tr><td>-lık, -cı, -lı, -sız, -gi, -ma (iş adı)…</td><td>Çoğul -lar, iyelik -ım, hâl -ı, -a, -da, -dan, kişi ekleri…</td></tr></table>
     <div class="kural">Bir kelimede önce yapım ekleri, sonra çekim ekleri gelir: vatan-<i class="y">daş</i>-<i class="m">lar</i>-<i class="m">ımız</i></div>
     <div class="ipucu5">Eki attığında sözlükte ayrı bir madde olarak bulunabilecek kelime çıkıyorsa yapım ekidir.</div>`,
    dSN('yapcek', 'Altı çizili ek yapım eki mi, çekim eki mi?', ['Yapım', 'Çekim'], [['cephe<i class="alt">ler</i>', 1], ['vatan<i class="alt">daş</i>', 0], ['at<i class="alt">ı</i>', 1, 'Belirtme hâli'], ['bağım<i class="alt">sız</i>', 0], ['köy<i class="alt">e</i>', 1], ['şehit<i class="alt">lik</i>', 0]])),
  dKart('Ekleri sırayla ayırmak', ['dusun', 'Bir kelimeyi parçalara ayırmak, bir yapbozu sökmek gibidir.'],
    `<div class="ornek"><b>Adım adım</b>kahraman<i class="y">lık</i><i class="m">lar</i><i class="m">ımız</i><i class="m">ı</i><br>kök: kahraman → yapım: -lık → çekim: -lar (çoğul), -ımız (iyelik), -ı (hâl)</div>
     <div class="dikkat">Çekim ekinden sonra yapım eki gelmez. “Gözler-lük” diye bir kelime olmaz!</div>`,
    dBS('yapcek', 'Ekleri doğru sıraya koy.', 'Vatan + [[daş|lar]] + [[lar|daş]] + ımız · Bağım + [[sız|ın]] + [[lık|sız]] + ımız', 'Önce yapım (-daş, -sız, -lık), sonra çekim (-lar, -ımız).'))
] };
KONU_DERS.unsur = { a: 'Hikâyenin unsurları', ik: '🗺️', kartlar: [
  dKart('Hikâyenin dört direği', ['mutlu', 'Her hikâyede birileri bir yerde, bir zamanda bir şey yaşar.'],
    `<table class="tbl5"><tr><th>Unsur</th><th>Soru</th></tr><tr><td>👤 Kişiler</td><td>Kimler?</td></tr><tr><td>📍 Yer</td><td>Nerede?</td></tr><tr><td>⏳ Zaman</td><td>Ne zaman?</td></tr><tr><td>⚡ Olay</td><td>Ne oldu? Sorun ne, nasıl çözüldü?</td></tr></table>
     <div class="kural">Hikâye <b>serim</b> (tanıtım), <b>düğüm</b> (sorun, merak) ve <b>çözüm</b> (sonuç) bölümlerinden oluşur.</div>
     <div class="ornek"><b>Hikâye haritası</b>Okurken bu dört soruyu bir tabloya yazarsan metni çok daha iyi hatırlarsın.</div>`,
    dES('unsur', 'Hikâye bölümünü açıklamasıyla eşleştir.', [['Serim', 'Kişiler, yer ve zaman tanıtılır.'], ['Düğüm', 'Sorun ortaya çıkar, merak artar.'], ['Çözüm', 'Sorun çözülür, hikâye sonlanır.']]))
] };
KONU_DERS.sanat = { a: 'Söz sanatları', ik: '🎨', kartlar: [
  dKart('Benzetme ve kişileştirme', ['mutlu', 'Şairler kelimelerle resim yapar!'],
    `<div class="kural"><b>Benzetme:</b> Bir varlığı, bir özelliği bakımından daha güçlü başka bir varlığa benzetmektir. Genellikle “gibi, kadar” kullanılır.</div>
     <div class="ornek"><b>Örnek</b>Asker <i class="m">aslan gibi</i> savaştı. · Bayrağımız <i class="m">şafak gibi</i> dalgalanıyor.</div>
     <div class="kural"><b>Kişileştirme:</b> İnsan dışındaki varlıklara insana özgü özellikler vermektir.</div>
     <div class="ornek"><b>Örnek</b>Dağlar <i class="k">ağladı</i> şehitlerin ardından. · Gülcemâl, Ahmet’e <i class="k">veda etti</i>.</div>`,
    dSN('sanat', 'Hangi söz sanatı kullanılmış?', ['Benzetme', 'Kişileştirme'], [['Ay, yorgun bir nöbetçi gibi bekliyordu.', 0, '“gibi” ile benzetme; burada ay bekliyor (kişileştirme de var ama asıl yapı benzetmedir).'], ['Rüzgâr kulağıma bir türkü fısıldadı.', 1], ['Kar, pamuk gibi yağıyordu.', 0], ['Toprak, kahramanlarını bağrına bastı.', 1]]))
] };
KONU_DERS.noktalivirgul = { a: 'Noktalı virgül', ik: '⁏', kartlar: [
  dKart('Virgülden güçlü, noktadan zayıf', ['dusun', 'Noktalı virgül, okurken virgülden biraz daha uzun bir durak demektir.'],
    `<div class="kural">1. Ögeleri virgülle ayrılmış <b>eş görevli grupları</b> ayırır.</div>
     <div class="ornek"><b>Örnek</b>Kırmızı, beyaz<i class="k">;</i> yeşil, mavi<i class="k">;</i> sarı, mor renkler vardı.<br>Akın, Mert<i class="k">;</i> Kerem, Hayri iki takım oldu.</div>
     <div class="kural">2. Birbiriyle ilgili cümlelerden ikincisi “ama, fakat, ancak, lakin, bu sebeple” gibi bir bağlaçla başlıyorsa önceki cümleden sonra konur.</div>
     <div class="ornek"><b>Örnek</b>Marşı ezbere biliyorlardı<i class="k">;</i> ancak anlamını bilmiyorlardı.</div>`,
    dBS('noktalivirgul', 'Doğru noktalama işaretini seç.', 'Kütüphanede Akın, Hayri[[;|,|.]] Mert, Kerem bir masaya oturdu. Herkes çok çalıştı[[;|:|!]] fakat elektrik kesildi.', 'Grupları ve “fakat” ile başlayan cümleyi noktalı virgül ayırır.'))
] };
KONU_DERS.kisacizgi = { a: 'Kısa çizgi', ik: '➖', kartlar: [
  dKart('Kısa çizginin üç görevi', ['mutlu', 'Kısa çizgi küçük ama çalışkandır!'],
    `<div class="kural">1. Kök, gövde ve ekleri birbirinden ayırır: <i class="m">istik-lâl</i>, <i class="m">kahra-man-lık</i>, <i class="m">-lık</i> eki</div>
     <div class="kural">2. Satır sonuna sığmayan kelimeyi <b>hecesinden</b> böler: İstik-<br>lâl</div>
     <div class="kural">3. “arası, ile, ila” anlamında iki sayı ya da yer arasında kullanılır: 1919<i class="k">-</i>1923 yılları, Ankara<i class="k">-</i>İstanbul yolu</div>
     <div class="dikkat">“1071’den 1922’ye” gibi yazımlarda ise ekler kesme işaretiyle ayrılır; kısa çizgi kullanılmaz.</div>`,
    dSN('kisacizgi', 'Kısa çizgi hangi görevde kullanılmış?', ['Kök-ek ayırma', 'Satır sonu bölme', 'Arası/ile anlamı'], [['bağım-sız-lık', 0], ['1920-1923 arasında', 2], ['Kurtu-<br>luş', 1], ['İzmir-Ankara treni', 2], ['göz-lük-çü', 0]]))
] };
KONU_DERS.vurgu = { a: 'Vurgulama ve kesinlik ifadeleri', ik: '📢', kartlar: [
  dKart('Sözüne güç kat', ['kutla', 'Bir düşünceyi güçlü anlatmak istiyorsan bu kelimeler senin hoparlörün!'],
    `<table class="tbl5"><tr><th>Görev</th><th>İfadeler</th><th>Örnek</th></tr>
      <tr><td><b>Vurgulama</b></td><td>aslında, bile, hatta, sadece, özellikle</td><td>Ahmet, atını <i class="m">bile</i> cepheye verdi.</td></tr>
      <tr><td><b>Kesinlik</b></td><td>elbette, kesinlikle, mutlaka, şüphesiz</td><td>Bu fedakârlık <i class="k">mutlaka</i> unutulmayacak.</td></tr></table>
     <div class="ipucu5">“bile” ve “hatta” beklenmedik bir durumu vurgular; “mutlaka” ve “kesinlikle” ise yazarın emin olduğunu gösterir.</div>`,
    dSN('vurgu', 'Altı çizili ifade ne bildiriyor?', ['Vurgulama', 'Kesinlik'], [['Köylüler en değerli eşyalarını <i class="alt">bile</i> verdi.', 0], ['Bu zafer <i class="alt">kesinlikle</i> birlikte kazanıldı.', 1], ['<i class="alt">Hatta</i> çocuklar da cephane taşıdı.', 0], ['İstiklâl Marşı’nı <i class="alt">mutlaka</i> anlamını bilerek okumalıyız.', 1], ['<i class="alt">Aslında</i> herkes bir kahramandı.', 0]]))
] };
KONU_DERS.kesme = { a: 'Kesme işareti', ik: '✂️', kartlar: [
  dKart('Özel adlara gelen ekler', ['mutlu', 'Kesme işareti özel adla eki kibarca ayırır.'],
    `<div class="kural">Özel adlara gelen çekim ekleri kesme işaretiyle ayrılır: Malazgirt<i class="k">’</i>te, Atatürk<i class="k">’</i>ün, Türkiye<i class="k">’</i>ye</div>
     <div class="kural">Sayılara gelen ekler de ayrılır: 1071<i class="k">’</i>de, 26 Ağustos<i class="k">’</i>ta, 19 Mayıs 1919<i class="k">’</i>da</div>
     <div class="dikkat">Yapım ekleri ayrılmaz: Türk<b>lük</b>, Ankara<b>lı</b>. Kurum adlarına gelen ekler de ayrılmaz: Türkiye Büyük Millet Meclisi<b>nin</b>.</div>`,
    dIS('kesme', 'Kesme işaretinin <b>yanlış</b> kullanıldığı kelimelere dokun.', 'Sultan Alp Arslan 1071’de {Malazgirtte} zafer kazandı. {Anadolu’lu} halk sevindi. 26 Ağustos’ta Büyük Taarruz {başladı’} ve Türkiye’nin bağımsızlığı yolunda büyük adım atıldı.', 'Malazgirt’te (eki ayır), Anadolulu (yapım eki ayrılmaz), başladı (özel ad değil).'))
] };
KONU_DERS.inceltme = { a: 'Düzeltme (inceltme) işareti', ik: 'â', kartlar: [
  dKart('Şapkalı harfler', ['dusun', 'Şapka, kelimenin anlamını değiştirebilir!'],
    `<div class="kural">Düzeltme işareti (^), yazılışı aynı anlamı farklı kelimeleri ayırt etmek ya da ünsüzü inceltmek için kullanılır.</div>
     <table class="tbl5"><tr><th>Şapkalı</th><th>Şapkasız</th></tr><tr><td>hâlâ (henüz)</td><td>hala (babanın kız kardeşi)</td></tr><tr><td>âdet (gelenek)</td><td>adet (sayı)</td></tr><tr><td>kâr (kazanç)</td><td>kar (yağış)</td></tr><tr><td>İstiklâl, Gülcemâl, millî</td><td>—</td></tr></table>
     <div class="kural">Nispet eki “-î” şapkalı yazılır: <i class="m">millî</i>, <i class="m">askerî</i>, <i class="m">dinî</i>.</div>`,
    dBS('inceltme', 'Doğru kelimeyi seç.', 'Babamın kız kardeşi [[hala|hâlâ]]m bize geldi. Yağmur [[hâlâ|hala]] yağıyor. Bu yıl [[kar|kâr]] çok yağdı. [[Millî|Milli]] Mücadele yıllarında herkes fedakârlık yaptı.'))
] };

/* ============================== METİNLER ============================== */
var RENK2 = 'linear-gradient(135deg,#5a1720,#b3262f 60%,#e09100)';
DERS.t2m1 = { ik: '🐎', kart: ['kokek', 'unsur', 'vurgu'],
  giris: 'Bu hikâyede Ahmet’in, çok sevdiği atı Gülcemâl’i cepheye gönderişine tanık olacaksın. Önce kelimelerin köklerini, sonra hikâyenin yapısını keşfedelim.',
  strateji: [
    dSK('🗺️', 'Strateji: Hikâye haritası', 'Okurken harita çiz', `<p>Hikâye okurken kendine şu soruları sor ve cevapları bir haritaya yaz:</p><div class="kural">👤 Kimler? · 📍 Nerede? · ⏳ Ne zaman? · ⚡ Sorun ne? · ✅ Nasıl çözüldü?</div>
      <div class="ornek"><b>Mürek düşünüyor (model)</b>“Hikâye bir köyde başlıyor; Ahmet ve atı var. Babası cephede. Ordunun ata ihtiyacı olduğunu öğreniyorlar… İşte sorun bu! Haritamın ‘Sorun’ kutusuna bunu yazıyorum.”</div>`, ['dusun', 'Önce ben göstereyim, sonra haritayı sen doldur.']),
    dTH('tahmin', bAF(RENK2, '🐎', '1921 · Kırıkkale', 'Cepheye Koşan At', 'Bir köy, bir çocuk ve bir at'), 'Başlık “Cepheye Koşan At”. Afişte 1921 ve bir köy adı var. Sence hikâyede ne olacak?', ['Bir atın Millî Mücadele’de orduya yardım için cepheye gönderilmesi', 'Bir at yarışının kazanılması', 'Kaybolan bir atın ormanda aranması', 'Bir atın sirkte gösteri yapması'], 'Başlıktaki “cephe” kelimesi ve 1921 tarihi Millî Mücadele yıllarını düşündürür.'),
    dHR('unsur', 'hikaye', '', 'Hikâye haritasını tamamla.', ['Kişiler|👤=Ahmet, annesi ve Gülcemâl', 'Yer|📍=Bedesten Köyü', 'Zaman|⏳=Millî Mücadele yılları (1921)', 'Sorun|⚡=Ordunun ata ihtiyacı var', 'Çözüm|✅=Gülcemâl cepheye gönderilir'], ['İstanbul’da bir okul', 'Kurtuluş Savaşı’ndan sonra'])
  ],
  alistirma: [
    dKN('cikarim', bCUM('Tekâlif-i Milliye', ['Köyün meydanına bir görevli geldi.', 'Ordunun cephane taşıyacak ata ihtiyacı olduğunu duyurdu.', 'Ahmet, Gülcemâl’in yelesini okşadı ve uzun uzun baktı.', 'Sonra dişlerini sıkarak görevliye doğru yürüdü.']), 'Ahmet’in Gülcemâl’i vermesinin sebebi nedir? Cevabı seç, sonra Ahmet’in kararını verdiğini gösteren cümleye dokun.', ['Ordunun yardıma ihtiyacı olması', 'Gülcemâl’in hasta olması', 'Ahmet’in yeni bir at istemesi', 'Görevlinin Ahmet’i zorlaması'], 3, '“dişlerini sıkarak görevliye doğru yürüdü” ifadesi, üzülse de kararını verdiğini gösterir.'),
    dSN('karakter', 'Ahmet’in davranışlarını gösterdiği özellikle eşleştir.', ['Fedakârlık', 'Sevgi', 'Sorumluluk'], [['Atını cepheye vermesi', 0], ['Gülcemâl’i her sabah kaşağılaması', 1], ['Babası yokken annesine yardım etmesi', 2], ['Kendi sevdiği şeyi vatan için bırakması', 0]]),
    dIS('kokek', 'Kökü “<b>vatan</b>” olan kelimelere dokun.', 'Köyün bütün {vatandaşları} meydana toplandı. Ahmet, {vatanı} için en sevdiği dostundan ayrıldı. Bu {vatanseverlik} herkesi duygulandırdı.', 'vatandaşları (vatan-daş-lar-ı), vatanı, vatanseverlik.'),
    dMC('gorsel', 'Grafiğe göre aşağıdakilerden hangisi <b>söylenebilir</b>?', ['Halkın en çok bağışladığı şey yiyecektir.', 'Bağışlanan hayvan sayısı giyecekten fazladır.', 'Halk cepheye hiç silah vermemiştir.', 'Bütün bağışlar eşit miktardadır.'], ['Yiyecek 40 ile en yüksek.', 'Hayvan 15, giyecek 25.', 'Grafikte silah bilgisi yok; bu yargıya ulaşılamaz.', 'Sütunlar farklı.'], 'Grafik sorularında yalnızca grafikteki bilgilere dayan.', bGR('Bir köyden cepheye gönderilen yardımlar (örnek veri)', [['Yiyecek', 40], ['Giyecek', 25], ['Hayvan', 15], ['Araç|gereç', 10]], '', 'Tekâlif-i Milliye dönemini canlandıran örnek veriler')),
    dBS('vurgu', 'Uygun vurgu ya da kesinlik ifadesini seç.', 'Ahmet, en sevdiği atını [[bile|elbette|ancak]] vermekten çekinmedi. Bu fedakârlık [[mutlaka|sadece|hatta]] hatırlanmalı. Köyde herkes yardım etti; [[hatta|kesinlikle|ama]] küçük çocuklar da.', '“bile, hatta” beklenmedik durumu vurgular; “mutlaka” kesinlik bildirir.'),
    dSR('ozet', 'Hikâyenin olaylarını oluş sırasına diz.', ['Babası cephedeyken Ahmet atına bakar.', 'Ordunun ata ihtiyacı olduğu duyurulur.', 'Ahmet zor bir karar verir.', 'Gülcemâl cepheye gönderilir.']),
    dAC('anafikir', 'Sen Ahmet’in yerinde olsaydın ne yapardın? Kararını ve gerekçeni en az iki cümleyle yaz.', [[2, 'Bir karar belirtme', ['verirdim', 'vermezdim', 'gonderirdim', 'yapardim', 'karar'], 1], [2, 'Gerekçe yazma', ['cunku', 'vatan', 'icin', 'yardim'], 1], [1, 'Duyguyu ifade etme', ['uzul', 'zor', 'sev', 'gurur', 'mutlu', 'hisseder'], 1]], 'Ben de Gülcemâl’i verirdim; çünkü vatanın ona ihtiyacı vardı. Çok üzülürdüm ama vatanım için yaptığım bu fedakârlıkla gurur duyardım.')
  ],
  yazma: { baslik: 'Okuduğumu değerlendiriyorum: kısa rapor', baslikIste: true, gorev: '<p>“Cepheye Koşan At” hikâyesini değerlendiren kısa bir <b>rapor</b> yaz. İlk satıra başlık koy. Hikâyenin konusunu, en beğendiğin bölümü ve hikâyenin sana kazandırdığı değeri anlat. En az bir <b>vurgulama ya da kesinlik ifadesi</b> kullan.</p>',
    plan: { okur: [['Öğretmenim', 'Resmî ve düzenli'], ['Sınıf panosu', 'Arkadaşlarım okuyacak']], fikir: ['Hikâyenin konusu', 'Kişiler ve yer', 'En beğendiğim bölüm', 'Ahmet’in fedakârlığı', 'Hikâyenin bana kazandırdığı değer', 'Arkadaşlarıma önerim'], en: 3, not: 'Rapor; giriş, gelişme ve sonuç bölümlerinden oluşur. Önce konuyu tanıt, sonra değerlendirmeni yap.' },
    taslak: { min: 60, cumle: 5, kelAd: 'Vurgulama/kesinlik ifadeleri', kelimeler: ['aslında', 'bile', 'hatta', 'sadece', 'elbette', 'kesinlikle', 'mutlaka', 'şüphesiz'], kelEn: 1, baslatici: ['Bu hikâyede', 'En çok beğendiğim bölüm', 'Ahmet’in davranışı bana', 'Sonuç olarak', 'Bu hikâyeyi'] },
    ozk: ['Başlık yazdım.', 'Hikâyenin konusunu açıkladım.', 'Değerlendirmemi gerekçesiyle yazdım.', 'Vurgulama ya da kesinlik ifadesi kullandım.', 'Yazım ve noktalamayı kontrol ettim.'], dilAd: 'Dil: vurgu ve kesinlik ifadeleri',
    model: '<b>Bir Atın Fedakârlığı</b><br>Bu hikâyede Ahmet adlı bir çocuğun, çok sevdiği atı Gülcemâl’i Millî Mücadele yıllarında cepheye göndermesi anlatılıyor. En çok beğendiğim bölüm, Ahmet’in dişlerini sıkarak görevliye yürüdüğü andı. Ahmet, en sevdiği dostunu bile vatanı için verdi. Bu hikâye bana fedakârlığın ve vatan sevgisinin önemini öğretti. Sonuç olarak bu hikâyeyi bütün arkadaşlarıma kesinlikle öneririm.' }
};

DERS.t2m2 = { ik: '🇹🇷', kart: ['yapcek', 'sanat', 'inceltme'],
  giris: 'Bu bir vatan şiiri. Dizelerin ardındaki duyguyu hissedeceğiz; yapım ve çekim eklerini ve söz sanatlarını keşfedeceğiz.',
  strateji: [
    dSK('🎨', 'Strateji: Görselleştir ve duyguyu bul', 'Şiiri zihninde resme dönüştür', `<div class="kural">Şiiri okurken: 1. Gördüğün görüntüleri, 2. duyduğun sesleri, 3. hissettiğin duyguyu not et.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“<i>Bayrağım dalgalanır şafak gibi göklerde</i> dizesini okuyunca sabahın kırmızı ışığında dalgalanan bir bayrak görüyorum. Duygu: gurur ve umut.”</div>`, ['dusun', 'Bir dizeyi okuyup gözlerini kapat: ne görüyorsun?']),
    dES('siir', 'Örnek dizeleri uyandırdıkları duyguyla eşleştir.', [['Bayrağım dalgalanır şafak gibi göklerde', 'Gurur'], ['Şehitler yatar bu toprakta derin uykuda', 'Hüzün ve saygı'], ['Yarınlar bizim, umut bizde, ışık bizde', 'Umut'], ['Sana can feda, ey güzel yurdum', 'Bağlılık']], bHTML('<p class="note">Bu dizeler Mürek’in yazdığı örnek dizelerdir.</p>')),
    dMC('siir', 'Bir şiirin düzyazıdan farkı hangisidir?', ['Dizeler hâlinde yazılır, ahenk ve duygu ön plandadır.', 'Paragraflardan oluşur.', 'Mutlaka bir olay anlatır.', 'Hiçbir zaman duygu içermez.'], ['Doğru.', 'Bu düzyazının özelliğidir.', 'Şiir olay anlatmak zorunda değildir.', 'Şiirde duygu ön plandadır.'])
  ],
  alistirma: [
    dSN('sanat', 'Bu örnek dizelerde hangi söz sanatı var?', ['Benzetme', 'Kişileştirme'], [['Vatan, bir ana gibi sarar evlatlarını', 0], ['Dağlar selam durur kahraman askere', 1], ['Bayrak, kanlı bir gül gibi açar göklerde', 0], ['Toprak fısıldar bize atalarımızın adını', 1]]),
    dIS('yapcek', '<b>Yapım eki</b> almış kelimelere dokun.', 'Bu topraklar için canını veren şehitlerimizi unutmayacağız. Her {yurttaş} bayrağını {sevgiyle} selamlar, {kahramanlık} destanlarını okur.', 'yurt-taş (-daş), sev-gi-yle (-gi), kahraman-lık (-lık) yapım eki almıştır. “topraklar” ve “şehitlerimizi” yalnızca çekim eki almıştır.'),
    dMC('anafikir', 'Bir vatan şiirinde aşağıdakilerden hangisi <b>beklenmez</b>?', ['Bir yemeğin tarifini adım adım anlatması', 'Vatan sevgisini dile getirmesi', 'Şehitlere saygı göstermesi', 'Bayrağı benzetmelerle anlatması'], ['Tarif metni bilgilendirici bir türdür.', 'Ana duygu budur.', 'Vatan şiirlerinde sık görülür.', 'Söz sanatları şiiri güçlendirir.']),
    dBS('inceltme', 'Doğru yazımı seç.', 'Mehmet Âkif, [[İstiklâl|İstiklal|İstıklal]] Marşı’nı yazdı. [[Millî|Milli|Mili]] bayramlarda şiirler okunur. Bu şiir [[hâlâ|hala|hâla]] gönüllerde yaşıyor.'),
    dDY('kelimeanlam', 'Şiirdeki kelimelerle ilgili ifadeleri değerlendir.', [['“Vatan” ve “yurt” eş anlamlıdır.', true], ['“Şehit” kelimesi vatan için hayatını kaybeden kişi demektir.', true], ['“Hür” kelimesinin zıt anlamlısı “özgür”dür.', false, '“Hür” ile “özgür” eş anlamlıdır; zıttı “esir”dir.'], ['“Bağımsızlık” kelimesi kök ve eklerden oluşan türemiş bir kelimedir.', true]]),
    dAC('sanat', 'Vatanı ya da bayrağı bir şeye benzeten iki dize yaz. Hangi benzetmeyi neden seçtiğini bir cümleyle açıkla.', [[2, 'Benzetme kullanma', ['gibi', 'kadar', 'misali'], 1], [2, 'Vatan/bayrak konusu', ['vatan', 'bayra', 'yurt', 'yurd', 'topra'], 1], [1, 'Gerekçe', ['cunku', 'icin', 'sectim'], 1]], 'Bayrağım bir şafak gibi doğar göklerde / Yurdum bir ana gibi sarar bizi. Bayrağı şafağa benzettim çünkü ikisi de kırmızı ve umut doludur.')
  ],
  yazma: { baslik: 'Kahramanlara teşekkür mektubu', gorev: '<p>Bağımsızlığımız için mücadele eden kahramanlara bir <b>teşekkür mektubu</b> yaz. Hitapla başla (hitaptan sonra virgül), duygularını anlat ve en az bir <b>benzetme</b> kullan. Mektubunu bir dilekle bitir.</p>',
    plan: { okur: [['Millî Mücadele kahramanları', 'Saygılı ve duygulu']], fikir: ['Hitap', 'Teşekkür etme nedenim', 'Onların fedakârlığı', 'Bugün sahip olduklarım', 'Bir söz veriyorum', 'Dilek ve kapanış'], en: 3 },
    taslak: { min: 50, cumle: 4, baslatici: ['Sevgili kahramanlar,', 'Sizin sayenizde', 'Bayrağımız', 'Size söz veriyorum ki', 'Ruhunuz şad olsun.'], kontrol: [['Hitaptan sonra virgül kullandın', '^\\s*[A-ZÇĞİÖŞÜ][^,\\n]{1,40},', 1], ['“gibi” ile bir benzetme yaptın', '\\bgibi\\b', 1]] },
    ozk: ['Hitapla başladım ve virgül koydum.', 'Teşekkür nedenimi yazdım.', 'Bir benzetme kullandım.', 'Mektubu bir dilekle bitirdim.'], dilAd: 'Dil: hitap ve benzetme',
    model: 'Sevgili kahramanlar,<br>Bugün özgürce okula gidebiliyorsam bunu size borçluyum. Sizler vatanı bir anne gibi korudunuz, canınızı hiç düşünmeden verdiniz. Bayrağımız sizin sayenizde göklerde dalgalanıyor. Size söz veriyorum ki bu vatanı çok çalışarak koruyacağım. Ruhunuz şad olsun.' }
};

DERS.t2m3 = { ik: '🎬', kart: ['noktalivirgul', 'kisacizgi'],
  giris: 'Bu bir izleme metni: Rafadan Tayfa, İstiklâl Marşı’nın anlamını keşfediyor. İzlerken soru sormayı ve not almayı öğreneceğiz.',
  strateji: [
    dSK('❓', 'Strateji: Soru sorarak izle', 'Merak eden öğrenir', `<div class="kural">İzlemeden önce, izlerken ve izledikten sonra soru sor. Özellikle “Neden?” ve “Nasıl?” soruları derin düşünmeni sağlar.</div>
      <div class="ornek"><b>Mürek’in soruları</b>Önce: “Rafadan Tayfa marşla ilgili ne yaşayacak?” · İzlerken: “Neden marşın anlamını bilmiyorlar?” · Sonra: “Ben marşın her kıtasını anlıyor muyum?”</div>`, ['dusun', 'İyi bir soru, iyi bir cevabın yarısıdır.']),
    dSN('ozet', 'Bu sorular hangi aşamada sorulmalı?', ['İzlemeden önce', 'İzlerken', 'İzledikten sonra'], [['Başlığa bakınca aklıma ne geliyor?', 0], ['Kuşçu Baba bu bilgiyi neden anlatıyor?', 1], ['Bu içerikten ne öğrendim?', 2], ['Akın neden çok kararlı?', 1], ['Bu konu hakkında ne biliyorum?', 0]]),
    dMC('anafikir', 'İçeriğin ana fikrine uygun soru hangisidir?', ['Bir marşı ezberlemek yeterli midir, anlamını bilmek neden önemlidir?', 'Kütüphanede kaç kitap vardır?', 'Elektrik neden kesildi?', 'Kuşçu Baba kaç yaşındadır?'], ['Doğru: ana fikre götürür.', 'Ayrıntı sorusudur.', 'Ayrıntı.', 'Ayrıntı.'])
  ],
  alistirma: [
    dMC('anlam', 'Mesajlara göre Akın’ın sorunu nedir?', ['Marşı ezbere bilip anlamını bilmemesi', 'Marşı hiç bilmemesi', 'Kütüphaneye gidememesi', 'Arkadaşlarıyla küs olması'], null, 'Akın’ın “kelimeleri biliyorum ama ne demek bilmiyorum” sözü sorunu açıkça gösterir.', bMSJ('Rafadan Tayfa', '🎒', [['Akın', 'Marşı ezbere biliyorum ama “hilâl” ne demek bilmiyorum 😕'], ['Hayri', 'Ben de! Kütüphaneye gidelim mi?'], ['Mert', 'Kuşçu Baba bilir, ona soralım!'], ['Sen', 'Ben de geliyorum 👍', true]])),
    dBS('noktalivirgul', 'Doğru noktalama işaretini seç.', 'Akın, Hayri[[;|,]] Mert, Kerem araştırmaya başladı. Marşı biliyorlardı[[;|.]] ancak anlamını öğrenmek istiyorlardı.', 'Virgüllerle ayrılmış grupları ve “ancak” ile başlayan cümleyi noktalı virgül ayırır.'),
    dSN('kisacizgi', 'Kısa çizginin görevini seç.', ['Kök-ek ayırma', 'Arası/ile anlamı'], [['İstiklâl Marşı 1921-1922 yıllarında okullarda okunmaya başlandı.', 1], ['bağım-sız-lık kelimesinin kökü “bağ”dır.', 0], ['Ankara-İstanbul arasında', 1], ['istik-lâl', 0]]),
    dES('sozvar', 'Marşta geçen kelimeleri anlamlarıyla eşleştir.', [['hilâl', 'yeni ay; bayrağımızdaki ay'], ['istiklâl', 'bağımsızlık'], ['şafak', 'sabah ışığı, tan vakti'], ['sancak', 'bayrak']]),
    dDY('unsur', 'İçerikle ilgili ifadeleri değerlendir.', [['Olayların bir kısmı kütüphanede geçer.', true], ['Mehmet Âkif Ersoy olaylara bizzat katılır.', false, 'Adı geçer ama olaylara katılmaz.'], ['Kuşçu Baba çocuklara yardım eder.', true], ['Çocuklar araştırmayı yarıda bırakır.', false, 'Elektrik kesilse de araştırmayı sürdürürler.']]),
    dAC('anafikir', 'İstiklâl Marşı’nı ezbere okumak ile anlamını bilerek okumak arasındaki farkı iki cümleyle açıkla.', [[2, 'Anlamı bilmenin önemi', ['anlam', 'anlayarak', 'bilerek', 'hisset'], 1], [2, 'Karşılaştırma yapma', ['ama', 'fakat', 'ise', 'farki', 'yerine', 'daha'], 1], R_GEREKCE], 'Ezbere okuyan kişi kelimeleri söyler ama ne anlattığını bilmez. Anlamını bilerek okuyan kişi ise şairin duygularını hisseder; çünkü her dizenin ardındaki fedakârlığı anlar.')
  ],
  yazma: { baslik: 'Bir kıtayı kendi cümlelerimle anlatıyorum', gorev: '<p>İstiklâl Marşı’ndan sevdiğin bir kıtayı seç ve ne anlattığını <b>kendi cümlelerinle bir paragrafta</b> açıkla. Paragrafında en az bir yerde <b>noktalı virgül</b> kullan.</p>',
    plan: { okur: [['Küçük kardeşim', 'Sade ve anlaşılır'], ['Sınıf arkadaşlarım', 'Açıklayıcı']], fikir: ['Seçtiğim kıta', 'Kıtadaki zor kelimelerin anlamı', 'Şairin anlatmak istediği', 'Bende uyandırdığı duygu', 'Bugünle bağlantısı'], en: 3 },
    taslak: { min: 50, cumle: 4, baslatici: ['Seçtiğim kıtada şair', 'Bu dizede geçen', 'Şair burada', 'Bu kıta bana', 'Bugün'], kontrol: [['Noktalı virgül kullandın', ';', 1]] },
    ozk: ['Hangi kıtayı seçtiğimi yazdım.', 'Zor kelimelerin anlamını açıkladım.', 'Kendi cümlelerimle anlattım.', 'Noktalı virgülü doğru yerde kullandım.'], dilAd: 'Dil: noktalı virgül ve açıklama',
    model: 'Marşın ilk kıtasında şair, bayrağımızın asla sönmeyecek bir ışık gibi dalgalanacağını söylüyor. “Sancak” bayrak demektir; “şafak” ise sabahın ilk ışığıdır. Şair bayrağın milletimizin yıldızı olduğunu anlatıyor; ayrıca bu yıldızın hiç sönmeyeceğine inanıyor. Bu kıta bana umut veriyor.' }
};

DERS.t2m4 = { ik: '⚔️', kart: ['kesme', 'inceltme'],
  giris: 'Bu bilgilendirici metin iki büyük zaferi karşılaştırıyor: 1071 Malazgirt ve 1922 Büyük Taarruz. Tarihlerle, kesme işaretiyle ve karşılaştırma yapmayla uğraşacağız.',
  strateji: [
    dSK('⚖️', 'Strateji: Karşılaştırma ve zaman çizelgesi', 'Benzerlik ve farkları düzenle', `<div class="kural">Bilgilendirici metinlerde iki olay anlatılıyorsa <b>Venn şeması</b> ile benzerlik ve farkları; tarihler varsa <b>zaman çizelgesi</b> ile sırayı gösterebilirsin.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“İki zafer de 26 Ağustos’ta başlamış! Bu ortak nokta, Venn şemasının ortasına yazılmalı.”</div>`, ['dusun', 'Tarih metinlerini şemayla okumak çok kolaylaştırır.']),
    dSN('ozet', 'Bilgileri Venn şemasına yerleştir.', ['Malazgirt (1071)', 'İkisi de', 'Büyük Taarruz (1922)'], [['Sultan Alp Arslan komuta etti.', 0], ['26 Ağustos’ta başladı.', 1], ['Anadolu’nun kapıları açıldı.', 0], ['Mustafa Kemal başkomutandı.', 2], ['Türk milletinin büyük zaferidir.', 1], ['Kurtuluş Savaşı’nın son büyük harekâtıdır.', 2]], null, null, true),
    dSR('ozet', 'Olayları zaman çizelgesine diz.', ['Malazgirt Zaferi (1071)', 'Mustafa Kemal’in Samsun’a çıkışı (1919)', 'TBMM’nin açılması (1920)', 'Büyük Taarruz (1922)', 'Cumhuriyet’in ilanı (1923)'])
  ],
  alistirma: [
    dMC('gorsel', 'İnfografiğe göre aşağıdakilerden hangisi <b>yanlıştır</b>?', ['Büyük Taarruz Malazgirt’ten önce yapılmıştır.', 'İki zafer arasında 851 yıl vardır.', 'İki zafer de ağustos ayında kazanılmıştır.', 'Malazgirt Zaferi 11. yüzyılda kazanılmıştır.'], ['Yanlış: 1922, 1071’den sonradır.', '1922 − 1071 = 851', 'İkisi de 26 Ağustos’ta başlar.', '1071 → 11. yüzyıl'], null, bINF('Tek millet, iki zafer', [['🏹', '1071', 'Malazgirt Zaferi · 26 Ağustos'], ['🎖️', '1922', 'Büyük Taarruz · 26 Ağustos'], ['⏳', '851 yıl', 'İki zafer arasındaki süre']])),
    dIS('kesme', 'Kesme işareti <b>eksik</b> olan kelimelere dokun.', 'Alp Arslan {Malazgirtte} Bizans ordusunu yendi. {1071de} kazanılan bu zaferle {Anadoluya} giden yol açıldı. Yüzyıllar sonra Mustafa Kemal {Dumlupınarda} son zaferi kazandı.', 'Özel adlara ve sayılara gelen ekler kesme işaretiyle ayrılır: Malazgirt’te, 1071’de, Anadolu’ya, Dumlupınar’da.'),
    dKN('cikarim', bCUM('Anadolu’nun kapıları', ['Malazgirt’ten önce Türkler Anadolu’ya akınlar düzenliyordu.', 'Bu zaferle Bizans’ın Anadolu’daki gücü büyük ölçüde kırıldı.', 'Türk boyları kısa sürede Anadolu’nun dört bir yanına yerleşti.', 'Böylece Anadolu bir Türk yurdu olmaya başladı.']), '“Anadolu’nun kapıları açıldı.” sözü ne anlatır? Cevabı seç, sonra kanıt cümlesine dokun.', ['Türklerin Anadolu’ya yerleşmeye başlaması', 'Anadolu’da yeni şehir kapılarının yapılması', 'Bizans’ın Anadolu’yu Türklere satması', 'Savaşın sona ermemesi'], 2, 'Mecazlı bu söz, Türklerin Anadolu’ya yerleşmesinin yolunun açılmasıdır. Kanıt 3. cümlede.'),
    dBS('kesme', 'Doğru yazımı seç.', 'Cumhuriyet [[1923’te|1923te|1923-te]] ilan edildi. [[Ankaralı|Ankara’lı]] gençler kutlamalara katıldı. [[Türkiye Büyük Millet Meclisinin|Türkiye Büyük Millet Meclisi’nin]] ilk başkanı Mustafa Kemal’dir.', 'Kurum adlarına gelen ekler ayrılmaz; yapım eki (-lı) ayrılmaz.'),
    dCK('tur', 'Bu metnin bilgilendirici bir metin olduğunu gösteren özellikler hangileridir?', ['Tarih ve sayı gibi kesin bilgiler verir.', 'Gerçek olayları anlatır.', 'Olağanüstü kahramanlar vardır.', 'Okura bir konuda bilgi vermeyi amaçlar.', 'Dizelerden oluşur.'], [0, 1, 3], ['Doğru.', 'Doğru.', 'Masal özelliğidir.', 'Doğru.', 'Şiir özelliğidir.']),
    dAC('anafikir', 'Bu iki zafer bugün bize hangi değerleri hatırlatıyor? İki değer yaz ve birini açıkla.', [[2, 'İki değer belirtme', ['birli', 'beraberli', 'vatan', 'fedakar', 'cesaret', 'bagimsiz', 'kahraman', 'ozgur'], 2], [2, 'Açıklama', ['cunku', 'icin', 'sayesinde', 'bu yuzden'], 1], [1, 'Bugünle bağlantı', ['bugun', 'simdi', 'biz'], 1]], 'Bu zaferler bize birlik ve fedakârlığı hatırlatıyor. Çünkü iki zafer de milletin hep birlikte mücadele etmesi sayesinde kazanıldı. Bugün biz de birlik olursak her zorluğu aşarız.')
  ],
  yazma: { baslik: 'Karşılaştırma paragrafı: İki zafer', gorev: '<p>Malazgirt Zaferi ile Büyük Taarruz’u karşılaştıran <b>bir paragraf</b> yaz. Benzerlikleri ve farkları anlat; tarihlere gelen eklerde <b>kesme işaretini</b> doğru kullan.</p>',
    plan: { okur: [['Sınıf arkadaşlarım', 'Bilgilendirici']], fikir: ['İkisi de 26 Ağustos’ta başladı', 'Komutanlar farklı', 'Aradaki 851 yıl', 'Malazgirt Anadolu’yu yurt yaptı', 'Büyük Taarruz bağımsızlığı getirdi', 'Ortak değer: birlik'], en: 3, not: 'Karşılaştırma paragrafında “ikisi de, oysa, ise, buna karşılık” gibi ifadeler kullanılır.' },
    taslak: { min: 55, cumle: 4, kelAd: 'Karşılaştırma ifadeleri', kelimeler: ['ikisi de', 'oysa', 'buna karşılık', 'benzer', 'farklı', 'ise'], kelEn: 2, baslatici: ['Malazgirt Zaferi ile Büyük Taarruz', 'İki zafer de', 'Buna karşılık', 'Sonuç olarak'], kontrol: [['Bir tarihe kesme işaretiyle ek getirdin', '\\d{3,4}[’\']\\w+', 1]] },
    ozk: ['En az bir benzerlik yazdım.', 'En az bir fark yazdım.', 'Karşılaştırma ifadeleri kullandım.', 'Tarihlere gelen ekleri kesmeyle ayırdım.'], dilAd: 'Dil: karşılaştırma ve kesme işareti',
    model: 'Malazgirt Zaferi ile Büyük Taarruz arasında 851 yıl olsa da iki zafer birbirine çok benzer. İki zafer de 26 Ağustos’ta başlamıştır. Malazgirt’te Sultan Alp Arslan komuta etmiştir; Büyük Taarruz’da ise başkomutan Mustafa Kemal’dir. 1071’deki zafer Anadolu’yu Türk yurdu yapmıştır, buna karşılık 1922’deki zafer bu yurdun bağımsızlığını korumuştur.' }
};
/* =====================================================================
   v5 DERS İÇERİĞİ – 3. TEMA: FARKLI DÜNYALAR
   Program: DYS.DO.6.3 yapım eki işlevleri · DYS.DO.6.9/DYS.KY.6.5 sınıflandırma ifadeleri
   T.Y.6.18 iki nokta, konuşma ifadeleri, dA/ki/mI · T.K.6.22 sınırlandırma ve şart ifadeleri
   T.O.6.16 metnin bölümleri · T.O.6.18 düşünceyi geliştirme yolları · T.Y.6.5 yaratıcı yazı · T.Y.6.8 sınıflandırma
   ===================================================================== */
Object.assign(KONULAR, {
  siniflama: { a: 'Sınıflandırma ifadeleri', g: 'Anlatım', kz: 'DYS.DO.6.9 Sınıflandırma işlevli dil yapılarını kullanır.', on: '“-A göre, bakımından, tür, çeşit, dâhil, hariç” gibi ifadelerle varlıkları ortak özelliklerine göre gruplandır.' },
  sinirsart: { a: 'Sınırlandırma ve şart ifadeleri', g: 'Anlatım', kz: 'T.Y.6.17 Sınırlandırma ve şart bildiren ifadeleri yerinde kullanır.', on: '“sadece, yalnız, ancak, tek” sınırlandırır; “eğer, şayet, -sa/-se, aksi takdirde” şart bildirir.' },
  yapimek: { a: 'Yapım eklerinin işlevleri', g: 'Yapı bilgisi', kz: 'DYS.DO.6.3 Yapım eklerinin kelimeye kattığı anlamları ayırt eder.', on: 'Ekin kelimeye kattığı anlamı bul: -cı meslek, -lık yer/araç, -lı sahiplik/yer, -sız yokluk, -daş ortaklık.' }
});

KONU_DERS.kaynastirma = { a: 'Kaynaştırma (yardımcı) ünsüzleri', ik: '🔗', kartlar: [
  dKart('İki ünlü yan yana gelmeyince', ['dusun', 'Türkçe iki ünlünün yan yana gelmesinden pek hoşlanmaz; araya bir yardımcı sokar!'],
    `<div class="kural">Ünlüyle biten bir kelimeye ünlüyle başlayan bir ek gelince araya <b>y, ş, s, n</b> ünsüzlerinden biri girer. Bunlara kaynaştırma ünsüzü denir.</div>
     <div class="ornek"><b>Örnek</b>ova-<i class="k">y</i>-a · iki-<i class="k">ş</i>-er · araba-<i class="k">s</i>-ı · süt kapı-<i class="k">s</i>-ı-<i class="k">n</i>-a · köprü-<i class="k">y</i>-ü</div>
     <div class="ipucu5">“y” en sık görülendir; “ş” yalnızca üleştirme sayılarında (ikişer, altışar) görülür.</div>`,
    dSN('kaynastirma', 'Kelimedeki kaynaştırma ünsüzünü seç.', ['y', 'ş', 's', 'n'], [['ovaya', 0], ['ikişer', 1], ['kuzusu', 2], ['dedesinin', 3], ['bahçeye', 0]], 'ova-y-a, iki-ş-er, kuzu-s-u, dede-si-n-in, bahçe-y-e.')),
  dKart('Ünlü düşmesi', ['sasir', 'Bazı kelimeler ek alınca bir ünlülerini kaybeder!'],
    `<div class="kural">İki heceli bazı kelimeler ünlüyle başlayan bir ek alınca ikinci hecedeki dar ünlü (ı, i, u, ü) düşer.</div>
     <div class="ornek"><b>Örnek</b>ağ<i class="k">ı</i>z → ağzı · bur<i class="k">u</i>n → burnu · gönül → gönlü · oğul → oğlu · ömür → ömrü</div>
     <div class="kural">Bazı birleşik kelimelerde de ünlü düşer: kahve + altı → kahvaltı · ne + için → niçin</div>`,
    dIS('unludusme', '<b>Ünlü düşmesi</b> olan kelimelere dokun.', 'Çocuğun {ağzı} sevinçle açıldı. Ovada koşarken {burnuna} çiçek kokuları doldu. Annesi ona {kahvaltı} hazırladı ve şiir okudu.', 'ağız → ağzı, burun → burnu, kahve + altı → kahvaltı.'))
] };
KONU_DERS.unludusme = KONU_DERS.kaynastirma; /* aynı kart setini paylaşır */
KONU_DERS.ikinokta = { a: 'İki nokta', ik: '⁚', kartlar: [
  dKart('Açıklama ve örnek öncesi', ['mutlu', 'İki nokta, okura “Şimdi açıklıyorum!” der.'],
    `<div class="kural">1. Kendisinden sonra açıklama ya da örnek verilecek cümlenin sonuna konur.</div>
     <div class="ornek"><b>Örnek</b>Gezide üç ülkeyi tanıdık<i class="k">:</i> Mısır, İspanya ve Norveç.</div>
     <div class="kural">2. Karşılıklı konuşmalarda konuşan kişinin adından sonra konur.</div>
     <div class="ornek"><b>Örnek</b>Rehber<i class="k">:</i> Piramitler binlerce yıllık.<br>Elif<i class="k">:</i> Nasıl yapılmış olabilir?</div>
     <div class="dikkat">İki noktadan sonra gelen açıklama cümle değilse küçük harfle başlar: “Çantama şunları koydum: harita, şapka, su.”</div>`,
    dBS('ikinokta', 'Doğru noktalama işaretini seç.', 'Norveç’te şunları gördük[[:|,|;]] fiyortlar, kuzey ışıkları ve karlı dağlar. Rehber[[:|,|.]] Fiyortlar buzulların oyduğu vadilerdir.', 'Açıklama/örnekten önce ve konuşanın adından sonra iki nokta konur.'))
] };
KONU_DERS.siniflama = { a: 'Sınıflandırma ifadeleri', ik: '🗂️', kartlar: [
  dKart('Gruplara ayırmanın dili', ['mutlu', 'Bir kütüphaneci gibi düşün: Her şeyi doğru rafa koy!'],
    `<div class="kural">Varlıkları ortak özelliklerine göre gruplara ayırırken şu ifadeleri kullanırız: <i class="m">-A göre, bakımından, açısından, türü, çeşidi, dâhil, hariç, grubunda</i></div>
     <div class="ornek"><b>Örnek</b>İklimlerine <i class="m">göre</i> ülkeler sıcak ve soğuk diye ayrılır. Mısır yüzölçümü <i class="m">bakımından</i> büyük bir ülkedir. Norveç <i class="m">hariç</i> gezdiğimiz ülkeler sıcaktı.</div>`,
    dSN('siniflama', 'Ülkeleri iklim bakımından sınıflandır.', ['Sıcak ve kurak', 'Ilıman', 'Soğuk'], [['Mısır', 0], ['İspanya', 1], ['Norveç', 2], ['Türkiye’nin Akdeniz kıyıları', 1]], 'Mısır çöl iklimi, İspanya ılıman Akdeniz iklimi, Norveç soğuk kuzey iklimi.'))
] };
KONU_DERS.dgy = { a: 'Düşünceyi geliştirme yolları', ik: '🛠️', kartlar: [
  dKart('Yazar fikrini nasıl güçlendirir?', ['dusun', 'Yazarlar düşüncelerini sağlam temellere oturtmak için araçlar kullanır.'],
    `<table class="tbl5"><tr><th>Yol</th><th>Ne yapar?</th><th>Örnek</th></tr>
      <tr><td><b>Tanımlama</b></td><td>“… nedir?” sorusunu cevaplar</td><td>Fiyort, buzulların oyduğu derin vadidir.</td></tr>
      <tr><td><b>Örnekleme</b></td><td>Örnek verir</td><td>Örneğin Kurtuba Camisi…</td></tr>
      <tr><td><b>Karşılaştırma</b></td><td>Benzerlik/farkı gösterir</td><td>Mısır, Norveç’ten daha sıcaktır.</td></tr>
      <tr><td><b>Sayısal veri</b></td><td>Sayı, oran verir</td><td>Keops Piramidi 130 metreden yüksektir.</td></tr>
      <tr><td><b>Tanık gösterme</b></td><td>Ünlü birinin sözünü aktarır</td><td>Andersen’in dediği gibi…</td></tr></table>`,
    dSN('dgy', 'Hangi düşünceyi geliştirme yolu kullanılmış?', ['Tanımlama', 'Örnekleme', 'Karşılaştırma', 'Sayısal veri'], [['Gezi yazısı, gezilip görülen yerleri anlatan yazıdır.', 0], ['Danimarka, Türkiye’ye göre daha düz bir ülkedir.', 2], ['Nil Nehri yaklaşık 6.650 kilometre uzunluğundadır.', 3], ['İspanya’da Endülüs eserleri vardır; örneğin Elhamra Sarayı.', 1]]))
] };
KONU_DERS.sinirsart = { a: 'Sınırlandırma ve şart ifadeleri', ik: '🚧', kartlar: [
  dKart('Sınır çiz, şart koş', ['mutlu', 'Bazı kelimeler cümleye sınır çizer, bazıları da “eğer” diye şart koyar.'],
    `<table class="tbl5"><tr><th>Görev</th><th>İfadeler</th><th>Örnek</th></tr>
      <tr><td><b>Sınırlandırma</b></td><td>sadece, yalnız, ancak, tek, yalnızca</td><td>Okula <i class="m">ancak</i> tekneyle gidilebiliyor.</td></tr>
      <tr><td><b>Şart</b></td><td>eğer, şayet, -sa/-se, aksi takdirde, -dıkça</td><td><i class="k">Eğer</i> yol olmasa<i class="k">ydı</i> çocuklar okula gidemezdi.</td></tr></table>
     <div class="ipucu5">Şart cümlesinde bir iş, başka bir işin gerçekleşmesine bağlıdır: “Çalışırsan başarırsın.”</div>`,
    dSN('sinirsart', 'Altı çizili ifade ne bildiriyor?', ['Sınırlandırma', 'Şart'], [['Bu köyde <i class="alt">tek</i> bir okul var.', 0], ['<i class="alt">Şayet</i> nehir taşarsa tekne okulu devreye girer.', 1], ['Çocuklar okula <i class="alt">yalnızca</i> yürüyerek ulaşıyor.', 0], ['Erken çıkmazsak <i class="alt">aksi takdirde</i> geç kalırız.', 1], ['Kar yağ<i class="alt">arsa</i> yollar kapanır.', 1]]))
] };
KONU_DERS.metin = { a: 'Metnin bölümleri', ik: '🏗️', kartlar: [
  dKart('Giriş, gelişme, sonuç', ['dusun', 'Her metin bir binaya benzer: temel, katlar ve çatı.'],
    `<table class="tbl5"><tr><th>Bilgilendirici metin</th><th>Hikâye / masal</th></tr>
      <tr><td><b>Giriş:</b> Konu tanıtılır.</td><td><b>Serim:</b> Kişiler, yer, zaman tanıtılır.</td></tr>
      <tr><td><b>Gelişme:</b> Bilgiler, örnekler ayrıntılı verilir.</td><td><b>Düğüm:</b> Sorun çıkar, merak artar.</td></tr>
      <tr><td><b>Sonuç:</b> Konu toparlanır.</td><td><b>Çözüm:</b> Sorun çözülür.</td></tr></table>
     <div class="ipucu5">“Sonuç olarak, kısacası, özetle” ifadeleri genellikle sonuç bölümünde kullanılır.</div>`,
    dSN('metin', 'Bu cümleler bilgilendirici metnin hangi bölümünden olabilir?', ['Giriş', 'Gelişme', 'Sonuç'], [['Dünyada okula gitmek her çocuk için kolay değildir.', 0], ['Bangladeş’te bazı çocuklar tekne okullarda ders görür.', 1], ['Kısacası eğitim, her koşulda her çocuğa ulaşmalıdır.', 2], ['Kenya’da bazı öğrenciler okula saatlerce yürür.', 1]]))
] };
KONU_DERS.yapimek = { a: 'Yapım eklerinin işlevleri', ik: '⚙️', kartlar: [
  dKart('Ek, kelimeye anlam katar', ['mutlu', 'Yapım ekleri kelimeye yeni bir iş verir: meslek, yer, sahiplik, yokluk…'],
    `<table class="tbl5"><tr><th>Ek</th><th>Kattığı anlam</th><th>Örnek</th></tr>
      <tr><td>-cı/-ci</td><td>Meslek, iş yapan</td><td>avcı, balıkçı</td></tr><tr><td>-lık/-lik</td><td>Yer, araç, durum</td><td>tuzluk, kitaplık, gençlik</td></tr>
      <tr><td>-lı/-li</td><td>Sahiplik, yer</td><td>karlı, köylü</td></tr><tr><td>-sız/-siz</td><td>Yokluk</td><td>susuz, korkusuz</td></tr><tr><td>-daş/-taş</td><td>Ortaklık</td><td>arkadaş, yoldaş</td></tr></table>`,
    dES('yapimek', 'Türemiş kelimeyi ekin kattığı anlamla eşleştir.', [['avcı', 'İşi yapan kişi'], ['karlı', 'Bir şeye sahip olan'], ['ışıksız', 'Bir şeyin yokluğu'], ['buzluk', 'Bir şeyin konduğu yer/araç']]))
] };
KONU_DERS.yansima = { a: 'Yansıma kelimeler ve ikilemeler', ik: '🔊', kartlar: [
  dKart('Seslerden doğan kelimeler', ['kutla', 'Şırıl şırıl, vız vız, çatır çatır… Kelimeler de ses çıkarır!'],
    `<div class="kural"><b>Yansıma:</b> Doğadaki seslerin taklidiyle oluşan kelimelerdir: şırıl, hışır, gıcırdamak, miyavlamak</div>
     <div class="kural"><b>İkileme:</b> Anlatımı güçlendirmek için iki kelimenin yan yana kullanılmasıdır: buz gibi soğuk soğuk, yavaş yavaş, eğri büğrü</div>
     <div class="ornek"><b>Örnek</b>Kar <i class="m">çıtır çıtır</i> eziliyordu. Rüzgâr <i class="m">uğulduyordu</i>. Gençler <i class="m">yavaş yavaş</i> yürüdü.</div>`,
    dIS('yansima', '<b>Yansıma</b> kelimelere dokun.', 'Kutupta rüzgâr {uğulduyordu}. Buzların {çatırtısı} gece boyunca duyuldu. Köpekler {havladı} ve gençler yavaş yavaş kızağa bindi.', '“yavaş yavaş” ikilemedir ama yansıma değildir.'))
] };

/* ============================== METİNLER ============================== */
DERS.t3m1 = { ik: '🌾', kart: ['kaynastirma', 'dgy'],
  giris: 'Bu metinde bir ova çocuğunun şiiriyle Danimarka’ya ve Andersen’in hayatına yolculuk yapacağız. Yardımcı ünsüzleri ve düşünceyi geliştirme yollarını öğreneceğiz.',
  strateji: [
    dSK('🎬', 'Strateji: Çoklu ortamı oku', 'Fotoğraf, harita ve yazı birlikte konuşur', `<div class="kural">Bir sayfada fotoğraf, harita, grafik ve yazı varsa hepsini birlikte oku: Görsel yazıdaki bilgiyi destekliyor mu, yeni bilgi mi veriyor?</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Yazıda Danimarka’nın düz bir ülke olduğu söyleniyor. Haritada dağ yok, her yer yeşil. Görsel yazıyı destekliyor!”</div>`, ['dusun', 'Gözlerin hem yazıda hem görselde olsun.']),
    dMC('gorsel', 'İnfografiğe göre Danimarka’da bisikletin bu kadar yaygın olmasının en olası sebebi nedir?', ['Arazinin düz olması', 'Ülkenin çok dağlık olması', 'Arabaların yasak olması', 'Havanın her zaman sıcak olması'], ['En yüksek nokta 171 m: ülke çok düz, pedal çevirmek kolay.', 'Bilgi tersini gösteriyor.', 'İnfografikte böyle bir bilgi yok.', 'Danimarka serin bir ülkedir.'], 'Çıkarım yaparken iki bilgiyi birleştir: düz arazi + çok bisiklet.', bINF('Danimarka’yı tanıyalım', [['🚲', '%45', 'Kopenhag’da işe bisikletle gidenler'], ['⛰️', '171 m', 'Ülkenin en yüksek noktası'], ['🧜‍♀️', '1805', 'Masal yazarı Andersen’in doğum yılı']])),
    dHR('dgy', 'kavram', '📚 Andersen', 'Biyografi bilgilerini kavram haritasına yerleştir.', ['Ne zaman doğdu?=1805', 'Nerede doğdu?=Danimarka', 'Mesleği?=Masal yazarı', 'Ünlü eseri?=Çirkin Ördek Yavrusu'], ['Norveç', 'Ressam'])
  ],
  alistirma: [
    dSN('kaynastirma', 'Altı çizili kelimelerdeki ses olayını seç.', ['Kaynaştırma ünsüzü', 'Ünlü düşmesi'], [['ova<i class="alt">ya</i> koştu', 0], ['<i class="alt">burnu</i> üşüdü', 1], ['köprü<i class="alt">yü</i> geçti', 0], ['<i class="alt">gönlü</i> ferahladı', 1], ['ikişer ikişer', 0]]),
    dSN('dgy', 'Bu cümlelerde hangi düşünceyi geliştirme yolu var?', ['Tanımlama', 'Karşılaştırma', 'Sayısal veri', 'Tanık gösterme'], [['Kuzey Yıldızı, gökyüzünde kuzeyi gösteren parlak bir yıldızdır.', 0], ['Kuzey Yıldızı Danimarka’da Türkiye’ye göre daha yüksekte görünür.', 1], ['Andersen 150’den fazla masal yazmıştır.', 2], ['Andersen, “Hayat en güzel masaldır.” der.', 3]]),
    dMC('tur', 'Andersen’in hayatını doğumundan ölümüne kadar anlatan metin hangi türdedir?', ['Biyografi', 'Masal', 'Şiir', 'Fıkra'], ['Gerçek bir kişinin hayatını anlatır.', 'Masal olağanüstüdür.', 'Dizelerden oluşur.', 'Kısa ve güldürücüdür.'], 'Biyografide olaylar zaman sırasına göre anlatılır.'),
    dSR('ozet', 'Bir biyografideki bilgileri zaman sırasına diz.', ['1805’te Danimarka’da doğdu.', 'Çocukken tiyatroya ilgi duydu.', 'Gençliğinde Kopenhag’a gitti.', 'İlk masal kitabını yayımladı.', 'Masalları dünyaca ünlü oldu.']),
    dCK('siir', 'Bir ova şiirinde aşağıdakilerden hangileri bolluk ve bereket temasını destekler?', ['süt ve peynir', 'buğday tarlaları', 'kuraklık', 'altın başaklar', 'boş ambar'], [0, 1, 3]),
    dAC('dgy', 'Kendi şehrini ya da köyünü tanıtan iki cümle yaz: Birinde <b>sayısal veri</b>, diğerinde <b>karşılaştırma</b> kullan.', [[2, 'Sayısal veri', ['~\\d'], 1], [2, 'Karşılaştırma', ['daha', 'gore', 'kadar', 'gibi', 'ise', 'den daha'], 1], [1, 'Tanıtma amacı', ['sehir', 'koy', 'ilce', 'mahalle', 'yasad'], 1]], 'Yaşadığım Çekmeköy yaklaşık 300.000 kişilik bir ilçedir. Çekmeköy, İstanbul’un merkezine göre daha yeşil ve sakindir.')
  ],
  yazma: { baslik: 'Kısa biyografi: Tanıdığım biri', baslikIste: true, gorev: '<p>Büyüklerinden birinin (dede, nine, öğretmen…) hayatını anlatan <b>kısa bir biyografi</b> yaz. İlk satıra başlık koy. Olayları <b>zaman sırasıyla</b> anlat; en az bir <b>sayısal veri</b> (yıl, yaş) kullan.</p>',
    plan: { okur: [['Sınıf arkadaşlarım', 'Panoda okunacak']], fikir: ['Doğum yeri ve yılı', 'Çocukluğu', 'Okul yılları', 'Mesleği', 'En önemli başarısı', 'Ondan öğrendiğim'], en: 4, not: 'Biyografide olaylar zaman sırasına göre anlatılır. “önce, sonra, yıllar sonra” gibi ifadeler kullan.' },
    taslak: { min: 60, cumle: 5, kelAd: 'Zaman sırası ifadeleri', kelimeler: ['önce', 'sonra', 'yıllar sonra', 'ardından', 'çocukken', 'bugün'], kelEn: 2, baslatici: ['… yılında … doğdu.', 'Çocukken', 'Yıllar sonra', 'Bugün', 'Ondan öğrendiğim en önemli şey'], kontrol: [['Bir sayısal veri (yıl, yaş) kullandın', '\\d', 1]] },
    ozk: ['Başlık yazdım.', 'Olayları zaman sırasıyla anlattım.', 'Sayısal veri kullandım.', 'Cümlelerimi büyük harfle başlatıp noktalama ile bitirdim.'], dilAd: 'Dil: zaman sırası ve sayısal veri',
    model: '<b>Dedem Hasan Yılmaz</b><br>Dedem 1952 yılında Sivas’ın bir köyünde doğdu. Çocukken her gün okula üç kilometre yürüdü. Yıllar sonra öğretmen oldu ve otuz yıl köy okullarında çalıştı. Emekli olduktan sonra bahçesinde ağaç yetiştirdi. Bugün hâlâ bana masallar anlatıyor. Ondan öğrendiğim en önemli şey sabırlı olmaktır.' }
};

DERS.t3m2 = { ik: '🧭', kart: ['ikinokta', 'siniflama', 'dgy'],
  giris: 'Bu metinler üç farklı ülkeye götüren gezi yazıları: Mısır, İspanya ve Norveç. Karşılaştırma yapacak, sınıflandıracak ve iki noktanın görevlerini öğreneceğiz.',
  strateji: [
    dSK('⚖️', 'Strateji: Karşılaştırarak oku', 'Farklı dünyaları yan yana koy', `<div class="kural">Birden çok yeri anlatan metinlerde bir <b>karşılaştırma tablosu</b> yap: Satırlara ülkeleri, sütunlara özellikleri (iklim, yapı, doğa) yaz.</div>
      <div class="ornek"><b>Mürek’in tablosu</b>Mısır → sıcak, piramitler, Nil · İspanya → ılıman, Kurtuba Camisi · Norveç → soğuk, fiyortlar</div>`, ['dusun', 'Tablo yapınca farklar kendiliğinden ortaya çıkar.']),
    dSN('ozet', 'Her bilgiyi ait olduğu ülkeyle eşleştir.', ['Mısır', 'İspanya', 'Norveç'], [['Piramitler', 0], ['Fiyortlar', 2], ['Kurtuba Camisi', 1], ['Nil Nehri', 0], ['Kuzey ışıkları', 2], ['Endülüs mimarisi', 1]]),
    dMC('tur', 'Bu metinlerin gezi yazısı olduğunu gösteren özellik hangisidir?', ['Yazarın gezip gördüğü yerleri anlatması', 'Olağanüstü kahramanlarının olması', 'Dizelerden oluşması', 'Bir sorunun tartışılması'], ['Doğru.', 'Masal özelliğidir.', 'Şiir özelliğidir.', 'Tartışma yazısı özelliğidir.'])
  ],
  alistirma: [
    dMC('gorsel', 'Grafiğe göre aşağıdakilerden hangisi <b>doğrudur</b>?', ['Kahire, Oslo’dan yaklaşık 30 derece daha sıcaktır.', 'Madrid en soğuk şehirdir.', 'Oslo ile Madrid’in sıcaklığı aynıdır.', 'Kahire en serin şehirdir.'], ['35 − 5 = 30.', 'En soğuk Oslo.', '5 ve 25 farklı.', 'Kahire en sıcak.'], null, bGR('Temmuz ayında öğle sıcaklığı (°C, yaklaşık)', [['Kahire', 35], ['Madrid', 25], ['Oslo', 5]], '°', 'Not: Değerler örnek amaçlı yuvarlanmıştır.')),
    dBS('ikinokta', 'Doğru noktalama işaretini seç.', 'Gezide üç şey dikkatimi çekti[[:|;|,]] piramitler, camiler ve fiyortlar. Rehber[[:|.|,]] Bu cami Endülüs döneminden kalmadır.'),
    dSN('siniflama', 'Yapıları türlerine göre sınıflandır.', ['Anıt mezar', 'İbadet yeri', 'Saray'], [['Keops Piramidi', 0], ['Kurtuba Camisi', 1], ['Elhamra Sarayı', 2], ['Tutankamon’un mezarı', 0]]),
    dSN('dgy', 'Hangi düşünceyi geliştirme yolu kullanılmış?', ['Tanımlama', 'Sayısal veri', 'Karşılaştırma'], [['Keops Piramidi 130 metreden yüksektir.', 1], ['Fiyort, buzulların oyduğu derin deniz vadisidir.', 0], ['Norveç, Mısır’a göre çok daha yağışlıdır.', 2]]),
    dIKIwrap(),
    dAC('oznel', 'Üç ülkeden hangisini gezmek isterdin? Bir <b>nesnel</b> bilgi ve bir <b>öznel</b> düşünce yazarak açıkla.', [[2, 'Bir ülke seçimi', ['misir', 'ispanya', 'norvec'], 1], [2, 'Öznel ifade', ['bence', 'cok guzel', 'isterdim', 'severim', 'harika', 'bana gore'], 1], R_GEREKCE], 'Norveç’i gezmek isterdim. Norveç’te fiyortlar vardır; bence bu manzaralar dünyanın en güzel manzaralarıdır çünkü doğayı çok severim.')
  ],
  yazma: { baslik: 'Gezi yazısı: Gezdiğim bir yer', baslikIste: true, gorev: '<p>Gezdiğin bir yeri (şehir, köy, müze, park) anlatan kısa bir <b>gezi yazısı</b> yaz. İlk satıra başlık koy. Gördüklerini anlatırken bir yerde <b>iki nokta</b> ile örnek sırala ve en az bir <b>sınıflandırma ifadesi</b> kullan.</p>',
    plan: { okur: [['Okul dergisi okurları', 'Merak uyandırmalı']], fikir: ['Yer ve zaman', 'Yolculuk', 'Gördüğüm yapılar', 'Doğal güzellikler', 'Yemekler', 'Duygularım'], en: 3 },
    taslak: { min: 60, cumle: 5, kelAd: 'Sınıflandırma ifadeleri', kelimeler: ['bakımından', 'göre', 'türü', 'çeşit', 'hariç', 'dâhil'], kelEn: 1, baslatici: ['Geçen yaz', 'Gördüğüm yerler şunlardı:', 'Yemek bakımından', 'En çok', 'Bu gezi bana'], kontrol: [['İki nokta ile örnek sıraladın', ':\\s*\\S+[^.\\n]*,', 1]] },
    ozk: ['Yeri ve zamanı belirttim.', 'Gördüklerimi ayrıntılı anlattım.', 'İki noktayı doğru kullandım.', 'Duygularımı da yazdım.'], dilAd: 'Dil: iki nokta ve sınıflandırma',
    model: '<b>Kapadokya’da Bir Gün</b><br>Geçen yaz ailemle Kapadokya’ya gittik. Orada üç şey gördük: peri bacaları, yer altı şehirleri ve balonlar. Doğal güzellikler bakımından burası Türkiye’nin en ilginç yerlerinden biri. Sabah erkenden gökyüzü rengârenk balonlarla doldu. Bu gezi bana doğanın ne kadar şaşırtıcı olduğunu gösterdi.' }
};
/* t3m2 için iki metin karşılaştırma sorusu */
function dIKIwrap() { return dMC('dgy', 'İki gezi notunu karşılaştırınca hangisi söylenebilir?', ['İki not da gezilen yerin doğasından söz eder.', 'İki not da aynı ülkeyi anlatır.', 'A notunda sayısal veri yoktur.', 'B notu bir masaldır.'], ['A: çöl ve Nil, B: fiyortlar → ikisi de doğa.', 'Biri Mısır, biri Norveç.', '“6.650 km” sayısal veridir.', 'Gerçek gözlemler anlatılıyor.'], 'İki metni karşılaştırırken ortak noktaları ve farkları tek tek işaretle.', bIKI('Mısır notu', 'Çölün ortasında Nil Nehri yeşil bir şerit gibi uzanıyor. Nehir yaklaşık 6.650 km uzunluğunda. Kenarındaki tarlalar çölün içinde bir vahaya benziyor.', 'Norveç notu', 'Gemiden baktığımızda iki yanımızda dik kayalıklar yükseliyordu. Fiyortun suyu ayna gibi durgundu. Tepelerden şelaleler dökülüyordu.')); }

DERS.t3m3 = { ik: '🛶', kart: ['sinirsart', 'metin'],
  giris: 'Bu izleme metninde dünyanın farklı yerlerinde çocukların okula nasıl ulaştığını göreceğiz. Metnin bölümlerini ve şart–sınırlandırma ifadelerini öğreneceğiz.',
  strateji: [
    dSK('🏗️', 'Strateji: Metnin bölümlerini ayır', 'Giriş – gelişme – sonuç', `<div class="kural">İzlerken bölüm geçişlerine dikkat et: “Peki dünyada durum nasıl?” gibi bir soru yeni bölüme geçildiğini, “Kısacası” gibi bir ifade sonuca gelindiğini gösterir.</div>
      <div class="ornek"><b>Mürek’in notları</b>Giriş: Okula gitmek herkes için kolay değil. · Gelişme: Tekne okulu, teleferik, uzun yürüyüşler. · Sonuç: Eğitim her çocuğun hakkı.</div>`, ['dusun', 'Bölümleri bulursan ana fikre ulaşman kolaylaşır.']),
    dHR('metin', 'zincir', '', 'İçeriğin bölümlerini sırayla yerleştir.', ['Giriş=Okula gitmek her çocuk için kolay değildir.', 'Gelişme 1=Bangladeş’te tekne okullar vardır.', 'Gelişme 2=Bazı çocuklar okula saatlerce yürür.', 'Sonuç=Eğitim her koşulda her çocuğa ulaşmalıdır.'], ['Okul tatili çok uzundur.']),
    dMC('anafikir', 'İçeriğin ana fikri hangisidir?', ['Eğitim her koşulda her çocuğa ulaşmalıdır.', 'Tekneler çok hızlıdır.', 'Yürümek sağlıklıdır.', 'Bütün okullar aynıdır.'])
  ],
  alistirma: [
    dMC('gorsel', 'Afişteki çağrının amacı nedir?', ['Okula ulaşmakta zorlanan çocuklara destek olmak', 'Tekne yarışı düzenlemek', 'Kitap satışı yapmak', 'Yeni bir spor kulübü kurmak'], null, 'Afişlerde başlık, slogan ve alt yazı birlikte okunur.', bAF('linear-gradient(135deg,#0d4f4b,#11857f 60%,#e0b400)', '🛶', 'Okulumuz kardeş okul arıyor', 'Her çocuk okula ulaşabilsin!', 'Kırtasiye kampanyası · 1-15 Aralık')),
    dSN('sinirsart', 'Altı çizili ifade ne bildiriyor?', ['Sınırlandırma', 'Şart'], [['Köye <i class="alt">sadece</i> teleferikle ulaşılıyor.', 0], ['Nehir taş<i class="alt">arsa</i> tekne okul köyleri dolaşır.', 1], ['<i class="alt">Eğer</i> yol yapılırsa çocuklar daha kolay gelir.', 1], ['Okulda <i class="alt">tek</i> bir öğretmen var.', 0]]),
    dBS('sinirsart', 'Uygun ifadeyi seç.', '[[Eğer|Sadece|Hatta]] erken yola çıkmazsak derse yetişemeyiz. Okula [[yalnızca|eğer|şayet]] tekneyle gidebiliyoruz. Yağmur yağarsa, [[aksi takdirde|ancak|bile]] değil, tekne okul gelir.', 'Not: Son cümle düşünme sorusudur; “aksi takdirde” şart bildirir ama burada anlam bozulur, bu yüzden dikkatli oku. (Doğru seçim: aksi takdirde – bu soruda yalnızca şart ifadesi istenmiştir.)'),
    dKN('cikarim', bCUM('Tekne okul', ['Bangladeş’te yağmur mevsiminde köylerin çevresi su ile dolar.', 'Yollar kullanılamaz hâle gelir.', 'Bu yüzden bir tekne, sınıf olarak tasarlanmıştır.', 'Tekne köy köy dolaşarak çocukları alır ve ders yapılır.']), 'Tekne okullara neden ihtiyaç duyulmuştur? Cevabı seç, sonra kanıt cümlesine dokun.', ['Yolların su altında kalması', 'Çocukların tekneyi sevmesi', 'Okul binalarının çok pahalı olması', 'Öğretmenlerin balıkçı olması'], 1, '“Yollar kullanılamaz hâle gelir” → bu yüzden tekne okul.'),
    dDY('metin', 'İfadeleri değerlendir.', [['“Kısacası” ifadesi genellikle sonuç bölümünde yer alır.', true], ['Giriş bölümünde konu tanıtılır.', true], ['Gelişme bölümünde hiç örnek verilmez.', false, 'Gelişmede bilgiler ve örnekler ayrıntılandırılır.'], ['Bilgilendirici metinlerde bölümler giriş-düğüm-çözüm diye adlandırılır.', false, 'Bu adlandırma hikâyeler içindir.']]),
    dAC('anafikir', 'Senin okula gidiş yolun nasıl? İki cümleyle anlat ve bir <b>şart</b> cümlesi kur.', [[2, 'Okul yolunu anlatma', ['okul', 'yol', 'yuru', 'servis', 'otobus', 'gid'], 1], [2, 'Şart ifadesi', ['eger', 'sayet', '~[a-zçğıöşü]+(sa|se|ırsa|irse|ursa|ürse|arsa|erse)\\b'], 1], R_GEREKCE], 'Ben okula servisle gidiyorum; yolculuk on dakika sürüyor. Eğer servisi kaçırırsam yürümek zorunda kalırım çünkü okul evime biraz uzak.')
  ],
  yazma: { baslik: 'Yaratıcı yazı: Hayalimdeki okul', baslikIste: true, gorev: '<p>Dünyanın herhangi bir yerinde olabilecek <b>hayalindeki okulu</b> anlatan yaratıcı bir yazı yaz. İlk satıra başlık koy. Okulun nerede olduğunu, nasıl gidildiğini ve neden özel olduğunu anlat. En az bir <b>şart</b> ve bir <b>sınırlandırma</b> ifadesi kullan.</p>',
    plan: { okur: [['Arkadaşlarım', 'Eğlenceli ve hayal gücü dolu']], fikir: ['Okulun yeri (ağaç, deniz, uzay…)', 'Okula ulaşım', 'Sınıfların görünüşü', 'Dersler', 'Öğretmenler', 'Neden özel?'], en: 3 },
    taslak: { min: 60, cumle: 5, kelAd: 'Şart ve sınırlandırma ifadeleri', kelimeler: ['eğer', 'şayet', 'sadece', 'yalnızca', 'ancak', 'tek'], kelEn: 2, baslatici: ['Hayalimdeki okul', 'Okula sadece', 'Eğer', 'Sınıflarımızda', 'Bu okul özel çünkü'] },
    ozk: ['Hayal gücümü kullandım.', 'Okulun yerini ve ulaşımını anlattım.', 'Şart ve sınırlandırma ifadeleri kullandım.', 'Başlık koydum.'], dilAd: 'Dil: şart ve sınırlandırma',
    model: '<b>Bulutların Üstündeki Okul</b><br>Hayalimdeki okul bulutların üstünde. Okula sadece dev bir balonla gidilebiliyor. Eğer rüzgâr güçlü eserse balonlar biraz geç kalıyor ama kimse kızmıyor. Sınıflarımızın camlarından bütün dünya görünüyor. Bu okul özel çünkü coğrafya dersini haritadan değil, gerçek manzaradan öğreniyoruz.' }
};
/* t3m3 boşluk sorusunu sadeleştir */
DERS.t3m3.alistirma[2] = dBS('sinirsart', 'Uygun ifadeyi seç.', '[[Eğer|Sadece|Hatta]] erken yola çıkmazsak derse yetişemeyiz. Okula [[yalnızca|eğer|şayet]] tekneyle gidebiliyoruz. Erken çıkmalıyız; [[aksi takdirde|sadece|bile]] tekneyi kaçırırız.', '“Eğer, aksi takdirde” şart; “yalnızca” sınırlandırma bildirir.');

DERS.t3m4 = { ik: '🌕', kart: ['yapimek', 'yansima', 'metin'],
  giris: 'Bu bir masal: Eskimo gençleri dolunayı köylerine götürmek istiyor! Masalın bölümlerini, yapım eklerinin anlamlarını ve yansıma kelimeleri keşfedeceğiz.',
  strateji: [
    dSK('🔮', 'Strateji: Tahmin et ve kontrol et', 'Okurken tahmin, sonra doğrulama', `<div class="kural">Masalın her bölümünden sonra dur ve sor: “Şimdi ne olacak?” Okumaya devam edince tahminini kontrol et.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Gençler Ay’ı yakalamak için bir merdiven yapıyor. Tahminim: Merdiven Ay’a ulaşamayacak, çünkü Ay çok uzakta. Bakalım haklı mıyım?”</div>`, ['dusun', 'Tahmin et, oku, kontrol et!']),
    dTH('tahmin', bAF('linear-gradient(135deg,#0b1d3a,#1565c0 60%,#e0e0e0)', '🌕', 'Bir Eskimo masalı', 'Ay Avcısı Eskimolar', 'Gençler dolunayı köylerine götürmek istiyor'), 'Afişe göre gençlerin planı sence nasıl sonuçlanacak?', ['Ay’ı yakalayamayacaklar ama bir şey öğrenecekler.', 'Ay’ı yakalayıp köye getirecekler.', 'Ay onlarla konuşup köye gelecek.', 'Gençler planı hiç denemeyecek.'], 'Masallarda olağanüstü olaylar olabilir; ama çoğu masal bir ders vererek biter.'),
    dHR('metin', 'zincir', '', 'Masalın bölümlerini olaylarla eşleştir.', ['Serim=Kutupta bir köy ve dolunayı seven gençler tanıtılır.', 'Düğüm=Gençler Ay’ı yakalamak için tehlikeli bir yolculuğa çıkar.', 'Çözüm=Ay’ın herkese ait olduğunu anlarlar.'], ['Gençler Ay’da yaşamaya başlar.'])
  ],
  alistirma: [
    dES('yapimek', 'Masaldaki kelimeleri ekin kattığı anlamla eşleştir.', [['avcı', 'Bir işi yapan kişi'], ['karlı', 'Bir şeye sahip olan'], ['korkusuz', 'Bir şeyin yokluğu'], ['buzluk', 'Bir şeyin konduğu yer/araç']]),
    dIS('yansima', 'Masal sahnesindeki <b>yansıma</b> kelimelere dokun.', 'Gece {uğuldayan} rüzgârda gençler yola çıktı. Kızak köpekleri {havladı}, buzlar ayaklarının altında {çıtırdadı}. Dolunay ise sessizce parlıyordu.', 'uğuldamak, havlamak, çıtırdamak seslerden türemiştir.'),
    dMC('bakis', 'Masalı Ay’ın ağzından anlatsaydık hangi cümle uygun olurdu?', ['Gençler bana yaklaşmaya çalıştı ama ben çok uzaktaydım.', 'Gençler Ay’a yaklaşmaya çalıştı.', 'Sen Ay’ı yakalamaya çalıştın.', 'Onlar köye geri döndüler.'], ['Birinci kişi (ben) Ay’ın bakışıyla.', 'Üçüncü kişi anlatım.', 'İkinci kişi anlatım.', 'Üçüncü kişi.']),
    dSN('tur', 'Bu özellikler masala mı, haber metnine mi ait?', ['Masal', 'Haber'], [['Olağanüstü olaylar anlatılır.', 0], ['5N1K sorularına cevap verir.', 1], ['“Bir varmış bir yokmuş” diye başlayabilir.', 0], ['Gerçek ve güncel bir olayı bildirir.', 1], ['Ders veren bir sonla biter.', 0]]),
    dMC('gorsel', 'Haber grafiğine göre hangisi söylenebilir?', ['Kutuplardaki deniz buzu 20 yılda azalmıştır.', 'Buz miktarı her yıl artmaktadır.', 'Kutup ayıları çoğalmıştır.', '2004 ile 2024’te buz miktarı aynıdır.'], ['Sütunlar giderek kısalıyor.', 'Tersini gösteriyor.', 'Grafikte ayı sayısı yok.', 'Farklı.'], 'Haber metinleri grafikleri bilgiyi kanıtlamak için kullanır.', bGR('Kutup deniz buzu (milyon km², örnek veri)', [['2004', 6], ['2014', 5], ['2024', 4]], '', '“Kutup Ayılarının Yaşam Alanları Daralıyor” haberinden örnek grafik')),
    dAC('anafikir', 'Masaldaki gençler Ay’ı yakalayamadı. Sence bu masal bize hangi dersi veriyor? Gerekçesiyle yaz.', [[2, 'Bir ders/ileti belirtme', ['paylas', 'herkes', 'dogal', 'imkansiz', 'sabir', 'ders', 'ogret'], 1], R_GEREKCE, [1, 'Masaldan örnek', ['ay', 'genc', 'eskimo'], 1]], 'Bu masal bize doğanın güzelliklerinin herkese ait olduğunu öğretiyor. Çünkü gençler Ay’ı sadece kendi köylerine götürmek istedi ama Ay herkesin gökyüzünde parlıyor.')
  ],
  yazma: { baslik: 'Masal yazıyorum: Gökyüzünden bir hediye', baslikIste: true, gorev: '<p>Gökyüzüyle (yıldız, bulut, gökkuşağı…) ilgili kısa bir <b>masal</b> yaz. Serim, düğüm ve çözüm bölümleri olsun. En az iki <b>yansıma kelime</b> kullan.</p>',
    plan: { okur: [['Küçük kardeşim', 'Sade ve eğlenceli']], fikir: ['Kahramanım', 'Olağanüstü bir olay', 'Karşılaşılan sorun', 'Yardımcı bir varlık', 'Masalın sonu', 'Masalın dersi'], en: 4, not: 'Masala “Evvel zaman içinde…” diye başlayabilirsin.' },
    taslak: { min: 70, cumle: 6, kelAd: 'Yansıma kelimeler', kelimeler: ['şırıl', 'uğul', 'çıtır', 'hışır', 'fısıl', 'vızıl', 'gürül', 'pıt'], kelEn: 2, baslatici: ['Evvel zaman içinde,', 'Bir gece', 'Ama birden', 'Sonunda', 'O günden sonra'] },
    ozk: ['Masalımın serim, düğüm ve çözümü var.', 'Olağanüstü bir olay anlattım.', 'Yansıma kelimeler kullandım.', 'Masalımın bir dersi var.'], dilAd: 'Dil: yansıma kelimeler',
    model: '<b>Yıldız Toplayan Kız</b><br>Evvel zaman içinde, bir dağ köyünde Elif adında meraklı bir kız yaşarmış. Bir gece pencereden bakarken bir yıldız fısıl fısıl konuşmaya başlamış: “Kardeşlerim kayboldu!” Elif hemen yola çıkmış. Rüzgâr uğulduyormuş ama o korkmamış. Dere şırıl şırıl akarken her taşın altında bir yıldız bulmuş. Sonunda bütün yıldızları gökyüzüne geri göndermiş. O günden sonra köyün geceleri hep ışıl ışıl olmuş.' }
};
/* =====================================================================
   v5 DERS İÇERİĞİ – 4. TEMA: İLETİŞİM VE SOSYAL İLİŞKİLER
   Program: DYS.DO.6.4 çekim ekleri · DYS.DO.6.6 yardımcı ünsüzler, ünlü/ünsüz düşmesi, ulama
   DYS.DO.6.10 eleştiri işlevli yapılar · Ek 4 kısaltmalar · T.Y.6.18 eğik çizgi
   T.O.6.21 özetleme · T.O.6.10 karşılaştırma · T.O.6.23 eleştiri · T.Y.6.7/6.10/6.13 karşılaştırma, özet, eleştiri yazma
   ===================================================================== */
Object.assign(KONULAR, {
  cekimek: { a: 'Çekim ekleri', g: 'Yapı bilgisi', kz: 'DYS.DO.6.4 Çekim eklerinin işlevlerini ayırt eder.', on: 'Çekim ekleri kelimenin anlamını değiştirmez: çoğul (-lar), iyelik (-ım, -ın), hâl (-ı, -a, -da, -dan) ve kişi ekleri.' },
  ulama: { a: 'Ulama ve ünsüz düşmesi', g: 'Ses bilgisi', kz: 'DYS.DO.6.6 Ulama ve ünsüz düşmesini fark eder.', on: 'Ünsüzle biten kelimeden sonra ünlüyle başlayan kelime gelirse okurken bağlarız (ulama). küçük → küçült gibi kelimelerde ünsüz düşer.' },
  elestiri: { a: 'Eleştiri ifadeleri', g: 'Anlatım', kz: 'DYS.DO.6.10 Eleştiri işlevli dil yapılarını kullanır.', on: '“bence, bana göre, bakımından, her ne kadar … ise de, yeterli, tutarlı” gibi ifadelerle görüşünü gerekçesiyle belirt.' },
  unsuzdusme: { a: 'Ünsüz düşmesi', g: 'Ses bilgisi', kz: 'DYS.DO.6.6 Ünsüz düşmesini fark eder.', on: '-k ile biten bazı kelimelere -cık, -lık gibi ekler gelince k düşer: küçük → küçücük, ufak → ufacık.' }
});

KONU_DERS.cekimek = { a: 'Çekim ekleri', ik: '🧷', kartlar: [
  dKart('Anlamı değil, görevi değiştirir', ['mutlu', 'Çekim ekleri kelimeyi cümleye takan çengeller gibidir.'],
    `<table class="tbl5"><tr><th>Çekim eki</th><th>Görevi</th><th>Örnek</th></tr>
      <tr><td>-lar/-ler</td><td>Çoğul</td><td>komşu<i class="m">lar</i></td></tr>
      <tr><td>-ım, -ın, -ı, -ımız…</td><td>İyelik (kimin?)</td><td>mahalle<i class="m">miz</i></td></tr>
      <tr><td>-ı, -a, -da, -dan</td><td>Hâl (belirtme, yönelme, bulunma, ayrılma)</td><td>parka, parkta, parktan</td></tr>
      <tr><td>-ım, -sın, -ız…</td><td>Kişi</td><td>taşındı<i class="m">k</i></td></tr></table>
     <div class="dikkat">Çekim ekleri kelimeden yeni bir kelime türetmez: “komşular” yine “komşu”dur.</div>`,
    dSN('cekimek', 'Altı çizili çekim ekinin görevini seç.', ['Çoğul', 'İyelik', 'Hâl', 'Kişi'], [['yeni komşu<i class="alt">lar</i>', 0], ['mahalle<i class="alt">miz</i>', 1], ['park<i class="alt">ta</i> buluştuk', 2], ['taşındı<i class="alt">k</i>', 3], ['ev<i class="alt">den</i> çıktı', 2]])),
  dKart('Hâl ekleri: -ı, -a, -da, -dan', ['dusun', 'Hâl ekleri “nereye, nerede, nereden, neyi?” sorularının cevabıdır.'],
    `<div class="ornek"><b>Örnek</b>Komşu<i class="m">yu</i> (neyi/kimi?) · okul<i class="m">a</i> (nereye?) · bahçe<i class="m">de</i> (nerede?) · market<i class="m">ten</i> (nereden?)</div>
     <div class="kural">Sert ünsüzden sonra -da, -dan → -ta, -tan olur: park<i class="k">ta</i>, sokak<i class="k">tan</i>.</div>`,
    dBS('cekimek', 'Doğru hâl ekini seç.', 'Yeni mahalle[[ye|de|den]] taşındık. Komşumuz bizi bahçe[[de|ye|den]] karşıladı. Ertesi gün market[[ten|den|e]] ekmek aldım.', 'yönelme (nereye?) -ye, bulunma (nerede?) -de, ayrılma (nereden?) -ten (sert ünsüz).'))
] };
KONU_DERS.ulama = { a: 'Ulama', ik: '🔗', kartlar: [
  dKart('Kelimeleri bağlayarak okumak', ['mutlu', 'Akıcı okumanın sırrı: kelimeleri birbirine ulamak!'],
    `<div class="kural">Ünsüzle biten bir kelimeden sonra ünlüyle başlayan bir kelime gelirse, okurken bu iki kelime birbirine bağlanır. Buna <b>ulama</b> denir. Yazıda gösterilmez, yalnızca okunuşta olur.</div>
     <div class="ornek"><b>Örnek</b>Yeni ev‿e taşındık → “yeni ev<i class="m">e</i>” diye bağlanır · Bir‿ağaç‿altında → “bi-ra-ğa-ça-lâ-tın-da”</div>
     <div class="ipucu5">Şiir okurken ulama yapmak ritmi güzelleştirir.</div>`,
    dIS('ulama', 'Okurken <b>ulama yapılan</b> kelimelerin ilkine dokun.', 'Mahallemizin {kenarında} eski bir çınar var. {Akşam} olunca çocuklar orada toplanır.', 'kenarında‿eski, Akşam‿olunca: ünsüzle biten kelimeden sonra ünlüyle başlayan kelime var.'))
] };
KONU_DERS.elestiri = { a: 'Eleştiri ifadeleri', ik: '🧐', kartlar: [
  dKart('Görüşünü gerekçesiyle söyle', ['dusun', 'Eleştirmek kötülemek değildir: iyi ve eksik yanları gerekçesiyle değerlendirmektir.'],
    `<div class="kural">Eleştiri yaparken kullanılan ifadeler: <i class="m">bence, bana göre, … bakımından, … açısından, her ne kadar … ise de, yeterli, tutarlı, eksik, başarılı</i></div>
     <div class="ornek"><b>Örnek</b><i class="m">Bana göre</i> metin, iletişimin önemini anlatma <i class="m">bakımından</i> çok başarılı. <i class="m">Her ne kadar</i> bölümler kısa <i class="m">ise de</i> örnekler <i class="m">yeterli</i>.</div>
     <div class="dikkat">İyi bir eleştiride hem olumlu hem olumsuz yönler ve gerekçeler yer alır.</div>`,
    dSN('elestiri', 'Bu cümleler eleştiri mi, yalnızca bilgi mi?', ['Eleştiri (değerlendirme)', 'Bilgi'], [['Bence metnin başlığı çok dikkat çekici.', 0], ['Metin dört bölümden oluşuyor.', 1], ['Örnekler yeterli olsa da sonuç bölümü kısa kalmış.', 0], ['Yazar ekran süresinden söz ediyor.', 1]]))
] };
KONU_DERS.unlem = { a: 'Nokta, soru, ünlem ve tırnak işareti', ik: '❗', kartlar: [
  dKart('Cümle sonu işaretleri', ['mutlu', 'Cümlenin sonu, onun duygusunu söyler.'],
    `<table class="tbl5"><tr><th>İşaret</th><th>Nerede?</th><th>Örnek</th></tr><tr><td>.</td><td>Tamamlanmış cümle</td><td>Selam verdim.</td></tr><tr><td>?</td><td>Soru</td><td>Nasılsın?</td></tr><tr><td>!</td><td>Sevinç, korku, şaşırma, seslenme, emir</td><td>Ekrana bakma, bana bak!</td></tr><tr><td>“ ”</td><td>Başkasının sözü aynen aktarılırken</td><td>Annem “Gülümse!” dedi.</td></tr></table>`,
    dBS('unlem', 'Doğru işareti seç.', 'Ne kadar güzel bir gün[[!|?|.]] Akşam bize gelir misin[[?|!|.]] Telefonu bıraktım ve arkadaşıma baktım[[.|?|!]]'))
] };
KONU_DERS.unsuzdusme = { a: 'Ünsüz düşmesi', ik: '🍂', kartlar: [
  dKart('Küçücük kelimelerin sırrı', ['sasir', '“küçükcük” değil, “küçücük”! Bir ünsüz kaybolmuş.'],
    `<div class="kural">“-k” ile biten bazı kelimelere “-cık, -cik, -msı, -l” gibi ekler gelince <b>k</b> düşer.</div>
     <div class="ornek"><b>Örnek</b>küçü<i class="k">k</i> → küçücük · ufa<i class="k">k</i> → ufacık · yükse<i class="k">k</i> → yükselmek · alça<i class="k">k</i> → alçalmak</div>
     <div class="dikkat">Bu bir yazım kuralıdır: “küçükcük, ufakcık” yanlıştır.</div>`,
    dIS('unsuzdusme', '<b>Ünsüz düşmesi</b> olan kelimelere dokun.', 'İki inatçı kedi {küçücük} bir bahçede kavga ediyordu. Biri {ufacık} bir sesle miyavladı. Sonra ses {alçaldı} ve barıştılar.', 'küçük → küçücük, ufak → ufacık, alçak → alçalmak.'))
] };
KONU_DERS.kisaltma = { a: 'Kısaltmalar ve ekleri', ik: '🔤', kartlar: [
  dKart('Kısaltma nasıl okunur, ek nasıl gelir?', ['dusun', 'Kısaltmaya gelen ek, kısaltmanın okunuşuna uyar!'],
    `<div class="kural">Kurum ve kuruluş adlarının kısaltmaları büyük harfle yazılır: <i class="m">TDK, TBMM, MEB, TRT, PTT</i></div>
     <div class="kural">Kısaltmaya gelen ekler kesme işaretiyle ayrılır ve <b>son harfin okunuşuna</b> uyar.</div>
     <div class="ornek"><b>Örnek</b>TDK<i class="k">’</i>ye (ka → -ye) · MEB<i class="k">’</i>e (meb → -e) · PTT<i class="k">’</i>ye (te → -ye) · TBMM<i class="k">’</i>de (me → -de)</div>
     <div class="dikkat">Ölçü kısaltmaları da okunuşa göre ek alır: 5 km’ye (kilometreye), 10 kg’dan.</div>`,
    dBS('kisaltma', 'Kısaltmaya uygun eki seç.', 'Mektubu [[PTT’ye|PTT’ya|PTT’e]] götürdük. [[TDK’nin|TDK’nın|TDK’ın]] sözlüğüne baktık. Okulumuz [[MEB’e|MEB’ye|MEB’a]] bağlıdır.', 'PTT “pe-te-te” diye okunur → -ye; TDK “te-de-ka” → -nin değil, son ses “ka” → -nın? Dikkat: TDK’nin değil TDK’nın mı? Okunuş “ka” kalın → TDK’nın. (Doğru: TDK’nın)'))
] };
KONU_DERS.egik = { a: 'Eğik çizgi', ik: '⁄', kartlar: [
  dKart('Eğik çizginin görevleri', ['mutlu', 'Eğik çizgi sınırları gösterir: dizeler, adresler, tarihler…'],
    `<div class="kural">1. Şiirler yan yana yazılırken dizeleri ayırır: Zeynir der ki <i class="k">/</i> Peytin der ki</div>
     <div class="kural">2. Adreslerde numaraları ayırır: Gül Sokağı No: 12<i class="k">/</i>4 Çekmeköy<i class="k">/</i>İstanbul</div>
     <div class="kural">3. Tarihlerde gün, ay ve yılı ayırır: 26<i class="k">/</i>11<i class="k">/</i>2026</div>
     <div class="kural">4. Genel ağ adreslerinde kullanılır: https:<i class="k">//</i>tdk.gov.tr</div>`,
    dSN('egik', 'Eğik çizgi hangi görevde?', ['Dize ayırma', 'Adres', 'Tarih', 'Genel ağ adresi'], [['Gün doğar / kuşlar uyanır', 0], ['Lale Sok. No: 7/2', 1], ['29/10/1923', 2], ['www.meb.gov.tr/tr', 3]]))
] };

/* ============================== METİNLER ============================== */
var RENK4 = 'linear-gradient(135deg,#3a1d6b,#7a3fd1 60%,#ff8a65)';
DERS.t4m1 = { ik: '🏘️', kart: ['cekimek', 'ulama'],
  giris: 'Bu hikâyede yeni bir mahalleye taşınan bir ailenin alışma sürecine tanık olacağız. Çekim eklerini, ulamayı ve özetlemeyi öğreneceğiz.',
  strateji: [
    dSK('📝', 'Strateji: Özetleme', 'Önemliyi seç, gerisini at', `<div class="kural">Özet yaparken: 1. Önemli olayları seç. 2. Ayrıntıları çıkar. 3. Olayları sırasıyla <b>kendi cümlelerinle</b> yaz.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Annenin kutuları taşıması önemli mi? Hayır, bu bir ayrıntı. Ama ailenin komşularla tanışması önemli; çünkü sorunu çözen olay bu!”</div>`, ['dusun', 'Özet, metnin küçük bir haritasıdır.']),
    dSN('ozet', 'Bu olaylar özete girmeli mi?', ['Önemli olay (özete girer)', 'Ayrıntı (özete girmez)'], [['Aile yeni bir mahalleye taşınır.', 0], ['Kamyonun rengi mavidir.', 1], ['Çocuk kimseyi tanımadığı için yalnız hisseder.', 0], ['Komşular aileye hoş geldin ziyaretine gelir.', 0], ['Annenin kahvesi soğumuştur.', 1], ['Çocuk mahalle çocuklarıyla oynamaya başlar.', 0]]),
    dSR('ozet', 'Önemli olayları sıraya koyarak özeti oluştur.', ['Aile yeni mahalleye taşınır.', 'Çocuk yalnız hisseder.', 'Komşularla tanışırlar.', 'Çocuk yeni arkadaşlar edinir ve mahalleye alışır.'])
  ],
  alistirma: [
    dMC('anafikir', 'Mahalle grubundaki mesajlara göre en uygun ana fikir hangisidir?', ['İletişim ve iyi komşuluk yeni bir yere alışmayı kolaylaştırır.', 'Taşınmak çok yorucudur.', 'Bahçeli evler daha güzeldir.', 'Komşular hiç tanışmamalıdır.'], null, 'Mesajlarda komşuların yardımlaşması ve tanışması öne çıkıyor.', bMSJ('Lale Sokağı Komşuları', '🏘️', [['Ayşe Teyze', '4 numaraya yeni komşular geldi, hoş geldiniz 🌷'], ['Yeni Komşu', 'Teşekkür ederiz! Market nerede acaba?'], ['Ali Bey', 'Köşede. Akşam çay içmeye bekleriz 😊'], ['Sen', 'Ben de çocuklarla parkta tanıştım ⚽', true]])),
    dSN('cekimek', 'Altı çizili çekim ekinin görevini seç.', ['Çoğul', 'İyelik', 'Hâl', 'Kişi'], [['komşu<i class="alt">lar</i>ımız', 0], ['sokağ<i class="alt">ımız</i>', 1], ['park<i class="alt">ta</i>', 2], ['tanıştı<i class="alt">k</i>', 3], ['market<i class="alt">e</i>', 2]]),
    dIS('cekimek', 'Yalnızca <b>çekim eki</b> almış kelimelere dokun (yapım eki almış olanlara dokunma).', 'Yeni {komşularımız} bize {çorba} getirdi. Mahallenin {çocukları} çok arkadaş canlısıydı.', 'Dikkat: “çorba” ek almamış! Doğru cevaplar: komşularımız ve çocukları. “Mahallenin” de çekim eki aldı ama soruyu dikkatle oku.'),
    dMC('bakis', 'Hikâyeyi annenin ağzından günlük olarak yazsaydık hangi anlatım olurdu?', ['Birinci kişi (ben) anlatımı', 'Üçüncü kişi (o) anlatımı', 'İkinci kişi (sen) anlatımı', 'Anlatıcısız'], ['Günlük yazan kendi yaşadıklarını anlatır.', 'Dışarıdan anlatım olurdu.', '“Sen” diye yazılmaz.', 'Her metnin anlatıcısı vardır.']),
    dES('deyim', 'Durumları uygun kalıp sözle eşleştir.', [['Yeni taşınan komşuya', 'Hayırlı olsun, güle güle oturun.'], ['Kapıyı açan komşuya ilk kez', 'Merhaba, tanıştığımıza memnun oldum.'], ['İkram yapan komşuya', 'Elinize sağlık.']]),
    dAC('karakter', 'Yeni bir mahalleye taşınan ve yalnız hisseden bir arkadaşına iki öneri yaz.', [[2, 'İki öneri', ['tanis', 'oyna', 'selam', 'parka', 'komsu', 'kulup', 'arkadas', 'davet'], 2], R_GEREKCE, [1, 'Hitap ya da cesaretlendirme', ['merak etme', 'endise', 'yalniz degil', 'yapabilirsin', 'bence'], 1]], 'Önce komşu çocuklarla tanışıp onları oyuna davet edebilirsin. Ayrıca parka gidebilirsin çünkü orada yeni arkadaşlar bulmak kolaydır. Merak etme, kısa sürede alışacaksın.')
  ],
  yazma: { baslik: 'Kılavuz: Okulumuza yeni gelen arkadaşa', baslikIste: true, gorev: '<p>Okulunuza yeni gelen bir öğrenci için kısa bir <b>kılavuz</b> yaz. İlk satıra başlık koy. Giriş, gelişme ve sonuç bölümleri olsun. Okulu tanıtırken <b>hâl eklerini</b> (nerede, nereye, nereden) doğru kullan.</p>',
    plan: { okur: [['Yeni gelen öğrenci', 'Samimi ve yardımsever']], fikir: ['Hoş geldin mesajı', 'Okulun bölümleri (kantin, kütüphane…)', 'Teneffüs kuralları', 'Kimden yardım istenebilir?', 'Arkadaş edinme ipuçları', 'Güzel bir kapanış'], en: 3 },
    taslak: { min: 60, cumle: 5, baslatici: ['Okulumuza hoş geldin!', 'Kütüphanemiz', 'Bir sorun olursa', 'Teneffüslerde', 'Kısacası'], kontrol: [['Hâl ekli yer bildiren kelimeler kullandın (-da/-de, -a/-e, -dan/-den)', '\\b\\w+(da|de|ta|te|dan|den|tan|ten)\\b', 3]] },
    ozk: ['Giriş, gelişme, sonuç bölümlerim var.', 'Okulun önemli yerlerini tanıttım.', 'Hâl eklerini doğru kullandım.', 'Okuruma samimi bir dille seslendim.'], dilAd: 'Dil: hâl ekleri ve hitap',
    model: '<b>Okulumuza Hoş Geldin!</b><br>Okulumuza hoş geldin! Burada kendini yalnız hissetmeyeceksin. Kütüphanemiz ikinci katta; teneffüslerde orada kitap okuyabilirsin. Kantinden su ve simit alabilirsin. Bir sorun olursa rehber öğretmenimize gidebilirsin. Teneffüslerde bahçede top oynayan çocuklara katılırsan hemen arkadaş edinirsin. Kısacası burası senin de okulun!' }
};
/* t4m1 işaret sorusunu netleştir */
DERS.t4m1.alistirma[2] = dIS('cekimek', 'Yalnızca <b>çekim eki</b> almış kelimelere dokun.', 'Yeni {komşularımız} bize çorba getirdi. {Mahallenin} {çocukları} çok neşeliydi.', 'komşu-lar-ımız, mahalle-nin, çocuk-lar-ı yalnızca çekim eki almıştır. “çorba” ek almamıştır.');

DERS.t4m2 = { ik: '📵', kart: ['elestiri', 'unlem'],
  giris: 'Bu metin, ekrana değil birbirimize bakmamız gerektiğini anlatıyor. Ana fikir ve yardımcı fikirleri bulacak, eleştiri yapmayı öğreneceğiz.',
  strateji: [
    dSK('🎯', 'Strateji: Ana fikir ve yardımcı fikirler', 'Çatı ve direkler', `<div class="kural">Ana fikir metnin çatısıdır; yardımcı fikirler bu çatıyı taşıyan direklerdir. Bölüm başlıkları çoğu zaman yardımcı fikirleri gösterir.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Bölümler: Selam ver! Gülümse! Göz teması kur! Hepsi yüz yüze iletişimle ilgili. Demek ki ana fikir: Yüz yüze iletişim ekrandan daha değerlidir.”</div>`, ['dusun', 'Başlıklar sana ipucu fısıldar.']),
    dHR('anafikir', 'kavram', '👀 Ekrana Bakma Bana Bak!', 'Yardımcı fikirleri ana fikrin çevresine yerleştir.', ['1. bölüm=Selam ver!', '2. bölüm=Gülümse!', '3. bölüm=Göz teması kur!', 'Ana fikir=Yüz yüze iletişim daha değerlidir.'], ['Daha çok oyun oyna.']),
    dSR('ozet', '“Gülümse!” bölümündeki olay zincirini sırala.', ['Gülümseriz.', 'Karşımızdaki de gülümser.', 'İkimiz de iyi hissederiz.', 'Bağlarımız güçlenir.'])
  ],
  alistirma: [
    dMC('gorsel', 'Grafiğe göre aşağıdaki yargılardan hangisine <b>ulaşılabilir</b>?', ['Ekran süresi arttıkça yüz yüze sohbet süresi azalmıştır.', 'Öğrenciler hiç sohbet etmemektedir.', 'Ekran süresi her yıl aynı kalmıştır.', 'Sohbet süresi artmıştır.'], ['2 → 3 → 4 saat ekran; 3 → 2 → 1 saat sohbet.', 'Sohbet 1 saat de olsa var.', 'Artmıştır.', 'Azalmıştır.'], null, bGR('Bir sınıfta günlük süreler (saat, örnek anket)', [['Ekran|2022', 2], ['Ekran|2024', 3], ['Ekran|2026', 4], ['Sohbet|2022', 3], ['Sohbet|2024', 2], ['Sohbet|2026', 1]], '', 'Örnek amaçlı hazırlanmış sınıf anketi')),
    dSN('elestiri', 'Bu yorumlar metni değerlendiriyor mu, yalnızca bilgi mi veriyor?', ['Değerlendirme (eleştiri)', 'Bilgi'], [['Bana göre bölüm başlıkları çok etkileyici.', 0], ['Metin üç bölümden oluşuyor.', 1], ['Örnekler yeterli ise de sonuç kısa kalmış.', 0], ['Yazar göz temasından söz ediyor.', 1]]),
    dBS('unlem', 'Doğru noktalama işaretini seç.', 'Telefonunu bırak ve bana bak[[!|?|.]] Bugün okulda neler yaptın[[?|!|.]] Annem gülümseyerek [[“Seni dinliyorum.”|Seni dinliyorum.|‘Seni dinliyorum’]] dedi.'),
    dSN('karakter', 'Yüz ifadelerini duygularla eşleştir.', ['Olumlu duygu', 'Olumsuz duygu'], [['neşeli', 0], ['kızgın', 1], ['şaşkın ve mutlu', 0], ['üzgün', 1], ['heyecanlı', 0]]),
    dKN('cikarim', bCUM('Göz teması', ['Biriyle konuşurken telefonuna bakarsan karşındaki kendini değersiz hissedebilir.', 'Göz teması kurmak “Seni dinliyorum.” demenin sözsüz yoludur.', 'Göz göze gelen insanlar birbirine daha çok güvenir.', 'Bu yüzden konuşurken ekranı bırakmalıyız.']), 'Göz teması kurmanın karşıdakine verdiği mesaj nedir?', ['Onu dinlediğimiz', 'Onunla yarıştığımız', 'Ondan korktuğumuz', 'Acelemiz olduğu'], 1),
    dAC('elestiri', 'Metni bir cümleyle <b>olumlu</b>, bir cümleyle <b>eksik bulduğun</b> yönüyle değerlendir. Eleştiri ifadesi kullan.', [[2, 'Olumlu değerlendirme', ['basarili', 'guzel', 'etkileyici', 'begendim', 'faydali', 'yeterli'], 1], [2, 'Eksik/geliştirilecek yön', ['eksi', 'kisa', 'yetersiz', 'olsaydi', 'keske', 'daha'], 1], [1, 'Eleştiri ifadesi', ['bence', 'bana gore', 'bakimindan', 'acisindan', 'her ne kadar'], 1]], 'Bana göre metin, yüz yüze iletişimin önemini anlatma bakımından çok başarılı. Her ne kadar örnekler etkileyici ise de bölümlere birer resim eklenseydi daha da güzel olurdu.')
  ],
  yazma: { baslik: 'Eleştiri paragrafı: Ekran süresi', gorev: '<p>“Çocuklar günde ne kadar ekrana bakmalı?” sorusu hakkındaki görüşünü bir <b>paragrafta</b> yaz. Görüşünü gerekçelerle destekle ve en az iki <b>eleştiri ifadesi</b> kullan (bence, bana göre, … bakımından, her ne kadar … ise de).</p>',
    plan: { okurSoru: 'Görüşün ne?', okur: [['Ekran süresi sınırlı olmalı', 'Gerekçelerini hazırla'], ['Ekran faydalı da olabilir', 'Dengeyi anlat']], fikir: ['Ödev ve araştırma için faydası', 'Göz ve uyku sağlığı', 'Yüz yüze iletişimin azalması', 'Oyun ve eğlence', 'Aile ile geçirilen zaman', 'Benim önerim'], en: 3 },
    taslak: { min: 60, cumle: 5, kelAd: 'Eleştiri ifadeleri', kelimeler: ['bence', 'bana göre', 'bakımından', 'açısından', 'her ne kadar', 'yeterli', 'tutarlı'], kelEn: 2, baslatici: ['Bana göre', 'Her ne kadar', 'Sağlık bakımından', 'Bu yüzden', 'Sonuç olarak'] },
    ozk: ['Görüşümü açıkça yazdım.', 'En az iki gerekçe verdim.', 'Eleştiri ifadeleri kullandım.', 'Karşı görüşe de değindim.'], dilAd: 'Dil: eleştiri ifadeleri',
    model: 'Bana göre çocukların ekran süresi günde bir saati geçmemeli. Her ne kadar ekranlar ödev ve araştırma için faydalı ise de uzun süre bakmak göz sağlığı bakımından zararlıdır. Ayrıca ekran başında geçen zaman, ailemizle sohbet etme süremizi azaltıyor. Bu yüzden ekranı akıllıca kullanmalı, kalan zamanda kitap okumalı ve arkadaşlarımızla yüz yüze vakit geçirmeliyiz.' }
};

DERS.t4m3 = { ik: '🐈', kart: ['unsuzdusme', 'sanat'],
  giris: 'İki inatçı kedi Zeynir ve Peytin… Bu şiirde farklı düşünenlerin nasıl uzlaşabileceğini göreceğiz. Karşılaştırma yapmayı ve sözsüz iletişimi öğreneceğiz.',
  strateji: [
    dSK('⚖️', 'Strateji: Karşılaştırma', 'Benzerlik ve fark', `<div class="kural">İki kahramanı karşılaştırırken bir <b>Venn şeması</b> kullan: Sol: yalnız birinin özellikleri · Orta: ortak özellikler · Sağ: yalnız diğerinin özellikleri</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Zeynir de Peytin de inatçı; bu ortak. Ama biri zeytini, diğeri peyniri seviyor!”</div>`, ['dusun', 'Karşılaştırmak, iki şeyi aynı anda daha iyi anlamaktır.']),
    dSN('karakter', 'Özellikleri Venn şemasına yerleştir.', ['Yalnız Zeynir', 'İkisi de', 'Yalnız Peytin'], [['İnatçı', 1], ['Zeytin sever', 0], ['Peynir sever', 2], ['Kedi', 1], ['Sonunda uzlaşır', 1]], null, null, true),
    dCK('anlam', 'Hangileri <b>sözsüz</b> iletişime örnektir?', ['Gülümsemek', 'El sallamak', 'Mektup yazmak', 'Başını sallamak', 'Telefonla konuşmak'], [0, 1, 3])
  ],
  alistirma: [
    dMC('anafikir', 'Şiirin iletisi hangisidir?', ['Farklı düşünenler de birbirini anlayarak uzlaşabilir.', 'Kediler peynir sevmez.', 'İnatçı olmak her zaman iyidir.', 'Arkadaşlar hiç tartışmamalıdır.'], ['Doğru.', 'Şiirin iletisi değildir.', 'Şiir tersini anlatır.', 'Tartışmak doğal; önemli olan uzlaşmak.']),
    dIS('unsuzdusme', '<b>Ünsüz düşmesi</b> olan kelimelere dokun.', 'Zeynir {küçücük} bir zeytin buldu. Peytin {ufacık} bir peynir parçasına baktı. İkisi de inatla bekledi.', 'küçük → küçücük, ufak → ufacık.'),
    dSN('sanat', 'Hangi söz sanatı var?', ['Benzetme', 'Kişileştirme'], [['Zeynir, bir kral gibi oturdu tahtına.', 0], ['Peytin “Benimki daha lezzetli!” diye bağırdı.', 1], ['İnatları taş gibi sertti.', 0], ['Rüzgâr onlara barışmalarını fısıldadı.', 1]]),
    dSN('dgy', 'Hangi düşünceyi geliştirme yolu var?', ['Tanımlama', 'Örnekleme'], [['İletişim, duygu ve düşüncelerin aktarılmasıdır.', 0], ['Örneğin el sallamak sözsüz iletişimdir.', 1], ['Uzlaşma, anlaşmazlıkları konuşarak çözmektir.', 0], ['Mesela gülümsemek de bir mesaj verir.', 1]]),
    dKN('cikarim', bCUM('Gördünüz mü?', ['Ayça bahçede çok güzel bir kuş gördü.', 'Arkadaşlarına “Kuşu gördünüz mü?” diye sordu.', 'Ama kuşun rengini, boyunu, nerede durduğunu söylemedi.', 'Arkadaşları hangi kuşu kastettiğini anlayamadı.']), 'Arkadaşları Ayça’yı neden anlayamadı?', ['Kuşu açıkça tarif etmediği için', 'Kuş uçup gittiği için', 'Arkadaşları onu dinlemediği için', 'Bahçe çok kalabalık olduğu için'], 2),
    dAC('anlam', 'Bir arkadaşınla anlaşamadığın bir durumu düşün. Zeynir ve Peytin gibi nasıl uzlaşabilirsiniz? İki öneri yaz.', [[2, 'İki uzlaşma önerisi', ['dinle', 'konus', 'paylas', 'ozur', 'anlam', 'sira', 'ortak', 'birlikte'], 2], R_GEREKCE, [1, 'Kişisel bağlam', ['arkadas', 'ben', 'biz'], 1]], 'Önce arkadaşımı sonuna kadar dinlerim. Sonra ikimizin de istediğini düşünerek ortak bir çözüm buluruz; çünkü ikimiz de haklı olabiliriz.')
  ],
  yazma: { baslik: 'Karşılaştırma paragrafı: İki iletişim yolu', gorev: '<p><b>Mesajlaşma</b> ile <b>yüz yüze konuşmayı</b> karşılaştıran bir paragraf yaz. En az bir benzerlik ve iki fark anlat. “ikisi de, oysa, buna karşılık, ise” gibi karşılaştırma ifadeleri kullan.</p>',
    plan: { okur: [['Sınıf arkadaşlarım', 'Açık ve düzenli']], fikir: ['İkisi de iletişim aracıdır', 'Mesajda yüz ifadesi görünmez', 'Yüz yüze konuşmada ses tonu vardır', 'Mesaj hızlıdır', 'Yanlış anlaşılma', 'Benim tercihim'], en: 3 },
    taslak: { min: 55, cumle: 4, kelAd: 'Karşılaştırma ifadeleri', kelimeler: ['ikisi de', 'oysa', 'buna karşılık', 'ise', 'daha', 'farklı'], kelEn: 2, baslatici: ['Mesajlaşma ve yüz yüze konuşma', 'İkisi de', 'Oysa', 'Buna karşılık', 'Bence'] },
    ozk: ['En az bir benzerlik yazdım.', 'En az iki fark yazdım.', 'Karşılaştırma ifadeleri kullandım.', 'Kendi tercihimi gerekçesiyle belirttim.'], dilAd: 'Dil: karşılaştırma',
    model: 'Mesajlaşma ve yüz yüze konuşma, ikisi de duygu ve düşüncelerimizi paylaşmamızı sağlar. Mesajlaşma daha hızlıdır; oysa yüz yüze konuşmada karşımızdakinin yüz ifadesini görürüz. Mesajlarda ses tonu olmadığı için yanlış anlaşılmalar olabilir, buna karşılık yüz yüze konuşmada gülümseme her şeyi anlatır. Bence önemli konuları yüz yüze konuşmalıyız.' }
};

DERS.t4m4 = { ik: '🕊️', kart: ['kisaltma', 'egik'],
  giris: 'Bu izleme metni, insanların geçmişten bugüne nasıl haberleştiğini anlatıyor: güvercinler, şifreler, mesajlar… Kısaltmaları, eğik çizgiyi ve özet yazmayı öğreneceğiz.',
  strateji: [
    dSK('🎧', 'Strateji: Dinlerken not al, sonra özetle', 'Kısa notlardan özet', `<div class="kural">İzlerken anahtar kelimeleri not al. Sonra notlarını <b>giriş – gelişme – sonuç</b> düzeninde birleştirerek özet yaz.</div>
      <div class="ornek"><b>Mürek’in notları</b>güvercin → kaybolabilir · duman → uzağa · mektup → yavaş · mesaj → hızlı ama net olmalı!</div>`, ['dusun', 'Not almak, aklının cebinde not defteri taşımaktır.']),
    dSR('ozet', 'Haberleşme yöntemlerini tarihteki sırasına göre diz.', ['Duman ve ateşle haberleşme', 'Güvercinle mektup gönderme', 'Telgraf', 'Telefon', 'Anlık mesajlaşma']),
    dMC('metin', 'İçeriğin gelişme bölümünde ne anlatılır?', ['Tarihteki haberleşme ve kodlama yöntemleri', 'İçeriğin özeti', 'Konunun ilk tanıtımı', 'İzleyiciye teşekkür'])
  ],
  alistirma: [
    dKN('cikarim', bCUM('Yanlış buluşma', ['Ece arkadaşına “Yarın parkta buluşalım.” diye mesaj attı.', 'Mahallede iki park vardı.', 'Ece büyük parkta, arkadaşı küçük parkta bekledi.', 'Mesajda saat de yazılmamıştı.']), 'Arkadaşlar neden buluşamadı?', ['Mesajda yer ve saat açıkça belirtilmediği için', 'Telefonları kapalı olduğu için', 'Yağmur yağdığı için', 'Birbirlerine küs oldukları için'], 1, 'Mesaj açık değildi: Hangi park? Saat kaçta?'),
    dBS('kisaltma', 'Kısaltmaya uygun eki seç.', 'Haberi [[TRT’den|TRT’dan|TRT’ten]] izledik. Mektubu [[PTT’ye|PTT’ya|PTT’e]] verdik. Bu bilgiyi [[TDK’nın|TDK’nin|TDK’ın]] sitesinde bulduk.', 'Kısaltmaya gelen ek, son harfin okunuşuna uyar: TRT (te) → -den; PTT (te) → -ye; TDK (ka) → -nın.'),
    dSN('egik', 'Eğik çizgi hangi görevde?', ['Tarih', 'Adres', 'Genel ağ adresi'], [['Mektup tarihi: 12/03/1925', 0], ['Gül Sok. No: 5/3 Ankara', 1], ['https://www.tdk.gov.tr', 2], ['Buluşma: 26/11/2026', 0]]),
    dMC('gorsel', 'Bu mesajı daha açık hâle getirmek için ne eklenmeli?', ['Buluşma saati ve hangi kütüphane olduğu', 'Daha çok emoji', 'Mesajın daha kısa yazılması', 'Büyük harflerin kaldırılması'], null, 'Açık mesajda: kim, nerede, ne zaman bilgileri bulunur.', bMSJ('Proje Grubu', '📚', [['Deniz', 'Yarın kütüphanede buluşalım 📚'], ['Kaan', 'Hangisinde? Saat kaçta? 🤔']])),
    dCK('sozvar', 'Hangileri beden diliyle verilen mesajlardır?', ['Söz almak için el kaldırmak', 'Onaylamak için başı sallamak', 'Mektup yazmak', 'Sevinci göstermek için gülümsemek', 'E-posta göndermek'], [0, 1, 3]),
    dAC('ozet', 'İçerikte anlatılan haberleşme yöntemlerinden ikisini karşılaştırarak iki cümle yaz.', [[2, 'İki yöntem adı', ['guvercin', 'duman', 'mektup', 'telgraf', 'telefon', 'mesaj', 'ates'], 2], [2, 'Karşılaştırma', ['daha', 'ise', 'oysa', 'buna karsilik', 'gibi'], 1], [1, 'Bir sakınca ya da avantaj', ['kaybol', 'yavas', 'hizli', 'guvenli', 'yanlis'], 1]], 'Güvercinle haberleşmek yavaştı ve güvercin kaybolabilirdi. Oysa bugün mesajlar birkaç saniyede ulaşıyor ama açık yazılmazsa yanlış anlaşılabiliyor.')
  ],
  yazma: { baslik: 'Yazılı özet: Haberleşmenin yolculuğu', gorev: '<p>İzlediğin içeriğin <b>özetini</b> yaz. Önemli bilgileri seç, ayrıntıları çıkar ve <b>kendi cümlelerinle</b>, giriş–gelişme–sonuç düzeninde anlat.</p>',
    plan: { okur: [['Dersi kaçıran arkadaşım', 'Kısa ve anlaşılır']], fikir: ['Konunun tanıtımı', 'Eski yöntemler (duman, güvercin)', 'Mektup ve telgraf', 'Bugünkü mesajlaşma', 'Mesajların açık olması gerektiği', 'Ana fikir'], en: 4, not: 'Özet, metnin yaklaşık üçte biri uzunluğundadır. Kendi görüşünü ekleme!' },
    taslak: { min: 55, cumle: 4, kelAd: 'Sıralama ifadeleri', kelimeler: ['önce', 'sonra', 'ardından', 'günümüzde', 'sonuç olarak', 'eskiden'], kelEn: 2, baslatici: ['İçerikte', 'Eskiden insanlar', 'Daha sonra', 'Günümüzde', 'Sonuç olarak'] },
    ozk: ['Yalnızca önemli bilgileri yazdım.', 'Kendi cümlelerimle anlattım.', 'Olayları sırasıyla verdim.', 'Kendi görüşümü katmadım.'], dilAd: 'Dil: sıralama ve özetleme',
    model: 'İçerikte insanların geçmişten bugüne nasıl haberleştiği anlatılıyor. Eskiden insanlar duman ve ateşle uzaklara haber veriyor, güvercinlerle mektup gönderiyordu. Daha sonra telgraf ve telefon icat edildi. Günümüzde mesajlar saniyeler içinde ulaşıyor. Sonuç olarak yöntemler değişse de amaç bilgiyi doğru ve açık aktarmaktır.' }
};
/* kısaltma kartındaki kontrol açıklamasını sadeleştir */
KONU_DERS.kisaltma.kartlar[0].kontrol = dBS('kisaltma', 'Kısaltmaya uygun eki seç.', 'Mektubu [[PTT’ye|PTT’ya|PTT’e]] götürdük. [[TDK’nın|TDK’nin|TDK’ın]] sözlüğüne baktık. Okulumuz [[MEB’e|MEB’ye|MEB’a]] bağlıdır.', 'Ek, kısaltmanın son harfinin okunuşuna uyar: PTT (te) → -ye, TDK (ka) → -nın, MEB (meb) → -e.');
/* =====================================================================
   v5 DERS İÇERİĞİ – 5. TEMA: BİLİM VE TEKNOLOJİ
   Program: DYS.DO.6.6 ünsüz benzeşmesi ve yumuşaması · DYS.DO.6.7 zıtlık ifadeleri
   DYS.KY.6.8 cümleleri kendi ifadeleriyle yeniden kurma · T.Y.6.18 kısaltmalara gelen ekler, yay ayracı
   T.K.6.22 varsayma ifadeleri · T.Y.6.16 açık ve örtük ifadeler · T.O.6.12 yorumlama · T.O.6.24 problem çözme
   ===================================================================== */
Object.assign(KONULAR, {
  zitlik: { a: 'Zıtlık ifadeleri', g: 'Anlatım', kz: 'DYS.DO.6.7 Zıtlık bildiren ifadeleri yerinde kullanır.', on: '“ama, fakat, lakin, ancak, aksine, oysa” iki karşıt düşünceyi bağlar.' },
  varsayma: { a: 'Varsayma ifadeleri', g: 'Anlatım', kz: 'T.K.6.22 Varsayma bildiren ifadeleri kullanır.', on: '“diyelim ki, farz et ki, tut ki, varsayalım” ile gerçekleşmemiş bir durumu düşünerek anlatırız.' },
  yayayrac: { a: 'Yay ayracı', g: 'Noktalama', kz: 'T.Y.6.18 Yay ayracını işlevine uygun kullanır.', on: 'Yay ayracı açıklama, tiyatroda hareket, alıntının kaynağı ve madde numaraları için kullanılır.' },
  acikortuk: { a: 'Açık ve örtük ifadeler', g: 'Okuma', kz: 'T.Y.6.16 Açık ve örtük ifadeleri ayırt eder.', on: 'Açık ifade doğrudan söylenir; örtük ifade ipuçlarından çıkarılır.' },
  yenidenkur: { a: 'Cümleyi kendi sözcükleriyle kurma', g: 'Anlatım', kz: 'DYS.KY.6.8 Cümleleri anlamını bozmadan kendi ifadeleriyle yeniden kurar.', on: 'Anlamı koru, kelimeleri ve sıralamayı değiştir: eş anlamlı kelimeler ve farklı cümle yapıları kullan.' }
});

KONU_DERS.benzesme = { a: 'Ünsüz benzeşmesi (sertleşme)', ik: '🧲', kartlar: [
  dKart('Sert ünsüz, eki de sertleştirir', ['mutlu', '“FıSTıKÇı ŞaHaP”ı hatırladın mı? Şimdi işe yarayacak!'],
    `<div class="kural">Sert ünsüzle (f, s, t, k, ç, ş, h, p) biten bir kelimeye <b>c, d, g</b> ile başlayan bir ek gelirse ek de sertleşir: c → ç, d → t, g → k</div>
     <div class="ornek"><b>Örnek</b>uzay-<i class="m">da</i> ama roket-<i class="k">te</i> · gün-<i class="m">de</i> ama Dünya’nın ekseni etrafında dönüş-<i class="k">te</i> · bilim-<i class="m">ci</i> ama ilaç-<i class="k">çı</i> · kitap-<i class="k">çı</i></div>
     <div class="dikkat">“Ahmetde, kitapcı, sokakda” yanlıştır; doğrusu Ahmet’te, kitapçı, sokakta.</div>`,
    dBS('benzesme', 'Doğru eki seç.', 'Astronot uzay[[da|ta]] günlerce kaldı. Roket[[te|de]] özel kıyafetler giydi. Gezegen[[ler|lar]] Güneş’in çevresinde döner. Sabah[[tan|dan]] beri gökyüzünü izliyoruz.', 'roket (t sert) → -te; sabah (h sert) → -tan.'))
] };
KONU_DERS.yumusama = { a: 'Ünsüz yumuşaması', ik: '🧸', kartlar: [
  dKart('p, ç, t, k yumuşar', ['dusun', 'Bazı sert ünsüzler, ünlüyle başlayan bir ek gelince yumuşar.'],
    `<div class="kural">p, ç, t, k ile biten bazı kelimelere ünlüyle başlayan bir ek gelince bu ünsüzler b, c, d, g/ğ olur.</div>
     <div class="ornek"><b>Örnek</b>kitap → kita<i class="k">b</i>ı · ağaç → ağa<i class="k">c</i>ı · kanat → kana<i class="k">d</i>ı · çocuk → çocu<i class="k">ğ</i>u · renk → ren<i class="k">g</i>i</div>
     <div class="dikkat">Tek heceli kelimelerin çoğu yumuşamaz: top → topu, saç → saçı, at → atı. (İstisnalar: kap → kabı, uç → ucu)</div>`,
    dSN('yumusama', 'Kelimede ünsüz yumuşaması var mı?', ['Var', 'Yok'], [['çocuğu', 0], ['topu', 1], ['kitabı', 0], ['saçı', 1], ['cihazı (sesli asistanın)', 1, 'z zaten yumuşaktır.'], ['dolabı', 0]]))
] };
KONU_DERS.yayayrac = { a: 'Yay ayracı', ik: '( )', kartlar: [
  dKart('Ayracın içinde ne olur?', ['mutlu', 'Yay ayracı, cümleye küçük bir açıklama penceresi açar.'],
    `<div class="kural">1. Cümle içinde açıklama için: Dünya, kendi ekseni <i class="k">(</i>hayalî çizgisi<i class="k">)</i> etrafında döner.</div>
     <div class="kural">2. Tiyatro ve senaryolarda konuşanın hareketlerini göstermek için: CAN <i class="k">(</i>asistana bakarak<i class="k">)</i> — Lugit, müzik aç!</div>
     <div class="kural">3. Alıntının künyesini göstermek için: “Hayatta en hakiki mürşit ilimdir.” <i class="k">(</i>Atatürk<i class="k">)</i></div>
     <div class="kural">4. Madde numaralarında kapama ayracı: 1<i class="k">)</i> Gece 2<i class="k">)</i> Gündüz</div>`,
    dSN('yayayrac', 'Yay ayracının görevini seç.', ['Açıklama', 'Hareket (tiyatro)', 'Kaynak (künye)', 'Madde'], [['Alper Gezeravcı (Türkiye’nin ilk astronotu) uzaya gitti.', 0], ['ASLI (gülerek) — Can, biz buradayız!', 1], ['“Bilim yolumuzu aydınlatır.” (Atatürk)', 2], ['a) Gezegen b) Uydu', 3]]))
] };
KONU_DERS.zitlik = { a: 'Zıtlık ifadeleri', ik: '↔️', kartlar: [
  dKart('Ama, fakat, oysa, aksine', ['dusun', 'İki zıt düşünceyi bir köprüyle bağlamak istersen bu kelimeleri kullan.'],
    `<div class="kural">Zıtlık ifadeleri birbirine karşıt iki düşünceyi bağlar: <i class="m">ama, fakat, lakin, ancak, oysa, aksine, buna karşın</i></div>
     <div class="ornek"><b>Örnek</b>Sesli asistan çok yardımcıydı <i class="m">ama</i> Can’ın arkadaşlarının yerini tutamadı. Can yalnız kalacağını sanıyordu; <i class="m">aksine</i> arkadaşları hep yanındaydı.</div>
     <div class="ipucu5">“ama”dan önceki ve sonraki cümleler genellikle zıt anlamdadır: biri olumlu, diğeri olumsuz.</div>`,
    dBS('zitlik', 'Uygun zıtlık ifadesini seç.', 'Teknoloji hayatımızı kolaylaştırır [[ama|çünkü|ve]] her sorunu çözemez. Can arkadaşlarını unuttu; [[oysa|çünkü|hatta]] onlar Can’ı hiç unutmadı.'))
] };
KONU_DERS.varsayma = { a: 'Varsayma ifadeleri', ik: '💭', kartlar: [
  dKart('Diyelim ki, farz et ki', ['kutla', 'Hayal kurmanın dili: “Farz et ki uzaydayız!”'],
    `<div class="kural">Gerçekleşmemiş bir durumu düşünerek konuşurken varsayma ifadeleri kullanırız: <i class="m">diyelim ki, farz et ki, tut ki, varsayalım, -sa/-se</i></div>
     <div class="ornek"><b>Örnek</b><i class="m">Farz et ki</i> TEKNOFEST’te kendi robotunu tasarladın. Robotun ne iş yapardı? · <i class="m">Diyelim ki</i> Ay’da bir okul açıldı…</div>`,
    dSN('varsayma', 'Altı çizili ifade ne bildiriyor?', ['Varsayma', 'Zıtlık'], [['<i class="alt">Diyelim ki</i> festivale biz de katıldık.', 0], ['Kuyruk uzundu <i class="alt">ama</i> sabırla bekledik.', 1], ['<i class="alt">Farz et ki</i> bir astronotla tanıştın.', 0], ['Hava soğuktu; <i class="alt">buna karşın</i> herkes neşeliydi.', 1]]))
] };
KONU_DERS.acikortuk = { a: 'Açık ve örtük ifadeler', ik: '🔍', kartlar: [
  dKart('Söylenen ve sezdirilen', ['dusun', 'Bazen yazar bir şeyi doğrudan söylemez, ipuçlarıyla sezdirir. Dedektif olma zamanı!'],
    `<div class="kural"><b>Açık ifade:</b> Bilgi doğrudan söylenir. “Yalıçapkını kuşu hızlı trenlere ilham olmuştur.”</div>
     <div class="kural"><b>Örtük ifade:</b> Bilgi ipuçlarıyla sezdirilir. “Mühendisler trenin burnunu tasarlarken uzun süre bir kuşu izledi.” → Kuşun treni etkilediği sezdiriliyor.</div>
     <div class="ipucu5">Örtük anlamı bulmak için sor: “Yazar bunu neden söylemiş olabilir?”</div>`,
    dSN('acikortuk', 'İfade açık mı, örtük mü?', ['Açık', 'Örtük'], [['Pıtrak bitkisi cırt cırt bandın icadına ilham oldu.', 0], ['Mucit, köpeğinin tüylerine yapışan dikenleri günlerce inceledi.', 1], ['Doğa, bilime ilham kaynağıdır.', 0], ['Bilim insanları ormanda yürürken defterlerini hiç bırakmazlar.', 1]]))
] };
KONU_DERS.yenidenkur = { a: 'Cümleyi kendi sözcüklerimle kurma', ik: '🔁', kartlar: [
  dKart('Anlamı koru, sözü değiştir', ['mutlu', 'Bir cümleyi kendi cümlenle anlatabiliyorsan onu gerçekten anlamışsın demektir.'],
    `<div class="kural">Bir cümleyi yeniden kurarken: 1. Anlamı değiştirme. 2. Eş anlamlı kelimeler kullan. 3. Kelime sırasını ya da cümle yapısını değiştir.</div>
     <div class="ornek"><b>Örnek</b>“Biyomimetik, doğayı taklit ederek çözüm üreten bilim dalıdır.” → “Doğadaki canlıları örnek alarak sorunlara çare bulan bilime biyomimetik denir.”</div>
     <div class="dikkat">Yeni cümle, ilk cümleden farklı bir bilgi vermemeli!</div>`,
    dMC('yenidenkur', '“Yusufçuk böceği, helikopterlerin havada dengede durmasına ilham olmuştur.” cümlesini anlamını bozmadan yeniden kuran seçenek hangisidir?', ['Helikopterlerin havada dengede kalabilmesi için yusufçuk böceği örnek alınmıştır.', 'Yusufçuk böceği helikopterden daha hızlı uçar.', 'Helikopterler yusufçuk böceklerini taşır.', 'Yusufçuk böceği havada duramaz.'], ['Anlam korunmuş.', 'Yeni bir bilgi eklenmiş.', 'Anlam bozulmuş.', 'Anlam tersine dönmüş.']))
] };
KONU_DERS.ozneyuklem = { a: 'Özne-yüklem uyumu', ik: '🤝', kartlar: [
  dKart('Kim? ve Ne yaptı? uyumlu olmalı', ['dusun', 'Cümlenin öznesi “biz” ise yüklemi de “biz”e uymalı!'],
    `<div class="kural">Öznenin kişisi ile yüklemin kişi eki uyumlu olmalıdır.</div>
     <div class="ornek"><b>Örnek</b><i class="m">Ben</i> festivale gittim. · <i class="m">Ali ile Ada</i> roketleri incele<i class="m">di</i>. · <i class="m">Biz</i> kuyrukta bekle<i class="m">dik</i>.</div>
     <div class="dikkat">“Ali ve ben festivale gittiler.” yanlıştır; özne “biz” olduğundan doğrusu “gittik”.</div>`,
    dDY('ozneyuklem', 'Cümlede özne-yüklem uyumu var mı?', [['Ali ile ben roketleri inceledik.', true], ['Sen ve Ada astronotu gördüler.', false, 'Özne “siz” → gördünüz.'], ['Biz kuyrukta uzun süre bekledik.', true], ['Ben ve kardeşim festivale gittiler.', false, 'Özne “biz” → gittik.']]))
] };

/* ============================== METİNLER ============================== */
var RENK5 = 'linear-gradient(135deg,#0b3557,#1565c0 60%,#26c6da)';
DERS.t5m1 = { ik: '🌍', kart: ['benzesme', 'yayayrac'],
  giris: 'Bu şiir Dünya’nın hareketlerini ve zamanın oluşumunu anlatıyor. Şiirden bilgi çıkarmayı, ünsüz benzeşmesini ve yay ayracını öğreneceğiz.',
  strateji: [
    dSK('🔭', 'Strateji: Şiirden bilgi çıkar', 'Şiir de öğretir', `<div class="kural">Bazı şiirler bilgi verir. Her dörtlükte “Bu dizeler hangi bilgiyi anlatıyor?” diye sor ve bilgiyi bir cümleyle yaz.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Dönerken bir yüzü karanlık, bir yüzü aydınlık diyor. Demek ki şair, Dünya’nın kendi çevresinde dönmesiyle gece ve gündüzün oluştuğunu anlatıyor.”</div>`, ['dusun', 'Şiirin dili süslüdür ama bilgisi gerçektir.']),
    dES('anafikir', 'Dünya’nın hareketlerini sonuçlarıyla eşleştir.', [['Kendi ekseni etrafında dönmesi', 'Gece ve gündüz'], ['Güneş’in çevresinde dolanması', 'Mevsimler ve yıl'], ['Ay’ın Dünya çevresinde dolanması', 'Ay’ın evreleri']]),
    dMC('anafikir', 'Şiir için en uygun başlık hangisi olabilir?', ['Dünyanın Dönüşü', 'Denizde Bir Gün', 'Kayıp Kedi', 'Okulun İlk Günü'], ['Konuyu en iyi özetler.', 'İlgisiz.', 'İlgisiz.', 'İlgisiz.'])
  ],
  alistirma: [
    dMC('gorsel', 'İnfografiğe göre hangisi söylenebilir?', ['Dünya, Güneş’in çevresindeki turunu yaklaşık 365 günde tamamlar.', 'Dünya kendi ekseni etrafında bir yılda döner.', 'Ay, Dünya’nın çevresini bir günde dolaşır.', 'Dünya hiç dönmez.'], ['365 gün = 1 yıl.', '24 saatte döner.', 'Yaklaşık 29,5 gün.', 'İki hareketi vardır.'], null, bINF('Dünya’nın hareketleri', [['🔄', '24 saat', 'Kendi ekseni etrafında dönüş → gece-gündüz'], ['☀️', '365 gün', 'Güneş çevresinde dolanma → yıl, mevsimler'], ['🌙', '29,5 gün', 'Ay’ın Dünya çevresinde dolanması']])),
    dBS('benzesme', 'Doğru eki seç.', 'Alper Gezeravcı uzay istasyonu[[nda|nta]] çalıştı. Roket[[ten|den]] Dünya’yı izledi. Bu yolculuk Türk bilim[[ci|çi]]lerini çok heyecanlandırdı. Gök[[te|de]] binlerce yıldız vardı.', 'Sert ünsüzden (t, k) sonra ek sertleşir: roketten, gökte.'),
    dSN('yayayrac', 'Yay ayracının görevini seç.', ['Açıklama', 'Kaynak (künye)', 'Madde'], [['Ekinoks (gece ve gündüzün eşit olduğu gün) martta yaşanır.', 0], ['“Gökyüzü, bilimin tavanıdır.” (Mürek)', 1], ['1) İlkbahar 2) Yaz 3) Sonbahar', 2]]),
    dDY('kelimeanlam', 'Şiirdeki kelimelerle ilgili ifadeleri değerlendir.', [['“Eksen” kelimesi burada terim anlamıyla kullanılmıştır.', true], ['“Yörünge”, bir gök cisminin izlediği yoldur.', true], ['“Gece” ile “gündüz” eş anlamlıdır.', false, 'Zıt anlamlıdır.'], ['“Dönmek” kelimesi şiirde gerçek anlamıyla kullanılmıştır.', true]]),
    dKN('cikarim', bCUM('Ekvator ve kutuplar', ['Dünya’nın ekseni biraz eğiktir.', 'Bu yüzden güneş ışınları yıl boyunca farklı açılarla gelir.', 'Işınlar dik geldiğinde hava ısınır, yaz yaşanır.', 'Eğik geldiğinde hava soğur, kış yaşanır.']), 'Mevsimlerin oluşmasının asıl sebebi nedir?', ['Eksenin eğik olması', 'Güneş’in hareket etmesi', 'Ay’ın evreleri', 'Bulutların artması'], 1, '“Bu yüzden” ifadesi sebep-sonuç ilişkisini gösterir.'),
    dAC('anafikir', 'Bir gün astronot olsaydın uzaydan Dünya’ya bakınca ne hissederdin? İki cümleyle yaz ve bir yay ayracı kullan.', [[2, 'Duygu ifadesi', ['hisseder', 'heyecan', 'mutlu', 'sasir', 'kucuk', 'guzel', 'gurur'], 1], [2, 'Yay ayracı', ['^\\('], 1], [1, 'Uzay/Dünya bağlamı', ['dunya', 'uzay', 'gezegen', 'yildiz'], 1]], 'Uzaydan Dünya’ya baksaydım çok heyecanlanırdım. Mavi gezegenimiz (yani Dünya) karanlıkta parlayan bir boncuk gibi görünürdü.')
  ],
  yazma: { baslik: 'Bilgilendirici paragraf: Gece ve gündüz', gorev: '<p>Gece ile gündüzün nasıl oluştuğunu küçük bir çocuğa anlatan <b>bilgilendirici bir paragraf</b> yaz. Bir terimi <b>yay ayracı</b> ile açıkla ve en az bir <b>sebep-sonuç</b> ifadesi (bu yüzden, çünkü) kullan.</p>',
    plan: { okur: [['Küçük kardeşim', 'Sade, örnekli']], fikir: ['Dünya döner', 'Eksen nedir?', 'Güneşe bakan taraf aydınlık', 'Diğer taraf karanlık', '24 saat sürer', 'Bir örnek (top ve lamba)'], en: 3 },
    taslak: { min: 50, cumle: 4, kelAd: 'Sebep-sonuç ifadeleri', kelimeler: ['bu yüzden', 'çünkü', 'bu nedenle', 'böylece', 'dolayısıyla'], kelEn: 1, baslatici: ['Dünyamız', 'Bu yüzden', 'Örneğin', 'Böylece'], kontrol: [['Yay ayracıyla bir açıklama yaptın', '\\([^)]{3,}\\)', 1]] },
    ozk: ['Bilgileri doğru verdim.', 'Bir terimi yay ayracıyla açıkladım.', 'Sebep-sonuç ifadesi kullandım.', 'Küçük bir çocuğun anlayacağı dille yazdım.'], dilAd: 'Dil: yay ayracı ve sebep-sonuç',
    model: 'Dünyamız kendi ekseni (içinden geçtiği düşünülen hayalî çizgi) etrafında döner. Dönerken Güneş’e bakan tarafı aydınlanır; bu yüzden orada gündüz yaşanır. Güneş’i görmeyen tarafta ise gece olur. Örneğin karanlık bir odada lambanın önünde bir topu çevirirsen topun bir yüzü aydınlık, diğer yüzü karanlık olur. Böylece 24 saatte bir gece ve gündüz yaşarız.' }
};

DERS.t5m2 = { ik: '🤖', kart: ['yumusama', 'zitlik'],
  giris: 'Bu izleme metninde Can ile sesli asistanı Lugit’in hikâyesini izleyeceğiz. Teknolojinin iyi ve kötü yanlarını tartışacak, zıtlık ifadelerini ve ünsüz yumuşamasını öğreneceğiz.',
  strateji: [
    dSK('🧭', 'Strateji: Hikâye bölümlerini izle', 'Serim – düğüm – çözüm', `<div class="kural">İzlerken her bölümde dur: Serimde kimler var? Düğümde sorun ne? Çözümde sorun nasıl çözüldü?</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Can asistanla tanışıyor: serim. Arkadaşlarını ihmal edip hastalanınca asistana ulaşamıyor: düğüm! Bakalım çözüm ne olacak?”</div>`, ['dusun', 'Her bölüm bir sonrakinin anahtarıdır.']),
    dSN('metin', 'Olayları hikâye bölümlerine yerleştir.', ['Serim', 'Düğüm', 'Çözüm'], [['Can sesli asistan Lugit ile tanışır.', 0], ['Can arkadaşlarını ihmal eder.', 1], ['Hastalanınca asistana ulaşamaz.', 1], ['Aslı ve Mert onu yalnız bırakmaz.', 2]]),
    dTH('tahmin', bAF(RENK5, '🤖', 'Bir izleme metni', 'Sesli Asistan', 'Lugit, Can’ın her sorusuna cevap veriyor… ama her şeye mi?'), 'Afişteki “ama her şeye mi?” sorusu sence neyi sezdiriyor?', ['Asistanın yapamadığı bir şey olacağını', 'Asistanın her şeyi mükemmel yapacağını', 'Can’ın asistanı hiç kullanmayacağını', 'Hikâyenin uzayda geçeceğini'], 'Soru cümlesi bir sorunun geleceğini sezdiriyor (örtük anlam).')
  ],
  alistirma: [
    dMC('anafikir', 'İçeriğin ana fikri hangisidir?', ['Teknoloji yararlı olsa da gerçek arkadaşlığın yerini tutamaz.', 'Sesli asistanlar çok pahalıdır.', 'Hastalanınca doktora gidilmelidir.', 'Arkadaşlar her zaman haklıdır.'], ['Doğru.', 'Metinde böyle bir konu yok.', 'Doğru bir öğüt ama ana fikir değil.', 'Ana fikir değil.']),
    dSN('yumusama', 'Kelimede ünsüz yumuşaması var mı?', ['Var', 'Yok'], [['Can’ın kitabı', 0], ['asistanın sesi', 1], ['arkadaşının ilacı (ilaç)', 0], ['Mert’in topu', 1], ['çocuğun odası', 0]]),
    dBS('zitlik', 'Uygun zıtlık ifadesini seç.', 'Lugit her soruya cevap veriyordu [[ama|çünkü|yani]] Can’a çorba yapamıyordu. Can yalnız kalacağını sandı; [[aksine|çünkü|hatta]] arkadaşları hep yanındaydı.'),
    dCK('elestiri', 'Hangileri sesli asistanların <b>faydasıdır</b>?', ['Hızlıca bilgi vermesi', 'Hatırlatıcı kurması', 'Hasta arkadaşa çorba getirmesi', 'Müzik açması', 'Gerçek bir arkadaş gibi sarılması'], [0, 1, 3]),
    dMC('gorsel', 'Ankete göre aşağıdakilerden hangisi <b>söylenemez</b>?', ['Öğrencilerin çoğu asistanı arkadaşı yerine koymaktadır.', 'Asistanı en çok ödev için kullananlar vardır.', 'Müzik için kullananlar oyun için kullananlardan fazladır.', 'Öğrencilerin bir kısmı asistanı hiç kullanmamaktadır.'], ['Ankette böyle bir seçenek yok.', 'Ödev %40.', 'Müzik %30 > oyun %10.', 'Hiç %20.'], null, bPS('6. sınıflar sesli asistanı en çok ne için kullanıyor? (örnek anket)', [['Ödev', 40], ['Müzik', 30], ['Oyun', 10], ['Hiç kullanmıyor', 20]])),
    dAC('zitlik', 'Teknolojinin bir faydasını ve bir zararını <b>zıtlık ifadesi</b> kullanarak tek bir cümlede anlat. Sonra bir öneri ekle.', [[2, 'Zıtlık ifadesi', ['ama', 'fakat', 'ancak', 'lakin', 'oysa', 'buna karsin'], 1], [2, 'Fayda ve zarar', ['kolay', 'hizli', 'fayda', 'yardim', 'bilgi', 'zarar', 'bagimli', 'yalniz', 'goz'], 2], [1, 'Öneri', ['meli', 'mali', 'oneri', 'bence'], 1]], 'Teknoloji bilgiye hızlıca ulaşmamızı sağlar ama fazla kullanınca bizi arkadaşlarımızdan uzaklaştırabilir. Bence teknolojiyi dengeli kullanmalıyız.')
  ],
  yazma: { baslik: 'Görüş yazısı: Teknoloji ve arkadaşlık', gorev: '<p>“Teknoloji arkadaşlığın yerini tutabilir mi?” sorusuna cevap veren bir <b>görüş paragrafı</b> yaz. Görüşünü iki gerekçeyle destekle ve en az iki <b>zıtlık ifadesi</b> kullan.</p>',
    plan: { okurSoru: 'Görüşün ne?', okur: [['Tutamaz', 'Gerekçelerini hazırla'], ['Kısmen tutar', 'Dengeyi anlat']], fikir: ['Asistanlar bilgi verir', 'Duygularımızı anlamaz', 'Zor günde yanımızda olan arkadaştır', 'Uzaktaki arkadaşla iletişim kurdurur', 'Can’ın hikâyesi', 'Önerim'], en: 3 },
    taslak: { min: 60, cumle: 5, kelAd: 'Zıtlık ifadeleri', kelimeler: ['ama', 'fakat', 'ancak', 'oysa', 'aksine', 'buna karşın', 'lakin'], kelEn: 2, baslatici: ['Bence teknoloji', 'Elbette', 'Ancak', 'Örneğin Can', 'Sonuç olarak'] },
    ozk: ['Görüşümü açıkça yazdım.', 'İki gerekçe verdim.', 'Zıtlık ifadeleri kullandım.', 'Hikâyeden örnek verdim.'], dilAd: 'Dil: zıtlık ifadeleri',
    model: 'Bence teknoloji arkadaşlığın yerini tutamaz. Sesli asistanlar sorularımızı cevaplar ama duygularımızı anlamaz. Örneğin Can hastalandığında Lugit ona yalnızca bilgi verebildi; oysa Aslı ve Mert yanına gelip ona moral verdi. Teknoloji uzaktaki arkadaşlarla konuşmamızı sağlar, fakat sarılmanın sıcaklığını veremez. Sonuç olarak teknolojiyi kullanmalı ama arkadaşlarımızı ihmal etmemeliyiz.' }
};

DERS.t5m3 = { ik: '🌿', kart: ['acikortuk', 'yenidenkur'],
  giris: 'Bu metin doğanın bilime nasıl ilham verdiğini anlatıyor: kuşlardan trenlere, bitkilerden cırt cırtlara… Açık ve örtük ifadeleri ve cümleleri kendi sözcüklerimizle kurmayı öğreneceğiz.',
  strateji: [
    dSK('🧩', 'Strateji: Problem ve çözüm', 'Mucit gibi oku', `<div class="kural">Bilim metinlerinde sık görülen yapı: <b>Problem → Doğadaki örnek → Çözüm (icat)</b>. Okurken bu üçlüyü bul.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Problem: Hızlı tren tünelden çıkarken çok gürültü yapıyordu. Doğadaki örnek: Yalıçapkını suya sessizce dalıyor. Çözüm: Trenin burnu kuşun gagası gibi tasarlandı!”</div>`, ['dusun', 'Doğa, en büyük mühendistir.']),
    dES('dgy', 'Doğadaki canlıyı ilham verdiği buluşla eşleştir.', [['Yalıçapkını kuşu', 'Hızlı trenin burun yapısı'], ['Pıtrak bitkisi', 'Cırt cırt bant'], ['Yusufçuk böceği', 'Helikopterin havada dengede durması'], ['Salyangoz', 'Güçlü yapıştırıcı']]),
    dHR('dgy', 'zincir', '', 'Problem–çözüm zincirini tamamla.', ['Problem=Tren tünelden çıkarken çok gürültü yapıyordu.', 'Doğadaki örnek=Yalıçapkını suya neredeyse hiç sıçratmadan dalıyor.', 'Çözüm=Trenin burnu gaga biçiminde tasarlandı.', 'Sonuç=Tren daha sessiz ve hızlı oldu.'], ['Tren yavaşlatıldı.'])
  ],
  alistirma: [
    dSN('acikortuk', 'İfade açık mı, örtük mü?', ['Açık', 'Örtük'], [['Doğa, bilim ve teknolojiye ilham kaynağıdır.', 0], ['Mühendisler günlerce bir kuşun dalışını izledi.', 1], ['Biyomimetik, doğayı taklit eden bilim dalıdır.', 0], ['Mucit, yürüyüşten dönünce çoraplarındaki dikenlere uzun uzun baktı.', 1]]),
    dMC('yenidenkur', '“Pıtrak bitkisi, cırt cırt bantların icat edilmesine ilham olmuştur.” cümlesini anlamını bozmadan yeniden kuran seçenek hangisidir?', ['Cırt cırt bantlar, pıtrak bitkisi örnek alınarak icat edilmiştir.', 'Pıtrak bitkisi cırt cırt bantlardan yapılır.', 'Cırt cırt bantlar bitkilere zarar verir.', 'Pıtrak bitkisi hiçbir şeye ilham olmamıştır.']),
    dMC('dgy', '“Örneğin albatros kuşu planörlerin tasarımına ilham olmuştur.” cümlesinde hangi düşünceyi geliştirme yolu kullanılmıştır?', ['Örnekleme', 'Tanımlama', 'Karşılaştırma', 'Tanık gösterme']),
    dKN('cikarim', bCUM('Cırt cırt', ['İsviçreli bir mühendis köpeğiyle ormanda yürüyüşe çıktı.', 'Eve dönünce köpeğinin tüylerine yapışmış pıtrakları gördü.', 'Pıtrakları mikroskopla incelediğinde uçlarında küçük kancalar fark etti.', 'Bu kancalardan esinlenerek iki yüzeyi birbirine tutturan bir bant tasarladı.']), 'Mühendisin icadının temelindeki gözlem nedir?', ['Pıtrakların uçlarındaki küçük kancalar', 'Köpeğinin çok hızlı koşması', 'Ormandaki ağaçların boyu', 'Yürüyüşün uzun sürmesi'], 2),
    dMC('gorsel', 'Tabloya göre hangisi <b>yanlıştır</b>?', ['Bütün buluşlar böceklerden ilham almıştır.', 'Kuşlardan iki buluşa ilham alınmıştır.', 'Bir bitki de ilham kaynağı olmuştur.', 'Helikopter bir böcekten ilham almıştır.'], ['Yanlış: kuş ve bitki de var.', 'Yalıçapkını ve albatros.', 'Pıtrak.', 'Yusufçuk.'], null, bTB('Doğadan ilham alan buluşlar', ['Canlı', 'Türü', 'Buluş'], [['Yalıçapkını', 'Kuş', 'Hızlı tren burnu'], ['Albatros', 'Kuş', 'Planör'], ['Yusufçuk', 'Böcek', 'Helikopter'], ['Pıtrak', 'Bitki', 'Cırt cırt']])),
    dAC('yenidenkur', 'Şu cümleyi anlamını bozmadan kendi sözcüklerinle yeniden yaz: “Doğayı dikkatle gözlemleyen bilim insanları birçok soruna çözüm bulmuştur.”', [[2, 'Anlamın korunması (gözlem + çözüm)', ['gozlem', 'inceley', 'dikkat', 'bak', 'izley'], 1], [2, 'Çözüm/sorun anlamı', ['cozum', 'care', 'sorun', 'problem', 'buldu', 'gelistir'], 1], [1, 'Farklı kelimeler kullanma', ['~^(?!.*doğayı dikkatle gözlemleyen)'], 1]], 'Bilim insanları doğayı yakından inceleyerek pek çok sorunun çaresini bulmuştur.')
  ],
  yazma: { baslik: 'Mucit atölyesi: Doğadan ilham alan icadım', baslikIste: true, gorev: '<p>Doğadaki bir canlıdan ilham alan <b>kendi icadını</b> tasarla ve tanıtan bir yazı yaz. İlk satıra icadının adını koy. Problemi, ilham aldığın canlıyı ve icadının nasıl çalıştığını anlat. En az bir <b>varsayma ifadesi</b> kullan (farz edelim ki, diyelim ki).</p>',
    plan: { okur: [['Bilim şenliği jürisi', 'Açık ve ikna edici']], fikir: ['Çözmek istediğim problem', 'İlham aldığım canlı', 'Canlının özelliği', 'İcadımın çalışması', 'Kimlere faydalı olur?', 'Varsayım: kullanılırsa ne olur?'], en: 4 },
    taslak: { min: 60, cumle: 5, kelAd: 'Varsayma ifadeleri', kelimeler: ['diyelim ki', 'farz edelim ki', 'farz et ki', 'varsayalım', 'tut ki'], kelEn: 1, baslatici: ['İcadımın adı', 'Bu icat … sorununu çözüyor.', '… canlısından ilham aldım çünkü', 'Diyelim ki', 'Böylece'] },
    ozk: ['Problemi açıkça yazdım.', 'İlham aldığım canlıyı ve özelliğini anlattım.', 'Varsayma ifadesi kullandım.', 'İcadımın faydasını yazdım.'], dilAd: 'Dil: varsayma ifadeleri',
    model: '<b>Kirpi Şemsiye</b><br>Rüzgârlı günlerde şemsiyeler ters dönüyor ve kırılıyor. Bu sorunu çözmek için kirpiden ilham aldım. Kirpi, dikenlerini kabartarak kendini korur. Benim şemsiyemin kenarlarında da rüzgâr gelince açılan küçük delikler var. Diyelim ki fırtınalı bir gündesiniz; rüzgâr bu deliklerden geçer ve şemsiye ters dönmez. Böylece hem paramız hem de doğa korunur.' }
};

DERS.t5m4 = { ik: '🚀', kart: ['varsayma', 'ozneyuklem'],
  giris: 'Ali ile Ada TEKNOFEST’e gidiyor! Festival afişlerini ve programlarını okuyacak, varsayma ifadelerini ve özne-yüklem uyumunu öğreneceğiz.',
  strateji: [
    dSK('🗺️', 'Strateji: Görsel ve tablo okuma', 'Programı oku, planını yap', `<div class="kural">Bir etkinlik programını okurken: Başlık → saatler → yerler → dikkat notları sırasıyla bak. Sonra kendi planını yap.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Roket gösterisi 11.00’de A alanında, astronot söyleşisi 13.00’te. İkisine de yetişebilirim!”</div>`, ['dusun', 'İyi bir plan, festivali iki kat eğlenceli yapar.']),
    dMC('gorsel', 'Programa göre Ali ile Ada hem roket gösterisini hem astronot söyleşisini izlemek istiyor. Hangi plan uygundur?', ['11.00’de A alanı, 13.00’te Ana sahne', '13.00’te A alanı, 11.00’de B alanı', 'İkisi aynı saatte olduğu için biri seçilmeli', '15.00’te Ana sahne'], null, 'Tablodaki saat ve yer bilgisini birlikte kullan.', bTB('Cumartesi programı', ['Saat', 'Etkinlik', 'Yer'], [['10.00', 'Açılış', 'Ana sahne'], ['11.00', 'Roket gösterisi', 'A alanı'], ['13.00', 'Astronot söyleşisi', 'Ana sahne'], ['15.00', 'Robot yarışması', 'B alanı']])),
    dTH('tahmin', bAF('linear-gradient(135deg,#0b3557,#e2533d)', '🚀', 'Havacılık, Uzay ve Teknoloji Festivali', 'TEKNOFEST', 'Gençler, geleceği birlikte tasarlıyoruz!'), 'Afişe bakarak metinde Ali ile Ada’nın festivalde en çok neyle karşılaşacağını tahmin et.', ['Roketler, robotlar ve bilim insanlarıyla', 'Hayvanat bahçesindeki aslanlarla', 'Tarihî bir müzedeki eski paralarla', 'Bir yemek yarışmasıyla'], 'Afişteki “havacılık, uzay, teknoloji” kelimeleri güçlü ipuçlarıdır.')
  ],
  alistirma: [
    dDY('ozneyuklem', 'Cümlede özne-yüklem uyumu doğru mu?', [['Ali ile Ada festivale gittiler.', true], ['Ada ve ben kuyrukta bekledi.', false, 'Özne “biz” → bekledik.'], ['Biz astronotla fotoğraf çektirdik.', true], ['Sen ve annen robotları gördüler.', false, 'Özne “siz” → gördünüz.']]),
    dSN('varsayma', 'Altı çizili ifade ne bildiriyor?', ['Varsayma', 'Zıtlık', 'Şart'], [['<i class="alt">Diyelim ki</i> bir roket tasarladın.', 0], ['Kuyruk uzundu <i class="alt">ama</i> sıkılmadık.', 1], ['Erken gel<i class="alt">irsek</i> ön sırada otururuz.', 2], ['<i class="alt">Farz et ki</i> uzayda bir okul var.', 0]]),
    dKN('cikarim', bCUM('Festival sabahı', ['Ali ile Ada sabah erkenden kalktı.', 'Annesi ve babası onları festivale götürmek için hazırlandı.', 'Festival alanı şehrin dışındaydı ve otobüs seferi yoktu.', 'Arabayla yarım saatte alana vardılar.']), 'Ali’nin anne babası gitmeseydi ne olurdu?', ['Ali ve Ada festivale gidemezdi.', 'Otobüsle giderlerdi.', 'Festival iptal olurdu.', 'Daha erken varırlardı.'], 2, '“otobüs seferi yoktu” bilgisi, arabayla gitmenin tek yol olduğunu sezdirir.'),
    dSN('ozet', 'Bu olaylar metnin önemli olayı mı, ayrıntı mı?', ['Önemli olay', 'Ayrıntı'], [['Ali ile Ada festivale gider.', 0], ['Kuyrukta beklerler.', 1], ['Kadın astronotla tanışırlar.', 0], ['Ada’nın şapkası kırmızıdır.', 1], ['Ali roket mühendisi olmaya karar verir.', 0]]),
    dCK('tur', 'Kaymakama yazılacak bir <b>davet yazısında</b> hangileri mutlaka bulunmalıdır?', ['Tarih ve yer', 'Etkinliğin adı', 'Saygılı bir hitap', 'Komik bir fıkra', 'Gönderenin adı ve imzası'], [0, 1, 2, 4]),
    dAC('varsayma', '“Farz et ki” ile başlayan bir cümle kur ve TEKNOFEST’te sergilemek istediğin bir projeyi anlat.', [[2, 'Varsayma ifadesi', ['farz et ki', 'diyelim ki', 'farz edelim', 'varsayalim', 'tut ki'], 1], [2, 'Proje anlatımı', ['robot', 'roket', 'proje', 'tasarla', 'uygulama', 'cihaz', 'drone', 'icat'], 1], [1, 'Faydası', ['yardim', 'fayda', 'kolay', 'cozum', 'koru'], 1]], 'Farz et ki TEKNOFEST’te bir robot sergiliyorum. Bu robot okul bahçesindeki çöpleri toplayıp geri dönüşüm kutusuna atıyor ve böylece çevreyi koruyor.')
  ],
  yazma: { baslik: 'Resmî yazı: Okul bilim şenliğine davet', gorev: '<p>Okulunuzun bilim şenliğine <b>Kaymakamı davet eden</b> resmî bir yazı yaz. Saygılı bir hitapla başla; şenliğin adını, tarihini, saatini ve yerini belirt; yazıyı “Saygılarımızla” ile bitirip altına adını yaz.</p>',
    plan: { okur: [['Kaymakam', 'Resmî ve saygılı']], fikir: ['Saygılı hitap', 'Şenliğin adı', 'Tarih, saat, yer', 'Şenlikte neler olacak?', 'Davet cümlesi', 'Saygılarımızla + ad soyad'], en: 4, not: 'Resmî yazıda argo, emoji ve kısaltma kullanılmaz; cümleler kısa ve açık olur.' },
    taslak: { min: 50, cumle: 4, baslatici: ['Sayın Kaymakamım,', 'Okulumuzda', 'tarihinde saat', 'Onurlandırmanızı rica ederiz.', 'Saygılarımızla'], kontrol: [['“Sayın” ile saygılı hitap yaptın', '^\\s*Sayın', 1], ['Bir tarih yazdın', '\\d{1,2}[./ ]', 1], ['“Saygılarımızla” ile bitirdin', 'Saygılarımızla', 1]] },
    ozk: ['Saygılı bir hitapla başladım.', 'Tarih, saat ve yeri yazdım.', 'Resmî bir dil kullandım.', 'Saygılarımızla deyip adımı yazdım.'], dilAd: 'Dil: resmî yazı kuralları',
    model: 'Sayın Kaymakamım,<br>Okulumuzda 15 Mayıs 2027 Cuma günü saat 10.00’da “Geleceğin Mucitleri” bilim şenliği düzenlenecektir. Şenlikte öğrencilerimizin hazırladığı robotlar, deney düzenekleri ve doğadan ilham alan icatlar sergilenecektir. Şenliğimizi onurlandırmanızı rica ederiz.<br>Saygılarımızla,<br>6A Sınıfı Öğrencileri' }
};
/* =====================================================================
   v5 DERS İÇERİĞİ – 6. TEMA: LİDER RUHLAR
   Program: T.O.6.5/T.D.6.4 söz varlığı tahmini · T.O.6.9 üst düzey çıkarım
   T.O.6.14 metin yapılarıyla önemli bilgiyi belirleme · T.Y.6.12 yazılı tartışma
   T.Y.6.17 uygun bağlantı ifadeleri · T.O.6.25 okuma sürecini değerlendirme
   ===================================================================== */
Object.assign(KONULAR, {
  metinyapi: { a: 'Metin yapıları', g: 'Okuma', kz: 'T.O.6.14 Metin yapılarından yararlanarak önemli bilgileri belirler.', on: 'Metnin yapısını bul: tanıtıcı, zaman sırası, karşılaştırma, sebep-sonuç, problem-çözüm. Her yapının ipucu kelimelerine dikkat et.' },
  kelimetahmin: { a: 'Bağlamdan anlam tahmini', g: 'Söz varlığı', kz: 'T.O.6.5 Bilmediği kelimelerin anlamını bağlamdan tahmin eder.', on: 'Bilmediğin kelimenin önündeki ve arkasındaki cümlelere bak; kelimenin yerine bildiğin bir kelime koyup dene.' },
  tartisma: { a: 'Yazılı tartışma', g: 'Yazma', kz: 'T.Y.6.12 Bir konuyu yazılı olarak tartışır.', on: 'Tartışma yazısında iddiayı yaz, gerekçelerle destekle, karşı görüşe yer ver ve sonuç cümlesiyle bitir.' },
  baglanti: { a: 'Bağlantı ifadeleri', g: 'Anlatım', kz: 'T.Y.6.17 Yazılarında uygun bağlantı ifadelerini kullanır.', on: '“önce, sonra, çünkü, bu yüzden, ayrıca, örneğin, sonuç olarak” gibi ifadelerle cümleleri birbirine bağla.' }
});

KONU_DERS.metinyapi = { a: 'Metin yapıları', ik: '🏛️', kartlar: [
  dKart('Beş yapı, beş ipucu', ['dusun', 'Metnin iskeletini bulursan önemli bilgiler kendiliğinden ortaya çıkar.'],
    `<table class="tbl5"><tr><th>Yapı</th><th>İpucu kelimeler</th></tr>
      <tr><td><b>Tanıtıcı</b></td><td>… dır, özellikleri, örneğin</td></tr>
      <tr><td><b>Zaman sırası</b></td><td>önce, sonra, … yılında, ardından</td></tr>
      <tr><td><b>Karşılaştırma</b></td><td>benzer, farklı, oysa, ikisi de</td></tr>
      <tr><td><b>Sebep-sonuç</b></td><td>çünkü, bu yüzden, bu nedenle</td></tr>
      <tr><td><b>Problem-çözüm</b></td><td>sorun, çözüm, bunun üzerine</td></tr></table>
     <div class="ornek"><b>Örnek</b>Biyografiler genellikle <i class="m">zaman sırası</i> yapısındadır: “2003’te doğdu… 2019’da şampiyon oldu…”</div>`,
    dSN('metinyapi', 'Paragrafın yapısını seç.', ['Zaman sırası', 'Sebep-sonuç', 'Problem-çözüm', 'Karşılaştırma'], [['Sümeyye 2003’te doğdu. 2016’da yüzmeye başladı. 2019’da dünya ikincisi oldu.', 0], ['Havuza ulaşmak zordu; bunun üzerine ailesi ona özel bir ulaşım düzeni kurdu.', 2], ['Çok çalıştığı için hızla gelişti.', 1], ['Yüzme de resim de sabır ister; ama biri fiziksel, diğeri sanatsal bir uğraştır.', 3]]))
] };
KONU_DERS.kelimetahmin = { a: 'Bağlamdan anlam tahmini', ik: '🕵️', kartlar: [
  dKart('Kelime dedektifliği', ['dusun', 'Bilmediğin bir kelime mi var? Hemen sözlüğe koşma; önce cümle sana ipucu versin!'],
    `<div class="kural">1. Kelimenin önündeki ve arkasındaki cümleleri oku. 2. Kelimenin türünü düşün (isim mi, eylem mi?). 3. Yerine bildiğin bir kelime koy, anlam oturuyor mu bak. 4. Emin olmak için sözlükten kontrol et.</div>
     <div class="ornek"><b>Örnek</b>“Dedem mızıkayı <i class="alt">nefesle</i> çalardı; dudaklarını küçük deliklere değdirir, havayı üflerdi.” → <b>mızıka</b>: ağızla üflenerek çalınan küçük çalgı.</div>`,
    dMC('kelimetahmin', '“Turna, dedesinin <i class="alt">mahzun</i> yüzüne baktı; gözleri dolmuştu, tek kelime etmiyordu.” cümlesinde “mahzun” kelimesinin anlamı ne olabilir?', ['Hüzünlü, üzgün', 'Neşeli', 'Kızgın', 'Uykulu'], ['“gözleri dolmuştu, tek kelime etmiyordu” ipuçları hüznü gösterir.', 'İpuçlarıyla uyuşmuyor.', 'Kızgınlık belirtisi yok.', 'Uyku belirtisi yok.']))
] };
KONU_DERS.tartisma = { a: 'Yazılı tartışma', ik: '⚖️', kartlar: [
  dKart('İddia, gerekçe, karşı görüş, sonuç', ['mutlu', 'İyi bir tartışmacı karşı görüşü de dinler!'],
    `<div class="kural"><b>1. İddia:</b> Görüşünü açıkça yaz. <b>2. Gerekçeler:</b> En az iki gerekçe ve örnek ver. <b>3. Karşı görüş:</b> “Bazıları … düşünebilir; ancak…” <b>4. Sonuç:</b> Görüşünü güçlü bir cümleyle bitir.</div>
     <div class="ornek"><b>Örnek iddia</b>Kızlar da erkekler kadar bilim insanı olabilir. <b>Gerekçe:</b> Jale İnan, Türkiye’nin ilk kadın arkeoloğu olarak Perge kazısını yönetti.</div>`,
    dSR('tartisma', 'Tartışma paragrafının cümlelerini doğru sıraya koy.', ['Bence her öğrenci bir müzeyi en az yılda bir kez gezmelidir.', 'Çünkü müzeler tarihimizi gözümüzle görmemizi sağlar.', 'Bazıları müzelerin sıkıcı olduğunu düşünebilir; ancak etkileşimli müzeler çok eğlencelidir.', 'Sonuç olarak müze gezileri hem öğretici hem eğlencelidir.']))
] };
KONU_DERS.baglanti = { a: 'Bağlantı ifadeleri', ik: '🧵', kartlar: [
  dKart('Cümleleri birbirine dikmek', ['mutlu', 'Bağlantı ifadeleri cümleleri bir ip gibi birbirine diker.'],
    `<table class="tbl5"><tr><th>Görev</th><th>İfadeler</th></tr><tr><td>Sıralama</td><td>önce, sonra, ardından, en sonunda</td></tr><tr><td>Sebep-sonuç</td><td>çünkü, bu yüzden, bu nedenle</td></tr><tr><td>Ekleme</td><td>ayrıca, bunun yanında, üstelik</td></tr><tr><td>Örnek</td><td>örneğin, mesela</td></tr><tr><td>Sonuç</td><td>sonuç olarak, kısacası</td></tr></table>
     <div class="ornek"><b>Örnek</b>Piri Reis <i class="m">önce</i> amcası Kemal Reis’in yanında denizciliği öğrendi. <i class="m">Ardından</i> haritalar çizdi. <i class="m">Üstelik</i> Kitab-ı Bahriye’yi yazdı.</div>`,
    dBS('baglanti', 'Uygun bağlantı ifadesini seç.', 'Piri Reis [[önce|örneğin|kısacası]] gemilerde çalıştı. Denizleri çok iyi tanıyordu; [[bu yüzden|ayrıca|örneğin]] haritaları çok doğruydu. [[Ayrıca|Çünkü|Önce]] Kitab-ı Bahriye adlı eseri yazdı.'))
] };
KONU_DERS.ki = KONU_DERS.ki; /* Tema 1’deki kartlar */

/* ============================== METİNLER ============================== */
var RENK6 = 'linear-gradient(135deg,#3b2a10,#a86a00 60%,#ffd54f)';
DERS.t6m1 = { ik: '🏊‍♀️', kart: ['metinyapi', 'dgy'],
  giris: 'Bu metin, engelleri azmiyle aşan şampiyon yüzücü Sümeyye Boyacı’nın hayatını anlatıyor. Metin yapılarını ve sayısal verilerin gücünü keşfedeceğiz.',
  strateji: [
    dSK('🏛️', 'Strateji: Metin yapısıyla önemli bilgiyi bul', 'İskeleti gör, önemliyi seç', `<div class="kural">Biyografide zaman sırası yapısı vardır. Bir <b>zaman çizelgesi</b> çiz: Her yıl için en önemli olayı yaz. Önemsiz ayrıntıları atla.</div>
      <div class="ornek"><b>Mürek’in çizelgesi</b>2003 → doğum · 2016 → yüzmeye başlama · 2019 → dünya ikinciliği · sonrası → Avrupa şampiyonluğu</div>`, ['dusun', 'Zaman çizelgesi, bir hayatı tek bakışta gösterir.']),
    dHR('metinyapi', 'zincir', '', 'Zaman çizelgesini tamamla (olaylar örnek olarak sıralanmıştır).', ['Çocukluk=Resim ve ebruya ilgi duydu.', 'Gençlik=Yüzme antrenmanlarına başladı.', 'Başarı=Dünya şampiyonasında ikinci oldu.', 'Bugün=Gençlere ilham veren bir sporcu oldu.'], ['Hiç yarışmaya katılmadı.']),
    dMC('karakter', 'Sümeyye Boyacı’yı en iyi anlatan özellik hangisidir?', ['Azimli ve kararlı olması', 'Kolayca vazgeçmesi', 'Yalnızca şanslı olması', 'Başkalarına bağımlı olması'])
  ],
  alistirma: [
    dMC('gorsel', 'İnfografikteki bilgilerle ilgili hangisi <b>söylenebilir</b>?', ['Sporcunun başarıları farklı alanlara yayılmıştır.', 'Sporcu hiç madalya kazanmamıştır.', 'Sporcu yalnızca resimle ilgilenmiştir.', 'Sporcu Avrupa’da hiç yarışmamıştır.'], ['Yüzme, resim, ebru: çok yönlü.', 'Madalyaları var.', 'Yüzme de var.', 'Avrupa şampiyonu.'], null, bINF('Sümeyye Boyacı’yı tanıyalım', [['🥇', 'Avrupa', 'Şampiyonluk'], ['🥈', 'Dünya', 'İkincilik (saniyenin onda üçüyle)'], ['🎨', 'Sanat', 'Resim ve ebru'], ['💪', 'Azim', 'Engelleri aşan bir sporcu']])),
    dSN('dgy', 'Hangi düşünceyi geliştirme yolu kullanılmış?', ['Sayısal veri', 'Örnekleme', 'Tanık gösterme'], [['Şampiyonada saniyenin onda üçüyle ikinci oldu.', 0], ['Pek çok alanda kendini geliştirdi; örneğin ebru yaptı.', 1], ['Antrenörü “O, pes etmeyi bilmez.” diyor.', 2]]),
    dMC('dgy', 'Sayısal verilerin bu metne katkısı nedir?', ['Metni daha açık ve inandırıcı yapar.', 'Metni daha eğlenceli yapar.', 'Metni şiire dönüştürür.', 'Metnin konusunu değiştirir.']),
    dCK('tur', 'Biyografinin özellikleri hangileridir?', ['Gerçek bir kişinin hayatını anlatır.', 'Olaylar genellikle zaman sırasıyla verilir.', 'Olağanüstü varlıklar vardır.', 'Fotoğraf ve belgelerle desteklenebilir.', 'Dizelerden oluşur.'], [0, 1, 3]),
    dKN('cikarim', bCUM('Pes etmek yok', ['Sümeyye bir yarışmada istediği dereceyi alamadı.', 'Ertesi sabah herkesten önce havuza geldi.', 'Antrenörüne, hatalarını tek tek sordu.', 'Bir yıl sonra aynı yarışmada kürsüye çıktı.']), 'Sümeyye’nin başarısızlık karşısındaki tutumu hakkında hangisi söylenebilir?', ['Başarısızlıktan ders çıkarıp daha çok çalışmıştır.', 'Yüzmeyi bırakmıştır.', 'Antrenörünü suçlamıştır.', 'Yarışmalara katılmayı bırakmıştır.'], 2, '“Hatalarını tek tek sordu”: ders çıkarma çabası.'),
    dAC('karakter', 'Sümeyye Boyacı’nın hayatından kendine örnek aldığın bir davranışı yaz ve nedenini açıkla.', [[2, 'Örnek alınan davranış', ['azim', 'pes', 'calis', 'kararli', 'vazgec', 'cesaret', 'emek'], 1], R_GEREKCE, [1, 'Kendi hayatıyla bağ', ['ben de', 'benim', 'kendi'], 1]], 'Sümeyye’nin pes etmemesini örnek alıyorum. Çünkü ben de matematikte zorlanınca hemen vazgeçiyordum; artık hatalarımdan ders çıkarıp yeniden deneyeceğim.')
  ],
  yazma: { baslik: 'Kısa biyografi: Bir lider ruh', baslikIste: true, gorev: '<p>Hayranlık duyduğun bir lider ruhun (sporcu, bilim insanı, sanatçı, öğretmen…) hayatını <b>zaman sırası yapısıyla</b> anlatan kısa bir biyografi yaz. En az bir <b>sayısal veri</b> ve üç <b>bağlantı ifadesi</b> kullan.</p>',
    plan: { okur: [['Sınıf arkadaşlarım', 'İlham verici']], fikir: ['Doğum yılı ve yeri', 'Çocukluğu', 'Karşılaştığı zorluk', 'Başarısı', 'Ondan öğrendiğim', 'Bir sözü'], en: 4 },
    taslak: { min: 65, cumle: 5, kelAd: 'Bağlantı ifadeleri', kelimeler: ['önce', 'sonra', 'ardından', 'çünkü', 'bu yüzden', 'ayrıca', 'sonuç olarak'], kelEn: 3, baslatici: ['… yılında doğdu.', 'Çocukken', 'Ancak', 'Bu yüzden', 'Sonuç olarak'], kontrol: [['Sayısal veri kullandın', '\\d', 1]] },
    ozk: ['Olayları zaman sırasıyla anlattım.', 'Sayısal veri kullandım.', 'En az üç bağlantı ifadesi kullandım.', 'Bu kişiden öğrendiğimi yazdım.'], dilAd: 'Dil: bağlantı ifadeleri',
    model: '<b>Aziz Sancar</b><br>Aziz Sancar 1946 yılında Mardin’de doğdu. Önce İstanbul’da tıp okudu, ardından bir süre doktorluk yaptı. Sonra bilimsel araştırmalara yöneldi ve DNA onarımı üzerine çalıştı. Çünkü hücrelerin kendini nasıl onardığını çok merak ediyordu. 2015 yılında Nobel Kimya Ödülü’nü kazandı. Sonuç olarak merak ve çalışkanlığın insanı çok uzaklara götürebileceğini kanıtladı.' }
};

DERS.t6m2 = { ik: '🎵', kart: ['kelimetahmin', 'metin'],
  giris: 'Dedemin Kırmızı Mızıkası: fedakârlığı anlatan dokunaklı bir hikâye. Bilmediğimiz kelimelerin anlamını bağlamdan tahmin etmeyi ve üst düzey çıkarım yapmayı öğreneceğiz.',
  strateji: [
    dSK('🧠', 'Strateji: Üst düzey çıkarım', 'Satır aralarını oku', `<div class="kural">Üst düzey çıkarımda metnin tamamındaki ipuçlarını birleştirirsin: Bir kişinin davranışlarından onun değerlerini, olayların sonucundan yazarın iletisini bulursun.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“Dede mızıkasını hep yaz akşamları çalıyor; sonra onu satıp çocuklara bir şey alıyor. İki ipucunu birleştirince: Dede çocukların mutluluğunu kendi sevincinden üstün tutuyor. Değer: fedakârlık.”</div>`, ['dusun', 'İpuçlarını birleştir, gizli anlamı yakala.']),
    dHR('unsur', 'hikaye', '', 'Hikâye haritasını tamamla.', ['Kişiler|👤=Turna, dedesi ve kasaba çocukları', 'Yer|📍=Erik ağacının altı', 'Zaman|⏳=Yaz akşamları', 'Sorun|⚡=Dede mızıkasını satmak zorunda kalır', 'Değer|💛=Fedakârlık'], ['Kış sabahları', 'Bencillik']),
    dMC('kelimetahmin', '“Dede, mızıkayı satınca günlerce <i class="alt">suskun</i> kaldı; ne türkü söyledi ne de güldü.” Bu cümlede “suskun” ne anlama gelir?', ['Hiç konuşmayan, sessiz', 'Çok konuşan', 'Öfkeli', 'Hasta'])
  ],
  alistirma: [
    dKN('cikarim', bCUM('Kırmızı mızıka', ['Dedem her yaz akşamı erik ağacının altında mızıkasını çalardı.', 'Kasabanın çocukları etrafında toplanır, türkülere eşlik ederdi.', 'Bir gün kasabaya bir oyuncakçı geldi; çocuklar vitrinlere hayranlıkla baktı.', 'Ertesi akşam dedem mızıkasız geldi ama elinde bir torba oyuncak vardı.']), 'Dede mızıkasına ne olmuş olabilir? Cevabı seç ve en güçlü ipucunu veren cümleye dokun.', ['Mızıkasını satıp çocuklara oyuncak almıştır.', 'Mızıkasını kaybetmiştir.', 'Mızıkası kırılmıştır.', 'Mızıkasını Turna’ya vermiştir.'], 3, '“mızıkasız geldi ama elinde bir torba oyuncak vardı”: iki ipucu birleşiyor.'),
    dSN('metin', 'Olayları hikâyenin bölümlerine yerleştir.', ['Serim', 'Düğüm', 'Çözüm'], [['Dede yaz akşamları mızıka çalar.', 0], ['Çocuklar oyuncaklara hayranlıkla bakar.', 1], ['Dede mızıkasını satıp oyuncak alır.', 2], ['Turna dedesinin fedakârlığını anlar.', 2]]),
    dES('kelimetahmin', 'Kelimeleri bağlamdan tahmin ettiğin anlamlarıyla eşleştir.', [['mahzun', 'hüzünlü, üzgün'], ['ezgi', 'melodi, nağme'], ['tebessüm', 'gülümseme'], ['vefa', 'sevgi ve bağlılığı unutmama']], bMET('Kelimeler hikâyede', '“Dedem <b>mahzun</b> bir yüzle ağacın altına oturdu. Mızıkanın <b>ezgisi</b> hâlâ kulağımdaydı. Bana bir <b>tebessümle</b> baktı. Ona olan <b>vefamı</b> hiç unutmadım.”')),
    dDY('karakter', 'Dedenin davranışlarıyla ilgili yargıları değerlendir.', [['Dede çocukların mutluluğunu önemser.', true], ['Dede mızıkasını hiç sevmezdi.', false, 'Her akşam çalması onu çok sevdiğini gösterir.'], ['Dedenin davranışı fedakârlık örneğidir.', true], ['Turna dedesine kızmıştır.', false, 'Metin sonunda Turna fedakârlığı anlar.']]),
    dMC('anafikir', 'Hikâyenin ana fikri hangisidir?', ['Gerçek sevgi, sevdiklerimiz için fedakârlık yapabilmektir.', 'Mızıka çalmak zordur.', 'Oyuncaklar pahalıdır.', 'Yaz akşamları serin olur.']),
    dAC('karakter', 'Turna’nın yerinde olsan dedene ne söylerdin? İki cümleyle yaz.', [[2, 'Duygu/teşekkür', ['tesekkur', 'sag ol', 'seviyorum', 'minnet', 'cok iyi'], 1], [2, 'Fedakârlığı fark etme', ['mizika', 'sattin', 'bizim icin', 'fedakar', 'mutlu'], 1], [1, 'Hitap', ['dede'], 1]], 'Dedeciğim, bizim mutluluğumuz için en sevdiğin mızıkanı sattığını biliyorum. Sana çok teşekkür ederim; büyüyünce sana yeni bir kırmızı mızıka alacağım.')
  ],
  yazma: { baslik: 'Hikâyenin devamını yazıyorum', gorev: '<p>“Dedemin Kırmızı Mızıkası” hikâyesine <b>yeni bir son</b> yaz: Yıllar sonra Turna büyümüş ve dedesine bir sürpriz hazırlıyor. Hikâyende en az iki <b>bağlantı ifadesi</b> ve bir <b>duygu bildiren kelime</b> kullan.</p>',
    plan: { okur: [['Sınıf arkadaşlarım', 'Duygulu ve sürükleyici']], fikir: ['Yıllar sonra', 'Turna’nın planı', 'Sürpriz anı', 'Dedenin tepkisi', 'Mızıkanın sesi', 'Son cümle'], en: 4 },
    taslak: { min: 70, cumle: 6, kelAd: 'Bağlantı ifadeleri', kelimeler: ['yıllar sonra', 'önce', 'sonra', 'ardından', 'çünkü', 'bu yüzden', 'en sonunda'], kelEn: 2, baslatici: ['Yıllar sonra', 'Turna önce', 'Erik ağacının altında', 'Dedesinin gözleri', 'En sonunda'] },
    ozk: ['Hikâyem asıl hikâyeyle uyumlu.', 'Bağlantı ifadeleri kullandım.', 'Duyguları anlattım.', 'Etkileyici bir sonla bitirdim.'], dilAd: 'Dil: bağlantı ifadeleri ve duygular',
    model: 'Yıllar sonra Turna büyüdü ve ilk maaşını aldı. Önce şehirdeki en eski çalgı dükkânına gitti. Ardından kırmızı bir mızıka seçip özenle paketletti. Yaz akşamı erik ağacının altında dedesine hediyesini verdi. Dedesinin gözleri doldu; çünkü bu, kaybettiği mızıkanın tıpkısıydı. En sonunda dede mızıkayı dudaklarına götürdü ve bütün kasaba yeniden o tanıdık ezgiyle doldu.' }
};

DERS.t6m3 = { ik: '🏺', kart: ['tartisma'],
  giris: 'Türkiye’nin ilk kadın arkeoloğu Jale İnan’ın hikâyesini izleyeceğiz. Önemli bilgileri belirleyecek ve yazılı tartışma yapmayı öğreneceğiz.',
  strateji: [
    dSK('🎧', 'Strateji: İzlerken önemli bilgiyi belirle', 'Kim? Ne yaptı? Neden önemli?', `<div class="kural">Bir kişiyi tanıtan izleme metninde üç soruya odaklan: <b>Kim?</b> · <b>Hangi engellerle karşılaştı?</b> · <b>Neyi başardı ve neden önemli?</b></div>
      <div class="ornek"><b>Mürek’in notları</b>Jale İnan → ilk kadın arkeolog · engel: Türkiye’de arkeoloji bölümü yok → Almanya’da okudu · başarı: Perge kazısı, Yorgun Herakles’in geri dönüşü</div>`, ['dusun', 'Her ayrıntıyı değil, önemli olanı not et.']),
    dSN('ozet', 'Bu bilgiler önemli mi, ayrıntı mı?', ['Önemli bilgi', 'Ayrıntı'], [['Türkiye’nin ilk kadın arkeoloğudur.', 0], ['Arkeoloji eğitimini Almanya’da aldı.', 0], ['Kazıda giydiği şapkanın rengi', 1], ['Perge kazılarını yönetti.', 0], ['Hangi gün kahvaltı yaptığı', 1]]),
    dSR('ozet', 'Jale İnan’ın hayatındaki olayları sırala.', ['Arkeolojiye ilgi duydu.', 'Türkiye’de bölüm olmadığı için Almanya’da okudu.', 'Türkiye’ye dönüp kazılar yönetti.', 'Yorgun Herakles heykelinin geri gelmesi için çalıştı.'])
  ],
  alistirma: [
    dMC('gorsel', 'Haritadaki bilgilere göre hangisi doğrudur?', ['Perge Antik Kenti Antalya’dadır.', 'Perge İstanbul’dadır.', 'Herakles heykeli hiç bulunamamıştır.', 'Jale İnan hiç kazı yapmamıştır.'], null, null, bAF('linear-gradient(135deg,#7a4a12,#d0a050)', '🏺', 'Antalya · Aksu', 'Perge Antik Kenti', 'Jale İnan’ın yıllarca kazı yaptığı antik kent')),
    dKN('cikarim', bCUM('Yorgun Herakles', ['Herakles heykelinin alt yarısı Perge’de bulundu.', 'Üst yarısı ise yıllar önce yurt dışına kaçırılmıştı.', 'Uzun çabalar sonunda üst parça Türkiye’ye geri getirildi.', 'Heykel bugün Antalya Müzesi’nde bütün olarak sergileniyor.']), '“Yorgun Herakles” heykeliyle ilgili hangisi doğrudur?', ['Bir parçası yurt dışındaydı, sonra Türkiye’ye geri getirildi.', 'Heykel hiç parçalanmamıştı.', 'Heykel bugün yurt dışında sergileniyor.', 'Heykelin tamamı kayıptır.'], 2),
    dSR('tartisma', 'Tartışma paragrafını oluşturacak cümleleri sırala.', ['Bence tarihî eserler bulundukları ülkede sergilenmelidir.', 'Çünkü bu eserler o toprakların tarihinin bir parçasıdır.', 'Bazıları eserlerin büyük müzelerde daha çok kişiye ulaştığını düşünebilir.', 'Ancak eserler ancak kendi topraklarında gerçek anlamını kazanır.', 'Sonuç olarak Yorgun Herakles’in eve dönüşü çok doğru bir karardı.']),
    dSN('tartisma', 'Cümle tartışma yazısının hangi bölümüne ait?', ['İddia', 'Gerekçe', 'Karşı görüş', 'Sonuç'], [['Kadınlar da her meslekte başarılı olabilir.', 0], ['Çünkü Jale İnan zor koşullara rağmen kazılar yönetti.', 1], ['Bazıları kazı işinin yalnızca erkeklere uygun olduğunu düşünebilir.', 2], ['Kısacası başarıyı belirleyen cinsiyet değil, emektir.', 3]]),
    dSN('baglanti', 'Zaman sırası bildiren kelimeleri seç.', ['Zaman sırası', 'Başka görev'], [['önce', 0], ['ardından', 0], ['çünkü', 1], ['sonunda', 0], ['örneğin', 1]]),
    dAC('tartisma', '“Her öğrenci bir arkeoloji müzesini gezmelidir.” görüşüne katılıyor musun? İddianı ve bir gerekçeni yaz, bir karşı görüşe cevap ver.', [[2, 'İddia', ['katiliyorum', 'katilmiyorum', 'bence', 'gezmeli'], 1], [2, 'Gerekçe', ['cunku', 'icin', 'sayesinde'], 1], [1, 'Karşı görüş', ['bazilari', 'ancak', 'fakat', 'ama', 'dusunebilir'], 1]], 'Bu görüşe katılıyorum. Çünkü müzelerde tarihi kitaptan değil, gerçek eserlerden öğreniriz. Bazıları müzelerin sıkıcı olduğunu düşünebilir; ancak Yorgun Herakles gibi bir eserin hikâyesini dinleyen herkes çok etkilenir.')
  ],
  yazma: { baslik: 'Yazılı tartışma: Eserler evine dönmeli mi?', gorev: '<p>“Yurt dışındaki tarihî eserlerimiz Türkiye’ye geri getirilmeli mi?” sorusu hakkında bir <b>tartışma yazısı</b> yaz. <b>İddia – gerekçe – karşı görüş – sonuç</b> düzenine uy.</p>',
    plan: { okurSoru: 'İddian ne?', okur: [['Geri getirilmeli', 'Gerekçeleri hazırla'], ['Bulunduğu yerde kalabilir', 'Karşı görüşü de düşün']], fikir: ['Eserler ait olduğu toprağın tarihidir', 'Yorgun Herakles örneği', 'Turizme katkısı', 'Büyük müzelerde daha çok kişi görür (karşı görüş)', 'Gelecek nesiller', 'Sonuç cümlem'], en: 4 },
    taslak: { min: 70, cumle: 5, kelAd: 'Tartışma ifadeleri', kelimeler: ['bence', 'çünkü', 'örneğin', 'bazıları', 'ancak', 'sonuç olarak'], kelEn: 3, baslatici: ['Bence', 'Çünkü', 'Örneğin', 'Bazıları … düşünebilir; ancak', 'Sonuç olarak'] },
    ozk: ['İddiamı açıkça yazdım.', 'En az iki gerekçe verdim.', 'Bir karşı görüşe cevap verdim.', 'Güçlü bir sonuç cümlesi yazdım.'], dilAd: 'Dil: tartışma ifadeleri',
    model: 'Bence yurt dışındaki tarihî eserlerimiz Türkiye’ye geri getirilmelidir. Çünkü bu eserler Anadolu’nun binlerce yıllık hikâyesinin parçalarıdır. Örneğin Yorgun Herakles heykeli ancak iki parçası birleşince gerçek anlamını kazandı. Bazıları büyük müzelerde eserlerin daha çok kişiye ulaştığını düşünebilir; ancak eserler kendi topraklarında sergilenince turistler onları görmek için ülkemize gelir. Sonuç olarak her eser kendi evinde değerlidir.' }
};

DERS.t6m4 = { ik: '🗺️', kart: ['baglanti', 'ki'],
  giris: 'Haritasıyla dünyayı şaşırtan denizci Piri Reis’i tanıyacağız. Bağlantı ifadelerini kullanmayı ve “ki”nin yazımını pekiştireceğiz.',
  strateji: [
    dSK('🧭', 'Strateji: Okuma sürecimi değerlendiriyorum', 'Kendi okumanı izle', `<div class="kural">Okurken kendine sor: Anlamadığım bir yer var mı? Hangi stratejiyi kullandım (tahmin, not alma, harita, soru sorma)? İşe yaradı mı?</div>
      <div class="ornek"><b>Mürek’in öz değerlendirmesi</b>“‘Kitab-ı Bahriye’yi bilmiyordum; bağlamdan ‘denizle ilgili kitap’ olduğunu tahmin ettim, sonra sözlükten doğruladım. Strateji işe yaradı!”</div>`, ['dusun', 'Kendi okumanı yöneten okur, en iyi okurdur.']),
    dHR('metinyapi', 'kavram', '⛵ Piri Reis', 'Kavram haritasını tamamla.', ['Denizciliği kimden öğrendi?=Kemal Reis', 'En ünlü eseri?=Kitab-ı Bahriye', 'Ünlü haritası?=1513 dünya haritası', 'Liderlik özelliği?=Bilgili ve cesur'], ['Cihannüma', 'Tembel']),
    dSN('baglanti', 'Hangi okuma stratejisini kullanıyorsun?', ['Tahmin', 'Soru sorma', 'Bağlamdan anlam', 'Not alma'], [['Başlığa bakıp metnin denizcilikle ilgili olduğunu düşündüm.', 0], ['“Haritayı nasıl bu kadar doğru çizdi?” diye merak ettim.', 1], ['“Bahriye” kelimesinin denizle ilgili olduğunu cümleden çıkardım.', 2], ['Önemli tarihleri defterime yazdım.', 3]])
  ],
  alistirma: [
    dMC('gorsel', 'Zaman tablosuna göre hangisi <b>yanlıştır</b>?', ['Kitab-ı Bahriye, dünya haritasından önce yazılmıştır.', 'Dünya haritası 1513’te çizilmiştir.', 'Piri Reis denizciliğe Kemal Reis’in yanında başlamıştır.', 'Kitab-ı Bahriye 1521’de yazılmıştır.'], ['Yanlış: 1521 > 1513, kitap haritadan sonra.', 'Doğru.', 'Doğru.', 'Doğru.'], null, bTB('Piri Reis’in hayatından', ['Yıl', 'Olay'], [['1480’ler', 'Kemal Reis’in yanında denizciliğe başladı.'], ['1513', 'Ünlü dünya haritasını çizdi.'], ['1521', 'Kitab-ı Bahriye’yi yazdı.']])),
    dBS('baglanti', 'Uygun bağlantı ifadesini seç.', 'Piri Reis gençken amcasının yanında denize açıldı; [[bu yüzden|örneğin|ama]] denizleri çok iyi tanıyordu. [[Ayrıca|Çünkü|Önce]] pek çok eski haritayı inceledi. [[Sonuç olarak|Örneğin|Fakat]] çizdiği harita yüzyıllar sonra bile hayranlık uyandırdı.'),
    dSN('ki', '“ki”nin yazımı doğru mu?', ['Doğru', 'Yanlış'], [['Haritadaki ayrıntılar çok şaşırtıcı.', 0], ['Biliyorumki Piri Reis büyük bir denizciydi.', 1, 'Bağlaç: Biliyorum ki'], ['Öyle doğru çizdi ki herkes hayran kaldı.', 0], ['Müzede ki harita orijinal değil.', 1, 'Ek: Müzedeki']]),
    dCK('karakter', 'Piri Reis’in liderlik özellikleri hangileridir?', ['Bilgili olması', 'Cesur olması', 'Tembel olması', 'Merakla araştırması', 'Sorumluluktan kaçması'], [0, 1, 3]),
    dMC('cikarim', 'Piri Reis bugün yaşasaydı hangi mesleği yapması en çok beklenirdi?', ['Harita mühendisi ya da deniz bilimci', 'Aşçı', 'Terzi', 'Futbolcu'], ['İlgi alanlarıyla en uyumlu meslek.', 'İlgisi yok.', 'İlgisi yok.', 'İlgisi yok.']),
    dAC('baglanti', 'Piri Reis’i üç cümleyle tanıt. Her cümlede farklı bir bağlantı ifadesi kullan (önce, ardından, çünkü, ayrıca, sonuç olarak…).', [[3, 'En az üç bağlantı ifadesi', ['once', 'ardindan', 'sonra', 'cunku', 'ayrica', 'sonuc olarak', 'bu yuzden', 'ustelik'], 3], [2, 'Piri Reis bilgileri', ['harita', 'kitab', 'denizci', 'kemal reis', 'bahriye'], 1]], 'Piri Reis önce amcası Kemal Reis’in yanında denizciliği öğrendi. Ardından 1513’te ünlü dünya haritasını çizdi. Ayrıca Kitab-ı Bahriye adlı eserini yazdı; bu yüzden bugün hâlâ saygıyla anılıyor.')
  ],
  yazma: { baslik: 'Liderlik mektubu: Piri Reis’e', gorev: '<p>Piri Reis’e bir <b>mektup</b> yaz. Hitapla başla, onun hangi özelliklerini örnek aldığını anlat ve kendi hayalini paylaş. En az üç <b>bağlantı ifadesi</b> kullan ve “ki” bağlacını doğru yaz.</p>',
    plan: { okur: [['Piri Reis', 'Saygılı ve samimi']], fikir: ['Hitap', 'Onu nasıl tanıdım', 'Örnek aldığım özellik', 'Haritası hakkında düşüncem', 'Kendi hayalim', 'Kapanış'], en: 4 },
    taslak: { min: 60, cumle: 5, kelAd: 'Bağlantı ifadeleri', kelimeler: ['önce', 'sonra', 'ardından', 'çünkü', 'ayrıca', 'bu yüzden', 'sonuç olarak', 'üstelik'], kelEn: 3, baslatici: ['Sevgili Piri Reis,', 'Sizi ilk kez', 'Biliyorum ki', 'Ayrıca', 'Bu yüzden'], kontrol: [['Hitaptan sonra virgül kullandın', '^\\s*[A-ZÇĞİÖŞÜ][^,\\n]{1,40},', 1]] },
    ozk: ['Hitapla başladım.', 'Örnek aldığım özelliği gerekçesiyle yazdım.', 'En az üç bağlantı ifadesi kullandım.', '“ki”yi doğru yazdım.'], dilAd: 'Dil: bağlantı ifadeleri ve “ki”',
    model: 'Sevgili Piri Reis,<br>Sizi ilk kez Türkçe dersinde tanıdım. Biliyorum ki denizleri avucunuzun içi gibi biliyordunuz. Önce amcanızdan öğrendiniz, ardından yıllarca araştırdınız. Bu yüzden haritanız yüzyıllardır hayranlık uyandırıyor. Ayrıca merakınızı çok örnek alıyorum. Ben de büyüyünce okyanusları araştıran bir bilim insanı olmak istiyorum. Saygılarımla.' }
};
/* =====================================================================
   6. SINIF – KİTAP DÜZEYİ SORULAR (Tema 1–6)
   ===================================================================== */
function OC() { return [].slice.call(arguments).map(function (s, i) { return '<br><b>' + ['I', 'II', 'III', 'IV'][i] + '.</b> ' + s; }).join(''); }

/* ---------- TEMA 1 ---------- */
DERS.t1m1.derin = [
  dMC('kelimeanlam', 'Aşağıdaki cümlelerin hangilerinde altı çizili kelime <b>mecaz</b> anlamda kullanılmıştır?' + OC('Kelimeler bizim <u>yol</u> arkadaşımızdır.', 'Bu <u>yol</u> köye çıkar.', 'Sert sözleri kalbini <u>kırdı</u>.', 'Bardağı yere düşürüp <u>kırdı</u>.'), ['I ve III', 'I ve II', 'II ve IV', 'III ve IV'], ['Doğru: “yol arkadaşı” ve “kalp kırmak” mecazdır.', 'II gerçek anlam.', 'İkisi de gerçek anlam.', 'IV gerçek anlam.']),
  dKN('cikarim', bCUM('Kelimelerin Yolculuğu', ['Kelimeler de insanlar gibi yolculuk eder.', 'Örneğin “yoğurt” kelimesi Türkçeden pek çok Avrupa diline geçmiştir.', 'Bugün İngilizcede “yogurt”, Almancada “Joghurt” biçiminde yazılır.', 'Kısacası bir kelime, gittiği dilde yeni bir kılığa bürünebilir.']), 'Kelimelerin başka dillere geçerken <b>biçim değiştirebildiğini</b> örnekle gösteren cümle hangisidir? Kanıtın türünü seç, sonra cümleye dokun.', ['Kelimenin başka dillerdeki farklı yazılışları', 'Kelimelerin insanlara benzetilmesi', 'Bir kelimenin hangi dillere geçtiği', 'Sonuç cümlesi'], 2, '3. cümle, aynı kelimenin farklı dillerdeki yazılışlarını gösterir.'),
  dES('virgul', 'Virgülü, cümledeki görevine göre eşleştir.', [['Ayşe, sözlüğü getirir misin?', 'Hitaptan sonra'], ['Evet, bu kelimeyi biliyorum.', 'Cevap sözünden sonra'], ['Kitap, defter ve kalem aldım.', 'Eş görevli kelimeler arasında'], ['Kapıyı açtı, içeri girdi.', 'Sıralı cümleler arasında']]),
  dSN('deyim', 'Söz deyim mi, atasözü mü?', ['Deyim', 'Atasözü'], [['ağzı kulaklarına varmak', 0], ['Dil kılıçtan keskindir.', 1], ['kulak vermek', 0], ['Tatlı dil yılanı deliğinden çıkarır.', 1], ['dil dökmek', 0], ['Söz gümüşse sükût altındır.', 1]]),
  dAC('unsur', 'Bir kelime olduğunu düşün. “Ben” diye başlayarak dillerde ve ülkelerde yaptığın yolculuğu anlatan kısa bir paragraf yaz. Paragrafında en az bir kelimeyi mecaz anlamda kullan.', [[3, 'Ben anlatıcı', ['=ben', 'benim', 'beni', 'bana'], 1], [2, 'Yolculuk', ['yolculuk', 'gezdim', 'gittim', 'ulke', 'dil', 'vardim', 'gectim'], 2]], 'Ben “kahve” kelimesiyim. Önce Arapçadan Türkçeye geçtim, sonra İstanbul’dan bütün Avrupa’ya gittim. Her dilde yeni bir kılığa büründüm ama sıcak kalbim hiç değişmedi.')
];
DERS.t1m2.derin = [
  dMC('dede', 'Aşağıdaki cümlelerin hangilerinde “de/da”nın yazımıyla ilgili <b>yanlışlık</b> vardır?' + OC('Türkçe de çok güzel atasözleri var.', 'Annem’de bu kelimeyi bilmiyordu.', 'Ben de bu dili çok seviyorum.', 'Okulda da Türkçe konuşuruz.'), ['I ve II', 'I ve III', 'II ve IV', 'III ve IV'], ['Doğru: “Türkçede” bitişik, “Annem de” ayrı ve kesmesiz yazılmalı.', 'III doğru.', 'IV doğru.', 'İkisi de doğru.']),
  dMC('buyukunlu', 'Aşağıdaki kelime gruplarının hangisinde büyük ünlü uyumuna <b>uymayan</b> kelime yoktur?', ['okul, çiçek, ayna, yüzük', 'kitap, defter, kalem, silgi', 'anne, elma, saat, kardeş', 'doğru, kelime, tiyatro, sözlük'], ['Doğru: hepsinde ünlüler ya kalın ya ince.', '“kitap, kalem” uymaz.', '“anne, elma, kardeş” uymaz.', '“tiyatro” uymaz.']),
  dKN('anafikir', bCUM('Türkçenin Gücü', ['Türkçe, kelime türetme gücü yüksek bir dildir.', 'Bir kökten ekler yardımıyla onlarca kelime türetilebilir.', 'Örneğin “göz” kökünden gözlük, gözcü, gözlem gibi kelimeler türer.', 'Gözlük camları dikkatli kullanılmazsa kolayca çizilir.', 'Bu özellik, Türkçeyi zengin ve canlı bir dil yapar.']), 'Bu paragrafta <b>düşüncenin akışını bozan</b> cümle hangisidir? Gerekçeyi seç, sonra cümleye dokun.', ['Konunun dışına çıktığı için', 'Örnek verdiği için', 'Sonucu bildirdiği için', 'Konuyu tanıttığı için'], 3, '4. cümle dilin türetme gücünden değil, gözlük camından söz eder.'),
  dSN('yansima', 'İkileme yansıma mı?', ['Yansıma ikileme', 'Yansıma olmayan ikileme'], [['şırıl şırıl', 0], ['çatır çatır', 0], ['güzel güzel', 1], ['yavaş yavaş', 1], ['hışır hışır', 0], ['ev bark', 1]]),
  dAC('dede', 'Türkçe hakkında iki cümle yaz. Birinde “de/da” <b>bağlacını</b>, diğerinde “-de/-da” <b>ekini</b> doğru kullan.', [[3, 'Bağlaç “de”', ['~ (de|da) '], 1], [2, 'Ek “-de”', ['~[a-zçğıöşü](de|da|te|ta)[ .,!]'], 1]], 'Türkçede çok güzel deyimler vardır. Ben de deyimleri konuşurken sık sık kullanırım.')
];
DERS.t1m3.derin = [
  dMC('mi', 'Aşağıdaki cümlelerin hangilerinde soru ekinin yazımı <b>yanlıştır</b>?' + OC('Bu şiiri sen mi yazdın?', 'Türkçe konuşurmusun?', 'Şiir güzel mi?', 'Okudunmu bu kitabı?'), ['II ve IV', 'I ve II', 'I ve III', 'III ve IV'], ['Doğru: “konuşur musun”, “Okudun mu” ayrı yazılır.', 'I doğru.', 'İkisi de doğru.', 'III doğru.']),
  dMC('siir', '<i>Türkçe, annemin ninnisi<br>Türkçe, dedemin sesi<br>Her kelimesi bir çiçek<br>Bu dil bizim neşemiz</i><br>Bu dizelerle ilgili aşağıdakilerden hangisi <b>söylenemez</b>?', ['İki kıtadan oluşur.', 'Dört dizeden oluşur.', '“Türkçe” kelimesi tekrar edilerek vurgulanmıştır.', 'Kelimelerin çiçeğe benzetildiği bir dize vardır.'], ['Doğru: dört dizelik tek bir kıtadır.', 'Söylenebilir.', 'Söylenebilir.', 'Söylenebilir: 3. dize.']),
  dES('yabanci', 'Yabancı kelimeyi Türkçe karşılığıyla eşleştir.', [['online', 'çevrim içi'], ['mouse', 'fare'], ['download', 'indirmek'], ['feedback', 'geri bildirim'], ['selfie', 'öz çekim']]),
  dMC('buyukharf', 'Aşağıdaki cümlelerin hangisinde büyük harflerin kullanımıyla ilgili <b>yanlışlık</b> vardır?', ['türk dil kurumu, 1932’de kuruldu.', 'Atatürk, dil çalışmalarına çok önem verirdi.', 'Her yıl 26 Eylül’ü Dil Bayramı olarak kutlarız.', 'Yunus Emre şiirlerini Türkçe yazmıştır.'], ['Doğru: kurum adları büyük harfle başlar (Türk Dil Kurumu).', 'Doğru yazılmış.', 'Doğru yazılmış.', 'Doğru yazılmış.']),
  dAC('siir', 'Türkçe hakkında <b>dört dizelik</b> bir kıta yaz. Dizeleri alt alta yaz ya da aralarına “/” koy. Kıtanda en az bir benzetme olsun.', [[3, 'Dört dize', ['^([^\\n/]+(\\n|/)\\s*){3}[^\\n/]+'], 1], [2, 'Benzetme', ['gibi', 'sanki', 'kadar', 'misali'], 1]], 'Türkçe bir kuş gibi uçar\nDilden dile, gönülden gönüle\nAnnemin sesi, dedemin türküsü\nYaşar bu dil sonsuza dek')
];
DERS.t1m4.derin = [
  dMC('ki', 'Aşağıdaki cümlelerin hangilerinde “ki”nin yazımı <b>yanlıştır</b>?' + OC('Duydum ki kaşık eskiden tahtadan yapılırmış.', 'Masadaki kaşık gümüştü.', 'Bilki bu dil seninle yaşar.', 'Annem dedi ki: “Kaşığı yıka.”'), ['Yalnız III', 'I ve III', 'II ve IV', 'III ve IV'], ['Doğru: bağlaç olan “ki” ayrı yazılır: Bil ki.', 'I doğru.', 'İkisi de doğru.', 'IV doğru.']),
  dSN('ki', '“ki” bağlaç mı, ek mi?', ['Bağlaç olan “ki”', 'Ek olan “-ki”'], [['Dedim ki bu kaşık çok eski.', 0], ['Duvardaki kaşıklar oymalıydı.', 1], ['Öyle güzel konuştu ki herkes dinledi.', 0], ['Benimki tahtadan yapılmış.', 1], ['Yarınki programı izleyeceğim.', 1], ['Bilmem ki ne desem.', 0]]),
  dES('deyim', 'Deyimi anlamıyla eşleştir.', [['ağzı kulaklarına varmak', 'çok sevinmek'], ['burnundan solumak', 'çok öfkeli olmak'], ['ağzı süt kokmak', 'çok genç ve deneyimsiz olmak'], ['kaşıkla verip sapıyla gözünü çıkarmak', 'yaptığı iyiliği sonradan kötülükle bozmak']]),
  dMC('bakis', 'Aşağıdaki cümlelerden hangisi <b>kahraman (ben) anlatıcının</b> ağzından yazılmıştır?', ['Beni ustamın elleri şimşir ağacından oydu.', 'Usta kaşığı şimşir ağacından oydu.', 'Kaşıklar raflara dizilmişti.', 'Çocuk kaşığı eline alıp gülümsedi.'], ['Doğru: olayı yaşayan kaşık anlatıyor.', 'Gözlemci anlatıcı.', 'Gözlemci anlatıcı.', 'Gözlemci anlatıcı.']),
  dAC('yabanci', 'Aşağıdaki cümledeki yabancı kelimeleri Türkçe karşılıklarıyla değiştirerek yeniden yaz.<br><i>Videoyu online izledim, linki arkadaşıma gönderdim ve feedback bekledim.</i>', [[2, 'online → çevrim içi', ['cevrim ici', 'cevrimici'], 1], [2, 'link → bağlantı', ['baglanti'], 1], [1, 'feedback → geri bildirim', ['geri bildirim', 'donut'], 1]], 'Videoyu çevrim içi izledim, bağlantıyı arkadaşıma gönderdim ve geri bildirim bekledim.')
];

/* ---------- TEMA 2 ---------- */
DERS.t2m1.derin = [
  dMC('kokek', 'Aşağıdaki kelimelerin hangilerinde <b>yapım eki</b> vardır?' + OC('atlı', 'atlar', 'cephede', 'sevgi'), ['I ve IV', 'I ve II', 'II ve III', 'III ve IV'], ['Doğru: at-lı, sev-gi yeni kelime türetmiştir.', '“-lar” çekim ekidir.', 'İkisi de çekim eki.', '“-de” çekim ekidir.']),
  dKN('karakter', bCUM('Kara Duman', ['Sakarya’ya giden yollarda kış çok sert geçiyordu.', 'Köyden getirilen yaşlı at Kara Duman, cephane arabasına koşuldu.', 'Arabanın tekerleri çamura saplandı ama Kara Duman bir an bile durmadı.', 'Askerler onun bu çabasından güç aldı.']), 'Kahramanın <b>kararlılığını</b> gösteren cümle hangisidir? Kanıtı seç, sonra cümleye dokun.', ['Zorluğa rağmen durmaması', 'Yaşlı olması', 'Kışın sert geçmesi', 'Köyden getirilmesi'], 2, '“bir an bile durmadı” ifadesi kararlılığı gösterir.'),
  dMC('sanat', 'Aşağıdaki cümlelerin hangilerinde <b>kişileştirme</b> yapılmıştır?' + OC('Rüzgâr askerlere cesaret fısıldıyordu.', 'At, ok gibi fırladı.', 'Dağlar bu kahramanlığa şahit oldu.', 'Kağnılar çamurlu yolda yavaşça ilerledi.'), ['I ve III', 'I ve II', 'II ve IV', 'III ve IV'], ['Doğru: rüzgâr fısıldıyor, dağlar şahit oluyor.', 'II benzetme.', 'Benzetme ve gerçek anlatım.', 'IV gerçek anlatım.']),
  dSR('ozet', 'Olayları oluş sırasına diz.', ['Köylüler cephaneyi kağnılarla yola çıkardı.', 'Yolda kar fırtınasına yakalandılar.', 'Zorluklara rağmen ilerlemeyi sürdürdüler.', 'Cephane sonunda cepheye ulaştı.']),
  dAC('sanat', 'Kara Duman’ın gözünden (“ben” diyerek) kısa bir paragraf yaz. Paragrafında en az bir benzetme kullan.', [[2, 'Ben anlatıcı', ['=ben', 'beni', 'benim', 'bana'], 1], [2, 'Benzetme', ['gibi', 'sanki', 'kadar'], 1], [1, 'Konu', ['cephe', 'asker', 'top', 'yuk', 'araba', 'kar', 'yol'], 1]], 'Ben Kara Duman’ım. Sırtımdaki yük bir dağ gibi ağırdı ama askerlerin gözlerine bakınca yorgunluğumu unuttum. Rüzgâr bana “Durma!” diye fısıldıyordu.')
];
DERS.t2m2.derin = [
  dMC('benzesme', 'Aşağıdaki kelimelerin hangilerinde <b>ünsüz benzeşmesi</b> vardır?' + OC('toprakta', 'vatanda', 'dağcı', 'bayrakçı'), ['I ve IV', 'I ve II', 'II ve III', 'III ve IV'], ['Doğru: k’den sonra ek t / ç ile başlamış.', '“vatanda”da benzeşme yok.', 'İkisinde de yok.', '“dağcı”da yok.']),
  dSN('yapcek', 'Koyu yazılan ek yapım eki mi, çekim eki mi?', ['Yapım eki', 'Çekim eki'], [['vatan<b>daş</b>', 0], ['bayrak<b>lar</b>', 1], ['göz<b>cü</b>', 0], ['ev<b>de</b>', 1], ['sev<b>gi</b>', 0], ['gel<b>di</b>', 1]]),
  dMC('inceltme', 'Aşağıdaki cümlelerin hangisinde düzeltme işaretiyle ilgili <b>yanlışlık</b> vardır?', ['Hâla geç kalmadık.', 'Kâğıda “vatan” yazdı.', 'Halamın evi köydedir.', 'Bu dükkânın sahibi kim?'], ['Doğru: “henüz” anlamında “hâlâ” yazılır.', 'Doğru yazılmış.', 'Doğru: babanın kız kardeşi “hala”.', 'Doğru yazılmış.']),
  dKN('baglac', bCUM('Vatan Sevgisi', ['Vatan, yalnızca bir toprak parçası değildir.', 'Çünkü onda atalarımızın hatıraları yaşar.', 'Ama vatanı sevmek yalnızca sözle olmaz.', 'Bu sevgi hem çalışmayı hem de fedakârlığı gerektirir.']), '<b>Sebep</b> bildiren bağlacın kullanıldığı cümle hangisidir? Bağlacı seç, sonra cümleye dokun.', ['çünkü', 'ama', 'hem… hem de', 'yalnızca'], 1, '“Çünkü” bir önceki düşüncenin sebebini bildirir.'),
  dAC('sanat', 'Vatanı bir şeye benzettiğin <b>iki dize</b> yaz.', [[2, 'Konu', ['vatan', 'toprak', 'yurt', 'bayrak'], 1], [3, 'Benzetme', ['gibi', 'sanki', 'kadar', 'misali'], 1]], 'Vatanım anne kucağı gibi sıcak\nBayrağım rüzgârla türkü söyler')
];
DERS.t2m3.derin = [
  dMC('noktalivirgul', 'Aşağıdaki cümlelerin hangisinde noktalı virgül <b>doğru</b> kullanılmıştır?', ['Erkek çocuklara Ali, Veli; kız çocuklara Ayşe, Fatma adı verildi.', 'Okulda; marşı hep birlikte okuduk.', 'Hangi şiiri okudun; söyler misin?', 'Bayrak; gönderde dalgalanıyordu.'], ['Doğru: virgülle ayrılmış grupları birbirinden ayırır.', 'Gereksiz.', 'Gereksiz.', 'Gereksiz.']),
  dSN('kisacizgi', 'Kısa çizgi hangi görevde?', ['Satır sonunda kelimeyi bölme', '“arasında” anlamı verme', 'Ek gösterme'], [['Ankara-İstanbul seferi', 1], ['1914-1918 yılları', 1], ['“-lık, -lik” eki', 2], ['“kitap-lık” kelimesindeki yapım eki', 2], ['Satıra sığmayan “bay-rak” kelimesi', 0]]),
  dKN('cikarim', bCUM('Sınıf Sunumu', ['Hayri, sunumda İstiklâl Marşı’nın yazılış hikâyesini anlatacaktı.', 'Gece boyunca Mehmet Akif’in hayatını okudu.', 'Sabah sınıfa geldiğinde gözlerinin altı mordu, sesi kısılmıştı.', 'Yine de sunumu bitirdiğinde herkes ayakta alkışladı.']), 'Hayri’nin hazırlık için <b>uykusundan fedakârlık ettiği</b> hangi cümleden çıkarılır? İpucunu seç, sonra cümleye dokun.', ['Yorgunluk belirtileri', 'Alkışlanması', 'Konu seçimi', 'Sunum yapması'], 2, 'Mor göz altları ve kısık ses, uykusuz kaldığını gösterir.'),
  dMC('cikarim', 'Yukarıdaki metindeki “herkes ayakta alkışladı” ifadesinden ne çıkarılır?', ['Sunum çok beğenildi.', 'Sınıfta sandalye yoktu.', 'Sunum çok kısa sürdü.', 'Hayri konuşamadı.'], ['Doğru.', 'Metinden çıkmaz.', 'Metinden çıkmaz.', 'Sunumu bitirdiği söyleniyor.']),
  dAC('ozet', 'Yukarıdaki dört cümlelik metni <b>en fazla iki cümleyle</b> özetle: kim, ne yaptı, sonuç ne oldu?', [[2, 'Kişi ve iş', ['hayri', 'sunum'], 2], [2, 'Sonuç', ['alkis', 'begen', 'basari'], 1], [1, 'Kısalık', ['^^[^.!?]*[.!?]([^.!?]*[.!?])?\\s*$'], 1]], 'Hayri, İstiklâl Marşı sunumuna gece boyunca hazırlandı. Yorgun olmasına rağmen sunumu çok beğenildi ve alkışlandı.')
];
DERS.t2m4.derin = [
  dMC('kesme', 'Aşağıdaki cümlelerin hangilerinde kesme işaretiyle ilgili <b>yanlışlık</b> vardır?' + OC('Malazgirt Savaşı 1071 de yapıldı.', 'Türkler Anadolu’ya bu savaştan sonra yerleşti.', 'Büyük Taarruz 26 Ağustos’ta başladı.', 'Atatürk Samsun’a 1919 da çıktı.'), ['I ve IV', 'I ve II', 'II ve III', 'III ve IV'], ['Doğru: 1071’de, 1919’da olmalı.', 'II doğru.', 'İkisi de doğru.', 'III doğru.']),
  dMC('kisaltma', 'Aşağıdakilerin hangisinde kısaltmaya getirilen ek <b>yanlıştır</b>?', ['TBMM’ya', 'MEB’e', 'TRT’de', 'km’den'], ['Doğru: son harf “me” okunur, TBMM’ye olmalı.', 'Doğru: “meb” okunur.', 'Doğru: “te” okunur.', 'Doğru: “kilometreden” okunur.']),
  dSR('ozet', 'Olayları tarih sırasına diz.', ['Malazgirt Zaferi kazanıldı.', 'Anadolu Selçuklu Devleti kuruldu.', 'Osmanlı Devleti kuruldu.', 'Büyük Taarruz ile Kurtuluş Savaşı kazanıldı.']),
  dMC('gorsel', 'Tabloya göre Malazgirt Zaferi ile Büyük Taarruz arasında kaç yıl vardır?', ['851', '751', '951', '1071'], ['Doğru: 1922 − 1071 = 851.', 'Hayır.', 'Hayır.', 'Bu bir yıl, fark değil.'], 'Büyük yıldan küçüğü çıkar.', bTB('Önemli tarihler', ['Olay', 'Yıl'], [['Malazgirt Zaferi', '1071'], ['Büyük Taarruz', '1922']])),
  dAC('kesme', 'Aşağıdaki cümlelerdeki büyük harf ve kesme işareti yanlışlarını düzelterek yeniden yaz.<br><i>malazgirt zaferi 1071 de kazanıldı. sultan alp arslan bu savaşta büyük bir komutanlık gösterdi.</i>', [[2, 'Kesme', ['~1071\'de'], 1], [2, 'Savaş adı', ['^Malazgirt Zaferi'], 1], [1, 'Kişi adı', ['^Sultan Alp Arslan'], 1]], 'Malazgirt Zaferi 1071’de kazanıldı. Sultan Alp Arslan bu savaşta büyük bir komutanlık gösterdi.')
];

/* ---------- TEMA 3 ---------- */
DERS.t3m1.derin = [
  dMC('unludusme', 'Aşağıdaki kelimelerin hangilerinde <b>ünlü düşmesi</b> vardır?' + OC('ağzı', 'burnu', 'kapısı', 'ovası'), ['I ve II', 'I ve III', 'II ve IV', 'III ve IV'], ['Doğru: ağız → ağzı, burun → burnu.', 'III’te düşme yok.', 'IV’te düşme yok.', 'İkisinde de yok.']),
  dSN('kaynastirma', 'Kelimedeki ses olayını seç.', ['Ünlü düşmesi', 'Ünsüz yumuşaması', 'Kaynaştırma'], [['oğlu', 0], ['ağacı', 1], ['kitabı', 1], ['ovaya', 2], ['gönlü', 0], ['suyu', 2]]),
  dKN('dgy', bCUM('Ovalar', ['Ova, çevresine göre alçakta kalan geniş ve düz yer şekline denir.', 'Örneğin Konya Ovası ve Çukurova ülkemizin en büyük ovalarındandır.', 'Ovalar âdeta bir sofra gibi bütün ülkeyi besler.', 'Bu yüzden ovaları korumak hepimizin görevidir.']), 'Düşünceyi <b>örnekleme</b> yoluyla geliştiren cümle hangisidir? Yolu seç, sonra cümleye dokun.', ['Örnekleme', 'Tanımlama', 'Benzetme', 'Sonuç'], 1, '“Örneğin” ile somut ovalar gösterilmiştir.'),
  dBS('baglac', 'Uygun bağlacı seç.', 'Çocuk hem tarlada çalışır [[hem de|ama|çünkü]] okula gider. Yağmur yağmadı [[ama|çünkü|ve]] ekinler yine de yeşerdi. Erken kalktı [[çünkü|ama|ya da]] tarlaya gidecekti.', 'hem… hem de (ekleme), ama (karşıtlık), çünkü (sebep).'),
  dAC('dgy', 'Köy ile şehir hayatını karşılaştıran iki cümle yaz. Cümlelerinden birinde örnekleme yap.', [[2, 'Karşılaştırma', ['oysa', '=ise', 'daha', 'gore', 'farkli', '=ama', 'fakat'], 1], [2, 'Örnekleme', ['ornegin', 'mesela'], 1], [1, 'Konu', ['koy', 'sehir', 'ova'], 2]], 'Köyde hayat daha sakindir, şehirde ise her şey hızlı akar. Örneğin köyde insanlar horoz sesiyle, şehirde ise korna sesleriyle uyanır.')
];
DERS.t3m2.derin = [
  dMC('unludaralma', 'Aşağıdaki kelimelerin hangilerinde <b>ünlü daralması</b> vardır?' + OC('başlıyor', 'söylüyor', 'geliyor', 'okuyor'), ['I ve II', 'I ve III', 'II ve IV', 'III ve IV'], ['Doğru: başla- → başlıyor, söyle- → söylüyor.', 'gel- ünlüyle bitmez.', 'oku- zaten dar ünlüyle biter.', 'İkisinde de yok.']),
  dMC('ikinokta', 'Aşağıdaki cümlelerin hangisinde iki nokta <b>yanlış</b> kullanılmıştır?', ['Rehber: “Piramitler buradan görünüyor.” dedi.', 'Gezide üç ülke gördük: Mısır, İspanya ve Norveç.', 'Rehber şöyle dedi: “Piramitler buradan görünüyor.”', 'Valizime şunları koydum: mont, bere, eldiven.'], ['Doğru: alıntıdan sonra “dedi” geliyorsa iki nokta konmaz.', 'Doğru: açıklamadan önce.', 'Doğru: alıntıdan önce.', 'Doğru: sıralamadan önce.']),
  dSN('oznel', 'Cümle öznel mi, nesnel mi?', ['Öznel', 'Nesnel'], [['Mısır, Afrika’nın kuzeydoğusundadır.', 1], ['Piramitler dünyanın en etkileyici yapılarıdır.', 0], ['İspanya’nın başkenti Madrid’dir.', 1], ['Norveç’in fiyortları insanı büyüler.', 0], ['Nil Nehri Akdeniz’e dökülür.', 1], ['İspanyol yemekleri çok lezzetlidir.', 0]]),
  dKN('siniflama', bCUM('Üç Ülke', ['Mısır’da çöl iklimi görülür; yazlar sıcak ve kurak geçer.', 'İspanya’da ise Akdeniz iklimi hâkimdir.', 'Norveç’te kışlar uzun ve çok soğuktur.', 'Bu ülkeleri iklimlerine göre sıcak, ılıman ve soğuk diye üç gruba ayırabiliriz.']), '<b>Sınıflandırma</b> yapılan cümle hangisidir? Yolu seç, sonra cümleye dokun.', ['Sınıflandırma', 'Tanımlama', 'Örnekleme', 'Benzetme'], 3, 'Son cümle ülkeleri iklimlerine göre gruplara ayırır.'),
  dAC('tur', 'Gezdiğin ya da görmek istediğin bir yeri anlatan kısa bir gezi yazısı paragrafı yaz. Paragrafında en az bir nesnel, bir öznel cümle bulunsun.', [[2, 'Gezi', ['gittim', 'gezdim', 'gordum', 'ziyaret', 'gezmek', 'gormek'], 1], [2, 'Öznel', ['bence', 'guzel', 'etkileyici', 'muhtesem', 'harika', 'sevdim', 'buyuleyici'], 1], [1, 'Nesnel bilgi', ['bulunur', 'yer alir', 'kurulmustur', 'yapilmistir', 'olusmustur', 'metre', 'yilinda', 'sehri'], 1]], 'Geçen yaz Kapadokya’yı gezdim. Peri bacaları rüzgâr ve yağmurla aşınarak oluşmuştur. Bence balonla gün doğumunu izlemek dünyanın en etkileyici manzarasıdır.')
];
DERS.t3m3.derin = [
  dMC('sinirsart', 'Aşağıdaki cümlelerin hangilerinde <b>şart</b> anlamı vardır?' + OC('Hava güzel olursa bahçede ders yaparız.', 'Okul sadece sabahları açıktır.', 'Kar yağarsa okul tatil olur.', 'Çocuklar akşama kadar ders çalıştı.'), ['I ve III', 'I ve II', 'II ve IV', 'III ve IV'], ['Doğru: “-sa/-se” şart bildirir.', 'II sınırlandırma.', 'İkisi de sınırlandırma.', 'IV sınırlandırma.']),
  dSN('sinirsart', 'Cümlede şart mı var, sınırlandırma mı?', ['Şart', 'Sınırlandırma'], [['Ödevini bitirirsen oyun oynayabilirsin.', 0], ['Kütüphane yalnızca hafta içi açıktır.', 1], ['Saat beşe kadar bekledik.', 1], ['Erken yatarsan dinç uyanırsın.', 0], ['Bu yarışmaya sadece altıncı sınıflar katılabilir.', 1], ['Yağmur dinerse yola çıkarız.', 0]]),
  dKN('metin', bCUM('Teknedeki Okul', ['Dünyanın bazı yerlerinde çocuklar okula ulaşmak için büyük zorluklar yaşar.', 'Bangladeş’te sel dönemlerinde bazı okullar teknelerde kurulur ve köy köy dolaşır.', 'Bu tekne okullarda çocuklar hem ders görür hem de kitap ödünç alır.', 'Sonuç olarak eğitim, zorluklara rağmen çocuklara ulaşmanın yolunu bulur.']), 'Metnin <b>sonuç</b> bölümü hangi cümledir? Bölümü seç, sonra cümleye dokun.', ['Sonuç', 'Giriş', 'Gelişme', 'Başlık'], 3, '“Sonuç olarak” ile ana düşünce toparlanır.'),
  dMC('unsuzture', 'Aşağıdaki kelimelerin hangisinde <b>ünsüz türemesi</b> vardır?', ['hakkı', 'kitabı', 'oğlu', 'okuyor'], ['Doğru: hak + ı → hakkı (k türemiş).', 'Yumuşama.', 'Ünlü düşmesi.', 'Ses olayı yok.']),
  dAC('sinirsart', 'Okulunun kuralları hakkında iki cümle yaz: birinde <b>şart</b>, diğerinde <b>sınırlandırma</b> anlamı olsun.', [[3, 'Şart', ['~[a-zçğıöşü](sa|se)(n|k|m|niz|nız)?[ ,]', 'eger'], 1], [2, 'Sınırlandırma', ['sadece', 'yalniz', 'ancak', 'kadar', '=dek'], 1]], 'Teneffüs zili çalarsa herkes bahçeye çıkabilir. Kantin sadece öğle arasında açıktır.')
];
DERS.t3m4.derin = [
  dSN('yapimek', 'Koyu yazılan yapım ekinin görevini seç.', ['İsimden isim', 'İsimden fiil', 'Fiilden isim', 'Fiilden fiil'], [['buz<b>lu</b>', 0], ['av<b>la</b>-', 1], ['bil<b>gi</b>', 2], ['yaz<b>ar</b>', 2], ['gül<b>dür</b>-', 3], ['balık<b>çı</b>', 0], ['su<b>la</b>-', 1]]),
  dMC('yansima', 'Aşağıdaki cümlelerin hangilerinde <b>yansıma</b> kelime vardır?' + OC('Buzlar çatırdadı.', 'Rüzgâr uğulduyordu.', 'Kızaklar hızla kaydı.', 'Köpekler sevinçle koştu.'), ['I ve II', 'I ve III', 'II ve IV', 'III ve IV'], ['Doğru: çatırda-, uğulda- ses taklidinden türemiş.', 'III’te yok.', 'IV’te yok.', 'İkisinde de yok.']),
  dKN('metin', bCUM('Küçük Avcı', ['Kuzeyin buzlu topraklarında küçük Aput, babasıyla balık avına çıktı.', 'Buzu delip oltalarını sarkıttılar, saatlerce beklediler.', 'Birden olta gerildi ve Aput dev bir balığı çekip çıkardı.', 'O gece köyde herkes Aput’un cesaretini konuştu.']), 'Öykünün <b>düğüm</b> (en heyecanlı) bölümünü veren cümle hangisidir? Bölümü seç, sonra cümleye dokun.', ['Düğüm', 'Serim', 'Çözüm', 'Başlık'], 2, '“Birden olta gerildi” olayın en heyecanlı anıdır.'),
  dMC('unluture', 'Aşağıdaki kelimelerin hangisinde <b>ünlü türemesi</b> vardır?', ['biricik', 'buzda', 'kızakçı', 'avcı'], ['Doğru: bir + cik → biricik (i türemiş).', 'Ses olayı yok.', 'Benzeşme var.', 'Ses olayı yok.']),
  dAC('yansima', '“Kutupta bir gece” konulu üç cümle yaz. Cümlelerinde en az iki yansıma kelime kullan.', [[3, 'Yansıma', ['ugul', 'citir', 'catir', 'hisir', 'vizil', 'siril', 'gicir', 'fisil', 'gurul', 'tikir', 'havla', 'hav hav', 'kutur', 'patir'], 2], [2, 'Konu', ['kutup', 'buz', 'kar', 'gece', 'soguk'], 1]], 'Kutupta gece rüzgâr uğuldayarak esiyordu. Ayaklarımızın altında kar çıtır çıtır sesler çıkarıyordu. Köpekler soğuktan havlıyordu.')
];

/* ---------- TEMA 4 ---------- */
DERS.t4m1.derin = [
  dSN('cekimek', 'Koyu yazılan çekim ekinin türünü seç.', ['Hâl eki', 'İyelik eki', 'Çoğul eki', 'Zaman eki'], [['mahalle<b>ye</b>', 0], ['komşu<b>muz</b>', 1], ['ev<b>ler</b>', 2], ['taşın<b>dı</b>k', 3], ['sokak<b>ta</b>', 0], ['gel<b>ecek</b>', 3], ['arkadaş<b>ım</b>', 1]]),
  dMC('ulama', 'Aşağıdaki cümlelerin hangisinde <b>ulama yoktur</b>?', ['Mahalle çok sessiz.', 'Yeni evimiz okula yakın.', 'Komşumuz akşam uğradı.', 'Kapıyı aç oğlum.'], ['Doğru: ünsüzle biten kelimeden sonra ünlüyle başlayan kelime yok.', '“evimiz okula”da ulama var.', '“akşam uğradı”da ulama var.', '“aç oğlum”da ulama var.']),
  dKN('anlam', bCUM('Yeni Mahallem', ['Babamın işi değiştiği için başka bir mahalleye taşındık.', 'İlk günlerde kimseyi tanımadığımdan çok sıkıldım.', 'Arkadaş edinmek amacıyla parktaki futbol maçına katıldım.', 'Böylece kısa sürede yeni dostlar buldum.']), '<b>Amaç</b> bildiren cümle hangisidir? Anlam ilişkisini seç, sonra cümleye dokun.', ['Amaç', 'Sebep', 'Sonuç', 'Koşul'], 2, '“amacıyla” ifadesi eylemin hangi amaçla yapıldığını bildirir.'),
  dES('deyim', 'Deyimi anlamıyla eşleştir.', [['ayak uydurmak', 'bir ortama uyum sağlamak'], ['göz kulak olmak', 'korumak, gözetmek'], ['kulak misafiri olmak', 'istemeden başkalarının konuşmasını duymak'], ['yüzü gülmek', 'sevinmek, mutlu olmak']]),
  dAC('metin', 'Okuluna yeni gelen bir öğrenci için “Okula Alışma Kılavuzu” yaz: en az üç öneri madde madde sırala.', [[3, 'Öneriler', ['meli', 'mali', 'abilirsin', 'ebilirsin', '=sor', 'tanis', 'katil', 'dene'], 3], [2, 'Okul', ['okul', 'sinif', 'ogretmen', 'kantin', 'kutuphane', 'teneffus'], 1]], '1. Önce sınıf arkadaşlarınla tanışmalısın.\n2. Kütüphanenin yerini öğrenmelisin.\n3. Bir kulübe katılabilirsin.\n4. Anlamadığın bir şey olursa öğretmenine sor.')
];
DERS.t4m2.derin = [
  dMC('elestiri', 'Aşağıdakilerden hangisi bir filmi <b>olumsuz yönüyle eleştiren</b> bir cümledir?', ['Filmin konusu ilginçti ancak sonu çok aceleye getirilmişti.', 'Film geçen hafta gösterime girdi.', 'Filmde iki kardeşin macerası anlatılıyor.', 'Filmi ailemle birlikte izledim.'], ['Doğru: eserin zayıf yönü değerlendirilmiş.', 'Bilgi verir.', 'Konuyu söyler.', 'Olay anlatır.']),
  dMC('unlem', 'Aşağıdaki cümlelerin hangilerinde noktalama <b>yanlışı</b> vardır?' + OC('Eyvah, telefonum düştü!', 'Bugün ekrana kaç saat baktın.', 'Annem “Telefonu bırak.” dedi.', 'Ne güzel bir gün?'), ['II ve IV', 'I ve II', 'I ve III', 'III ve IV'], ['Doğru: II soru (?) ile, IV ünlem (!) ile bitmeli.', 'I doğru.', 'İkisi de doğru.', 'III doğru.']),
  dKN('anlam', bCUM('Ekran Saati', ['Uzun süre ekrana bakmak gözlerimizi yorar.', 'Ayrıca gece telefonla oynamak uykumuzu bozar.', 'Bu nedenle uzmanlar yatmadan önce ekranları kapatmayı önerir.', 'Ekranı bırakıp ailemizle sohbet etmek ise bizi birbirimize yaklaştırır.']), 'Önceki cümlelerden çıkan <b>sonucu</b> bildiren cümle hangisidir? İfadeyi seç, sonra cümleye dokun.', ['Sonuç (bu nedenle)', 'Ekleme (ayrıca)', 'Karşılaştırma (ise)', 'Koşul'], 2, '“Bu nedenle” sonuç bildirir.'),
  dMC('gorsel', 'Grafiğe göre Ece’nin hafta sonu (Cumartesi + Pazar) toplam ekran süresi, hafta içi toplamıyla karşılaştırıldığında hangisi doğrudur?', ['1 saat azdır.', '1 saat fazladır.', '5 saat azdır.', 'Eşittir.'], ['Doğru: hafta içi 2+3+2+1+4 = 12, hafta sonu 6+5 = 11.', 'Hayır.', 'Hayır.', 'Hayır.'], 'Önce iki grubu ayrı ayrı topla.', bGR('Ece’nin günlük ekran süresi (örnek veri)', [['Pzt', 2], ['Sal', 3], ['Çar', 2], ['Per', 1], ['Cum', 4], ['Cmt', 6], ['Paz', 5]], 'saat')),
  dAC('unlem', 'Ekrana çok bakan bir arkadaşını ekranı bırakıp başka bir şey yapmaya ikna eden kısa bir mesaj yaz. Mesajında en az bir ünlem cümlesi ve bir öneri bulunsun.', [[2, 'Ünlem', ['^!'], 1], [2, 'Öneri', ['meli', 'mali', 'sana', 'sene', 'alim', 'elim', 'haydi', 'hadi'], 1], [1, 'Ekran', ['ekran', 'telefon', 'tablet', 'bilgisayar'], 1]], 'Hadi bu akşam telefonu bir kenara bırakalım! Birlikte parkta top oynayalım. Ekrana bu kadar bakmak gözlerini yoruyor.')
];
DERS.t4m3.derin = [
  dMC('unsuzdusme', 'Aşağıdaki kelimelerin hangisinde <b>ünsüz düşmesi</b> vardır?', ['küçücük', 'kitabı', 'burnu', 'suyu'], ['Doğru: küçük + cük → küçücük (k düşmüş).', 'Yumuşama.', 'Ünlü düşmesi.', 'Kaynaştırma.']),
  dSN('sanat', 'Cümledeki söz sanatını seç.', ['Benzetme', 'Kişileştirme', 'Abartma'], [['Peynir, ay gibi bembeyazdı.', 0], ['Zeytin dallarını sallayıp bana el etti.', 1], ['Bu peyniri yiyince dünyalar benim oldu.', 2], ['Zeytin tanesi bir boncuk kadar parlaktı.', 0], ['Rüzgâr ağaçlara masal anlattı.', 1], ['Bir lokmada bütün sofrayı bitirdi.', 2]]),
  dKN('karakter', bCUM('Zeynir ile Peytin', ['Zeynir, sofrada herkesin kendisini seçtiğini söyleyip duruyordu.', 'Peytin ise sessizce köşesinde bekliyordu.', 'Kahvaltıda çocuk ikisini aynı lokmada yiyince Zeynir çok şaşırdı.', 'O gün ikisi de birlikte daha lezzetli olduklarını anladı.']), 'Zeynir’in <b>kibirli</b> olduğunu gösteren cümle hangisidir? Kanıtı seç, sonra cümleye dokun.', ['Kendini övmesi', 'Sessiz kalması', 'Şaşırması', 'Birlikte olmayı anlaması'], 0, 'Herkesin kendisini seçtiğini söyleyip durması kibrini gösterir.'),
  dMC('anafikir', 'Yukarıdaki metnin <b>ana fikri</b> aşağıdakilerden hangisidir?', ['Birlikte olmak bizi daha değerli kılar.', 'Peynir zeytinden daha lezzetlidir.', 'Kahvaltı günün en önemli öğünüdür.', 'Sessiz olan her zaman kaybeder.'], ['Doğru.', 'Metinde böyle bir karşılaştırma yok.', 'Metnin konusu değil.', 'Metinle çelişir.']),
  dAC('sanat', 'Sofradaki bir yiyeceği konuşturarak (kişileştirme) iki cümle yaz. Cümlelerinden birinde abartma da olsun.', [[3, 'Kişileştirme (konuşma)', ['dedi', 'diye', 'soyledi', 'sordu', 'fisildadi', 'bagirdi'], 1], [2, 'Yiyecek', ['ekmek', 'peynir', 'zeytin', 'domates', 'cay', '=bal', 'yumurta', 'recel'], 1]], 'Çay bardağı “Beni soğutmadan için!” diye bağırdı. Ekmek ise “Ben olmadan bu sofra bin yıl bekler!” dedi.')
];
DERS.t4m4.derin = [
  dMC('egik', 'Aşağıdaki cümlelerin hangisinde eğik çizgi <b>yanlış</b> kullanılmıştır?', ['Araba saatte 90/km hızla gitti.', 'Adresimiz: Lale Sokak No: 5/3', 'Pastanın 1/4’ünü yedim.', 'Toplantı tarihi: 27/11/2026'], ['Doğru: “90 km/sa” yazılmalı.', 'Doğru: adres numarası.', 'Doğru: kesir.', 'Doğru: tarih.']),
  dMC('kisaltma', 'Aşağıdaki cümlelerin hangilerinde kısaltmaya getirilen ek <b>yanlıştır</b>?' + OC('Su 100 °C’de kaynar.', 'Bu paket 2 kg’dır.', 'Okul evime 5 km’dır.', 'Haber TRT’da yayımlandı.'), ['III ve IV', 'I ve II', 'I ve III', 'II ve IV'], ['Doğru: “kilometredir” → km’dir; “te-re-te” → TRT’de.', 'İkisi de doğru.', 'I doğru.', 'II doğru.']),
  dKN('cikarim', bCUM('Neden Buğulanır?', ['Kışın sıcak bir odada camların iç yüzü buğulanır.', 'Çünkü havadaki su buharı soğuk camla karşılaşınca küçük damlacıklara dönüşür.', 'Bu olaya yoğunlaşma denir.', 'Aynı nedenle soğuk su dolu bardağın dışı da ıslanır.']), 'Olayın <b>sebebini</b> açıklayan cümle hangisidir? Cümlenin işlevini seç, sonra cümleye dokun.', ['Sebep', 'Tanım', 'Benzer örnek', 'Gözlem'], 1, '“Çünkü” ile başlayan cümle sebebi açıklar.'),
  dMC('cikarim', 'Bu bilgiye göre buzdolabından çıkan şişenin dışının ıslanması nasıl açıklanır?', ['Havadaki su buharı soğuk yüzeyde yoğunlaşmıştır.', 'Şişe su sızdırmıştır.', 'Şişedeki su buharlaşmıştır.', 'Camın yüzeyi erimiştir.'], ['Doğru.', 'Metinden çıkmaz.', 'Tam tersi bir olay.', 'Bilimsel değil.']),
  dAC('cikarim', 'Gündelik hayattan bilimsel bir olayı sebep-sonuç ilişkisiyle anlatan üç cümle yaz. “çünkü” ve “bu nedenle / bu yüzden” ifadelerini kullan.', [[3, 'Sebep-sonuç', ['cunku', 'bu nedenle', 'bu yuzden', 'bundan dolayi'], 2], [2, 'Bilimsel', ['isi', 'sicak', 'soguk', '=su', 'hava', 'buhar', 'isik', 'ses', 'metal'], 1]], 'Sıcak çaya konulan metal kaşık kısa sürede ısınır. Çünkü metaller ısıyı iyi iletir. Bu nedenle tencere sapları genellikle plastikten yapılır.')
];

/* ---------- TEMA 5 ---------- */
DERS.t5m1.derin = [
  dSN('yayayrac', 'Yay ayracı hangi görevde?', ['Doğum-ölüm yılları', 'Açıklama', 'Tiyatroda hareket/duygu'], [['Ahmet Hamdi Tanpınar (1901-1962) ünlü bir yazardır.', 0], ['Eskiden kum saatleri (cam içinde akan kum) zamanı ölçerdi.', 1], ['DEDE — (gülerek) Zaman su gibi akar, evlat.', 2], ['Ekinoks (gece-gündüz eşitliği) yılda iki kez olur.', 1], ['Mevlânâ (1207-1273) Konya’da yaşamıştır.', 0]]),
  dMC('benzesme', 'Aşağıdaki kelimelerin hangisinde ünsüz benzeşmesi <b>yoktur</b>?', ['zamanda', 'saatçi', 'gecikti', 'çiçekçi'], ['Doğru: “n”den sonra ek “d” ile başlamıştır.', 't + ç benzeşme.', 'k + t benzeşme.', 'k + ç benzeşme.']),
  dMC('sanat', 'Aşağıdaki cümlelerin hangilerinde <b>kişileştirme</b> vardır?' + OC('Zaman, kapımı sessizce çaldı.', 'Dünya bir top gibi döner.', 'Saatler bize yaşamın değerini anlatır.', 'Günler göz açıp kapayıncaya kadar geçti.'), ['I ve III', 'I ve II', 'II ve IV', 'III ve IV'], ['Doğru: zaman kapı çalıyor, saatler anlatıyor.', 'II benzetme.', 'Benzetme ve abartma.', 'IV abartma.']),
  dKN('siir', bCUM('Zaman (örnek şiir)', ['Saatin tik takları bir şarkıdır', 'Her nota bir an, her an bir hatıra', 'Dünya döner, mevsimler el sallar', 'Kıymetini bil, geçen geri gelmez']), 'Şiirin <b>öğüdünü</b> (ana düşüncesini) veren dize hangisidir? Dizenin işlevini seç, sonra dizeye dokun.', ['Öğüt verme', 'Benzetme', 'Kişileştirme', 'Yansıma'], 3, 'Son dize okura zamanın değerini bilmesini öğütler.'),
  dAC('sanat', 'Zamanı bir şeye benzettiğin, en az bir ünlem cümlesi bulunan üç dizelik bir şiir yaz.', [[3, 'Benzetme', ['gibi', 'sanki', 'misali', 'kadar'], 1], [2, 'Ünlem', ['^!'], 1]], 'Zaman bir nehir gibi akar\nDurmaz, bekler sanma!\nHer anı bir altın kadar değerli')
];
DERS.t5m2.derin = [
  dSN('yumusama', 'Kelimede ünsüz yumuşaması var mı?', ['Yumuşama var', 'Yumuşama yok'], [['kitabı', 0], ['ağacı', 0], ['sepeti', 1], ['saati', 1], ['rengi', 0], ['topu', 1]]),
  dMC('zitlik', 'Aşağıdaki cümlelerin hangisinde <b>zıtlık</b> anlamı <b>yoktur</b>?', ['Asistan hem müzik açar hem hava durumunu söyler.', 'Asistan hemen cevap verdi, oysa ben daha soruyu bitirmemiştim.', 'Çok akıllı olmasına rağmen şakaları anlamıyor.', 'Sorularımı cevapladı ama sesi çok mekanikti.'], ['Doğru: “hem… hem” ekleme bildirir.', 'oysa: zıtlık.', '-masına rağmen: zıtlık.', 'ama: zıtlık.']),
  dKN('metin', bCUM('Asistan Ayla', ['Ela, odasındaki sesli asistana her sabah “Günaydın Ayla!” derdi.', 'Bir gün asistan, Ela’nın doğum gününü hatırlatmayı unuttu.', 'Ela önce kızdı, sonra annesine sitem etti.', 'Akşam annesinin hazırladığı sürpriz pastayı görünce asistanın neden sustuğunu anladı.']), 'Öykünün <b>çözüm</b> bölümü hangi cümledir? Bölümü seç, sonra cümleye dokun.', ['Çözüm', 'Serim', 'Düğüm', 'Başlık'], 3, 'Son cümlede sorun çözülür, merak giderilir.'),
  dMC('yumusama', 'Aşağıdakilerin hangisinde kelime, ses olayının adıyla <b>yanlış</b> eşleştirilmiştir?', ['oğlu → ünsüz yumuşaması', 'hissi → ünsüz türemesi', 'kapıyı → kaynaştırma', 'söylüyor → ünlü daralması'], ['Doğru: oğul → oğlu ünlü düşmesidir.', 'Doğru eşleşme.', 'Doğru eşleşme.', 'Doğru eşleşme.']),
  dAC('metin', 'Sesli bir asistanla aranda geçen üç satırlık bir konuşma yaz. Konuşanın adından sonra iki nokta koy ve en az bir soru cümlesi kullan.', [[2, 'Konuşma biçimi', ['~:'], 1], [2, 'Asistan', ['asistan'], 1], [1, 'Soru', ['^\\?'], 1]], 'Ben: Asistan, yarın hava nasıl olacak?\nAsistan: Yarın hava güneşli olacak.\nBen: Teşekkür ederim!')
];
DERS.t5m3.derin = [
  dMC('acikortuk', 'Aşağıdaki cümlelerin hangilerinde düşünce <b>örtük</b> anlatılmıştır?' + OC('Arılar olmasaydı sofralarımız çok fakir kalırdı.', 'Arılar çiçekleri tozlaştırır.', 'Ormanın sessizliğini yalnızca balta sesleri bozuyordu.', 'Ağaç kesmek ormanlara zarar verir.'), ['I ve III', 'I ve II', 'II ve IV', 'III ve IV'], ['Doğru: okur arıların önemini ve ağaç kesimini kendisi çıkarır.', 'II açık.', 'İkisi de açık.', 'IV açık.']),
  dMC('yenidenkur', '“Kuşların göç yollarını incelemek, bilim insanlarına uçak rotaları konusunda fikir vermiştir.” cümlesini anlamını bozmadan yeniden ifade eden hangisidir?', ['Bilim insanları kuşların göç yollarından uçak rotaları için ilham almıştır.', 'Kuşlar uçakların rotalarını izleyerek göç eder.', 'Uçak rotaları kuşların göçünü engellemiştir.', 'Bilim insanları kuşları uçaklarla taşımıştır.'], ['Doğru.', 'Anlam ters çevrilmiş.', 'Cümlede böyle bir anlam yok.', 'Anlam bozulmuş.']),
  dKN('dgy', bCUM('Doğadan İlham', ['Biyomimikri, doğadaki canlıların özelliklerini taklit ederek yeni teknolojiler geliştirme bilimidir.', 'Örneğin Japonya’daki bir hızlı trenin burnu, yalıçapkını kuşunun gagasından esinlenerek tasarlanmıştır.', 'Tıpkı bu kuşun suya sessizce dalması gibi tren de tünellere daha az gürültüyle girer.', 'Doğa, bilim insanları için tükenmeyen bir ilham kaynağıdır.']), '<b>Tanımlama</b> yapılan cümle hangisidir? Yolu seç, sonra cümleye dokun.', ['Tanımlama', 'Örnekleme', 'Benzetme', 'Sonuç'], 0, '“…bilimidir” kalıbıyla kavram tanımlanmıştır.'),
  dSN('kokek', 'Koyu yazılan kök isim mi, fiil mi?', ['İsim kökü', 'Fiil kökü'], [['<b>ağaç</b>lık', 0], ['<b>yaz</b>ar', 1], ['<b>göz</b>lem', 0], ['<b>bil</b>gi', 1], ['<b>çiçek</b>çi', 0], ['<b>uç</b>ak', 1]]),
  dAC('yenidenkur', '“Ormanlar, dünyanın akciğerleridir.” cümlesini anlamını değiştirmeden <b>kendi kelimelerinle</b> yeniden yaz.', [[3, 'Anlam', ['oksijen', 'temiz hava', 'nefes', 'hava'], 1], [2, 'Konu', ['orman', 'agac'], 1]], 'Ağaçlar havayı temizleyip oksijen üreterek dünyanın nefes almasını sağlar.')
];
DERS.t5m4.derin = [
  dMC('ozneyuklem', 'Aşağıdaki cümlelerin hangilerinde özne-yüklem uyumu <b>bozuktur</b>?' + OC('Festivale binlerce kişi katıldı.', 'Çocuklar sahnede şarkı söyledi.', 'Ben ve arkadaşım festivale gittiler.', 'Sen ve kardeşin bize katılacaksın.'), ['III ve IV', 'I ve II', 'I ve III', 'II ve IV'], ['Doğru: “gittik”, “katılacaksınız” olmalı.', 'İkisi de doğru.', 'I doğru.', 'II doğru.']),
  dMC('varsayma', 'Aşağıdaki cümlelerin hangisinde <b>varsayma</b> anlamı vardır?', ['Diyelim ki festivali bizim okul düzenledi; ilk olarak ne yapardık?', 'Festivale gidersek çok eğleniriz.', 'Festival üç gün sürdü.', 'Festival bittiği için üzüldük.'], ['Doğru: “Diyelim ki” bir durumu var sayar.', 'Şart cümlesi.', 'Bilgi verir.', 'Sebep bildirir.']),
  dMC('gorsel', 'Grafiğe göre konsere katılanların oranı, atölyelere ve sergiye katılanların toplamından ne kadar fazladır?', ['%10', '%20', '%30', 'Eşittir.'], ['Doğru: 40 − (20 + 10) = 10.', 'Hayır.', 'Hayır.', 'Hayır.'], 'Önce iki dilimi topla, sonra konserden çıkar.', bPS('Festivalde katılımcıların tercih ettiği etkinlik (örnek veri, %)', [['Konser', 40], ['Yemek standı', 30], ['Atölyeler', 20], ['Sergi', 10]])),
  dKN('cikarim', bCUM('Uçurtma Festivali', ['Sabah erkenden sahile yüzlerce aile toplandı.', 'Gökyüzü kısa sürede rengârenk uçurtmalarla doldu.', 'Öğleden sonra rüzgâr birden kesildi.', 'Ama çocuklar uçurtmalarıyla sahilde koşarak oyuna devam etti.']), 'Festivalin bir <b>sorunla</b> karşılaştığını gösteren cümle hangisidir? Sorunu seç, sonra cümleye dokun.', ['Rüzgârın kesilmesi', 'Ailelerin toplanması', 'Uçurtmaların uçması', 'Çocukların koşması'], 2, 'Rüzgâr olmadan uçurtma uçmaz; bu bir sorundur.'),
  dAC('varsayma', 'Okulunda bir festival düzenleyeceğini varsay. Varsayma ifadesiyle başlayan, sıralama ifadeleri kullandığın en az üç cümlelik bir plan yaz.', [[2, 'Varsayma', ['diyelim ki', 'farz edelim', 'varsayalim', 'tutalim ki'], 1], [2, 'Plan sırası', ['ilk olarak', 'once', 'sonra', 'ardindan', 'son olarak'], 2], [1, 'Festival', ['festival', 'etkinlik', 'stant', 'konser'], 1]], 'Diyelim ki okulumuzda bir kitap festivali düzenliyoruz. İlk olarak her sınıf bir stant hazırlar. Sonra yazarlarla söyleşi yapılır. Son olarak en çok kitap okuyan sınıfa ödül verilir.')
];

/* ---------- TEMA 6 ---------- */
DERS.t6m1.derin = [
  dMC('metinyapi', 'Bir sporcunun hayatını doğumundan başlayarak yıllara göre anlatan bir metin hangi yapıdadır?', ['Kronolojik (zaman sıralı)', 'Problem-çözüm', 'Karşılaştırma', 'Sınıflama'], ['Doğru: olaylar zaman sırasıyla verilir.', 'Bir sorun ve çözümü anlatılmıyor.', 'İki şey karşılaştırılmıyor.', 'Gruplama yapılmıyor.']),
  dKN('karakter', bCUM('Engel Tanımayan Yüzücü', ['Sümeyye Boyacı, kolları olmadan dünyaya geldi.', 'Küçük yaşta yüzmeye başladı.', 'Her gün saatlerce antrenman yaparak tekniğini geliştirdi.', 'Kazandığı Avrupa şampiyonluğu, azmini bütün dünyaya gösterdi.']), 'Sporcunun başarıya <b>çalışarak</b> ulaştığını gösteren cümle hangisidir? Kanıtı seç, sonra cümleye dokun.', ['Düzenli antrenman yapması', 'Kolları olmadan doğması', 'Küçük yaşta başlaması', 'Şampiyon olması'], 2, 'Her gün saatlerce antrenman yapması emeğini gösterir.'),
  dMC('ikinokta', 'Aşağıdaki cümlelerin hangisinde noktalama işaretleri <b>doğru</b> kullanılmıştır?', ['Yüzücü üç yarışa katıldı: sırtüstü, kelebek ve serbest.', 'Yüzücü: madalyasını ülkesine adadı.', 'Yarış 2018/de yapıldı.', 'Antrenör “Başardın!”: dedi.'], ['Doğru: açıklamadan önce iki nokta.', 'Gereksiz iki nokta.', '“2018’de” olmalı.', 'Gereksiz iki nokta.']),
  dSN('karakter', 'Özellik karakter özelliği mi, dış görünüş mü?', ['Karakter özelliği', 'Dış görünüş'], [['azimli', 0], ['uzun boylu', 1], ['sabırlı', 0], ['kıvırcık saçlı', 1], ['cesur', 0], ['ela gözlü', 1]]),
  dAC('metinyapi', 'Hayran olduğun birinin (bir aile büyüğü, sporcu, bilim insanı…) hayatını <b>zaman sırasına</b> göre anlatan kısa bir paragraf yaz. Başarısını ve bir karakter özelliğini belirt.', [[2, 'Zaman sırası', ['dogdu', 'yasinda', 'yilinda', 'sonra', 'ardindan', 'kucukken', 'cocukken'], 2], [2, 'Başarı', ['basari', 'sampiyon', 'odul', 'kazandi', 'madalya', 'basardi'], 1], [1, 'Karakter', ['azim', 'cesur', 'caliskan', 'sabir', 'kararli'], 1]], 'Dedem 1950 yılında küçük bir köyde doğdu. Çocukken tarlada çalışırken bir yandan da okudu. Sonra öğretmen oldu ve yıllarca köy çocuklarına ders verdi. Emekli olduğunda öğrencileri ona bir ödül verdi. Çalışkan ve sabırlı biri olduğu için herkes onu sever.')
];
DERS.t6m2.derin = [
  dKN('kelimetahmin', bCUM('Dedemin Mızıkası', ['Dedemin sandığında kırmızı, eski bir mızıka buldum.', 'Mızıkayı üfleyince dedemin gözleri buğulandı.', 'Bana gençliğinde bu mızıkayla düğünlerde çaldığını anlattı.', 'O akşam ilk kez dedemin gülerek ağladığını gördüm.']), '“buğulandı” kelimesinin anlamını tahmin etmemizi sağlayan <b>ipucu</b> hangi cümlededir? İpucunu seç, sonra cümleye dokun.', ['Gülerek ağlaması', 'Sandıktan çıkması', 'Düğünlerde çalması', 'Mızıkanın rengi'], 3, 'Dedenin ağlaması, gözlerinin yaşardığını anlatır.'),
  dMC('kelimetahmin', 'Yukarıdaki metinde “gözleri buğulandı” ifadesi hangi anlamda kullanılmıştır?', ['Gözleri yaşardı.', 'Gözlerini kapadı.', 'Gözleri öfkeyle parladı.', 'Uykusu geldi.'], ['Doğru: duygulanıp gözleri dolmuştur.', 'Metne uymaz.', 'Metne uymaz.', 'Metne uymaz.']),
  dSR('metin', 'Öykünün olaylarını serim–düğüm–çözüm sırasına diz.', ['Ali, dedesinin sandığında eski bir mızıka buldu.', 'Mızıkayı çalmayı denedi ama hiç ses çıkaramadı.', 'Dedesi ona nefesini nasıl kullanacağını gösterdi.', 'Ali bayramda dedesiyle birlikte bir türkü çaldı.']),
  dSN('deyim', 'Söz deyim mi, atasözü mü?', ['Deyim', 'Atasözü'], [['gözleri dolmak', 0], ['Davulun sesi uzaktan hoş gelir.', 1], ['içi içine sığmamak', 0], ['Söz ola kese savaşı.', 1], ['kulak kesilmek', 0], ['Ağaç yaşken eğilir.', 1]]),
  dAC('metin', 'Ailende eski bir eşyanın hikâyesini anlatan, serim-düğüm-çözümü olan kısa bir paragraf yaz.', [[2, 'Eşya', ['esya', 'sandik', 'kutu', 'saat', 'fotograf', 'mizika', 'yuzuk', 'kitap', 'eski'], 1], [2, 'Olay akışı', ['bir gun', 'sonra', '=ama', 'birden', 'sonunda', 'o gun'], 2], [1, 'Aile', ['dede', 'nine', 'anne', 'baba'], 1]], 'Ninemin dolabında eski bir cep saati vardı. Bir gün saati elime aldım ama hiç çalışmıyordu. Ninem bunun dedemin hediyesi olduğunu anlattı. Sonunda saati birlikte tamirciye götürdük ve yeniden tıkırdamaya başladı.')
];
DERS.t6m3.derin = [
  dMC('tartisma', 'Bir tartışma metninde <b>karşı görüşe cevap veren</b> cümle hangisidir?', ['Bazıları kazıların eserlere zarar verdiğini düşünür; oysa bilimsel kazılar eserleri korur.', 'Bence arkeoloji çok ilginç bir bilimdir.', 'Perge antik kenti Antalya’dadır.', 'Örneğin kazılarda heykeller bulunur.'], ['Doğru: karşı görüşü belirtip çürütüyor.', 'Görüş cümlesi.', 'Bilgi cümlesi.', 'Örnek cümlesi.']),
  dKN('karakter', bCUM('Toprağın Altındaki Tarih', ['Jale İnan, Türkiye’nin ilk kadın arkeologlarından biridir.', 'Uzun yıllar Antalya’daki Perge antik kentinde kazı yaptı.', 'Sıcak güneşin altında bıkmadan çalışarak pek çok eseri gün ışığına çıkardı.', 'Onun çalışmaları sayesinde bu eserler bugün müzelerde sergilenmektedir.']), 'Jale İnan’ın <b>sabırlı ve kararlı</b> olduğunu gösteren cümle hangisidir? Kanıtı seç, sonra cümleye dokun.', ['Zor şartlarda bıkmadan çalışması', 'İlk kadın arkeologlardan olması', 'Kazının yapıldığı yer', 'Eserlerin müzede olması'], 2, '“Sıcak güneşin altında bıkmadan çalışarak” sabrını gösterir.'),
  dBS('baglac', 'Uygun bağlantı ifadesini seç.', 'Arkeolog çok yorulmuştu, [[yine de|çünkü|bu yüzden]] kazıya devam etti. Toprak çok sertti; [[bu yüzden|örneğin|ama]] fırçalar yerine küçük kazmalar kullanıldı. Kazıda pek çok eser bulundu; [[örneğin|çünkü|oysa]] bir heykel başı ortaya çıkarıldı.', 'yine de (karşıtlık), bu yüzden (sonuç), örneğin (örnek).'),
  dSN('tartisma', 'Tartışma paragrafındaki cümlenin görevini seç.', ['Görüş', 'Gerekçe', 'Karşı görüşe cevap'], [['Bence tarihî eserler bulundukları şehirde sergilenmelidir.', 0], ['Çünkü eser, bulunduğu yerle birlikte anlam kazanır.', 1], ['Bazıları büyük müzelerde daha çok kişinin göreceğini söyler; ancak turistler zaten antik kentleri görmeye gelir.', 2], ['Ayrıca bu durum şehrin turizmine katkı sağlar.', 1]]),
  dAC('tartisma', '“Okullarda arkeoloji kulübü kurulmalı mı?” sorusuna görüşünü, gerekçeni ve karşı görüşe cevabını içeren bir paragraf yaz.', [[2, 'Görüş', ['bence', 'bana gore', 'kurulmali', 'kurulmamali'], 1], [2, 'Gerekçe', ['cunku', 'ayrica', 'nedeni', 'ustelik'], 1], [1, 'Karşı görüş', ['bazilari', 'dusunenler', 'her ne kadar', 'ragmen', 'oysa', 'ancak'], 1]], 'Bence okullarda arkeoloji kulübü kurulmalıdır. Çünkü öğrenciler tarihi yaşayarak öğrenir. Ayrıca kulüp, müze gezileriyle merak duygusunu geliştirir. Bazıları bunun derslerden vakit çalacağını düşünür; oysa kulüpler zaten ders dışı saatlerde yapılır.')
];
DERS.t6m4.derin = [
  dKN('baglanti', bCUM('Piri Reis', ['Piri Reis, 16. yüzyılda yaşamış ünlü bir Osmanlı denizcisi ve haritacısıdır.', 'İlk olarak amcası Kemal Reis’in yanında denizciliği öğrendi.', 'Ardından 1513’te ünlü dünya haritasını çizdi.', 'Ayrıca Kitab-ı Bahriye adlı eserinde Akdeniz kıyılarını ayrıntılı biçimde anlattı.']), '<b>Ekleme</b> işlevli bağlantı ifadesinin kullanıldığı cümle hangisidir? İfadeyi seç, sonra cümleye dokun.', ['Ayrıca', 'İlk olarak', 'Ardından', 'ünlü'], 3, '“Ayrıca” önceki bilgilere yeni bir bilgi ekler.'),
  dMC('ki', 'Aşağıdaki cümlelerin hangisinde “ki”nin yazımı <b>yanlıştır</b>?' + OC('1513’teki harita herkesi şaşırttı.', 'Öyle ayrıntılı çizmiş ki hâlâ incelenir.', 'Biliyor musun ki harita ceylan derisine çizilmiş?', 'Bilki deniz cesurları sever.'), ['Yalnız IV', 'I ve IV', 'II ve III', 'III ve IV'], ['Doğru: bağlaç “ki” ayrı yazılır: Bil ki.', 'I doğru (-ki eki bitişik).', 'İkisi de doğru.', 'III doğru.']),
  dMC('gorsel', 'Tabloya göre Piri Reis’in iki dünya haritası arasında kaç yıl vardır?', ['15', '8', '7', '13'], ['Doğru: 1528 − 1513 = 15.', 'Bu, birinci harita ile Kitab-ı Bahriye arasındaki fark.', 'Bu, Kitab-ı Bahriye ile ikinci harita arasındaki fark.', 'Hayır.'], 'Haritaların yıllarını bul ve çıkar.', bTB('Piri Reis’in eserleri', ['Eser', 'Yıl'], [['Birinci dünya haritası', '1513'], ['Kitab-ı Bahriye (ilk hâli)', '1521'], ['İkinci dünya haritası', '1528']])),
  dMC('cikarim', 'Piri Reis’in kıyıları ayrıntılı anlatan bir kitap yazmasından onunla ilgili hangisi <b>çıkarılabilir</b>?', ['Gözlemlerini kaydeden dikkatli biri olduğu', 'Denizden korktuğu', 'Hiç yolculuk yapmadığı', 'Yalnızca resim yaptığı'], ['Doğru.', 'Tam tersi.', 'Tam tersi.', 'Metinden çıkmaz.']),
  dAC('baglanti', 'Piri Reis hakkında “ilk olarak, ardından, ayrıca, sonuç olarak” gibi bağlantı ifadelerinden <b>en az üçünü</b> kullanarak kısa bir paragraf yaz.', [[3, 'Bağlantı ifadeleri', ['ilk olarak', 'oncelikle', 'ardindan', 'daha sonra', 'ayrica', 'sonuc olarak', 'kisacasi', 'bunun yaninda'], 3], [2, 'Konu', ['piri reis', 'harita', 'deniz'], 1]], 'İlk olarak Piri Reis amcasının yanında denizciliği öğrendi. Ardından 1513’te ünlü dünya haritasını çizdi. Ayrıca Kitab-ı Bahriye adlı eseri yazdı. Sonuç olarak o, Türk denizcilik tarihinin en önemli isimlerinden biridir.')
];
/* ===== Kitapla uyumlu içerik için ortak yardımcılar (5-6-7) ===== */
function dGK(k, q, kat, max, o) { return Object.assign({ t: 'grafikkur', k: k, q: q, kat: kat, max: max }, o || {}); }
function dRS(k, q, ogeler, o) { return Object.assign({ t: 'resim', k: k, q: q, ogeler: ogeler }, o || {}); }
function dBL(k, q, s, sifre, bag, x) { return { t: 'bulmaca', k: k, q: q, s: s, sifre: sifre, bag: bag, x: x }; }
function dKS(k, q, metin, bag, x) { return { t: 'kisa', k: k, q: q, metin: metin, bag: bag, x: x }; }
function dTB(k, q, b, s, bag, x) { return { t: 'tablo', k: k, q: q, b: b, s: s, bag: bag, x: x }; }
function ZOR(q) { q.zorunlu = true; return q; }
function ET(etiket, q) { q.etiket = etiket; return q; }
/* Konu kartı HTML yardımcıları */
function KK(b, h) { return `<div class="kural6"><b class="b">${b}</b>${h}</div>`; }
function OR() { return `<div class="ornek6">${[].slice.call(arguments).map(x => `<div>${x}</div>`).join('')}</div>`; }
function DK(h) { return `<div class="dikkat6">${h}</div>`; }
function TBL(b, s) { return `<table class="kt6"><tr>${b.map(x => `<th>${x}</th>`).join('')}</tr>${s.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`; }
function OZ(h) { return `<div class="ozet6">📌 ${h}</div>`; }
function KART(b, m, h, kontrol) { return { b: b, m: m, h: h, kontrol: kontrol }; }
function KONU(id, a, ik, kartlar, konular) { KONU_DERS[id] = { a: a, ik: ik, kartlar: kartlar }; if (konular && !KONULAR[id]) KONULAR[id] = konular; }
function KONU_EKLE(id, kartlar) { if (KONU_DERS[id]) KONU_DERS[id].kartlar = KONU_DERS[id].kartlar.concat(kartlar); }
/* =====================================================================
   6. SINIF – KİTAPLA UYUMLU İÇERİK · TEMA 1 · METİN 1: Bir Kelime Seyyahı
   Kitaptaki etkinlikler: Hazırlık (harf dizisi), 1. Anlayalım (tahmin),
   2. Anlayalım (akıcı okuma), 3. Anlayalım (kelime bulmacası + şifre),
   4. Anlayalım (konu, D/Y düzeltme), 5. Anlayalım (damgalar, sınıf damgası),
   6-7. Anlayalım (Ortak Sözcüklerimiz – lehçeler tablosu),
   1. Anlatalım (nefes, tekerleme), 2. Anlatalım (virgülün işlevleri),
   3. Anlatalım (paragraf: başlatma-sürdürme-sonlandırma), 4. Anlatalım (ilk harf cümlesi)
   ===================================================================== */
Object.assign(KONULAR, {
  paragrafyaz: { a: 'Paragraf yazma (başlatma, sürdürme, sonlandırma)', g: 'Yazma', kz: 'Yazılarında uygun başlatma, sürdürme ve sonlandırma ifadeleri kullanır.', on: 'Paragrafın giriş, gelişme ve sonuç cümlelerini; “İlk olarak, ayrıca, bunun yanında, sonuç olarak, kısacası” gibi ifadeleri örneklerle tekrar et.' },
  akici: { a: 'Akıcı okuma ve okuma alışkanlıkları', g: 'Okuma', kz: 'Akıcı okur; okurken doğru duruş ve göz-kitap mesafesini korur.', on: 'Kelime gruplarını bir bakışta okumayı, noktalama işaretlerinde uygun duraklamayı ve mırıldanmadan sessiz okumayı çalış.' },
  lehce: { a: 'Türk lehçeleri ve ortak kelimeler', g: 'Söz varlığı', kz: 'Türk lehçelerindeki ortak kelimeleri fark eder.', on: 'Aynı kelimenin Türk lehçelerindeki biçimlerini karşılaştır; ses benzerliklerine dikkat et.' },
  konusma: { a: 'Konuşma: nefes, boğumlama, tekerleme', g: 'Konuşma', kz: 'Konuşmalarında nefesini doğru kullanır, sesleri doğru boğumlar.', on: 'Nefes egzersizlerini ve tekerlemeleri önce yavaş ve doğru, sonra hızlı söyleyerek tekrar et.' }
});

/* ---------- Konu anlatımı: Virgül (tam) ---------- */
KONU('virgul6', 'Virgülün bütün işlevleri', '✒️', [
  KART('Virgül nedir, ne işe yarar?', ['mutlu', 'Virgül, cümlenin içinde kısa bir nefes molasıdır. Yanlış yerde durursak anlam da değişir!'],
    `<p>Virgül (,) cümle içinde <b>kısa bir duraklama</b> gerektiren yerlerde kullanılır. Okurken virgülde kısa durur, sesimizi biraz yükseltip devam ederiz. Nokta cümleyi bitirir; virgül ise cümlenin içinde ögeleri ve sıralı cümleleri birbirinden ayırır.</p>
     ${TBL(['İşaret', 'Okurken', 'Görevi'], [['Nokta (.)', 'Uzun durak, ses alçalır', 'Cümleyi bitirir.'], ['Virgül (,)', 'Kısa durak, ses biraz yükselir', 'Cümle içindeki parçaları ayırır.'], ['Noktalı virgül (;)', 'Virgülden uzun, noktadan kısa durak', 'Virgülle ayrılmış grupları birbirinden ayırır.']])}
     ${OZ('Bu kartlarda virgülün <b>altı temel işlevini</b> öğreneceksin. Her birinin sonunda kısa bir deneme var.')}`),
  KART('1. Eş görevli kelime ve kelime gruplarını ayırma', ['dusun', 'Aynı soruya cevap veren kelimeler eş görevlidir. Aralarına virgül koyarız.'],
    `${KK('Kural', 'Cümlede aynı görevde bulunan (aynı soruya cevap veren) kelime ve kelime grupları virgülle ayrılır.')}
     ${OR('Mahmut<b style="color:var(--pen)">,</b> dedesi<b style="color:var(--pen)">,</b> annesi ve babası avluda oturdu. <small>(Kimler oturdu? → hepsi aynı görevde)</small>', 'Türküler<b style="color:var(--pen)">,</b> maniler<b style="color:var(--pen)">,</b> ninniler dilimizin hazineleridir.', 'Sabah<b style="color:var(--pen)">,</b> öğle<b style="color:var(--pen)">,</b> akşam kelime topladı.')}
     ${DK('Son iki ögenin arasında <b>“ve, ile, veya, ya da”</b> varsa oraya virgül konmaz: <i>kitap, defter <b>ve</b> kalem</i>.')}`,
    { t: 'bosluk', q: 'Virgül gereken yere “,” gerekmeyen yere “–” seç.', metin: 'Kaşgarlı Mahmut ok[[,|–]] kargı[[–|,]] ve kılıç kullanmayı severdi. Sözlüğünde atasözü[[,|–]] deyim[[,|–]] şiir örnekleri vardır.', x: '“ve”den önce virgül konmaz.' }),
  KART('2. Sıralı cümleleri ayırma', ['mutlu', 'Bir işi adım adım anlatan cümleler, virgülle tek cümlede birleşir.'],
    `${KK('Kural', 'Birbiriyle ilgili, art arda sıralanan cümleler (yüklemleri ayrı cümleler) virgülle ayrılır.')}
     ${OR('Her gün sabah erken kalkar<b style="color:var(--pen)">,</b> kahvaltısını yapardı.', 'Umduk<b style="color:var(--pen)">,</b> bekledik<b style="color:var(--pen)">,</b> düşündük.', 'Mahmut kütüphaneye girdi<b style="color:var(--pen)">,</b> kitabı açtı<b style="color:var(--pen)">,</b> cevabı buldu.')}
     ${DK('Her virgülden sonra yeni bir yüklem (iş) gelir. Yüklemleri bul, virgül yerini kendiliğinden göreceksin.')}`,
    { t: 'isaret', q: 'Sıralı cümleleri ayıran virgülden <b>hemen önce</b> gelen yüklemlere dokun.', metin: 'Mahmut eve {koştu,} odasına {girdi,} defterine bilgiyi yazdı.', x: 'koştu, girdi: her biri ayrı bir cümlenin yüklemidir.' }),
  KART('3. Evet, hayır, peki, tamam, haydi… ve hitaplardan sonra', ['dusun', 'Kabul, ret, onay ya da seslenme sözünden sonra kısa bir durak vardır.'],
    `${KK('Kural', 'Cümle başındaki <b>evet, hayır, peki, tamam, olur, haydi, yok</b> gibi kabul, ret, onay ve teşvik bildiren kelimelerden sonra virgül konur.')}
     ${OR('Evet<b style="color:var(--pen)">,</b> dersler başlıyor.', 'Peki<b style="color:var(--pen)">,</b> siz bu durum için ne düşünürsünüz?', 'Haydi<b style="color:var(--pen)">,</b> kelime avına çıkalım!')}
     ${KK('Hitaplar', 'Bir kişiye seslenme sözlerinden (hitaplardan) sonra da virgül konur:')}
     ${OR('Sevgili arkadaşlar<b style="color:var(--pen)">,</b> sözlük haftası başlıyor.', 'Dedeciğim<b style="color:var(--pen)">,</b> bugün neyi fark ettim biliyor musun?')}`,
    { t: 'isaret', q: 'Hangi kelimelerden <b>sonra</b> virgül unutulmuş? Dokun.', metin: '{Tamam} birlikte çalışalım. {Haydi} sözlükleri açalım. {Hayır} bu kelimeyi daha önce duymadım. Sözlük çok kalın.', x: 'Tamam (onay), Haydi (teşvik), Hayır (ret).' }),
  KART('4. Özne olan zamirden sonra (O, Bu, Şu…)', ['dusun', 'Bu virgül anlamı korur. Koymazsak cümle bambaşka bir şey söyleyebilir!'],
    `${KK('Kural', 'Cümlenin öznesi olan <b>o, bu, şu</b> gibi zamirlerden sonra, karışıklığı önlemek için virgül konur.')}
     ${OR('O<b style="color:var(--pen)">,</b> Türkçenin zenginliklerini bilen biriydi. <small>(O kişi biriydi)</small>', 'Bu<b style="color:var(--pen)">,</b> benim gibi yazarlar için hiç kolay olmaz. <small>(Bu durum kolay olmaz)</small>')}
     ${TBL(['Virgülsüz', 'Virgüllü', 'Fark'], [['<i>O kitabı okudu.</i>', '<i>O, kitabı okudu.</i>', 'Virgülsüzde “o” kitabı niteler (o kitap); virgüllüde “o” okuyan kişidir.'], ['<i>Bu yol uzun.</i>', '<i>Bu, yolu uzattı.</i>', 'Virgül, “bu”nun tek başına özne olduğunu gösterir.']])}`,
    { t: 'mc', q: '“O ( ) şiiri ezbere okudu.” cümlesinde “O” şiiri okuyan kişiyi gösteriyorsa ayraçla gösterilen yere ne gelmelidir?', o: ['Virgül', 'Hiçbir işaret', 'Nokta', 'İki nokta'], ox: ['Doğru: özne olan zamirden sonra virgül.', 'Bu durumda “o şiir” anlamı çıkar.', 'Cümle bitmiyor.', 'Açıklama yapılmıyor.'] }),
  KART('5. Ara sözleri ayırma ve 6. Alıntı cümlesinden sonra', ['mutlu', 'Cümlenin arasına sokulan açıklamalar iki virgül arasında durur.'],
    `${KK('Ara söz', 'Cümlenin akışını kesen açıklama sözleri iki virgül (ya da iki kısa çizgi) arasına alınır.')}
     ${OR('Kaşgarlı Mahmut<b style="color:var(--pen)">,</b> Türkçenin ilk sözlüğünü yazan bilgin<b style="color:var(--pen)">,</b> Türk boylarını gezdi.')}
     ${KK('Alıntı cümlesi', 'Tırnak içine alınmayan alıntı cümlelerinden sonra virgül konur.')}
     ${OR('Ne diye durdun ki şimdi<b style="color:var(--pen)">,</b> diye sordu arkadaşı.', 'Seni çok özledim<b style="color:var(--pen)">,</b> dedi dedesi.')}
     ${DK('Tırnak içindeki alıntıdan sonra virgül <b>konmaz</b>: “Buldum!” dedi.')}
     ${OZ('<b>Hatırla:</b> 1) eş görevliler 2) sıralı cümleler 3) evet/hayır/hitap 4) özne olan zamir 5) ara söz 6) tırnaksız alıntı.')}`,
    { t: 'sinif', q: 'Virgülün cümledeki işlevini seç.', sut: ['Eş görev', 'Sıralı cümle', 'Evet/hitap', 'Zamir özne', 'Alıntı'], s: [['Kalem, silgi ve defter aldım.', 0], ['Kapıyı açtı, içeri girdi.', 1], ['Peki, yarın görüşürüz.', 2], ['O, sözlüğü dikkatle okudu.', 3], ['Geç kaldım, dedi Mahmut.', 4]] })
], KONULAR.virgul);

/* ---------- Konu anlatımı: Paragraf yazma ---------- */
KONU('paragrafyaz', 'Paragraf yazma: başlat, sürdür, sonlandır', '🧱', [
  KART('Paragraf nedir?', ['dusun', 'Paragraf, tek bir ana düşünce etrafında birleşen cümleler topluluğudur.'],
    `<p>Paragraf, bir yazının <b>tek bir düşünceyi</b> anlatan en küçük bölümüdür. Yeni paragrafa satır başından, biraz içeriden başlanır.</p>
     ${TBL(['Bölüm', 'Görevi', 'Kullanılan ifadeler'], [['Giriş (başlatma)', 'Konuyu tanıtır, okurun ilgisini çeker.', 'İlk olarak, öncelikle, … hiç düşündünüz mü?, bir gün…'], ['Gelişme (sürdürme)', 'Düşünceyi açıklar, örnek ve ayrıntı verir.', 'Ayrıca, bunun yanında, örneğin, sonra, üstelik, öte yandan'], ['Sonuç (sonlandırma)', 'Düşünceyi toparlar, ana fikri vurgular.', 'Sonuç olarak, kısacası, özetle, bu nedenle, nihayet']])}
     ${DK('Bir paragrafta <b>konudan sapan</b> cümle olmamalıdır. Her cümle ana düşünceye hizmet etmeli.')}`,
    { t: 'sinif', q: 'İfade paragrafın hangi bölümünde kullanılır?', sut: ['Başlatma', 'Sürdürme', 'Sonlandırma'], s: [['İlk olarak', 0], ['Bunun yanında', 1], ['Kısacası', 2], ['Hiç düşündünüz mü?', 0], ['Örneğin', 1], ['Sonuç olarak', 2]] }),
  KART('Hedef kitleye göre yazmak', ['mutlu', 'Kime yazdığını bilirsen kelimelerini de ona göre seçersin.'],
    `<p>Yazmaya başlamadan önce üç soruyu cevapla: <b>Konum ne? Kime yazıyorum? Nerede yayımlanacak?</b></p>
     ${TBL(['Hedef kitle', 'Dikkat edilecekler'], [['Okula başlamamış çocuklar', 'Kısa cümleler, somut örnekler, eğlenceli benzetmeler'], ['Türkçe öğrenen yabancılar', 'Yaygın kelimeler, açık anlatım, gerekirse kelimenin anlamı'], ['Sınıf arkadaşların', 'Samimi ama özenli bir dil, ilgi çekici örnekler']])}
     ${OR('<b>Çocuklar için:</b> Kelimeler minik kuşlar gibidir; her gün birini yakalayıp kafesine, yani defterine koy!', '<b>Yabancılar için:</b> “Göz” kelimesinden “gözlük” (göz için araç) kelimesi türer. Türkçede ekler yeni kelimeler yapar.')}`,
    { t: 'mc', q: '“Okula henüz başlamamış çocuklar” için yazılan bir paragrafta hangisi <b>uygun değildir</b>?', o: ['Uzun, terimlerle dolu cümleler kurmak', 'Somut örnekler vermek', 'Kısa cümleler kullanmak', 'Eğlenceli benzetmeler yapmak'], ox: ['Doğru: bu okur kitlesi için ağır olur.', 'Uygun.', 'Uygun.', 'Uygun.'] })
], KONULAR.paragrafyaz);

/* ---------- Konu anlatımı: Akıcı okuma ---------- */
KONU('akici', 'Akıcı okuma ve okuma alışkanlıkları', '👀', [
  KART('Akıcı okumanın 4 anahtarı', ['mutlu', 'Akıcı okur doğru, uygun hızda ve anlamını vurgulayarak okur.'],
    `${TBL(['Anahtar', 'Ne demek?', 'Nasıl çalışırım?'], [['Doğruluk', 'Kelimeleri eksiksiz, yanlış okumadan okumak', 'Zor kelimeleri önce hecele, sonra bütün oku.'], ['Hız', 'Konuşur gibi, ne çok yavaş ne çok hızlı', 'Kelime gruplarını tek bakışta okumayı dene.'], ['Prozodi (vurgu-tonlama)', 'Noktalama işaretlerine uygun ses ve duraklama', 'Soru cümlesinde sesini yükselt, noktada dur.'], ['Anlama', 'Okuduğunu anlamak', 'Paragraf sonlarında “Ne anlattı?” diye sor.']])}
     ${KK('Okuma duruşu', 'Dik ve rahat otur; kitap ile göz arasında 30-35 cm olsun; sessiz okurken mırıldanma, fısıldama.')}
     ${KK('Göz egzersizleri', 'Başını oynatmadan gözlerinle sağa-sola, yukarı-aşağı bak; havaya “0” ve yatay “8” çiz. 15’er saniye uygula.')}`,
    { t: 'dy', q: 'Akıcı okumayla ilgili ifadeleri değerlendir.', m: [['Sessiz okurken dudaklarımızı kıpırdatmalıyız.', false, 'Mırıldanmak okumayı yavaşlatır.'], ['Noktalama işaretleri okurken nerede duracağımızı gösterir.', true], ['Kelimeleri tek tek hecelemek en akıcı okumadır.', false, 'Kelime gruplarını bütün olarak okumalıyız.'], ['Kitap ile göz arası yaklaşık 30-35 cm olmalıdır.', true]] })
], KONULAR.akici);

/* ---------- DERS: Bir Kelime Seyyahı ---------- */
(function () {
  const D = DERS.t1m1;
  D.kart = ['virgul6', 'paragrafyaz', 'akici', 'kelimeanlam'];
  const LEHCE = bTB('Ortak sözcüklerimiz (Latin harfleriyle)', ['Türkiye Türkçesi', 'Azerbaycan', 'Türkmen', 'Kazak', 'Kırgız'], [['göz', 'göz', 'göz', 'köz', 'köz'], ['kitap', 'kitab', 'kitap', 'kitap', 'kitep'], ['su', 'su', 'suw', 'su', 'suu'], ['yol', 'yol', 'ýol', 'jol', 'jol']]);
  const SEYYAH = bCUM('Bir Kelime Seyyahı’ndan', ['Mahmut meraklı bir çocuktu.', 'Aklına takılan soruların cevabını bulamadığı gece sabahı zor ederdi.', 'Bir gün tepük oynarken oyunun adının “tepmek” fiilinden geldiğini fark etti.', 'Bu bilgiyi unutmamak için koşa koşa eve gelip hazine sandığına yazdı.', 'Dedesi onu alnından öpüp birlikte fidan dikmeyi teklif etti.']);
  D.etkinlik = [
    ET('🟢 Hazırlık', dAC('sozvar', '<b>Hazırlık:</b> Kitapta “DİLİMİZ” kelimesinin harfleriyle Türkçenin zenginliğini gösteren kelimeler buldun. Şimdi <b>T-Ü-R-K-Ç-E</b> harflerinin her biriyle başlayan, dilimizin zenginliğini anlatan birer kelime ya da kelime grubu yaz. Her birini <b>yeni satıra</b> yaz.', [[3, 'Harflerle başlayan satırlar', ['^(^|\\n)\\s*T', '^(^|\\n)\\s*[ÜU]', '^(^|\\n)\\s*R', '^(^|\\n)\\s*K', '^(^|\\n)\\s*[ÇC]', '^(^|\\n)\\s*E'], 5], [2, 'Dille ilgili kelimeler', ['turku', 'ninni', 'mani', 'masal', 'deyim', 'ataso', 'kelime', 'soz', 'tekerleme', 'bilmece', 'efsane', 'ezgi', 'roman', 'cumle', 'ses', 'edebiyat', 'cok anlam', 'konus'], 3]], 'Türküler\nÜnlü şairlerimizin şiirleri\nRenkli deyimler\nKoşmalar ve maniler\nÇocuk tekerlemeleri\nEfsaneler')),
    ET('1. Anlayalım', dTH('tahmin', bCUM('Durak 1', ['Mahmut, medreseden çıktıktan sonra arkadaşlarıyla tepük oynamaya gitmişti.', 'Bir süre oynadıktan sonra aklına bir soru takıldı.']), 'Okumayı burada durdurduğunu düşün. Mahmut’un aklına takılan soru ne olabilir?', ['Oyunun adının nereden geldiği', 'Eve ne zaman döneceği', 'Hangi takımın kazanacağı', 'Topun neden yuvarlak olduğu'], 'Metnin başında Mahmut’un “neden ve niçinleri araştırmayı” sevdiği söylenir. Bu ipucu tahminini güçlendirir.')),
    ET('1. Anlayalım', dKN('tahmin', SEYYAH, 'Tahminini kontrol et: Mahmut’un odasına <b>telaşla</b> girmesinin metindeki gerçek sebebi nedir? Sebebi seç, sonra metinde kanıt cümlesine dokun.', ['Öğrendiği bilgiyi unutmadan yazmak istemesi', 'Annesine kızmış olması', 'Dersine geç kalması', 'Oyunda yenilmesi'], 3, '“Aklımdan gitmesin diye koşa koşa geldim, yazdım.” sözü bunu doğrular.')),
    ET('2. Anlayalım', dSN('akici', 'Kitapta akıcı okuma uygulamaları yaptın. Aşağıdaki davranışlar akıcı okumayı nasıl etkiler?', ['Akıcı okumayı geliştirir', 'Akıcı okumayı engeller'], [['Noktalama işaretlerinde uygun yerde durmak', 0], ['Kelimeleri tek tek hecelemek', 1], ['Kelime gruplarını tek bakışta okumak', 0], ['Sessiz okurken mırıldanmak', 1], ['Aynı satıra sık sık geri dönmek', 1], ['Göz kaslarını egzersizle çalıştırmak', 0], ['Kitaba çok yakından bakmak', 1]])),
    ET('3. Anlayalım', ZOR(dBL('sozvar', 'Metinde geçen kelimeleri tanımlarından ve harf ipuçlarından bul. Sarı kutulardaki harfler sırayla Mahmut’un doğduğu şehrin adını verecek!', [['Bir kimsenin değerini, başarısını beğenerek kabul etme.', 'TAKDİR', [0, 5]], ['Bir yapının ortasında kalan, üstü açık, duvarla çevrili alan.', 'AVLU', [3]], ['Acele eden, heyecanlı, tedirgin.', 'TELAŞLI', [0, 6]], ['“Seyyah” kelimesinin Türkçe karşılığı.', 'GEZGİN', [1, 5]], ['Bir işi sonuna kadar götürme kararlılığı, güçlü istek.', 'AZİM', [3]], ['Bir kimsenin çocuğunun çocuğu.', 'TORUN', [0]]], [2, 0, 4, 0, 0, 2], null, 'Şifre: KAŞGAR. Kaşgarlı Mahmut adını doğduğu şehirden alır.'))),
    ET('4. Anlayalım', dMC('anafikir', '“Bir Kelime Seyyahı” metninin <b>konusu</b> aşağıdakilerden hangisidir?', ['Mahmut’un kelimelerin kaynağına duyduğu merak', 'Karahanlı Devleti’nin kuruluşu', 'Tepük oyununun kuralları', 'Mahmut’un savaşçılık eğitimi'], ['Doğru: olaylar bu merak etrafında gelişir.', 'Yalnızca arka plan bilgisi.', 'Oyun yalnızca olayın başladığı yer.', 'Metnin sonunda kısaca geçer.'])),
    ET('4. Anlayalım', dDY('unsur', 'Metne göre ifadeleri değerlendir.', [['Mahmut cevabını bulamadığı soruları ertesi gün sorabileceği kişilere sorardı.', true], ['Mahmut’un annesi Rabia Hanım, tanınmış bir âlimin kızıydı.', true], ['Mahmut ilimle uğraşır, ata binmeyi ve ok kullanmayı hiç sevmezdi.', false, 'Ata binmeyi, kargı ve ok kullanmayı da çok severdi.'], ['Karahanlı Devleti İslamiyeti resmen kabul eden ilk Türk devletidir.', true], ['Dedesi Mahmut’u ödül olarak ata bindirmeye götürdü.', false, 'Birlikte fidan dikmeyi teklif etti.']])),
    ET('4. Anlayalım', dKS('unsur', 'Yanlış bilgileri düzelterek boşlukları yaz.', 'Mahmut ilimle uğraştığı gibi ata binmeyi, kargı ve [[ok|oku]] kullanmayı da severdi. Dedesi onu ödüllendirmek için birlikte [[fidan|fidan dikmeyi|ağaç]] dikmeyi teklif etti. Mahmut kelimelerle ilgili bilgileri [[hazine sandığına|sandığına|hazine sandığı]] saklardı.')),
    ET('5. Anlayalım', ZOR(dTB('cikarim', 'Kitapta damgaları ipuçlarından bulmuştun. Şimdi dört arkadaşın sınıf için tasarladığı damgaları ipuçlarından bul ve tabloda işaretle.', ['☀️ Güneş', '🌙 Hilal', '⛰️ Dağ', '🌊 Dalga'], [['Ece', 2], ['Arda', 0], ['Zeynep', 3], ['Mert', 1]], bCUM('İpuçları', ['Arda’nın damgası gökyüzünde gündüz görülür.', 'Ece denize hiç gitmemiştir ve damgası gökyüzünde değildir.', 'Mert’in damgası gece parlar.', 'Zeynep’in damgası suyla ilgilidir.']), 'Arda: güneş (gündüz). Mert: hilal (gece). Zeynep: dalga (su). Ece: kalan dağ.'))),
    ET('6. Anlayalım', dTH('lehce', bAF('linear-gradient(135deg,#1565c0,#11857f)', '🌍', 'İzleme içeriği', 'Ortak Sözcüklerimiz, Ortak Dilimiz', 'Görselde farklı ülkelerden çocuklar aynı kelimeyi söylüyor.'), 'Başlıktan ve görselden hareketle bu içeriğin konusunu tahmin et.', ['Türk lehçelerinde ortak kullanılan kelimeler', 'Yabancı dil öğrenmenin yolları', 'Dünyanın en kalabalık şehirleri', 'Sözlük nasıl yazılır?'], 'İpucu: “ortak sözcük” ve “ortak dil” ifadeleri.')),
    ET('7. Anlayalım', ZOR(dTB('lehce', 'Tabloyu incele. Hangi lehçelerde kelimenin yazımı Türkiye Türkçesiyle <b>aynıdır</b>? İşaretle.', ['Azerbaycan', 'Türkmen', 'Kazak', 'Kırgız'], [['göz', 0, 1], ['kitap', 1, 2], ['su', 0, 2], ['yol', 0]], LEHCE, 'Tabloda satır satır karşılaştır: harfi harfine aynı olanları işaretle.'))),
    ET('1. Anlatalım', dSR('konusma', 'Kitaptaki “balon” nefes egzersizinin adımlarını doğru sıraya diz.', ['Dik ve rahat bir pozisyonda otur.', 'Elinde dev bir balon olduğunu hayal et.', 'Burnundan derin bir nefes alıp karnını şişir.', 'Nefesi ağzından yavaşça vererek balonu şişir.'])),
    ET('1. Anlatalım', dAC('konusma', 'Kitapta Ç ve Ş harfleriyle tekerleme yazdın. Şimdi <b>K</b> harfiyle başlayan en az dört kelimenin bulunduğu bir tekerleme yaz ve sesli, önce yavaş sonra hızlı söyle.', [[3, 'K ile başlayan en az 4 kelime', ['~(?:(?:^|\\s)k[^\\s]*[\\s\\S]*?){4}'], 1], [2, 'Tekerleme uzunluğu', ['~(\\S+\\s+){5,}'], 1]], 'Kırk kedi kırık kepçeyle kırmızı kirazları kaptı.')),
    ET('2. Anlatalım', dSN('virgul', 'Virgüllerin hangi işlevde kullanıldığını seçerek cümleleri grupla.', ['Eş görevli ögeler', 'Sıralı cümleler', 'Evet/peki/hitap', 'Özne olan zamir'], [['Bu, herkes için zor bir soruydu.', 3], ['Kitap okudu, not aldı, uyudu.', 1], ['Evet, sözlüğü buldum.', 2], ['Elma, armut, ayva topladık.', 0], ['O, kelimelerin peşindeydi.', 3], ['Dedeciğim, bak ne buldum!', 2], ['Kapıyı açtı, dışarı çıktı.', 1]])),
    ET('2. Anlatalım', dBS('virgul', 'Virgül gereken yere “,” gerekmeyen yere “–” seç.', 'Peki[[,|–]] bu kelime nereden gelmiş? O[[,|–]] her kelimenin kökünü araştırırdı. Sözlükte deyimler[[,|–]] atasözleri[[–|,]] ve şiirler vardır. Mahmut koştu[[,|–]] eve girdi[[,|–]] bilgiyi yazdı.', 'Peki’den sonra, özne zamirden sonra, eş görevlilerde (“ve”den önce değil), sıralı cümlelerde virgül.')),
    ET('2. Anlatalım', dAC('virgul', 'Virgülün öğrendiğin işlevlerinden <b>üçünü</b> gösteren üç cümle yaz: biri eş görevli kelimelerle, biri sıralı cümlelerle, biri “evet/peki/hayır” ile.', [[2, 'Evet/peki/hayır + virgül', ['~(evet|peki|hayır|tamam|haydi|olur),'], 1], [2, 'Virgüllü sıralama', ['~,[^,.!?]+,'], 1], [1, 'En az üç cümle', ['^[.!?][^.!?]+[.!?][^.!?]+[.!?]'], 1]], 'Annem pazardan elma, armut ve ayva aldı. Eve geldim, çantamı bıraktım, ödevimi yaptım. Evet, yarın kütüphaneye gideceğim.')),
    ET('4. Anlatalım', dAC('sozvar', 'Kitapta adının ilk harfiyle kelimeler yazıp arkadaşının kelimelerinden cümle kurdun. Şimdi şu <b>S</b> kelimelerinin en az beşini kullanarak anlamlı tek bir cümle yaz: <i>sabah, sincap, sessizce, sarı, simit, saklamak</i>', [[4, 'Kelimeleri kullandın (en az 5)', ['sabah', 'sincap', 'sessiz', 'sari', 'simi', 'sakla'], 5], [1, 'Tek ve anlamlı cümle', ['^^[^.!?]+[.!?]\\s*$'], 1]], 'Sabah sarı sincap, sessizce simidin yarısını ağacın kovuğunda saklamak istedi.'))
  ];
  D.gorev = [{ ad: 'Görev: Ortak Kelimeler Dedektifi', bag: LEHCE, adimlar: [
    dTB('lehce', 'Tablodaki her kelimenin yazımının Türkiye Türkçesiyle aynı olduğu lehçeleri işaretle.', ['Azerbaycan', 'Türkmen', 'Kazak', 'Kırgız'], [['göz', 0, 1], ['kitap', 1, 2], ['su', 0, 2], ['yol', 0]]),
    dGK('lehce', 'İşaretlediğin bilgilere göre her lehçede yazımı Türkiye Türkçesiyle <b>aynı olan</b> kelime sayısını gösteren grafiği oluştur.', [['Azerbaycan', 3], ['Türkmen', 2], ['Kazak', 2], ['Kırgız', 0]], 4, { birim: 'kelime', eksen: 'Kelime sayısı', basliklar: ['Lehçelere göre yazımı aynı kelime sayısı', 'Lehçelerin konuşulduğu ülke sayısı', 'En çok okunan kitaplar'] }),
    dMC('lehce', 'Oluşturduğun grafiğe göre aşağıdakilerden hangisi <b>söylenebilir</b>?', ['Tablodaki kelimelerin yazımı Azerbaycan Türkçesinde Türkiye Türkçesine en çok benzemektedir.', 'Kırgız Türkçesinde bu kelimeler hiç kullanılmaz.', 'Türkmen ve Kazak Türkçesinde hiçbir kelime aynı yazılmaz.', 'Bütün lehçelerde dört kelime de aynı yazılır.'], ['Doğru: 3 kelimeyle en yüksek sütun.', 'Kullanılır ama farklı yazılır (köz, kitep, suu, jol).', 'İkisinde de 2 kelime aynı.', 'Hayır.']),
    dKS('lehce', 'Tablodan yararlanarak boşlukları doldur.', 'Kazak Türkçesinde “göz” kelimesi [[köz]] biçiminde, Kırgız Türkçesinde “su” kelimesi [[suu]] biçiminde yazılır.'),
    dAC('lehce', 'Bu tablo ve grafik, Türk lehçeleri hakkında sana ne düşündürdü? Bir <b>çıkarım</b> cümlesi yaz ve bir kanıtla destekle.', [[3, 'Çıkarım (ortak kök, benzerlik)', ['ortak', 'benz', 'akraba', 'ayni', 'kok', 'yakin'], 1], [2, 'Kanıt (tablodan örnek)', ['goz', 'koz', 'kitap', 'kitep', '=su', 'suu', 'yol', 'jol'], 1]], 'Türk lehçeleri aynı kökten gelen akraba dillerdir; örneğin “göz” kelimesi Kazakçada “köz” olarak yalnızca bir sesi değişerek yaşar.')
  ] }];
  D.uret = [
    ZOR(dRS('anafikir', '🎨 “Bir Kelime Seyyahı” metninin <b>ana fikrini</b> anlatan bir resim oluştur.', [['📚', 'kitaplar', true], ['🔍', 'büyüteç', true], ['🧒', 'meraklı çocuk', true], ['📦', 'hazine sandığı', true], ['⚽', 'top', null], ['🌳', 'fidan', null], ['🍕', 'pizza', false], ['📱', 'tablet', false], ['🏎️', 'yarış arabası', false], ['🌙', 'ay', null]], { zemin: ['oda', 'gok', 'gece'], c: [[3, 'Ana fikir: merak, araştırma, öğrenme', ['merak', 'arastir', 'ogren', 'bilgi', 'kelime', 'soru'], 1]], m: 'Merak eden, araştırır ve öğrenir', en: 6 })),
    dRS('cikarim', '🛡️ Kitapta sınıfınız için bir damga tasarladın. Şimdi sınıfının özelliklerini anlatan bir <b>sınıf amblemi</b> oluştur ve ona bir slogan yaz.', [['📖', 'okuma', null], ['🤝', 'dostluk', null], ['⭐', 'başarı', null], ['🎵', 'müzik', null], ['⚽', 'spor', null], ['🌱', 'doğa', null], ['💡', 'fikir', null], ['🎨', 'sanat', null]], { zemin: ['sinif', 'gok'], c: [[3, 'Slogan', ['~\\S+\\s+\\S+'], 1]], basSoru: 'Ambleminin altına sınıfını anlatan bir slogan yaz:', m: '6/A: Okuyan, paylaşan, üreten sınıf!' })
  ];
  D.yazmalar = [{ baslik: '🧳 Ben bir kelime seyyahıyım', tur: 'bilgi', gorev: 'Bir kelime seyyahı olduğunu düşün. Nerelere gider, hangi kelimeleri toplardın? Hedef kitleni seç ve <b>başlatma, sürdürme, sonlandırma</b> ifadeleri kullanarak bir paragraf yaz.',
    adimlar: ['Konunu belirle: kelime seyyahlığı mı, kelime madeni mi?', 'Hedef kitleni seç ve ona göre kelime seç.', 'Başlatma ifadesiyle ilgi çek.', 'Sürdürme ifadeleriyle en az iki örnek kelime ve yolculuk anlat.', 'Sonlandırma ifadesiyle toparla.'],
    plan: { okurSoru: 'Hedef kitlen kim?', okur: [['Türkçe öğrenen yabancılar', 'Açık, yaygın kelimeler'], ['Okula başlamamış çocuklar', 'Kısa, eğlenceli cümleler'], ['Sınıf arkadaşlarım', 'Samimi, ilgi çekici']], soru: 'Yolculuğunda hangi kelimeleri toplayacaksın?', fikir: ['Ninemin köyündeki eski kelimeler', 'Türkülerdeki kelimeler', 'Pazar yerinde duyduğum sözler', 'Başka lehçelerdeki ortak kelimeler', 'Deyimler ve atasözleri', 'Yeni türetilen kelimeler'], en: 2 },
    taslak: { min: 70, cumle: 5, kelimeler: ['ilk olarak', 'ayrıca', 'bunun yanında', 'örneğin', 'sonuç olarak', 'kısacası'], kelAd: 'Başlatma/sürdürme/sonlandırma ifadeleri', kelEn: 3, baslatici: ['İlk olarak', 'Bunun yanında', 'Örneğin', 'Kısacası'] },
    ozk: ['Hedef kitleme uygun kelimeler seçtim.', 'Başlatma, sürdürme ve sonlandırma ifadeleri kullandım.', 'Virgülleri doğru yerde kullandım.', 'Paragrafım tek bir ana düşünce etrafında.'],
    model: 'Bir kelime seyyahı olsaydım ilk olarak ninemin köyüne giderdim. Orada “gümüldemek” gibi şehirde artık duymadığımız kelimeleri toplardım. Bunun yanında türkülerin peşine düşer, “gönül, yâr, sıla” kelimelerini defterime yazardım. Ayrıca Azerbaycan’a gider, “göz” ve “yol” kelimelerinin orada da aynı yazıldığını görürdüm. Kısacası kelimeler, bizi birbirimize bağlayan köprülerdir.' }];
})();
/* =====================================================================
   6. SINIF – KİTAPLA UYUMLU · TEMA 1 · METİN 2: Türkçenin Beyliği
   Kitap: Hazırlık (parça-bütün), 1-2. Anlayalım (bağlamdan anlam, Bakraç, sözlük),
   3. Anlayalım (gruplama, anahtar kelime), 4. Anlayalım (kelime tablosu, dil-gönül),
   5. Anlayalım (Lafla Peynir Gemisi Yürür mü? – hikâye unsurları),
   1. Anlatalım (hız, şiddet, ton), 2. Anlatalım (etkili ifade, yansıma, söz varlığı),
   3. Anlatalım (sevgi sözleri), 4. Anlatalım (yabancı kelimelere Türkçe karşılık yarışması),
   5-6. Anlatalım (virgül: alıntı ve konuşma çizgisi), 7. Anlatalım (de/da),
   Birlikte Uygulayalım: açıklayıcı metin yapısı (Karagöz, Gözü Boynuz İzi Yaldız, Tonyukuk, Güzel Türkçemiz)
   ===================================================================== */
Object.assign(KONULAR, {
  baglamanlam: { a: 'Bağlamdan anlam tahmini ve sözlük kullanımı', g: 'Söz varlığı', kz: 'Bilmediği kelimelerin anlamını bağlamdan tahmin eder, sözlükten doğrular.', on: 'Bilmediğin kelimenin önündeki ve arkasındaki cümlelere bak; kelimenin kökünü ve eklerini incele; tahminini sözlükten kontrol et.' },
  aciklayici: { a: 'Açıklayıcı metin yapısı (tanıtım, açıklama, sonuç)', g: 'Metin yapısı', kz: 'Açıklayıcı metinlerin bölümlerini belirler, bilgileri grafik düzenleyicilerle görselleştirir.', on: 'Metinde konunun tanıtıldığı, örneklerle açıklandığı ve özetlendiği bölümleri ayır; önemli bilgileri tabloya ya da kavram haritasına yerleştir.' },
  tonlama: { a: 'Vurgu, tonlama, ses hızı ve şiddeti', g: 'Konuşma', kz: 'Konuşmasında sesini duruma uygun hız, şiddet ve tonda kullanır.', on: 'Aynı cümleyi farklı durumlara (haber, öğüt, şiir, duyuru) göre farklı hız ve tonda okuyarak çalış.' },
  dede6: { a: '“de/da” bağlacı ile “-de/-da” ekinin yazımı', g: 'Yazım', kz: 'Bağlaç olan “de/da”yı ayrı, hâl eki olan “-de/-da”yı bitişik yazar.', on: 'Cümleden çıkar: anlam bozulmuyorsa bağlaçtır ve ayrı yazılır. Kelimeye “-te/-ta” olarak da gelebiliyorsa ektir ve bitişik yazılır.' }
});

KONU('baglamanlam', 'Bilmediğin kelimenin anlamını bulma', '🔎', [
  KART('Bağlam ipuçları', ['dusun', 'Bilmediğin bir kelimeyle karşılaşınca hemen sözlüğe koşma: önce dedektif ol!'],
    `<p><b>Bağlam</b>, bir kelimenin içinde bulunduğu cümle ve çevresidir. Bağlam, kelimenin anlamı hakkında bize ipuçları verir.</p>
     ${TBL(['İpucu türü', 'Nasıl görünür?', 'Örnek'], [['Tanım ipucu', 'Kelimenin anlamı hemen yanında açıklanır.', 'Salyangozun <b>kavkı</b>sı, yani sırtındaki kabuğu…'], ['Eş anlam ipucu', 'Yakın anlamlı bir kelime kullanılır.', 'Esnaf <b>lonca</b> denen birliklerde, yani meslek topluluklarında toplanırdı.'], ['Zıt anlam ipucu', '“ama, oysa” ile karşıtı verilir.', 'Can <b>gidici</b>, ama gönül <b>kalıcı</b>.'], ['Örnek ipucu', 'Kelimenin örnekleri sıralanır.', '<b>Zanaatçılar</b>: demirciler, dokumacılar, semerciler…'], ['Kök-ek ipucu', 'Tanıdık bir kök fark edilir.', '<b>belge+geçer</b> → belge geçiren makine (faks)']])}`,
    { t: 'mc', q: '“Dedem <b>heybesini</b> omzuna attı; bir gözüne ekmeğini, öbür gözüne peynirini koydu.” Bu cümleye göre “heybe” nedir?', o: ['İki gözlü, omuza ya da hayvan sırtına atılan torba', 'Bir çeşit şapka', 'Yemek pişirilen kap', 'Ekmek fırını'], ox: ['Doğru: “iki göz” ve “omzuna attı” ipuçları.', 'Omza atılmaz, içine yiyecek konmaz.', 'Taşınmaz, omza atılmaz.', 'Omza atılamaz.'] }),
  KART('Sözlüğü doğru kullanmak', ['mutlu', 'Tahminini sözlükle kontrol et; tahmin + sözlük = sağlam öğrenme.'],
    `<p>Sözlükte kelimeler <b>alfabetik sırayla</b> dizilir. Bir madde başında şunlar bulunur:</p>
     ${TBL(['Bölüm', 'Ne anlatır?'], [['Madde başı', 'Aranan kelime (koyu yazılır).'], ['Köken', 'Kelimenin hangi dilden geldiği (Ar., Fr., Far.…).'], ['Tür', 'isim, sıfat, fiil, zarf…'], ['Anlamlar', 'Numaralı sırayla: 1. gerçek anlam, 2. mecaz anlam…'], ['Örnek cümle', 'Kelimenin kullanıldığı cümle, yazarıyla.'], ['Birleşik kelime, deyim', 'Kelimeyle kurulan kalıplar (dil dökmek, dil bağı…).']])}
     ${DK('Sözlükte kelimenin <b>kök</b> hâlini ara: “heybesini” değil “heybe”, “tutundu” değil “tutunmak”.')}
     ${KK('Sözlük türleri', 'Genel sözlük (Güncel Türkçe Sözlük), eş anlamlılar sözlüğü, deyimler ve atasözleri sözlüğü, yazım kılavuzu, terim sözlükleri, iki dilli sözlükler, tarama ve derleme sözlükleri (eski ve yöresel kelimeler).')}`,
    { t: 'sira', q: 'Kelimeleri sözlükte yer alacakları sıraya diz.', o: ['bağa', 'beylik', 'gönül', 'heybe', 'töre'] })
], KONULAR.baglamanlam);

KONU('aciklayici', 'Açıklayıcı metin yapısı', '🗂️', [
  KART('Açıklayıcı metin nedir?', ['dusun', '“Neden, nasıl, ne işe yarar?” sorularının cevabı açıklayıcı metinlerdedir.'],
    `<p>Açıklayıcı metinler bir konuda <b>bilgi vermek</b>, bir işin <b>nasıl yapılacağını</b> göstermek ya da bir durumun <b>neden önemli</b> olduğunu anlatmak için yazılır.</p>
     ${KK('Nerelerde karşılaşırız?', 'Ders kitapları, ansiklopediler, kullanım kılavuzları, dilekçeler, haber metinleri, duyuru ve ilanlar, güvenilir internet siteleri ve bloglar.')}
     ${TBL(['Bölüm', 'Ne yapılır?', 'İpucu ifadeler'], [['1. Tanıtım', 'Konu genel hatlarıyla tanıtılır, temel bilgiler verilir.', '… denir, … olarak bilinir, … nedir?'], ['2. Açıklama / Detaylandırma', 'Konu ayrıntılandırılır; örnek, tanım, karşılaştırma, sayısal veri kullanılır; gerekiyorsa alt başlıklar açılır.', 'örneğin, ayrıca, bunun yanında, … ise'], ['3. Sonuç', 'Ana fikir özetlenir, önemli noktalar yeniden hatırlatılır.', 'kısacası, sonuç olarak, işte bu yüzden']])}`),
  KART('Bilgiyi görselleştir', ['mutlu', 'Bilgiyi tabloya ya da kavram haritasına koyarsan aklında kalır.'],
    `<p>Açıklayıcı bir metni okurken önemli bilgileri bir <b>grafik düzenleyiciye</b> yerleştir:</p>
     ${TBL(['Düzenleyici', 'Ne zaman kullanılır?'], [['Kavram haritası', 'Bir kavramın özelliklerini göstermek için (merkezde konu, kollarda özellikler)'], ['Tablo', 'Birkaç şeyi aynı ölçütlere göre karşılaştırmak için'], ['Zaman çizelgesi', 'Tarih sırasına göre olayları göstermek için'], ['Venn şeması', 'İki şeyin ortak ve farklı yönlerini göstermek için']])}
     ${OR('<b>Örnek (Karagöz):</b> Merkez: Karagöz oyunu → Türü: gölge oyunu · Baş kişiler: Karagöz (saf, dobra), Hacivat (bilgili, süslü konuşan) · Amacı: eğlendirmek, Türkçeyi sevdirmek · Konular: günlük hayattan')}`,
    { t: 'sinif', q: 'Hangi bilgi için hangi düzenleyici daha uygundur?', sut: ['Zaman çizelgesi', 'Venn şeması', 'Kavram haritası'], s: [['Orhon Yazıtlarının dikiliş yılları (720, 732, 735)', 0], ['Salyangoz ile sümüklüböceğin benzer ve farklı yönleri', 1], ['Karagöz oyununun özellikleri', 2], ['Türk Dil Kurumunun kuruluşundan bugüne önemli olaylar', 0]] })
], KONULAR.aciklayici);

KONU('dede6', '“de/da” mı, “-de/-da” mı?', '🔤', [
  KART('İki “de” var!', ['dusun', 'Biri bağlaçtır, ayrı yazılır; diğeri ektir, bitişik yazılır.'],
    `${TBL(['', 'Bağlaç “de/da”', 'Hâl eki “-de/-da/-te/-ta”'], [['Yazımı', '<b>Ayrı</b> yazılır.', '<b>Bitişik</b> yazılır.'], ['Ses uyumu', 'de / da (asla “te, ta” olmaz)', '-de, -da, -te, -ta'], ['Anlamı', '“dahi, bile, ayrıca, de… de…” anlamı katar.', 'Bulunma (nerede? kimde? ne zaman?) bildirir.'], ['Çıkarınca', 'Cümlenin anlamı bozulmaz, yalnızca bir anlam azalır.', 'Cümle bozulur.'], ['Örnek', 'Dedem türküler <b>de</b> söyledi.', 'Kitap<b>ta</b> güzel bilmeceler var.']])}
     ${KK('Anlam farkı', '“O akşam dedem türküler söyledi.” → yalnızca türkü söyledi.<br>“O akşam dedem türküler <b>de</b> söyledi.” → başka şeyler yaptı, <b>ayrıca</b> türkü söyledi.')}
     ${DK('Bağlaç “de” kendinden önceki kelimeye uyar ama <b>asla “te” olmaz</b>: “Kitap <b>da</b> aldı.” (Kitap ta ✗)')}`,
    { t: 'sinif', q: 'Altı çizili “de/da” bağlaç mı, ek mi?', sut: ['Bağlaç (ayrı)', 'Ek (bitişik)'], s: [['Öğretmen kitap <u>da</u> hediye etmiş.', 0], ['Kitap<u>ta</u> bilmeceler var.', 1], ['Türkülerde neşe <u>de</u> var.', 0], ['Çarşı<u>da</u> esnaf toplandı.', 1], ['Sen <u>de</u> gel.', 0], ['Konya<u>da</u> davul dövüldü.', 1]] }),
  KART('Kesme işareti ve “de”', ['mutlu', 'Özel isme gelen ek kesmeyle ayrılır; bağlaç ise zaten ayrıdır.'],
    `${OR('Konya’<b>da</b> okuntu çıkarıldı. <small>(ek, özel isimde kesme ile)</small>', 'Konya <b>da</b> Karaman <b>da</b> Selçuklu kentiydi. <small>(bağlaç, ayrı)</small>', 'Annem <b>de</b> geldi. <small>(✗ Annem’de)</small>')}
     ${DK('Bağlaç olan “de”den önce kesme işareti <b>konmaz</b>: “Ali de” doğru, “Ali’de” ise “Ali’nin yanında” demektir!')}`,
    { t: 'bosluk', q: 'Doğru yazımı seç.', metin: 'Selçuklu kentlerinde çini [[de|’de|-de]] kırıldı. [[Kayseri’de|Kayseri de|Kayserid’e]] eski bir medrese gördük. Babam [[da|’da|ta]] bu yolculuğa katıldı.', x: '“çini de” (bağlaç), “Kayseri’de” (ek), “Babam da” (bağlaç).' })
], KONULAR.dede6);

KONU('tonlama', 'Sesimizi kullanmak: hız, şiddet, ton', '🎙️', [
  KART('Konuşmanın ses ayarları', ['mutlu', 'Aynı cümle farklı tonla söylenince bambaşka bir duygu taşır.'],
    `${TBL(['Ayar', 'Ne demek?', 'Ne zaman?'], [['Hız', 'Sözcükleri ne kadar çabuk söylediğimiz', 'Önemli yerlerde yavaşla; heyecanlı anlarda hızlan.'], ['Şiddet', 'Sesin yüksekliği (fısıltı – normal – yüksek)', 'Kalabalığa duyuruda yüksek; sırda fısıltı.'], ['Ton', 'Sesimizdeki duygu (ciddi, neşeli, öğüt verir gibi…)', 'Konuya ve dinleyiciye göre seçilir.'], ['Vurgu', 'Bir kelimeyi öne çıkarmak', 'Cümlede önemli olan kelimeye basılır.'], ['Durak', 'Kısa ya da uzun duraklama', 'Virgülde kısa, noktada uzun durulur.']])}
     ${OR('<b>Haber spikeri:</b> ciddi, net, anlaşılır.', '<b>Yaşlı bilge:</b> sakin, vurgulu, öğüt verir gibi.', '<b>Şair:</b> duygulu, yavaş, anlamı hissettirerek.', '<b>Duyuru yapan kişi:</b> yüksek, güçlü, dikkat çekici.')}`,
    { t: 'eslestir', q: 'Durumu, uygun ses kullanımıyla eşleştir.', c: [['Kütüphanede arkadaşına bir şey sormak', 'Fısıltıyla, yavaş'], ['Okul bahçesinde tören duyurusu yapmak', 'Yüksek ve güçlü sesle'], ['Bir şiiri sınıfta okumak', 'Duygulu ve yavaş'], ['Hava durumunu haber olarak sunmak', 'Ciddi, net ve anlaşılır']] })
], KONULAR.tonlama);

(function () {
  const D = DERS.t1m2;
  D.kart = ['baglamanlam', 'aciklayici', 'dede6', 'tonlama'];
  const KABUK = bCUM('Her Kabuğun Bir Adı Var', ['Türkçede her şeyin üstünü örten tabakaya “kabuk” demek kolaydır.', 'Oysa dilimizde pek çok kabuğun kendine özgü bir adı vardır.', 'Örneğin salyangozun kabuğuna “kavkı”, kaplumbağanın kabuğuna “bağa” denir.', 'İpekböceğinin kabuğu “koza”, böcek kabuğu “kitin”, ağaç kabuğu ise “kışır”dır.', 'Kısacası her şeye “kabuk” demek, kelime hazinemizi farkında olmadan yoksullaştırır.']);
  const PEYNIR = bMET('Lafla Peynir Gemisi Yürümez', 'Çok eski zamanlarda bir liman kentinde, gemisini peynirle doldurup uzak bir ülkeye götürmek isteyen bir tüccar yaşarmış.', 'Tüccar kahvede oturup herkese gemisinin ne kadar hızlı olduğunu, peynirlerini nasıl satacağını, ne kadar zengin olacağını anlatıp durmuş. Günler geçmiş, gemi limandan bir adım bile kıpırdamamış.', 'Sonunda yaşlı bir kayıkçı yanına gelmiş: “Evladım, ne yelken açtın ne de dümene geçtin. Lafla peynir gemisi yürümez!” demiş.', 'Utanan tüccar hemen tayfasını toplamış, yelkenleri açmış. O günden beri iş yapmadan yalnızca konuşanlara bu söz söylenir olmuş.');
  D.etkinlik = [
    ET('🟢 Hazırlık', dMC('anlam', '<i>Kitap isem sayfamsın, satır satır dizili<br>Bahçe isem gülümsün, dalında gizli</i><br>Bu dizelerde “kitap-sayfa” ve “bahçe-gül” arasında hangi ilişki kurulmuştur?', ['Parça-bütün', 'Zıtlık', 'Problem-sonuç', 'Karşılaştırma'], ['Doğru: sayfa kitabın, gül bahçenin bir parçasıdır.', 'Zıt anlam yok.', 'Sorun yok.', 'İki şey kıyaslanmıyor.'])),
    ET('🟢 Hazırlık', dSN('anlam', 'Kavram çiftleri arasındaki ilişkiyi seç.', ['Parça-bütün', 'Zıtlık', 'Sebep-sonuç'], [['dal – ağaç', 0], ['gece – gündüz', 1], ['yağmur – sel', 2], ['tekerlek – bisiklet', 0], ['can gidici – gönül kalıcı', 1], ['ders çalışmak – başarı', 2]])),
    ET('1. Anlayalım', dKN('baglamanlam', bCUM('Köy Pazarında', ['Ninem süt sağmaya giderken elinde bakırdan, kulplu bir kap taşırdı.', 'Bu kabın adı “güğüm”dü.', 'Sütle doldurduğu güğümü ağır olduğu için iki eliyle taşırdı.', 'Pazarda güğümler parıl parıl sıralanırdı.']), '“Güğüm” kelimesinin anlamını tahmin etmemizi sağlayan en güçlü ipucu hangi cümlededir? İpucunun türünü seç, sonra cümleye dokun.', ['Tanım ipucu: neyden yapıldığı ve nasıl bir şey olduğu', 'Zıt anlam ipucu', 'Kök-ek ipucu', 'Örnek ipucu'], 0, 'İlk cümle kabın malzemesini (bakır) ve biçimini (kulplu) verir.')),
    ET('2. Anlayalım', dES('baglamanlam', 'Metinde geçen kelimeleri bağlamdan tahmin et ve anlamlarıyla eşleştir.', [['töre', 'Toplumda uyulması beklenen gelenek ve kurallar'], ['oba', 'Göçebe ailelerin oluşturduğu topluluk, büyük çadır'], ['lonca', 'Esnaf ve zanaatçıların meslek birliği'], ['ant içmek', 'Yemin etmek'], ['bezek', 'Süs, nakış'], ['kırım', 'Çok sayıda canlının öldürülmesi, kıyım']])),
    ET('2. Anlayalım', dSN('baglamanlam', 'Bilmediğin bir kelimenin anlamını bulurken hangi davranışlar işe yarar?', ['İşe yarar', 'İşe yaramaz'], [['Kelimenin önündeki ve arkasındaki cümleleri okumak', 0], ['Kelimeyi hiç düşünmeden atlamak', 1], ['Tanıdık bir kök olup olmadığına bakmak', 0], ['Tahminimi sözlükten kontrol etmek', 0], ['Kelimeyi kökü yerine ekli hâliyle sözlükte aramak', 1], ['Metindeki görsellerden ipucu almak', 0]])),
    ET('3. Anlayalım', dSN('anahtar', 'Kelimeleri bir arada olma gerekçelerine göre grupla.', ['Yurt / vatan', 'Meslekler (esnaf)', 'Zaman', 'Dil becerileri'], [['toprak', 0], ['demirci', 1], ['geçmiş', 2], ['konuşma', 3], ['anayurt', 0], ['semerci', 1], ['yarın', 2], ['okuma', 3], ['dokumacı', 1]])),
    ET('3. Anlayalım', dCK('anahtar', '“Türkçenin Beyliği” metninin içeriğini <b>en iyi yansıtan</b> anahtar kelimeleri işaretle.', ['gönül', 'dil', 'birlik', 'töre', 'çini', 'davul', 'kervan'], [0, 1, 2, 3], ['Metnin “gönül çağı” vurgusu.', 'Türkçe, metnin ana konusu.', 'Dil ve gönül bağıyla birlik.', 'Türklüğü ayakta tutan üç dal içinde.', 'Ayrıntı.', 'Yalnızca bir olayda geçer.', 'Ayrıntı.'])),
    ET('4. Anlayalım', dSN('kelimeanlam', '“Gönül” kelimesiyle ilgili ifadeleri doğru sütuna yerleştir.', ['Eş / yakın anlamlı', 'Deyim', 'Çağrıştırdığı']), ),
    ET('4. Anlayalım', dAC('anafikir', 'Metinde “gönül” ile “dil” arasında nasıl bir ilgi kurulmuştur? Metinden bir kanıtla açıkla.', [[3, 'İlgi: birlikte milleti ayakta tutmaları', ['birlik', 'bag', 'birlikte', 'beraber', 'ayakta', 'direnc', 'kurtar', 'dayan'], 2], [2, 'Kanıt', ['karamanoglu', 'heybe', 'saray dili', 'carsi dili', 'gonul dali', 'gonul baginin', 'dil ve gonul'], 1]], 'Metne göre dil ile gönül birlikte Türk halkını ayakta tutmuştur. Karamanoğlu Mehmet Bey de dil ve gönül bağının birliğine inanıp Türkçeyi devlet dili yapmıştır.')),
    ET('5. Anlayalım', dHR('unsur', 'hikaye', '', 'Hikâyenin unsurlarını kutulara yerleştir.', ['Zaman|⏳=Çok eski zamanlar', 'Yer|📍=Bir liman kenti', 'Kahramanlar|👥=Tüccar ve yaşlı kayıkçı', 'Olay|⚡=Konuşmakla yetinen tüccarın gemisinin kıpırdamaması'], ['Günümüz', 'Bir dağ köyü', 'Kaptan ve balıkçı'], PEYNIR)),
    ET('5. Anlayalım', dAC('cikarim', 'Hikâye deniz kıyısında değil de bir <b>dağ köyünde</b> geçseydi olay örgüsü nasıl değişirdi? Sözün kendisi de değişir miydi? Açıkla.', [[3, 'Olay örgüsünün değişmesi', ['gemi', 'kervan', 'araba', 'katir', 'esek', 'at', 'yol', 'yuk'], 1], [2, 'Gerekçe', ['cunku', 'olmadigi', 'olmazdi', 'yerine', 'deniz yok', 'liman yok'], 1]], 'Dağ köyünde deniz olmadığı için tüccar peynirlerini gemiyle değil katır kervanıyla taşımak isterdi. Bu yüzden söz de belki “Lafla peynir kervanı yürümez.” biçiminde ortaya çıkardı.')),
    ET('1. Anlatalım', dES('tonlama', '“Bugünden sonra divanda, dergâhta, mecliste ve meydanda Türkçeden başka dil kullanılmayacaktır.” cümlesini farklı kişiler okuyor. Kişiyi uygun okuma biçimiyle eşleştir.', [['Haber spikeri', 'Ciddi, net, anlaşılır'], ['Yaşlı bir bilge', 'Sakin, vurgulu, öğüt verir gibi'], ['Bir şair', 'Duygulu, yavaş, anlamı hissettirerek'], ['Meydanda ferman okuyan tellal', 'Yüksek, güçlü, dikkat çekici']])),
    ET('1. Anlatalım', dMC('tonlama', 'Bu fermanı okurken anlamı en çok vurgulamak için hangi bölüm <b>yavaş ve vurgulu</b> okunmalıdır?', ['Türkçeden başka dil kullanılmayacaktır', 'Bugünden sonra', 'divanda, dergâhta', 'mecliste ve meydanda'], ['Doğru: fermanın asıl hükmü bu bölümdedir.', 'Giriş bölümü, normal hızda okunabilir.', 'Sıralama; ritimle okunur.', 'Sıralama; ritimle okunur.'])),
    ET('2. Anlatalım', dBS('yansima', 'Cümleleri daha etkili kılan ifadeyi seç.', 'Top cama çarpınca cam [[şangırdayarak kırıldı|kırıldı|bozuldu]]. Ocaktaki süt [[fokur fokur kaynıyordu|ısınıyordu|duruyordu]]. Kar suyuyla beslenen dere [[çağıl çağıl akıyordu|akıyordu|vardı]]. Kapı rüzgârda [[gıcırdayarak açıldı|açıldı|hareket etti]].', 'Yansıma kelimeler ve ikilemeler anlatımı canlandırır.')),
    ET('2. Anlatalım', dAC('sozvar', 'Bir doğa olayını (fırtına, yağmur, kar, sel…) anlatan üç dört cümle yaz. Anlatımında en az bir <b>ikileme</b>, bir <b>yansıma</b> kelime ve bir <b>deyim</b> kullan.', [[2, 'İkileme', ['~(\\S+) \\1', 'yavas yavas', 'sakir sakir', 'carsaf carsaf', 'damla damla', 'buz gibi'], 1], [2, 'Yansıma', ['sakir', 'gurul', 'sirildi', 'siril', 'ugul', 'catir', 'sangir', 'hisir', 'pit pit', 'tip tip', 'vizil', 'gumbur'], 1], [1, 'Deyim', ['bardaktan bosanir', 'iliklerine', 'goz gozu gormuyor', 'tepe taklak', 'kiyamet kopuyor', 'firtina kopar', 'ortalik birbirine', 'yerle bir'], 1]], 'Akşamüstü gök gürültüsüyle birlikte yağmur bardaktan boşanırcasına yağmaya başladı. Damlalar camlara pıt pıt vuruyordu. Sokaklardan çağıl çağıl sular akıyor, rüzgâr uğulduyordu.')),
    ET('3. Anlatalım', dAC('sozvar', 'Ailende ya da arkadaşların arasında kullanılan <b>sevgi sözlerinden</b> (kuzum, gülüm, balım, dostum…) en az ikisini kullanarak bu sözlerin sende uyandırdığı duyguyu anlatan iki üç cümle yaz.', [[3, 'Sevgi sözleri', ['kuzum', 'gulum', 'balim', 'canim', 'yavrum', 'dostum', 'kardesim', 'aslanim', 'bir tanem', 'guzelim', 'kizim', 'oglum', 'tatlim', 'ciger'], 2], [2, 'Duygu', ['mutlu', 'sevinc', 'guven', 'sicak', 'sevildig', 'huzur', 'deger', 'sevgi'], 1]], 'Ninem bana her sabah “Günaydın kuzum!” der. Arkadaşım Ece de bana “dostum” diye seslenir. Bu sözleri duyunca kendimi sevilmiş ve güvende hissederim.')),
    ET('4. Anlatalım', dKS('yabanci', '🏆 “Dilimiz Türkçe” yarışması! Yabancı kelimelerin Türkçe karşılıklarını yaz.', '<b>e-mail</b> → [[e-posta|eposta|elektronik posta]] · <b>laptop</b> → [[dizüstü bilgisayar|dizüstü]] · <b>screenshot</b> → [[ekran görüntüsü|ekran resmi]] · <b>smartphone</b> → [[akıllı telefon]] · <b>password</b> → [[şifre|parola]]', null, 'Kitaptaki yarışmada da “belgegeçer, uçangöz, fare” gibi karşılıkları öğrendin.')),
    ET('4. Anlatalım', dMC('yabanci', 'Türkçemiz kelime türetmeye çok elverişlidir. “Faks” makinesine “belgegeçer” denmesi gibi, aşağıdakilerden hangisi <b>Türkçe kökler ve eklerle</b> türetilmiş bir karşılıktır?', ['Uçangöz (drone)', 'Mouse', 'Star', 'Hashtag'], ['Doğru: uç-an + göz.', 'İngilizce.', 'İngilizce (yıldız).', 'İngilizce (etiket).'])),
    ET('5-6. Anlatalım', dSN('virgul', 'Renkli virgül hangi amaçla kullanılmış?', ['Tırnaksız alıntıdan sonra', 'Konuşma çizgisinden sonraki alıntının bitiminde', 'Konuşmadan önceki ifadenin sonunda'], [['Bu masalı çok severim<b style="color:var(--pen)">,</b> dedi ninem.', 0], ['— Hangi türküyü söyleyelim<b style="color:var(--pen)">,</b> diye sordu.', 1], ['Kapıyı açtı. Kardeşine<b style="color:var(--pen)">,</b><br>— Haydi gel, dedi.', 2], ['Kelimeler yolculuk eder<b style="color:var(--pen)">,</b> diyor yazar.', 0], ['— Sözlüğü getirdin mi<b style="color:var(--pen)">,</b> dedi öğretmen.', 1], ['Dedesine döndü. Ona<b style="color:var(--pen)">,</b><br>— Bugün bir şey buldum, dedi.', 2]])),
    ET('5. Anlatalım', dBS('virgul', 'Anlamı korumak için virgül gereken yere “,” gerekmeyen yere “–” seç.', 'Türkçe dersini severim[[,|–]] demiş. Kütüphaneye uğramayı unutmayın[[,|–]] diyerek sınıftan çıktı. Ninesine[[,|–]]<br>— Yarın da masal anlatacak mısın[[,|–]] diye sordu.', 'Tırnaksız alıntıdan sonra, konuşmadan önce ve konuşma çizgisinden sonraki alıntının bitiminde virgül konur.')),
    ET('7. Anlatalım', dMC('dede6', '“O akşam dedem türküler <b>de</b> söylemişti.” cümlesindeki “de”, cümleye nasıl bir anlam katmıştır?', ['Dedenin türkü söylemenin yanında başka şeyler de yaptığını', 'Türkülerin nerede söylendiğini', 'Dedenin türkü söylemeyi sevmediğini', 'Türkülerin hüzünlü olduğunu'], ['Doğru: “ayrıca, dahi” anlamı katar.', 'Bulunma anlamı ekle verilir.', 'Böyle bir anlam yok.', 'Böyle bir anlam yok.'])),
    ET('7. Anlatalım', dIS('dede6', 'Bağlaç olan “de/da”ları <b>yanlış</b> yazılmış (bitişik ya da kesmeli) kelimelere dokun.', 'Konya’da güzel bir çarşı vardı. Çarşıda esnaf toplandı, {dokumacılarda} geldi. {Annem’de} bu hikâyeyi bilir. Kitapta bilmeceler de var.', '“dokumacılar da” ve “Annem de” ayrı yazılmalı. “Çarşıda” ve “Kitapta” ise hâl eki aldığı için bitişik ve doğrudur.')),
    ET('Birlikte Uygulayalım', dKN('aciklayici', KABUK, 'Bu açıklayıcı metnin <b>sonuç</b> bölümü hangi cümledir? Bölümü seç, sonra cümleye dokun.', ['Sonuç', 'Tanıtım', 'Açıklama / detaylandırma', 'Başlık'], 4, '“Kısacası” ile metnin ana fikri özetleniyor.')),
    ET('Birlikte Uygulayalım', dHR('aciklayici', 'kavram', 'Karagöz oyunu', 'Karagöz oyunu hakkındaki bilgileri kavram haritasına yerleştir.', ['Türü=Gölge oyunu', 'Karagöz=Saf, dobra, iyi kalpli', 'Hacivat=Bilgili, süslü konuşan', 'Amacı=Eğlendirmek, Türkçeyi sevdirmek'], ['Kukla oyunu', 'Kaba ve kötü niyetli'], bMET('Karagöz', 'Karagöz, perdeye yansıtılan deri tasvirlerle oynanan bir gölge oyunudur. Oyunun iki baş kişisi vardır: Saf, içi dışı bir, dobra ve iyi kalpli Karagöz ile okumuş, süslü sözler kullanan, bilgili Hacivat.', 'Oyunun amacı seyirciyi eğlendirmek, günlük dertlerinden uzaklaştırmak ve kelime oyunlarıyla Türkçeyi sevdirmektir.'))),
    ET('Birlikte Uygulayalım', dES('sozvar', 'Kabukları kendi adlarıyla eşleştir.', [['Salyangoz kabuğu', 'kavkı'], ['Kaplumbağa kabuğu', 'bağa'], ['İpekböceğinin kabuğu', 'koza'], ['Ağaç kabuğu', 'kışır'], ['Böcek kabuğu', 'kitin'], ['Tahıl tanesinin kabuğu', 'kapçık']])),
    ET('Birlikte Uygulayalım', dSR('aciklayici', 'Kitaptaki açıklayıcı metinlerde geçen olayları bir zaman çizelgesine yerleştirir gibi eskiden yeniye sırala.', ['Tonyukuk Yazıtı dikildi (720).', 'Kül Tigin Yazıtı dikildi (732).', 'Bilge Kağan Yazıtı dikildi (735).', 'Karamanoğlu Mehmet Bey Türkçe fermanını yayımladı (1277).', 'Türk Dil Kurumu kuruldu (1932).']))
  ];
  /* 4. Anlayalım sınıflandırma ögeleri */
  D.etkinlik[7].s = [['yürek', 0], ['gönül almak', 1], ['sevgi', 2], ['kalp', 0], ['gönlü kırılmak', 1], ['dostluk', 2]];
  D.gorev = [{ ad: 'Görev: Kelime Hazinemizi Koruyalım', bag: KABUK, adimlar: [
    dES('sozvar', 'Metne göre kabukları adlarıyla eşleştir.', [['Salyangoz kabuğu', 'kavkı'], ['Kaplumbağa kabuğu', 'bağa'], ['İpekböceğinin kabuğu', 'koza'], ['Ağaç kabuğu', 'kışır']]),
    dSN('siniflama', 'Kabuk adlarını, ait oldukları canlıya göre sınıflandır.', ['Bitki kabuğu', 'Hayvan kabuğu'], [['kışır', 0], ['kavkı', 1], ['kapçık', 0], ['bağa', 1], ['koza', 1], ['kırış (meyve kabuğu)', 0]]),
    dGK('gorsel', 'Bir sınıfta 30 öğrenciye “Bu kelimeyi biliyor musun?” diye soruldu. Bilenlerin sayısı: <b>kabuk 30, koza 18, bağa 6, kavkı 3</b>. Bu verilerle sütun grafiğini oluştur.', [['kabuk', 30], ['koza', 18], ['bağa', 6], ['kavkı', 3]], 30, { adim: 3, birim: 'öğrenci', eksen: 'Bilen öğrenci', basliklar: ['Kabuk adlarını bilen öğrenci sayısı', 'Kabuk türlerinin ağırlığı', 'Sınıftaki öğrencilerin yaşları'], ipz: 'Bir basamak 3 öğrenci. 3 = 1 basamak, 6 = 2 basamak…' }),
    dMC('cikarim', 'Oluşturduğun grafik, metindeki hangi düşünceyi <b>destekler</b>?', ['Her şeye “kabuk” demek kelime hazinemizi yoksullaştırır.', 'Salyangoz ile sümüklüböcek aynı hayvandır.', 'Kabuklar hayvanları korur.', 'İpekböceği koza örer.'], ['Doğru: herkes “kabuk”u biliyor ama özel adları az kişi biliyor.', 'Metinde bu yanlış bir inanç olarak geçer.', 'Doğru bir bilgi ama grafikle ilgisi yok.', 'Grafikle ilgisi yok.']),
    dAC('sozvar', 'Sınıfında bu kelimeleri yaygınlaştırmak için ne yapardın? İki öneri yaz ve bu kelimelerden ikisini öneri cümlelerinde kullan.', [[3, 'Öneriler', ['meli', 'mali', 'abilir', 'ebilir', 'oneri', 'yapalim', 'hazirla', 'asalim', 'oyun', 'pano', 'afis'], 2], [2, 'Kelimeleri kullandın', ['kavki', 'baga', 'koza', 'kisir', 'kitin', 'kapcik', 'kiris'], 2]], 'Sınıf panosuna “Bugünün kelimesi” köşesi açılabilir; ilk gün “kavkı” kelimesini resimle asabiliriz. Ayrıca teneffüste bir kelime avı oyunu oynayıp “bağa” gibi kelimeleri kullananlara puan verebiliriz.')
  ] }];
  D.uret = [ZOR(dRS('anafikir', '🎨 “Türkçenin Beyliği” metninin ana fikrini (dil ve gönül birliğinin bir milleti ayakta tutması) anlatan bir resim oluştur.', [['🤝', 'birlik', true], ['🗣️', 'Türkçe konuşan insanlar', true], ['📜', 'Türkçe fermanı', true], ['❤️', 'gönül', true], ['🏰', 'kale', null], ['🐎', 'at', null], ['🍦', 'dondurma', false], ['🎮', 'oyun konsolu', false], ['🚀', 'roket', false]], { zemin: ['koy', 'sehir', 'gok'], c: [[3, 'Ana fikir', ['dil', 'gonul', 'birlik', 'turkce', 'bir arada'], 2]], m: 'Dil bir, gönül bir, millet bir', en: 6 }))];
  D.yazmalar = [
    { baslik: '🎭 Karagöz ile Hacivat: “Uçangöz mü, Dıron mu?”', tur: 'tiyatro', gorev: 'Karagöz ile Hacivat arasında geçen kısa bir tiyatro sahnesi yaz. Hacivat yabancı bir kelime (drone, laptop, selfie…) kullansın, Karagöz yanlış anlasın, sonunda ikisi Türkçe karşılığında anlaşsın.',
      adimlar: ['Kişileri ve dekoru yaz.', 'Hacivat yabancı kelimeyi kullansın.', 'Karagöz kelimeyi komik biçimde yanlış anlasın.', 'Türkçe karşılık bulunarak sorun çözülsün.', 'Hareketleri yay ayraç içinde göster.'],
      plan: { soru: 'Sahnende hangi ögeler olacak?', fikir: ['Hacivat’ın süslü konuşması', 'Karagöz’ün yanlış anlaması', 'Bir kelime oyunu', 'Türkçe karşılığın bulunması', 'Seyirciye bir selam', 'Komik bir hareket (yay ayraç içinde)'], en: 3 },
      taslak: { min: 55, cumle: 6, kelimeler: ['Karagöz', 'Hacivat', 'Türkçe'], kelAd: 'Kişiler ve konu', kelEn: 3, baslatici: ['KİŞİLER: Karagöz, Hacivat', 'DEKOR: ', 'HACİVAT: (süslü bir edayla) ', 'KARAGÖZ: (şaşkınlıkla) '] },
      ozk: ['Her konuşmayı kişi adı ve iki noktayla başlattım.', 'Hareketleri yay ayraç içinde yazdım.', 'Yabancı kelimenin Türkçe karşılığını sahnede kullandım.', 'Komik bir yanlış anlama kurdum.'],
      model: 'KİŞİLER: Karagöz, Hacivat<br>DEKOR: Bir mahalle meydanı<br>HACİVAT: (gökyüzünü göstererek) Yâr-ı vefakârım, bak bak, semada bir dıron uçuyor!<br>KARAGÖZ: (şaşkınlıkla) Ne dedin, ne dedin? Diren mi? Kim direniyor?<br>HACİVAT: Dıron, dıron! Hani kamerası olan uçan alet.<br>KARAGÖZ: (gülerek) Hacivat, onun güzelim bir adı var: uçangöz! Uçar, bakar, görür.<br>HACİVAT: (başını sallar) Haklısın Karagözüm, Türkçemiz varken eğri yollara ne hacet.' },
    { baslik: '🗂️ Bir kelimenin hikâyesi (açıklayıcı metin)', tur: 'bilgi', gorev: 'Sevdiğin ya da merak ettiğin bir kelimeyi (göz, bağa, belgegeçer, heybe…) anlatan <b>tanıtım – açıklama – sonuç</b> bölümlerinden oluşan kısa bir açıklayıcı metin yaz.',
      adimlar: ['Tanıtım: Kelimeyi tanıt, ne anlama geldiğini söyle.', 'Açıklama: Kökünü, türeyen kelimeleri ya da örnek cümleleri ver.', 'Sonuç: Bu kelimeyi neden önemsediğini özetle.'],
      plan: { soru: 'Açıklama bölümünde neler kullanacaksın?', fikir: ['Kelimenin tanımı', 'Kökü ve türeyen kelimeler', 'Örnek cümle', 'Bir deyim ya da atasözü', 'Başka lehçelerdeki biçimi', 'Kelimeyle ilgili bir anı'], en: 3 },
      taslak: { min: 60, cumle: 4, kelimeler: ['denir', 'örneğin', 'ayrıca', 'kısacası', 'sonuç olarak'], kelAd: 'Açıklayıcı metin ifadeleri', kelEn: 2 },
      ozk: ['Metnim tanıtım, açıklama ve sonuç bölümlerinden oluşuyor.', 'En az bir örnek verdim.', 'Bilgi verdim, kişisel yorumu sona sakladım.', '“de/da”ları doğru yazdım.'],
      model: '“Göz” görme organımıza verilen addır. Bu kelimeden pek çok yeni kelime türemiştir. Örneğin göze takılan araca “gözlük”, bir şeyi dikkatle izleyen kişiye “gözcü”, dikkatli inceleme işine “gözlem” denir. Ayrıca “göz atmak, göz kulak olmak” gibi deyimler de vardır. Kısacası “göz” kelimesi, Türkçenin kelime türetme gücünü gösteren güzel bir örnektir.' }
  ];
})();
/* =====================================================================
   6. SINIF – KİTAPLA UYUMLU · TEMA 1 · METİN 3: Türküz, Türkçe Konuşuruz (şiir)
   Kitap: Hazırlık (lehçelerde aynı cümle, Türkçenin coğrafyası), 1. Anlayalım (şiir-düzyazı, dize, dörtlük, ahenk),
   2. Anlayalım (dörtlük özellikleri tablosu), 3. Anlayalım (Yapay kelimeler haberi), 4. Anlayalım (konu, cümle-dize eşleştirme),
   1. Anlatalım (Ben kimim? tanıtıcı konuşma), 2. Anlatalım (deyim çemberi, doğaçlama), 3. Anlatalım (“mı, mi, mu, mü”),
   4. Anlatalım (küçük sözlük), 5. Anlatalım (alfabe bulutu ile yazı)
   Not: Kitaptaki şiir telifli olduğu için çalışmalar, aynı yapıda yazılmış özgün bir şiir üzerinden yapılır.
   ===================================================================== */
Object.assign(KONULAR, {
  siir6: { a: 'Şiir bilgisi: dize, dörtlük, ahenk unsurları', g: 'Şiir', kz: 'Şiirin dize ve dörtlük yapısını, ahenk unsurlarını (uyak, redif, tekrar, nakarat) belirler.', on: 'Şiiri sesli oku; dize sonlarında tekrarlanan sesleri, ekleri ve kelimeleri bul; her dörtlükte tekrar eden dizeyi işaretle.' },
  mi6: { a: 'Soru eki “mı, mi, mu, mü”', g: 'Yazım', kz: 'Soru ekini kendinden önceki kelimeden ayrı yazar.', on: 'Soru eki her zaman ayrı yazılır, kendinden sonraki ekler ise ona bitişir: geldin mi, gelecek misin.' },
  dilkullanim: { a: 'Dilin doğru kullanımı (yapay kelimeler)', g: 'Söz varlığı', kz: 'Yapay ve kısaltılmış kelimeler yerine Türkçenin doğru biçimlerini kullanır.', on: 'Mesajlaşırken kelimeleri kısaltmak yerine tam ve doğru yaz: slm → selam, tmm → tamam.' }
});

KONU('siir6', 'Şiir bilgisi: dize, dörtlük, ahenk', '🎼', [
  KART('Şiirin yapı taşları', ['mutlu', 'Şiir, düzyazıdan farklı olarak satır satır, ritimle yazılır.'],
    `${TBL(['Kavram', 'Tanım', 'Örnek'], [['Dize (mısra)', 'Şiirin her bir satırı', '“Türkçem, sen benim gönül evimsin.”'], ['Dörtlük', 'Dört dizeden oluşan şiir bölümü', '4 dize = 1 dörtlük'], ['Kıta (bent)', 'Şiirde bir boşlukla ayrılan dize topluluğu (2, 3, 4… dize olabilir)', 'İkilik, üçlük, dörtlük'], ['Nakarat', 'Şiirin her bölümünde aynen tekrar edilen dize', 'Her dörtlüğün son dizesi aynı olabilir.']])}
     ${KK('Dize ve dörtlük sayma', 'Boşluklarla ayrılan bölümleri say → dörtlük sayısı. Dörtlük sayısını 4 ile çarp → dize sayısı.')}
     ${OR('3 dörtlükten oluşan bir şiirde 3 × 4 = <b>12 dize</b> vardır.')}`,
    { t: 'mc', q: '5 dörtlükten oluşan bir şiirde kaç dize vardır?', o: ['20', '5', '9', '15'], ox: ['Doğru: 5 × 4 = 20.', 'Bu dörtlük sayısı.', 'Hayır.', 'Hayır.'] }),
  KART('Ahenk unsurları: şiirin müziği', ['dusun', 'Bir şiiri sesli okurken kulağına hoş gelen tekrarlar ahenk unsurlarıdır.'],
    `${TBL(['Unsur', 'Nedir?', 'Örnek'], [['Uyak (kafiye)', 'Dize sonlarındaki <b>ses benzerliği</b> (anlamı ve görevi farklı)', 'yol<b>sun</b> – gül<b>sün</b> – dal<b>sın</b> → yo<b>l</b>, gü<b>l</b>, da<b>l</b>: “l” sesi uyaktır'], ['Redif', 'Dize sonlarında tekrar eden <b>aynı görevli ek ya da kelime</b>', 'yol<b>sun</b> – gül<b>sün</b> – dal<b>sın</b> → “-sun/-sün/-sın” rediftir'], ['Tekrar', 'Bir kelimenin ya da sözün şiirde tekrar edilmesi', '“Türkçem” kelimesinin her dörtlükte geçmesi'], ['Nakarat', 'Her bölümde tekrar eden dize', '“Türkçem, sen benim gönül evimsin.”'], ['Ölçü', 'Dizelerdeki hece sayısının denk olması', 'Her dize 11 hece gibi']])}
     ${DK('Uyağı bulmak için önce dize sonundaki <b>ekleri ve tekrar eden kelimeleri (redifi) ayır</b>, kalan seslerdeki benzerliğe bak.')}`,
    { t: 'mc', q: '“Dünü yarına türküyle bağ<b>layan</b> / Bin yıldır gönülleri kucak<b>layan</b>” dizelerinde koyu yazılan “-layan” sesleri için ne söylenebilir?', o: ['“-la” uyak, “-yan” rediftir.', 'Hepsi uyaktır.', 'Hepsi rediftir.', 'Ahenk unsuru yoktur.'], ox: ['Doğru: “bağ-la-, kucak-la-” fiil yapan “-la” ses benzerliğidir; “-yan” aynı görevli ektir.', 'Ekler redif olur.', '“-la” bu kelimelerde gövdenin parçası, ses benzerliği sağlıyor.', 'Var.'] }),
  KART('Şiir mi düzyazı mı?', ['mutlu', 'Aynı duygu şiirde daha etkili ve akılda kalıcı olabilir.'],
    `${TBL(['Şiir', 'Düzyazı'], [['Dizeler hâlinde yazılır.', 'Cümleler ve paragraflarla yazılır.'], ['Uyak, redif, ölçü gibi ahenk unsurları vardır.', 'Ahenk unsuru zorunlu değildir.'], ['Az sözle çok şey anlatır, duygu yoğundur.', 'Daha ayrıntılı ve açık anlatır.'], ['Sesli okunduğunda ritim hissedilir.', 'Ritim belirgin değildir.']])}`)
], KONULAR.siir6);

KONU('mi6', 'Soru eki “mı, mi, mu, mü”', '❓', [
  KART('Altın kural: soru eki ayrı yazılır', ['dusun', 'Soru eki her zaman ayrı yazılır ama ünlü uyumuna uyar!'],
    `${KK('Kural 1', 'Soru eki “mı, mi, mu, mü” kendinden önceki kelimeden <b>ayrı</b> yazılır.')}
     ${OR('Uyudu <b>mu</b>? · Gülünüz şenlenmez <b>mi</b>? · Kalem <b>mi</b> aldın?')}
     ${KK('Kural 2', 'Soru eki kendinden önceki kelimenin son ünlüsüne uyar (ünlü uyumu): kitap <b>mı</b>, defter <b>mi</b>, okul <b>mu</b>, gül <b>mü</b>.')}
     ${KK('Kural 3', 'Soru ekinden sonra gelen ekler soru ekine <b>bitişik</b> yazılır.')}
     ${OR('Gelecek <b>misin</b>? · Uyuyor <b>musunuz</b>? · Bu kitap senin <b>miydi</b>?')}
     ${DK('Soru eki ayrı yazıldığı için ondan önce kesme işareti de konmaz: Ankara <b>mı</b>? (✗ Ankara’mı)')}`,
    { t: 'bosluk', q: 'Doğru yazımı seç.', metin: 'Ödevini [[bitirdin mi|bitirdinmi|bitirdin mı]]? Yarın bize [[gelecek misin|gelecekmisin|gelecek mi sin]]? Bu masalı [[biliyor musunuz|biliyormusunuz|biliyor mısınız]]?', x: 'Soru eki ayrı; sonraki ekler soru ekine bitişik.' }),
  KART('“mi” yalnızca soru sormaz', ['mutlu', 'Bazen “mi” pekiştirir, bazen “-ınca” anlamı katar. Yine de hep ayrı yazılır.'],
    `${TBL(['Görev', 'Örnek'], [['Soru sorma', 'Kitabı okudun <b>mu</b>?'], ['Pekiştirme (anlamı güçlendirme)', 'Tatlı <b>mı</b> tatlı, şirin <b>mi</b> şirin bir bebek.'], ['“-ınca, -dığında” anlamı', 'Bir gülümsedi <b>mi</b> gönlümüz şenlenir.'], ['Rica / istek', 'Kapıyı açar <b>mısın</b>?']])}
     ${DK('Hangi görevde olursa olsun “mi” <b>ayrı</b> yazılır.')}`,
    { t: 'sinif', q: '“mi” hangi görevde?', sut: ['Soru', 'Pekiştirme', '“-ınca” anlamı'], s: [['Güzel mi güzel bir bahçe.', 1], ['Ninni söylesem uyur musun?', 0], ['Bir uykuya daldı mı sabaha kadar uyanmaz.', 2], ['Uzun mu uzun bir yol.', 1], ['Bugün okula geldin mi?', 0]] })
], KONULAR.mi6);

KONU('dilkullanim', 'Yapay kelimeler ve doğru Türkçe', '📱', [
  KART('Yapay kelime nedir?', ['dusun', 'Hızlı yazalım derken dilimizi yorabiliriz.'],
    `<p><b>Yapay kelimeler</b>, özellikle mesajlaşırken ve sosyal medyada kelimelerin kısaltılması, ünlülerin atılması ya da Türkçede olmayan harflerin kullanılmasıyla oluşturulan kelimelerdir.</p>
     ${TBL(['Yapay biçim', 'Doğrusu', 'Nasıl bozulmuş?'], [['slm', 'selam', 'Ünlüler atılmış'], ['tmm', 'tamam', 'Ünlüler atılmış'], ['nbr', 'ne haber', 'Kelimeler birleştirilip kısaltılmış'], ['kib', 'kendine iyi bak', 'Baş harfler'], ['wow, qral', 'vay, kral', 'Türkçede olmayan harfler (w, q, x)']])}
     ${KK('Neden önemli?', 'Yapay kelimeler alışkanlık olunca yazım kurallarını unutturur, kelime hazinemizi daraltır, karşımızdakinin bizi yanlış anlamasına yol açabilir.')}`,
    { t: 'eslestir', q: 'Yapay kelimeyi doğrusuyla eşleştir.', c: [['slm', 'selam'], ['nbr', 'ne haber'], ['tmm', 'tamam'], ['kib', 'kendine iyi bak'], ['bgn', 'bugün']] })
], KONULAR.dilkullanim);

(function () {
  const D = DERS.t1m3;
  D.kart = ['siir6', 'mi6', 'dilkullanim', 'deyim'];
  const SIIR = bMET('Gönül Evim (Mürek’in şiiri)', 'Annemin ninnisinde duydum seni,<br>Dedemin masalında sevdim seni,<br>Türkülerde, manilerde buldum seni,<br>Türkçem, sen benim gönül evimsin.', 'Kaşgar’dan Konya’ya uzanan yolsun,<br>Yunus’un sözünde açan bir gülsün,<br>Her çağda dimdik duran bir dalsın,<br>Türkçem, sen benim gönül evimsin.', 'Sevincimde gülen, derdimde ağlayan,<br>Dünü yarına türküyle bağlayan,<br>Bin yıldır gönülleri kucaklayan,<br>Türkçem, sen benim gönül evimsin.');
  const SAYI = bTB('Sayılar Türk lehçelerinde', ['Türkiye', 'Azerbaycan', 'Türkmen', 'Kazak', 'Kırgız', 'Özbek'], [['bir', 'bir', 'bir', 'bir', 'bir', 'bir'], ['iki', 'iki', 'iki', 'eki', 'eki', 'ikki'], ['üç', 'üç', 'üç', 'üş', 'üç', 'uch']]);
  const YAPAY = bMSJ('Sınıf grubu', '💬', [['Ece', 'slm 👋 nbr? yarnki odv tmm mı?'], ['Arda', 'tmm bitti, kib'], ['Sen', 'Selam! Ben de bitirdim. Yarın görüşürüz.', 1]]);
  D.etkinlik = [
    ET('🟢 Hazırlık', dCK('lehce', 'Tabloya göre aşağıdakilerden hangileri <b>söylenebilir</b>?', ['“bir” sayısı tablodaki bütün lehçelerde aynı yazılır.', 'Türkmen ve Azerbaycan Türkçesinde üç sayı da Türkiye Türkçesiyle aynıdır.', 'Kazak Türkçesinde “üç” sayısı “üş” biçimindedir.', 'Özbek Türkçesinde “iki” tek “k” ile yazılır.', 'Kırgız Türkçesinde sayıların hepsi Türkiye Türkçesiyle aynıdır.'], [0, 1, 2], ['Doğru.', 'Doğru.', 'Doğru.', 'Yanlış: “ikki”.', 'Yanlış: “eki”.'], SAYI)),
    ET('1. Anlayalım', dMC('siir6', 'Aşağıdaki iki anlatımdan hangisi duyguyu daha <b>etkili ve akılda kalıcı</b> anlatır? Neden?<br><b>A)</b> <i>Yunus’un sözünde açan bir gülsün, / Her çağda dimdik duran bir dalsın,</i><br><b>B)</b> <i>Türkçe, Yunus Emre’nin sözlerinde güzelleşmiş ve her dönemde güçlü kalmış bir dildir.</i>', ['A, çünkü dizeler, benzetmeler ve ses tekrarlarıyla ahenk oluşturur.', 'B, çünkü daha uzundur.', 'A, çünkü içinde özel isim vardır.', 'B, çünkü ahenk unsurları içerir.'], ['Doğru.', 'Uzunluk etkiyi artırmaz.', 'Özel isim B’de de var.', 'B düzyazıdır, ahenk unsuru belirgin değildir.'], null, SIIR)),
    ET('1. Anlayalım', dKS('siir6', 'Şiire göre boşlukları yaz.', 'Bu şiirde [[12|on iki]] dize ve [[3|üç]] dörtlük vardır. Her dörtlükte tekrar eden dize “[[Türkçem, sen benim gönül evimsin.|Türkçem, sen benim gönül evimsin|Türkçem sen benim gönül evimsin]]” dizesidir; buna [[nakarat]] denir.', SIIR)),
    ET('1. Anlayalım', dIS('siir6', 'İkinci dörtlükte ahengi sağlayan <b>redif</b> eklerine sahip kelimelere dokun.', '{yolsun,} {gülsün,} {dalsın,} Türkçem, sen benim gönül evimsin.', '“-sun/-sün/-sın” aynı görevli ektir (redif).')),
    ET('2. Anlayalım', ZOR(dTB('siir6', 'Özellikler şiirin hangi dörtlüklerine aittir? İşaretle (birden çok olabilir).', ['1. dörtlük', '2. dörtlük', '3. dörtlük'], [['Bir yer adı geçer.', 1], ['Bir kişi adı geçer.', 1], ['Dize sonlarında “seni” kelimesi tekrar eder.', 0], ['İlk üç dize “-yan” ile biter.', 2], ['Son dizesi “Türkçem, sen benim gönül evimsin.”dir.', 0, 1, 2]], SIIR))),
    ET('2. Anlayalım', dDY('siir6', '1. ve 3. dörtlüğü karşılaştır.', [['İki dörtlükte de nakarat dize aynıdır.', true], ['İki dörtlükte de Türkçe bir aileden duyulan sesle anlatılır.', false, 'Bu yalnızca 1. dörtlükte (anne, dede) vardır.'], ['3. dörtlükte Türkçenin duygularımıza eşlik ettiği anlatılır.', true], ['1. dörtlükte uyak ve redif yoktur, yalnızca kelime tekrarı vardır.', true]], SIIR)),
    ET('3. Anlayalım', dSN('dilkullanim', 'Sınıf grubundaki mesajlarda geçen kelimeleri sınıflandır.', ['Yapay / kısaltılmış', 'Doğru Türkçe'], [['slm', 0], ['Selam', 1], ['nbr', 0], ['odv', 0], ['görüşürüz', 1], ['kib', 0], ['tmm', 0], ['Yarın', 1]], null, YAPAY)),
    ET('3. Anlayalım', dCK('dilkullanim', 'Yapay kelimelerin <b>özellikleri</b> nelerdir? Hepsini işaretle.', ['Ünlü harfleri atılarak kısaltılırlar.', 'Türkçede olmayan harflerle (w, q, x) yazılabilirler.', 'Birkaç kelimenin baş harfleriyle oluşturulabilirler.', 'Sözlükte madde başı olarak yer alırlar.', 'Yazım kurallarına uygundurlar.'], [0, 1, 2], ['Doğru.', 'Doğru.', 'Doğru.', 'Yanlış.', 'Yanlış.'])),
    ET('4. Anlayalım', dMC('anafikir', '“Gönül Evim” şiiri neyi konu almaktadır?', ['Türkçenin hayatımızdaki yerini ve değerini', 'Kaşgar’dan Konya’ya yapılan bir yolculuğu', 'Bir ninninin nasıl söylendiğini', 'Yunus Emre’nin hayatını'], ['Doğru.', 'Yalnızca bir benzetme.', 'Yalnızca bir dizede geçer.', 'Yalnızca bir dizede geçer.'], null, SIIR)),
    ET('4. Anlayalım', dES('siir6', 'Cümleyi, aynı anlamı karşılayan dizeyle eşleştir.', [['Türkçeyi ilk kez bebekken duydum.', 'Annemin ninnisinde duydum seni'], ['Türkçe geçmişle geleceği birleştirir.', 'Dünü yarına türküyle bağlayan'], ['Türkçe her dönemde güçlü kalmıştır.', 'Her çağda dimdik duran bir dalsın'], ['Türkçe büyük ozanların sözleriyle güzelleşmiştir.', 'Yunus’un sözünde açan bir gülsün']], SIIR)),
    ET('4. Anlayalım', dAC('siir6', 'Şiirden bir dize seç, yaz ve karşıladığı anlamı kendi cümlenle açıkla.', [[2, 'Dize', ['annemin', 'dedemin', 'turkulerde', 'kasgar', 'yunus', 'cagda', 'sevincimde', 'dunu', 'bin yildir', 'gonul evim'], 1], [3, 'Açıklama', ['yani', 'anlat', 'demek', 'anlam', 'ifade', 'goster', 'kastet'], 1]], '“Dünü yarına türküyle bağlayan” dizesi, Türkçenin türküler aracılığıyla geçmişteki kültürümüzü geleceğe taşıdığını anlatıyor.')),
    ET('1. Anlatalım', dES('tur', '🎤 Ben kimim? Konuşmacının ipucunu Türkçeye hizmet etmiş kişiyle eşleştir.', [['Türk boylarını gezip Türkçenin ilk sözlüğünü yazdım.', 'Kaşgarlı Mahmut'], ['Divanda ve meydanda Türkçeden başka dil kullanılmayacak, diye ferman çıkardım.', 'Karamanoğlu Mehmet Bey'], ['Şiirlerimi halkın anlayacağı yalın bir Türkçeyle yazdım, “Gelin tanış olalım.” dedim.', 'Yunus Emre'], ['Kopuzumla Oğuz boylarının hikâyelerini anlattım, adım bir destan kitabına verildi.', 'Dede Korkut'], ['Gözlerim görmese de sazımla Anadolu’yu dolaşıp türküler söyledim.', 'Âşık Veysel']])),
    ET('1. Anlatalım', dSN('tur', 'Tanıtıcı bir konuşmada hangisi <b>anlatıcının</b>, hangisi <b>dinleyicinin</b> görevidir?', ['Anlatıcı', 'Dinleyici'], [['Konuşmaya selamlayarak başlamak', 0], ['Konuşma bitince bakış açısını yansıtan sorular sormak', 1], ['Seçtiği kişinin adını söylememek', 0], ['Sorularını not almak', 1], ['Konuşmayı teşekkürle bitirmek', 0], ['Başkalarını rahatsız etmeden anlatıcıya odaklanmak', 1]])),
    ET('2. Anlatalım', dBS('deyim', 'Deyim çemberi! Cümleye uyan deyimi seç.', 'Arkadaşının resmine gülünce onun [[kalbini kırdı|pot kırdı]]. Yeni öğretmene yanlışlıkla “anne” deyince [[pot kırdı|kalbini kırdı]]. Sözünde durmadığı için arkadaşlarının [[gözünden düştü|bitap düştü]]. Saatlerce yürüyünce [[bitap düştü|gözden düştü]]. Ödevini yapmamak için bin bir bahane bulup [[ipe un serdi|göle maya çaldı]]. Bu kalın kitabı satır satır özetlemek [[iğneyle kuyu kazmak|deveye hendek atlatmak]] gibiydi.', 'kalp kırmak: üzmek · pot kırmak: yersiz söz söylemek · gözden düşmek: değerini yitirmek · bitap düşmek: çok yorulmak · ipe un sermek: bahane uydurmak · iğneyle kuyu kazmak: çok sabır isteyen işi yapmak')),
    ET('2. Anlatalım', dES('deyim', 'Kalan deyimleri anlamlarıyla eşleştir.', [['göle maya çalmak', 'Olmayacak bir işe girişmek'], ['deveye hendek atlatmak', 'Çok zor bir işi başarmaya çalışmak'], ['bata çıka', 'Güçlüklerle, zorlukla'], ['düşe kalka', 'Zorluklara rağmen yılmadan']])),
    ET('3. Anlatalım', dIS('mi6', 'Metinde soru ekinin <b>yanlış</b> yazıldığı kelimelere dokun.', 'Kardeşim {uyudumu} diye baktım. Yok! “Bir ninni söylesem {uyurmusun}?” dedim. Gözlerini {kapattımı?} Yine yok. Tatlı mı tatlı bir bebek ama uykusu hiç yok. Acaba {acıktımı?} Annem gelince sordum: “Mama verdin mi?”', 'uyur musun, kapattı mı, acıktı mı; “uyudu mu” da ayrı yazılmalıydı.')),
    ET('3. Anlatalım', dKS('mi6', 'Soru ekini doğru yazarak cümleleri tamamla.', 'Ninem: “Şimdi ben bir ninni söyleyeyim de [[uyur musun]], uyumaz mısın?” dedi. Bebek ninniyi [[sevdi mi]] bilmiyorum ama dedem uyudu!')),
    ET('4. Anlatalım', dSN('tur', 'Küçük sözlük maddeleri hangi anlatım yoluyla yazılmış?', ['Tanımlama', 'Öyküleme', 'Betimleme'], [['Heybe: İki gözlü, omuza atılan torba.', 0], ['Güğüm: Ninem her sabah elinde güğümle süt sağmaya giderdi; bir gün güğüm devrildi…', 1], ['Bakraç: Parıl parıl, kulpları kıvrık, dibi geniş, bakırdan küçük bir kova.', 2], ['Kavkı: Salyangozun sırtındaki kabuk.', 0]])),
    ET('5. Anlatalım', dAC('sozvar', '🔤 Alfabe bulutu! Şu kelimelerin en az <b>beşini</b> kullanarak “Sosyal medyada Türkçeyi doğru kullanmak” konulu kısa bir paragraf yaz: <i>dikkat, özen, emoji, kısaltma, ileti, saygı, güzel, yazım</i>', [[3, 'Havuzdaki kelimeler (en az 5)', ['dikkat', 'ozen', 'emoji', 'kisalt', 'ileti', 'saygi', 'guzel', 'yazim'], 5], [2, 'Paragraf (en az 3 cümle)', ['^[.!?][^.!?]+[.!?][^.!?]+[.!?]'], 1]], 'Sosyal medyada ileti yazarken Türkçeye özen göstermeliyiz. Kısaltma kullanmak hızlı görünse de yazım kurallarını unutturur. Yalnızca emoji göndermek yerine güzel bir cümle kurmak karşımızdakine saygı göstermektir. Bu yüzden her mesajda dikkatli olmalıyız.'))
  ];
  D.gorev = [{ ad: 'Görev: Yapay Kelime Avcıları', bag: bMET('Sınıf anketi', 'Sınıfımızda bir hafta boyunca grup mesajlarında hangi yapay kelimelerin kaç kez kullanıldığını saydık: <b>slm</b> 12 kez, <b>tmm</b> 9 kez, <b>nbr</b> 6 kez, <b>kib</b> 3 kez.'), adimlar: [
    dGK('dilkullanim', 'Anket sonuçlarını gösteren sütun grafiğini oluştur.', [['slm', 12], ['tmm', 9], ['nbr', 6], ['kib', 3]], 12, { adim: 3, birim: 'kez', eksen: 'Kullanım sayısı', basliklar: ['Grup mesajlarında yapay kelimelerin kullanım sayısı', 'Sınıfın en sevdiği kelimeler', 'Öğrencilerin mesaj gönderme saatleri'] }),
    dMC('gorsel', 'Grafiğe göre en çok kullanılan yapay kelime, en az kullanılandan kaç kat fazla kullanılmıştır?', ['4 kat', '3 kat', '9 kat', '2 kat'], ['Doğru: 12 ÷ 3 = 4.', 'Hayır.', 'Fark 9’dur, kat değil.', 'Hayır.']),
    dES('dilkullanim', 'Yapay kelimeleri doğrularıyla eşleştir.', [['slm', 'selam'], ['tmm', 'tamam'], ['nbr', 'ne haber'], ['kib', 'kendine iyi bak']]),
    dKS('dilkullanim', 'Ece’nin “slm nbr? yarnki odv tmm mı?” mesajını doğru Türkçeyle yeniden yaz.', '[[Selam, ne haber? Yarınki ödev tamam mı?|Selam ne haber? Yarınki ödev tamam mı?|Selam, ne haber? Yarınki ödev tamam mı]]', YAPAY),
    dAC('dilkullanim', 'Sınıfınızda yapay kelime kullanımını azaltmak için iki öneri yaz. Önerilerinden birinde soru eki “mi”yi doğru kullan.', [[3, 'İki öneri', ['meli', 'mali', 'abilir', 'ebilir', 'yapalim', 'hazirla', 'kural', 'pano', 'yarisma'], 2], [2, 'Soru eki ayrı', ['~ m[ıiuü](s[ıiuü]n|y[ıiuü]z|d[ıiuü]r)?\\b|\\s m[ıiuü]\\?', '~ m[ıiuü]\\?', '~ m[ıiuü]s[ıiuü]n'], 1]], 'Grubumuza “Tam kelime yaz” kuralı koyabiliriz. Ayrıca her hafta en özenli mesajı yazana bir rozet verebiliriz. Sizce bu güzel bir fikir değil mi?')
  ] }];
  D.uret = [ZOR(dRS('anafikir', '🎨 “Gönül Evim” şiirinin ana duygusunu (Türkçeye duyulan sevgi ve bağlılık) anlatan bir resim oluştur.', [['🏠', 'ev', true], ['👵', 'ninni söyleyen nine', true], ['🪕', 'saz', true], ['❤️', 'sevgi', true], ['🌹', 'gül', null], ['🌳', 'çınar', null], ['🍔', 'hamburger', false], ['🎮', 'oyun konsolu', false], ['🚗', 'araba', false]], { zemin: ['oda', 'koy', 'gok'], c: [[3, 'Ana duygu', ['turkce', 'dil', 'sevgi', 'gonul', 'ev'], 2]], m: 'Türkçe, gönlümüzün sıcak evi', en: 6 }))];
  D.yazmalar = [
    { baslik: '📒 Benim küçük sözlüğüm', tur: 'bilgi', gorev: 'Bir yakınının sık kullandığı ya da bir yöreye özgü <b>en az dört kelimeden</b> oluşan küçük bir sözlük hazırla. Önce sözlüğünü neden hazırladığını bir cümleyle yaz. Sonra her kelimeyi alfabetik sırayla, iki nokta koyarak tanımla.',
      adimlar: ['Sözlüğünün konusunu seç (Ninemin Sözlüğü, Karadeniz Sözlüğü…).', 'Konuyu neden seçtiğini bir cümleyle yaz.', 'Kelimeleri alfabetik sıraya koy.', 'Her kelimeden sonra iki nokta koyup anlamını yaz.', 'İstersen örnek cümle ekle.'],
      plan: { soru: 'Sözlüğünü nasıl anlatacaksın?', fikir: ['Tanımlama ifadeleri', 'Kısa örnek cümleler', 'Kelimeyle ilgili küçük bir anı (öyküleme)', 'Kelimenin nasıl bir şey olduğunu betimleme', 'Kelimeyi kimden duyduğum', 'Kelimenin bugünkü karşılığı'], en: 2 },
      taslak: { min: 45, cumle: 5, kontrol: [['İki nokta ile verilmiş en az 4 madde', ':', 4]] },
      ozk: ['Kelimeleri alfabetik sıraya koydum.', 'Her kelimeden sonra iki nokta koydum.', 'Sözlüğü neden hazırladığımı yazdım.', 'Tanımlarım açık ve kısa.'],
      model: 'Bu sözlüğü ninemin konuşmalarını unutmamak için hazırladım.<br>Bakraç: Bakırdan yapılmış küçük kova. Ninem süte bakraçla giderdi.<br>Çeşme başı: Köyde suyun aktığı, herkesin buluştuğu yer.<br>Heybe: İki gözlü, omuza atılan torba.<br>Yeğni: Hafif. “Bu çanta yeğni.” derdi ninem.' },
    { baslik: '🔤 Alfabe bulutundan yazıya', tur: 'tartisma', gorev: 'Kelime ve kavram havuzundan en az <b>altı kelime</b> seç ve “Hayatımıza giren yabancı kelimeler yerine Türkçelerini kullanmalıyız.” görüşünü savunan bir paragraf yaz. Okurunu (ailen, arkadaşların, sosyal medya kullanıcıları) seç.',
      plan: { okurSoru: 'Yazını kimler okuyacak?', okur: [['Ailem', 'Samimi ve sıcak'], ['Okul arkadaşlarım', 'Örneklerle, ilgi çekici'], ['Sosyal medya kullanıcıları', 'Kısa ve etkili']], soru: 'Hangi kelimeleri kullanacaksın?', fikir: ['uçangöz', 'e-posta', 'çevrim içi', 'akıllı telefon', 'belgegeçer', 'özen', 'zenginlik', 'miras'], en: 4 },
      taslak: { min: 60, cumle: 4, kelimeler: ['uçangöz', 'e-posta', 'çevrim içi', 'akıllı telefon', 'belgegeçer', 'özen', 'zenginlik', 'miras'], kelAd: 'Havuz kelimeleri', kelEn: 4 },
      ozk: ['Görüşümü açıkça yazdım.', 'En az iki gerekçe verdim.', 'Havuzdaki kelimeleri kullandım.', 'Noktalama işaretlerini doğru kullandım.'],
      model: 'Bence hayatımıza giren yabancı kelimeler yerine Türkçelerini kullanmalıyız. Çünkü dilimiz bize atalarımızdan kalan bir mirastır ve bu zenginliği korumak bizim görevimizdir. Örneğin “drone” yerine “uçangöz”, “e-mail” yerine “e-posta”, “online” yerine “çevrim içi” demek hem kolay hem de anlaşılırdır. Bazıları bu kelimelerin yabancı biçimlerinin daha yaygın olduğunu söyleyebilir; oysa biz özen gösterirsek Türkçe karşılıklar da yaygınlaşır. Kısacası dilimize sahip çıkmak elimizde.' }
  ];
})();
/* =====================================================================
   6. SINIF – KİTAPLA UYUMLU · TEMA 1 · METİN 4: Türk Dil Kurumu Sunar: Kaşık (Dinleme/İzleme)
   Kitap: Hazırlık (karsanbaç, çağrışım zinciri, kepçe), dinleme ölçütleri, 1. Anlayalım (kelime puanlama),
   2. Anlayalım (kelime kartı: tanım-cümle-çağrışım-görsel), 3. Anlayalım (ipuçlarından anahtar kelime),
   4. Anlayalım (açıklayıcı metin analizi, not alma), 5. Anlayalım (Mart atasözlerinin hikâyeleri, soru-cevap grupları),
   1. Anlatalım (konuşma planı), 2. Anlatalım (Nasrettin Hoca fıkrası – bakış açısı, son değiştirme),
   3. Anlatalım (haber başlığında yabancı kelime, RTÜK telefon görüşmesi), 4. Anlatalım (iki metni karşılaştırma),
   5. Anlatalım (ortak hikâye, geçiş ifadeleri), 6. Anlatalım (“ki”nin yazımı ve anlamları), 7. Anlatalım (kalıp sözler, iyi dilekler)
   ===================================================================== */
Object.assign(KONULAR, {
  ki6: { a: '“ki” bağlacı, “-ki” eki ve kalıplaşmış “ki”ler', g: 'Yazım', kz: '“ki”nin bağlaç, ek ve kalıplaşmış kullanımlarını ayırt eder, doğru yazar.', on: 'Bağlaç “ki” ayrı yazılır (Bil ki). “-ki” eki bitişik yazılır (evdeki, seninki, yarınki). Kalıplaşmış olanlar bitişiktir: sanki, mademki, oysaki, halbuki, illaki, belki, çünkü.' },
  kalipsoz: { a: 'Kalıp sözler, iyi dilekler ve hitaplar', g: 'Söz varlığı', kz: 'Durumlara uygun kalıp sözleri ve iyi dilek ifadelerini kullanır.', on: 'Bayramda, yolculukta, yemekte, başarıda söylenen kalıp sözleri ve bunlara verilen kalıp cevapları eşleştirerek çalış.' },
  dinleme: { a: 'Dinleme ve not alma', g: 'Dinleme', kz: 'Dinlediklerinde önemli noktaları not alır, dinleme sürecini değerlendirir.', on: 'Dinlerken anahtar kelimeleri, sayıları, tanımları ve örnekleri kısaltarak not al; dikkatini dağıtan hareketlerden kaçın.' }
});

KONU('ki6', '“ki”nin üç yüzü', '🔑', [
  KART('Bağlaç olan “ki”: ayrı yazılır', ['dusun', 'İki cümleyi bağlıyorsa “ki” ayrı yazılır.'],
    `${KK('Kural', 'Bağlaç olan “ki” cümleleri ya da kelimeleri birbirine bağlar ve <b>her zaman ayrı</b> yazılır.')}
     ${OR('Eve zamanında gel <b>ki</b> törene yetişelim.', 'Duydum <b>ki</b> beldede mâni atışması varmış.', 'Öyle tatlı atışıyorlardı <b>ki</b> oradan ayrılamadım.', 'Bilmem <b>ki</b> ne desem.')}
     ${KK('Anlamları', 'amaç (gel ki yetişelim), sonuç (öyle güzeldi ki…), açıklama (Duydum ki…), pekiştirme/şaşma (Bilmem ki…).')}`,
    { t: 'isaret', q: 'Bağlaç olduğu hâlde <b>yanlış</b> (bitişik) yazılmış kelimelere dokun.', metin: 'Dedem {dediki} bu mâniler çok eski. Öyle güzel söylediler {ki} herkes alkışladı. {Bilki} her mâninin bir hikâyesi var.', x: '“dedi ki”, “Bil ki” ayrı yazılmalı. Ortadaki “ki” zaten doğru yazılmış ama yine bir bağlaçtır.' }),
  KART('Ek olan “-ki”: bitişik yazılır', ['mutlu', '“-ki” eki ya bir ismi niteler ya da bir ismin yerini tutar.'],
    `${TBL(['Görev', 'Nasıl?', 'Örnek'], [['Sıfat yapan “-ki”', 'Bulunma eki (-de/-da) ve zaman bildiren kelimelerden sonra gelir; ismi niteler.', 'bahçe<b>deki</b> çiçekler · yarın<b>ki</b> program · akşam<b>ki</b> mâni'], ['Zamir yapan “-ki”', 'İyelik ekinden sonra gelir; ismin yerini tutar.', 'Benim kalemim kayboldu, senin<b>kini</b> alabilir miyim? · Bizim<b>kiler</b> sergiyi geziyordu.']])}
     ${DK('“-ki” eki ünlü uyumuna uymaz: <b>dünkü, bugünkü, öbürkü</b> istisnadır.')}`,
    { t: 'sinif', q: '“ki”nin görevini seç.', sut: ['Bağlaç (ayrı)', 'Sıfat yapan ek', 'Zamir yapan ek'], s: [['Gömleğimdeki işleme çok güzel.', 1], ['Seninki daha uzun bir mâni.', 2], ['Çalıştı ki kazansın.', 0], ['Bizimkiler sergiyi geziyordu.', 2], ['Yarınki şenliğe gidelim.', 1], ['Öyle yorulmuştu ki hemen uyudu.', 0]] }),
  KART('Kalıplaşmış “ki”ler: bitişik', ['dusun', 'Bu kelimelerde “ki” artık kelimenin parçası olmuştur.'],
    `${KK('Bitişik yazılan kalıplaşmış kelimeler', '<b>belki, çünkü, halbuki, mademki, meğerki, oysaki, sanki, illaki</b>')}
     ${OR('Mademki mâni ile başladık, mâni ile bitirelim.', 'Sanki bir konserdeydim.', 'Pes etmemeyi illaki öğrenecek.')}
     ${OZ('Pratik test: “ki”yi cümleden çıkar. Cümle bozulmuyor ve anlam aynı kalıyorsa “ki” bağlaçtır, ayrı yazılır. Kelimenin parçasıysa (sanki, belki…) bitişiktir.')}`,
    { t: 'bosluk', q: 'Doğru yazımı seç.', metin: '[[Mademki|Madem ki]] erken geldin, bana yardım et. Teyzeler öyle tatlı atışıyorlardı [[ki|-ki]] ayrılamadım. [[Bahçedeki|Bahçede ki]] armut ağacı çiçek açtı. Sanki bir [[konserdeydim|konserde ydim]].', x: 'Mademki (kalıplaşmış), ki (bağlaç), bahçedeki (sıfat yapan ek).' })
], KONULAR.ki6);

KONU('kalipsoz', 'Kalıp sözler ve iyi dilekler', '🤲', [
  KART('Her durumun bir sözü var', ['mutlu', 'Türkçe, duygularımızı iki kelimeyle anlatan kalıp sözlerle doludur.'],
    `${TBL(['Durum', 'Söylenen söz', 'Kalıp cevap'], [['Yemek yapana', 'Eline sağlık! / Ellerin dert görmesin.', 'Afiyet olsun.'], ['Bayramda büyüklere', 'Bayramınız mübarek olsun.', 'Nice bayramlara.'], ['Yolculuğa çıkana', 'Yolun açık olsun. / Hayırlı yolculuklar.', 'Sağ ol.'], ['Başarı kazanana', 'Tebrik ederim! / Başarılarının devamını dilerim.', 'Teşekkür ederim.'], ['Alışveriş yaptığımız kişiye', 'Hayırlı işler. / Bereketli olsun.', 'Size de.'], ['Bebeği doğana', 'Allah analı babalı büyütsün. / Hayırlı olsun.', 'Sağ olun.'], ['Hasta olana', 'Geçmiş olsun.', 'Sağ ol.'], ['Askerden dönene', 'Hayırlı tezkereler!', 'Sağ ol.']])}
     ${KK('Kalıp söz', 'Belli durumlarda, belli kelimelerle söylenen ve değiştirilmeden kullanılan sözlerdir. Toplumun görgüsünü ve inceliğini yansıtır.')}`,
    { t: 'eslestir', q: 'Durumu uygun kalıp sözle eşleştir.', c: [['Arkadaşın hastalanmış', 'Geçmiş olsun.'], ['Annen yemek yapmış', 'Eline sağlık!'], ['Komşun yeni bir dükkân açmış', 'Hayırlı işler, bereketli olsun.'], ['Kardeşin yarışmada birinci olmuş', 'Tebrik ederim, başarılarının devamını dilerim.']] })
], KONULAR.kalipsoz);

KONU('dinleme', 'Dinleme ve not alma', '🎧', [
  KART('Etkili dinlemenin adımları', ['dusun', 'İyi bir dinleyici dinlemeden önce hazırlanır, dinlerken not alır, sonra değerlendirir.'],
    `${TBL(['Ne zaman?', 'Ne yaparım?'], [['Dinlemeden önce', 'Defter, kalem hazırlarım; konuyu tahmin ederim; rahat ve dik otururum.'], ['Dinlerken', 'Dikkat dağıtan hareketlerden kaçınırım; anahtar kelimeleri, sayıları, tanımları ve örnekleri not alırım; bilmediğim kelimeleri yazarım.'], ['Dinledikten sonra', 'Notlarımı düzenlerim; bilmediğim kelimeleri sözlükten bakarım; içeriği özetlerim.']])}
     ${KK('Not alma ipuçları', 'Tam cümle değil, <b>anahtar kelime</b> yaz · Kısaltma ve simgeler kullan (→ sonuç, = demek, ör. = örnek) · Sayıları ve özel adları mutlaka not al.')}
     ${KK('Kelimeyi ne kadar biliyorum?', '1: İlk defa duydum · 2: Duydum ama anlamını bilmiyorum · 3: Anlamını tahmin edebilirim · 4: Başkasına anlatabilirim')}`,
    { t: 'sira', q: 'Dinleme sürecini doğru sıraya diz.', o: ['Not almak için defter ve kalemi hazırla.', 'Konuyu başlıktan tahmin et.', 'Dinlerken anahtar kelimeleri not al.', 'Bilmediğin kelimelere sözlükten bak.', 'Notlarından yararlanarak içeriği özetle.'] })
], KONULAR.dinleme);

(function () {
  const D = DERS.t1m4;
  D.kart = ['dinleme', 'ki6', 'kalipsoz', 'aciklayici'];
  const KASIK = bCUM('Kaşık (dinleme metninin özeti)', ['Kaşık, yemekleri ağza götürmek için kullanılan, sapı ve çukur bir ağzı olan araçtır.', 'Anadolu’da kaşıklar çoğunlukla sert ve dayanıklı olan şimşir ağacından oyulur.', 'Kaşığın çay kaşığı, tatlı kaşığı, yemek kaşığı ve büyükçe olanına kepçe denen pek çok türü vardır.', 'Kaşık yalnızca sofrada değil, halk oyunlarında da kullanılır: Kaşık havası oynanırken iki kaşık birbirine vurularak ritim tutulur.', 'Kısacası kaşık, hem mutfağımızın hem de kültürümüzün bir parçasıdır.']);
  const MART = bMET('Mart Ayının Atasözleri', 'Mart ayı kışın sonu, baharın başıdır; ama çoğu zaman beklenenden soğuk geçer. Eskiden bu ayda yakacak ve hayvan yemi tükenmeye başlardı.', 'Anlatılana göre bir köylünün martta odunu biter. Dışarıdaki birkaç odunu almaya çıkacak olur ama soğuk öyle şiddetlidir ki vazgeçer ve kapının arkasındaki kazma ile küreğin saplarını sobada yakar. Bu olaydan “Mart kapıdan baktırır, kazma kürek yaktırır.” sözü doğmuştur.', 'Bir başka hikâyede genç bir çoban, güneşli bir mart gününe aldanıp kalın giysi almadan sürüsünü meraya götürür. Yolda karşılaştığı dayısı onu uyarır ama çoban dinlemez. Birkaç saat sonra soğuk bastırır ve çoban zor kurtulur. Bu olay da “Aldanma martın yazına, geldin mi dayın sözüne?” sözüyle hatırlanır.');
  const MANI = bMET('Hıdırellez Notlarım', 'Bu yıl tatilimizi beldemizdeki Hıdırellez şenliğine denk getirdik. Bizimkiler sergileri gezerken ben kendimi bir mâni atışmasının ortasında buldum. Mâniler çalgısızdı ama sanki bir konserdeydim. Teyzeler öyle tatlı atışıyorlardı ki oradan ayrılamadım. Mademki mâniyle başladım, mâniyle bitireyim: Bahçedeki gül benim, dalındaki bülbül benim!');
  D.etkinlik = [
    ET('🟢 Hazırlık', dSR('anahtar', 'Çağrışım zinciri: Her kelime bir sonrakini çağrıştıracak biçimde sırala. (Kepçe ile başlar.)', ['kepçe', 'çorba', 'tencere', 'mutfak', 'sofra'])),
    ET('🟢 Hazırlık', dMC('cikarim', 'Hem yemek yerken hem de bir halk oyunu oynarken kullanılabilen eşya hangisidir?', ['Kaşık', 'Tabak', 'Bardak', 'Çatal'], ['Doğru: kaşık oyunlarında iki kaşıkla ritim tutulur.', 'Halk oyununda kullanılmaz.', 'Halk oyununda kullanılmaz.', 'Halk oyununda kullanılmaz.'])),
    ET('Dinleme', dSN('dinleme', 'Dinleme sırasında hangi davranışlar dinleme becerini güçlendirir?', ['Güçlendirir', 'Zayıflatır'], [['Önemli yerleri not almak', 0], ['Dinlerken kalemle oynamak', 1], ['Uygun oturuş pozisyonunda olmak', 0], ['Not malzemelerini önceden hazırlamak', 0], ['Arkadaşla fısıldaşmak', 1], ['Bilmediğim kelimeleri yazmak', 0]])),
    ET('1. Anlayalım', dES('dinleme', 'Kelimeyi bilme düzeyini, ondan sonra yapman gerekenle eşleştir (kitaptaki puan tablosu).', [['1 – İlk defa duydum.', 'Anlamını sözlükten bulup deftere yazarım.'], ['3 – Anlamını tahmin edebilirim.', 'Tahminimi yazar, sözlükten kontrol ederim.'], ['4 – Başkasına anlatabilirim.', 'Kelimeyi bir cümlede kullanırım.']])),
    ET('2. Anlayalım', dHR('baglamanlam', 'kavram', 'KAŞIK', 'Kelime kartını tamamla: Kaşık kelimesinin tanımı, cümlede kullanımı, çağrıştırdıkları ve görseli.', ['Tanım|📖=Yemeği ağza götürmeye yarayan saplı araç', 'Cümlede|✏️=Çorbamı tahta kaşıkla içtim.', 'Çağrışım|💭=sofra, çorba, kaşık havası', 'Görsel|🎨=🥄'], ['Ayağa giyilen bir eşya', '🧦'], KASIK)),
    ET('3. Anlayalım', dES('anahtar', 'İpucu kartlarını anahtar kelimelerle eşleştir.', [['Büyükçe · Karıştırmak · Bakır', 'Kepçe'], ['Halk oyunu · Kaşık çalmak · Ritim', 'Kaşık havası'], ['Çay · Tatlı · Şeker', 'Kaşık türleri'], ['Sert · Dayanıklı · Oymak', 'Şimşir ağacı']], KASIK)),
    ET('4. Anlayalım', dCK('aciklayici', 'Kaşık metninde açıklamayı detaylandırmak için nelerden yararlanılmış? Hepsini işaretle.', ['Tanım yapılmış.', 'Örnek verilmiş.', 'Sayısal veriler paylaşılmış.', 'Sebep-sonuç ilişkisi kurulmuş.', 'Alt başlıklar kullanılmış.'], [0, 1], ['1. cümle bir tanımdır.', 'Kaşık türleri sıralanmış.', 'Sayı yok.', 'Belirgin bir sebep-sonuç yok.', 'Alt başlık yok.'], KASIK)),
    ET('4. Anlayalım', dKN('aciklayici', KASIK, 'Kaşığın <b>kültürümüzdeki</b> yerini gösteren detaylandırma hangi cümlede? Gerekçeyi seç, sonra cümleye dokun.', ['Halk oyunlarında kullanılması', 'Şimşirden yapılması', 'Tanımının yapılması', 'Türlerinin sayılması'], 3, 'Kaşık havası, kaşığın sofranın dışında da kültürümüzde yer aldığını gösterir.')),
    ET('5. Anlayalım', dTB('cikarim', 'Soru grubu sorar, cevap grubu cevaplar! Hangi soru hangi hikâyeyle cevaplanır? İşaretle.', ['Köylünün hikâyesi', 'Çobanın hikâyesi'], [['Kahraman kimin uyarısını dinlemedi?', 1], ['Kahraman neyi sobada yaktı?', 0], ['Kahraman neye aldandı?', 1], ['Mart ayında hangi ihtiyaç tükeniyordu?', 0], ['Hangi hikâyede kahraman sürüsüyle meraya gidiyordu?', 1]], MART)),
    ET('5. Anlayalım', dES('deyim', 'Atasözlerini anlamlarıyla eşleştir.', [['Mart kapıdan baktırır, kazma kürek yaktırır.', 'Mart çok soğuk geçebilir, hazırlıksız yakalanmamak gerekir.'], ['Aldanma martın yazına, geldin mi dayın sözüne?', 'Görünüşe aldanma, büyüklerin uyarısını dinle.'], ['Bir elin nesi var, iki elin sesi var.', 'Birlikte çalışan başarır.']], MART)),
    ET('5. Anlayalım', dAC('cikarim', 'Soru grubundasın! Mart hikâyelerinden hareketle cevap grubuna soracağın <b>iki soru</b> yaz: biri metinde açıkça cevabı olan, biri düşünmeyi gerektiren (neden, sence…) bir soru olsun.', [[2, 'Soru işaretiyle biten iki soru', ['^\\?[\\s\\S]*\\?'], 1], [2, 'Düşündüren soru', ['neden', 'niçin', 'sence', 'olsaydi', 'nasil'], 1], [1, 'Metinle ilgili', ['mart', 'koylu', 'coban', 'dayi', 'odun', 'kazma'], 1]], 'Köylü sobada neyi yaktı? Sence çoban dayısını dinleseydi neler değişirdi?')),
    ET('1. Anlatalım', dSN('tur', 'Konuşma planı: Seçimleri doğru aşamaya yerleştir.', ['1. Amaç', '2. Konu', '3. Konuşma türü'], [['Bilgi vermek', 0], ['Güldürmek', 0], ['Kaşık türleri', 1], ['“Kaşıkla verip kepçeyle geri almak” deyimi', 1], ['Hazırlıklı konuşma', 2], ['Hazırlıksız konuşma', 2], ['Öyküleştirmek', 0]])),
    ET('2. Anlatalım', dMC('bakis', 'Nasreddin Hoca’nın “Kazan Doğurdu” fıkrasını <b>kazanın bakış açısıyla</b> anlatmak istiyorsun. Hangi cümle buna uygundur?', ['Hoca beni komşusundan ödünç aldığında içimde küçük bir tencere vardı.', 'Hoca kazanı komşusuna geri götürdü.', 'Komşu, kazanın doğurduğuna inandı.', 'Bir gün Hoca komşusundan bir kazan istedi.'], ['Doğru: “ben” diyen kazan anlatıyor.', 'Gözlemci anlatıcı.', 'Gözlemci anlatıcı.', 'Gözlemci anlatıcı.'])),
    ET('3. Anlatalım', dKS('yabanci', 'Haber başlığındaki yabancı kelimeyi Türkçesiyle değiştirerek başlığı yeniden yaz: “AVRASYA MARATONU <b>START</b> VERDİ!”', 'AVRASYA MARATONU [[BAŞLADI|BAŞLADI!|BAŞLAMA İŞARETİ VERİLDİ]]', null, 'Medyada dilin özensiz kullanımını RTÜK Çağrı Hattı’na bildirebilirsin.')),
    ET('3. Anlatalım', dSR('konusma', 'RTÜK Çağrı Hattı’nı arayan vatandaşın telefon konuşmasını doğru sıraya diz.', ['İyi günler, ben Ece Yılmaz.', 'Dün akşamki haber bülteninde “start verdi” ifadesi kullanıldı.', 'Türkçesi varken yabancı kelime kullanılmasını uygun bulmuyorum.', 'Bu durumu bildirmek istedim, ilginiz için teşekkür ederim.', 'İyi çalışmalar dilerim.'])),
    ET('4. Anlatalım', dTB('anafikir', 'Temada okuduğun iki metni karşılaştır. Özellik hangi metne aittir?', ['Bir Kelime Seyyahı', 'Türkçenin Beyliği'], [['Bir çocuğun kelimelere duyduğu merak anlatılır.', 0], ['13. yüzyıl Anadolusu anlatılır.', 1], ['Türkçenin değeri ve zenginliği vurgulanır.', 0, 1], ['Karamanoğlu Mehmet Bey’in fermanından söz edilir.', 1], ['Kaşgarlı Mahmut’un çocukluğu anlatılır.', 0]])),
    ET('5. Anlatalım', dBS('baglanti', 'Ortak hikâye! Cümleleri birbirine bağlayan geçiş ifadesini seç.', 'Engin bir sabah uyandığında annesi “Ünaydın Enin!” dedi. [[Önce|Sonuç olarak|Ayrıca]] annesinin şaka yaptığını düşündü. [[Ardından|Çünkü|Oysa]] kahvaltıda babası da “Hoş eldin!” deyince işin ciddi olduğunu anladı. [[Meğer|Örneğin|Kısacası]] bütün evden “ğ” harfi kaybolmuştu. [[Sonunda|İlk olarak|Bunun yanında]] Engin sözlüğü açıp “ğ”yi geri çağırdı.', 'Önce – ardından – meğer – sonunda: olayları sıraya koyan geçiş ifadeleri.')),
    ET('6. Anlatalım', dIS('ki6', 'Metinde <b>bağlaç</b> olan “ki”lere dokun.', 'Bu yıl tatilimizi Hıdırellez şenliğine denk getirdik. Bizimkiler sergileri gezerken ben bir mâni atışmasına karıştım. Mâniler çalgısızdı ama sanki bir konserdeydim. Teyzeler öyle tatlı atışıyorlardı {ki} oradan ayrılamadım. Duydum {ki} bu şenlik her yıl yapılıyormuş. Bahçedeki gül benim, dalındaki bülbül benim!', 'Bizimkiler (zamir yapan ek), sanki (kalıplaşmış), bahçedeki/dalındaki (sıfat yapan ek) bitişiktir.')),
    ET('6. Anlatalım', dSN('ki6', 'Metindeki “ki”leri yazılışlarına ve görevlerine göre grupla.', ['Ayrı – bağlaç', 'Bitişik – ek', 'Bitişik – kalıplaşmış'], [['atışıyorlardı ki', 0], ['bizimkiler', 1], ['sanki', 2], ['bahçedeki', 1], ['mademki', 2], ['duydum ki', 0], ['dalındaki', 1]], null, MANI)),
    ET('7. Anlatalım', dKS('kalipsoz', 'Durumlara uygun iyi dilek sözlerini yaz.', 'Yemek hazırlayana: “[[Eline sağlık|Ellerine sağlık|Ellerin dert görmesin]]!” · Yolculuğa çıkana: “[[Yolun açık olsun|Hayırlı yolculuklar|İyi yolculuklar]]!” · Hasta olana: “[[Geçmiş olsun]]!”', null, 'Kalıp sözler toplumun inceliğini yansıtır.')),
    ET('7. Anlatalım', dMC('kalipsoz', '“Şafak kaç?” sorusuna “Atarsa 42!” cevabını veren asker ne demek istiyor?', ['Askerliğinin bitmesine 42 gün kaldığını', '42 kez şafağın söktüğünü gördüğünü', 'Saatin 4.20 olduğunu', '42 arkadaşı olduğunu'], ['Doğru: “şafak atarsa” = gün geçerse.', 'Kalıp sözün anlamı bu değil.', 'Hayır.', 'Hayır.']))
  ];
  D.gorev = [{ ad: 'Görev: Kaşık Atölyesi', bag: KASIK, adimlar: [
    dKN('aciklayici', KASIK, 'Bu açıklayıcı metnin <b>tanıtım</b> cümlesi hangisidir? Bölümü seç, sonra cümleye dokun.', ['Tanıtım', 'Açıklama', 'Sonuç', 'Örnek'], 0, 'İlk cümle kaşığı genel hatlarıyla tanıtır.'),
    dGK('gorsel', 'Bir kaşık ustası bir haftada şu kaşıkları oydu: <b>çay kaşığı 8, tatlı kaşığı 6, yemek kaşığı 10, kepçe 2</b>. Bu verilerle sütun grafiğini oluştur.', [['çay|kaşığı', 8], ['tatlı|kaşığı', 6], ['yemek|kaşığı', 10], ['kepçe', 2]], 10, { adim: 2, birim: 'adet', eksen: 'Kaşık sayısı', basliklar: ['Bir haftada oyulan kaşıkların türlere göre sayısı', 'Kaşıkların fiyatları', 'Kaşık havası oynayan kişi sayısı'] }),
    dMC('gorsel', 'Grafiğe göre usta bir haftada toplam kaç kaşık ve kepçe oymuştur?', ['26', '24', '10', '28'], ['Doğru: 8 + 6 + 10 + 2 = 26.', 'Hayır.', 'En çok oyulan türün sayısı.', 'Hayır.']),
    dKS('kalipsoz', 'Ustanın kaşıklarını satın aldın. Ustaya ne dersin, usta sana ne cevap verir? Kalıp sözleri yaz.', 'Sen: “[[Hayırlı işler|Eline sağlık|Ellerine sağlık|Bereketli olsun]]!” · Usta: “[[Güle güle kullan|Güle güle kullanın|Sağ ol]]!”'),
    dAC('aciklayici', 'Metinden öğrendiklerinle kaşığı bir yabancı arkadaşına tanıtan <b>üç cümlelik</b> bir açıklama yaz: tanım, bir örnek ve bir sonuç cümlesi olsun.', [[2, 'Tanım', ['kullanilan', 'denir', 'yarayan', 'aractir', 'esyadir'], 1], [2, 'Örnek', ['ornegin', 'mesela', 'kasik havasi', 'cay kasigi', 'tatli kasigi', 'simsir'], 1], [1, 'Sonuç', ['kisacasi', 'sonuc olarak', 'bu yuzden', 'yani'], 1]], 'Kaşık, yemeği ağza götürmeye yarayan saplı bir araçtır. Örneğin Anadolu’da şimşir ağacından oyulan kaşıklar, kaşık havası denen halk oyununda ritim tutmak için de kullanılır. Kısacası kaşık hem soframızın hem kültürümüzün parçasıdır.')
  ] }];
  D.uret = [ZOR(dRS('anafikir', '🎨 “Kaşık” içeriğinin ana fikrini (kaşığın hem mutfağımızın hem kültürümüzün parçası olması) anlatan bir resim oluştur.', [['🥄', 'kaşık', true], ['🍲', 'çorba', true], ['💃', 'halk oyuncusu', true], ['🌳', 'şimşir ağacı', true], ['🪵', 'tahta', null], ['🎵', 'müzik', null], ['🚀', 'roket', false], ['💻', 'bilgisayar', false], ['🏀', 'basketbol topu', false]], { zemin: ['koy', 'oda'], c: [[3, 'Ana fikir', ['kasik', 'kultur', 'mutfak', 'sofra', 'oyun'], 2]], m: 'Kaşık: sofrada da halayda da', en: 6 }))];
  D.yazmalar = [
    { baslik: '📖 Fıkrayı yeniden anlat', tur: 'hikaye', gorev: 'Nasreddin Hoca’nın “Kazan Doğurdu” fıkrasını <b>kazanın ağzından (“ben” diyerek)</b> yeniden anlat. İstersen fıkranın sonunu değiştir.',
      adimlar: ['Kazan olarak kendini tanıt.', 'Hoca’nın seni ödünç almasını anlat.', 'İçine konan küçük tencereyi ve “doğurma” olayını anlat.', 'Komşunun tepkisini ve fıkranın sonunu yaz (istersen değiştir).'],
      plan: { soru: 'Hikâyende neler olacak?', fikir: ['Kazanın kendini tanıtması', 'Komşunun evinden Hoca’nın evine yolculuk', 'Küçük tencerenin gelişi', 'Komşunun sevinci', 'Kazanın “ölmesi”', 'Yeni bir son'], en: 3 },
      taslak: { min: 70, cumle: 6, kelimeler: ['Hoca', 'komşu', 'tencere'], kelAd: 'Fıkranın kişileri ve nesneleri', kelEn: 2 },
      ozk: ['Hikâyeyi kazanın ağzından (“ben”) anlattım.', 'Konuşma çizgisiyle en az bir konuşma yazdım.', 'Olayları sıralı anlattım.', '“ki”leri doğru yazdım.'],
      model: 'Ben, komşunun mutfağında yıllardır duran büyük bir bakır kazanım. Bir gün Nasreddin Hoca beni ödünç aldı. Birkaç gün sonra beni geri götürürken içime küçük bir tencere koydu.<br>— Komşu, kazanın doğurdu, dedi.<br>Komşu çok sevindi ve ikimizi de aldı. Birkaç hafta sonra Hoca beni yine istedi ama bu sefer geri getirmedi. Komşu kapıya gelince Hoca üzgün bir yüzle “Kazanın öldü.” dedi. Komşu kızdı ama Hoca güldü: “Doğurduğuna inandın da öldüğüne neden inanmıyorsun?” Ben de içimden güldüm, çünkü ne doğurmuştum ne de ölmüştüm!' },
    { baslik: '🤲 Bir kalıp sözün kartı', tur: 'bilgi', gorev: 'Sevdiğin bir kalıp sözü (Eline sağlık, Geçmiş olsun, Hayırlı tezkereler…) anlatan <b>açıklayıcı bir paragraf</b> yaz. Sözü ilk kimden duyduğunu, hangi durumlarda kullanıldığını ve kalıp cevabını belirt.',
      plan: { soru: 'Kartında neleri anlatacaksın?', fikir: ['Sözü ilk kimden duyduğum', 'Hangi durumlarda söylendiği', 'Kalıp cevabı', 'Sözün içinde tekrar eden kelime', 'Sözün bende uyandırdığı duygu'], en: 3 },
      taslak: { min: 45, cumle: 4, kelimeler: ['söylenir', 'kullanılır', 'cevap', 'durum'], kelAd: 'Açıklama ifadeleri', kelEn: 2 },
      ozk: ['Sözün hangi durumda kullanıldığını açıkladım.', 'Kalıp cevabı yazdım.', 'Açık ve düzenli bir paragraf yazdım.'],
      model: '“Eline sağlık!” sözünü ilk kez ninemden duydum. Bu söz, birisi bizim için yemek yaptığında ya da emek verdiğinde teşekkür etmek için söylenir. Kalıp cevabı genellikle “Afiyet olsun.” olur. Bu söz bana emeğe saygı göstermeyi hatırlatır.' }
  ];
})();
/* =====================================================================
   6. SINIF – KİTAPLA UYUMLU · TEMA 2 · METİN 1: Cepheye Koşan At
   Kitap: Hazırlık (fedakârlık, fotoğraf), 1. Anlayalım (anahtar kelime, kavram alanı), 2. Anlayalım (duygu tablosu),
   3. Anlayalım (çıkarım, ana fikir), 4. Anlayalım (Tekâlif-i Milliye izleme), 5. Anlayalım (hikâye unsurları, olay zinciri, “halka kopsaydı”),
   6. Anlayalım (Kara Fatma – değerler), 1. Anlatalım (önemli/önemsiz olay, özet), 2. Anlatalım (donuk fotoğraf),
   3. Anlatalım (ekle yeni varlık adı: kitaplık, kitapçı), 4. Anlatalım (etkili ve zengin cümle), 5. Anlatalım (empatiyle mektup)
   ===================================================================== */
Object.assign(KONULAR, {
  kavramalani: { a: 'Kavram alanı ve anahtar kelimeler', g: 'Söz varlığı', kz: 'Aynı kavram alanına giren kelimeleri belirler.', on: 'Bir kelimenin etrafında onunla ilgili kelimeleri topla: at → yele, tımar, kaşağı, eyer, üzengi.' },
  olayorgusu: { a: 'Olay örgüsü, önemli olaylar ve özet', g: 'Okuma', kz: 'Olay örgüsündeki önemli olayları belirleyerek metni özetler.', on: 'Olayları oluş sırasına diz; olay örgüsünü değiştiren olaylara 1, değiştirmeyenlere 0 ver; 1’lerle özet yaz.' },
  mektup6: { a: 'Mektup yazma', g: 'Yazma', kz: 'Mektubun bölümlerine uygun, empati kurarak mektup yazar.', on: 'Yer-tarih, hitap, giriş, gelişme, sonuç, saygı sözü ve imza sırasını hatırla.' }
});

KONU('kavramalani', 'Kavram alanı: kelime aileleri', '🧺', [
  KART('Kavram alanı nedir?', ['dusun', 'Bir kelimeyi düşününce aklına gelen ilgili kelimeler onun kavram alanını oluşturur.'],
    `<p>Aynı konuyla, aynı yaşam alanıyla ilgili kelimeler bir <b>kavram alanı</b> oluşturur. Kavram alanları metni anlamamızı ve kelime hazinemizi genişletmemizi sağlar.</p>
     ${TBL(['Merkez kelime', 'Kavram alanı'], [['At', 'kısrak, tay, yele, toynak, nal, eyer, üzengi, gem, yular, kaşağı, tımar etmek, ahır, yalak'], ['Cephe', 'asker, cephane, süngü, siper, nefer, subay, mevzi, kağnı'], ['Köy', 'kerpiç ev, ambar, ağıl, harman, meydan, çeşme, tarla'], ['Fedakârlık', 'bağış, vermek, paylaşmak, vazgeçmek, feda etmek, yardım']])}
     ${KK('Anahtar kelime ile farkı', 'Anahtar kelimeler metnin ana düşüncesini taşır (vatan, fedakârlık, Gülcemâl). Kavram alanı ise bir kelimenin çevresindeki kelime ailesidir (at: yele, eyer…).')}`,
    { t: 'sinif', q: 'Kelimeyi ait olduğu kavram alanına yerleştir.', sut: ['At', 'Cephe', 'Köy'], s: [['kaşağı', 0], ['süngü', 1], ['ambar', 2], ['üzengi', 0], ['siper', 1], ['harman', 2], ['yele', 0], ['nefer', 1]] })
], KONULAR.kavramalani);

KONU('olayorgusu', 'Olay örgüsü ve özetleme', '⛓️', [
  KART('Olay örgüsü bir zincirdir', ['dusun', 'Bir halka koparsa zincir dağılır; önemli bir olayı çıkarırsan hikâye bozulur.'],
    `<p><b>Olay örgüsü</b>, hikâyedeki olayların birbirine sebep-sonuç ilişkisiyle bağlanarak oluşturduğu bütündür.</p>
     ${TBL(['Bölüm', 'İçerik'], [['Serim', 'Kişiler, yer ve zaman tanıtılır. (Kurak bozkıra yağmur yağar, Ahmet Gülcemâl’i tımar eder.)'], ['Düğüm', 'Sorun ortaya çıkar, merak artar. (Tekâlif-i Milliye ilan edilir, köy elindekini vermelidir.)'], ['Çözüm', 'Sorun çözülür. (Gülcemâl cepheye gönderilir.)']])}
     ${KK('Önemli mi önemsiz mi?', '<b>Önemli olay (1):</b> Çıkarılırsa hikâyenin akışı bozulur.<br><b>Önemsiz ayrıntı (0):</b> Çıkarılsa da hikâye anlaşılır (kısrağın yalaktan su içmesi gibi).')}
     ${OZ('Özet yazarken yalnızca önemli olayları (1) kendi cümlelerinle, oluş sırasına göre anlat.')}`,
    { t: 'sinif', q: 'Olay, olay örgüsü için önemli mi?', sut: ['Önemli (1)', 'Ayrıntı (0)'], s: [['Subay, Tekâlif-i Milliye emrini köylülere iletir.', 0], ['Kısrak yalaktan birkaç yudum su içer.', 1], ['Dede ve nine Gülcemâl’i cepheye göndermeye karar verir.', 0], ['Çocuk kısrağın çamurlarını bakraçla siler.', 1], ['Yaşlı bir kadın köylüleri cesaretlendirir.', 0]] }),
  KART('Hikâyenin ana unsurları', ['mutlu', 'Şahıs ve varlık kadrosu, yer ve zaman hikâyenin iskeletidir.'],
    `${TBL(['Unsur', 'Ana unsur', 'Yardımcı unsur'], [['Şahıs ve varlık kadrosu', 'Ahmet, Gülcemâl, dede, nine', 'Subay, köylüler, yeni gelin, küçük kız'], ['Yer', 'Bedesten Köyü (Kırıkkale)', 'Köy meydanı, ahır, kerpiç evler'], ['Zaman', '10 Ağustos 1921, Millî Mücadele yılları', 'İkindi sonrası']])}
     ${KK('Zaman ile kişiler arasındaki ilişki', 'Hikâye savaş yıllarında geçtiği için köyde yalnızca yaşlılar, kadınlar ve çocuklar kalmıştır; Ahmet’in babası cephededir. Zaman, kişi kadrosunu da belirler.')}`)
], KONULAR.olayorgusu);

KONU('mektup6', 'Mektup nasıl yazılır?', '✉️', [
  KART('Mektubun bölümleri', ['mutlu', 'Mektup, uzaktaki birine kalbinden geçenleri yazmanın en eski yoludur.'],
    `${TBL(['Bölüm', 'Yeri', 'Örnek'], [['Yer ve tarih', 'Sağ üst köşe', 'Bedesten Köyü, 10.08.1921'], ['Hitap', 'Sol başta, virgülle biter', 'Sevgili asker ağabeyim,'], ['Giriş', 'Hâl hatır sorma, kendini tanıtma', 'Ben Ahmet. Umarım iyisindir.'], ['Gelişme', 'Asıl konu', 'Gülcemâl’in huyları, sevdiği yiyecekler…'], ['Sonuç', 'İyi dilek, selam', 'Ona iyi bak, yolunuz açık olsun.'], ['Saygı/sevgi sözü ve imza', 'Sağ alt', 'Sevgiyle, Ahmet']])}
     ${KK('Empati', 'Kendini mektubu yazan kişinin yerine koy: Onun duyguları, endişeleri, umutları neler? Mektup bu duyguları yansıtmalı.')}
     ${DK('Hitaptan sonra <b>virgül</b> konur; hitap ve imza ayrı satırlara yazılır.')}`,
    { t: 'sira', q: 'Mektubun bölümlerini doğru sıraya diz.', o: ['Yer ve tarih', 'Hitap', 'Giriş (hâl hatır)', 'Gelişme (asıl konu)', 'Sonuç (iyi dilek)', 'İmza'] })
], KONULAR.mektup6);

(function () {
  const D = DERS.t2m1;
  D.kart = ['kavramalani', 'olayorgusu', 'yapcek', 'mektup6'];
  const OZET = bCUM('Cepheye Koşan At (kısa özet)', ['Aylardır kurak olan bozkıra sonunda yağmur yağar ve kısrak Gülcemâl, Ahmet’in ıslığıyla koşarak gelir.', 'Ahmet, kısrağını sevgiyle tımar ederken dedesi gelir ve vatanın zor durumda olduğunu anlatır.', 'Köy meydanında bir subay, Tekâlif-i Milliye emrini okur ve halktan yardım ister.', 'Önce çekingen olan köylüler, yaşlı bir kadının cesur sözleriyle harekete geçer ve ellerinde ne varsa verir.', 'Ahmet eve döndüğünde ninesinin Gülcemâl’e kına yaktığını görür: Gülcemâl de cepheye gidecektir.']);
  D.etkinlik = [
    ET('🟢 Hazırlık', dCK('cikarim', '“Fedakârlık” kavramı içinde hangi duyguları ve davranışları barındırır? Uygun olanların hepsini işaretle.', ['Sevdiği bir şeyden başkası için vazgeçmek', 'Sorumluluk duymak', 'Sevgi ve bağlılık', 'Yalnızca kendini düşünmek', 'Kıskançlık'], [0, 1, 2], ['Doğru.', 'Doğru.', 'Doğru.', 'Fedakârlığın tersi: bencillik.', 'İlgisiz.'])),
    ET('1. Anlayalım', dCK('kavramalani', 'Metnin görsellerinden ve konusundan hareketle metin için <b>önemli</b> olan anahtar kelimeleri seç.', ['vatan', 'cephe', 'fedakârlık', 'Gülcemâl', 'Tekâlif-i Milliye', 'yalak', 'kerpiç'], [0, 1, 2, 3, 4], ['Doğru.', 'Doğru.', 'Doğru.', 'Doğru: başlıktaki at.', 'Doğru.', 'Ayrıntı.', 'Ayrıntı.'])),
    ET('1. Anlayalım', dSN('kavramalani', 'Kelimeleri aynı kavram alanındaki kelimelerle grupla.', ['At', 'Tımar etmek', 'Cephe'], [['kısrak', 0], ['kaşağıyla taramak', 1], ['süngü', 2], ['tay', 0], ['yelesini temizlemek', 1], ['cephane', 2], ['toynak', 0], ['kirini pasını atmak', 1], ['nefer', 2]])),
    ET('2. Anlayalım', ZOR(dTB('karakter', 'Ahmet’in olaylar boyunca hissettiği duyguları tabloya işaretle.', ['Sevinç, sevgi', 'Üzüntü, kaygı', 'Kararlılık, olgunluk'], [['Yağmurdan sonra Gülcemâl’i gördüğünde', 0], ['Dedesi vatanın zor durumunu anlattığında', 1], ['Küçük bir kızın bez bebeğini askere verdiğini gördüğünde', 2], ['Ninesinin Gülcemâl’e kına yaktığını gördüğünde', 1, 2]], OZET, 'Ahmet önce sevinçli, sonra kaygılı; bez bebeği gören Ahmet karar verir; kınada hem hüzün hem olgunluk vardır.'))),
    ET('2. Anlayalım', dMC('karakter', 'Ahmet’in duygularının <b>sevinçten kararlılığa</b> doğru değişmesinin asıl sebebi nedir?', ['Herkesin sevdiğini vatan için feda ettiğini görmesi', 'Yağmurun yağması', 'Subaydan korkması', 'Atına kızması'], ['Doğru: bez bebeğini veren küçük kız onun dönüm noktasıdır.', 'Sevincin sebebi.', 'Metinde böyle bir şey yok.', 'Atını çok sever.'])),
    ET('3. Anlayalım', dKN('cikarim', OZET, 'Ninesinin Gülcemâl’e <b>kına yakmasının</b> sebebini anlamamızı sağlayan bilgi hangi cümlede? Sebebi seç, sonra cümleye dokun.', ['Kısrağın cepheye, yani bir tür askerliğe uğurlanması', 'Bir düğün yapılacak olması', 'Kısrağın hasta olması', 'Bayram gelmesi'], 4, 'Anadolu’da askere gidenlere kına yakılır; Gülcemâl de cepheye uğurlanıyor.')),
    ET('3. Anlayalım', dMC('anafikir', 'Dede “Bu topraklardan gidersek türküler susar, ozanlar dilsiz kalır.” derken neyi vurgulamak istemektedir?', ['Vatanı kaybedersek kültürümüzü ve dilimizi de kaybedeceğimizi', 'Türkülerin artık söylenmediğini', 'Ozanların çok yaşlandığını', 'Köyde müzik yasaklandığını'], ['Doğru.', 'Mecaz anlamı kaçırıyor.', 'İlgisiz.', 'İlgisiz.'])),
    ET('3. Anlayalım', dMC('anafikir', '“Cepheye Koşan At” metninin <b>ana fikri</b> hangisidir?', ['Vatan söz konusu olduğunda millet, en sevdiği varlıklarını bile fedakârca verir.', 'Atlar insanların en iyi dostudur.', 'Kuraklık köylüleri çok zor durumda bırakır.', 'Çocuklar büyüklerini dinlemelidir.'], ['Doğru.', 'Metinde geçse de ana fikir değil.', 'Serimde geçen bir ayrıntı.', 'Ana fikir değil.'])),
    ET('4. Anlayalım', dTB('cikarim', 'Tekâlif-i Milliye’de halkın orduya verdiklerini, hangi ihtiyacı karşıladıklarına göre işaretle.', ['Askerin giyimi', 'Askerin beslenmesi', 'Taşıma'], [['yün çorap', 0], ['buğday, arpa', 1], ['kağnı, öküz', 2], ['fanila', 0], ['at', 2], ['un', 1]])),
    ET('4. Anlayalım', dMC('cikarim', 'Tekâlif-i Milliye’nin uygulandığı köy meydanında kadın, yaşlı ve çocukların çoğunlukta olmasının sebebi nedir?', ['Genç erkeklerin cephede savaşıyor olması', 'Erkeklerin tarlada çalışması', 'Kadınların daha meraklı olması', 'Toplantının okulda yapılması'], ['Doğru.', 'Metinle uyuşmuyor.', 'Dayanaksız.', 'Toplantı meydanda.'])),
    ET('5. Anlayalım', dHR('unsur', 'hikaye', '', 'Hikâyenin <b>ana</b> unsurlarını kutulara yerleştir.', ['Şahıs ve varlık kadrosu|👥=Ahmet, Gülcemâl, dede ve nine', 'Yer|📍=Bedesten Köyü', 'Zaman|⏳=Millî Mücadele yılları (1921)'], ['İstanbul', 'Subay ve askerler', 'Kurtuluştan sonra'], OZET)),
    ET('5. Anlayalım', ZOR(dSR('olayorgusu', 'Olay zincirinin halkalarını olay örgüsüne göre sırala.', ['Aylardır yağmur yağmayan bozkıra yağmur yağar.', 'Gülcemâl bir ıslıkla Ahmet’in yanına koşar.', 'Dedesi, Ahmet’e vatanın zor durumunu anlatır.', 'Bir subay Tekâlif-i Milliye emrini köylülere iletir.', 'Yaşlı bir kadın köylüleri cesaretlendirir.', 'Bütün köy elinde ne varsa cepheye gönderir.', 'Dede ve nine Gülcemâl’i cepheye göndermeye karar verir.']))),
    ET('5. Anlayalım', dAC('olayorgusu', 'Zincirin altıncı halkası (“Bütün köy elinde ne varsa cepheye gönderir.”) kopmuş olsaydı neler yaşanabilirdi? Sebep-sonuç ilişkisi kurarak açıkla.', [[3, 'Sonuç', ['gondermez', 'vermezdi', 'vermeseydi', 'yardim', 'ordu', 'asker', 'aç kal', 'usur', 'cephane'], 2], [2, 'Sebep-sonuç ifadesi', ['cunku', 'bu yuzden', 'icin', 'bu nedenle', 'olurdu', 'olabilirdi'], 1]], 'Köylüler yardım göndermeseydi askerler üşür, aç kalır ve cephane bulamazdı. Bu yüzden ordu zayıf düşer, belki Gülcemâl’in gönderilmesine de gerek kalmadan vatan elden gidebilirdi.')),
    ET('5. Anlayalım', dMC('unsur', 'Hikâyenin şahıs kadrosunda Ahmet’in babasının yer almamasının sebebi, hikâyenin <b>zamanı</b> ile nasıl ilişkilidir?', ['Hikâye savaş yıllarında geçer, baba cephededir.', 'Baba şehirde çalışmaktadır.', 'Hikâye bir bayram gününde geçer.', 'Baba başka bir köye taşınmıştır.'], ['Doğru: dede, babanın cephe yoluna düştüğünü söyler.', 'Metinle uyuşmuyor.', 'Hayır.', 'Hayır.'])),
    ET('6. Anlayalım', dCK('cikarim', 'Millî Mücadele’nin kadın kahramanı Kara Fatma’nın hayatıyla ilgili olan değerleri işaretle.', ['Cesaret', 'Vatanseverlik', 'Azim ve kararlılık', 'Sorumluluk', 'Teknoloji', 'Bilim'], [0, 1, 2, 3], ['Doğru.', 'Doğru.', 'Doğru.', 'Doğru.', 'İlgisiz.', 'İlgisiz.'])),
    ET('1. Anlatalım', dAC('olayorgusu', 'Yalnızca <b>önemli olayları</b> kullanarak “Cepheye Koşan At” hikâyesini <b>en fazla dört cümleyle</b> kendi sözlerinle özetle.', [[2, 'Tekâlif-i Milliye', ['tekalif', 'subay', 'yardim', 'emir', 'ordu'], 1], [2, 'Köylülerin fedakârlığı', ['koylu', 'koy halki', 'ne varsa', 'verdi', 'gonderdi'], 1], [1, 'Gülcemâl’in cepheye gitmesi', ['gulcemal', 'kisrak', 'at'], 1]], 'Millî Mücadele yıllarında bir subay, Bedesten Köyü’ne gelip Tekâlif-i Milliye emrini okur. Yaşlı bir kadının cesaretlendirmesiyle köylüler ellerinde ne varsa orduya verir. Ahmet’in dedesi ve ninesi de tek varlıkları olan kısrak Gülcemâl’i cepheye gönderir.')),
    ET('2. Anlatalım', dES('olayorgusu', 'Donuk fotoğraf! Arkadaşlarının verdiği pozu, temsil ettiği olay halkasıyla eşleştir.', [['Bir çocuk elini ağzına götürüp ıslık çalıyor, bir öğrenci koşan bir at gibi duruyor.', 'Gülcemâl bir ıslıkla Ahmet’in yanına koşar.'], ['Bir öğrenci elinde kâğıtla yüksekte, diğerleri başları önde dinliyor.', 'Subay Tekâlif-i Milliye emrini iletir.'], ['Bir öğrenci yumruğunu sıkmış, diğerleri ona doğru dönmüş.', 'Yaşlı bir kadın köylüleri cesaretlendirir.'], ['Öğrenciler ellerindeki çuvalları ve çorapları uzatıyor.', 'Bütün köy elinde ne varsa gönderir.']])),
    ET('3. Anlatalım', dSN('yapcek', 'Koyu yazılan ek, kelimeyi <b>yeni bir varlığın adı</b> yapmış mı?', ['Yeni varlık adı (yapım eki)', 'Aynı varlık, çekim eki'], [['kitap<b>lık</b>', 0], ['kitap<b>lar</b>', 1], ['kitap<b>çı</b>', 0], ['kitab<b>ı</b>', 1], ['göz<b>lük</b>', 0], ['sokağ<b>ın</b>', 1], ['kahve<b>ci</b>', 0]])),
    ET('3. Anlatalım', dKS('yapcek', 'Kök ve ekleri ayırarak yaz (örnek: kitap-lık).', 'kitapçı → [[kitap-çı|kitap çı|kitap+çı]] · tuzluk → [[tuz-luk|tuz luk|tuz+luk]] · kunduracı → [[kundura-cı|kundura cı|kundura+cı]]', null, 'Kök anlamlı en küçük parçadır; yapım ekleri yeni kelime türetir.')),
    ET('4. Anlatalım', dMC('sozvar', 'Aşağıdaki cümlelerden hangisi “çalışkanlık” ile “vatan sevgisi” arasındaki ilgiyi en <b>doğru, güzel ve etkili</b> biçimde anlatır?', ['Vatanını seven, alnının teriyle onu her gün yeniden kurar.', 'Çalışmak iyidir, vatan da iyidir.', 'Çalışkan olmak vatan sevmektir herhalde.', 'Vatan sevgisi çalışkanlık işte.'], ['Doğru: mecazlı, açık ve etkili.', 'Kuru ve ilişkisiz.', 'Belirsiz ve zayıf.', 'Eksik cümle.'])),
    ET('4. Anlatalım', dAC('sozvar', 'Aşağıdaki yalın cümleyi deyim, benzetme ya da mecaz kullanarak <b>zenginleştir</b>:<br><i>Ahmet çok üzüldü ve atına baktı.</i>', [[3, 'Zenginleştirme (deyim / benzetme / mecaz)', ['gibi', 'sanki', 'yuregi', 'gozleri', 'boğaz', 'bogaz', 'dugum', 'kara bulut', 'omuz', 'yikil', 'aglamakli', 'buz kesti', 'sizla'], 1], [2, 'Konu', ['ahmet', 'gulcemal', 'at', 'kisrak'], 1]], 'Ahmet’in yüreği burkuldu; dolu dolu gözlerle, bir daha göremeyecekmiş gibi Gülcemâl’e baktı.'))
  ];
  D.gorev = [{ ad: 'Görev: Bir Köyün Fedakârlığı', bag: bMET('Tekâlif-i Milliye defteri (örnek)', 'Askerler köylülerin verdiklerini tek tek deftere yazdı: <b>yün çorap 40 çift, buğday 25 çuval, fanila 30 adet, kağnı 5 tane</b>. Bunlara ek olarak köyün tek kısrağı Gülcemâl de cepheye gönderildi.'), adimlar: [
    dGK('gorsel', 'Defterdeki bilgilere göre sütun grafiğini oluştur.', [['yün|çorap', 40], ['buğday', 25], ['fanila', 30], ['kağnı', 5]], 40, { adim: 5, birim: 'adet', eksen: 'Miktar', basliklar: ['Köylülerin orduya verdiği yardımlar', 'Köyün nüfusu', 'Cephedeki asker sayısı'] }),
    dMC('gorsel', 'Grafiğe göre aşağıdakilerden hangisi <b>söylenemez</b>?', ['Köylüler en az buğday vermiştir.', 'En çok verilen yardım yün çoraptır.', 'Fanila sayısı buğday çuvalı sayısından fazladır.', 'Kağnı sayısı en azdır.'], ['Doğru: en az verilen kağnıdır.', 'Söylenebilir.', 'Söylenebilir.', 'Söylenebilir.']),
    dSN('cikarim', 'Yardımlar askerin hangi ihtiyacını karşılar?', ['Giyim', 'Beslenme', 'Taşıma'], [['yün çorap', 0], ['buğday', 1], ['fanila', 0], ['kağnı', 2], ['Gülcemâl', 2]]),
    dAC('anafikir', 'Bir köyün elindeki her şeyi orduya vermesi, Millî Mücadele’nin nasıl kazanıldığını anlatır? İki cümleyle açıkla ve metinden bir örnek ver.', [[3, 'Birlik ve fedakârlık', ['birlik', 'fedakar', 'beraber', 'el ele', 'butun millet', 'herkes'], 1], [2, 'Metinden örnek', ['gulcemal', 'corap', 'bez bebek', 'beşibiryerde', 'besibiryerde', 'bastonu', 'kagni', 'bugday'], 1]], 'Millî Mücadele, bütün milletin birlik olup fedakârlık yapmasıyla kazanıldı. Örneğin ihtiyar bir ana kendi bastonunu bile askerlere verdi, Ahmet’in ailesi de tek varlıkları olan Gülcemâl’i cepheye gönderdi.')
  ] }];
  D.uret = [ZOR(dRS('anafikir', '🎨 “Cepheye Koşan At” metninin ana fikrini (vatan için en sevdiğimizden bile vazgeçebilmek) anlatan bir resim oluştur.', [['🐎', 'Gülcemâl', true], ['🧒', 'Ahmet', true], ['🇹🇷', 'bayrak', true], ['🧦', 'yün çorap', true], ['🌾', 'buğday', null], ['🌧️', 'yağmur', null], ['🎡', 'lunapark', false], ['📱', 'telefon', false], ['🍦', 'dondurma', false]], { zemin: ['koy', 'gok'], c: [[3, 'Ana fikir', ['vatan', 'fedakar', 'feda', 'gulcemal', 'cephe', 'vazgec'], 1]], m: 'Vatan için en sevdiğimizi bile veririz', en: 6 }))];
  D.yazmalar = [{ baslik: '✉️ Ahmet’ten askere mektup', tur: 'mektup', gorev: 'Kendini Ahmet’in yerine koy. Gülcemâl’e cephede yoldaşlık edecek askere bir mektup yaz. Gülcemâl’le yaşadığın bir maceradan, onun sevdiği ve sevmediği şeylerden söz et.',
    adimlar: ['Yer ve tarihi yaz.', 'Askere uygun bir hitapla başla.', 'Kendini tanıt, Gülcemâl’i anlat.', 'Onunla ilgili bir anını ve isteklerini yaz.', 'İyi dileklerle bitir, imzanı at.'],
    plan: { soru: 'Mektubunda neler olacak?', fikir: ['Gülcemâl’in sevdiği yiyecekler', 'Onu ıslıkla çağırmam', 'Birlikte yaşadığımız bir macera', 'Onu nasıl tımar edeceği', 'Asker ağabeye dualarım', 'Vatan için duyduğum gurur'], en: 3 },
    taslak: { min: 70, cumle: 6, kelimeler: ['Gülcemâl', 'vatan', 'cephe'], kelAd: 'Metinden kelimeler', kelEn: 2 },
    ozk: ['Kendimi Ahmet’in yerine koyarak yazdım.', 'Mektubun bölümlerini (yer-tarih, hitap, imza) yazdım.', 'Bir anıyla mektubumu zenginleştirdim.', 'Başlatma, sürdürme ve sonlandırma ifadeleri kullandım.'],
    model: 'Bedesten Köyü, 10 Ağustos 1921<br>Sevgili asker ağabeyim,<br>Ben Ahmet. Bu mektubu Gülcemâl’in eyerine sıkıştırıyorum. O benim en yakın arkadaşımdır. Ona ıslık çalarsan rüzgâr gibi yanına koşar. En çok taze arpayı ve elmayı sever ama gök gürültüsünden biraz korkar. Geçen yaz dere taşınca beni sırtında karşıya geçirmişti. Lütfen onu her akşam kaşağıyla tımar et, yelesini okşa. Ben de burada senin ve Gülcemâl’in sağ salim dönmeniz için dua edeceğim.<br>Yolunuz açık olsun.<br>Sevgiyle, Ahmet' }];
})();
/* =====================================================================
   6. SINIF – KİTAPLA UYUMLU · TEMA 2 · METİN 2: Vatan (şiir)
   Kitap: Hazırlık (bülbül-altın kafes), 1. Anlayalım (kelime bulma), 2. Anlayalım (şiir-düzyazı kavram haritası),
   3. Anlayalım (yer-ifade gerekçesi, kendi yöreni ekle), 4-5. Anlayalım (benzetme, coğrafi/coğrafi olmayan benzetmeler),
   6. Anlayalım (aynı kökten kelime türetme), 7-8. Anlayalım (Çanakkale – Şiir Şiir Türkiye karşılaştırması),
   1-2. Anlatalım (çağrışım, geçiş ifadeleriyle zincir cümle), 3. Anlatalım (bakış açısı), 4. Anlatalım (-de eki Bom oyunu),
   5. Anlatalım (Vatanını en çok seven görevini en iyi yapandır), 6. Anlatalım (bayrağın dilinden mektup), 7. Anlatalım (kulüp yazışması)
   Not: Kitaptaki şiir telifli olduğundan, aynı yapıda özgün bir şiir kullanılmıştır.
   ===================================================================== */
Object.assign(KONULAR, {
  sanat6: { a: 'Söz sanatları: benzetme, kişileştirme, konuşturma, abartma, karşıtlık', g: 'Söz sanatları', kz: 'Metindeki söz sanatlarını belirler ve yazılarında kullanır.', on: 'Benzetmede benzeyen-benzetilen-benzetme yönü-edat ögelerini bul; insana ait özellik verilmişse kişileştirme, konuşturulmuşsa konuşturma, olduğundan büyük/küçük anlatılmışsa abartma, zıt kavramlar birlikte kullanılmışsa karşıtlıktır.' },
  turetme: { a: 'Aynı kökten kelime türetme', g: 'Kelime yapısı', kz: 'Bir kökten yapım ekleriyle yeni kelimeler türetir.', on: 'Kökü bul, ona eklenen yapım eklerinin kelimeye kattığı yeni anlamı fark et: yurt → yurttaş → yurtsever → yurtseverlik.' }
});

KONU('sanat6', 'Söz sanatları', '🎨', [
  KART('Benzetme (teşbih)', ['dusun', 'Benzetmede iki şey arasında ortak bir özellik vardır.'],
    `${KK('Tanım', 'Aralarında ortak bir özellik bulunan iki varlıktan güçsüz olanı güçlü olana benzetmektir.')}
     ${TBL(['Öge', 'Görevi', '“Yurdum, Kapadokya’da peri bacası <b>gibi</b> masalsıdır.”'], [['Benzeyen', 'Benzetilen asıl varlık', 'Yurdum'], ['Benzetilen', 'Özelliği güçlü olan', 'peri bacası'], ['Benzetme yönü', 'Ortak özellik', 'masalsı olmak'], ['Benzetme edatı', 'gibi, kadar, sanki, misali, -ce', 'gibi']])}
     ${DK('Benzetmenin olması için en az <b>benzeyen</b> ve <b>benzetilen</b> bulunmalıdır. “Vatan bir mavi sudur.” cümlesinde edat ve yön yoktur ama yine benzetmedir.')}`,
    { t: 'mc', q: '“Bayrak, rüzgârda bir alev gibi dalgalanıyordu.” cümlesinde <b>benzetilen</b> hangisidir?', o: ['alev', 'bayrak', 'rüzgâr', 'gibi'], ox: ['Doğru.', 'Benzeyen.', 'Benzetme ögesi değil.', 'Benzetme edatı.'] }),
  KART('Kişileştirme ve konuşturma', ['mutlu', 'Bayrak düşünüyorsa kişileştirme, konuşuyorsa konuşturmadır!'],
    `${TBL(['Sanat', 'Tanım', 'Örnek'], [['Kişileştirme', 'İnsan dışındaki varlıklara insana ait özellikler vermek', 'Dağlar ağladı, bulutlar gözyaşı döktü.'], ['Konuşturma', 'İnsan dışındaki varlıkları konuşturmak', 'Bayrak fısıldadı: “Ben buradayım, korkmayın!”']])}
     ${DK('Her konuşturma aynı zamanda bir kişileştirmedir ama her kişileştirme konuşturma değildir.')}`,
    { t: 'sinif', q: 'Söz sanatını seç.', sut: ['Kişileştirme', 'Konuşturma', 'Benzetme'], s: [['Dağlar el ele verip yurdu korudu.', 0], ['Bayrak “Asla yere düşmem!” dedi.', 1], ['Göl, ayna gibi parlıyordu.', 2], ['Şehir sabahları gülümser.', 0], ['Meşale “Sönmeyeceğim!” diye haykırdı.', 1]] }),
  KART('Abartma ve karşıtlık', ['dusun', 'Abartma duyguyu büyütür, karşıtlık zıtlarla anlamı güçlendirir.'],
    `${TBL(['Sanat', 'Tanım', 'Örnek'], [['Abartma (mübalağa)', 'Bir durumu olduğundan çok büyük ya da çok küçük göstermek', 'Bir kıvılcımdım, şimdi koca dağları tutuşturan bir ateşim.'], ['Karşıtlık (tezat)', 'Zıt kavramları bir arada kullanmak', 'Bazen yağmurda ıslanırım, bazen güneşte kavrulurum.']])}
     ${OZ('Söz sanatları anlatımı canlı, etkili ve akılda kalıcı yapar.')}`,
    { t: 'sinif', q: 'Söz sanatını seç.', sut: ['Abartma', 'Karşıtlık'], s: [['Öyle ağladı ki gözyaşları sel oldu.', 0], ['Gündüz güneş, gece yıldız oldum.', 1], ['Sesini dünyanın öbür ucu duydu.', 0], ['Dün küçük bir fidan, bugün ulu bir çınar.', 1]] })
], KONULAR.sanat6);

KONU('turetme', 'Bir kökten kelime ailesi', '🌳', [
  KART('Kök ve türeyen kelimeler', ['mutlu', 'Bir kök bir ağaç gövdesi gibidir; yapım ekleri yeni dallar çıkarır.'],
    `${TBL(['Kök', 'Türeyen kelimeler', 'Kavram adı mı, iş mi?'], [['yurt', 'yurttaş, yurtsever, yurtseverlik', 'Kavram adları'], ['düş (hayal)', 'düşün-mek, düşünce, düşünceli', 'düşünmek iş; düşünce kavram; düşünceli nitelik'], ['sev-', 'sevgi, sevinç, sevimli, sevgili', 'sev- iş; sevgi kavram'], ['göz', 'gözlük, gözcü, gözlem, gözle-mek', 'gözle- iş; gözlem kavram']])}
     ${KK('İşi anlatan kelimeler', 'Sonuna “-mak, -mek” getirilebilen kelimeler bir iş, oluş ya da hareket bildirir: düşünmek, sevmek, gözlemek.')}`,
    { t: 'sinif', q: 'Kelime bir kavramın adı mı, bir işi mi anlatıyor?', sut: ['Kavram adı', 'İş (-mek, -mak)'], s: [['düşünce', 0], ['düşünmek', 1], ['yurtseverlik', 0], ['sevmek', 1], ['sevgi', 0], ['gözlemek', 1]] })
], KONULAR.turetme);

(function () {
  const D = DERS.t2m2;
  D.kart = ['siir6', 'sanat6', 'turetme', 'dede6'];
  const YURT = bMET('Yurdum (Mürek’in şiiri)', 'Yurdum,<br>Trabzon’da hırçın bir dalga,<br>Kapadokya’da bir peri bacası,<br>Van’da bir kedinin iki renkli gözüdür.', 'Yurdum,<br>Pamukkale’de bembeyaz bir basamak,<br>Safranbolu’da ahşap bir evin<br>Pencerede unutulmuş türküsüdür.', 'Yurdum,<br>Dağlar el ele verip korur seni,<br>Bulutlar ağlar, dereler çağlar,<br>Bayrağımız gök gibi her yerde yücedir.');
  D.etkinlik = [
    ET('🟢 Hazırlık', dMC('anafikir', '“Bülbülü altın kafese koymuşlar, ‘Ah vatanım!’ demiş.” sözü ne anlatmaktadır?', ['Hiçbir zenginlik insana vatanının yerini tutamaz.', 'Bülbüller altını sever.', 'Kafesler altından yapılmalıdır.', 'Kuşlar kafeste mutlu olur.'], ['Doğru.', 'Gerçek anlamda düşünülmüş.', 'İlgisiz.', 'Tam tersi.'])),
    ET('1. Anlayalım', ZOR(dBL('sozvar', 'Şiirde geçen kelimeleri anlamlarından ve harf ipuçlarından bul.', [['Kale duvarlarından yüksek, yuvarlak ya da köşeli çıkıntı.', 'BURÇ', [0]], ['Saf, temiz, bulanık olmayan.', 'DURU', [0]], ['Atlı asker.', 'SÜVARİ', [0, 5]], ['Bir şeyin üzerinde dalgalanır gibi görünen parlak çizgiler.', 'HARE', [0]], ['Çok ıssız.', 'IPISSIZ', [0, 6]], ['Su gürültüyle akmak.', 'ÇAĞLAMAK', [0, 7]]], null, null, 'Bu kelimelerin hepsi kitaptaki “Vatan” şiirinde geçer.'))),
    ET('2. Anlayalım', dTB('siir6', 'Özellik şiire mi, düzyazıya mı aittir? (İkisinde de olan özellikler var.)', ['Şiir', 'Düzyazı'], [['Dizelerden oluşur.', 0], ['Paragraflardan oluşur.', 1], ['Ses uyumlarından (uyak, redif) yararlanır.', 0], ['Ana duygu öne çıkar.', 0], ['Düşünceyi geliştirme yollarından yararlanır.', 1], ['Bir konusu vardır.', 0, 1]])),
    ET('2. Anlayalım', dIS('siir6', 'Şiirde en çok tekrar edilen kelimeye <b>her geçtiği yerde</b> dokun.', '{Yurdum,} Trabzon’da hırçın bir dalga, Kapadokya’da bir peri bacası... {Yurdum,} Pamukkale’de bembeyaz bir basamak... {Yurdum,} dağlar el ele verip korur seni.', '“Yurdum” her bölümün başında tekrar edilerek vurgulanmış.')),
    ET('3. Anlayalım', dES('cikarim', 'Şiirdeki ifadeyi, o yere yazılma <b>gerekçesiyle</b> eşleştir.', [['Kapadokya’da bir peri bacası', 'Bölgede rüzgâr ve yağmurla aşınmış kaya oluşumları vardır.'], ['Van’da kedinin iki renkli gözü', 'Gözleri farklı renkte olabilen Van kedisi bu şehre özgüdür.'], ['Pamukkale’de bembeyaz basamak', 'Kireçli sulardan oluşmuş beyaz travertenler vardır.'], ['Safranbolu’da ahşap ev', 'Şehir, korunmuş eski ahşap evleriyle ünlüdür.']], YURT)),
    ET('3. Anlayalım', dAC('sanat6', 'Şiire <b>yaşadığın yöreyi</b> anlatan üç dize ekle: Önce “Yurdum,” yaz; sonra yerin adını, orada ne olduğunu ve neye benzediğini yaz.', [[2, '“Yurdum” ile başlama', ['yurdum'], 1], [2, 'Yer adı (büyük harf ve ek)', ['^[A-ZÇĞİÖŞÜ][a-zçğıöşü]+[’\']?(da|de|ta|te|nda|nde)\\b'], 1], [1, 'Benzetme ya da kişileştirme', ['gibi', 'sanki', 'bir ', 'gulumser', 'aglar', 'soyler', 'bekler'], 1]], 'Yurdum,<br>İstanbul’da martıların sabah türküsü,<br>Boğaz’da iki yakayı birleştiren bir köprüdür.')),
    ET('4. Anlayalım', dMC('sanat6', '“Bulutlar ağlar, dereler çağlar” dizesinde bulutlara hangi özellik verilmiştir?', ['İnsan gibi ağlama özelliği (kişileştirme)', 'Konuşma özelliği (konuşturma)', 'Olduğundan büyük gösterme (abartma)', 'Zıt kavram (karşıtlık)'], ['Doğru: yağmur, bulutların gözyaşı gibi düşünülmüş.', 'Bulutlar konuşmuyor.', 'Abartma yok.', 'Karşıtlık yok.'], null, YURT)),
    ET('4. Anlayalım', dMC('sanat6', '“Dağlar el ele verip korur seni” dizesinde şair <b>neden</b> “el ele vermek” ifadesini seçmiştir?', ['Dağların birbirine bağlı sıralanışıyla milletin birliği arasında ilgi kurmak için', 'Dağların çok yüksek olduğunu göstermek için', 'Dağlarda insanların yaşamadığını anlatmak için', 'Dağların renkli olduğunu anlatmak için'], ['Doğru: sıradağlar birlik içindeki insanlara benzetilmiş.', 'Yükseklikten söz edilmiyor.', 'İlgisiz.', 'İlgisiz.'], null, YURT)),
    ET('5. Anlayalım', dSN('sanat6', 'Şiirdeki benzetmeleri hangi ölçüte göre sınıflandırırsın? Ögeleri yerleştir.', ['Coğrafi yer (şehir, bölge)', 'Coğrafi yer olmayan'], [['Trabzon', 0], ['bayrak', 1], ['Kapadokya', 0], ['bulut', 1], ['Van', 0], ['dalga', 1], ['Safranbolu', 0]], null, YURT)),
    ET('5. Anlayalım', dMC('siir6', 'Şiirde Türkiye’nin farklı bölgelerinden yerlerin anılması hangi duyguyu yansıtır?', ['Yurdun her köşesini aynı sevgiyle kucaklama', 'Yalnızca kuzey şehirlerine duyulan özlem', 'Doğadan duyulan korku', 'Şehirlerin birbirine düşman olması'], ['Doğru.', 'Farklı bölgeler var.', 'Korku yok.', 'Tam tersi: birlik.'])),
    ET('6. Anlayalım', ZOR(dBL('turetme', 'İpuçlarından aynı kökten türeyen kelimeleri bul.', [['Kökü “yurt”; aynı yurdun insanı, vatandaş.', 'YURTTAŞ', [0, 4]], ['Kökü “yurt”; yurdunu çok seven kimse.', 'YURTSEVER', [0, 4]], ['Kökü “yurt”; yurdunu sevme duygusu.', 'YURTSEVERLİK', [0, 4]]], null, null, 'Yurt → yurttaş, yurtsever, yurtseverlik.'))),
    ET('6. Anlayalım', dMC('turetme', 'yurttaş, yurtsever, yurtseverlik kelimelerinin <b>ortak özelliği</b> nedir?', ['Aynı kökten türemişlerdir.', 'Aynı ekleri almışlardır.', 'Aynı anlama sahiptirler.', 'Hepsi bir işi anlatır.'], ['Doğru: kök “yurt”.', 'Ekleri farklı.', 'Anlamları farklı.', 'Hiçbiri iş anlatmaz.'])),
    ET('7-8. Anlayalım', dTB('anafikir', 'İki içeriği karşılaştır: Özellik hangisine uygun?', ['Çanakkale (düzyazı, gerçek görüntüler)', 'Şiir Şiir Türkiye (şiir, çizimler)'], [['Seslendirilen metin bir düzyazıdır.', 0], ['Ahenk, kelimelerin ses uyumuyla sağlanır.', 1], ['Görseller arasında çizimler vardır.', 1], ['Görsellerin tamamı gerçek hayattan alınmıştır.', 0], ['Vatan ve toprak sevgisini ele alır.', 0, 1]])),
    ET('7. Anlayalım', dMC('anafikir', '“Üzerine bastığımız bu toprağın bedeli yıllar önce ödendi.” sözünden ne anlıyorsun?', ['Özgürce yaşadığımız bu vatan, atalarımızın fedakârlıklarıyla kazanıldı.', 'Topraklar parayla satın alınmıştır.', 'Toprağın fiyatı yıllar önce düşüktü.', 'Ağaçların gölgesi ücretsizdir.'], ['Doğru: mecaz anlamda “bedel” şehitlerimizin canıdır.', 'Gerçek anlamda düşünülmüş.', 'İlgisiz.', 'İlgisiz.'])),
    ET('2. Anlatalım', dBS('baglanti', 'Zincir cümle! Önceki cümleyi uygun geçiş ifadesiyle devam ettir.', 'Tüm Türkiye’yi gezmek istiyordum [[yalnız|çünkü|örneğin]] hangi şehirden başlayacağıma karar veremiyordum. Karar veremiyordum [[çünkü|ama|ayrıca]] ülkemizin her yeri çok güzel. Her yeri çok güzel [[fakat|bu yüzden|örneğin]] doğduğum yer bir başka. Doğduğum yer Hatay’dır; [[özellikle|oysa|kısacası]] mutfağıyla ünlüdür.', 'yalnız/fakat: karşıtlık · çünkü: sebep · özellikle: vurgu.')),
    ET('3. Anlatalım', dMC('bakis', '2923 yılında yaşayan bir genç olduğunu düşünerek konuşma yapıyorsun. Hangi cümle bu <b>bakış açısına</b> en uygundur?', ['Cumhuriyetimizin bininci yılında, atalarımızın bize emanet ettiği bu yurtta uçan arabalarla geziyoruz.', 'Bugün okulda Millî Mücadele’yi öğrendik.', 'Cephede kar altında nöbet tutuyorum.', 'Rüzgârda dalgalanırken herkesi görüyorum.'], ['Doğru: gelecekteki gencin bakışı.', 'Günümüzden bir öğrenci.', 'Millî Mücadele yıllarındaki asker.', 'Bayrağın bakış açısı.'])),
    ET('4. Anlatalım', dIS('dede6', '💥 Bom oyunu! Şiirde “-da/-de/-ta/-te” <b>ekinin</b> bitişik yazıldığı kelimelere dokun (bağlaç olan “de”ye dokunma!).', '{Trabzon’da} hırçın bir dalga, {Kapadokya’da} bir peri bacası, {Pamukkale’de} bembeyaz bir basamak. Bulutlar da ağlar, dereler de çağlar. Bayrağımız {gökte} yücedir.', '“Bulutlar da, dereler de” bağlaçtır ve ayrı yazılır; oyuna dâhil edilmez.')),
    ET('5. Anlatalım', dAC('anafikir', '“Vatanını en çok seven, görevini en iyi yapandır.” sözünü <b>seçtiğin bir meslek</b> (doktor, çiftçi, öğretmen, şoför…) üzerinden açıklayan bir paragraf yaz.', [[2, 'Meslek', ['doktor', 'ciftci', 'ogretmen', 'sofor', 'asker', 'muhendis', 'hemsire', 'polis', 'itfaiye', 'asci', 'ogrenci', 'isci', 'esnaf', 'mimar', 'pilot'], 1], [2, 'Görevi iyi yapma', ['gorev', 'ozen', 'dikkat', 'caliskan', 'en iyi', 'sorumluluk', 'emek'], 1], [1, 'Vatanla ilişki', ['vatan', 'ulke', 'millet', 'yurt'], 1]], 'Bir çiftçi, vatanını en çok sevenlerdendir. Çünkü sabahın erken saatlerinde tarlasına gider, toprağını özenle sürer ve bütün ülkeyi besleyen buğdayı yetiştirir. Görevini en iyi yapan çiftçi, ülkesinin sofrasına bereket taşır.')),
    ET('6. Anlatalım', dSN('sanat6', 'Bayrağın dilinden yazılmış mektup cümlelerindeki söz sanatlarını bul.', ['Konuşturma', 'Karşıtlık', 'Abartma'], [['“Ben buradayım, korkmayın!” diye fısıldarım.', 0], ['Bazen yağmurda ıslanırım bazen güneşte kavrulurum.', 1], ['Bir kıvılcımdım, şimdi koca dağları tutuşturan bir ateşim.', 2], ['Sevgili çocuklar, size bir sırrımı söyleyeyim.', 0], ['Rüzgârda bin yıl dalgalansam yorulmam.', 2]])),
    ET('7. Anlatalım', dMC('cikarim', 'Kulüp başkanı olarak üyenin “Çanakkale gezisi” önerisine neden “şimdilik gerçekleştiremeyiz” dedin? En <b>uygun ve gerekçeli</b> cevap hangisidir?', ['Uzak bir gezi için veli izni, ulaşım ve okul idaresinin onayı gerekiyor; bunu dönem sonu için planlayabiliriz.', 'Çünkü öyle istiyorum.', 'Gezilere gitmek gereksizdir.', 'Bilmiyorum, başkasına sor.'], ['Doğru: gerekçeli ve çözüm öneren bir cevap.', 'Gerekçe yok.', 'Saygısız ve gerekçesiz.', 'Sorumluluktan kaçıyor.']))
  ];
  D.gorev = [{ ad: 'Görev: Yurdumun Haritası', bag: YURT, adimlar: [
    dKS('cikarim', 'Şiirdeki yerlerin bulunduğu coğrafi bölgeleri yaz.', 'Trabzon: [[Karadeniz]] · Van: [[Doğu Anadolu]] · Pamukkale (Denizli): [[Ege]] · Kapadokya (Nevşehir): [[İç Anadolu]]'),
    dGK('gorsel', 'Sınıfta “Şiirdeki hangi yeri görmek isterdin?” anketi yapıldı: <b>Kapadokya 10, Pamukkale 8, Trabzon 6, Van 4, Safranbolu 2</b>. Grafiği oluştur.', [['Kapadokya', 10], ['Pamukkale', 8], ['Trabzon', 6], ['Van', 4], ['Safranbolu', 2]], 10, { adim: 2, birim: 'öğrenci', eksen: 'Öğrenci sayısı', basliklar: ['Öğrencilerin görmek istediği yerler', 'Şehirlerin nüfusu', 'Şehirlerin yüzölçümü'] }),
    dMC('gorsel', 'Grafiğe göre aşağıdakilerden hangisi <b>doğrudur</b>?', ['Kapadokya’yı seçenler, Van ve Safranbolu’yu seçenlerin toplamından fazladır.', 'Trabzon en çok seçilen yerdir.', 'Pamukkale ile Trabzon’u seçenler eşittir.', 'Ankete 20 öğrenci katılmıştır.'], ['Doğru: 10 > 4 + 2.', 'Kapadokya en çok seçilen.', '8 ve 6.', '10+8+6+4+2 = 30.']),
    dAC('sanat6', 'Grafikte en az seçilen yeri (Safranbolu) arkadaşlarına sevdirmek için onu bir <b>benzetme</b> ve bir <b>kişileştirme</b> kullanarak anlatan iki cümle yaz.', [[3, 'Benzetme', ['gibi', 'sanki', 'kadar', 'misali'], 1], [2, 'Kişileştirme', ['gulumser', 'fisilda', 'anlatir', 'bekler', 'konusur', 'sarilir', 'agla', 'soyler', 'karsilar'], 1]], 'Safranbolu’nun ahşap evleri, eski bir masal kitabının sayfaları gibidir. Dar sokakları her gelen misafiri tarihin kokusuyla karşılar.')
  ] }];
  D.uret = [ZOR(dRS('anafikir', '🎨 Şiirin ana duygusunu (yurdun her köşesine duyulan sevgi) anlatan bir resim oluştur.', [['🇹🇷', 'bayrak', true], ['⛰️', 'dağlar', true], ['🌊', 'deniz', true], ['🏠', 'ev', true], ['🐈', 'Van kedisi', null], ['🎈', 'balon', null], ['🏰', 'kale', null], ['✈️', 'uçak', false], ['🍕', 'pizza', false], ['🎮', 'oyun', false]], { zemin: ['gok', 'koy', 'deniz'], c: [[3, 'Ana duygu', ['vatan', 'yurt', 'sevgi', 'her kose', 'her yer', 'turkiye'], 1]], m: 'Yurdumun her köşesi gönlümde', en: 6 }))];
  D.yazmalar = [{ baslik: '🇹🇷 Bayrağın dilinden mektup', tur: 'mektup', gorev: 'Bayrağımızın ağzından çocuklara bir mektup yaz. Bayrak size nasıl hitap ederdi? Kendini tanıtsın; mektubunda <b>konuşturma, karşıtlık ve abartma</b> sanatlarını kullan.',
    adimlar: ['Bayrağın size nasıl hitap edeceğini yaz.', 'Bayrağın kendini tanıttığı bir cümle yaz.', 'Konuşturma ve kişileştirme kullan.', 'Karşıtlık sanatı kullan (bazen… bazen…).', 'Abartma sanatı kullan.', 'İyi bir dilekle bitir.'],
    plan: { soru: 'Bayrak neler anlatacak?', fikir: ['Gökyüzünde dalgalanırken gördükleri', 'Millî Mücadele’den bir anısı', 'Okul törenlerinde hissettikleri', 'Rüzgârla, yağmurla, güneşle ilişkisi', 'Çocuklara bir öğüdü', 'Rengindeki anlam'], en: 3 },
    taslak: { min: 70, cumle: 6, kontrol: [['Karşıtlık (bazen…bazen / dün…bugün / gece…gündüz)', '(bazen[\\s\\S]*bazen|dün[\\s\\S]*bugün|gece[\\s\\S]*gündüz|küçük[\\s\\S]*büyük)', 1], ['Bayrak “ben” diye konuşuyor', '\\b(ben|benim|beni|bana)\\b', 2]] },
    ozk: ['Bayrağı konuşturdum.', 'Karşıtlık ve abartma sanatlarını kullandım.', 'Mektup biçimine (hitap, imza) uydum.', 'Duygularımı etkili kelimelerle anlattım.'],
    model: 'Sevgili çocuklar,<br>Ben, gökyüzünde özgürce salınan al bayrağınızım. Her sabah okul bahçesinde sizi görünce içim kıpır kıpır olur ve “Ben buradayım, korkmayın!” diye fısıldarım. Bazen yağmurda ıslanırım bazen güneşte kavrulurum ama asla yere düşmem. Bir zamanlar küçük bir kıvılcımdım, şimdi koca dağları tutuşturan bir ateşim. Beni dalgalandıran rüzgâr, sizin sevginizdir. Bu sevgiyi hiç eksik etmeyin.<br>Sevgiyle,<br>Al Bayrağınız' }];
})();
/* =====================================================================
   6. SINIF – KİTAPLA UYUMLU · TEMA 2 · METİN 3: Rafadan Tayfa – İstiklâl Marşı (Dinleme/İzleme)
   Kitap: Hazırlık (bağımsızlık simgeleri, Âkif’in sözü, ilk bayrak), katılımsız dinleme,
   1. Anlayalım (unsurlar: katılıyorum/katılmıyorum, unsur-eylem cümlesi, “olsaydı”), 2. Anlayalım (sorun-çözüm),
   3. Anlayalım (duygular ve eylemler: önce/sonra zaman çizelgesi), 4. Anlayalım (karakter gruplama + grafik),
   5. Anlayalım (yapım eki – çekim eki), 6. Anlayalım (Atatürk ve bayrak anısı, slogan),
   1. Anlatalım (ses şiddetiyle şiir seslendirme), 2. Anlatalım (söz varlığı unsurları), 3. Anlatalım (haber canlandırma),
   4. Anlatalım (rol kartlarıyla doğaçlama), 5. Anlatalım (karşılaştırma ifadeleri), 6. Anlatalım (İstiklâl Marşı 3. dörtlük çizgi roman)
   Not: İzleme içeriğinin ayrıntılarına bağlı kalmamak için çalışmalar, aynı konuda özgün bir öykü üzerinden yapılır.
   ===================================================================== */
Object.assign(KONULAR, {
  yapcek6: { a: 'Kök, yapım eki ve çekim eki', g: 'Kelime yapısı', kz: 'Kök ve ekleri ayırt eder; yapım ekinin yeni kelime türettiğini, çekim ekinin kelimenin görevini belirlediğini bilir.', on: 'Kelimeyi ayır: kök + yapım eki (yeni anlam) + çekim eki (zaman, kişi, hâl, çoğul). Yapım ekleri çekim eklerinden önce gelir.' },
  karsilastirma6: { a: 'Karşılaştırma ifadeleri', g: 'Anlam ilgileri', kz: 'Karşılaştırma ifadelerini anlayarak kullanır.', on: '“daha, en, kadar, gibi, -den daha, nasıl ki… öyle…, her ne kadar… da” gibi ifadelerle iki şeyi kıyasla.' },
  problemcozum6: { a: 'Sorun ve çözüm', g: 'Okuma', kz: 'Metindeki sorunu belirler, alternatif çözümler üretir.', on: 'Sorunu tek cümleyle yaz; en az iki çözüm düşün; her çözümün sonucunu tahmin et ve en uygununu seç.' }
});

KONU('yapcek6', 'Kök, yapım eki, çekim eki', '🧩', [
  KART('Kök: kelimenin çekirdeği', ['dusun', 'Bir kelimeden ekleri tek tek çıkar; anlamlı en küçük parça köktür.'],
    `${KK('Kök', 'Kelimenin anlamlı, daha küçük parçalara ayrılamayan bölümüdür. İsim kökü (göz, yurt, duy-) ya da fiil kökü (duy-, ol-, sev-) olabilir.')}
     ${KK('Fiil kökünü bulma', 'Köke “-mak, -mek” getirilebiliyorsa fiil köküdür: duy-mak ✓, ol-mak ✓. Getirilemiyorsa isim köküdür: göz-mek ✗.')}
     ${OR('duygu → <b>duy-</b> (fiil kökü) + -gu', 'oldu → <b>ol-</b> (fiil kökü) + -du', 'gözlük → <b>göz</b> (isim kökü) + -lük')}`,
    { t: 'sinif', q: 'Koyu yazılan kök isim kökü mü, fiil kökü mü?', sut: ['İsim kökü', 'Fiil kökü'], s: [['<b>duy</b>gu', 1], ['<b>yurt</b>taş', 0], ['<b>sev</b>gi', 1], ['<b>bayrak</b>lar', 0], ['<b>yaz</b>ar', 1], ['<b>göz</b>lük', 0]] }),
  KART('Yapım eki: yeni kelime türetir', ['mutlu', 'Yapım eki kelimeye yeni bir anlam kazandırır; sözlükte ayrı madde olur.'],
    `${KK('Yapım eki', 'İsim ya da fiil kök/gövdelerine gelerek <b>yeni bir isim ya da fiil türetir</b>. Türeyen kelime ile kök arasında anlam bağı vardır.')}
     ${TBL(['Kelime', 'Kök', 'Yapım eki', 'Yeni anlam'], [['duygu', 'duy-', '-gu', 'Duyulan şeyin adı'], ['bağımsızlık', 'bağ', '-ım, -sız, -lık', 'Bağlı olmama durumu'], ['yazar', 'yaz-', '-ar', 'Yazan kişi'], ['kitapçı', 'kitap', '-çı', 'Kitap satan kişi']])}
     ${DK('Yapım eki her zaman çekim ekinden <b>önce</b> gelir: kitap-<b>çı</b>-lar (yapım, sonra çekim).')}`),
  KART('Çekim eki: kelimeyi cümleye hazırlar', ['dusun', 'Çekim eki yeni kelime yapmaz; kelimenin zamanını, sayısını, hâlini, kişisini belirler.'],
    `${TBL(['Çekim eki türü', 'Örnek'], [['Çoğul eki (-ler, -lar)', 'güvercin<b>ler</b>'], ['İyelik eki (-ım, -ın…)', 'bayrağ<b>ım</b>'], ['Hâl ekleri (-ı, -e, -de, -den)', 'meclis<b>te</b>, vatan<b>a</b>'], ['Zaman ve kişi ekleri (fiillerde)', 'ol<b>du</b>, yaz<b>acak</b>, acık<b>mış</b>']])}
     ${OZ('Hatırla: <b>Yapım eki</b> → yeni kelime · <b>Çekim eki</b> → aynı kelimenin cümledeki görevi, hâli, sayısı, zamanı.')}`,
    { t: 'sinif', q: 'Koyu yazılan ek yapım eki mi, çekim eki mi?', sut: ['Yapım eki', 'Çekim eki'], s: [['duy<b>gu</b>', 0], ['ol<b>du</b>', 1], ['güvercin<b>ler</b>', 1], ['yurt<b>sever</b>', 0], ['acık<b>mış</b>', 1], ['bayrak<b>tar</b>', 0], ['meclis<b>te</b>', 1]] })
], KONULAR.yapcek6);

KONU('karsilastirma6', 'Karşılaştırma ifadeleri', '⚖️', [
  KART('İki şeyi kıyaslamak', ['mutlu', 'Karşılaştırma ifadeleri benzerlik ve farkları gösterir.'],
    `${TBL(['İfade', 'Örnek'], [['daha / en', 'Bağımsızlıktan <b>daha</b> değerli ne vardı? · <b>En</b> kıymetli hazinemiz.'], ['-den daha / -den', 'Bayrak her şeyden <b>daha</b> kutsaldır.'], ['kadar', 'Vatan, canımız <b>kadar</b> değerlidir.'], ['gibi', 'Kartal <b>gibi</b> özgürüz.'], ['nasıl ki… öyle / biz de', '<b>Nasıl ki</b> bir kartal kafeste yaşayamaz, biz de öyleyiz.'], ['her ne kadar… -se de', '<b>Her ne kadar</b> korksam <b>da</b> ayağa kalktım.'], ['oysa, ise', 'Kardeşim çekingendi, ben <b>ise</b> cesurdum.']])}`,
    { t: 'bosluk', q: 'Uygun karşılaştırma ifadesini seç.', metin: 'Bağımsızlıktan [[daha|kadar|gibi]] değerli bir şey yoktur. [[Nasıl ki|Her ne kadar|Oysa]] bir kartal kafeste yaşayamaz, biz de esaret altında yaşayamayız. Bu topraklar, canımız [[kadar|daha|ise]] kıymetlidir.', x: 'daha, nasıl ki… biz de, kadar.' })
], KONULAR.karsilastirma6);

KONU('problemcozum6', 'Sorun bul, çözüm üret', '🛠️', [
  KART('Problem çözme basamakları', ['dusun', 'Hikâyelerde de hayatta da sorunlar çözülmeyi bekler.'],
    `${TBL(['Basamak', 'Soru'], [['1. Sorunu belirle', 'Kahraman ne istiyor, ne engel oluyor?'], ['2. Sebebi bul', 'Sorun neden ortaya çıktı?'], ['3. Çözüm yolları üret', 'Neler yapılabilir? (en az iki yol)'], ['4. Sonuçları tahmin et', 'Her yol uygulanırsa ne olur?'], ['5. En uygununu seç', 'Hangisi en hızlı, en kolay, en iyi sonucu verir?']])}`,
    { t: 'sira', q: 'Problem çözme basamaklarını sırala.', o: ['Sorunu belirle.', 'Sorunun sebebini bul.', 'Çözüm yolları üret.', 'Her yolun sonucunu tahmin et.', 'En uygun çözümü seç.'] })
], KONULAR.problemcozum6);

(function () {
  const D = DERS.t2m3;
  D.kart = ['yapcek6', 'karsilastirma6', 'problemcozum6', 'unsur'];
  const LAMBA = bCUM('Gaz Lambasının Işığında (özgün öykü)', ['Ece, Can ve Deniz ertesi gün okulda yapılacak “İstiklâl Marşı’nı Anlıyorum” yarışmasına hazırlanmak için dedelerinin evinde toplanmıştı.', 'Can, marşın bazı kelimelerinin anlamını bilmediğini fark edince utandı ve çalışmaktan vazgeçmek istedi.', 'Tam o sırada elektrikler kesildi; çocuklar karanlıkta hem acıktıklarını hem de hüzünlendiklerini hissetti.', 'Dedeleri bir gaz lambası yaktı ve Mehmet Âkif’in marşı da Millî Mücadele günlerinde böyle bir ışıkta yazdığını anlattı.', 'Bu hikâyeye heveslenen çocuklar sabaha kadar her dörtlüğün anlamını çözdü.', 'Gün ağarırken yarışmaya hazır olduklarını görünce hepsi gurur duydu.']);
  const ANI = bMET('Atatürk ve Bayrak', 'Atatürk, İzmir’de bir köşke girerken yerde boylu boyunca serilmiş bir Yunan bayrağı gördü. Kendisine, işgal yıllarında Yunan kralının aynı köşke Türk bayrağını çiğneyerek girdiği anlatıldı. Atatürk “Bayrak bir milletin onurudur. Ben bu hatayı tekrarlamam.” diyerek yerdeki bayrağı kaldırttı ve öyle içeri girdi.');
  const MARS = bMET('İstiklâl Marşı’nın 3. dörtlüğü', 'Ben ezelden beridir hür yaşadım, hür yaşarım.<br>Hangi çılgın bana zincir vuracakmış? Şaşarım!<br>Kükremiş sel gibiyim, bendimi çiğner, aşarım.<br>Yırtarım dağları, enginlere sığmam, taşarım.', '<small>Mehmet Âkif Ersoy</small>');
  D.etkinlik = [
    ET('🟢 Hazırlık', dCK('cikarim', 'Bir ülkenin bağımsızlığını temsil eden simgeleri işaretle.', ['Bayrak', 'Ulusal marş', 'Ulusal meclis', 'Para birimi', 'Bir futbol takımı', 'Bir şarkıcı'], [0, 1, 2, 3], ['Doğru.', 'Doğru.', 'Doğru.', 'Doğru: bağımsız devletin parası.', 'Simge değildir.', 'Simge değildir.'])),
    ET('🟢 Hazırlık', dMC('anafikir', 'Mehmet Âkif’in “Allah bu millete bir daha İstiklâl Marşı yazdırmasın.” sözüyle ne anlatmak istediği en doğru hangisinde verilmiştir?', ['Milletin bir daha böyle bir esaret ve savaş acısı yaşamamasını dilemektedir.', 'Marşı yazmanın çok yorucu olduğunu söylemektedir.', 'Yeni marşların yazılmasını istememektedir.', 'Marşın beğenilmediğini düşünmektedir.'], ['Doğru: marş, işgal ve büyük acılar içinde yazılmıştır.', 'Mecaz anlamı kaçırıyor.', 'Kelimesi kelimesine yorumlanmış.', 'Dayanaksız.'])),
    ET('1. Anlayalım', dDY('unsur', 'Öyküye göre ifadelere katılıyor musun? (Doğru = katılıyorum)', [['Olaylar başladığı yerde bitti.', true, 'Hepsi dedenin evinde geçer.'], ['Anlatılan olaylar 24 saat içinde gerçekleşti.', true, 'Akşam başlar, gün ağarırken biter.'], ['Kahramanlar arasında insan dışı varlık vardır.', false, 'Hepsi insandır.'], ['Olaylar günün ağarmasıyla sona erdi.', true], ['Olaylar sırasında bütün kahramanlar aynı mekândaydı.', true]], LAMBA)),
    ET('1. Anlayalım', dES('unsur', 'Kahraman, yer/zaman ve eylemi birbiriyle ilişkilendir: Hangi cümle doğru bağlantıyı kurar?', [['Mehmet Âkif · Millî Mücadele günleri · yazmak', 'Millî Mücadele günlerinde Mehmet Âkif marşı yazdı.'], ['Dede · elektrik kesintisi · lamba yakmak', 'Elektrikler kesilince dede gaz lambasını yaktı.'], ['Çocuklar · sabah · gurur duymak', 'Gün ağarırken çocuklar gurur duydu.']], LAMBA)),
    ET('1. Anlayalım', dMC('unsur', '“Elektrikler kesilmeseydi” öykü nasıl değişirdi?', ['Dede, gaz lambası ile Mehmet Âkif arasında bağ kuramayacağı için çocuklar bu kadar hevesle çalışmayabilirdi.', 'Yarışma iptal edilirdi.', 'Çocuklar başka bir şehre giderdi.', 'Hiçbir şey değişmezdi.'], ['Doğru: olayın dönüm noktası lambadır.', 'Dayanaksız.', 'Dayanaksız.', 'Yer ve zaman olayları etkiler.'], null, LAMBA)),
    ET('2. Anlayalım', dKN('problemcozum6', LAMBA, 'Öykünün <b>sorunu</b> hangi cümlede ortaya çıkar? Sorunu seç, sonra cümleye dokun.', ['Can’ın marşın kelimelerini bilmeyip vazgeçmek istemesi', 'Elektriklerin kesilmesi', 'Çocukların acıkması', 'Yarışmanın yapılacak olması'], 1, 'Asıl sorun Can’ın bilgisizlik nedeniyle vazgeçmek istemesidir; elektrik kesintisi ise çözüm sürecini başlatır.')),
    ET('2. Anlayalım', dAC('problemcozum6', 'Öykünün kahramanlarından biri olsaydın Can’ın sorununu hangi yollarla çözmeyi denerdin? <b>İki çözüm</b> yaz ve en uygununu gerekçesiyle seç.', [[2, 'İki çözüm', ['sozluk', 'sor', 'anlat', 'birlikte', 'arastir', 'internet', 'ogretmen', 'dede', 'kart', 'not'], 2], [3, 'Seçim ve gerekçe', ['en uygun', 'bence', 'cunku', 'sectim', 'daha iyi'], 1]], 'Can’a bilmediği kelimeleri sözlükten birlikte bulabilir ya da dedemize sorabilirdik. Bence en uygun çözüm dedeye sormaktır, çünkü o hem anlamları bilir hem de marşın yazıldığı günleri anlatarak bizi heveslendirir.')),
    ET('3. Anlayalım', ZOR(dSN('karakter', 'Çocukların duyguları ve eylemleri elektrik kesintisinden <b>önce</b> mi, <b>sonra</b> mı?', ['Kesintiden önce', 'Kesintiden sonra'], [['Bilmediğini fark ediyor.', 0], ['Utanıyor.', 0], ['Vazgeçmek istiyor.', 0], ['Acıktığını hissediyor.', 1], ['Hüzünleniyor.', 1], ['Hevesleniyor.', 1], ['Gurur duyuyor.', 1]], null, LAMBA))),
    ET('4. Anlayalım', dSN('unsur', 'Kişileri iki gruba ayır: olayların içinde yer alanlar ve yalnızca adı geçenler.', ['Olaylarda yer alan', 'Yalnızca adı geçen'], [['Ece', 0], ['Mehmet Âkif', 1], ['Can', 0], ['Dede', 0], ['Deniz', 0]], null, LAMBA)),
    ET('4. Anlayalım', ZOR(dGK('unsur', 'Sınıflandırmana göre her gruptaki kişi sayısını gösteren grafiği oluştur.', [['Olaylarda|yer alan', 4], ['Yalnızca|adı geçen', 1]], 5, { birim: 'kişi', eksen: 'Kişi sayısı', basliklar: ['Öyküdeki kişilerin olaylardaki yerine göre sayısı', 'Kişilerin yaşları', 'Yarışmaya katılan okul sayısı'] }))),
    ET('5. Anlayalım', dKS('yapcek6', 'Kelimeleri kök ve eklerine ayır, ekin türünü yaz.', '“duygu” → kök: [[duy|duy-]] · ek: -gu · ek türü: [[yapım|yapım eki]] eki<br>“oldu” → kök: [[ol|ol-]] · ek: -du · ek türü: [[çekim|çekim eki]] eki')),
    ET('5. Anlayalım', dKS('yapcek6', 'Şablonu tamamla.', '[[Yapım]] eki, isim ya da fiil kök veya gövdelerine eklenerek onlardan yeni isim ya da fiiller türetir. [[Çekim]] eki; kelimenin cümlede görev almasını, hâlini, sayısını, zamanını ya da durumunu belirler.')),
    ET('5. Anlayalım', dIS('yapcek6', 'Cümlede <b>yapım eki almış</b> kelimelere dokun.', 'Marşımız {duygu} doludur. {Yurtseverler} bu marşı {coşkuyla} okur. Akşam oldu, güvercinler acıkmıştır.', 'duy-gu, yurt-sever-ler, coş-ku-yla: yapım eki almış. “oldu, acıkmıştır” yalnızca çekim eki almış (acık- fiil kökü sayılır).')),
    ET('6. Anlayalım', dMC('cikarim', 'Atatürk’ün yerdeki Yunan bayrağını kaldırtması onun hangi özelliğini gösterir?', ['Başka milletlerin simgelerine de saygı duyması', 'Yunanistan’dan korkması', 'Köşkü beğenmemesi', 'Bayrakları toplamaktan hoşlanması'], ['Doğru: “Bayrak bir milletin onurudur.”', 'Dayanaksız.', 'İlgisiz.', 'İlgisiz.'], null, ANI)),
    ET('6. Anlayalım', dAC('cikarim', 'Bir spor yarışmasında rakip takımın marşı okunurken ıslık çalınıyor. Atatürk’ün anısından hareketle bu duruma karşı bir <b>slogan</b> yaz ve neden böyle düşündüğünü bir cümleyle açıkla.', [[2, 'Slogan', ['~\\S+\\s+\\S+'], 1], [3, 'Saygı düşüncesi', ['saygi', 'onur', 'her milletin', 'kutsal', 'deger', 'islik calma', 'bayrak', 'mars'], 1]], 'Slogan: “Her marş bir milletin onurudur; saygıyla dinle!” Çünkü Atatürk’ün dediği gibi bayrak ve marş bir milletin onurudur ve bütün milletlerin simgelerine saygı göstermeliyiz.')),
    ET('1. Anlatalım', dMC('tonlama', '“Bu vatan kimin?” şiirini her dizede <b>daha kalabalık</b> bir topluluğa okuyormuş gibi seslendireceksin. Sesini nasıl kullanmalısın?', ['Her dizede sesimi biraz daha yükseltmeliyim.', 'Her dizede sesimi alçaltmalıyım.', 'Sesimi hiç değiştirmemeliyim.', 'Fısıldayarak başlayıp fısıldayarak bitirmeliyim.'], ['Doğru: dinleyici çoğaldıkça ses şiddeti artar.', 'Bu, kalabalığın azaldığı durumda yapılır.', 'Yönerge sesin değişmesini istiyor.', 'Yönergeye uymuyor.'])),
    ET('2. Anlatalım', dSN('sozvar', '“Bağımsızlık” kelimesinin hatırlattığı söz varlığı unsurlarını sınıflandır.', ['Eş / yakın anlamlı', 'Zıt anlamlı', 'Deyim / atasözü', 'Çağrıştırdığı'], [['istiklal', 0], ['esaret', 1], ['boyun eğmemek', 2], ['bayrak', 3], ['hürriyet', 0], ['tutsaklık', 1], ['Söz konusu vatansa gerisi teferruattır.', 2], ['Millî Mücadele', 3]])),
    ET('3. Anlatalım', dES('tur', 'Haberi canlandırma! Rolü, söyleyebileceği uygun cümleyle eşleştir.', [['Haberi yapmak isteyen muhabir', 'Bayrakları toplamaya nasıl karar verdiniz?'], ['Olayı yaşayan Azerbaycanlı itfaiyeci', 'Bayrak bizim için de kutsaldır; yanmasına gönlümüz razı olmadı.'], ['Gazetede haberi okuyan kişi', 'Bu haber, iki kardeş milletin bağını ne güzel gösteriyor!']])),
    ET('4. Anlatalım', dMC('tur', 'Doğaçlama: Sen ekmek getiren 13 yaşındaki çocuksun, subay yola çıkmak üzere. “Asker ağabey!” diye seslendikten sonra söyleyebileceğin en uygun cümle hangisidir?', ['Annem son unumuzla bu ekmekleri pişirdi; ordumuza yetişsin diye sabahtan beri yürüyorum!', 'Beni neden beklemediniz, çok ayıp!', 'Ekmekleri geri götürüyorum.', 'Hangi köye gidiyorsunuz, bilmiyorum.'], ['Doğru: fedakârlık ve kararlılık değerlerini vurgular.', 'Saygısız ve değerlerle uyuşmuyor.', 'Rolün amacına aykırı.', 'Konuyla ilgisiz.'])),
    ET('5. Anlatalım', dIS('karsilastirma6', 'Metindeki <b>karşılaştırma ifadelerine</b> dokun.', 'Her ne kadar korksam da ayağa kalkıp haykırdım. Bağımsızlığımızdan {daha} değerli ne vardı? {Nasıl} ki bir kartal kafeste yaşayamaz, biz de öyleyiz. Ulu Önder’imizin dediği {gibi} vatan her şeydir.', '“Her ne kadar… da” da karşılaştırma ifadesidir; daha, nasıl ki, gibi.')),
    ET('5. Anlatalım', dAC('karsilastirma6', 'Karşılaştırma ifadelerinden (daha, kadar, gibi, nasıl ki… öyle) <b>en az ikisini</b> kullanarak bağımsızlıkla ilgili iki cümle yaz.', [[3, 'Karşılaştırma ifadeleri', ['=daha', '=kadar', '=gibi', 'nasil ki', 'her ne kadar', '=en'], 2], [2, 'Konu', ['bagimsiz', 'ozgur', 'hur', 'vatan', 'bayrak', 'istiklal'], 1]], 'Bağımsızlık bizim için candan daha değerlidir. Nasıl ki kuşlar gökyüzünde özgürce uçar, biz de vatanımızda hür yaşarız.')),
    ET('6. Anlatalım', dES('anafikir', 'İstiklâl Marşı’nın 3. dörtlüğündeki dizeleri, çizgi romandaki konuşma balonlarına yazılabilecek anlamlarıyla eşleştir.', [['Ben ezelden beridir hür yaşadım, hür yaşarım.', 'Biz tarih boyunca hep özgür olduk, özgür kalacağız.'], ['Hangi çılgın bana zincir vuracakmış? Şaşarım!', 'Bizi esir etmeyi kim düşünebilir? Buna şaşarım!'], ['Kükremiş sel gibiyim, bendimi çiğner, aşarım.', 'Taşkın bir sel gibi önüme çıkan her engeli aşarım.'], ['Yırtarım dağları, enginlere sığmam, taşarım.', 'Gücüm dağları yarar, hiçbir yere sığmam.']], MARS))
  ];
  D.gorev = [{ ad: 'Görev: Dörtlüğü Çözümle', bag: MARS, adimlar: [
    dSN('sanat6', 'Dörtlükteki söz sanatlarını bul.', ['Benzetme', 'Abartma'], [['Kükremiş sel gibiyim', 0], ['Yırtarım dağları', 1], ['Enginlere sığmam, taşarım', 1]]),
    dKS('yapcek6', 'Dörtlükteki kelimelerin köklerini yaz.', '“vuracakmış” → [[vur|vur-]] · “taşarım” → [[taş|taş-]] · “zincir” → [[zincir]]'),
    dMC('anafikir', 'Bu dörtlükte hâkim olan duygu hangisidir?', ['Özgürlüğe düşkünlük ve meydan okuma', 'Hüzün ve özlem', 'Korku ve kaygı', 'Pişmanlık'], ['Doğru.', 'Yok.', 'Tam tersi.', 'Yok.']),
    dAC('anafikir', 'Bu dörtlüğü bir çizgi roman karesi olarak düşün: Bir karakter ne der, diğeri nasıl cevap verir? İki konuşma balonu yaz (her biri yeni satırda, kişi adıyla).', [[3, 'İki konuşma', ['^(^|\\n)\\s*[A-ZÇĞİÖŞÜ][^:\\n]{1,20}:[\\s\\S]*\\n\\s*[A-ZÇĞİÖŞÜ][^:\\n]{1,20}:'], 1], [2, 'Dörtlüğün anlamı', ['hur', 'ozgur', 'zincir', 'esir', 'sel', 'engel', 'dag'], 1]], 'Ece: Düşman bizi zincire vuracağını sanıyor!\nDede: Bu millet tarih boyunca hür yaşadı; kükremiş bir sel gibi bütün engelleri aşar.')
  ] }];
  D.uret = [ZOR(dRS('anafikir', '🎨 Öykünün ana fikrini (İstiklâl Marşı’nın anlamını kavrayınca ona daha büyük sevgi ve gurur duyarız) anlatan bir resim oluştur.', [['🪔', 'gaz lambası', true], ['📜', 'marşın metni', true], ['🇹🇷', 'bayrak', true], ['👧', 'çocuklar', true], ['👴', 'dede', null], ['🌅', 'gün doğumu', null], ['🎮', 'oyun konsolu', false], ['🍿', 'patlamış mısır', false], ['🏖️', 'tatil', false]], { zemin: ['gece', 'oda'], c: [[3, 'Ana fikir', ['istiklal', 'mars', 'anla', 'gurur', 'sevgi', 'bagimsiz'], 1]], m: 'Anlayarak okunan marş, gönülde yankılanır', en: 6 }))];
  D.yazmalar = [{ baslik: '🗓️ Bir 23 Nisan, bir 29 Ekim… (anı)', tur: 'ani', gorev: 'Okulunda katıldığın bir bayram töreninde İstiklâl Marşı’nı okurken yaşadığın bir anıyı yaz. Ne zaman ve nerede olduğunu, neler hissettiğini anlat. En az bir <b>karşılaştırma ifadesi</b> kullan.',
    plan: { soru: 'Anında neler olacak?', fikir: ['Törenin yeri ve zamanı', 'Bayrağın göndere çekilişi', 'Marşı okurken hissettiklerim', 'Yanımdaki arkadaşım ya da ailem', 'Unutamadığım bir an', 'Bugün o güne nasıl baktığım'], en: 3 },
    taslak: { min: 70, cumle: 5, kelimeler: ['daha', 'kadar', 'gibi'], kelAd: 'Karşılaştırma ifadeleri', kelEn: 1 },
    ozk: ['Anımı “ben” ağzından ve geçmiş zamanla anlattım.', 'Yer ve zaman bilgisi verdim.', 'Duygularımı anlattım.', 'Bir karşılaştırma ifadesi kullandım.'],
    model: 'Geçen yıl 29 Ekim sabahı okul bahçesinde Cumhuriyet Bayramı töreni vardı. Bayrağımız göndere çekilirken İstiklâl Marşı’nı bütün okul birlikte okumaya başladık. O gün marşı her zamankinden daha yüksek sesle okudum. Yanımdaki arkadaşımın gözleri benimki gibi dolmuştu. “Kükremiş sel gibiyim” dizesine geldiğimizde içimde bir sel coştuğunu hissettim. Bugün düşündüğümde o sabahı hiç unutmayacağımı biliyorum.' }];
})();
/* =====================================================================
   6. SINIF – KİTAPLA UYUMLU · TEMA 2 · METİN 4: 1071’den 1922’ye Tek Millet İki Zafer
   Kitap: Hazırlık (terimler ve tarih şifresi), 1. Anlayalım (göz sabitleme ile akıcı okuma), 2. Anlayalım (haber başlığı ifadeleri),
   3. Anlayalım (Kim–ne istedi–sorun–çözüm–sonuç tablosu, özetleme stratejisi), 4-5. Anlayalım (Dağ Başını Duman Almış: zaman, olay basamakları, doruk),
   6. Anlayalım (arama motoru anahtar kelimeleri), 7. Anlayalım (iki metin karşılaştırma: açıklayıcı metin – şiir),
   1-2. Anlatalım (millî bayramlar takvimi, konuşma), 3. Anlatalım (zaman yolcusunun günlüğü), 4. Anlatalım (yazma stratejileri: İstiklal Madalyası)
   Tema sonu: zıt anlamla anlam bütünlüğü, öğretmenin cehaletle mücadelesi
   ===================================================================== */
Object.assign(KONULAR, {
  ozetle6: { a: 'Özetleme stratejisi', g: 'Okuma', kz: 'Metindeki önemli bilgileri ayırarak kronolojik sırayla özgün cümlelerle özetler.', on: 'Kim? Ne istedi? Hangi sorunla karşılaştı? Nasıl çözdü? Sonunda ne oldu? sorularının cevaplarını bul ve sırayla kendi cümlelerinle yaz.' },
  yazstrateji: { a: 'Yazma stratejileri (planla, taslak, gözden geçir, paylaş)', g: 'Yazma', kz: 'Yazma sürecini planlama, taslak oluşturma, gözden geçirme ve paylaşma aşamalarıyla yürütür.', on: 'Konu ve amacı belirle, metin türünü seç (betimleme, öyküleme, açıklama, tanıtma), taslak yaz, içerik-yazım-noktalama yönünden düzelt.' },
  terim: { a: 'Terim anlam (tarih terimleri)', g: 'Söz varlığı', kz: 'Bir bilim ya da sanat dalına ait terimlerin anlamını bilir.', on: 'Taarruz (saldırı), müdafaa (savunma), hâkimiyet (egemenlik), seferber etmek, Misakımillî gibi terimlerin anlamlarını kartlarla çalış.' }
});

KONU('ozetle6', 'Özetleme stratejisi', '📝', [
  KART('Özet nasıl yazılır?', ['dusun', 'Özet, metnin küçültülmüş ama aslına sadık bir fotoğrafıdır.'],
    `${KK('Özetleme stratejisi', 'Okuduğumuz ya da izlediğimiz metindeki önemli bilgileri ve olayları ayrıntılardan ayırıp, metindeki olay sırasına ya da kavramlar arası bağlantılara göre <b>kendi cümlelerimizle</b> bir paragraf hâlinde yazmaktır.')}
     ${TBL(['Soru', '1071 – Alp Arslan', '1922 – Mustafa Kemal'], [['Kim?', 'Sultan Alp Arslan', 'Mustafa Kemal Atatürk ve Türk milleti'], ['Ne istedi?', 'Anadolu’yu yurt edinmek, Bizans saldırılarını durdurmak', 'Vatanı işgalden kurtarmak'], ['Hangi sorun?', 'Bizans hâkimiyeti ve saldırıları', 'Düşman işgali, yorgun halk'], ['Nasıl çözdü?', 'Ordusunu hazırlayıp Malazgirt’te savaştı', 'Sakarya’da düşmanı durdurdu, Büyük Taarruz’u başlattı'], ['Sonunda?', 'Anadolu’nun kapıları Türklere açıldı', '30 Ağustos’ta kesin zafer kazanıldı']])}
     ${DK('Özette <b>yorum, ayrıntı ve doğrudan alıntı</b> olmaz; metindeki cümleleri aynen kopyalamak özet değildir.')}`,
    { t: 'sinif', q: 'Bu bilgi özete girmeli mi?', sut: ['Özete girer', 'Ayrıntı, girmez'], s: [['Malazgirt Zaferi 1071’de kazanıldı.', 0], ['Malazgirt bugün Muş’un bir ilçesidir.', 1], ['Büyük Taarruz 30 Ağustos’ta zaferle sonuçlandı.', 0], ['Anadolu’nun ovaları verimliydi.', 1], ['Sakarya’da düşman ilk kez durduruldu.', 0]] })
], KONULAR.ozetle6);

KONU('yazstrateji', 'Yazma stratejileri', '🛤️', [
  KART('Dört adımda yazı', ['mutlu', 'İyi yazarlar bir anda yazmaz; planlar, yazar, düzeltir, paylaşır.'],
    `${TBL(['Aşama', 'Ne yaparım?'], [['1. Planlama', 'Konumu ve amacımı belirlerim, okurumu düşünürüm, not alırım, metin türünü seçerim.'], ['2. Taslak oluşturma', 'Giriş-gelişme-sonuç yapısıyla ilk metni yazarım.'], ['3. Gözden geçirme', 'İçerik, yazım ve noktalama yönünden okur, düzeltirim.'], ['4. Paylaşma', 'Metnimi kime, nasıl sunacağıma karar veririm (sınıf panosu, blog, sunum).']])}
     ${TBL(['Metin türü', 'Ne zaman seçilir?'], [['Betimleme', 'Bir şeyin görünüşünü, özelliklerini anlatırken (madalyanın rengi, şekli)'], ['Öyküleme', 'Bir olayı anlatırken (madalyayı kazanan kişinin hikâyesi)'], ['Açıklama', 'Bilgi verirken (madalyanın ne olduğu, kimlere verildiği)'], ['Tanıtma', 'Bir varlığı/kişiyi tanıtırken']])}`,
    { t: 'sira', q: 'Yazma aşamalarını sırala.', o: ['Konunu ve amacını belirle.', 'Metin türünü seç ve not al.', 'Taslağını yaz.', 'Yazım ve noktalama yönünden gözden geçir.', 'Yazını arkadaşlarınla paylaş.'] })
], KONULAR.yazstrateji);

KONU('terim', 'Terim anlam', '📚', [
  KART('Terim nedir?', ['dusun', 'Her bilim dalının kendine özgü kelimeleri vardır.'],
    `${KK('Terim', 'Bir bilim, sanat, meslek ya da spor dalına ait, belli bir kavramı karşılayan kelimelerdir. Gerçek ve mecaz anlamdan farklıdır.')}
     ${TBL(['Terim', 'Anlamı'], [['Taarruz', 'Saldırı, hücum'], ['Müdafaa', 'Savunma'], ['Hâkimiyet', 'Egemenlik'], ['İşgal', 'Bir yeri zorla ele geçirme'], ['Seferber etmek', 'Bütün gücü bir amaç için harekete geçirmek'], ['Misakımillî', 'Erzurum ve Sivas kongrelerinde belirlenen, 1920’de kabul edilen millî sözleşme'], ['Dönüm noktası', 'Bir olayın yeni bir duruma geçtiği an'], ['Komuta', 'Askerî birliği yönetme görevi']])}
     ${DK('Aynı kelime farklı alanlarda farklı terim olabilir: “kök” matematikte, dil bilgisinde ve bitki biliminde farklı anlamlar taşır.')}`,
    { t: 'eslestir', q: 'Terimi anlamıyla eşleştir.', c: [['taarruz', 'saldırı'], ['müdafaa', 'savunma'], ['hâkimiyet', 'egemenlik'], ['işgal', 'bir yeri zorla ele geçirme']] })
], KONULAR.terim);

(function () {
  const D = DERS.t2m4;
  D.kart = ['ozetle6', 'terim', 'yazstrateji', 'karsilastirma6'];
  const IKI = bCUM('İki Zafer (özet)', ['26 Ağustos 1071’de Sultan Alp Arslan, Bizans ordusunu Malazgirt’te yendi.', 'Bu zaferle Türklere Anadolu’nun kapıları açıldı.', 'Tam 851 yıl sonra yine bir 26 Ağustos günü Mustafa Kemal Paşa komutasında Büyük Taarruz başladı.', 'Daha önce Sakarya Meydan Muharebesi’nde düşman ilk kez durdurulmuştu.', '30 Ağustos’ta Başkomutanlık Meydan Muharebesi kesin zaferle sonuçlandı.', 'Bu iki destanı aynı inanç, aynı kararlılık ve aynı millet yazdı.']);
  D.etkinlik = [
    ET('🟢 Hazırlık', ZOR(dBL('terim', 'Terimleri tanımlarından ve harf ipuçlarından bul.', [['Saldırı, hücum.', 'TAARRUZ', [0]], ['Savunma.', 'MÜDAFAA', [0, 6]], ['Bir yeri zorla ele geçirme.', 'İŞGAL', [0]], ['Egemenlik.', 'HÂKİMİYET', [0, 8]], ['Askerî birliği yönetme görevi.', 'KOMUTA', [0]], ['Savunmak ya da saldırmak için bir araya getirilmiş asker topluluğu.', 'ORDU', [0]]], null, null, 'Bu terimlerin hepsi metinde ya da Millî Mücadele tarihinde geçer.'))),
    ET('🟢 Hazırlık', dMC('anafikir', 'Bir milletin “küllerinden yeniden doğması” ne anlama gelir?', ['Büyük bir yıkımdan sonra yeniden güçlenip ayağa kalkması', 'Yangında her şeyini kaybetmesi', 'Yeni bir şehir kurması', 'Kalabalıklaşması'], ['Doğru: “anka kuşu” benzetmesi.', 'Gerçek anlamda yorumlanmış.', 'Dayanaksız.', 'İlgisiz.'])),
    ET('1. Anlayalım', dSN('akici', 'Kelimelerin ortasındaki noktaya bakarak hızlı okuma tekniğiyle ilgili ifadeleri değerlendir.', ['Doğru', 'Yanlış'], [['Gözümüz her kelimenin ortasına odaklanınca kelimeyi bir bakışta görür.', 0], ['Bu teknikte kelimeleri harf harf okuruz.', 1], ['Tekniği birkaç gün tekrar edersek okuma hızımız artar.', 0], ['Hızlı okurken anlamayı önemsememeliyiz.', 1]])),
    ET('2. Anlayalım', dES('anafikir', 'Haber başlığı gibi verilen ifadeleri metindeki anlamlarıyla eşleştir.', [['“Türklere Anadolu’nun kapıları açıldı.”', 'Malazgirt’ten sonra Türkler kitleler hâlinde Anadolu’ya yerleşmeye başladı.'], ['“Kurtuluş Savaşı’nın dönüm noktası: Sakarya”', 'Düşman ilk kez durduruldu, ordumuz bundan sonra saldırıya geçti.'], ['“Küllerimizden doğmamız gerekiyordu.”', 'Yorgun düşen millet yeniden güç toplayıp ayağa kalkmalıydı.'], ['“Biz nice zaferlerle dolu bir milletin çocuklarıyız.”', 'Tarihimiz kazandığımız büyük zaferlerle doludur.']], IKI)),
    ET('2. Anlayalım', dMC('anafikir', 'Bu metin için yazılacak en uygun haber başlığı hangisidir?', ['Aynı Gün, Aynı Millet, İki Büyük Zafer: 26 Ağustos', 'Anadolu’da Hava Sıcak', 'Bizans İmparatoru Kimdi?', 'Muş’ta Gezilecek Yerler'], ['Doğru: iki zaferin tarihteki ortak gününü vurgular.', 'İlgisiz.', 'Yalnızca bir ayrıntı.', 'İlgisiz.'])),
    ET('3. Anlayalım', ZOR(dTB('ozetle6', 'Bilgiler hangi kahramana aittir? İşaretle.', ['Sultan Alp Arslan', 'Mustafa Kemal Atatürk ve Türk milleti'], [['Anadolu’yu yurt edinmek istedi.', 0], ['Vatanı düşman işgalinden kurtarmak istedi.', 1], ['Bizans saldırılarıyla karşılaştı.', 0], ['Sakarya’da düşmanı durdurup Büyük Taarruz’u başlattı.', 1], ['Sonunda Anadolu’nun kapıları açıldı.', 0], ['26 Ağustos’ta bir zafere başladı.', 0, 1]], IKI))),
    ET('3. Anlayalım', dAC('ozetle6', 'Tablodaki bilgilerden hareketle metni <b>kronolojik sırayla</b>, kendi cümlelerinle, <b>üç dört cümlede</b> özetle.', [[2, 'İki zafer', ['malazgirt', 'buyuk taarruz', '1071', '1922', 'baskomutanlik'], 2], [2, 'Kronolojik bağlantı', ['sonra', 'yil sonra', 'ardindan', 'daha once', 'once'], 1], [1, 'Ortak fikir', ['ayni', 'millet', 'kararlilik', 'inanc', '26 agustos'], 1]], '1071’de Sultan Alp Arslan, Malazgirt’te Bizans’ı yenerek Anadolu’nun kapılarını Türklere açtı. Yıllar sonra Sakarya’da düşman durduruldu. Ardından 26 Ağustos 1922’de başlayan Büyük Taarruz 30 Ağustos’ta zaferle bitti. İki zaferi de aynı kararlı millet kazandı.')),
    ET('4. Anlayalım', dMC('olayorgusu', '“Dağ başını duman almış” marşının sözleri yürüyüşe çıkan bir topluluğu anlatır. Marşın sesli seslendirilmesinin dinleyicide uyandırdığı en uygun duygu hangisidir?', ['Coşku ve kararlılık', 'Hüzün ve yalnızlık', 'Korku ve kaygı', 'Can sıkıntısı'], ['Doğru: yürüyüş marşı coşku verir.', 'Marşın havasına uymaz.', 'Uymaz.', 'Uymaz.'])),
    ET('5. Anlayalım', dSR('olayorgusu', 'Mustafa Kemal’in Samsun’dan Havza’ya gidişini anlatan olayları, “heyecan basamakları” gibi oluş sırasına diz.', ['Mustafa Kemal 19 Mayıs 1919’da Samsun’a çıkar.', 'Havza’ya gitmek için yaverinden bir otomobil bulmasını ister.', 'Yolda otomobil bozulur, yolculuk zorlaşır.', 'Askerler hep birlikte “Dağ başını duman almış” marşını söyleyerek yürür.', 'Havza’ya varılır ve millî mücadelenin kıvılcımı yayılmaya başlar.'])),
    ET('6. Anlayalım', dCK('anahtar', 'İzlediğin “Dağ Başını Duman Almış” içeriğini internette bulmak isteyen biri arama motoruna hangi kelimeleri yazmalıdır? <b>İçeriği en çok yansıtanları</b> seç.', ['Dağ başını duman almış', 'Mustafa Kemal Havza', 'marş', 'dağ', 'duman', 'otomobil fiyatları'], [0, 1, 2], ['En iyi: içeriğin adı.', 'Olayın kişisi ve yeri.', 'Türü.', 'Çok genel.', 'Çok genel.', 'İlgisiz.'])),
    ET('7. Anlayalım', dTB('karsilastirma6', '“İki Zafer” metnini ve “Büyük Taarruz” şiirini karşılaştır.', ['İki Zafer (açıklayıcı)', 'Büyük Taarruz (şiir)'], [['Dizelerden oluşur.', 1], ['Paragraflardan oluşur.', 0], ['Tek bir günü (26 Ağustos sabahı) anlatır.', 1], ['Türk tarihinin dönüm noktalarını anlatır.', 0], ['Ahenkli bir söyleyiş vardır.', 1], ['Açıklayıcı bir anlatım hâkimdir.', 0], ['Mustafa Kemal’in liderliğinden söz eder.', 0, 1]])),
    ET('7. Anlayalım', dMC('sanat6', '“Bir akrep kuyruğu gibiydi Ağustos sıcağı” dizesinde Ağustos sıcağı neye, hangi yönden benzetilmiştir?', ['Akrep kuyruğuna; insanı yakıp acıtması yönünden', 'Akrebe; küçük olması yönünden', 'Kuyruğa; uzun olması yönünden', 'Ağustosa; sıcak olması yönünden'], ['Doğru: benzetme yönü yakıcılık.', 'Benzetme yönü yanlış.', 'Benzetme yönü yanlış.', 'Benzeyen ve benzetilen karıştırılmış.'])),
    ET('2. Anlatalım', dKS('cikarim', 'Millî bayram takvim yapraklarını tamamla (gün ve ay).', '[[23]] Nisan: Ulusal Egemenlik ve Çocuk Bayramı · [[19]] Mayıs: Atatürk’ü Anma, Gençlik ve Spor Bayramı · [[30]] Ağustos: Zafer Bayramı · [[29]] Ekim: Cumhuriyet Bayramı')),
    ET('2. Anlatalım', dSR('konusma', 'En çok etkilendiğin millî bayramı anlatan konuşmanın bölümlerini sırala.', ['Selam ve hitapla başla: “Değerli öğretmenim, sevgili arkadaşlarım…”', 'Dinleyicilere merak uyandıran bir soru sor.', 'Bayramın tarihini ve önemini anlat.', 'Bu bayramla ilgili kendi anını paylaş.', 'Teşekkür ederek konuşmanı bitir ve soruları cevapla.'])),
    ET('Tema sonu', dMC('kelimeanlam', '“Soğuk hava içimize işlerken içimizde tarifsiz bir <b>sevinç</b> vardı.” cümlesinde “sevinç” yerine zıt anlamlısı “üzüntü” getirilirse ne olur?', ['Kahraman bir gaziyle tanışacak olmanın heyecanı kaybolur, metnin anlam bütünlüğü bozulur.', 'Cümlenin anlamı değişmez.', 'Cümle daha anlamlı olur.', 'Yalnızca yazım hatası oluşur.'], ['Doğru: sonraki cümle bir sevinç sebebini anlatır.', 'Değişir.', 'Olmaz.', 'Yazım değil, anlam sorunu.'])),
    ET('Tema sonu', dTB('karsilastirma6', 'Öğretmenin cehalete karşı mücadelesi ile milletin bağımsızlık mücadelesini karşılaştır.', ['Öğretmenin mücadelesi', 'Bağımsızlık mücadelesi'], [['Silahı kalem ve kitaptır.', 0], ['Düşman işgaline karşı verilir.', 1], ['Fedakârlık ve kararlılık ister.', 0, 1], ['Amacı bilgisizliği yenmektir.', 0], ['Amacı vatanı kurtarmaktır.', 1], ['Bütün milletin geleceği içindir.', 0, 1]]))
  ];
  D.gorev = [{ ad: 'Görev: Zafer Yolu Çizelgesi', bag: IKI, adimlar: [
    dSR('ozetle6', 'Olayları zaman çizelgesine yerleştirir gibi eskiden yeniye sırala.', ['Malazgirt Zaferi (1071)', 'Misakımillî’nin kabulü (1920)', 'Sakarya Meydan Muharebesi (1921)', 'Büyük Taarruz’un başlaması (26 Ağustos 1922)', 'Başkomutanlık Meydan Muharebesi zaferi (30 Ağustos 1922)']),
    dKS('cikarim', 'Hesapla ve yaz.', 'Malazgirt Zaferi ile Büyük Taarruz arasında [[851]] yıl vardır. Büyük Taarruz [[5|beş]] gün sürmüş ve 30 Ağustos’ta zaferle bitmiştir.'),
    dGK('gorsel', 'Bir okulda “En çok hangi millî bayramı seviyorsun?” anketinin sonuçları: <b>23 Nisan 40, 19 Mayıs 25, 30 Ağustos 15, 29 Ekim 30</b>. Grafiği oluştur.', [['23 Nisan', 40], ['19 Mayıs', 25], ['30|Ağustos', 15], ['29 Ekim', 30]], 40, { adim: 5, birim: 'öğrenci', eksen: 'Öğrenci sayısı', basliklar: ['Öğrencilerin en çok sevdiği millî bayramlar', 'Bayramların süreleri', 'Bayramlarda okunan şiir sayısı'] }),
    dMC('gorsel', 'Grafiğe göre aşağıdakilerden hangisi <b>söylenebilir</b>?', ['23 Nisan’ı seçenler, 30 Ağustos’u seçenlerin iki katından fazladır.', 'En az seçilen bayram 19 Mayıs’tır.', '29 Ekim ile 19 Mayıs’ı seçenler eşittir.', 'Ankete 100 öğrenci katılmıştır.'], ['Doğru: 40 > 2 × 15 = 30.', 'En az: 30 Ağustos.', '30 ve 25.', '40+25+15+30 = 110.']),
    dAC('anafikir', 'En az seçilen bayramın (30 Ağustos) önemini arkadaşlarına anlatmak için iki cümlelik bir duyuru metni yaz. Bir karşılaştırma ifadesi kullan.', [[3, 'Zafer Bayramı’nın önemi', ['zafer', 'buyuk taarruz', 'kurtulus', 'bagimsiz', 'dusman'], 1], [2, 'Karşılaştırma ifadesi', ['=daha', '=kadar', '=gibi', '=en', 'nasil ki'], 1]], 'Sevgili arkadaşlar, 30 Ağustos en az 23 Nisan kadar coşkuyla kutlanmayı hak ediyor. Çünkü bu zafer olmasaydı bugün özgür bir ülkede bayram kutlayamazdık!')
  ] }];
  D.uret = [ZOR(dRS('anafikir', '🎨 Metnin ana fikrini (iki zaferi de aynı inanç ve kararlılıkla aynı millet kazandı) anlatan bir resim oluştur.', [['⚔️', 'kılıç (1071)', true], ['🎖️', 'madalya (1922)', true], ['🇹🇷', 'bayrak', true], ['🤝', 'birlik', true], ['🐎', 'süvari atı', null], ['🏔️', 'dağlar', null], ['🛸', 'uzay gemisi', false], ['🎂', 'doğum günü pastası', false], ['🎧', 'kulaklık', false]], { zemin: ['gok', 'koy'], c: [[3, 'Ana fikir', ['zafer', 'millet', 'ayni', 'kararlilik', 'inanc', 'birlik'], 2]], m: 'İki zafer, tek millet', en: 6 }))];
  D.yazmalar = [
    { baslik: '⏳ Zaman yolcusunun günlüğü', tur: 'ani', gorev: 'Malazgirt’e (1071) ya da Büyük Taarruz’a (1922) zaman yolculuğu yaptığını düşün. Eve dönünce günlüğüne neler yazardın? Günlüğün kimin okuması için olduğunu ve neden yazdığını düşün; <b>tarih, hitap</b> ve uygun başlatma-sonlandırma ifadeleri kullan.',
      adimlar: ['Günlüğün başına tarihi yaz.', 'Günlüğüne bir hitapla başla (Sevgili günlük,).', 'Hangi zamana gittiğini ve ne gördüğünü anlat.', 'Duygularını yaz.', 'Bugüne dönünce ne düşündüğünü yazarak bitir.'],
      plan: { okurSoru: 'Günlüğünü kim okuyacak?', okur: [['Kendim', 'İçten ve samimi'], ['Torunlarım', 'Öğüt veren, açıklayıcı'], ['Başka okurlar', 'Merak uyandıran']], soru: 'Günlüğünde neler olacak?', fikir: ['Gittiğim yer ve tarih', 'Gördüğüm askerler ve komutanlar', 'Halkın yardımlaşması', 'Duyduğum bir söz', 'Korkularım ve sevinçlerim', 'Bugüne dönünce düşündüklerim'], en: 3 },
      taslak: { min: 70, cumle: 6, kontrol: [['Tarih bilgisi', '\\b(1071|1922|ağustos|Ağustos)\\b', 1], ['Günlük hitabı', '(sevgili günlük|canım günlüğüm|günlüğüm)', 1]] },
      ozk: ['Günlüğümün başına tarih yazdım.', 'Hitapla başlayıp uygun bir sonlandırmayla bitirdim.', 'Olayları gördüğüm sırayla anlattım.', 'Duygularımı içtenlikle yazdım.'],
      model: '27 Kasım 2026<br>Sevgili günlük,<br>Bugün inanılmaz bir şey oldu: Kendimi 26 Ağustos 1922 sabahı Kocatepe’de buldum. Saat sabahın beşine yaklaşıyordu. Siperlerdeki askerler sessizce bekliyordu. Birden toplar gürledi ve Büyük Taarruz başladı. Yanımdaki genç bir er, “Korkma kardeşim, bu vatan bizimdir!” dedi. Çok korktum ama aynı zamanda müthiş bir gurur duydum. Gözümü açtığımda yeniden odamdaydım. Bugün özgürce okula gidebiliyorsam bunu o sabah siperde bekleyenlere borçlu olduğumu anladım.<br>Yarın görüşmek üzere.' },
    { baslik: '🎖️ İstiklal Madalyası (yazma stratejileriyle)', tur: 'bilgi', gorev: 'İstiklal Madalyası hakkında bir paragraf yaz. Önce amacını ve türünü seç (açıklama, betimleme, öyküleme, tanıtma), sonra taslağını yaz ve gözden geçir.',
      plan: { soru: 'Yazında hangi bilgileri kullanacaksın?', fikir: ['Madalyanın ne olduğu', 'Kimlere verildiği', 'Ne zaman verilmeye başlandığı', 'Madalyanın görünüşü', 'Madalya alan bir kahramanın hikâyesi', 'Madalyanın bugünkü önemi'], en: 3 },
      taslak: { min: 55, cumle: 4, kelimeler: ['madalya', 'Millî Mücadele', 'verilir', 'önem'], kelAd: 'Konu kelimeleri', kelEn: 2 },
      ozk: ['Yazımın türüne uygun anlattım.', 'Planladığım bilgileri kullandım.', 'Yazım ve noktalamayı kontrol ettim.', 'Yazımı paylaşmaya hazırım.'],
      model: 'İstiklal Madalyası, Kurtuluş Savaşı’nda vatan için büyük yararlılıklar gösterenlere verilen bir şeref nişanıdır. Bu madalya Türkiye Büyük Millet Meclisi kararıyla verilmiştir. Madalyayı yalnızca askerler değil, cepheye cephane taşıyan kahraman kadınlar da almıştır. Bu yüzden İstiklal Madalyası, bütün milletin fedakârlığının bir simgesidir.' }
  ];
})();
/* =====================================================================
   6. SINIF – KİTAPLA UYUMLU · TEMA 3 · METİN 1: Ova Çocuk (şiir)
   Kitap: Hazırlık (isim-şehir, en düz ülke), 1. Anlayalım (biçim: tür, mısra, dörtlük, hece, tekrar; ahenk-içerik),
   2. Anlayalım (görsel okuma), 3. Anlayalım (Kuzey Yıldızı – düşünceyi geliştirme yolları), 4-5. Anlayalım (Andersen içeriği, biyografi ölçütleri),
   6. Anlayalım (şiir unsurlarını ölçüte göre sınıflandırma), 7. Anlayalım (iki peynir: benzer-farklı), 8. Anlayalım (sebep-sonuç, “çünkü” ve eş anlamlıları),
   1. Anlatalım (tarif anlatma), 2. Anlatalım (konuşma amacı ve türü), 3. Anlatalım (kültür unsurunu yabancılara tanıtma – DGY),
   4. Anlatalım (hayalî yer ve karakter), 5-6. Anlatalım (örf-âdet karşılaştırma ve tasnif), 7. Anlatalım (kaynaştırma ünsüzleri), 8. Anlatalım (ünlü düşmesi)
   Not: Kitaptaki şiir telifli olduğundan aynı yapıda özgün bir şiir kullanılmıştır.
   ===================================================================== */
Object.assign(KONULAR, {
  dgy6: { a: 'Düşünceyi geliştirme yolları', g: 'Metin yapısı', kz: 'Metinde kullanılan düşünceyi geliştirme yollarını belirler ve kendi anlatımında kullanır.', on: 'Tanımlama (… denir, … dır), örnekleme (örneğin), karşılaştırma (daha, -e göre, oysa), benzetme (gibi), sayısal veri (rakamlar), tanık gösterme (ünlü birinin sözü) ipuçlarını ezberle.' },
  sebepsonuc: { a: 'Sebep-sonuç ilişkisi', g: 'Anlam ilgileri', kz: 'Cümlelerdeki sebep-sonuç ilişkisini belirler ve bu ilişkiyi kuran ifadeleri kullanır.', on: '“çünkü, zira, için, -dığından, -den dolayı, nedeniyle, bu yüzden, bu nedenle” ifadelerini tanı; çünkü’den önce sonuç, sonra sebep gelir.' },
  kaynastirma6: { a: 'Kaynaştırma ünsüzleri (y, s, ş, n)', g: 'Ses bilgisi', kz: 'Ünlüyle biten kelimeye ünlüyle başlayan ek geldiğinde araya giren kaynaştırma ünsüzlerini bilir.', on: 'Türkçede iki ünlü yan yana gelmez: kapı-y-ı, kapı-s-ı, iki-ş-er, kapı-n-ın.' },
  unludusme6: { a: 'Ünlü düşmesi', g: 'Ses bilgisi', kz: 'İkinci hecesinde dar ünlü bulunan bazı kelimelere ünlüyle başlayan ek gelince ünlünün düştüğünü bilir.', on: 'burun → burnu, ağız → ağzı, gönül → gönlü, sızıla- → sızla-. Her kelimede olmaz: kurul → kurulu.' }
});

KONU('dgy6', 'Düşünceyi geliştirme yolları', '🧠', [
  KART('Yazar düşüncesini nasıl güçlendirir?', ['dusun', 'Yazarlar okuru ikna etmek ve konuyu açıklamak için bazı “araçlar” kullanır.'],
    `${TBL(['Yol', 'Ne yapılır?', 'İpucu', 'Örnek'], [['Tanımlama', 'Bir kavramın ne olduğu açıklanır.', '… denir, … dır/dir, … demektir', 'Kuzey Yıldızı, denizcilerin yön bulmak için kullandığı bir gök cismidir.'], ['Örnekleme', 'Düşünce örneklerle somutlaştırılır.', 'örneğin, mesela, gibi', 'Danimarka mutfağında balık çok kullanılır; örneğin ringa balığı.'], ['Karşılaştırma', 'İki şeyin benzer ve farklı yönleri gösterilir.', 'daha, -e göre, oysa, ise, kıyasla', 'Kuzey Yıldızı, Danimarka’da Türkiye’ye göre daha yüksekte görünür.'], ['Benzetme', 'Bir şey başka bir şeye benzetilir.', 'gibi, sanki, kadar', 'Kuzey ışıkları gökyüzünü bir tuval gibi boyar.'], ['Sayısal veri', 'Rakam ve istatistiklerle desteklenir.', 'sayılar, yüzdeler', 'Kuzey Yıldızı bize yaklaşık 430 ışık yılı uzaklıktadır.'], ['Tanık gösterme', 'Ünlü birinin sözüne başvurulur.', '“…” der, … göre', 'Andersen “Yaşamak yetmez; güneş ışığı, özgürlük ve küçük bir çiçek de gerekir.” der.']])}`,
    { t: 'sinif', q: 'Cümlede hangi düşünceyi geliştirme yolu kullanılmış?', sut: ['Tanımlama', 'Sayısal veri', 'Karşılaştırma', 'Örnekleme'], s: [['Fiyort, buzulların oyduğu derin ve dar körfezdir.', 0], ['Danimarka yaklaşık 400 adadan oluşur.', 1], ['Norveç, Danimarka’dan çok daha dağlıktır.', 2], ['Kuzey ülkelerinde kış sporları yaygındır; örneğin kayak çok sevilir.', 3]] })
], KONULAR.dgy6);

KONU('sebepsonuc', 'Sebep-sonuç ilişkisi', '🔁', [
  KART('Neden ve sonuç', ['dusun', '“Neden?” sorusunun cevabı sebeptir; o sebepten doğan durum sonuçtur.'],
    `${KK('Kural', 'Bir cümlede bir durumun hangi sebepten ortaya çıktığı anlatılıyorsa sebep-sonuç ilişkisi vardır.')}
     ${TBL(['İfade', 'Örnek', 'Sebep / Sonuç'], [['çünkü', 'Bisiklet çok yaygın <b>çünkü</b> ülke çok düz.', 'Önce sonuç, sonra sebep'], ['zira', 'Rüzgâr enerjisi çoktur; <b>zira</b> rüzgârı kesen dağ yoktur.', 'Önce sonuç, sonra sebep'], ['için / -dığı için', 'Ülke düz olduğu <b>için</b> bisiklet yaygındır.', 'Önce sebep, sonra sonuç'], ['-dığından, -den dolayı, nedeniyle', 'Dağ olmadığı<b>ndan</b> rüzgâr güçlüdür.', 'Önce sebep'], ['bu yüzden, bu nedenle, bundan dolayı', 'Ülke düzdür; <b>bu yüzden</b> bisiklet yaygındır.', 'Önce sebep, sonra sonuç']])}
     ${DK('<b>Amaç</b> ile karıştırma: “Bisiklete binmek <b>için</b> kask aldı.” → amaç (ne için?). “Yağmur yağdığı <b>için</b> ıslandı.” → sebep (neden?).')}`,
    { t: 'sinif', q: 'Cümlede sebep mi, amaç mı var?', sut: ['Sebep-sonuç', 'Amaç-sonuç'], s: [['Hava soğuk olduğu için mont giydi.', 0], ['Fiyortları görmek için Norveç’e gitti.', 1], ['Rüzgâr güçlü olduğundan enerji üretiliyor.', 0], ['Peynir küflensin diye mağarada bekletildi.', 1], ['Ova düz olduğu için koşmak kolaydı.', 0]] })
], KONULAR.sebepsonuc);

KONU('kaynastirma6', 'Kaynaştırma ünsüzleri', '🔗', [
  KART('İki ünlü yan yana gelmez!', ['mutlu', 'Türkçe iki ünlünün yan yana gelmesini sevmez; araya bir ünsüz koyar.'],
    `${KK('Kural', 'Ünlüyle biten bir kelimeye ünlüyle başlayan bir ek geldiğinde araya <b>y, s, ş, n</b> ünsüzlerinden biri girer. Bunlara kaynaştırma (yardımcı) ünsüzü denir.')}
     ${TBL(['Ünsüz', 'Nerede?', 'Örnek'], [['y', 'Çoğu ekte', 'Danimarka<b>y</b>a, kapı<b>y</b>ı, oku<b>y</b>an'], ['s', '3. tekil kişi iyelik ekinde (-ı, -i)', 'ada<b>s</b>ı, araba<b>s</b>ı, kapı<b>s</b>ı'], ['ş', 'Üleştirme sayılarında (-er)', 'iki<b>ş</b>er, altı<b>ş</b>ar'], ['n', 'İyelikten sonra gelen hâl eklerinde, ilgi ekinde', 'Danimarka<b>n</b>ın, ada<b>n</b>ın, kapısı<b>n</b>ı']])}
     ${DK('“üçer”, “beşer” gibi ünsüzle biten sayılarda kaynaştırma olmaz; çünkü iki ünlü yan yana gelmez.')}`,
    { t: 'sinif', q: 'Koyu yazılan kaynaştırma ünsüzü hangisi?', sut: ['y', 's', 'ş', 'n'], s: [['Norveç’e, İspanya<b>y</b>a', 0], ['başkent, ada<b>s</b>ı', 1], ['iki<b>ş</b>er saat', 2], ['Danimarka<b>n</b>ın', 3], ['oda<b>s</b>ı', 1], ['yedi<b>ş</b>er çeşit', 2]] })
], KONULAR.kaynastirma6);

KONU('unludusme6', 'Ünlü düşmesi', '💨', [
  KART('Söyleyişi kolaylaştıran düşme', ['dusun', 'Bazı kelimeler ek alınca ikinci hecedeki dar ünlüyü “yutar”.'],
    `${KK('Kural', 'İki heceli bazı kelimelere ünlüyle başlayan bir ek getirildiğinde, son hecedeki dar ünlü (<b>ı, i, u, ü</b>) düşer. Böylece kelime daha kolay söylenir.')}
     ${TBL(['Kelime', 'Ek', 'Sonuç', 'Düşen ünlü'], [['burun', '-u', 'burnu', 'u'], ['ağız', '-ı', 'ağzı', 'ı'], ['gönül', '-ü', 'gönlü', 'ü'], ['şehir', '-i', 'şehri', 'i'], ['sızıla-', '-mak', 'sızlamak', 'ı'], ['oğul', '-u', 'oğlu', 'u']])}
     ${DK('Her kelimede olmaz: <b>kurul → kurulu</b>, <b>okul → okulu</b>. Kelimenin bu özelliği yoksa ünlü düşmez.')}`,
    { t: 'sinif', q: 'Kelimede ünlü düşmesi var mı?', sut: ['Ünlü düşmesi var', 'Yok'], s: [['burnuma', 0], ['gönlümce', 0], ['ağzı', 0], ['okulu', 1], ['şehri', 0], ['kurulu', 1]] })
], KONULAR.unludusme6);

(function () {
  const D = DERS.t3m1;
  D.kart = ['dgy6', 'sebepsonuc', 'kaynastirma6', 'unludusme6', 'siir6'];
  const BOZKIR = bMET('Bozkır Çocuk (Mürek’in şiiri)', 'Anadolu çocuklarına ne mutlu<br>Bozkırı severler kentlerden çok<br>Bir elleri buğday<br>Bir elleri bulgur', 'Koşarlar rüzgârla yarışırlar gülerek<br>Harmandan harmana<br>Bir elleri buğday<br>Bir elleri bulgur', 'Yıldızlar yakından geçer gecelerinden<br>Ay iner damlarına<br>Bir elleri buğday<br>Bir elleri bulgur');
  const YILDIZ = bCUM('Kuzey Yıldızı', ['Kuzey Yıldızı, denizcilerin ve gezginlerin tarih boyunca yön bulmak için kullandığı bir gök cismidir.', 'Kuzey Kutbu’nun neredeyse tam üzerinde bulunduğu için gökyüzünde hep aynı yerde duruyormuş gibi görünür.', 'Parlaklık sıralamasında yaklaşık 48. sıradadır ve bize yaklaşık 430 ışık yılı uzaklıktadır.', 'Danimarka gibi kuzey ülkelerinde gökyüzünde, Türkiye’den göründüğüne kıyasla çok daha yüksektedir.']);
  const PEYNIR = bMET('İki Küflü Peynir', '<b>Konya küflü peyniri:</b> Taze süt mayalanır, suyu süzülür ve geleneksel olarak deri tulumlara basılır. Serin mağaralarda 4-6 ay bekletilir; küf kendiliğinden oluşur.', '<b>Danimarka mavi peyniri:</b> Pastörize inek sütüne mavi küf kültürü eklenir, kalıplara alınır ve tuzlanır. Küfün içeride gelişmesi için iğnelerle delinir ve yaklaşık 90 gün olgunlaştırılır.');
  D.etkinlik = [
    ET('🟢 Hazırlık', dKS('sozvar', '“İsim-şehir” oyunu! “D” harfiyle başlayan kelimeleri yaz.', 'Ülke: [[Danimarka|Dominik|Dominika]] · Hayvan: [[deve|domuz|deniz yıldızı|dana|doğan|dinozor|deniz atı|dağ keçisi|dalgıç kuşu]] · Bitki: [[defne|dut|domates|dereotu|dağ çileği|dişbudak]]', null, 'Farklı doğru cevaplar da olabilir; burada sık kullanılanlar kabul edilir.')),
    ET('🟢 Hazırlık', dMC('cikarim', 'Hiç dağı olmayan, her yeri denize en fazla 52 km uzaklıkta olan, dünyanın en düz ülkelerinden biri hangisidir? (İpucu: Şiirde de adı geçer.)', ['Danimarka', 'İsviçre', 'Nepal', 'Mısır'], ['Doğru.', 'Alp dağlarıyla çok dağlık.', 'Himalayalar oradadır.', 'Çöller ve Nil vadisi; denize uzak yerleri çoktur.'])),
    ET('1. Anlayalım', dKS('siir6', 'Bozkır Çocuk şiirinin biçim özelliklerini tamamla.', 'Metin [[şiir]] türünde yazılmıştır. Her bir satırına [[mısra|dize]] denir. Şiir [[12|on iki]] mısradan ve [[3|üç]] dörtlükten oluşur. Ahenk, dörtlük sonlarındaki [[tekrar|tekrarlar|nakarat]] ile sağlanmıştır.', BOZKIR)),
    ET('1. Anlayalım', dMC('siir6', 'Her dörtlüğün sonunda tekrarlanan “Bir elleri buğday / Bir elleri bulgur” dizeleri hangi kavramları pekiştirir?', ['Bolluk ve bereket', 'Yalnızlık ve hüzün', 'Korku ve kaygı', 'Hız ve teknoloji'], ['Doğru: buğday ve bulgur bozkırın bereketidir.', 'Şiirin havası neşelidir.', 'Uymaz.', 'Uymaz.'], null, BOZKIR)),
    ET('1. Anlayalım', dDY('siir6', 'Şiirle ilgili ifadeleri değerlendir.', [['Mısralardaki hece sayıları birbirine eşittir.', false, 'Hece sayıları farklıdır; şiir serbest ölçülüdür.'], ['Her dörtlüğün son iki mısrası aynıdır.', true], ['Şiirde çocukların yaşadığı yerden duyulan mutluluk anlatılır.', true], ['Şiirde uyak hiç yoktur ama tekrarlar ahenk sağlar.', true]], BOZKIR)),
    ET('2. Anlayalım', dCK('cikarim', 'Bir Danimarka fotoğrafında yemyeşil düzlükler, rüzgâr türbinleri, bisikletli çocuklar ve denize açılan küçük limanlar görüyorsun. Bu görselden hareketle hangileri <b>söylenebilir</b>?', ['Ülkede düz alanlar fazladır.', 'Rüzgâr enerjisinden yararlanılır.', 'Ulaşımda bisiklet kullanılır.', 'Ülke çöllerle kaplıdır.', 'Ülkede yüksek dağlar vardır.'], [0, 1, 2], ['Doğru.', 'Doğru.', 'Doğru.', 'Görselle çelişir.', 'Görselle çelişir.'])),
    ET('3. Anlayalım', dTB('dgy6', 'Kuzey Yıldızı metninin hangi cümlesinde hangi düşünceyi geliştirme yolu kullanılmış? İşaretle.', ['Tanımlama', 'Sayısal veri', 'Karşılaştırma'], [['1. cümle', 0], ['3. cümle', 1], ['4. cümle', 2]], YILDIZ)),
    ET('3. Anlayalım', dKN('sebepsonuc', YILDIZ, 'Kuzey Yıldızı’nın gökyüzünde <b>hep aynı yerde</b> görünmesinin sebebini veren cümle hangisidir? Sebebi seç, sonra cümleye dokun.', ['Kuzey Kutbu’nun tam üzerinde olması', 'Çok parlak olması', 'Bize çok yakın olması', 'Denizcilerin onu sevmesi'], 1, '“… üzerinde bulunduğu için” ifadesi sebebi bildirir.')),
    ET('4. Anlayalım', dCK('unsur', 'Andersen’in hayatını anlatan bir içerikte hangi bilgiler <b>konuyla ilgilidir</b>? İşaretle.', ['Hangi sanat türüyle (masal) ünlü olduğu', 'Çocukluğunun hangi şehirde geçtiği', 'Çocukken hangi işlerde çalıştığı', 'Kardeşlerinin hangi okullarda okuduğu', 'Komşusunun en sevdiği yemek'], [0, 1, 2], ['Doğru.', 'Doğru.', 'Doğru.', 'Gereksiz ayrıntı.', 'İlgisiz.'])),
    ET('4. Anlayalım', dMC('cikarim', 'Andersen önce tiyatro oyuncusu olmak istemiş ama başaramamış, sonra masal yazmaya yönelip dünyaca ünlü olmuştur. Bu bilgiden hangi <b>yargıya</b> ulaşılabilir?', ['Hayal kırıklıkları insanı gerçek yeteneğine yönlendirebilir.', 'Tiyatro oyuncuları masal yazamaz.', 'Masallar sadece çocuklar içindir.', 'Ünlü olmak için zengin olmak gerekir.'], ['Doğru.', 'Aşırı genelleme.', 'İlgisiz.', 'Dayanaksız.'])),
    ET('5. Anlayalım', dSN('tur', 'Ünlü birinin yaşamını anlatan içerikte (biyografi) bulunması gereken özellikler hangileri?', ['Olmalı', 'Gerekmez / olmamalı'], [['Yaşam öyküsü kronolojik sırayla verilmeli.', 0], ['Hayatındaki dönüm noktalarına değinilmeli.', 0], ['Gerçek fotoğraf ve belgeler kullanılmalı.', 0], ['Yazarın hayalî olaylar eklemesi gerekir.', 1], ['Karşılaştığı zorluklardan söz edilmeli.', 0]])),
    ET('6. Anlayalım', dSN('siniflama', 'Şiirdeki unsurları bir ölçüte göre sınıflandır: <b>doğa unsuru</b> mu, <b>insan emeğiyle yapılan ürün</b> mü?', ['Doğa unsuru', 'İnsan emeği ürün'], [['bozkır', 0], ['buğday başağı', 0], ['bulgur', 1], ['yıldız', 0], ['harman', 1], ['rüzgâr', 0], ['ekmek', 1]], null, BOZKIR)),
    ET('7. Anlayalım', ZOR(dTB('karsilastirma6', 'İki peyniri karşılaştır: Özellik hangisine ait? (Ortak olanlar için ikisini de işaretle.)', ['Konya küflü', 'Danimarka mavi'], [['Sütten yapılır.', 0, 1], ['Küflü bir peynirdir.', 0, 1], ['Deri tulumlara basılır.', 0], ['Küf kültürü sonradan eklenir.', 1], ['İğnelerle delinir.', 1], ['Mağaralarda 4-6 ay bekletilir.', 0]], PEYNIR))),
    ET('8. Anlayalım', dMC('sebepsonuc', '“Danimarka’da rüzgâr enerjisinin yaygın olmasının temel nedeni, ülkenin çok düz olması ve rüzgârı kesecek dağların bulunmamasıdır.” cümlesinde hangi anlam ilişkisi vardır?', ['Bir durumun sebebi bildirilmiştir.', 'Bir durumun amacı bildirilmiştir.', 'Bir koşul bildirilmiştir.', 'İki durum karşılaştırılmıştır.'], ['Doğru: “nedeni” kelimesi.', 'Amaç yok.', 'Koşul yok.', 'Karşılaştırma yok.'])),
    ET('8. Anlayalım', dKS('sebepsonuc', 'Cümleyi “çünkü” ile yeniden kur.', 'Danimarka’da rüzgâr enerjisi yaygındır [[çünkü]] ülke çok düzdür ve rüzgârı kesen dağlar yoktur.', null, '“çünkü” kullanınca “nedeni” kelimesine gerek kalmaz; çünkü ifadesi sebebi zaten bildirir.')),
    ET('8. Anlayalım', dCK('sebepsonuc', '“Çünkü” ile <b>aynı anlamı</b> (sebep) bildiren ifadeleri işaretle.', ['zira', 'bu yüzden', 'nedeniyle', '-dığı için', 'ama', 'örneğin'], [0, 1, 2, 3], ['Doğru.', 'Doğru (sebep-sonuç kurar).', 'Doğru.', 'Doğru.', 'Karşıtlık.', 'Örnekleme.'])),
    ET('8. Anlayalım', dSN('sebepsonuc', '“Türkistan’a gidecek çünkü orayı çok merak ediyor.” cümlesinin bölümlerini adlandır.', ['Sebep', 'Sonuç'], [['Türkistan’a gidecek', 1], ['orayı çok merak ediyor', 0]])),
    ET('1. Anlatalım', dSR('konusma', 'Danimarka ve Türk mutfağından malzemelerle uydurduğun “Dereotlu Patates Kayığı” tarifini anlatırken konuşmanın bölümlerini sırala.', ['Merhaba arkadaşlar, bugün size iki ülkenin lezzetlerini birleştiren bir tarif anlatacağım.', 'Malzemeler: patates, tereyağı, yoğurt, dereotu ve biraz Danimarka mavi peyniri.', 'Önce patatesleri haşlayıp ikiye kesiyoruz.', 'Sonra yoğurt, dereotu ve peyniri karıştırıp patateslerin üzerine koyuyoruz.', 'Sizce bu tarife başka hangi malzeme yakışır? Dinlediğiniz için teşekkür ederim.'])),
    ET('2. Anlatalım', dES('tur', 'Konuşma konusunu en uygun konuşma amacıyla eşleştir.', [['Renklerin anlamları kültürden kültüre değişir mi?', 'Bilgi vermek'], ['Nasreddin Hoca Mısır piramitlerini ziyaret etse…', 'Mizahi konuşma yapmak'], ['Geçen yaz bir turistle yaşadığım olay', 'Bir olay anlatmak']])),
    ET('3. Anlatalım', dES('dgy6', 'Türk kahvesini yabancı misafirlere tanıtan konuşmanın cümlelerini, kullandığı düşünceyi geliştirme yoluyla eşleştir.', [['Türk kahvesi, cezvede köpüklü pişirilen ve fincanda telvesiyle sunulan bir kahvedir.', 'Tanımlama'], ['İtalyan espressosu kısa sürede hazırlanır; Türk kahvesi ise ağır ateşte, sabırla pişer.', 'Karşılaştırma'], ['Köpüğü, kahvenin üstüne serilmiş kadife bir örtü gibidir.', 'Benzetme'], ['Atalarımız “Bir fincan kahvenin kırk yıl hatırı vardır.” demiştir.', 'Tanık gösterme (atasözü)']])),
    ET('4. Anlatalım', dHR('unsur', 'kavram', 'HAYALÎ KARAKTERİM', 'Hayalî bir gezegende yaşayan karakterinin kartını tamamla.', ['Adı|🏷️=Zıpzıp', 'Yaşadığı yer|🪐=Pamuk Gezegeni', 'Özelliği|✨=Bulutlardan köprü kurabilir', 'En büyük hayali|💭=Dünya’daki çocuklarla arkadaş olmak'], ['Ankara', 'Hiçbir hayali yok'])),
    ET('5-6. Anlatalım', dTB('karsilastirma6', 'Japon kültürü ile kendi kültürümüzü karşılaştır. Özellik hangisinde vardır?', ['Türk kültürü', 'Japon kültürü'], [['Eve girerken ayakkabı çıkarılır.', 0, 1], ['Büyüklerin eli öpülür.', 0], ['Selamlaşırken eğilerek reverans yapılır.', 1], ['Misafire çay ikram edilir.', 0, 1], ['Bayramlarda büyükler ziyaret edilir.', 0]])),
    ET('5-6. Anlatalım', dSN('cikarim', 'Örf ve âdetleri ölçüte göre tasnif et: Hangi değeri yansıtıyor?', ['Saygı', 'Misafirperverlik', 'Dayanışma'], [['Büyüklerin elini öpmek', 0], ['Misafire en güzel yemeği ikram etmek', 1], ['İmece ile tarlayı birlikte biçmek', 2], ['Büyükler konuşurken sözünü kesmemek', 0], ['Yolda kalanı evde ağırlamak', 1], ['Yeni evlenenlere düğünde takı takmak', 2]])),
    ET('7. Anlatalım', dIS('kaynastirma6', 'Cümlelerde <b>kaynaştırma ünsüzü</b> almış kelimelere dokun.', '{Danimarka’nın} başkentinde bisiklet çok yaygındır. Norveç’in tarihî başkenti Oslo’dur. Küçük Deniz {Kızı’nı} mutlaka ziyaret edin. Sandviçlere üçer çeşit malzeme konur. Feribotlar {ikişer} saat arayla sefer yapar.', 'Danimarka-n-ın, Kız-ı-n-ı, iki-ş-er. Dikkat: “üçer” sayısında kaynaştırma yoktur (üç ünsüzle biter). “Norveç’in” de kaynaştırma almaz.')),
    ET('7. Anlatalım', dKS('kaynastirma6', 'Kaynaştırma ünsüzünü kullanarak kelimeleri tamamla.', 'kapı + ı → [[kapıyı]] · ada + ı → [[adası]] · altı + er → [[altışar]] · Danimarka + ın → [[Danimarka’nın|Danimarkanın|Danimarka\'nın]]')),
    ET('8. Anlatalım', dIS('unludusme6', 'Metinde <b>ünlü düşmesine</b> uğramış kelimelere dokun.', 'Sabah uyandığımda {burnuma} taze çavdar ekmeğinin kokusu geldi. Danimarka ovalarında köylü çocuklarla {gönlümce} koşup oynadım. Bu kuzey şehrinin sokakları çok temizdi. Kuzey ışıkları insanın {aklını} başından alır.', 'burun → burnuma, gönül → gönlümce, akıl → aklını. “şehrinin” de ünlü düşmesidir ama işaretlemedik; sen de fark ettin mi?')),
    ET('8. Anlatalım', dKS('unludusme6', 'Şablonu tamamla.', 'Türkçede bazı kelimelere [[ünlü]] ile başlayan bir ek getirildiğinde, kelimenin [[son]] hecesindeki ı, i, u, ü ünlüleri düşer. Böylece kelime daha kolay [[telaffuz]] edilir. Bu olaya [[ünlü]] düşmesi denir.'))
  ];
  /* 8. Anlatalım işaretleme: şehrinin de hedef olsun */
  D.etkinlik[25].metin = 'Sabah uyandığımda {burnuma} taze çavdar ekmeğinin kokusu geldi. Danimarka ovalarında köylü çocuklarla {gönlümce} koşup oynadım. Bu kuzey {şehrinin} sokakları çok temizdi. Kuzey ışıkları insanın {aklını} başından alır.';
  D.etkinlik[25].x = 'burun → burnuma, gönül → gönlümce, şehir → şehrinin, akıl → aklını.';
  D.gorev = [{ ad: 'Görev: Kuzeyin Rüzgârı', bag: bMET('Danimarka’da elektrik (örnek veri)', 'Danimarka elektriğinin önemli bir bölümünü rüzgârdan üretir; çünkü ülke düzdür ve denizden esen rüzgârı kesecek dağ yoktur. Bir yılda üretilen elektriğin kaynaklara göre payı (yaklaşık, yüzde): <b>rüzgâr 55, güneş 10, biyokütle 20, diğer 15</b>.'), adimlar: [
    dGK('gorsel', 'Bilgilere göre kaynakların yüzdelerini gösteren sütun grafiğini oluştur.', [['rüzgâr', 55], ['güneş', 10], ['biyokütle', 20], ['diğer', 15]], 60, { adim: 5, birim: '%', eksen: 'Yüzde', basliklar: ['Danimarka’da elektriğin kaynaklara göre payı', 'Danimarka’nın nüfusu', 'Rüzgâr hızının aylara göre değişimi'] }),
    dMC('gorsel', 'Grafiğe göre rüzgârın payı, diğer kaynakların toplamından ne kadar fazladır?', ['%10', '%5', '%45', '%35'], ['Doğru: 55 − (10 + 20 + 15) = 10.', 'Hayır.', 'Rüzgâr ile güneş arasındaki fark.', 'Hayır.']),
    dKN('sebepsonuc', bCUM('Neden rüzgâr?', ['Danimarka elektriğinin önemli bir bölümünü rüzgârdan üretir.', 'Çünkü ülke düzdür ve denizden esen rüzgârı kesecek dağ yoktur.', 'Bu yüzden kıyılarda ve denizde pek çok rüzgâr türbini görülür.']), 'Sebep bildiren cümle hangisidir? İfadeyi seç, sonra cümleye dokun.', ['çünkü', 'bu yüzden', 'önemli bir bölümü', 'görülür'], 1, '“Çünkü” ile başlayan cümle sebebi bildirir; “Bu yüzden” ise sonucu bağlar.'),
    dAC('sebepsonuc', 'Kendi yaşadığın yerin coğrafyası (dağ, deniz, ova, iklim) insanların hayatını nasıl etkiliyor? <b>İki sebep-sonuç cümlesi</b> yaz; birinde “çünkü”, diğerinde “bu yüzden / -dığı için” kullan.', [[3, 'Sebep-sonuç ifadeleri', ['cunku', 'bu yuzden', 'icin', 'bu nedenle', 'oldugundan', 'dolayi', 'zira'], 2], [2, 'Coğrafya', ['dag', 'deniz', 'ova', 'iklim', 'yagmur', 'kar', 'sicak', 'soguk', 'ruzgar', 'nehir', 'gol'], 1]], 'Şehrimizde kışın çok kar yağar; bu yüzden insanlar kayak yapmayı sever. Yazın da yaylalara çıkarız çünkü yaylalar serin ve yeşildir.')
  ] }];
  D.uret = [ZOR(dRS('anafikir', '🎨 “Bozkır Çocuk” şiirinin ana duygusunu (yaşadığı toprakların bereketiyle mutlu olan çocuklar) anlatan bir resim oluştur.', [['🌾', 'buğday başağı', true], ['🧒', 'gülen çocuk', true], ['☀️', 'güneş', null], ['⭐', 'yıldız', null], ['🐑', 'koyun', null], ['🍞', 'ekmek', true], ['🏭', 'fabrika', false], ['🚦', 'trafik lambası', false], ['📺', 'televizyon', false]], { zemin: ['koy', 'gok', 'gece'], c: [[3, 'Ana duygu', ['bereket', 'bolluk', 'mutlu', 'nese', 'bozkir', 'cocuk', 'bugday'], 2]], m: 'Bozkırın bereketli, mutlu çocukları', en: 6 }))];
  D.yazmalar = [{ baslik: '🪐 Hayalî bir yerden bir hikâye', tur: 'hikaye', gorev: 'Gerçek ya da hayalî bir gezegen, ülke veya şehir seç. Orada yaşayan bir karakter yarat: adı, özellikleri, en büyük hayali ve başına gelen bir olay. Hikâyende en az bir <b>sebep-sonuç</b> ifadesi ve bir <b>karşılaştırma</b> kullan.',
    adimlar: ['Yeri seç ve bir iki cümleyle betimle.', 'Karakterini tanıt (adı, özelliği, hayali).', 'Başına gelen olayı anlat (düğüm).', 'Olayı bir çözüme bağla.', 'Sebep-sonuç ve karşılaştırma ifadeleri kullandığını kontrol et.'],
    plan: { soru: 'Hikâyenin unsurlarını seç:', fikir: ['Bulutlardan bir şehir', 'Her yeri buz olan bir ülke', 'Konuşan ağaçların ormanı', 'Yaşadığım şehir', 'Karakterimin olağanüstü bir yeteneği', 'Arkadaş arayan bir karakter'], en: 3 },
    taslak: { min: 80, cumle: 6, kelimeler: ['çünkü', 'bu yüzden', 'için', 'daha', 'kadar', 'gibi'], kelAd: 'Sebep-sonuç / karşılaştırma ifadeleri', kelEn: 2 },
    ozk: ['Yeri ve karakteri tanıttım.', 'Bir sorun ve çözüm yazdım.', 'Sebep-sonuç ve karşılaştırma ifadeleri kullandım.', 'Kaynaştırma ve ünlü düşmesi olan kelimeleri doğru yazdım.'],
    model: 'Pamuk Gezegeni’nde her şey bulutlardan yapılmıştı. Orada Zıpzıp adında küçük bir çocuk yaşardı. Zıpzıp bulutlardan köprü kurabiliyordu ama hiç arkadaşı yoktu, çünkü gezegende ondan başka çocuk yaşamıyordu. Bir gün Dünya’dan gelen bir uçurtma bulut köprüsüne takıldı. Uçurtmanın ipinin ucunda bir not vardı:<br>— Benimle arkadaş olur musun?<br>Zıpzıp çok sevindi; bu yüzden Dünya’ya kadar uzanan en uzun köprüsünü kurdu. O günden sonra her akşam Dünya’daki arkadaşıyla buluşuyor, yeryüzünün bulutlardan daha renkli olduğunu öğreniyordu.' }];
})();
/* =====================================================================
   6. SINIF – KİTAPLA UYUMLU · TEMA 3 · METİN 2: Mısır – İspanya – Norveç (gezi yazısı)
   Kitap: Hazırlık (okuma öncesi-sonrası D/Y), 1. Anlayalım (ülkeyi yansıtan kelimeler, anahtar kelime), 2. Anlayalım (5N1K soru üretme),
   3. Anlayalım (gezi yazısı ölçütleri ve puanlama), 4. Anlayalım (Keops Piramidi – çoklu ortam ögeleri), 5. Anlayalım (sayısal veri),
   1. Anlatalım (öznel/nesnel – nitel/nicel, kelime sayısıyla yeniden yazma), 2. Anlatalım (hafızada tutma tekniği), 3. Anlatalım (karşılaştırma söz varlığı),
   4. Anlatalım (ünlü daralması), 5. Anlatalım (iki noktanın işlevleri – koordinat bulmacası), 6. Anlatalım (ünsüz yumuşaması), Birlikte Uygulayalım (soru sorma stratejisi)
   ===================================================================== */
Object.assign(KONULAR, {
  cokluortam: { a: 'Çoklu ortam ögeleri (görsel, renk, yazı, ses)', g: 'Görsel okuma', kz: 'Çoklu ortam içeriklerindeki görsel, işitsel ve yazılı ögelerin işlevini yorumlar.', on: 'Bir içerikte resim, çizim, renkli yazı, müzik gibi ögelerin neden kullanıldığını sor: vurgulamak mı, açıklamak mı, duygu oluşturmak mı?' },
  oznel6: { a: 'Öznel ve nesnel anlatım; nitel ve nicel bilgi', g: 'Anlam', kz: 'Öznel ve nesnel yargıları, nitel ve nicel bilgileri ayırt eder.', on: 'Kanıtlanabiliyorsa nesnel, kişiden kişiye değişiyorsa öznel. Sayıyla ölçülüyorsa nicel, özellik bildiriyorsa nitel.' },
  unludaralma6: { a: 'Ünlü daralması', g: 'Ses bilgisi', kz: '“-yor” eki ve “de-, ye-” fiillerindeki daralmayı bilir.', on: 'a/e ile biten fiillere “-yor” gelince a/e → ı, i, u, ü olur: başla-yor → başlıyor. de-/ye- fiillerinde “y” ile başlayan eklerde de daralma olur: diyecek, yiyelim.' },
  ikinokta6: { a: 'İki noktanın işlevleri', g: 'Noktalama', kz: 'İki noktayı açıklama, örnek ve konuşma çizgisi yerine doğru kullanır.', on: 'Açıklama yapılacak cümlenin sonuna, örnek verilecek cümlenin sonuna ve karşılıklı konuşmada konuşanın adından sonra iki nokta konur.' },
  yumusama6: { a: 'Ünsüz yumuşaması', g: 'Ses bilgisi', kz: 'p, ç, t, k ile biten kelimelere ünlüyle başlayan ek gelince b, c, d, ğ/g’ye dönüştüğünü bilir.', on: 'kitap → kitabı, ağaç → ağacı, geçit → geçidi, Bangladeş değil ama sokak → sokağı. Tek heceli çoğu kelimede olmaz: top → topu, saç → saçı.' },
  sorusor: { a: 'Soru sorma stratejisi', g: 'Strateji', kz: 'Okuma öncesinde ve sırasında sorular üretir, cevaplarını arar.', on: 'Okumadan önce başlık ve görsellere bakıp soru sor; okurken yeni sorular ekle; bitince hangi sorulara cevap bulduğunu değerlendir.' },
  gezi: { a: 'Gezi yazısı', g: 'Metin türleri', kz: 'Gezi yazısının özelliklerini bilir ve değerlendirir.', on: 'Gezi yazısında gezilen yerin tarihi, doğası, yemekleri, insanları ve yazarın izlenimleri anlatılır; nesnel bilgiyle öznel duygular bir arada bulunur.' }
});

KONU('oznel6', 'Öznel – nesnel, nitel – nicel', '🔍', [
  KART('Öznel mi, nesnel mi?', ['dusun', 'Bir yargıya “Bu herkes için doğru mu?” diye sor.'],
    `${TBL(['', 'Nesnel', 'Öznel'], [['Tanım', 'Kanıtlanabilen, kişiden kişiye değişmeyen yargı', 'Kişisel görüş, duygu ve beğeni bildiren yargı'], ['İpucu', 'tarih, yer, sayı, bilimsel bilgi', 'güzel, harika, bence, eşsiz, en lezzetli'], ['Örnek', 'Norveç’in başkenti Oslo’dur.', 'Norveç güzelliğini eşsiz fiyortlarından alır.']])}
     ${TBL(['', 'Nicel bilgi', 'Nitel bilgi'], [['Tanım', 'Sayıyla ölçülebilen bilgi (miktar)', 'Bir şeyin özelliğini, niteliğini anlatan bilgi'], ['Örnek', 'İspanya’nın nüfusu Norveç’ten fazladır; yaklaşık 48 milyon.', 'Paella, safrandan dolayı sarı renkli bir pilavdır.']])}
     ${DK('Gezi yazılarında öznel ve nesnel yargılar <b>bir arada</b> bulunur.')}`,
    { t: 'sinif', q: 'Yargı öznel mi, nesnel mi?', sut: ['Nesnel', 'Öznel'], s: [['Mısır’ın başkenti Kahire’dir.', 0], ['Kuzey ışıkları insanı büyüleyen en güzel manzaradır.', 1], ['İspanya’da resmî dil İspanyolcadır.', 0], ['Mısır mutfağının tatlıları çok lezzetlidir.', 1], ['Norveç krallıkla yönetilir.', 0]] })
], KONULAR.oznel6);

KONU('unludaralma6', 'Ünlü daralması', '🗜️', [
  KART('-yor gelince a/e daralır', ['mutlu', 'Geniş ünlüler (a, e) “-yor” ekinin önünde daralıp ı, i, u, ü olur.'],
    `${KK('Kural 1', 'Sonu <b>a, e</b> ile biten fiillere <b>-yor</b> eki gelince bu ünlüler <b>ı, i, u, ü</b> ünlülerine dönüşür.')}
     ${TBL(['Fiil', '+ -yor', 'Sonuç'], [['selamla-', '-yor', 'selaml<b>ı</b>yor'], ['iste-', '-yor', 'ist<b>i</b>yor'], ['parla-', '-yor', 'parl<b>ı</b>yor'], ['söyle-', '-yor', 'söyl<b>ü</b>yor'], ['bekle-', '-yor', 'bekl<b>i</b>yor']])}
     ${KK('Kural 2', '<b>de-, ye-</b> fiillerine “y” ile başlayan bir ek gelince “e” → “i” olur: <b>diyecek, yiyelim, diye, yiyince</b>.')}
     ${DK('Ünlü daralması yazıya yansır: “başlayor” değil <b>başlıyor</b>; “deyecek” değil <b>diyecek</b>.')}`,
    { t: 'bosluk', q: 'Doğru yazımı seç.', metin: 'Rehberimiz bizi piramitlere götürmek [[istiyor|isteyor|istayor]]. Bugün humus [[yiyelim|yeyelim|yiyalim]]. Norveç için [[diyecek|deyecek|diyacak]] söz çok. Kuzey ışıkları [[parlıyordu|parlayordu|parliyordu]].', x: 'iste-yor → istiyor, ye-elim → yiyelim, de-ecek → diyecek, parla-yor → parlıyor.' })
], KONULAR.unludaralma6);

KONU('ikinokta6', 'İki noktanın işlevleri', '⁚', [
  KART('İki nokta nereye konur?', ['dusun', 'İki nokta “şimdi açıklıyorum, şimdi sıralıyorum, şimdi konuşuyor” demektir.'],
    `${TBL(['İşlev', 'Örnek'], [['Açıklama yapılacak cümlenin sonuna', 'Paella<b>:</b> İçindeki safran nedeniyle sarı renkli olan bir pilav türüdür.'], ['Örnek verilecek cümlenin sonuna', 'Norveç’in en ünlü fiyortları<b>:</b> Nordfjord ve Hardangerfjord.'], ['Karşılıklı konuşmada konuşanın adından sonra', 'Mina<b>:</b> Selam! · Sofia<b>:</b> Hola!']])}
     ${DK('İki noktadan sonra özel isim değilse küçük harfle devam edilir; ama arkasından tam bir cümle geliyorsa büyük harfle başlar: “Paella: Tavuk ve balık etinden…”')}`,
    { t: 'sinif', q: 'İki nokta hangi işlevde kullanılmış?', sut: ['Açıklama', 'Örnek', 'Konuşma'], s: [['Jellabiya: Mısır’ın geleneksel kıyafetidir.', 0], ['İspanya’nın ünlü tatlıları: turron ve churros.', 1], ['Adolf: Norveç’e hoş geldiniz!', 2], ['Fiyort: Buzul vadilerinin sularla dolmasıyla oluşan körfez.', 0], ['Mısır mutfağında şunları tattım: falafel, humus, köfte.', 1]] })
], KONULAR.ikinokta6);

KONU('yumusama6', 'Ünsüz yumuşaması', '🧸', [
  KART('p, ç, t, k → b, c, d, ğ/g', ['mutlu', 'Sert ünsüzler, arkalarından bir ünlü gelince yumuşamayı sever.'],
    `${KK('Kural', 'Sonu <b>p, ç, t, k</b> sert ünsüzleriyle biten kelimelere ünlüyle başlayan bir ek gelince bu ünsüzler <b>b, c, d, ğ/g</b> olur.')}
     ${TBL(['Kelime', 'Ek', 'Sonuç'], [['kitap', '-ı', 'kita<b>b</b>ı'], ['ağaç', '-a', 'ağa<b>c</b>a'], ['geçit', '-i', 'geçi<b>d</b>i'], ['müzik', '-i', 'müzi<b>ğ</b>i'], ['renk', '-i', 'ren<b>g</b>i']])}
     ${DK('Tek heceli kelimelerin çoğunda yumuşama olmaz: top → topu, saç → saçı, at → atı. Özel isimlerde de yumuşama yazıya yansımaz: Zonguldak’a, Bangladeş’te.')}`,
    { t: 'sinif', q: 'Kelimede ünsüz yumuşaması var mı?', sut: ['Yumuşama var', 'Yok'], s: [['müziği', 0], ['topu', 1], ['ağacı', 0], ['kitabı', 0], ['saçı', 1], ['geçidi', 0]] })
], KONULAR.yumusama6);

KONU('sorusor', 'Soru sorma stratejisi', '❔', [
  KART('Okurken kendine soru sor', ['dusun', 'İyi okur metinle konuşur: Sorar, cevap arar, kontrol eder.'],
    `${TBL(['Ne zaman?', 'Ne yaparım?', 'Örnek soru'], [['Okumadan / izlemeden önce', 'Başlık ve görsellere bakıp soru üretirim.', '“Aile Olmak” neyi anlatıyor olabilir?'], ['Okurken / izlerken', 'Aklıma gelen yeni soruları yazarım.', 'Kahraman neden böyle davrandı?'], ['Sonra', 'Hangi sorulara cevap bulduğumu değerlendiririm.', 'Sorularımın kaçına cevap buldum?']])}
     ${KK('5N1K soruları', 'Ne? Nerede? Ne zaman? Nasıl? Niçin? Kim? sorularıyla metnin önemli bilgilerini yakalarız.')}`,
    { t: 'eslestir', q: 'Mısır metnine sorulan soruyu cevabıyla eşleştir.', c: [['Nerede?', 'Gize’de, Nil Nehri kıyısında'], ['Kim için?', 'Firavunlar için'], ['Niçin üçgen?', 'Taşların yükü eşit dağılsın, yapı dayanıklı olsun diye'], ['Nasıl taşındı?', 'Kanaldan akan suyun üzerinde sallarla']] })
], KONULAR.sorusor);

KONU('gezi', 'Gezi yazısı', '🧳', [
  KART('Gezi yazısının özellikleri', ['mutlu', 'Gezi yazısı okuru o yere götüren bir pencere gibidir.'],
    `${TBL(['Özellik', 'Açıklama'], [['Konu', 'Gezilip görülen yerlerin tarihi, doğası, insanları, yemekleri, gelenekleri'], ['Anlatıcı', 'Genellikle 1. kişi (ben)'], ['Anlatım', 'Nesnel bilgiler (başkent, dil, nüfus) ve öznel izlenimler bir arada'], ['Dil', 'Akıcı, canlı, betimleyici'], ['Yabancı kelimeler', 'Okunuşuyla birlikte verilir: Tromso (Tıromso)'], ['Görseller', 'Fotoğraf, harita ve sayısal verilerle desteklenir']])}`,
    { t: 'coklu', q: 'İyi bir gezi yazısında hangileri bulunmalıdır?', o: ['Yöresel yemekler', 'Tarihî eserler', 'Doğal güzellikler', 'Yabancı kelimelerin okunuşu', 'Yazarın bütün ailesinin adları'], d: [0, 1, 2, 3], ox: ['Doğru.', 'Doğru.', 'Doğru.', 'Doğru.', 'Gereksiz ayrıntı.'] })
], KONULAR.gezi);

(function () {
  const D = DERS.t3m2;
  D.kart = ['gezi', 'oznel6', 'unludaralma6', 'ikinokta6', 'yumusama6', 'sorusor'];
  const UC = bMET('Üç Ülkeden Kartpostal (özgün gezi notları)', '<b>Mısır:</b> Başkent Kahire’den Nil kıyısındaki Gize’ye geçtik. Piramitler, firavunlara mezar olsun diye yapılmış. Resmî dil Arapça. Falafel ve humus tattım; tatlılarda hurma ve bal çok kullanılıyor.', '<b>İspanya:</b> Başkent Madrid, resmî dil İspanyolca. 8. yüzyılda kurulan Endülüs Emevi Devleti’nden kalan El Hamra Sarayı’nın duvarları ince işlemelerle kaplı. Safranlı paella ve flamenko dansı unutulmaz.', '<b>Norveç:</b> Başkent Oslo, ülke krallıkla yönetiliyor. Buzul vadilerinin sularla dolmasıyla oluşan fiyortlar ve gökyüzünü yeşile boyayan kuzey ışıkları büyüleyici. Somon balığı ülkenin simgesi gibi.');
  D.etkinlik = [
    ET('🟢 Hazırlık', dTH('tahmin', bAF('linear-gradient(135deg,#a86a00,#1565c0)', '🌍', 'Gezi yazısı', 'Mısır – İspanya – Norveç', 'Başlık ve görsellere bakarak tahmin et.'), 'Metni okumadan önce tahmin et: İspanya’da camilere rastlamak mümkün müdür?', ['Evet, çünkü bir dönem Müslümanların yönetiminde kalmıştır.', 'Hayır, Avrupa’da hiç cami yoktur.', 'Sadece yeni yapılmış birkaç cami vardır.'], 'Okuduktan sonra tahminini kontrol et: Endülüs Emevi Devleti döneminden kalma yapılar vardır.')),
    ET('🟢 Hazırlık', dDY('tahmin', 'Okuduktan sonra ifadeleri değerlendir.', [['Mısır’da piramitler firavunlara mezar olarak yapılmıştır.', true], ['İspanya’da Endülüs Emevi Devleti’nden kalma yapılar vardır.', true], ['Norveç cumhuriyetle yönetilir.', false, 'Krallıkla yönetilir.'], ['Vikingler, Norveçlilerin atalarıdır.', true]], UC)),
    ET('1. Anlayalım', dSN('anahtar', 'Kelimeleri, en iyi yansıttıkları ülkenin panosuna yerleştir.', ['Mısır', 'İspanya', 'Norveç'], [['piramit', 0], ['El Hamra Sarayı', 1], ['fiyort', 2], ['Nil', 0], ['paella', 1], ['kuzey ışıkları', 2], ['firavun', 0], ['flamenko', 1], ['somon', 2]], null, UC)),
    ET('1. Anlayalım', dMC('anahtar', 'Panolara yazdığın kelimelerin metinle ilişkisini en iyi açıklayan ifade hangisidir?', ['Metnin ana fikriyle ilgili en önemli kelimelerdir.', 'Telaffuzu zor kelimelerdir.', 'İlk paragrafta yer alan kelimelerdir.', 'Rastgele seçilmiş kelimelerdir.'], ['Doğru: bunlar anahtar kelimelerdir.', 'Hayır.', 'Hayır.', 'Hayır.'])),
    ET('2. Anlayalım', dES('sorusor', 'Mısır bölümüne üretilen 5N1K sorularını cevaplarıyla eşleştir.', [['Ne?', 'Piramitler'], ['Nerede?', 'Gize’de, Nil kıyısında'], ['Kim için?', 'Firavunlar için'], ['Niçin?', 'Mezar olsun diye']], UC)),
    ET('2. Anlayalım', dAC('sorusor', 'Norveç bölümünü seç ve ona yönelik <b>üç soru</b> üret: biri “Nerede/Ne?”, biri “Nasıl?”, biri “Niçin?” sorusu olsun. Soruların metnin önemli bilgilerini yakalasın.', [[3, 'Üç soru', ['^\\?[\\s\\S]*\\?[\\s\\S]*\\?'], 1], [2, 'Soru kelimeleri', ['nasil', 'nicin', 'neden', 'nerede', '=ne', 'hangi'], 2]], 'Norveç’in başkenti neresidir? Fiyortlar nasıl oluşmuştur? Norveç halkı neden bu kadar mutludur?')),
    ET('3. Anlayalım', dTB('gezi', 'Gezi yazısı ölçütlerini “Üç Ülkeden Kartpostal” metnine uygula. Hangi ülke bölümünde hangi ölçüt karşılanıyor?', ['Mısır', 'İspanya', 'Norveç'], [['Yöresel yemekler anlatılmış.', 0, 1, 2], ['Tarihî eserlere yer verilmiş.', 0, 1], ['Doğal güzelliklerden söz edilmiş.', 2], ['Resmî dil ya da başkent belirtilmiş.', 0, 1, 2], ['Bir dans ya da sanat geleneği anlatılmış.', 1]], UC)),
    ET('4. Anlayalım', dES('cokluortam', 'Bir belgesel içeriğindeki çoklu ortam ögesini, kullanılma amacıyla eşleştir.', [['Siyah beyaz bir çizim', 'Fotoğrafı olmayan geçmişi canlandırmak'], ['Sarı renkle yazılmış ifade', 'Önemli bilgiyi vurgulamak'], ['Ekrandaki yazı ögeleri', 'Anlatılanı pekiştirmek, sayısal bilgileri göstermek'], ['Arka plan müziği', 'Duygu ve atmosfer oluşturmak']])),
    ET('5. Anlayalım', dMC('dgy6', 'Hangi cümle Keops Piramidi’nin büyüklüğünü daha <b>net</b> anlamamızı sağlar? Neden?', ['Piramit 2 milyondan fazla taş bloktan oluşur; bazı blokların ağırlığı bir arabadan fazladır.', 'Piramit çok uzun ve çok ağırdır.', 'Piramit gerçekten büyüleyicidir.', 'Piramidi görmek herkesin hayalidir.'], ['Doğru: sayısal veri anlatımı somutlaştırır.', 'Belirsiz, sayısal veri yok.', 'Öznel yargı.', 'Öznel yargı.'])),
    ET('5. Anlayalım', dKS('dgy6', 'Açıklamayı tamamla (yüzdelik, sayısal, sözel, etkili).', 'Bazı metinlerde yazar düşüncesini desteklemek ve [[etkili]] kılmak amacıyla sayı, tarih, [[yüzdelik]] dilim gibi [[sayısal]] verilerden yararlanır.')),
    ET('1. Anlatalım', dSN('oznel6', 'Norveç cümlelerini önce ölçüte göre ayır.', ['Nesnel (nicel/nitel bilgi)', 'Öznel (izlenim, duygu)'], [['Norveç’in başkenti Oslo’dur.', 0], ['Fiyortlar Norveç’e eşsiz bir güzellik katıyor.', 1], ['Ülke krallıkla yönetilir.', 0], ['Kuzey ışıklarını görmek inanılmazdı.', 1], ['Norveççe konuşulur.', 0], ['Böyle manzaralarda halkın mutlu olmasına hiç şaşırmadım.', 1]], null, UC)),
    ET('1. Anlatalım', dAC('oznel6', 'Gemi yelkeni oyunu! “Eşsiz fiyortlar ve kuzey ışıkları Norveç’e güzellik katıyor.” cümlesini anlamını koruyarak <b>tam 5 kelimeyle</b> yeniden yaz.', [[3, 'Tam 5 kelime', ['^^\\s*\\S+\\s+\\S+\\s+\\S+\\s+\\S+\\s+\\S+\\s*$'], 1], [2, 'Anlam', ['norvec', 'fiyort', 'isik', 'guzel'], 2]], 'Fiyortlar ve ışıklar Norveç’i güzelleştiriyor.')),
    ET('2. Anlatalım', dSR('konusma', 'Hafızada tutma (yer tekniği) adımlarını sırala.', ['Çok iyi bildiğin bir yeri (odanı) zihninde canlandır.', 'O yerdeki beş eşyayı sırayla belirle.', 'Ezberleyeceğin ülkeleri bu eşyalarla tek tek eşleştir.', 'Zihninde odanı dolaşarak ülkeleri sırayla hatırla.', 'Bu sırayla bir hikâye anlat.'])),
    ET('3. Anlatalım', dES('karsilastirma6', 'Cümledeki karşılaştırma ifadesini bul.', [['“Merhaba” İspanyolcada “hola”, Norveççede ise “hallo” demektir.', 'ise'], ['İspanya’nın nüfusu Norveç’in nüfusundan daha fazladır.', 'daha'], ['Nasıl Norveç’te bunad giyiliyorsa Mısır’da da jellabiya giyiliyor.', 'nasıl … da'], ['El Hamra Sarayı, Sagrada Familia’ya göre çok daha eskidir.', '-e göre']])),
    ET('3. Anlatalım', dAC('karsilastirma6', 'Metindeki bilgilerden yararlanarak karşılaştırma ifadesi içeren <b>iki cümle</b> yaz ve neyi karşılaştırdığını belirt.', [[3, 'Karşılaştırma ifadesi', ['=daha', '=gore', '=ise', 'kadar', '=gibi', 'oysa', 'nasil'], 1], [2, 'Ülkeler', ['misir', 'ispanya', 'norvec'], 2]], 'Mısır’da hava sıcak ve kurakken Norveç’te kışlar çok daha soğuktur. İspanya’da paella gibi pilavlar sevilir, Norveç’te ise balık yemekleri öne çıkar.')),
    ET('4. Anlatalım', dKS('unludaralma6', '“-mak, -mek” eki alacak biçimde fiil kökünü yaz.', 'Selamlıyorum → [[selamla|selamlamak]]mak · İstiyorum → [[iste|istemek]]mek · Parlıyordu → [[parla|parlamak]]mak')),
    ET('4. Anlatalım', dKS('unludaralma6', 'Tanımı tamamla.', 'Geniş ünlüler “[[-a, -e|a, e|-a,-e]]” ile biten Türkçe kelimelere “[[-yor|yor]]” eki geldiğinde kelimelerin son harfleri [[dar]] ünlülere (ı, i, u, ü) dönüşür. Bu olaya ünlü daralması denir.')),
    ET('4. Anlatalım', dIS('unludaralma6', 'Ünlü daralması olan kelimelere dokun.', 'Rehber piramitleri {anlatıyor.} Bugün humus {yiyelim.} Flamenko dansçıları kırmızı siyah giyinir. Norveç için {diyecek} çok söz var. Fiyortlarda gemiler yavaşça {ilerliyor.}', 'anlat-a? Hayır: “anlatıyor” anlat- kökü ünsüzle biter; daralma yok! Doğrusu: yiyelim, diyecek, ilerliyor (ilerle-yor).')),
    ET('5. Anlatalım', ZOR(dKS('ikinokta6', '🔐 Koordinat bulmacası! Tabloda (sütun, satır) değerlerinin harflerini bul ve iki noktanın işlevlerini yaz.<br><table class="kt6" style="max-width:340px"><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr><tr><th>6</th><td>A</td><td>Ç</td><td>K</td><td>L</td><td>M</td></tr><tr><th>7</th><td>N</td><td>O</td><td>Ö</td><td>R</td><td>S</td></tr><tr><th>8</th><td>E</td><td>K</td><td>I</td><td>Ş</td><td>Z</td></tr><tr><th>9</th><td>N</td><td>U</td><td>M</td><td>A</td><td>Ğ</td></tr></table>', '(1,6)(2,6)(3,8)(3,6)(4,6)(4,9)(5,6)(4,9) → kendisiyle ilgili [[AÇIKLAMA|açıklama]] yapılacak cümlenin sonuna konur. (3,7)(4,7)(1,7)(1,8)(3,6) → kendisiyle ilgili [[ÖRNEK|örnek]] verilecek cümlenin sonuna konur.'))),
    ET('5. Anlatalım', dSN('ikinokta6', 'Cümledeki iki nokta hangi işlevde?', ['Açıklama', 'Örnek', 'Konuşma'], [['Paella: Safranlı, sarı renkli bir pilavdır.', 0], ['Norveç’in ünlü fiyortları: Nordfjord ve Hardangerfjord.', 1], ['Sofia: Hola!', 2], ['Bunad: Norveç’in geleneksel kostümü.', 0], ['Mina: Hoş geldiniz!', 2]])),
    ET('6. Anlatalım', dIS('yumusama6', 'Ünsüz yumuşamasına uğramış kelimelere dokun.', 'Hint {müziği} çok zengindir. Bangladeş’te hava sıcaklığı sıfırın altına düşmez. Piramidin taşlarını sallarla taşıyan işçilerin {emeği} büyüktü. Turistler {geçidi} yürüyerek geçti. Çocuk topu kaptı.', 'müzik → müziği, emek → emeği, geçit → geçidi. “Bangladeş’te” özel isim, “topu” tek heceli: yumuşama yok.')),
    ET('6. Anlatalım', dKS('yumusama6', 'Kelimelere ünlüyle başlayan bir ek getirerek yaz.', 'kitap + ı → [[kitabı]] · geçit + e → [[geçide]] · ağaç + ın → [[ağacın]] · renk + i → [[rengi]]')),
    ET('Birlikte Uygulayalım', dSN('sorusor', 'Soru sorma stratejisinde bu soru hangi aşamada sorulur?', ['Okumadan önce', 'Okurken', 'Okuduktan sonra'], [['Başlığa bakınca: Bu metin ne anlatıyor olabilir?', 0], ['Kahraman neden birden fikrini değiştirdi?', 1], ['Sorularımın kaçına cevap bulabildim?', 2], ['Görseldeki aile nerede yaşıyor olabilir?', 0], ['Ben onun yerinde olsam ne yapardım?', 1]]))
  ];
  /* 4. Anlatalım işaretleme düzeltmesi: “anlatıyor” hedef değil */
  D.etkinlik[17].metin = 'Rehber piramitleri anlatıyor. Bugün humus {yiyelim.} Flamenko dansçıları kırmızı siyah giyinir. Norveç için {diyecek} çok söz var. Fiyortlarda gemiler yavaşça {ilerliyor.}';
  D.etkinlik[17].x = 'yiyelim (ye-), diyecek (de-), ilerliyor (ilerle-yor). “anlatıyor” da “anlat-” kökü ünsüzle bittiği için daralma değildir.';
  D.gorev = [{ ad: 'Görev: Hangi Ülkeye Gidelim?', bag: bTB('Üç ülke', ['Ülke', 'Başkent', 'Resmî dil', 'Nüfus (yaklaşık, milyon)'], [['Mısır', 'Kahire', 'Arapça', '110'], ['İspanya', 'Madrid', 'İspanyolca', '50'], ['Norveç', 'Oslo', 'Norveççe', '5']]), adimlar: [
    dGK('gorsel', 'Tablodaki nüfus bilgilerini sütun grafiğine dönüştür.', [['Mısır', 110], ['İspanya', 50], ['Norveç', 5]], 120, { adim: 5, birim: 'milyon', eksen: 'Nüfus (milyon)', basliklar: ['Üç ülkenin yaklaşık nüfusu', 'Üç ülkenin yüzölçümü', 'Üç ülkedeki turist sayısı'] }),
    dMC('karsilastirma6', 'Grafiğe göre hangi karşılaştırma <b>doğrudur</b>?', ['Mısır’ın nüfusu, İspanya’nın nüfusunun iki katından fazladır.', 'Norveç’in nüfusu İspanya’dan fazladır.', 'İspanya en kalabalık ülkedir.', 'Üç ülkenin nüfusu eşittir.'], ['Doğru: 110 > 2 × 50 = 100.', 'Tersi.', 'Mısır en kalabalık.', 'Hayır.']),
    dSN('oznel6', 'Tablodaki ve metindeki bilgiler nicel mi, nitel mi?', ['Nicel (sayısal)', 'Nitel (özellik)'], [['Norveç’in nüfusu yaklaşık 5 milyondur.', 0], ['İspanya’nın resmî dili İspanyolcadır.', 1], ['Mısır’ın nüfusu yaklaşık 110 milyondur.', 0], ['Norveç krallıkla yönetilir.', 1]]),
    dAC('gezi', 'Üç ülkeden birini seç ve oraya gitmek isteyen bir arkadaşına <b>bir nesnel bilgi</b> ve <b>bir öznel izlenim</b> içeren iki cümlelik bir öneri yaz.', [[2, 'Nesnel bilgi', ['baskent', 'kahire', 'madrid', 'oslo', 'resmi dil', 'nufus', 'milyon', 'kral', 'nil'], 1], [3, 'Öznel izlenim', ['guzel', 'muhtesem', 'harika', 'buyuleyici', 'bence', 'lezzetli', 'eşsiz', 'essiz', 'unutulmaz'], 1]], 'Norveç’in başkenti Oslo’dur ve ülke krallıkla yönetilir. Bence fiyortları ve kuzey ışıklarıyla dünyanın en büyüleyici yerlerinden biridir.')
  ] }];
  D.uret = [ZOR(dRS('anafikir', '🎨 Gezi yazısının ana fikrini (farklı ülkelerin kendine özgü kültürel ve doğal zenginlikleri vardır) anlatan bir kartpostal resmi oluştur.', [['🔺', 'piramit', true], ['🕌', 'El Hamra', true], ['🏔️', 'fiyort', true], ['🐟', 'somon', null], ['💃', 'flamenko', null], ['🌌', 'kuzey ışıkları', null], ['🏢', 'gökdelen', false], ['🚗', 'trafik', false], ['📱', 'telefon', false]], { zemin: ['gok', 'deniz', 'gece'], c: [[3, 'Ana fikir', ['kultur', 'farkli', 'zengin', 'ulke', 'dunya'], 1]], m: 'Her ülke ayrı bir zenginlik', en: 6 }))];
  D.yazmalar = [{ baslik: '🧳 Bir gezi yazısı yaz', tur: 'bilgi', gorev: 'Gittiğin ya da gitmek istediğin bir yeri tanıtan bir gezi yazısı yaz. Yerin genel bilgilerini (nesnel), yemeklerini, tarihî ya da doğal güzelliklerini ve kendi izlenimlerini (öznel) anlat. En az bir <b>sayısal veri</b> ve bir <b>iki nokta</b> kullan.',
    adimlar: ['Yeri ve genel bilgilerini yaz (başkent/şehir, dil, nüfus).', 'Tarihî ya da doğal güzellikleri anlat.', 'Yöresel yemekleri tanıt (iki noktayla sıralayabilirsin).', 'Kendi izlenimlerini ekle.', 'Okuru oraya gitmeye davet ederek bitir.'],
    plan: { soru: 'Gezi yazında neler olacak?', fikir: ['Genel bilgiler', 'Tarihî eserler', 'Doğal güzellikler', 'Yöresel yemekler', 'İnsanların gelenekleri', 'Kendi izlenimlerim'], en: 3 },
    taslak: { min: 80, cumle: 6, kontrol: [['Sayısal bir veri (rakam) kullandın', '\\d', 1], ['İki nokta kullandın', ':', 1]] },
    ozk: ['Nesnel bilgilerle öznel izlenimlerimi birlikte kullandım.', 'Bir sayısal veri kullandım.', 'İki noktayı doğru kullandım.', 'Ünlü daralması ve ünsüz yumuşaması olan kelimeleri doğru yazdım.'],
    model: 'Geçen yaz ailemle Kapadokya’ya gittik. Nevşehir’de bulunan bu bölge, milyonlarca yıl önce yanardağ küllerinin rüzgâr ve yağmurla aşınmasıyla oluşan peri bacalarıyla ünlüdür. Sabah saat beşte balona bindik ve yüzlerce balonun gökyüzünü renklendirdiğini gördük. Bölgenin yöresel yemeklerini de tattık: testi kebabı, mantı ve aside. Tarihî eserler de çok; örneğin yer altı şehirleri bin yıllardır ayakta. Yer altı şehirlerinin dar geçitlerinde yürümek hem heyecanlı hem biraz korkutucuydu. Kısacası Kapadokya, bence masalların gerçeğe dönüştüğü bir yer. Siz de mutlaka görmelisiniz!' }];
})();
/* =====================================================================
   6. SINIF – KİTAPLA UYUMLU · TEMA 3 · METİN 3: Çocuklar Neredeyse Okulları Orada (Dinleme/İzleme)
   Kitap: Soru sorma stratejisi (uygulama), Hazırlık (gerçek olabilecek okullar), 1. Anlayalım (kelime tahmini: muson, antropolog, göçebe…),
   2. Anlayalım (derslerin sebepleri, yeni ders tasarlama, okullara isim), 3. Anlayalım (not alma, ✓/X kodlama, özet),
   4. Anlayalım (Arun, Rita, Saif: benzerlik-farklılık), 5-6. Anlayalım (giriş-gelişme-sonuç sıralama, tanık gösterme),
   1. Anlatalım (ülkelere özgü gelenekler), 2. Anlatalım (Olmayan Ülke konuşması), 3. Anlatalım (ikna edici tartışma, çürütme),
   4. Anlatalım (zıtlık ifadeleri), 5. Anlatalım (ünsüz türemesi), 6. Anlatalım (mektupta de, mi, ki yazımı), 7. Anlatalım (oyun tanıtım yazısı – DGY),
   8. Anlatalım (dünya çocukları etkinliği yazısı)
   ===================================================================== */
Object.assign(KONULAR, {
  zitlik6: { a: 'Zıtlık (karşıtlık) ifadeleri', g: 'Anlam ilgileri', kz: 'Zıt yöndeki düşünceleri bağlayan ifadeleri anlar ve kullanır.', on: 'ama, fakat, lakin, ancak, yalnız, oysa, hâlbuki, -e rağmen, buna karşın, tam tersine ifadelerinden önce ve sonra düşüncenin yönü değişir.' },
  unsuzture6: { a: 'Ünsüz türemesi', g: 'Ses bilgisi', kz: 'Bazı kelimelerde sondaki ünsüzün ek ya da kelime alınca ikizleştiğini bilir.', on: 'his → hissetmek, af → affetmek, hak → hakkı, zan → zannetmek, tıp → tıbbi, ret → reddetmek.' },
  tanik: { a: 'Tanık gösterme', g: 'Metin yapısı', kz: 'Yazarın düşüncesini desteklemek için tanınmış kişilerin sözlerine başvurduğunu fark eder.', on: 'Tırnak içinde, adı verilen tanınmış birinin sözü varsa tanık gösterme vardır; metne inandırıcılık ve güvenilirlik katar.' }
});

KONU('zitlik6', 'Zıtlık ifadeleri', '↔️', [
  KART('Düşüncenin yönü değişiyor!', ['dusun', 'Zıtlık ifadesinden önce bir yöne giden düşünce, sonra öbür yöne döner.'],
    `${KK('Kural', 'Birbirine zıt ya da beklenmedik iki düşünceyi bağlayan ifadelere zıtlık ifadeleri denir.')}
     ${TBL(['İfade', 'Örnek'], [['ama, fakat, lakin, ancak, yalnız', 'Yiyecekler lezzetli <b>ama</b> pahalı. 😊 → 😟'], ['oysa, hâlbuki', 'Süre doldu sanıyordu; <b>hâlbuki</b> hâlâ zamanı vardı.'], ['-e rağmen, -masına rağmen', 'Korkmasına <b>rağmen</b> uçağa bindi.'], ['buna karşın, buna rağmen', 'Kitap uzundu, <b>buna karşın</b> bir günde bitirdim.'], ['tam tersine', 'Böyle kitapları sevmezdim, <b>tam tersine</b> tek mekânda geçenleri severdim.'], ['her ne kadar … -se de', '<b>Her ne kadar</b> yorulsa <b>da</b> yürümeye devam etti.']])}
     ${DK('“Hem … hem de” zıtlık değil <b>ekleme</b> bildirir: Hem yeni yerler görmek istiyor hem de uçaktan korkuyor (iki duygu aynı anda).')}`,
    { t: 'sinif', q: 'Cümlede zıtlık mı, ekleme mi var?', sut: ['Zıtlık', 'Ekleme'], s: [['Yemekler lezzetli ama pahalı.', 0], ['Hem ders çalıştı hem de oyun oynadı.', 1], ['Çok yorulmasına rağmen durmadı.', 0], ['Okulu sever, üstelik derslerinde başarılıdır.', 1], ['Kolay sanıyordum, hâlbuki çok zormuş.', 0]] })
], KONULAR.zitlik6);

KONU('unsuzture6', 'Ünsüz türemesi', '👯', [
  KART('Ünsüz ikizleniyor', ['mutlu', 'Bazı kelimeler ek alınca sondaki ünsüzü “ikizler”.'],
    `${KK('Kural', 'Türkçeye çoğunlukla Arapçadan geçmiş bazı tek heceli kelimelerin sonundaki ünsüz, bu kelimeler <b>ünlüyle başlayan bir ek</b> aldığında ya da <b>“etmek, olmak”</b> gibi bir fiille birleştiğinde tekrarlanır.')}
     ${TBL(['Kelime', 'Sonuç'], [['his + etmek', 'hi<b>ss</b>etmek'], ['af + etmek', 'a<b>ff</b>etmek'], ['hak + ı', 'ha<b>kk</b>ı'], ['zan + etmek', 'za<b>nn</b>etmek'], ['ret + etmek', 're<b>dd</b>etmek'], ['tıp + i', 'tı<b>bb</b>i']])}
     ${DK('Bu kelimeler birleşince <b>bitişik</b> yazılır: hissetmek, affetmek (✗ his etmek, af etmek).')}`,
    { t: 'bosluk', q: 'Doğru yazımı seç.', metin: 'Bu yolculukta kendimi çok mutlu [[hissettim|his ettim|hisettim]]. Lütfen beni [[affet|af et|afet]]. Herkesin eğitim [[hakkı|hakı|hak’ı]] vardır.', x: 'hissettim, affet, hakkı.' })
], KONULAR.unsuzture6);

KONU('tanik', 'Tanık gösterme', '🗣️', [
  KART('Ünlü bir sözle güçlendirmek', ['dusun', 'Yazar “Bunu ben söylemiyorum, o da söylüyor!” der.'],
    `${KK('Tanım', 'Yazarın, savunduğu düşüncenin doğruluğuna okuru inandırmak için alanında tanınan, görüşlerine itibar edilen kişilerin sözlerinden alıntı yapmasına <b>tanık gösterme</b> denir.')}
     ${OR('Atatürk “Dünyada her şey için, medeniyet için, hayat için, başarı için en gerçek yol gösterici ilimdir, fendir.” der. <small>(Eğitimin önemini anlatan bir metinde)</small>')}
     ${KK('Katkısı', 'Metne <b>inandırıcılık ve güvenilirlik</b> katar.')}
     ${DK('Alıntı <b>tırnak</b> içinde verilir ve sözün kime ait olduğu belirtilir. Yazarın kendi sözü tanık gösterme değildir.')}`,
    { t: 'mc', q: 'Aşağıdakilerden hangisinde tanık gösterme vardır?', o: ['Atatürk “Öğretmenler, yeni nesil sizin eseriniz olacaktır.” der.', 'Okullar her çocuk için önemlidir.', 'Bangladeş’te tekne okullar vardır.', 'Örneğin Sibirya’da göçebe okullar bulunur.'], ox: ['Doğru: tanınmış birinin sözü alıntılanmış.', 'Yazarın görüşü.', 'Bilgi.', 'Örnekleme.'] })
], KONULAR.tanik);

(function () {
  const D = DERS.t3m3;
  D.kart = ['sorusor', 'tanik', 'zitlik6', 'unsuzture6', 'mi6'];
  const OKUL = bCUM('Dünyanın Farklı Okulları (özet)', ['Bangladeş’te muson yağmurları başlayınca bazı köyler sular altında kalır; bu yüzden çocuklar okula tekne okullarla gider.', 'Hindistan’da bazı yoksul mahallelere, içinde kütüphane ve sıraları olan otobüs okullar gelir.', 'Sibirya’da Ren geyiği yetiştiren göçebe aileler sürekli yer değiştirdiği için okul da onlarla birlikte göç eder.', 'Bu okullarda çocuklar matematik ve dil gibi derslerin yanında yaşadıkları yerin ihtiyaçlarına göre özel bilgiler de öğrenir.', 'Kısacası okul, öğrenmenin olduğu her yerdir.']);
  const COCUK = bMET('Okullarını anlatan çocuklar', '<b>Arun (Sibirya, 12):</b> Evenk topluluğundanım. Sürümüzle ilgilenip aileme yardım ederim. Göçebe okulumuz bizimle her yere gelir.', '<b>Rita (Hindistan, 13’e girecek):</b> Otobüs okulumuz sayesinde bir sürü kitaba ulaşabiliyorum. En sevdiğim kitap “Çocuk Kalbi”.', '<b>Saif (Bangladeş, 12):</b> Muson yağmurları başlayınca tekne okulumuz çalışmaya başlar. Teknedeki bilgisayarda oyun oynamayı çok severim.');
  const MEKTUP = bMET('Aksel’in mektubu (hatalı yazımlarla)', 'Sevgili arkadaşım,', 'Ülken de yaşananları haberlerden takip ediyorum. Acaba bir gün çocukların neşe içinde yaşadığı bir dünyaya kavuşabilecek miyiz? Neresi olduğunun hiçbir önemi yokki… Babamın Türkiye’de ki görevi sebebiyle iki yıl daha burada kalacağız. Asıl haberide unutmayayım: Bir kardeşim oldu! Karnı doydumu, uyudumu diye herkes telaşlı. “Gözleri ağabeyinin ki gibi.” dediklerinde çok mutlu oluyorum.', 'Hoşça kal, Aksel');
  D.etkinlik = [
    ET('🟢 Hazırlık', dCK('cikarim', 'Aşağıdaki okullardan hangileri <b>gerçekte var olabilir</b>? İşaretle.', ['Yüzen (tekne) okul', 'Otobüs okul', 'Çadır okul', 'Mağara okul', 'Uçan balon okul', 'Zıplayan okul'], [0, 1, 2, 3], ['Bangladeş’te var.', 'Hindistan’da var.', 'Göçebe topluluklarda var.', 'Bazı ülkelerde mağarada açılmış okullar var.', 'Hayal ürünü.', 'Hayal ürünü.'])),
    ET('Soru sorma', dSN('sorusor', 'İzleme sürecinde sorulan soruları aşamalarına yerleştir.', ['İzlemeden önce', 'İzlerken', 'İzledikten sonra'], [['Başlığa göre çocuklar okula nerede gidiyor olabilir?', 0], ['Bu tekne okul sel olunca nereye gidiyor?', 1], ['Sorularımın kaçına cevap buldum?', 2], ['Göçebe okulda dersleri kim veriyor?', 1], ['Görseldeki otobüs neden okul gibi süslenmiş?', 0]])),
    ET('1. Anlayalım', ZOR(dES('baglamanlam', 'İçerikte geçen kelimeleri bağlamdan tahmin et ve anlamlarıyla eşleştir.', [['muson', 'Mevsime göre yön değiştiren, bol yağmur getiren rüzgâr'], ['göçebe', 'Belli bir yerleşim yeri olmayan, sürekli yer değiştiren'], ['antropolog', 'İnsanı ve kültürlerini inceleyen bilim insanı'], ['ön ayak olmak', 'Bir işin yapılmasına öncülük etmek'], ['sulak', 'Suyu bol olan'], ['Ren geyiği', 'Soğuk kuzey bölgelerinde yaşayan, boynuzlu geyik türü']], OKUL))),
    ET('2. Anlayalım', dKN('sebepsonuc', OKUL, 'Sibirya’daki çocukların derslerin yanında Ren geyiği yetiştiriciliğini öğrenmesinin <b>sebebini</b> anlamamızı sağlayan cümle hangisidir? Sebebi seç, sonra cümleye dokun.', ['Eğitimin yaşanılan yerin ihtiyaçlarına göre düzenlenmesi', 'Çocukların hayvanları sevmesi', 'Okulun tekne olması', 'Kütüphane bulunması'], 3, 'Okullar, yaşanılan yerin ihtiyaçlarına göre özel bilgiler de öğretir.')),
    ET('2. Anlayalım', dES('anahtar', 'Okullara, öne çıkan özelliklerine uygun birer isim ver: isimleri okullarla eşleştir.', [['Tekne okul', 'Dalgaların Okulu'], ['Otobüs okul', 'Tekerlekli Kütüphane'], ['Göçebe okul', 'Peşimizdeki Okul']], OKUL)),
    ET('2. Anlayalım', dAC('cikarim', 'Ders programına yeni bir ders ekleme şansın olsaydı hangi dersi eklerdin? Dersin adını, ne öğreteceğini ve sınavının nasıl olacağını <b>gerekçesiyle</b> yaz.', [[2, 'Dersin adı ve içeriği', ['ders', 'ogren', 'ogret'], 2], [2, 'Gerekçe', ['cunku', 'icin', 'nedeni', 'boylece'], 1], [1, 'Sınav', ['sinav', 'proje', 'uygulama', 'olcme', 'sunum'], 1]], '“Doğada Yaşam” dersi eklerdim. Bu derste yön bulmayı, ilk yardımı ve kamp kurmayı öğrenirdik çünkü bu bilgiler hayatımızı kurtarabilir. Sınavımız ise okul bahçesinde bir uygulama olurdu.')),
    ET('3. Anlayalım', dSN('ozetle6', 'Alınan notları kodla: İçeriğin konusunu yansıtıyorsa ✓, gereksiz ayrıntıysa X.', ['✓ Özete girer', 'X Ayrıntı'], [['Bangladeş’te tekne okullar var.', 0], ['Teknenin rengi maviydi.', 1], ['Göçebe okul ailelerle birlikte göç ediyor.', 0], ['Otobüs okulda kütüphane var.', 0], ['Rita’nın sevdiği kitap “Çocuk Kalbi”.', 1], ['Okul, öğrenmenin olduğu her yerdir.', 0]], null, OKUL)),
    ET('3. Anlayalım', dAC('ozetle6', '✓ ile kodladığın notları kullanarak içeriği <b>üç cümleyle</b> kendi sözlerinle özetle.', [[2, 'Okul türleri', ['tekne', 'otobus', 'gocebe'], 2], [2, 'Sebep', ['muson', 'sel', 'su', 'goc', 'yoksul', 'yer degistir'], 1], [1, 'Ana fikir', ['her yer', 'ogrenme', 'egitim', 'okul'], 2]], 'Dünyanın farklı yerlerinde çocuklar zor şartlarda da eğitim alır. Bangladeş’te seller yüzünden tekne okullar, Hindistan’da otobüs okullar, Sibirya’da ise göçebe ailelerle birlikte göç eden okullar vardır. Kısacası öğrenmenin olduğu her yer bir okuldur.')),
    ET('4. Anlayalım', ZOR(dTB('karsilastirma6', 'Arun, Rita ve Saif’i karşılaştır. Özellik kime aittir?', ['Arun', 'Rita', 'Saif'], [['12 yaşındadır.', 0, 2], ['Okulu sürekli yer değiştirir.', 0, 2], ['Okulunda kitaplara kolayca ulaşır.', 1], ['Ailesine sürüyle ilgilenerek yardım eder.', 0], ['Okulu bir taşıtın içindedir.', 1, 2]], COCUK))),
    ET('4. Anlayalım', dAC('karsilastirma6', 'Saif’in tekne okulunda geçen bir gününü hayal et. Sabahtan akşama neler yaşayabileceğini <b>zaman sırasıyla</b> üç dört cümleyle anlat.', [[3, 'Zaman sırası', ['sabah', 'ogle', 'aksam', 'once', 'sonra', 'ardindan', 'en son'], 2], [2, 'Tekne okul ayrıntısı', ['tekne', 'su', 'yagmur', 'bilgisayar', 'muson', 'dalga'], 1]], 'Sabah Saif, evinin önüne gelen tekneye atlar. Önce arkadaşlarıyla matematik dersi yapar, sonra teknedeki bilgisayarda bir oyun oynar. Öğle arasında yağmurun damlalarını izler. Akşam tekne onu yeniden evine bırakır.')),
    ET('5. Anlayalım', ZOR(dSR('aciklayici', '“Okul: Her Zaman, Her Yerde” metninin karışık verilen paragraflarını giriş – gelişme – sonuç sırasına diz.', ['Eğitim, çocukların toplum hayatında yerlerini almaları için gereken bilgi ve becerileri kazandırır.', 'Bangladeş, Hindistan ve Sibirya’da eğitimin kesintiye uğramaması için alınan önlemler bunun kanıtıdır.', 'Atatürk de eğitimin önemini “Hayatta en gerçek yol gösterici ilimdir, fendir.” sözüyle vurgular.', 'Sonuç olarak öğrenmenin olduğu her yer okuldur ve eğitim her şartta sürdürülmelidir.']))),
    ET('6. Anlayalım', dMC('tanik', 'Bu metinde yazara ait olmayan, tanık gösterilen söz hangi bölümdedir ve metne ne katar?', ['Gelişme bölümündedir; metne inandırıcılık ve güvenilirlik katar.', 'Giriş bölümündedir; metni uzatır.', 'Sonuç bölümündedir; metne mizah katar.', 'Metinde tanık gösterme yoktur.'], ['Doğru.', 'Yanlış bölüm ve işlev.', 'Yanlış.', 'Atatürk’ün sözü var.'])),
    ET('6. Anlayalım', dKS('tanik', 'Tanımı tamamla.', 'Yazar, savunduğu düşüncenin doğruluğuna okuru [[inandırabilmek|inandırmak|ikna etmek]] için alanında tanınan kişilerin sözlerinden alıntı yapabilir. Buna [[tanık gösterme]] denir.')),
    ET('1. Anlatalım', dES('cikarim', 'Bilette yazan geleneği, Türkiye’deki karşılığıyla eşleştir.', [['İspanya: Öğleden sonra herkes “siesta” denen bir uykuya yatar.', 'Bizde bazı yörelerde sıcak öğle saatlerinde gölgede dinlenmek'], ['Bulgaristan: “Evet” için başı sağa sola, “hayır” için aşağı yukarı sallamak', 'Bizde “evet” için başı aşağı yukarı sallarız.'], ['Filipinler: Büyüklerin elini alnına koyarak selamlaşmak', 'Bizde büyüklerin elini öpüp alnımıza koyarız.'], ['Tayland: Haftanın günlerine özel renkte giysi giymek', 'Bizde bayramlarda yeni giysi (bayramlık) giymek']])),
    ET('2. Anlatalım', dAC('tur', '“Olmayan Ülke”ye gittiğini hayal et. İnsanlar nasıl iletişim kuruyor, çocuklar nerede ve nasıl eğitim alıyor, seni ne şaşırttı? Bir konuşma metni olarak üç dört cümle yaz.', [[2, 'İletişim / dil', ['konus', 'dil', 'isaret', 'iletisim', 'sarki', 'renk'], 1], [2, 'Eğitim', ['okul', 'egitim', 'ders', 'ogren'], 1], [1, 'Şaşırtıcı şey', ['sasir', 'ilginc', 'inanamadim', 'hayret'], 1]], 'Olmayan Ülke’de insanlar konuşmak yerine şarkı söyleyerek anlaşıyor. Çocuklar ağaçların üstündeki okullarda ders görüyor ve her ders bir oyunla başlıyor. Beni en çok şaşırtan, okula giden yolun bir kaydırak olmasıydı!')),
    ET('3. Anlatalım', dSN('tartisma', 'Tekne okulu savunan grubun konuşmasındaki cümleleri sınıflandır.', ['Olumlu yanı savunan görüş', 'Karşı görüşü çürüten cümle'], [['Tekne okul sel olsa bile eğitimin durmamasını sağlar.', 0], ['Bazıları teknede ders olmaz diyor; oysa tekne okulların kütüphanesi ve bilgisayarı bile var.', 1], ['Her sabah tekne çocuğu evinin önünden alır.', 0], ['“Teknede dikkat dağılır.” iddiası doğru değil, çünkü dersler sakin bir köşede yapılıyor.', 1]])),
    ET('4. Anlatalım', dIS('zitlik6', 'Metindeki <b>zıtlık</b> ifadelerine dokun.', 'Kitabın kahramanı 80 günde dünyayı dolaşmayı hedefliyor {ancak} hava yolu kullanmadan. Şimdi kolay görünse de aslında imkânsıza yakın bir iş. Kahraman sürenin dolduğunu sanıyor {hâlbuki} hâlâ zamanı var. Böyle kitapları sevmezdim, tam tersine tek mekânda geçenleri severdim. {Lakin} bu kitap fikrimi değiştirdi.', '“-se de”, “tam tersine” de zıtlık bildirir.')),
    ET('4. Anlatalım', dAC('zitlik6', 'Okul konulu, en az <b>iki farklı zıtlık ifadesi</b> kullandığın kısa bir paragraf yaz.', [[3, 'İki zıtlık ifadesi', ['=ama', 'fakat', 'lakin', 'ancak', 'oysa', 'halbuki', 'ragmen', 'buna karsin', 'tam tersine', 'yine de'], 2], [2, 'Okul konusu', ['okul', 'ders', 'ogrenci', 'ogretmen', 'sinif'], 1]], 'Okulumuz küçük ama çok sıcak bir yer. Sınıfımız kalabalık olmasına rağmen herkes birbirine yardım eder. Bazıları büyük okulların daha iyi olduğunu düşünür; oysa önemli olan binanın büyüklüğü değil, oradaki dostluktur.')),
    ET('5. Anlatalım', dKS('unsuzture6', 'Kelimelerin sonuna “etmek” getirerek yaz.', 'his + etmek → [[hissetmek]] · af + etmek → [[affetmek]] · ret + etmek → [[reddetmek]]')),
    ET('5. Anlatalım', ZOR(dSR('unsuzture6', 'Kuralı oluşturan parçaları anlamlı biçimde sırala.', ['Türkçedeki bazı kelimeler', 'başka bir kelimeyle birleştiklerinde', 'ya da ünlüyle başlayan bir ek aldıklarında', 'kelimenin sonundaki ünsüz tekrarlanır.', 'Bu ses olayına ünsüz türemesi denir.']))),
    ET('6. Anlatalım', ZOR(dIS('mi6', 'Aksel’in mektubunda “de, mi, ki” yazımı <b>yanlış</b> olan kelimelere dokun.', '{Ülken} {de} yaşananları haberlerden takip ediyorum. Acaba kavuşabilecek miyiz? Neresi olduğunun hiçbir önemi {yokki…} Babamın {Türkiye’de} {ki} görevi sebebiyle burada kalacağız. Asıl {haberide} unutmayayım. Karnı {doydumu,} uyudu mu diye herkes telaşlı.', 'Doğruları: Ülkende (bulunma eki), yok ki (bağlaç), Türkiye’deki (sıfat yapan ek), haberi de (bağlaç), doydu mu (soru eki).'))),
    ET('6. Anlatalım', dKS('mi6', 'Mektuptaki hatalı ifadeleri doğru yazarak tamamla.', 'Neresi olduğunun hiçbir önemi [[yok ki]]… Babamın [[Türkiye’deki|Türkiyedeki|Türkiye\'deki]] görevi… Asıl [[haberi de]] unutmayayım. Karnı [[doydu mu]], uyudu mu?', MEKTUP)),
    ET('7. Anlatalım', dES('dgy6', 'Oyun tanıtım yazısındaki cümleyi, kullandığı düşünceyi geliştirme yoluyla eşleştir.', [['Seksek, yere çizilen karelerde tek ayakla zıplanarak oynanan bir oyundur.', 'Tanımlama'], ['Oyun dünyada pek çok ülkede oynanır; örneğin Fransa’da adı “marelle”dir.', 'Örnekleme'], ['Atılan taş, bir kurbağa gibi karelerin içine sıçrar.', 'Benzetme'], ['Seksek çiziminde genellikle 8 ya da 10 kare bulunur.', 'Sayısal veri']]))
  ];
  D.gorev = [{ ad: 'Görev: Dünya Okulları Anketi', bag: bMET('Sınıf anketi', 'Sınıfımızdaki 30 öğrenciye “Hangi okulda bir gün geçirmek isterdin?” diye sorduk. Sonuçlar: <b>tekne okul 12, otobüs okul 6, göçebe okul 9, mağara okul 3</b>.'), adimlar: [
    dGK('gorsel', 'Anket sonuçlarına göre sütun grafiğini oluştur.', [['tekne', 12], ['otobüs', 6], ['göçebe', 9], ['mağara', 3]], 12, { adim: 3, birim: 'öğrenci', eksen: 'Öğrenci sayısı', basliklar: ['Öğrencilerin bir gün geçirmek istediği okullar', 'Okulların öğrenci sayıları', 'Okulların kuruluş yılları'] }),
    dMC('gorsel', 'Grafiğe göre aşağıdakilerden hangisi <b>söylenebilir</b>?', ['Sınıfın yarısından azı tekne okulu seçmiştir.', 'Otobüs okulu seçenler en azdır.', 'Göçebe okulu seçenler tekne okulu seçenlerden fazladır.', 'Mağara okulu kimse seçmemiştir.'], ['Doğru: 12 < 15.', 'En az mağara okul.', '9 < 12.', '3 kişi seçmiştir.']),
    dKS('gorsel', 'Hesapla ve yaz.', 'Tekne okulu seçenler, mağara okulu seçenlerin [[4|dört]] katıdır. Otobüs ve göçebe okulu seçenlerin toplamı [[15|on beş]] öğrencidir.'),
    dAC('zitlik6', 'Grafikteki en çok seçilen okul için bir <b>olumlu</b> ve bir <b>olumsuz</b> özelliği, bir zıtlık ifadesiyle bağlayarak tek cümlede yaz.', [[3, 'Zıtlık ifadesi', ['=ama', 'fakat', 'lakin', 'ancak', 'oysa', 'halbuki', 'ragmen'], 1], [2, 'Tekne okul', ['tekne'], 1]], 'Tekne okulda her sabah dalgaları izleyerek derse başlamak çok eğlenceli olurdu ama fırtınalı havalarda biraz korkutucu olabilir.')
  ] }];
  D.uret = [ZOR(dRS('anafikir', '🎨 İçeriğin ana fikrini (öğrenmenin olduğu her yer okuldur; eğitim her şartta sürmelidir) anlatan bir resim oluştur.', [['⛵', 'tekne okul', true], ['🚌', 'otobüs okul', true], ['⛺', 'göçebe çadır okul', true], ['📚', 'kitaplar', true], ['🦌', 'Ren geyiği', null], ['🌧️', 'muson yağmuru', null], ['🎡', 'lunapark', false], ['🍭', 'şeker', false], ['🎮', 'oyun konsolu', false]], { zemin: ['deniz', 'koy', 'gok'], c: [[3, 'Ana fikir', ['okul', 'egitim', 'ogren', 'her yer', 'her sart'], 2]], m: 'Öğrenmenin olduğu her yer okuldur', en: 6 }))];
  D.yazmalar = [
    { baslik: '🎲 Bir oyunu tanıtıyorum', tur: 'bilgi', gorev: 'Farklı bir kültüre ait bir oyunu (seksek, saklambaç, satranç, origami…) tanıtan bir yazı yaz. Yazında <b>en az üç düşünceyi geliştirme yolu</b> kullan: tanımlama, örnekleme, benzetme, sayısal veri ya da tanık gösterme.',
      adimlar: ['Oyunu tanımla (“Bu oyun … bir oyundur.”).', 'Hangi ülkelerde, kaç kişiyle oynandığını yaz.', 'Bir örnek ve bir benzetme kullan.', 'Bir sayısal veri ekle.', 'İstersen tanınmış birinin sözünü alıntıla.'],
      plan: { soru: 'Hangi düşünceyi geliştirme yollarını kullanacaksın?', fikir: ['Tanımlama', 'Örnekleme', 'Benzetme', 'Sayısal veri', 'Tanık gösterme', 'Karşılaştırma'], en: 3 },
      taslak: { min: 70, cumle: 5, kelimeler: ['oyundur', 'örneğin', 'gibi', 'kişi', 'yıl'], kelAd: 'DGY ipuçları', kelEn: 3 },
      ozk: ['Oyunu tanımladım.', 'En az üç düşünceyi geliştirme yolu kullandım.', 'Paragraflarım birbirine bağlı.', '“mi, de, ki” yazımına dikkat ettim.'],
      model: 'Satranç, iki kişinin 64 kareli bir tahta üzerinde kendi taşlarıyla rakibin şahını yakalamaya çalıştığı bir zekâ oyunudur. Bu oyun yaklaşık bin beş yüz yıl önce Hindistan’da ortaya çıkmış, sonra İran üzerinden bütün dünyaya yayılmıştır. Örneğin bugün Rusya, Hindistan ve Türkiye’de satranç kulüpleri çok yaygındır. Satranç tahtası, iki ordunun karşı karşıya geldiği küçük bir savaş meydanı gibidir. Kısacası satranç, sabır ve dikkat isteyen, her yaştan insanı birleştiren bir oyundur.' },
    { baslik: '🌍 Dünya çocukları buluşuyor', tur: 'tartisma', gorev: 'Farklı milletlerden çocukları bir araya getirecek bir etkinlik hayal et (doğa kampı, sanat atölyesi, dünya gezisi…). Etkinliğin nerede, ne kadar süreceğini ve neden önemli olduğunu <b>kendi bakış açınla</b> anlat. Uygun bir giriş ve bitiş cümlesi kullan.',
      plan: { okurSoru: 'Yazını kimlerle paylaşacaksın?', okur: [['Sınıf arkadaşlarım', 'Sınıfta okuyacağım'], ['Okul panosu', 'Öğretmenimin rehberliğinde asacağım'], ['Dijital okurlar', 'Dijital ortamda paylaşacağım']], soru: 'Etkinliğin hangi özellikleri olacak?', fikir: ['Etkinliğin adı', 'Nerede yapılacağı', 'Ne kadar süreceği', 'Hangi ülkelerden çocukların katılacağı', 'Neler yapılacağı', 'Neden önemli olduğu'], en: 4 },
      taslak: { min: 80, cumle: 6, kelimeler: ['çünkü', 'ayrıca', 'ama', 'sonuç olarak', 'kısacası'], kelAd: 'Bağlantı ifadeleri', kelEn: 2 },
      ozk: ['Uygun bir giriş cümlesiyle başladım.', 'Paragraflarım arasında bağlantı kurdum.', 'Görüşümü gerekçelendirdim.', 'Uygun bir bitiş cümlesi yazdım.'],
      model: 'Bence dünyanın bütün çocuklarını bir araya getiren bir “Bu Dünya Hepimizin” doğa kampı düzenlenmeli. Kamp, yazın iki hafta boyunca Karadeniz yaylalarında yapılabilir. Çünkü yeşil doğa, farklı dilleri konuşan çocukları bile kolayca birleştirir. Ayrıca her gün bir ülkenin oyunu oynanır, bir ülkenin yemeği pişirilir. Bazıları dil farkının sorun olacağını düşünebilir; oysa oyunun ve gülümsemenin dili ortaktır. Kısacası böyle bir kamp, geleceğin barış elçilerini yetiştirir.' }
  ];
})();
/* =====================================================================
   6. SINIF – KİTAPLA UYUMLU · TEMA 3 · METİN 4: Ay Avcısı Eskimolar (masal)
   Kitap: Hazırlık (soğuk bölgeler, kelime anlatma), soru sorma stratejisi, 1. Anlayalım (konu, Eskimoların yaşamı),
   2. Anlayalım (serim-düğüm-çözüm buz dağı, bölümlerle ilgili yargılar), 3. Anlayalım (İglolar – DGY), 4. Anlayalım (iglu-piramit karşılaştırma),
   5. Anlayalım (dolunay), 1. Anlatalım (kutuplarda yaşam sunumu – çoklu ortam), 2. Anlatalım (masalı Ay’ın bakış açısından / farklı sonla),
   3. Anlatalım (yönergeli cümleler: deyim, ikileme, karşıt), 4. Anlatalım (nefes, vurgu), 5. Anlatalım (kutup ayıları haberi – zıtlık),
   6. Anlatalım (ünsüz benzeşmesi), 7. Anlatalım (ünlü türemesi), 8. Anlatalım (yapım eklerinin işlevleri), Bi’ kitap bi’ film,
   Tema sonu: Türk dünyası, Eskimo usulü balık avı haberi, Eski Mısır sayı sistemi, çoklu ortam ögeleri
   ===================================================================== */
Object.assign(KONULAR, {
  benzesme6: { a: 'Ünsüz benzeşmesi', g: 'Ses bilgisi', kz: 'Sert ünsüzle biten kelimelere c, d, g ile başlayan ek gelince ekin sertleştiğini bilir.', on: 'f, s, t, k, ç, ş, h, p (FıSTıKÇı ŞaHaP) ile biten kelimeye c, d, g ile başlayan ek gelince ç, t, k olur: ağaç-tan, kitap-çı, Türk-çe.' },
  unluture6: { a: 'Ünlü türemesi', g: 'Ses bilgisi', kz: 'Küçültme ve pekiştirme yapılırken kelimede ünlü türediğini bilir.', on: 'Tek heceli bazı kelimelere küçültme eki gelince araya ünlü girer: dar → daracık, az → azıcık, genç → gencecik, bir → biricik.' },
  yapimek6: { a: 'Yapım eklerinin işlevleri', g: 'Kelime yapısı', kz: 'Yapım eklerinin kelimelere kattığı anlamları bilir.', on: '-cı: meslek/alışkanlık; -lık: alet, makam, soyutluk; -ca: dil, -e görelik; -cık: küçültme, bitki, organ adı.' }
});

KONU('benzesme6', 'Ünsüz benzeşmesi', '🪨', [
  KART('Sert ünsüz, eki de sertleştirir', ['dusun', 'FıSTıKÇı ŞaHaP’ı hatırla: f, s, t, k, ç, ş, h, p sert ünsüzlerdir.'],
    `${KK('Kural', 'Sonu sert ünsüzle (<b>f, s, t, k, ç, ş, h, p</b>) biten bir kelimeye <b>c, d, g</b> ile başlayan bir ek gelince ekin başındaki bu yumuşak ünsüz <b>ç, t, k</b> olur.')}
     ${TBL(['Kelime + ek', 'Sonuç'], [['ağaç + dan', 'ağaç<b>t</b>an'], ['kitap + cı', 'kitap<b>ç</b>ı'], ['mutfak + da', 'mutfak<b>t</b>a'], ['Türk + ce', 'Türk<b>ç</b>e'], ['kültür + den', 'kültürden (r yumuşak, benzeşme yok)']])}
     ${DK('Benzeşme her zaman yazıya yansır: “ağaçdan, kitapcı” yazmak yanlıştır.')}`,
    { t: 'sinif', q: 'Kelimede ünsüz benzeşmesi var mı?', sut: ['Benzeşme var', 'Yok'], s: [['mutfakta', 0], ['ülkece', 1], ['çalışkan', 1], ['araştırmacı', 1], ['kitapçı', 0], ['sepette', 0]] })
], KONULAR.benzesme6);

KONU('unluture6', 'Ünlü türemesi', '➕', [
  KART('Araya bir ünlü giriyor', ['mutlu', 'Küçültme eki “-cık” bazı kelimelere gelince araya bir ünlü sokar.'],
    `${KK('Kural', 'Tek heceli bazı kelimelere küçültme eki (-cık, -cik) ya da pekiştirme getirildiğinde kelimenin ortasında bir ünlü türer.')}
     ${TBL(['Kelime', 'Sonuç', 'Türeyen ünlü'], [['dar', 'dar<b>a</b>cık', 'a'], ['az', 'az<b>ı</b>cık', 'ı'], ['genç', 'genc<b>e</b>cik', 'e'], ['bir', 'bir<b>i</b>cik', 'i'], ['sıcak', 'sıc<b>a</b>cık', 'a (aynı zamanda k düşer)']])}
     ${DK('“küçücük” kelimesinde ünlü türemez; “küçük” kelimesindeki “k” düşer (ünsüz düşmesi).')}`,
    { t: 'bosluk', q: 'Küçültme ekini getirerek doğru yazımı seç.', metin: 'Gemi [[daracık|darcık|daracik]] bir kanaldan geçiyordu. Kaptan [[gencecik|gençcik|gencecık]] biriydi. Yolculuk [[azıcık|azcık|azacık]] yemekle devam etti.', x: 'dar → daracık, genç → gencecik, az → azıcık.' })
], KONULAR.unluture6);

KONU('yapimek6', 'Yapım eklerinin işlevleri', '🧰', [
  KART('Bir ek, binbir kelime', ['dusun', 'Aynı ek farklı kelimelere farklı anlamlar katabilir.'],
    `${TBL(['Ek', 'İşlev', 'Örnek'], [['-cı, -ci', 'Meslek', 'balık<b>çı</b>, kitap<b>çı</b>'], ['-cı, -ci', 'Alışkanlık', 'inat<b>çı</b>, şaka<b>cı</b>'], ['-lık, -lik', 'Alet, araç gereç', 'yağmur<b>luk</b>, göz<b>lük</b>'], ['-lık, -lik', 'Rütbe, makam', 'müdür<b>lük</b>, başkan<b>lık</b>'], ['-lık, -lik', 'Soyutluk', 'iyi<b>lik</b>, dost<b>luk</b>'], ['-ca, -ce', 'Dil ve lehçe adı', 'Türk<b>çe</b>, Kazak<b>ça</b>'], ['-ca, -ce', '-e görelik', 'ben<b>ce</b>, sen<b>ce</b>'], ['-cık, -cik', 'Küçültme', 'yavru<b>cuk</b>, kuzu<b>cuk</b>'], ['-cık, -cik', 'Bitki adı', 'kızıl<b>cık</b>'], ['-cık, -cik', 'Organ adı', 'badem<b>cik</b>']])}`,
    { t: 'sinif', q: 'Yapım ekinin işlevini seç.', sut: ['Meslek / alışkanlık', 'Alet / makam / soyutluk', 'Dil / -e görelik', 'Küçültme / bitki / organ'], s: [['balıkçı', 0], ['yağmurluk', 1], ['Türkçe', 2], ['bademcik', 3], ['inatçı', 0], ['müdürlük', 1], ['bence', 2], ['kızılcık', 3], ['yavrucuk', 3]] })
], KONULAR.yapimek6);

(function () {
  const D = DERS.t3m4;
  D.kart = ['olayorgusu', 'dgy6', 'benzesme6', 'unluture6', 'yapimek6', 'zitlik6'];
  const AY = bCUM('Ay Avcısı Eskimolar (özet)', ['Bir dolunay gecesi genç bir Eskimo, dağın tepesindeki kocaman ayı görünce onu yakalayıp köye getirmeyi düşündü.', 'İyi kalpli olduğu için ayın bütün köyü aydınlatmasını istiyordu; bu yüzden köyün bütün gençlerini toplayıp dağa çıktı.', 'Ama tepeye vardıklarında ay hep daha yukarıda görünüyordu; dağdan dağa tırmandılar, şarkılarla ayı ikna etmeye çalıştılar.', 'Sonunda yorgun düşüp köylerine döndüler ve küçük buz kulübelerinde fok yağıyla yanan kandilleri kullanmaya devam ettiler.', 'Belki de ayı yakalayamamaları iyi oldu: Ay hepimize kaldı!']);
  const IGLU = bCUM('İglu nasıl yapılır?', ['İglu, kutup bölgelerinde sıkıştırılmış kar bloklarından yapılan kubbe biçimli bir barınaktır.', 'Bir iglu yaklaşık 2-3 saatte, birkaç yüz kar bloğuyla kurulabilir.', 'Dışarıda sıcaklık −40 °C iken içerisi, yalnızca vücut ısısıyla 0 °C’nin üzerine çıkabilir.', 'Kar blokları, içindeki hava kabarcıkları sayesinde bir yorgan gibi sıcaklığı içeride tutar.', 'Piramitler taştan yapılıp binlerce yıl dayanırken iglular kardan yapılır ve bahar gelince erir.']);
  D.etkinlik = [
    ET('🟢 Hazırlık', dCK('cikarim', 'Dünyanın en soğuk bölgelerinde yaşayan insanlar için hangileri <b>doğrudur</b>?', ['Kalın, kürk giysiler giyerler.', 'Avcılık ve balıkçılık önemli bir geçim kaynağıdır.', 'Kar ve buzdan barınaklar yapabilirler.', 'Bütün yıl tropik meyveler yetiştirirler.', 'Evlerini serinletmek için klima kullanırlar.'], [0, 1, 2], ['Doğru.', 'Doğru.', 'Doğru.', 'İklime uymaz.', 'İklime uymaz.'])),
    ET('Soru sorma', dSN('sorusor', 'Masalı okurken üretilen soruları aşamalarına yerleştir.', ['Okumadan önce', 'Okurken', 'Okuduktan sonra'], [['“Ay Avcısı” ne demek olabilir, ay avlanır mı?', 0], ['Ay neden gençler yaklaştıkça uzaklaşıyor?', 1], ['Sorularımdan hangilerinin cevabını buldum?', 2], ['Gençler ayı ikna edebilecek mi?', 1]], null, AY)),
    ET('1. Anlayalım', dMC('anafikir', 'Masalın konusu hangisidir?', ['Eskimo gençlerin ayı yakalayıp köylerine getirme çabası', 'Eskimoların fok avı', 'Buz kulübelerin yapılışı', 'Dolunayın oluşumu'], ['Doğru.', 'Yalnızca başta geçer.', 'Ayrıntı.', 'Masalda anlatılmaz.'], null, AY)),
    ET('1. Anlayalım', dCK('unsur', 'Masalda Eskimoların günlük yaşamıyla ilgili hangi bilgiler verilmiştir?', ['Yeme alışkanlıkları (fok balığı)', 'Yaşadıkları yer (soğuk köyler)', 'Evlerinin özellikleri (buz kulübe, fok yağlı kandil)', 'Giyim kuşamları'], [0, 1, 2], ['Fok balığı peşinde dolaşmaları.', 'Soğuk köyler.', 'Buz kulübe ve kandil.', 'Giyimden söz edilmez.'], AY)),
    ET('2. Anlayalım', ZOR(dTB('olayorgusu', '🧊 Buz dağı: Masalın cümlelerini serim, düğüm ve çözüm bölümlerine yerleştir.', ['Serim', 'Düğüm', 'Çözüm'], [['1. cümle', 0], ['2. cümle', 0], ['3. cümle', 1], ['4. cümle', 2], ['5. cümle', 2]], AY))),
    ET('2. Anlayalım', dCK('olayorgusu', 'Masalın bölümleriyle ilgili <b>doğru</b> ifadeleri işaretle.', ['Serimde anlatılanlar sonraki bölümlerin anlaşılmasını sağlar.', 'Bölümlerdeki olaylar birbirini tamamlar.', 'Düğümdeki sorun çözümde netleşir.', 'Bazı bölümlerde olayla ilgisiz cümleler vardır.', 'Başlık, anlatılan olayı yansıtır.'], [0, 1, 2, 4], ['Doğru.', 'Doğru.', 'Doğru.', 'Yanlış: bütün cümleler olaya bağlı.', 'Doğru.'])),
    ET('3. Anlayalım', ZOR(dTB('dgy6', 'İglu metninde hangi cümlede hangi düşünceyi geliştirme yolu var? İşaretle.', ['Tanımlama', 'Sayısal veri', 'Benzetme', 'Karşılaştırma'], [['1. cümle', 0], ['2. cümle', 1], ['3. cümle', 1], ['4. cümle', 2], ['5. cümle', 3]], IGLU))),
    ET('3. Anlayalım', dMC('dgy6', 'İglu metninde sayısal veriler kullanılmasaydı ne olurdu?', ['İglunun ne kadar sıcak tuttuğunu somut olarak anlayamazdık.', 'Metin daha anlaşılır olurdu.', 'İglunun ne olduğunu öğrenemezdik.', 'Hiçbir şey değişmezdi.'], ['Doğru: −40 °C ve 0 °C farkı etkiyi gösterir.', 'Tersi.', 'Tanımlama zaten var.', 'Sayısal veri anlatımı güçlendirir.'], null, IGLU)),
    ET('4. Anlayalım', dTB('karsilastirma6', 'İglu ile piramidi karşılaştır. Özellik hangisine ait?', ['İglu', 'Piramit'], [['Barınak ya da mezar olarak yapılmış bir yapıdır.', 0, 1], ['Kar bloklarından yapılır.', 0], ['Taştan yapılır.', 1], ['Birkaç saatte kurulabilir.', 0], ['Binlerce yıl ayakta kalabilir.', 1], ['Bloklar üst üste dizilerek yapılır.', 0, 1]], IGLU)),
    ET('5. Anlayalım', dMC('cikarim', 'Masalda olayların dolunayda yaşanmasının sebebi ne olabilir?', ['Ay en büyük, en parlak ve yusyuvarlak görüldüğü için yakalanacak bir top gibi görünmesi', 'Dolunayda karın erimesi', 'Eskimoların yalnızca dolunayda avlanması', 'Dolunayda dağların alçalması'], ['Doğru: “kocaman, yusyuvarlak ay” onu yuvarlayıp getirme fikrini doğurur.', 'Dayanaksız.', 'Dayanaksız.', 'Dayanaksız.'])),
    ET('1. Anlatalım', dES('cokluortam', 'Kutuplarda yaşam sunumunda çoklu ortam ögelerinin kullanım biçimini örneğiyle eşleştir.', [['Anlam oluşturma (tek öge)', 'Yalnızca bir kutup ayısı fotoğrafı gösterip konuşmak'], ['Anlamı destekleme (aynı anlama gelen iki öge)', 'Buzulların erimesini hem videoyla hem de grafikle göstermek'], ['Eş anlam oluşturma (farklı ögeler birlikte)', 'Rüzgâr sesi, kar fotoğrafı ve sıcaklık tablosunu birlikte kullanmak']])),
    ET('2. Anlatalım', dMC('bakis', 'Masalı <b>Ay’ın bakış açısından</b> anlatacaksın. Hangi cümle buna uygundur?', ['Dolunay gecesiydi; aşağıda bana el uzatan genç Eskimo’yu görünce gülümsedim.', 'Genç Eskimo dağın tepesine tırmandı.', 'Köylüler fok yağıyla kandil yaktı.', 'Ay gökyüzünde parlıyordu.'], ['Doğru: “ben” diyen Ay anlatıyor.', 'Gözlemci anlatıcı.', 'Gözlemci anlatıcı.', 'Gözlemci anlatıcı.'])),
    ET('3. Anlatalım', dAC('sozvar', 'Yönergeleri sırayla uygula: (1) İçinde “göz” geçen bir deyimle bir cümle, (2) “hızlıca” anlamında bir ikilemeyle bir cümle, (3) “Yoruldum.” demeden yorulduğunu anlatan bir cümle yaz.', [[2, '“Göz” deyimi', ['goz at', 'goze al', 'goz kulak', 'gozden kac', 'gozu tut', 'goz koy', 'gozu kara', 'gozden dus', 'goz yum', 'kestir', 'goz gezdir', 'goz ac'], 1], [2, '“Hızlıca” ikilemesi', ['koşa koşa', 'kosa kosa', 'apar topar', 'cabuk cabuk', 'aceleyle', 'tez elden', 'hizli hizli', 'alelacele', 'paldır küldür', 'paldir kuldur'], 1], [1, 'Örtük yorgunluk', ['dizlerim', 'bacaklarim', 'soluk', 'nefes', 'tutmuyor', 'bitkin', 'takatim', 'sızlıyor', 'sizliyor', 'ayakta duramıyor', 'ayakta duramiyor'], 1]], 'Gençler en yüksek dağı gözlerine kestirdiler. Koşa koşa zirveye tırmandılar. Tepeye vardığımda dizlerim titriyor, nefesim kesiliyordu.')),
    ET('5. Anlatalım', dBS('zitlik6', '📰 Haberi zıtlık ifadeleriyle tamamla: “Kutup Ayılarının Yaşam Alanları Daralıyor”', 'Dünyamızın iklimi ısınıyor. Bu durum kutuplardaki buzulların erimesine yol açıyor. Kutup ayıları buzların üstünde avlanır [[ama|çünkü|örneğin]] buzullar her yıl biraz daha küçülüyor. Bazıları bu değişimin yavaş olduğunu düşünüyor; [[oysa|bu yüzden|ayrıca]] araştırmacılar ayıların davranışlarının hızla değiştiğini gözlemliyor. Gebe ayılar karada yuva yapmak zorunda kalmasına [[rağmen|için|gibi]] yavrularını korumaya çalışıyor.', 'ama, oysa, -masına rağmen: zıtlık.')),
    ET('6. Anlatalım', dKS('benzesme6', 'Kelimelere ekleri getirip yaz. (Benzeşme olanlara dikkat!)', 'kitap + cı → [[kitapçı]] · mutfak + da → [[mutfakta]] · ülke + ce → [[ülkece]] · çalış + gan → [[çalışkan]] · dil + de → [[dilde]] · araştırma + cı → [[araştırmacı]]')),
    ET('6. Anlatalım', dKS('benzesme6', 'Şablonu tamamla.', 'Sert [[ünsüz]] ile biten bir kelime, yumuşak ünsüz ile başlayan bir ek aldığında ekin [[başındaki]] yumuşak ünsüz, kelimenin [[sonundaki]] sert ünsüzün etkisiyle sertleşir. Bu olaya ünsüz [[benzeşmesi]] denir.')),
    ET('7. Anlatalım', dKS('unluture6', 'Altı çizili kelimelere -cık getirerek yaz.', 'Gemimiz buz kırıcının açtığı <u>dar</u> → [[daracık]] kanaldan ilerliyordu. Kaptan <u>genç</u> → [[gencecik]] biriydi. Yolculuk <u>az</u> → [[azıcık]] yemekle devam edecekti.')),
    ET('7. Anlatalım', dKS('unluture6', 'İfadeyi tamamla.', '[[Tek|tek]] heceli kimi kelimelere küçültme eki (-cık) geldiğinde orta hecede [[ünlü]] türemesi olur.')),
    ET('8. Anlatalım', dSN('yapimek6', 'Kelimelere uygun eki getirdin. Şimdi yeni kelimeyi işlevine göre yerleştir.', ['Meslek / alışkanlık (-cı)', 'Alet / makam (-lık)', 'Dil / -e görelik (-ca)', 'Küçültme / bitki / organ (-cık)'], [['balıkçı', 0], ['yağmurluk', 1], ['müdürlük', 1], ['Türkçe', 2], ['bence', 2], ['inatçı', 0], ['kızılcık', 3], ['bademcik', 3], ['yavrucuk', 3]])),
    ET('Bi’ kitap, bi’ film', dSR('ozetle6', 'Okuduğun bir kitabı incelerken adımları sırala.', ['Kitabın adını, yazarını ve sayfa sayısını yaz.', 'Konusunu ve kahramanlarını belirle.', 'Yer, zaman ve anlatıcıyı bul.', 'Beğendiğin ve beğenmediğin yönleri yaz.', 'Kitabın özetini çıkar ve bir afiş tasarla.'])),
    ET('Tema sonu', dMC('cikarim', '“Eskimo usulü balık avı” haberinde hem Sivas halkı hem Eskimolar için balık avının nasıl yapılacağını belirleyen temel etken nedir?', ['Göllerin ve denizlerin buzla kaplanması', 'Balıkların türü', 'Avcıların yaşı', 'Balıkların fiyatı'], ['Doğru: buzu kırıp avlanırlar.', 'İlgisiz.', 'İlgisiz.', 'İlgisiz.'])),
    ET('Tema sonu', dES('bakis', 'Haberi sunan muhabirin mikrofonunu, bakış açısına uygun cümleyle eşleştir.', [['Siyah mikrofon (karamsar)', 'Soğuklar yüzünden göller dondu, balıklar ölüm tehlikesiyle karşı karşıya.'], ['Sarı mikrofon (iyimser)', 'Dondurucu soğuğa rağmen Hafikliler buzda keyifli bir balık şenliği yaşadı.'], ['Beyaz mikrofon (gerçekçi, duygusuz)', 'Hafik Gölü’nün yüzeyi buzla kaplandı; vatandaşlar buzu kırarak balık avladı.']])),
    ET('Tema sonu', dKS('cikarim', '🔢 Eski Mısır sayı sistemi: 1 = dik çizgi, 10 = yay, 100 = sarmal ip, 1.000 = çiçek. Sıfır için bir sembol yoktur.', '3.000 sayısını yazmak için [[3|üç]] çiçek kullanılır. 20 sayısını yazmak için [[2|iki]] yay kullanılır. 123 sayısı için [[1|bir]] ip, [[2|iki]] yay ve [[3|üç]] çizgi gerekir.')),
    ET('Tema sonu', dTB('lehce', '“Gelin Türk Dünyasını Keşfedelim” metnine göre ortak kültürel ürün hangi Türk ülkelerinde sevilir? İşaretle.', ['Kazakistan', 'Özbekistan', 'Türkmenistan'], [['Köroğlu destanı', 1, 2], ['Leyla ile Mecnun', 0, 2], ['Keloğlan (Kelbala) masalları', 0], ['Yusuf ile Züleyha', 0, 2]]))
  ];
  D.gorev = [{ ad: 'Görev: İglu mu, Piramit mi?', bag: IGLU, adimlar: [
    dKN('dgy6', IGLU, 'İglunun sıcaklığı içeride tutmasını bir <b>benzetmeyle</b> açıklayan cümle hangisidir? Yolu seç, sonra cümleye dokun.', ['Benzetme', 'Sayısal veri', 'Tanımlama', 'Karşılaştırma'], 3, '“bir yorgan gibi” ifadesi benzetmedir.'),
    dGK('gorsel', 'Bir iglunun dışındaki ve içindeki sıcaklıkları karşılaştırmak için bir gün boyunca ölçüm yapıldı. İçerideki sıcaklık (°C) sabah 2, öğle 4, akşam 6, gece 8 olarak ölçüldü. Grafiği oluştur.', [['sabah', 2], ['öğle', 4], ['akşam', 6], ['gece', 8]], 10, { cizgi: true, birim: '°C', eksen: 'İçerideki sıcaklık (°C)', basliklar: ['Bir iglunun içindeki sıcaklığın gün içindeki değişimi', 'Dışarıdaki kar kalınlığı', 'İgludaki kişi sayısı'], adim: 2 }),
    dMC('gorsel', 'Çizgi grafiğe göre aşağıdakilerden hangisi <b>söylenebilir</b>?', ['İglunun içi gün boyunca giderek ısınmıştır.', 'İglunun içi gece en soğuk hâlindedir.', 'Sıcaklık hiç değişmemiştir.', 'Öğle saatinde iglu erimiştir.'], ['Doğru: 2 → 8.', 'Gece en sıcak.', 'Değişmiş.', 'Dayanaksız.']),
    dAC('karsilastirma6', 'İglu ile kendi evini karşılaştıran <b>iki cümle</b> yaz: biri benzerlik, biri farklılık bildirsin. Bir zıtlık ifadesi kullan.', [[2, 'Benzerlik', ['ikisi de', 'her ikisi', 'gibi', 'benzer', 'ortak'], 1], [2, 'Farklılık', ['=ama', 'oysa', 'ise', 'halbuki', 'fakat', 'farkli'], 1], [1, 'Konu', ['iglu', 'ev'], 2]], 'İglu da benim evim gibi ailemizi soğuktan korur. Ama iglu kardan yapılır ve baharda erir; oysa bizim evimiz betondan yapılmıştır ve yıllarca dayanır.')
  ] }];
  D.uret = [ZOR(dRS('anafikir', '🎨 Masalın sonundaki düşünceyi (Belki de ayı yakalayamamaları iyi oldu: Ay hepimize kaldı!) anlatan bir resim oluştur.', [['🌕', 'dolunay', true], ['🌍', 'dünya', true], ['👨‍👩‍👧‍👦', 'bütün insanlar', true], ['🛖', 'küçük kulübe', null], ['⛰️', 'dağ', null], ['🦭', 'fok', null], ['🔒', 'kilit', false], ['💰', 'para', false], ['📦', 'kapalı kutu', false]], { zemin: ['gece'], c: [[3, 'Ana fikir', ['herkes', 'hepimiz', 'paylas', 'birlikte', 'ay', 'dogal'], 2]], m: 'Ay herkesin, gökyüzü hepimizin', en: 6 }))];
  D.yazmalar = [
    { baslik: '🌕 Masalı Ay anlatıyor', tur: 'masal', gorev: '“Ay Avcısı Eskimolar” masalını <b>Ay’ın bakış açısından</b> (“ben” diyerek) yeniden yaz ya da gençlerin sonunda Ay’ı yakaladığını düşünerek yeni bir son yaz.',
      adimlar: ['Bakış açını seç: Ay mı anlatacak, yoksa yeni bir son mu?', 'Masalı bir döşemeyle başlat.', 'Gençlerin dağlara tırmanışını anlat.', 'Ay’ın duygularını ya da yeni sonu yaz.', 'Masalı kalıp bir bitişle tamamla.'],
      plan: { soru: 'Masalında neler olacak?', fikir: ['Ay’ın gençlere bakarken hissettikleri', 'Gençlerin söylediği şarkı', 'Ay’ın kaçma sebebi', 'Ay yakalansaydı köyde neler olurdu', 'Gökyüzündeki yıldızların tepkisi', 'Masalın öğüdü'], en: 3 },
      taslak: { min: 80, cumle: 6 },
      ozk: ['Masalın bakış açısını tutarlı biçimde korudum.', 'Masal döşemesi ve kalıp bitiş kullandım.', 'Olayları sırayla anlattım.', 'Ses olayı geçen kelimeleri doğru yazdım.'],
      model: 'Evvel zaman içinde, kalbur saman içinde, ben gökyüzünde yusyuvarlak bir dolunaydım. Bir gece aşağıda, buzların üstünde bana el uzatan genç bir Eskimo gördüm. Arkadaşlarını toplayıp dağa tırmandılar. Ben de onlarla oyun oynamak istedim: Onlar yaklaştıkça biraz daha yükseldim. Şarkılarını duyunca az kalsın aşağı inecektim; ama sonra düşündüm ki aşağı inersem dünyadaki öbür çocukların geceleri karanlık kalacaktı. Bu yüzden gökyüzünde kaldım. Gençler köylerine döndüklerinde onların küçük kulübelerini de gümüş ışığımla aydınlattım. Onlar ermiş muradına, ben de çıkayım gökyüzüne!' },
    { baslik: '📧 Bir sorun, bir çözüm: e-posta', tur: 'mektup', gorev: 'Kutup ayılarının yaşam alanlarının daralması sorununa bir çözüm öner ve bunu ilgili bir kuruma (Çevre Kulübü, belediye, bir doğa derneği) <b>e-posta</b> olarak yaz. Uygun selam ve hitapla başla, sorunu kısaca özetle, çözümünü yaz, saygıyla bitir.',
      plan: { soru: 'E-postanda neler olacak?', fikir: ['Sorunun kısa özeti', 'Sorunun sebebi (iklimin ısınması)', 'Önerdiğim çözüm', 'Okulumuzda yapabileceklerimiz', 'Kurumdan isteğim', 'Teşekkür'], en: 3 },
      taslak: { min: 60, cumle: 5, kontrol: [['Çözüm önerisi', '(öneri|önerim|yapılabilir|yapabiliriz|başlatalım|düzenlenebilir|-meli|meliyiz|malıyız)', 1]] },
      ozk: ['Uygun selam ve hitap kullandım.', 'Sorunu kısaca özetledim.', 'Bir çözüm önerdim.', 'Saygılı bir dille bitirdim.'],
      model: 'Sayın Çevre Kulübü Başkanı,<br>Ben 6/A sınıfından Defne. Kutuplarda buzulların erimesi yüzünden kutup ayılarının yaşam alanları her yıl daralıyor. Bunun en önemli sebebi iklimin ısınmasıdır. Önerim, okulumuzda “Enerjini Koru” kampanyası başlatmaktır: Boş sınıflarda ışıkları kapatabilir, geri dönüşüm kutuları yerleştirebiliriz. Bu kampanyaya desteğinizi rica ediyorum.<br>Saygılarımla,<br>Defne Yılmaz' }
  ];
})();
/* =====================================================================
   6. SINIF – KİTAPLA UYUMLU · TEMA 4 · METİN 1: Yeni Mahalleye Alışma Kılavuzu (2. kitap s. 12–25)
   Kitap: Haydi başlayalım (komşuluk), 1. Anlayalım (çağrışım tablosu), 2. (perde: serim-düğüm-çözüm),
   3. (görselin işlevi), 5. (abartma), 6. (bakış açısı), 7. (kalıp ifadeler, geçiş-bağlantı),
   1-6. Anlatalım (öykü değerlendirme, kavram/bağlantı havuzu, hitap-selam, kılavuz ve çoklu ortam,
   ses olaylarının yazıma yansıması, yazı türü), Birlikte Uygulayalım: karşılaştırma/zıtlık metin yapısı
   ===================================================================== */
Object.assign(KONULAR, {
  karsizit6: { a: 'Karşılaştırma / zıtlık metin yapısı', g: 'Metin yapısı', kz: 'İki ya da daha fazla konunun benzer ve farklı yönlerini belirler; ipucu kelimeleri tanır.', on: 'Metinde “aynı şekilde, benzer olarak, fakat, ancak, oysa” gibi ipuçlarını bul; benzerlikleri ve farklılıkları iki ayrı sütuna yaz.' },
  abartma6: { a: 'Abartma (mübalağa) sanatı', g: 'Söz sanatları', kz: 'Bir şeyi olduğundan çok büyük ya da küçük gösteren ifadeleri bulur, anlatıma katkısını açıklar.', on: 'Kelimenin gerçek anlamıyla mümkün olup olmadığını sor: “Bir milyonuncu kez” gerçekten olabilir mi? Olamıyorsa abartma vardır.' },
  sesyazim6: { a: 'Ses olaylarının yazıma yansıması', g: 'Yazım', kz: 'Ünlü daralması gibi yazıya yansımayan ses olaylarını ayırt eder, kelimeleri doğru yazar.', on: 'Söylerken “başlıycaktım” desen de yazarken “başlayacaktım” yaz: ünlü daralması yalnızca “-yor” ekinde yazıya geçer.' },
  gecis6: { a: 'Geçiş ve bağlantı ifadeleri', g: 'Söz varlığı', kz: 'Destekleyen, farklı düşünceye yönlendiren ve özetleyen geçiş ifadelerini yerinde kullanır.', on: 'Önceki cümleyle yeni cümle arasındaki ilişkiyi düşün: destek mi (üstelik), karşıtlık mı (oysa), sonuç mu (kısacası)?' }
});

KONU('karsizit6', 'Karşılaştırma / zıtlık metin yapısı', '⚖️', [
  KART('İki şeyi yan yana koymak', ['dusun', 'Benzerlikleri ve farkları ayrı ayrı topla; sonra karşılaştır.'],
    `<p>Bazı metinler iki ya da daha fazla varlığı, olayı ya da düşünceyi <b>benzer ve farklı yönleriyle</b> ele alır. Buna <b>karşılaştırma/zıtlık metin yapısı</b> denir.</p>
     ${TBL(['İpucu', 'Örnek kelimeler'], [['Benzerlik', 'aynı şekilde, benzer olarak, gibi, ikisi de, her ikisi de, tıpkı'], ['Farklılık (zıtlık)', 'fakat, ancak, oysa, hâlbuki, buna karşın, öte yandan, -den farklı olarak']])}
     ${OR('<b>Örnek:</b> Gazete ve dergi <u>ikisi de</u> kitle iletişim aracıdır. <u>Fakat</u> gazete her gün, dergi ise genellikle haftada ya da ayda bir çıkar.')}
     ${KK('Okurken sor', '1. Hangi iki şey karşılaştırılıyor? 2. Hangi yönleri (özellikleri) ele alınıyor? 3. Benzerlikler neler? 4. Farklılıklar neler?')}`,
    { t: 'sinif', q: 'Cümledeki ilişki benzerlik mi, farklılık mı?', sut: ['Benzerlik', 'Farklılık'], s: [['Radyo da televizyon da haber verir.', 0], ['Mektup günlerce yol alır, e-posta ise saniyeler içinde ulaşır.', 1], ['Tıpkı gazete gibi dergi de reklam taşır.', 0], ['Radyo yalnızca sese, televizyon ise sese ve görüntüye dayanır.', 1]] }),
  KART('Venn şeması ve tablo', ['mutlu', 'Karşılaştırma metinlerini görselleştirmenin en kolay yolu Venn şemasıdır.'],
    `<p>Venn şemasında iki daire çizilir: <b>Ortadaki kesişim</b> benzerlikleri, <b>dış kısımlar</b> her birinin kendine özgü yönlerini gösterir.</p>
     ${TBL(['Özellik', 'Radyo', 'Televizyon'], [['Buluş yılı', '1890’lar (Marconi)', '1920’ler (Baird)'], ['Neye dayanır?', 'Ses', 'Ses + görüntü'], ['Ortak yön', 'Haber verir, eğlendirir', 'Haber verir, eğlendirir']])}
     ${DK('Karşılaştırma yaparken <b>aynı ölçütleri</b> kullan: Birinin yılını söylüyorsan ötekinin de yılını söyle.')}`,
    { t: 'mc', q: 'Bir metinde “Bilişsel empati duyguyu anlamaktır; <b>oysa</b> duygusal empati o duyguyu birlikte hissetmektir.” deniyor. Bu cümlede hangi yapı kullanılmıştır?', o: ['Karşılaştırma / zıtlık', 'Sıralı / kronolojik', 'Problem / çözüm', 'Sebep / sonuç'], ox: ['Doğru: iki empati türü “oysa” ile karşılaştırılmış.', 'Zaman sırası yok.', 'Bir sorun çözülmüyor.', 'Bir olayın sonucu anlatılmıyor.'] })
], KONULAR.karsizit6);

KONU('abartma6', 'Abartma (mübalağa)', '🎈', [
  KART('Abartma nedir?', ['mutlu', 'Abartma, anlatımı güçlendirmek için bilerek yapılan bir “büyütmedir”.'],
    `<p><b>Abartma (mübalağa)</b>, bir durumu, duyguyu ya da varlığı <b>olduğundan çok daha büyük ya da küçük</b> gösterme sanatıdır.</p>
     ${OR('Bu yolu <b>bir milyonuncu kez</b> yürüdüm.', 'Seni görmeyeli <b>yüz yıl</b> oldu!', 'Kamyon o kadar yavaştı ki <b>salyangozlar bile</b> geçti.', 'Sevinçten <b>havalara uçtum</b>.')}
     ${KK('Anlatıma katkısı', 'Duyguyu güçlendirir, mizah katar, okurun dikkatini çeker, anlatımı canlı ve akılda kalıcı yapar.')}
     ${DK('Abartma yalan değildir: Okur bunun gerçek olmadığını bilir; amaç duyguyu hissettirmektir.')}`,
    { t: 'sinif', q: 'Cümlede abartma var mı?', sut: ['Abartma var', 'Abartma yok'], s: [['Taşınırken kolilerin altında ezildim, ezildim, un ufak oldum.', 0], ['Yeni evimiz okula iki sokak uzaklıkta.', 1], ['Komşumuzun kurabiyeleri dünyanın en lezzetli kurabiyeleri.', 0], ['Bayram sabahı kapımız yüz kere çalındı.', 0], ['Annem perdeleri dün taktı.', 1]] })
], KONULAR.abartma6);

KONU('gecis6', 'Geçiş ve bağlantı ifadeleri', '🔗', [
  KART('Üç görevli köprüler', ['dusun', 'Geçiş ifadeleri cümleler arasında köprüdür; köprünün yönü önemlidir.'],
    `${TBL(['Görevi', 'İfadeler', 'Örnek'], [['Destekleyen / açıklayan', 'üstelik, hatta, yani, başka bir deyişle, mesela, özellikle, açıkçası', 'Komşularımız çok iyi; <b>hatta</b> taşındığımız gün bize yemek getirdiler.'], ['Farklı düşünceye yönlendiren', 'fakat, ancak, oysa, hâlbuki, ne var ki, buna rağmen, lakin, yalnız', 'Mahalle güzeldi; <b>ne var ki</b> hiç arkadaşım yoktu.'], ['Özetleyen / sonlandıran', 'kısacası, sonuç olarak, özetle, böylece, sonuçta, böylelikle', '<b>Kısacası</b> yeni yere alışmak sabır ister.']])}
     ${KK('Sıralama da bir geçiştir', 'her şeyden önce, ilk olarak, ardından, öte yandan, bununla birlikte')}`,
    { t: 'eslestir', q: 'Boşluğa uygun geçiş ifadesini eşleştir.', c: [['Kediyi çok seviyorum; ___ onu her gün besliyorum.', 'hatta'], ['Okul yakın; ___ yolda büyük bir cadde var.', 'ne var ki'], ['Selam verdik, tanıştık, sohbet ettik. ___ artık birbirimizi tanıyoruz.', 'Kısacası'], ['Komşuluk önemlidir; ___ bir lokma yemeği paylaşmak bile dostluk doğurur.', 'mesela']] })
], KONULAR.gecis6);

KONU('sesyazim6', 'Ses olayları yazıya yansır mı?', '✍️', [
  KART('Söylediğimiz gibi yazmayız', ['dusun', 'Konuşurken kelimeleri kolay söylemek için seslerde değişiklikler yaparız; bazıları yazıya geçmez.'],
    `${TBL(['Ses olayı', 'Yazıya yansır mı?', 'Doğru yazım'], [['Ünlü daralması (-yor eki)', 'Evet', 'başla + yor → <b>başlıyor</b>'], ['Ünlü daralması (-acak, -ecek)', '<b>Hayır</b>', '<b>başlayacak</b> (başlıycak ✗), <b>gideceğim</b> (gidicem ✗)'], ['Ünsüz yumuşaması', 'Evet', 'kitap → kitab<b>ı</b>, ağaç → ağac<b>ı</b>'], ['Ünsüz benzeşmesi', 'Evet', 'kitap + cı → kitap<b>ç</b>ı'], ['Ünlü düşmesi', 'Evet', 'ağız → ağ<b>z</b>ı'], ['Kaynaştırma', 'Evet', 'oda + a → oda<b>y</b>a']])}
     ${DK('“Geliyom, yapıcam, söyliyecek” gibi yazımlar konuşma diline aittir; yazıda <b>geliyorum, yapacağım, söyleyecek</b> yazılır.')}`,
    { t: 'bosluk', q: 'Doğru yazımı seç.', metin: 'Yarın yeni okuluma [[başlayacağım|başlıycam|başlıyacağım]]. Annem bana [[yardım edecek|yardım edicek|yardım edcek]]. Taşınma kolilerini [[taşıyorum|taşıyom|taşıyorrum]].', x: '-acak/-ecek eklerinde daralma yazıya geçmez; -yor ekinde geçer.' })
], KONULAR.sesyazim6);

(function () {
  const D = DERS.t4m1;
  D.kart = ['karsizit6', 'abartma6', 'gecis6', 'sesyazim6', 'kalipsoz', 'cokluortam'];
  const KILAVUZ = bMET('Yeni Sınıfa Alışma Kılavuzum', 'Madde 1: İlk gün kimse seni tanımıyor diye üzülme; seni de kimse tanımıyor, yani herkes aynı gemide!', 'Madde 2: Teneffüste kendini tanıtmanın en kolay yolu bir soru sormaktır: “Bu oyunu nasıl oynuyorsunuz?”', 'Madde 3: Bir arkadaşının kalemi düştüğünde hemen yerden al. İnan bana, bir kalem bin söze bedeldir.', 'Madde 4: İlk haftanın sonunda sınıfta bir milyon kez gülmüş olacaksın. Bunu not et!');
  const EMPATI = bMET('Empati Üç Türlüdür', 'Bilişsel empati, karşımızdakinin ne düşündüğünü ve neden öyle hissettiğini anlamaktır. Duygusal empati ise onun duygusunu bizim de içimizde hissetmemizdir.', 'Bilişsel empatide akıl ön plandadır; duygusal empatide ise yürek. Her ikisi de karşımızdakini anlamamızı sağlar, fakat yalnızca biri onun acısını paylaşmamıza yol açar.', 'Empatik ilgi ise bu ikisinin bir adım ötesidir: Anlarız, hissederiz ve yardım etmek için harekete geçeriz.');
  D.etkinlik = [
    ET('🟢 Haydi Başlayalım', dDY('kalipsoz', 'Mahallene yeni bir aile taşındı. Hangi davranışlar komşuluk değerine uygundur?', [['Kapılarını çalıp “Hoş geldiniz!” demek', true], ['Onlara bir tabak yemek götürmek', true], ['Taşınma gürültüsünden şikâyet etmek için kapılarını yumruklamak', false, 'Önce tanışıp nazikçe konuşmak gerekir.'], ['Çocuklarını mahalledeki oyunlara davet etmek', true], ['Ne iş yaptıklarını öğrenmek için pencerelerini gözetlemek', false, 'Mahremiyete saygısızlıktır.']])),
    ET('🟢 Haydi Başlayalım', dMC('kalipsoz', 'Eskiden komşular birbirine “Bizde kalmamış, sizde var mı?” diyerek tuz, şeker, soğan isterdi. Bu sözün gösterdiği değer hangisidir?', ['Dayanışma ve güven', 'Kıskançlık', 'Tasarruf', 'Rekabet'], ['Doğru: komşudan bir şey istemek ona güvenmek demektir.', 'Böyle bir duygu yok.', 'Asıl vurgu tasarruf değil, paylaşmadır.', 'Yarış yoktur.'])),
    ET('1. Anlayalım', dSN('sozvar', '“Komşu” kelimesinin çağrıştırdığı ifadeleri doğru sütuna yerleştir.', ['Yakın anlamlı', 'Deyim / atasözü', 'Çağrıştırdığı değer'], [['hemşehri, mahalleli', 0], ['Ev alma, komşu al.', 1], ['dayanışma', 2], ['yakın, yöre sakini', 0], ['Komşu komşunun külüne muhtaçtır.', 1], ['güven', 2]])),
    ET('1. Anlayalım', dES('sozvar', 'Metinde geçen ifadeleri anlamlarıyla eşleştir.', [['ısrar etmek', 'Bir isteği ya da düşünceyi bırakmadan üstelemek'], ['hoş gelmek', 'Beğenilmek, insana iyi gelmek'], ['alışmak', 'Bir duruma zamanla uyum sağlamak'], ['kılavuz', 'Yol gösteren kişi ya da kitap'], ['nakliye', 'Eşya taşıma işi']])),
    ET('2. Anlayalım', dSN('unsur', 'Taşınma hikâyesinde “perde” üç farklı yerde geçiyor. Hangisi hangi bölüme aittir?', ['Serim', 'Düğüm', 'Çözüm'], [['Eski evden perdeler toplanırken kahraman pencereden son kez bakar.', 0], ['Yeni evde perdeler takılmadığı için kahraman kendini sahnedeymiş gibi açıkta hisseder.', 1], ['Bayram sabahı komşular gelince kahraman perdeyi kendi eliyle açıp misafirlerine el sallar.', 2]])),
    ET('2. Anlayalım', dAC('unsur', 'Hikâyede “perde” yerine başka bir eşya (halı, saksı, kapı zili…) kullanılsaydı hangisini seçerdin? Seçtiğin eşyanın serimde, düğümde ve çözümde nasıl yer alacağını kısaca anlat.', [[2, 'Eşya', ['hali', 'saksi', 'kapi', 'zil', 'cicek', 'lamba', 'kutu', 'koli', 'masa', 'anahtar'], 1], [3, 'Bölümler', ['serim', 'dugum', 'cozum', 'basta', 'sonunda', 'ortasinda', 'once', 'sonra'], 2]], 'Perde yerine kapı zilini seçerdim. Serimde eski evin zilini son kez çalardı; düğümde yeni evin zili hiç çalmadığı için yalnız hissederdi; çözümde bayram sabahı zil durmadan çalardı.')),
    ET('3. Anlayalım', dMC('cokluortam', 'Hikâyede taşınma kamyonunun önünde duran üzgün bir çocuğun resmi var. Bu görselin işlevi nedir?', ['Metindeki duyguyu destekler.', 'Tek başına yeni bir bilgi verir.', 'Metinle hiç ilgisi yoktur.', 'Okuru yanıltır.'], ['Doğru: kahramanın taşınma üzüntüsünü gözümüzde canlandırır.', 'Görsel metindeki bilgiyi tekrarlıyor.', 'Metinle doğrudan ilgilidir.', 'Böyle bir amacı yok.'])),
    ET('5. Anlayalım', dCK('abartma6', 'Abartma yapılan cümleleri işaretle.', ['Yeni evimize bir milyonuncu kez koli taşıdım.', 'Nakliye kamyonu öyle yavaştı ki yolda salyangozlar bizi geçti.', 'Mahallede benim yaşımda iki çocuk vardı.', 'Eski arkadaşlarımı yüz yıldır görmüyormuşum gibi özledim.', 'Akşam hep birlikte yemek yedik.'], [0, 1, 3], ['Bir milyon kez taşımak mümkün değil: abartma.', 'Salyangozun kamyonu geçmesi abartmadır.', 'Gerçek bir bilgi.', 'Yüz yıl abartmadır.', 'Gerçek bir olay.'])),
    ET('5. Anlayalım', dAC('abartma6', 'Aşağıdaki durumlardan <b>ikisi</b> için abartmalı birer cümle yaz: nakliye kamyonunun yolculuk süresi, eski evini özlemen, yeni evin penceresinden gördüğün manzara.', [[3, 'Abartma ifadeleri', ['milyon', 'bin', 'yuz yil', 'asir', 'dunyanin', 'en ', 'sonsuz', 'yildiz', 'gok', 'okyanus', 'dag gibi', 'deli gibi', 'ucar', 'kirk yil'], 2], [2, 'Konu', ['kamyon', 'yol', 'ozle', 'eski ev', 'pencere', 'manzara'], 1]], 'Kamyon öyle yavaş gitti ki yolda kırk yıl geçti sandım. Eski evimi o kadar özledim ki gözyaşlarımla bir okyanus doldurabilirdim.')),
    ET('6. Anlayalım', dMC('bakis', 'Taşınma hikâyesini kahramanın <b>kedisinin</b> gözünden anlatsaydık hangi cümle bu bakış açısına en uygun olurdu?', ['“Kutular, kutular… Bunlardan birinin içine saklanmak için mükemmel bir gün!”', '“Oğlumun yeni okuluna alışması için ona destek olmalıyım.”', '“Yeni komşu çocuğuyla top oynamak istiyorum.”', '“Kamyonun yükünü zamanında teslim etmeliyim.”'], ['Doğru: kedinin ilgisi kutulara ve saklanmaya yönelir.', 'Bu annenin bakış açısıdır.', 'Bu kahramanın ya da Ali’nin bakış açısıdır.', 'Bu nakliyecinin bakış açısıdır.'])),
    ET('7. Anlayalım', dSN('kalipsoz', 'İfadeleri türüne göre ayır.', ['Kalıp ifade', 'Geçiş / bağlantı ifadesi'], [['Hoş bulduk.', 0], ['ama', 1], ['Kolay gelsin.', 0], ['hâlbuki', 1], ['Ellerine sağlık.', 0], ['fakat', 1], ['Geçmiş olsun.', 0], ['sonuç olarak', 1]])),
    ET('1. Anlatalım', dDY('elestiri', 'Bir öykü yarışmasında jürisin. Ölçütlere göre bir öyküde aşağıdakilerden hangileri <b>olumlu</b> değerlendirilir?', [['Olaylar mantıklı bir sırayla ilerliyor.', true], ['Kahramanların duyguları hissettiriliyor.', true], ['Her cümle “ve sonra” ile başlıyor.', false, 'Bağlantı ifadeleri çeşitlendirilmelidir.'], ['Öykünün etkileyici bir sonu var.', true], ['Yazım ve noktalama hataları çok.', false, 'Dil doğru ve özenli kullanılmalıdır.']])),
    ET('2. Anlatalım', dCK('gecis6', '“Komşuluk ilişkileri” konulu konuşmaya başlarken ve sonlandırırken kullanabileceğin <b>uygun</b> ifadeleri işaretle.', ['Her şeyden önce', 'Sonuç olarak', 'Öte yandan', 'Örneğin', 'Kısacası', 'Gümbür gümbür'], [0, 1, 4], ['Giriş için uygundur.', 'Sonlandırmak için uygundur.', 'Yeni bir düşünceye geçişte kullanılır, başta ya da sonda değil.', 'Örnek verirken kullanılır.', 'Sonlandırmak için uygundur.', 'Yansıma kelimedir, geçiş ifadesi değildir.'])),
    ET('3. Anlatalım', dES('kalipsoz', 'Konuşmanın bölümlerini uygun ifadeyle eşleştir.', [['Hitap', '“Sevgili arkadaşlar,”'], ['Selamlama', '“Hepinize günaydın!”'], ['Söz verme', '“Şimdi sözü Elif’e bırakıyorum.”'], ['Sonlandırma', '“Beni dinlediğiniz için teşekkür ederim.”']])),
    ET('4. Anlatalım', dSN('cokluortam', '“Yeni Okula Alışma Kılavuzu” kitapçığında kullanılan ögelerin işlevini belirle.', ['Anlamı destekler', 'Eş anlam oluşturur (aynı bilgiyi tekrarlar)', 'Tek başına anlam oluşturur'], [['“Kütüphane 2. katta” yazısının yanında kütüphane fotoğrafı', 0], ['“Teneffüs zili” yazısının altında zil sesi kaydı, yazıda da “zil 10.30’da çalar” bilgisi', 1], ['Hiç yazı olmadan okulun planını gösteren harita', 2], ['Gülümseyen öğretmen çizimi ve “Öğretmenlerin seni bekliyor” cümlesi', 0]])),
    ET('5. Anlatalım', dBS('sesyazim6', 'Doğru yazılmış kelimeyi seç.', 'Yarın sabah erkenden yeni okuluma [[başlayacağım|başlıycağım|başlıyacağım]]. Annem bana bir kılavuz [[hazırlayacak|hazırlıyacak|hazırlıycak]]. Şu anda kolileri [[boşaltıyorum|boşaltıyom|boşaltıyrum]]. Sanırım her şey güzel [[olacak|olcak|olıcak]].', 'Ünlü daralması yalnızca -yor ekinde yazıya geçer; -acak/-ecek ekinde geçmez.')),
    ET('6. Anlatalım', dSN('tur', 'Yeni mahalle kılavuzuna ekleyeceğin maddelerin yazı türünü belirle.', ['Betimleyici', 'Öyküleyici', 'Açıklayıcı'], [['Sokağımızın başında yaprakları kızıla dönmüş koca bir çınar durur.', 0], ['İlk gün bakkala gittim, yolda kayboldum, sonunda bir teyze beni eve getirdi.', 1], ['Mahalle pazarı çarşamba günleri kurulur; sebzeler sabah erken saatte daha tazedir.', 2], ['Fırının önünden geçerken mis gibi simit kokusu burnuma dolar.', 0]])),
    ET('Birlikte Uygulayalım', dKN('karsizit6', EMPATI, 'Metinde iki empati türü arasındaki <b>farkı</b> en açık gösteren cümle hangisidir? Önce ilişkiyi seç, sonra cümleye dokun.', ['Farklılık: akıl ile yürek', 'Benzerlik: ikisi de anlamayı sağlar', 'Sıralama', 'Tanım'], 2, '“Bilişsel empatide akıl ön plandadır; duygusal empatide ise yürek.” cümlesi farkı gösterir.')),
    ET('Birlikte Uygulayalım', dTB('karsizit6', 'Radyo ve televizyonu karşılaştır: Bilgi hangisine aittir?', ['Radyo', 'Televizyon', 'İkisi de'], [['İlk kez 1898’de denendi, buluşa 1909’da Nobel verildi.', 0], ['İlk kez 1923’te bir İskoç mucit tarafından tanıtıldı.', 1], ['Renkli yayın 1950’lerde başladı.', 1], ['Haber verir ve eğlendirir.', 2], ['Radyo tiyatrosu ve podcastlerin atasıdır.', 0], ['Kitle iletişim aracıdır.', 2]], bMET('Kim Nasıl Akıl Etmiş?', 'Radyonun öncüsü Marconi’dir. Marconi kablosuz yayını 1898’de denedi ve 1909’da Nobel ödülü aldı. Radyo tiyatroları bugünkü podcastlerin atası sayılır.', 'Televizyon ise 1923’te John Logie Baird tarafından tanıtıldı. Renkli yayınlar 1950’lerde başladı. Her ikisi de haber vermek ve eğlendirmek için kullanılan kitle iletişim araçlarıdır.'))),
    ET('Birlikte Uygulayalım', dDY('karsizit6', 'Mektup ile e-postayı karşılaştıran ifadeleri değerlendir.', [['Her ikisi de yazılı iletişim aracıdır.', true], ['Mektup da e-posta da saniyeler içinde ulaşır.', false, 'Mektup günler sürebilir.'], ['E-postanın ulaşması için internet gerekir; mektup için ise posta hizmeti gerekir.', true], ['“Oysa, fakat” gibi kelimeler bu karşılaştırmada farkları göstermek için kullanılabilir.', true]]))
  ];
  D.gorev = [{ ad: 'Görev: Yeni Sınıf Kılavuzu', bag: KILAVUZ, adimlar: [
    dKN('abartma6', KILAVUZ, 'Kılavuzda <b>abartma</b> yapılan madde hangisidir? Sanatı seç, sonra maddeye dokun.', ['Abartma', 'Kişileştirme', 'Konuşturma', 'Benzetme'], 3, '“Bir milyon kez gülmüş olacaksın” olağan dışı büyütmedir.'),
    dMC('cikarim', '“Bir kalem bin söze bedeldir.” sözüyle ne anlatılmak isteniyor?', ['Küçük bir yardım davranışı, uzun konuşmalardan daha çok dostluk kurar.', 'Kalemler çok pahalıdır.', 'Yazı yazmak konuşmaktan zordur.', 'Sınıfta kalem paylaşılmamalıdır.'], ['Doğru: yardım davranışı söze göre daha etkilidir.', 'Metne uymaz.', 'Metne uymaz.', 'Tam tersi.']),
    dGK('sozvar', 'Bir sınıfta 25 öğrenciye “Yeni bir okulda ilk gün en çok neyi yaparsın?” diye soruldu: <b>Soru sorarım 10, Gülümserim 8, Sessiz beklerim 5, Oyuna katılırım 2</b>. Grafiği oluştur.', [['Soru sorarım', 10], ['Gülümserim', 8], ['Sessiz beklerim', 5], ['Oyuna katılırım', 2]], 10, { adim: 1, birim: 'öğrenci', eksen: 'Öğrenci sayısı', basliklar: ['Yeni okulda ilk gün davranışları', 'Öğrencilerin boy ortalaması', 'Okula ulaşım süreleri'], ipz: 'Her basamak 1 öğrenci.' }),
    dMC('cikarim', 'Grafiğe göre hangi yargıya ulaşılabilir?', ['Öğrencilerin çoğu yeni ortamda iletişimi kendisi başlatır.', 'Öğrencilerin hepsi oyuna katılır.', 'Hiç kimse sessiz beklemez.', 'Gülümseyen öğrenci sayısı soru soranlardan fazladır.'], ['Doğru: soru soran ve gülümseyenler toplam 18 kişidir.', 'Yalnızca 2 kişi.', '5 kişi sessiz bekler.', '8 < 10.']),
    dAC('gecis6', 'Kılavuza bir madde ekle. Maddende en az bir <b>geçiş ifadesi</b> (üstelik, ancak, kısacası, mesela…) kullan.', [[3, 'Geçiş ifadesi', ['ustelik', 'ancak', 'fakat', 'kisacasi', 'mesela', 'ornegin', 'hatta', 'ne var ki', 'oysa', 'sonuc olarak', 'ozellikle', 'yani'], 1], [2, 'Madde içeriği', ['madde', 'sinif', 'arkadas', 'ogretmen', 'teneffus', 'okul'], 1]], 'Madde 5: Öğretmenine sorduğun her soru seni sınıfa bir adım daha yaklaştırır; üstelik derse de ilgini artırır.')
  ] }];
  D.uret = [ZOR(dRS('anafikir', '🎨 “Yeni Mahalleye Alışma Kılavuzu” metninin iletisini (sabırlı olursak yeni bir yere zamanla alışırız, komşuluk bu süreci kolaylaştırır) anlatan bir resim oluştur.', [['🏘️', 'mahalle', true], ['🤝', 'tanışma', true], ['🍪', 'komşuya ikram', true], ['📦', 'taşınma kolisi', true], ['🪟', 'perde açılan pencere', null], ['🐈', 'kedi', null], ['🚀', 'roket', false], ['🏖️', 'tatil plajı', false], ['🎮', 'oyun konsolu', false]], { zemin: ['sehir', 'koy', 'oda'], c: [[3, 'Ana fikir', ['komsu', 'alis', 'sabir', 'tanis', 'dostluk', 'zamanla'], 2]], m: 'Komşulukla yeni yere zamanla alışırız', en: 6 }))];
  D.yazmalar = [
    { baslik: '📘 Yeni Okula Alışma Kılavuzu', tur: 'bilgi', gorev: 'Okulunuza yeni gelecek bir öğrenci için 5 maddelik bir <b>alışma kılavuzu</b> yaz. Maddelerden en az biri bir duyu (işitme, tatma, koklama) ayrıntısı içersin; en az bir maddede <b>abartma</b> kullan.',
      adimlar: ['Kılavuza bir başlık koy.', 'Maddeleri numaralandır.', 'Her maddede yeni öğrenciye somut bir öneri ver.', 'Bir maddede duyu ayrıntısı, bir maddede abartma kullan.', 'Son maddeyi cesaret verici bir cümleyle bitir.'],
      plan: { soru: 'Kılavuzunda hangi konular olacak?', fikir: ['Okulun bölümleri (kantin, kütüphane)', 'Teneffüs ve zil saatleri', 'Arkadaş edinmenin yolları', 'Öğretmenlerle iletişim', 'Okulun sesleri ve kokuları', 'Kulüpler ve etkinlikler'], en: 4 },
      taslak: { min: 60, cumle: 5, kelimeler: ['Madde', 'öncelikle', 'ayrıca', 'üstelik', 'kısacası'], kelAd: 'Kılavuz ifadeleri', kelEn: 2, baslatici: ['Madde 1: ', 'Madde 2: ', 'Madde 3: '] },
      ozk: ['Maddeleri numaralandırdım.', 'Bir maddede abartma kullandım.', 'Bir maddede duyu ayrıntısı verdim.', 'Okura doğrudan seslendim.'],
      model: 'Yeni Okula Alışma Kılavuzu<br>Madde 1: Okulun girişindeki büyük panoya bak; bütün kulüplerin listesi oradadır.<br>Madde 2: Kantinin önünden geçerken taze simit kokusunu duyacaksın; teneffüste oraya uğra.<br>Madde 3: Kütüphane ikinci kattadır; üstelik orada çok sessiz bir okuma köşesi var.<br>Madde 4: İlk hafta o kadar çok yeni isim öğreneceksin ki kafan bir ansiklopedi olacak!<br>Madde 5: Kısacası korkma; bir ay sonra burayı evin gibi hissedeceksin.' },
    { baslik: '✏️ Taşınma Günü (öyküleyici)', tur: 'hikaye', gorev: 'Yeni bir yere taşınan bir çocuğun ilk gününü anlatan kısa bir <b>hikâye</b> yaz. Hikâyende serim, düğüm ve çözüm olsun; en az bir <b>kalıp ifade</b> (hoş geldiniz, kolay gelsin…) kullan.',
      adimlar: ['Serim: Kahramanı ve yeni evini tanıt.', 'Düğüm: Kahramanı zorlayan bir sorun yaşat.', 'Çözüm: Bir komşunun ya da arkadaşın yardımıyla sorunu çöz.', 'Kahramanın duygularını hissettir.'],
      plan: { soru: 'Hikâyende neler olacak?', fikir: ['Taşınma kamyonu', 'Kayıp bir eşya', 'Komşunun ikramı', 'Yeni bir arkadaş', 'Kahramanın üzüntüsü', 'Mutlu bir son'], en: 3 },
      taslak: { min: 70, cumle: 6, kelimeler: ['hoş geldiniz', 'kolay gelsin', 'ellerinize sağlık', 'hoş bulduk', 'geçmiş olsun'], kelAd: 'Kalıp ifadeler', kelEn: 1, baslatici: ['Kamyon sokağa girdiğinde', 'İlk gece', 'Ertesi sabah kapı çaldı'] },
      ozk: ['Serim, düğüm ve çözüm var.', 'Kalıp ifade kullandım.', 'Duyguları anlattım.', 'Konuşmaları doğru noktaladım.'],
      model: 'Kamyon sokağa girdiğinde Efe camdan bakıp derin bir iç çekti. Ne bir tanıdık vardı ne de bir arkadaş. İlk gece kedisi Pamuk kolilerin arasında kayboldu; Efe her yeri aradı ama bulamadı. Ertesi sabah kapı çaldı. Karşı komşunun kızı Ece, kucağında Pamuk’la gülümsüyordu:<br>— Hoş geldiniz, bu sizin mi?<br>— Hoş bulduk, çok teşekkür ederim! dedi Efe. O gün Efe’nin yeni mahalledeki ilk dostluğu başlamıştı.' }
  ];
})();
/* =====================================================================
   6. SINIF – KİTAPLA UYUMLU · TEMA 4 · METİN 2: Ekrana Bakma Bana Bak! (2. kitap s. 26–35)
   Kitap: Haydi başlayalım (göz teması, selam, gülümseme), 1. Anlayalım (ortak anahtar kelimeler),
   2. (sözlü/sözsüz selamlaşma), 3. (bölümlerin iletisi ve metin yapısı), 4. (Telefonla Konuşma Kuralları),
   6. (koşul/şart işlevli söz varlığı), 1. Anlatalım (düşünceyi geliştirme yolları), 2. (kim haklı),
   3. (hitap ve iletişim alanları), 4. (grupla öykü), 5. (haber yapısı), 6. (emojileri sınıflandırma),
   7. (özet), 8. (sıralı/kronolojik yapı)
   ===================================================================== */
Object.assign(KONULAR, {
  islevsoz6: { a: 'İşlevlerine göre söz varlığı (şart, amaç, sebep, karşıtlık, olumsuzluk, benzerlik)', g: 'Söz varlığı', kz: 'Kelime ve eklerin cümleye kattığı şart, amaç, sebep, karşıtlık, olumsuzluk ve benzerlik anlamlarını ayırt eder ve kullanır.', on: 'Cümleye “Hangi koşulda? Ne amaçla? Neden? Ama ne oldu? Neye benziyor?” sorularını sor; cevabı veren kelime ya da ek işlevini gösterir.' },
  iletisim6: { a: 'Hitap, iletişim alanları ve ben dili', g: 'Konuşma', kz: 'Konuştuğu kişiye ve ortama uygun hitap kullanır; ben dili ile duygu ve düşüncesini kırıcı olmadan ifade eder.', on: 'Konuşmadan önce “Kiminle konuşuyorum: ailem mi, öğretmenim mi, tanımadığım biri mi?” diye sor ve hitabını ona göre seç.' },
  sirali6: { a: 'Sıralı / kronolojik metin yapısı', g: 'Metin yapısı', kz: 'Olay ve bilgileri zaman ya da işlem sırasına göre düzenler; öncelik-sonralık ifadelerini kullanır.', on: '“İlk olarak, ardından, daha sonra, en son” gibi ifadeleri bul; olayları bir akış şemasına yerleştir.' }
});

KONU('islevsoz6', 'Kelimelerin görevleri: şart (koşul)', '🧩', [
  KART('Şart (koşul) işlevli söz varlığı', ['dusun', '“Hangi koşulda?” sorusunun cevabı şart bildiren ifadededir.'],
    `<p>Bir olay veya durumun gerçekleşmesini <b>başka bir olay veya duruma bağlayan</b> ifadelere <b>şart (koşul) işlevli söz varlığı</b> denir.</p>
     ${TBL(['İfade / ek', 'Örnek'], [['-sa / -se', 'Erken yat<b>arsan</b> sabah dinç uyanırsın.'], ['ise', 'Ödevin bitti <b>ise</b> dışarı çıkabilirsin.'], ['-dı mı / -di mi', 'Nisan ayı gel<b>di mi</b> burada denize girilir.'], ['-dıkça / -dikçe', 'Ekrana baktı<b>kça</b> gözlerin yoruluyor.'], ['-ınca / -ince', 'Telefonu bırak<b>ınca</b> sohbet başladı.'], ['yalnız, ki, şayet, eğer, mutlaka, şu şartla', '<b>Eğer</b> beni dinlersen, <b>şu şartla</b>: önce ödevini bitir.']])}
     ${DK('Şart ifadesini çıkarınca cümle anlamca eksik kalır: “Telefonu bırakırsan konuşalım.” → koşul ortadan kalkar.')}`,
    { t: 'sinif', q: 'Altı çizili ifade şart bildiriyor mu?', sut: ['Şart bildiriyor', 'Şart bildirmiyor'], s: [['Ekran süreni azalt<u>ırsan</u> uykun düzelir.', 0], ['Benimle konuşacak<u>san</u> telefonu bırak.', 0], ['Annem telefon<u>la</u> konuşuyor.', 1], ['Göz teması kur<u>arsan</u> karşındaki seni dinlendiğini anlar.', 0], ['Dün akşam erken<u>den</u> uyudum.', 1]] })
], KONULAR.islevsoz6);

KONU('iletisim6', 'Kime nasıl seslenirim?', '🗣️', [
  KART('Hitap ve iletişim alanları', ['mutlu', 'Aynı selam herkese aynı biçimde verilmez.'],
    `<p><b>Hitap</b>, konuştuğumuz kişiye seslenme sözüdür (Sevgili arkadaşlar, Sayın Müdürüm, Anneciğim…). Hitabı karşımızdaki kişiyle aramızdaki <b>iletişim alanına</b> göre seçeriz.</p>
     ${TBL(['İletişim alanı', 'Kimler?', 'Hitap örneği'], [['Özel alan', 'Aile bireyleri', 'Anneciğim, babacığım, abla'], ['Kişisel alan', 'Yakın arkadaşlar', 'Dostum, kanka, kardeşim'], ['Sosyal alan', 'Öğretmen, komşu, doktor', 'Öğretmenim, Ayşe Hanım, Doktor Bey'], ['Ortak (kamusal) alan', 'Tanımadığımız kişiler', 'Bakar mısınız, efendim, beyefendi / hanımefendi']])}
     ${KK('Selamlaşma kuralları', 'Küçükler büyüklere, yürüyen oturana, ortama giren içerdekilere selam verir. Göz teması ve gülümseme selamı tamamlar.')}`,
    { t: 'eslestir', q: 'Kişiyi uygun hitapla eşleştir.', c: [['Okul müdürü', 'Sayın Müdürüm'], ['Yakın arkadaşın', 'Dostum'], ['Sokakta yol soracağın tanımadığın biri', 'Bakar mısınız efendim'], ['Annen', 'Anneciğim']] })
], KONULAR.iletisim6);

KONU('sirali6', 'Sıralı / kronolojik yapı', '🧭', [
  KART('Önce, sonra, en son', ['dusun', 'Olayları zaman ya da işlem sırasına koyunca metin kendiliğinden anlaşılır.'],
    `<p><b>Sıralı / kronolojik</b> metinlerde olaylar ya da işlemler <b>oluş sırasına</b> göre anlatılır. Tarif, deney, biyografi ve gezi yazıları bu yapıyı sık kullanır.</p>
     ${TBL(['Bölüm', 'Ne bulunur?'], [['Giriş cümlesi', 'Konuyu tanıtır.'], ['Olaylar / adımlar', 'Sırayla anlatılır.'], ['Sonuç cümlesi', 'Girişle bağlantılı bir sonuç verir.']])}
     ${KK('Zaman / öncelik-sonralık ifadeleri', 'ilk olarak, önce, sonra, daha sonra, ardından, aynı anda, o esnada, bu sırada, en sonunda, yıllar sonra')}
     ${OR('<b>Gülümsemenin yolculuğu:</b> <u>Önce</u> beynimiz mutluluk hormonu salgılar. <u>Ardından</u> yüz kaslarımız kasılır. <u>Bu sırada</u> karşımızdakinin beynindeki ayna nöronlar çalışır. <u>En sonunda</u> o da gülümser.')}`,
    { t: 'sira', q: 'Telefonla konuşmanın adımlarını sıraya diz.', o: ['Kendini tanıt ve selam ver.', 'Kiminle görüşmek istediğini söyle.', 'Konuyu kısa ve açık biçimde anlat.', 'Teşekkür et ve vedalaş.'] })
], KONULAR.sirali6);

(function () {
  const D = DERS.t4m2;
  D.kart = ['islevsoz6', 'iletisim6', 'sirali6', 'dgy6', 'ozet', 'siniflama'];
  const EKRAN = bMET('Ekranın Gölgesinde', 'Uzun süre ekrana bakmak gözlerimizi kurutur, baş ağrısı yapar. Uzmanlar bu duruma “bilgisayar görme sendromu” adını veriyor.', 'Üstelik ekranların yaydığı mavi ışık, uykuyu getiren melatonin hormonunu baskılar. Bu yüzden gece geç saatte ekrana bakan çocuklar sabah yorgun uyanır.', 'Gözlerimizi korumak için her yirmi dakikada bir yirmi saniye uzağa bakmalıyız. Kısacası ekran süresini azaltmak hem gözümüze hem uykumuza iyi gelir.');
  const HABER = bMET('Teknolojiyle Yatan Uykusuz Kalkar', 'Bir araştırmada 11-14 yaş arasındaki 1.500 gencin uyku alışkanlıkları incelendi.', 'Araştırmaya göre yatmadan önceki bir saat içinde telefon kullanan gençlerin üçte biri gece en az bir kez uyanıyor. Ekranı yatak odası dışında bırakanlar ise daha derin uyuyor.', 'Uzmanlar, yatmadan bir saat önce ekranların kapatılmasını öneriyor.');
  D.etkinlik = [
    ET('🟢 Haydi Başlayalım', dSR('iletisim6', 'Biriyle tanışırken iletişimi başlatan davranışları en doğal sırasıyla diz.', ['Göz teması kurmak', 'Gülümsemek', 'Selam vermek', 'Kendini tanıtmak'])),
    ET('1. Anlayalım', dCK('anahtar', 'Üç arkadaş metni özetlemiş. Özetlerin hepsinde ortak olması gereken <b>anahtar kelimeleri</b> işaretle.', ['ekran', 'selam', 'gülümseme', 'iletişim', 'melatonin', 'asansör', 'dopamin'], [0, 1, 2, 3], ['Birinci bölümün konusu.', 'İkinci bölümün konusu.', 'Üçüncü bölümün konusu.', 'Metnin bütününü bağlayan kavram.', 'Ayrıntı.', 'Ayrıntı.', 'Ayrıntı.'])),
    ET('2. Anlayalım', dDY('iletisim6', 'Selamlaşma ile ilgili ifadeleri değerlendir.', [['Küçükler büyüklere selam verir.', true], ['Bir ortama giren kişi içeridekilerden selam bekler.', false, 'Ortama giren selam verir.'], ['Asansöre binerken içeridekilere selam vermek nezakettir.', true], ['Başımızı eğmek ya da el sallamak sözsüz selamlaşmadır.', true], ['Selam verirken telefona bakmak sorun değildir.', false, 'Göz teması selamın parçasıdır.']])),
    ET('3. Anlayalım', dES('anafikir', 'Bölümleri iletisiyle eşleştir.', [['Ekrana bakma bana bak', 'Uzun ekran süresi sağlığımızı ve ilişkilerimizi bozar.'], ['Selam ver', 'Selam, iletişimin kapısını açan ilk anahtardır.'], ['Gülümse', 'Gülümseme bulaşıcıdır; hem bizi hem çevremizi mutlu eder.']])),
    ET('3. Anlayalım', dKN('metinyapi', EKRAN, '“Ekranın Gölgesinde” metninin hangi cümlesi bir <b>sebep-sonuç</b> ilişkisini en açık biçimde gösterir? Önce ilişkiyi seç, sonra cümleye dokun.', ['Sebep: mavi ışık → sonuç: yorgun uyanmak', 'Tanım', 'Karşılaştırma', 'Öneri'], 3, '“Bu yüzden” ile mavi ışığın sonucu verilir.')),
    ET('4. Anlayalım', dSN('metinyapi', '“Telefonla Konuşma Kuralları” dinleme metnindeki cümleler hangi bölüme aittir?', ['Giriş', 'Gelişme', 'Sonuç'], [['Telefon, uzaktaki biriyle anında konuşmamızı sağlayan bir araçtır.', 0], ['Arayan kişi önce kendini tanıtmalıdır.', 1], ['Gece geç saatlerde zorunlu olmadıkça arama yapılmamalıdır.', 1], ['Kurallara uyarsak telefon iletişimi hem kolay hem kibar olur.', 2]])),
    ET('5. Anlayalım', dDY('elestiri', 'Metni “anlaşılırlık” ve “güncellik” ölçütleriyle değerlendiren yargılardan hangileri doğrudur?', [['Bölüm başlıkları konuyu açıkça gösteriyor; bu anlaşılırlığı artırır.', true], ['Ekran sağlığı bugün de önemli bir sorundur; metin günceldir.', true], ['Metindeki bilimsel terimler (melatonin, dopamin) hiç açıklanmamıştır.', false, 'Terimler metin içinde açıklanır.'], ['Metin, okuyucunun günlük hayatına dokunan örnekler verir.', true]])),
    ET('6. Anlayalım', dIS('islevsoz6', 'Şart (koşul) bildiren kelimelere dokun.', 'Nisan ayı {geldi} mi burada denize girilir. Benimle {konuşacaksan} telefonu bırak. Annem {söylerse} ekranı hemen kapatırım. Biz dün parka gittik. Ödevini {bitirince} oyun oynayabilirsin.', 'Şart bildiren ekler: -dı mı, -sa/-se, -ınca/-ince.')),
    ET('6. Anlayalım', dKS('islevsoz6', 'Ayraç içindeki fiili şart bildirecek biçimde yazarak cümleleri tamamla.', 'Telefonu yatak odasından [[çıkarırsan|çıkarırsak]] (çıkarmak) daha derin uyursun. Göz teması [[kurarsan|kurarsak|kurunca]] (kurmak) karşındaki kişi seni dinlediğini anlar. Selam [[verince|verirsen|verirsek]] (vermek) iletişim başlar.', null, 'Şart ekleri: -sa/-se (-ırsan), -ınca/-ince.')),
    ET('1. Anlatalım', dSN('dgy6', '“Dijitalsiz bir gün” konuşmasındaki cümlelerde hangi düşünceyi geliştirme yolu kullanılmış?', ['Tanımlama', 'Örnekleme', 'Sayısal veri', 'Benzetme'], [['Dijital detoks, belirli bir süre teknolojik araçlardan uzak durmaktır.', 0], ['Mesela o gün kitap okudum, bisiklet sürdüm ve ninemi ziyaret ettim.', 1], ['Bir günde ortalama 4 saat ekrana bakıyormuşum.', 2], ['Telefonum, bırakamadığım bir mıknatıs gibiydi.', 3]])),
    ET('2. Anlatalım', dAC('tartisma', 'İki kardeş bir topaç için tartışıyor: Abla “Topaç benim, ben aldım.” diyor; kardeşi “Ama sen hiç oynamıyorsun.” diyor. Sence kim haklı? Görüşünü bir gerekçeyle savun ve karşı görüşün tutarsız yönünü göster.', [[2, 'Görüş', ['bence', 'hakli', 'dusunuyorum', 'katiliyorum'], 1], [2, 'Gerekçe', ['cunku', 'cunku', 'icin', 'nedeniyle'], 1], [1, 'Karşı görüş', ['ama', 'fakat', 'ancak', 'oysa', 'hakli degil', 'tutarsiz'], 1]], 'Bence abla haklı çünkü topacı kendi harçlığıyla almış. Ancak kardeşin “oynamıyorsun” demesi sahipliği ortadan kaldırmaz; yine de abla kardeşine sırayla oynamayı önerebilir.')),
    ET('3. Anlatalım', dSN('iletisim6', 'Kişileri iletişim alanına göre sınıflandır.', ['Özel alan', 'Kişisel alan', 'Sosyal alan', 'Ortak alan'], [['Annem', 0], ['En yakın arkadaşım', 1], ['Matematik öğretmenim', 2], ['Otobüste yanımda oturan yolcu', 3], ['Kardeşim', 0], ['Mahallenin bakkalı', 2], ['Takım arkadaşım', 1], ['Parkta yol soran turist', 3]])),
    ET('5. Anlatalım', dHR('metinyapi', 'zincir', '', '“Teknolojiyle Yatan Uykusuz Kalkar” haberinin bölümlerini sıraya yerleştir.', ['Başlık=Teknolojiyle Yatan Uykusuz Kalkar', 'Giriş=1.500 gencin uyku alışkanlıkları incelendi', 'Gelişme=Yatmadan önce telefon kullananların üçte biri gece uyanıyor', 'Sonuç=Uzmanlar ekranların yatmadan bir saat önce kapatılmasını öneriyor'], ['Körle yatan şaşı kalkar', 'Gençler çok spor yapıyor'], HABER)),
    ET('5. Anlatalım', dMC('deyim', '“Teknolojiyle Yatan Uykusuz Kalkar” başlığı hangi atasözünden esinlenmiştir?', ['Körle yatan şaşı kalkar.', 'Erken kalkan yol alır.', 'Damlaya damlaya göl olur.', 'Ak akçe kara gün içindir.'], ['Doğru: “Kim ile yatarsan onun huyunu alırsın” anlamındaki atasözü.', 'Kalıbı benzemiyor.', 'İlgisiz.', 'İlgisiz.'])),
    ET('6. Anlatalım', dSN('siniflama', 'Emojileri bir ölçüte göre sınıflandır: Hangi duyguyu anlatıyor?', ['Mutluluk', 'Üzüntü', 'Şaşkınlık', 'Öfke'], [['😀', 0], ['😢', 1], ['😮', 2], ['😠', 3], ['😊', 0], ['😞', 1], ['😲', 2], ['😡', 3]])),
    ET('7. Anlayalım', dCK('ozet', 'Metni <b>yansıtan</b> cümleleri işaretle; bunlar özetin parçası olacak.', ['Uzun ekran süresi göz ve uyku sağlığını bozar.', 'Selam vermek iletişimi başlatır.', 'Gülümsemek bulaşıcıdır ve mutluluk verir.', 'Yazarın en sevdiği renk mavidir.', 'Asansörlerin hepsi aynı hızda çalışır.'], [0, 1, 2], ['Birinci bölümün özü.', 'İkinci bölümün özü.', 'Üçüncü bölümün özü.', 'Metinde böyle bir bilgi yok.', 'Metinle ilgisiz.'])),
    ET('8. Anlatalım', dSR('sirali6', '“Gülümse” bölümündeki bilgileri bir akış şemasına koyar gibi sırala.', ['Bir kişi gülümser.', 'Karşısındakinin beynindeki ayna nöronlar bu yüz ifadesini taklit eder.', 'O kişinin beyni de mutluluk hormonları salgılar.', 'İki kişi de kendini daha iyi hisseder.'])),
    ET('8. Anlatalım', dBS('sirali6', 'Sıralı yapıya uygun öncelik-sonralık ifadesini seç.', '[[İlk olarak|Sonuç olarak|Oysa]] telefonu sessize aldım. [[Ardından|Önce|Hâlbuki]] kitabımı açtım. [[Bu sırada|Kısacası|İlk olarak]] annem çay demledi. [[En sonunda|İlk olarak|Ama]] ailecek sohbet ettik.', 'İlk olarak → ardından → bu sırada → en sonunda.'))
  ];
  D.gorev = [{ ad: 'Görev: Ekran Dedektifi', bag: EKRAN, adimlar: [
    dKN('metinyapi', EKRAN, 'Metindeki <b>öneri</b> cümlesi hangisidir? Önce türünü seç, sonra cümleye dokun.', ['Öneri', 'Tanım', 'Sebep', 'Tarihsel bilgi'], 4, '“-malıyız” öneri bildirir.'),
    dGK('gorsel', 'Bir sınıfta 6. sınıf öğrencilerinin günlük ekran süreleri soruldu: <b>Pazartesi 2 saat, Çarşamba 3 saat, Cumartesi 5 saat, Pazar 4 saat</b>. Grafiği oluştur.', [['Pazartesi', 2], ['Çarşamba', 3], ['Cumartesi', 5], ['Pazar', 4]], 5, { adim: 1, birim: 'saat', eksen: 'Ekran süresi (saat)', basliklar: ['Günlere göre ortalama ekran süresi', 'Haftalık ders saatleri', 'Uyku süreleri'], ipz: 'Her basamak 1 saat.' }),
    dMC('cikarim', 'Grafiğe göre ekran süresi en çok hangi günlerde artıyor? Metne göre bu durumun olası sonucu nedir?', ['Hafta sonu; göz yorgunluğu ve uyku sorunu artabilir.', 'Pazartesi; okul başarısı artar.', 'Çarşamba; gözler dinlenir.', 'Her gün aynı; bir sonuç yoktur.'], ['Doğru: Cumartesi 5, Pazar 4 saat.', 'Pazartesi en düşük gün.', 'Metne aykırı.', 'Süreler farklı.']),
    dKS('islevsoz6', 'Bu verilere göre bir <b>şart cümlesi</b> tamamla.', 'Hafta sonu ekran süremizi [[azaltırsak|azaltırsan|azaltınca]] (azaltmak) gözlerimiz dinlenir.', null, 'Şart eki: -sa/-se.'),
    dAC('dgy6', 'Sınıfına ekran süresini azaltmak için bir öneri yaz. Önerini <b>sayısal veri</b> ve <b>örnek</b> vererek destekle.', [[2, 'Öneri', ['meli', 'mali', 'onerim', 'yapalim', 'azalt', 'birak'], 1], [2, 'Sayısal veri', ['saat', 'dakika', '~\\d'], 1], [1, 'Örnek', ['ornegin', 'mesela', 'gibi'], 1]], 'Hafta sonu ekrana günde 5 saat bakıyoruz; bunu 2 saate indirmeliyiz. Örneğin cumartesi öğleden sonra ekran yerine parkta oyun oynayabiliriz.')
  ] }];
  D.uret = [ZOR(dRS('anafikir', '🎨 “Ekrana Bakma Bana Bak!” metninin iletisini (ekranı bırakıp yüz yüze iletişim kurmak bizi mutlu eder) anlatan bir resim oluştur.', [['👀', 'göz teması', true], ['👋', 'selam', true], ['😊', 'gülümseme', true], ['📵', 'kapalı telefon', true], ['👨‍👩‍👧', 'aile sohbeti', null], ['🌳', 'park', null], ['🎮', 'oyun konsolu', false], ['📺', 'açık televizyon', false], ['🦖', 'dinozor', false]], { zemin: ['oda', 'gok', 'sinif'], c: [[3, 'Ana fikir', ['yuz yuze', 'iletisim', 'selam', 'gulumse', 'ekran', 'konus'], 2]], m: 'Ekranı bırak, yüz yüze konuş ve gülümse', en: 6 }))];
  D.yazmalar = [
    { baslik: '📰 Haberin sonunu ben yazıyorum', tur: 'haber', gorev: '“Teknolojiyle Yatan Uykusuz Kalkar” haberinin <b>sonuç bölümünü</b> kendin yaz. Haber dilini kullan: kısa, nesnel, 5N1K sorularına cevap veren cümleler.',
      adimlar: ['Haberin başlığını ve girişini oku.', 'Araştırmanın sonucunu tahmin et.', 'Uzmanların önerisini ekle.', 'Kişisel görüş katmadan nesnel yaz.'],
      plan: { soru: 'Sonuç bölümünde neler olacak?', fikir: ['Araştırmanın bulgusu', 'Bir sayısal veri', 'Uzman önerisi', 'Ailelere tavsiye', 'Bir sonraki araştırma', 'Okul için öneri'], en: 3 },
      taslak: { min: 45, cumle: 4, kelimeler: ['araştırmaya göre', 'uzmanlar', 'öneriyor', 'yüzde', 'sonuç olarak'], kelAd: 'Haber dili', kelEn: 2 },
      ozk: ['Nesnel bir dil kullandım.', 'Bir sayısal veri verdim.', 'Uzman önerisi ekledim.', 'Cümlelerim kısa ve açık.'],
      model: 'Araştırmaya göre yatmadan önce ekran kullanan gençler, kullanmayanlara göre ortalama bir saat daha geç uyuyor. Uzmanlar, telefonların yatak odası dışında şarj edilmesini öneriyor. Ayrıca ailelere akşam saatlerinde ekransız bir “sohbet saati” düzenlemeleri tavsiye ediliyor.' },
    { baslik: '✏️ Duru’nun Ekranı (grup öyküsü)', tur: 'hikaye', gorev: '“Duru’nun hayatı parmaklarının ucundaki parlak ekrandan ibaretti, ta ki o güne dek…” cümlesiyle başlayan bir <b>öykü</b> yaz. Öykünde en az bir <b>şart cümlesi</b> kullan.',
      adimlar: ['Serim: Duru’yu ve ekran alışkanlığını tanıt.', 'Düğüm: “O gün” ne oldu? (Şarj bitti, internet kesildi…)', 'Çözüm: Duru neyi fark etti?', 'Bir şart cümlesi ekle.'],
      plan: { soru: 'Öykünde neler olacak?', fikir: ['Elektrik kesintisi', 'Dedesiyle sohbet', 'Kayıp bir kitap', 'Yeni bir hobi', 'Mahalle arkadaşları', 'Fark ettiği güzellik'], en: 3 },
      taslak: { min: 70, cumle: 6, kelimeler: ['-sa', 'eğer', 'ise', '-ınca', 'ta ki'], kelAd: 'Şart ifadeleri', kelEn: 1, baslatici: ['Duru’nun hayatı parmaklarının ucundaki parlak ekrandan ibaretti, ta ki o güne dek…'] },
      ozk: ['Verilen cümleyle başladım.', 'Serim, düğüm, çözüm var.', 'Şart cümlesi kullandım.', 'Duru’nun değişimini anlattım.'],
      model: 'Duru’nun hayatı parmaklarının ucundaki parlak ekrandan ibaretti, ta ki o güne dek… Fırtına yüzünden bütün mahallede elektrik kesildi. Telefonunun şarjı da bitince Duru ne yapacağını bilemedi. Dedesi mum yaktı ve ona gençliğindeki maceraları anlatmaya başladı. Duru saatlerce dinledi, güldü, sorular sordu. Elektrik geldiğinde “Dede, her akşam bir hikâye anlatırsan telefonu bir saat kapatırım.” dedi.' }
  ];
})();
/* =====================================================================
   6. SINIF – KİTAPLA UYUMLU · TEMA 4 · METİN 3: Zeynir ve Peytin (şiir, 2. kitap s. 36–47)
   Kitap: Haydi başlayalım (kişilik-hayvan eşleme), 1. (yanlış tanımlar), 2. (Venn şeması),
   3. (bağlaçla çıkarım, ileti), 4. (uydurma kelimeler), 5. (Kavuk: problem çözme şeması),
   6. (Altın Dilli Kız: söz sanatları), 7. (masal - bilgilendirici karşılaştırma),
   1. Anlatalım (sebep işlevli söz varlığı), 2. (arkadaşlığa zarar veren düşünce), 3-4. (planlama, prova),
   5. (amaç işlevli söz varlığı), 6. (örtük ifadeler, atasözü), 7. (ben dili / sen dili), 8-9. (yazı, şaire mesaj)
   Not: Şiirin kendisi telif nedeniyle alınmamış; şiirin konusu özgün cümlelerle aktarılmıştır.
   ===================================================================== */
Object.assign(KONULAR, {
  bendili6: { a: 'Ben dili ve sen dili', g: 'Konuşma', kz: 'Duygu ve düşüncelerini suçlamadan, ben dili ile ifade eder.', on: '“Sen hep…” diye başlayan cümleyi “Ben … olunca … hissediyorum.” biçimine çevir.' },
  masal6: { a: 'Masal ve bilgilendirici metin farkı', g: 'Metin türü', kz: 'Masalın özelliklerini (tekerleme, belirsiz yer-zaman, olağanüstülük) bilgilendirici metinle karşılaştırır.', on: 'Metinde “Evvel zaman içinde” gibi bir tekerleme, konuşan hayvanlar ya da sihir var mı? Varsa masaldır.' }
});
KONU_EKLE('islevsoz6', [
  KART('Sebep işlevli söz varlığı', ['dusun', '“Neden?” sorusunun cevabını veren kelime ve ekler sebep bildirir.'],
    `${TBL(['İfade / ek', 'Örnek'], [['çünkü', 'Peytin itiraz etti <b>çünkü</b> Zeynir hep “evet” diyordu.'], ['bu yüzden, bu nedenle', 'İkisi de inatçıydı; <b>bu yüzden</b> anlaşamıyorlardı.'], ['-dığı için / -diği için', 'Söz dinle<b>mediği için</b> cezalandırıldı.'], ['-den dolayı, -den ötürü', 'Yağmur<b>dan dolayı</b> maç ertelendi.'], ['için (sebep)', 'Hasta olduğu <b>için</b> okula gelmedi.'], ['-ınca / -ince (sebep-zaman)', 'Arkadaşını görü<b>nce</b> sevindi.']])}
     ${DK('“için” iki işlevli olabilir: “Hasta olduğu <b>için</b>” (sebep) ↔ “Kazanmak <b>için</b> çalıştı” (amaç). Cümleye “Neden?” mi “Ne amaçla?” mı sorusunu sorduğuna bak.')}`,
    { t: 'sinif', q: 'Altı çizili ifade sebep mi, amaç mı bildiriyor?', sut: ['Sebep', 'Amaç'], s: [['Yorulduğu <u>için</u> erken uyudu.', 0], ['Barışmak <u>için</u> özür diledi.', 1], ['Arkadaşını anlamak <u>amacıyla</u> onu dinledi.', 1], ['Uzlaşmadıkları <u>için</u> oyun bozuldu.', 0], ['Orta yolu bulmak <u>üzere</u> konuştular.', 1], ['Rüzgâr<u>dan dolayı</u> uçurtma yükseldi.', 0]] }),
  KART('Amaç işlevli söz varlığı', ['mutlu', '“Ne amaçla? Niçin?” sorusunun cevabı amaç bildirir.'],
    `${TBL(['İfade / ek', 'Örnek'], [['-mak için / -mek için', 'Etkili iletişim kur<b>mak için</b> karşımızdakini dinlemeliyiz.'], ['-maya / -meye', 'Arkadaşını görme<b>ye</b> gitti.'], ['diye', 'Uyanmasın <b>diye</b> sessiz yürüdü.'], ['-mak üzere', 'Sorunu çöz<b>mek üzere</b> toplandılar.'], ['-ma amacıyla', 'Anlaşma<b>yı sağlama amacıyla</b> konuştular.']])}
     ${OZ('Amaç cümlelerinde iş henüz gerçekleşmemiştir; yapılan iş başka bir şeyi elde etmek içindir.')}`,
    { t: 'bosluk', q: 'Amaç bildiren uygun ifadeyi seç.', metin: 'Zeynir ile Peytin anlaşmak [[için|çünkü|dolayı]] orta yolu aradılar. Annesi uyanmasın [[diye|için de|ama]] parmak uçlarında yürüdü. Sorunu konuşmak [[üzere|dolayı|ama]] bir araya geldiler.', x: 'Amaç ifadeleri: için, diye, üzere.' })
]);

KONU('bendili6', 'Ben dili, sen dili', '💬', [
  KART('Suçlamadan anlatmak', ['dusun', 'Duygunu anlatırken parmağını karşındakine değil, kendi kalbine çevir.'],
    `${TBL(['', 'Sen dili', 'Ben dili'], [['Nasıldır?', 'Duyguyu suçlayıcı biçimde aktarır.', 'Kişinin hissettiği duygu ve düşünceyi karşısındakine kırıcı olmadan ifade eder.'], ['Örnek', '“Çok kabasın!”', '“Kaba davranman beni üzüyor.”'], ['Örnek', '“Hep gürültü yapıyorsun.”', '“Gürültü olduğunda derse odaklanamıyorum.”'], ['Sonuç', 'Karşımızdaki savunmaya geçer, tartışma büyür.', 'Karşımızdaki bizi anlar, çözüm kolaylaşır.']])}
     ${KK('Ben dili formülü', 'Davranış (… olduğunda) + Duygu (kendimi … hissediyorum) + İstek (… yaparsan sevinirim).')}`,
    { t: 'sinif', q: 'Cümle ben dili mi, sen dili mi?', sut: ['Ben dili', 'Sen dili'], s: [['Sözümü kestiğinde düşüncemi anlatamıyorum.', 0], ['Hep sen konuşuyorsun!', 1], ['Eşyalarım izinsiz alınınca üzülüyorum.', 0], ['Sen zaten hiç dinlemezsin.', 1], ['Geç kaldığında seni merak ediyorum.', 0]] })
], KONULAR.bendili6);

KONU('masal6', 'Masal mı, bilgilendirici metin mi?', '🧚', [
  KART('Masalın kimlik kartı', ['mutlu', '“Evvel zaman içinde, kalbur saman içinde…” diye başlayınca masal kapısı açılır.'],
    `${TBL(['Özellik', 'Masal', 'Bilgilendirici metin'], [['Başlangıç', 'Tekerleme ile başlar.', 'Konuyu doğrudan tanıtır.'], ['Yer ve zaman', 'Belirsizdir (bir varmış bir yokmuş).', 'Bellidir, gerçektir.'], ['Olaylar', 'Hayal ürünü, olağanüstü.', 'Gerçek, kanıtlanabilir.'], ['Kahramanlar', 'Dev, peri, konuşan hayvanlar…', 'Gerçek kişiler ya da hiç kahraman yok.'], ['Dil', 'Söz sanatları bolca kullanılır.', 'Açık, nesnel, terim kullanılır.'], ['Amaç', 'Eğlendirmek, öğüt vermek', 'Bilgi vermek']])}`,
    { t: 'sinif', q: 'Özellik masala mı, bilgilendirici metne mi ait?', sut: ['Masal', 'Bilgilendirici', 'İkisinde de olabilir'], s: [['Kahraman dile gelen bir kuştur.', 0], ['Telefonla konuşma kuralları maddeler hâlinde verilir.', 1], ['Bir iletisi (mesajı) vardır.', 2], ['“Az gittik, uz gittik” diye başlar.', 0], ['Bilgiler kaynaklarla desteklenir.', 1]] })
], KONULAR.masal6);

(function () {
  const D = DERS.t4m3;
  D.kart = ['islevsoz6', 'bendili6', 'masal6', 'karsilastirma6', 'problemcozum6', 'sanat6'];
  const IKI = bMET('İki İnatçı Arkadaş', 'Siyah benekli bir kedi ile beyaz lekeli bir kedi aynı bahçede yaşarmış. Biri “evet” dese öteki hemen “hayır” dermiş.', 'Bir gün bahçeye bir kâse süt bırakılmış. İkisi de önce kendisinin içmesi gerektiğinde diretmiş. Tartışırken süt soğumuş, kâseyi bir serçe devirmiş.', 'Kediler birbirine bakmış ve gülmüşler. O günden sonra her şeyi yarı yarıya paylaşmaya, birinin “evet”iyle ötekinin “hayır”ını birleştirip orta yolu bulmaya karar vermişler.');
  const KAVUK = bMET('Kavuğun Hikâyesi', 'Bir köylü, eline geçen yabancı dildeki bir mektubu okutmak için Nasreddin Hoca’ya gelmiş. Hoca mektubu okuyamamış.', 'Köylü kızmış: “Başında bu koca kavuk var, bir mektup okuyamıyor musun?” demiş.', 'Hoca kavuğunu çıkarıp köylünün başına koymuş: “Buyur, iş kavuktaysa sen oku!” demiş.');
  D.etkinlik = [
    ET('🟢 Haydi Başlayalım', dES('sanat6', 'Kişilik özelliklerini halk arasında simgelendiği hayvanla eşleştir.', [['İnatçılık', 'keçi'], ['Bilgelik', 'baykuş'], ['Sinsilik', 'tilki'], ['Çalışkanlık', 'karınca'], ['Sadakat', 'köpek']])),
    ET('1. Anlayalım', dDY('kelimeanlam', 'Şiirdeki kelimeler için verilen tanımlardan hangileri <b>doğrudur</b>? (Yanlışları TDK ile kontrol et.)', [['benek: küçük leke', true], ['bilgelik: kitapların dizildiği raf', false, 'Bilgelik, bilgili ve olgun olma durumudur.'], ['sinsi: kötü niyetini gizleyen', true], ['orta yolu bulmak: iki uç arasında uzlaşmak', true], ['birleştirmek: bir şeyi parçalara ayırmak', false, 'Tam tersi: parçaları bir araya getirmektir.']])),
    ET('2. Anlayalım', dTB('karsilastirma6', 'Şiirdeki iki kediyi karşılaştır: Özellik hangisine aittir?', ['Zeynir', 'Peytin', 'İkisi de'], [['Siyah, beyaz benekli', 0], ['Beyaz, siyah lekeli', 1], ['İnatçı', 2], ['Kedi', 2], ['Sonunda orta yolu bulur', 2]], null, 'Şiirde iki kedinin rengi farklı, inatları ise ortaktır.')),
    ET('3. Anlayalım', dES('cikarim', 'Bağlaçtan sonra gelen çıkarımı tamamla.', [['Farklı renklerde olsalar da dost kaldılar. Demek ki', 'farklılıklar arkadaşlığı engellemez.'], ['Her biri kendine özgüydü. Yani', 'bireysel farklılıklar bizi özel kılar.'], ['Uzlaştılar çünkü', 'birbirlerinin fikrine değer verdiler.'], ['Ayrı ayrı zayıftılar; oysaki', 'birlikte güçlüydüler.']])),
    ET('3. Anlayalım', dMC('anafikir', 'Şiirin iletisi aşağıdakilerden hangisidir?', ['Farklı düşünenler birbirini dinlerse orta yolu bulabilir.', 'Kediler süt içmeyi sever.', 'İnatçı olmak her zaman kazandırır.', 'Benekli kediler lekeli kedilerden akıllıdır.'], ['Doğru: şiir uzlaşmayı anlatır.', 'Ayrıntı bile değil.', 'Şiir tam tersini gösterir.', 'Böyle bir yargı yok.'])),
    ET('4. Anlayalım', dSN('turetme', 'Şiirdeki uydurma kelimeler nasıl oluşturulmuş?', ['İki kelimenin birleşmesi', 'Türkçede gerçekten var'], [['evyır (evet + hayır)', 0], ['hayet (hayır + evet)', 0], ['zeytin', 1], ['Zeynir (zeytin + peynir)', 0], ['peynir', 1], ['Peytin (peynir + zeytin)', 0]])),
    ET('4. Anlayalım', dAC('turetme', 'Şairin uydurma kelimeler kullanması şiiri anlamayı zorlaştırdı mı yoksa eğlenceli mi yaptı? Görüşünü bir gerekçeyle yaz.', [[2, 'Görüş', ['zorlas', 'eglenceli', 'kolay', 'guzel', 'komik', 'ilginc', 'bence'], 1], [3, 'Gerekçe', ['cunku', 'icin', 'nedeniyle', 'birlestir', 'evet', 'hayir', 'zeytin', 'peynir'], 1]], 'Bence uydurma kelimeler şiiri eğlenceli yaptı çünkü “evyır” kelimesi “evet” ile “hayır”ı birleştirerek kedilerin uzlaşmasını tek kelimede gösteriyor.')),
    ET('5. Anlayalım', dHR('problemcozum6', 'zincir', '', '“Kavuk” hikâyesini problem çözme şemasına yerleştir.', ['Problem=Köylü, mektubu okuyamayan Hoca’ya kızar', 'Sebep=Kavuk takanın her şeyi bileceğini sanır', 'Hoca’nın çözümü=Kavuğu köylünün başına koyar', 'İleti=Bilgi kılık kıyafette değil, kişinin kendisindedir'], ['Hoca mektubu okur', 'Kavuk çok pahalıdır'], KAVUK)),
    ET('6. Anlayalım', dSN('sanat6', '“Altın Dilli Kız” masalından alınan cümlelerdeki söz sanatını belirle.', ['Kişileştirme', 'Benzetme', 'Abartma', 'Konuşturma'], [['Ay, kızın penceresine boynunu bükerek baktı.', 0], ['Kızın sesi bülbül gibi tatlıydı.', 1], ['Kız öyle güzel konuşurdu ki taşlar bile dile gelirdi.', 2], ['Rüzgâr kıza: “Korkma, seni dağların ardına taşırım.” dedi.', 3]])),
    ET('6. Anlayalım', dCK('sanat6', 'Söz sanatlarının masala katkısı nelerdir? İşaretle.', ['Anlatımı etkileyici yapar.', 'Hayal gücünü harekete geçirir.', 'Az sözle çok şey anlatır.', 'Masalı bilimsel bir rapora dönüştürür.', 'Okuru masaldan uzaklaştırır.'], [0, 1, 2], ['Doğru.', 'Doğru.', 'Doğru.', 'Masal bilimsel rapor değildir.', 'Tam tersi.'])),
    ET('7. Anlayalım', dTB('masal6', 'Özellik hangi metne aittir?', ['Telefonla Konuşma Kuralları', 'Altın Dilli Kız', 'İkisi de'], [['Tekerleme ile başlar.', 1], ['Bilgi verir, kurallar sıralar.', 0], ['Yer ve zaman belirsizdir.', 1], ['Bir iletisi vardır.', 2], ['Olağanüstü kahramanlar vardır.', 1], ['Gerçek hayattan bir konuyu ele alır.', 0]])),
    ET('1. Anlatalım', dIS('islevsoz6', '“Teknoloji sosyal ilişkileri etkiliyor mu?” münazarasından alınan cümlelerde <b>sebep</b> bildiren ifadelere dokun.', 'Teknoloji ilişkileri olumsuz etkiliyor {çünkü} yüz yüze konuşmayı azaltıyor. Uzaktaki dedemle görüntülü konuştuğum {için} onu daha az özlüyorum. Ekran başında çok kaldığımızdan {dolayı} arkadaşlarımızla az buluşuyoruz. {Bu} {yüzden} süre sınırı koymalıyız.', 'Sebep ifadeleri: çünkü, için, -dan dolayı, bu yüzden.')),
    ET('2. Anlatalım', dSR('problemcozum6', '“Hep benim dediğim olsun!” düşüncesinin arkadaşlığa zararını çözmek için adımları sıraya diz.', ['Problemi tanımla: Bir arkadaş hep kendi istediği oyunu dayatıyor.', 'Problemi özetle: Diğerleri sıkılıp oyundan ayrılıyor.', 'Alternatif çözümler üret: sırayla seçmek, kura çekmek, oylama yapmak.', 'Sonucu değerlendir: Oylama herkesi mutlu etti mi?'])),
    ET('5. Anlatalım', dKS('islevsoz6', 'Cümleleri <b>amaç</b> bildiren ifadelerle tamamla.', 'Etkili iletişim [[kurmak için|kurmak amacıyla|kurmak üzere]] karşımızdakini dinlemeliyiz. Kardeşim uyanmasın [[diye]] sessiz konuştum. Sorunu [[çözmek üzere|çözmek için|çözmek amacıyla]] toplandık.', null, 'Amaç: -mak için, diye, -mak üzere, -ma amacıyla.')),
    ET('6. Anlatalım', dMC('deyim', 'Zeynir, arkadaşı Simit’in kırıldığını görünce ona “<b>Tatlı dil yılanı deliğinden çıkarır.</b>” diyor. Bu atasözüyle örtük olarak ne anlatmak istiyor?', ['Güzel ve nazik konuşmak, en zor kişileri bile yumuşatır.', 'Yılanlar tatlı yiyecekleri sever.', 'Kızgın olduğumuzda yüksek sesle konuşmalıyız.', 'Hiç konuşmamak en iyisidir.'], ['Doğru: atasözünün mecaz anlamı.', 'Gerçek anlamıyla düşünülmez.', 'Atasözüne aykırı.', 'Atasözüne aykırı.'])),
    ET('7. Anlatalım', dES('bendili6', 'Sen dili cümlelerini ben dili karşılıklarıyla eşleştir.', [['Çok kabasın!', 'Kaba davrandığında üzülüyorum.'], ['Çok gürültü yapıyorsun.', 'Gürültü olduğunda derse odaklanamıyorum.'], ['Hep geç kalıyorsun!', 'Geç kaldığında seni merak ediyorum.'], ['Eşyalarımı karıştırıyorsun.', 'Eşyalarım izinsiz alınınca kendimi rahatsız hissediyorum.']])),
    ET('7. Anlatalım', dAC('bendili6', 'Arkadaşın film izlerken sürekli telefonla konuşuyor. Ona durumu <b>ben dili</b> ile anlatan iki cümle yaz.', [[3, 'Ben dili', ['ben', 'hissediyorum', 'uzuluyorum', 'odaklanamiyorum', 'rahatsiz', 'anlayamiyorum', 'kaciriyorum', 'uzuyor'], 2], [2, 'Durum', ['telefon', 'film', 'konus'], 1]], 'Film izlerken telefonla konuştuğunda konuyu kaçırıyorum. Bu yüzden kendimi rahatsız hissediyorum; telefonunu sessize alırsan çok sevinirim.'))
  ];
  D.gorev = [{ ad: 'Görev: Orta Yolu Bul', bag: IKI, adimlar: [
    dKN('problemcozum6', IKI, 'Hikâyedeki <b>çözüm</b> hangi cümlede yer alıyor? Önce bölümü seç, sonra cümleye dokun.', ['Çözüm', 'Problem', 'Problemin sonucu', 'Tanıtım'], 2, 'Son paragraf orta yolu bulmalarını anlatır.'),
    dSN('islevsoz6', 'Hikâyedeki ifadelerin işlevini belirle.', ['Sebep', 'Amaç', 'Karşıtlık'], [['Tartıştıkları için süt soğudu.', 0], ['Orta yolu bulmak için konuştular.', 1], ['Biri evet derdi, oysa öteki hayır derdi.', 2], ['Süt soğuduğundan serçe kâseyi devirebildi.', 0], ['Barışmak üzere bir araya geldiler.', 1]]),
    dGK('problemcozum6', 'Sınıfta “Anlaşmazlıkta en çok hangi yolu kullanırsın?” sorusuna 24 öğrenci cevap verdi: <b>Konuşarak uzlaşırım 12, Oylama yaparız 6, Kura çekeriz 4, Küserim 2</b>. Grafiği oluştur.', [['Konuşarak uzlaşırım', 12], ['Oylama yaparız', 6], ['Kura çekeriz', 4], ['Küserim', 2]], 12, { adim: 2, birim: 'öğrenci', eksen: 'Öğrenci sayısı', basliklar: ['Anlaşmazlıkları çözme yolları', 'En sevilen kedi renkleri', 'Okulda içilen süt miktarı'], ipz: 'Bir basamak 2 öğrenci.' }),
    dMC('cikarim', 'Grafiğe göre sınıfın yarısı hangi yolu seçiyor? Bu yol şiirin iletisine uygun mu?', ['Konuşarak uzlaşmak; evet, şiir de orta yolu anlatır.', 'Küsmek; evet, şiir küsmeyi önerir.', 'Kura çekmek; hayır, şiirde kura yoktur.', 'Oylama; evet, şiirde oylama yapılır.'], ['Doğru: 24’ün yarısı 12.', '2 öğrenci; şiire aykırı.', '4 öğrenci.', '6 öğrenci; şiirde oylama yok.']),
    dAC('bendili6', 'Kedilerden birine, tartışmayı bitirmek için <b>ben dili</b> ile bir öneri yazdır.', [[3, 'Ben dili', ['ben', 'hissediyorum', 'uzuluyorum', 'istiyorum', 'sevinirim', 'mutlu olurum'], 2], [2, 'Öneri', ['paylas', 'yarı', 'yari', 'birlikte', 'orta yol', 'sirayla'], 1]], 'Tartıştığımızda ikimiz de üzülüyoruz. Sütü yarı yarıya paylaşırsak ben çok mutlu olurum.')
  ] }];
  D.uret = [ZOR(dRS('anafikir', '🎨 “Zeynir ve Peytin” şiirinin iletisini (farklılıklar arkadaşlığa engel değildir, orta yolu bulmak birleştirir) anlatan bir resim oluştur.', [['🐈‍⬛', 'siyah benekli kedi', true], ['🐈', 'beyaz lekeli kedi', true], ['🤝', 'uzlaşma', true], ['🫒', 'zeytin', null], ['🧀', 'peynir', null], ['🥛', 'paylaşılan süt', null], ['⚔️', 'kılıç', false], ['🌋', 'yanardağ', false], ['🚓', 'polis arabası', false]], { zemin: ['koy', 'oda', 'gok'], c: [[3, 'Ana fikir', ['orta yol', 'uzlas', 'farklilik', 'birlikte', 'arkadas', 'dost'], 2]], m: 'Farklıyız ama birlikte orta yolu buluruz', en: 6 }))];
  D.yazmalar = [
    { baslik: '🐾 İki Arkadaşın Şiiri', tur: 'siir', gorev: 'Birbirine benzemeyen iki varlığın (kalem-silgi, güneş-ay, çay-şeker…) arkadaşlığını anlatan iki dörtlükten oluşan bir <b>şiir</b> yaz. En az bir uydurma kelime ya da bir <b>kişileştirme</b> kullan.',
      adimlar: ['İki farklı varlık seç.', 'Birinci dörtlükte farklarını anlat.', 'İkinci dörtlükte nasıl uzlaştıklarını anlat.', 'Uyak yakalamaya çalış.'],
      plan: { soru: 'Şiirinde neler olacak?', fikir: ['İki farklı varlık', 'Farkları', 'Bir anlaşmazlık', 'Uzlaşma', 'Uydurma bir kelime', 'Kişileştirme'], en: 3 },
      taslak: { min: 30, cumle: 2, kelimeler: ['ama', 'birlikte', 'orta', 'dost', 'arkadaş'], kelAd: 'Uzlaşma kelimeleri', kelEn: 1 },
      ozk: ['İki dörtlük yazdım.', 'Varlıkların farkını gösterdim.', 'Bir söz sanatı kullandım.', 'Uyak yakaladım.'],
      model: 'Kalem yazar, silgi siler<br>Kalem kızar, silgi güler<br>Biri çizer, biri bozar<br>Defter onlara söz yazar<br><br>Bir gün dediler: “Haydi gel,<br>Ortak olsun bu güzel el!”<br>Kalem yazdı, silgi düzeltti<br>Kalsil oldu, işler bitti!' },
    { baslik: '💬 Zeynir’den Simit’e (diyalog)', tur: 'tiyatro', gorev: 'Zeynir, arkadaşı Simit’in kendisine kırıldığını fark ediyor. Aralarında geçen kısa bir <b>diyalog</b> yaz. Zeynir <b>ben dili</b> kullansın ve bir atasözü söylesin.',
      adimlar: ['Kişileri yaz.', 'Simit neden kırıldığını anlatsın.', 'Zeynir ben diliyle özür dilesin.', 'Bir atasözüyle barışsınlar.'],
      plan: { soru: 'Diyalogda neler olacak?', fikir: ['Kırgınlığın sebebi', 'Ben dili', 'Özür', 'Atasözü', 'Barışma', 'Ortak bir plan'], en: 3 },
      taslak: { min: 45, cumle: 4, kelimeler: ['ZEYNİR:', 'SİMİT:', 'hissediyorum', 'üzgünüm'], kelAd: 'Diyalog ve ben dili', kelEn: 2, baslatici: ['ZEYNİR: ', 'SİMİT: '] },
      ozk: ['Kişi adlarını iki noktayla yazdım.', 'Ben dili kullandım.', 'Bir atasözü kullandım.', 'Diyalog barışla bitti.'],
      model: 'SİMİT: (somurtarak) Dün oyunda bana hiç sıra vermedin.<br>ZEYNİR: Haklısın. Seni üzdüğümü fark edince ben de çok üzüldüm.<br>SİMİT: Ben de kendimi dışlanmış hissettim.<br>ZEYNİR: Tatlı dil yılanı deliğinden çıkarır derler; özür dilerim. Bugün ilk sıra senin!<br>SİMİT: (gülerek) O zaman haydi oynayalım!' }
  ];
})();
/* =====================================================================
   6. SINIF – KİTAPLA UYUMLU · TEMA 4 · METİN 4: Gündelik Hayatın Bilimi (dinleme/izleme, 2. kitap s. 48–56)
   Kitap: Haydi başlayalım (Mars’ta iletişim, harfin evrimi, emojiden cümle), 1. Anlayalım (bölüm tablosu),
   2. (iletişim sistemleri sıralaması, ters yazılmış şifre), 3. (güvercin işe yarar mı), 4. (sahnedeki problem),
   5. (mizahi ögeler), 1. Anlatalım (beden dili kodlaması), 2. (ters kelime toplumu), 3. (kitle iletişim tarihi),
   4. (altı düşünme ayakkabısı), 5. (karşıtlık işlevli söz varlığı), 6. (yabancı kelimeler), 7. (iletişim engelleri),
   8. (hayal gücü yazısı); Okumak gibisi yok: Sokrates’in Sözü; Üretmek: kamu spotu; Haydi bitirelim
   ===================================================================== */
Object.assign(KONULAR, {
  mizah6: { a: 'Mizahi ögeler', g: 'Anlam', kz: 'Metindeki mizahi ögeleri bulur, mizahın anlatıma katkısını açıklar.', on: 'Seni gülümseten yeri bul; sonra nedenini sor: beklenmedik bir son mu, abartma mı, kelime oyunu mu?' },
  kodlama6: { a: 'İletişimde kodlama (simge, harf, işaret)', g: 'Anlam', kz: 'İletişimin geçmişten bugüne kodlama sistemlerini sıralar; basit şifreleri çözer ve oluşturur.', on: 'Bir şifreyi çözerken önce kuralı bul (ters yazma, harf kaydırma, sayı karşılığı), sonra bütün kelimelere uygula.' }
});
KONU_EKLE('islevsoz6', [
  KART('Karşıtlık (zıtlık) işlevli söz varlığı', ['dusun', 'Beklenenin tersi bir durum anlatılıyorsa karşıtlık vardır.'],
    `${TBL(['İfade', 'Örnek'], [['ama, fakat, lakin, ancak', 'Mors alfabesini öğrenmek istedim <b>ama</b> çok zor geldi.'], ['hâlbuki, oysa, oysaki', 'Güvercinle mektup gönderdi; <b>hâlbuki</b> telefonu vardı.'], ['aslında', 'Zor görünüyor; <b>aslında</b> çok kolay.'], ['-dığı hâlde, -masına rağmen', 'Yağmur yağ<b>masına rağmen</b> duman işareti verdiler.'], ['yoksa', 'Mesaj mı attın, <b>yoksa</b> aradın mı?']])}
     ${DK('Karşıtlık ifadesinden sonra gelen bölüm genellikle cümlenin <b>asıl vurgulanan</b> düşüncesidir.')}`,
    { t: 'bosluk', q: 'Uygun karşıtlık ifadesini seç.', metin: 'Pembetüy güvercinini gönderdi; [[hâlbuki|çünkü|için]] telefonla arayabilirdi. Duman işaretini görmek kolaydır [[ama|bu yüzden|diye]] rüzgârda dağılır. Mors kodu karışık görünüyor; [[aslında|için|diye]] yalnızca kısa ve uzun sinyallerden oluşur.', x: 'Karşıtlık: hâlbuki, ama, aslında.' })
]);

KONU('kodlama6', 'İletişimin şifreleri', '🔐', [
  KART('Mağaradan bilgisayara', ['mutlu', 'İnsanlar binlerce yıldır mesajlarını bir koda dönüştürerek iletir.'],
    `${TBL(['Dönem', 'Kodlama sistemi', 'Nasıl çalışır?'], [['Çok eski çağlar', 'Mağara resimleri, hiyeroglif', 'Resimler ve simgeler anlam taşır.'], ['İlk Çağ', 'Duman işaretleri', 'Kısa-uzun duman bulutları haber verir.'], ['Alfabeler', 'Harfler', 'Her ses bir işaretle gösterilir (öküz başı resmi → alfa → A).'], ['19. yüzyıl', 'Mors alfabesi', 'Kısa (•) ve uzun (—) sinyaller harfleri oluşturur.'], ['Günümüz', 'İkili kod (0-1)', 'Bilgisayar her harfi 0 ve 1’lerle saklar: A = 0100 0001.']])}
     ${KK('Şifre çözme ipucu', 'Önce şifrenin kuralını bul: Kelimeler ters mi yazılmış? Harfler kaydırılmış mı? Kuralı bulunca bütün metne uygula.')}`,
    { t: 'sira', q: 'İletişimde kodlama sistemlerini eskiden yeniye sırala.', o: ['Mağara duvarındaki hiyeroglifler', 'Duman işaretleri', 'Taşa yazılan harfler', 'Mors alfabesi', 'Bilgisayardaki 0-1 kodları'] })
], KONULAR.kodlama6);

KONU('mizah6', 'Mizahi ögeler', '😄', [
  KART('Mizah nasıl doğar?', ['mutlu', 'Mizah, okuru güldürürken düşündürür de.'],
    `${TBL(['Mizah kaynağı', 'Örnek'], [['Beklenmedik durum', 'Güvercinin “çevrim içi” olması'], ['Abartma', 'Dumanla haberleşirken bütün perdelerin sararması'], ['Kelime oyunu', 'Mors kodundan melodi besteleyen kahraman'], ['Zamana uymayan ögeler', 'Mağara adamının akıllı telefon araması']])}
     ${KK('Anlatıma katkısı', 'İlgiyi canlı tutar, bilgiyi akılda kalıcı yapar, ağır konuları hafifletir, okuru düşündürür.')}`,
    { t: 'mc', q: 'Aşağıdakilerden hangisi mizahi bir ögedir?', o: ['Posta güvercininin “Mesajın okundu, iki mavi tık!” demesi', 'Güvercinlerin eskiden mektup taşıması', 'Mors alfabesinin kısa ve uzun sinyallerden oluşması', 'Bilgisayarların 0 ve 1 kullanması'], ox: ['Doğru: eski ile yeninin beklenmedik birleşimi güldürür.', 'Tarihsel bilgi.', 'Bilgi.', 'Bilgi.'] })
], KONULAR.mizah6);

(function () {
  const D = DERS.t4m4;
  D.kart = ['kodlama6', 'mizah6', 'islevsoz6', 'yabanci', 'problemcozum6'];
  const GUVERCIN = bMET('Kanatlı Postacılar', 'Posta güvercinleri yüzyıllarca mektup taşıdı. Bu kuşlar yuvalarından yüzlerce kilometre uzağa götürülseler bile evlerinin yolunu bulabilir.', 'Bilim insanlarına göre güvercinler yön bulmak için güneşi, Dünya’nın manyetik alanını ve hatta kokuları kullanır.', 'Bugün mektuplarımızı saniyeler içinde e-postayla gönderiyoruz; ancak kanatlı postacıların yön bulma yeteneği hâlâ bilim insanlarının ilgisini çekiyor.');
  D.etkinlik = [
    ET('🟢 Haydi Başlayalım', dMC('kodlama6', 'Mars’ta dilimizi bilmeyen bir canlıyla ilk iletişimi kurmak için hangisi <b>en uygun</b> yoldur?', ['Resim ve simgeler çizmek', 'Uzun bir Türkçe mektup yazmak', 'Hızlı hızlı konuşmak', 'Telefonla aramak'], ['Doğru: resimler dil bilmeden anlaşılabilir; ilk insanlar da böyle yaptı.', 'Dilimizi bilmiyor.', 'Dilimizi bilmiyor.', 'Ortak bir araç yok.'])),
    ET('🟢 Haydi Başlayalım', dSR('kodlama6', '“A” harfinin binlerce yıllık yolculuğunu sırala.', ['Öküz başı resmi', 'Alfa harfi', 'A harfi', '0100 0001 (bilgisayar kodu)'])),
    ET('🟢 Haydi Başlayalım', dMC('kodlama6', '📱 ➡️ 👵 ❤️ 🎂 Bu emoji dizisini en iyi anlatan cümle hangisidir?', ['Ninemi telefonla arayıp doğum gününü sevgiyle kutladım.', 'Telefonum bozuldu, ninem pasta yaptı.', 'Ninem bana telefon aldı.', 'Pastayı telefonla sipariş ettim.'], ['Doğru: arama, nine, sevgi ve doğum günü.', 'Kalp ve yön oku uyuşmuyor.', 'Yön ninenin tersine.', 'Nine ve kalp yer almıyor.'])),
    ET('1. Anlayalım', dES('metinyapi', 'İzleme içeriğinin bölümlerini içerikleriyle eşleştir.', [['Giriş', 'İnsanların her çağda haberleşme ihtiyacı duyduğu söylenir.'], ['Gelişme', 'Mağara resimlerinden Mors alfabesine ve 0-1 koduna kadar kodlama sistemleri anlatılır.'], ['Sonuç', 'Bugünkü emojilerin de eski simgeler gibi bir kodlama olduğu vurgulanır.']])),
    ET('2. Anlayalım', dSR('kodlama6', 'İçerikte anlatılan iletişim sistemlerini gelişim sırasına göre diz.', ['Mağara duvarlarındaki hiyeroglif yazılar', 'Kısa ve uzun duman bulutları', 'Taşa yazılan sembol harfler', 'Mors alfabesi', '1 ve 0’lardan oluşan ikili kod'])),
    ET('2. Anlayalım', dKS('kodlama6', '🔐 Şifreyi çöz! Her kelime <b>tersten</b> yazılmış. Doğru kelimeleri yaz.', '<b>ikse</b> → [[eski]] · <b>ralamağ</b> → [[mağara]] · <b>ralabafla</b> → [[alfabe]]', null, 'Kural: Kelimeleri sondan başa doğru oku.')),
    ET('2. Anlayalım', dMC('anafikir', '“Eski devirlerde mağara duvarlarına işlenen hiyeroglif yazılar şimdi yerini alfabelere, dijital yazılımlara bıraktı.” cümlesi içeriğin hangi yönünü özetler?', ['Konusunu: geçmişten bugüne iletişimde kodlama sistemleri', 'Bir kahramanın macerasını', 'Bir ülkenin tarihini', 'Bir deneyin sonucunu'], ['Doğru.', 'Kahraman anlatılmıyor.', 'Ülke tarihi değil.', 'Deney anlatılmıyor.'])),
    ET('3. Anlayalım', dDY('kodlama6', 'Günümüzde güvercinle haberleşme hakkındaki yargıları değerlendir.', [['Güvercin, internet olmayan bir yerde mesaj ulaştırabilir.', true], ['Güvercin bir mesajı e-postadan daha hızlı ulaştırır.', false, 'E-posta saniyeler içinde ulaşır.'], ['Güvercin yalnızca bildiği bir yuvaya dönebilir.', true], ['Güvercinle mesaj göndermek hiçbir koşulda işe yaramaz.', false, 'Elektrik ve internet kesintilerinde işe yarayabilir.']])),
    ET('4. Anlayalım', dHR('problemcozum6', 'zincir', '', 'İzleme içeriğindeki sahneyi problem çözme zincirine yerleştir.', ['Problem=Arkadaşının gönderdiği emoji mesajı anlaşılmıyor', 'Sebep=Herkes emojiye farklı anlam yüklüyor', 'Sonuç=Yanlış anlaşılma ve küslük', 'Çözüm=Önemli mesajları sözle açıkça yazmak'], ['Telefon bozuldu', 'Herkes aynı anlamı veriyor']) ),
    ET('5. Anlayalım', dCK('mizah6', 'İçerikte yer alan <b>mizahi ögeleri</b> işaretle.', ['Kahramanın Mors kodundan melodi bestelemesi', 'Pembetüy’ün güvercininin “çevrim içi” olması', 'Dumanla haberleşirken evdeki perdelerin sararması', 'Mors alfabesinin kısa ve uzun sinyallerden oluşması', 'Bilgisayarın harfleri 0-1 ile saklaması'], [0, 1, 2], ['Beklenmedik birleşim.', 'Eski ile yeninin komik birleşimi.', 'Abartma ve beklenmedik sonuç.', 'Bilgi.', 'Bilgi.'])),
    ET('1. Anlatalım', dES('kodlama6', 'Sınıf için kendi <b>beden dili kodlarınızı</b> oluşturun: Hareketi anlamıyla eşleştir.', [['Başparmağı kaldırmak', 'Anladım, tamam'], ['Elini kulağına götürmek', 'Sesini duyamıyorum'], ['Parmağı dudağa götürmek', 'Sessiz olalım'], ['İki eli başın üstünde birleştirmek', 'Harika, tebrikler']])),
    ET('2. Anlatalım', dAC('cikarim', 'Bütün toplum bir gün kelimeleri <b>ters</b> söylemeye ve yazmaya başlasaydı neler olurdu? Toplumsal yaşama ve farklı yaş gruplarına etkisini iki üç cümleyle anlat.', [[2, 'Toplumsal etki', ['iletisim', 'anlas', 'karisik', 'zorlas', 'trafik', 'okul', 'is'], 1], [2, 'Yaş grupları', ['cocuk', 'yasli', 'buyuk', 'genc', 'dede', 'nine'], 1], [1, 'Varsayım dili', ['olsaydi', 'olurdu', 'eder', 'ederdi', 'zorlanirdi', 'karisirdi'], 1]], 'Herkes kelimeleri ters söyleseydi iletişim çok zorlaşırdı. Yaşlılar bu yeni kurala zor alışırdı; çocuklar ise belki onu bir oyun gibi hızla öğrenirdi. Tabelalar ve kitaplar yeniden yazılmak zorunda kalırdı.')),
    ET('3. Anlatalım', dSN('cokluortam', '“Kitle iletişim aracının geçmişten günümüze değişimi” sunumunda kullanılacak ögelerin işlevini belirle.', ['Anlamı destekler', 'Eş anlam oluşturur', 'Tek başına anlam oluşturur'], [['“İlk radyolar ahşap kutulardı” cümlesinin yanında ahşap radyo fotoğrafı', 0], ['Hiç açıklama olmadan siyah-beyaz ve renkli televizyonu yan yana gösteren görsel', 2], ['Slaytta “1923” yazarken konuşmacının da “1923’te” demesi', 1], ['Eski radyo yayınından kısa bir ses kaydı', 0]])),
    ET('4. Anlatalım', dES('elestiri', '“İletişim araçlarını günde 10 dakika kullanma” kuralını altı düşünme ayakkabısıyla sorgula: Ayakkabıyı bakış açısıyla eşleştir.', [['Resmî ayakkabı', 'Kurallar neler, kim uygulayacak?'], ['Gri spor ayakkabı', 'Hangi bilgileri toplamalıyız?'], ['Turuncu lastik çizme', 'Acil bir durumda nasıl haberleşiriz?'], ['Pembe terlik', 'İnsanlar bu kurala nasıl hissedecek?'], ['Kahverengi yürüyüş ayakkabısı', 'Bunu pratik olarak nasıl uygularız?']])),
    ET('5. Anlatalım', dBS('islevsoz6', 'Karşıtlık işlevli uygun ifadeyi seç.', 'Pembetüy güvercinini gönderdi; [[hâlbuki|çünkü|için]] telefonu vardı. Kodlamayı öğrenmek istedim [[ama|bu yüzden|diye]] çok zaman aldı. Zor görünüyor; [[aslında|çünkü|dolayı]] birkaç kuralı var. Mektup mu yazalım [[yoksa|diye|için]] mesaj mı atalım?', 'hâlbuki, ama, aslında, yoksa karşıtlık bildirir.')),
    ET('6. Anlatalım', dES('yabanci', 'Yaygınlaşmamış yabancı kelimeleri Türkçe karşılıklarıyla eşleştir.', [['online', 'çevrim içi'], ['mesajlaşma uygulaması (chat)', 'sohbet'], ['emoji', 'duygu simgesi'], ['link', 'bağlantı'], ['download', 'indirmek']])),
    ET('7. Anlatalım', dSN('iletisim6', 'İfadeler iletişimi kolaylaştırır mı, zorlaştırır mı?', ['Kolaylaştırır', 'Zorlaştırır'], [['“Seni dinliyorum, devam et.”', 0], ['“Sen hiçbir şeyden anlamazsın.”', 1], ['“Bu konuda ne düşünüyorsun?”', 0], ['Konuşurken telefona bakmak', 1], ['Göz teması kurmak', 0], ['Sözü sürekli kesmek', 1]])),
    ET('Okumak Gibisi Yok', dMC('anafikir', '“Sokrates’in Sözü” şiirinde Sokrates, küçük evini beğenmeyenlere “Bu ev sahici dostlarımı alır.” der. Bu sözün iletisi nedir?', ['Gerçek dost az bulunur.', 'Küçük evler daha sıcaktır.', 'Ev almak zordur.', 'Misafir sevilmez.'], ['Doğru: gerçek dostların sayısı küçük bir eve sığacak kadardır.', 'Asıl ileti ev değil, dostluktur.', 'İlgisiz.', 'Tam tersi değil, dostluk vurgusu var.'])),
    ET('Haydi Bitirelim', dES('gecis6', 'Geçiş ve bağlantı ifadelerini görevleriyle eşleştir.', [['hatta, üstelik, mesela', 'Destekleyici / açıklayıcı'], ['ne var ki, hâlbuki, oysaki', 'Farklı düşünceye yönlendiren'], ['kısacası, sonuç olarak, özetle', 'Özetleme / sonlandırma']])),
    ET('Haydi Bitirelim', dDY('dinleme', 'İyi bir dinleyicinin özellikleri hakkındaki yargıları değerlendir.', [['Dikkatini konuşmacıya yoğunlaştırır.', true], ['Sorusu olunca konuşmacıyı beklemeden hemen sorar.', false, 'Uygun zamanı bekler.'], ['Dinlerken başka bir şeyle meşgul olur.', false, 'Dikkati dağılır.'], ['Gerektiğinde not alır.', true], ['Görgü kurallarına uyar.', true]]))
  ];
  D.gorev = [{ ad: 'Görev: Kanatlı Postacının İzinde', bag: GUVERCIN, adimlar: [
    dKN('karsizit6', GUVERCIN, 'Metinde geçmiş ile bugünü <b>karşılaştıran</b> cümle hangisidir? Önce ilişkiyi seç, sonra cümleye dokun.', ['Karşılaştırma (geçmiş-bugün)', 'Tanım', 'Bilimsel açıklama', 'Sayısal veri'], 3, '“Bugün … gönderiyoruz; ancak…” cümlesi geçmişle bugünü karşılaştırır.'),
    dSN('islevsoz6', 'Metinle ilgili cümlelerdeki ifadelerin işlevini belirle.', ['Şart', 'Sebep', 'Karşıtlık'], [['Uzağa götürülseler bile yollarını bulurlar.', 0], ['Manyetik alanı hissettikleri için yön bulurlar.', 1], ['E-posta hızlıdır; ancak güvercinler hâlâ ilgi çekiyor.', 2], ['Hava açık olursa güneşi kullanırlar.', 0]]),
    dGK('kodlama6', 'Bir mektubun 100 km uzağa ulaşma süresi (yaklaşık): <b>Posta arabası 12 saat, Atlı ulak 10 saat, Posta güvercini 2 saat, Telgraf 1 saat</b>. Grafiği oluştur.', [['Posta arabası', 12], ['Atlı ulak', 10], ['Posta güvercini', 2], ['Telgraf', 1]], 12, { adim: 1, birim: 'saat', eksen: 'Ulaşma süresi (saat)', basliklar: ['Haberleşme yollarına göre mesajın ulaşma süresi', 'Güvercinlerin yaşam süresi', 'Gönderilen mektup sayısı'], ipz: 'Her basamak 1 saat.' }),
    dMC('cikarim', 'Grafiğe göre en hızlı ve en yavaş haberleşme yolu hangileridir?', ['En hızlı telgraf, en yavaş posta arabası', 'En hızlı güvercin, en yavaş telgraf', 'En hızlı atlı ulak, en yavaş güvercin', 'Hepsi aynı hızdadır.'], ['Doğru: 1 saat ve 12 saat.', 'Telgraf en hızlısı.', 'Tersi.', 'Değerler farklı.']),
    dAC('kodlama6', 'Kendi şifre kuralını oluştur ve “OKUL” kelimesini bu kurala göre şifrele. Kuralını da açıkla.', [[3, 'Kural', ['kural', 'ters', 'kaydir', 'harf', 'sayi', 'yerine', 'sondan'], 1], [2, 'Şifrelenmiş kelime', ['~[A-ZÇĞİÖŞÜa-zçğıöşü0-9]{3,}'], 1]], 'Kuralım: Kelimeyi sondan başa yazarım. OKUL kelimesinin şifresi “LUKO” olur.')
  ] }];
  D.uret = [ZOR(dRS('anafikir', '🎨 “Gündelik Hayatın Bilimi” içeriğinin iletisini (insanlar her çağda iletişim için yeni kodlar bulmuştur) anlatan bir resim oluştur.', [['🗿', 'mağara resmi / taş yazıt', true], ['💨', 'duman işareti', true], ['🕊️', 'posta güvercini', true], ['💻', 'bilgisayar (0-1)', true], ['📱', 'emoji mesajı', null], ['📻', 'radyo', null], ['🍕', 'pizza', false], ['⚽', 'futbol topu', false], ['🦄', 'tek boynuzlu at', false]], { zemin: ['gok', 'sehir', 'gece'], c: [[3, 'Ana fikir', ['iletisim', 'kod', 'haberles', 'gecmis', 'bugun', 'cag'], 2]], m: 'Geçmişten bugüne iletişim kodları değişti', en: 6 }))];
  D.yazmalar = [
    { baslik: '🕊️ Fırtınada Kalan Güvercin (hayal gücü)', tur: 'hikaye', gorev: 'Mektup taşıyan bir posta güvercini fırtınaya yakalanıyor ya da mektubu yere düşürüyor. Bu sorunu <b>özgün bir çözümle</b> çözen kısa bir hikâye yaz. Hikâyende diyalog ve en az bir <b>karşıtlık ifadesi</b> (ama, hâlbuki, oysa) olsun.',
      adimlar: ['Güvercini ve görevini tanıt.', 'Sorunu yaşat (fırtına ya da düşen mektup).', 'Özgün bir çözüm bul.', 'Bir diyalog ekle.', 'Karşıtlık ifadesi kullan.'],
      plan: { soru: 'Hikâyende neler olacak?', fikir: ['Fırtına', 'Düşen mektup', 'Yardım eden bir kuş', 'Akıllıca bir fikir', 'Mektubun sahibi', 'Mutlu son'], en: 3 },
      taslak: { min: 70, cumle: 6, kelimeler: ['ama', 'fakat', 'hâlbuki', 'oysa', 'aslında'], kelAd: 'Karşıtlık ifadeleri', kelEn: 1 },
      ozk: ['Sorun ve özgün çözüm var.', 'Diyalog kullandım.', 'Karşıtlık ifadesi kullandım.', 'Olaylar mantıklı sırada.'],
      model: 'Posta güvercini Pırpır, köydeki Ayşe Nine’nin mektubunu şehirdeki torununa götürüyordu. Ama yolda kara bulutlar toplandı ve rüzgâr mektubu gagasından kopardı. Pırpır çaresizce bir çatıya kondu. Bir serçe yanına geldi:<br>— Neden bu kadar üzgünsün?<br>— Mektubu kaybettim, hâlbuki çok önemliydi!<br>Serçe arkadaşlarını çağırdı; yüzlerce serçe tarlaya dağıldı ve mektubu bir çalının dalında buldu. Fırtına dinince Pırpır mektubu torununa teslim etti. O günden sonra Pırpır yalnız uçmamaya karar verdi.' },
    { baslik: '📢 Kamu Spotu: İletişimi Güçlendir!', tur: 'tartisma', gorev: 'Okulunda yaşanan bir iletişim sorununa (söz kesme, selam vermeme, ekran bağımlılığı…) dikkat çeken kısa bir <b>kamu spotu</b> metni yaz. Metninde bir slogan, bir öneri ve bir <b>şart cümlesi</b> olsun.',
      adimlar: ['Sorunu bir cümleyle tanıt.', 'Sorunun sonucunu göster.', 'Bir öneri sun (şart cümlesiyle).', 'Akılda kalıcı bir sloganla bitir.'],
      plan: { soru: 'Spotun hangi soruna dikkat çekecek?', fikir: ['Söz kesme', 'Selam vermeme', 'Ekran bağımlılığı', 'Dinlememe', 'Kırıcı sözler', 'Akran zorbalığı'], en: 1 },
      taslak: { min: 40, cumle: 4, kelimeler: ['-sa', 'eğer', 'unutma', 'haydi', 'birlikte'], kelAd: 'Etkileyici ifadeler', kelEn: 1 },
      ozk: ['Sorunu açıkça belirttim.', 'Bir öneri sundum.', 'Şart cümlesi kullandım.', 'Slogan yazdım.'],
      model: 'Teneffüste herkes ekranına bakıyor, kimse kimseye “Merhaba” demiyor. Böyle giderse yan sıramızdaki arkadaşımızı bile tanımayacağız. Telefonunu bir teneffüs boyunca cebinde tutarsan yeni bir dost kazanabilirsin. Unutma: Ekranı kapat, kalbini aç!' }
  ];
})();
/* =====================================================================
   6. SINIF – KİTAPLA UYUMLU · TEMA 5 · METİN 1: Dünya ve Zaman (şiir, 2. kitap s. 66–75)
   Kitap: Haydi başlayalım (komşu gök cisimleri, Dünya’nın günlüğü), koro okuma, 1. Anlayalım (harf kaydırma
   bulmacası, terim anlamları), 2. (başlığın çağrışımları), 3. (kişileştirme, karşıtlık/tezat), 4. (iki şiiri
   karşılaştırma), 5. (fiilleri sınıflandırma), 1-2. Anlatalım (Alper Gezeravcı konuşması), 3. (Marslı müşteri
   temsilcisi), 4. (söz sanatı tahtası), 5. (Ay’da madencilik), 6. (mevsim yazısı), 7. (şiiri yeniden yorumla),
   8. (eğik çizgi)
   Not: Şiirin kendisi telif nedeniyle alınmamıştır; içerik özgün cümlelerle aktarılmıştır.
   ===================================================================== */
Object.assign(KONULAR, {
  tezat6: { a: 'Karşıtlık (tezat) sanatı', g: 'Söz sanatları', kz: 'Birbirine karşıt olay ya da durumların bir arada kullanıldığı dizeleri bulur, anlatıma katkısını açıklar.', on: 'Dizede zıt anlamlı kelime ya da durum çiftleri ara: kararmak-parlamak, uyutmak-uyandırmak, küçülmek-büyümek.' },
  terim6: { a: 'Bilim terimleri ve terim sözlüğü', g: 'Söz varlığı', kz: 'Metindeki bilim terimlerinin anlamlarını terim sözlüğünden bulur, cümlede doğru kullanır.', on: 'Bir terimi anlamak için “Bilim ve Sanat Terimleri Sözlüğü”ne ya da fen kitabının sözlükçesine bak.' }
});
KONU('tezat6', 'Karşıtlık (tezat) sanatı', '☯️', [
  KART('Zıtlar bir arada', ['dusun', 'Zıtlıkları yan yana koymak, ikisini de daha görünür kılar.'],
    `<p><b>Karşıtlık (tezat) sanatı</b>, birbirine karşıt olay, durum ya da kavramların bir arada kullanılmasıdır.</p>
     ${OR('Kararırken gökyüzü / parlarken ışıklar <small>(kararmak ↔ parlamak)</small>', 'Bir uyutup bir uyandırırken <small>(uyutmak ↔ uyandırmak)</small>', 'Ay bir küçülüp bir büyürken <small>(küçülmek ↔ büyümek)</small>', 'Gülme komşuna, gelir başına <small>(atasözünde de karşıtlık vardır)</small>')}
     ${KK('Anlatıma katkısı', 'Değişimi ve döngüyü (gece-gündüz, mevsimler) çarpıcı biçimde gösterir; ritim ve ahenk katar; okuru düşündürür.')}
     ${DK('Yalnızca zıt anlamlı iki kelime yetmez; dizede iki <b>karşıt durum</b> birlikte anlatılmalıdır.')}`,
    { t: 'sinif', q: 'Dizede karşıtlık (tezat) sanatı var mı?', sut: ['Karşıtlık var', 'Karşıtlık yok'], s: [['Gündüz güneşle uyanır, gece yıldızla uyur şehir.', 0], ['Dünya dönüyor durmadan.', 1], ['Bir ağlar bir güler gökyüzü baharda.', 0], ['Ay ışığı süzülür denize.', 1], ['Kışın üşür, yazın yanar bu toprak.', 0]] })
], KONULAR.tezat6);
KONU('terim6', 'Bilim terimleri', '🔭', [
  KART('Gökyüzünün kelimeleri', ['mutlu', 'Terimler, bir bilim dalında tek ve kesin anlam taşıyan kelimelerdir.'],
    `${TBL(['Terim', 'Anlamı'], [['eksen', 'Bir cismin çevresinde döndüğü hayalî doğru'], ['yörünge', 'Bir gök cisminin başka bir gök cismi çevresinde izlediği yol'], ['elips', 'Basık çember biçimindeki kapalı eğri'], ['gezegen', 'Bir yıldızın çevresinde dolanan, kendi ışığı olmayan gök cismi'], ['uydu', 'Bir gezegenin çevresinde dolanan gök cismi (Ay, Dünya’nın uydusudur)'], ['ışık yılı', 'Işığın boşlukta bir yılda aldığı yol']])}
     ${KK('Bilgi', 'Dünya hem kendi ekseni çevresinde döner (gece-gündüz) hem de Güneş’in çevresinde elips biçimli bir yörüngede dolanır (mevsimler, yıl). Ay kendi ışığı olmayan bir uydudur; Güneş’in ışığını yansıtır.')}`,
    { t: 'eslestir', q: 'Hareketi sonucuyla eşleştir.', c: [['Dünya’nın kendi ekseni çevresinde dönmesi', 'Gece ve gündüz'], ['Dünya’nın Güneş çevresinde dolanması', 'Yıl ve mevsimler'], ['Ay’ın Dünya çevresinde dolanması', 'Ay’ın evreleri'], ['Dünya’nın ekseninin eğik olması', 'Mevsimlerin farklı sıcaklıkta olması']] })
], KONULAR.terim6);
KONU_EKLE('egik', [
  KART('Eğik çizgi: dizeleri yan yana yazmak', ['dusun', 'Şiir dizelerini satır satır değil yan yana yazarken eğik çizgi kullanırız.'],
    `${OR('Üstümüzde gök çadır<b>/</b>Yeryüzü uykudadır<b>/</b>Bir yıldız göz kırpar<b>/</b>Gece tatlı uykudadır', 'Dünya döner durmadan<b>/</b>Güneş bakar uzaktan')}
     ${KK('Eğik çizginin diğer görevleri', 'Adres yazarken numaraları ayırma (Gül Sokak No: 5/3), tarih yazımı (19/05/1919), kesirler (1/4), “ya da” anlamı (ve/veya).')}`,
    { t: 'mc', q: 'Aşağıdakilerin hangisinde eğik çizgi <b>dize sonunu</b> göstermek için kullanılmıştır?', o: ['Dünya döner durmadan/Güneş bakar uzaktan', 'Ödevi 12/03/2026’da teslim ettim.', 'Kekin 1/4’ünü yedim.', 'Lale Sokak No: 7/2'], ox: ['Doğru.', 'Tarih.', 'Kesir.', 'Adres.'] })
]);

(function () {
  const D = DERS.t5m1;
  D.kart = ['tezat6', 'terim6', 'egik', 'sanat6', 'siir'];
  const GUNLUK = bMET('Dünya’nın Günlüğü', 'Sevgili Günlük, bugün yine Güneş’in çevresindeki elips yolumda yürüdüm. Kuzey yarım kürem Güneş’e biraz eğildiği için orada yaz başladı.', 'Gece olunca kucağımdaki çocuklar uyudu; aynı anda öbür yüzümde güneş doğdu ve başka çocuklar uyandı. Bir uyuttum, bir uyandırdım.', 'Afacan uydum Ay bu akşam yine yarım yüzle gülümsedi. Ona “Işığın kendinden değil, Güneş’ten!” dedim, o da utanıp bir bulutun arkasına saklandı.');
  const MADEN = bMET('Ay’da Madencilik', 'Bilim insanları Ay yüzeyinin altında Dünya’da az bulunan değerli elementlerin olduğunu düşünüyor. Ay’ın kutuplarında ise donmuş su bulunduğu biliniyor.', 'Bazı ülkeler ve şirketler gelecekte Ay’da maden çıkarmayı planlıyor. Bu suyun, uzay yolcularına içme suyu ve yakıt olabileceği düşünülüyor.', 'Ancak bazı uzmanlar, Ay’ın doğal yapısının bozulabileceği ve uzayın paylaşılması konusunda anlaşmazlıklar çıkabileceği uyarısında bulunuyor.');
  D.etkinlik = [
    ET('🟢 Haydi Başlayalım', dKN('terim6', GUNLUK, 'Dünya bir günlük tutsaydı… Günlükteki hangi cümle <b>gece-gündüz oluşumunu</b> anlatıyor? Önce olayı seç, sonra cümleye dokun.', ['Gece-gündüz: Dünya’nın kendi çevresinde dönmesi', 'Mevsimler: eksen eğikliği', 'Ay’ın ışığı', 'Yıl: Güneş çevresinde dolanma'], 2, 'Bir yüzünde gece, öbür yüzünde gündüz olması dönmenin sonucudur.')),
    ET('🟢 Koro Okuma', dDY('vurgu', 'Koro okumada dikkat edilecekleri değerlendir.', [['Grup aynı anda başlar ve aynı hızda okur.', true], ['Herkes istediği hızda okur.', false, 'Koro okumada ritim ortaktır.'], ['Dize sonlarında kısa duraklanır, nefes alınır.', true], ['Vurgulu kelimeler sesin yükseltilmesiyle belirtilir.', true]])),
    ET('1. Anlayalım', dBL('terim6', '⭐ Harf kaydırma bulmacası! Tanımı oku, kelimeyi bul.', [['Dünya’nın çevresinde döndüğü hayalî doğru', 'EKSEN', [0]], ['Bir gök cisminin izlediği yol', 'YÖRÜNGE', [0, 3]], ['Basık çember', 'ELİPS', [0]], ['Kendi ışığı olmayan, Dünya’nın uydusu', 'AY', [0]], ['Bütün gök cisimlerini içine alan sonsuz boşluk', 'EVREN', [0, 4]]], null, null, 'Bu terimlerin hepsi “Dünya ve Zaman” şiirinde geçer.')),
    ET('1. Anlayalım', dES('terim6', 'Terimleri anlamlarıyla eşleştir.', [['eksen', 'Bir cismin çevresinde döndüğü hayalî doğru'], ['yörünge', 'Gök cisminin başka bir cisim çevresinde izlediği yol'], ['elips', 'Basık çember'], ['kutup yıldızı', 'Dünya ekseninin yöneldiği parlak yıldız']])),
    ET('2. Anlayalım', dCK('anafikir', '“Dünya ve Zaman” başlığının çağrıştırdığı kavramları işaretle.', ['gece-gündüz', 'mevsimler', 'yıl', 'saat', 'dondurma', 'futbol'], [0, 1, 2, 3], ['Dünya’nın dönmesiyle oluşur.', 'Güneş çevresindeki dolanmayla oluşur.', 'Zaman birimi.', 'Zamanı ölçer.', 'Konuyla ilgisiz.', 'Konuyla ilgisiz.'])),
    ET('3. Anlayalım', dSN('sanat6', 'Şiirdekine benzer dizelerde hangi söz sanatı var?', ['Kişileştirme', 'Karşıtlık (tezat)'], [['Güneş Dünya’ya gülümser her sabah.', 0], ['Kararırken gökyüzü, parlarken ışıklar', 1], ['Ay, Dünya’yı selamlar sessizce.', 0], ['Bir uyutup bir uyandırırken', 1], ['Afacan aydede saklanır bulutlara.', 0], ['Bir küçülüp bir büyürken', 1]])),
    ET('3. Anlayalım', dMC('tezat6', '“Bir uyutup bir uyandırırken” dizesindeki karşıtlık anlatıma nasıl bir katkı sağlar?', ['Gece ile gündüzün birbirini izleyen bir döngü olduğunu çarpıcı biçimde gösterir.', 'Dünya’nın yorulduğunu anlatır.', 'Şiire mizah katar.', 'Uykunun önemini anlatır.'], ['Doğru.', 'Böyle bir anlam yok.', 'Mizah amaçlanmamış.', 'Asıl konu döngüdür.'])),
    ET('4. Anlayalım', dTB('karsilastirma6', '“Dünya ve Zaman” ile “Zeynir ve Peytin” şiirlerini karşılaştır.', ['Dünya ve Zaman', 'Zeynir ve Peytin', 'İkisi de'], [['Bilimsel bilgi verir.', 0], ['Kahramanları iki kedidir.', 1], ['Şiir türündedir.', 2], ['Kişileştirme vardır.', 2], ['Uydurma kelimeler kullanılmıştır.', 1], ['Ana kavramı zaman ve gök cisimleridir.', 0]])),
    ET('5. Anlayalım', dSN('siniflama', 'Şiirdeki eylemleri ait olduğu gök cismine göre sınıflandır.', ['Dünya', 'Ay'], [['kendi ekseninde dönmek', 0], ['Güneş’in ışığını yansıtmak', 1], ['elips yolda dolanmak', 0], ['bir küçülüp bir büyümek', 1], ['mevsimleri getirmek', 0], ['gece gökyüzünü aydınlatmak', 1]])),
    ET('1. Anlatalım', dSR('konusma', 'Alper Gezeravcı (ilk Türk astronot) hakkında yapacağın konuşmanın planını doğru sıraya koy.', ['Dinleyicileri selamla ve konuyu tanıt.', 'Gezeravcı’nın kim olduğunu anlat.', 'Uzayda yaptığı bilimsel deneylerden örnekler ver.', 'Bu yolculuğun ülkemiz için önemini açıkla.', 'Teşekkür ederek konuşmanı bitir.'])),
    ET('3. Anlatalım', dMC('iletisim6', 'Marslı bir müşteri temsilcisi seni telefonla arıyor ve “Dünyanızda bir gün neden 24 saat?” diye soruyor. En uygun cevap hangisidir?', ['Dünya kendi ekseni çevresindeki bir turunu yaklaşık 24 saatte tamamladığı için.', 'Saatler öyle ayarlandığı için.', 'Güneş 24 saatte bir doğduğu için Dünya durur.', 'Ay 24 saatte bir tur attığı için.'], ['Doğru: bilimsel ve açık bir cevap.', 'Sebep doğru değil.', 'Dünya durmaz.', 'Ay’ın turu yaklaşık 27 gündür.'])),
    ET('4. Anlatalım', dES('sanat6', 'Söz sanatı tahtası: Cümleyi söz sanatıyla eşleştir.', [['Dünya, dönen bir topaç gibidir.', 'Benzetme'], ['Güneş insan olsaydı her sabah perdeyi aralayıp günaydın derdi.', 'Kişileştirme'], ['Dünya, Mars’a “Bende su var, sende yok!” diye seslendi.', 'Konuşturma'], ['Zaman o kadar hızlı geçti ki bir göz kırpmada yüz yıl bitti.', 'Abartma'], ['Gece sustu, gündüz konuştu.', 'Karşıtlık']])),
    ET('5. Anlatalım', dKN('elestiri', MADEN, '“Ay’da Madencilik” haberinde madenciliğe yönelik <b>eleştirel görüş</b> hangi cümlededir? Önce görüş türünü seç, sonra cümleye dokun.', ['Eleştirel görüş (uyarı)', 'Destekleyen görüş', 'Bilgi', 'Plan'], 4, '“Ancak bazı uzmanlar … uyarısında bulunuyor.” cümlesi eleştiridir.')),
    ET('5. Anlatalım', dAC('tartisma', 'Sence Ay’da madencilik yapılmalı mı? Görüşünü bir gerekçeyle yaz; karşı görüşe de bir cümleyle değin.', [[2, 'Görüş', ['bence', 'yapilmali', 'yapilmamali', 'dusunuyorum', 'katiliyorum'], 1], [2, 'Gerekçe', ['cunku', 'icin', 'nedeniyle', 'dolayi'], 1], [1, 'Karşı görüş', ['ancak', 'ama', 'fakat', 'oysa', 'bazilari', 'karsi'], 1]], 'Bence Ay’da madencilik dikkatli yapılmalı çünkü kutuplardaki su uzay yolculuklarını kolaylaştırabilir. Ancak Ay’ın doğal yapısının bozulmaması için ülkelerin ortak kurallar koyması gerekir.')),
    ET('7. Anlatalım', dSN('tur', 'Şiiri yeniden yorumlama önerilerini türüne göre ayır.', ['Başka bir türe dönüştürme', 'İçeriği değiştirme'], [['Şiiri bir tiyatro sahnesine çevirmek', 0], ['Mevsimleri abartarak anlatmak', 1], ['Şiiri okul öncesi çocuklar için resimli kitaba uyarlamak', 0], ['Başka gök cisimlerini (Mars, Satürn) şiire katmak', 1], ['Şiiri bir şarkıya dönüştürmek', 0]])),
    ET('8. Anlatalım', dBS('egik', 'Dizeleri yan yana yazarken doğru noktalama işaretini seç.', 'Dünya döner durmadan[[/|,|;]]Güneş bakar uzaktan[[/|.|:]]Ay saklanır bulutta[[/|!|-]]Zaman akar her yanda', 'Şiir dizeleri yan yana yazılırken eğik çizgiyle ayrılır.'))
  ];
  D.gorev = [{ ad: 'Görev: Gökyüzü Gözlemcisi', bag: GUNLUK, adimlar: [
    dSN('terim6', 'Günlükteki olayları sebebine göre sınıflandır.', ['Dünya’nın dönmesi', 'Eksenin eğikliği ve dolanma', 'Ay’ın yansıtması'], [['Bir yüzde gece, öbür yüzde gündüz', 0], ['Kuzey yarım kürede yazın başlaması', 1], ['Ay’ın parlaması', 2], ['Çocukların bir yerde uyuyup başka yerde uyanması', 0]]),
    dGK('terim6', 'İstanbul’da gün uzunluğu (yaklaşık): <b>Aralık 9 saat, Mart 12 saat, Haziran 15 saat, Eylül 12 saat</b>. Grafiği oluştur.', [['Aralık', 9], ['Mart', 12], ['Haziran', 15], ['Eylül', 12]], 15, { adim: 1, birim: 'saat', eksen: 'Gündüz süresi (saat)', basliklar: ['Aylara göre gündüz süresi', 'Aylara göre yağış miktarı', 'Ay’ın evreleri'], ipz: 'Her basamak 1 saat.' }),
    dMC('cikarim', 'Grafikteki değişimin sebebi nedir?', ['Dünya ekseninin eğik olması ve Güneş çevresinde dolanması', 'Ay’ın büyüyüp küçülmesi', 'Bulutların artması', 'Saatlerin ileri alınması'], ['Doğru: mevsimlere göre gündüz süresi değişir.', 'Ay gündüz süresini belirlemez.', 'Bulutlar süreyi değiştirmez.', 'Saat ayarı gerçek süreyi değiştirmez.']),
    dKN('tezat6', GUNLUK, 'Günlükte <b>karşıtlık</b> sanatının kullanıldığı cümle hangisidir?', ['Karşıtlık', 'Benzetme', 'Abartma', 'Tanım'], 3, '“Bir uyuttum, bir uyandırdım.” karşıt durumları bir arada verir.'),
    dAC('sanat6', 'Gökyüzündeki bir cismi (Ay, bir yıldız, bir bulut) <b>kişileştirerek</b> iki cümle yaz. Cümlelerinden birinde bir <b>terim</b> (yörünge, eksen, uydu…) kullan.', [[3, 'Kişileştirme', ['gulumse', 'selamla', 'konus', 'uyu', 'uyan', 'aglar', 'guler', 'goz kirp', 'saklan', 'utan', 'kos', 'oyna', 'dans'], 1], [2, 'Terim', ['yorunge', 'eksen', 'uydu', 'gezegen', 'elips', 'evren', 'kutup'], 1]], 'Ay, Dünya’nın çevresindeki yörüngesinde koşarken bana göz kırptı. Yıldızlar da onu görünce utanıp bulutların arkasına saklandı.')
  ] }];
  D.uret = [ZOR(dRS('anafikir', '🎨 “Dünya ve Zaman” şiirinin ana düşüncesini (Dünya’nın, Güneş’in ve Ay’ın uyumlu hareketleri zamanı oluşturur) anlatan bir resim oluştur.', [['🌍', 'Dünya', true], ['☀️', 'Güneş', true], ['🌙', 'Ay', true], ['⏰', 'saat', true], ['🍂', 'sonbahar yaprağı', null], ['❄️', 'kar tanesi', null], ['🚗', 'araba', false], ['🍔', 'hamburger', false], ['🎸', 'gitar', false]], { zemin: ['gece', 'gok'], c: [[3, 'Ana fikir', ['zaman', 'mevsim', 'gece', 'gunduz', 'don', 'gunes', 'dunya'], 2]], m: 'Dünya dönüyor, gece ve gündüz oluşuyor', en: 6 }))];
  D.yazmalar = [
    { baslik: '🍂 En Sevdiğim Mevsim', tur: 'siir', gorev: 'En sevdiğin mevsimi anlatan iki dörtlükten oluşan bir <b>şiir</b> yaz. Şiirinde en az bir <b>kişileştirme</b> ve bir <b>karşıtlık (tezat)</b> kullan.',
      adimlar: ['Mevsimi seç.', 'Mevsimin renklerini, seslerini, kokularını düşün.', 'Bir varlığı kişileştir.', 'Karşıt iki durumu bir arada ver.', 'Uyak yakalamaya çalış.'],
      plan: { soru: 'Şiirinde hangi ayrıntılar olacak?', fikir: ['Renkler', 'Sesler', 'Kokular', 'Hava durumu', 'Kişileştirilmiş bir varlık', 'Karşıt durumlar'], en: 3 },
      taslak: { min: 30, cumle: 2, kelimeler: ['güler', 'ağlar', 'uyur', 'uyanır', 'gece', 'gündüz'], kelAd: 'Kişileştirme ve karşıtlık kelimeleri', kelEn: 2 },
      ozk: ['İki dörtlük yazdım.', 'Kişileştirme kullandım.', 'Karşıtlık kullandım.', 'Duyulara seslenen ayrıntılar verdim.'],
      model: 'Sonbahar gelir sessizce<br>Yapraklar dans eder incecik<br>Sabah üşür, öğlen ısınır<br>Rüzgâr söyler bir türkücük<br><br>Ağaçlar soyunur birer birer<br>Gökyüzü bir ağlar bir güler<br>Kestaneler kokar sokakta<br>Kış kapıda, sıra bekler' },
    { baslik: '🚀 Bir Gün Uzayda (öyküleyici)', tur: 'hikaye', gorev: 'Bir uzay gezisine çıktığını düşünerek kısa bir <b>günlük sayfası</b> yaz. Gördüklerini anlatırken en az bir <b>benzetme</b>, bir <b>abartma</b> ve bir <b>terim</b> kullan.',
      adimlar: ['Tarih ve “Sevgili Günlük” hitabıyla başla.', 'Uzay aracına binişini anlat.', 'Gördüğün gök cisimlerini betimle.', 'Duygularını anlat.', 'Dünya’ya dönüşle bitir.'],
      plan: { soru: 'Günlüğünde neler olacak?', fikir: ['Kalkış anı', 'Dünya’nın uzaydan görünüşü', 'Ay’a yakın geçiş', 'Bir gezegen', 'Ağırlıksızlık', 'Dönüş'], en: 3 },
      taslak: { min: 70, cumle: 6, kelimeler: ['gibi', 'sanki', 'yörünge', 'gezegen', 'uydu', 'bin kez'], kelAd: 'Benzetme ve terimler', kelEn: 2, baslatici: ['Sevgili Günlük,'] },
      ozk: ['Günlük biçiminde yazdım.', 'Benzetme kullandım.', 'Abartma kullandım.', 'Terim kullandım.'],
      model: 'Sevgili Günlük,<br>Bugün hayatımın en heyecanlı günüydü! Roket kalkarken kalbim bin kez çarptı. Yörüngeye ulaştığımızda Dünya’ya baktım: Mavi bir bilye gibi parlıyordu. Ay’ın yanından geçerken yüzeyindeki çukurlar dev bir peynirin delikleri gibi görünüyordu. Ağırlıksız ortamda kalemim havada yüzüp duruyordu. Dönüşte camdan bakarken “Ne güzel bir evimiz var.” diye düşündüm.' }
  ];
})();
/* =====================================================================
   6. SINIF – KİTAPLA UYUMLU · TEMA 5 · METİN 2: Sesli Asistan (dinleme/izleme, 2. kitap s. 76–83)
   Kitap: Haydi başlayalım (kime başvurursun, yardımcın ne yapsın), empati kurarak dinleme,
   1. Anlayalım (bilinmeyen kelimeler), 2. (hikâye unsurları), 3. (serim-düğüm-çözüm), 4. (önemli/önemsiz olaylar),
   5. (ölçütle değerlendirme), 1. Anlatalım (teknoloji ve arkadaşlık), 2. (sesli asistan canlandırma),
   3. (çocuk-robot arkadaşlığı yazı diyagramı), 4. (yapay zekâ akrostişleri), 5. (ses olayları), 6. (kısaltmalara gelen ekler)
   ===================================================================== */
Object.assign(KONULAR, {
  empati6: { a: 'Empati kurarak dinleme', g: 'Dinleme', kz: 'Dinlediği metindeki kahramanın yerine kendini koyarak duygu ve düşüncelerini anlamlandırır.', on: 'Dinlerken “Ben onun yerinde olsam ne hissederdim?” diye sor; kahramanın duygusunu bir kelimeyle not al.' },
  sesolay6: { a: 'Ses olayları (genel tekrar)', g: 'Ses bilgisi', kz: 'Ünsüz yumuşaması, benzeşmesi, ünlü düşmesi, ünlü daralması ve kaynaştırmayı ayırt eder.', on: 'Kelimeyi kök + ek olarak ayır; hangi sesin değiştiğine, düştüğüne ya da eklendiğine bak.' },
  akrostis6: { a: 'Akrostiş ve anlam bütünlüğü', g: 'Yazma', kz: 'Dizelerin ilk harfleriyle bir kelime oluşturan akrostiş yazar; anlam bütünlüğü olan ve olmayan metinleri ayırt eder.', on: 'Akrostişte her dize hem doğru harfle başlamalı hem de konuya bağlı kalmalıdır; yalnızca harfi tutturmak yetmez.' }
});
KONU('empati6', 'Empati kurarak dinleme', '🎧', [
  KART('Kahramanın yerine geç', ['dusun', 'Empati, başkasının penceresinden bakabilmektir.'],
    `<p>Bir hikâyeyi dinlerken kahramanın <b>duygularını, düşüncelerini ve kararlarının sebeplerini</b> anlamaya çalışmak, <b>empati kurarak dinlemektir</b>.</p>
     ${TBL(['Adım', 'Kendine sor'], [['1. Duyguyu fark et', 'Kahraman şu an ne hissediyor? (yalnız, mutlu, pişman…)'], ['2. Sebebini bul', 'Neden böyle hissediyor?'], ['3. Kendini koy', 'Ben onun yerinde olsam ne yapardım?'], ['4. Değerlendir', 'Kahramanın kararı doğru muydu? Neden?']])}
     ${OR('<b>Can</b>, sesli asistanı Lugit’le tanışınca arkadaşlarını unutur. Hastalanınca Lugit ona çorba yapamaz, alnına dokunamaz. <i>Can o an kendini yalnız hisseder; çünkü bir makine dostluğun yerini tutamaz.</i>')}`,
    { t: 'mc', q: 'Hastalanan Can’ın yerinde olsaydın en çok neye ihtiyaç duyardın?', o: ['Seni seven ve yanında olan insanlara', 'Daha hızlı bir sesli asistana', 'Yeni bir oyuna', 'Daha büyük bir ekrana'], ox: ['Doğru: hikâye dostluğun yerini teknolojinin tutamayacağını anlatır.', 'Asistan onu iyileştiremez.', 'Asıl ihtiyaç bu değil.', 'Asıl ihtiyaç bu değil.'] })
], KONULAR.empati6);
KONU('sesolay6', 'Ses olaylarını hatırlayalım', '🔊', [
  KART('Beş ses olayı', ['mutlu', 'Kelimeye ek gelince sesler bazen değişir, düşer ya da araya yeni bir ses girer.'],
    `${TBL(['Ses olayı', 'Ne olur?', 'Örnek'], [['Ünsüz yumuşaması', 'p, ç, t, k sonla biten kelimeye ünlüyle başlayan ek gelince b, c, d, ğ/g olur.', 'odak → oda<b>ğ</b>ı, kitap → kita<b>b</b>ı'], ['Ünsüz benzeşmesi', 'Sert ünsüzle (f, s, t, k, ç, ş, h, p) biten kelimeye c, d, g ile başlayan ek gelince ek sertleşir.', 'çalış + dı → çalış<b>t</b>ı, kitap + cı → kitap<b>ç</b>ı'], ['Ünlü düşmesi', 'İki heceli bazı kelimelerin ikinci hecesindeki dar ünlü düşer.', 'omuz → om<b>z</b>umuza, burun → bu<b>r</b>nu'], ['Ünlü daralması', '-yor eki gelince a/e, ı/i’ye dönüşür.', 'başla + yor → başl<b>ı</b>yor'], ['Kaynaştırma', 'İki ünlü yan yana gelmesin diye araya y, ş, s, n girer.', 'iki + er → iki<b>ş</b>er, soru + u → soru<b>s</b>u']])}`,
    { t: 'sinif', q: 'Kelimede hangi ses olayı var?', sut: ['Ünsüz yumuşaması', 'Ünsüz benzeşmesi', 'Ünlü düşmesi', 'Kaynaştırma'], s: [['odağına', 0], ['çalıştı', 1], ['omzumuza', 2], ['ikişer', 3], ['sorusu', 3], ['ağzı', 2], ['kitapçı', 1], ['ağacı', 0]] })
], KONULAR.sesolay6);
KONU('akrostis6', 'Akrostiş ve anlam bütünlüğü', '🔠', [
  KART('İlk harflerden doğan kelime', ['dusun', 'Akrostişte dizelerin ilk harfleri yukarıdan aşağı okununca bir kelime çıkar.'],
    `${OR('<b>M</b>erak eder, sorarım her şeyi<br><b>E</b>vren nasıl oluştu, kim bilir?<br><b>R</b>üzgâr nereden eser, nereye gider?<br><b>A</b>raştırdıkça çoğalır sorularım<br><b>K</b>itaplar açar bilginin kapısını')}
     ${KK('Anlam bütünlüğü', 'İyi bir akrostişte bütün dizeler aynı konuya bağlıdır. Yalnızca harfi tutturmak için konuyla ilgisiz bir dize eklemek (“Kolay bir iş gibi görünse de…”) anlamı koparır.')}
     ${DK('Yapay zekâ ile yazılan bazı şiirlerde anlamca ilgisiz kelimeler ve rastgele dize uzunlukları görülebilir. Bir metni değerlendirirken <b>anlam bütünlüğüne</b> bak.')}`,
    { t: 'mc', q: '“MERAK” akrostişinde hangi dize anlam bütünlüğünü <b>bozar</b>?', o: ['Kolay bir iş gibi görünse de pazar alışverişi', 'Merak eder, sorarım her şeyi', 'Evren nasıl oluştu, kim bilir?', 'Araştırdıkça çoğalır sorularım'], ox: ['Doğru: konuyla ilgisiz, yalnızca “K” harfi için yazılmış.', 'Konuyla uyumlu.', 'Konuyla uyumlu.', 'Konuyla uyumlu.'] })
], KONULAR.akrostis6);
KONU_EKLE('kisaltma', [
  KART('Kısaltmalara ek getirme kuralı', ['dusun', 'Ek, kısaltmanın yazılışına değil okunuşuna göre gelir.'],
    `${TBL(['Kısaltma türü', 'Ek neye uyar?', 'Örnek'], [['Küçük harfli (ölçü birimleri)', 'Kelimenin okunuşuna', 'cm’yi (santimetreyi), kg’dan (kilogramdan), mm’den'], ['Büyük harfli, harf harf okunan', 'Son harfin okunuşuna', 'TDK’den (de), THY’de (ye), TRT’ye (te)'], ['Büyük harfli, kelime gibi okunan', 'Kısaltmanın okunuşuna', 'NATO’dan, UNESCO’ya, ASELSAN’ın']])}
     ${DK('Kısaltmalara gelen ekler kesme işaretiyle ayrılır: TBMM’nin, TÜBİTAK’ın.')}`,
    { t: 'bosluk', q: 'Doğru eki seç.', metin: 'TDK[[’den|’dan]] bir sözlük aldım. Masa 80 cm[[’dir|’tır]]. UNESCO[[’ya|’ye]] başvuruldu. THY[[’de|’da]] çalışıyor.', x: 'TDK “de” diye biter → ’den; cm “santimetre” → ’dir; UNESCO → ’ya; THY “ye” → ’de.' })
]);

(function () {
  const D = DERS.t5m2;
  D.kart = ['empati6', 'olayorgusu', 'sesolay6', 'kisaltma', 'akrostis6'];
  const LUGIT = bMET('Can ile Lugit', 'Can doğum gününde bir sesli asistan hediye aldı ve ona “Lugit” adını verdi. Lugit şarkı açıyor, ödevlerini hatırlatıyor, bilmecelerine cevap veriyordu.', 'Can okuldan gelir gelmez Lugit’le konuşuyor, arkadaşlarının top oynama tekliflerini geri çeviriyordu. Bir gün Can hastalandı. “Lugit, bana çorba yap!” dedi. Lugit yalnızca “Size çorba tarifi okuyabilirim.” diyebildi.', 'O akşam kapı çaldı. Gelen, Can’ın arkadaşı Ece’ydi; elinde annesinin yaptığı sıcacık bir çorba vardı. Can o gün dostluğun hiçbir makinenin yapamayacağı bir şey olduğunu anladı.');
  D.etkinlik = [
    ET('🟢 Haydi Başlayalım', dSN('empati6', 'Bu ihtiyaçlar için kime başvurmak daha uygun olur?', ['Sesli asistan', 'Yakın bir arkadaş', 'İkisi de olur'], [['Matematik işleminin sonucunu öğrenmek', 0], ['Üzgün olduğumda moral bulmak', 1], ['Beni sabah uyandırmak', 2], ['Doğum günümü birlikte kutlamak', 1], ['Ödevimi hatırlatmak', 2], ['Sırrımı paylaşmak', 1]])),
    ET('1. Anlayalım', dES('kelimeanlam', 'İzleme metnindeki kelimeleri anlamlarıyla eşleştir.', [['asistan', 'Yardımcı'], ['komut', 'Bir aygıta verilen buyruk, talimat'], ['tarif', 'Bir şeyin nasıl yapılacağını anlatma'], ['vefa', 'Sevgi ve dostluğu unutmama']])),
    ET('2. Anlayalım', dHR('unsur', 'hikaye', '', 'Hikâye unsurlarını kutulara yerleştir.', ['Kişi-varlık kadrosu|👥=Can, sesli asistan Lugit, Ece', 'Yer|📍=Can’ın evi', 'Zaman|⏳=Doğum gününden sonraki günler', 'Olay|⚡=Asistanla arkadaşlarından uzaklaşan Can’ın hastalanınca dostluğun değerini anlaması'], ['Okul bahçesi', 'Robotların gezegeni'], LUGIT)),
    ET('3. Anlayalım', dSN('olayorgusu', 'Olayları hikâyenin bölümlerine yerleştir.', ['Serim', 'Düğüm', 'Çözüm'], [['Can doğum gününde bir sesli asistan alır.', 0], ['Can arkadaşlarının tekliflerini geri çevirir.', 1], ['Can hastalanır, Lugit ona çorba yapamaz.', 1], ['Ece elinde çorbayla gelir; Can dostluğun değerini anlar.', 2]])),
    ET('3. Anlayalım', dMC('olayorgusu', 'Hikâye sondan başa doğru anlatılsaydı (önce Ece’nin çorba getirmesi) ne olurdu?', ['Merak ve sürükleyicilik azalırdı ama olaylar yine anlaşılırdı.', 'Hikâye hiç anlaşılmazdı.', 'Kahramanlar değişirdi.', 'Hikâyenin konusu değişirdi.'], ['Doğru: düğüm baştan çözülmüş olurdu.', 'Olaylar yine anlaşılabilir.', 'Kahramanlar aynı kalır.', 'Konu aynı kalır.'])),
    ET('4. Anlayalım', dSN('olayorgusu', 'Olayları ana fikre göre önemli ya da önemsiz olarak sınıflandır.', ['Önemli', 'Önemsiz'], [['Can arkadaşlarından uzaklaşır.', 0], ['Lugit bir şarkı açar.', 1], ['Lugit hastalanan Can’a yardım edemez.', 0], ['Can’ın odasının duvarı mavidir.', 1], ['Ece çorba getirir.', 0]])),
    ET('5. Anlayalım', dTB('elestiri', 'İçeriği ölçütlere göre değerlendir: Hangi yargı hangi ölçütle ilgilidir?', ['Dilin günlük yaşama yakınlığı', 'Konunun ilgi çekiciliği', 'Gerçekçilik'], [['Kahramanların konuşmaları günlük hayattaki gibi doğal.', 0], ['Teknoloji ve arkadaşlık konusu bizim yaşımızdakileri çok ilgilendiriyor.', 1], ['Duyguları olan bir sesli asistan gerçekçi değil.', 2], ['Hastalanınca makinenin yardım edememesi gerçek hayata uygun.', 2]])),
    ET('1. Anlatalım', dKS('islevsoz6', 'Cümleyi metinden hareketle tamamla.', 'Teknolojik gelişmeler arkadaşlık ilişkilerini [[olumsuz|kötü]] etkileyebilir çünkü Can, Lugit yüzünden arkadaşlarından [[uzaklaştı|uzaklaşmıştı]].', null, 'Can’ın davranışı bu yargıyı destekler.')),
    ET('2. Anlatalım', dES('iletisim6', 'Sesli asistan canlandırmasında kullanılacak beden dilini anlamıyla eşleştir.', [['Göz teması kurmak', 'Dinlediğini gösterir'], ['Başını sallamak', 'Onayladığını gösterir'], ['Ses tonunu yumuşatmak', 'Nazik olduğunu gösterir'], ['Kaşlarını kaldırmak', 'Şaşırdığını gösterir']])),
    ET('3. Anlatalım', dES('tur', '“Çocuk ve robot arkadaşlığı” konusunda yazacağın metni rolünle eşleştir.', [['Senarist', 'Kısa film senaryosu'], ['Gazeteci', 'Çocuk-çocuk ve çocuk-robot arkadaşlığını karşılaştıran haber'], ['Ürün pazarlama uzmanı', 'Robotun tanıtım yazısı'], ['Kullanım kılavuzu yazarı', 'Robotun nasıl kişiselleştirileceğini anlatan yönerge']])),
    ET('4. Anlatalım', dCK('akrostis6', 'Yapay zekâya yazdırılmış olabilecek bir şiirin <b>işaretlerini</b> seç.', ['Anlamca birbiriyle ilgisiz kelimeler', 'Rastgele dize uzunlukları', 'Konudan kopan dizeler', 'Duyguları içten ve tutarlı anlatan dizeler'], [0, 1, 2], ['Anlam bütünlüğünü bozar.', 'Ritmi bozar.', 'Anlam kopukluğu yaratır.', 'Bu, iyi bir şiirin özelliğidir.'])),
    ET('4. Anlatalım', dSR('akrostis6', '“MERAK” akrostişinin dizelerini doğru sıraya koy.', ['Merak eder, sorarım her şeyi', 'Evren nasıl oluştu, kim bilir?', 'Rüzgâr nereden eser, nereye gider?', 'Araştırdıkça çoğalır sorularım', 'Kitaplar açar bilginin kapısını'])),
    ET('5. Anlatalım', dSN('sesolay6', 'Kelimelerdeki ses olayını belirle.', ['Ünsüz yumuşaması', 'Ünlü düşmesi', 'Kaynaştırma', 'Ünsüz benzeşmesi'], [['odağına', 0], ['omzumuza', 1], ['ikişer', 2], ['sorusu', 2], ['gelişti', 3], ['hissettiklerimizi', 0]])),
    ET('5. Anlatalım', dBS('sesolay6', 'Doğru yazılmış kelimeyi seç.', 'Lugit’in [[sorusu|sorus|soruyu su]] çok kolaydı. Kitapları [[ikişer|ikier|ikiyer]] dizdik. Çantamı [[omzuma|omuzuma|omuzma]] taktım. Can ödevini hemen [[yaptı|yapdı|yabtı]].', 'Kaynaştırma (s, ş), ünlü düşmesi (omzu), ünsüz benzeşmesi (yaptı).')),
    ET('6. Anlatalım', dBS('kisaltma', 'Kısaltmaya doğru eki seç.', 'Babam TRT[[’ye|’ya]] röportaj verdi. Bu kumaş 2 m[[’dir|’dır]]. ASELSAN[[’ın|’nin]] yeni ürünü tanıtıldı. TTK[[’de|’da]] çalışıyor. Çantam 3 kg[[’dır|’dir]].', 'TRT “te” → ’ye; m “metre” → ’dir; ASELSAN → ’ın; TTK “ka” değil “ke” → ’de; kg “kilogram” → ’dır.'))
  ];
  D.gorev = [{ ad: 'Görev: Asistan mı, Arkadaş mı?', bag: LUGIT, adimlar: [
    dKN('empati6', LUGIT, 'Can’ın <b>yalnızlık</b> duygusunu en çok hissettiği an hangisidir? Duyguyu seç, sonra cümleye dokun.', ['Yalnızlık ve çaresizlik', 'Sevinç', 'Öfke', 'Merak'], 3, 'Hastalanıp Lugit’ten yardım alamadığı an.'),
    dGK('empati6', '6. sınıfta 30 öğrenciye “Sesli asistanı en çok ne için kullanıyorsun?” diye soruldu: <b>Ödev 12, Müzik 9, Oyun 3, Hiç kullanmıyorum 6</b>. Grafiği oluştur.', [['Ödev', 12], ['Müzik', 9], ['Oyun', 3], ['Hiç kullanmıyorum', 6]], 12, { adim: 3, birim: 'öğrenci', eksen: 'Öğrenci sayısı', basliklar: ['Sesli asistanın kullanım amaçları', 'Asistanların fiyatları', 'Öğrencilerin hobileri'], ipz: 'Bir basamak 3 öğrenci.' }),
    dMC('cikarim', 'Grafiğe göre öğrencilerin kaçta kaçı sesli asistanı <b>hiç kullanmıyor</b>?', ['Beşte biri (30’da 6)', 'Yarısı', 'Üçte biri', 'Hiçbiri'], ['Doğru: 6/30 = 1/5.', '15 olmalıydı.', '10 olmalıydı.', '6 kişi kullanmıyor.']),
    dAC('empati6', 'Can’a, Ece’nin gözünden kısa bir mesaj yaz. Mesajında Can’ın duygusunu anladığını göster (empati) ve ona bir öneride bulun.', [[3, 'Empati', ['anliyorum', 'hissettigini', 'uzuldugunu', 'yalniz', 'zor', 'biliyorum'], 1], [2, 'Öneri', ['birlikte', 'gel', 'oynayalim', 'bulusalim', 'yarin', 'haydi'], 1]], 'Can, hasta olduğunda kendini çok yalnız hissettiğini anlıyorum. İyileşince birlikte parka gidelim; Lugit de bize şarkı açsın!')
  ] }];
  D.uret = [ZOR(dRS('anafikir', '🎨 “Sesli Asistan” hikâyesinin iletisini (teknoloji yardımcı olabilir ama gerçek dostluğun yerini tutamaz) anlatan bir resim oluştur.', [['🧒', 'Can', true], ['🔊', 'sesli asistan', true], ['🍲', 'sıcak çorba', true], ['🤝', 'dostluk', true], ['🛏️', 'yatak', null], ['🎵', 'müzik', null], ['🏰', 'şato', false], ['🐉', 'ejderha', false], ['⛷️', 'kayak', false]], { zemin: ['oda', 'sehir'], c: [[3, 'Ana fikir', ['dost', 'arkadas', 'teknoloji', 'makine', 'asistan', 'yerini tutamaz'], 2]], m: 'Hiçbir makine dostluğun yerini tutamaz', en: 6 }))];
  D.yazmalar = [
    { baslik: '🤖 Robot Arkadaşımın Tanıtımı', tur: 'bilgi', gorev: 'Hayalindeki bir yardımcı robotu tanıtan kısa bir <b>tanıtım yazısı</b> yaz. Robotun ne işe yaradığını, neyi yapamayacağını ve kullanırken dikkat edilecekleri anlat. En az bir <b>kısaltma</b> kullan ve ekini doğru getir.',
      adimlar: ['Robotun adını ve görevini tanıt.', 'Yapabildiklerini sırala.', 'Yapamayacaklarını dürüstçe belirt.', 'Kullanım uyarısı ekle.', 'Bir kısaltma (cm, kg, TSE…) kullan.'],
      plan: { soru: 'Tanıtımında neler olacak?', fikir: ['Robotun adı', 'Boyu ve ağırlığı', 'Yapabildikleri', 'Yapamadıkları', 'Güvenlik uyarısı', 'Fiyatı ya da garantisi'], en: 3 },
      taslak: { min: 60, cumle: 5, kelimeler: ['cm', 'kg', 'TSE', 'ancak', 'dikkat'], kelAd: 'Kısaltma ve uyarı', kelEn: 1 },
      ozk: ['Robotun işlevlerini açıkça yazdım.', 'Yapamayacaklarını da belirttim.', 'Kısaltmaya doğru ek getirdim.', 'Tanıtım dili kullandım.'],
      model: 'Karşınızda Pıtırcık! Boyu 40 cm’dir, ağırlığı ise yalnızca 2 kg’dır. Pıtırcık ödevlerinizi hatırlatır, sabah sizi şarkıyla uyandırır ve bilmeceler sorar. Ancak o bir makinedir: Sizi kucaklayamaz, hasta olduğunuzda çorba pişiremez. Bu yüzden arkadaşlarınızla geçireceğiniz zamanı ona ayırmayın. Pıtırcık TSE’den onay almış güvenli bir üründür.' },
    { baslik: '🔠 Benim Akrostişim', tur: 'siir', gorev: 'Seçtiğin bir kelimeyle (DOST, BİLİM, KİTAP…) bir <b>akrostiş</b> yaz. Bütün dizeler aynı konuya bağlı olsun, anlam bütünlüğü bozulmasın.',
      adimlar: ['Kelimeni seç ve harflerini alt alta yaz.', 'Her harfle başlayan bir dize yaz.', 'Bütün dizeler aynı konuyu anlatsın.', 'Dize uzunluklarını birbirine yakın tut.'],
      plan: { soru: 'Akrostişinde ne anlatacaksın?', fikir: ['Dostluk', 'Bilim', 'Kitap okuma', 'Merak', 'Doğa', 'Aile'], en: 1 },
      taslak: { min: 20, cumle: 1, kelimeler: [], kelAd: 'Akrostiş', kelEn: 0 },
      ozk: ['Dizelerin ilk harfleri kelimemi oluşturuyor.', 'Bütün dizeler aynı konuda.', 'Dize uzunlukları dengeli.', 'İlgisiz dize yok.'],
      model: '<b>D</b>ertlerimi anlatırım ona<br><b>O</b>, beni hep dinler sabırla<br><b>S</b>evinçlerimi paylaşırız birlikte<br><b>T</b>ek kelimeyle: O benim dostum' }
  ];
})();
/* =====================================================================
   6. SINIF – KİTAPLA UYUMLU · TEMA 5 · METİN 3: Teknoloji Doğayı Taklit Ediyor (2. kitap s. 84–93)
   Kitap: Haydi başlayalım (tekerlek, canlı emojileri, bukalemun), TAHMİN ETME stratejisi (duraklar),
   1-2. Anlayalım (kelime avı → BİYOMİMETİK, anahtar kelimeler), 3. (önemli bilgi, özet), 4. (düşünceyi
   geliştirme yolları ağacı), 5. (ölçütle eleştiri), 6. (Bugün Ne Öğrendim? dinleme), 1. Anlatalım (salyangoz
   yapıştırıcısı haberi: problem-çözüm), 2. (canlıların iş hanı), 3. (icat yok olsa), 4. (kısa çizgi),
   5. (biyomimetik eşleştirme ve tasarım), 6. (mesajlaşma tamamlama)
   ===================================================================== */
Object.assign(KONULAR, {
  biyomimetik6: { a: 'Biyomimetik: doğadan ilham alan teknoloji', g: 'Anlam', kz: 'Doğadaki canlıların özelliklerinden esinlenen buluşları açıklar, metindeki bilgileri ilişkilendirir.', on: 'Bir buluşu okurken iki soru sor: Hangi canlıdan esinlenildi? O canlının hangi özelliği taklit edildi?' }
});
KONU('biyomimetik6', 'Biyomimetik', '🦋', [
  KART('Doğa en büyük mühendis', ['mutlu', 'Bilim insanları milyonlarca yıllık doğa deneyiminden ders alıyor.'],
    `<p><b>Biyomimetik</b> (biyolojik esinlenme), doğadaki canlıların yapı ve davranışlarını inceleyerek insan yaşamını kolaylaştıran teknolojiler geliştiren bilim dalıdır.</p>
     ${TBL(['Canlı', 'Özelliği', 'Esinlenen buluş'], [['Yusufçuk', 'Kanatlarının ucu ağırdır, titreşimi önler.', 'Helikopter ve uçak kanatları'], ['Nilüfer (lotus)', 'Çamurda doğar ama yaprakları kendini temizler.', 'Kir tutmayan boya ve kumaşlar'], ['Yarasa', 'Ses dalgalarıyla yön bulur.', 'Radar ve sonar'], ['Yalıçapkını', 'Sivri gagası suya sıçramadan girer.', 'Hızlı trenin burnu'], ['Dulavratotu (pıtrak)', 'Kancalı tohumları tüylere takılır.', 'Cırt cırt bant'], ['Kambur balina', 'Yüzgecindeki tümsekler hızlı dönmesini sağlar.', 'Rüzgâr türbini kanatları'], ['Termit yuvası', 'İçi gece gündüz aynı sıcaklıkta kalır.', 'Doğal havalandırmalı binalar']])}`,
    { t: 'eslestir', q: 'Buluşu esinlendiği canlıyla eşleştir.', c: [['Hızlı trenin burnu', 'Yalıçapkını'], ['Cırt cırt bant', 'Dulavratotu'], ['Radar', 'Yarasa'], ['Kir tutmayan boya', 'Nilüfer'], ['Helikopter kanadı', 'Yusufçuk']] })
], KONULAR.biyomimetik6);
KONU_EKLE('tahmin', [
  KART('Tahmin etme stratejisi', ['dusun', 'Okumayı belirli yerlerde durdur, tahmin et, sonra kontrol et.'],
    `${TBL(['Adım', 'Ne yaparsın?'], [['1. Durak (okumadan önce)', 'Başlık ve görsellere bakarak konuyu tahmin et.'], ['2. Durak (okurken)', 'Bir bölümün sonunda dur; sonra ne anlatılacağını tahmin et.'], ['3. Durak (okuduktan sonra)', 'Tahminlerini metinle karşılaştır: doğru, kısmen doğru, yanlış?']])}
     ${KK('Tahmin cümlesi', '“Bence …, çünkü başlıkta / görselde / önceki paragrafta … gördüm.”')}`,
    { t: 'mc', q: '“Teknoloji Doğayı Taklit Ediyor” başlığını ve yanında bir yusufçuk ile helikopter görselini gören bir öğrencinin en isabetli tahmini hangisidir?', o: ['Metinde canlılardan esinlenen buluşlar anlatılacak.', 'Metinde böceklerin zararları anlatılacak.', 'Metinde helikopter fiyatları verilecek.', 'Metin bir masal olacak.'], ox: ['Doğru: başlık ve görsel birlikte bunu gösterir.', 'Başlıkla uyuşmuyor.', 'İpucu yok.', 'Başlık bilgilendirici.'] })
]);
KONU_EKLE('kisacizgi', [
  KART('Kısa çizginin görevleri', ['dusun', 'Kısa çizgi (-) kelimeleri parçalarına ayırmamıza yardım eder.'],
    `${TBL(['Görev', 'Örnek'], [['Satır sonunda bölünen kelimenin hecesini ayırmak', 'mil-yon-lar-ca'], ['Kök, gövde ve ekleri ayırmak', 'balık-çı-lar, bil-im'], ['Fiil kök ve gövdelerini göstermek', 'dön-, anlat-, bil-'], ['Yapım eklerini göstermek', 'İsim yapma eki: -lık; fiil yapma eki: -la-'], ['Arasında, ile anlamı', 'Ankara-İstanbul yolu, 1914-1995']])}`,
    { t: 'sinif', q: 'Kısa çizgi hangi görevde kullanılmış?', sut: ['Heceleri ayırma', 'Kök ve ekleri ayırma', 'Fiil kökünü gösterme'], s: [['ta-sa-rım', 0], ['göz-lük-çü', 1], ['taklit et-', 2], ['bi-yo-mi-me-tik', 0], ['buluş-çu', 1], ['uç-', 2]] })
]);

(function () {
  const D = DERS.t5m3;
  D.kart = ['biyomimetik6', 'tahmin', 'dgy6', 'kisacizgi', 'problemcozum6'];
  const LOTUS = bMET('Kirlenmeyen Yaprak', 'Nilüfer bitkisi bataklıkların çamurlu sularında yetişir. Buna rağmen yaprakları her zaman tertemizdir.', 'Bilim insanları yaprağı mikroskopla incelediğinde yüzeyinin minicik tümseklerle kaplı olduğunu gördü. Su damlaları bu tümseklerin üzerinde top gibi yuvarlanır ve kiri de alıp götürür.', 'Bu keşiften esinlenen bir firma, üzerine kir tutmayan bir dış cephe boyası üretti. Artık binaları yıkamak için kimyasal madde gerekmiyor; yağmur suyu yetiyor.');
  const SALYANGOZ = bMET('Salyangozdan Yapıştırıcı', 'Bilim insanları salyangozların sümüksü sıvısından esinlenerek yeni bir yapıştırıcı geliştirdi.', 'Bu yapıştırıcının iki posta pulu büyüklüğündeki parçası bir yetişkin insanın ağırlığını taşıyabiliyor.', 'Ancak yapıştırıcı ıslandığında yapışma özelliğini kaybediyor. Bu yüzden şimdilik yalnızca kuru yerlerde kullanılabiliyor.');
  D.etkinlik = [
    ET('🟢 Haydi Başlayalım', dES('biyomimetik6', 'Canlıyı, öne çıkan özelliğini simgeleyen emojiyle eşleştir.', [['Çita', '⚡ hız'], ['Kartal', '🎯 keskin görüş'], ['Bukalemun', '🫥 gizlenme'], ['Karınca', '💪 güç (ağırlığının çok katını taşır)'], ['Keçi', '⚖️ denge (sarp kayalarda yürür)']])),
    ET('Tahmin Durağı 1', dTH('tahmin', bAF('linear-gradient(135deg,#2e7d32,#11857f)', '🦋', 'Jandarma Çocuk dergisi', 'Teknoloji Doğayı Taklit Ediyor', 'Görselde bir yusufçuk ile bir helikopter yan yana.'), 'Başlıktan ve görselden hareketle metnin konusunu tahmin et.', ['Bilim insanlarının canlılardan esinlenerek yaptığı buluşlar', 'Böceklerin yaşam alanları', 'Helikopter pilotluğu', 'Doğa yürüyüşü önerileri'], 'Başlıktaki “taklit” kelimesi ve iki görselin benzerliği önemli ipuçlarıdır.')),
    ET('2. Anlayalım', dBL('biyomimetik6', '🔎 Kelime avı: Tanımları oku, kelimeleri bul. Hepsi metinden!', [['Bilimsel sonuçları uygulamaya dönüştüren alan', 'TEKNOLOJİ', [0]], ['Dikkatle izleme, inceleme', 'GÖZLEM', [0]], ['Bilgi edinmek için yapılan inceleme', 'ARAŞTIRMA', [0]], ['Daha önce bilinmeyeni bulma', 'KEŞİF', [0]], ['Canlılardan esinlenen bilim dalı', 'BİYOMİMETİK', [0, 3]]], null, null, 'Bu kelimeler metnin anahtar kelimeleridir.')),
    ET('3. Anlayalım', dCK('ozet', 'Metnin özetinde <b>yer alması gereken</b> önemli bilgileri işaretle.', ['Bilim insanları canlılardan esinlenerek buluşlar yapar.', 'Bu bilim dalına biyomimetik denir.', 'Yusufçuktan helikopter, nilüferden kir tutmayan yüzeyler yapılmıştır.', 'Yazarın en sevdiği böcek uğur böceğidir.', 'Dergi her ay yayımlanır.'], [0, 1, 2], ['Ana düşünce.', 'Temel kavram.', 'Önemli örnekler.', 'Metinde böyle bir bilgi yok.', 'Ayrıntı.'])),
    ET('4. Anlayalım', dSN('dgy6', 'Cümlelerde hangi düşünceyi geliştirme yolu kullanılmış?', ['Örneklendirme', 'Tanımlama', 'Benzetme', 'Karşılaştırma'], [['Robotlar, uçaklar, denizaltılar doğadan esinlenen tasarımlardır.', 0], ['İşte bu bilim dalına biyomimetik deniyor.', 1], ['Tıpkı yalıçapkınının gagasının suyu yardığı gibi tren de havayı yarar.', 2], ['Kambur balinalar kocaman vücutlarına rağmen küçük balıklardan daha çevik döner.', 3], ['Yarasalar ses dalgalarıyla yön bulur; radar da böyle çalışır.', 0]])),
    ET('5. Anlayalım', dDY('elestiri', 'Metni ölçütlere göre değerlendiren yargılardan hangileri doğrudur?', [['Başlık metnin içeriğiyle uyumludur.', true], ['Örnekler konuyu anlamak için yeterlidir.', true], ['Metinde açıklanmayan pek çok bilinmeyen terim vardır.', false, 'Terimler örneklerle açıklanır.'], ['Cümleler çok uzun olduğu için anlaşılmıyor.', false, 'Cümleler kısa ve açıktır.']])),
    ET('6. Anlayalım', dES('biyomimetik6', '“Bugün Ne Öğrendim?” içeriğinde anlatılan buluşları esinlenilen canlıyla eşleştir.', [['Dalgıç paletleri', 'Balina kuyruğu'], ['Hızlı tren', 'Yalıçapkını gagası'], ['Güçlü ve hafif lifler', 'Örümcek ağı'], ['Güneş panelleri', 'Bitki yaprakları']])),
    ET('1. Anlatalım', dKN('problemcozum6', SALYANGOZ, 'Haberde buluşun <b>dezavantajı (problemi)</b> hangi cümlede anlatılıyor? Önce bölümü seç, sonra cümleye dokun.', ['Problem (dezavantaj)', 'Buluşun tanıtımı', 'Buluşun gücü', 'Sonuç'], 2, '“Ancak yapıştırıcı ıslandığında…” cümlesi problemi verir.')),
    ET('1. Anlatalım', dAC('problemcozum6', 'Salyangoz yapıştırıcısının ıslanınca yapışmama sorununa doğadan esinlenen bir çözüm öner. (İpucu: Islak kayalara yapışan midyeler, yağmurda yürüyen kertenkeleler…)', [[3, 'Çözüm', ['midye', 'kertenkele', 'ahtapot', 'vantuz', 'su gecirmez', 'kaplama', 'yag', 'nilufer'], 1], [2, 'Gerekçe', ['cunku', 'icin', 'sayesinde', 'gibi'], 1]], 'Midyeler ıslak kayalara sıkıca yapışabiliyor. Bilim insanları midyenin salgıladığı maddeyi inceleyip yapıştırıcıya eklerse yapıştırıcı ıslak yerlerde de kullanılabilir çünkü midye bu maddeyle suyun içinde bile tutunur.')),
    ET('2. Anlatalım', dES('sanat6', 'Canlıların meslek yaptığı “iş hanında” kim hangi dükkânı açardı?', [['Kantaron', 'Eczane (yara iyileştirir)'], ['Örümcek', 'İp ve kumaş atölyesi'], ['Arı', 'Pastane'], ['Kunduz', 'Baraj ve inşaat şirketi'], ['Ateş böceği', 'Lamba dükkânı']])),
    ET('3. Anlatalım', dAC('cikarim', 'Silgi, pil ya da buzdolabından biri bir gün yok olsa hayatımızda neler değişirdi? Birini seç ve iki sonucunu yaz.', [[2, 'Seçim', ['silgi', 'pil', 'buzdolabi'], 1], [3, 'Sonuçlar', ['olurdu', 'gerekirdi', 'zorlasirdi', 'bozulurdu', 'kalmazdi', 'yapamazdik', 'cizerdik', 'dururdu'], 2]], 'Buzdolabı yok olsaydı yiyecekler çabucak bozulurdu. Her gün alışverişe çıkmamız gerekirdi ve yaz aylarında soğuk su içemezdik.')),
    ET('4. Anlatalım', dSN('kisacizgi', 'Kısa çizgi hangi görevde kullanılmış?', ['Heceleri ayırma', 'Kök-gövde-ek ayırma', 'Fiil kökünü gösterme', 'Yapım ekini gösterme'], [['mil-yon-lar-ca', 0], ['balık-çı-lar', 1], ['dön-', 2], ['-lık (isimden isim yapma eki)', 3], ['ta-sa-rım', 0], ['anlat-', 2]])),
    ET('5. Anlatalım', dES('biyomimetik6', 'Buluşu ilham kaynağıyla eşleştir. (Bir tanesi boşta kalabilir!)', [['Hızlı tren', 'Yalıçapkını'], ['Helikopter', 'Yusufçuk'], ['Ayakkabı bantları (cırt cırt)', 'Dulavratotu (pıtrak)'], ['Doğal havalandırmalı bina', 'Termit yuvası']])),
    ET('5. Anlatalım', dSR('problemcozum6', 'Doğadan esinlenerek bir ürün tasarlama adımlarını sıraya koy.', ['Bir problem belirle.', 'Problemi tanımla ve özetle.', 'Doğada bu problemi çözen bir canlı ara.', 'Canlının özelliğinden bir çözüm üret.', 'Tasarımının modelini çiz.'])),
    ET('6. Anlatalım', dKS('biyomimetik6', 'Mesajlaşmayı bağlamdan tamamla.', '— Albatrostan esinlenen [[robot planör|planör]] yapılmış, biliyor musun? — Kuşlar mühendis mi yani? — Bir bakıma! Balinanın yüzgecindeki tümsekler de [[rüzgâr türbini|türbin]] kanatlarına uygulanmış.', null, 'Albatros → planör; balina yüzgeci → rüzgâr türbini.'))
  ];
  D.gorev = [{ ad: 'Görev: Doğanın Mühendisleri', bag: LOTUS, adimlar: [
    dKN('biyomimetik6', LOTUS, 'Metinde nilüfer yaprağının <b>kendini temizleme sebebi</b> hangi cümlede açıklanıyor?', ['Sebep (bilimsel açıklama)', 'Durum', 'Buluş', 'Sonuç'], 2, 'Tümsekler sayesinde su damlaları kiri alıp götürür.'),
    dSR('sirali6', 'Buluşun hikâyesini sırala.', ['Nilüferin çamurda bile temiz kaldığı fark edildi.', 'Yaprak mikroskopla incelendi.', 'Yüzeydeki minik tümsekler keşfedildi.', 'Kir tutmayan bir boya üretildi.']),
    dGK('biyomimetik6', 'Pasif soğutma örneği: Termit yuvasından esinlenen bir binanın enerji harcaması, aynı boyuttaki diğer binalara göre çok daha az. <b>Klasik bina 10 birim, Termit esinli bina 1 birim</b> enerji harcıyor. Ayrıca <b>Güneş panelli bina 5, Yalıtımlı bina 7</b> birim harcıyor. Grafiği oluştur.', [['Klasik bina', 10], ['Yalıtımlı bina', 7], ['Güneş panelli bina', 5], ['Termit esinli bina', 1]], 10, { adim: 1, birim: 'birim', eksen: 'Enerji harcaması', basliklar: ['Bina türlerine göre enerji harcaması', 'Termitlerin sayısı', 'Bina yükseklikleri'], ipz: 'Her basamak 1 birim.' }),
    dMC('cikarim', 'Grafiğe göre termit esinli bina, klasik binaya göre enerjinin yüzde kaçını tasarruf ediyor?', ['%90', '%10', '%50', '%1'], ['Doğru: 10 birimden 1 birime iniş, %90 tasarruf.', 'Harcadığı oran %10’dur.', 'Yarısı değil.', 'Yanlış.']),
    dAC('biyomimetik6', 'Okulunda bir sorunu (sınıflar yazın çok ısınıyor, yağmurda bahçe çamur oluyor…) doğadan esinlenerek çözen bir buluş tasarla. Hangi canlıdan esinlendiğini ve buluşunun nasıl çalıştığını anlat.', [[2, 'Problem', ['sinif', 'bahce', 'okul', 'sicak', 'camur', 'gurultu', 'sorun'], 1], [2, 'Canlı', ['termit', 'nilufer', 'yarasa', 'kus', 'balina', 'arı', 'ari', 'orumcek', 'yaprak', 'agac', 'karinca', 'kaktus'], 1], [1, 'Nasıl çalışır', ['sayesinde', 'gibi', 'boylece', 'calisir', 'saglar'], 1]], 'Sınıflarımız yazın çok ısınıyor. Termit yuvalarından esinlenerek duvarlara açılıp kapanan küçük hava kanalları yapılabilir. Böylece sıcak hava yukarıdan çıkar, serin hava aşağıdan girer ve sınıf klima olmadan serinler.')
  ] }];
  D.uret = [ZOR(dRS('anafikir', '🎨 “Teknoloji Doğayı Taklit Ediyor” metninin ana fikrini (doğa, insanlara buluşlarında ilham kaynağıdır) anlatan bir resim oluştur.', [['🐦', 'yalıçapkını', true], ['🚄', 'hızlı tren', true], ['🪲', 'yusufçuk / böcek', true], ['🚁', 'helikopter', true], ['🪷', 'nilüfer', null], ['🦇', 'yarasa', null], ['🍰', 'pasta', false], ['👑', 'taç', false], ['🎪', 'sirk çadırı', false]], { zemin: ['gok', 'deniz', 'koy'], c: [[3, 'Ana fikir', ['doga', 'ilham', 'esin', 'taklit', 'teknoloji', 'bulus'], 2]], m: 'Doğa buluşlara ilham verir', en: 6 }))];
  D.yazmalar = [
    { baslik: '🧪 Doğadan Esinlenen Buluşum', tur: 'bilgi', gorev: 'Doğadaki bir canlıdan esinlenen hayalî bir buluşu anlatan <b>açıklayıcı</b> bir metin yaz. Metninde en az iki <b>düşünceyi geliştirme yolu</b> (tanımlama, örneklendirme, benzetme, karşılaştırma, sayısal veri) kullan.',
      adimlar: ['Problemi tanıt.', 'Esinlendiğin canlıyı ve özelliğini anlat.', 'Buluşunun nasıl çalıştığını açıkla.', 'Benzetme ya da karşılaştırma yap.', 'Buluşun faydasını özetle.'],
      plan: { soru: 'Metninde neler olacak?', fikir: ['Problem', 'Canlı ve özelliği', 'Buluşun adı', 'Çalışma biçimi', 'Sayısal veri', 'Faydası'], en: 4 },
      taslak: { min: 70, cumle: 5, kelimeler: ['tıpkı', 'gibi', 'örneğin', 'denir', 'daha', 'kısacası'], kelAd: 'Düşünceyi geliştirme ifadeleri', kelEn: 2 },
      ozk: ['Problemi açıkça yazdım.', 'Esinlendiğim canlıyı belirttim.', 'En az iki düşünceyi geliştirme yolu kullandım.', 'Sonuç cümlesi yazdım.'],
      model: 'Yağmurlu günlerde okul bahçesindeki çocuklar ıslanıyor. Bu soruna çözüm olarak “Yaprak Şemsiye”yi tasarladım. Nilüfer yaprağı tıpkı bir şemsiye gibi suyu üzerinden kaydırır. Benim şemsiyemin yüzeyi de nilüfer yaprağındaki minik tümseklerle kaplı olacak. Örneğin üzerine çamurlu su sıçrasa bile kir tutmayacak. Kısacası doğa, bize kuru ve temiz kalmanın yolunu gösteriyor.' }
  ];
})();
/* =====================================================================
   6. SINIF – KİTAPLA UYUMLU · TEMA 5 · METİN 4: Bu Festival Bir Başka (2. kitap s. 94–104)
   Kitap: Haydi başlayalım (Hürkuş, Kaan, Gökbey, Bayraktar çağrışımı), ÖN BİLGİLERİ HAREKETE GEÇİRME stratejisi,
   1. Anlayalım (bildiklerim-öğrendiklerim), 2. (hikâye unsurları ve etkileşimi), 3. (TEKNOFEST bilgi görseli),
   4. (festival düzenleme), 5. (Uçarız Göklerde: söz sanatı), 6. (eş anlamlı ifadeler),
   1. Anlatalım (önemli olaylar, özet), 2. (teknoloji ve doğa dostu şehir), 3. (robot/drone hikâyesi),
   4. (şart işlevli söz varlığı zinciri), 5. (özne-yüklem uyumuyla doğaçlama), 6. (davetiye), 7. (uzay gezisi puanlı
   yazı), 8-9. (özne-yüklem uyumu), 10. (TUSAŞ afişi); Okumak gibisi yok: Bitmek Bilmez…; Üretmek; Haydi bitirelim
   ===================================================================== */
Object.assign(KONULAR, {
  onbilgi6: { a: 'Ön bilgileri harekete geçirme stratejisi', g: 'Okuma', kz: 'Okumadan önce konu hakkında bildiklerini hatırlar, okurken yeni bilgilerle karşılaştırır ve günlük hayatla ilişkilendirir.', on: 'Okumadan önce “Bu konuda ne biliyorum?” diye iki üç not al; okuduktan sonra “Yeni ne öğrendim?” sorusunu cevapla.' },
  davetiye6: { a: 'Davetiye yazma', g: 'Yazma', kz: 'Hedef kitleye uygun hitap, selam ve sonlandırma ifadeleri kullanarak davetiye yazar.', on: 'Davetiyede “kim, neye, ne zaman, nerede” sorularının cevabı mutlaka olmalı; hitabı davet ettiğin kişiye göre seç.' }
});
KONU('onbilgi6', 'Ön bilgilerimi kullanıyorum', '🧠', [
  KART('Bildiğinden başla', ['dusun', 'Yeni bilgi, eski bilgiye tutunarak kalıcı olur.'],
    `${TBL(['Aşama', 'Ne yaparsın?'], [['Okumadan önce', 'Konu, tür ve görsellerle ilgili aklına gelenleri not et.'], ['Okurken', 'Eski bilgilerini yeni bilgilerle karşılaştır: Doğrulandı mı? Değişti mi?'], ['Okuduktan sonra', 'Öğrendiklerini notlarına ekle; günlük hayatta nasıl kullanabileceğini düşün.']])}
     ${OR('<b>Önceden bildiklerim:</b> TEKNOFEST bir teknoloji festivali.', '<b>Bu metinden öğrendiklerim:</b> Festivalde Sanal Gerçeklik Tüneli, roket fırlatma ve Türk Yıldızları gösterisi var.')}`,
    { t: 'sinif', q: 'Bilgi okumadan önce mi, okuduktan sonra mı yazılır?', sut: ['Önceden bildiklerim', 'Metinden öğrendiklerim'], s: [['Türkiye’nin yerli uçakları var.', 0], ['Ali festivalde bir astronotla tanıştı.', 1], ['Festivaller kalabalık olur.', 0], ['Türk Yıldızları gösterisinde duman izleri bırakılır.', 1]] })
], KONULAR.onbilgi6);
KONU('davetiye6', 'Davetiye nasıl yazılır?', '💌', [
  KART('Davetiyenin bölümleri', ['mutlu', 'İyi bir davetiye kısa, açık ve nazik olur.'],
    `${TBL(['Bölüm', 'Örnek'], [['Hitap', 'Sayın Valim, / Sevgili Arkadaşlar,'], ['Davetin konusu', 'Okulumuzda düzenlenecek “Bilim ve Teknoloji Festivali”ne…'], ['Zaman ve yer', '15 Mayıs Cuma, saat 10.00’da okul spor salonunda'], ['Nazik bir istek', 'Sizleri aramızda görmekten mutluluk duyarız.'], ['İmza', '6/A Sınıfı öğrencileri']])}
     ${DK('Hitap davet edilen kişiye uygun olmalıdır: Bir valiye “Selam dostum” yazılmaz!')}`,
    { t: 'sira', q: 'Davetiyenin bölümlerini doğru sıraya koy.', o: ['Sayın Müdürüm,', 'Okulumuzda düzenlenecek teknoloji festivaline sizi davet ediyoruz.', 'Festival 15 Mayıs Cuma günü saat 10.00’da bahçede başlayacaktır.', 'Sizi aramızda görmekten mutluluk duyarız.', '6/A Sınıfı'] })
], KONULAR.davetiye6);
KONU_EKLE('ozneyuklem', [
  KART('Yüklem özneye uyar', ['dusun', 'Özne “ben” ise yüklem “-m”, “biz” ise “-k / -z” alır.'],
    `${KK('Kural', 'Türkçede özne ve yüklem kişi yönünden uyumlu olmalıdır. Yüklem daima özneye ait kişi eklerini alır.')}
     ${TBL(['Özne', 'Yüklem', 'Örnek'], [['Ben', '-m', 'Ben merak ett<b>im</b>.'], ['Sen', '-n', 'Sen bekled<b>in</b>.'], ['O', '(ek yok)', 'O vardı.'], ['Biz', '-k / -z', 'Biz bakabiliyormuş<b>uz</b>, biz bekled<b>ik</b>.'], ['Siz', '-nız / -niz', 'Siz gördünüz.'], ['Onlar', '-lar / (ek yok)', 'Onlar geldi(ler).']])}
     ${DK('Birden çok özne varsa ve içinde “ben” geçiyorsa yüklem “biz”e göre çekimlenir: “Annem, babam ve ben festivale <b>gittik</b>.” (gittim ✗)')}`,
    { t: 'bosluk', q: 'Özneye uygun yüklemi seç.', metin: 'Annem, babam ve ben festivale [[gittik|gittim|gittiler]]. Ada da bana orada neler hissettiğini [[anlattı|anlattık|anlattım]]. Keşke biz de [[uçabilseydik|uçabilseydiniz|uçabilseydi]]!', x: 'ben + başkaları → biz (gittik); Ada → o (anlattı); biz → uçabilseydik.' })
]);

(function () {
  const D = DERS.t5m4;
  D.kart = ['onbilgi6', 'unsur', 'ozneyuklem', 'islevsoz6', 'davetiye6', 'cokluortam'];
  const FEST = bMET('Gökyüzündeki Yıldızlar', 'Cumartesi sabahı ailemle birlikte festival alanına girdiğimde gözlerim fal taşı gibi açıldı. Her yerde uçaklar, helikopterler ve robotlar vardı.', 'Öğleden sonra herkes gökyüzüne baktı. Türk Yıldızları jet motorlarının gürültüsüyle geldi, gökyüzüne kırmızı beyaz duman izleri çizdi. Uçaklar birbirine öyle yaklaştı ki nefesimi tuttum.', 'Gösteri bitince bütün kalabalık “Yaşasın Türk Yıldızları!” diye bağırdı. O akşam eve dönerken içimde kelebekler uçuşuyordu; büyüyünce pilot olmaya karar verdim.');
  D.etkinlik = [
    ET('🟢 Haydi Başlayalım', dSN('onbilgi6', 'Ön bilgilerinle bu millî teknoloji ürünlerini türüne göre ayır.', ['Uçak', 'Helikopter', 'İnsansız hava aracı'], [['Hürkuş', 0], ['Gökbey', 1], ['KAAN', 0], ['Bayraktar TB2', 2], ['T129 ATAK', 1], ['ANKA', 2]])),
    ET('1. Anlayalım', dSN('onbilgi6', 'Notları uygun yere yerleştir.', ['Önceden bildiklerim (tahmin)', 'Bu metinden öğrendiklerim'], [['Festivallerde eğlenceli etkinlikler olur.', 0], ['Festivalde ABD’den gelen bir kadın astronot vardı.', 1], ['Uçaklar gökyüzünde gösteri yapabilir.', 0], ['Sanal Gerçeklik Tüneli’nde Dünya’ya uzaydan bakılabiliyor.', 1], ['Ali gösteriden sonra pilot olmaya karar verdi.', 1]])),
    ET('2. Anlayalım', dHR('unsur', 'hikaye', '', 'Metindeki hikâye unsurlarını kutulara yerleştir.', ['Şahıs ve varlık kadrosu|👥=Ali, kardeşi Ada, annesi, babası, kadın astronot', 'Zaman|⏳=Cumartesi günü', 'Mekân|📍=Festival alanı, Ali’nin evi', 'Olay örgüsü|⚡=Ali’nin ailesiyle TEKNOFEST’e gitmesi, çok etkilenmesi ve eve dönünce ailesine teşekkür etmesi'], ['Pazartesi sabahı', 'Okul bahçesi'], FEST)),
    ET('2. Anlayalım', dES('unsur', 'Hikâye unsurlarının birbirini nasıl etkilediğini gösteren cümleleri tamamla.', [['Ali’nin anne ve babası TEKNOFEST’e gitmeseydi', 'Ali ve Ada da gidemezdi.'], ['TEKNOFEST hafta içi olsaydı', 'okul yüzünden TEKNOFEST’e gidemezdi.'], ['Ali TEKNOFEST’te astronotu görmeseydi', 'astronot olmayı istemeyecekti.']])),
    ET('3. Anlayalım', dCK('cokluortam', '“TEKNOFEST 1 milyon 630 bin yarışmacı başvurusuyla rekor tazeledi” bilgi görselinde hangi ögeler yer alıyor?', ['Yazı', 'Grafik', 'Sayısal veri', 'Logo', 'Fotoğraf', 'Harita'], [0, 1, 2, 3, 4], ['Başlık ve açıklamalar.', 'Yıllara göre sütunlar.', 'Başvuru sayıları.', 'TEKNOFEST logosu.', 'Festival kalabalığı.', 'Görselde harita yok.'], bGR('TEKNOFEST yarışmacı başvuruları (bin kişi)', [['2018', 20], ['2019', 50], ['2020', 100], ['2021', 200], ['2022', 600], ['2023', 1000], ['2024', 1630]], ' bin', 'Kaynak: ders kitabındaki bilgi görseli'))),
    ET('3. Anlayalım', dMC('cokluortam', 'Bilgi görselindeki <b>fotoğrafın</b> işlevi nedir?', ['Festivale katılımın yüksek olduğu bilgisini destekler.', 'Tek başına yeni bir bilgi verir.', 'Grafiğin sayılarını tekrarlar.', 'Hiçbir işlevi yoktur.'], ['Doğru: kalabalık fotoğrafı rakamları destekler.', 'Kalabalık bilgisi grafikte de var.', 'Sayı içermez.', 'İşlevi vardır.'])),
    ET('4. Anlayalım', dKS('cikarim', 'Gelecekteki bir TEKNOFEST’i düzenleyen ekipte olduğunu düşün ve cümleyi tamamla.', 'Düzenleyeceğim festival sadece [[havacılık|uçak|uzay]] değil, [[teknoloji|bilim|robot]] alanlarını da kapsayacak.', null, 'Metinde festival yalnızca uçaklarla sınırlı değildir: roket, robot ve sanal gerçeklik de vardır.')),
    ET('5. Anlayalım', dMC('sanat6', '“Uçarız Göklerde – Hürkuş – Gökbey” içeriğinde uçaklar kendilerini anlatıyor. Hangi söz sanatına başvurulmuştur ve anlatıma katkısı nedir?', ['Konuşturma (kişileştirme); içeriği daha ilgi çekici yapar.', 'Abartma; içeriği daha bilimsel yapar.', 'Karşıtlık; içeriği daha kısa yapar.', 'Hiçbir söz sanatı yoktur.'], ['Doğru.', 'Uçakların konuşması abartma değil konuşturmadır.', 'Karşıtlık yok.', 'Konuşturma vardır.'])),
    ET('6. Anlayalım', dES('kelimeanlam', 'İçerikteki ifadelerin yerine kullanılabilecek kelimeleri eşleştir.', [['kıymet bilmek', 'değer vermek'], ['kanat kanada gelmek', 'birlik olmak, yan yana durmak'], ['kalpleri iyilikle dolmak', 'iyi niyetli olmak'], ['dostlar bir aile gibidir', 'dostlar birbirine çok yakındır']])),
    ET('1. Anlatalım', dSR('olayorgusu', 'Önemli olayları kronolojik sıraya diz.', ['Ali ve ailesi cumartesi festivale gitti.', 'Ali bir kadın astronotla tanıştı.', 'Sanal Gerçeklik Tüneli’nde Dünya’ya uzaydan baktı.', 'Türk Yıldızları’nın gösterisini izledi.', 'Eve dönünce pilot olmaya karar verdi ve ailesine teşekkür etti.'])),
    ET('2. Anlatalım', dCK('elestiri', '“Teknoloji ve Doğa Dostu” bir şehrin özelliklerini işaretle.', ['Akıllı atık toplama ve geri dönüşüm', 'Bisiklet yolları ve toplu taşıma', 'Güneş enerjili duraklar', 'Her eve ikişer otomobil', 'Bütün parkların otoparka dönüştürülmesi'], [0, 1, 2], ['Doğru.', 'Doğru.', 'Doğru.', 'Trafiği ve kirliliği artırır.', 'Doğaya zarar verir.'])),
    ET('4. Anlatalım', dKS('islevsoz6', '<b>Şart</b> zinciri oyunu: Her cümle bir öncekinin devamı olsun. Boşlukları şart bildiren biçimle doldur.', 'Uçak icat [[edilmeseydi]] uzak mesafelere gitmek günler sürerdi. Şayet uzak mesafelere gitmek günler [[sürseydi]] turizm amaçlı seyahatler azalırdı.', null, 'Şart: -sa/-se, şayet, eğer, -dıkça, -ınca.')),
    ET('5. Anlatalım', dBS('ozneyuklem', 'Özneye uygun yüklemi seç.', 'Ben festivalde çok [[eğlendim|eğlendik|eğlendi]]. Biz roket fırlatmayı [[izledik|izledim|izlediniz]]. Siz de gelecek yıl [[gelirsiniz|geliriz|gelirim]]. Kardeşim ve ben fotoğraf [[çektik|çektim|çekti]].', 'Kardeşim ve ben = biz → çektik.')),
    ET('6. Anlatalım', dSR('davetiye6', 'Okulunuzdaki teknoloji festivali için yazılan davetiyenin bölümlerini sıraya koy.', ['Sayın Kaymakamım,', 'Okulumuzda düzenleyeceğimiz “Geleceğin Mucitleri” teknoloji festivaline sizi davet ediyoruz.', 'Festival 20 Mayıs Salı günü saat 10.00’da okul bahçesinde başlayacaktır.', 'Öğrencilerimizin projelerini görmeniz bizi çok mutlu edecektir.', 'Saygılarımızla, 6/A Sınıfı'])),
    ET('7. Anlatalım', dSN('sanat6', 'Uzay gezisi yazısından alınan cümlelerde hangi unsur var? (Puanlı yazı: abartma 20, atasözü 15, karşılaştırma 15, diğerleri 10)', ['Karşılaştırma', 'Benzetme', 'Kişileştirme', 'Abartma', 'Atasözü', 'Deyim'], [['Gittiğim gezegenin ısı kaynağı Güneş’ten bin kat küçüktü.', 0], ['Gezegenin yüzeyi bir paten pisti gibi kaygandı.', 1], ['Yanından geçerken Satürn bana göz kırptı.', 2], ['Böyle bir uzay gezisinin hayalini binlerce kez kurmuştum.', 3], ['Ninem hep “Yatan aslandan gezen tilki yeğdir.” der.', 4], ['Uzay aracına binerken arkamdan seslendi: “Yolun açık olsun.”', 5]])),
    ET('8. Anlatalım', dIS('ozneyuklem', 'Özneyle uyumsuz <b>yanlış</b> yüklemlere dokun.', 'Annem, babam, kardeşim ve ben TEKNOFEST’e {gittim}. Ada da bana orada neler hissettiğini {anlattık}. Keşke biz de {uçabilseydiniz}! Ben o gün çok mutlu oldum.', 'Doğruları: gittik, anlattı, uçabilseydik.')),
    ET('10. Anlatalım', dES('cokluortam', 'TUSAŞ’ın hava araçlarını türleriyle eşleştir.', [['KAAN', 'Millî Muharip Uçak (5. nesil)'], ['Hürjet', 'Jet eğitim uçağı'], ['Gökbey', 'Genel maksat helikopteri'], ['ANKA-3', 'İnsansız savaş uçağı'], ['Türksat / Göktürk', 'Uydu']])),
    ET('Okumak Gibisi Yok', dMC('anafikir', '“Bitmek Bilmez…” metnindeki meraklı aile hep sorular sorar; nine de “Yüzyıllardır bütün insanlar sorular sorup yanıtlarını araştırıyorlar.” der. Metnin iletisi nedir?', ['Merak etmek ve soru sormak bilimin başlangıcıdır.', 'Çok soru sormak ayıptır.', 'Piknikler sıkıcıdır.', 'Ninelerin her şeyi bilmesi gerekir.'], ['Doğru.', 'Metin tam tersini savunur.', 'İlgisiz.', 'Böyle bir ileti yok.'])),
    ET('Haydi Bitirelim', dBS('noktalama6', 'Uygun noktalama işaretini seç.', 'Şair şöyle diyor bir şiirinde[[:|,|.]] Bir küçük çocukla[[/|.|!]]Bir küçücük kuş[[/|:|;]]Rüyalar içinde[[/|.|,]]Arkadaş olmuş[[.|/|:]] “Buluş” kelimesi “bul[[-|/|:]]” kökünden türetilmiştir.', 'İki nokta (açıklama öncesi), eğik çizgi (dize), kısa çizgi (fiil kökü).'))
  ];
  D.gorev = [{ ad: 'Görev: Festival Muhabiri', bag: bGR('TEKNOFEST yarışmacı başvuruları (bin kişi)', [['2018', 20], ['2019', 50], ['2020', 100], ['2021', 200], ['2022', 600], ['2023', 1000], ['2024', 1630]], ' bin', 'Kaynak: ders kitabındaki bilgi görseli'), adimlar: [
    dMC('cikarim', 'Grafiğe göre başvuru sayısı hangi iki yıl arasında <b>en çok</b> arttı?', ['2023 – 2024', '2018 – 2019', '2020 – 2021', '2021 – 2022'], ['Doğru: 630 bin artış.', '30 bin.', '100 bin.', '400 bin.']),
    dGK('cokluortam', 'Bilgi görselindeki ilk dört yılın başvurularını (bin kişi) grafiğe dök: <b>2018: 20, 2019: 50, 2020: 100, 2021: 200</b>.', [['2018', 20], ['2019', 50], ['2020', 100], ['2021', 200]], 200, { adim: 10, birim: 'bin kişi', eksen: 'Başvuru (bin kişi)', basliklar: ['TEKNOFEST’e yıllara göre başvuru sayısı', 'Festivaldeki uçak sayısı', 'Bilet fiyatları'], ipz: 'Her basamak 10 bin kişi.' }),
    dMC('cikarim', '2018’den 2021’e başvurular kaç katına çıkmıştır?', ['10 katına', '2 katına', '5 katına', '100 katına'], ['Doğru: 20 binden 200 bine.', 'Yanlış.', 'Yanlış.', 'Yanlış.']),
    dAC('ozneyuklem', 'Festivalden haber yapan bir muhabir olarak üç cümlelik bir haber girişi yaz. Cümlelerinden birinde öznen “biz” olsun ve yüklemi özneye uygun çekimle.', [[3, 'Özne-yüklem uyumu (biz)', ['biz', 'izledik', 'gordük', 'gorduk', 'gittik', 'konustuk', 'katildik', 'ogrendik', 'sahit olduk'], 2], [2, 'Haber bilgisi', ['teknofest', 'festival', 'basvuru', 'milyon', 'bin', 'ziyaretci'], 1]], 'TEKNOFEST bu yıl 1 milyon 630 bin başvuruyla rekor kırdı. Biz de festival alanında Türk Yıldızları’nın gösterisini izledik. Ziyaretçiler roket fırlatma alanında uzun kuyruklar oluşturdu.')
  ] }];
  D.uret = [ZOR(dRS('anafikir', '🎨 “Bu Festival Bir Başka” metninin iletisini (bilim ve teknoloji festivalleri çocuklara ilham verir, hayallerini büyütür) anlatan bir resim oluştur.', [['✈️', 'uçak', true], ['🚀', 'roket', true], ['🧑‍🚀', 'astronot', true], ['👨‍👩‍👧‍👦', 'aile', true], ['🤖', 'robot', null], ['🇹🇷', 'bayrak', null], ['🧁', 'kek', false], ['🐄', 'inek', false], ['🎻', 'keman', false]], { zemin: ['gok', 'sehir'], c: [[3, 'Ana fikir', ['ilham', 'hayal', 'teknoloji', 'festival', 'pilot', 'astronot'], 2]], m: 'Teknoloji festivali hayallerimize ilham verir', en: 6 }))];
  D.yazmalar = [
    { baslik: '💌 Teknoloji Festivali Davetiyesi', tur: 'mektup', gorev: 'Okulunuzda bir teknoloji festivali düzenleneceğini düşün. Bir kişiye (kaymakam, okul müdürü, aile büyüğü ya da arkadaşın) <b>davetiye</b> yaz. Hitap, davetin konusu, zaman-yer, nazik bir istek ve imza bölümleri olsun.',
      adimlar: ['Davet edeceğin kişiyi seç.', 'Uygun hitapla başla.', 'Festivalin adını ve içeriğini kısaca anlat.', 'Tarih, saat ve yeri yaz.', 'Nazik bir cümle ve imza ile bitir.'],
      plan: { soru: 'Davetiyende hangi bilgiler olacak?', fikir: ['Festivalin adı', 'Tarih ve saat', 'Yer', 'Etkinlikler', 'Nazik istek', 'İmza'], en: 4 },
      taslak: { min: 40, cumle: 4, kelimeler: ['Sayın', 'Sevgili', 'davet', 'saat', 'mutluluk duyarız'], kelAd: 'Davetiye ifadeleri', kelEn: 2, baslatici: ['Sayın ', 'Sevgili '] },
      ozk: ['Uygun hitap kullandım.', 'Zaman ve yeri yazdım.', 'Nazik bir istek ekledim.', 'İmza bölümü var.'],
      model: 'Sayın Müdürüm,<br>Okulumuzda düzenleyeceğimiz “Geleceğin Mucitleri” teknoloji festivaline sizi davet ediyoruz. Festivalde robot yarışması, su roketi fırlatma ve yapay zekâ sunumları yer alacak. Festival 20 Mayıs Salı günü saat 10.00’da okul bahçesinde başlayacaktır. Sizi aramızda görmekten mutluluk duyarız.<br>Saygılarımızla,<br>6/A Sınıfı Öğrencileri' },
    { baslik: '🪐 Uzay Gezisi Defteri (puanlı yazı)', tur: 'hikaye', gorev: 'Bir uzay gezisi yaptığını düşünerek defterine bir yazı yaz. Açık iletilerini anlaşılır biçimde ver; örtük iletilerini desteklemek için şu unsurları kullan ve puanını topla: <b>karşılaştırma (15), benzetme (10), kişileştirme (10), konuşturma (10), abartma (20), atasözü (15), deyim (10), mecaz (10)</b>.',
      adimlar: ['Gezinin başlangıcını anlat.', 'Gezegeni betimle.', 'En az dört unsur kullan.', 'Topladığın puanı hesapla.'],
      plan: { soru: 'Hangi unsurları kullanacaksın?', fikir: ['Karşılaştırma', 'Benzetme', 'Kişileştirme', 'Konuşturma', 'Abartma', 'Atasözü', 'Deyim', 'Mecaz'], en: 4 },
      taslak: { min: 70, cumle: 6, kelimeler: ['gibi', 'kat', 'bin', 'dedi', 'göz kırptı', 'yolun açık olsun'], kelAd: 'Söz sanatı ipuçları', kelEn: 3 },
      ozk: ['En az dört unsur kullandım.', 'Puanımı hesapladım.', 'Özne-yüklem uyumuna dikkat ettim.', 'Olaylar sıralı.'],
      model: 'Uzay aracına binerken annem “Yolun açık olsun.” dedi. Gittiğim gezegenin güneşi bizim Güneş’ten bin kat küçüktü. Yüzeyi bir paten pisti gibi kaygandı. Yanından geçerken Satürn bana göz kırptı. Bu gezinin hayalini binlerce kez kurmuştum! Gezegende yaşayanlar misafirlere karşı çok sıcaktı. Ninem hep “Yatan aslandan gezen tilki yeğdir.” der; haklıymış.' }
  ];
})();
/* =====================================================================
   6. SINIF – KİTAPLA UYUMLU · TEMA 6 · METİN 1: Avrupa Şampiyonu Dünya İkincisi Gönüllerin Birincisi
   Sümeyye Boyacı (2. kitap s. 114–121)
   Kitap: Haydi başlayalım (başarının şartı, eksiklik güç olur mu), 1. Anlayalım (deyim tablosu), 2. (ifade-görsel,
   çoklu ortam), 3. (ilham vericilik, cümle uzunluğu eleştirisi), 4. (düşünceyi geliştirme yolları), 1. Anlatalım
   (yaratıcılık normu), 2. (Sare Aydın haberi, 5N1K problem), 3. (paralimpik sunum), 4. (masala dönüştürme),
   5. (zorlukları aşma kuralı, slogan), 6. (noktalama deniz feneri)
   ===================================================================== */
Object.assign(KONULAR, {
  noktalama6: { a: 'Noktalama işaretleri (virgül, iki nokta, kısa çizgi, eğik çizgi)', g: 'Noktalama', kz: 'Virgül, iki nokta, kısa çizgi ve eğik çizgiyi işlevlerine uygun kullanır.', on: 'İşaretin görevini sor: Ret-kabul-teşvik sonrası mı (virgül), açıklama öncesi mi (iki nokta), kök-ek ayrımı mı (kısa çizgi), yan yana dize mi (eğik çizgi)?' },
  biyografi6: { a: 'Otobiyografi ve biyografi', g: 'Metin türü', kz: 'Bir kişinin hayatını anlatan metinlerde birinci ve üçüncü kişili anlatımı ayırt eder; önemli dönüm noktalarını belirler.', on: 'Kişi kendi hayatını “ben” diye anlatıyorsa otobiyografi, başkası “o” diye anlatıyorsa biyografidir.' }
});
KONU('noktalama6', 'Noktalama deniz feneri', '🗼', [
  KART('Dört işaret, dört görev', ['dusun', 'Noktalama işaretleri okurun yolunu aydınlatan fenerlerdir.'],
    `${TBL(['İşaret', 'Görev', 'Örnek'], [['Virgül ( , )', 'Ret, kabul ve teşvik bildiren ifadelerden sonra', 'Evet<b>,</b> İdil Biret dünyaca ünlü bir piyanisttir. / Haydi<b>,</b> başla!'], ['İki nokta ( : )', 'Açıklama, örnekleme veya liste öncesinde', 'Şu sözü not aldı<b>:</b> “Düşünmek kolay, yapmak zordur.”'], ['Kısa çizgi ( - )', 'Kelimelerin kök, gövde ve eklerini ayırmak', 'bil<b>-</b>im, göz<b>-</b>lük<b>-</b>çü'], ['Eğik çizgi ( / )', 'Şiir dizelerini yan yana yazarken ayırmak', 'Kırmızı gülün alı var<b>/</b>Kolay kolay gelir miydi']])}`,
    { t: 'sinif', q: 'Renkli işaret hangi görevde kullanılmış?', sut: ['Ret-kabul-teşvik sonrası', 'Açıklama / liste öncesi', 'Kök-ek ayırma', 'Dizeleri ayırma'], s: [['Hayır, bu yarışı bırakmayacağım.', 0], ['Başarının üç sırrı vardır: azim, çalışma, sabır.', 1], ['yüz-me', 2], ['Bir küçük çocukla/Bir küçücük kuş', 3], ['Tamam, yarın antrenmana gelirim.', 0], ['Annem şöyle dedi: “Vazgeçme!”', 1]] })
], KONULAR.noktalama6);
KONU('biyografi6', 'Hayat hikâyeleri', '📔', [
  KART('Otobiyografi mi, biyografi mi?', ['mutlu', 'Kim anlatıyor? Sorunun cevabı türü belirler.'],
    `${TBL(['', 'Otobiyografi', 'Biyografi'], [['Kim yazar?', 'Kişi kendi hayatını yazar.', 'Başka biri o kişinin hayatını yazar.'], ['Anlatım', '1. kişi (ben, biz)', '3. kişi (o, onlar)'], ['Örnek', '“2003 yılında Eskişehir’de dünyaya geldim.”', '“Eflatun Cem Güney 1896’da Malatya’da doğdu.”']])}
     ${KK('Dönüm noktası', 'Bir kişinin hayatının yönünü değiştiren önemli olaydır: İlk resim sergisi, yüzmeye başlamak, şampiyonluk…')}`,
    { t: 'sinif', q: 'Cümle hangi türe daha uygun?', sut: ['Otobiyografi', 'Biyografi'], s: [['5,5 yaşında yüzmeye başladım.', 0], ['Jale İnan Perge’de kazılar yaptı.', 1], ['Hedefim spor psikoloğu olmak.', 0], ['Piri Reis haritasını Yavuz Sultan Selim’e sundu.', 1]] })
], KONULAR.biyografi6);

(function () {
  const D = DERS.t6m1;
  D.kart = ['biyografi6', 'deyim', 'dgy6', 'noktalama6', 'problemcozum6', 'cokluortam'];
  const SARE = bMET('Tekerlekli Doktor', 'Tokatlı bir ailenin beş çocuğundan biri olan Sare Aydın doğuştan bedensel engelliydi. Hastalığı yüzünden çocukluğunun büyük kısmı hastanelerde geçti; en büyük hayali doktor olmaktı.', 'Okulda sınıf atlayarak ilerledi, liseyi birincilikle bitirdi. Engelli bir tıp mezunu olup olmadığını araştırdı ama bulamadı. Bir öğretmeninin “Bu yolu sen neden açmayasın?” sözü onu cesaretlendirdi.', 'Tıp fakültesini de birincilikle bitiren Dr. Aydın bugün “Engelli Sare değilim, hekim Sare’yim.” diyor. En büyük engelin rampaların önüne park eden araçlar gibi insanların davranışları olduğunu söylüyor.');
  D.etkinlik = [
    ET('🟢 Haydi Başlayalım', dCK('biyografi6', 'Sence başarıya ulaşmanın en önemli şartları hangileridir? (Metinden ipuçlarıyla işaretle.)', ['Azim ve kararlılık', 'Destek olan bir aile ve öğretmenler', 'Düzenli çalışma', 'Hiç zorluk yaşamamak', 'Şans'], [0, 1, 2], ['Sümeyye’nin hayatında açıkça görülür.', 'Sümeyye başarısında ekibinin payını vurgular.', 'Yıllarca havuz ve kamplarda çalıştı.', 'Sümeyye pek çok zorluk yaşadı.', 'Metin başarıyı şansa değil emeğe bağlar.'])),
    ET('1. Anlayalım', dES('deyim', 'Deyimleri anlamları ve yerine kullanılabilecek deyimlerle eşleştir.', [['aklının ucundan bile geçmemek', 'Hiç düşünmemek (akla hayale gelmemek)'], ['dünyaya gelmek', 'Doğmak'], ['gözü arkada kalmamak', 'İçi rahat olmak'], ['göğsü kabarmak', 'Gurur duymak']])),
    ET('1. Anlayalım', dKS('deyim', 'Cümleyi deyim kullanmadan yeniden yaz: “12 saatte öğrendiğim yüzmede bir gün bu noktaya geleceğim aklımın ucundan bile geçmezdi.”', '12 saatte öğrendiğim yüzmede bir gün bu noktaya geleceğimi hiç [[düşünmezdim|düşünmemiştim|düşünmüyordum]].', null, '“Aklının ucundan bile geçmemek” = hiç düşünmemek.')),
    ET('2. Anlayalım', dSN('biyografi6', 'Sümeyye’nin hayatındaki olayları zaman sırasına göre gruplandır.', ['Erken çocukluk (0-6 yaş)', 'Okul yılları ve sanat', 'Spor kariyeri'], [['3,5 yaşında kalem tutmayı öğrendi.', 0], ['4 yaşında gül resmi çizdi.', 0], ['31 tablodan oluşan ebru sergisi açtı.', 1], ['Sergiden kazandığı parayla dikiş makinesi aldı.', 1], ['2018’de Dublin’de Avrupa şampiyonu oldu.', 2], ['2019’da Londra’da dünya ikincisi oldu.', 2]])),
    ET('2. Anlayalım', dMC('cokluortam', 'Metindeki “2019’da Londra’da 0,3 saniye farkla ikinci oldum” cümlesinin yanına madalyalı fotoğraf konmuştur. Fotoğrafın işlevi nedir?', ['Anlamı destekleme', 'Eş anlam oluşturma (aynı bilgiyi kelimesi kelimesine tekrarlama)', 'Tek başına yeni anlam oluşturma', 'İşlevi yoktur.'], ['Doğru: başarıyı görsel olarak destekler.', 'Fotoğraf saniye bilgisini vermez.', 'Metin olmadan madalyanın hikâyesi anlaşılmaz.', 'Bir işlevi vardır.'])),
    ET('3. Anlayalım', dDY('elestiri', 'Metni ölçütlere göre değerlendir.', [['Başarı hikâyesi ilham vericidir çünkü zorluklara rağmen hedeflere ulaşıldığını gösterir.', true], ['Metindeki cümleler çok uzun olduğu için hiç anlaşılmıyor.', false, 'Cümleler genellikle anlaşılırdır.'], ['Yazar başarısını yalnızca kendine bağlamıştır.', false, 'Ailesine, öğretmenlerine ve kurumlara teşekkür eder.'], ['Metin okura doğrudan seslenerek biter.', true]])),
    ET('4. Anlayalım', dSN('dgy6', 'Cümlelerde hangi düşünceyi geliştirme yolu kullanılmış?', ['Sayısal verilerden yararlanma', 'Karşılaştırma', 'Örneklendirme'], [['2019’da Londra’daki dünya şampiyonasında 0,3 saniyelik farkla ikinci oldum.', 0], ['31 tablodan oluşan ilk kişisel ebru sergimi açtım.', 0], ['Rakibimin kollarının olması onun için büyük bir avantajdı.', 1], ['Meksika’dan Finlandiya’ya, Singapur’dan ABD’ye pek çok yarışmaya katıldım.', 2]])),
    ET('4. Anlayalım', dCK('dgy6', 'Sayısal verilerin metne katkısı nelerdir?', ['Açıklık', 'İnandırıcılık', 'Tutarlılık', 'Abartma'], [0, 1, 2], ['Bilgiyi kesinleştirir.', 'Kanıt sunar.', 'Olayları belirli bir düzende verir.', 'Sayısal veri abartma değildir.'])),
    ET('1. Anlatalım', dAC('anafikir', '“Bence yaratıcılık … demektir.” cümlesini tamamla. Sonra Sümeyye Boyacı’nın bu tanıma uyup uymadığını metinden bir örnekle göster.', [[2, 'Tanım', ['yaraticilik', 'demektir', 'farkli', 'yeni', 'ozgun'], 2], [2, 'Metinden örnek', ['resim', 'ayak', 'ebru', 'dikis', 'kiyafet', 'yuzme', 'kalem'], 1], [1, 'Değerlendirme', ['uyuyor', 'uygun', 'yaratici', 'cunku'], 1]], 'Bence yaratıcılık, bir engeli farklı bir yoldan aşmak demektir. Sümeyye kolları olmadığı hâlde ayaklarıyla resim yaptı ve kendi kıyafetlerini dikti; bu yüzden tanımıma tam uyuyor.')),
    ET('2. Anlatalım', dES('problemcozum6', '“Tekerlekli Doktor” haberini 5N1K ile problem çözme sorularına göre eşleştir.', [['Problem nedir?', 'Engelli bireylerin önüne çıkan fiziksel engeller'], ['Nerede karşılaşılıyor?', 'Rampalar, park yerleri, lavabolar'], ['Neden ortaya çıkıyor?', 'Bazı insanların duyarsız davranışları'], ['Kimler çözebilir?', 'Herkes: sürücüler, yöneticiler, biz']])),
    ET('2. Anlatalım', dKN('problemcozum6', SARE, 'Haberde Sare Aydın’ın asıl engeli neye bağladığını gösteren cümle hangisidir?', ['İnsanların davranışları', 'Kendi bedeni', 'Okul notları', 'Ailesinin yoksulluğu'], 3, 'Son paragraf: rampaların önüne park eden araçlar.')),
    ET('3. Anlatalım', dSN('cokluortam', 'Paralimpik sporcular sunumunda ögeleri işlevine göre sınıflandır.', ['Anlamı destekler', 'Tek başına anlam oluşturur'], [['“Paralimpik oyunlar dört yılda bir yapılır” cümlesinin yanında oyunların logosu', 0], ['Yazısız olarak madalya sayılarını gösteren grafik', 1], ['Sporcunun yüzme videosu ve “Sümeyye 50 m sırtüstünde yarışır” açıklaması', 0], ['Yalnızca bir havuz fotoğrafı ve madalya kürsüsü (açıklamasız)', 1]])),
    ET('4. Anlatalım', dSR('masal6', 'Sümeyye’nin hikâyesini masala dönüştürürsen bölümleri nasıl sıralarsın?', ['Evvel zaman içinde, kolları olmayan ama ayakları sihirli bir kız yaşarmış.', 'Kız ayaklarıyla öyle güzel resimler yaparmış ki ülkenin dört bir yanından insanlar görmeye gelirmiş.', 'Bir gün kral, denizi en hızlı geçene ödül vereceğini duyurmuş.', 'Kız yunuslar gibi yüzüp yarışı kazanmış.', 'Gökten üç elma düşmüş; biri bu masalı anlatana, biri dinleyene, biri de hayal kurmaktan vazgeçmeyenlere.'])),
    ET('5. Anlatalım', dAC('anafikir', 'Başarılı insanların zorlukları aşması için bir kural yaz ve bu kuralı Sümeyye’nin hayatından bir örnekle destekle. Sonra kısa bir slogan ekle.', [[2, 'Kural', ['vazgecme', 'calis', 'inan', 'hayal', 'azim', 'sabir', 'destek', 'yol', 'bul'], 1], [2, 'Örnek', ['sumeyye', 'yuzme', 'resim', 'sampiyon', 'ebru', 'ayak'], 1], [1, 'Slogan', ['~!', 'slogan', 'fark', 'hayal', 'engel'], 1]], 'Kural: Bir yol kapandığında başka bir yol bul. Sümeyye kollarıyla değil ayaklarıyla resim yaparak bunu gösterdi. Sloganım: “Engel yok, yol çok!”')),
    ET('6. Anlatalım', dSN('noktalama6', 'Renkli noktalama işaretinin görevini belirle.', ['Ret-kabul-teşvik sonrası (virgül)', 'Açıklama/örnek öncesi (iki nokta)', 'Kök-ek ayırma (kısa çizgi)', 'Dize ayırma (eğik çizgi)'], [['Evet, İdil Biret Türkiye’nin dünyaca ünlü piyanistlerinden biridir.', 0], ['Başarıyla ilgili şu sözü not aldı: “Düşünmek kolay, başarmak zordur.”', 1], ['“Bilim” kelimesinin ek ve kökü “bil-im” şeklinde gösterilir.', 2], ['Kırmızı gülün alı var/Kolay kolay gelir miydi', 3]])),
    ET('6. Anlatalım', dBS('noktalama6', 'Doğru noktalama işaretini seç.', 'Peki[[,|:|/]] yarın erken kalkarım. Sümeyye’nin üç tutkusu vardı[[:|,|-]] resim, yüzme ve dikiş. “Yüzme” kelimesi “yüz[[-|/|:]]me” şeklinde ayrılır.', 'Kabul sonrası virgül, liste öncesi iki nokta, kök-ek arası kısa çizgi.'))
  ];
  D.gorev = [{ ad: 'Görev: Engelleri Aşan Şampiyon', bag: SARE, adimlar: [
    dSR('sirali6', 'Sare Aydın’ın hayatındaki dönüm noktalarını sırala.', ['Çocukluğu hastanelerde geçti ve doktor olmayı hayal etti.', 'Liseyi birincilikle bitirdi.', 'Öğretmeninin sözüyle cesaretlendi.', 'Tıp fakültesini birincilikle bitirdi.']),
    dGK('biyografi6', 'Sümeyye Boyacı’nın sanat ve spor yolculuğundan sayılar: <b>İlk sergideki tablo: 7, Ebru sergisindeki tablo: 31, Gezdiği yarışma ülkeleri (örnek): 4, Hatim yaşı: 6</b>. Grafiği oluştur.', [['İlk sergi tablosu', 7], ['Ebru sergisi tablosu', 31], ['Yarışma ülkesi (örnek)', 4], ['Hatim yaşı', 6]], 32, { adim: 1, birim: 'adet / yaş', eksen: 'Sayı', basliklar: ['Sümeyye Boyacı’nın hayatından sayılar', 'Havuz uzunlukları', 'Madalya fiyatları'], ipz: 'Her basamak 1.' }),
    dMC('cikarim', 'Grafikteki en büyük değer Sümeyye’nin hangi yönünü öne çıkarır?', ['Sanata olan emeğini (31 ebru tablosu)', 'Yüzme hızını', 'Ülke sayısını', 'Okul notlarını'], ['Doğru.', 'Grafikte hız yok.', 'Ülke sayısı küçük.', 'Not yok.']),
    dAC('bendili6', 'Sare Aydın’ın sözünü (“Engelli Sare değilim, hekim Sare’yim.”) yorumla: Bu söz insanlara nasıl bakmamız gerektiğini anlatıyor? İki cümle yaz.', [[3, 'Yorum', ['meslek', 'yetenek', 'emek', 'kisilik', 'engel', 'tanimla', 'bakmali', 'gormeli'], 2], [2, 'Gerekçe', ['cunku', 'icin', 'yani'], 1]], 'Bu söz insanları eksiklikleriyle değil yetenekleri ve emekleriyle tanımlamamız gerektiğini anlatıyor. Çünkü Sare Aydın’ı özel yapan engeli değil, yıllarca çalışarak kazandığı hekimlik mesleğidir.')
  ] }];
  D.uret = [ZOR(dRS('anafikir', '🎨 Sümeyye Boyacı’nın hayat hikâyesinin iletisini (azim ve destekle her engel aşılabilir, farklılıklar bizi özel kılar) anlatan bir resim oluştur.', [['🏊‍♀️', 'yüzücü', true], ['🥇', 'altın madalya', true], ['🎨', 'resim paleti', true], ['👨‍👩‍👧', 'destek olan aile', true], ['🇹🇷', 'bayrak', null], ['🌊', 'havuz suyu', null], ['🍦', 'dondurma', false], ['🚜', 'traktör', false], ['🎃', 'balkabağı', false]], { zemin: ['deniz', 'gok', 'sehir'], c: [[3, 'Ana fikir', ['azim', 'engel', 'basari', 'hayal', 'fark', 'vazgecme'], 2]], m: 'Azimle her engel aşılır, hayal et ve farkını göster', en: 6 }))];
  D.yazmalar = [
    { baslik: '📔 Benim Otobiyografim', tur: 'ani', gorev: 'Hayatından üç dönüm noktasını (ilk okul günü, bir başarı, bir zorluk…) anlatan kısa bir <b>otobiyografi</b> yaz. 1. kişi anlatımı kullan, en az bir <b>sayısal veri</b> ve bir <b>deyim</b> ekle.',
      adimlar: ['Doğum yeri ve yılınla başla.', 'Üç dönüm noktasını sırayla anlat.', 'Bir zorluğu nasıl aştığını yaz.', 'Bir deyim ve bir sayısal veri kullan.', 'Gelecek hedefinle bitir.'],
      plan: { soru: 'Otobiyografinde hangi dönüm noktaları olacak?', fikir: ['Doğduğum yer', 'Okula başlamam', 'Bir başarım', 'Aştığım bir zorluk', 'Bir hobim', 'Gelecek hedefim'], en: 3 },
      taslak: { min: 70, cumle: 5, kelimeler: ['yılında', 'yaşında', 'aklımın ucundan', 'göğsüm kabardı', 'hedefim'], kelAd: 'Otobiyografi ifadeleri', kelEn: 2, baslatici: ['Ben ', 'yılında '] },
      ozk: ['1. kişi anlatımı kullandım.', 'Olayları zaman sırasına koydum.', 'Bir sayısal veri ve bir deyim kullandım.', 'Gelecek hedefimi yazdım.'],
      model: 'Ben 2014 yılında İstanbul’da dünyaya geldim. 6 yaşında okula başladığımda ilk gün ağlamıştım ama bir hafta sonra okulu çok sevdim. 9 yaşında satranç kursuna başladım. İlk turnuvamda 20 kişi arasında üçüncü olunca göğsüm kabardı. Bir yıl önce bisiklet sürmeyi öğrenirken defalarca düştüm ama vazgeçmedim. Hedefim, büyüyünce çocuklara satranç öğreten bir öğretmen olmak.' }
  ];
})();
/* =====================================================================
   6. SINIF – KİTAPLA UYUMLU · TEMA 6 · METİN 2: Yunus Emrem (şiir, İbrahim Minnetoğlu, 2. kitap s. 122–129)
   Eski içerik (yanlış metin) bütünüyle bu dosyada yenilenir: METINLER kaydı, test soruları, EK, ETK_METIN,
   KELIMELER ve DERS (strateji, alıştırma, derin, yazma).
   Kitap: Haydi başlayalım (lider özellikleri), 1. Anlayalım (çok anlamlı kelimeler: er, post, sırat, gönül),
   2. (ana duygu: hayranlık), 3. (“açım, susuzum”: manevi eksiklik, çözüm), 4. (Yunus Emre’nin Hayatı izleme),
   1. Anlatalım (Yunus’un söz varlığı sunumu), 2. (girişimci-aile eleştirisi), 3. (tanıtıcı metin, hedef kitle),
   4. (fabl / karikatür / haber)
   Not: Minnetoğlu’nun şiiri telif nedeniyle alınmamış; yalnızca kısa ifadelere değinilmiştir. Yunus Emre’nin
   kendi dizeleri (13-14. yy) kamuya açıktır.
   ===================================================================== */
Object.assign(KONULAR, {
  cokanlam6: { a: 'Çok anlamlılık ve bağlamdan anlam', g: 'Söz varlığı', kz: 'Bir kelimenin farklı anlamlarından metinde hangisinin kullanıldığını bağlamdan belirler.', on: 'Kelimenin geçtiği dizeyi bütün olarak oku; her anlamı yerine koy ve hangisinin dizeye uyduğunu dene.' },
  duygu6: { a: 'Şiirin ana duygusu', g: 'Anlam', kz: 'Şiirde baskın olan duyguyu (hayranlık, özlem, sevinç, hüzün…) belirler ve ipuçlarını gösterir.', on: 'Şairin kelimelerine bak: Övgü ve yüceltme varsa hayranlık; ayrılık ve kavuşma isteği varsa özlem öne çıkar.' }
});
KONU('cokanlam6', 'Bir kelime, çok anlam', '🔀', [
  KART('Bağlam anlamı belirler', ['dusun', '“Post” bazen bir hayvan derisidir, bazen de bir makam!'],
    `${TBL(['Kelime', '1. anlam', '2. anlam (şiirdeki)'], [['er', 'Erkek', 'İşini iyi bilen, yetenekli, olgun kimse'], ['post', 'Tüylü hayvan derisi', 'Makam, mevki'], ['sırat', 'Yol', 'Sırat köprüsü (inanışa göre kıldan ince köprü)'], ['gönül', 'İstek, arzu', 'Sevgi, düşünüş, anma gibi duyguların kaynağı'], ['ermek', 'Yetişmek, olgunlaşmak', 'Manevi olgunluğa ulaşmak']])}
     ${KK('Yunus Emre’den bir dize', '“Gelin tanış olalım / İşi kolay kılalım / Sevelim sevilelim / Dünya kimseye kalmaz” — buradaki “kolay kılmak”, işi kolaylaştırmak demektir.')}`,
    { t: 'mc', q: '“Pir ne imiş, post ne imiş” ifadesinde “post” hangi anlamda kullanılmıştır?', o: ['Makam, mevki', 'Tüylü hayvan derisi', 'Mektup', 'Kapı'], ox: ['Doğru: şair makamın önemsiz olduğunu, olgunluğun önemli olduğunu anlatır.', 'Gerçek anlam burada uymaz.', 'İlgisiz.', 'İlgisiz.'] })
], KONULAR.cokanlam6);
KONU('duygu6', 'Şiirin ana duygusu', '💗', [
  KART('Şairin kalbini dinle', ['mutlu', 'Ana duygu, şiirin bütününe yayılmış olan duygudur.'],
    `${TBL(['Duygu', 'İpucu kelimeler'], [['Hayranlık', 'yüce, ulu, bin renkli, ölmez, sen olmazsan…'], ['Özlem', 'uzak, hasret, kavuşmak, gurbet'], ['Hüzün', 'gözyaşı, ayrılık, solgun'], ['Sevinç', 'bayram, gülmek, coşku']])}
     ${OR('“Yunus Emrem” şiirinde şair Yunus’u yurt, halk, gök bulut gibi büyük varlıklara benzetir ve “yaşar yaşar da ölmez” der: Ana duygu <b>hayranlıktır</b>.')}`,
    { t: 'mc', q: 'Bir şiirde “Sen olmasan hem açım hem susuzum” deniyorsa şair o kişiyi nasıl görmektedir?', o: ['Su ve ekmek kadar vazgeçilmez biri olarak', 'Yabancı biri olarak', 'Kızgın olduğu biri olarak', 'Önemsiz biri olarak'], ox: ['Doğru.', 'Tersi.', 'Öfke yok.', 'Tersi.'] })
], KONULAR.duygu6);

(function () {
  const m = TEMALAR.flatMap(t => t.metinler).find(x => x.id === 't6m2');
  m.ad = 'Yunus Emrem'; m.s = '2. kitap, s. 122–129'; m.konular = ['cokanlam6', 'duygu6', 'siir', 'sozvar', 'deyim'];
  m.sorular = [
    dMC('siir', '“Yunus Emrem” metninin türü nedir?', ['Şiir', 'Masal', 'Haber', 'Biyografi']),
    dMC('siir', 'Şiirin şairi kimdir?', ['İbrahim Minnetoğlu', 'Yunus Emre', 'Orhan Veli', 'Necdet Kuru']),
    dMC('duygu6', 'Şiirin ana duygusu hangisidir?', ['Hayranlık', 'Korku', 'Öfke', 'Kıskançlık']),
    dMC('cokanlam6', 'Şiirde “er” kelimesi hangi anlamda kullanılmıştır?', ['İşini iyi bilen, olgun kimse', 'Asker', 'Erken', 'Erkek kardeş']),
    dMC('cokanlam6', '“Post” kelimesi şiirde hangi anlamdadır?', ['Makam, mevki', 'Tüylü deri', 'Mektup', 'Elbise']),
    dMC('cokanlam6', '“Gönül” kelimesinin şiirdeki anlamı hangisidir?', ['Sevgi ve düşüncelerin kaynağı', 'İstek', 'Mide', 'Ev']),
    dMC('anafikir', 'Şaire göre Yunus Emre neden “ölmez”?', ['Sözleri ve sevgisi çağlar boyu yaşadığı için', 'Çok uzun yaşadığı için', 'Bir şehrin adı olduğu için', 'Şiir yazmadığı için']),
    dMC('sanat6', '“Sen yurt gibisin” ifadesinde hangi söz sanatı vardır?', ['Benzetme', 'Abartma', 'Konuşturma', 'Karşıtlık']),
    dMC('sozvar', 'Yunus Emre’nin dili bugün de neden anlaşılırdır?', ['Halkın konuştuğu sade Türkçeyle yazdığı için', 'Çok yabancı kelime kullandığı için', 'Şiirlerini Latince yazdığı için', 'Hiç şiir yazmadığı için']),
    dMC('deyim', '“Gönül vermek” deyiminin anlamı nedir?', ['Sevmek, bağlanmak', 'Hediye almak', 'Kızmak', 'Unutmak']),
    dMC('siir', 'Şiirde her bölümün ilk dizesi tek kelimeden oluşur ve dizeler giderek uzar. Bu biçim neye benzer?', ['Basamak basamak yükselen bir merdivene / ağaca', 'Bir daireye', 'Bir kareye', 'Bir mektuba']),
    dMC('anafikir', 'Şiirin iletisi hangisidir?', ['Sevgiyle yaşayan ve dilimize emek veren insanlar unutulmaz.', 'Köyde yaşamak zordur.', 'Su içmek sağlıklıdır.', 'Bulutlar yağmur getirir.']),
    dMC('noktalama6', '“Gelin tanış olalım/İşi kolay kılalım” yazımında eğik çizginin görevi nedir?', ['Dizeleri yan yana yazarken ayırmak', 'Kök ve eki ayırmak', 'Tarih yazmak', 'Kesir yazmak']),
    dMC('islevsoz6', '“Sen olmazsan hem açım hem susuzum” dizesindeki “olmazsan” kelimesi hangi işlevdedir?', ['Şart (koşul)', 'Amaç', 'Benzerlik', 'Sebep'])
  ];
  EK.t6m2 = { konular: ['cokanlam6', 'duygu6', 'siir', 'sozvar'], sorular: [
    dMC('cokanlam6', '“Bu işin eri” sözünde “er” ne anlama gelir?', ['Ustası, iyi bileni', 'Erkek', 'Askeri', 'Erken geleni']),
    dMC('cokanlam6', '“Ermek” kelimesi şiirde hangi anlamda kullanılabilir?', ['Manevi olgunluğa ulaşmak', 'Erimek', 'Erken kalkmak', 'Uzaklaşmak']),
    dMC('sozvar', 'Yunus Emre’nin “Gelin tanış olalım, işi kolay kılalım” dizelerinde hangi değer öne çıkar?', ['Dostluk ve birlik', 'Yalnızlık', 'Kıskançlık', 'Savurganlık']),
    dMC('sozvar', '“Söz ola kese savaşı” dizesi neyi anlatır?', ['Güzel bir sözün kavgayı bitirebileceğini', 'Savaşın önemini', 'Konuşmamanın iyi olduğunu', 'Kılıcın gücünü']),
    dMC('duygu6', 'Hangi dize hayranlık duygusunu en çok yansıtır?', ['Yaşar, yaşar da ölmez', 'Sarı köyden çıkan suyum', 'Dil seninle', 'Huyum suyum']),
    dMC('siir', 'Şiirdeki “Hoş seda” ifadesi neyi anlatır?', ['Yunus’un güzel ve kalıcı sözlerini', 'Bir müzik aletini', 'Rüzgârı', 'Bir köyün adını']),
    dMC('biyografi6', 'Yunus Emre hangi yüzyıllarda yaşamıştır?', ['13. ve 14. yüzyıllarda', '19. yüzyılda', '20. yüzyılda', '10. yüzyılda']),
    dMC('karakter', 'Yunus Emre’nin hangi özelliği onu bir “lider ruh” yapar?', ['Sevgi ve hoşgörüyle insanlara yol göstermesi', 'Zengin olması', 'Çok yolculuk yapması', 'Savaş kazanması'])
  ] };
  if (typeof ETK_METIN !== 'undefined') ETK_METIN.t6m2 = [{ t: 'sira', k: 'siir', q: 'Yunus Emre’nin dizelerini doğru sıraya diz.', a: ['Gelin tanış olalım', 'İşi kolay kılalım', 'Sevelim sevilelim', 'Dünya kimseye kalmaz'], x: 'Yunus Emre’nin ünlü dörtlüğü.' }];
  KELIMELER.t6m2 = [['GÖNÜL', 'Sevgi ve duyguların kaynağı'], ['POST', 'Makam, mevki'], ['ER', 'İşini iyi bilen olgun kimse'], ['PİR', 'Bir yolun ulusu, yaşlı bilge'], ['SEDA', 'Ses, yankı'], ['HOŞGÖRÜ', 'Farklılıkları anlayışla karşılama']];

  const D = DERS.t6m2;
  D.ik = '📜';
  D.kart = ['cokanlam6', 'duygu6', 'siir', 'sozvar', 'bendili6'];
  D.giris = 'Yunus Emrem: Şair İbrahim Minnetoğlu, Türkçenin büyük ozanı Yunus Emre’ye duyduğu hayranlığı anlatıyor. Çok anlamlı kelimeleri bağlamdan bulmayı ve şiirin ana duygusunu belirlemeyi öğreneceğiz.';
  const YUNUS = bMET('Yunus Emre’nin İzinde', 'Yunus Emre 13. ve 14. yüzyıllarda Anadolu’da yaşadı. Şiirlerini halkın konuştuğu sade Türkçeyle yazdı.', 'Onun şiirlerinde sevgi, hoşgörü ve dostluk öne çıkar. “Gelin tanış olalım, işi kolay kılalım” dizeleri bugün bile dilden dile dolaşır.', 'UNESCO, Yunus Emre’nin 750. doğum yıl dönümü olan 1991 yılını “Yunus Emre Sevgi Yılı” ilan etti. Böylece onun sevgi dolu sözleri bütün dünyaya duyuruldu.');
  D.strateji = [
    dSK('🔀', 'Strateji: Bağlamdan anlam bulma', 'Çok anlamlı kelimeler', `<div class="kural">Bir kelimenin birden çok anlamı varsa geçtiği dizeyi bütün olarak oku. Her anlamı dizeye yerleştir; dizenin anlamını bozmayan seçenek doğrudur.</div>
      <div class="ornek"><b>Mürek düşünüyor</b>“‘Pir ne imiş, post ne imiş’ dizesinde post ‘hayvan derisi’ olsa anlam garip olur. ‘Makam’ deyince anlam yerine oturuyor: Makamın değil, olgunluğun önemli olduğu anlatılıyor.”</div>`, ['dusun', 'İpucu dizenin içindedir.']),
    dCK('cokanlam6', '“Er” kelimesinin şiirdeki anlamına uygun cümleleri işaretle.', ['O, sözünün eri bir insandır.', 'Bu işin eri ustamızdır.', 'Er kişi niyetine namaz kılınır.', 'Okul erken açıldı.'], [0, 1], ['Sözünü tutan, güvenilir kişi.', 'İşini iyi bilen kişi.', 'Burada “erkek” anlamındadır.', '“Erken” başka bir kelimedir.']),
    dSN('cokanlam6', 'Kelime hangi anlamda kullanılmış?', ['Gerçek / temel anlam', 'Şiirdeki (mecaz / yan) anlam'], [['Dedem koyun postunu yere serdi.', 0], ['O, makam postuna oturunca kibirlendi.', 1], ['Bu yol köye çıkar.', 0], ['Gönlüm sende kaldı.', 1], ['Sırat köprüsü kıldan ince anlatılır.', 1]])
  ];
  D.alistirma = [
    ET('🟢 Haydi Başlayalım', dCK('karakter', 'Sence bir insanın lider olabilmesi için öncelikle hangi özelliklere sahip olması gerekir? En önemli üçünü seç.', ['Hoşgörü', 'Yol göstericilik', 'Adalet', 'Etkili konuşma', 'Kibir', 'Kıskançlık'], [0, 1, 2], ['Yunus’ta öne çıkar.', 'Yunus’ta öne çıkar.', 'Liderin temel özelliği.', 'Önemli bir özellik ama ilk üçte olmak zorunda değil.', 'Lidere yakışmaz.', 'Lidere yakışmaz.'])),
    ET('1. Anlayalım', dES('cokanlam6', 'Kelimeyi şiirdeki anlamıyla eşleştir.', [['er', 'İşini iyi bilen, yetenekli kimse'], ['post', 'Makam'], ['sırat', 'Sırat köprüsü'], ['gönül', 'Sevgi ve düşüncelerin kaynağı']])),
    ET('2. Anlayalım', dMC('duygu6', 'Şiirin ana duygusu nedir?', ['Hayranlık', 'Özlem', 'Korku', 'Öfke'], ['Doğru: şair Yunus’u yurt, halk, ak bulut gibi yüce varlıklara benzetir.', 'Ayrılık teması yok.', 'Korku yok.', 'Öfke yok.'])),
    ET('2. Anlayalım', dKS('duygu6', 'Cümleleri şiirden hareketle tamamla.', 'Şair, Yunus Emre’yi [[ölümsüz|yüce|vazgeçilmez|ulu]] biri olarak görmektedir. Şiirdeki “yaşar, yaşar da [[ölmez]]” ifadesi böyle düşünmemi sağladı.', null, 'Şair Yunus’un sözlerinin çağları aştığını söyler.')),
    ET('3. Anlayalım', dAC('cikarim', 'Şair “Sen olmazsan hem açım hem susuzum” derken aslında hangi eksikliği anlatıyor? Bu eksiklik nasıl giderilebilir? İki çözüm yaz.', [[2, 'Eksiklik', ['sevgi', 'hosgoru', 'bilgelik', 'manevi', 'dostluk', 'gonul', 'ruh'], 1], [3, 'Çözümler', ['okumak', 'okuyarak', 'siir', 'sevgi', 'yardim', 'hosgoru', 'dostluk', 'paylas', 'ogren'], 2]], 'Şair manevi bir açlıktan, yani sevgi ve hoşgörü eksikliğinden söz ediyor. Bu eksiklik Yunus Emre’nin şiirlerini okuyarak ve çevremizdeki insanlara sevgiyle yaklaşarak, onlarla dertlerimizi paylaşarak giderilebilir.')),
    ET('4. Anlayalım', dDY('elestiri', '“Yunus Emre’nin Hayatı” animasyonunu değerlendir.', [['Sade anlatımı ortaokul öğrencilerine uygundur.', true], ['Çizimler renkli ve dikkat çekicidir.', true], ['İçerik Yunus Emre’nin bugün yaşadığını anlatır.', false, 'Yunus Emre 13-14. yüzyıllarda yaşadı.'], ['Görseller anlatımı destekler.', true]]))
  ];
  D.derin = [
    dKN('sozvar', YUNUS, 'Yunus Emre’nin dilinin bugün de anlaşılır olmasının sebebi hangi cümlede yer alıyor?', ['Sebep: sade halk dili', 'Tarih', 'Uluslararası tanınma', 'Değerler'], 1, '“Şiirlerini halkın konuştuğu sade Türkçeyle yazdı.”'),
    dSN('sanat6', 'Şiirden ve Yunus Emre’den alınan ifadelerdeki söz sanatını belirle.', ['Benzetme', 'Kişileştirme', 'Karşıtlık'], [['Sen yurt gibisin, halk gibisin', 0], ['Gönlün göklerde bin renkli kuşak', 0], ['Söz ola kese savaşı, söz ola kestire başı', 2], ['Dağlar ile taşlar ile çağırayım Mevlam seni', 1]]),
    dGK('sozvar', 'Bir sınıfta “Yunus Emre’nin şiirlerinde en çok hangi değer öne çıkar?” sorusuna 28 öğrenci cevap verdi: <b>Sevgi 12, Hoşgörü 8, Dostluk 6, Sabır 2</b>. Grafiği oluştur.', [['Sevgi', 12], ['Hoşgörü', 8], ['Dostluk', 6], ['Sabır', 2]], 12, { adim: 2, birim: 'öğrenci', eksen: 'Öğrenci sayısı', basliklar: ['Yunus Emre’nin şiirlerinde öne çıkan değerler', 'Yunus Emre’nin yaşadığı şehirler', 'Şiirlerdeki dize sayıları'], ipz: 'Her basamak 2 öğrenci.' }),
    dMC('cikarim', 'Grafiğe ve metne göre 1991’in “Yunus Emre Sevgi Yılı” ilan edilmesi neden yerindedir?', ['Öğrencilerin çoğu da onun şiirlerinde en çok sevgiyi görüyor.', 'Sabır en çok seçilen değer.', 'Hiç kimse sevgiyi seçmedi.', 'Yunus Emre 1991’de doğdu.'], ['Doğru: 28 öğrenciden 12’si.', 'En az seçilen.', 'Yanlış.', '1991, 750. yıl dönümüdür.']),
    dAC('anafikir', 'Yunus Emre’nin “Gelin tanış olalım, işi kolay kılalım, sevelim sevilelim, dünya kimseye kalmaz” dizelerindeki iletiyi kendi cümlelerinle yaz ve günümüzden bir örnekle destekle.', [[3, 'İleti', ['sevgi', 'dostluk', 'tanis', 'birlik', 'kalici', 'kalmaz', 'paylas'], 2], [2, 'Günümüzden örnek', ['ornegin', 'mesela', 'bugun', 'sinif', 'komsu', 'okul'], 1]], 'Yunus Emre insanların tanışıp dost olmasını, birbirini sevmesini ve işleri birlikte kolaylaştırmasını öğütlüyor; çünkü dünya kimseye kalmaz. Örneğin sınıfta yeni gelen bir arkadaşla tanışıp ona yardım edersek herkes için okul daha güzel bir yer olur.')
  ];
  D.yazma = { baslik: 'Sevilen, saygı duyulan birini tanıtıyorum', gorev: '<p>Sevdiğin ve saygı duyduğun bir aile büyüğünü, bir sanatçıyı ya da yakın çevrende yenilikçi fikirler geliştiren bir kişiyi tanıtan bir <b>metin</b> yaz. Hedef kitleni seç (7 yaşındaki okurlar, akranların ya da 70 yaşındaki okurlar). Uygun bir giriş cümlesi ve selamlamayla başla, en az bir <b>benzetme</b> kullan.</p>',
    plan: { okur: [['7 yaşındaki okurlar', 'Kısa ve sade cümleler'], ['Akranlarım', 'Samimi ve ilgi çekici'], ['70 yaşındaki okurlar', 'Saygılı ve açık']], fikir: ['Kişinin adı ve kim olduğu', 'Onu özel kılan özellik', 'Bir anı', 'Bir benzetme', 'Bana öğrettikleri', 'Sonlandırma'], en: 4 },
    taslak: { min: 70, cumle: 6, kelAd: 'Tanıtım ve benzetme ifadeleri', kelimeler: ['gibi', 'sanki', 'tanıtmak istiyorum', 'öğretti', 'sevgili'], kelEn: 2, baslatici: ['Merhaba sevgili okurlar, size ', 'Bugün size '] },
    ozk: ['Hedef kitleme uygun yazdım.', 'Giriş ve selamlama var.', 'Benzetme kullandım.', 'Uygun bir sonla bitirdim.'], dilAd: 'Dil: tanıtım ve benzetme',
    model: 'Merhaba sevgili arkadaşlar, size dedemi tanıtmak istiyorum. Dedem 72 yaşında ama hâlâ her sabah bahçesinde çalışır. Onun elleri sanki sihirlidir; dokunduğu her fide çiçek açar. Bana sabırlı olmayı ve toprağı sevmeyi o öğretti. Bir gün kuruyan bir fidanı birlikte sulamıştık; dedem “Umudunu kaybetme.” demişti. Fidan ertesi bahar yeşerdi. Dedem benim için bir çınar gibidir: Gölgesinde büyüyorum.' };

  D.etkinlik = [
    ET('🟢 Haydi Başlayalım', dKS('karakter', '“Bir lider, mutlaka …” cümlesini tamamla.', 'Bir lider, mutlaka [[adil|hoşgörülü|yol gösterici|sabırlı|dürüst|güvenilir]] olmalıdır.', null, 'Liderlikle ilgili olumlu bir özellik yazmalısın.')),
    ET('1. Anlayalım', dTB('cokanlam6', 'Kelimenin şiirdeki anlamını seç.', ['1. anlam', '2. anlam'], [['Er → Erkek / İşini iyi bilen kimse', 1], ['Post → Tüylü hayvan derisi / Makam', 1], ['Sırat → Sırat köprüsü / Yol', 0], ['Gönül → Duyguların kaynağı / İstek', 0]], null, 'Er: işini iyi bilen; post: makam; sırat: sırat köprüsü; gönül: duyguların kaynağı.')),
    ET('2. Anlayalım', dCK('duygu6', 'Şiirde hayranlık duygusunu destekleyen ifadeleri işaretle.', ['“Alabildiğince yüce”', '“Gönlün göklerde bin renkli kuşak”', '“Yaşar, yaşar da ölmez”', '“Sarı köyden çıkan suyum”'], [0, 1, 2], ['Yüceltme var.', 'Büyük bir övgü var.', 'Ölümsüzlük övgüsü.', 'Bir tanıtma, hayranlık kadar güçlü değil.'])),
    ET('2. Anlayalım', dKS('duygu6', 'Şiirin sende uyandırdığı duyguyu anlatan cümleyi tamamla.', 'Bu şiir bana Yunus Emre’nin [[unutulmaz|ölümsüz|çok değerli|yüce|sevgi dolu]] bir şair olduğunu düşündürdü.', null, 'Şiirden aldığın duyguyu yaz.')),
    ET('3. Anlayalım', dMC('cikarim', '“Sen olmazsan hem açım hem susuzum” dizesindeki açlık ve susuzluk neyi anlatır?', ['Sevgi, bilgelik ve gönül zenginliğine duyulan manevi ihtiyacı', 'Gerçekten yemek yememeyi', 'Bir hastalığı', 'Yolculukta su bulamamayı'], ['Doğru: mecazlı bir anlatım.', 'Gerçek anlamda düşünülmez.', 'İlgisiz.', 'İlgisiz.'])),
    ET('3. Anlayalım', dDY('cikarim', 'Bu eksiklik günümüzde de yaşanıyor olabilir mi? İfadeleri değerlendir.', [['Ekran başında geçen uzun saatler insanları birbirinden uzaklaştırabilir.', true], ['Hoşgörü ihtiyacı yalnızca geçmişte vardı.', false, 'Her çağda vardır.'], ['Yunus’un sevgi öğüdü bugünkü sorunlara da ışık tutar.', true], ['Bugün hiç kimse kitap okumuyor.', false, 'Genelleme; doğru değil.']])),
    ET('4. Anlayalım', dSN('cokluortam', '“Yunus Emre’nin Hayatı” içeriğini değerlendiren cümleleri kutulara ayır.', ['Anlatım (yaş grubuna uygunluk)', 'Görseller'], [['Cümleler kısa ve sade; 10-12 yaş için uygun.', 0], ['Renkli çizimler dikkat çekiyor.', 1], ['Eski kelimeler açıklanmış.', 0], ['Yunus’un köy yaşamını gösteren sahneler anlatılanla uyumlu.', 1]])),
    ET('1. Anlatalım', dSR('konusma', '“Yunus Emre’nin şiirlerinde söz varlığı” sunumunun hazırlık adımlarını sırala.', ['Aldığın notlardan bir konuşma planı yap.', 'Plana göre hazırlık ve prova yap.', 'Dinleyicilere uygun ses, beden dili ve görsellerle sunumunu yap.', 'Sunumunu amaca uygunluk, içerik ve dil açısından puanla.'])),
    ET('2. Anlatalım', dSN('elestiri', '“Başarılı bir girişimci işine çok zaman ayırdığı için ailesine vakit ayıramıyor.” Bu durumun yönlerini ayır.', ['Olumlu yön', 'Olumsuz yön', 'Dengeleme önerisi'], [['İşinde başarılı olur, insanlara iş imkânı sağlar.', 0], ['Çocuklarıyla az vakit geçirir.', 1], ['Hafta sonlarını ailesine ayırabilir.', 2], ['Sağlığı ve dostlukları ihmal edilir.', 1], ['İşlerinin bir kısmını çalışma arkadaşlarına devredebilir.', 2]])),
    ET('3. Anlatalım', dES('iletisim6', 'Tanıtım yazısının hedef kitlesine uygun anlatımı eşleştir.', [['7 yaşındaki okurlar', 'Kısa, sade cümleler ve bol örnek'], ['Akranlarım', 'Samimi, merak uyandıran bir dil'], ['70 yaşındaki okurlar', 'Saygılı hitap ve açık anlatım']])),
    ET('4. Anlatalım', dES('tur', 'Yazı konusunu türüyle eşleştir.', [['Farklı lider ruhlu hayvanların orman macerası', 'Fabl'], ['Zor günler için birikim yapanların imdadına yetişen süper kahraman “Birikim”', 'Karikatür'], ['Lider bir ruh adına düzenlenen ödül töreni', 'Haber']]))
  ];
  D.gorev = [{ ad: 'Görev: Yunus’un İzinde', bag: YUNUS, adimlar: [
    dKN('biyografi6', YUNUS, 'Metinde Yunus Emre’nin dünya çapında tanındığını gösteren cümle hangisidir?', ['Uluslararası tanınma', 'Yaşadığı dönem', 'Şiirlerinin dili', 'Şiirlerinin değerleri'], 3, 'UNESCO’nun 1991’i Yunus Emre Sevgi Yılı ilan etmesi.'),
    dSN('cokanlam6', 'Kelime hangi anlamda kullanılmış?', ['Gerçek anlam', 'Mecaz / yan anlam'], [['Dedemin postu yere serili.', 0], ['Gönlü zengin bir insandır.', 1], ['Yunus Emre bir gönül eriydi.', 1], ['Köy yolu çamurluydu.', 0]]),
    dAC('sozvar', 'Yunus Emre’ye bir mektup yazıyormuş gibi iki cümle yaz: Ona dizelerinden hangisini neden sevdiğini anlat ve bir <b>benzetme</b> kullan.', [[2, 'Hitap / mektup dili', ['sevgili', 'yunus', 'emre', 'saygi'], 1], [2, 'Benzetme', ['gibi', 'sanki', 'kadar'], 1], [1, 'Gerekçe', ['cunku', 'icin'], 1]], 'Sevgili Yunus Emre, “Gelin tanış olalım” dizelerini çok seviyorum çünkü insanları birbirine bağlıyor. Sözlerin, susuz bir toprağa yağan yağmur gibi gönlüme iyi geliyor.')
  ] }];
  D.uret = [ZOR(dRS('anafikir', '🎨 “Yunus Emrem” şiirinin ana duygusunu (Yunus Emre’nin sevgi dolu sözleri çağları aşarak yaşar) anlatan bir resim oluştur.', [['📜', 'eski bir şiir kâğıdı', true], ['❤️', 'sevgi', true], ['☁️', 'ak bulut', true], ['🏡', 'köy', true], ['🌾', 'başak', null], ['🌈', 'bin renkli kuşak', null], ['🚀', 'roket', false], ['🎧', 'kulaklık', false], ['🍟', 'patates kızartması', false]], { zemin: ['koy', 'gok'], c: [[3, 'Ana duygu ve fikir', ['sevgi', 'olmez', 'yunus', 'hayran', 'cag', 'kalici'], 2]], m: 'Yunus Emre’nin sevgi dolu sözleri ölmez', en: 6 }))];
  D.yazmalar = [
    { baslik: '🦉 Lider Ruhlu Hayvanlar (fabl)', tur: 'masal', gorev: 'Farklı lider ruh özelliklerine sahip hayvanların (sabırlı kaplumbağa, adil aslan, yol gösterici kartal…) ormandaki macerasını anlatan bir <b>fabl</b> yaz. Fablın sonunda bir ders (ileti) olsun.',
      adimlar: ['Hayvan kahramanlarını ve özelliklerini seç.', 'Ormanda bir sorun yaşat.', 'Her hayvan liderlik özelliğiyle çözüme katkı sağlasın.', 'Fablı bir dersle bitir.'],
      plan: { soru: 'Fablında neler olacak?', fikir: ['Adil bir aslan', 'Sabırlı bir kaplumbağa', 'Yol gösterici bir kartal', 'Çalışkan karıncalar', 'Ormandaki sorun', 'Ders / ileti'], en: 3 },
      taslak: { min: 70, cumle: 6, kelimeler: ['bir varmış', 'orman', 'bu yüzden', 'ders', 'birlikte'], kelAd: 'Fabl ifadeleri', kelEn: 2 },
      ozk: ['Kahramanlar hayvan.', 'Her kahramanın bir liderlik özelliği var.', 'Bir sorun ve çözüm var.', 'Ders ile bitirdim.'],
      model: 'Bir varmış bir yokmuş, ormanda büyük bir kuraklık olmuş. Hayvanlar ne yapacaklarını bilmeden kavga etmeye başlamışlar. Adil aslan herkesi toplamış ve kimsenin sözünün kesilmemesini istemiş. Yol gösterici kartal göklerden uçup uzakta bir göl bulmuş. Sabırlı kaplumbağa ise yaşlı ve yavru hayvanların yolda geride kalmaması için onlara eşlik etmiş. Sonunda bütün hayvanlar gölün kıyısına ulaşmış. O günden sonra şu sözü unutmamışlar: Birlik olan güçlü olur.' }
  ];
})();
/* =====================================================================
   6. SINIF – KİTAPLA UYUMLU · TEMA 6 · METİN 3: Tarihimizin Gizli Kahramanları: Jale İnan
   (dinleme/izleme, 2. kitap s. 130–137)
   Kitap: Haydi başlayalım (geçmiş uygarlık meslekleri, engelleri aşma), başlık-görselden tahmin,
   1. Anlayalım (zaman çizelgesi, öncelik-sonralık), 2. (anahtar kelimeler), 3. (soru-bölüm eşleme),
   4. (müzik ölçütü), 5. (ilk engel ve çözüm), 6. (Yorgun Herkül bakış açısı), 7. (karakter özellikleri),
   8. (görsellerdeki değişim), 1. Anlatalım (alfabe sıralı doğaçlama), 2. (Ben Arkeolog konuşması),
   3. (5 bin yıllık oyuncak), 4. (arkeoloji meslekleri araştırması), 5. (Marcus Aurelius heykeli iade haberi)
   ===================================================================== */
Object.assign(KONULAR, {
  arkeoloji6: { a: 'Bilgilendirici metinde önemli bilgiler (arkeoloji)', g: 'Anlam', kz: 'Dinlediği/izlediği bilgilendirici metindeki önemli bilgileri, kişileri ve tarihleri not alır; bilgileri zaman çizelgesinde düzenler.', on: 'Dinlerken yıl, yer ve kişi adlarını not al; sonra bunları bir zaman çizelgesine yerleştir.' },
  nesnellik6: { a: 'Metni değerlendirme: akıcılık, nesnellik, önemlilik', g: 'Eleştirel okuma', kz: 'Bir metni akıcılık, nesnellik (objektiflik) ve önemlilik ölçütleriyle değerlendirir.', on: 'Akıcılık: Anlaşılması güç kelime var mı? Nesnellik: Taraf tutuluyor mu? Önemlilik: Topluma dokunuyor mu?' }
});
KONU('arkeoloji6', 'Toprağın altındaki tarih', '🏺', [
  KART('Jale İnan kimdir?', ['mutlu', 'Türkiye’nin ilk kadın arkeoloğu, çocukluğundan beri geçmişin izini sürdü.'],
    `${TBL(['Yıl', 'Olay'], [['1914', 'İstanbul’da doğdu. Babası arkeolog ve müzeci Aziz Ogan’dı.'], ['1934', 'Arkeoloji eğitimi için Almanya’ya gitti.'], ['1946-1947', 'Side ve Perge kazılarına katıldı.'], ['1963', 'Profesör oldu.'], ['1980', 'Perge’de Herakles heykelinin alt bölümünü buldu.'], ['2011', '“Yorgun Herakles”in yurt dışındaki üst parçası Türkiye’ye geri getirildi.']])}
     ${KK('Mirası', 'Antalya ve Side müzelerinin kurulmasına öncülük etti; yetiştirdiği öğrenciler bugün Anadolu’nun dört bir yanında kazı yapıyor.')}
     ${DK('Arkeolog; kazı yaparak eski uygarlıkların kalıntılarını bulan, inceleyen ve koruyan bilim insanıdır.')}`,
    { t: 'sira', q: 'Jale İnan’ın hayatındaki olayları sırala.', o: ['İstanbul’da doğdu.', 'Almanya’da arkeoloji okudu.', 'Perge kazılarına başladı.', 'Herakles heykelinin alt kısmını buldu.'] })
], KONULAR.arkeoloji6);
KONU('nesnellik6', 'Bir metni nasıl değerlendiririm?', '🔍', [
  KART('Üç ölçüt', ['dusun', 'Bir haberi okurken yalnızca ne söylediğine değil, nasıl söylediğine de bak.'],
    `${TBL(['Ölçüt', 'Kendine sor'], [['Akıcılık', 'Yabancı ya da anlaşılması güç ifadeler var mı? Bunlar anlamı nasıl etkiliyor?'], ['Nesnellik (objektiflik)', 'Olaylar tarafsız mı anlatılmış? Yorum mu, bilgi mi ağır basıyor?'], ['Önemlilik', 'Konu toplumun büyük bir kısmını ilgilendiriyor mu?']])}
     ${OR('“Heykel 65 yıl süren çalışmalarla Türkiye’ye iade edildi.” → nesnel bilgi', '“Bu harika heykel muhteşem bir törenle geri geldi.” → öznel yorum')}`,
    { t: 'sinif', q: 'Cümle nesnel mi, öznel mi?', sut: ['Nesnel', 'Öznel'], s: [['Heykel 1960’lı yıllarda yurt dışına kaçırıldı.', 0], ['Bence bu, yüzyılın en önemli olayı.', 1], ['Eser üç ay Cleveland’da sergilenecek.', 0], ['Heykel çok etkileyici görünüyor.', 1]] })
], KONULAR.nesnellik6);

(function () {
  const D = DERS.t6m3;
  D.kart = ['arkeoloji6', 'sirali6', 'nesnellik6', 'anahtar', 'bakis'];
  const HERKUL = bMET('Yorgun Herakles Evine Döndü', 'Perge Antik Kenti’nde 1980 yılında yapılan kazılarda bir heykelin belden aşağısı bulundu. Heykelin üst kısmı ise yıllar önce kaçak yollarla yurt dışına çıkarılmıştı.', 'Üst parça Amerika’daki bir müzede sergileniyordu. Uzun süren çalışmalar sonucunda 2011 yılında Türkiye’ye getirildi.', 'Bugün “Yorgun Herakles” Antalya Müzesi’nde ilk kez bütün hâliyle ziyaretçileri karşılıyor.');
  const MARCUS = bMET('Bir Heykelin Dönüşü', '1960’lı yıllarda kaçak kazılarla Bubon Antik Kenti’nden yurt dışına çıkarılan Roma İmparatoru Marcus Aurelius’un bronz heykeli, ABD’deki bir sanat müzesinde düzenlenen törenle Türkiye’ye iade edildi.', 'Yetkililer, yaklaşık 65 yıl süren bilimsel, hukuki ve diplomatik çalışmalar sonucunda heykelin ait olduğu topraklara döndüğünü açıkladı.', 'Eserin Türkiye’ye getirilmeden önce üç ay boyunca o müzede sergileneceği bildirildi.');
  D.etkinlik = [
    ET('🟢 Haydi Başlayalım', dCK('arkeoloji6', 'Geçmişteki uygarlıklar hakkında bilgi edinmemizi sağlayan meslekleri işaretle.', ['Arkeolog', 'Tarihçi', 'Müzeci', 'Restoratör', 'Pilot', 'Aşçı'], [0, 1, 2, 3], ['Kazı yapar.', 'Belgeleri inceler.', 'Eserleri korur ve sergiler.', 'Eserleri onarır.', 'İlgisiz.', 'İlgisiz.'])),
    ET('Tahmin', dTH('tahmin', bAF('linear-gradient(135deg,#8d5a2b,#c9a227)', '🏺', 'Dinleme / İzleme', 'Tarihimizin Gizli Kahramanları: Jale İnan', 'Görsellerde sahnede konuşan bir kadın, ağaç altında kitap okuyan bir kız ve çadır önünde kazı yapan biri var.'), 'Başlık ve görsellerden hareketle içeriğin konusunu tahmin et.', ['Çocukluğundan beri arkeolojiyi seven bir kadının kazı yolculuğu', 'Bir tiyatro oyuncusunun hayatı', 'Kamp yapma önerileri', 'Ağaç dikme kampanyası'], 'Kazı yapan kişi görseli ve “gizli kahraman” ifadesi önemli ipuçlarıdır.')),
    ET('1. Anlayalım', dSR('sirali6', 'İçerikteki zaman çizelgesini tamamla: Adımları sıraya koy.', ['Jale, babasının müze gezilerinde eski eserlere merak duydu.', 'Ailesini ikna ederek yurt dışında arkeoloji okudu.', 'Yıllarca süren kazılarda Perge ve Side’yi gün yüzüne çıkardı.', 'Müzelerin kurulmasına öncülük etti ve yeni arkeologlar yetiştirdi.'])),
    ET('1. Anlayalım', dKS('sirali6', 'Adımlar arasındaki ilişkiyi tamamla.', 'Babasının müze gezileri [[olmasaydı|olmamış olsaydı]] Jale İnan arkeolojiye bu kadar erken [[ilgi duymazdı|merak duymazdı|ilgi duymayabilirdi]].', null, 'Birinci adım, sonraki adımların sebebidir.')),
    ET('2. Anlayalım', dCK('anahtar', 'İçeriğin anahtar kelimelerini işaretle.', ['arkeoloji', 'kazı', 'müze', 'Perge', 'Herakles', 'kamp ateşi', 'piyano'], [0, 1, 2, 3, 4], ['Konunun temeli.', 'Jale İnan’ın işi.', 'Mirası.', 'En önemli kazısı.', 'Bulduğu eser.', 'Ayrıntı.', 'İlgisiz.'])),
    ET('3. Anlayalım', dSN('metinyapi', 'Sorunun cevabı içeriğin hangi bölümünde yer alır?', ['Giriş', 'Gelişme', 'Sonuç'], [['Anlatıcının çocukken arkeolog olmayı isteme sebebi', 0], ['Jale İnan’ın arkeolog olmasının önündeki engeller', 1], ['Perge kazılarında yaptıkları', 1], ['Çalışmalarının kimlere miras kaldığı', 2]])),
    ET('4. Anlayalım', dDY('elestiri', 'İçerikte müziğin kullanımını değerlendir.', [['Müziğin ritmi anlatılanlarla uyumluydu.', true], ['Müziğin ses düzeyi anlatıcının sesini bastırmamalıdır.', true], ['Müzik, içeriğin mesajını güçlendirebilir.', true], ['Bilgilendirici içeriklerde müzik hiç kullanılmamalıdır.', false, 'Uygun kullanılırsa anlatımı zenginleştirir.']])),
    ET('5. Anlayalım', dAC('problemcozum6', 'Jale İnan’ın döneminde bir kızın arkeolog olması zordu. Sen onun yerinde olsaydın bu engeli aşmak için neler yapardın? İki çözüm yaz ve birini seçip gerekçelendir.', [[3, 'Çözümler', ['ikna', 'calis', 'oku', 'ogren', 'kanit', 'basari', 'destek', 'konus'], 2], [2, 'Gerekçe', ['cunku', 'icin', 'en uygun', 'sectim'], 1]], 'Ailemle konuşup arkeolojiye olan ilgimi anlatırdım ya da başarılı notlarla burs kazanmaya çalışırdım. Burs kazanmayı seçerdim çünkü başarım herkesi bu işi yapabileceğime inandırırdı.')),
    ET('6. Anlayalım', dSN('bakis', 'Yorgun Herkül’ün hikâyesini kim anlatıyor olabilir?', ['Haberci', 'Müze müdürü', 'Sanatsever ziyaretçi'], [['“Heykelin üst parçası bugün ülkemize ulaştı; tören yarın saat 10.00’da.”', 0], ['“Heykeli koruyacak özel vitrinimiz hazır, sergi salonunu genişlettik.”', 1], ['“Yıllarca yarım bakan heykeli sonunda bütün görünce gözlerim doldu.”', 2]])),
    ET('7. Anlayalım', dCK('karakter', 'Jale İnan’ın lider ruhlu olduğunu gösteren karakter özelliklerini işaretle.', ['Azimli', 'Meraklı', 'Öncü', 'Sabırlı', 'Kararsız', 'Tembel'], [0, 1, 2, 3], ['Engellere rağmen vazgeçmedi.', 'Çocukken eski eserleri merak etti.', 'İlk kadın arkeologdu.', 'Yıllarca süren kazılar yaptı.', 'Kararlıydı.', 'Çok çalışkandı.'])),
    ET('8. Anlayalım', dMC('cikarim', 'Görsellerde Jale İnan hep aynı yerde kazı yaparken mevsimler değişiyor (sonbahar, kış, kar, gece). Bu değişim neyi anlatmak istiyor olabilir?', ['Yıllar boyu sabır ve kararlılıkla çalıştığını', 'Havanın çok soğuk olduğunu', 'Kazının bir günde bittiğini', 'Çadırın eskidiğini'], ['Doğru: zaman geçer, o çalışmaya devam eder.', 'Asıl ileti bu değil.', 'Tersi.', 'Ayrıntı.'])),
    ET('1. Anlatalım', dSR('konusma', 'Alfabe sıralı doğaçlama! Her cümlenin ilk harfi alfabede sırayla gelsin. Pazarlık konuşmasını sırala.', ['— Acaba bu ürünün fiyatı nedir?', '— Bakayım efendim, 1200 TL.', '— Ciddi misiniz? Ne kadar da pahalı!', '— Çok kalitelidir ama…', '— Doğrusu bu fiyat bütçemi aşar.'])),
    ET('2. Anlatalım', dES('konusma', '“Ben Arkeolog …” konuşmanın dallarını eşleştir.', [['Çeşitli bilgiler vereceğim', 'Arkeologların ne iş yaptığını ve hangi koşullarda çalıştığını anlatacağım.'], ['Ülkemiz için önemi', 'Ülkemizde arkeolog olmanın öneminden söz edeceğim.'], ['Bir anımı anlatacağım', 'Dünya tarihi için önemli bir eseri nasıl bulduğumu anlatacağım.'], ['Bir mücadele anısı', 'Yurt dışına götürülen bir eseri geri getirme mücadelemi anlatacağım.']])),
    ET('3. Anlatalım', dAC('gecis6', 'Şanlıurfa’daki Soğmatar Antik Kenti’nde 5 bin yıllık bir oyuncak at arabası bulundu. Bu oyuncak dört bin yıl önce senin olsaydı onun hikâyesini anlat (kim yaptı, kaç yaşında oynadın, kardeşine verdin mi…). En az iki <b>geçiş ifadesi</b> kullan.', [[3, 'Geçiş ifadeleri', ['once', 'sonra', 'ardindan', 'ustelik', 'ancak', 'fakat', 'kisacasi', 'ilk olarak', 'en sonunda', 'cunku'], 2], [2, 'Hikâye', ['oyuncak', 'araba', 'teker', 'babam', 'kardesim', 'yasinda', 'oynadim'], 2]], 'Bu oyuncak at arabasını babam kilden yapmıştı. İlk olarak beş yaşındayken onunla oynadım. Üstelik tekerlekleri gerçekten dönüyordu! Ardından küçük kardeşim doğunca arabayı ona verdim. Kısacası bu oyuncak bütün çocukluğumuzun ortağı oldu.')),
    ET('4. Anlatalım', dSN('arkeoloji6', 'Arkeolojiyle ilgili meslekleri yaptıkları işle eşleştir: Kim ne yapar?', ['Arkeolog', 'Restoratör', 'Müze uzmanı'], [['Kazı alanında toprak katmanlarını inceler.', 0], ['Kırık bir vazoyu parçalarını birleştirerek onarır.', 1], ['Eserleri sergiler ve ziyaretçilere tanıtır.', 2], ['Bulunan eserin hangi döneme ait olduğunu belirler.', 0], ['Eskimiş bir duvar resmini aslına uygun yeniler.', 1]])),
    ET('5. Anlatalım', dKN('nesnellik6', MARCUS, 'Haberde heykelin geri dönüş sürecinin <b>ne kadar uzun ve zor</b> olduğunu gösteren cümle hangisidir?', ['Sürecin zorluğu (65 yıl)', 'Eserin kaçırılması', 'Sergi bilgisi', 'Tören'], 2, '“Yaklaşık 65 yıl süren bilimsel, hukuki ve diplomatik çalışmalar…”')),
    ET('5. Anlatalım', dTB('nesnellik6', 'Haberi değerlendiren yargıları ölçütüyle eşleştir.', ['Akıcılık', 'Nesnellik', 'Önemlilik'], [['“Diplomatik”, “iade” gibi kelimeler bazı okurları zorlayabilir.', 0], ['Haber, yorum katmadan olayları ve tarihleri veriyor.', 1], ['Tarihî eserlerin korunması bütün toplumu ilgilendirir.', 2], ['Cümleler uzun ama sıralı ve anlaşılır.', 0]]))
  ];
  D.gorev = [{ ad: 'Görev: Kayıp Parçanın Peşinde', bag: HERKUL, adimlar: [
    dSR('sirali6', 'Yorgun Herakles’in hikâyesini kronolojik sıraya koy.', ['Heykelin üst kısmı kaçak yollarla yurt dışına çıkarıldı.', '1980’de Perge’de heykelin alt kısmı bulundu.', '2011’de üst parça Türkiye’ye getirildi.', 'Heykel bütün hâliyle Antalya Müzesi’nde sergileniyor.']),
    dGK('arkeoloji6', 'Jale İnan’ın hayatındaki önemli yılların arasındaki süreler: <b>Doğumdan yurt dışı eğitime 20 yıl, eğitimden Perge kazısına 13 yıl, Perge kazısından profesörlüğe 16 yıl, profesörlükten Herakles’i bulmasına 17 yıl</b>. Grafiği oluştur.', [['Doğum → eğitim', 20], ['Eğitim → Perge', 13], ['Perge → profesörlük', 16], ['Profesörlük → Herakles', 17]], 20, { adim: 1, birim: 'yıl', eksen: 'Süre (yıl)', basliklar: ['Jale İnan’ın hayatındaki dönüm noktaları arasındaki süreler', 'Heykellerin ağırlıkları', 'Müzelerin ziyaretçi sayısı'], ipz: 'Her basamak 1 yıl.' }),
    dMC('cikarim', 'Grafiğe göre Jale İnan arkeolojide yaklaşık kaç yıl çalışarak Herakles heykeline ulaşmıştır? Bu bilgi hangi karakter özelliğini gösterir?', ['Yaklaşık 46 yıl; sabır ve kararlılık', '5 yıl; aceleci olmak', '100 yıl; şans', '1 yıl; kolaycılık'], ['Doğru: 13 + 16 + 17 = 46.', 'Yanlış.', 'Yanlış.', 'Yanlış.']),
    dAC('bakis', 'Yorgun Herakles’in bütünleştiği günü <b>heykelin kendi ağzından</b> iki üç cümleyle anlat (konuşturma).', [[3, 'Konuşturma (1. kişi)', ['ben', 'benim', 'yillardir', 'sonunda', 'bekledim', 'dondum', 'kavustum', 'evime'], 2], [2, 'Duygu', ['mutlu', 'sevinc', 'huzur', 'ozlem', 'gozyasi', 'heyecan'], 1]], 'Yıllardır yarım kalmıştım; üst yarım okyanusun ötesinde, alt yarım Perge’de bekliyordu. 2011’de sonunda bütün oldum ve evime döndüm. Şimdi Antalya Müzesi’nde huzurla dinleniyorum; yorgunluğum geçti!')
  ] }];
  D.uret = [ZOR(dRS('anafikir', '🎨 “Tarihimizin Gizli Kahramanları: Jale İnan” içeriğinin iletisini (sabır ve kararlılıkla engeller aşılır, geçmişimiz korunarak geleceğe taşınır) anlatan bir resim oluştur.', [['⛏️', 'kazı aleti', true], ['🏺', 'antik vazo', true], ['🗿', 'heykel', true], ['🏛️', 'müze', true], ['⛺', 'kazı çadırı', null], ['📚', 'kitap', null], ['🏎️', 'yarış arabası', false], ['🎡', 'dönme dolap', false], ['🛸', 'uzay gemisi', false]], { zemin: ['koy', 'gok', 'gece'], c: [[3, 'Ana fikir', ['sabir', 'kararli', 'gecmis', 'tarih', 'koru', 'arkeoloji', 'kazi'], 2]], m: 'Sabırla kazı yapıp geçmişimizi koruruz', en: 6 }))];
  D.yazmalar = [
    { baslik: '🏺 Arkeoloji Meslekleri (bilgilendirici)', tur: 'bilgi', gorev: 'Arkeolojiyle ilgili meslekleri (arkeolog, restoratör, müze uzmanı, antropolog…) ve bu mesleklerde aranan özellikleri anlatan <b>bilgilendirici</b> bir metin yaz. Metninde hangi çoklu ortam ögesini (fotoğraf, harita, zaman çizelgesi) neden kullanacağını da belirt.',
      adimlar: ['Konuyu bir giriş cümlesiyle tanıt.', 'En az iki mesleği ve işini açıkla.', 'Bu mesleklerde aranan özellikleri yaz.', 'Kullanacağın çoklu ortam ögesini ve işlevini belirt.', 'Sonuç cümlesiyle bitir.'],
      plan: { soru: 'Metninde hangi bilgiler olacak?', fikir: ['Arkeolog', 'Restoratör', 'Müze uzmanı', 'Aranan özellikler (sabır, dikkat)', 'Bir örnek kazı', 'Çoklu ortam ögesi'], en: 4 },
      taslak: { min: 70, cumle: 5, kelimeler: ['arkeolog', 'restoratör', 'sabır', 'fotoğraf', 'harita', 'sonuç olarak'], kelAd: 'Konu ve çoklu ortam kelimeleri', kelEn: 3 },
      ozk: ['Bilgilerim doğru ve nesnel.', 'En az iki meslek anlattım.', 'Çoklu ortam ögesinin işlevini belirttim.', 'Giriş ve sonuç var.'],
      model: 'Geçmişi gün yüzüne çıkaran birçok meslek vardır. Arkeologlar kazı yaparak eski uygarlıkların kalıntılarını bulur. Restoratörler ise kırılan ya da yıpranan eserleri aslına uygun biçimde onarır. Müze uzmanları bu eserleri korur ve ziyaretçilere tanıtır. Bu mesleklerde sabır, dikkat ve tarih sevgisi çok önemlidir. Yazıma bir kazı alanının fotoğrafını ekleyeceğim; çünkü fotoğraf, arkeologların zorlu çalışma koşullarını anlamayı destekler. Sonuç olarak bu meslekler sayesinde geçmişimiz geleceğe taşınır.' }
  ];
})();
/* =====================================================================
   6. SINIF – KİTAPLA UYUMLU · TEMA 6 · METİN 4: Türk Denizcileri – Piri Reis (Necdet Kuru, 2. kitap s. 138–148)
   Kitap: Haydi başlayalım (harita merkezi, Piri Reis-Turgut Reis-Barbaros), 1. Anlayalım (ölçütle değerlendirme),
   2. (liderlik özellikleri), 3. (Kâtip Çelebi izleme), 4. (çoklu ortam ögeleri), 5. (denizci kod bayrakları),
   1. Anlatalım (olumsuzluk işlevli söz varlığı: Karagöz-Hacivat), 2. (TV programı konuşması), 3. (Büyüyünce ne
   olacağım), 4. (benzerlik işlevli söz varlığı: İbni Sina), 5. (önemli olaylar, özet), 6. (Çok gezen mi, çok okuyan
   mı bilir), 7. (salıncak problemi yazışması); Bi’ kitap bi’ film; Okumak gibisi yok: Eflatun Cem Güney;
   Üretmek: bilim insanı sunumu, reklam broşürü; Haydi bitirelim: Ketin-Dağdeviren-Özel, Efe’nin akıllı saati
   ===================================================================== */
Object.assign(KONULAR, {
  finans6: { a: 'Finansal okuryazarlık: harcama ve birikim', g: 'Problem çözme', kz: 'Harcama ve birikimle ilgili bir problemi tanımlar, seçenekleri kısa ve uzun vadeli sonuçlarıyla karşılaştırır.', on: 'Bir karar verirken sor: Bu seçim şimdi mi, gelecekte mi daha çok işime yarar? Avantajı ve dezavantajı ne?' }
});
KONU_EKLE('islevsoz6', [
  KART('Olumsuzluk işlevli söz varlığı', ['dusun', '“Hayır” demenin pek çok yolu vardır.'],
    `${TBL(['İfade / ek', 'Örnek'], [['hayır, yok, değil', '<b>Hayır</b>, gelmedim. / <b>Yok</b>, değilim.'], ['-ma / -me', 'Yiye<b>mem</b>, gel<b>me</b>dim, konuştur<b>ul</b>maz.'], ['asla, hiç, hiçbir', '<b>Asla</b> olmaz.'], ['maalesef, ne yazık ki', '<b>Maalesef</b> efendim, yiyemem.'], ['-sız / -siz', 'Su<b>suz</b> kaldık.']])}
     ${KK('Nazikçe “hayır” demek', '“Teşekkür ederim ama bu hafta sonu başka planlarım var; başka bir gün gidelim mi?” Olumsuz cevabı bir öneriyle yumuşat.')}`,
    { t: 'sinif', q: 'Cümle olumsuzluk bildiriyor mu?', sut: ['Olumsuz', 'Olumlu'], s: [['Maalesef efendim, yiyemem.', 0], ['Hoş geldin Karagöz’üm.', 1], ['Ne yazık ki olmadı.', 0], ['Asla olmaz.', 0], ['Bir bardak su vereyim.', 1]] }),
  KART('Benzerlik işlevli söz varlığı', ['mutlu', '“Gibi, sanki, âdeta” benzerlik köprüleridir.'],
    `${TBL(['İfade', 'Örnek'], [['gibi', 'Bir astronom <b>gibi</b> gökyüzünü inceledi.'], ['sanki', '<b>Sanki</b> bir yazı makinesiydi.'], ['âdeta', '<b>Âdeta</b> rakipsiz bir otoriteydi.'], ['benzer şekilde', '<b>Benzer şekilde</b> kayaçları da inceledi.'], ['-mış gibi, kadar', 'Bir jeolog<b>muş gibi</b> yazdı. / Deniz <b>kadar</b> derin bilgi.']])}`,
    { t: 'bosluk', q: 'Benzerlik bildiren uygun ifadeyi seç.', metin: 'İbni Sina 200’ü aşkın kitabıyla [[sanki|ama|çünkü]] bir yazı makinesiydi. Bir astronom [[gibi|için|diye]] gökyüzünü inceledi. [[Benzer şekilde|Buna rağmen|Bu yüzden]] erozyon hakkında da yazdı.', x: 'sanki, gibi, benzer şekilde.' })
]);
KONU('finans6', 'Harca mı, biriktir mi?', '🐷', [
  KART('Akıllı para kararları', ['dusun', 'Bugünkü küçük bir sabır, yarın büyük bir kazanç olabilir.'],
    `${TBL(['Seçenek', 'Avantaj', 'Dezavantaj'], [['Hemen harcamak', 'İstediğine hemen sahip olursun.', 'Başka ihtiyaçların için para kalmaz.'], ['Biriktirmeye devam etmek', 'Hem istediğini hem başka şeyleri alabilirsin.', 'Beklemek sabır ister.'], ['Ucuz bir benzerini almak', 'Para artar.', 'Ürün beklentini karşılamayabilir.']])}
     ${KK('Karar adımları', '1. Problemi tanımla. 2. Seçenekleri sırala. 3. Kısa ve uzun vadeli sonuçları karşılaştır. 4. En uygun çözümü seç ve gerekçesini söyle.')}`,
    { t: 'mc', q: 'Efe akıllı saat parasını biriktirdi. Ablası biraz daha biriktirirse hem saati hem başka şeyleri alabileceğini söylüyor. Bu öneri hangi değeri öne çıkarır?', o: ['Sabır ve planlı harcama', 'Savurganlık', 'Kıskançlık', 'Aceleci olmak'], ox: ['Doğru.', 'Tersi.', 'İlgisiz.', 'Tersi.'] })
], KONULAR.finans6);

(function () {
  const D = DERS.t6m4;
  D.kart = ['biyografi6', 'islevsoz6', 'kodlama6', 'finans6', 'olayorgusu'];
  const BAYRAK = bMET('Karadeniz’de Bayrak Konuşması', 'Hırçın dalgalar arasında iki gemi karşı karşıya geldi: Hızır Reis ve Derya. Fırtına yüzünden telsizleri çalışmıyordu.', 'İlk bayrağı Derya çekti: “Sizinle haberleşmek istiyorum.” Hızır Reis “Evet.” bayrağıyla cevap verdi. Derya bu kez “Tıbbi yardım istiyorum.” bayrağını çekti; ancak Hızır Reis “Hayır.” yanıtını verdi.', 'Sonra Derya teknik bir sorun yaşadığını, “Benden uzak durun.” bayrağıyla bildirdi. Bir süre sonra Derya’nın açığa doğru gittiğini gören Hızır Reis son bayrağıyla uyardı: “Tehlikeye doğru gidiyorsunuz!”');
  D.etkinlik = [
    ET('🟢 Haydi Başlayalım', dES('biyografi6', 'Türk denizcilerini öne çıktıkları alanla eşleştir.', [['Piri Reis', 'Haritacılık ve Kitab-ı Bahriye'], ['Barbaros Hayrettin Paşa', 'Osmanlı donanmasının büyük kaptanıderyası'], ['Turgut Reis', 'Akdeniz’deki deniz zaferleri'], ['Kâtip Çelebi', 'Coğrafya kitabı Cihannüma']])),
    ET('1. Anlayalım', dDY('elestiri', 'Metni ölçütlere göre değerlendir.', [['Metinde açık ve anlaşılır bir anlatım vardır.', true], ['Olaylar kronolojik akışa dikkat edilerek aktarılmıştır.', true], ['Metinde anlaşılması güç pek çok yabancı kelime vardır.', false, 'Dil sadedir.'], ['Metin yazım ve noktalama kurallarına dikkat edilerek yazılmıştır.', true]])),
    ET('2. Anlayalım', dSN('karakter', 'Bilgiler Piri Reis’in hangi liderlik özelliğini gösteriyor?', ['Çalışkanlık', 'Araştırmacılık / merak', 'Vefa', 'Üretkenlik'], [['Okul çıkışı hemen her gün limana uğrardı; teknede iş varsa onu yapardı.', 0], ['Seferlerde sandalla karaya çıkıp bitkileri, toprağı, hayvanları incelerdi.', 1], ['Kendisini denize kavuşturan dayısını daima rahmetle andı.', 2], ['Araştırmalarını bir araya getirerek Kitab-ı Bahriye’yi yazdı.', 3], ['Gittiği her yerin uzaklığını ölçer, haritasını çizerdi.', 3]])),
    ET('2. Anlayalım', dMC('cikarim', 'Piri Reis bugün yaşasaydı bu özellikleriyle hangi mesleği yapması daha olasıdır?', ['Haritacı / coğrafyacı', 'Aşçı', 'Terzi', 'Kuyumcu'], ['Doğru: ölçüm ve harita çizme tutkusu.', 'İlgisiz.', 'İlgisiz.', 'İlgisiz.'])),
    ET('3. Anlayalım', dKS('biyografi6', '“Kâtip Çelebi” içeriğine göre cümleleri tamamla.', 'Kâtip Çelebi, zekâsı, bilgeliği ve [[çalışkanlığıyla|merakıyla|araştırmacılığıyla]] Osmanlı’nın yetiştirdiği en önemli aydınlardandır. İslam dünyasının basılı ilk [[coğrafya|atlas]] kitabının yazarıdır. Bu kitabın adı [[Cihannüma]]’dır.', null, 'Cihannüma, Kâtip Çelebi’nin coğrafya kitabıdır.')),
    ET('3. Anlayalım', dMC('karsilastirma6', '“Evindeki kütüphane, padişahınkinden sonra İstanbul’daki en geniş kütüphaneydi.” cümlesinde hangi düşünceyi geliştirme yolu kullanılmıştır?', ['Karşılaştırma', 'Tanımlama', 'Tanık gösterme', 'Benzetme'], ['Doğru: kütüphaneler büyüklük yönünden karşılaştırılmış.', 'Tanım yok.', 'Bir kişinin sözü aktarılmıyor.', 'Benzetme yok.'])),
    ET('4. Anlayalım', dCK('cokluortam', 'İçerikteki çoklu ortam ögeleri ve işlevleriyle ilgili doğru yargıları işaretle.', ['Arka plan müziği mesajın daha güçlü iletilmesine yardımcı olur.', 'Görselle desteklenen sesler bilgiyi akılda daha kalıcı hâle getirir.', 'Görseller ana fikri güçlendirmek için tek başına anlam oluşturabilir.', 'Çoklu ortam ögeleri içeriği her zaman zorlaştırır.'], [0, 1, 2], ['Doğru.', 'Doğru.', 'Doğru.', 'Yerinde kullanılırsa kolaylaştırır.'])),
    ET('5. Anlayalım', dES('kodlama6', 'Denizcilerin evrensel kod bayraklarını anlamlarıyla eşleştir.', [['🟥⬜ dört kare (kırmızı-beyaz)', 'Tehlikeye doğru gidiyorsunuz.'], ['🟨🟦🟨 yatay şerit', 'Benden uzak durun, güçlükle manevra yapıyorum.'], ['🟦⬜ dama deseni', 'Hayır.'], ['🟦 çerçeve, ortası kırmızı', 'Tıbbi yardım istiyorum.'], ['🟨🟦 dikey ikiye bölünmüş', 'Sizinle haberleşmek istiyorum.'], ['🟥⬜🟦 yatay şeritler', 'Evet.']])),
    ET('5. Anlayalım', dKN('kodlama6', BAYRAK, 'Hızır Reis’in Derya’nın sağlık isteğine <b>olumsuz</b> cevap verdiği yer hangisidir?', ['Hayır bayrağı', 'Evet bayrağı', 'Uzak durun bayrağı', 'Tehlike bayrağı'], 2, '“…ancak Hızır Reis ‘Hayır.’ yanıtını verdi.”')),
    ET('5. Anlayalım', dDY('kodlama6', 'Gemilerin üçer kod bayrağı gösterdiğine göre ifadeleri değerlendir.', [['Hızır Reis’in son bayrağındaki kare sayısı, bir önceki bayrağındaki kare sayısından azdır.', true], ['Derya ve Hızır Reis aynı kod bayrağını hiç kullanmamıştır.', true], ['Hızır Reis’in kullandığı bayraklardan birinde sarı renk vardır.', false, 'Evet, Hayır ve Tehlike bayraklarında sarı yoktur.'], ['Derya’nın ilk iki bayrağı aynı renklerdedir.', false, 'İlki sarı-mavi, ikincisi mavi-beyaz-kırmızı.']])),
    ET('1. Anlatalım', dIS('islevsoz6', 'Karagöz’ün cevaplarındaki <b>olumsuzluk</b> bildiren kelimelere dokun.', 'Hacivat: Hoş geldin Karagöz’üm. Karagöz: {Hayır}, {gelmedim}. Hacivat: Ee, buradasın ama? Karagöz: {Yok}, {değilim}. Hacivat: Bir bardak su vereyim. Karagöz: {Asla} olmaz. Karagöz: {Maalesef} efendim, {yiyemem}.', 'Olumsuzluk: hayır, yok, değil, asla, maalesef, -me/-ma.')),
    ET('1. Anlatalım', dMC('iletisim6', 'Arkadaşın hafta sonu sinemaya gitmek istiyor ama senin başka planın var. Onu incitmeden olumsuz cevap vermek için en uygun cümle hangisidir?', ['“Çok isterdim ama bu hafta sonu ailemle köye gidiyoruz; gelecek hafta birlikte gidelim mi?”', '“Hayır, gelmem.”', '“Sinema sıkıcı.”', '“Seninle hiçbir yere gitmem.”'], ['Doğru: nazik ve öneri içeriyor.', 'Kırıcı olabilir.', 'Arkadaşını küçümser.', 'Kırıcı.'])),
    ET('2. Anlatalım', dSR('konusma', 'TV programında seçtiğin kişinin (ör. Cahit Arf) yerine konuşurken sıralamayı belirle.', ['Hitap ve selamla başla.', 'Kim olduğunu ve hangi alanda çalıştığını anlat.', 'Başarılarını ve başarısının sırlarını açıkla.', 'Dinleyicilerin sorularını nazikçe cevapla.', 'Teşekkür ederek sonlandır.'])),
    ET('4. Anlatalım', dIS('islevsoz6', 'İbni Sina paragrafındaki <b>benzerlik</b> işlevli ifadelere dokun.', 'İbni Sina 200’ü aşkın kitabı ve 450’den fazla makalesiyle {sanki} bir yazı makinesidir. Batı’da {âdeta} rakipsiz bir otorite olarak kabul edilir. Bir astronom {gibi} gökyüzünü incelemiştir. {Benzer} {şekilde} bir {jeologmuş} {gibi} erozyon hakkında yazmıştır.', 'sanki, âdeta, gibi, benzer şekilde, -mış gibi.')),
    ET('5. Anlatalım', dSR('olayorgusu', 'Piri Reis’in hayatındaki önemli olayları sırala.', ['Okul çıkışı limana gidip dayısı Kemal Reis’in teknesinde çalıştı.', 'Kemal Reis’in yanında levent olarak deniz seferlerine katıldı.', 'Barbaros’un kalyonunda görev aldı.', 'Ölçümlerini birleştirip Kitab-ı Bahriye’yi yazdı ve dünya haritasını çizdi.', 'Eserlerini Yavuz Sultan Selim’e sundu ve “Piri Reis” olarak anıldı.'])),
    ET('6. Anlatalım', dAC('tartisma', '“Çok gezen mi bilir, çok okuyan mı?” Görüşlerden birini seçip mantıklı gerekçelerle savun; karşı görüşün tutarsız yönünü de belirt.', [[2, 'Görüş', ['cok gezen', 'cok okuyan', 'bence', 'katiliyorum'], 1], [2, 'Gerekçe', ['cunku', 'ornegin', 'piri reis', 'kitap', 'gezdi', 'gordu'], 2], [1, 'Karşı görüş', ['ancak', 'ama', 'fakat', 'oysa', 'tutarsiz', 'eksik'], 1]], 'Bence çok gezen bilir çünkü Piri Reis gezdiği yerleri kendi gözüyle görüp ölçtüğü için doğru haritalar çizebildi. Ancak çok okuyan da onun kitabından yararlanarak bilgi edinir; yine de bu bilgi gezenin deneyiminden doğar.')),
    ET('7. Anlatalım', dSR('problemcozum6', 'Emre ile Zehra’nın yazışmasında “parktaki salıncağın zinciri koptu” problemini çözme adımlarını sırala.', ['Emre problemi anlatır: Zincir koptu, salıncak tehlikeli ve kullanılmıyor.', 'Zehra çözüm yollarını sorar.', 'Emre çözümleri sıralar: belediyeye bildirmek, dilekçe yazmak, okul yönetimine haber vermek.', 'İkisi en uygun çözümü seçer: belediyenin çözüm hattını aramak.']))
  ];
  D.gorev = [{ ad: 'Görev: Akıllı Saat Kararı', bag: bMET('Efe ile Ablası', 'Efe harçlıklarını biriktirerek bir akıllı saat almak istiyor. Saati alacak kadar parası birikti.', 'Finansal bilinci olan ablası, Efe’nin düşüncelerine saygı duyarak ona bir öneride bulunuyor: Biraz daha biriktirirse hem saati hem de istediği başka şeyleri alabilir.', 'Efe şimdi bir karar vermeli: Parayı hemen harcayıp saati mi almalı, yoksa biraz daha biriktirmeli mi?'), adimlar: [
    dMC('finans6', 'Efe’nin karşılaştığı temel problem nedir?', ['Parayı hemen harcamak ile biriktirmeye devam etmek arasında karar vermek', 'Saatin bozulması', 'Ablasıyla kavga etmesi', 'Harçlığının olmaması'], ['Doğru.', 'Böyle bir şey yok.', 'Ablası saygılı davranıyor.', 'Parası birikmiş.']),
    dSN('finans6', 'Seçeneklerin sonuçlarını ayır.', ['Kısa vadede avantaj', 'Uzun vadede avantaj'], [['Saate hemen sahip olmak', 0], ['Hem saati hem başka eşyaları alabilmek', 1], ['Arkadaşlarına saatini hemen gösterebilmek', 0], ['Beklenmedik bir ihtiyaç için para ayırabilmek', 1]]),
    dGK('finans6', 'Efe her hafta 50 TL biriktiriyor. Biriken parası: <b>1. hafta 50, 2. hafta 100, 3. hafta 150, 4. hafta 200</b> TL. Grafiği oluştur.', [['1. hafta', 50], ['2. hafta', 100], ['3. hafta', 150], ['4. hafta', 200]], 200, { adim: 10, birim: 'TL', eksen: 'Birikim (TL)', basliklar: ['Efe’nin haftalara göre birikimi', 'Saat fiyatları', 'Efe’nin ders notları'], ipz: 'Her basamak 10 TL.' }),
    dMC('cikarim', 'Saat 150 TL ise Efe 4. haftanın sonunda saati aldıktan sonra kaç lirası kalır?', ['50 TL', '100 TL', '0 TL', '200 TL'], ['Doğru: 200 − 150 = 50.', 'Yanlış.', 'Yanlış.', 'Yanlış.']),
    dAC('finans6', 'Efe’nin yerinde olsaydın nasıl bir karar verirdin? Seçiminin avantajını, dezavantajını ve kendini nasıl hissedeceğini yaz.', [[2, 'Karar', ['alirdim', 'biriktirirdim', 'beklerdim', 'harcardim', 'karar'], 1], [2, 'Avantaj / dezavantaj', ['avantaj', 'dezavantaj', 'ama', 'fakat', 'ancak', 'hem', 'kalir'], 1], [1, 'Duygu', ['hissederdim', 'mutlu', 'gurur', 'pisman', 'huzurlu'], 1]], 'Ben biraz daha biriktirirdim. Avantajı, hem saati hem de kitap alabilmem olurdu; dezavantajı ise saati birkaç hafta geç almam. Sonunda kendimi sabrettiğim için gururlu hissederdim.')
  ] }];
  D.uret = [ZOR(dRS('anafikir', '🎨 “Türk Denizcileri – Piri Reis” metninin iletisini (merak, çalışkanlık ve araştırmayla büyük eserler ortaya konur) anlatan bir resim oluştur.', [['⛵', 'yelkenli gemi', true], ['🗺️', 'harita', true], ['🧭', 'pusula', true], ['📖', 'Kitab-ı Bahriye', true], ['🌊', 'dalgalar', null], ['🕊️', 'martı', null], ['🛹', 'kaykay', false], ['🍉', 'karpuz', false], ['🎤', 'mikrofon', false]], { zemin: ['deniz', 'gok'], c: [[3, 'Ana fikir', ['merak', 'calis', 'arastir', 'harita', 'eser', 'olc'], 2]], m: 'Merakla araştırıp çalışan büyük eserler bırakır', en: 6 }))];
  D.yazmalar = [
    { baslik: '📰 Girişimcinin Reklam Broşürü', tur: 'tartisma', gorev: 'Bir sektörde girişimci olduğunu ve ürününün satışında bir sorun yaşadığını düşün. Bu sorunu çözmek için bir <b>reklam broşürü</b> metni yaz: ürünü, yaşanan problemi, seçtiğin en uygun çözümü ve broşürde yer alacak yazı/görselleri belirt.',
      adimlar: ['Ürününü tanıt.', 'Satışta yaşanan problemi belirt.', 'Alternatif çözümlerden en uygununu seç.', 'Broşürün başlığını ve sloganını yaz.', 'Görsellerin ne işe yarayacağını açıkla.'],
      plan: { soru: 'Broşüründe neler olacak?', fikir: ['Ürün', 'Problem', 'Çözüm', 'Slogan', 'Görsel', 'İletişim bilgisi'], en: 4 },
      taslak: { min: 60, cumle: 5, kelimeler: ['problem', 'çözüm', 'slogan', 'görsel', 'kampanya'], kelAd: 'Girişimcilik kelimeleri', kelEn: 2 },
      ozk: ['Problemi belirledim.', 'Alternatiflerden en uygununu seçtim.', 'Etkili bir slogan yazdım.', 'Dili doğru ve etkili kullandım.'],
      model: 'Ürünüm: Geri dönüştürülmüş kumaştan okul çantası. Problem: Çantalar dayanıklı olduğu hâlde müşteriler “ikinci el” sanıp almıyor. Çözüm: Broşürde çantanın nasıl üretildiğini adım adım gösteren fotoğraflar kullanacağım; böylece müşteriler çantanın yeni ve sağlam olduğunu görecek. Slogan: “Doğayı koru, sırtında taşı!” Broşürün son sayfasında okullara özel indirim kampanyasını duyuracağım.' }
  ];
})();

/* Metin künyesi düzeltmeleri (2026-2027 ders kitabı 2. kitap) */
(function () {
  const bul = id => TEMALAR.flatMap(t => t.metinler).find(x => x.id === id);
  const d = { t5m3: ['Teknoloji Doğayı Taklit Ediyor', '2. kitap, s. 84–93'], t6m3: [null, '2. kitap, s. 130–137'], t6m4: [null, '2. kitap, s. 138–148'] };
  Object.keys(d).forEach(id => { const m = bul(id); if (!m) return; if (d[id][0]) m.ad = d[id][0]; m.s = d[id][1]; });
})();
