/* TANITIM SÜRÜMÜ: Gerçek veri servisi (Kod.gs) tarayıcının içinde çalıştırılır; tablolar bu tarayıcıda (localStorage) tutulur, hiçbir yere gönderilmez. */
(function () {
  var ANAHTAR = 'zumre_demo_db_v3';
  var DB = null;
  try { DB = JSON.parse(localStorage.getItem(ANAHTAR) || 'null', function (k, v) { return v && typeof v === 'object' && '__d' in v ? new Date(v.__d) : v; }); } catch (e) {}
  if (!DB) DB = { tablolar: {}, props: {}, sira: 0 };
  function kaydet() { try { localStorage.setItem(ANAHTAR, JSON.stringify(DB, function (k, v) { return this[k] instanceof Date ? { __d: this[k].getTime() } : v; })); } catch (e) {} }

  /* --- SHA-256 ve HMAC (eşzamanlı) --- */
  function utf8(s) { return Array.from(new TextEncoder().encode(s)); }
  var K = [1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998];
  function sha256(b) {
    var H = [1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225], l = b.length * 8, m = b.slice(); m.push(128);
    while (m.length % 64 !== 56) m.push(0);
    for (var i = 7; i >= 0; i--) m.push(i >= 4 ? 0 : (l >>> (i * 8)) & 255);
    var w = new Array(64);
    for (var o = 0; o < m.length; o += 64) {
      for (i = 0; i < 16; i++) w[i] = (m[o + i * 4] << 24) | (m[o + i * 4 + 1] << 16) | (m[o + i * 4 + 2] << 8) | m[o + i * 4 + 3];
      for (i = 16; i < 64; i++) { var a = w[i - 15], c = w[i - 2]; var s0 = ((a >>> 7) | (a << 25)) ^ ((a >>> 18) | (a << 14)) ^ (a >>> 3), s1 = ((c >>> 17) | (c << 15)) ^ ((c >>> 19) | (c << 13)) ^ (c >>> 10); w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0; }
      var A = H[0], B = H[1], C = H[2], D = H[3], E = H[4], F = H[5], G = H[6], X = H[7];
      for (i = 0; i < 64; i++) {
        var S1 = ((E >>> 6) | (E << 26)) ^ ((E >>> 11) | (E << 21)) ^ ((E >>> 25) | (E << 7)), ch = (E & F) ^ (~E & G), t1 = (X + S1 + ch + K[i] + w[i]) | 0;
        var S0 = ((A >>> 2) | (A << 30)) ^ ((A >>> 13) | (A << 19)) ^ ((A >>> 22) | (A << 10)), mj = (A & B) ^ (A & C) ^ (B & C), t2 = (S0 + mj) | 0;
        X = G; G = F; F = E; E = (D + t1) | 0; D = C; C = B; B = A; A = (t1 + t2) | 0;
      }
      H = [H[0] + A | 0, H[1] + B | 0, H[2] + C | 0, H[3] + D | 0, H[4] + E | 0, H[5] + F | 0, H[6] + G | 0, H[7] + X | 0];
    }
    var out = []; H.forEach(function (h) { out.push((h >>> 24) & 255, (h >>> 16) & 255, (h >>> 8) & 255, h & 255); }); return out;
  }
  function hmac(m, k) {
    var kb = utf8(k); if (kb.length > 64) kb = sha256(kb); while (kb.length < 64) kb.push(0);
    var ip = kb.map(function (x) { return x ^ 54; }), op = kb.map(function (x) { return x ^ 92; });
    return sha256(op.concat(sha256(ip.concat(utf8(m)))));
  }
  function b64(b) { return btoa(String.fromCharCode.apply(null, b.map(function (x) { return x & 255; }))); }
  function uuid() { return (crypto.randomUUID ? crypto.randomUUID() : 'u' + Math.random().toString(36).slice(2) + Date.now().toString(36)); }

  /* --- Apps Script hizmetlerinin taklidi --- */
  function sheet(t, s) {
    var sh = {
      getName: function () { return s.ad; }, setName: function (n) { s.ad = n; return sh; },
      appendRow: function (r) { s.rows.push(r.slice()); return sh; }, getLastRow: function () { return s.rows.length; },
      setFrozenRows: function () { return sh; }, deleteRow: function (i) { s.rows.splice(i - 1, 1); return sh; },
      getRange: function (r, c, nr, nc) {
        nr = nr || 1; nc = nc || 1; var g = {
          getValues: function () { var o = []; for (var i = 0; i < nr; i++) { var row = []; for (var j = 0; j < nc; j++) { var v = (s.rows[r - 1 + i] || [])[c - 1 + j]; row.push(v === undefined || v === null ? '' : v); } o.push(row); } return o; },
          setValues: function (v) { v.forEach(function (row, i) { var t2 = s.rows[r - 1 + i] || (s.rows[r - 1 + i] = []); row.forEach(function (x, j) { t2[c - 1 + j] = x; }); }); return sh; },
          setValue: function (x) { var t2 = s.rows[r - 1] || (s.rows[r - 1] = []); t2[c - 1] = x; return sh; },
          setFontWeight: function () { return g; }, setBackground: function () { return g; } };
        return g;
      }
    };
    return sh;
  }
  function ss(id) {
    var t = DB.tablolar[id];
    return { getId: function () { return id; }, getName: function () { return t.ad; }, getUrl: function () { return '#'; },
      getSheets: function () { return t.sheets.map(function (s) { return sheet(t, s); }); },
      getSheetByName: function (n) { var s = t.sheets.find(function (x) { return x.ad === n; }); return s ? sheet(t, s) : null; },
      insertSheet: function (n) { var s = { ad: n, rows: [] }; t.sheets.push(s); return sheet(t, s); } };
  }
  var svc = {
    SpreadsheetApp: { create: function (ad) { var id = 'demo' + (DB.sira++); DB.tablolar[id] = { ad: ad, sheets: [{ ad: 'Sayfa1', rows: [] }] }; return ss(id); },
      openById: function (id) { if (!DB.tablolar[id]) throw new Error('Tablo yok'); return ss(id); } },
    PropertiesService: { getScriptProperties: function () { return { getProperty: function (k) { return k in DB.props ? DB.props[k] : null; }, setProperty: function (k, v) { DB.props[k] = String(v); } }; } },
    Utilities: { DigestAlgorithm: { SHA_256: 1 }, Charset: { UTF_8: 1 },
      computeDigest: function (a, s) { return sha256(utf8(s)); }, computeHmacSha256Signature: hmac,
      base64Encode: b64, base64EncodeWebSafe: function (b) { return b64(b).replace(/\+/g, '-').replace(/\//g, '_'); }, getUuid: uuid, sleep: function () {} },
    LockService: { getScriptLock: function () { return { waitLock: function () {}, releaseLock: function () {} }; } },
    ContentService: { MimeType: { JSON: 1 }, createTextOutput: function (t) { return { _t: t, setMimeType: function () { return this; } }; } },
    Logger: { log: function () {} }
  };
  var KOD = (function (SpreadsheetApp, PropertiesService, Utilities, LockService, ContentService, Logger) {
    /**
 * TÜRKÇE ZÜMRE TAKİP SİSTEMİ – veri servisi (Google Apps Script)
 * Yayın: Dağıt > Yeni dağıtım > Web uygulaması · Yürüten: Ben · Erişim: Herkes
 * Uygulama (statik site) bu servise POST ile JSON gönderir: { fn, args, g, kim, t }.
 * Bütün veriler tek bir E-Tabloda ("Türkçe Zümre – Veriler") tutulur; tablo ilk çağrıda kendiliğinden oluşur.
 * Güvenlik: öğretmen işlemleri imzalı oturum anahtarı ister; öğrenci işlemleri şube listesindeki ad-soyad-numara eşleşmesini ister;
 * öğrenci kendisi kayıt açamaz, yalnızca öğretmenin yüklediği listeden girer.
 */
var SURUM = '1.0';
var SAYFALAR = {
  Ogretmenler: ['Kimlik', 'Ad Soyad', 'Şifre özeti', 'Tuz', 'Rol', 'Şubeler', 'Aktif', 'Oluşturma'],
  Subeler: ['Şube', 'Kademe', 'Açık metinler'],
  Ogrenciler: ['Kimlik', 'Şube', 'No', 'Ad', 'Soyad', 'Kademe', 'İlk giriş', 'Son giriş', 'Aktif'],
  Denemeler: ['Zaman', 'Öğrenci kimliği', 'Şube', 'No', 'Ad Soyad', 'Metin kimliği', 'Metin', 'Yüzde', 'Kazanılan', 'Toplam', 'Süre (sn)'],
  KonuSonuclari: ['Zaman', 'Öğrenci kimliği', 'Şube', 'Metin kimliği', 'Konu kodu', 'Konu', 'Doğru', 'Toplam'],
  AcikUclu: ['Zaman', 'Öğrenci kimliği', 'Ad Soyad', 'Şube', 'Metin kimliği', 'Soru', 'Cevap', 'Puan', 'En yüksek'],
  Kayitlar: ['Zaman', 'Kademe', 'Tür', 'Anahtar', 'Öğrenci kimliği', 'Şube', 'Veri (JSON)', 'Öğretmen'],
  Ayarlar: ['Anahtar', 'Değer'],
  IslemKaydi: ['Zaman', 'Öğretmen', 'İşlem', 'Ayrıntı']
};
var G = '6';
function kademe_(g) { g = String(g || '6'); return (g === '5' || g === '7') ? g : '6'; }

/* ================= Giriş noktaları ================= */
function doGet() { return json_({ ok: true, ad: 'Türkçe Zümre Takip Sistemi', surum: SURUM }); }
function doPost(e) {
  var r;
  try { var q = JSON.parse(e.postData.contents); r = { sonuc: yonlendir_(q) }; }
  catch (err) { r = { hata: String(err && err.message || err) }; }
  return json_(r);
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

var ACIK_FN = { kurulumDurumu: kurulumDurumu, ilkKurulum: ilkKurulum, ogretmenGiris: ogretmenGiris, ayarlariGetir: ayarlariGetir, girisYap: girisYap };
var OGR_FN = { gorevlerim: gorevlerim, sonucKaydet: sonucKaydet, calismalarim: calismalarim, ogrenciForm: ogrenciForm, ogrenciFormlari: ogrenciFormlari, temaSonuKaydet: temaSonuKaydet };
var OGRT_FN = { gorevKaydet: gorevKaydet, panel: panel, ogretmenVerisi: ogretmenVerisi, maarifVerisi: maarifVerisi, maarifKaydet: maarifKaydet, maarifSil: maarifSil,
  ogrenciFormKaydet: ogrenciFormKaydet, metinleriAyarla: metinleriAyarla, sifreDegistir: sifreDegistir, ogrenciListesi: ogrenciListesi, ogrenciYukle: ogrenciYukle };
var YON_FN = { ogretmenListe: ogretmenListe, ogretmenKaydet: ogretmenKaydet, sifreYenile: sifreYenile, subeKaydet: subeKaydet, subeSil: subeSil,
  ayarKaydet: ayarKaydet, islemKaydi: islemKaydi };

function yonlendir_(q) {
  var fn = String(q.fn || ''), args = q.args || [];
  G = kademe_(q.g);
  if (ACIK_FN[fn]) return ACIK_FN[fn].apply(null, args);
  if (OGR_FN[fn]) { var o = ogrDogrula_(q.kim); return OGR_FN[fn].apply(null, [o].concat(args)); }
  var ogrt = oturum_(q.t);
  if (OGRT_FN[fn]) return OGRT_FN[fn].apply(null, [ogrt].concat(args));
  if (YON_FN[fn]) { if (ogrt.rol !== 'yonetici') throw new Error('Bu işlem için yönetici yetkisi gerekir.'); return YON_FN[fn].apply(null, [ogrt].concat(args)); }
  throw new Error('Geçersiz işlem.');
}

/* ================= Tablo yardımcıları ================= */
var _ss = null;
function ss_() {
  if (_ss) return _ss;
  var p = PropertiesService.getScriptProperties(), id = p.getProperty('VERI_TABLO');
  if (id) { try { _ss = SpreadsheetApp.openById(id); } catch (e) { _ss = null; } }
  if (!_ss) { _ss = SpreadsheetApp.create('Türkçe Zümre – Veriler'); p.setProperty('VERI_TABLO', _ss.getId()); }
  return _ss;
}
function sayfa_(ad) {
  var ss = ss_(), sh = ss.getSheetByName(ad);
  if (!sh) {
    var bos = ss.getSheets().length === 1 && ss.getSheets()[0].getLastRow() === 0 && !SAYFALAR[ss.getSheets()[0].getName()];
    sh = bos ? ss.getSheets()[0] : ss.insertSheet(ad);
    if (bos) sh.setName(ad);
    sh.appendRow(SAYFALAR[ad]);
    sh.getRange(1, 1, 1, SAYFALAR[ad].length).setFontWeight('bold').setBackground('#dfeee7'); sh.setFrozenRows(1);
  }
  return sh;
}
function satirlar_(ad) { var sh = sayfa_(ad), n = sh.getLastRow(), k = SAYFALAR[ad].length; return n < 2 ? [] : sh.getRange(2, 1, n - 1, k).getValues(); }
function ekle_(ad, satir) { sayfa_(ad).appendRow(satir); }
function ekleCok_(ad, rows) { if (!rows.length) return; var sh = sayfa_(ad); sh.getRange(sh.getLastRow() + 1, 1, rows.length, rows[0].length).setValues(rows); }
function guncelle_(ad, i, satir) { sayfa_(ad).getRange(i + 2, 1, 1, satir.length).setValues([satir]); }
function kilit_(f) { var l = LockService.getScriptLock(); l.waitLock(20000); try { return f(); } finally { l.releaseLock(); } }
function temiz_(s, n) { return String(s == null ? '' : s).replace(/[<>]/g, '').slice(0, n || 200); }
function kucuk_(x) { return String(x || '').toLocaleLowerCase('tr-TR').replace(/\s+/g, ' ').trim(); }
/** Ad karşılaştırması: büyük-küçük harf ve Türkçe harf farkı (ı/i, ş/s, ğ/g, ü/u, ö/o, ç/c) önemsenmez. */
function adNorm_(x) { var m = { 'ı': 'i', 'ş': 's', 'ğ': 'g', 'ü': 'u', 'ö': 'o', 'ç': 'c', 'â': 'a', 'î': 'i', 'û': 'u' }; return kucuk_(x).replace(/[ışğüöçâîû]/g, function (c) { return m[c]; }).replace(/[^a-z ]/g, ''); }
function subeTemiz_(x) { return temiz_(x, 10).toLocaleUpperCase('tr-TR').replace(/[\s\/\-]/g, ''); }
function tarih_(d) { return d instanceof Date ? d.getTime() : d; }
function ayar_(k, v) {
  var r = satirlar_('Ayarlar'), i = r.findIndex(function (x) { return x[0] === k; });
  if (v === undefined) return i >= 0 ? r[i][1] : null;
  if (i >= 0) guncelle_('Ayarlar', i, [k, v]); else ekle_('Ayarlar', [k, v]);
  return v;
}
function islem_(ogrt, ne, ayr) { try { ekle_('IslemKaydi', [new Date(), ogrt ? ogrt.ad : '', ne, temiz_(ayr, 300)]); } catch (e) {} }

/* ================= Şifre ve oturum ================= */
function ozet_(sifre, tuz) {
  var b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, tuz + '|' + sifre, Utilities.Charset.UTF_8);
  return Utilities.base64Encode(b);
}
function sir_() { var p = PropertiesService.getScriptProperties(), s = p.getProperty('SIR'); if (!s) { s = Utilities.getUuid() + Utilities.getUuid(); p.setProperty('SIR', s); } return s; }
function imza_(m) { return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(m, sir_())); }
function anahtarUret_(id) { var bitis = Date.now() + 30 * 864e5, m = id + '.' + bitis; return m + '.' + imza_(m); }
function oturum_(t) {
  var p = String(t || '').split('.');
  if (p.length !== 3 || imza_(p[0] + '.' + p[1]) !== p[2] || Number(p[1]) < Date.now()) throw new Error('OTURUM: Oturum süresi doldu, lütfen yeniden giriş yapın.');
  var r = satirlar_('Ogretmenler'), i = r.findIndex(function (x) { return x[0] === p[0]; });
  if (i < 0 || r[i][6] !== true && r[i][6] !== 'EVET') throw new Error('OTURUM: Hesabınız kapatılmış. Yöneticiye başvurun.');
  return ogretmenNesne_(r[i]);
}
function ogretmenNesne_(r) { return { id: String(r[0]), ad: String(r[1]), rol: String(r[4]), subeler: String(r[5] || '').split(',').map(subeTemiz_).filter(String) }; }
function sifreUret_() { var h = 'ABCDEFGHJKLMNPRSTUVYZ23456789', s = ''; for (var i = 0; i < 8; i++) s += h.charAt(Math.floor(Math.random() * h.length)); return s; }
function gecerliSifre_(s) { s = String(s || ''); if (s.length < 6) throw new Error('Şifre en az 6 karakter olmalı.'); return s; }

/* ================= Kurulum ve öğretmen girişi ================= */
function kurulumDurumu() {
  var yon = satirlar_('Ogretmenler').some(function (r) { return r[4] === 'yonetici'; });
  return { kurulu: yon, surum: SURUM, okul: ayar_('okul') || '' };
}
function ilkKurulum(ad, sifre, okul) {
  return kilit_(function () {
    if (kurulumDurumu().kurulu) throw new Error('Sistem zaten kurulmuş.');
    ad = temiz_(ad, 80).trim(); if (!ad) throw new Error('Adınızı yazın.');
    var tuz = Utilities.getUuid(), id = 'o' + Date.now().toString(36);
    ekle_('Ogretmenler', [id, ad, ozet_(gecerliSifre_(sifre), tuz), tuz, 'yonetici', '', true, new Date()]);
    if (okul) ayar_('okul', temiz_(okul, 120));
    ayar_('gorunurluk', 'hepsi');
    islem_({ ad: ad }, 'ilk kurulum', '');
    return { t: anahtarUret_(id), ogretmen: { id: id, ad: ad, rol: 'yonetici', subeler: [] } };
  });
}
function ogretmenGiris(sifre) {
  Utilities.sleep(300);
  var r = satirlar_('Ogretmenler').filter(function (x) { return x[6] === true || x[6] === 'EVET'; });
  for (var i = 0; i < r.length; i++) if (ozet_(String(sifre || ''), r[i][3]) === r[i][2]) { islem_({ ad: r[i][1] }, 'giriş', ''); return { t: anahtarUret_(String(r[i][0])), ogretmen: ogretmenNesne_(r[i]) }; }
  throw new Error('Şifre yanlış.');
}
function sifreDegistir(o, eski, yeni) {
  return kilit_(function () {
    var r = satirlar_('Ogretmenler'), i = r.findIndex(function (x) { return x[0] === o.id; });
    if (ozet_(String(eski || ''), r[i][3]) !== r[i][2]) throw new Error('Mevcut şifre yanlış.');
    var tuz = Utilities.getUuid(); r[i][2] = ozet_(gecerliSifre_(yeni), tuz); r[i][3] = tuz; guncelle_('Ogretmenler', i, r[i]);
    islem_(o, 'şifre değiştirdi', ''); return true;
  });
}

/* ================= Yetki: hangi şubeleri görebilir/yazabilir ================= */
function tumSubeler_() { return satirlar_('Subeler').map(function (r) { return { sube: String(r[0]), kademe: String(r[1]) }; }); }
function gorunenSubeler_(o) {
  var hepsi = tumSubeler_().map(function (s) { return s.sube; });
  if (o.rol === 'yonetici' || ayar_('gorunurluk') !== 'kendi') return hepsi;
  return hepsi.filter(function (s) { return o.subeler.indexOf(s) >= 0; });
}
function yazabilir_(o, sube) { return o.rol === 'yonetici' || o.subeler.indexOf(subeTemiz_(sube)) >= 0; }
function panel(o) {
  var sub = tumSubeler_(), gor = gorunenSubeler_(o);
  return { ogretmen: o, okul: ayar_('okul') || '', gorunurluk: ayar_('gorunurluk') || 'hepsi',
    subeler: sub.filter(function (s) { return gor.indexOf(s.sube) >= 0; }).map(function (s) { s.benim = o.subeler.indexOf(s.sube) >= 0; return s; }) };
}

/* ================= Yönetici işlemleri ================= */
function ogretmenListe() { return satirlar_('Ogretmenler').map(function (r) { return { id: String(r[0]), ad: String(r[1]), rol: String(r[4]), subeler: String(r[5] || ''), aktif: r[6] === true || r[6] === 'EVET' }; }); }
function ogretmenKaydet(o, v) {
  return kilit_(function () {
    var r = satirlar_('Ogretmenler'), ad = temiz_(v.ad, 80).trim(), sub = String(v.subeler || '').split(/[,;\s]+/).map(subeTemiz_).filter(String).join(',');
    var rol = v.rol === 'yonetici' ? 'yonetici' : 'ogretmen', aktif = v.aktif !== false;
    if (!ad) throw new Error('Öğretmenin adını yazın.');
    if (v.id) {
      var i = r.findIndex(function (x) { return x[0] === v.id; }); if (i < 0) throw new Error('Öğretmen bulunamadı.');
      if (v.id === o.id && (rol !== 'yonetici' || !aktif)) throw new Error('Kendi yönetici yetkinizi kaldıramazsınız.');
      r[i][1] = ad; r[i][4] = rol; r[i][5] = sub; r[i][6] = aktif; guncelle_('Ogretmenler', i, r[i]);
      islem_(o, 'öğretmen güncelledi', ad); return { id: v.id };
    }
    var sifre = sifreUret_(), tuz = Utilities.getUuid(), id = 'o' + Date.now().toString(36) + Math.floor(Math.random() * 1e3);
    ekle_('Ogretmenler', [id, ad, ozet_(sifre, tuz), tuz, rol, sub, true, new Date()]);
    islem_(o, 'öğretmen ekledi', ad);
    return { id: id, sifre: sifre };
  });
}
function sifreYenile(o, id) {
  return kilit_(function () {
    var r = satirlar_('Ogretmenler'), i = r.findIndex(function (x) { return x[0] === id; }); if (i < 0) throw new Error('Öğretmen bulunamadı.');
    var sifre = sifreUret_(), tuz = Utilities.getUuid(); r[i][2] = ozet_(sifre, tuz); r[i][3] = tuz; guncelle_('Ogretmenler', i, r[i]);
    islem_(o, 'şifre yeniledi', r[i][1]); return { sifre: sifre };
  });
}
function subeKaydet(o, liste) {
  return kilit_(function () {
    var r = satirlar_('Subeler'), var_ = r.map(function (x) { return String(x[0]); }), yeni = [];
    String(liste || '').split(/[,;\s]+/).map(subeTemiz_).filter(function (s) { return /^[5-8][A-ZÇĞİÖŞÜ]{1,2}$/.test(s); }).forEach(function (s) {
      if (var_.indexOf(s) < 0 && yeni.indexOf(s) < 0) yeni.push(s);
    });
    ekleCok_('Subeler', yeni.map(function (s) { return [s, s.charAt(0), '']; }));
    islem_(o, 'şube ekledi', yeni.join(','));
    return { eklenen: yeni, subeler: tumSubeler_() };
  });
}
function subeSil(o, sube) {
  return kilit_(function () {
    sube = subeTemiz_(sube);
    if (satirlar_('Ogrenciler').some(function (x) { return x[1] === sube && (x[8] === true || x[8] === 'EVET'); })) throw new Error(sube + ' şubesinde öğrenci var; önce listeyi boşaltın.');
    var r = satirlar_('Subeler'), i = r.findIndex(function (x) { return x[0] === sube; }); if (i >= 0) sayfa_('Subeler').deleteRow(i + 2);
    islem_(o, 'şube sildi', sube); return tumSubeler_();
  });
}
function ayarKaydet(o, k, v) {
  var izin = { gorunurluk: ['hepsi', 'kendi'], okul: null };
  if (!(k in izin)) throw new Error('Geçersiz ayar.');
  if (izin[k] && izin[k].indexOf(v) < 0) throw new Error('Geçersiz değer.');
  ayar_(k, temiz_(v, 120)); islem_(o, 'ayar', k + '=' + v); return true;
}
function islemKaydi() { return satirlar_('IslemKaydi').slice(-300).reverse().map(function (r) { return [tarih_(r[0]), r[1], r[2], r[3]]; }); }

/* ================= Öğrenci listesi (öğretmen kendi şubesine, yönetici her şubeye) ================= */
function ogrenciListesi(o, sube) {
  sube = subeTemiz_(sube); if (gorunenSubeler_(o).indexOf(sube) < 0) throw new Error('Bu şubeyi görme yetkiniz yok.');
  return satirlar_('Ogrenciler').filter(function (x) { return x[1] === sube && (x[8] === true || x[8] === 'EVET'); })
    .map(function (x) { return [String(x[0]), String(x[2]), String(x[3]), String(x[4]), tarih_(x[7])]; });
}
/** e-Okul listesi BÜYÜK HARFLİ gelir: "ELİF NUR" → "Elif Nur" */
function baslik_(s) { return String(s).toLocaleLowerCase('tr-TR').split(' ').map(function (w) { return w ? w.charAt(0).toLocaleUpperCase('tr-TR') + w.slice(1) : w; }).join(' '); }
/** e-Okul'dan kopyalanan liste: her satırda numara ve ad soyad. "1 123 AHMET YILMAZ" (sıra + okul no) da olur. */
function listeCoz_(metin) {
  var out = [], hata = [];
  String(metin || '').split(/\r?\n/).forEach(function (s, k) {
    var t = s.replace(/\t/g, ' ').replace(/\s+/g, ' ').trim(); if (!t) return;
    var p = t.split(' '), sayi = [];
    while (p.length && /^\d+$/.test(p[0])) sayi.push(p.shift());
    if (!sayi.length || p.length < 2) { hata.push(k + 1); return; }
    var no = sayi[sayi.length - 1], soyad = p.pop(), ad = p.join(' ');
    out.push({ no: no, ad: baslik_(temiz_(ad, 60)), soyad: baslik_(temiz_(soyad, 40)) });
  });
  return { liste: out, hata: hata };
}
function ogrenciYukle(o, sube, metin, tamamla) {
  sube = subeTemiz_(sube);
  if (!tumSubeler_().some(function (s) { return s.sube === sube; })) throw new Error(sube + ' şubesi tanımlı değil.');
  if (!yazabilir_(o, sube)) throw new Error('Yalnızca kendi şubenizin listesini yükleyebilirsiniz.');
  var c = listeCoz_(metin); if (!c.liste.length) throw new Error('Listede öğrenci bulunamadı. Her satırda numara ve ad soyad olmalı.');
  return kilit_(function () {
    var r = satirlar_('Ogrenciler'), eklenen = 0, guncellenen = 0, nolar = {};
    c.liste.forEach(function (x) {
      var kim = sube + '-' + x.no; nolar[kim] = 1;
      var i = r.findIndex(function (y) { return y[0] === kim; });
      if (i >= 0) { r[i][3] = x.ad; r[i][4] = x.soyad; r[i][8] = true; guncelle_('Ogrenciler', i, r[i]); guncellenen++; }
      else { ekle_('Ogrenciler', [kim, sube, x.no, x.ad, x.soyad, sube.charAt(0), '', '', true]); eklenen++; }
    });
    var cikan = 0;
    if (tamamla) r.forEach(function (y, i) { if (y[1] === sube && !nolar[y[0]] && (y[8] === true || y[8] === 'EVET')) { y[8] = false; guncelle_('Ogrenciler', i, y); cikan++; } });
    islem_(o, 'öğrenci listesi', sube + ' +' + eklenen + ' ~' + guncellenen + ' -' + cikan);
    return { eklenen: eklenen, guncellenen: guncellenen, cikan: cikan, hataliSatir: c.hata };
  });
}

/* ================= Öğrenci girişi ve kimlik doğrulama ================= */
function ogrBul_(sube, no) { var kim = subeTemiz_(sube) + '-' + String(no || '').replace(/\D/g, ''); var r = satirlar_('Ogrenciler'); var i = r.findIndex(function (x) { return x[0] === kim && (x[8] === true || x[8] === 'EVET'); }); return i < 0 ? null : { i: i, r: r[i] }; }
function adUyar_(row, ad, soyad) { return adNorm_(row[3]) === adNorm_(ad) && adNorm_(row[4]) === adNorm_(soyad); }
function ogrNesne_(row) { return { kimlik: String(row[0]), sinif: String(row[1]), no: String(row[2]), ad: String(row[3]), soyad: String(row[4]) }; }
function ogrDogrula_(kim) {
  if (!kim) throw new Error('Lütfen yeniden giriş yap.');
  var b = ogrBul_(kim.sinif, kim.no);
  if (!b || !adUyar_(b.r, kim.ad, kim.soyad)) throw new Error('Öğrenci kaydı doğrulanamadı. Lütfen “Başka öğrenci”ye basıp yeniden giriş yap.');
  return ogrNesne_(b.r);
}
function girisYap(o) {
  var sube = subeTemiz_(o && o.sinif), no = String(o && o.no || '').replace(/\D/g, '');
  if (!sube || !no || !o.ad || !o.soyad) return { hata: 'Lütfen şubeni, numaranı, adını ve soyadını yaz.' };
  if (sube.charAt(0) !== G) return { hata: 'Şuben ' + sube + ' görünüyor ama ' + G + '. sınıf kademesini seçtin. Doğru kademeyi seç.' };
  var b = ogrBul_(sube, no);
  if (!b) return { hata: sube + ' şubesinin listesinde ' + no + ' numara yok. Numaranı kontrol et ya da öğretmenine söyle.' };
  if (!adUyar_(b.r, o.ad, o.soyad)) return { hata: 'Ad ve soyad listedekiyle uyuşmuyor. Öğretmeninin listesindeki gibi yaz (ör. iki adın varsa ikisini de).' };
  kilit_(function () { var r = b.r; if (!r[6]) r[6] = new Date(); r[7] = new Date(); guncelle_('Ogrenciler', b.i, r); });
  return { ogrenci: ogrNesne_(b.r), ozet: ogrOzet_(String(b.r[0])) };
}
function ogrOzet_(kimlik) {
  var metinler = {}, konular = {};
  satirlar_('Denemeler').forEach(function (r) { if (String(r[1]) !== kimlik) return; var m = metinler[r[5]] || (metinler[r[5]] = { en: 0, son: 0, sayi: 0 }); m.sayi++; m.son = Number(r[7]); m.en = Math.max(m.en, Number(r[7])); });
  satirlar_('KonuSonuclari').forEach(function (r) { if (String(r[1]) !== kimlik) return; var k = konular[r[4]] || (konular[r[4]] = { d: 0, t: 0 }); k.d += Number(r[6]); k.t += Number(r[7]); });
  return { metinler: metinler, konular: konular };
}
/** Açık metinler şube bazında tutulur; giriş yapmamış öğrenciye kademedeki bütün şubelerin birleşimi gider. */
function ayarlariGetir() {
  var r = satirlar_('Subeler').filter(function (x) { return String(x[1]) === G; }), l = null;
  r.forEach(function (x) { if (!x[2]) return; try { var a = JSON.parse(x[2]); l = (l || []).concat(a); } catch (e) {} });
  return { acik: l ? l.filter(function (v, i, a) { return a.indexOf(v) === i; }) : null };
}
function metinleriAyarla(o, s, liste, subeler) {
  var l = JSON.stringify((liste || []).map(function (x) { return String(x).slice(0, 10); }));
  return kilit_(function () {
    var r = satirlar_('Subeler'), hedef = (subeler && subeler.length ? subeler : o.subeler).map(subeTemiz_), n = 0;
    r.forEach(function (x, i) { if (String(x[1]) === G && hedef.indexOf(String(x[0])) >= 0 && yazabilir_(o, x[0])) { x[2] = l; guncelle_('Subeler', i, x); n++; } });
    if (!n) throw new Error('Bu kademede size atanmış şube yok.');
    return liste;
  });
}

/* ================= Öğrenci kayıtları ================= */
function sonucKaydet(ogr, p) {
  var t = function (x, n) { return temiz_(x, n).replace(/\s+/g, ' ').trim(); }, z = new Date(), adSoyad = ogr.ad + ' ' + ogr.soyad;
  return kilit_(function () {
    ekle_('Denemeler', [z, ogr.kimlik, ogr.sinif, ogr.no, adSoyad, t(p.metinId, 10), t(p.metinAd, 120), Number(p.yuzde) || 0, Number(p.kazanilan) || 0, Number(p.toplam) || 0, Number(p.sure) || 0]);
    ekleCok_('KonuSonuclari', (p.konular || []).slice(0, 60).map(function (r) { return [z, ogr.kimlik, ogr.sinif, t(p.metinId, 10), t(r.k, 20), t(r.a, 80), Number(r.d) || 0, Number(r.t) || 0]; }));
    ekleCok_('AcikUclu', (p.acik || []).slice(0, 20).map(function (a) { return [z, ogr.kimlik, adSoyad, ogr.sinif, t(p.metinId, 10), t(a.q, 400), temiz_(a.cevap, 2000), Number(a.p) || 0, Number(a.max) || 0]; }));
    return { ozet: ogrOzet_(ogr.kimlik) };
  });
}
function calismalarim(ogr) {
  var k = ogr.kimlik;
  return {
    den: satirlar_('Denemeler').filter(function (r) { return String(r[1]) === k; }).map(function (r) { return [tarih_(r[0]), String(r[5]), Number(r[7]), Number(r[10])]; }),
    kon: satirlar_('KonuSonuclari').filter(function (r) { return String(r[1]) === k; }).map(function (r) { return [String(r[3]), String(r[4]), Number(r[6]), Number(r[7])]; }),
    acik: satirlar_('AcikUclu').filter(function (r) { return String(r[1]) === k; }).map(function (r) { return [tarih_(r[0]), String(r[4]), String(r[5]), String(r[6]), Number(r[7]), Number(r[8])]; }),
    kayit: satirlar_('Kayitlar').filter(function (r) { return String(r[4]) === k; }).map(function (r) {
      var d = {}; try { d = JSON.parse(r[6]); } catch (e) {}
      if (r[2] !== 'temasonu') delete d.ogretmen; else if (d.ogretmen) d.ogretmen = { gorus: d.ogretmen.gorus || '', var: true };
      return [tarih_(r[0]), String(r[2]), String(r[3]), d];
    })
  };
}

/* ================= Kayıtlar (formlar, tema sonu, Maarif evrakı) ================= */
/** Öğrenciye bağlı kayıtlar (kimlik dolu) ortaktır; öğretmenin kendi evrakı (kimlik boş) öğretmen başına ayrı tutulur. */
function kayitBul_(r, tur, an, kimlik, ogrtId) {
  return r.findIndex(function (x) { return String(x[1]) === G && x[2] === tur && String(x[3]) === an && String(x[4]) === kimlik && (kimlik || String(x[7]) === ogrtId); });
}
function yaz_(tur, an, kimlik, sube, veri, ogrtId) {
  var j = JSON.stringify(veri == null ? {} : veri);
  if (j.length > 48000) throw new Error('Kayıt çok büyük; lütfen daha küçük parçalar hâlinde kaydedin.');
  return kilit_(function () {
    var r = satirlar_('Kayitlar'), z = new Date(), i = kayitBul_(r, tur, an, kimlik, ogrtId || ''), satir = [z, G, tur, an, kimlik, sube, j, ogrtId || ''];
    if (i >= 0) guncelle_('Kayitlar', i, satir); else ekle_('Kayitlar', satir);
    return { ok: true, z: z.getTime() };
  });
}
function eskiVeri_(tur, an, kimlik) { var r = satirlar_('Kayitlar'), i = kayitBul_(r, tur, an, kimlik, ''); if (i < 0) return null; try { return JSON.parse(r[i][6]); } catch (e) { return null; } }
function maarifVerisi(o) {
  var gor = gorunenSubeler_(o);
  return satirlar_('Kayitlar').filter(function (r) {
    if (String(r[1]) !== G) return false;
    if (r[4]) return gor.indexOf(String(r[5])) >= 0;
    return String(r[7]) === o.id || r[2] === 'zumre';
  }).map(function (r) { var d = {}; try { d = JSON.parse(r[6]); } catch (e) {} return [tarih_(r[0]), String(r[2]), String(r[3]), String(r[4]), String(r[5]), d]; });
}
function maarifKaydet(o, s, tur, an, veri) { return yaz_(temiz_(tur, 40), temiz_(an, 160), '', '', veri, o.id); }
function ogrenciFormKaydet(o, s, tur, an, kimlik, sube, veri) {
  if (!yazabilir_(o, sube)) throw new Error('Yalnızca kendi şubenizin öğrencileri için kayıt yapabilirsiniz.');
  return yaz_(temiz_(tur, 40), temiz_(an, 160), temiz_(kimlik, 40), subeTemiz_(sube), veri, o.id);
}
function maarifSil(o, s, tur, an, kimlik) {
  kimlik = temiz_(kimlik, 40);
  return kilit_(function () {
    var r = satirlar_('Kayitlar'), i = kayitBul_(r, tur, an, kimlik, o.id);
    if (i < 0) return false;
    if (kimlik && !yazabilir_(o, r[i][5])) throw new Error('Bu kaydı silme yetkiniz yok.');
    sayfa_('Kayitlar').deleteRow(i + 2); return true;
  });
}
var OGR_FORM = { okuma: 1, izleme: 1, oz: 1, akran: 1, tani: 1, yazma: 1, akicilik: 1, rehberli: 1, dinleme: 1, cumle: 1, ekkok: 1, kelime: 1, gunluk: 1, hedef: 1, tarama: 1 };
function ogrenciForm(ogr, p) {
  var tur = String(p && p.tur || ''); if (!OGR_FORM[tur]) throw new Error('Geçersiz form.');
  var an = temiz_(p.anahtar, 110).trim() || 'form', eski = eskiVeri_(tur, an, ogr.kimlik);
  if (!eski && satirlar_('Kayitlar').filter(function (r) { return String(r[4]) === ogr.kimlik; }).length >= 400) throw new Error('Kayıt sınırına ulaştın. Öğretmenine haber ver.');
  if (tur === 'tani' && eski) throw new Error('Tanılayıcı sınavı daha önce gönderdin.');
  var d = p.veri || {}; delete d.ogretmen; delete d.donut;
  if (JSON.stringify(d).length > 30000) throw new Error('Kayıt çok uzun.');
  if (eski && eski.ogretmen) d.ogretmen = eski.ogretmen;
  if (eski && eski.donut) d.donut = eski.donut;
  d._ad = ogr.ad; d._soyad = ogr.soyad; d._no = ogr.no; d._sinif = ogr.sinif; d.donem = (new Date().getMonth() >= 8 || new Date().getMonth() === 0) ? 1 : 2; d.kaynak = 'ogrenci';
  return yaz_(tur, an, ogr.kimlik, ogr.sinif, d, '');
}
/* ================= Görevler: öğretmen şubeye ya da seçili öğrencilere çalışma verir ================= */
function gorevKaydet(o, s, id, v) {
  v = v || {}; var sube = subeTemiz_(v.sube); if (!sube || !yazabilir_(o, sube)) throw new Error('Yalnızca kendi şubenize görev verebilirsiniz.');
  id = temiz_(id, 40) || ('G' + Date.now().toString(36)); v.ogretmenAd = o.ad; v.sube = sube; v.kimlikler = (v.kimlikler || []).slice(0, 60).map(function (k) { return temiz_(k, 40); });
  if (v.sil) return maarifSil(o, s, 'gorev', id, '');
  return yaz_('gorev', id, '', sube, v, o.id);
}
function gorevlerim(ogr) {
  return satirlar_('Kayitlar').filter(function (r) { return String(r[1]) === G && r[2] === 'gorev' && String(r[5]) === ogr.sinif && !r[4]; }).map(function (r) {
    var d = {}; try { d = JSON.parse(r[6]); } catch (e) {} return [tarih_(r[0]), String(r[3]), d];
  }).filter(function (g) { var k = g[2].kimlikler || []; return !k.length || k.indexOf(ogr.kimlik) >= 0; });
}
function ogrenciFormlari(ogr) { return satirlar_('Kayitlar').filter(function (r) { return String(r[4]) === ogr.kimlik; }).map(function (r) { return [tarih_(r[0]), String(r[2]), String(r[3])]; }); }
function temaSonuKaydet(ogr, p) {
  var no = Math.round(Number(p && p.tema)); if (!(no >= 1 && no <= 12)) throw new Error('Geçersiz tema.');
  var d = { tema: no, temaAd: temiz_(p.temaAd, 120), oz: p.oz || {}, yans: {}, soz: temiz_(p.soz, 600), sistem: p.sistem || {} };
  Object.keys(p.yans || {}).slice(0, 10).forEach(function (k) { d.yans[temiz_(k, 20)] = temiz_(p.yans[k], 1500); });
  if (JSON.stringify(d).length > 30000) throw new Error('Form çok uzun.');
  var eski = eskiVeri_('temasonu', 'T' + no, ogr.kimlik); if (eski && eski.ogretmen) d.ogretmen = eski.ogretmen;
  if (eski && eski.donut) d.donut = eski.donut;
  d._ad = ogr.ad; d._soyad = ogr.soyad; d._no = ogr.no; d._sinif = ogr.sinif; d.kaynak = 'ogrenci'; d.gonderim = Date.now();
  return yaz_('temasonu', 'T' + no, ogr.kimlik, ogr.sinif, d, '');
}

/* ================= Öğretmen verisi (kademe bazında, görünen şubeler) ================= */
function ogretmenVerisi(o) {
  var gor = gorunenSubeler_(o), ok = function (s) { return gor.indexOf(String(s)) >= 0 && String(s).charAt(0) === G; };
  var ac = {}; satirlar_('Subeler').forEach(function (x) { if (String(x[1]) === G && o.subeler.indexOf(String(x[0])) >= 0 && x[2]) { try { JSON.parse(x[2]).forEach(function (m) { ac[m] = 1; }); } catch (e) {} } });
  return {
    ogrenciler: satirlar_('Ogrenciler').filter(function (r) { return ok(r[1]) && (r[8] === true || r[8] === 'EVET'); }).map(function (r) { return [String(r[0]), String(r[1]), r[2], r[3], r[4], tarih_(r[7])]; }),
    denemeler: satirlar_('Denemeler').filter(function (r) { return ok(r[2]); }).map(function (r) { return [tarih_(r[0]), String(r[1]), r[5], r[7], r[10]]; }),
    konular: satirlar_('KonuSonuclari').filter(function (r) { return ok(r[2]); }).map(function (r) { return [String(r[1]), r[3], r[4], r[6], r[7]]; }),
    acik: satirlar_('AcikUclu').filter(function (r) { return ok(r[3]); }).map(function (r) { return [tarih_(r[0]), String(r[1]), r[4], r[5], r[6], r[7], r[8]]; }),
    acikMetinler: Object.keys(ac).length ? Object.keys(ac) : null
  };
}

    return { doPost: doPost };
  })(svc.SpreadsheetApp, svc.PropertiesService, svc.Utilities, svc.LockService, svc.ContentService, svc.Logger);
  function calistir(fn, args, g, kim, t) {
    var out = KOD.doPost({ postData: { contents: JSON.stringify({ fn: fn, args: args || [], g: g || '6', kim: kim, t: t }) } });
    kaydet(); return JSON.parse(out._t);
  }

  /* --- Örnek veriler (yalnızca ilk açılışta) --- */
  var SIFRE = { yonetici: 'deneme1', ogretmen: 'ayse123' };
  var OGRENCI = { '5A': [[101, 'Defne', 'Aydın'], [102, 'Kerem', 'Şahin'], [103, 'Ela', 'Koç']],
    '6A': [[201, 'Elif', 'Yılmaz'], [202, 'Mehmet Ali', 'Kaya'], [203, 'Zeynep', 'Demir'], [204, 'Yusuf', 'Çelik'], [205, 'Ayşe', 'Arslan']],
    '6B': [[211, 'Ömer', 'Doğan'], [212, 'Nisa', 'Kılıç'], [213, 'Emir', 'Aslan']],
    '7A': [[301, 'Selin', 'Öztürk'], [302, 'Burak', 'Yıldız'], [303, 'Irmak', 'Polat']] };
  function tohumla() {
    var k = calistir('ilkKurulum', ['Tanıtım Yöneticisi', SIFRE.yonetici, 'Sultan Çiftliği Ortaokulu (tanıtım)']).sonuc, t = k.t;
    calistir('subeKaydet', ['5A 6A 6B 7A'], '6', null, t);
    calistir('ogretmenKaydet', [{ id: k.ogretmen.id, ad: 'Tanıtım Yöneticisi', subeler: '6A 5A', rol: 'yonetici' }], '6', null, t);
    var a = calistir('ogretmenKaydet', [{ ad: 'Ayşe Öğretmen', subeler: '6B 7A' }], '6', null, t).sonuc;
    var ta = calistir('ogretmenGiris', [a.sifre]).sonuc.t; calistir('sifreDegistir', [a.sifre, SIFRE.ogretmen], '6', null, ta);
    Object.keys(OGRENCI).forEach(function (s) { calistir('ogrenciYukle', [s, OGRENCI[s].map(function (r) { return r.join(' '); }).join('\n')], s.charAt(0), null, t); });
    /* 6A için birkaç alıştırma sonucu: öğretmen ekranları boş görünmesin */
    var KON = ['anafikir', 'cikarim', 'sozvar', 'deyim', 'virgul', 'dede', 'karakter', 'ozet'], gun = 864e5, simdi = Date.now();
    OGRENCI['6A'].forEach(function (o, i) {
      var kim = { sinif: '6A', no: String(o[0]), ad: o[1], soyad: o[2] }, metinler = i < 2 ? ['t1m1', 't1m2', 't1m3', 't1m4', 't2m1'] : i === 4 ? ['t1m1'] : ['t1m1', 't1m2', 't1m3'];
      metinler.forEach(function (m, j) {
        var konular = KON.slice((i + j) % 4, (i + j) % 4 + 4).map(function (k, x) { var t = 4; return { k: k, a: k, d: Math.max(0, t - ((i * 3 + j + x * (i + 1)) % (i === 3 ? 5 : 3))), t: t }; });
        var d = konular.reduce(function (a, k) { return a + k.d; }, 0), tp = konular.reduce(function (a, k) { return a + k.t; }, 0);
        calistir('sonucKaydet', [{ metinId: m, metinAd: m, yuzde: Math.round(d / tp * 100), kazanilan: d, toplam: tp, sure: 300 + 60 * j, konular: konular,
          acik: j === 0 ? [{ q: 'Metnin ana fikri nedir?', cevap: i % 2 ? 'Dilimizi doğru kullanmalıyız.' : 'Kelimelerin anlamlarını öğrenmek bizi zenginleştirir.', p: 2 + (i % 2), max: 3 }] : [] }], '6', kim);
      });
    });
    /* 1 dakika okuma ölçümleri ve bir konuşma sınavı (6A) */
    var liste = calistir('ogrenciListesi', ['6A'], '6', null, t).sonuc, HIZ = [[92, 101, 108], [74, 79, 77], [118, 124, 131], [61, 66, 72], [85, 0, 93]];
    var KR = ['Konuya uygunluk', 'Düşüncelerini düzenli sunma (giriş-gelişme-sonuç)', 'Söz varlığı ve doğru kelime seçimi', 'Telaffuz ve vurgu', 'Ses tonu, hız ve akıcılık', 'Beden dili ve göz teması', 'Süreyi etkili kullanma'];
    var PU = [[4, 4, 3, 4, 4, 3, 4], [3, 2, 3, 3, 2, 2, 3], [5, 5, 4, 5, 4, 4, 5]], KONU = ['Okuduğun bir metni arkadaşlarına tanıt.', 'Yaşadığın bir olayı anlat.', 'Son okuduğun kitabı tanıt; neden okunması gerektiğini anlat.'];
    liste.forEach(function (o, i) {
      (HIZ[i] || []).forEach(function (n, j) { if (n) calistir('ogrenciFormKaydet', ['', 'okuma1dk', 'Otohum' + i + j, o[0], '6A', { kelime: n, sure: 60, kaynak: j ? 'Dilimizin Zenginlikleri' : 'Kitap okuma', oto: true, otoSayi: n + 2 }], '6', null, t); });
      if (PU[i]) { var tp = PU[i].reduce(function (a, b) { return a + b; }, 0); calistir('ogrenciFormKaydet', ['', 'konusma', 'Ktohum', o[0], '6A', { sinav: '1. Dönem Konuşma Sınavı', tur: 'Hazırlıklı', konu: KONU[i], puan: PU[i], kriter: KR, toplam: tp, not100: Math.round(tp / 35 * 100), metin: '', not: i === 1 ? 'Giriş cümlesini planlayarak başlamayı dene.' : '' }], '6', null, t); }
    });
    calistir('maarifKaydet', ['', 'konusmaayar', '6A', { sube: '6A', id: 'Ktohum', ad: '1. Dönem Konuşma Sınavı', tur: 'Hazırlıklı', hazirlik: 60, sure: 2, havuz: KONU }], '6', null, t);
    /* v12: görevler ve öğrenci atölye kayıtları (6A) */
    var G6 = function (i) { var o = OGRENCI['6A'][i]; return { sinif: '6A', no: String(o[0]), ad: o[1], soyad: o[2] }; };
    var gs = function (n) { return new Date(simdi + n * gun).toISOString().slice(0, 10); };
    var hafta = (function () { var d = new Date(), u = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())), g = u.getUTCDay() || 7; u.setUTCDate(u.getUTCDate() + 4 - g); var y = new Date(Date.UTC(u.getUTCFullYear(), 0, 1)); return u.getUTCFullYear() + '-H' + String(Math.ceil(((u - y) / 864e5 + 1) / 7)).padStart(2, '0'); })();
    var GOR = [['Gtohum1', { tur: 'yazma', yazTur: 'hikaye', konu: 'Kayıp bir eşyanın peşinde', baslik: 'Hikâye yazalım: Kayıp bir eşyanın peşinde', son: gs(5), aciklama: 'Planla, taslağını yaz, kendini kontrol et ve gönder.' }],
      ['Gtohum2', { tur: 'akicilik', hedef: 'p_defter', baslik: 'Akıcı okuma: Kayıp Defter', son: gs(3), aciklama: 'Metni üç kez oku; her okumada biraz daha akıcı olmaya çalış.' }],
      ['Gtohum3', { tur: 'cumle', baslik: 'Cümle birleştirme (destek çalışması)', son: gs(4), kimlikler: [liste[3][0], liste[1][0]], aciklama: 'Bağlaçlar ve virgül kullanımı için' }],
      ['Gtohum4', { tur: 'kitap', hedef: 120, kitaplar: ['Küçük Prens – Antoine de Saint-Exupéry', 'Kaşağı – Ömer Seyfettin', 'Define Adası – Robert Louis Stevenson'], baslik: 'Bu hafta 120 dakika kitap okuma', son: gs(6) }],
      ['Gtohum5', { tur: 'rehberli', hedef: 'p_ari', baslik: 'Rehberli okuma: Arıların Dansı', son: gs(7) }]];
    GOR.forEach(function (g) { g[1].sube = '6A'; g[1].kimlikler = g[1].kimlikler || []; calistir('gorevKaydet', ['', g[0], g[1]], '6', null, t); });
    var YAZI = ['Kayıp Kalem\n\nSabah okula geldiğimde en sevdiğim mavi kalemimin kaybolduğunu fark ettim. Çantamı üç kez boşalttım ama bulamadım. Teneffüste sınıfı dolaştım, sıraların altına baktım.\n\nSonunda kütüphanedeki masada kalemimi gördüm. Yanında bir not vardı: “Bunu buldum, sahibi alsın.” Notu yazan arkadaşıma teşekkür ettim. O günden sonra eşyalarıma daha dikkatli bakıyorum.',
      'kayıp top\n\nbizim mahallede bir topumuz vardı bir gün top kayboldu herkes çok üzüldü biz her yere baktık parka baktık bahçeye baktık sonra bakkal amca topu getirdi meğer topu onun dükkanının önünde bulmuş bizde çok sevindik ve maç yaptık',
      'Dedemin Saati\n\nDedemin bana bıraktığı eski cep saati bir gün odamdan kayboldu. Bütün evi aradım; dolapları, kitaplığı, yatağın altını… Sanki saat yer yarılıp içine girmişti.\n\nAkşam annem çamaşırları katlarken bir tıkırtı duydu. Saat, montumun iç cebinde, astarın arasına kaymıştı! Saati avucuma aldığımda tik takları dedemin sesi gibi geldi. Artık onu her gece aynı kutuya koyuyorum.'];
    [0, 1, 2].forEach(function (i) { calistir('ogrenciForm', [{ tur: 'yazma', anahtar: 'Gtohum1', veri: { tur: 'hikaye', konu: 'Kayıp bir eşyanın peşinde', plan: { kisi: ['Ben ve sınıf arkadaşım', 'ben ve arkadaşlarım', 'Ben ve annem'][i], yer: ['Okulda, sabah', 'mahallede', 'Evde, akşam'][i], sorun: 'Değerli bir eşyam kayboldu.', cozum: 'Sonunda bulundu.' }, taslak: YAZI[i], kontrol: [true, true, true, i !== 1, i !== 1, true], durum: 'gonderildi', gonderim: simdi - (i + 1) * gun } }], '6', G6(i)); });
    var y3 = calistir('maarifVerisi', [], '6', null, t).sonuc.filter(function (r) { return r[1] === 'yazma' && r[3] === liste[2][0]; })[0];
    if (y3) { var v3 = y3[5]; v3.donut = { puan: [4, 4, 4, 3], guclu: 'Saatin bulunduğu anı “tik takları dedemin sesi gibi geldi” benzetmesiyle çok etkileyici anlatmışsın.', gelistir: 'Üç noktayı (…) bir kez kullanman yeterli; son hâlinde noktalama işaretlerini yeniden gözden geçir.', yorum: 'Duygularını okura hissettiren güzel bir hikâye olmuş!', z: simdi }; calistir('ogrenciFormKaydet', ['', 'yazma', 'Gtohum1', liste[2][0], '6A', v3], '6', null, t); }
    calistir('ogrenciForm', [{ tur: 'akicilik', anahtar: 'Gtohum2', veri: { pid: 'p_defter', ad: 'Kayıp Defter', denemeler: [{ wcpm: 84, dogruluk: 93, sure: 118 }, { wcpm: 97, dogruluk: 95, sure: 104 }, { wcpm: 106, dogruluk: 97, sure: 96 }], zor: ['özenli', 'utangaç'] } }], '6', G6(0));
    calistir('ogrenciForm', [{ tur: 'akicilik', anahtar: 'Gtohum2', veri: { pid: 'p_defter', ad: 'Kayıp Defter', denemeler: [{ wcpm: 58, dogruluk: 86, sure: 160 }, { wcpm: 66, dogruluk: 90, sure: 141 }], zor: ['armağan', 'köşenin', 'özenli'] } }], '6', G6(3));
    calistir('ogrenciForm', [{ tur: 'rehberli', anahtar: 'Gtohum5', veri: { pid: 'p_ari', ad: 'Arıların Dansı', ilk: 3, bolum: 3, sonDogru: 2, sonToplam: 3, puan: 83, tahmin: 'Arılar birbirine bir şey anlatıyor olabilir.', strateji: {}, acik: 'Trafik polisi kol hareketleriyle yön gösterir.' } }], '6', G6(0));
    calistir('ogrenciForm', [{ tur: 'rehberli', anahtar: 'p_kaplumbaga', veri: { pid: 'p_kaplumbaga', ad: 'Kumsaldaki Gece Yolcuları', ilk: 1, bolum: 3, sonDogru: 1, sonToplam: 3, puan: 33, tahmin: 'yarasalar', strateji: {}, acik: 'ışık tutmam' } }], '6', G6(3));
    calistir('ogrenciForm', [{ tur: 'dinleme', anahtar: 'p_ebru', veri: { pid: 'p_ebru', ad: 'Suyun Üzerindeki Resim: Ebru', dogru: 5, toplam: 6, puan: 83, kez: 2, acik: 'Ebru suyun üzerinde yapılan ve her seferinde farklı olan bir sanattır.' } }], '6', G6(1));
    calistir('ogrenciForm', [{ tur: 'kelime', anahtar: 'kutu', veri: { k: { seyyah: [4, gs(5)], torun: [3, gs(2)], avlu: [2, gs(1)], 'sözlük': [5, gs(20)], tutku: [1, gs(0)] }, gunler: [gs(-4), gs(-3), gs(-1)], ekle: [] } }], '6', G6(0));
    calistir('ogrenciForm', [{ tur: 'kelime', anahtar: 'kutu', veri: { k: { seyyah: [2, gs(1)], torun: [1, gs(0)] }, gunler: [gs(-2)], ekle: [] } }], '6', G6(2));
    [[0, [[-5, 20, 25], [-3, 15, 20], [-1, 22, 30]]], [1, [[-2, 10, 15]]], [2, [[-6, 30, 40], [-4, 25, 30], [-2, 18, 25], [-1, 20, 25]]]].forEach(function (x) {
      calistir('ogrenciForm', [{ tur: 'gunluk', anahtar: 'gunluk', veri: { kitaplar: [{ ad: 'Küçük Prens – Antoine de Saint-Exupéry', bitti: x[0] === 2 }], kayitlar: x[1].map(function (q) { return { g: gs(q[0]), kitap: 0, sayfa: q[1], dk: q[2] }; }) } }], '6', G6(x[0])); });
    calistir('ogrenciForm', [{ tur: 'hedef', anahtar: hafta, veri: { id: 'okuma_dk', deger: 120, metin: '' } }], '6', G6(0));
    calistir('ogrenciForm', [{ tur: 'hedef', anahtar: hafta, veri: { id: 'kelime_gun', deger: 4, metin: '' } }], '6', G6(2));
    /* kayıt tarihlerini geriye yay: gelişim çizgileri anlamlı görünsün */
    Object.keys(DB.tablolar).forEach(function (id) { DB.tablolar[id].sheets.forEach(function (sh) {
      if (sh.ad === 'Kayitlar') sh.rows.forEach(function (r) { var m = /^Otohum\d(\d)$/.exec(r[3]); if (m) r[0] = new Date(simdi - (2 - +m[1]) * 21 * gun); });
      if (sh.ad === 'Denemeler' || sh.ad === 'KonuSonuclari' || sh.ad === 'AcikUclu') sh.rows.forEach(function (r, x) { if (x && r[0] instanceof Date) r[0] = new Date(simdi - (x % 9) * gun); });
    }); });
    DB.tohum = true; kaydet();
  }
  if (!DB.tohum) { try { tohumla(); } catch (e) { console.error(e); } }
  window.__DEMO = function (fn, args) {
    return new Promise(function (ok, no) {
      setTimeout(function () {
        var t = null; try { t = localStorage.getItem('zumre_t'); } catch (e) {}
        var r = calistir(fn, args, window.__SNF || '6', window.__KIM ? window.__KIM() : null, t);
        if (r.hata) {
          if (/^OTURUM:/.test(r.hata) && window.__ROL === 'ogretmen') { try { localStorage.removeItem('zumre_t'); } catch (e) {} setTimeout(function () { location.reload(); }, 1500); }
          no(new Error(String(r.hata).replace(/^OTURUM:\s*/, '')));
        } else ok(r.sonuc);
      }, 120);
    });
  };
  window.__DEMO_BILGI = { sifre: SIFRE, ogrenci: OGRENCI };
  window.zDemoSifirla = function () { try { Object.keys(localStorage).forEach(function (k) { if (/^(zumre|tru|tro|tr6)/.test(k)) localStorage.removeItem(k); }); } catch (e) {} location.href = 'index.html'; };
})();
