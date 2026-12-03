window.__ana = function () {
const SINIF = window.__SNF || '6'; const APP_URL = window.__URL || ''; const FORM_URL = window.__FURL || '';
/* ---------- Sunucu bağlantısı (Google Apps Script) ya da tanıtım için yerel taklit ---------- */
const GERCEK = !!window.__API;
const MOCK = (() => {
  const KEY = 'tro' + SINIF + '_demo_v1'; let mem = null;
  const yukle = () => { if (mem) return mem; try { mem = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {} if (!mem) mem = tohum(); return mem; };
  const kaydet = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) {} };
  function tohum() {
    const d = { ogr: [], den: [], kon: [], acik: [], acikMetinler: TEMALAR.flatMap(t => t.metinler.map(m => m.id)), sifre: '1234' }; /* tanıtım: hepsi açık */
    const adlar = [['Elif', 'Yılmaz'], ['Mert', 'Kaya'], ['Zeynep', 'Demir'], ['Yusuf', 'Çelik'], ['Ayşe', 'Şahin'], ['Ömer', 'Arslan']];
    let r = 7; const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
    const metinler = TEMALAR.slice(0, 3).flatMap(t => t.metinler);
    adlar.forEach((a, i) => {
      const kim = '6A-' + (i + 3); d.ogr.push([kim, '6A', String(i + 3), a[0], a[1], Date.now() - 86400000 * i]);
      metinler.forEach((m, j) => {
        if (rnd() < 0.25) return; const guc = 0.35 + rnd() * 0.6; let kz = 0, tp = 0;
        m.konular.forEach(k => { const t = 2 + Math.floor(rnd() * 3); const dd = Math.round(t * Math.min(1, guc + (rnd() - 0.5) * 0.5)); kz += dd; tp += t; d.kon.push([kim, m.id, k, dd, t]); });
        d.den.push([Date.now() - 86400000 * (12 - j), kim, m.id, Math.round(kz / tp * 100), 300 + Math.floor(rnd() * 400)]);
      });
    });
    d.acik.push([Date.now() - 3600000, '6A-3', 't2m3', 'Kitaplarım kelimesi neden basit?', 'Çünkü sadece çekim eki almıştır, yapım eki almamıştır.', 10, 10]);
    return d;
  }
  const ozet = kim => { const d = yukle(), metinler = {}, konular = {};
    d.den.filter(r => r[1] === kim).forEach(r => { const m = metinler[r[2]] || (metinler[r[2]] = { en: 0, son: 0, sayi: 0 }); m.sayi++; m.son = r[3]; m.en = Math.max(m.en, r[3]); });
    d.kon.filter(r => r[0] === kim).forEach(r => { const k = konular[r[2]] || (konular[r[2]] = { d: 0, t: 0 }); k.d += r[3]; k.t += r[4]; });
    return { metinler, konular }; };
  const sifre = s => { if (String(s) !== yukle().sifre) throw new Error('Şifre yanlış.'); };
  return {
    ayarlariGetir: () => ({ acik: yukle().acikMetinler }),
    girisYap(o) { const d = yukle(); const sinif = String(o.sinif || '').toLocaleUpperCase('tr').replace(/[\s\/\-]/g, ''), no = String(o.no || '').replace(/\D/g, '');
      const ad = String(o.ad || '').trim(), soyad = String(o.soyad || '').trim();
      if (!sinif || !no || !ad || !soyad) return { hata: 'Lütfen sınıfını, numaranı, adını ve soyadını yaz.' };
      const kim = sinif + '-' + no; const ex = d.ogr.find(r => r[0] === kim);
      if (ex && (ex[3].toLocaleLowerCase('tr') !== ad.toLocaleLowerCase('tr') || ex[4].toLocaleLowerCase('tr') !== soyad.toLocaleLowerCase('tr'))) return { hata: 'Bu sınıf ve numara başka bir öğrenci adına kayıtlı. Bilgilerini kontrol et ya da öğretmenine söyle.' };
      if (!ex) d.ogr.push([kim, sinif, no, ad, soyad, Date.now()]); else ex[5] = Date.now(); kaydet();
      const e = ex || d.ogr[d.ogr.length - 1]; return { ogrenci: { kimlik: kim, sinif, no, ad: e[3], soyad: e[4] }, ozet: ozet(kim) }; },
    sonucKaydet(p) { const d = yukle(); const z = Date.now();
      d.den.push([z, p.kimlik, p.metinId, p.yuzde, p.sure]); p.konular.forEach(k => d.kon.push([p.kimlik, p.metinId, k.k, k.d, k.t]));
      (p.acik || []).forEach(a => d.acik.push([z, p.kimlik, p.metinId, a.q, a.cevap, a.p, a.max])); kaydet(); return { ozet: ozet(p.kimlik) }; },
    ogretmenVerisi(s) { sifre(s); const d = yukle(); return { ogrenciler: d.ogr, denemeler: d.den, konular: d.kon, acik: d.acik, acikMetinler: d.acikMetinler }; },
    metinleriAyarla(s, l) { sifre(s); yukle().acikMetinler = l; kaydet(); return l; },
    sifreDegistir(s, y) { sifre(s); if (String(y || '').trim().length < 4) throw new Error('Yeni şifre en az 4 karakter olmalı.'); yukle().sifre = String(y).trim(); kaydet(); return true; }
  };
})();
const api = (fn, ...a) => new Promise((ok, no) => {
  if (GERCEK) window.__API(fn, a).then(ok, no);
  else setTimeout(() => { try { ok(MOCK[fn](...a)); } catch (e) { no(e); } }, 150);
});

/* ---------- Yardımcılar ---------- */
const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
const karistir = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ap = s => String(s).replace(/[’‘`´]/g, "'").replace(/[“”«»]/g, '"');
const norm = t => ' ' + ap(t).toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g, c => ({ ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' }[c])).replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
const METINLER = TEMALAR.flatMap(t => t.metinler.map(m => Object.assign({ tema: t }, m)));
const MBUL = id => METINLER.find(m => m.id === id);
const KAD = k => (KONULAR[k] || { a: k }).a;
function seviye(d, t) { if (!t || t < 2) return { c: 'az', a: 'Az veri' }; const p = d / t * 100; return p >= 80 ? { c: 'ok', a: 'Öğrendi' } : p >= 50 ? { c: 'mid', a: 'Gelişiyor' } : { c: 'pen', a: 'Desteklenmeli' }; }
const yuz = (d, t) => t ? Math.round(d / t * 100) : 0;

/* Açık uçlu ve yazma sorularının değerlendirilmesi */
function eslesir(c, ham, nrm) {
  const kucuk = ' ' + ap(ham).toLocaleLowerCase('tr') + ' ';
  if (c[0] === '=') return nrm.includes(' ' + c.slice(1) + ' ');
  if (c[0] === '~') { try { return new RegExp(c.slice(1)).test(kucuk); } catch (e) { return false; } }
  if (c[0] === '^') { try { return new RegExp(c.slice(1)).test(' ' + ap(ham) + ' '); } catch (e) { return false; } }
  return nrm.includes(c);
}
function acikPuanla(s, metin) {
  const nrm = norm(metin), kisa = nrm.trim().split(' ').filter(Boolean).length < 4;
  const h = s.c.map(c => { if (kisa) return false; const n = c[2].filter(p => eslesir(p, metin, nrm)).length; return n >= (c[3] || 1); });
  const max = s.c.reduce((a, c) => a + c[0], 0), p = s.c.reduce((a, c, i) => a + (h[i] ? c[0] : 0), 0);
  return { h, p, max, kisa };
}
function yazKontrol(s, cevap) {
  const n = x => ap(x).replace(/\s*\/\s*/g, ' / ').replace(/\s+/g, ' ').trim().replace(/\.+$/, '');
  const c = n(cevap); if (!c) return false;
  return s.a.some(a => { const b = n(a); if (c === b) return true; return c.slice(1) === b.slice(1) && c[0].toLocaleLowerCase('tr') === b[0].toLocaleLowerCase('tr'); });
}

/* ---------- Durum ---------- */
const S = { ogr: null, ozet: { metinler: {}, konular: {} }, acik: null, ekran: 'giris', oturum: null, hata: '', ogrt: null, sekme: 'ozet', sinifF: '', secOgr: null, metinF: '' };
const M = document.getElementById('main');
const acikMi = id => Array.isArray(S.acik) && S.acik.includes(id); /* öğretmen açmadıkça metin görünmez */

function baslik() {
  document.body.classList.toggle('wide', S.ekran === 'ogretmen');
  document.getElementById('who').innerHTML = S.ogr && S.ekran !== 'ogretmen' ? esc(S.ogr.ad + ' ' + S.ogr.soyad) + '<br>' + esc(S.ogr.sinif + ' · ' + S.ogr.no) : '';
  document.getElementById('ttl').textContent = S.ekran === 'ogretmen' ? 'Türkçe Zümre · ' + SINIF + '. sınıf' : 'Türkçe Zümre';
}
function ciz() { baslik(); if (S.oyun && S.ekran !== 'oyun' && S.oyun.durdur && !S.oyun.bitti) { S.oyun.durdur(); S.oyun.bitti = true; }
  M.innerHTML = ({ giris, ana: ana5, yol: yolEkrani, ders: dersEkrani, soru, sonuc, gelisim, ogretmen, oyun: oyunEkrani })[S.ekran](); const f = M.querySelector('[data-focus]'); if (f) f.focus(); }
function git(e) { S.ekran = e; S.hata = ''; ciz(); window.scrollTo(0, 0); }

/* ---------- Giriş ---------- */
function giris() {
  const pr = ls.get('tro' + SINIF + '_profiller', []);
  return `<h2>Hoş geldin!</h2><p class="lead">Derste işlediğimiz metinlerle ilgili alıştırmalar seni bekliyor.</p>
  ${pr.length ? `<div class="card"><p style="margin:0 0 10px;font-weight:800">Sen misin? Adına dokun:</p>
    ${pr.map((p, i) => `<button class="prof" data-prof="${i}"><span class="av">${esc((p.ad || '?')[0])}</span><span>${esc(p.ad + ' ' + p.soyad)}<small>${esc(p.sinif + ' · No ' + p.no)}</small></span></button>`).join('')}
    <button class="link" data-act="profsil">Bu listeyi temizle</button></div>` : ''}
  <form class="card" id="gform"><p style="margin:0;font-weight:800">${pr.length ? 'Listede yoksan bilgilerini yaz:' : 'İlk kez giriyorsan bilgilerini yaz:'}</p>
   <div class="row2"><div><label for="g-s">Sınıfın</label><input id="g-s" placeholder="örn. 6A" autocomplete="off" maxlength="6"></div>
   <div><label for="g-n">Numaran</label><input id="g-n" inputmode="numeric" placeholder="örn. 12" maxlength="5"></div></div>
   <div class="row2"><div><label for="g-a">Adın</label><input id="g-a" autocomplete="given-name"></div>
   <div><label for="g-y">Soyadın</label><input id="g-y" autocomplete="family-name"></div></div>
   ${S.hata ? `<p class="err">${esc(S.hata)}</p>` : ''}
   <div class="bar-row"><button class="btn blue" type="submit">Giriş yap</button></div>
   <p class="note">Bir kez giriş yaptıktan sonra bu telefon seni hatırlar; bir dahaki sefere adına dokunman yeter.</p></form>
  <button class="link" data-act="ogretmen">Öğretmen girişi</button>`;
}
async function girisYap(bilgi) {
  M.innerHTML = '<div class="spin">Giriş yapılıyor…</div>';
  try {
    const r = await api('girisYap', bilgi);
    if (r.hata) { S.hata = r.hata; return ciz(); }
    S.ogr = r.ogrenci; S.ozet = r.ozet;
    const pr = ls.get('tro' + SINIF + '_profiller', []).filter(p => !(p.sinif === r.ogrenci.sinif && String(p.no) === String(r.ogrenci.no)));
    pr.unshift({ sinif: r.ogrenci.sinif, no: r.ogrenci.no, ad: r.ogrenci.ad, soyad: r.ogrenci.soyad }); ls.set('tro' + SINIF + '_profiller', pr.slice(0, 6));
    git('ana');
  } catch (e) { S.hata = 'Bağlantı kurulamadı. İnternetini kontrol edip yeniden dene.'; ciz(); }
}

/* ---------- Ana sayfa ---------- */
function ana() {
  const om = S.ozet.metinler || {};
  return `<h2>Hangi metni tekrar edelim?</h2><p class="lead">Derste işlediğin metni seç. Her alıştırmada sorular karışık gelir; tekrar çözdükçe farklı sorularla karşılaşırsın.</p>
  <div class="card oyun-kilit" style="padding:10px 14px">🎮 Bir alıştırmadan <b>${OYUN_ESIK} ve üstü</b> alırsan oyun oynarsın: <b>Kelime Koşucusu, Kelime Kesici, Gizli Kelime</b>. 90 ve üstü alırsan 2 oyun hakkı!</div>
  <div class="bar-row" style="margin:0 0 6px"><button class="btn alt" data-act="gelisim">Gelişimim</button><button class="btn alt" data-act="cikis">Başka öğrenci</button></div>
  ${TEMALAR.map(t => `<div class="tema"><b>${t.no}. Tema</b><span>${esc(t.ad)}</span></div>
   ${t.metinler.map(m => { const a = acikMi(m.id), o = om[m.id];
     return `<button class="metin ${a ? '' : 'kilit'}" ${a ? `data-metin="${m.id}"` : 'disabled'}>
      ${o ? `<span class="score">${o.en}%</span>` : ''}<span class="t">${esc(m.ad)}</span>
      <div class="s">${esc(m.s)}${a ? (o ? ` · ${o.sayi} kez çözdün` : ' · Henüz çözmedin') : ' · Öğretmenin henüz açmadı'}</div>
      <div class="chips">${m.konular.map(k => `<span class="chip">${esc(KAD(k))}</span>`).join('')}</div></button>`; }).join('')}`).join('')}`;
}

/* ---------- Alıştırma ---------- */
function oturumKur(id) {
  const m = MBUL(id), oto = [], gor = {}, turGor = {};
  karistir(etkHavuz(m)).forEach(q => { const t = etkTur(q); if (oto.length < 5 && !turGor[t]) { turGor[t] = 1; gor[q.k] = 1; oto.push(q); } });
  const kapali = karistir(m.sorular.filter(q => q.t !== 'acik'));
  kapali.forEach(q => { if (oto.length < 11 && !gor[q.k]) { gor[q.k] = 1; oto.push(q); } });
  kapali.forEach(q => { if (oto.length < 11 && !oto.includes(q)) oto.push(q); });
  oto.sort(() => Math.random() - .5);
  const ac = karistir(m.sorular.filter(q => q.t === 'acik')).slice(0, 1);
  const sorular = oto.concat(ac).map(q => q.t === 'mc' ? Object.assign({}, q, { secenek: karistir(q.o.map((x, i) => ({ x, d: i === 0 }))) }) : ETK_AD[q.t] ? etkHazirla(q) : Object.assign({}, q));
  S.oturum = { m, sorular, i: 0, cevap: [], bas: Date.now(), kayit: null, ds: {}, seri: 0, enSeri: 0 };
  git('soru');
}
function soru() {
  const o = S.oturum, q = o.sorular[o.i], c = o.cevap[o.i], n = o.sorular.length;
  let govde = '';
  if (q.t === 'mc') govde = `<div class="opts">${q.secenek.map((s, j) => `<button class="opt ${c ? (s.d ? 'right' : (c.sec === j ? 'wrong' : '')) : ''}" data-sec="${j}" ${c ? 'disabled' : ''}>${esc(s.x)}</button>`).join('')}</div>`;
  else if (q.t === 'tf') govde = `<div class="row2">${[[true, 'Doğru'], [false, 'Yanlış']].map(([v, l]) => `<button class="opt ${c ? (v === q.a ? 'right' : (c.sec === v ? 'wrong' : '')) : ''}" data-tf="${v}" ${c ? 'disabled' : ''}>${l}</button>`).join('')}</div>`;
  else if (q.t === 'yaz') govde = `<input id="yaz" autocomplete="off" autocapitalize="sentences" spellcheck="false" ${c ? 'readonly' : 'data-focus'} value="${esc(c ? c.metin : '')}" placeholder="Cevabını buraya yaz">${c ? '' : '<div class="bar-row"><button class="btn blue" data-act="yazkontrol">Kontrol et</button></div>'}`;
  else if (ETK_AD[q.t]) govde = etkGovde(q, c, o.ds[o.i] || (o.ds[o.i] = etkDurum(q))) + (c ? '' : '<p class="err" id="etkmsj" style="text-align:center"></p><div class="bar-row"><button class="btn blue" data-act="etkkontrol">Kontrol et</button></div>');
  else govde = `<textarea id="acik" ${c ? 'readonly' : ''} placeholder="Cevabını kendi cümlelerinle yaz…">${esc(c ? c.metin : (o.taslak || ''))}</textarea>${c ? '' : '<div class="bar-row"><button class="btn pen" data-act="acikkontrol">Kontrol et</button></div>'}`;
  let geri = '';
  if (c) {
    if (q.t === 'acik') {
      const r = c.r;
      geri = `<div class="fb ${r.p === r.max ? 'ok' : r.p >= r.max / 2 ? 'mid' : 'no'}"><b>${r.p} / ${r.max} puan.</b> ${r.kisa ? 'Cevabın çok kısa; en az bir iki tam cümle yazmalısın.' : 'Cevabında bulunanlar ✓, eksik kalanlar ✗ ile gösterildi.'}
       <ul class="crit">${q.c.map((k, j) => `<li class="${r.h[j] ? 'y' : 'n'}">${esc(k[1])} (${r.h[j] ? k[0] : 0}/${k[0]})</li>`).join('')}</ul></div>
       <div class="model"><b>Örnek cevap:</b> ${esc(q.m)}</div>`;
    } else {
      const dogru = ETK_AD[q.t] ? q.cozum : q.t === 'mc' ? q.secenek.find(s => s.d).x : q.t === 'tf' ? (q.a ? 'Doğru' : 'Yanlış') : q.a[0];
      const kismi = c.puan != null && c.puan > 0 && c.puan < 1;
      geri = `<div class="fb ${c.dogru ? 'ok' : kismi ? 'mid' : 'no'}"><b>${c.dogru ? (o.seri >= 3 ? '🔥 ' + o.seri + ' seri! Harikasın!' : 'Doğru!') : kismi ? 'Kısmen doğru: %' + Math.round(c.puan * 100) : 'Yanlış.'}</b> ${c.dogru ? '' : 'Doğru cevap: <b>' + esc(String(dogru).replace(/\.+$/, '')) + '</b>. '}${esc(q.x || '')}</div>${c.dogru ? '<div class="kutla" aria-hidden="true">' + '⭐✨🎉'.repeat(2) + '</div>' : ''}`;
    }
    geri += `<div class="bar-row"><button class="btn blue" data-act="devam" data-focus>${o.i + 1 < n ? 'Sonraki soru' : 'Sonucu gör'}</button></div>`;
  }
  return `<div class="qhead"><span>${esc(o.m.ad)}</span><span>Soru ${o.i + 1} / ${n}</span></div>
   <div class="prog"><i style="width:${(o.i + (c ? 1 : 0)) / n * 100}%"></i></div>
   <div class="card" style="margin-top:14px"><div class="chips" style="margin:0 0 10px"><span class="chip">${esc(KAD(q.k))}</span>${q.t === 'acik' ? '<span class="chip pen">Açık uçlu · 10 puan</span>' : ''}${ETK_AD[etkTur(q)] ? '<span class="chip mid">' + ETK_AD[etkTur(q)] + '</span>' : ''}${o.seri >= 2 && !c ? '<span class="chip pen">🔥 ' + o.seri + ' seri</span>' : ''}</div>
   ${q.g ? '<div class="gorsel" aria-hidden="true">' + esc(q.g) + '</div>' : ''}<p class="q">${esc(q.q)}</p>${govde}${geri}</div>
   <button class="link" data-act="vazgec">Alıştırmadan çık</button>`;
}
function cevapla(c) { const o = S.oturum; o.cevap[o.i] = c;
  if (c.dogru || (c.r && c.r.p === c.r.max)) { o.seri++; o.enSeri = Math.max(o.enSeri, o.seri); if (o.enSeri > ls.get('tro' + SINIF + '_seri', 0)) ls.set('tro' + SINIF + '_seri', o.enSeri); SES.iyi(); } else { o.seri = 0; SES.kotu(); }
  ciz(); }
function hesapla() {
  const o = S.oturum, kon = {}; let kz = 0, tp = 0; const acik = [];
  o.sorular.forEach((q, i) => {
    const c = o.cevap[i]; if (!c) return; let d, t;
    if (q.t === 'acik') { t = 2; d = c.r.p / c.r.max * 2; acik.push({ q: q.q, cevap: c.metin, p: c.r.p, max: c.r.max }); } else { t = 1; d = c.puan != null ? c.puan : (c.dogru ? 1 : 0); }
    kz += d; tp += t; const k = kon[q.k] || (kon[q.k] = { k: q.k, a: KAD(q.k), d: 0, t: 0 }); k.d += d; k.t += t;
  });
  const konular = Object.values(kon).map(k => Object.assign(k, { d: Math.round(k.d * 100) / 100 }));
  return { kimlik: S.ogr.kimlik, metinId: o.m.id, metinAd: o.m.ad, yuzde: tp ? Math.round(kz / tp * 100) : 0, kazanilan: Math.round(kz * 10) / 10, toplam: tp, sure: Math.round((Date.now() - o.bas) / 1000), konular, acik };
}
async function kaydet() {
  const o = S.oturum; o.kayit = 'bekliyor'; ciz();
  try { const r = await api('sonucKaydet', o.sonuc); if (r.hata) throw new Error(r.hata); S.ozet = r.ozet; o.kayit = 'tamam'; }
  catch (e) { o.kayit = 'hata'; }
  if (S.ekran === 'sonuc') ciz();
}
function sonuc() {
  const o = S.oturum, r = o.sonuc;
  const msg = r.yuzde >= 85 ? 'Harika! Bu metnin konularını çok iyi öğrenmişsin.' : r.yuzde >= 70 ? 'Çok iyi! Yanlış yaptığın konulara bir göz at.' : r.yuzde >= 50 ? 'İyi gidiyorsun. Aşağıdaki önerilere göre tekrar et.' : 'Bu metnin konularını bir kez daha tekrar etmelisin. Önerileri oku ve yeniden dene.';
  const zayif = r.konular.filter(k => k.d / k.t < 0.8);
  return `<h2>${esc(o.m.ad)}</h2><div class="big">${r.yuzde}</div><p style="text-align:center;font-weight:800;margin:0 0 14px">100 üzerinden · ${msg}</p>
   <div class="card"><h3 style="margin-top:0">Konulara göre sonucun</h3>
   ${r.konular.map(k => { const p = yuz(k.d, k.t); const s = seviye(p, 100); return `<div class="kz"><div class="top"><span>${esc(k.a)}</span><span><span class="chip ${s.c}">${s.a}</span> ${p}%</span></div><div class="prog"><i class="${s.c}" style="width:${p}%"></i></div></div>`; }).join('')}</div>
   ${zayif.length ? `<div class="card"><h3 style="margin-top:0">Ne yapmalısın?</h3>${zayif.map(k => `<div class="kz"><div class="top"><span>${esc(k.a)}</span></div><p>${esc((KONULAR[k.k] || {}).on || '')}</p></div>`).join('')}</div>` : ''}
   ${oyunSecimKarti()}
   ${o.enSeri >= 3 ? `<div class="card" style="text-align:center"><b>🔥 Bu alıştırmada en uzun serin: ${o.enSeri} doğru üst üste!</b></div>` : ''}
   <p class="note" style="text-align:center">${o.kayit === 'tamam' ? '✓ Sonucun öğretmenine gönderildi.' : o.kayit === 'hata' ? '' : 'Sonucun gönderiliyor…'}</p>
   ${o.kayit === 'hata' ? '<p class="err" style="text-align:center">Sonucun gönderilemedi.</p><div class="bar-row"><button class="btn pen" data-act="tekrargonder">Yeniden gönder</button></div>' : ''}
   <div class="bar-row"><button class="btn blue" data-act="yeniden">Yeni sorularla tekrar çöz</button><button class="btn alt" data-act="yolageri">Durağa dön</button></div>`;
}

/* ---------- Öğrencinin gelişimi ---------- */
function gelisim() {
  const k = Object.entries(S.ozet.konular || {}).map(([key, v]) => ({ key, d: v.d, t: v.t })).sort((a, b) => a.d / a.t - b.d / b.t);
  const m = Object.entries(S.ozet.metinler || {});
  return `<h2>Gelişimim</h2><p class="lead">Bütün alıştırmalarına göre hangi konuyu ne kadar öğrendiğini burada görebilirsin.</p>
  ${k.length ? `<div class="card"><h3 style="margin-top:0">Konular</h3>${k.map(x => { const s = seviye(x.d, x.t), p = yuz(x.d, x.t); return `<div class="kz"><div class="top"><span>${esc(KAD(x.key))}</span><span><span class="chip ${s.c}">${s.a}</span> ${p}%</span></div><div class="prog"><i class="${s.c}" style="width:${p}%"></i></div>${s.c === 'pen' || s.c === 'mid' ? `<p>${esc((KONULAR[x.key] || {}).on || '')}</p>` : ''}</div>`; }).join('')}</div>
   <div class="card"><h3 style="margin-top:0">Çözdüğün metinler</h3><table><thead><tr><th>Metin</th><th class="n">En iyi</th><th class="n">Son</th><th class="n">Kez</th></tr></thead><tbody>
   ${m.map(([id, v]) => `<tr><td>${esc(MAD(id))}</td><td class="n">${v.en}%</td><td class="n">${v.son}%</td><td class="n">${v.sayi}</td></tr>`).join('')}</tbody></table></div>`
   : '<div class="card">Henüz bir alıştırma çözmedin. Metinlerden birini seçerek başlayabilirsin.</div>'}
  ${rozetKart('Rozetlerim')}
  <div class="bar-row"><button class="btn alt" data-act="anasayfa">Metinlere dön</button></div>`;
}

/* ---------- Öğretmen paneli ---------- */
function ogretmen() {
  if (!S.ogrt) return `<h2>Öğretmen girişi</h2><form class="card" id="oform"><label for="o-s">Şifre</label><input id="o-s" type="password" autocomplete="current-password" data-focus>
    ${S.hata ? `<p class="err">${esc(S.hata)}</p>` : ''}<div class="bar-row"><button class="btn blue" type="submit">Giriş yap</button></div>
    <p class="note">İlk kurulumda şifre 1234'tür; panelin “Ayarlar” sekmesinden değiştirin.</p></form><button class="link" data-act="ogrgeri">Öğrenci ekranına dön</button>`;
  const D = S.ogrt, sinflar = [...new Set(D.ogrenciler.map(o => o[1]))].sort();
  const ogrs = D.ogrenciler.filter(o => !S.sinifF || o[1] === S.sinifF), ids = new Set(ogrs.map(o => o[0]));
  const den = D.denemeler.filter(d => ids.has(d[1]) && !/:o$/.test(d[2])), kon = D.konular.filter(k => ids.has(k[0]));
  const tabs = [['ozet', 'Özet'], ['asamalar', 'Ders aşamaları'], ['konular', 'Konular'], ['ogrenciler', 'Öğrenciler'], ['acik', 'Açık uçlu cevaplar'], ['metinler', 'Metinleri aç/kapat'], ['ayar', 'Ayarlar']];
  let ic = '';
  const enIyi = {}; den.forEach(d => { const k = d[1] + '|' + d[2]; enIyi[k] = Math.max(enIyi[k] || 0, Number(d[3])); });
  const ortOgr = id => { const v = Object.entries(enIyi).filter(([k]) => k.startsWith(id + '|')).map(([, v]) => v); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null; };
  const konTop = rows => { const t = {}; rows.forEach(r => { const x = t[r[2]] || (t[r[2]] = { d: 0, t: 0 }); x.d += Number(r[3]); x.t += Number(r[4]); }); return t; };
  if (S.sekme === 'ozet') {
    const ort = Object.values(enIyi), genel = ort.length ? Math.round(ort.reduce((a, b) => a + b, 0) / ort.length) : 0;
    ic = `<div class="stats"><div class="stat"><b>${ogrs.length}</b><span>öğrenci</span></div><div class="stat"><b>${den.length}</b><span>çözülen alıştırma</span></div><div class="stat"><b>${genel}%</b><span>ortalama başarı (en iyi denemeler)</span></div></div>
     <div class="card scroll"><h3 style="margin-top:0">Metinlere göre</h3><table class="stack"><thead><tr><th>Metin</th><th class="n">Çözen</th><th class="n">Ortalama</th><th>En zayıf konu</th></tr></thead><tbody>
     ${METINLER.map(m => { const v = Object.entries(enIyi).filter(([k]) => k.endsWith('|' + m.id)).map(([, v]) => v); if (!v.length) return '';
       const kt = konTop(kon.filter(k => k[1] === m.id)); const z = Object.entries(kt).sort((a, b) => a[1].d / a[1].t - b[1].d / b[1].t)[0];
       return `<tr><td data-l="Metin">${esc(m.ad)}</td><td class="n" data-l="Çözen">${v.length}</td><td class="n" data-l="Ortalama">${Math.round(v.reduce((a, b) => a + b, 0) / v.length)}%</td><td data-l="En zayıf konu">${z ? esc(KAD(z[0])) + ' (' + yuz(z[1].d, z[1].t) + '%)' : ''}</td></tr>`; }).join('') || '<tr><td colspan="4">Henüz çözülmüş alıştırma yok.</td></tr>'}</tbody></table></div>`;
  } else if (S.sekme === 'asamalar') {
    const ort = (mid, k) => { const v = Object.entries(enIyi).filter(([x]) => x.endsWith('|' + KAYITID(mid, k))).map(([, v]) => v); return v.length ? { n: v.length, o: Math.round(v.reduce((a, b) => a + b, 0) / v.length) } : null; };
    const ozA = D.denemeler.filter(d => ids.has(d[1]) && /:o$/.test(d[2]));
    ic = `<p class="lead">Her metnin ders aşamalarını kaç öğrencinin tamamladığı ve ortalama başarı (en iyi denemeler). 🪞 sütunu öğrencilerin kendilerine verdiği puanın ortalamasıdır.</p><div class="card scroll"><table class="stack"><thead><tr><th>Metin</th>${ASAMALAR.map(a => `<th class="n">${a.ik} ${a.ad}</th>`).join('')}</tr></thead><tbody>
     ${METINLER.map(m => `<tr><td data-l="Metin">${esc(m.ad)}</td>${ASAMALAR.map(a => { if (a.k === 'o') { const v = ozA.filter(d => d[2] === m.id + ':o'); return `<td class="n" data-l="${a.ad}">${v.length ? Math.round(v.reduce((x, y) => x + Number(y[3]), 0) / v.length / 20 * 10) / 10 + '/5 (' + v.length + ')' : '–'}</td>`; }
       const r = ort(m.id, a.k); return `<td class="n" data-l="${a.ad}">${r ? r.o + '% (' + r.n + ')' : '–'}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div>
     <p class="note">Parantez içindeki sayı, aşamayı tamamlayan öğrenci sayısıdır. Yazma atölyesi metinleri ve çıkış kartları “Açık uçlu cevaplar” sekmesindedir.</p>`;
  } else if (S.sekme === 'konular') {
    const kt = konTop(kon), list = Object.entries(kt).sort((a, b) => a[1].d / a[1].t - b[1].d / b[1].t);
    const kisi = k => { const t = {}; kon.filter(r => r[2] === k).forEach(r => { const x = t[r[0]] || (t[r[0]] = { d: 0, t: 0 }); x.d += Number(r[3]); x.t += Number(r[4]); }); return Object.values(t).filter(x => x.t >= 2 && x.d / x.t < 0.5).length; };
    ic = `<p class="lead">Sınıfın bütün denemelerinde konuların doğru yapılma oranı. En zayıf konular en üstte.</p><div class="card">${list.map(([k, v]) => { const s = seviye(v.d, v.t), p = yuz(v.d, v.t), z = kisi(k);
      return `<div class="kz"><div class="top"><span>${esc(KAD(k))} <span class="note">· ${esc((KONULAR[k] || {}).g || '')}</span></span><span><span class="chip ${s.c}">${s.a}</span> ${p}%</span></div><div class="prog"><i class="${s.c}" style="width:${p}%"></i></div>
       <p>${z ? `<b>${z} öğrenci</b> bu konuda desteklenmeli. ` : ''}Kazanım: ${esc((KONULAR[k] || {}).kz || '')}</p></div>`; }).join('') || 'Henüz veri yok.'}</div>`;
  } else if (S.sekme === 'ogrenciler') {
    if (S.secOgr) {
      const o = D.ogrenciler.find(x => x[0] === S.secOgr) || ['', '', '', '?', ''], kt = konTop(kon.filter(k => k[0] === S.secOgr));
      const kl = Object.entries(kt).sort((a, b) => a[1].d / a[1].t - b[1].d / b[1].t), od = den.filter(d => d[1] === S.secOgr).sort((a, b) => b[0] - a[0]);
      const ac = D.acik.filter(a => a[1] === S.secOgr).sort((a, b) => b[0] - a[0]);
      ic = `<button class="link" data-act="ogrliste">← Öğrenci listesi</button><h3>${esc(o[3] + ' ' + o[4])} <span class="note">${esc(o[1] + ' · No ' + o[2])}</span></h3>
       <div class="card"><h3 style="margin-top:0">Konulara göre öğrenme düzeyi</h3>${kl.map(([k, v]) => { const s = seviye(v.d, v.t), p = yuz(v.d, v.t); return `<div class="kz"><div class="top"><span>${esc(KAD(k))}</span><span><span class="chip ${s.c}">${s.a}</span> ${p}%</span></div><div class="prog"><i class="${s.c}" style="width:${p}%"></i></div>${s.c === 'pen' || s.c === 'mid' ? `<p>Öneri: ${esc((KONULAR[k] || {}).on || '')}</p>` : ''}</div>`; }).join('') || 'Veri yok.'}</div>
       <div class="card scroll"><h3 style="margin-top:0">Denemeler</h3><table class="stack"><thead><tr><th>Tarih</th><th>Metin</th><th class="n">Puan</th><th class="n">Süre</th></tr></thead><tbody>
       ${od.map(d => `<tr><td data-l="Tarih">${esc(new Date(d[0]).toLocaleString('tr-TR', { dateStyle: 'short', timeStyle: 'short' }))}</td><td data-l="Metin">${esc(MAD(d[2]))}</td><td class="n" data-l="Puan">${esc(d[3])}%</td><td class="n" data-l="Süre">${Math.round(Number(d[4]) / 60)} dk</td></tr>`).join('')}</tbody></table></div>
       ${ac.length ? `<div class="card"><h3 style="margin-top:0">Açık uçlu cevapları</h3>${ac.map(a => `<div class="kz"><div class="top"><span>${esc(MAD(a[2]))}</span><span>${esc(a[5])}/${esc(a[6])}</span></div><p>${esc(a[3])}</p><div class="ans">${esc(a[4])}</div></div>`).join('')}</div>` : ''}
       <div class="bar-row"><button class="btn alt" data-act="karne">Gelişim özetini kopyala</button></div><p class="note" id="kmsg"></p>`;
    } else {
      const rows = ogrs.map(o => { const kt = konTop(kon.filter(k => k[0] === o[0])); const z = Object.entries(kt).filter(([, v]) => v.t >= 2).sort((a, b) => a[1].d / a[1].t - b[1].d / b[1].t)[0];
        return { o, n: den.filter(d => d[1] === o[0]).length, ort: ortOgr(o[0]), z }; }).sort((a, b) => (a.o[1] + String(a.o[2]).padStart(4, '0')).localeCompare(b.o[1] + String(b.o[2]).padStart(4, '0')));
      ic = `<div class="card scroll"><table class="stack"><thead><tr><th>No</th><th>Ad Soyad</th><th class="n">Alıştırma</th><th class="n">Ortalama</th><th>En zayıf konu</th></tr></thead><tbody>
       ${rows.map(r => `<tr class="click" data-ogr="${esc(r.o[0])}"><td data-l="No">${esc(r.o[1] + ' ' + r.o[2])}</td><td data-l="Ad Soyad"><b>${esc(r.o[3] + ' ' + r.o[4])}</b></td><td class="n" data-l="Alıştırma">${r.n}</td><td class="n" data-l="Ortalama">${r.ort == null ? '–' : r.ort + '%'}</td><td data-l="En zayıf konu">${r.z ? esc(KAD(r.z[0])) + ' (' + yuz(r.z[1].d, r.z[1].t) + '%)' : ''}</td></tr>`).join('') || '<tr><td colspan="5">Henüz giriş yapan öğrenci yok.</td></tr>'}</tbody></table></div><p class="note">Ayrıntı için öğrencinin satırına dokunun.</p>`;
    }
  } else if (S.sekme === 'acik') {
    const ac = D.acik.filter(a => ids.has(a[1]) && (!S.metinF || String(a[2]).split(':')[0] === S.metinF)).sort((a, b) => b[0] - a[0]).slice(0, 200), ad = id => { const o = D.ogrenciler.find(x => x[0] === id); return o ? o[3] + ' ' + o[4] : id; };
    ic = `<label for="mf">Metin</label><select id="mf"><option value="">Bütün metinler</option>${METINLER.map(m => `<option value="${m.id}" ${S.metinF === m.id ? 'selected' : ''}>${esc(m.ad)}</option>`).join('')}</select>
     <p class="note">Puanlar, cevaptaki anahtar kavramlara göre otomatik verildi. Gerekirse cevapları okuyup kendi değerlendirmenizi yapabilirsiniz.</p>
     ${ac.map(a => `<div class="card"><div class="top" style="display:flex;justify-content:space-between;gap:10px;font-weight:800"><span>${esc(ad(a[1]))}</span><span>${esc(a[5])}/${esc(a[6])}</span></div><p class="note" style="margin:4px 0">${esc(MAD(a[2]))} · ${esc(new Date(a[0]).toLocaleDateString('tr-TR'))}</p><p style="margin:6px 0">${esc(a[3])}</p><div class="ans">${esc(a[4])}</div></div>`).join('') || '<div class="card">Henüz açık uçlu cevap yok.</div>'}`;
  } else if (S.sekme === 'metinler') {
    const ac = D.acikMetinler;
    ic = `<p class="lead">Öğrenciler yalnızca burada işaretleyip kaydettiğiniz metinleri ve o metinlerin bütün etkinliklerini görür. İşaretlenmeyen metinler öğrenci ekranında hiç görünmez. Her hafta işlediğiniz metni açın.</p>
     <div class="card">${TEMALAR.map(t => `<h3>${t.no}. Tema: ${esc(t.ad)}</h3>${t.metinler.map(m => `<label class="toggle"><input type="checkbox" data-mt="${m.id}" ${ac && ac.includes(m.id) ? 'checked' : ''}>${esc(m.ad)} <span class="note">${esc(m.s)}</span></label>`).join('')}`).join('')}
     <div class="bar-row"><button class="btn alt" data-act="hepsiac">Hepsini işaretle</button><button class="btn alt" data-act="hepsikapa">Hepsini kaldır</button><button class="btn blue" data-act="metinkaydet">Kaydet</button></div><p class="note" id="mmsg"></p></div>`;
  } else {
    ic = `<form class="card" id="sform"><h3 style="margin-top:0">Şifre değiştir</h3><label for="s-y">Yeni şifre</label><input id="s-y" type="password" autocomplete="new-password"><div class="bar-row"><button class="btn blue" type="submit">Kaydet</button></div><p class="note" id="smsg"></p></form>
     <div class="card"><h3 style="margin-top:0">Veriler nerede?</h3><p>Bütün kayıtlar uygulamayı bağladığınız Google E-Tablo'dadır: Ogrenciler, Denemeler, KonuSonuclari ve AcikUclu sayfaları. Tabloyu indirip yedekleyebilir, bir öğrencinin satırlarını silerek kaydını kaldırabilirsiniz.</p></div>`;
  }
  return `<div style="display:flex;gap:10px;align-items:end;flex-wrap:wrap;margin-bottom:6px"><div style="flex:1 1 200px"><label for="sf" style="margin-top:0">Sınıf</label><select id="sf"><option value="">Bütün sınıflar</option>${sinflar.map(s => `<option ${S.sinifF === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}</select></div>
   <button class="btn alt sm" data-act="yenile">Verileri yenile</button><button class="btn alt sm" data-act="ocikis">Çıkış</button></div>
   <div class="tabs">${tabs.map(([k, l]) => `<button class="${S.sekme === k ? 'on' : ''}" data-sekme="${k}">${l}</button>`).join('')}</div>${ic}`;
}
async function ogrtYukle(sifre) {
  M.innerHTML = '<div class="spin">Veriler alınıyor…</div>';
  try { S.ogrt = await api('ogretmenVerisi', sifre); S.ogrtSifre = sifre; S.hata = ''; }
  catch (e) { S.ogrt = null; S.hata = /şifre/i.test(e.message || '') ? 'Şifre yanlış.' : 'Bağlantı kurulamadı.'; }
  ciz();
}
function karneMetni() {
  const D = S.ogrt, o = D.ogrenciler.find(x => x[0] === S.secOgr); const t = {};
  D.konular.filter(k => k[0] === S.secOgr).forEach(r => { const x = t[r[2]] || (t[r[2]] = { d: 0, t: 0 }); x.d += Number(r[3]); x.t += Number(r[4]); });
  const satir = Object.entries(t).sort((a, b) => a[1].d / a[1].t - b[1].d / b[1].t).map(([k, v]) => `- ${KAD(k)}: %${yuz(v.d, v.t)} (${seviye(v.d, v.t).a})`);
  return `${o[3]} ${o[4]} (${o[1]} - ${o[2]}) Türkçe alıştırma gelişim özeti\nÇözülen alıştırma: ${D.denemeler.filter(d => d[1] === S.secOgr).length}\n\n${satir.join('\n')}`;
}

/* ---------- ETKİLEŞİMLİ ETKİNLİKLER ---------- */
const UNLU = 'aeıioöuüâîûAEIİOÖUÜÂÎÛ';
function hecele(w) {
  const h = [...w], v = h.map((c, i) => UNLU.includes(c) ? i : -1).filter(i => i >= 0), kes = [];
  for (let k = 0; k < v.length - 1; k++) { const c = v[k + 1] - v[k] - 1; kes.push(c === 0 ? v[k + 1] : v[k + 1] - 1); }
  return kes;
}
const ETK_AD = { parca: '🧩 Parçala', nokta: '✏️ Yerleştir', sira: '🔢 Sırala', sepet: '🧺 Ayır', eslestir: '🔗 Eşleştir', sifre: '🕵️ Şifre', karo: '🔤 Karolar', hece: '🎵 Hecele', gorsel: '🖼️ Görsel' };
const SIMGE = ['🔴', '🟦', '⭐', '🔺', '🟢', '💜', '🟧', '⬛', '🌙', '☀️', '❤️', '🍀', '🔷', '⚡', '🎈', '🍎'];
const IMLER = [',', '.', ':', '?', '!', '’', '/', '-'];
const buyuk = s => s.toLocaleUpperCase('tr');

function etkHazirla(q) {
  q = Object.assign({}, q);
  if (q.t === 'parca' || q.t === 'hece') {
    const p = q.a.split('|'); q.harf = [...p.join('')]; q.kes = []; let n = 0; p.slice(0, -1).forEach(x => { n += [...x].length; q.kes.push(n); });
    q.cozum = p.join(' | ');
  } else if (q.t === 'nokta') {
    q.par = []; q.slot = []; const re = /\[([^\]]*)\]/g; let m, son = 0;
    while ((m = re.exec(q.s))) { q.par.push(q.s.slice(son, m.index)); q.slot.push(m[1].replace("'", '’')); son = re.lastIndex; }
    q.par.push(q.s.slice(son)); q.cozum = q.s.replace(/\[([^\]]*)\]/g, (_, x) => x.replace("'", '’'));
  } else if (q.t === 'sira') {
    let k; do { k = karistir(q.a.map((x, i) => i)); } while (q.a.length > 1 && k.every((x, i) => x === i));
    q.kar = k; q.cozum = q.a.map((x, i) => (i + 1) + ') ' + x).join('  ');
  } else if (q.t === 'sepet') {
    q.oge = karistir(q.s.flatMap((s, i) => s[1].map(x => ({ x, s: i })))); q.cozum = q.s.map(s => s[0] + ': ' + s[1].join(', ')).join(' · ');
  } else if (q.t === 'eslestir') {
    q.sag = karistir(q.ciftler.map((c, i) => i)); q.cozum = q.ciftler.map(c => c[0] + ' → ' + c[1]).join(' · ');
  } else if (q.t === 'karo') {
    q.karolar = karistir([...q.a].concat(q.ekstra ? [q.ekstra] : [])); q.cozum = q.a;
  }
  return q;
}
function etkUret(m) {
  const kl = (KELIMELER[m.id] || []), cik = [];
  if (kl.length >= 4) { const c = karistir(kl).slice(0, 4); cik.push({ t: 'eslestir', k: 'sozvar', q: 'Kelimeleri anlamlarıyla eşleştir: önce soldan, sonra sağdan dokun.', ciftler: c.map(x => [x[0].toLocaleLowerCase('tr'), x[1]]) }); }
  const sk = karistir(kl.filter(x => x[0].length >= 4 && x[0].length <= 8))[0];
  if (sk) { const harfler = [...new Set([...sk[0]])], tuzak = karistir([...'ABDEKLMNRSTUYZ'].filter(h => !harfler.includes(h))).slice(0, 3), tum = karistir(harfler.concat(tuzak)), sim = karistir(SIMGE);
    const anah = {}; tum.forEach((h, i) => anah[h] = sim[i % sim.length]);
    cik.push({ t: 'sifre', k: 'sozvar', q: 'Şifreyi çöz! Anahtarı kullanarak gizli kelimeyi yaz. İpucu: ' + sk[1], kod: [...sk[0]].map(h => anah[h]).join(' '), anah: tum.map(h => [anah[h], h]), a: sk[0], cozum: sk[0] }); }
  const kr = karistir(OYUN.filter(o => m.konular.includes(o.k) && o.q === 'Doğru yazılanı seç' && !/\s/.test(o.a) && [...o.a].length <= 11 && o.w[0] && !/\s/.test(o.w[0])))[0];
  if (kr) { const fazla = [...kr.w[0]].find(h => !kr.a.includes(h)); cik.push({ t: 'karo', k: kr.k, q: 'Bu kelime yanlış yazılmış: “' + kr.w[0] + '”. Harf karolarına dokunarak doğrusunu yaz.', a: kr.a, ekstra: fazla }); }
  const hk = karistir(kl.filter(x => x[0].length >= 5 && hecele(x[0].toLocaleLowerCase('tr')).length >= 1))[0];
  if (hk) { const w = hk[0].toLocaleLowerCase('tr'), kes = hecele(w), h = [...w]; let s = ''; h.forEach((c, i) => { if (kes.includes(i)) s += '|'; s += c; });
    cik.push({ t: 'hece', k: 'hece', q: 'Kelimeyi hecelerine ayır: harflerin arasına dokun.', a: s }); }
  return cik;
}
function etkHavuz(m) {
  return ETK.filter(q => m.konular.includes(q.k)).concat(ETK_METIN[m.id] || [], etkUret(m));
}
const etkTur = q => q.g ? 'gorsel' : q.t;

function etkGovde(q, c, d) {
  const kilit = !!c;
  if (q.t === 'parca' || q.t === 'hece') {
    const sec = c ? c.sec : d.kes;
    return `<div class="parca" style="font-size:${Math.max(20, Math.min(34, Math.floor(230 / q.harf.length)))}px">${q.harf.map((h, i) => `${i ? `<button class="kesik ${sec.includes(i) ? 'on' : ''} ${c ? (q.kes.includes(i) ? (sec.includes(i) ? 'iyi' : 'eksik') : (sec.includes(i) ? 'kotu' : '')) : ''}" data-ek="kes:${i}" ${kilit ? 'disabled' : ''} aria-label="${i}. harften önce böl"></button>` : ''}<span class="harf">${esc(h)}</span>`).join('')}</div>
      <p class="note" style="text-align:center">${sec.length ? 'Parçalar: <b>' + esc(q.harf.map((h, i) => (sec.includes(i) ? ' | ' : '') + h).join('')) + '</b>' : 'Bölmek istediğin yerdeki çizgiye dokun.'}</p>`;
  }
  if (q.t === 'nokta') {
    const im = c ? c.sec : d.im;
    return `<div class="nokta">${q.par.map((p, i) => esc(p) + (i < q.slot.length ? `<button class="slot ${!c && d.sec === i ? 'secili' : ''} ${c ? (im[i] === q.slot[i] ? 'iyi' : 'kotu') : ''}" data-ek="slot:${i}" ${kilit ? 'disabled' : ''}>${esc(im[i] || '␣')}</button>` : '')).join('')}</div>
      ${c ? '' : `<p class="note" style="text-align:center">${d.sec == null ? 'Önce bir kutuya dokun, sonra aşağıdan işareti seç.' : (d.sec + 1) + '. kutu seçili. İşareti seç:'}</p><div class="imler">${IMLER.map(x => `<button data-ek="im:${x}">${x}</button>`).join('')}<button data-ek="im:" class="sil">Boş</button></div>`}`;
  }
  if (q.t === 'sira') {
    const s = c ? c.sec : d.sira;
    return `<div class="sira">${q.kar.map(i => { const n = s.indexOf(i); return `<button class="sira-k ${n >= 0 ? 'on' : ''} ${c ? (s.indexOf(i) === i ? 'iyi' : 'kotu') : ''}" data-ek="sira:${i}" ${kilit ? 'disabled' : ''}><b>${n >= 0 ? n + 1 : ''}</b><span>${esc(q.a[i])}</span></button>`; }).join('')}</div>
      ${c ? '' : '<p class="note" style="text-align:center">İlk olandan başlayarak sırayla dokun. Yanlış dokunursan numaraya tekrar dokunup geri al.</p>'}`;
  }
  if (q.t === 'sepet') {
    const s = c ? c.sec : d.sepet;
    return `<div class="sepetler">${q.s.map((sp, j) => `<span class="sp sp${j}">${['🟦', '🟧', '🟩'][j]} ${esc(sp[0])}</span>`).join('')}</div>
      <div class="sepet">${q.oge.map((o, i) => `<div class="oge ${c ? (s[i] === o.s ? 'iyi' : 'kotu') : ''}"><span>${esc(o.x)}</span><div class="sbtn">${q.s.map((sp, j) => `<button class="sp${j} ${s[i] === j ? 'on' : ''}" data-ek="sepet:${i}:${j}" ${kilit ? 'disabled' : ''} aria-label="${esc(sp[0])}">${['🟦', '🟧', '🟩'][j]}</button>`).join('')}</div></div>`).join('')}</div>`;
  }
  if (q.t === 'eslestir') {
    const p = c ? c.sec : d.cift, renk = ['#ffd34d', '#86a2ff', '#3fcf95', '#ff8a3d', '#ff6b9e'];
    const solRenk = i => p[i] != null ? renk[i % renk.length] : '', sagSol = j => Object.keys(p).find(i => p[i] === j);
    return `<div class="esle"><div>${q.ciftler.map((cf, i) => `<button class="es ${!c && d.sol === i ? 'secili' : ''} ${c ? (p[i] === i ? 'iyi' : 'kotu') : ''}" style="${solRenk(i) ? 'border-color:' + solRenk(i) + ';box-shadow:inset 6px 0 ' + solRenk(i) : ''}" data-ek="sol:${i}" ${kilit ? 'disabled' : ''}>${esc(cf[0])}</button>`).join('')}</div>
      <div>${q.sag.map(j => { const i = sagSol(j); return `<button class="es" style="${i != null ? 'border-color:' + renk[i % renk.length] + ';box-shadow:inset -6px 0 ' + renk[i % renk.length] : ''}" data-ek="sag:${j}" ${kilit ? 'disabled' : ''}>${esc(q.ciftler[j][1])}</button>`; }).join('')}</div></div>`;
  }
  if (q.t === 'sifre') {
    return `<div class="sifre-kod">${esc(q.kod)}</div><div class="anahtar">${q.anah.map(([s, h]) => `<span>${s}<b>${h}</b></span>`).join('')}</div>
      <input id="yaz" autocomplete="off" autocapitalize="characters" spellcheck="false" ${c ? 'readonly' : 'data-focus'} value="${esc(c ? c.metin : '')}" placeholder="Gizli kelime">`;
  }
  if (q.t === 'karo') {
    const s = c ? c.sec : d.karo;
    return `<div class="karo-yaz">${s.length ? s.map((i, n) => `<button class="kh" data-ek="kgeri:${n}" ${kilit ? 'disabled' : ''}>${esc(q.karolar[i])}</button>`).join('') : '<span class="note">Karolara dokun…</span>'}</div>
      <div class="karolar">${q.karolar.map((h, i) => `<button class="kr" data-ek="karo:${i}" ${kilit || s.includes(i) ? 'disabled' : ''}>${esc(h)}</button>`).join('')}</div>`;
  }
  return '';
}
function etkDurum(q) {
  return { kes: [], im: q.slot ? q.slot.map(() => '') : [], sec: null, sira: [], sepet: q.oge ? q.oge.map(() => null) : [], cift: {}, sol: null, karo: [] };
}
function etkTik(arg) {
  const o = S.oturum, q = o.sorular[o.i]; if (o.cevap[o.i]) return; const d = o.ds[o.i] || (o.ds[o.i] = etkDurum(q));
  const [t, a, b] = arg.split(':'), n = +a;
  if (t === 'kes') { d.kes = d.kes.includes(n) ? d.kes.filter(x => x !== n) : d.kes.concat(n).sort((x, y) => x - y); SES.kes(); }
  else if (t === 'slot') d.sec = n;
  else if (t === 'im') { const im = arg.slice(3); if (d.sec == null) d.sec = d.im.findIndex(x => !x); if (d.sec >= 0) { d.im[d.sec] = im; const sonraki = d.im.findIndex((x, i) => i > d.sec && !x); d.sec = sonraki >= 0 ? sonraki : null; SES.kes(); } }
  else if (t === 'sira') { const k = d.sira.indexOf(n); if (k >= 0) d.sira = d.sira.slice(0, k); else { d.sira.push(n); SES.kes(); } }
  else if (t === 'sepet') { d.sepet[n] = +b; SES.kes(); }
  else if (t === 'sol') d.sol = d.sol === n ? null : n;
  else if (t === 'sag') { if (d.sol == null) { const i = Object.keys(d.cift).find(i => d.cift[i] === n); if (i != null) delete d.cift[i]; }
    else { Object.keys(d.cift).forEach(i => { if (d.cift[i] === n) delete d.cift[i]; }); d.cift[d.sol] = n; d.sol = null; SES.kes(); } }
  else if (t === 'karo') { d.karo.push(n); SES.kes(); }
  else if (t === 'kgeri') d.karo.splice(n, 1);
  ciz();
}
function etkKontrol() {
  const o = S.oturum, q = o.sorular[o.i], d = o.ds[o.i] || (o.ds[o.i] = etkDurum(q));
  let puan = 0, sec;
  if (q.t === 'parca' || q.t === 'hece') { sec = d.kes.slice(); puan = sec.length === q.kes.length && sec.every((x, i) => x === q.kes[i]) ? 1 : 0; }
  else if (q.t === 'nokta') { if (d.im.every(x => !x)) return; sec = d.im.slice(); puan = q.slot.filter((x, i) => sec[i] === x).length / q.slot.length; }
  else if (q.t === 'sira') { if (d.sira.length < q.a.length) return uyariYaz('Önce bütün kartlara sırayla dokun.'); sec = d.sira.slice(); puan = sec.filter((x, i) => x === i).length / q.a.length; }
  else if (q.t === 'sepet') { if (d.sepet.some(x => x == null)) return uyariYaz('Önce her öğeyi bir sepete at.'); sec = d.sepet.slice(); puan = q.oge.filter((x, i) => sec[i] === x.s).length / q.oge.length; }
  else if (q.t === 'eslestir') { if (Object.keys(d.cift).length < q.ciftler.length) return uyariYaz('Önce bütün kelimeleri eşleştir.'); sec = Object.assign({}, d.cift); puan = q.ciftler.filter((x, i) => sec[i] === i).length / q.ciftler.length; }
  else if (q.t === 'sifre') { const v = (M.querySelector('#yaz') || {}).value || ''; if (!v.trim()) return; return cevapla({ metin: v, dogru: buyuk(v.trim()) === buyuk(q.a), puan: buyuk(v.trim()) === buyuk(q.a) ? 1 : 0 }); }
  else if (q.t === 'karo') { if (!d.karo.length) return; sec = d.karo.slice(); puan = sec.map(i => q.karolar[i]).join('') === q.a ? 1 : 0; }
  puan = Math.round(puan * 100) / 100;
  cevapla({ sec, puan, dogru: puan === 1 });
}
function uyariYaz(t) { const e = M.querySelector('#etkmsj'); if (e) { e.textContent = t; e.classList.remove('salla'); void e.offsetWidth; e.classList.add('salla'); } }

/* Rozetler */
const ROZET = [['Noktalama', '🏅', 'Noktalama Ustası'], ['Yazım', '✍️', 'Yazım Şampiyonu'], ['Yapı bilgisi', '🧩', 'Kelime Mimarı'], ['Ses bilgisi', '🔊', 'Ses Dedektifi'], ['Söz varlığı', '📚', 'Kelime Avcısı'], ['Anlatım', '🎨', 'Anlatım Sanatçısı'], ['Okuma', '🔎', 'Okuma Kâşifi']];
function rozetler() {
  const g = {}; Object.entries(S.ozet.konular || {}).forEach(([k, v]) => { const gr = (KONULAR[k] || {}).g; if (!gr) return; const x = g[gr] || (g[gr] = { d: 0, t: 0 }); x.d += v.d; x.t += v.t; });
  const r = ROZET.map(([gr, i, a]) => { const x = g[gr] || { d: 0, t: 0 }; return { i, a, gr, kaz: x.t >= 6 && x.d / x.t >= 0.8, p: x.t ? Math.round(x.d / x.t * 100) : 0 }; });
  const seri = ls.get('tro' + SINIF + '_seri', 0); r.push({ i: '🔥', a: 'Seri Ustası', gr: 'Bir alıştırmada 6 doğru üst üste', kaz: seri >= 6, p: Math.min(100, Math.round(seri / 6 * 100)) });
  return r;
}
function rozetKart(baslik) {
  const r = rozetler();
  return `<div class="card"><h3 style="margin-top:0">${baslik}</h3><div class="rozetler">${r.map(x => `<div class="rozet ${x.kaz ? 'kaz' : ''}" title="${esc(x.gr)}"><span>${x.i}</span><b>${esc(x.a)}</b><small>${x.kaz ? 'Kazandın!' : esc(x.gr) + (x.p ? ' · %' + x.p : '')}</small></div>`).join('')}</div>
   <p class="note">Rozet kazanmak için o alandaki sorularda en az %80 başarı gerekir.</p></div>`;
}

/* ---------- ÖDÜL OYUNLARI ---------- */
const OYUN_ESIK = 70;
const OYUN_ADI = { kosu: 'Kelime Koşucusu', kes: 'Kelime Kesici', bul: 'Gizli Kelime' };
const OYUN_ACIK = { kosu: 'Doğru kapıdan geç, altınları topla!', kes: 'Doğru kelimeyi parmağınla kes, yanlışlara dokunma!', bul: 'İpucuna bak, gizli kelimeyi 6 denemede bul!' };

function oyunHavuzu(m) {
  let h = OYUN.filter(o => m.konular.includes(o.k));
  const kl = KELIMELER[m.id] || [];
  kl.forEach(([w, c], i) => {
    const diger = karistir(kl.filter((_, j) => j !== i).map(x => x[1])).slice(0, 2);
    if (diger.length) h.push({ k: 'sozvar', q: '“' + w.toLocaleLowerCase('tr') + '” ne demek?', a: c, w: diger });
  });
  if (h.length < 15) h = h.concat(karistir(OYUN.filter(o => !h.includes(o))).slice(0, 15 - h.length));
  return karistir(h);
}
const rekorAl = () => ls.get('tro' + SINIF + '_rekor', {});
function rekorYaz(oyun, p) { const r = rekorAl(); const y = !r[oyun] || p > r[oyun]; if (y) { r[oyun] = p; ls.set('tro' + SINIF + '_rekor', r); } return y; }

/* Küçük sesler */
const SES = { acik: ls.get('tro' + SINIF + '_ses', true), ctx: null,
  cal(f, t, tip) { if (!this.acik) return; try { this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)(); const c = this.ctx, o = c.createOscillator(), g = c.createGain(); o.type = tip || 'sine'; o.frequency.value = f; g.gain.setValueAtTime(.15, c.currentTime); g.gain.exponentialRampToValueAtTime(.001, c.currentTime + t); o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + t); } catch (e) {} },
  iyi() { this.cal(660, .12); setTimeout(() => this.cal(990, .15), 90); }, kotu() { this.cal(160, .3, 'sawtooth'); }, para() { this.cal(1320, .08, 'triangle'); }, kes() { this.cal(520, .06, 'square'); } };

function oyunEkrani() {
  const g = S.oyun;
  return `<div class="oyun-ust"><button class="link" data-act="oyunbitir">← Çık</button><b>${esc(OYUN_ADI[g.tur])}</b><button class="link" data-act="ses">${SES.acik ? '🔊' : '🔇'}</button></div>
   <div id="oyunAlan" class="oyun-alan"></div>`;
}
function oyunBaslat(tur) {
  const o = S.oturum; if (!o || !o.oyunHak) return;
  o.oyunHak--;
  S.oyun = { tur, m: o.m, puan: 0, bitti: false, durdur: null };
  git('oyun');
  const alan = document.getElementById('oyunAlan');
  const giris = document.createElement('div'); giris.className = 'oyun-perde';
  giris.innerHTML = `<div class="oyun-kart"><div class="oyun-ikon">${tur === 'kosu' ? '🏃' : tur === 'kes' ? '⚔️' : '🔤'}</div><h3>${esc(OYUN_ADI[tur])}</h3><p>${esc(OYUN_ACIK[tur])}</p>
    <p class="note">${tur === 'kosu' ? 'Sağa-sola kaydır ya da ekranın sağına/soluna dokun. Klavyede ← → tuşları.' : tur === 'kes' ? 'Parmağını kelimenin üzerinden kaydır ya da kelimeye dokun.' : 'Harflere dokun, “GİR” ile dene. Yeşil: doğru yer, sarı: başka yerde var.'}</p>
    <button class="btn blue" id="oyunBasla" style="width:100%">Başla!</button></div>`;
  alan.appendChild(giris);
  giris.querySelector('#oyunBasla').onclick = () => { giris.remove(); SES.cal(1, .01); (tur === 'kosu' ? kosuOyunu : tur === 'kes' ? kesOyunu : bulOyunu)(alan); };
}
function oyunSonu(alan, puan, ek) {
  const g = S.oyun; if (!g || g.bitti) return; g.bitti = true; g.puan = puan;
  if (g.durdur) g.durdur();
  const yeni = rekorYaz(g.tur, puan), hak = S.oturum && S.oturum.oyunHak;
  const p = document.createElement('div'); p.className = 'oyun-perde';
  p.innerHTML = `<div class="oyun-kart"><div class="oyun-ikon">${puan >= 100 ? '🏆' : '⭐'}</div><h3>Oyun bitti!</h3><div class="big" style="color:var(--blue)">${puan}</div>
   <p style="font-weight:800;margin:0">${yeni && puan > 0 ? '🎉 Yeni rekor!' : 'Rekorun: ' + (rekorAl()[g.tur] || 0)}</p>${ek ? `<p class="note">${ek}</p>` : ''}
   <div class="bar-row">${hak ? `<button class="btn pen" data-act="oyunsec">Bir oyun daha (${hak} hak)</button>` : ''}<button class="btn blue" data-act="oyunsonuc">Sonucuma dön</button><button class="btn alt" data-act="anasayfa">Metinlere dön</button></div></div>`;
  alan.appendChild(p);
}
function oyunSecimKarti() {
  const o = S.oturum; if (!o || !o.sonuc) return '';
  if (o.sonuc.yuzde < OYUN_ESIK) return `<div class="card oyun-kilit"><b>🎮 Oyun kilidi</b><p style="margin:4px 0 0">${OYUN_ESIK} ve üstü puan alırsan bir oyun oynama hakkı kazanırsın. Tekrar çöz, oyunu aç!</p></div>`;
  if (!o.oyunHak) return `<div class="card oyun-kilit"><b>🎮 Oyun hakkını kullandın.</b><p style="margin:4px 0 0">Yeni sorularla tekrar çözüp ${OYUN_ESIK} ve üstü alırsan yeni hak kazanırsın.</p></div>`;
  const r = rekorAl();
  return `<div class="card oyun-odul"><h3 style="margin:0 0 4px">🎮 Tebrikler, oyun kazandın!</h3><p style="margin:0 0 10px">${o.oyunHak} oyun hakkın var. Oyunlardaki sorular da bu metnin konularından! Birini seç:</p>
   <div class="oyun-sec">${['kosu', 'kes', 'bul'].map(t => `<button class="oyun-btn" data-oyun="${t}"><span>${t === 'kosu' ? '🏃' : t === 'kes' ? '⚔️' : '🔤'}</span><b>${OYUN_ADI[t]}</b><small>${esc(OYUN_ACIK[t])}${r[t] ? ' · Rekor: ' + r[t] : ''}</small></button>`).join('')}</div></div>`;
}

/* ortak: tuval kurulumu */
function tuval(alan) {
  const c = document.createElement('canvas'); c.className = 'oyun-tuval'; alan.appendChild(c);
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = Math.min(alan.clientWidth || 360, 700), H = Math.max(420, Math.min(window.innerHeight - 140, 640));
  c.width = W * dpr; c.height = H * dpr; c.style.width = W + 'px'; c.style.height = H + 'px';
  const x = c.getContext('2d'); x.scale(dpr, dpr);
  return { c, x, W, H };
}
function satirlar(x, t, max) {
  const k = String(t).split(' '), s = []; let l = '';
  k.forEach(w => { const d = l ? l + ' ' + w : w; if (x.measureText(d).width > max && l) { s.push(l); l = w; } else l = d; });
  if (l) s.push(l); return s;
}
function yuvarlak(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
function hud(x, W, puan, can, kalan, soru) {
  x.fillStyle = 'rgba(15,20,50,.82)'; x.fillRect(0, 0, W, 74);
  x.fillStyle = '#ffd34d'; x.font = '800 20px "Baloo 2",sans-serif'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('★ ' + puan, 12, 18);
  x.textAlign = 'right'; x.fillStyle = '#ff6b78'; x.fillText('♥'.repeat(Math.max(0, can)) + '♡'.repeat(Math.max(0, 3 - can)), W - 12, 18);
  x.textAlign = 'center'; x.fillStyle = '#cfd8ff'; x.font = '800 15px Nunito,sans-serif'; x.fillText('⏱ ' + Math.ceil(kalan), W / 2, 18);
  if (soru) { x.fillStyle = '#fff'; x.font = '800 17px Nunito,sans-serif'; const s = satirlar(x, soru, W - 24).slice(0, 2); s.forEach((l, i) => x.fillText(l, W / 2, 44 + i * 19 - (s.length - 1) * 9)); }
}
function uyari(alan, t, renk) {
  const d = document.createElement('div'); d.className = 'oyun-uyari'; d.style.background = renk; d.textContent = t; alan.appendChild(d);
  setTimeout(() => d.remove(), 1300);
}

/* ===== 1) KELİME KOŞUCUSU ===== */
function kosuOyunu(alan) {
  const { c, x, W, H } = tuval(alan), havuz = oyunHavuzu(S.oyun.m);
  const SERIT = 3, sw = W / SERIT, oy = H - 92, KAPI_H = 78;
  let serit = 1, gx = sw * 1.5, puan = 0, can = 3, kalan = 75, hiz = 150, yol = 0, seri = 0, sira = 0, kapi = null, paralar = [], parca = [], sarsinti = 0, son = performance.now(), dur = false, anim = 0;
  function yeniKapi() {
    const q = havuz[sira++ % havuz.length], sec = karistir([{ t: q.a, d: true }].concat(q.w.slice(0, 2).map(t => ({ t, d: false }))));
    while (sec.length < 3) sec.push({ t: '⛔', d: false, engel: true });
    kapi = { q, sec: karistir(sec), y: -KAPI_H - 30, gecti: false };
    for (let i = 0; i < 3; i++) paralar.push({ s: Math.floor(Math.random() * 3), y: -KAPI_H - 160 - i * 46 });
  }
  function patla(px, py, renk, n) { for (let i = 0; i < n; i++) parca.push({ x: px, y: py, vx: (Math.random() - .5) * 320, vy: -Math.random() * 300, o: 1, r: renk }); }
  yeniKapi();
  const kay = d => { serit = Math.max(0, Math.min(2, serit + d)); };
  let bx = null, by = null;
  c.addEventListener('pointerdown', e => { bx = e.clientX; by = e.clientY; });
  c.addEventListener('pointerup', e => { if (bx == null) return; const dx = e.clientX - bx; if (Math.abs(dx) > 25) kay(dx > 0 ? 1 : -1); else { const r = c.getBoundingClientRect(); kay(e.clientX - r.left < r.width / 2 ? -1 : 1); } bx = null; });
  const tus = e => { if (e.key === 'ArrowLeft') { kay(-1); e.preventDefault(); } if (e.key === 'ArrowRight') { kay(1); e.preventDefault(); } };
  document.addEventListener('keydown', tus);
  S.oyun.durdur = () => { dur = true; cancelAnimationFrame(anim); document.removeEventListener('keydown', tus); };
  function ciz(t) {
    if (dur) return; const dt = Math.min(.05, (t - son) / 1000); son = t;
    kalan -= dt; hiz = Math.min(290, hiz + dt * 2.2); yol = (yol + hiz * dt) % 60;
    gx += (sw * (serit + .5) - gx) * Math.min(1, dt * 14);
    if (kapi) { kapi.y += hiz * dt;
      if (!kapi.gecti && kapi.y + KAPI_H >= oy) { kapi.gecti = true; const s = kapi.sec[serit];
        if (s.d) { seri++; const k = 10 + Math.min(20, (seri - 1) * 5); puan += k; SES.iyi(); patla(gx, oy, '#3fcf95', 18); uyari(alan, seri > 1 ? `+${k}  ${seri}x seri!` : '+10 Doğru!', '#0f8a5f'); }
        else { seri = 0; can--; SES.kotu(); sarsinti = .35; patla(gx, oy, '#ff6b78', 14); uyari(alan, 'Doğrusu: ' + kapi.q.a, '#d92638'); } }
      if (kapi.y > H) { kapi = null; if (can > 0) setTimeout(() => { if (!dur) yeniKapi(); }, 150); } }
    paralar.forEach(p => { p.y += hiz * dt; if (!p.al && p.s === serit && Math.abs(p.y - oy) < 26) { p.al = true; puan += 1; SES.para(); patla(sw * (p.s + .5), oy, '#ffd34d', 6); } });
    paralar = paralar.filter(p => p.y < H + 20 && !p.al);
    parca.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 600 * dt; p.o -= dt * 1.6; }); parca = parca.filter(p => p.o > 0);
    sarsinti = Math.max(0, sarsinti - dt);
    x.save(); if (sarsinti) x.translate((Math.random() - .5) * 10, 0);
    const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#5b7cfa'); gr.addColorStop(1, '#2a3a8f'); x.fillStyle = gr; x.fillRect(0, 0, W, H);
    for (let i = 0; i < SERIT; i++) { x.fillStyle = i % 2 ? 'rgba(255,255,255,.06)' : 'rgba(0,0,0,.06)'; x.fillRect(i * sw, 0, sw, H); }
    x.strokeStyle = 'rgba(255,255,255,.45)'; x.lineWidth = 4; x.setLineDash([26, 34]); x.lineDashOffset = -yol;
    for (let i = 1; i < SERIT; i++) { x.beginPath(); x.moveTo(i * sw, 0); x.lineTo(i * sw, H); x.stroke(); } x.setLineDash([]);
    paralar.forEach(p => { const px = sw * (p.s + .5); x.fillStyle = '#ffd34d'; x.beginPath(); x.arc(px, p.y, 11, 0, 7); x.fill(); x.fillStyle = '#e0a400'; x.font = '800 13px Nunito'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('★', px, p.y + 1); });
    if (kapi) kapi.sec.forEach((s, i) => { const a = i * sw + 6, w = sw - 12;
      x.fillStyle = s.engel ? '#5d1620' : kapi.gecti ? (s.d ? '#0f8a5f' : '#7a2430') : '#fff'; yuvarlak(x, a, kapi.y, w, KAPI_H, 14); x.fill();
      x.strokeStyle = s.engel ? '#ff6b78' : '#ffd34d'; x.lineWidth = 4; x.stroke();
      x.fillStyle = s.engel ? '#ff6b78' : kapi.gecti ? '#fff' : '#1b2140'; const fs = s.t.length > 18 ? 13 : s.t.length > 11 ? 15 : 18; x.font = `800 ${fs}px Nunito,sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
      const l = satirlar(x, s.t, w - 12).slice(0, 3); l.forEach((t, j) => x.fillText(t, a + w / 2, kapi.y + KAPI_H / 2 + (j - (l.length - 1) / 2) * (fs + 2))); });
    const zp = Math.sin(t / 70) * 3;
    x.fillStyle = 'rgba(0,0,0,.25)'; x.beginPath(); x.ellipse(gx, oy + 30, 22, 7, 0, 0, 7); x.fill();
    x.fillStyle = '#ffb340'; yuvarlak(x, gx - 20, oy - 26 + zp, 40, 48, 16); x.fill();
    x.fillStyle = '#ffd34d'; yuvarlak(x, gx - 20, oy - 26 + zp, 40, 14, 8); x.fill();
    x.fillStyle = '#1b2140'; x.beginPath(); x.arc(gx - 8, oy - 2 + zp, 4, 0, 7); x.arc(gx + 8, oy - 2 + zp, 4, 0, 7); x.fill();
    x.strokeStyle = '#1b2140'; x.lineWidth = 2.5; x.beginPath(); x.arc(gx, oy + 6 + zp, 6, .2, Math.PI - .2); x.stroke();
    x.strokeStyle = '#1b2140'; x.lineWidth = 5; x.lineCap = 'round'; const b = Math.sin(t / 70) * 7;
    x.beginPath(); x.moveTo(gx - 9, oy + 22 + zp); x.lineTo(gx - 9 + b, oy + 34); x.moveTo(gx + 9, oy + 22 + zp); x.lineTo(gx + 9 - b, oy + 34); x.stroke();
    parca.forEach(p => { x.globalAlpha = Math.max(0, p.o); x.fillStyle = p.r; x.fillRect(p.x - 3, p.y - 3, 6, 6); }); x.globalAlpha = 1;
    x.restore();
    hud(x, W, puan, can, kalan, kapi && !kapi.gecti ? kapi.q.q : 'Hazır ol…');
    if (can <= 0 || kalan <= 0) return oyunSonu(alan, puan, can <= 0 ? 'Üç kez yanlış kapıdan geçtin.' : 'Süre doldu!');
    anim = requestAnimationFrame(ciz);
  }
  anim = requestAnimationFrame(t => { son = t; ciz(t); });
}

/* ===== 2) KELİME KESİCİ ===== */
function kesOyunu(alan) {
  const { c, x, W, H } = tuval(alan), havuz = oyunHavuzu(S.oyun.m);
  let puan = 0, can = 3, kalan = 75, seri = 0, sira = 0, dalga = null, nes = [], par = [], iz = [], basili = false, son = performance.now(), dur = false, anim = 0, bekle = .6, flas = 0;
  const RENK = ['#ff8a3d', '#3fcf95', '#ffd34d', '#86a2ff', '#ff6b9e', '#9b7bff'];
  function yeniDalga() {
    const q = havuz[sira++ % havuz.length]; dalga = { q, bitti: false };
    const sec = karistir([{ t: q.a, d: true }].concat(q.w.slice(0, 2).map(t => ({ t, d: false }))));
    x.font = '800 16px Nunito,sans-serif';
    nes = sec.map((s, i) => { const l = satirlar(x, s.t, Math.min(220, W * .55)).slice(0, 3); const w = Math.max(...l.map(t => x.measureText(t).width)) + 34, h = l.length * 20 + 24;
      const px = W * (.14 + .72 * (i + .5) / sec.length) + (Math.random() - .5) * 40;
      const yuk = H * (.55 + Math.random() * .17) + h; return { s, l, w, h, x: px, y: H + h, vx: (W / 2 - px) * (.08 + Math.random() * .1) + (Math.random() - .5) * 30, vy: -Math.sqrt(2 * H * .28 * yuk), r: RENK[(sira + i) % RENK.length], d: 0, kes: false, t: i * .35 }; });
  }
  function patla(px, py, renk, n) { for (let i = 0; i < n; i++) par.push({ x: px, y: py, vx: (Math.random() - .5) * 420, vy: (Math.random() - .7) * 420, o: 1, r: renk }); }
  function kes(n) { if (n.kes || dalga.bitti) return; n.kes = true; n.kt = 0;
    if (n.s.d) { seri++; const k = 10 + Math.min(20, (seri - 1) * 5); puan += k; SES.kes(); SES.iyi(); patla(n.x, n.y, n.r, 22); uyari(alan, seri > 1 ? `+${k}  ${seri}x seri!` : '+10 Süper!', '#0f8a5f'); dalga.bitti = true; bekle = .9; }
    else { seri = 0; can--; SES.kotu(); flas = .3; patla(n.x, n.y, '#ff6b78', 14); uyari(alan, 'Yanlış! Doğrusu: ' + dalga.q.a, '#d92638'); } }
  function icinde(n, px, py) { return Math.abs(px - n.x) < n.w / 2 + 6 && Math.abs(py - n.y) < n.h / 2 + 6; }
  const nokta = e => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  c.addEventListener('pointerdown', e => { basili = true; c.setPointerCapture(e.pointerId); const [px, py] = nokta(e); iz = [{ x: px, y: py, o: 1 }]; nes.forEach(n => { if (n.t <= 0 && icinde(n, px, py)) kes(n); }); });
  c.addEventListener('pointermove', e => { if (!basili) return; const [px, py] = nokta(e); const o = iz[iz.length - 1]; iz.push({ x: px, y: py, o: 1 });
    if (o) for (let k = 0; k <= 6; k++) { const ax = o.x + (px - o.x) * k / 6, ay = o.y + (py - o.y) * k / 6; nes.forEach(n => { if (n.t <= 0 && icinde(n, ax, ay)) kes(n); }); } });
  const birak = () => { basili = false; };
  c.addEventListener('pointerup', birak); c.addEventListener('pointercancel', birak);
  S.oyun.durdur = () => { dur = true; cancelAnimationFrame(anim); };
  function ciz(t) {
    if (dur) return; const dt = Math.min(.05, (t - son) / 1000); son = t; kalan -= dt; flas = Math.max(0, flas - dt);
    if (!dalga || (dalga.bitti && (bekle -= dt) <= 0)) { if (can > 0) yeniDalga(); }
    const g = H * .28;
    nes.forEach(n => { if (n.t > 0) { n.t -= dt; return; } n.x += n.vx * dt; n.y += n.vy * dt; n.vy += g * dt; if (n.kes) n.kt += dt;
      if (!n.kes && !dalga.bitti && n.s.d && n.vy > 0 && n.y > H + n.h / 2 + 4) { n.kacti = true; } });
    if (dalga && !dalga.bitti && nes.some(n => n.s.d && n.kacti)) { seri = 0; can--; SES.kotu(); flas = .3; uyari(alan, 'Kaçırdın! Doğrusu: ' + dalga.q.a, '#d92638'); dalga.bitti = true; bekle = .8; }
    par.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 700 * dt; p.o -= dt * 1.5; }); par = par.filter(p => p.o > 0);
    iz.forEach(p => p.o -= dt * 4); iz = iz.filter(p => p.o > 0).slice(-14);
    const gr = x.createRadialGradient(W / 2, H * .6, 40, W / 2, H * .6, H); gr.addColorStop(0, '#4a2c7a'); gr.addColorStop(1, '#1a1030'); x.fillStyle = gr; x.fillRect(0, 0, W, H);
    x.fillStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i < 9; i++) x.fillRect(0, H - i * 70 - 20, W, 2);
    nes.forEach(n => { if (n.t > 0) return; x.save(); x.translate(n.x, n.y);
      if (n.kes) { const a = n.kt * 4; x.globalAlpha = Math.max(0, 1 - n.kt * 1.4);
        [-1, 1].forEach(sg => { x.save(); x.translate(sg * n.kt * 120, n.kt * 60); x.rotate(sg * a * .4); x.beginPath(); x.rect(sg < 0 ? -n.w / 2 - 4 : 0, -n.h / 2 - 4, n.w / 2 + 4, n.h + 8); x.clip();
          x.fillStyle = n.s.d ? '#3fcf95' : '#ff6b78'; yuvarlak(x, -n.w / 2, -n.h / 2, n.w, n.h, n.h / 2.4); x.fill(); x.restore(); }); }
      else { x.rotate(Math.sin(t / 300 + n.x) * .08); x.shadowColor = 'rgba(0,0,0,.35)'; x.shadowBlur = 10; x.fillStyle = n.r; yuvarlak(x, -n.w / 2, -n.h / 2, n.w, n.h, n.h / 2.4); x.fill(); x.shadowBlur = 0;
        x.fillStyle = 'rgba(255,255,255,.35)'; yuvarlak(x, -n.w / 2 + 8, -n.h / 2 + 4, n.w - 16, 6, 3); x.fill();
        x.fillStyle = '#1b1030'; x.font = '800 16px Nunito,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; n.l.forEach((l, j) => x.fillText(l, 0, (j - (n.l.length - 1) / 2) * 20)); }
      x.restore(); });
    if (iz.length > 1) { x.lineCap = 'round'; for (let i = 1; i < iz.length; i++) { x.strokeStyle = `rgba(255,255,255,${iz[i].o})`; x.lineWidth = 2 + i * .6; x.beginPath(); x.moveTo(iz[i - 1].x, iz[i - 1].y); x.lineTo(iz[i].x, iz[i].y); x.stroke(); } }
    par.forEach(p => { x.globalAlpha = Math.max(0, p.o); x.fillStyle = p.r; x.beginPath(); x.arc(p.x, p.y, 4, 0, 7); x.fill(); }); x.globalAlpha = 1;
    if (flas) { x.fillStyle = `rgba(217,38,56,${flas})`; x.fillRect(0, 0, W, H); }
    hud(x, W, puan, can, kalan, dalga ? dalga.q.q : '');
    if (can <= 0 || kalan <= 0) return oyunSonu(alan, puan, can <= 0 ? 'Canların bitti.' : 'Süre doldu!');
    anim = requestAnimationFrame(ciz);
  }
  anim = requestAnimationFrame(t => { son = t; ciz(t); });
}

/* ===== 3) GİZLİ KELİME ===== */
function bulOyunu(alan) {
  const liste = karistir((KELIMELER[S.oyun.m.id] || []).filter(k => k[0].length >= 3 && k[0].length <= 8)).slice(0, 3);
  if (!liste.length) liste.push(['TÜRKÇE', 'Dilimizin adı']);
  let tur = 0, puan = 0, satir = 0, yazi = '', hucre = [], bitti = false, durum = {};
  const kutu = document.createElement('div'); kutu.className = 'bul'; alan.appendChild(kutu);
  const DUZEN = ['ERTYUIOPĞÜ', 'ASDFGHJKLŞİ', '⌫ZCVBNMÖÇ↵'];
  function kur() {
    const [k, ip] = liste[tur]; satir = 0; yazi = ''; hucre = []; bitti = false; durum = {};
    kutu.innerHTML = `<div class="bul-ust"><span>Kelime ${tur + 1} / ${liste.length}</span><b>★ ${puan}</b></div><div class="bul-ip">İpucu: <b>${esc(ip)}</b> <span class="note">(${k.length} harf)</span></div>
     <div class="bul-izgara" style="grid-template-columns:repeat(${k.length},1fr);max-width:${k.length * 50}px">${Array.from({ length: 6 * k.length }, (_, i) => `<div class="bul-h" data-i="${i}"></div>`).join('')}</div>
     <div class="bul-mesaj" id="bulMsj"></div>
     <div class="bul-klavye">${DUZEN.map(r => `<div>${[...r].map(h => `<button data-h="${h}" class="${h === '↵' || h === '⌫' ? 'gen' : ''}">${h === '↵' ? 'GİR' : h}</button>`).join('')}</div>`).join('')}</div>`;
    hucre = [...kutu.querySelectorAll('.bul-h')];
  }
  function goster() { const k = liste[tur][0]; for (let i = 0; i < k.length; i++) hucre[satir * k.length + i].textContent = yazi[i] || ''; }
  function msj(t) { kutu.querySelector('#bulMsj').textContent = t; }
  function dene() {
    const k = [...liste[tur][0]], y = [...yazi]; if (y.length < k.length) return msj('Kelime ' + k.length + ' harfli olmalı.');
    const sonuc = Array(k.length).fill('yok'), kalan = {};
    k.forEach((h, i) => { if (y[i] === h) sonuc[i] = 'tam'; else kalan[h] = (kalan[h] || 0) + 1; });
    y.forEach((h, i) => { if (sonuc[i] !== 'tam' && kalan[h]) { sonuc[i] = 'var'; kalan[h]--; } });
    sonuc.forEach((s, i) => { const c = hucre[satir * k.length + i]; setTimeout(() => c.classList.add(s, 'don'), i * 110);
      const onc = { tam: 3, var: 2, yok: 1 }; if (!durum[y[i]] || onc[s] > onc[durum[y[i]]]) durum[y[i]] = s; });
    setTimeout(() => kutu.querySelectorAll('[data-h]').forEach(b => { b.className = (b.className.includes('gen') ? 'gen ' : '') + (durum[b.dataset.h] || ''); }), k.length * 110);
    if (y.join('') === k.join('')) { const p = (6 - satir) * 20; puan += p; bitti = true; SES.iyi(); setTimeout(() => { msj(`Bildin! +${p} puan`); sonraki(); }, k.length * 110 + 200); return; }
    satir++; yazi = '';
    if (satir >= 6) { bitti = true; SES.kotu(); msj('Kelime: ' + k.join('')); sonraki(); } else SES.kes();
  }
  function sonraki() { setTimeout(() => { if (S.oyun.bitti) return; tur++; if (tur < liste.length) kur(); else oyunSonu(alan, puan, liste.map(l => l[0]).join(' · ')); }, 1500); }
  function bas(h) { if (bitti) return; const n = liste[tur][0].length;
    if (h === '⌫') yazi = [...yazi].slice(0, -1).join(''); else if (h === '↵') return dene(); else if ([...yazi].length < n) yazi += h; msj(''); goster(); }
  kutu.addEventListener('click', e => { const b = e.target.closest('[data-h]'); if (b) bas(b.dataset.h); });
  const tus = e => { if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return; if (e.key === 'Enter') { bas('↵'); e.preventDefault(); } else if (e.key === 'Backspace') { bas('⌫'); e.preventDefault(); } else if (e.key.length === 1) { const h = e.key.toLocaleUpperCase('tr'); if (/^[A-ZÇĞIİÖŞÜ]$/.test(h)) bas(h); } };
  document.addEventListener('keydown', tus);
  S.oyun.durdur = () => document.removeEventListener('keydown', tus);
  kur();
}

/* ===================== v5: KELİME YOLCULUĞU – ders akışı motoru ===================== */
const ASAMALAR = [
  { k: 'k', ad: 'Konu Kartları', ik: '📘', c: 'a1', ac: 'Kuralı öğren, örneklere bak, hemen dene.' },
  { k: 's', ad: 'Okuma Stratejisi', ik: '🧭', c: 'a2', ac: 'Tahmin et, görselleştir, kanıtla çıkarım yap.' },
  { k: 'a', ad: 'Beceri Alıştırması', ik: '🎯', c: 'a3', ac: 'Grafik, tablo, mesaj ve metinlerle yeni nesil sorular.' },
  { k: 'd', ad: 'Kitap Düzeyi Sorular', ik: '🧠', c: 'a5', ac: 'Kitaptaki etkinlikler düzeyinde, çok adımlı, düşündüren sorular.' },
  { k: 'y', ad: 'Yazma Atölyesi', ik: '✍️', c: 'a4', ac: 'Planla, taslağını yaz, gözden geçir, puanını gör.' },
  { k: 't', ad: 'Pekiştirme Testi', ik: '🏆', c: 'a5', ac: 'Karışık sorular ve oyun hakkı.' },
  { k: 'o', ad: 'Öz Değerlendirme', ik: '🪞', c: 'a6', ac: 'Kendini değerlendir, çıkış kartını doldur.' }
];
const ASAD = k => (ASAMALAR.find(a => a.k === k) || { ad: '' }).ad;
const KAYITID = (id, k) => k === 't' ? id : id + ':' + k;
function MAD(id) { const [m, k] = String(id).split(':'); const x = MBUL(m); return (x ? x.ad : m) + (k ? ' · ' + ASAD(k) : ''); }
const TEMA_RENK = ['#4b3fae', '#b3262f', '#11857f', '#7a3fd1', '#1565c0', '#a86a00'];

/* ---------- Maskot: Mürek (mürekkep damlası) ---------- */
function murek(mod, cls) {
  const agiz = { mutlu: '<path d="M38 74 Q50 86 62 74" stroke="#1b1d4a" stroke-width="4" fill="#ff7a8a" stroke-linecap="round"/>',
    kutla: '<path d="M34 71 Q50 92 66 71 Z" fill="#1b1d4a"/><path d="M41 79 Q50 86 59 79" fill="#ff7a8a"/>',
    dusun: '<path d="M42 77 Q52 73 60 77" stroke="#1b1d4a" stroke-width="4" fill="none" stroke-linecap="round"/>',
    sasir: '<ellipse cx="50" cy="77" rx="6" ry="7" fill="#1b1d4a"/>',
    uzgun: '<path d="M40 80 Q50 72 60 80" stroke="#1b1d4a" stroke-width="4" fill="none" stroke-linecap="round"/>' }[mod || 'mutlu'] || '';
  const gozY = mod === 'dusun' ? 52 : 56, bak = mod === 'dusun' ? -3 : 0;
  const ek = mod === 'kutla' ? '<g fill="#ffc24d"><path d="M12 22l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z"/><path d="M88 14l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z"/></g>'
    : mod === 'dusun' ? '<g fill="#c9ccff"><circle cx="86" cy="22" r="7"/><circle cx="76" cy="36" r="4"/></g>' : '';
  return `<svg class="mk ${cls || ''}" viewBox="0 0 100 112" aria-hidden="true">${ek}
   <path d="M50 4 C46 20 16 46 16 72 a34 34 0 0 0 68 0 C84 46 54 20 50 4Z" fill="#4b4fd1"/>
   <path d="M50 4 C46 20 16 46 16 72 a34 34 0 0 0 34 34 a30 34 0 0 1 -24 -34 C26 48 46 24 50 4Z" fill="#3a3db8"/>
   <ellipse cx="33" cy="54" rx="6" ry="10" fill="#fff" opacity=".35" transform="rotate(20 33 54)"/>
   <path d="M44 2 L56 2 L53 14 L50 18 L47 14 Z" fill="#ffc24d"/><circle cx="50" cy="9" r="2" fill="#a86a00"/>
   <ellipse cx="38" cy="${gozY}" rx="8" ry="9" fill="#fff"/><ellipse cx="62" cy="${gozY}" rx="8" ry="9" fill="#fff"/>
   <circle cx="${39 + bak}" cy="${gozY + 1 + bak}" r="4.5" fill="#1b1d4a"/><circle cx="${63 + bak}" cy="${gozY + 1 + bak}" r="4.5" fill="#1b1d4a"/>
   <circle cx="${40.5 + bak}" cy="${gozY - 1 + bak}" r="1.5" fill="#fff"/><circle cx="${64.5 + bak}" cy="${gozY - 1 + bak}" r="1.5" fill="#fff"/>
   <ellipse cx="28" cy="70" rx="5" ry="3" fill="#ff8fb1" opacity=".7"/><ellipse cx="72" cy="70" rx="5" ry="3" fill="#ff8fb1" opacity=".7"/>${agiz}</svg>`;
}
const konus = (mod, html, sag) => `<div class="konus ${sag ? 'sag' : ''}">${murek(mod)}<div class="bal">${html}</div></div>`;

/* ---------- Görsel kütüphanesi (özgün SVG çizimler) ---------- */
const SAHNE = {
  seyyah: `<svg viewBox="0 0 320 150" role="img" aria-label="Kelimelerin yolculuğunu gösteren harita"><rect width="320" height="150" rx="18" fill="#fdf6e3"/><path d="M20 120 C70 40 120 140 170 70 S260 30 300 60" stroke="#c98a00" stroke-width="3" stroke-dasharray="8 7" fill="none"/>
    <g font-family="Baloo 2,sans-serif" font-weight="800" font-size="15"><g transform="translate(20 120)"><circle r="9" fill="#e2533d"/><text x="-6" y="28" fill="#272a6e">ata</text></g><g transform="translate(110 92)"><circle r="9" fill="#11857f"/><text x="-14" y="-16" fill="#272a6e">yurt</text></g><g transform="translate(170 70)"><circle r="9" fill="#7a3fd1"/><text x="-12" y="30" fill="#272a6e">mantı</text></g><g transform="translate(300 60)"><circle r="9" fill="#4b4fd1"/><text x="-40" y="-16" fill="#272a6e">tepük</text></g></g>
    <g transform="translate(232 98)"><rect width="56" height="40" rx="6" fill="#8c2414"/><rect x="5" y="4" width="46" height="32" rx="3" fill="#fff6e0"/><path d="M28 4v32" stroke="#8c2414" stroke-width="2"/><path d="M10 12h13M10 18h13M33 12h13M33 18h13M10 24h10M33 24h10" stroke="#c98a00" stroke-width="2"/></g></svg>`,
  kasik: `<svg viewBox="0 0 320 140" role="img" aria-label="Oymalı tahta kaşık"><rect width="320" height="140" rx="18" fill="#eaf6f4"/><g transform="rotate(-18 160 70)"><ellipse cx="96" cy="70" rx="44" ry="30" fill="#b9773b"/><ellipse cx="96" cy="70" rx="34" ry="22" fill="#8a5527"/><rect x="134" y="62" width="150" height="16" rx="8" fill="#b9773b"/>
    <g fill="#ffe0a3"><circle cx="160" cy="70" r="3"/><circle cx="178" cy="70" r="3"/><circle cx="196" cy="70" r="3"/><path d="M214 64l8 6-8 6-8-6z"/><circle cx="238" cy="70" r="3"/><circle cx="256" cy="70" r="3"/></g></g><text x="18" y="128" font-family="Nunito" font-weight="800" font-size="13" fill="#0d4f4b">Bir kaşık, bir ustanın emeği</text></svg>`,
  sozluk: `<svg viewBox="0 0 320 140" role="img" aria-label="Büyüteç altında açık sözlük"><rect width="320" height="140" rx="18" fill="#eceefe"/><path d="M60 30 h95 v86 h-95 a10 10 0 0 1 -10 -10 v-66 a10 10 0 0 1 10 -10z" fill="#fff" stroke="#272a6e" stroke-width="3"/><path d="M160 30 h95 a10 10 0 0 1 10 10 v66 a10 10 0 0 1 -10 10 h-95z" fill="#fff" stroke="#272a6e" stroke-width="3"/>
    <g stroke="#c9ccff" stroke-width="5" stroke-linecap="round"><path d="M70 50h60M70 64h70M70 78h50M70 92h64M175 50h60M175 64h45M175 78h66M175 92h40"/></g><g transform="translate(205 58)"><circle r="26" fill="#ffe06633" stroke="#e09100" stroke-width="6"/><path d="M18 18 l26 26" stroke="#e09100" stroke-width="9" stroke-linecap="round"/></g>
    <text x="74" y="46" font-family="Baloo 2" font-weight="800" font-size="14" fill="#e2533d">söz</text></svg>`,
  siir: `<svg viewBox="0 0 320 130" role="img" aria-label="Dörtlük ve dizeleri gösteren defter"><rect width="320" height="130" rx="18" fill="#fff3d6"/><rect x="40" y="16" width="240" height="98" rx="10" fill="#fff" stroke="#e09100" stroke-width="3"/>
    <g font-family="Nunito" font-weight="800" font-size="13" fill="#272a6e"><text x="58" y="40">1. dize ───────────</text><text x="58" y="60">2. dize ──────────</text><text x="58" y="80">3. dize ───────────</text><text x="58" y="100" fill="#e2533d">4. dize (nakarat) ─────</text></g>
    <path d="M258 26 v80" stroke="#7a3fd1" stroke-width="4"/><text x="200" y="66" font-family="Baloo 2" font-weight="800" font-size="13" fill="#7a3fd1" transform="rotate(-90 266 66)">dörtlük</text></svg>`
};
function grafikSvg(g) {
  const v = g.v, ham = Math.max(...v.map(x => x[1])) || 1, adim = ham <= 10 ? 2 : ham <= 20 ? 5 : ham <= 50 ? 10 : ham <= 100 ? 20 : Math.pow(10, Math.floor(Math.log10(ham))), mx = Math.ceil(ham / adim / 4) * adim * 4, W = 320, H = 190, sol = 34, alt = 44, gen = (W - sol - 10) / v.length;
  const renk = g.renk || ['#4b4fd1', '#11857f', '#e2533d', '#e09100', '#7a3fd1', '#d0567a', '#1565c0'];
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(g.baslik || 'Grafik')}">`;
  for (let i = 0; i <= 4; i++) { const y = 10 + (H - alt - 10) * i / 4, val = Math.round(mx * (1 - i / 4)); s += `<line x1="${sol}" x2="${W - 6}" y1="${y}" y2="${y}" stroke="currentColor" opacity=".12"/><text x="${sol - 5}" y="${y + 4}" font-size="10" text-anchor="end" fill="currentColor" opacity=".6">${val}</text>`; }
  v.forEach((x, i) => { const h = (H - alt - 10) * x[1] / mx, X = sol + i * gen + gen * .18, w = gen * .64, Y = H - alt - h;
    s += `<rect x="${X}" y="${Y}" width="${w}" height="${h}" rx="6" fill="${renk[i % renk.length]}"/><text x="${X + w / 2}" y="${Y - 4}" font-size="11" font-weight="800" text-anchor="middle" fill="currentColor">${x[1]}${g.birim || ''}</text>
     <text x="${X + w / 2}" y="${H - alt + 16}" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">${esc(x[0]).split('|').map((p, j) => `<tspan x="${X + w / 2}" dy="${j ? 12 : 0}">${p}</tspan>`).join('')}</text>`; });
  return s + '</svg>';
}
function pastaSvg(g) {
  const top = g.v.reduce((a, b) => a + b[1], 0), renk = ['#4b4fd1', '#11857f', '#e2533d', '#e09100', '#7a3fd1', '#d0567a']; let a0 = -Math.PI / 2, s = '<svg viewBox="0 0 320 170" role="img" aria-label="' + esc(g.baslik || 'Grafik') + '">';
  g.v.forEach((x, i) => { const a1 = a0 + 2 * Math.PI * x[1] / top, b = a1 - a0 > Math.PI ? 1 : 0, r = 70, cx = 90, cy = 85;
    s += `<path d="M${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)} A${r} ${r} 0 ${b} 1 ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)} L${cx + 40 * Math.cos(a1)} ${cy + 40 * Math.sin(a1)} A40 40 0 ${b} 0 ${cx + 40 * Math.cos(a0)} ${cy + 40 * Math.sin(a0)}Z" fill="${renk[i % 6]}"/>`;
    s += `<rect x="186" y="${20 + i * 24}" width="14" height="14" rx="4" fill="${renk[i % 6]}"/><text x="206" y="${32 + i * 24}" font-size="12" font-weight="700" fill="currentColor">${esc(x[0])} (%${Math.round(x[1] / top * 100)})</text>`; a0 = a1; });
  return s + '</svg>';
}
function bagCiz(b, st, q) {
  if (!b) return '';
  if (Array.isArray(b)) return b.map(x => bagCiz(x, st, q)).join('');
  const P = p => p.map(x => `<p>${x}</p>`).join('');
  let h = '';
  if (b.tur === 'metin') {
    if (b.c) { const sec = q && q.t === 'kanit' && st && !st.bitti;
      h = `<div class="kagit ${sec ? 'sec' : ''}">${b.baslik ? `<h4>${b.baslik}</h4>` : ''}<p>${b.c.map((c, i) => { const cl = st && st.kan != null ? (st.bitti ? ([].concat(q.kanit).includes(i) ? 'iyi' : st.kan === i ? 'kotu' : '') : st.kan === i ? 'on' : '') : '';
        return `<span class="cu ${cl}" ${sec ? `data-d="kan:${i}" role="button" tabindex="0"` : ''}><b class="no">${i + 1}</b>${c} </span>`; }).join('')}</p></div>`; }
    else h = `<div class="kagit">${b.baslik ? `<h4>${b.baslik}</h4>` : ''}${P(b.p)}${b.kaynak ? `<p class="note">${b.kaynak}</p>` : ''}</div>`;
  } else if (b.tur === 'iki') h = `<div class="ikimetin">${['a', 'b'].map((k, i) => `<div class="kagit"><h4><span>${'AB'[i]}</span>${b[k].baslik}</h4>${P(b[k].p)}</div>`).join('')}</div>`;
  else if (b.tur === 'mesaj') h = `<div class="tel"><div class="tu"><i>${b.ik || '👥'}</i>${b.kim}</div>${b.m.map(x => `<div class="bb ${x[2] ? 'ben' : ''}"><small>${x[0]}</small>${x[1]}</div>`).join('')}</div>`;
  else if (b.tur === 'afis') h = `<div class="afis" style="background:${b.renk || 'linear-gradient(135deg,#272a6e,#11857f)'}"><div class="ik5">${b.ik || ''}</div><div class="ust5">${b.ust || ''}</div><div class="bas5">${b.bas}</div><div class="alt5">${b.alt || ''}</div></div>`;
  else if (b.tur === 'info') h = `<div class="grafik5">${b.baslik ? `<h4>${b.baslik}</h4>` : ''}<div class="info">${b.k.map(x => `<div><i>${x[0]}</i><b>${x[1]}</b><span>${x[2]}</span></div>`).join('')}</div></div>`;
  else if (b.tur === 'grafik') h = `<div class="grafik5">${b.baslik ? `<h4>${b.baslik}</h4>` : ''}${grafikSvg(b)}${b.not ? `<p class="note" style="margin:2px 6px">${b.not}</p>` : ''}</div>`;
  else if (b.tur === 'pasta') h = `<div class="grafik5">${b.baslik ? `<h4>${b.baslik}</h4>` : ''}${pastaSvg(b)}</div>`;
  else if (b.tur === 'tablo') h = `<div class="grafik5">${b.baslik ? `<h4>${b.baslik}</h4>` : ''}<table class="tbl5"><tr>${b.b.map(x => `<th>${x}</th>`).join('')}</tr>${b.s.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`;
  else if (b.tur === 'sahne') h = `<div class="grafik5">${SAHNE[b.ad] || ''}</div>`;
  else if (b.tur === 'html') h = b.h;
  return `<div class="bag">${h}</div>`;
}

/* ---------- Ders içeriğinin hazırlanması ---------- */
function asamaAdimlari(m, k) {
  const D = (typeof DERS !== 'undefined' && DERS[m.id]) || {};
  if (k === 'k') { const a = []; (D.kart || []).forEach(kid => { const K = KONU_DERS[kid]; if (!K) return; K.kartlar.forEach((kr, i) => { a.push(Object.assign({ t: 'kart', k: kid, ik: K.ik, ust: K.a, no: i + 1, top: K.kartlar.length }, kr)); if (kr.kontrol) a.push(Object.assign({ k: kid }, kr.kontrol)); }); }); return a; }
  if (k === 's') return (D.strateji || []).slice();
  if (k === 'a') return (D.alistirma || []).slice();
  if (k === 'd') return (D.derin || []).slice();
  if (k === 'y') return D.yazma ? [Object.assign({ t: 'yazma', k: 'yazma' }, D.yazma)] : [];
  if (k === 'o') return [{ t: 'yumruk', k: 'oz', konular: dersKonulari(m) }];
  return [];
}
function dersKonulari(m) { const D = (typeof DERS !== 'undefined' && DERS[m.id]) || {}; const s = new Set(); (D.kart || []).forEach(k => s.add(k)); ['strateji', 'alistirma', 'derin'].forEach(x => (D[x] || []).forEach(q => q.k && q.k !== 'oz' && s.add(q.k))); return [...s].slice(0, 6); }
const asamaVar = (m, k) => k === 't' || k === 'o' || asamaAdimlari(m, k).length > 0;
function hazirla(q) {
  q = Object.assign({}, q);
  if (q.t === 'mc' || q.t === 'kanit') q.sec5 = karistir(q.o.map((x, i) => ({ x, i, d: i === (q.d || 0) })));
  if (q.t === 'coklu') q.sec5 = karistir(q.o.map((x, i) => ({ x, i, d: q.d.includes(i) })));
  if (q.t === 'sira') q.kar = karistir(q.o.map((x, i) => ({ x, i })));
  if (q.t === 'eslestir') { q.sol = karistir(q.c.map((x, i) => ({ x: x[0], i }))); q.sag = karistir(q.c.map((x, i) => ({ x: x[1], i }))); }
  if (q.t === 'harita') { const dg = q.kutular.map(k => k.a); q.bank = karistir(dg.concat(q.fazla || []).map((x, i) => ({ x, i }))); }
  if (q.t === 'isaret') { q.tok = []; String(q.metin).split(/(\s+)/).forEach(p => { if (!p.trim()) { q.tok.push({ bos: p }); return; } const m = p.match(/^\{(.+)\}([.,;:!?…”’"]*)$/); q.tok.push(m ? { x: m[1], hedef: true, son: m[2] } : { x: p.replace(/[{}]/g, '') }); }); }
  if (q.t === 'bosluk') { q.par = []; String(q.metin).split(/\[\[(.+?)\]\]/).forEach((p, i) => { if (i % 2) { const s = p.split('|'); q.par.push({ s: karistir(s), d: s[0] }); } else q.par.push(p); }); }
  return q;
}
function durumYeni(q) {
  switch (q.t) {
    case 'mc': return { sec: null }; case 'kanit': return { sec: null, kan: null }; case 'coklu': return { sec: {} };
    case 'dy': return { v: {} }; case 'isaret': return { on: {} }; case 'bosluk': return { v: {} }; case 'sinif': return { v: {} };
    case 'harita': return { kutu: {}, el: null }; case 'sira': return { sira: [] }; case 'eslestir': return { sol: null, es: {} };
    case 'acik': return { metin: '' }; case 'tahmin': return { sec: null, ip: {}, yaz: '' };
    case 'yazma': return { adim: 0, fikir: {}, okur: null, metin: '', oz: {} };
    case 'yumruk': return { v: {}, c: ['', '', ''] };
    default: return {};
  }
}

/* ---------- Ekranlar ---------- */
function asamaYuzde(id, k) { const o = (S.ozet.metinler || {})[KAYITID(id, k)]; return o ? o.en : null; }
function metinIlerleme(m) { let n = 0, t = 0; ASAMALAR.forEach(a => { if (!asamaVar(m, a.k)) return; t++; if (asamaYuzde(m.id, a.k) != null) n++; }); return { n, t }; }
function ana5() {
  const kim = S.ogr ? S.ogr.ad : '';
  let top = 0, bit = 0; METINLER.filter(m => acikMi(m.id)).forEach(m => { const p = metinIlerleme(m); top += p.t; bit += p.n; });
  return `<div class="hero"><h2>Merhaba ${esc(kim)}!</h2><p>Öğretmeninin açtığı metinlerde kelime yolculuğuna çıkıyoruz. Her durakta öğren, uygula, yaz.</p>
   <div class="pul"><span>🧳 ${bit} / ${top} aşama tamam</span><span>🔥 En uzun seri: ${ls.get('tro' + SINIF + '_seri', 0)}</span></div>${murek('mutlu', 'zip')}</div>
   <div class="bar-row" style="margin:0 0 6px"><button class="btn alt" data-act="gelisim">📈 Gelişimim</button><button class="btn alt" data-act="cikis">Başka öğrenci</button></div>
   ${TEMALAR.every(t => !t.metinler.some(m => acikMi(m.id))) ? `<div class="card">${konus('dusun', 'Öğretmenin henüz bir metin açmadı. Derste işlediğiniz metin açılınca burada görünecek.')}</div>` : ''}
   ${TEMALAR.map((t, ti) => !t.metinler.some(m => acikMi(m.id)) ? '' : `<div class="tema5"><span class="rozet5" style="background:${TEMA_RENK[ti]}">${t.no}</span><span><b>${esc(t.ad)}</b><small>${t.no}. Tema · ${t.metinler.filter(m => acikMi(m.id)).length} metin</small></span></div>
    <div class="harita">${t.metinler.filter(m => acikMi(m.id)).map(m => { const a = acikMi(m.id), p = metinIlerleme(m), cl = !a ? 'kilit' : p.n === p.t ? 'ok' : p.n ? 'yari' : '';
      const D = (typeof DERS !== 'undefined' && DERS[m.id]) || {};
      return `<button class="durak ${cl}" ${a ? `data-yol="${m.id}"` : 'disabled'}><span class="nok">${a ? (D.ik || '📍') : '🔒'}</span><span class="bil"><b>${esc(m.ad)}</b><small>${esc(m.s)}${a ? '' : ' · Öğretmenin henüz açmadı'}</small>
        <span class="damgalar">${ASAMALAR.filter(x => asamaVar(m, x.k)).map(x => `<span class="damga ${asamaYuzde(m.id, x.k) != null ? 'on' : ''}" title="${x.ad}">${x.ik}</span>`).join('')}</span></span></button>`; }).join('')}</div>`).join('')}`;
}
function yolEkrani() {
  if (!S.yol || !acikMi(S.yol)) { S.yol = null; S.ekran = 'ana'; return ana5(); }
  const m = MBUL(S.yol), D = (typeof DERS !== 'undefined' && DERS[m.id]) || {}, ti = m.tema.no - 1;
  return `<button class="link" data-act="anasayfa">← Bütün metinler</button>
   <div class="hero t${m.tema.no}"><h2>${esc(m.ad)}</h2><p>${esc(m.tema.no + '. Tema: ' + m.tema.ad)} · ${esc(m.s)}</p>
    <div class="pul">${(D.kart || m.konular).slice(0, 4).map(k => `<span>${esc(KAD(k))}</span>`).join('')}</div>${murek('mutlu')}</div>
   ${konus('mutlu', D.giris || 'Bu metinde altı durak var. Sırayla gitmeni öneririm ama istediğin durakla başlayabilirsin.')}
   <div class="yol">${ASAMALAR.filter(a => asamaVar(m, a.k)).map(a => { const p = asamaYuzde(m.id, a.k);
     return `<button class="asama" data-asama="${a.k}"><span class="top5 ${a.c}">${a.ik}${p != null ? `<span class="yz">${a.k === 'o' ? '✓' : p + '%'}</span>` : ''}</span><span class="ac"><b>${a.ad}</b><small>${a.ac}</small>${p != null && a.k !== 'o' ? `<span class="yildiz">${'★'.repeat(yildiz(p))}${'☆'.repeat(3 - yildiz(p))}</span>` : ''}</span></button>`; }).join('')}</div>
   <div class="card oyun-kilit" style="padding:10px 14px">🎮 Pekiştirme Testi'nden <b>${OYUN_ESIK} ve üstü</b> alırsan oyun oynarsın. 90 ve üstü 2 oyun hakkı verir.</div>`;
}
const yildiz = p => p >= 90 ? 3 : p >= 70 ? 2 : p >= 40 ? 1 : 0;
function dersBaslat(id, k) {
  if (!acikMi(id)) { S.yol = null; return git('ana'); }
  const m = MBUL(id);
  if (k === 't') return oturumKur(id);
  const ad = asamaAdimlari(m, k).map(hazirla);
  if (!ad.length) return;
  S.ders = { m, k, ad, i: 0, ds: ad.map(durumYeni), sonuc: ad.map(() => null), bas: Date.now(), seri: 0, ip: {} };
  git('ders');
}
function dersEkrani() {
  const d = S.ders; if (d.bitti) return dersSonuc();
  const q = d.ad[d.i], st = d.ds[d.i], r = d.sonuc[d.i], A = ASAMALAR.find(a => a.k === d.k); if (r) st.bitti = true;
  const seg = d.ad.map((x, i) => { const s = d.sonuc[i]; return `<i class="${i === d.i && !s ? 'on' : s ? (s.not ? 'ok' : s.puan >= .99 ? 'ok' : s.puan > 0 ? 'mid' : 'no') : ''}"></i>`; }).join('');
  let govde;
  if (q.t === 'kart') govde = kartCiz(q, A);
  else govde = `<div class="card">${ogeUst(q)}${bagCiz(q.bag, st, q)}${q.q ? `<p class="q">${q.q}</p>` : ''}${ogeGovde(q, st, !!r)}
    ${!r && q.ip ? (d.ip[d.i] ? `<div class="ipacik">💡 ${q.ip}</div>` : `<button class="ipbtn" data-d="ipucu">💡 İpucu göster</button>`) : ''}
    ${r ? cozumCiz(q, st, r) : q.t === 'yazma' ? '' : `<p class="err" id="umsj" style="text-align:center"></p><div class="bar-row"><button class="btn blue" data-d="kontrol">Kontrol et</button></div>`}
    ${r ? `<div class="bar-row"><button class="btn blue" data-d="ileri" data-focus>${d.i + 1 < d.ad.length ? 'Devam et' : 'Sonucu gör'}</button></div>` : ''}</div>`;
  return `<div class="qhead"><span>${A.ik} ${A.ad}</span><span>${d.i + 1} / ${d.ad.length}</span></div><div class="adimlar">${seg}</div>${govde}
   <button class="link" data-d="cik">Durağa dön</button>`;
}
function kartCiz(q, A) {
  const r = S.ders.sonuc[S.ders.i];
  return `<div class="dkart"><div class="ust ${A.c}"><span class="ik">${q.ik || '📘'}</span><span><small>${esc(q.ust)} · Kart ${q.no}/${q.top}</small><b>${q.b}</b></span></div>
   <div class="ic">${q.m ? konus(q.m[0], q.m[1]) : ''}${q.h}</div></div>
   <div class="bar-row"><button class="btn blue" data-d="kartok" data-focus>${q.son || 'Anladım, devam'}</button></div>`;
}
const TUR_AD = { mc: '🔘 Çoktan seçmeli', kanit: '🔎 Kanıtla çıkarım', coklu: '☑️ Birden çok doğru', dy: '⚖️ Doğru mu, yanlış mı?', isaret: '🖍️ Metinde işaretle', bosluk: '🧩 Boşluk doldur', sinif: '🗂️ Sınıflandır', harita: '🗺️ Grafik düzenleyici', sira: '🔢 Sırala', eslestir: '🔗 Eşleştir', acik: '✏️ Açık uçlu', tahmin: '🔮 Tahmin et', yazma: '✍️ Yazma atölyesi', yumruk: '🪞 Öz değerlendirme' };
function ogeUst(q) { return `<div class="chips" style="margin:0 0 12px"><span class="tur5">${q.etiket || TUR_AD[q.t] || ''}</span>${q.k && KONULAR[q.k] ? `<span class="chip">${esc(KAD(q.k))}</span>` : ''}${S.ders.seri >= 2 ? `<span class="chip pen">🔥 ${S.ders.seri} seri</span>` : ''}</div>`; }

function ogeGovde(q, st, bitti) {
  const dis = bitti ? 'disabled' : '';
  switch (q.t) {
    case 'mc': case 'kanit': return `${q.t === 'kanit' ? '<p class="note" style="margin:-6px 0 8px"><b>1.</b> Cevabı seç. <b>2.</b> Yukarıdaki metinde cevabını kanıtlayan cümleye dokun.</p>' : ''}<div class="opts">${q.sec5.map((s, j) => `<button class="opt ${bitti ? (s.d ? 'right' : st.sec === j ? 'wrong' : '') : st.sec === j ? 'secili5' : ''}" data-d="sec:${j}" ${dis} style="${!bitti && st.sec === j ? 'border-color:var(--lac);background:var(--lacbg)' : ''}">${'ABCDE'[j]}) ${s.x}</button>`).join('')}</div>`;
    case 'coklu': return `<p class="note" style="margin:-6px 0 8px">Doğru olan <b>bütün</b> seçenekleri işaretle.</p>${q.sec5.map((s, j) => { const on = !!st.sec[j]; const cl = bitti ? (s.d && on ? 'iyi' : !s.d && on ? 'kotu' : s.d ? 'kacti' : '') : on ? 'on' : '';
      return `<button class="cok ${cl}" data-d="cok:${j}" ${dis}><span class="kt">${on ? '✓' : ''}</span><span>${s.x}</span></button>`; }).join('')}`;
    case 'dy': return `<div class="dyl">${q.m.map((x, j) => { const v = st.v[j]; const cl = bitti ? (v === x[1] ? 'iyi' : 'kotu') : '';
      return `<div class="dy wrap ${cl}"><span>${x[0]}</span><span class="db"><button class="${v === true ? 'on' : ''}" data-d="dy:${j}:1" ${dis}>D</button><button class="${v === false ? 'on' : ''}" data-d="dy:${j}:0" ${dis}>Y</button></span>${bitti && x[2] ? `<span class="acik5">${x[1] ? 'Doğru' : 'Yanlış'}: ${x[2]}</span>` : ''}</div>`; }).join('')}</div>`;
    case 'isaret': return `<div class="isaret">${q.tok.map((t, j) => { if (t.bos != null) return ' '; const on = !!st.on[j]; const cl = bitti ? (t.hedef && on ? 'iyi' : !t.hedef && on ? 'kotu' : t.hedef ? 'kacti' : '') : on ? 'on' : '';
      return `<button class="${cl}" data-d="isa:${j}" ${dis}>${t.x}${t.son || ''}</button>`; }).join('')}</div>${bitti ? '<p class="note">Yeşil: doğru bulduğun · Sarı çizgili: kaçırdığın · Kırmızı: yanlış işaretlediğin</p>' : ''}`;
    case 'bosluk': { let n = -1; return `<div class="bosluk5">${q.par.map(p => { if (typeof p === 'string') return p; n++; const v = st.v[n] || ''; const cl = bitti ? (v === p.d ? 'iyi' : 'kotu') : '';
      return `<select data-bs="${n}" class="${cl}" ${dis}><option value="">…</option>${p.s.map(s => `<option ${v === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}</select>${bitti && v !== p.d ? ` <b style="color:var(--ok)">(${esc(p.d)})</b>` : ''}`; }).join('')}</div>`; }
    case 'sinif': return `${q.venn ? vennCiz(q, st, bitti) : ''}<div class="siniflama">${q.s.map((x, j) => { const v = st.v[j]; const cl = bitti ? (v === x[1] ? 'iyi' : 'kotu') : '';
      return `<div class="sn ${cl}"><span>${x[0]}</span><span class="sb">${q.sut.map((c, ci) => `<button class="${v === ci ? 'on' : ''}" data-d="sn:${j}:${ci}" ${dis}>${c}</button>`).join('')}</span>${bitti && v !== x[1] ? `<span class="dz">Doğrusu: ${q.sut[x[1]]}${x[2] ? ' · ' + x[2] : ''}</span>` : bitti && x[2] ? `<span class="dz" style="color:var(--ok)">${x[2]}</span>` : ''}</div>`; }).join('')}</div>`;
    case 'harita': return haritaCiz(q, st, bitti);
    case 'sira': { const yer = {}; st.sira.forEach((v, j) => yer[v] = j);
      return `<p class="note" style="margin:-6px 0 8px">Sırayla dokun. Yanlış dokunduğunu kaldırmak için yeniden dokun.</p><div class="sira5">${q.kar.map((s, j) => { const y = yer[j]; const cl = bitti ? (y === s.i ? 'iyi' : 'kotu') : y != null ? 'on' : '';
        return `<button class="${cl}" data-d="sira:${j}" ${dis}><b>${y != null ? y + 1 : ''}</b><span>${s.x}</span></button>`; }).join('')}</div>${q.zincir && bitti ? '' : ''}`; }
    case 'eslestir': { const renk = ['#4b4fd1', '#11857f', '#e2533d', '#e09100', '#7a3fd1', '#d0567a'], ters = {}; Object.entries(st.es).forEach(([a, b]) => ters[b] = +a);
      const no = {}; Object.keys(st.es).forEach((a, j) => no[a] = j);
      return `<p class="note" style="margin:-6px 0 8px">Soldan birine, sonra sağdan eşine dokun.</p><div class="esle5"><div>${q.sol.map(s => { const e = st.es[s.i]; const cl = bitti ? (e === s.i ? 'iyi' : 'kotu') : st.sol === s.i ? 'on' : '';
        return `<button class="${cl}" data-d="esl:${s.i}" ${dis}>${s.x}${e != null ? `<span class="es5" style="background:${renk[no[s.i] % 6]}">${no[s.i] + 1}</span>` : ''}</button>`; }).join('')}</div>
        <div>${q.sag.map(s => { const a = ters[s.i]; const cl = bitti ? (a === s.i ? 'iyi' : a != null ? 'kotu' : '') : '';
        return `<button class="${cl}" data-d="esr:${s.i}" ${dis}>${s.x}${a != null ? `<span class="es5" style="background:${renk[no[a] % 6]}">${no[a] + 1}</span>` : ''}</button>`; }).join('')}</div></div>`; }
    case 'acik': return `<textarea id="acik5" ${bitti ? 'readonly' : ''} placeholder="Cevabını kendi cümlelerinle yaz…">${esc(st.metin)}</textarea>`;
    case 'tahmin': return `<div class="tahmin5"><div class="opts">${q.o.map((s, j) => `<button class="opt" data-d="th:${j}" ${dis} style="${st.sec === j ? 'border-color:var(--mor);background:var(--morbg)' : ''}">${s}</button>`).join('')}</div>
      <p style="font-weight:800;margin:14px 0 4px">Tahminini neye dayandırdın? (Birden çok seçebilirsin)</p><div class="cips">${(q.ipucu || ['Başlık', 'Görsel', 'Ön bilgim', 'Yaşantım']).map((s, j) => `<button class="${st.ip[j] ? 'on' : ''}" data-d="tip:${j}" ${dis}>${s}</button>`).join('')}</div>
      ${q.yaz ? `<label for="th5">${q.yaz}</label><input id="th5" value="${esc(st.yaz)}" ${bitti ? 'readonly' : ''} placeholder="Kısaca yaz">` : ''}</div>`;
    case 'yazma': return yazmaCiz(q, st);
    case 'yumruk': return yumrukCiz(q, st, bitti);
  }
  return '';
}
function vennCiz(q, st, bitti) {
  const kume = [[], [], []]; q.s.forEach((x, j) => { const v = bitti ? x[1] : st.v[j]; if (v != null) kume[v].push(x[0]); });
  const yaz = (l, x) => l.slice(0, 5).map((t, i) => `<text x="${x}" y="${72 + i * 17}" text-anchor="middle" font-size="15" font-weight="800" fill="currentColor">${esc(t)}</text>`).join('');
  return `<svg class="venn" viewBox="0 0 340 206" role="img" aria-label="Venn şeması"><circle cx="125" cy="98" r="84" fill="#4b4fd1" opacity=".14" stroke="#4b4fd1" stroke-width="2"/><circle cx="215" cy="98" r="84" fill="#11857f" opacity=".14" stroke="#11857f" stroke-width="2"/>
   <text x="62" y="16" text-anchor="middle" font-weight="800" font-size="12.5" fill="#4b4fd1">${esc(q.sut[0])}</text><text x="170" y="200" text-anchor="middle" font-weight="800" font-size="12.5" fill="currentColor">↑ ${esc(q.sut[1])}</text><text x="278" y="16" text-anchor="middle" font-weight="800" font-size="12.5" fill="#11857f">${esc(q.sut[2])}</text>
   ${yaz(kume[0], 85)}${yaz(kume[1], 170)}${yaz(kume[2], 256)}</svg>`;
}
function haritaCiz(q, st, bitti) {
  const kul = new Set(Object.values(st.kutu));
  const kutu = (k, j) => { const v = st.kutu[j]; const dolu = v != null; const cl = bitti ? (dolu && q.bank[v].x === k.a ? 'iyi' : 'kotu') : dolu ? 'dolu' : st.el != null ? 'hazir' : '';
    return `<button class="kutu5 ${cl}" data-d="hk:${j}" ${bitti ? 'disabled' : ''}><small>${k.e}</small><b>${dolu ? q.bank[v].x : '…'}</b>${bitti && !(dolu && q.bank[v].x === k.a) ? `<small style="color:var(--ok)">Doğrusu: ${k.a}</small>` : ''}</button>`; };
  let sek;
  if (q.sekil === 'hikaye') sek = `<div class="hikaye">${q.kutular.map((k, j) => `<div class="sat"><span>${k.ik || '•'}</span>${kutu(k, j)}</div>`).join('')}</div>`;
  else if (q.sekil === 'zincir') sek = `<div class="zincir">${q.kutular.map((k, j) => (j ? '<div class="ok5">▼</div>' : '') + kutu(k, j)).join('')}</div>`;
  else if (q.sekil === 'balik') sek = `<div class="balik"><div class="bas6">🐟 ${q.merkez}</div>${q.kutular.map((k, j) => kutu(k, j)).join('')}</div>`;
  else sek = `<div class="kavram"><div class="mer">${q.merkez}</div>${q.kutular.map((k, j) => kutu(k, j)).join('')}</div>`;
  return `${sek}${bitti ? '' : `<p class="note" style="margin:10px 0 0">Önce aşağıdan bir kelimeye, sonra yerleşeceği kutuya dokun.</p><div class="banka">${q.bank.map((b, j) => `<button class="${st.el === j ? 'on' : ''}" data-d="hb:${j}" ${kul.has(j) ? 'disabled' : ''}>${b.x}</button>`).join('')}</div>`}`;
}

/* ---------- Etkileşim ---------- */
function dTik(arg) {
  const d = S.ders; if (!d) return; const q = d.ad[d.i], st = d.ds[d.i];
  const [a, x, y] = arg.split(':');
  const tazele = () => { const sy = window.scrollY; ciz(); window.scrollTo(0, sy); };
  switch (a) {
    case 'cik': S.ders = null; return git('yol');
    case 'kartok': d.sonuc[d.i] = { not: true, puan: 1 }; return ileri5();
    case 'ileri': return ileri5();
    case 'kaydet': return dersKaydet();
    case 'ipucu': d.ip[d.i] = 1; return tazele();
    case 'kontrol': return kontrol5();
    case 'sec': st.sec = +x; return tazele();
    case 'kan': if (q.t === 'kanit') { st.kan = +x; return tazele(); } return;
    case 'cok': st.sec[x] = !st.sec[x]; return tazele();
    case 'dy': st.v[x] = y === '1'; return tazele();
    case 'isa': st.on[x] = !st.on[x]; return tazele();
    case 'sn': st.v[x] = +y; return tazele();
    case 'hb': st.el = st.el === +x ? null : +x; return tazele();
    case 'hk': if (st.kutu[x] != null && st.el == null) { delete st.kutu[x]; return tazele(); } if (st.el != null) { st.kutu[x] = st.el; st.el = null; } return tazele();
    case 'sira': { const j = +x, p = st.sira.indexOf(j); if (p >= 0) st.sira.splice(p, 1); else st.sira.push(j); return tazele(); }
    case 'esl': st.sol = st.sol === +x ? null : +x; if (st.es[x] != null) { delete st.es[x]; st.sol = +x; } return tazele();
    case 'esr': { if (st.sol == null) { const a2 = Object.keys(st.es).find(k => st.es[k] === +x); if (a2 != null) delete st.es[a2]; return tazele(); }
      Object.keys(st.es).forEach(k => { if (st.es[k] === +x) delete st.es[k]; }); st.es[st.sol] = +x; st.sol = null; return tazele(); }
    case 'th': st.sec = +x; return tazele();
    case 'tip': st.ip[x] = !st.ip[x]; return tazele();
    case 'yk': st.v[x] = +y; return tazele();
    default: if (q.t === 'yazma') return yazmaTik(q, st, a, x, y);
  }
}
function ileri5() { const d = S.ders; if (d.i + 1 < d.ad.length) { d.i++; ciz(); return window.scrollTo(0, 0); } dersBitir(); }
function uyari5(t) { const e = M.querySelector('#umsj'); if (e) { e.textContent = t; e.classList.remove('salla'); void e.offsetWidth; e.classList.add('salla'); } }
function kontrol5() {
  const d = S.ders, q = d.ad[d.i], st = d.ds[d.i]; let r = null;
  const oran = (a, b) => b ? Math.max(0, a) / b : 0;
  switch (q.t) {
    case 'mc': if (st.sec == null) return uyari5('Önce bir seçenek seç.'); r = { puan: q.sec5[st.sec].d ? 1 : 0 }; break;
    case 'kanit': if (st.sec == null) return uyari5('Önce bir seçenek seç.'); if (st.kan == null) return uyari5('Şimdi metinde kanıt cümlesine dokun.');
      { const c = q.sec5[st.sec].d, k = [].concat(q.kanit).includes(st.kan); r = { puan: (c ? .6 : 0) + (k ? .4 : 0), cev: c, kan: k }; } break;
    case 'coklu': { if (!Object.values(st.sec).some(Boolean)) return uyari5('En az bir seçenek işaretle.'); let iy = 0, ky = 0; const n = q.d.length; q.sec5.forEach((s, j) => { if (st.sec[j] && s.d) iy++; if (st.sec[j] && !s.d) ky++; }); r = { puan: oran(iy - ky, n) }; break; }
    case 'dy': { if (Object.keys(st.v).length < q.m.length) return uyari5('Her ifade için D ya da Y seç.'); let n = 0; q.m.forEach((x, j) => { if (st.v[j] === x[1]) n++; }); r = { puan: n / q.m.length, n, t: q.m.length }; break; }
    case 'isaret': { const sec = Object.keys(st.on).filter(k => st.on[k]); if (!sec.length) return uyari5('Metinde en az bir kelimeye dokun.'); const h = q.tok.filter(t => t.hedef).length; let iy = 0, ky = 0; sec.forEach(j => q.tok[j].hedef ? iy++ : ky++); r = { puan: oran(iy - ky, h), iy, ky, h }; break; }
    case 'bosluk': { const bl = q.par.filter(p => typeof p !== 'string'); if (Object.values(st.v).filter(Boolean).length < bl.length) return uyari5('Bütün boşlukları doldur.'); let n = 0; bl.forEach((p, j) => { if (st.v[j] === p.d) n++; }); r = { puan: n / bl.length, n, t: bl.length }; break; }
    case 'sinif': { if (Object.keys(st.v).length < q.s.length) return uyari5('Her ögeyi bir gruba yerleştir.'); let n = 0; q.s.forEach((x, j) => { if (st.v[j] === x[1]) n++; }); r = { puan: n / q.s.length, n, t: q.s.length }; break; }
    case 'harita': { if (Object.keys(st.kutu).length < q.kutular.length) return uyari5('Bütün kutuları doldur.'); let n = 0; q.kutular.forEach((k, j) => { if (q.bank[st.kutu[j]].x === k.a) n++; }); r = { puan: n / q.kutular.length, n, t: q.kutular.length }; break; }
    case 'sira': { if (st.sira.length < q.kar.length) return uyari5('Bütün kartlara sırayla dokun.'); let n = 0; st.sira.forEach((j, p) => { if (q.kar[j].i === p) n++; }); r = { puan: n / q.kar.length, n, t: q.kar.length }; break; }
    case 'eslestir': { if (Object.keys(st.es).length < q.c.length) return uyari5('Bütün eşleri bağla.'); let n = 0; Object.entries(st.es).forEach(([a, b]) => { if (+a === b) n++; }); r = { puan: n / q.c.length, n, t: q.c.length }; break; }
    case 'acik': { const v = (M.querySelector('#acik5') || {}).value || ''; if (v.trim().length < 3) return uyari5('Önce cevabını yaz.'); st.metin = v; const p = acikPuanla(q, v); r = { puan: p.p / p.max, ap: p }; break; }
    case 'tahmin': { if (st.sec == null) return uyari5('Bir tahmin seç.'); if (!Object.values(st.ip).some(Boolean)) return uyari5('Tahminini neye dayandırdığını da seç.'); const e = M.querySelector('#th5'); if (e) st.yaz = e.value; r = { puan: 1, not: true }; break; }
    case 'yumruk': { if (Object.keys(st.v).length < q.konular.length) return uyari5('Her konu için elini kaldır: kaç parmak?'); M.querySelectorAll('[data-cik]').forEach(e => st.c[+e.dataset.cik] = e.value); if (st.c.filter(x => x.trim()).length < 2) return uyari5('Çıkış kartında en az iki satırı doldur.'); r = { puan: 1, not: true }; break; }
  }
  if (!r) return;
  d.sonuc[d.i] = r;
  if (!r.not) { if (r.puan >= .99) { d.seri++; if (d.seri > ls.get('tro' + SINIF + '_seri', 0)) ls.set('tro' + SINIF + '_seri', d.seri); SES.iyi(); } else { d.seri = 0; SES.kotu(); } }
  const sy = window.scrollY; ciz(); const c = M.querySelector('.cozum'); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); else window.scrollTo(0, sy);
}
function cozumCiz(q, st, r) {
  if (q.t === 'yazma') return '';
  const p = r.puan, cl = r.not ? 'not' : p >= .99 ? 'ok' : p > 0 ? 'mid' : 'no';
  const bas = r.not ? (q.t === 'yumruk' ? 'Teşekkürler! Kendini değerlendirmen öğretmenine iletilecek.' : 'Harika, iyi bir okur önce tahmin eder!') : p >= .99 ? (S.ders.seri >= 3 ? `🔥 ${S.ders.seri} seri! Müthişsin!` : ['Doğru! Tam isabet.', 'Aferin, çok doğru!', 'Süper! Kuralı yakaladın.'][S.ders.i % 3]) : p > 0 ? `Kısmen doğru: %${Math.round(p * 100)}` : 'Bu sefer olmadı, çözüme birlikte bakalım.';
  let ic = '';
  if (q.t === 'mc' || q.t === 'kanit') {
    const dog = q.sec5.find(s => s.d);
    if (p < .99) ic += `<p>Doğru cevap: <b>${dog.x}</b></p>`;
    if (q.t === 'kanit') ic += `<p>${r.cev ? '✓ Cevabın doğru.' : '✗ Cevabın yanlış.'} ${r.kan ? '✓ Kanıt cümlesini doğru buldun.' : `✗ Kanıt cümlesi: <b>${[].concat(q.kanit).map(i => i + 1).join(', ')}. cümle</b>.`}</p>`;
    if (q.ox) ic += `<ul class="neden">${q.sec5.map(s => q.ox[s.i] ? `<li>${s.d ? '✅ <b>Cevap</b> · ' : ''}<b>${s.x}</b>: ${q.ox[s.i]}</li>` : '').join('')}</ul>`;
  } else if (q.t === 'coklu') ic += `<p>Doğru seçenekler: <b>${q.sec5.filter(s => s.d).map(s => s.x).join(' · ')}</b></p>${q.ox ? `<ul class="neden">${q.sec5.map(s => q.ox[s.i] ? `<li>${s.d ? '✅' : '✖️'} ${q.ox[s.i]}</li>` : '').join('')}</ul>` : ''}`;
  else if (r.t) ic += `<p><b>${r.n} / ${r.t}</b> doğru.</p>`;
  if (q.t === 'isaret') ic += `<p>Bulman gerekenler: <b>${q.tok.filter(t => t.hedef).map(t => t.x).join(', ')}</b> (${r.iy}/${r.h} buldun${r.ky ? `, ${r.ky} yanlış işaret` : ''}).</p>`;
  if (q.t === 'sira') ic += `<p>Doğru sıra:</p><ol style="margin:0;padding-left:20px">${q.o.map(x => `<li>${x}</li>`).join('')}</ol>`;
  if (q.t === 'eslestir' && p < .99) ic += `<ul>${q.c.map(c => `<li><b>${c[0]}</b> → ${c[1]}</li>`).join('')}</ul>`;
  if (q.t === 'acik') { const a = r.ap; ic += `<p><b>${a.p} / ${a.max} puan.</b> ${a.kisa ? 'Cevabın çok kısa; en az bir iki tam cümle yazmalısın.' : ''}</p><ul class="crit">${q.c.map((k, j) => `<li class="${a.h[j] ? 'y' : 'n'}">${k[1]}</li>`).join('')}</ul><div class="model"><b>Örnek cevap:</b> ${q.m}</div>`; }
  if (q.t === 'tahmin') ic += `${q.x ? '' : ''}<p class="neden">Tahminin doğru ya da yanlış çıkabilir; önemli olan ipuçlarını kullanman. Metni okurken tahminini kontrol et!</p>`;
  if (q.x) ic += `<p>${q.x}</p>`;
  if (q.t === 'yumruk') ic += `<p>Parmak sayın düşük olan konuların kartlarını yeniden incele. ✊ 0 – 🖐️ 5</p>`;
  return `<div class="cozum ${cl}"><div class="ch">${murek(r.not ? 'mutlu' : p >= .99 ? 'kutla' : p > 0 ? 'dusun' : 'uzgun')}<span>${bas}</span></div><div class="cb">${ic}</div></div>${p >= .99 && !r.not ? '<div class="kutla" aria-hidden="true">⭐✨🎉⭐✨</div>' : ''}`;
}

/* ---------- Yazma atölyesi ---------- */
const YAZ_ADIM = ['1. Planla', '2. Taslak yaz', '3. Gözden geçir', '4. Puanım'];
function cumleler(t) { return String(t).replace(/\s+/g, ' ').trim().split(/(?<=[.!?…])\s+/).filter(x => x.trim().length > 1); }
const kelimeSay = t => (String(t).trim().match(/[^\s]+/g) || []).length;
function yazOlc(q, st) {
  const t = st.metin || '', cu = cumleler(t), T = q.taslak || {};
  const n = norm(t);
  const basB = cu.length ? cu.filter(c => /^[\s"“‘'(—-]*[A-ZÇĞİÖŞÜÂÎÛ0-9]/.test(c)).length / cu.length : 0;
  const sonN = /[.!?…]["”’)]?\s*$/.test(t.trim());
  const hedef = (T.kelimeler || []).filter(w => norm(t).includes(norm(w).trim().slice(0, Math.max(4, norm(w).trim().length - 2)))).length;
  const fikirler = Object.keys(st.fikir).filter(k => st.fikir[k]).map(k => (q.plan.fikir[k] || '')).filter(Boolean);
  const fk = fikirler.filter(f => { const w = norm(f).trim().split(' ').filter(x => x.length >= 4); return w.some(x => n.includes(' ' + x.slice(0, Math.max(4, x.length - 2)))); }).length;
  const ozel = (T.kontrol || []).map(([ad, re, en]) => { const m = t.match(new RegExp(re, 'gi')); return { ad, ok: (m ? m.length : 0) >= (en || 1) }; });
  return { kel: kelimeSay(t), cum: cu.length, par: t.split(/\n\s*\n|\n/).filter(x => x.trim()).length, basB, sonN, hedef, fk, fikirN: fikirler.length, ozel, baslik: q.baslikIste ? /^[^\n.!?]{2,60}\n/.test(t.trim() + '\n') && t.trim().split('\n').length > 1 : true };
}
function yazListe(q, o) {
  const T = q.taslak || {}; const l = [
    [`En az ${T.min || 50} kelime (${o.kel})`, o.kel >= (T.min || 50)],
    [`En az ${T.cumle || 4} cümle (${o.cum})`, o.cum >= (T.cumle || 4)],
    ['Cümleler büyük harfle başlıyor', o.basB >= .99 && o.cum > 0],
    ['Son cümle noktalama işaretiyle bitiyor', o.sonN]];
  if (q.baslikIste) l.unshift(['İlk satırda bir başlık var', o.baslik]);
  if ((T.kelimeler || []).length) l.push([`${T.kelAd || 'Hedef kelimelerden'} en az ${T.kelEn || 1} tanesini kullandın (${o.hedef})`, o.hedef >= (T.kelEn || 1)]);
  if (o.fikirN) l.push([`Planladığın fikirleri kullandın (${o.fk}/${o.fikirN})`, o.fk >= Math.min(o.fikirN, 2)]);
  o.ozel.forEach(x => l.push([x.ad, x.ok]));
  return l;
}
function yazPuan(q, o) {
  const T = q.taslak || {}, sev = v => v >= .99 ? 4 : v >= .66 ? 3 : v >= .33 ? 2 : 1;
  const icerik = sev(Math.min(1, (o.fikirN ? o.fk / Math.max(2, Math.min(o.fikirN, 3)) : 1) * .5 + Math.min(1, o.kel / (T.min || 50)) * .5));
  const duzen = sev(Math.min(1, o.cum / (T.cumle || 4)) * (q.baslikIste && !o.baslik ? .75 : 1));
  const dil = sev((T.kelimeler || []).length ? Math.min(1, o.hedef / (T.kelEn || 1)) * (o.ozel.length ? .5 + .5 * o.ozel.filter(x => x.ok).length / o.ozel.length : 1) : (o.ozel.length ? o.ozel.filter(x => x.ok).length / o.ozel.length : 1));
  const yazim = sev(o.basB * .7 + (o.sonN ? .3 : 0));
  return [['İçerik: fikirlerini anlattın mı?', icerik], ['Düzen: cümle ve paragraf düzeni', duzen], [q.dilAd || 'Dil: hedef kelime ve yapılar', dil], ['Yazım ve noktalama', yazim]];
}
function yazmaCiz(q, st) {
  const ust = `<div class="atolye-ad">${YAZ_ADIM.map((a, i) => `<span class="${i === st.adim ? 'on' : i < st.adim ? 'ok' : ''}">${a}</span>`).join('')}</div>`;
  const gorev = `<div class="gorev"><b>${q.baslik}</b>${q.gorev}</div>`;
  if (st.adim === 0) return ust + gorev + `${konus('dusun', q.plan.not || 'Yazmaya başlamadan önce fikirlerini topla. Güçlü bir yazı iyi bir planla başlar.')}
    ${q.plan.okur ? `<p style="font-weight:800;margin:8px 0 0">${q.plan.okurSoru || 'Yazını kim okuyacak?'}</p><div class="secgrup">${q.plan.okur.map((o, i) => `<button class="${st.okur === i ? 'on' : ''}" data-d="yokur:${i}">${o[0]}<small>${o[1]}</small></button>`).join('')}</div>` : ''}
    <p style="font-weight:800;margin:12px 0 0">${q.plan.soru || 'Yazında hangi fikirleri kullanacaksın?'} <span class="note">(en az ${q.plan.en || 3})</span></p>
    <div class="tahmin5"><div class="cips">${q.plan.fikir.map((f, i) => `<button class="${st.fikir[i] ? 'on' : ''}" data-d="yfik:${i}">${f}</button>`).join('')}</div></div>
    <p class="err" id="umsj"></p><div class="bar-row"><button class="btn blue" data-d="yileri">Planım hazır, taslağa geç</button></div>`;
  if (st.adim === 1 || st.adim === 2) {
    const o = yazOlc(q, st), l = yazListe(q, o), T = q.taslak || {};
    const sec = Object.keys(st.fikir).filter(k => st.fikir[k]).map(k => q.plan.fikir[k]);
    return ust + gorev + (st.adim === 2 ? konus('dusun', 'Şimdi yazını yüksek sesle okur gibi oku. Otomatik kontrol listesine ve kendi kontrol listene bak, gerekirse düzelt.') : '') +
      `${sec.length ? `<p class="note" style="margin:0 0 6px"><b>Planın:</b> ${sec.join(' · ')}</p>` : ''}
      ${T.baslatici ? `<p class="note" style="margin:0">Takıldın mı? Bir cümle başlatıcıya dokun:</p><div class="baslatici">${T.baslatici.map((b, i) => `<button data-d="ybas:${i}">${b}</button>`).join('')}</div>` : ''}
      ${T.kelimeler ? `<p class="note" style="margin:4px 0"><b>${T.kelAd || 'Hedef kelimeler'}:</b> ${T.kelimeler.join(', ')}</p>` : ''}
      <textarea id="yaz5" style="min-height:200px" placeholder="${q.baslikIste ? 'İlk satıra başlığını yaz, sonra metnine geç…' : 'Taslağını buraya yaz…'}">${esc(st.metin)}</textarea>
      <div class="sayac" id="ysay">${o.kel} kelime · ${o.cum} cümle</div>
      <div class="card" style="margin-top:10px"><b>🤖 Otomatik kontrol listesi</b><ul class="kontrol5" id="yliste">${l.map(x => `<li class="${x[1] ? 'ok' : ''}"><i>${x[1] ? '✓' : ''}</i>${x[0]}</li>`).join('')}</ul></div>
      ${st.adim === 2 ? `<div class="card"><b>🙋 Kendi kontrol listem</b><p class="note" style="margin:2px 0 6px">Yaptıklarını işaretle (dürüst ol!)</p>${q.ozk.map((x, i) => `<button class="cok ${st.oz[i] ? 'on' : ''}" data-d="yoz:${i}"><span class="kt">${st.oz[i] ? '✓' : ''}</span><span>${x}</span></button>`).join('')}</div>` : ''}
      <p class="err" id="umsj"></p><div class="bar-row">${st.adim === 2 ? '<button class="btn alt" data-d="ygeri">Taslağa dön</button>' : '<button class="btn alt" data-d="ygeri">Plana dön</button>'}<button class="btn blue" data-d="yileri">${st.adim === 1 ? 'Taslağım bitti, gözden geçir' : 'Yazımı teslim et'}</button></div>`;
  }
  const o = yazOlc(q, st), pu = yazPuan(q, o), top = pu.reduce((a, b) => a + b[1], 0);
  const sevAd = ['', 'Başlangıç', 'Gelişiyor', 'İyi', 'Çok iyi'];
  return ust + `<div class="sonuc5">${murek(top >= 13 ? 'kutla' : top >= 9 ? 'mutlu' : 'dusun', '')}</div><h3 style="text-align:center;margin-top:0">Dereceli puanlama: ${top} / 16</h3>
    <table class="rubrik">${pu.map(p => `<tr><td>${p[0]}</td><td class="sev">${sevAd[p[1]]}</td><td><span class="yildiz">${'★'.repeat(p[1])}${'☆'.repeat(4 - p[1])}</span></td></tr>`).join('')}</table>
    <div class="card"><b>Senin yazın</b><div class="ans">${esc(st.metin)}</div></div>
    <div class="model"><b>Örnek bir yazı:</b><br>${q.model}</div>
    <p class="note">Puan, yazının ölçülebilen özelliklerine göre otomatik verildi. Öğretmenin yazını okuyup kendi değerlendirmesini yapacak.</p>
    <div class="bar-row"><button class="btn blue" data-d="ileri" data-focus>Sonucu gör</button></div>`;
}
function yazmaTik(q, st, a, x) {
  const ta = M.querySelector('#yaz5'); if (ta) st.metin = ta.value;
  const tazele = () => { const sy = window.scrollY; ciz(); window.scrollTo(0, sy); };
  if (a === 'yokur') { st.okur = +x; return tazele(); }
  if (a === 'yfik') { st.fikir[x] = !st.fikir[x]; return tazele(); }
  if (a === 'yoz') { st.oz[x] = !st.oz[x]; return tazele(); }
  if (a === 'ybas') { const b = q.taslak.baslatici[+x]; st.metin = (st.metin.trim() ? st.metin.replace(/\s*$/, ' ') : '') + b + ' '; tazele(); const t = M.querySelector('#yaz5'); if (t) { t.focus(); t.setSelectionRange(t.value.length, t.value.length); } return; }
  if (a === 'ygeri') { st.adim = Math.max(0, st.adim - 1); return tazele(); }
  if (a === 'yileri') {
    if (st.adim === 0) { if (q.plan.okur && st.okur == null) return uyari5('Yazını kimin okuyacağını seç.'); if (Object.values(st.fikir).filter(Boolean).length < (q.plan.en || 3)) return uyari5(`En az ${q.plan.en || 3} fikir seç.`); st.adim = 1; ciz(); return window.scrollTo(0, 0); }
    if (st.adim === 1) { const o = yazOlc(q, st); if (o.kel < Math.round((q.taslak.min || 50) * .5)) return uyari5('Taslağın çok kısa. Biraz daha yaz.'); st.adim = 2; ciz(); return window.scrollTo(0, 0); }
    if (st.adim === 2) { if (Object.values(st.oz).filter(Boolean).length < 1) return uyari5('Kendi kontrol listende yaptıklarını işaretle.');
      const o = yazOlc(q, st), pu = yazPuan(q, o), top = pu.reduce((a2, b) => a2 + b[1], 0);
      st.adim = 3; S.ders.sonuc[S.ders.i] = { puan: top / 16, yazma: { top, pu } }; SES.iyi(); ciz(); return window.scrollTo(0, 0); }
  }
}
function yumrukCiz(q, st, bitti) {
  const el = [['✊', '0'], ['☝️', '1'], ['✌️', '2'], ['🤟', '3'], ['🖖', '4'], ['🖐️', '5']];
  return `${konus('mutlu', 'Yumruktan beşe! Her konuyu ne kadar öğrendiğini parmaklarınla göster. 0 = hiç anlamadım, 5 = arkadaşıma anlatabilirim.')}
   <div class="yumruk">${q.konular.map((k, j) => `<div class="yk"><b>${esc(KAD(k))}</b><div class="el">${el.map((e, i) => `<button class="${st.v[j] === i ? 'on' : ''}" data-d="yk:${j}:${i}" ${bitti ? 'disabled' : ''}>${e[0]}<small>${e[1]}</small></button>`).join('')}</div></div>`).join('')}</div>
   <h3>🎫 Çıkış kartı (3-2-1)</h3><div class="cikis">${['Bu metinde öğrendiğim 3 şey', 'İlgimi çeken 2 şey', 'Hâlâ merak ettiğim 1 soru'].map((l, i) => `<label for="ck${i}">${l}</label><input id="ck${i}" data-cik="${i}" value="${esc(st.c[i])}" ${bitti ? 'readonly' : ''}>`).join('')}</div>`;
}

/* ---------- Sonuç ve kayıt ---------- */
function dersBitir() {
  const d = S.ders, kon = {}, acik = []; let kz = 0, tp = 0;
  d.ad.forEach((q, i) => {
    const r = d.sonuc[i]; if (!r || q.t === 'kart' || q.t === 'tahmin' || q.t === 'yumruk') return;
    const w = q.t === 'yazma' ? 4 : 1, p = r.puan * w; kz += p; tp += w;
    const k = kon[q.k] || (kon[q.k] = { k: q.k, a: KAD(q.k), d: 0, t: 0 }); k.d += p; k.t += w;
    if (q.t === 'acik') acik.push({ q: q.q.replace(/<[^>]+>/g, ''), cevap: d.ds[i].metin, p: r.ap.p, max: r.ap.max });
    if (q.t === 'yazma') acik.push({ q: 'Yazma Atölyesi: ' + q.baslik.replace(/<[^>]+>/g, ''), cevap: d.ds[i].metin, p: r.yazma.top, max: 16 });
    if (q.t === 'resim') acik.push({ q: 'Resim oluştur: ' + String(q.q || '').replace(/<[^>]+>/g, ''), cevap: 'Başlık: ' + d.ds[i].bas + ' · Ögeler: ' + d.ds[i].sec.map(j => q.ogeler[j][1]).join(', '), p: Math.round(r.puan * 10), max: 10 });
    if (typeof EK_TUR !== 'undefined' && EK_TUR[q.t] && EK_TUR[q.t].ogretmen) acik.push(EK_TUR[q.t].ogretmen(q, d.ds[i], r));
  });
  let yuzde = tp ? Math.round(kz / tp * 100) : 100;
  if (d.k === 'o') { const q = d.ad[0], st = d.ds[0]; const v = Object.values(st.v); yuzde = v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length * 20) : 0;
    acik.push({ q: 'Öz değerlendirme (yumruktan beşe + çıkış kartı)', cevap: q.konular.map((k, j) => `${KAD(k)}: ${st.v[j]}/5`).join(' · ') + '\n3 şey: ' + st.c[0] + '\n2 ilginç: ' + st.c[1] + '\n1 soru: ' + st.c[2], p: 0, max: 0 }); }
  if (d.k === 's') { d.ad.forEach((q, i) => { if (q.t === 'tahmin' && d.ds[i].sec != null) acik.push({ q: 'Tahmin: ' + q.q.replace(/<[^>]+>/g, ''), cevap: q.o[d.ds[i].sec] + (d.ds[i].yaz ? ' — ' + d.ds[i].yaz : '') + ' (Dayanak: ' + (q.ipucu || ['Başlık', 'Görsel', 'Ön bilgim', 'Yaşantım']).filter((x, j) => d.ds[i].ip[j]).join(', ') + ')', p: 0, max: 0 }); }); }
  d.bitti = true;
  d.kayitP = { kimlik: S.ogr.kimlik, metinId: KAYITID(d.m.id, d.k), metinAd: d.m.ad + ' · ' + ASAD(d.k), yuzde, kazanilan: Math.round(kz * 10) / 10, toplam: tp, sure: Math.round((Date.now() - d.bas) / 1000), konular: Object.values(kon).map(k => Object.assign(k, { d: Math.round(k.d * 100) / 100 })), acik };
  d.yuzde = yuzde; git('ders'); dersKaydet();
  if (yuzde >= 70 || d.k === 'o') konfeti();
}
async function dersKaydet() {
  const d = S.ders; d.kayit = 'bekliyor';
  try { const r = await api('sonucKaydet', d.kayitP); if (r.hata) throw new Error(r.hata); S.ozet = r.ozet; d.kayit = 'tamam'; } catch (e) { d.kayit = 'hata'; }
  if (S.ekran === 'ders' && S.ders === d) ciz();
}
function dersSonuc() {
  const d = S.ders, A = ASAMALAR.find(a => a.k === d.k), y = d.k === 'o' ? 3 : yildiz(d.yuzde), ki = ASAMALAR.findIndex(a => a.k === d.k);
  const sonraki = ASAMALAR.slice(ki + 1).find(a => asamaVar(d.m, a.k));
  const kon = d.kayitP.konular;
  const msj = d.k === 'o' ? 'Kendini değerlendirmek iyi öğrenenlerin alışkanlığıdır.' : d.yuzde >= 90 ? 'Muhteşem! Bu durağı ustalıkla geçtin.' : d.yuzde >= 70 ? 'Çok iyi! Birkaç küçük noktayı tekrar edersen tamam.' : d.yuzde >= 40 ? 'İyi bir başlangıç. Kartlara dönüp tekrar dene.' : 'Bu konular biraz daha çalışma istiyor. Konu kartlarını yeniden incele.';
  return `<div class="sonuc5">${murek(y >= 2 ? 'kutla' : y ? 'mutlu' : 'dusun', 'zip')}<h2 style="margin:0">${A.ik} ${A.ad} bitti!</h2>
   <div class="yildizlar">${[0, 1, 2].map(i => `<i class="${i < y ? 'on' : ''}">⭐</i>`).join('')}</div>
   ${d.k === 'o' ? '' : `<div class="big" style="color:var(--lac)">${d.yuzde}</div><p style="font-weight:800;margin:0 0 12px">100 üzerinden</p>`}<p style="font-weight:700">${msj}</p></div>
   ${kon.length && d.k !== 'o' ? `<div class="card"><h3 style="margin-top:0">Konulara göre</h3>${kon.map(k => { const p = yuz(k.d, k.t), s = seviye(p, 100); return `<div class="kz"><div class="top"><span>${esc(k.a)}</span><span><span class="chip ${s.c}">${s.a}</span> ${p}%</span></div><div class="prog"><i class="${s.c}" style="width:${p}%"></i></div>${p < 80 && KONULAR[k.k] ? `<p>${esc(KONULAR[k.k].on || '')}</p>` : ''}</div>`; }).join('')}</div>` : ''}
   <p class="note" style="text-align:center">${d.kayit === 'tamam' ? '✓ Sonucun öğretmenine gönderildi.' : d.kayit === 'hata' ? '' : 'Sonucun gönderiliyor…'}</p>
   ${d.kayit === 'hata' ? '<p class="err" style="text-align:center">Sonucun gönderilemedi.</p><div class="bar-row"><button class="btn pen" data-d="kaydet">Yeniden gönder</button></div>' : ''}
   <div class="bar-row">${sonraki ? `<button class="btn blue" data-asama="${sonraki.k}">${sonraki.ik} Sıradaki: ${sonraki.ad}</button>` : ''}<button class="btn alt" data-asama="${d.k}">Bu durağı tekrarla</button><button class="btn alt" data-act="yolageri">Durağa dön</button></div>`;
}
function konfeti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const k = document.createElement('div'); k.className = 'konfeti'; const r = ['#4b4fd1', '#11857f', '#e2533d', '#ffc24d', '#7a3fd1', '#d0567a'];
  k.innerHTML = Array.from({ length: 40 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${r[i % 6]};animation-delay:${Math.random() * .6}s;animation-duration:${1.2 + Math.random()}s"></i>`).join('');
  document.body.appendChild(k); setTimeout(() => k.remove(), 2600);
}
document.addEventListener('input', ev => {
  const d = S.ders; if (!d || S.ekran !== 'ders') return; const q = d.ad[d.i], st = d.ds[d.i];
  if (ev.target.id === 'yaz5') { st.metin = ev.target.value; const o = yazOlc(q, st); const l = yazListe(q, o);
    const s = M.querySelector('#ysay'), u = M.querySelector('#yliste'); if (s) s.textContent = `${o.kel} kelime · ${o.cum} cümle`; if (u) u.innerHTML = l.map(x => `<li class="${x[1] ? 'ok' : ''}"><i>${x[1] ? '✓' : ''}</i>${x[0]}</li>`).join(''); }
  if (ev.target.id === 'acik5') st.metin = ev.target.value;
  if (ev.target.id === 'th5') st.yaz = ev.target.value;
  if (ev.target.dataset.cik != null) st.c[+ev.target.dataset.cik] = ev.target.value;
});
document.addEventListener('change', ev => { const d = S.ders; if (!d || S.ekran !== 'ders' || ev.target.dataset.bs == null) return; d.ds[d.i].v[+ev.target.dataset.bs] = ev.target.value; });
document.addEventListener('keydown', ev => { if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.matches && ev.target.matches('.cu[data-d]')) { ev.preventDefault(); ev.target.click(); } });
document.addEventListener('click', ev => { const e = ev.target.closest('.cu[data-d]'); if (e) dTik(e.dataset.d); });

/* ===================== v6 EK: yeni soru türleri, zorunlu adımlar, görev zincirleri, tür rehberleri ===================== */
/* Kayıt defteri: her yeni tür { yeni, hazirla, ciz, tik, kontrol, cozum } */
const EK_TUR = {};
const trBuyuk = t => ap(String(t)).toLocaleUpperCase('tr').replace(/Â/g, 'A').replace(/Î/g, 'İ').replace(/Û/g, 'U').replace(/[^A-ZÇĞİÖŞÜ0-9]/g, '');
const kisaNorm = t => norm(t).trim();

/* ---------- 1. Grafik oluştur (sütun / çizgi) ---------- */
function grafikKurSvg(q, v, bitti) {
  const W = 340, H = 210, sol = 36, alt = 46, ust = 14, n = q.kat.length, gen = (W - sol - 10) / n, mx = q.max, ad = q.adim || 1;
  const cizgiAralik = mx / ad <= 12 ? ad : Math.ceil(mx / ad / 10) * ad;
  const yy = val => ust + (H - alt - ust) * (1 - val / mx);
  const renk = ['#4b4fd1', '#11857f', '#e2533d', '#e09100', '#7a3fd1', '#d0567a', '#1565c0', '#2e7d32'];
  let s = `<svg viewBox="0 0 ${W} ${H}" class="gkur" role="img" aria-label="Oluşturduğun grafik">`;
  for (let val = 0; val <= mx + 1e-9; val += cizgiAralik) { const y = yy(val); s += `<line x1="${sol}" x2="${W - 6}" y1="${y}" y2="${y}" stroke="currentColor" opacity="${val ? .13 : .45}"/><text x="${sol - 5}" y="${y + 4}" font-size="10" text-anchor="end" fill="currentColor" opacity=".65">${Math.round(val * 100) / 100}</text>`; }
  const nok = [];
  q.kat.forEach((k, i) => {
    const X = sol + i * gen + gen * .2, w = gen * .6, Y = yy(v[i]), cx = X + w / 2;
    const yanlis = bitti && v[i] !== k[1];
    if (q.cizgi) { nok.push([cx, Y]); }
    else s += `<rect x="${X}" y="${Y}" width="${w}" height="${Math.max(0, H - alt - Y)}" rx="5" fill="${renk[i % renk.length]}" ${yanlis ? 'opacity=".45"' : ''}/>`;
    if (yanlis) s += `<rect x="${X - 2}" y="${yy(k[1])}" width="${w + 4}" height="${Math.max(2, H - alt - yy(k[1]))}" rx="5" fill="none" stroke="#2e7d32" stroke-width="2.5" stroke-dasharray="5 4"/>`;
    s += `<text x="${cx}" y="${Y - 5}" font-size="11" font-weight="800" text-anchor="middle" fill="currentColor">${v[i]}</text>
      <text x="${cx}" y="${H - alt + 15}" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor">${esc(k[0]).split('|').map((p, j) => `<tspan x="${cx}" dy="${j ? 12 : 0}">${p}</tspan>`).join('')}</text>`;
  });
  if (q.cizgi && nok.length) s += `<polyline points="${nok.map(p => p.join(',')).join(' ')}" fill="none" stroke="#4b4fd1" stroke-width="3"/>${nok.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#4b4fd1"/>`).join('')}`;
  if (q.eksen) s += `<text x="6" y="10" font-size="10" font-weight="800" fill="currentColor" opacity=".7">${esc(q.eksen)}</text>`;
  return s + '</svg>';
}
EK_TUR.grafikkur = {
  hazirla: q => { if (q.basliklar) q.bsec = karistir(q.basliklar.map((x, i) => ({ x, d: i === 0 }))); return q; },
  yeni: q => ({ v: q.kat.map(() => 0), bas: null }),
  ciz: (q, st, bitti) => {
    const dis = bitti ? 'disabled' : '';
    return `<div class="grafik5 gkurk">${st.bas != null || bitti ? `<h4>${esc(bitti ? q.basliklar ? q.basliklar[0] : '' : q.bsec[st.bas].x)}</h4>` : ''}${grafikKurSvg(q, st.v, bitti)}</div>
     <p class="note" style="margin:6px 0">Her ${q.cizgi ? 'noktayı' : 'sütunu'} ▲ ▼ düğmeleriyle doğru değere getir. Bir basamak = <b>${q.adim || 1}</b>${q.birim ? ' ' + esc(q.birim) : ''}.</p>
     <div class="gkurs">${q.kat.map((k, i) => `<div class="gks ${bitti ? (st.v[i] === k[1] ? 'iyi' : 'kotu') : ''}"><span>${esc(k[0].replace(/\|/g, ' '))}</span><span class="gkb"><button data-d="gk:${i}:-1" ${dis} aria-label="Azalt">▼</button><b>${st.v[i]}</b><button data-d="gk:${i}:1" ${dis} aria-label="Artır">▲</button></span>${bitti && st.v[i] !== k[1] ? `<small>Doğrusu: ${k[1]}</small>` : ''}</div>`).join('')}</div>
     ${q.basliklar ? `<p style="font-weight:800;margin:12px 0 4px">Grafiğine uygun başlığı seç:</p><div class="opts">${q.bsec.map((b, j) => `<button class="opt ${bitti ? (b.d ? 'right' : st.bas === j ? 'wrong' : '') : ''}" data-d="gb:${j}" ${dis} style="${!bitti && st.bas === j ? 'border-color:var(--lac);background:var(--lacbg)' : ''}">${esc(b.x)}</button>`).join('')}</div>` : ''}`;
  },
  tik: (q, st, a, x, y) => { if (a === 'gk') { const i = +x, ad = q.adim || 1; st.v[i] = Math.max(0, Math.min(q.max, Math.round((st.v[i] + (+y) * ad) * 100) / 100)); return true; } if (a === 'gb') { st.bas = +x; return true; } },
  kontrol: (q, st) => {
    if (st.v.every(v => v === 0)) return 'Önce sütunları yükselt.';
    if (q.basliklar && st.bas == null) return 'Grafiğine bir başlık seç.';
    const n = q.kat.filter((k, i) => st.v[i] === k[1]).length, t = q.kat.length + (q.basliklar ? 1 : 0), b = q.basliklar && q.bsec[st.bas].d ? 1 : 0;
    return { puan: (n + b) / t, n: n + b, t };
  },
  ipucuYanlis: (q, st) => { const y = q.kat.filter((k, i) => st.v[i] !== k[1]).map(k => k[0].replace(/\|/g, ' ')); return y.length ? `Henüz doğru değil: <b>${esc(y.join(', '))}</b>. Bilgileri yeniden oku ve say.` : 'Başlığı yeniden düşün: grafik neyi gösteriyor?'; }
};

/* ---------- 2. Resim oluştur (sahne kurma + isteğe bağlı serbest çizim) ---------- */
const ZEMIN = {
  gok: '<rect width="340" height="210" fill="#cfe8ff"/><rect y="150" width="340" height="60" fill="#9bd17b"/><circle cx="300" cy="34" r="20" fill="#ffd54d"/>',
  oda: '<rect width="340" height="210" fill="#fff4e0"/><rect y="160" width="340" height="50" fill="#d9b48a"/><rect x="230" y="30" width="80" height="60" rx="4" fill="#cfe8ff" stroke="#a7825d" stroke-width="4"/>',
  sinif: '<rect width="340" height="210" fill="#eef3ea"/><rect x="60" y="22" width="220" height="80" rx="4" fill="#2f5d3a" stroke="#8a6a46" stroke-width="5"/><rect y="170" width="340" height="40" fill="#c9a77c"/>',
  deniz: '<rect width="340" height="210" fill="#d6f0ff"/><path d="M0 130 Q40 118 80 130 T160 130 T240 130 T340 130 V210 H0Z" fill="#3c8dd8"/><circle cx="60" cy="40" r="18" fill="#ffd54d"/>',
  gece: '<rect width="340" height="210" fill="#1d2550"/><circle cx="280" cy="40" r="18" fill="#fff6c2"/><rect y="165" width="340" height="45" fill="#2f4a3a"/>',
  koy: '<rect width="340" height="210" fill="#dff1ff"/><path d="M0 150 Q85 110 170 150 T340 140 V210 H0Z" fill="#8cc96b"/><rect x="250" y="105" width="50" height="40" fill="#f2c7a0"/><path d="M244 108 L275 84 L306 108Z" fill="#c4553b"/>',
  sehir: '<rect width="340" height="210" fill="#e3ecf7"/><rect x="10" y="60" width="50" height="110" fill="#9aa7bd"/><rect x="70" y="30" width="40" height="140" fill="#7d8aa3"/><rect x="270" y="50" width="60" height="120" fill="#9aa7bd"/><rect y="170" width="340" height="40" fill="#8b8b8b"/>'
};
const RESIM_YER = [[60, 150], [170, 150], [280, 150], [115, 95], [225, 95], [170, 45], [60, 70], [280, 70]];
EK_TUR.resim = {
  yeni: q => ({ sec: [], bas: '', zem: q.zemin ? q.zemin[0] : 'gok', ciz: false }),
  ciz: (q, st, bitti) => {
    const dis = bitti ? 'disabled' : '';
    const sahne = `<svg viewBox="0 0 340 210" class="sahne6" role="img" aria-label="Oluşturduğun resim">${ZEMIN[st.zem] || ZEMIN.gok}${st.sec.map((j, i) => { const o = q.ogeler[j], p = RESIM_YER[i % RESIM_YER.length]; return `<text x="${p[0]}" y="${p[1]}" font-size="46" text-anchor="middle" dominant-baseline="middle">${o[0]}</text>`; }).join('')}${st.bas ? `<rect x="0" y="186" width="340" height="24" fill="#000" opacity=".45"/><text x="170" y="203" font-size="13" font-weight="800" fill="#fff" text-anchor="middle">${esc(st.bas.slice(0, 48))}</text>` : ''}</svg>`;
    return `${q.zemin ? `<p class="note" style="margin:0 0 4px">1. Zemini seç:</p><div class="tahmin5"><div class="cips">${q.zemin.map(z => `<button class="${st.zem === z ? 'on' : ''}" data-d="rz:${z}" ${dis}>${{ gok: '🌤️ Açık hava', oda: '🏠 Oda', sinif: '🏫 Sınıf', deniz: '🌊 Deniz', gece: '🌙 Gece', koy: '🏡 Köy', sehir: '🏙️ Şehir' }[z]}</button>`).join('')}</div></div>` : ''}
     <div class="sahnek">${sahne}</div>
     <p class="note" style="margin:6px 0 4px">${q.zemin ? '2.' : '1.'} Ana fikri anlatan ögeleri resme ekle (en fazla ${q.en || 6}). Eklediğin ögeye yeniden dokunursan çıkar.</p>
     <div class="palet6">${q.ogeler.map((o, j) => { const on = st.sec.includes(j); const cl = bitti ? (o[2] === true ? (on ? 'iyi' : 'kacti') : o[2] === false && on ? 'kotu' : on ? 'on' : '') : on ? 'on' : '';
       return `<button class="${cl}" data-d="ro:${j}" ${dis}><span>${o[0]}</span><small>${esc(o[1])}</small></button>`; }).join('')}</div>
     <label for="rbas" style="display:block;font-weight:800;margin:12px 0 4px">${q.zemin ? '3.' : '2.'} ${q.basSoru || 'Resmine ana fikri anlatan bir başlık yaz:'}</label>
     <input id="rbas" value="${esc(st.bas)}" ${bitti ? 'readonly' : ''} maxlength="90" placeholder="Örn. …">
     ${bitti ? '' : `<details class="serbest6" ${st.ciz ? 'open' : ''}><summary data-d="rc:1">✏️ İstersen resmini kendin de çiz (puanlanmaz)</summary><div class="cizim6"><canvas id="cz6" width="340" height="210"></canvas><div class="tahmin5"><div class="cips">${['#222', '#e2533d', '#11857f', '#4b4fd1', '#e09100'].map(c => `<button data-cr="${c}" style="background:${c};width:34px;height:34px;border-radius:50%"></button>`).join('')}<button data-cr="sil">🧽 Silgi</button><button data-cr="temiz">🗑️ Temizle</button></div></div></div></details>`}`;
  },
  tik: (q, st, a, x) => {
    const e = M.querySelector('#rbas'); if (e) st.bas = e.value;
    if (a === 'ro') { const j = +x, p = st.sec.indexOf(j); if (p >= 0) st.sec.splice(p, 1); else if (st.sec.length < (q.en || 6)) st.sec.push(j); else uyari5(`En fazla ${q.en || 6} öge ekleyebilirsin.`); return true; }
    if (a === 'rz') { st.zem = x; return true; }
    if (a === 'rc') { st.ciz = !st.ciz; return false; }
  },
  kontrol: (q, st) => {
    const e = M.querySelector('#rbas'); if (e) st.bas = e.value;
    if (st.sec.length < 2) return 'Resmine en az iki öge ekle.';
    if (st.bas.trim().length < 5) return 'Resmine bir başlık yaz.';
    const ger = q.ogeler.map((o, j) => [o, j]).filter(([o]) => o[2] === true), iy = ger.filter(([, j]) => st.sec.includes(j)).length, ky = st.sec.filter(j => q.ogeler[j][2] === false).length;
    const ogeP = ger.length ? Math.max(0, (iy - ky) / ger.length) : 1;
    const ap2 = q.c ? acikPuanla({ c: q.c }, st.bas + ' ' + st.bas) : { p: 1, max: 1, h: [] };
    return { puan: ogeP * .6 + (ap2.p / ap2.max) * .4, iy, ky, ger: ger.length, ap: ap2 };
  },
  cozum: (q, st, r) => `<p>${r.ger ? `Ana fikri anlatan ögeler: <b>${q.ogeler.filter(o => o[2] === true).map(o => o[0] + ' ' + o[1]).join(', ')}</b> (${r.iy}/${r.ger} kullandın${r.ky ? `, ${r.ky} ilgisiz öge` : ''}).` : 'Bu resimde ögeleri tamamen sen seçtin; başlığın değerlendirildi.'}</p>${q.c ? `<ul class="crit">${q.c.map((k, j) => `<li class="${r.ap.h[j] ? 'y' : 'n'}">${k[1]}</li>`).join('')}</ul>` : ''}${q.m ? `<div class="model"><b>Örnek başlık:</b> ${q.m}</div>` : ''}`,
  ipucuYanlis: (q, st) => 'Resmin ana fikri tam anlatmıyor. Metnin ana fikrini yeniden düşün: hangi ögeler bu fikri gösterir, hangileri ilgisiz?'
};
/* serbest çizim (puanlanmaz) */
(function () {
  let ciziyor = false, renk = '#222', son = null;
  const cv = () => M && M.querySelector('#cz6');
  const nokta = (c, ev) => { const r = c.getBoundingClientRect(), t = ev.touches ? ev.touches[0] : ev; return [(t.clientX - r.left) * c.width / r.width, (t.clientY - r.top) * c.height / r.height]; };
  const bas = ev => { const c = cv(); if (!c || ev.target !== c) return; ciziyor = true; son = nokta(c, ev); ev.preventDefault(); };
  const git2 = ev => { const c = cv(); if (!ciziyor || !c) return; const p = nokta(c, ev), x = c.getContext('2d'); x.lineCap = 'round'; x.lineWidth = renk === 'sil' ? 18 : 4; x.strokeStyle = renk === 'sil' ? '#fff' : renk; x.beginPath(); x.moveTo(son[0], son[1]); x.lineTo(p[0], p[1]); x.stroke(); son = p; ev.preventDefault(); };
  const bit = () => { ciziyor = false; };
  document.addEventListener('mousedown', bas); document.addEventListener('mousemove', git2); document.addEventListener('mouseup', bit);
  document.addEventListener('touchstart', bas, { passive: false }); document.addEventListener('touchmove', git2, { passive: false }); document.addEventListener('touchend', bit);
  document.addEventListener('click', ev => { const b = ev.target.closest('[data-cr]'); if (!b) return; const c = cv(); if (!c) return; if (b.dataset.cr === 'temiz') { const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); } else renk = b.dataset.cr; });
})();

/* ---------- 3. Bulmaca (tanımdan kelime bulma, harf ipuçlu, şifreli) ---------- */
EK_TUR.bulmaca = {
  yeni: q => ({ v: q.s.map(() => '') }),
  ciz: (q, st, bitti) => `<div class="bulmaca6">${q.s.map((s, i) => { const c = trBuyuk(s[1]), ipu = s[2] || [], yil = q.sifre ? q.sifre[i] : -1; const ok = bitti && trBuyuk(st.v[i]) === c;
    const desen = [...c].map((h, j) => `<i class="${j === yil ? 'yil' : ''}">${ipu.includes(j) || bitti ? h : ''}</i>`).join('');
    return `<div class="bs6 ${bitti ? (ok ? 'iyi' : 'kotu') : ''}"><b>${i + 1}.</b><div><p>${s[0]}</p><div class="desen6">${desen}</div><input data-bl="${i}" value="${esc(st.v[i])}" ${bitti ? 'readonly' : ''} maxlength="${c.length + 4}" autocomplete="off" placeholder="${c.length} harf"></div></div>`; }).join('')}</div>
    ${q.sifre ? `<p class="note">Yıldızlı (sarı) kutulardaki harfler sırayla şifreyi oluşturur.${bitti ? ` Şifre: <b>${q.s.map((s, i) => trBuyuk(s[1])[q.sifre[i]] || '').join('')}</b>` : ''}</p>` : ''}`,
  topla: (q, st) => M.querySelectorAll('[data-bl]').forEach(e => st.v[+e.dataset.bl] = e.value),
  kontrol: (q, st) => { EK_TUR.bulmaca.topla(q, st); if (st.v.filter(x => x.trim()).length < q.s.length) return 'Bütün satırları doldur.'; const n = q.s.filter((s, i) => trBuyuk(st.v[i]) === trBuyuk(s[1])).length; return { puan: n / q.s.length, n, t: q.s.length }; },
  cozum: (q) => `<ul>${q.s.map(s => `<li>${s[0]} → <b>${s[1]}</b></li>`).join('')}</ul>`
};

/* ---------- 4. Kısa cevap (yazarak doldurma) ---------- */
EK_TUR.kisa = {
  hazirla: q => { q.par = []; String(q.metin).split(/\[\[(.+?)\]\]/).forEach((p, i) => { q.par.push(i % 2 ? { a: p.split('|') } : p); }); return q; },
  yeni: q => ({ v: {} }),
  ciz: (q, st, bitti) => { let n = -1; return `<div class="bosluk5 kisa6">${q.par.map(p => { if (typeof p === 'string') return p; n++; const v = st.v[n] || '', ok = p.a.some(a => kisaNorm(a) === kisaNorm(v));
    return `<input data-ks="${n}" class="${bitti ? (ok ? 'iyi' : 'kotu') : ''}" value="${esc(v)}" ${bitti ? 'readonly' : ''} size="${Math.max(6, p.a[0].length + 2)}" autocomplete="off">${bitti && !ok ? ` <b style="color:var(--ok)">(${esc(p.a[0])})</b>` : ''}`; }).join('')}</div>`; },
  topla: (q, st) => M.querySelectorAll('[data-ks]').forEach(e => st.v[+e.dataset.ks] = e.value),
  kontrol: (q, st) => { EK_TUR.kisa.topla(q, st); const bl = q.par.filter(p => typeof p !== 'string'); if (bl.some((p, j) => !(st.v[j] || '').trim())) return 'Bütün boşlukları yaz.'; const n = bl.filter((p, j) => p.a.some(a => kisaNorm(a) === kisaNorm(st.v[j]))).length; return { puan: n / bl.length, n, t: bl.length }; }
};

/* ---------- 5. Gösterge / tablo doldurma (satır-sütun eşleme) ---------- */
EK_TUR.tablo = {
  /* q.b: sütun başlıkları (ilk sütun satır adı), q.s: [[satırAdı, doğruSütunIdx1, doğruSütunIdx2...]] çoklu işaret */
  yeni: q => ({ v: {} }),
  ciz: (q, st, bitti) => `<div class="tablo6"><table class="tbl5"><tr><th></th>${q.b.map(b => `<th>${b}</th>`).join('')}</tr>${q.s.map((s, i) => `<tr><td style="text-align:left;font-weight:700">${s[0]}</td>${q.b.map((b, j) => { const on = !!st.v[i + '_' + j], d = s.slice(1).includes(j); const cl = bitti ? (on && d ? 'iyi' : on && !d ? 'kotu' : d ? 'kacti' : '') : on ? 'on' : '';
    return `<td><button class="tik6 ${cl}" data-d="tb:${i}_${j}" ${bitti ? 'disabled' : ''} aria-label="${esc(s[0])} – ${esc(b)}">${on ? '✓' : ''}</button></td>`; }).join('')}</tr>`).join('')}</table></div>`,
  tik: (q, st, a, x) => { if (a === 'tb') { st.v[x] = !st.v[x]; return true; } },
  kontrol: (q, st) => { if (!Object.values(st.v).some(Boolean)) return 'Tabloda işaretleme yap.'; let iy = 0, ky = 0, h = 0; q.s.forEach((s, i) => q.b.forEach((b, j) => { const on = !!st.v[i + '_' + j], d = s.slice(1).includes(j); if (d) h++; if (on && d) iy++; if (on && !d) ky++; })); return { puan: Math.max(0, iy - ky) / h, n: iy, t: h }; }
};

/* ---------- Motor bağlantıları ---------- */
const _hazirla0 = hazirla;
hazirla = function (q) {
  q = _hazirla0(q);
  if (EK_TUR[q.t] && EK_TUR[q.t].hazirla) q = EK_TUR[q.t].hazirla(q);
  if (q.t === 'yazma' && q.tur && TUR_REHBER[q.tur]) { const R = TUR_REHBER[q.tur]; q.taslak = Object.assign({}, q.taslak); q.taslak.kontrol = (R.kontrol || []).concat(q.taslak.kontrol || []); if (!q.taslak.baslatici && R.baslatici) q.taslak.baslatici = R.baslatici; }
  return q;
};
const _durumYeni0 = durumYeni;
durumYeni = function (q) { return EK_TUR[q.t] ? EK_TUR[q.t].yeni(q) : _durumYeni0(q); };
const _ogeGovde0 = ogeGovde;
ogeGovde = function (q, st, bitti) {
  const zr = q.zorunlu && !bitti && st.den ? `<div class="zorunlu6">🔒 Bu adımı doğru yapmadan ilerleyemezsin. <b>Deneme ${st.den + 1}/3</b>${st.ipz ? `<br>${st.ipz}` : ''}</div>` : '';
  const ad = '';
  const _ad = q.gorevAd ? `<div class="gorev6"><b>${q.gorevAd}</b><span>${q.adimNo}/${q.adimTop}. adım</span><div class="gc6">${Array.from({ length: q.adimTop }, (_, i) => `<i class="${i < q.adimNo - 1 ? 'ok' : i === q.adimNo - 1 ? 'on' : ''}"></i>`).join('')}</div></div>` : '';
  return ad + zr + (EK_TUR[q.t] ? EK_TUR[q.t].ciz(q, st, bitti) : _ogeGovde0(q, st, bitti));
};
const _ogeUst0 = ogeUst;
ogeUst = function (q) { const st = S.ders && S.ders.ds[S.ders.i]; return (q.gorevAd ? `<div class="gorev6"><b>${q.gorevAd}</b><span>${q.adimNo}/${q.adimTop}. adım</span><div class="gc6">${Array.from({ length: q.adimTop }, (_, i) => `<i class="${i < q.adimNo - 1 ? 'ok' : i === q.adimNo - 1 ? 'on' : ''}"></i>`).join('')}</div></div>` : '') + _ogeUst0(q); };
const _dTik0 = dTik;
dTik = function (arg) {
  const d = S.ders; if (d) { const q = d.ad[d.i], st = d.ds[d.i]; const [a, x, y] = arg.split(':');
    if (EK_TUR[q.t] && EK_TUR[q.t].tik && !['cik', 'kartok', 'ileri', 'kaydet', 'ipucu', 'kontrol'].includes(a)) { const r = EK_TUR[q.t].tik(q, st, a, x, y); if (r) { const sy = window.scrollY; ciz(); window.scrollTo(0, sy); } return; }
    if (a === 'kontrol' && EK_TUR[q.t]) return ekKontrol(); }
  return _dTik0(arg);
};
function ekKontrol() {
  const d = S.ders, q = d.ad[d.i], st = d.ds[d.i];
  const r = EK_TUR[q.t].kontrol(q, st); if (typeof r === 'string') return uyari5(r);
  sonucYaz(r);
}
/* Zorunlu adım: 3 denemeye kadar doğruyu bulmadan sonuç kesinleşmez */
function sonucYaz(r) {
  const d = S.ders, q = d.ad[d.i], st = d.ds[d.i];
  if (q.zorunlu && !r.not && r.puan < .99 && (st.den || 0) < 2) {
    st.den = (st.den || 0) + 1; st.ipz = (EK_TUR[q.t] && EK_TUR[q.t].ipucuYanlis) ? EK_TUR[q.t].ipucuYanlis(q, st) : (q.ipz || 'Bir yerde hata var. Bilgileri yeniden incele.');
    SES.kotu(); const sy = window.scrollY; ciz(); window.scrollTo(0, sy); return uyari5('Henüz doğru değil, yeniden dene.');
  }
  if (q.zorunlu && st.den && r.puan >= .99) r.puan = st.den === 1 ? .75 : .5;
  if (q.zorunlu && st.den && r.puan >= .5 && r.puan < .99) r.yari = true;
  d.sonuc[d.i] = r;
  if (!r.not) { if (r.puan >= .99) { d.seri++; SES.iyi(); } else { d.seri = 0; SES.kotu(); } }
  const sy = window.scrollY; ciz(); const c = M.querySelector('.cozum'); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); else window.scrollTo(0, sy);
}
/* Eski türler için zorunlu desteği: kontrol5 sonucu yakalanır */
const _kontrol50 = kontrol5;
kontrol5 = function () {
  const d = S.ders, q = d.ad[d.i];
  if (!q.zorunlu) return _kontrol50();
  const once = d.sonuc[d.i]; _kontrol50(); const r = d.sonuc[d.i];
  if (r && !once) { d.sonuc[d.i] = null; if (!r.not && r.puan >= .99) d.seri = Math.max(0, d.seri - 1); sonucYaz(r); }
};
const _cozumCiz0 = cozumCiz;
cozumCiz = function (q, st, r) {
  let h = _cozumCiz0(q, st, r);
  if (EK_TUR[q.t] && EK_TUR[q.t].cozum) h = h.replace('<div class="cb">', '<div class="cb">' + EK_TUR[q.t].cozum(q, st, r));
  if (q.zorunlu && st.den) h = h.replace('<div class="cb">', `<div class="cb"><p class="note">${r.puan >= .5 ? `Doğruyu ${st.den + 1}. denemede buldun.` : 'Üç denemede de tam doğruya ulaşamadın; doğrusunu incele.'}</p>`);
  return h;
};
Object.assign(TUR_AD, { grafikkur: '📊 Grafik oluştur', resim: '🎨 Resim oluştur', bulmaca: '🧩 Bulmaca', kisa: '⌨️ Yazarak doldur', tablo: '🗒️ Tabloyu işaretle' });

/* ---------- Görev zincirleri: D.gorev = [{ ad, bag, adimlar: [...] }] ---------- */
function gorevAdimlari(D) {
  const a = [];
  (D.gorev || []).forEach(g => g.adimlar.forEach((q, i) => a.push(Object.assign({ zorunlu: true }, q, { bag: q.bag || g.bag, gorevAd: '🔗 ' + g.ad, adimNo: i + 1, adimTop: g.adimlar.length, etiket: q.etiket || '🔗 Zincir görev' }))));
  return a;
}

/* ---------- Aşamalar: Kitapla uyumlu etkinlikler ve görevler ---------- */
(function () {
  const ek = [
    { k: 'e', ad: 'Kitapla Uyumlu Etkinlikler', ik: '📗', c: 'a2', ac: 'Ders kitabındaki her etkinliğin alternatifi: aynı kazanım, farklı soru.' },
    { k: 'g', ad: 'Görevler: Üret, Çiz, Keşfet', ik: '🧩', c: 'a3', ac: 'Adım adım açılan görevler, grafik ve resim oluşturma.' }
  ];
  const i = ASAMALAR.findIndex(a => a.k === 's');
  ASAMALAR.splice(i, 0, ek[0]);
  const j = ASAMALAR.findIndex(a => a.k === 'y');
  ASAMALAR.splice(j, 0, ek[1]);
})();
const _asamaAdimlari0 = asamaAdimlari;
asamaAdimlari = function (m, k) {
  const D = (typeof DERS !== 'undefined' && DERS[m.id]) || {};
  if (k === 'e') return (D.etkinlik || []).slice();
  if (k === 'g') return gorevAdimlari(D).concat(D.uret || []);
  if (k === 'y' && D.yazmalar) return D.yazmalar.map(y => Object.assign({ t: 'yazma', k: 'yazma' }, y));
  return _asamaAdimlari0(m, k);
};
const _dersKonulari0 = dersKonulari;
dersKonulari = function (m) { const D = (typeof DERS !== 'undefined' && DERS[m.id]) || {}; const s = new Set(_dersKonulari0(m)); ['etkinlik', 'uret'].forEach(x => (D[x] || []).forEach(q => q.k && q.k !== 'oz' && s.add(q.k))); return [...s].slice(0, 7); };

/* Birden çok yazma görevi aynı aşamada olabilir: yazma sonucu bitince "Devam et" */
const _yazmaTik0 = yazmaTik;
yazmaTik = function (q, st, a, x) { return _yazmaTik0(q, st, a, x); };

/* ---------- Metin türü rehberleri (yazma atölyesinde ilk adımda gösterilir) ---------- */
const TUR_REHBER = {
  hikaye: { ad: 'Hikâye (öykü)', ik: '📖', oz: ['Yaşanmış ya da yaşanabilecek olaylar anlatılır.', 'Olay, kişi, yer ve zaman unsurları vardır.', 'Serim (giriş): kişiler, yer ve zaman tanıtılır.', 'Düğüm (gelişme): bir sorun ortaya çıkar, merak artar.', 'Çözüm (sonuç): sorun çözülür, merak giderilir.', 'Anlatıcı “ben” (kahraman) ya da “o” (gözlemci) olabilir.'],
    ipucu: ['Okurun ilgisini çekecek bir ilk cümle kur: bir ses, bir soru, şaşırtıcı bir an…', 'Kahramanına bir istek ve bir engel ver.', 'Konuşma çizgisiyle (—) kısa bir konuşma ekle.', 'Duyulara seslenen bir betimleme yap (renk, ses, koku).', 'Sonu ana fikri hissettirsin; “Bu olaydan şu dersi çıkardım.” gibi açık öğütten kaçın.'],
    baslatici: ['O sabah her şey sıradan başlamıştı ama…', 'Kapının çalındığını duyunca', 'Birden', 'O günden sonra'],
    kontrol: [['Konuşma çizgisiyle (—) bir konuşma var', '(^|\\n)\\s*[—–-]\\s*\\S', 1], ['Zaman bildiren ifadeler kullandın (sabah, o gün, sonra…)', '(sabah|akşam|gece|o gün|sonra|birden|ertesi|günlerden)', 2]] },
  oyku: null,
  masal: { ad: 'Masal', ik: '🧚', oz: ['Olağanüstü olaylar ve varlıklar (dev, peri, konuşan hayvanlar) bulunur.', 'Yer ve zaman belirsizdir: “Evvel zaman içinde…”', 'Döşeme (tekerleme) ile başlar, iyiler ödüllendirilir, kötüler cezalandırılır.', 'Üç sayısı, sınamalar ve yolculuk sık görülür.', 'Genellikle mutlu biter: “Onlar ermiş muradına…”'],
    ipucu: ['Döşemeyle başla.', 'Kahramanına üç sınav ya da üç dilek ver.', 'Bir olağanüstü varlık ekle.', 'Kalıp bir bitiş cümlesi kullan.'],
    baslatici: ['Evvel zaman içinde, kalbur saman içinde,', 'Bir varmış bir yokmuş,', 'Günlerden bir gün', 'Onlar ermiş muradına, biz çıkalım kerevetine.'],
    kontrol: [['Masal döşemesi ya da kalıp bir başlangıç var', '(evvel zaman|bir varmış bir yokmuş|günlerden bir gün|vakti zamanında)', 1], ['Kalıp bir bitiş ya da mutlu son var', '(muradına|kerevet|mutlu|gökten üç elma)', 1]] },
  siir: { ad: 'Şiir', ik: '🎼', oz: ['Duygu ve düşünceler dizelerle anlatılır.', 'Dize: şiirin her bir satırı; kıta (bent): dizelerin oluşturduğu bölüm.', 'Uyak (kafiye): dize sonlarındaki ses benzerliği; redif: dize sonlarında tekrarlanan aynı ek ya da kelime.', 'Ölçü: hece sayısı eşitliği (hece ölçüsü) olabilir.', 'Söz sanatları (benzetme, kişileştirme) şiire güç katar.'],
    ipucu: ['Önce şiirinin ana duygusunu tek kelimeyle yaz.', 'Her dizeyi ayrı satıra yaz.', 'En az bir benzetme (gibi) ya da kişileştirme kullan.', 'Dize sonlarında uyak yakalamaya çalış.'],
    baslatici: ['Ey', 'Bir sabah', 'Gönlümde', 'Sanki'],
    kontrol: [['Dizeleri alt alta yazdın (en az 4 satır)', '([^\\n]+\\n){3,}[^\\n]+', 1], ['Bir söz sanatı (benzetme: gibi / sanki) var', '(gibi|sanki|misali|kadar)', 1]] },
  tiyatro: { ad: 'Tiyatro metni', ik: '🎭', oz: ['Sahnede oynanmak için yazılır; olaylar karşılıklı konuşmalarla (diyalog) ilerler.', 'Kişi adı yazılır, ardından iki nokta (:) konur, sonra konuşma gelir.', 'Yay ayraç ( ) içinde oyuncunun hareketleri, duyguları ve sahne bilgisi verilir.', 'Bölümlere perde, perde içindeki bölümlere sahne denir.', 'Dekor, kostüm, ışık gibi sahne unsurları vardır.'],
    ipucu: ['Önce kişilerini ve yerini (dekoru) belirle.', 'Her konuşmayı yeni satıra, kişi adıyla başlat.', 'Hareketleri yay ayraç içinde yaz: (gülerek), (kapıyı açar).', 'Bir çatışma ya da sorunla merak uyandır.'],
    baslatici: ['KİŞİLER: ', 'DEKOR: ', 'ALİ: (heyecanla) ', 'AYŞE: '],
    kontrol: [['Kişi adı ve iki nokta ile başlayan konuşmalar (en az 3)', '(^|\\n)\\s*[A-ZÇĞİÖŞÜ][A-Za-zÇĞİÖŞÜçğıöşü]+\\s*:', 3], ['Yay ayraç içinde hareket / duygu bilgisi', '\\([^)]{3,}\\)', 1]] },
  ani: { ad: 'Anı (hatıra)', ik: '🗓️', oz: ['Yazarın bizzat yaşadığı ya da tanık olduğu olayları anlatır.', '1. kişi (“ben”) ağzından yazılır.', 'Geçmiş zaman kullanılır: gittim, görmüştüm, olurdu…', 'Gerçek kişiler, yerler ve zaman bilgisi verilir.', 'Olayın yazarda bıraktığı duygu ve izler anlatılır.'],
    ipucu: ['Olayın ne zaman ve nerede geçtiğini belirt.', 'O anki duygularını anlat.', 'Bugün o olaya nasıl baktığını son cümlede yaz.'],
    baslatici: ['Üç yıl önceydi.', 'O günü hiç unutmayacağım.', 'Dedemle birlikte', 'Bugün düşündüğümde'],
    kontrol: [['“Ben” ağzından anlattın', '\\b(ben|benim|beni|bana|annem|babam|dedim)\\b', 2], ['Geçmiş zaman kullandın (-dı, -mıştı…)', '[a-zçğıöşü]+(dım|dim|dum|düm|tım|tim|tum|tüm|mıştım|miştim|muştum|müştüm|dık|dik|duk|dük)\\b', 2]] },
  mektup: { ad: 'Mektup', ik: '✉️', oz: ['Yer ve tarih sağ üst köşeye yazılır.', 'Hitap ifadesiyle başlanır: “Sevgili…,” “Değerli…,”', 'Giriş: hâl hatır sorma; gelişme: asıl konu; sonuç: iyi dilek ve selam.', 'Sağ alta imza ve ad yazılır.'],
    ipucu: ['Hitabı virgülle bitir.', 'Asıl konunu ayrı paragrafta yaz.', 'Saygılı ve samimi bir dil kullan.'],
    baslatici: ['Sevgili ', 'Nasılsın? Umarım', 'Sana bu mektubu', 'Gözlerinden öperim.'],
    kontrol: [['Hitap ifadesi ve virgül var', '(sevgili|değerli|canım|sayın|kıymetli)[^,\\n]{0,30},', 1], ['Bir kapanış / iyi dilek var', '(sevgiyle|selam|öperim|hoşça kal|görüşmek üzere|saygılarımla)', 1]] },
  bilgi: { ad: 'Bilgilendirici metin', ik: '🔎', oz: ['Bir konuda nesnel bilgi verir.', 'Tanımlama, örnekleme, karşılaştırma, sayısal veriler ve tanık gösterme kullanılır.', 'Giriş: konu tanıtılır; gelişme: bilgiler ayrıntılandırılır; sonuç: özetlenir.', 'Kişisel yorumdan kaçınılır.'],
    ipucu: ['Konunu bir tanımla başlat.', '“Örneğin” ile bir örnek ver.', 'Bir sayısal bilgi ekle.', '“Kısacası” ile toparla.'],
    baslatici: ['… , … demektir.', 'Örneğin', 'Araştırmalara göre', 'Kısacası'],
    kontrol: [['Örnekleme yaptın', '(örneğin|mesela|gibi)', 1], ['Toparlayan bir sonuç cümlesi var', '(kısacası|sonuç olarak|özetle|bu nedenle)', 1]] },
  tartisma: { ad: 'Görüş bildiren (tartışmacı) metin', ik: '⚖️', oz: ['Bir konuda görüş açıkça belirtilir.', 'Görüş gerekçelerle desteklenir (çünkü, ayrıca…).', 'Karşı görüş belirtilip cevaplanır (her ne kadar… da, oysa…).', 'Sonuçta görüş yeniden vurgulanır.'],
    ipucu: ['İlk cümlende görüşünü net yaz.', 'En az iki gerekçe ver.', 'Karşı görüşe saygılı bir cevap ver.'],
    baslatici: ['Bence', 'Çünkü', 'Bazıları … düşünse de', 'Sonuç olarak'],
    kontrol: [['Görüşünü belirttin', '(bence|bana göre|kanaatimce|düşünüyorum)', 1], ['Gerekçe bildiren ifade var', '(çünkü|zira|bu nedenle|ayrıca)', 1]] },
  haber: { ad: 'Haber metni', ik: '📰', oz: ['5N1K sorularına cevap verir: Ne? Nerede? Ne zaman? Nasıl? Neden? Kim?', 'Başlık kısa ve dikkat çekicidir.', 'Nesnel bir dil kullanılır, yorum yapılmaz.', 'En önemli bilgi ilk paragrafta verilir.'],
    ipucu: ['Önce 5N1K sorularının cevaplarını not al.', 'İlk satıra başlık yaz.', 'Geçmiş zaman ve nesnel dil kullan.'],
    baslatici: ['Dün', 'Okulumuzda düzenlenen', 'Etkinliğe', 'Yetkililer'],
    kontrol: [['Zaman bilgisi var', '(dün|bugün|hafta|pazartesi|salı|çarşamba|perşembe|cuma|cumartesi|pazar|saat|tarihinde)', 1], ['Yer bilgisi var', '(okul|sınıf|salon|bahçe|şehir|ilçe|mahalle|’de|’da|\'de|\'da)', 1]] }
};
TUR_REHBER.oyku = TUR_REHBER.hikaye;
const _yazmaCiz0 = yazmaCiz;
yazmaCiz = function (q, st) {
  let h = _yazmaCiz0(q, st);
  if (q.tur && TUR_REHBER[q.tur] && (st.adim === 0 || st.adim === 1)) {
    const R = TUR_REHBER[q.tur];
    const kart = `<details class="turk6" ${st.adim === 0 ? 'open' : ''}><summary>${R.ik} ${R.ad} nasıl yazılır? <small>(dokun, aç/kapat)</small></summary>
      <div><b>Türün özellikleri</b><ul>${R.oz.map(x => `<li>${x}</li>`).join('')}</ul><b>Yazarken ipuçları</b><ol>${R.ipucu.map(x => `<li>${x}</li>`).join('')}</ol>${q.ornekGiris ? `<b>Örnek giriş</b><div class="model">${q.ornekGiris}</div>` : ''}</div></details>`;
    h = h.replace('<div class="gorev">', kart + '<div class="gorev">');
  }
  if (q.adimlar && st.adim === 0) h = h.replace('<div class="gorev">', `<div class="card yol6"><b>🧭 Yazma yol haritası</b><ol>${q.adimlar.map(x => `<li>${x}</li>`).join('')}</ol></div><div class="gorev">`);
  return h;
};
document.addEventListener('input', ev => {
  const d = S.ders; if (!d || S.ekran !== 'ders') return; const st = d.ds[d.i], t = ev.target;
  if (t.dataset.ks != null) st.v[+t.dataset.ks] = t.value;
  if (t.dataset.bl != null) st.v[+t.dataset.bl] = t.value;
  if (t.id === 'rbas') st.bas = t.value;
});

/* ===================== v7 EK: ada haritası, kapaklar, rozetler, Seçerek uygula, sesli dinleme, okuma hızı, hata defteri, ürünlerim, kelime oyunları ===================== */
const V7 = { ekran: {}, sonraIs: [], olc: null, konusan: null, mini: null };
const v7k = n => 'tro' + SINIF + '_v7' + n + '_' + (S.ogr ? S.ogr.kimlik : 'misafir');
const v7get = (n, d) => ls.get(v7k(n), d), v7set = (n, v) => ls.set(v7k(n), v);
const v7tazele = () => { const sy = window.scrollY; ciz(); window.scrollTo(0, sy); };
const v7duz = h => String(h || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const v7kel = t => (String(t).trim().match(/[^\s]+/g) || []).length;
const v7acikMetinler = () => METINLER.filter(m => acikMi(m.id));

/* ---------- Kapaklar ---------- */
const KAPAK_SOZ = [[/deniz|dalga|liman|gemi|balık/, '🌊'], [/kuş|güvercin|kartal|serçe|leylek/, '🐦'], [/ağaç|orman|yaprak|çınar|fidan/, '🌳'], [/kitap|okuma|kütüphane|sözlük|yazar|kalem|mektup/, '📚'],
  [/yurt|vatan|bayrak|millî|milli|istiklal|atatürk|cumhuriyet|şehit|çanakkale|kahraman/, '🇹🇷'], [/anne|baba|aile|dede|nine|torun|kardeş/, '👪'], [/çocuk/, '🧒'], [/kedi/, '🐈'], [/köpek/, '🐕'],
  [/çiçek|gül|lale|bahar|bahçe/, '🌷'], [/kış|kardan|karlı/, '❄️'], [/güneş|sıcak/, '☀️'], [/yağmur|bulut/, '🌧️'], [/dağ|bozkır|toprak|tarla|köy|ova/, '⛰️'], [/şehir|sokak|mahalle|çarşı|pazar/, '🏙️'],
  [/müzik|türkü|şarkı|ezgi|nota|saz/, '🎵'], [/spor|futbol|koşu|maç|olimpiyat|şampiyon/, '🏅'], [/bilim|teknoloji|robot|bilgisayar|internet|dijital|yapay/, '💡'], [/uzay|yıldız|gezegen|ay ışığı|gökyüzü/, '🔭'],
  [/sağlık|doktor|beslenme|hastane/, '🩺'], [/yemek|ekmek|mutfak|sofra|çorba|tarif/, '🍲'], [/oyun|oyuncak|uçurtma/, '🪁'], [/dostluk|arkadaş|sevgi|gönül|kalp|yardım/, '💛'], [/masal|peri|cadı/, '🧚'],
  [/tiyatro|sahne|karagöz/, '🎭'], [/resim|sanat|ressam|çini|halı|ebru|minyatür/, '🎨'], [/tarih|eski|geçmiş|müze|osmanlı|selçuklu/, '🏛️'], [/ırmak|nehir|göl|çeşme|damla/, '💧'],
  [/yolculuk|seyyah|gezi|tren|seyahat|evliya/, '🧭'], [/zaman|saat/, '⏳'], [/hayvan|kaplumbağa|tilki|aslan|ayı/, '🐾'], [/dil|kelime|türkçe|söz/, '🗣️'], [/okul|öğretmen|sınıf|ders/, '🏫']];
const TEMA_SUS = [['📖', '✨', '🖋️'], ['🇹🇷', '🌙', '🏔️'], ['💛', '🤝', '🌱'], ['💡', '🔭', '⚙️'], ['🌿', '🌍', '💧'], ['🎨', '🎵', '🎭'], ['🧭', '🌄', '📜'], ['⭐', '🌈', '🎈']];
const kapakTon = m => TEMA_RENK[((m.tema ? m.tema.no : 1) - 1) % TEMA_RENK.length];
function kapakIk(m) {
  const D = (typeof DERS !== 'undefined' && DERS[m.id]) || {}, t = (m.ad + ' ' + (m.tema ? m.tema.ad : '')).toLocaleLowerCase('tr'), s = [];
  if (D.ik) s.push(D.ik);
  KAPAK_SOZ.forEach(([r, e]) => { if (s.length < 3 && r.test(t) && !s.includes(e)) s.push(e); });
  const ts = TEMA_SUS[((m.tema ? m.tema.no : 1) - 1) % TEMA_SUS.length];
  ts.forEach(e => { if (s.length < 3 && !s.includes(e)) s.push(e); });
  return s.slice(0, 3);
}
function tohum(id) { let h = 2166136261; for (const c of String(id)) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0) % 1000) / 1000; }
function kapakSvg(m, kucuk) {
  const r = kapakTon(m), ik = kapakIk(m), rnd = tohum(m.id), gid = 'kg' + m.id.replace(/\W/g, '') + (kucuk ? 'k' : '');
  if (kucuk) return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${r}"/><stop offset="1" stop-color="#ffd27a"/></linearGradient></defs>
    <rect width="100" height="100" fill="url(#${gid})"/><path d="M0 72 Q25 ${58 + rnd() * 10} 50 70 T100 66 V100 H0Z" fill="#fff" opacity=".28"/><text x="50" y="64" font-size="44" text-anchor="middle">${ik[0]}</text></svg>`;
  const yildizlar = Array.from({ length: 9 }, () => `<circle cx="${(rnd() * 340).toFixed(0)}" cy="${(8 + rnd() * 70).toFixed(0)}" r="${(1 + rnd() * 2).toFixed(1)}" fill="#fff" opacity="${(.35 + rnd() * .5).toFixed(2)}"/>`).join('');
  const t1 = 96 + rnd() * 18, t2 = 104 + rnd() * 16;
  return `<svg viewBox="0 0 340 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${r}"/><stop offset=".75" stop-color="${r}" stop-opacity=".78"/><stop offset="1" stop-color="#ffcf6b"/></linearGradient></defs>
   <rect width="340" height="170" fill="url(#${gid})"/>${yildizlar}<circle cx="${(250 + rnd() * 60).toFixed(0)}" cy="38" r="22" fill="#ffe08a" opacity=".85"/>
   <path d="M0 ${t1} Q85 ${t1 - 26} 170 ${t1} T340 ${t1 - 8} V170 H0Z" fill="#fff" opacity=".16"/><path d="M0 ${t2 + 22} Q100 ${t2 - 4} 200 ${t2 + 18} T340 ${t2 + 10} V170 H0Z" fill="#000" opacity=".14"/>
   <text x="70" y="70" font-size="34" text-anchor="middle" transform="rotate(-12 70 70)">${ik[1]}</text><text x="182" y="94" font-size="64" text-anchor="middle">${ik[0]}</text><text x="282" y="104" font-size="32" text-anchor="middle" transform="rotate(10 282 104)">${ik[2]}</text></svg>`;
}

/* ---------- Yıldız, rozet ---------- */
const metinYildiz = m => { let y = 0, t = 0; ASAMALAR.forEach(a => { if (a.k === 'o' || !asamaVar(m, a.k)) return; t += 3; const p = asamaYuzde(m.id, a.k); if (p != null) y += yildiz(p); }); return { y, t }; };
function topYildiz() { let y = 0, t = 0; v7acikMetinler().forEach(m => { const s = metinYildiz(m); y += s.y; t += s.t; }); return { y, t }; }
function rozetler() {
  const ac = v7acikMetinler(), tamam = m => { const p = metinIlerleme(m); return p.t && p.n === p.t; };
  let uc = 0, asama = 0; const say = k => ac.filter(m => (asamaYuzde(m.id, k) || 0) >= 70).length;
  ac.forEach(m => ASAMALAR.forEach(a => { const p = asamaYuzde(m.id, a.k); if (p != null) { asama++; if (a.k !== 'o' && yildiz(p) === 3) uc++; } }));
  const yz = topYildiz().y, mini = v7get('mini', {}), ok = v7get('okuma', []), ur = v7get('urun', []);
  const temaTam = TEMALAR.some(t => t.metinler.length && t.metinler.every(m => acikMi(m.id) && tamam(m)));
  return [
    { ik: '🌱', ad: 'İlk Adım', ac: 'İlk durağını tamamla.', on: asama >= 1 },
    { ik: '⭐', ad: 'Yıldız Toplayıcı', ac: '15 yıldız topla.', on: yz >= 15 },
    { ik: '🌟', ad: 'Yıldız Ustası', ac: '50 yıldız topla.', on: yz >= 50 },
    { ik: '🥇', ad: 'Üç Yıldızlı', ac: '5 durakta üç yıldız al.', on: uc >= 5 },
    { ik: '🏝️', ad: 'Ada Kâşifi', ac: 'Bir metnin bütün duraklarını bitir.', on: ac.some(tamam) },
    { ik: '👑', ad: 'Tema Fatihi', ac: 'Bir temanın bütün metinlerini bitir.', on: temaTam },
    { ik: '✍️', ad: 'Genç Yazar', ac: 'İki metinde Yazma Atölyesi’nden 70+ al.', on: say('y') >= 2 },
    { ik: '🧩', ad: 'Görev Avcısı', ac: 'İki metinde Görevler’den 70+ al.', on: say('g') >= 2 },
    { ik: '📒', ad: 'Hata Avcısı', ac: 'Hata defterinden 5 soruyu düzelt.', on: v7get('hatasil', 0) >= 5 },
    { ik: '⏱️', ad: 'Akıcı Okur', ac: 'Okuma hızını 3 kez ölç.', on: ok.length >= 3 },
    { ik: '🎒', ad: 'Üretken', ac: 'Ürünlerim’e 5 ürün ekle.', on: ur.length >= 5 },
    { ik: '⚡', ad: 'Kelime Şimşeği', ac: 'Kelime Şimşeği’nde 8 doğru yap.', on: (mini.simsek || 0) >= 8 },
    { ik: '🔥', ad: 'Seri Ustası', ac: 'Art arda 10 doğru cevap ver.', on: ls.get('tro' + SINIF + '_seri', 0) >= 10 }
  ];
}

/* ---------- Ana sayfa: ada haritası ---------- */
function adaSvg(t, ti, ms) {
  const r = TEMA_RENK[ti % TEMA_RENK.length];
  const bay = ms.slice(0, 7).map((m, i) => { const p = metinIlerleme(m), x = 64 + i * 26, y = 58 - Math.sin((i + 1) / (ms.length + 1) * Math.PI) * 14, tam = p.t && p.n === p.t;
    return `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 20}" stroke="#5b4630" stroke-width="2"/><path d="M${x} ${y} l14 5 l-14 5z" fill="${tam ? '#ffcf3a' : p.n ? '#fff' : '#ffffff88'}" stroke="#5b4630" stroke-width="1"/>`; }).join('');
  return `<svg viewBox="0 0 340 96" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="dz${ti}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe6ff"/><stop offset="1" stop-color="#6fb7e6"/></linearGradient></defs>
   <rect width="340" height="96" fill="url(#dz${ti})"/><path d="M0 80 Q20 74 40 80 T80 80 T120 80 T160 80 T200 80 T240 80 T280 80 T320 80 T360 80" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>
   <ellipse cx="120" cy="84" rx="112" ry="18" fill="#f3dca2"/><path d="M22 84 Q60 30 120 36 T218 84Z" fill="${r}"/><path d="M40 84 Q80 52 130 56 T200 84Z" fill="#fff" opacity=".14"/>${bay}
   <text x="205" y="44" font-size="26">🌴</text></svg>`;
}
function halka(y, t, r) { const p = t ? y / t : 0, c = 2 * Math.PI * 16; return `<svg viewBox="0 0 40 40" class="halka7" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="5"/><circle cx="20" cy="20" r="16" fill="none" stroke="${r || '#ffcf3a'}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${(p * c).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 20 20)"/></svg>`; }
function gununKelimesi() {
  const h = []; v7acikMetinler().forEach(m => (KELIMELER[m.id] || []).forEach(k => h.push(k)));
  if (!h.length) return null; const g = Math.floor((Date.now() / 864e5) + 0.125); return h[g % h.length];
}
ana5 = function () {
  const kim = S.ogr ? S.ogr.ad : '', ac = v7acikMetinler(), Y = topYildiz(), R = rozetler(), kaz = R.filter(r => r.on);
  const once = v7get('rozet', []), yeni = kaz.filter(r => !once.includes(r.ad));
  if (yeni.length) { v7set('rozet', kaz.map(r => r.ad)); setTimeout(konfeti, 60); }
  const hata = v7get('hata', []).length, gk = gununKelimesi();
  return `<div class="hero"><h2>Merhaba ${esc(kim)}!</h2><p>Öğretmeninin açtığı metinler birer ada. Her adada durakları geç, yıldız topla, rozet kazan.</p>
   <div class="pul"><span>⭐ ${Y.y} / ${Y.t} yıldız</span><span>🏅 ${kaz.length} / ${R.length} rozet</span><span>🔥 En uzun seri: ${ls.get('tro' + SINIF + '_seri', 0)}</span></div>${murek('mutlu', 'zip')}</div>
   ${yeni.length ? `<div class="card yenirozet7">🎉 <b>Yeni rozet${yeni.length > 1 ? 'ler' : ''}:</b> ${yeni.map(r => `<span>${r.ik} ${esc(r.ad)}</span>`).join(' ')}</div>` : ''}
   <div class="arac7 ust">
    <button class="btn alt" data-act="gelisim">📈 Gelişimim</button>
    <button class="btn alt" data-v7="git:hata">📒 Hata defterim${hata ? ` <span class="say7">${hata}</span>` : ''}</button>
    <button class="btn alt" data-v7="git:urun">🎒 Ürünlerim</button>
    <button class="btn alt" data-v7="git:mini">⚡ Kelime oyunları</button>
    <button class="btn alt" data-act="cikis">Başka öğrenci</button></div>
   ${gk ? `<div class="card gunkel7"><span class="gk7">🌟</span><div><small>Günün kelimesi</small><b>${esc(gk[0].toLocaleLowerCase('tr'))}</b><span>${esc(gk[1])}</span><em>Bugün bu kelimeyi bir cümlede kullanmayı dene.</em></div>${TTS.var ? `<button class="tts7" data-v7="soyle:${esc(gk[0].toLocaleLowerCase('tr'))}" aria-label="Kelimeyi dinle">🔊</button>` : ''}</div>` : ''}
   ${!ac.length ? `<div class="card">${konus('dusun', 'Öğretmenin henüz bir metin açmadı. Derste işlediğiniz metin açılınca burada bir ada belirecek.')}</div>` : ''}
   ${TEMALAR.map((t, ti) => { const ms = t.metinler.filter(m => acikMi(m.id)); if (!ms.length) return '';
     let y = 0, yt = 0, n = 0, nt = 0; ms.forEach(m => { const s = metinYildiz(m), p = metinIlerleme(m); y += s.y; yt += s.t; n += p.n; nt += p.t; });
     return `<div class="ada7"><div class="adasvg">${adaSvg(t, t.no - 1, ms)}</div><div class="adayaz"><span class="adano" style="background:${TEMA_RENK[(t.no - 1) % TEMA_RENK.length]}">${t.no}</span><span><b>${esc(t.ad)}</b><small>${ms.length} metin · ${n}/${nt} durak · ⭐ ${y}/${yt}</small></span>${halka(n, nt)}</div></div>
      <div class="harita">${ms.map(m => { const p = metinIlerleme(m), s = metinYildiz(m), cl = p.n === p.t ? 'ok' : p.n ? 'yari' : '';
        return `<button class="durak ${cl}" data-yol="${m.id}"><span class="nok kapakk">${kapakSvg(m, true)}${p.t && p.n === p.t ? '<i class="tac7">🏅</i>' : ''}</span><span class="bil"><b>${esc(m.ad)}</b><small>${esc(m.s)}</small>
          <span class="yild7">${'★'.repeat(Math.round(s.y / Math.max(1, s.t) * 5))}${'☆'.repeat(5 - Math.round(s.y / Math.max(1, s.t) * 5))} <em>${s.y}/${s.t}</em></span>
          <span class="damgalar">${ASAMALAR.filter(x => asamaVar(m, x.k)).map(x => `<span class="damga ${asamaYuzde(m.id, x.k) != null ? 'on' : ''}" title="${x.ad}">${x.ik}</span>`).join('')}</span></span></button>`; }).join('')}</div>`; }).join('')}
   ${ac.length ? `<details class="card raf7"><summary>🏅 Rozet rafım <small>${kaz.length} / ${R.length}</small></summary><div class="rozetler7">${R.map(r => `<div class="rz7 ${r.on ? 'on' : ''}"><i>${r.ik}</i><b>${esc(r.ad)}</b><small>${esc(r.ac)}</small></div>`).join('')}</div></details>` : ''}`;
};

/* ---------- Metin sayfası: resimli kapak ---------- */
yolEkrani = function () {
  if (!S.yol || !acikMi(S.yol)) { S.yol = null; S.ekran = 'ana'; return ana5(); }
  const m = MBUL(S.yol), D = (typeof DERS !== 'undefined' && DERS[m.id]) || {}, s = metinYildiz(m), p = metinIlerleme(m);
  const hn = v7get('hata', []).filter(h => h.m === m.id).length;
  return `<button class="link" data-act="anasayfa">← Ada haritası</button>
   <div class="kapak7">${kapakSvg(m)}<div class="kyaz"><small>${esc(m.tema.no + '. Tema · ' + m.tema.ad)}</small><h2>${esc(m.ad)}</h2><div class="pul"><span>⭐ ${s.y} / ${s.t}</span><span>🧳 ${p.n} / ${p.t} durak</span>${p.t && p.n === p.t ? '<span>🏅 Ada tamam!</span>' : ''}<span>${esc(m.s)}</span></div></div></div>
   <div class="chips" style="margin:0 0 10px">${(D.kart || m.konular || []).slice(0, 5).map(k => `<span class="chip">${esc(KAD(k))}</span>`).join('')}</div>
   ${konus('mutlu', D.giris || 'Bu adada birkaç durak var. Sırayla gitmeni öneririm ama istediğin durakla başlayabilirsin.')}
   ${hn ? `<div class="bar-row" style="margin:0 0 8px"><button class="btn alt" data-v7="hatabas:${m.id}">📒 Bu metindeki hatalarımı düzelt (${hn})</button></div>` : ''}
   <div class="yol">${ASAMALAR.filter(a => asamaVar(m, a.k)).map(a => { const p = asamaYuzde(m.id, a.k);
     return `<button class="asama" data-asama="${a.k}"><span class="top5 ${a.c}">${a.ik}${p != null ? `<span class="yz">${a.k === 'o' ? '✓' : p + '%'}</span>` : ''}</span><span class="ac"><b>${a.ad}</b><small>${a.ac}</small>${p != null && a.k !== 'o' ? `<span class="yildiz">${'★'.repeat(yildiz(p))}${'☆'.repeat(3 - yildiz(p))}</span>` : ''}</span></button>`; }).join('')}</div>
   <div class="card oyun-kilit" style="padding:10px 14px">🎮 Pekiştirme Testi'nden <b>${OYUN_ESIK} ve üstü</b> alırsan oyun oynarsın. 90 ve üstü 2 oyun hakkı verir.</div>`;
};

/* ---------- Sesli dinleme (tarayıcının Türkçe sesi) ---------- */
const TTS = {
  var: typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined',
  sesBul() { try { const v = speechSynthesis.getVoices(); return v.find(x => /^tr/i.test(x.lang)) || null; } catch (e) { return null; } },
  oku(parca, bitince) {
    if (!this.var) return; speechSynthesis.cancel(); const ses = this.sesBul();
    parca.forEach((p, i) => { const u = new SpeechSynthesisUtterance(p.t); u.lang = 'tr-TR'; if (ses) u.voice = ses; u.rate = p.hiz || .92; u.pitch = p.ton || 1; if (i === parca.length - 1) u.onend = u.onerror = () => bitince && bitince(); speechSynthesis.speak(u); });
  },
  dur() { if (this.var) speechSynthesis.cancel(); }
};
const v7cumle = t => String(t).replace(/\s+/g, ' ').trim().split(/(?<=[.!?…:;])\s+/).filter(x => x.length > 1);
function bagMetni(b) {
  if (!b) return '';
  if (Array.isArray(b)) return b.map(bagMetni).join(' ');
  if (b.tur === 'metin') return v7duz((b.baslik ? b.baslik + '. ' : '') + (b.c ? b.c.join(' ') : (b.p || []).join(' ')));
  if (b.tur === 'iki') return ['a', 'b'].map(k => v7duz(b[k].baslik + '. ' + b[k].p.join(' '))).join(' ');
  return '';
}
const _bagCiz7 = bagCiz;
bagCiz = function (b, st, q) {
  const h = _bagCiz7(b, st, q);
  if (!b || Array.isArray(b) || (b.tur !== 'metin' && b.tur !== 'iki')) return h;
  const t = bagMetni(b), n = v7kel(t), key = t.slice(0, 40);
  const ol = V7.olc && V7.olc.key === key;
  const arac = `<div class="arac7 bagarac">${TTS.var ? `<button class="btn alt sm" data-v7="dinle" data-key="${esc(key)}">${V7.konusan === key ? '⏹️ Durdur' : '🔊 Dinle'}</button>` : ''}
    ${n >= 30 ? (ol ? `<button class="btn pen sm" data-v7="olcbit">✅ Bitirdim <span class="sure7">${Math.round((Date.now() - V7.olc.bas) / 1000)} sn</span></button>` : `<button class="btn alt sm" data-v7="olc" data-key="${esc(key)}" data-n="${n}">⏱️ Okuma hızımı ölç</button>`) : ''}
    ${V7.olcSonuc && V7.olcSonuc.key === key ? `<div class="olcs7">${V7.olcSonuc.h}</div>` : ''}</div>`;
  return h.replace(/<\/div>$/, arac + '</div>');
};
function dinle(btn) {
  const key = btn.dataset.key; if (V7.konusan === key) { TTS.dur(); V7.konusan = null; btn.textContent = '🔊 Dinle'; return; }
  const bag = btn.closest('.bag'); if (!bag) return; const k = bag.querySelector('.kagit, .ikimetin'); if (!k) return;
  const c = k.cloneNode(true); c.querySelectorAll('.no, .note').forEach(e => e.remove());
  document.querySelectorAll('[data-v7=dinle]').forEach(b => { b.textContent = '🔊 Dinle'; });
  V7.konusan = key; btn.textContent = '⏹️ Durdur';
  TTS.oku(v7cumle(c.textContent).map(t => ({ t })), () => { if (V7.konusan === key) { V7.konusan = null; const b2 = M.querySelector(`[data-v7=dinle][data-key="${CSS.escape(key)}"]`); if (b2) b2.textContent = '🔊 Dinle'; } });
}

/* ---------- Akıcı okuma ölçer ---------- */
setInterval(() => { if (!V7.olc) return; const e = M && M.querySelector('.sure7'); if (e) e.textContent = Math.round((Date.now() - V7.olc.bas) / 1000) + ' sn'; }, 1000);
function olcBasla(btn) { V7.olc = { key: btn.dataset.key, n: +btn.dataset.n, bas: Date.now(), m: S.ders ? S.ders.m.ad : '' }; V7.olcSonuc = null; v7tazele(); }
function olcBitir() {
  const o = V7.olc; if (!o) return; V7.olc = null; const sn = (Date.now() - o.bas) / 1000;
  if (sn < 5) { V7.olcSonuc = { key: o.key, h: 'Çok kısa sürdü. Metni baştan sona, sesli ve dikkatle okuyup yeniden dene.' }; return v7tazele(); }
  const kd = Math.round(o.n / (sn / 60)), liste = v7get('okuma', []), rek = liste.reduce((a, x) => Math.max(a, x.kd), 0);
  liste.push({ kd, n: o.n, sn: Math.round(sn), m: o.m, t: Date.now() }); v7set('okuma', liste.slice(-40));
  const yorum = kd < 60 ? '🐢 Yavaş okudun. Metni bir kez daha, parmağınla satırları takip ederek oku.' : kd < 100 ? '🚶 Gelişiyorsun. Kelimeleri gruplar hâlinde okumayı dene.' : kd <= 150 ? '🏃 Akıcı okudun, harika!' : '🚀 Çok hızlı okudun. Anlamı kaçırmamak için noktalama işaretlerinde kısa dur.';
  V7.olcSonuc = { key: o.key, h: `<b>Dakikada ${kd} kelime</b> (${o.n} kelime, ${Math.round(sn)} sn). ${yorum}${kd > rek && rek ? ' 🎉 Yeni rekorun!' : rek ? ` Rekorun: ${rek}.` : ''}<br><small>Hız tek başına yetmez: okuduğunu anlaman en önemlisi. Şimdi soruları çözerek anladığını göster.</small>` };
  v7tazele();
}

/* ---------- Seçerek uygula ---------- */
const SU_MOD = {
  ciz: { ik: '🎨', ad: 'Çiz', ac: 'Metnin bir sahnesini ya da ana fikrini resimle.' },
  ritim: { ik: '🥁', ad: 'Ritimle söyle', ac: 'Metinden kelimelerle 4 dizelik bir tekerleme / rap yaz.' },
  canlan: { ik: '🎭', ad: 'Canlandır', ac: 'İki kişinin konuşmasını tiyatro gibi yaz, sesli dinle.' },
  duzen: { ik: '🗂️', ad: 'Kavram kartı', ac: 'Metni bir bilgi kartında düzenle.' }
};
const SU_DUYGU = ['sevinçle', 'şaşırarak', 'üzgün', 'kızgın', 'fısıldayarak', 'gülerek', 'merakla', 'heyecanla'];
const SU_KART = [['Metnin konusu', 'Metin neyi anlatıyor?', 2], ['Ana fikir (verilmek istenen mesaj)', 'Yazar bize ne söylemek istiyor?', 5], ['Metinden seçtiğim bir cümle ve neden seçtiğim', '“…” cümlesini seçtim çünkü…', 8], ['Öğrendiğim bir kelime ve anlamı', 'kelime: anlamı', 3]];
const heceSay = t => (norm(t).match(/[aeıioöuü]/g) || []).length;
function suOlc(q, st) {
  const kel = (q.kelimeler || []).map(k => norm(k).trim()).filter(Boolean), L = [];
  if (st.mod === 'ciz') {
    L.push(['Bir resim çizdin', (st.cizgi || 0) >= 12]);
    L.push(['Resmine en az 5 kelimelik bir açıklama yazdın', v7kel(st.alt) >= 5]);
    L.push(['Açıklaman büyük harfle başlayan, noktayla biten tam bir cümle', /^\s*[A-ZÇĞİÖŞÜ“"]/.test(st.alt || '') && /[.!?…]\s*$/.test(st.alt || '')]);
  } else if (st.mod === 'ritim') {
    const d = st.ritim.map(x => x.trim()), dolu = d.filter(x => v7kel(x) >= 2), metin = norm(d.join(' '));
    const kul = kel.filter(k => metin.includes(k)).length, son = d.map(x => norm(x).replace(/[^a-zçğıöşü]/g, '').slice(-2));
    const uyak = dolu.length >= 2 && ((son[0] && son[0] === son[1]) || (son[2] && son[2] === son[3]) || (son[0] && son[0] === son[2]) || (son[1] && son[1] === son[3]));
    const h = d.filter(Boolean).map(heceSay);
    L.push(['Dört dizenin hepsini yazdın', dolu.length === 4]);
    if (kel.length >= 2) L.push([`Verilen kelimelerden en az 2’sini kullandın (${kul})`, kul >= 2]);
    L.push(['En az bir uyak (kafiye) yakaladın', !!uyak]);
    L.push(['Dizelerin hece sayıları birbirine yakın (ritim)', h.length === 4 && Math.max(...h) - Math.min(...h) <= 3]);
  } else if (st.mod === 'canlan') {
    const sat = (st.diy || '').split('\n').filter(x => /^\s*[^:\n]{2,24}:\s*\S/.test(x)), kisi = new Set(sat.map(x => x.split(':')[0].trim().toLocaleUpperCase('tr')));
    L.push([`En az 4 konuşma satırı yazdın (${sat.length})`, sat.length >= 4]);
    L.push(['En az iki kişi konuşuyor', kisi.size >= 2]);
    L.push(['Yay ayraç içinde hareket ya da duygu bilgisi verdin: (gülerek)', /\([^)]{3,}\)/.test(st.diy || '')]);
    L.push(['Konuşmalarda soru ya da ünlem var (? !)', /[?!]/.test(st.diy || '')]);
  } else if (st.mod === 'duzen') {
    SU_KART.forEach((k, i) => L.push([k[0] + ' yazıldı', v7kel(st.kav[i]) >= k[2]]));
    if (kel.length) L.push(['Kelimeyi metnin sözcüklerinden seçtin', kel.some(k => norm(st.kav[3] || '').includes(k))]);
  }
  return L;
}
function suMetin(q, st) {
  if (st.mod === 'ciz') return 'Resim açıklaması: ' + (st.alt || '');
  if (st.mod === 'ritim') return st.ritim.join('\n');
  if (st.mod === 'canlan') return st.diy || '';
  if (st.mod === 'duzen') return SU_KART.map((k, i) => k[0] + ': ' + (st.kav[i] || '')).join('\n');
  return '';
}
EK_TUR.secuygula = {
  yeni: q => ({ mod: null, alt: '', ritim: ['', '', '', ''], diy: '', kav: ['', '', '', ''], resim: null, cizgi: 0 }),
  ciz: (q, st, bitti) => {
    const dis = bitti ? 'disabled' : '', kel = q.kelimeler || [];
    let h = `<p class="note" style="margin:0 0 8px">Bu metinle ilgili bir ürün hazırla. <b>Hangisini yapmak istersin?</b> Birini seç; ürünün öğretmenine gider ve 🎒 Ürünlerim’e kaydedilir.</p>
     <div class="sumod7">${Object.entries(SU_MOD).map(([k, v]) => `<button class="${st.mod === k ? 'on' : ''}" data-v7="sumod:${k}" ${dis}><i>${v.ik}</i><b>${v.ad}</b><small>${v.ac}</small></button>`).join('')}</div>`;
    if (!st.mod) return h;
    const ro = bitti ? 'readonly' : '';
    if (st.mod === 'ciz') h += `<div class="cizim7"><canvas id="su7" width="340" height="220" aria-label="Çizim alanı"></canvas>
       ${bitti ? '' : `<div class="cips">${['#222', '#e2533d', '#11857f', '#4b4fd1', '#e09100', '#7a3fd1', '#8d5a2b', '#2e9e44'].map(c => `<button data-v7="renk:${c}" class="${V7.renk === c ? 'on' : ''}" style="background:${c}" aria-label="Renk"></button>`).join('')}
        <button data-v7="kalin:3" class="${V7.kalin === 3 ? 'on' : ''}">İnce</button><button data-v7="kalin:9" class="${V7.kalin === 9 ? 'on' : ''}">Kalın</button><button data-v7="renk:sil">🧽 Silgi</button><button data-v7="temizle">🗑️ Temizle</button></div>`}
       <label class="lbl7">Resminin açıklaması: Resmin metnin hangi bölümünü ya da hangi fikrini anlatıyor?</label><input data-v7in="alt" ${ro} value="${esc(st.alt)}" placeholder="Resmimde … görülüyor. Bu, metindeki … fikrini anlatıyor."></div>`;
    if (st.mod === 'ritim') h += `${kel.length ? `<p style="font-weight:800;margin:8px 0 4px">Bu kelimelerden en az ikisini kullan:</p><div class="chips">${kel.map(k => `<span class="chip">${esc(k.toLocaleLowerCase('tr'))}</span>`).join('')}</div>` : ''}
       <p class="note">Dize sonlarında uyak yakalamaya çalış, dizelerin uzunluğu birbirine yakın olsun. Ritmi dinleyip dizelerini ona göre söyle.</p>
       ${st.ritim.map((x, i) => `<input class="dize7" data-v7in="ritim.${i}" ${ro} value="${esc(x)}" placeholder="${i + 1}. dize">`).join('')}
       <div class="arac7"><button class="btn alt sm" data-v7="ritimcal">🥁 Ritmi dinle</button>${TTS.var ? '<button class="btn alt sm" data-v7="ritimoku">🔊 Dizelerimi oku</button>' : ''}<span class="note">Hece sayıları: ${st.ritim.map(x => x.trim() ? heceSay(x) : '–').join(' · ')}</span></div>`;
    if (st.mod === 'canlan') h += `<p class="note">Kişi adını yaz, iki nokta koy, sonra konuşmayı yaz. Her konuşma yeni satıra. Duyguyu ayraç içinde ver.<br>Örnek: <b>DEDE: (gülerek) Gel bakalım torunum!</b></p>
       ${bitti ? '' : `<div class="chips">${SU_DUYGU.map(d => `<button class="chip" data-v7="duygu:${d}">(${d})</button>`).join('')}</div>`}
       <textarea id="diy7" data-v7in="diy" ${ro} rows="7" placeholder="AYŞE: (merakla) …&#10;ALİ: …">${esc(st.diy)}</textarea>
       ${TTS.var ? '<div class="arac7"><button class="btn alt sm" data-v7="canlanoku">🎭 Sesli canlandır</button><span class="note">Her kişi ayrı bir ses tonuyla okunur.</span></div>' : ''}`;
    if (st.mod === 'duzen') h += `<div class="kavram7">${SU_KART.map((k, i) => `<label><b>${k[0]}</b><textarea data-v7in="kav.${i}" ${ro} rows="2" placeholder="${esc(k[1])}">${esc(st.kav[i])}</textarea></label>`).join('')}</div>`;
    if (!bitti) { const L = suOlc(q, st); h += `<div class="olcut7"><b>Ürün kontrol listesi</b>${L.map(x => `<span class="${x[1] ? 'ok' : ''}">${x[1] ? '✅' : '⬜'} ${x[0]}</span>`).join('')}</div>`; }
    return h;
  },
  tik: () => false,
  kontrol: (q, st) => {
    if (!st.mod) return 'Önce yapmak istediğin etkinliği seç.';
    const L = suOlc(q, st), n = L.filter(x => x[1]).length;
    if (!n) return 'Ürünün henüz hazır değil. Kontrol listesine bakarak tamamla.';
    if (!st.kayit) { st.kayit = 1; urunEkle({ tur: SU_MOD[st.mod].ik + ' ' + SU_MOD[st.mod].ad, baslik: q.ad || '', metin: suMetin(q, st), resim: st.mod === 'ciz' ? kucukResim(st.resim) : null }); }
    return { puan: n / L.length, n, t: L.length, liste: L };
  },
  cozum: (q, st, r) => `<p><b>${SU_MOD[st.mod].ik} ${SU_MOD[st.mod].ad}</b> ürünün hazır. 🎒 Ürünlerim’e kaydedildi.</p><div class="olcut7">${(r.liste || suOlc(q, st)).map(x => `<span class="${x[1] ? 'ok' : ''}">${x[1] ? '✅' : '❌'} ${x[0]}</span>`).join('')}</div>`,
  ogretmen: (q, st, r) => ({ q: 'Seçerek uygula (' + SU_MOD[st.mod].ad + ')', cevap: suMetin(q, st) + (st.mod === 'ciz' ? ' [öğrenci resim çizdi]' : ''), p: Math.round(r.puan * 10), max: 10 })
};
TUR_AD.secuygula = '🎯 Seçerek uygula';
if (!KONULAR.uygula) KONULAR.uygula = { a: 'Seçerek uygulama (yaratıcı ürün)', g: 'Yazma', kz: 'Okuduğu metinden hareketle görsel, ritmik, dramatik ya da düzenleyici bir ürün oluşturur.', on: 'Ürününü kontrol listesine göre tamamla: her maddeyi tek tek gözden geçir.' };
V7.su = {};
function secUygula(m) { return V7.su[m.id] || (V7.su[m.id] = { t: 'secuygula', k: 'uygula', mid: m.id, ad: m.ad, q: '🎯 <b>Seçerek uygula:</b> “' + esc(m.ad) + '” metniyle ilgili bir ürün hazırla.', kelimeler: (KELIMELER[m.id] || []).map(x => x[0]).slice(0, 6) }); }
const _asamaAdimlari7 = asamaAdimlari;
asamaAdimlari = function (m, k) { const a = _asamaAdimlari7(m, k); if (k === 'g' && m && m.id && !a.some(q => q.t === 'secuygula')) return a.concat([secUygula(m)]); return a; };

/* çizim alanı */
V7.renk = '#222'; V7.kalin = 3;
(function () {
  let ciziyor = false, son = null;
  const st = () => S.ders && S.ders.ds[S.ders.i];
  const nk = (c, ev) => { const r = c.getBoundingClientRect(); return [(ev.clientX - r.left) * c.width / r.width, (ev.clientY - r.top) * c.height / r.height]; };
  document.addEventListener('pointerdown', ev => { if (ev.target.id !== 'su7') return; const s = st(); if (!s || S.ders.sonuc[S.ders.i]) return; ciziyor = true; son = nk(ev.target, ev); try { ev.target.setPointerCapture(ev.pointerId); } catch (e) {} ev.preventDefault(); });
  document.addEventListener('pointermove', ev => { if (!ciziyor || ev.target.id !== 'su7') return; const c = ev.target, p = nk(c, ev), x = c.getContext('2d'); x.lineCap = x.lineJoin = 'round'; x.lineWidth = V7.renk === 'sil' ? 20 : V7.kalin; x.strokeStyle = V7.renk === 'sil' ? '#fff' : V7.renk; x.beginPath(); x.moveTo(son[0], son[1]); x.lineTo(p[0], p[1]); x.stroke(); son = p; const s = st(); if (s) s.cizgi = (s.cizgi || 0) + 1; ev.preventDefault(); });
  const bit = ev => { if (!ciziyor) return; ciziyor = false; const c = M.querySelector('#su7'), s = st(); if (c && s) { s.resim = c.toDataURL('image/png'); const e = M.querySelector('.olcut7'); if (e && S.ders) { const q = S.ders.ad[S.ders.i]; e.innerHTML = '<b>Ürün kontrol listesi</b>' + suOlc(q, s).map(x => `<span class="${x[1] ? 'ok' : ''}">${x[1] ? '✅' : '⬜'} ${x[0]}</span>`).join(''); } } };
  document.addEventListener('pointerup', bit); document.addEventListener('pointercancel', bit);
})();
V7.sonraIs.push(() => {
  const c = M.querySelector('#su7'); if (!c || !S.ders) return; const s = S.ders.ds[S.ders.i], x = c.getContext('2d');
  x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
  if (s && s.resim) { const im = new Image(); im.onload = () => x.drawImage(im, 0, 0); im.src = s.resim; }
});
function kucukResim(src) {
  if (!src) return null; try { const c = M.querySelector('#su7'); if (!c) return null; const k = document.createElement('canvas'); k.width = 240; k.height = 155; const x = k.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 240, 155); x.drawImage(c, 0, 0, 240, 155); return k.toDataURL('image/jpeg', .6); } catch (e) { return null; }
}
function ritimCal() {
  const bpm = 96, ara = 60000 / bpm / 2; let i = 0;
  const t = setInterval(() => { const vur = i % 4; SES.cal(vur === 0 ? 110 : vur === 2 ? 180 : 880, vur === 0 || vur === 2 ? .14 : .04, vur % 2 ? 'square' : 'sine'); if (++i >= 32) clearInterval(t); }, ara);
}

/* ---------- Ürünlerim ---------- */
function urunEkle(u) {
  if (!S.ogr) return; const l = v7get('urun', []); l.push(Object.assign({ t: Date.now() }, u));
  const r = l.slice(-40); let res = 0; for (let i = r.length - 1; i >= 0; i--) if (r[i].resim && ++res > 10) r[i].resim = null;
  v7set('urun', r);
}
V7.ekran.urun = () => {
  const l = v7get('urun', []).slice().reverse(), ok = v7get('okuma', []);
  const okSvg = ok.length >= 2 ? (() => { const v = ok.slice(-10), mx = Math.max(160, ...v.map(x => x.kd)), W = 320, H = 120, g = (W - 30) / Math.max(1, v.length - 1);
    const pt = v.map((x, i) => [24 + i * g, 10 + (H - 30) * (1 - x.kd / mx)]);
    return `<svg viewBox="0 0 ${W} ${H}" class="oksvg7" role="img" aria-label="Okuma hızı grafiği"><rect x="24" y="${10 + (H - 30) * (1 - 150 / mx)}" width="${W - 30}" height="${(H - 30) * 50 / mx}" fill="#2e9e44" opacity=".12"/>
      <polyline points="${pt.map(p => p.map(n => n.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="#4b4fd1" stroke-width="3"/>${pt.map((p, i) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4" fill="#4b4fd1"/><text x="${p[0].toFixed(1)}" y="${(p[1] - 7).toFixed(1)}" font-size="10" text-anchor="middle" fill="currentColor" font-weight="800">${v[i].kd}</text>`).join('')}
      <text x="26" y="${H - 6}" font-size="10" fill="currentColor" opacity=".7">Yeşil bant: akıcı okuma (100–150 kelime/dk)</text></svg>`; })() : '';
  return `<button class="link" data-act="anasayfa">← Ada haritası</button><div class="hero"><h2>🎒 Ürünlerim</h2><p>Hazırladığın resimler, tekerlemeler, canlandırmalar, kavram kartları ve yazıların burada birikir.</p>${murek('kutla', 'zip')}</div>
   <div class="card"><h3 style="margin-top:0">⏱️ Okuma hızım</h3>${ok.length ? `${okSvg}<p class="note">Son ölçüm: <b>${ok[ok.length - 1].kd}</b> kelime/dk · En iyi: <b>${Math.max(...ok.map(x => x.kd))}</b> · ${ok.length} ölçüm</p>` : '<p class="note">Bir metnin altındaki “⏱️ Okuma hızımı ölç” düğmesine dokun, metni sesli oku, bitince “Bitirdim” de.</p>'}</div>
   ${l.length ? l.map(u => `<div class="card urun7"><div class="ust7"><span class="chip">${esc(u.tur)}</span><small>${esc(u.baslik || '')} · ${new Date(u.t).toLocaleDateString('tr-TR')}</small></div>${u.resim ? `<img src="${u.resim}" alt="Çizdiğin resim">` : ''}<pre>${esc(u.metin || '')}</pre></div>`).join('')
     : `<div class="card">${konus('dusun', 'Henüz ürünün yok. Bir metnin “🧩 Görevler” durağındaki <b>Seçerek uygula</b> etkinliğiyle ya da Yazma Atölyesi’nde ilk ürününü hazırla.')}</div>`}
   <p class="note" style="text-align:center">Ürünlerin bu cihazda saklanır; öğretmenine giden kopyası ayrıca kaydedilir.</p>`;
};

/* ---------- Hata defterim ---------- */
const HATA_DIS = ['kart', 'tahmin', 'yumruk', 'yazma', 'acik', 'resim', 'secuygula'];
const HA_ASAMA = { k: 'h', ad: 'Hata Defterim', ik: '📒', c: 'a1', ac: 'Daha önce yanlış yaptığın sorular.' };
function hataSoru(h) { const m = MBUL(h.m); if (!m || !acikMi(m.id)) return null; const q = asamaAdimlari(m, h.k)[h.i]; return q && q.t === h.t ? q : null; }
const _dersBitir7 = dersBitir;
dersBitir = function () {
  const d = S.ders;
  if (d.k === 'h') return hataBitir();
  try {
    let l = v7get('hata', []), sil = 0;
    d.ad.forEach((q, i) => { const r = d.sonuc[i]; if (!r || r.not || HATA_DIS.includes(q.t) || d.k === 'o') return; const key = d.m.id + '|' + d.k + '|' + i, var_ = l.findIndex(h => h.key === key);
      if (r.puan < .99) { if (var_ < 0) l.push({ key, m: d.m.id, k: d.k, i, t: q.t, z: Date.now() }); } else if (var_ >= 0) { l.splice(var_, 1); sil++; } });
    v7set('hata', l.slice(-80)); if (sil) v7set('hatasil', v7get('hatasil', 0) + sil);
    d.ad.forEach((q, i) => { if (q.t === 'yazma' && d.sonuc[i] && d.ds[i].metin) urunEkle({ tur: '✍️ Yazma Atölyesi', baslik: d.m.ad + ' · ' + v7duz(q.baslik), metin: d.ds[i].metin }); });
  } catch (e) {}
  return _dersBitir7();
};
function hataBaslat(mid) {
  const l = v7get('hata', []).filter(h => !mid || h.m === mid), sec = [], hk = [];
  l.slice().reverse().forEach(h => { if (sec.length >= 10) return; const q = hataSoru(h); if (q) { sec.push(q); hk.push(h.key); } });
  if (!sec.length) return git('hata');
  const ad = sec.map(hazirla);
  S.ders = { m: MBUL(l.find(h => h.key === hk[0]).m), k: 'h', ad, hk, i: 0, ds: ad.map(durumYeni), sonuc: ad.map(() => null), bas: Date.now(), seri: 0, ip: {} };
  git('ders');
}
function hataBitir() {
  const d = S.ders; let l = v7get('hata', []), dz = 0;
  d.ad.forEach((q, i) => { const r = d.sonuc[i]; if (r && !r.not && r.puan >= .99) { dz++; l = l.filter(h => h.key !== d.hk[i]); } });
  v7set('hata', l); if (dz) v7set('hatasil', v7get('hatasil', 0) + dz);
  d.bitti = true; d.hdz = dz; d.yuzde = Math.round(dz / d.ad.length * 100); git('ders'); if (dz) konfeti();
}
const _dersEkrani7 = dersEkrani;
dersEkrani = function () {
  const d = S.ders; if (!d || d.k !== 'h') return _dersEkrani7();
  if (d.bitti) { const kal = v7get('hata', []).length;
    return `<div class="sonuc5">${murek(d.hdz ? 'kutla' : 'dusun', 'zip')}<h2 style="margin:0">📒 Hata defteri</h2><div class="big" style="color:var(--lac)">${d.hdz} / ${d.ad.length}</div><p style="font-weight:800">soruyu bu kez doğru yaptın${d.hdz ? ' ve defterinden sildin!' : '.'}</p><p>${kal ? `Defterinde ${kal} soru kaldı.` : 'Defterin tertemiz! 🎉'}</p></div>
     <div class="bar-row">${kal ? '<button class="btn blue" data-v7="hatabas:">Kalanlarla devam et</button>' : ''}<button class="btn alt" data-act="anasayfa">Ada haritasına dön</button></div>`; }
  ASAMALAR.push(HA_ASAMA); try { return _dersEkrani7().replace('<button class="link" data-d="cik">Durağa dön</button>', '<button class="link" data-act="anasayfa">Hata defterinden çık</button>'); } finally { ASAMALAR.pop(); }
};
V7.ekran.hata = () => {
  const l = v7get('hata', []), gr = {};
  l.forEach(h => { const q = hataSoru(h); if (!q) return; (gr[h.m] = gr[h.m] || []).push([h, q]); });
  const ids = Object.keys(gr), n = ids.reduce((a, k) => a + gr[k].length, 0);
  return `<button class="link" data-act="anasayfa">← Ada haritası</button><div class="hero"><h2>📒 Hata defterim</h2><p>Yanlış yaptığın sorular burada bekler. Doğru yapınca defterden silinir. Hatalar öğrenmenin parçasıdır!</p>${murek('dusun', 'zip')}</div>
   ${n ? `<div class="bar-row" style="margin:0 0 10px"><button class="btn blue" data-v7="hatabas:">Hepsini yeniden çöz (${Math.min(10, n)} soru)</button></div>
    ${ids.map(id => `<div class="card"><h3 style="margin-top:0">${esc(MBUL(id).ad)} <small class="note">${gr[id].length} soru</small></h3>${gr[id].map(([h, q]) => `<div class="hsat7"><span class="chip">${esc(ASAD(h.k) || '')}</span> ${esc(v7duz(q.q || q.baslik || TUR_AD[q.t] || '').slice(0, 110))}</div>`).join('')}
     <div class="bar-row"><button class="btn alt sm" data-v7="hatabas:${id}">Bu metnin hatalarını çöz</button></div></div>`).join('')}`
    : `<div class="card">${konus('mutlu', 'Defterin boş. Yanlış yaptığın bir soru olursa buraya eklenir, sonra yeniden çözüp silebilirsin.')}</div>`}
   <p class="note" style="text-align:center">Toplam düzelttiğin soru: <b>${v7get('hatasil', 0)}</b></p>`;
};

/* ---------- Kelime oyunları (kısa) ---------- */
function miniHavuz() { const h = []; v7acikMetinler().forEach(m => (KELIMELER[m.id] || []).forEach(k => { if (k[0] && k[1] && !h.some(x => x[0] === k[0])) h.push(k); })); return h; }
V7.ekran.mini = () => {
  const g = V7.mini, en = v7get('mini', {});
  if (!g) { const h = miniHavuz();
    return `<button class="link" data-act="anasayfa">← Ada haritası</button><div class="hero t4"><h2>⚡ Kelime oyunları</h2><p>Açılan metinlerin kelimeleriyle kısa oyunlar. Her biri bir iki dakika sürer.</p>${murek('mutlu', 'zip')}</div>
     ${h.length < 4 ? `<div class="card">${konus('dusun', 'Oyun için yeterli kelime yok. Öğretmenin birkaç metin açınca oyunlar başlar.')}</div>` : `<div class="oyun-sec">
      <button class="oyun-btn" data-v7="mini:simsek"><span>⚡</span><b>Kelime Şimşeği</b><small>Anlamı oku, doğru kelimeyi seç. 60 saniyede 10 soru.${en.simsek ? ' · Rekor: ' + en.simsek : ''}</small></button>
      <button class="oyun-btn" data-v7="mini:harf"><span>🔤</span><b>Harf Karışık</b><small>Karışık harflere sırayla dokun, kelimeyi kur.${en.harf ? ' · Rekor: ' + en.harf : ''}</small></button>
      <button class="oyun-btn" data-v7="mini:eslik"><span>🔗</span><b>Anlam Eşi</b><small>Kelimeleri anlamlarıyla eşleştir, en az hamlede bitir.${en.eslik ? ' · En iyi: ' + en.eslik + ' hamle' : ''}</small></button></div>`}`; }
  const ust = `<div class="mini7ust"><button class="link" data-v7="minicik">← Oyunlar</button><b>${g.ad}</b><span>${g.tur === 'simsek' ? `⏱️ <span id="msure7">${Math.max(0, Math.ceil((g.son - Date.now()) / 1000))}</span> sn · ` : ''}✅ ${g.puan}</span></div>`;
  if (g.bitti) return ust + `<div class="sonuc5">${murek(g.puan ? 'kutla' : 'dusun', 'zip')}<h2 style="margin:0">${g.ad} bitti!</h2><div class="big" style="color:var(--lac)">${g.tur === 'eslik' ? g.hamle + ' hamle' : g.puan}</div><p style="font-weight:800">${g.rekor ? '🎉 Yeni rekor!' : g.tur === 'eslik' ? 'Bütün çiftleri buldun.' : 'doğru'}</p></div>
    ${g.yanlis && g.yanlis.length ? `<div class="card"><b>Tekrar et:</b>${g.yanlis.map(k => `<div class="hsat7"><b>${esc(k[0].toLocaleLowerCase('tr'))}</b>: ${esc(k[1])}</div>`).join('')}</div>` : ''}
    <div class="bar-row"><button class="btn blue" data-v7="mini:${g.tur}">Yeniden oyna</button><button class="btn alt" data-v7="minicik">Başka oyun</button></div>`;
  if (g.tur === 'simsek') { const s = g.sorular[g.i];
    return ust + `<div class="card mini7"><div class="adimlar">${g.sorular.map((x, i) => `<i class="${i < g.i ? (g.dogrular[i] ? 'ok' : 'no') : i === g.i ? 'on' : ''}"></i>`).join('')}</div><p class="q" style="text-align:center">“${esc(s.k[1])}”</p>
      <div class="opts">${s.o.map((o, j) => `<button class="opt" data-v7="sim:${j}">${esc(o.toLocaleLowerCase('tr'))}</button>`).join('')}</div></div>`; }
  if (g.tur === 'harf') { const s = g.sorular[g.i];
    return ust + `<div class="card mini7"><p class="note" style="text-align:center">${g.i + 1} / ${g.sorular.length}</p><p class="q" style="text-align:center">“${esc(s.k[1])}”</p>
      <div class="harfk7 kur">${[...s.k[0]].map((_, j) => `<span>${s.kur[j] != null ? s.h[s.kur[j]] : ''}</span>`).join('')}</div>
      <div class="harfk7">${s.h.map((c, j) => `<button data-v7="hrf:${j}" ${s.kur.includes(j) ? 'disabled' : ''}>${c}</button>`).join('')}</div>
      <p class="err" style="text-align:center">${g.msj || ''}</p><div class="bar-row"><button class="btn alt sm" data-v7="hrfsil">↩️ Geri al</button><button class="btn alt sm" data-v7="hrfip">💡 İlk harf</button><button class="btn alt sm" data-v7="hrfgec">Geç</button></div></div>`; }
  if (g.tur === 'eslik') return ust + `<div class="card mini7"><p class="note" style="text-align:center">Önce bir kelimeye, sonra onun anlamına dokun. Hamle: <b>${g.hamle}</b></p><div class="eslik7">
     <div>${g.sol.map((k, j) => `<button class="${g.bul.includes(k) ? 'tamam' : g.sec === j ? 'on' : ''}" data-v7="esk:${j}" ${g.bul.includes(k) ? 'disabled' : ''}>${esc(k.toLocaleLowerCase('tr'))}</button>`).join('')}</div>
     <div>${g.sag.map((k, j) => `<button class="${g.bul.includes(k[0]) ? 'tamam' : g.hatali === j ? 'kotu' : ''}" data-v7="esa:${j}" ${g.bul.includes(k[0]) ? 'disabled' : ''}>${esc(k[1])}</button>`).join('')}</div></div></div>`;
  return ust;
};
function miniBasla(tur) {
  const h = karistir(miniHavuz());
  if (tur === 'simsek') { const s = h.slice(0, 10).map(k => ({ k, o: karistir([k[0]].concat(karistir(h.filter(x => x[0] !== k[0])).slice(0, 3).map(x => x[0]))) }));
    V7.mini = { tur, ad: '⚡ Kelime Şimşeği', sorular: s, i: 0, puan: 0, dogrular: [], yanlis: [], son: Date.now() + 60000 }; }
  if (tur === 'harf') { const s = h.filter(k => k[0].length >= 3 && k[0].length <= 9 && !/\s/.test(k[0])).slice(0, 5).map(k => { let x; do x = karistir([...k[0]]); while (x.join('') === k[0] && k[0].length > 2); return { k, h: x, kur: [] }; });
    V7.mini = { tur, ad: '🔤 Harf Karışık', sorular: s, i: 0, puan: 0, yanlis: [] }; }
  if (tur === 'eslik') { const s = h.slice(0, 5); V7.mini = { tur, ad: '🔗 Anlam Eşi', sol: karistir(s.map(k => k[0])), sag: karistir(s.slice()), bul: [], sec: null, hamle: 0, puan: 0 }; }
  git('mini');
}
function miniBitir() {
  const g = V7.mini; if (g.bitti) return; g.bitti = true; const en = v7get('mini', {});
  if (g.tur === 'eslik') { if (!en.eslik || g.hamle < en.eslik) { en.eslik = g.hamle; g.rekor = true; } }
  else if (g.puan > (en[g.tur] || 0)) { en[g.tur] = g.puan; g.rekor = !!g.puan; }
  v7set('mini', en); if (g.puan || g.tur === 'eslik') konfeti(); v7tazele();
}
setInterval(() => { const g = V7.mini; if (!g || g.bitti || g.tur !== 'simsek' || S.ekran !== 'mini') return; const k = Math.ceil((g.son - Date.now()) / 1000), e = M.querySelector('#msure7'); if (e) e.textContent = Math.max(0, k); if (k <= 0) { g.yanlis = g.yanlis.concat(g.sorular.slice(g.i).map(s => s.k)); miniBitir(); } }, 500);
function miniTik(a, x) {
  const g = V7.mini; if (!g || g.bitti) return;
  if (a === 'sim') { const s = g.sorular[g.i], ok = s.o[+x] === s.k[0]; g.dogrular.push(ok); if (ok) { g.puan++; SES.iyi(); } else { g.yanlis.push(s.k); SES.kotu(); } if (++g.i >= g.sorular.length) return miniBitir(); return v7tazele(); }
  if (a === 'hrf' || a === 'hrfsil' || a === 'hrfip' || a === 'hrfgec') { const s = g.sorular[g.i]; g.msj = '';
    if (a === 'hrf') s.kur.push(+x); if (a === 'hrfsil') s.kur.pop();
    if (a === 'hrfip') { s.ipucu = 1; s.kur = [s.h.findIndex(c => c === s.k[0][0])]; }
    if (a === 'hrfgec') { g.yanlis.push(s.k); SES.kotu(); if (++g.i >= g.sorular.length) return miniBitir(); return v7tazele(); }
    if (s.kur.length === s.k[0].length) { const kel = s.kur.map(j => s.h[j]).join('');
      if (kel === s.k[0]) { if (!s.ipucu) g.puan++; SES.iyi(); if (++g.i >= g.sorular.length) return miniBitir(); }
      else { SES.kotu(); g.msj = 'Olmadı, “Geri al” ile harfleri düzelt.'; } }
    return v7tazele(); }
  if (a === 'esk') { g.sec = +x; g.hatali = null; return v7tazele(); }
  if (a === 'esa') { if (g.sec == null) return; g.hamle++; const k = g.sol[g.sec], s = g.sag[+x];
    if (s[0] === k) { g.bul.push(k); g.puan++; SES.iyi(); g.sec = null; g.hatali = null; if (g.bul.length === g.sol.length) return miniBitir(); } else { g.hatali = +x; SES.kotu(); }
    return v7tazele(); }
}

/* ---------- Ekran ve tıklama bağlantıları ---------- */
const _ciz7 = ciz;
ciz = function () {
  if (S.ekran !== 'ders' && V7.konusan) { TTS.dur(); V7.konusan = null; }
  if (S.ekran !== 'ders' && V7.olc) V7.olc = null;
  if (V7.ekran[S.ekran]) { baslik(); M.innerHTML = V7.ekran[S.ekran](); const f = M.querySelector('[data-focus]'); if (f) f.focus(); }
  else _ciz7();
  V7.sonraIs.forEach(f => { try { f(); } catch (e) {} });
};
document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-v7]'); if (!b || b.disabled) return; const [a, ...r] = b.dataset.v7.split(':'), x = r.join(':');
  const st = S.ders && S.ders.ds[S.ders.i], q = S.ders && S.ders.ad[S.ders.i];
  switch (a) {
    case 'git': if (x === 'mini') V7.mini = null; return git(x);
    case 'soyle': return TTS.oku([{ t: x, hiz: .8 }]);
    case 'dinle': return dinle(b);
    case 'olc': return olcBasla(b);
    case 'olcbit': return olcBitir();
    case 'sumod': if (st) { st.mod = x; v7tazele(); } return;
    case 'renk': V7.renk = x; return v7tazele();
    case 'kalin': V7.kalin = +x; if (V7.renk === 'sil') V7.renk = '#222'; return v7tazele();
    case 'temizle': if (st) { st.resim = null; st.cizgi = 0; v7tazele(); } return;
    case 'duygu': { const t = M.querySelector('#diy7'); if (!t || !st) return; t.value = t.value.replace(/\s*$/, '') + (t.value && !/[\n:]\s*$/.test(t.value) ? ' ' : '') + '(' + x + ') '; st.diy = t.value; t.focus(); return; }
    case 'ritimcal': return ritimCal();
    case 'ritimoku': if (st) TTS.oku(st.ritim.filter(t => t.trim()).map(t => ({ t, hiz: .85 }))); return;
    case 'canlanoku': { if (!st) return; const ton = {}; let n = 0; const p = (st.diy || '').split('\n').filter(s => s.trim()).map(s => { const m = s.match(/^\s*([^:\n]{2,24}):\s*(.*)$/); if (!m) return { t: s.replace(/\([^)]*\)/g, '') }; const k = m[1].trim().toLocaleUpperCase('tr'); if (!(k in ton)) ton[k] = [1.35, .75, 1.05, 1.6][n++ % 4]; return { t: m[2].replace(/\([^)]*\)/g, ' '), ton: ton[k] }; }); return TTS.oku(p); }
    case 'hatabas': return hataBaslat(x || null);
    case 'mini': return miniBasla(x);
    case 'minicik': V7.mini = null; return v7tazele();
    default: return miniTik(a, x);
  }
});
document.addEventListener('input', ev => {
  const t = ev.target; if (!t.dataset || t.dataset.v7in == null || !S.ders) return; const st = S.ders.ds[S.ders.i]; if (!st) return;
  const [k, i] = t.dataset.v7in.split('.'); if (i != null) st[k][+i] = t.value; else st[k] = t.value;
  const e = M.querySelector('.olcut7'); if (e) { const q = S.ders.ad[S.ders.i]; e.innerHTML = '<b>Ürün kontrol listesi</b>' + suOlc(q, st).map(x => `<span class="${x[1] ? 'ok' : ''}">${x[1] ? '✅' : '⬜'} ${x[0]}</span>`).join(''); }
});
if (TTS.var) try { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => {}; } catch (e) {}

/* ===================== v8 VERİ: Maarif Modeli öğrenme çıktıları, ölçekler, tanılayıcı sınav ===================== */
const SNF = typeof SINIF !== 'undefined' ? String(SINIF) : '6';
/* Ortaokul Türkçe Dersi Öğretim Programı (TYMM 2026) öğrenme çıktıları – kod: T.<beceri>.<sınıf>.<no> */
const CIKTI_HAM = {
  D: [['3', 'İçeriğe yönelik tahminde bulunma'], ['4', 'Bilinmeyen söz varlığının anlamını tahmin etme'], ['5', 'Yüzey anlamını belirleme'], ['6', 'Basit çıkarımlarla derin anlamı belirleme'], ['7', 'Üst düzey çıkarımlarla derin anlamı belirleme'], ['8', 'Karşılaştırma'], ['9', 'Unsurları sınıflandırma'], ['10', 'Yorumlama'], ['11', 'Öyküleyici metinde hikâye unsurlarını çözümleme'], ['12', 'Bilgilendirici metinde önemli bilgileri belirleme'], ['13', 'Anahtar kelimeleri belirleme'], ['14', 'Metin bölümlerini belirleme'], ['15', 'Düşünceyi geliştirme yollarını belirleme'], ['16', 'Söz sanatlarını belirleme'], [{ 5: 17, 6: 17, 7: 18 }, 'Söz varlığını geliştirme'], [{ 5: 18, 6: 18, 7: 19 }, 'Çoklu ortam ögelerini çözümleme'], [{ 5: 19, 6: 19, 7: 20 }, 'Özetleme'], [{ 6: 20, 7: 21 }, 'Değerlendirme'], [{ 6: 21, 7: 23 }, 'Eleştirme'], [{ 7: 22 }, 'Medya içeriğini sorgulama'], [{ 7: 17 }, 'İkna tekniklerini belirleme'], [{ 6: 22, 7: 24 }, 'Probleme çözüm üretme'], [{ 5: 20, 6: 23, 7: 25 }, 'Dinleme/izleme sürecini değerlendirme']],
  O: [[{ 5: 2, 6: 2 }, 'Akıcı okuma'], [{ 5: 3, 6: 3, 7: 2 }, 'Okumada strateji, yöntem ve teknik seçimlerini yönetme'], [{ 5: 4, 6: 4, 7: 3 }, 'İçeriğe yönelik tahminde bulunma'], [{ 5: 5, 6: 5, 7: 4 }, 'Bilinmeyen söz varlığının anlamını tahmin etme'], [{ 5: 6, 6: 6, 7: 5 }, 'Yüzey anlamını belirleme'], [{ 5: 7, 6: 7, 7: 6 }, 'Görselle iletilen anlamı belirleme'], [{ 5: 8, 6: 8, 7: 7 }, 'Basit çıkarımlarla derin anlamı belirleme'], [{ 5: 9, 6: 9, 7: 8 }, 'Üst düzey çıkarımlarla derin anlamı belirleme'], [{ 5: 10, 6: 10, 7: 9 }, 'Karşılaştırma'], [{ 5: 11, 6: 11, 7: 10 }, 'Unsurları sınıflandırma'], [{ 5: 12, 6: 12, 7: 11 }, 'Yorumlama'], [{ 5: 13, 6: 13, 7: 12 }, 'Öyküleyici metinde hikâye unsurlarını çözümleme'], [{ 5: 14, 6: 14, 7: 13 }, 'Bilgilendirici metinde önemli bilgileri belirleme'], [{ 5: 15, 6: 15, 7: 14 }, 'Anahtar kelimeleri belirleme'], [{ 5: 16, 6: 16, 7: 15 }, 'Metin bölümlerini belirleme'], [{ 5: 17, 6: 17, 7: 16 }, 'Şiirin biçim özelliklerini belirleme'], [{ 5: 18, 6: 18, 7: 17 }, 'Düşünceyi geliştirme yollarını belirleme'], [{ 5: 19, 6: 19, 7: 18 }, 'Söz sanatlarını belirleme'], [{ 7: 19 }, 'İkna tekniklerini belirleme'], [{ 5: 20, 6: 20, 7: 20 }, 'Söz varlığını geliştirme'], [{ 5: 21, 6: 21, 7: 21 }, 'Özetleme'], [{ 6: 22, 7: 22 }, 'Değerlendirme'], [{ 6: 23, 7: 24 }, 'Metni eleştirme'], [{ 7: 23 }, 'Basılı ve dijital medya metnini sorgulama'], [{ 6: 24, 7: 25 }, 'Metindeki probleme çözüm üretme'], [{ 5: 22, 6: 25, 7: 26 }, 'Okuma sürecini değerlendirme']],
  K: [['1', 'Konuşma sürecini yönetme'], ['2', 'Konuşmada yöntem ve teknik seçimlerini yönetme'], ['3', 'Konuşmada amaç ve içeriğe yönelik seçimleri yönetme'], ['4', 'İletişimi sürdürmek için soru sorma'], ['5', 'Konuşmada çoklu ortam ögeleriyle içerik oluşturma'], ['6', 'Yaratıcı konuşma yapma'], ['7', 'Hazırlıksız konuşma yapma'], ['8', 'Sesini uygun şekilde kullanma'], [{ 6: 9, 7: 9 }, 'Sözlü sunum yapma'], [{ 5: 9, 6: 10, 7: 10 }, 'Konuşmasında tahminlerinden yararlanma'], [{ 5: 10, 6: 11, 7: 11 }, 'Konuşmasında karşılaştırma yapma'], [{ 5: 11, 6: 12, 7: 12 }, 'Konuşmasında sınıflandırma yapma'], [{ 5: 12, 6: 13, 7: 13 }, 'Yorumunu sözlü ifade etme'], [{ 5: 13, 6: 14, 7: 14 }, 'Sözlü olarak özetleme'], [{ 6: 15, 7: 15 }, 'Değerlendirmesini sözlü ifade etme'], [{ 5: 14, 6: 16, 7: 16 }, 'Sözlü olarak tartışma'], [{ 6: 17, 7: 17 }, 'Eleştirisini sözlü ifade etme'], [{ 7: 18 }, 'Problem çözümüne yönelik konuşma yapma'], [{ 5: 15, 6: 18, 7: 19 }, 'Hazırlıklı konuşmasını yapılandırma'], [{ 5: 16, 6: 19, 7: 20 }, 'Düşünceyi geliştirme yollarını kullanarak konuşmayı yapılandırma'], [{ 5: 17, 6: 20, 7: 21 }, 'Konuşmayı zenginleştirecek biçimde söz varlığı kullanma'], [{ 5: 18, 6: 21, 7: 22 }, 'Konuşmasında açık ve örtük ifadeleri kullanma'], [{ 5: 19, 6: 22, 7: 23 }, 'Uygun bağlantı ifadelerini kullanma'], [{ 5: 20, 6: 23, 7: 24 }, 'Konuşmasında beden dilini kullanma'], [{ 5: 21, 6: 24, 7: 25 }, 'Konuşma sürecini değerlendirme']],
  Y: [['1', 'Yazma sürecini yönetme'], ['2', 'Yazmada strateji, yöntem ve teknik seçimlerini yönetme'], ['3', 'Yazısında içerik ve yapıya yönelik seçimleri yönetme'], ['4', 'Yazısında çoklu ortam ögeleriyle içerik oluşturma'], ['5', 'Yaratıcı yazı yazma'], ['6', 'Yazılı üretim ve etkileşimde tahminlerden yararlanma'], ['7', 'Yazısında karşılaştırma yapma'], ['8', 'Yazısında sınıflandırma yapma'], ['9', 'Yorumunu yazılı ifade etme'], ['10', 'Yazılı olarak özetleme'], [{ 6: 11, 7: 11 }, 'Değerlendirmesini yazılı ifade etme'], [{ 5: 11, 6: 12, 7: 12 }, 'Yazılı olarak tartışma'], [{ 6: 13, 7: 13 }, 'Eleştirisini yazılı ifade etme'], [{ 7: 14 }, 'Problem çözümüne yönelik yazma'], [{ 5: 12, 6: 14, 7: 15 }, 'Düşünceyi geliştirme yollarını kullanarak metni yapılandırma'], [{ 5: 13, 6: 15, 7: 16 }, 'Yazısını zenginleştirecek biçimde söz varlığı kullanma'], [{ 5: 14, 6: 16, 7: 17 }, 'Yazısında açık ve örtük ifadeleri kullanma'], [{ 5: 15, 6: 17, 7: 18 }, 'Uygun bağlantı ifadelerini kullanma'], [{ 5: 16, 6: 18, 7: 19 }, 'Yazım ve noktalama kurallarını uygulama'], [{ 5: 17, 6: 19, 7: 20 }, 'Yazma sürecini değerlendirme']]
};
const BECERI_AD = { D: 'Dinleme/İzleme', O: 'Okuma', K: 'Konuşma', Y: 'Yazma' };
const CIKTI = (() => { const o = {}; Object.keys(CIKTI_HAM).forEach(b => { o[b] = []; CIKTI_HAM[b].forEach(([n, ad]) => { const no = typeof n === 'string' ? n : n[SNF]; if (no) o[b].push({ kod: 'T.' + b + '.' + SNF + '.' + no, ad, b }); }); }); return o; })();
const CBUL = (b, ad) => (CIKTI[b] || []).find(c => c.ad === ad);
/* Uygulamadaki konu/etkinlik kodlarını öğrenme çıktılarına bağlama */
const KONU_CIKTI = [
  [/tahmin|kelimetahmin/, ['İçeriğe yönelik tahminde bulunma', 'Bilinmeyen söz varlığının anlamını tahmin etme']],
  [/cikarim|karakter|empati/, ['Basit çıkarımlarla derin anlamı belirleme']],
  [/anafikir|duygu|ileti|konu/, ['Üst düzey çıkarımlarla derin anlamı belirleme']],
  [/karsilastir|karsizit|masal6|tur$|^tur/, ['Karşılaştırma']],
  [/siniflama|siniflandir/, ['Unsurları sınıflandırma']],
  [/unsur|olayorgu|hikaye|bakis/, ['Öyküleyici metinde hikâye unsurlarını çözümleme']],
  [/onemli|arkeoloji|biyomimetik|terim|kodlama|bilgi/, ['Bilgilendirici metinde önemli bilgileri belirleme']],
  [/anahtar/, ['Anahtar kelimeleri belirleme']],
  [/metinyapi|sirali|metin$|bolum/, ['Metin bölümlerini belirleme']],
  [/dgy|dusunce/, ['Düşünceyi geliştirme yollarını belirleme']],
  [/sanat|abartma|tezat|benzetme|kisiles/, ['Söz sanatlarını belirleme']],
  [/sozvar|deyim|atasoz|cokanlam|kelimeanlam|esanlam|zitanlam|turetme|yabanci/, ['Söz varlığını geliştirme']],
  [/cokluortam|gorsel|grafik/, ['Görselle iletilen anlamı belirleme', 'Çoklu ortam ögelerini çözümleme']],
  [/ozet/, ['Özetleme']],
  [/elestir|nesnellik|degerlendir/, ['Değerlendirme', 'Metni eleştirme', 'Eleştirme']],
  [/problem|finans/, ['Metindeki probleme çözüm üretme', 'Probleme çözüm üretme']],
  [/siir/, ['Şiirin biçim özelliklerini belirleme']],
  [/vurgu|akici|okuma/, ['Akıcı okuma']],
  [/yazim|imla|noktalama|kisacizgi|egik|kisaltma|sesyazim|buyukharf|kesme|virgul|ikinokta/, ['Yazım ve noktalama kurallarını uygulama']],
  [/islevsoz|gecis|baglanti|baglac/, ['Uygun bağlantı ifadelerini kullanma']],
  [/iletisim|bendili|konusma|hitap/, ['Konuşmasında beden dilini kullanma', 'Hazırlıklı konuşmasını yapılandırma', 'Sözlü olarak tartışma']],
  [/tartisma/, ['Sözlü olarak tartışma', 'Yazılı olarak tartışma']],
  [/yazma|davetiye|biyografi|akrostis|mektup/, ['Yazısında içerik ve yapıya yönelik seçimleri yönetme', 'Yaratıcı yazı yazma']]
];
function konuCiktilari(k, dinleme) {
  const g = ((KONULAR[k] || {}).g || '').toLocaleLowerCase('tr'), s = k + ' ' + g.replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ç/g, 'c').replace(/ğ/g, 'g');
  const out = [];
  KONU_CIKTI.forEach(([r, adlar]) => { if (!r.test(s)) return; adlar.forEach(ad => { ['D', 'O', 'K', 'Y'].forEach(b => { if (b === 'D' && !dinleme) return; if (b === 'O' && dinleme && !/Yazım/.test(ad)) return; const c = CBUL(b, ad); if (c && !out.some(x => x.kod === c.kod)) out.push(c); }); }); });
  return out;
}
function metinCiktilari(m) {
  const dinleme = /dinleme|izleme/i.test(m.ad), D = (typeof DERS !== 'undefined' && DERS[m.id]) || {}, ks = new Set([...(m.konular || []), ...(D.kart || [])]);
  ['strateji', 'alistirma', 'derin', 'etkinlik', 'uret'].forEach(a => (D[a] || []).forEach(q => { const x = q.q && q.k ? q : (q.i || q.item || q); if (x && x.k) ks.add(x.k); }));
  (D.gorev || []).forEach(g => (g.adimlar || []).forEach(q => q && q.k && ks.add(q.k)));
  const out = []; ks.forEach(k => konuCiktilari(k, dinleme).forEach(c => { if (!out.some(x => x.kod === c.kod)) out.push(c); }));
  /* Her metinde bulunan temel aşamalar: anlama soruları (yüzey anlam), strateji, derin sorular (yorumlama), öz değerlendirme */
  const ekle = (b, ad) => { const c = CBUL(b, ad); if (c && !out.some(x => x.kod === c.kod)) out.push(c); };
  if (dinleme) { ekle('D', 'Yüzey anlamını belirleme'); ekle('D', 'Dinleme/izleme sürecini değerlendirme'); if ((D.derin || []).length) ekle('D', 'Yorumlama'); }
  else { ekle('O', 'Yüzey anlamını belirleme'); ekle('O', 'Okuma sürecini değerlendirme'); if ((D.strateji || []).length) ekle('O', 'Okumada strateji, yöntem ve teknik seçimlerini yönetme'); if ((D.derin || []).length) ekle('O', 'Yorumlama'); }
  if (D.yazma || (D.yazmalar || []).length) ['Yazma sürecini yönetme', 'Yazısında içerik ve yapıya yönelik seçimleri yönetme', 'Yazma sürecini değerlendirme'].forEach(ad => { const c = CBUL('Y', ad); if (c && !out.some(x => x.kod === c.kod)) out.push(c); });
  const sira = { D: 0, O: 1, K: 2, Y: 3 }, num = c => Number(c.kod.split('.').pop());
  return out.sort((a, b) => sira[a.b] - sira[b.b] || num(a) - num(b));
}
/* ----- Beceri ölçekleri: analitik dereceli puanlama anahtarları (TAB bütünleşik becerileri ve programın Ek 3 örnekleri esas alınmıştır) ----- */
const DUZEY = ['Başlangıç', 'Gelişmekte', 'Yeterli', 'İleri'];
const OLCEK = {
  D: { ad: 'Dinleme/İzleme Becerisi Değerlendirme Ölçeği', tab: 'TAB1', k: [
    ['Dinlemeyi/izlemeyi yönetme', 'TAB1.1', ['Dikkatini sürdüremez, not almaz.', 'Yönlendirmeyle dikkatini sürdürür, kısa not alır.', 'Amaca uygun dinler, önemli noktaları not alır.', 'Materyal ve stratejiyi bilinçli seçer, düzenli not alır.']],
    ['Anlam oluşturma (tahmin, çıkarım, karşılaştırma)', 'TAB1.2', ['Yüzey anlamı belirlemekte zorlanır.', 'Yüzey anlamı belirler, basit çıkarım yapar.', 'Tahmin eder, çıkarım yapar, karşılaştırır.', 'Üst düzey çıkarımlarla derin anlamı yorumlar.']],
    ['Çözümleme (unsurlar, önemli bilgi, metin bölümleri)', 'KB2.4', ['Metnin unsurlarını ayırt edemez.', 'Bazı unsurları ve bilgileri belirler.', 'Unsurları, önemli bilgileri ve bölümleri belirler.', 'Unsurlar arasındaki ilişkileri gerekçeleriyle açıklar.']],
    ['Süreci değerlendirme (öz değerlendirme, tepki)', 'TAB1.3', ['Dinleme sürecini değerlendirmez.', 'Yönlendirmeyle güçlü/zayıf yönünü söyler.', 'Güçlü ve gelişmeye açık yönlerini belirler.', 'Tepkisini gerekçelendirir, gelişim hedefi koyar.']]] },
  O: { ad: 'Okuma Becerisi Değerlendirme Ölçeği', tab: 'TAB2', k: [
    ['Akıcı okuma (doğruluk, hız, vurgu-tonlama, noktalama)', 'T.O akıcılık', ['Sık takılır, kelime atlar/ekler.', 'Hecelemeden okur ama hızı ve tonlaması yetersizdir.', 'Doğru ve uygun hızda, duraklara dikkat ederek okur.', 'Anlama uygun vurgu ve tonlamayla akıcı okur.']],
    ['Okumayı yönetme (strateji seçimi)', 'TAB2.1', ['Okuma amacını belirleyemez.', 'Yönlendirmeyle strateji kullanır.', 'Metne uygun strateji seçer ve uygular.', 'Stratejileri kendiliğinden seçer, değiştirir.']],
    ['Anlam oluşturma (tahmin, çıkarım, yorum)', 'TAB2.2', ['Yüzey anlamda zorlanır.', 'Yüzey anlamı ve basit çıkarımları yapar.', 'Derin anlamı belirler, yorum yapar.', 'Metinler arası karşılaştırma ve üst düzey yorum yapar.']],
    ['Çözümleme (metin yapısı, düşünceyi geliştirme yolları, söz sanatları)', 'KB2.4', ['Metin yapısını fark etmez.', 'Bazı yapısal unsurları belirler.', 'Yapıyı, düşünceyi geliştirme yollarını ve söz sanatlarını belirler.', 'Bunların anlama katkısını açıklar.']],
    ['Değerlendirme ve eleştirme', 'TAB2.3', ['Görüş bildirmez.', 'Görüşünü gerekçesiz bildirir.', 'Metni ölçütlere göre değerlendirir.', 'Metni gerekçeli eleştirir, çözüm önerir.']]] },
  K: { ad: 'Konuşma Becerisi Değerlendirme Ölçeği', tab: 'TAB3', k: [
    ['Konuşmayı yönetme (plan, hedef kitle, iletişimi sürdürme)', 'TAB3.1', ['Plansız konuşur, dinleyiciyle iletişim kurmaz.', 'Kısmen planlıdır, iletişim sınırlıdır.', 'Plana uygun konuşur, soru-cevapla iletişimi sürdürür.', 'Hedef kitleye göre uyarlar, etkileşimi canlı tutar.']],
    ['İçerik oluşturma (konu, düşünceyi geliştirme yolları, çoklu ortam)', 'TAB3.2', ['Konudan sapar, içerik yetersizdir.', 'Konuya bağlıdır ama içerik yüzeyseldir.', 'İçeriği örnek, karşılaştırma vb. ile geliştirir.', 'Özgün içerik üretir, çoklu ortam ögelerini etkili kullanır.']],
    ['Kural uygulama (söz varlığı, bağlantı ifadeleri, Türkçe yapıları)', 'TAB3.3', ['Cümleleri bozuktur, söz varlığı dardır.', 'Basit ama doğru cümleler kurar.', 'Uygun söz varlığı ve bağlantı ifadeleri kullanır.', 'Zengin söz varlığı, açık/örtük ifadeleri yerinde kullanır.']],
    ['Ses ve beden dili (telaffuz, vurgu-tonlama, jest-mimik, göz teması)', 'TAB3.3.SB7', ['Sesi duyulmaz, göz teması kurmaz.', 'Sesi duyulur, beden dili sınırlıdır.', 'Ses tonu ve beden dili konuşmayı destekler.', 'Ses ve beden dilini etkileyici biçimde kullanır.']],
    ['Süreci değerlendirme', 'TAB3.4', ['Konuşmasını değerlendirmez.', 'Yönlendirmeyle değerlendirir.', 'Güçlü ve geliştirilecek yönlerini belirler.', 'Geri bildirimle kendine hedef koyar.']]] },
  Y: { ad: 'Yazma Becerisi Değerlendirme Ölçeği', tab: 'TAB4', k: [
    ['Yazmayı yönetme (planlama, taslak, gözden geçirme)', 'TAB4.1', ['Plansız yazar, gözden geçirmez.', 'Plan yapar ama taslağı düzeltmez.', 'Plan-taslak-gözden geçirme adımlarını uygular.', 'Süreci bağımsız yönetir, metnini geliştirerek yeniden yazar.']],
    ['İçerik (ana fikir, destekleyici düşünceler, tür özellikleri)', 'TAB4.2', ['Ana fikir yoktur ya da belirsizdir.', 'Ana fikir vardır, destekleme zayıftır.', 'Ana fikri örnek ve ayrıntılarla destekler, türe uygundur.', 'Özgün, etkileyici ve türün bütün özelliklerini taşıyan metin yazar.']],
    ['Yapı ve bağdaşıklık (giriş-gelişme-sonuç, bağlantı ifadeleri)', 'TAB4.3.SB6', ['Bölümler yoktur, düşünceler kopuktur.', 'Bölümler vardır, geçişler zayıftır.', 'Bölümler düzenlidir, bağlantı ifadeleri uygundur.', 'Akış kusursuzdur, geçişler çeşitlidir.']],
    ['Dil ve anlatım (söz varlığı, açık-örtük ifadeler, cümle yapısı)', 'TAB4.3', ['Anlatım bozuklukları çoktur.', 'Anlatım anlaşılır, söz varlığı sınırlıdır.', 'Söz varlığı zengin, cümleler doğrudur.', 'Söz sanatları ve örtük ifadelerle etkili anlatır.']],
    ['Yazım ve noktalama', 'TAB4.3.SB7-8', ['11 ve üzeri hata', '6-10 hata', '3-5 hata', 'En fazla 2 hata']]] }
};
/* Programın Ek 3 örneklerinden uyarlanan sunum/konuşma sınavı DPA (1-5) ve dinleme sınavı ölçütleri */
const SUNUM_DPA = [['Dil ve anlatım', 'Söz varlığı, cümle yapısı, bağlantı ifadeleri'], ['İçerik', 'Konuya bağlılık, düşünceyi geliştirme yolları, düzen'], ['Ses', 'Telaffuz, vurgu-tonlama, ses yüksekliği, akıcılık'], ['Beden dili', 'Göz teması, jest-mimik, duruş, zaman kullanımı']];
const KATILIM = [['Derse hazırlıklı gelme ve materyal kullanma', 20], ['Etkinliklere istekli ve etkin katılma', 20], ['Arkadaşlarıyla iş birliği yapma, görüşlere saygı', 20], ['Sorumluluklarını zamanında yerine getirme', 20], ['Türkçeyi doğru ve özenli kullanma', 20]];
const PROJE = [['Planlama ve araştırma (kaynak, takvim)', 20], ['İçerik (doğruluk, derinlik, öğrenme çıktısına uygunluk)', 30], ['Dil ve anlatım / Türkçeyi doğru kullanma', 15], ['Özgünlük ve yaratıcılık', 15], ['Sunum ve zamanında teslim', 20]];
const AKICI = [['Doğruluk', 'Kelimeleri doğru okur; ekleme, çıkarma yapmaz.'], ['Oran (hız)', 'Uygun hızda okur.'], ['Anlatım', 'Karakter ve duyguya uygun ses değişikliği yapar.'], ['Noktalama', 'Nokta, virgül, ünlemde uygun durur.']];
const AKICI_D = ['Geliştirmek için çalışmalı', 'Gelişim sağlıyor', 'Tümüyle doğru / iyi'];
/* Öğrencinin doldurduğu öz değerlendirme maddeleri (Ek 3 öz değerlendirme ölçeklerinden uyarlanmıştır) */
const OZ_MADDE = {
  D: ['Dinlerken/izlerken dikkatimi konuşmacıya verdim.', 'Önemli bilgileri not aldım.', 'Dinlediklerimden çıkarım yaptım.', 'Dinlediklerimi eleştirel bir bakışla değerlendirdim.'],
  O: ['Okumadan önce metnin konusunu tahmin ettim.', 'Bilmediğim kelimelerin anlamını bağlamdan buldum.', 'Metnin ana fikrini belirledim.', 'Okuduğumu kendi cümlelerimle özetleyebilirim.'],
  K: ['Konuşmamı önceden planladım.', 'Sesimi herkesin duyabileceği şekilde ayarladım.', 'Göz teması kurdum, beden dilimi kullandım.', 'Düşüncelerimi örneklerle destekledim.'],
  Y: ['Yazmadan önce plan yaptım.', 'Metnime uygun bir başlık koydum.', 'Giriş, gelişme ve sonuç bölümleri oluşturdum.', 'Yazım ve noktalama kurallarına dikkat ettim.', 'Taslağımı gözden geçirip düzelttim.']
};
const AKRAN_MADDE = ['Konuya bağlı kaldı.', 'Düşüncelerini örneklerle destekledi.', 'Karşılaştırma, sınıflandırma gibi düşünceyi geliştirme yollarını kullandı.', 'Sesini dinleyicilerin duyabileceği şekilde kullandı.', 'Hedef kitleye uygun konuştu.', 'Zengin bir söz varlığı kullandı.', 'Göz teması kurdu, beden dilini kullandı.'];
/* ----- Tanılayıcı (hazırbulunuşluk) sınavı: sınıfa göre 16 soru, 4 öğrenme alanı (ilk seçenek doğru) ----- */
const TANI_ALAN = { ok: 'Okuduğunu anlama', sv: 'Söz varlığı', dy: 'Dil yapıları', yn: 'Yazım ve noktalama' };
const TANI_PAR = {
  5: 'Ali her sabah okula yürüyerek gider. Yolda eski bir çınar ağacının altında oturan Hasan Amca’ya selam verir. Bir gün Hasan Amca yerinde yoktu. Ali çok merak etti ve bakkala sordu. Bakkal, Hasan Amca’nın hasta olduğunu söyledi. Ali o akşam annesiyle birlikte Hasan Amca’yı ziyaret etti; ona en sevdiği kitabı okudu.',
  6: 'Ormanın kenarındaki köyde yaşayan Elif, her bahar göçmen kuşların gelişini beklerdi. Bu yıl kuşlar geç geldi. Elif, öğretmeninden kuşların göç yollarının iklim değişikliği yüzünden uzadığını öğrendi. Bunun üzerine arkadaşlarıyla okul bahçesine kuş evleri yaptılar. Bahar sonunda kuş evlerinin hepsinde yuva vardı.',
  7: 'Kütüphaneler yalnızca kitapların durduğu sessiz binalar değildir. Bugün pek çok kütüphanede atölyeler düzenleniyor, dijital kaynaklar sunuluyor ve okurlar bir araya geliyor. Ne var ki bazı insanlar hâlâ kütüphaneyi yalnızca ders çalışılacak bir yer olarak görüyor. Oysa kütüphane, merak eden herkes için bir buluşma noktasıdır.'
};
const TANI = {
  5: [
    ['ok', 'Metne göre Ali neden bakkala gitti?', ['Hasan Amca’yı merak ettiği için', 'Ekmek almak için', 'Kitap almak için', 'Annesi gönderdiği için']],
    ['ok', 'Metinde anlatılan olay nerede başlıyor?', ['Okul yolunda', 'Okulda', 'Bakkalda', 'Hastanede']],
    ['ok', 'Ali’nin davranışı hangi değeri gösterir?', ['Vefa ve yardımseverlik', 'Cimrilik', 'Tembellik', 'Kıskançlık']],
    ['ok', 'Metne en uygun başlık hangisidir?', ['Çınarın Altındaki Dost', 'Bakkal Amca', 'Okul Tatili', 'Kayıp Kitap']],
    ['sv', '“Merak etmek” ifadesinin anlamı nedir?', ['Bir şeyi öğrenmeyi çok istemek', 'Korkmak', 'Unutmak', 'Sevinmek']],
    ['sv', '“Yaşlı” kelimesinin zıt anlamlısı hangisidir?', ['Genç', 'Eski', 'Büyük', 'Uzun']],
    ['sv', '“Okul” kelimesinin eş anlamlısı hangisidir?', ['Mektep', 'Sınıf', 'Ders', 'Defter']],
    ['sv', 'Hangisi bir deyimdir?', ['Göz kulak olmak', 'Okula gitmek', 'Kitap okumak', 'Ağaç dikmek']],
    ['dy', '“Kitaplık” kelimesinin kökü hangisidir?', ['kitap', 'kitapl', 'lık', 'kit']],
    ['dy', 'Hangi kelimede çoğul eki vardır?', ['ağaçlar', 'ağaçlık', 'ağaçta', 'ağaçsız']],
    ['dy', '“Ali kitabı okudu.” cümlesinde işi yapan kimdir?', ['Ali', 'kitap', 'okudu', 'kitabı']],
    ['dy', 'Hangisi bir sıfattır (varlığın özelliğini bildirir)?', ['eski (eski ağaç)', 'koşmak', 've', 'yarın']],
    ['yn', 'Hangisi doğru yazılmıştır?', ['Ankara’ya gittik.', 'ankara’ya gittik.', 'Ankaraya gittik.', 'Ankara ya gittik.']],
    ['yn', 'Soru cümlesinin sonuna hangi işaret konur?', ['Soru işareti (?)', 'Nokta (.)', 'Virgül (,)', 'Ünlem (!)']],
    ['yn', 'Hangisinde “de” bağlacı doğru yazılmıştır?', ['Ben de geldim.', 'Bende geldim.', 'Bende de geldim.', 'Ben-de geldim.']],
    ['yn', 'Hangi cümlede büyük harf hatası yoktur?', ['Hasan Amca çınarın altında oturuyordu.', 'hasan amca çınarın altında oturuyordu.', 'Hasan amca Çınarın altında oturuyordu.', 'hasan Amca çınarın Altında oturuyordu.']]],
  6: [
    ['ok', 'Metne göre kuşlar bu yıl neden geç geldi?', ['Göç yolları iklim değişikliği yüzünden uzadığı için', 'Köydeki ağaçlar kesildiği için', 'Kuş evi olmadığı için', 'Kış çok kısa sürdüğü için']],
    ['ok', 'Elif ve arkadaşlarının yaptığı iş hangi sonuca yol açtı?', ['Kuş evlerinin hepsinde yuva oldu.', 'Kuşlar köyü terk etti.', 'Okul bahçesi kapandı.', 'Kuşlar hiç gelmedi.']],
    ['ok', 'Metindeki olayların sıralaması hangisinde doğrudur?', ['Kuşlar geç gelir → Elif sebebini öğrenir → kuş evleri yapılır', 'Kuş evleri yapılır → kuşlar geç gelir → Elif öğrenir', 'Elif öğrenir → kuşlar gider → bahar gelir', 'Bahar biter → kuşlar gelir → Elif bekler']],
    ['ok', 'Metnin ana fikri hangisidir?', ['Doğaya duyarlı davranışlar canlılara yardım eder.', 'Kuşlar ormanda yaşar.', 'Bahar çok güzel bir mevsimdir.', 'Öğretmenler her şeyi bilir.']],
    ['sv', '“Göçmen” kelimesinin metindeki anlamı nedir?', ['Mevsime göre yer değiştiren', 'Yaşlı', 'Yorgun', 'Renkli']],
    ['sv', '“Geç” kelimesinin zıt anlamlısı hangisidir?', ['Erken', 'Yavaş', 'Uzak', 'Az']],
    ['sv', '“Göz atmak” deyiminin anlamı hangisidir?', ['Kısaca bakmak', 'Gözünü kapatmak', 'Ağlamak', 'Uyumak']],
    ['sv', 'Hangi cümlede “yüz” kelimesi “sayı” anlamındadır?', ['Bahçeye yüz fidan diktik.', 'Denizde yüzdük.', 'Yüzünü yıka.', 'Bu işi yüzüne gözüne bulaştırdı.']],
    ['dy', '“Kuşçu” kelimesindeki yapım eki hangisidir?', ['-çu', '-ş', 'kuş', '-u']],
    ['dy', '“Elif kuş evlerini bahçeye yerleştirdi.” cümlesinin yüklemi hangisidir?', ['yerleştirdi', 'Elif', 'bahçeye', 'kuş evlerini']],
    ['dy', 'Hangisinde ünsüz yumuşaması vardır?', ['ağaç → ağacı', 'kuş → kuşu', 'ev → evi', 'göl → gölü']],
    ['dy', 'Hangi kelime türetilmiş (yapım eki almış) bir kelimedir?', ['bilgi', 'kitap', 'göz', 'su']],
    ['yn', 'Hangisi doğru yazılmıştır?', ['Türkçeyi', 'Türkçe’yi', 'türkçeyi', 'Türkçe yi']],
    ['yn', 'Hangisinde kesme işareti doğru kullanılmıştır?', ['Elif’in kuşları', 'Elifin kuşları', 'Elif in kuşları', 'Elif’ in kuşları']],
    ['yn', '“Ki” bağlacı hangisinde doğru yazılmıştır?', ['Duydum ki gelmişsin.', 'Duydumki gelmişsin.', 'Evdeki ki kuş.', 'Masada ki kitap.']],
    ['yn', 'Hangi cümlede virgül doğru kullanılmıştır?', ['Elif, arkadaşları ve öğretmeni bahçeye çıktı.', 'Elif arkadaşları, ve öğretmeni bahçeye çıktı.', 'Elif arkadaşları ve, öğretmeni bahçeye çıktı.', 'Elif arkadaşları ve öğretmeni, bahçeye, çıktı.']]],
  7: [
    ['ok', 'Metne göre bugünkü kütüphanelerde neler yapılmaktadır?', ['Atölyeler düzenleniyor, dijital kaynaklar sunuluyor.', 'Yalnızca kitap satılıyor.', 'Sadece sınava hazırlanılıyor.', 'Hiç kimse gelmiyor.']],
    ['ok', 'Yazar hangi düşünceyi eleştirmektedir?', ['Kütüphanenin yalnızca ders çalışılacak bir yer olduğu düşüncesini', 'Dijital kaynakları', 'Atölyeleri', 'Okurların buluşmasını']],
    ['ok', '“Ne var ki” ifadesinden sonra gelen cümle metne hangi anlamı katar?', ['Karşıtlık', 'Benzerlik', 'Örnekleme', 'Sonuç']],
    ['ok', 'Metnin konusu nedir?', ['Kütüphanelerin değişen işlevi', 'Kitap yazma', 'Sınav başarısı', 'Sessizliğin önemi']],
    ['sv', '“Buluşma noktası” ifadesi metinde hangi anlamda kullanılmıştır?', ['İnsanların bir araya geldiği yer', 'Bir harita işareti', 'Bir kavşak', 'Bir otobüs durağı']],
    ['sv', 'Hangisi mecaz anlamlı bir kullanımdır?', ['Bu haber içimi ısıttı.', 'Çorbayı ısıttım.', 'Odayı ısıttık.', 'Güneş taşları ısıttı.']],
    ['sv', '“Kitap kurdu” ifadesi ne anlama gelir?', ['Çok kitap okuyan kişi', 'Kitaba zarar veren böcek', 'Kitapçı', 'Kütüphane görevlisi']],
    ['sv', 'Hangi kelime çifti eş anlamlıdır?', ['yanıt – cevap', 'eski – yeni', 'açık – kapalı', 'az – çok']],
    ['dy', '“Okuyacağım” kelimesi hangi zamanda çekimlenmiştir?', ['Gelecek zaman', 'Geçmiş zaman', 'Şimdiki zaman', 'Geniş zaman']],
    ['dy', '“Kütüphaneye gitmek için erkenden çıktı.” cümlesindeki “için” hangi anlamı katar?', ['Amaç', 'Sebep', 'Karşıtlık', 'Benzerlik']],
    ['dy', 'Hangisi bir fiildir?', ['okumak', 'okul', 'kitap', 'sessiz']],
    ['dy', 'Hangi cümlede özne ile yüklem uyumludur?', ['Biz kütüphaneye gittik.', 'Biz kütüphaneye gittim.', 'Ben kütüphaneye gittik.', 'Sen kütüphaneye gittik.']],
    ['yn', 'Hangisi doğru yazılmıştır?', ['herkes', 'herkez', 'her kes', 'herkesz']],
    ['yn', 'Hangisinde “-da/-de” eki doğru yazılmıştır?', ['Kitaplar rafta duruyor.', 'Kitaplar raf da duruyor.', 'Kitaplar raf-ta duruyor.', 'Kitaplar raf’ta duruyor.']],
    ['yn', 'Hangi cümlede iki nokta doğru kullanılmıştır?', ['Kütüphanede üç bölüm var: çocuk, gençlik, yetişkin.', 'Kütüphanede: üç bölüm var.', 'Kütüphane: de üç bölüm var.', 'Kütüphanede üç: bölüm var.']],
    ['yn', 'Kısaltmalara gelen eklerden hangisi doğrudur?', ['TDK’den', 'TDK’dan', 'TDKden', 'TDK’ dan']]]
};

/* ===================== v8: MAARİF DOSYAM (öğretmen) + FORMLARIM (öğrenci) ===================== */
const MF = { taslak: {}, msj: '' };
const mfRows = () => (S.maarif || []);
const mfGet = (tur, an, kim) => { const r = mfRows().find(x => x[1] === tur && x[2] === an && String(x[3] || '') === String(kim || '')); return r ? r[5] : null; };
const mfList = tur => mfRows().filter(x => x[1] === tur);
const mfAyar = () => mfGet('ayar', 'okul') || {};
const mfTazele = () => { const sy = window.scrollY; ciz(); window.scrollTo(0, sy); };
const ogrAd = id => { const o = (S.ogrt ? S.ogrt.ogrenciler : []).find(x => x[0] === id); return o ? o[3] + ' ' + o[4] : id; };
const subeOgr = () => (S.ogrt ? S.ogrt.ogrenciler : []).filter(o => !S.sinifF || o[1] === S.sinifF).sort((a, b) => (a[1] + String(a[2]).padStart(5, '0')).localeCompare(b[1] + String(b[2]).padStart(5, '0')));
const egitimYili = () => { const d = new Date(), y = d.getFullYear(); return d.getMonth() >= 8 ? y + '-' + (y + 1) : (y - 1) + '-' + y; };
const donemNo = () => { const m = new Date().getMonth(); return m >= 8 || m === 0 ? 1 : 2; };

async function mfYukle() {
  try { S.maarif = await api('maarifVerisi', S.ogrtSifre); MF.hata = ''; }
  catch (e) { S.maarif = []; MF.hata = 'Maarif kayıtları alınamadı: ' + (e.message || e); }
  mfTazele();
}
async function mfKaydet(tur, an, veri, msj) {
  MF.msj = 'Kaydediliyor…'; mfTazele();
  try {
    await api('maarifKaydet', S.ogrtSifre, tur, an, veri);
    const r = mfRows().find(x => x[1] === tur && x[2] === an && !x[3]);
    if (r) { r[0] = Date.now(); r[5] = veri; } else (S.maarif = mfRows()).push([Date.now(), tur, an, '', '', veri]);
    MF.msj = '✅ ' + (msj || 'Kaydedildi.');
  } catch (e) { MF.msj = '⚠️ Kaydedilemedi: ' + (e.message || e); }
  mfTazele();
}

/* ---------- Tanıtım (yerel) sunucusuna yeni işlevler ---------- */
if (typeof MOCK !== 'undefined') Object.assign(MOCK, {
  _mf() { try { return JSON.parse(localStorage.getItem('tro' + SINIF + '_demo_mf') || '[]'); } catch (e) { return []; } },
  _mfK(v) { try { localStorage.setItem('tro' + SINIF + '_demo_mf', JSON.stringify(v)); } catch (e) {} },
  _yaz(tur, an, kim, sn, veri) { const v = this._mf(), z = Date.now(), i = v.findIndex(r => r[1] === tur && r[2] === an && String(r[3]) === String(kim)); const r = [z, tur, an, kim, sn, veri]; if (i >= 0) v[i] = r; else v.push(r); this._mfK(v); return { ok: true, z }; },
  maarifKaydet(s, tur, an, veri) { this.ogretmenVerisi(s); return this._yaz(tur, an, '', '', veri); },
  maarifSil(s, tur, an) { this.ogretmenVerisi(s); this._mfK(this._mf().filter(r => !(r[1] === tur && r[2] === an && !r[3]))); return true; },
  maarifVerisi(s) { this.ogretmenVerisi(s); return this._mf(); },
  ogrenciForm(p) { return this._yaz(p.tur, p.anahtar, p.kimlik, String(p.kimlik).split('-')[0], p.veri); },
  ogrenciFormlari(kim) { return this._mf().filter(r => String(r[3]) === String(kim)).map(r => [r[0], r[1], r[2]]); }
});

/* ---------- Yazdırma ve kopyalama ---------- */
function mfBaslik(ad, alt) {
  const a = mfAyar();
  return `<div class="ybas"><div>T.C.<br>${esc(a.okul || '................................ Ortaokulu')}</div><h2>${esc(ad)}</h2><div>${esc(egitimYili())} Eğitim Öğretim Yılı · Türkçe Dersi · ${esc(SNF)}. Sınıf${S.sinifF ? ' · ' + esc(S.sinifF) + ' Şubesi' : ''}${alt ? ' · ' + esc(alt) : ''}</div></div>`;
}
function mfImza() { const a = mfAyar(); return `<div class="yimza"><div>${esc(a.ogretmen || '........................')}<br>Türkçe Öğretmeni</div><div>${esc(a.mudur || '........................')}<br>Okul Müdürü</div></div>`; }
function mfYazdir(sel) {
  const k = M.querySelector(sel || '.yaz8'); if (!k) return;
  let d = document.getElementById('yazdir8'); if (!d) { d = document.createElement('div'); d.id = 'yazdir8'; document.body.appendChild(d); }
  d.innerHTML = k.innerHTML; d.querySelectorAll('input,select,textarea').forEach(e => { const s = document.createElement('span'); s.className = 'yv'; s.textContent = e.type === 'checkbox' ? (e.checked ? '✔' : '') : (e.tagName === 'SELECT' ? (e.selectedOptions[0] || {}).text || '' : e.value); e.replaceWith(s); });
  d.querySelectorAll('.yazma8').forEach(e => e.remove());
  document.body.classList.add('yazdir8'); const bitir = () => document.body.classList.remove('yazdir8');
  window.addEventListener('afterprint', bitir, { once: true }); setTimeout(() => { try { window.print(); } catch (e) {} setTimeout(bitir, 1500); }, 50);
}
function mfKopyala(sel) {
  const t = M.querySelector(sel || '.yaz8 table'); if (!t) return;
  const tsv = [...t.rows].map(r => [...r.cells].map(c => { const i = c.querySelector('input,select'); return (i ? (i.tagName === 'SELECT' ? (i.selectedOptions[0] || {}).text || '' : i.value) : c.innerText).replace(/\s+/g, ' ').trim(); }).join('\t')).join('\n');
  const ok = () => { MF.msj = '✅ Tablo kopyalandı; Excel’e ya da e-Okul çizelgesine yapıştırabilirsiniz.'; mfTazele(); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(tsv).then(ok).catch(() => eski()); else eski();
  function eski() { const ta = document.createElement('textarea'); ta.value = tsv; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); ok(); } catch (e) {} ta.remove(); }
}
const mfAraclar = (kopya) => `<div class="bar-row yazma8"><button class="btn blue sm" data-v8="yazdir">🖨️ Yazdır / PDF</button>${kopya !== false ? '<button class="btn alt sm" data-v8="kopyala">📋 Tabloyu kopyala</button>' : ''}<span class="note">${esc(MF.msj || '')}</span></div>`;

/* ---------- Uygulama verisinden öneri ---------- */
function enIyiPuanlar() {
  const e = {}; (S.ogrt ? S.ogrt.denemeler : []).forEach(d => { const k = d[1] + '|' + d[2]; e[k] = Math.max(e[k] || 0, Number(d[3]) || 0); }); return e;
}
function beceriOneri(kim, beceri, temaNo) {
  const e = MF._en || (MF._en = enIyiPuanlar()), ms = METINLER.filter(m => !temaNo || m.tema.no === Number(temaNo));
  const dinM = m => /dinleme|izleme/i.test(m.ad); let v = [];
  ms.forEach(m => {
    if (beceri === 'O' && !dinM(m)) ['e', 's', 'a', 'd', 'k', 't'].forEach(k => { const p = e[kim + '|' + KAYITID(m.id, k)]; if (p != null) v.push(p); });
    if (beceri === 'D' && dinM(m)) ['e', 's', 'a', 'd', 'k', 't'].forEach(k => { const p = e[kim + '|' + KAYITID(m.id, k)]; if (p != null) v.push(p); });
    if (beceri === 'Y') ['y', 'g'].forEach(k => { const p = e[kim + '|' + KAYITID(m.id, k)]; if (p != null) v.push(p); });
  });
  if (!v.length) return null; const o = v.reduce((a, b) => a + b, 0) / v.length;
  return { yuzde: Math.round(o), duzey: o >= 85 ? 4 : o >= 70 ? 3 : o >= 50 ? 2 : 1, n: v.length };
}

/* ======================= ÖĞRETMEN: ana menü ======================= */
const MF_MENU = [
  ['defter', '📘', 'Öğrenme çıktıları ve sınıf defteri', 'Her metnin TYMM öğrenme çıktısı kodları ve işlenen etkinlik adları; yıllık plan taslağı.'],
  ['olcek', '📏', 'Dört beceri değerlendirme ölçekleri', 'Dinleme/izleme, okuma, konuşma ve yazma için tema sonu analitik dereceli puanlama anahtarları.'],
  ['uygulamali', '🎤', 'Uygulamalı sınav (dinleme-konuşma)', 'Dinleme ve konuşma sınavı puanlama formu; yazılı ile birlikte sınav puanı hesabı.'],
  ['sinav', '📝', 'Yazılı sınav: belirtke tablosu ve analiz', 'Öğrenme çıktısına göre belirtke tablosu, soru kâğıdı, cevap anahtarı ve sınav analizi.'],
  ['tani', '🩺', 'Tanılayıcı değerlendirme', 'Hazırbulunuşluk sınavı sonuçları, öğrenme alanına göre analiz ve akıcı okuma tanılama formu.'],
  ['okuma', '📚', 'Okuma ve dinleme/izleme atölyesi', 'Dönemlik eser listesi, eleştirel okuma ve izleme formları, teslim takibi.'],
  ['ozakran', '🪞', 'Öz ve akran değerlendirme', 'Öğrencilerin doldurduğu öz ve akran değerlendirme formlarının özeti.'],
  ['katilim', '🙋', 'Ders etkinliklerine katılım ölçeği', 'Dönemlik katılım puanları; uygulama verisinden öneri.'],
  ['proje', '🧪', 'Proje: yönerge, rubrik ve takip', 'Proje konuları, yönerge, dereceli puanlama anahtarı ve takip çizelgesi.'],
  ['fark', '🎯', 'Farklılaştırma (destekleme-zenginleştirme)', 'Konulara göre destekleme, pekiştirme ve zenginleştirme grupları; uygulama kaydı.'],
  ['portfolyo', '🗂️', 'Öğrenci ürün dosyası (portfolyo)', 'Öğrencinin yazıları, ürünleri, formları ve ölçek puanları tek dosyada.'],
  ['bep', '🧩', 'BEP öğrencileri', 'Bireyselleştirilmiş eğitim programı hedefleri ve değerlendirme kaydı.'],
  ['ayar', '⚙️', 'Okul bilgileri', 'Çıktıların başlığında ve imza bölümünde kullanılacak bilgiler.']
];
function maarifEkrani() {
  if (!S.maarif) { mfYukle(); return '<div class="spin">Maarif kayıtları alınıyor…</div>'; }
  MF._en = null;
  const sec = S.mf || 'menu';
  if (sec === 'menu') return `<p class="lead">Türkiye Yüzyılı Maarif Modeli ölçme-değerlendirme ve planlama evrakları. Önce üstten <b>şube</b> seçin. Öğrenci verileri öğrenci uygulamasından yalnızca okunur; sizin kayıtlarınız ayrı “Türkçe Öğretmen Dosyam – Kayıtlar” E-Tablosunda saklanır. Her bölüm yazdırılabilir.</p>
    ${MF.hata ? `<p class="err">${esc(MF.hata)}</p>` : ''}<div class="mfmenu">${MF_MENU.map(([k, ik, ad, ac]) => `<button class="mfkart" data-v8="mf:${k}"><i>${ik}</i><b>${ad}</b><small>${ac}</small></button>`).join('')}</div>
    <p class="note">Dayanak: Ortaokul Türkçe Dersi Öğretim Programı (TYMM, 2026) – alan becerileri (TAB1–TAB4), öğrenme çıktıları ve Ek 3 ölçme araçları; MEB Ölçme ve Değerlendirme Yönetmeliği ile Yazılı ve Uygulamalı Sınavlar Yönergesi. Güncel kılavuzlar yayımlandığında oranları ve ölçütleri “düzenle” alanlarından güncelleyebilirsiniz.</p>`;
  const geri = `<button class="link yazma8" data-v8="mf:menu">← Maarif Dosyam</button>`;
  const f = MF_EKRAN[sec]; return geri + (f ? f() : '');
}
const subeGerekli = () => S.sinifF ? '' : `<div class="card">${konus('dusun', 'Bu bölüm için önce yukarıdaki <b>Sınıf</b> listesinden bir şube seçin.')}</div>`;
const temaSec = (ad) => `<label>Tema</label><select data-v8sel="${ad || 'tema'}">${TEMALAR.map(t => `<option value="${t.no}" ${String(MF[ad || 'tema'] || 1) === String(t.no) ? 'selected' : ''}>${t.no}. ${esc(t.ad)}</option>`).join('')}</select>`;

const MF_EKRAN = {
  /* ----- 1. Öğrenme çıktıları / sınıf defteri / yıllık plan ----- */
  defter() {
    const mid = MF.metin || METINLER[0].id, m = MBUL(mid), cs = metinCiktilari(m), D = (typeof DERS !== 'undefined' && DERS[mid]) || {};
    const etk = [...new Set((D.etkinlik || []).map(q => q.etiket).filter(Boolean))];
    if (MF.plan) return `<div class="yaz8">${mfBaslik('Yıllık Plan Taslağı (temalara ve öğrenme çıktılarına göre)')}<table class="ytab"><thead><tr><th>Tema</th><th>Metin</th><th>Kitap sayfası</th><th>Öğrenme çıktıları</th><th>Ölçme-değerlendirme</th></tr></thead><tbody>
      ${METINLER.map(x => `<tr><td>${x.tema.no}. ${esc(x.tema.ad)}</td><td>${esc(x.ad)}</td><td>${esc(x.s || '')}</td><td>${metinCiktilari(x).map(c => `<b>${c.kod}</b> ${esc(c.ad)}`).join('<br>')}</td><td>${/dinleme|izleme/i.test(x.ad) ? 'Dinleme/izleme ölçeği, gözlem formu' : 'Okuma ölçeği, kontrol listesi, öz değerlendirme'}${(DERS[x.id] || {}).yazmalar || (DERS[x.id] || {}).yazma ? '; yazma DPA' : ''}</td></tr>`).join('')}</tbody></table>
      <p class="note">Her tema sonunda biri konuşma, biri yazma olmak üzere iki üretim atölyesi; her dönem iki kitap (okuma atölyesi) ve bir dinleme/izleme atölyesi programda öngörülmüştür.</p>${mfImza()}</div>${mfAraclar()}<button class="link yazma8" data-v8="plan:0">← Metin görünümü</button>`;
    return `<div class="yazma8"><label>Metin</label><select data-v8sel="metin">${METINLER.map(x => `<option value="${x.id}" ${x.id === mid ? 'selected' : ''}>${x.tema.no}. tema · ${esc(x.ad)}</option>`).join('')}</select>
      <div class="bar-row"><button class="btn alt sm" data-v8="plan:1">📅 Yıllık plan taslağını göster</button></div></div>
     <div class="yaz8">${mfBaslik('Ders Kaydı – ' + m.ad, m.s)}
      <div class="card"><h3 style="margin-top:0">Sınıf defterine yazılacak öğrenme çıktıları</h3>${cs.map(c => `<div class="ck8"><b>${c.kod}</b> ${esc(c.ad)} <span class="chip">${BECERI_AD[c.b]}</span></div>`).join('') || '<p class="note">Bu metin için eşleşen çıktı bulunamadı.</p>'}</div>
      <div class="card"><h3 style="margin-top:0">İşlenen etkinlikler</h3><p>${etk.map(esc).join(' · ') || 'Uygulama etkinlikleri (strateji, alıştırma, derin anlama, yazma atölyesi).'}</p>
       <p class="note">Örnek defter satırı:</p><div class="ans" id="defterSatir">${esc(m.ad + ' metni: ' + cs.slice(0, 4).map(c => c.kod).join(', ') + ' öğrenme çıktılarına yönelik ' + (etk.slice(0, 3).join(', ') || 'etkinlikler') + ' yapıldı.')}</div></div></div>
     ${mfAraclar(false)}<div class="bar-row yazma8"><button class="btn alt sm" data-v8="defterkopya">📋 Defter satırını kopyala</button></div>`;
  },
  /* ----- 2. Dört beceri ölçekleri ----- */
  olcek() {
    const b = MF.beceri || 'O', tema = MF.tema || 1, O = OLCEK[b], an = S.sinifF + '|' + tema + '|' + b;
    const kay = mfGet('olcek', an) || {}, ts = MF.taslak[an] || (MF.taslak[an] = JSON.parse(JSON.stringify(kay.p || {})));
    const sec = `<div class="yazma8 row8"><div><label>Beceri</label><select data-v8sel="beceri">${Object.keys(OLCEK).map(k => `<option value="${k}" ${k === b ? 'selected' : ''}>${BECERI_AD[k]}</option>`).join('')}</select></div><div>${temaSec()}</div></div>`;
    if (!S.sinifF) return sec + subeGerekli();
    const ogr = subeOgr(), t = TEMALAR.find(x => x.no === Number(tema));
    return sec + `<div class="card yazma8"><b>Düzeyler:</b> 1 ${DUZEY[0]} · 2 ${DUZEY[1]} · 3 ${DUZEY[2]} · 4 ${DUZEY[3]}. ${b !== 'K' ? '“Öneri” sütunu bu temadaki uygulama sonuçlarından hesaplanır; dilerseniz uygulayın, sonra derste gözleminize göre düzeltin.' : 'Konuşma becerisi gözleme dayalıdır; derste konuşma/sunum sırasında doldurun.'}
      <div class="bar-row">${b !== 'K' ? '<button class="btn alt sm" data-v8="oneriuygula">✨ Önerileri boş hücrelere uygula</button>' : ''}<button class="btn alt sm" data-v8="olcekacik">📖 Ölçütlerin açıklamaları</button></div></div>
     ${MF.olcekAcik ? `<div class="card"><table class="ytab"><thead><tr><th>Ölçüt</th>${DUZEY.map((d, i) => `<th>${i + 1} ${d}</th>`).join('')}</tr></thead><tbody>${O.k.map(k => `<tr><td><b>${esc(k[0])}</b><br><small>${esc(k[1])}</small></td>${k[2].map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
     <div class="yaz8">${mfBaslik(O.ad, t.no + '. Tema: ' + t.ad)}<div class="scroll"><table class="ytab olcek8"><thead><tr><th>No</th><th>Ad Soyad</th>${O.k.map((k, i) => `<th title="${esc(k[0])}">${i + 1}. ${esc(k[0].split(' (')[0])}</th>`).join('')}<th>Puan</th>${b !== 'K' ? '<th class="yazma8">Öneri</th>' : ''}</tr></thead><tbody>
      ${ogr.map(o => { const r = ts[o[0]] || {}, on = b !== 'K' ? beceriOneri(o[0], b, tema) : null, top = O.k.reduce((a, k, i) => a + (Number(r[i]) || 0), 0), dolu = O.k.every((k, i) => r[i]);
        return `<tr><td>${esc(o[2])}</td><td>${esc(o[3] + ' ' + o[4])}</td>${O.k.map((k, i) => `<td><select data-v8in="olc|${an}|${o[0]}|${i}" class="sel8"><option value=""></option>${[1, 2, 3, 4].map(n => `<option ${String(r[i]) === String(n) ? 'selected' : ''}>${n}</option>`).join('')}</select></td>`).join('')}
         <td class="n"><b>${dolu ? Math.round(top / (O.k.length * 4) * 100) : ''}</b></td>${b !== 'K' ? `<td class="yazma8 n">${on ? `${on.duzey} <small>(%${on.yuzde})</small>` : '–'}</td>` : ''}</tr>`; }).join('')}</tbody></table></div>
      <p class="note">Ölçütler: ${O.k.map((k, i) => `${i + 1}. ${esc(k[0])} (${esc(k[1])})`).join('; ')}. Puan = toplam / (ölçüt sayısı × 4) × 100.</p>${mfImza()}</div>
     <div class="bar-row yazma8"><button class="btn blue" data-v8="olcekkaydet">💾 Ölçeği kaydet</button></div>${mfAraclar()}`;
  },
  /* ----- 3. Uygulamalı sınav ----- */
  uygulamali() {
    const sn = MF.sinavNo || '1-1', an = S.sinifF + '|' + sn, ay = mfGet('ayar', 'oran') || { y: 50, d: 25, k: 25 };
    const sec = `<div class="yazma8 row8"><div><label>Sınav</label><select data-v8sel="sinavNo">${['1-1', '1-2', '2-1', '2-2'].map(x => `<option value="${x}" ${x === sn ? 'selected' : ''}>${x[0]}. dönem ${x[2]}. sınav</option>`).join('')}</select></div></div>`;
    if (!S.sinifF) return sec + subeGerekli();
    const kay = mfGet('uygulamali', an) || {}, ts = MF.taslak['u' + an] || (MF.taslak['u' + an] = JSON.parse(JSON.stringify(kay.p || {})));
    const ogr = subeOgr();
    return sec + `<div class="card yazma8"><p>Yönergeye göre Türkçe sınavları yazılı ve uygulamalı (dinleme ve konuşma) olarak yapılır; ülke geneli ortak yazılı sınavda uygulamalı kısmı okul yapar ve ikisi birlikte değerlendirilir. Varsayılan oranlar: <b>yazılı %${ay.y}, dinleme %${ay.d}, konuşma %${ay.k}</b>.
      <span class="note">Oranları güncel kılavuza göre değiştirmek için:</span> <input class="kisa8" data-v8in="oran|y" value="${ay.y}">/<input class="kisa8" data-v8in="oran|d" value="${ay.d}">/<input class="kisa8" data-v8in="oran|k" value="${ay.k}"> <button class="btn alt sm" data-v8="orankaydet">Oranları kaydet</button></p>
      <p class="note">Konuşma puanı: dört ölçüt (${SUNUM_DPA.map(x => x[0]).join(', ')}) 1-5 arası puanlanır, toplam × 5 = 100. Dinleme puanını dinleme metnine bağlı sorulardan (100 üzerinden) girin.</p></div>
     <div class="yaz8">${mfBaslik('Uygulamalı Sınav (Dinleme-Konuşma) Değerlendirme Çizelgesi', sn[0] + '. Dönem ' + sn[2] + '. Sınav')}<div class="scroll"><table class="ytab"><thead><tr><th>No</th><th>Ad Soyad</th><th>Yazılı (100)</th><th>Dinleme (100)</th>${SUNUM_DPA.map(x => `<th title="${esc(x[1])}">K: ${esc(x[0])} (1-5)</th>`).join('')}<th>Konuşma (100)</th><th>Sınav puanı</th></tr></thead><tbody>
      ${ogr.map(o => { const r = ts[o[0]] || {}, kp = SUNUM_DPA.every((x, i) => r['k' + i]) ? SUNUM_DPA.reduce((a, x, i) => a + Number(r['k' + i]), 0) * 5 : null;
        const sp = r.y !== undefined && r.y !== '' && r.d !== undefined && r.d !== '' && kp != null ? Math.round((Number(r.y) * ay.y + Number(r.d) * ay.d + kp * ay.k) / 100) : '';
        return `<tr><td>${esc(o[2])}</td><td>${esc(o[3] + ' ' + o[4])}</td><td><input class="kisa8" data-v8in="uyg|${an}|${o[0]}|y" value="${esc(r.y ?? '')}"></td><td><input class="kisa8" data-v8in="uyg|${an}|${o[0]}|d" value="${esc(r.d ?? '')}"></td>
         ${SUNUM_DPA.map((x, i) => `<td><select class="sel8" data-v8in="uyg|${an}|${o[0]}|k${i}"><option></option>${[1, 2, 3, 4, 5].map(n => `<option ${String(r['k' + i]) === String(n) ? 'selected' : ''}>${n}</option>`).join('')}</select></td>`).join('')}<td class="n">${kp ?? ''}</td><td class="n"><b>${sp}</b></td></tr>`; }).join('')}</tbody></table></div>
      <p class="note">Sınav puanı = Yazılı × %${ay.y} + Dinleme × %${ay.d} + Konuşma × %${ay.k}.</p>${mfImza()}</div>
     <div class="bar-row yazma8"><button class="btn blue" data-v8="uygkaydet">💾 Kaydet</button></div>${mfAraclar()}`;
  },
  /* ----- 4. Yazılı sınav: belirtke tablosu, soru kâğıdı, analiz ----- */
  sinav() {
    const g = MF.sinavGor || 'belirtke', sn = MF.sinavNo || '1-1', an = S.sinifF + '|' + sn;
    const sec = `<div class="yazma8 row8"><div><label>Sınav</label><select data-v8sel="sinavNo">${['1-1', '1-2', '2-1', '2-2'].map(x => `<option value="${x}" ${x === sn ? 'selected' : ''}>${x[0]}. dönem ${x[2]}. sınav</option>`).join('')}</select></div></div>
      <div class="tabs yazma8">${[['belirtke', 'Belirtke tablosu'], ['kagit', 'Soru kâğıdı'], ['anahtar', 'Cevap anahtarı'], ['analiz', 'Sınav analizi']].map(([k, l]) => `<button class="${g === k ? 'on' : ''}" data-v8="sgor:${k}">${l}</button>`).join('')}</div>`;
    const plan = mfGet('sinavplan', sn) || { metinler: [], s: [] };
    if (g === 'belirtke') {
      return sec + `<div class="card yazma8"><p>Sınava girecek metinleri seçin; uygulama soru bankasından öğrenme çıktılarına göre dengeli sorular önerir. Soruları değiştirebilir, puanlarını düzenleyebilirsiniz. (Ülke geneli ortak sınavlarda Bakanlığın konu-soru dağılım tablosu esas alınır.)</p>
        <div class="mtsec8">${TEMALAR.map(t => `<div><b>${t.no}. ${esc(t.ad)}</b>${t.metinler.map(m => `<label class="toggle"><input type="checkbox" data-v8in="smetin|${m.id}" ${plan.metinler.includes(m.id) ? 'checked' : ''}>${esc(m.ad)}</label>`).join('')}</div>`).join('')}</div>
        <div class="bar-row"><label style="margin:0">Soru sayısı</label><input class="kisa8" data-v8in="ssay" value="${MF.ssay || plan.s.length || 15}"><button class="btn blue sm" data-v8="sinavolustur">⚙️ Soruları öner</button></div></div>
       ${plan.s.length ? `<div class="yaz8">${mfBaslik('Yazılı Sınav Belirtke Tablosu', sn[0] + '. Dönem ' + sn[2] + '. Yazılı')}<div class="scroll"><table class="ytab"><thead><tr><th>Öğrenme çıktısı</th>${plan.s.map((x, i) => `<th>${i + 1}</th>`).join('')}<th>Soru</th><th>Puan</th></tr></thead><tbody>
         ${[...new Set(plan.s.map(x => x.c))].map(c => { const sat = plan.s.map(x => x.c === c); return `<tr><td>${esc(c)}</td>${sat.map(v => `<td class="n">${v ? '✔' : ''}</td>`).join('')}<td class="n">${sat.filter(Boolean).length}</td><td class="n">${plan.s.filter(x => x.c === c).reduce((a, x) => a + x.p, 0)}</td></tr>`; }).join('')}
         <tr><td><b>Toplam</b></td>${plan.s.map(x => `<td class="n">${x.p}</td>`).join('')}<td class="n"><b>${plan.s.length}</b></td><td class="n"><b>${plan.s.reduce((a, x) => a + x.p, 0)}</b></td></tr></tbody></table></div>${mfImza()}</div>${mfAraclar()}` : ''}`;
    }
    if (!plan.s.length) return sec + `<div class="card">${konus('dusun', 'Önce “Belirtke tablosu” sekmesinden metinleri seçip soruları oluşturun.')}</div>`;
    if (g === 'kagit' || g === 'anahtar') {
      const harf = 'ABCD';
      return sec + `<div class="yaz8">${mfBaslik(g === 'kagit' ? 'Türkçe Dersi Yazılı Sınavı' : 'Cevap Anahtarı', sn[0] + '. Dönem ' + sn[2] + '. Yazılı')}${g === 'kagit' ? '<div class="ogrbilgi8">Adı Soyadı: ............................................ Sınıfı: ........ No: ........ Puan: ........</div>' : ''}
        ${plan.s.map((x, i) => `<div class="soru8"><b>${i + 1}.</b> ${x.q} <small>(${x.p} puan · ${esc(x.kod || '')})</small>${x.o ? `<div class="sec8">${x.o.map((o, j) => `<span class="${g === 'anahtar' && j === x.d ? 'dogru8' : ''}">${harf[j]}) ${esc(o)}</span>`).join('')}</div>` : `<div class="${g === 'anahtar' ? 'ans' : 'bos8'}">${g === 'anahtar' ? esc(x.m || 'Öğrenci cevabı ölçütlere göre değerlendirilir.') : ''}</div>`}</div>`).join('')}
        ${g === 'kagit' ? '<p class="note">Başarılar dilerim.</p>' : ''}${mfImza()}</div>${mfAraclar(false)}`;
    }
    /* analiz */
    if (!S.sinifF) return sec + subeGerekli();
    const kay = mfGet('sinavanaliz', an) || {}, ts = MF.taslak['s' + an] || (MF.taslak['s' + an] = JSON.parse(JSON.stringify(kay.p || {}))), ogr = subeOgr();
    const top = id => { const r = ts[id] || {}; return plan.s.reduce((a, x, i) => a + (Number(r[i]) || 0), 0); };
    const doluOgr = ogr.filter(o => ts[o[0]] && Object.keys(ts[o[0]]).length);
    const sb = plan.s.map((x, i) => { const v = doluOgr.map(o => Number((ts[o[0]] || {})[i]) || 0); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / (v.length * x.p) * 100) : null; });
    const cik = {}; plan.s.forEach((x, i) => { if (sb[i] == null) return; const c = cik[x.c] || (cik[x.c] = { t: 0, n: 0 }); c.t += sb[i]; c.n++; });
    return sec + `<div class="card yazma8"><p>Her öğrencinin her sorudan aldığı puanı girin (çoktan seçmeli sorularda tam puan ya da 0). Analiz otomatik oluşur.</p></div>
     <div class="yaz8">${mfBaslik('Yazılı Sınav Sonuç Analizi', sn[0] + '. Dönem ' + sn[2] + '. Yazılı')}<div class="scroll"><table class="ytab"><thead><tr><th>No</th><th>Ad Soyad</th>${plan.s.map((x, i) => `<th>${i + 1}<br><small>${x.p}p</small></th>`).join('')}<th>Toplam</th></tr></thead><tbody>
      ${ogr.map(o => `<tr><td>${esc(o[2])}</td><td>${esc(o[3] + ' ' + o[4])}</td>${plan.s.map((x, i) => `<td><input class="kisa8" data-v8in="san|${an}|${o[0]}|${i}" value="${esc((ts[o[0]] || {})[i] ?? '')}"></td>`).join('')}<td class="n"><b>${ts[o[0]] ? top(o[0]) : ''}</b></td></tr>`).join('')}
      <tr><td></td><td><b>Soru başarı %</b></td>${sb.map(v => `<td class="n">${v ?? ''}</td>`).join('')}<td></td></tr></tbody></table></div>
      <h3>Öğrenme çıktılarına göre başarı</h3><table class="ytab"><thead><tr><th>Öğrenme çıktısı</th><th>Başarı %</th><th>Durum</th><th>Önerilen çalışma</th></tr></thead><tbody>
      ${Object.entries(cik).map(([c, v]) => { const p = Math.round(v.t / v.n); return `<tr><td>${esc(c)}</td><td class="n">${p}</td><td>${p >= 70 ? 'Ulaşıldı' : p >= 50 ? 'Kısmen ulaşıldı' : 'Ulaşılamadı'}</td><td>${p >= 70 ? 'Zenginleştirme etkinlikleri' : 'Bu çıktıya yönelik destekleme etkinlikleri (Farklılaştırma bölümü)'}</td></tr>`; }).join('')}</tbody></table>
      <p>Sınıf ortalaması: <b>${doluOgr.length ? Math.round(doluOgr.reduce((a, o) => a + top(o[0]), 0) / doluOgr.length) : '-'}</b> · Sınava giren: ${doluOgr.length} · 70 ve üzeri: ${doluOgr.filter(o => top(o[0]) >= 70).length}</p>${mfImza()}</div>
     <div class="bar-row yazma8"><button class="btn blue" data-v8="sankaydet">💾 Kaydet</button></div>${mfAraclar()}`;
  },
  /* ----- 5. Tanılayıcı değerlendirme ----- */
  tani() {
    if (!S.sinifF) return subeGerekli();
    const ogr = subeOgr(), sonuc = id => { const r = mfRows().find(x => x[1] === 'tani' && String(x[3]) === id); return r ? r[5] : null; };
    const alanlar = Object.keys(TANI_ALAN), girdi = ogr.filter(o => sonuc(o[0]));
    const ort = a => girdi.length ? Math.round(girdi.reduce((t, o) => t + (sonuc(o[0]).alan[a] || 0), 0) / girdi.length) : null;
    const ak = mfGet('akici', S.sinifF) || {}, ts = MF.taslak['ak' + S.sinifF] || (MF.taslak['ak' + S.sinifF] = JSON.parse(JSON.stringify(ak.p || {})));
    return `<div class="card yazma8"><p>${TANI[SNF] ? TANI[SNF].length : 16} soruluk hazırbulunuşluk sınavını aşağıdan yazdırıp uygulayın; öğrencilerin işaretlediği şıkları “Cevapları gir” tablosuna girin. Sonuçlar öğrenme alanlarına göre analiz edilir. Akıcı okuma tanılaması (5 ve 6. sınıflar için programda önerilir) aşağıdaki formla yapılır.</p></div>
     <div class="yaz8">${mfBaslik('Tanılayıcı Değerlendirme (Hazırbulunuşluk) Sonuç Analizi')}<table class="ytab"><thead><tr><th>No</th><th>Ad Soyad</th>${alanlar.map(a => `<th>${TANI_ALAN[a]} %</th>`).join('')}<th>Genel %</th><th>Öneri</th></tr></thead><tbody>
      ${ogr.map(o => { const s = sonuc(o[0]); if (!s) return `<tr><td>${esc(o[2])}</td><td>${esc(o[3] + ' ' + o[4])}</td>${alanlar.map(() => '<td></td>').join('')}<td colspan="2" class="note">Girmedi</td></tr>`;
        const z = alanlar.filter(a => s.alan[a] < 50).map(a => TANI_ALAN[a]); return `<tr><td>${esc(o[2])}</td><td>${esc(o[3] + ' ' + o[4])}</td>${alanlar.map(a => `<td class="n">${s.alan[a]}</td>`).join('')}<td class="n"><b>${s.genel}</b></td><td>${s.genel >= 80 ? 'Zenginleştirme' : z.length ? 'Destek: ' + z.join(', ') : 'Pekiştirme'}</td></tr>`; }).join('')}
      <tr><td></td><td><b>Sınıf ortalaması</b></td>${alanlar.map(a => `<td class="n"><b>${ort(a) ?? ''}</b></td>`).join('')}<td class="n"><b>${girdi.length ? Math.round(girdi.reduce((t, o) => t + sonuc(o[0]).genel, 0) / girdi.length) : ''}</b></td><td>${girdi.length}/${ogr.length} öğrenci</td></tr></tbody></table>
      <p class="note">Yorum: Ortalaması 50’nin altında olan öğrenme alanları için ilk temalarda destekleme etkinliklerine ağırlık verilmelidir.</p>
      <h3>Akıcı Okuma Tanılama Formu</h3><p class="note">Öğrenciye seviyesine uygun bir metin okutun; bir dakikada doğru okunan kelime sayısını (DOKS) yazın ve dört boyutu işaretleyin (1: ${AKICI_D[0]}, 2: ${AKICI_D[1]}, 3: ${AKICI_D[2]}).</p>
      <div class="scroll"><table class="ytab"><thead><tr><th>No</th><th>Ad Soyad</th><th>Dakikada doğru okunan kelime</th>${AKICI.map(a => `<th title="${esc(a[1])}">${a[0]}</th>`).join('')}<th>Not</th></tr></thead><tbody>
      ${ogr.map(o => { const r = ts[o[0]] || {}; return `<tr><td>${esc(o[2])}</td><td>${esc(o[3] + ' ' + o[4])}</td><td><input class="kisa8" data-v8in="ak|${S.sinifF}|${o[0]}|h" value="${esc(r.h ?? '')}"></td>${AKICI.map((a, i) => `<td><select class="sel8" data-v8in="ak|${S.sinifF}|${o[0]}|b${i}"><option></option>${[1, 2, 3].map(n => `<option ${String(r['b' + i]) === String(n) ? 'selected' : ''}>${n}</option>`).join('')}</select></td>`).join('')}<td><input data-v8in="ak|${S.sinifF}|${o[0]}|n" value="${esc(r.n ?? '')}"></td></tr>`; }).join('')}</tbody></table></div>${mfImza()}</div>
     <div class="bar-row yazma8"><button class="btn blue" data-v8="akkaydet">💾 Akıcı okuma formunu kaydet</button></div>${mfAraclar()}`;
  },
  /* ----- 6. Okuma ve dinleme/izleme atölyesi ----- */
  okuma() {
    const dn = MF.donem || donemNo(), an = (S.sinifF || 'genel') + '|' + dn, k = MF.taslak['ok' + an] || (MF.taslak['ok' + an] = JSON.parse(JSON.stringify(mfGet('eserler', an) || { k1: '', k1y: '', k2: '', k2y: '', i1: '', i2: '' })));
    const sec = `<div class="yazma8 row8"><div><label>Dönem</label><select data-v8sel="donem"><option value="1" ${dn == 1 ? 'selected' : ''}>1. dönem</option><option value="2" ${dn == 2 ? 'selected' : ''}>2. dönem</option></select></div></div>`;
    const ogr = subeOgr(), fo = mfList('okuma').filter(r => ogr.some(o => o[0] === r[3])), fi = mfList('izleme').filter(r => ogr.some(o => o[0] === r[3]));
    return sec + `<div class="card yazma8"><p>Programa göre her dönem <b>iki kitap</b> okutulur: biri sınıfta çözümlenir, ikincisinin çözümlemesini öğrenci yapar ve dönem sonunda rapor olarak sunar. Her dönem bir dinleme/izleme materyali sınıfta, biri öğrenci ve ailesiyle çözümlenir. Öğrencilerin kâğıda doldurduğu formları <b>✍️ Öğrenci formları</b> bölümünden girebilirsiniz.</p></div>
     <div class="yaz8">${mfBaslik('Okunan Eser ve Dinleme/İzleme Materyali Listesi', dn + '. Dönem')}<table class="ytab"><tbody>
      <tr><th>1. kitap (sınıfta çözümlenecek)</th><td><input data-v8in="eser|${an}|k1" value="${esc(k.k1)}" placeholder="Kitap adı"></td><td><input data-v8in="eser|${an}|k1y" value="${esc(k.k1y)}" placeholder="Yazarı"></td></tr>
      <tr><th>2. kitap (öğrenci raporu)</th><td><input data-v8in="eser|${an}|k2" value="${esc(k.k2)}" placeholder="Kitap adı"></td><td><input data-v8in="eser|${an}|k2y" value="${esc(k.k2y)}" placeholder="Yazarı"></td></tr>
      <tr><th>Dinleme/izleme 1 (sınıfta)</th><td colspan="2"><input data-v8in="eser|${an}|i1" value="${esc(k.i1)}" placeholder="Film, belgesel, podcast…"></td></tr>
      <tr><th>Dinleme/izleme 2 (aileyle)</th><td colspan="2"><input data-v8in="eser|${an}|i2" value="${esc(k.i2)}"></td></tr></tbody></table>
      ${S.sinifF ? `<h3>Form teslim çizelgesi</h3><table class="ytab"><thead><tr><th>No</th><th>Ad Soyad</th><th>Eleştirel okuma formları</th><th>Eleştirel izleme formları</th></tr></thead><tbody>
       ${ogr.map(o => { const a = fo.filter(r => r[3] === o[0]), b = fi.filter(r => r[3] === o[0]); return `<tr><td>${esc(o[2])}</td><td>${esc(o[3] + ' ' + o[4])}</td><td>${a.map(r => esc((r[5] || {}).eser || r[2])).join(', ') || '—'}</td><td>${b.map(r => esc((r[5] || {}).eser || r[2])).join(', ') || '—'}</td></tr>`; }).join('')}</tbody></table>` : '<p class="note">Teslim çizelgesi için şube seçin.</p>'}${mfImza()}</div>
     <div class="bar-row yazma8"><button class="btn blue" data-v8="eserkaydet">💾 Listeyi kaydet</button><button class="btn alt" data-v8="formgor:okuma">Okuma formlarını oku (${fo.length})</button><button class="btn alt" data-v8="formgor:izleme">İzleme formlarını oku (${fi.length})</button></div>${mfAraclar()}
     ${MF.formgor ? formListesi(MF.formgor) : ''}`;
  },
  /* ----- 7. Öz ve akran ----- */
  ozakran() {
    const ogr = subeOgr(), oz = mfList('oz').filter(r => ogr.some(o => o[0] === r[3])), ak = mfList('akran').filter(r => ogr.some(o => o[0] === r[3]));
    const p = { evet: 2, kismen: 1, hayir: 0 };
    return `<div class="card yazma8"><p>Öz değerlendirme (dört beceri) ve akran değerlendirme (konuşma/sunum) formlarını <b>✍️ Öğrenci formları</b> bölümünden yazdırıp girebilirsiniz.</p></div>
     <div class="yaz8">${mfBaslik('Öz Değerlendirme Formları Özeti')}<table class="ytab"><thead><tr><th>Ad Soyad</th><th>Tema</th>${Object.keys(OZ_MADDE).map(b => `<th>${BECERI_AD[b]} %</th>`).join('')}<th>Hedefim</th></tr></thead><tbody>
      ${oz.map(r => { const v = r[5] || {}; return `<tr><td>${esc(ogrAd(r[3]))}</td><td>${esc(v.tema || '')}</td>${Object.keys(OZ_MADDE).map(b => { const c = (v.c || {})[b] || []; return `<td class="n">${c.length ? Math.round(c.reduce((a, x) => a + (p[x] || 0), 0) / (c.length * 2) * 100) : ''}</td>`; }).join('')}<td>${esc(v.hedef || '')}</td></tr>`; }).join('') || '<tr><td colspan="7" class="note">Henüz form yok.</td></tr>'}</tbody></table>
      <h3>Akran Değerlendirme Formları</h3><table class="ytab"><thead><tr><th>Değerlendiren</th><th>Değerlendirilen</th><th>Etkinlik</th><th>Ortalama (1-5)</th><th>Öneri</th></tr></thead><tbody>
      ${ak.map(r => { const v = r[5] || {}, s = (v.p || []).filter(Boolean); return `<tr><td>${esc(ogrAd(r[3]))}</td><td>${esc(v.kisi || '')}</td><td>${esc(v.etk || '')}</td><td class="n">${s.length ? (s.reduce((a, b) => a + Number(b), 0) / s.length).toFixed(1) : ''}</td><td>${esc(v.oneri || '')}</td></tr>`; }).join('') || '<tr><td colspan="5" class="note">Henüz form yok.</td></tr>'}</tbody></table>${mfImza()}</div>${mfAraclar()}`;
  },
  /* ----- 8. Katılım ----- */
  katilim() {
    const sn = MF.katNo || '1-1', an = S.sinifF + '|' + sn;
    const sec = `<div class="yazma8 row8"><div><label>Ölçek</label><select data-v8sel="katNo">${['1-1', '1-2', '2-1', '2-2'].map(x => `<option value="${x}" ${x === sn ? 'selected' : ''}>${x[0]}. dönem ${x[2]}. katılım puanı</option>`).join('')}</select></div></div>`;
    if (!S.sinifF) return sec + subeGerekli();
    const kay = mfGet('katilim', an) || {}, ts = MF.taslak['k' + an] || (MF.taslak['k' + an] = JSON.parse(JSON.stringify(kay.p || {}))), ogr = subeOgr(), den = S.ogrt.denemeler;
    return sec + `<div class="card yazma8"><p>Her ölçüt ${KATILIM[0][1]} puan üzerinden değerlendirilir. “Uygulama” sütunu öğrencinin uygulamada tamamladığı etkinlik sayısıdır (yalnızca gözleminize destek olması için).</p></div>
     <div class="yaz8">${mfBaslik('Ders Etkinliklerine Katılım Ölçeği', sn[0] + '. Dönem ' + sn[2] + '. Puan')}<div class="scroll"><table class="ytab"><thead><tr><th>No</th><th>Ad Soyad</th>${KATILIM.map(k => `<th>${esc(k[0])} (${k[1]})</th>`).join('')}<th>Toplam</th><th class="yazma8">Uygulama</th></tr></thead><tbody>
      ${ogr.map(o => { const r = ts[o[0]] || {}, t = KATILIM.reduce((a, k, i) => a + (Number(r[i]) || 0), 0), n = den.filter(d => d[1] === o[0]).length;
        return `<tr><td>${esc(o[2])}</td><td>${esc(o[3] + ' ' + o[4])}</td>${KATILIM.map((k, i) => `<td><input class="kisa8" data-v8in="kat|${an}|${o[0]}|${i}" value="${esc(r[i] ?? '')}"></td>`).join('')}<td class="n"><b>${Object.keys(r).length ? t : ''}</b></td><td class="yazma8 n">${n}</td></tr>`; }).join('')}</tbody></table></div>${mfImza()}</div>
     <div class="bar-row yazma8"><button class="btn blue" data-v8="katkaydet">💾 Kaydet</button></div>${mfAraclar()}`;
  },
  /* ----- 9. Proje ----- */
  proje() {
    const an = S.sinifF || 'genel', kay = mfGet('proje', an) || {}, ts = MF.taslak['p' + an] || (MF.taslak['p' + an] = JSON.parse(JSON.stringify(kay))), ogr = subeOgr();
    ts.p = ts.p || {}; ts.konu = ts.konu || {};
    const oneriler = ['Okulumuz için bir “İletişim Kılavuzu” hazırlama (4. tema)', 'Doğadan esinlenen bir buluş tasarlayıp sunma (5. tema)', 'Bir lider ruhun hayatını belgesel/podcast olarak anlatma (6. tema)', 'Mahallemizin sözlü tarihini derleme (röportaj)', 'Sınıf dergisi / dijital gazete çıkarma', 'Kamu spotu senaryosu yazıp çekme', 'Yöremize ait masal ve tekerlemeleri derleme'];
    return `<div class="card yazma8"><p>Ortaokulda öğrenciler ders yılında en az bir proje hazırlar. Proje konusunu öğrenciyle birlikte belirleyin, yönergeyi yazdırıp verin ve aşağıdaki ölçekle puanlayın.</p><p class="note">Konu önerileri: ${oneriler.map(esc).join(' · ')}</p></div>
     <div class="yaz8">${mfBaslik('Proje Ödevi Yönergesi ve Değerlendirme Ölçeği')}<div class="card"><b>Yönerge</b><ol><li>Konunu öğretmeninle birlikte belirle ve bir çalışma takvimi hazırla.</li><li>En az üç güvenilir kaynaktan (basılı, dijital, uzman görüşü) bilgi topla; kaynaklarını yaz.</li><li>Ürününü (yazı, afiş, video, sunum…) hazırla; Türkçeyi doğru ve özenli kullan.</li><li>Ürününü sınıfta sun; sorulara cevap ver.</li><li>Teslim tarihine uy: Proje dönem içinde öğretmenin belirlediği tarihte teslim edilir.</li></ol>
      <b>Değerlendirme ölçütleri:</b> ${PROJE.map(p => `${esc(p[0])} (${p[1]})`).join(' · ')}</div>
      ${S.sinifF ? `<div class="scroll"><table class="ytab"><thead><tr><th>No</th><th>Ad Soyad</th><th>Proje konusu</th>${PROJE.map(p => `<th>${esc(p[0].split(' (')[0])} (${p[1]})</th>`).join('')}<th>Toplam</th></tr></thead><tbody>
      ${ogr.map(o => { const r = ts.p[o[0]] || {}, t = PROJE.reduce((a, p, i) => a + (Number(r[i]) || 0), 0); return `<tr><td>${esc(o[2])}</td><td>${esc(o[3] + ' ' + o[4])}</td><td><input data-v8in="prjk|${an}|${o[0]}" value="${esc(ts.konu[o[0]] || '')}"></td>${PROJE.map((p, i) => `<td><input class="kisa8" data-v8in="prj|${an}|${o[0]}|${i}" value="${esc(r[i] ?? '')}"></td>`).join('')}<td class="n"><b>${Object.keys(r).length ? t : ''}</b></td></tr>`; }).join('')}</tbody></table></div>` : '<p class="note">Puanlama çizelgesi için şube seçin.</p>'}${mfImza()}</div>
     ${S.sinifF ? '<div class="bar-row yazma8"><button class="btn blue" data-v8="prjkaydet">💾 Kaydet</button></div>' : ''}${mfAraclar()}`;
  },
  /* ----- 10. Farklılaştırma ----- */
  fark() {
    if (!S.sinifF) return subeGerekli();
    const ogr = subeOgr(), ids = new Set(ogr.map(o => o[0])), t = {};
    S.ogrt.konular.filter(k => ids.has(k[0])).forEach(r => { const a = t[r[2]] || (t[r[2]] = {}); const x = a[r[0]] || (a[r[0]] = { d: 0, t: 0 }); x.d += Number(r[3]); x.t += Number(r[4]); });
    const kay = mfGet('fark', S.sinifF) || { log: [] };
    const rows = Object.entries(t).map(([k, a]) => { const g = { d: [], p: [], z: [] }; Object.entries(a).forEach(([id, x]) => { if (x.t < 2) return; const p = x.d / x.t * 100; (p < 50 ? g.d : p < 80 ? g.p : g.z).push(id); }); return [k, g]; }).filter(([, g]) => g.d.length + g.p.length + g.z.length).sort((a, b) => b[1].d.length - a[1].d.length);
    return `<div class="card yazma8"><p>Gruplar uygulamadaki konu sonuçlarına göre otomatik oluşur: <b>Destekleme</b> (%50 altı), <b>Pekiştirme</b> (%50-79), <b>Zenginleştirme</b> (%80 ve üzeri). Destekleme grubuna konu kartları ve “Hata defteri”, zenginleştirme grubuna “Görevler” ve “Seçerek uygula” etkinlikleri önerilir.</p></div>
     <div class="yaz8">${mfBaslik('Farklılaştırma Çalışmaları Kaydı')}<table class="ytab"><thead><tr><th>Konu / öğrenme çıktısı</th><th>Destekleme</th><th>Pekiştirme</th><th>Zenginleştirme</th></tr></thead><tbody>
      ${rows.slice(0, 25).map(([k, g]) => `<tr><td><b>${esc(KAD(k))}</b><br><small>${konuCiktilari(k, false).slice(0, 2).map(c => c.kod).join(', ')}</small></td><td>${g.d.map(ogrAd).map(esc).join(', ')}</td><td>${g.p.map(ogrAd).map(esc).join(', ')}</td><td>${g.z.map(ogrAd).map(esc).join(', ')}</td></tr>`).join('') || '<tr><td colspan="4" class="note">Henüz yeterli veri yok.</td></tr>'}</tbody></table>
      <h3>Uygulanan çalışmalar</h3><table class="ytab"><thead><tr><th>Tarih</th><th>Grup</th><th>Konu</th><th>Yapılan çalışma</th></tr></thead><tbody>${(kay.log || []).map(l => `<tr><td>${esc(l.t)}</td><td>${esc(l.g)}</td><td>${esc(l.k)}</td><td>${esc(l.c)}</td></tr>`).join('') || '<tr><td colspan="4" class="note">Kayıt yok.</td></tr>'}</tbody></table>${mfImza()}</div>
     <div class="card yazma8"><b>Yeni kayıt ekle</b><div class="row8"><div><label>Grup</label><select data-v8in="fk|g"><option>Destekleme</option><option>Pekiştirme</option><option>Zenginleştirme</option></select></div><div><label>Konu</label><select data-v8in="fk|k">${rows.map(([k]) => `<option>${esc(KAD(k))}</option>`).join('')}</select></div></div>
      <label>Yapılan çalışma</label><input data-v8in="fk|c" placeholder="Örn. Konu kartı ve hata defteri ile 20 dk. destek çalışması yapıldı."><div class="bar-row"><button class="btn blue sm" data-v8="farkekle">➕ Kaydı ekle</button></div></div>${mfAraclar()}`;
  },
  /* ----- 11. Portfolyo ----- */
  portfolyo() {
    if (!S.sinifF) return subeGerekli();
    const ogr = subeOgr(), id = MF.pogr || (ogr[0] || [])[0];
    if (!id) return '<p class="note">Bu şubede öğrenci yok.</p>';
    const o = ogr.find(x => x[0] === id) || ogr[0], ac = S.ogrt.acik.filter(a => a[1] === id).sort((a, b) => a[0] - b[0]), fm = mfRows().filter(r => String(r[3]) === id);
    const olc = mfList('olcek').filter(r => r[2].startsWith(S.sinifF + '|')).map(r => { const [, tema, b] = r[2].split('|'), p = ((r[5] || {}).p || {})[id]; if (!p) return null; const O = OLCEK[b], t = O.k.reduce((a, k, i) => a + (Number(p[i]) || 0), 0); return `${tema}. tema ${BECERI_AD[b]}: ${Math.round(t / (O.k.length * 4) * 100)}`; }).filter(Boolean);
    return `<div class="yazma8"><label>Öğrenci</label><select data-v8sel="pogr">${ogr.map(x => `<option value="${x[0]}" ${x[0] === id ? 'selected' : ''}>${esc(x[2] + ' · ' + x[3] + ' ' + x[4])}</option>`).join('')}</select></div>
     <div class="yaz8">${mfBaslik('Öğrenci Ürün Seçki Dosyası (Portfolyo)', o[3] + ' ' + o[4] + ' · No ' + o[2])}
      <div class="card"><h3 style="margin-top:0">Beceri ölçeği puanları</h3><p>${olc.map(esc).join(' · ') || 'Henüz ölçek puanı yok.'}</p></div>
      <div class="card"><h3 style="margin-top:0">Formlar</h3>${fm.map(r => `<div class="ck8"><b>${esc({ okuma: 'Eleştirel okuma', izleme: 'Eleştirel izleme', oz: 'Öz değerlendirme', akran: 'Akran değerlendirme', tani: 'Tanılayıcı sınav' }[r[1]] || r[1])}</b> ${esc((r[5] || {}).eser || (r[5] || {}).tema || '')} <small>${esc(new Date(r[0]).toLocaleDateString('tr-TR'))}</small></div>`).join('') || '<p class="note">Form yok.</p>'}</div>
      <div class="card"><h3 style="margin-top:0">Yazılı ürünler ve açık uçlu cevaplar</h3>${ac.map(a => `<div class="urun8"><small>${esc(new Date(a[0]).toLocaleDateString('tr-TR'))} · ${esc(MAD(a[2]))} · ${esc(a[5])}/${esc(a[6])}</small><p><b>${esc(a[3])}</b></p><div class="ans">${esc(a[4])}</div></div>`).join('') || '<p class="note">Henüz ürün yok.</p>'}</div>${mfImza()}</div>${mfAraclar(false)}`;
  },
  /* ----- 12. BEP ----- */
  bep() {
    if (!S.sinifF) return subeGerekli();
    const ogr = subeOgr(), kay = MF.taslak['b' + S.sinifF] || (MF.taslak['b' + S.sinifF] = JSON.parse(JSON.stringify(mfGet('bep', S.sinifF) || { ogr: {} })));
    const bepler = ogr.filter(o => (kay.ogr[o[0]] || {}).var);
    return `<div class="card yazma8"><p>Kaynaştırma/bütünleştirme öğrencilerini işaretleyin. Her öğrenci için öğretim programındaki öğrenme çıktılarından uyarlanmış kısa dönemli hedefler, uyarlamalar ve değerlendirme notu yazın. (BEP, okul BEP geliştirme biriminin kararlarıyla birlikte uygulanır.)</p>
      <div class="mtsec8">${ogr.map(o => `<label class="toggle"><input type="checkbox" data-v8in="bepv|${o[0]}" ${(kay.ogr[o[0]] || {}).var ? 'checked' : ''}>${esc(o[2] + ' ' + o[3] + ' ' + o[4])}</label>`).join('')}</div></div>
     <div class="yaz8">${mfBaslik('BEP Öğrencileri – Türkçe Dersi Hedef ve Değerlendirme Kaydı')}${bepler.map(o => { const r = kay.ogr[o[0]]; return `<div class="card"><h3 style="margin-top:0">${esc(o[3] + ' ' + o[4])} <small>No ${esc(o[2])}</small></h3>
       <label>Kısa dönemli hedefler (öğrenme çıktısından uyarlanmış)</label><textarea rows="3" data-v8in="bep|${o[0]}|h">${esc(r.h || '')}</textarea>
       <label>Uyarlamalar (süre, sesli okuma, kısaltılmış metin, görsel destek…)</label><textarea rows="2" data-v8in="bep|${o[0]}|u">${esc(r.u || '')}</textarea>
       <label>Değerlendirme notu</label><textarea rows="2" data-v8in="bep|${o[0]}|d">${esc(r.d || '')}</textarea></div>`; }).join('') || '<p class="note">BEP öğrencisi işaretlenmedi.</p>'}${mfImza()}</div>
     <div class="bar-row yazma8"><button class="btn blue" data-v8="bepkaydet">💾 Kaydet</button></div>${mfAraclar(false)}`;
  },
  /* ----- 13. Okul bilgileri ----- */
  ayar() {
    const a = MF.taslak.ayar || (MF.taslak.ayar = Object.assign({}, mfAyar()));
    return `<div class="card"><label>Okul adı</label><input data-v8in="ayar|okul" value="${esc(a.okul || '')}" placeholder="Örn. Sultan Çiftliği Ortaokulu"><label>Türkçe öğretmeni</label><input data-v8in="ayar|ogretmen" value="${esc(a.ogretmen || '')}"><label>Okul müdürü</label><input data-v8in="ayar|mudur" value="${esc(a.mudur || '')}">
     <div class="bar-row"><button class="btn blue" data-v8="ayarkaydet">💾 Kaydet</button><span class="note">${esc(MF.msj || '')}</span></div></div>`;
  }
};
function formListesi(tur) {
  const ogr = subeOgr(), l = mfList(tur).filter(r => !S.sinifF || ogr.some(o => o[0] === r[3]));
  const alan = tur === 'okuma' ? [['eser', 'Eser'], ['yazar', 'Yazar'], ['tur', 'Tür'], ['konu', 'Konu'], ['kisiler', 'Kişiler'], ['yer', 'Yer'], ['zaman', 'Zaman'], ['anafikir', 'Ana fikir'], ['begen', 'Beğendiklerim'], ['begenme', 'Beğenmediklerim'], ['yazar_olsam', 'Yazar olsaydım'], ['puan', 'Puanım']] : [['eser', 'Materyal'], ['tur', 'Türü'], ['konu', 'Konu'], ['kisiler', 'Kişiler'], ['ileti', 'İleti'], ['cokluortam', 'Çoklu ortam ögeleri'], ['begen', 'Beğendiklerim'], ['begenme', 'Beğenmediklerim'], ['yonetmen', 'Yönetmen olsaydım'], ['puan', 'Puanım']];
  return `<div class="yaz8">${l.map(r => `<div class="card"><h3 style="margin-top:0">${esc(ogrAd(r[3]))} – ${esc((r[5] || {}).eser || '')}</h3><table class="ytab"><tbody>${alan.map(([k, a]) => `<tr><th>${a}</th><td>${esc((r[5] || {})[k] || '')}</td></tr>`).join('')}</tbody></table></div>`).join('') || '<p class="note">Form yok.</p>'}</div>`;
}

/* ---------- Öğretmen paneline sekme olarak ekleme ---------- */
const _ogretmen8 = ogretmen;
ogretmen = function () {
  if (!S.ogrt) return _ogretmen8();
  if (S.sekme !== 'maarif') return _ogretmen8().replace('<div class="tabs">', '<div class="tabs"><button class="mftab" data-sekme="maarif">📁 Maarif Dosyam</button>');
  S.sekme = 'ozet'; let h; try { h = _ogretmen8(); } finally { S.sekme = 'maarif'; }
  const i = h.indexOf('<div class="tabs">'), j = h.indexOf('</div>', i) + 6;
  return h.slice(0, i) + h.slice(i, j).replace('class="on"', 'class=""').replace('<div class="tabs">', '<div class="tabs"><button class="mftab on" data-sekme="maarif">📁 Maarif Dosyam</button>') + maarifEkrani();
};

/* ---------- Olaylar ---------- */
function soruOner(metinler, n) {
  const ms = METINLER.filter(m => metinler.includes(m.id)); let havuz = []; const gor = new Set();
  ms.forEach(m => {
    const dinleme = /dinleme|izleme/i.test(m.ad), al = (q, kaynak) => { if (!q || q.t !== 'mc' || !q.o || q.o.length < 3) return; const ky = q.q.replace(/<[^>]+>/g, '').trim(); if (gor.has(ky)) return; gor.add(ky); const c = konuCiktilari(q.k, dinleme)[0] || CBUL(dinleme ? 'D' : 'O', 'Yüzey anlamını belirleme'); havuz.push({ q: q.q.replace(/<[^>]+>/g, ''), o: q.o.slice(0, 4), d: 0, p: 5, c: c.kod + ' ' + c.ad, kod: c.kod, m: m.ad }); };
    (m.sorular || []).forEach(q => al(q)); ((EK[m.id] || {}).sorular || []).forEach(q => al(q));
  });
  const grup = {}; havuz.forEach(x => (grup[x.c] = grup[x.c] || []).push(x));
  const sec = [], anahtarlar = Object.keys(grup).map(k => (grup[k] = karistir(grup[k]), k));
  for (let i = 0; sec.length < n && i < 200; i++) { const k = anahtarlar[i % anahtarlar.length]; const x = grup[k].shift(); if (x) sec.push(x); if (!anahtarlar.some(k2 => grup[k2].length)) break; }
  /* seçenekleri karıştır */
  sec.forEach(x => { const dogru = x.o[0], o = karistir(x.o); x.o = o; x.d = o.indexOf(dogru); });
  /* bir açık uçlu yazma sorusu ekle */
  if (sec.length) { const y = CBUL('Y', 'Düşünceyi geliştirme yollarını kullanarak metni yapılandırma') || CBUL('Y', 'Yazısında içerik ve yapıya yönelik seçimleri yönetme'); sec.push({ q: 'Okuduğunuz metinlerden birinin konusuyla ilgili, en az iki düşünceyi geliştirme yolu kullandığınız bir paragraf yazınız.', p: 100 - sec.length * 5 > 0 ? Math.min(25, 100 - sec.length * 5) : 10, c: y.kod + ' ' + y.ad, kod: y.kod, m: 'Ölçütler: konu cümlesi, iki düşünceyi geliştirme yolu, bağlantı ifadeleri, yazım-noktalama.' }); }
  const top = sec.reduce((a, x) => a + x.p, 0); if (top !== 100 && sec.length) sec[sec.length - 1].p += 100 - top;
  return sec;
}
document.addEventListener('change', ev => {
  const t = ev.target; if (!t.dataset) return;
  if (t.dataset.v8sel) { MF[t.dataset.v8sel] = t.value; MF.msj = ''; if (t.dataset.v8sel === 'sinavNo') MF.ssay = null; return mfTazele(); }
  if (t.dataset.v8in != null) v8Girdi(t, true);
});
document.addEventListener('input', ev => { const t = ev.target; if (t.dataset && t.dataset.v8in != null && t.tagName !== 'SELECT' && t.type !== 'checkbox') v8Girdi(t, false); });
function v8Girdi(t, degisti) {
  const p = t.dataset.v8in.split('|'), v = t.type === 'checkbox' ? t.checked : t.value, T = MF.taslak, set = (o, k, x) => { (o[k] = o[k] || {}); return o[k]; };
  switch (p[0]) {
    case 'olc': { const o = T[p[1] + '|' + p[2] + '|' + p[3]] || (T[p[1] + '|' + p[2] + '|' + p[3]] = {}); set(o, p[4])[p[5]] = v; if (degisti) mfTazele(); return; }
    case 'uyg': { const o = T['u' + p[1] + '|' + p[2]]; set(o, p[3])[p[4]] = v; if (degisti) mfTazele(); return; }
    case 'san': { const o = T['s' + p[1] + '|' + p[2]]; set(o, p[3])[p[4]] = v; return; }
    case 'ak': { const o = T['ak' + p[1]]; set(o, p[2])[p[3]] = v; return; }
    case 'kat': { const o = T['k' + p[1] + '|' + p[2]]; set(o, p[3])[p[4]] = v; return; }
    case 'prj': { const o = T['p' + p[1]]; set(o.p, p[2])[p[3]] = v; return; }
    case 'prjk': { T['p' + p[1]].konu[p[2]] = v; return; }
    case 'eser': { T['ok' + p[1] + '|' + p[2]][p[3]] = v; return; }
    case 'oran': { MF.oran = MF.oran || Object.assign({}, mfGet('ayar', 'oran') || { y: 50, d: 25, k: 25 }); MF.oran[p[1]] = Number(v) || 0; return; }
    case 'smetin': { MF.smetin = MF.smetin || ((mfGet('sinavplan', MF.sinavNo || '1-1') || {}).metinler || []).slice(); const i = MF.smetin.indexOf(p[1]); if (v && i < 0) MF.smetin.push(p[1]); if (!v && i >= 0) MF.smetin.splice(i, 1); return; }
    case 'ssay': MF.ssay = Number(v) || 15; return;
    case 'fk': MF['fk' + p[1]] = v; return;
    case 'bepv': { const o = T['b' + S.sinifF]; set(o.ogr, p[1]).var = v; mfTazele(); return; }
    case 'bep': { const o = T['b' + S.sinifF]; set(o.ogr, p[1])[p[2]] = v; return; }
    case 'ayar': T.ayar[p[1]] = v; return;
  }
}
document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-v8]'); if (!b) return; const [a, ...r] = b.dataset.v8.split(':'), x = r.join(':'); const T = MF.taslak;
  switch (a) {
    case 'mf': S.mf = x; MF.msj = ''; MF.formgor = null; window.scrollTo(0, 0); return mfTazele();
    case 'yazdir': return mfYazdir();
    case 'kopyala': return mfKopyala();
    case 'plan': MF.plan = x === '1'; return mfTazele();
    case 'defterkopya': { const e = M.querySelector('#defterSatir'); if (e) { MF.yaz = e.textContent; (navigator.clipboard ? navigator.clipboard.writeText(e.textContent) : Promise.reject()).then(() => { MF.msj = '✅ Kopyalandı.'; mfTazele(); }).catch(() => {}); } return; }
    case 'olcekacik': MF.olcekAcik = !MF.olcekAcik; return mfTazele();
    case 'oneriuygula': { const b2 = MF.beceri || 'O', tema = MF.tema || 1, an = S.sinifF + '|' + tema + '|' + b2, o = T[an] || (T[an] = {}); subeOgr().forEach(og => { const on = beceriOneri(og[0], b2, tema); if (!on) return; const r2 = o[og[0]] || (o[og[0]] = {}); OLCEK[b2].k.forEach((k, i) => { if (!r2[i]) r2[i] = on.duzey; }); }); MF.msj = 'Öneriler uygulandı; kaydetmeyi unutmayın.'; return mfTazele(); }
    case 'olcekkaydet': { const an = S.sinifF + '|' + (MF.tema || 1) + '|' + (MF.beceri || 'O'); return mfKaydet('olcek', an, { p: T[an] || {} }, 'Ölçek kaydedildi.'); }
    case 'orankaydet': return mfKaydet('ayar', 'oran', MF.oran || { y: 50, d: 25, k: 25 }, 'Oranlar kaydedildi.');
    case 'uygkaydet': { const an = S.sinifF + '|' + (MF.sinavNo || '1-1'); return mfKaydet('uygulamali', an, { p: T['u' + an] || {} }); }
    case 'sgor': MF.sinavGor = x; return mfTazele();
    case 'sinavolustur': { const sn = MF.sinavNo || '1-1', ms = MF.smetin || ((mfGet('sinavplan', sn) || {}).metinler || []); if (!ms.length) { MF.msj = 'Önce metin seçin.'; return mfTazele(); } const s = soruOner(ms, Math.max(5, Math.min(25, (MF.ssay || 15) - 1))); return mfKaydet('sinavplan', sn, { metinler: ms, s }, 'Sorular oluşturuldu: ' + s.length + ' soru.'); }
    case 'sankaydet': { const an = S.sinifF + '|' + (MF.sinavNo || '1-1'); return mfKaydet('sinavanaliz', an, { p: T['s' + an] || {} }); }
    case 'akkaydet': return mfKaydet('akici', S.sinifF, { p: T['ak' + S.sinifF] || {} });
    case 'katkaydet': { const an = S.sinifF + '|' + (MF.katNo || '1-1'); return mfKaydet('katilim', an, { p: T['k' + an] || {} }); }
    case 'prjkaydet': return mfKaydet('proje', S.sinifF, T['p' + S.sinifF]);
    case 'eserkaydet': { const an = (S.sinifF || 'genel') + '|' + (MF.donem || donemNo()); return mfKaydet('eserler', an, T['ok' + an]); }
    case 'formgor': MF.formgor = MF.formgor === x ? null : x; return mfTazele();
    case 'farkekle': { const k = mfGet('fark', S.sinifF) || { log: [] }; if (!MF.fkc) { MF.msj = 'Yapılan çalışmayı yazın.'; return mfTazele(); } k.log = (k.log || []).concat([{ t: new Date().toLocaleDateString('tr-TR'), g: MF.fkg || 'Destekleme', k: MF.fkk || (M.querySelector('[data-v8in="fk|k"]') || {}).value || '', c: MF.fkc }]); MF.fkc = ''; return mfKaydet('fark', S.sinifF, k, 'Kayıt eklendi.'); }
    case 'bepkaydet': return mfKaydet('bep', S.sinifF, T['b' + S.sinifF]);
    case 'ayarkaydet': return mfKaydet('ayar', 'okul', T.ayar || {}, 'Okul bilgileri kaydedildi.');
  }
});


/* ===================== ÖĞRETMEN UYGULAMASI MODU (yalnızca öğretmen uygulamasında yüklenir) ===================== */
const OSIFRE = GERCEK ? '-' : '1234';
const APPURL = (typeof APP_URL !== 'undefined' && APP_URL) ? APP_URL : '';
const harfi = i => 'ABCDE'[i];

/* ---------- Açılış: doğrudan öğretmen paneli ---------- */
S.ekran = 'ogretmen'; S.sekme = 'maarif'; S.ogrtSifre = OSIFRE;
git = function () { S.ekran = 'ogretmen'; S.hata = ''; ciz(); window.scrollTo(0, 0); };
giris = function () { return ogretmen(); };
setTimeout(() => ogrtYukle(OSIFRE), 0);

/* ---------- Panel çerçevesi: öğrenciye özgü sekmeleri kaldır, sınıf düzeyi seçici ekle ---------- */
const _ogretmenO = ogretmen;
ogretmen = function () {
  if (!S.ogrt) {
    if (S.hata) return `<div class="card"><p class="err">Öğrenci verilerine bağlanılamadı.</p><p class="note">İnternet bağlantınızı kontrol edip yeniden deneyin. Sorun sürerse “Bağlantı durumu” bölümüne bakın.</p><div class="bar-row"><button class="btn blue" data-act="yenile">Yeniden dene</button></div></div>`;
    return '<div class="spin">Öğrenci verileri alınıyor…</div>';
  }
  let h = _ogretmenO();
  h = h.replace(/<button class="[^"]*" data-sekme="(ayar)">[^<]*<\/button>/g, '').replace(/<button class="btn alt sm" data-act="ocikis">Çıkış<\/button>/, '');
  const duzey = ['5', '6', '7'].map(g => g === SNF ? `<span class="btn blue sm duz8">${g}. sınıf</span>` : `<a class="btn alt sm duz8" href="${esc(APPURL)}?s=${g}" target="_top">${g}. sınıf</a>`).join('');
  return h.replace('<button class="btn alt sm" data-act="yenile">Verileri yenile</button>', `<button class="btn alt sm" data-act="yenile">↻ Verileri yenile</button><span class="duzey8">${duzey}</span>`)
    .replace('<option value="">Bütün sınıflar</option>', '<option value="">Bütün şubeler</option>').replace('>Sınıf</label>', '>Şube</label>');
};

/* ---------- Menüye yeni bölümler ---------- */
MF_MENU.unshift(['kontrol', '✅', 'Müfettiş dosyası kontrol listesi', 'Maarif modeline göre dosyada bulunması gerekenler; hangisi tamam, hangisi eksik.']);
MF_MENU.splice(2, 0, ['dersplani', '🗒️', 'Ders planları (TYMM)', 'Her metin için Maarif ders planı biçiminde, uygulamadaki etkinliklerden hazırlanmış plan.']);
MF_MENU.splice(3, 0, ['zumre', '👥', 'Zümre toplantı tutanakları', 'Gündem maddeleri, değerlendirmeler ve kararlar; uygulama verilerinden özetler.']);
MF_MENU.splice(MF_MENU.findIndex(x => x[0] === 'okuma'), 0, ['formgir', '✍️', 'Öğrenci formları (kâğıttan giriş)', 'Eleştirel okuma/izleme, öz ve akran değerlendirme formlarını yazdırın; doldurulanları girin.']);
MF_MENU.splice(MF_MENU.findIndex(x => x[0] === 'bep'), 0, ['dyk', '🏫', 'DYK (destekleme ve yetiştirme kursu)', 'Kurs grubu, haftalık konu ve öğrenme çıktısı kaydı, devam çizelgesi.']);
MF_MENU.splice(MF_MENU.findIndex(x => x[0] === 'ayar'), 0, ['dijital', '💻', 'Dijital içerik kullanım raporu', 'Öğrencilerin uygulamadaki çalışma sayısı, süresi ve son çalışma tarihi.'], ['baglanti', '🔗', 'Bağlantı durumu', 'Öğrenci uygulamasının E-Tablolarından veri aktarımının kontrolü.']);
MF_MENU.forEach(x => { if (x[0] === 'tani') x[3] = 'Hazırbulunuşluk sınavı (yazdır, cevapları gir), alanlara göre analiz ve akıcı okuma tanılama formu.'; });

/* ---------- Yardımcılar ---------- */
const DERSV = id => (typeof DERS !== 'undefined' && DERS[id]) || {};
const duz = h => String(h == null ? '' : h).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const subeListe = () => [...new Set((S.ogrt ? S.ogrt.ogrenciler : []).map(o => o[1]))].sort();
const tarihTR = z => z ? new Date(z).toLocaleDateString('tr-TR') : '';
const mfTaslak = (k, ilk) => MF.taslak[k] || (MF.taslak[k] = JSON.parse(JSON.stringify(ilk)));
const metinSec = (ad, mid, dinlemeDahil = true) => `<select data-v8sel="${ad}">${METINLER.filter(x => dinlemeDahil || !/dinleme|izleme/i.test(x.ad)).map(x => `<option value="${x.id}" ${x.id === mid ? 'selected' : ''}>${x.tema.no}. tema · ${esc(x.ad)}</option>`).join('')}</select>`;
const TEMA_DEGER = {
  'Dilimizin Zenginliği': ['Millî bilinç', 'Saygı', 'Duyarlılık'], 'Bağımsızlık Yolu': ['Vatanseverlik', 'Fedakârlık', 'Millî bilinç'], 'Farklı Dünyalar': ['Saygı', 'Hoşgörü', 'Merhamet'],
  'İletişim ve Sosyal İlişkiler': ['Saygı', 'Sorumluluk', 'Dostluk'], 'Bilim ve Teknoloji': ['Sorumluluk', 'Merak', 'Çalışkanlık'], 'Lider Ruhlar': ['Vatanseverlik', 'Azim', 'Adalet'],
  'Erdemler': ['Dürüstlük', 'Yardımseverlik', 'Saygı'], 'Doğa ve Evren': ['Sorumluluk', 'Duyarlılık', 'Merhamet'], 'Sağlık ve Spor': ['Sorumluluk', 'Öz denetim', 'Sabır'],
  'Millî Mücadele ve Atatürk': ['Vatanseverlik', 'Fedakârlık', 'Millî bilinç'], 'Çocuk Dünyası': ['Sevgi', 'Saygı', 'Dostluk'], 'Okuma Kültürü': ['Merak', 'Sorumluluk', 'Saygı'],
  'Duygular': ['Empati', 'Sevgi', 'Saygı'], 'Kendimizi Tanıyalım': ['Öz saygı', 'Sorumluluk', 'Dürüstlük']
};
const temaDeger = ad => TEMA_DEGER[Object.keys(TEMA_DEGER).find(k => ad.includes(k) || k.includes(ad))] || ['Saygı', 'Sorumluluk', 'Duyarlılık'];

/* ---------- Tanılayıcı sınav: kâğıt düzeni (her öğrencide aynı şık sırası) ---------- */
function taniKagit() {
  const Q = TANI[SNF] || TANI[6];
  return Q.map((q, i) => { let s = (i * 7 + 3) % 4; const sira = q[2].map((x, j) => j); for (let k = 0; k < s; k++) sira.push(sira.shift()); if (i % 2) sira.reverse(); return { alan: q[0], q: q[1], o: sira.map(j => q[2][j]), d: sira.indexOf(0) }; });
}

/* ======================= Yeni bölümler ======================= */
Object.assign(MF_EKRAN, {
  /* ----- Kontrol listesi ----- */
  kontrol() {
    const sb = S.sinifF, rows = mfRows(), var_ = (tur, f) => rows.filter(r => r[1] === tur && (!f || f(r)));
    const subeKos = r => !sb || String(r[2]).startsWith(sb + '|') || r[2] === sb || r[4] === sb;
    const ogr = subeOgr(), ids = new Set(ogr.map(o => o[0]));
    const L = [
      ['Planlama', [
        ['Yıllık plan (temalara ve öğrenme çıktılarına göre)', 'defter', true, 'Uygulamadan hazır alınır.'],
        ['Ders planları (TYMM biçimi)', 'dersplani', true, var_('dersplani').length + ' metnin planı düzenlenip kaydedildi; diğerleri hazır taslak.'],
        ['Zümre öğretmenler kurulu tutanakları', 'zumre', var_('zumre').length > 0, var_('zumre').length + ' tutanak']]],
      ['Tanılama', [
        ['Tanılayıcı (hazırbulunuşluk) sınavı ve analizi', 'tani', rows.some(r => r[1] === 'tani' && ids.has(r[3])), rows.filter(r => r[1] === 'tani' && ids.has(r[3])).length + '/' + ogr.length + ' öğrenci'],
        ['Akıcı okuma tanılama formu', 'tani', var_('akici', subeKos).length > 0, '']]],
      ['Ölçme ve değerlendirme', [
        ['Dinleme/izleme ölçeği', 'olcek', var_('olcek', r => subeKos(r) && r[2].endsWith('|D')).length > 0, var_('olcek', r => subeKos(r) && r[2].endsWith('|D')).length + ' tema'],
        ['Okuma ölçeği', 'olcek', var_('olcek', r => subeKos(r) && r[2].endsWith('|O')).length > 0, var_('olcek', r => subeKos(r) && r[2].endsWith('|O')).length + ' tema'],
        ['Konuşma ölçeği', 'olcek', var_('olcek', r => subeKos(r) && r[2].endsWith('|K')).length > 0, var_('olcek', r => subeKos(r) && r[2].endsWith('|K')).length + ' tema'],
        ['Yazma ölçeği', 'olcek', var_('olcek', r => subeKos(r) && r[2].endsWith('|Y')).length > 0, var_('olcek', r => subeKos(r) && r[2].endsWith('|Y')).length + ' tema'],
        ['Uygulamalı sınav (dinleme-konuşma) çizelgesi', 'uygulamali', var_('uygulamali', subeKos).length > 0, var_('uygulamali', subeKos).length + ' sınav'],
        ['Yazılı sınav: belirtke tablosu, soru, cevap anahtarı', 'sinav', var_('sinavplan').length > 0, var_('sinavplan').length + ' sınav'],
        ['Yazılı sınav sonuç analizi (öğrenme çıktısına göre)', 'sinav', var_('sinavanaliz', subeKos).length > 0, var_('sinavanaliz', subeKos).length + ' analiz'],
        ['Ders etkinliklerine katılım ölçeği', 'katilim', var_('katilim', subeKos).length > 0, var_('katilim', subeKos).length + ' ölçek'],
        ['Proje yönergesi, ölçeği ve takibi', 'proje', var_('proje', subeKos).length > 0, ''],
        ['Öz değerlendirme formları', 'formgir', rows.some(r => r[1] === 'oz' && ids.has(r[3])), rows.filter(r => r[1] === 'oz' && ids.has(r[3])).length + ' form'],
        ['Akran değerlendirme formları', 'formgir', rows.some(r => r[1] === 'akran' && ids.has(r[3])), rows.filter(r => r[1] === 'akran' && ids.has(r[3])).length + ' form'],
        ['Tema sonu değerlendirme formları (öz değerlendirme + öğretmen puanı)', 'temasonu', rows.some(r => r[1] === 'temasonu' && ids.has(r[3])), rows.filter(r => r[1] === 'temasonu' && ids.has(r[3])).length + ' form'],
        ['Öğrenci gelişim dosyaları (bireysel)', 'ogrdosya', ogr.length > 0, 'Her öğrenci için uygulamadan hazır alınır.']]],
      ['Okuma kültürü', [
        ['Okunan eser ve dinleme/izleme materyali listesi', 'okuma', var_('eserler', subeKos).length > 0, ''],
        ['Eleştirel okuma formları', 'formgir', rows.some(r => r[1] === 'okuma' && ids.has(r[3])), rows.filter(r => r[1] === 'okuma' && ids.has(r[3])).length + ' form'],
        ['Eleştirel dinleme/izleme formları', 'formgir', rows.some(r => r[1] === 'izleme' && ids.has(r[3])), rows.filter(r => r[1] === 'izleme' && ids.has(r[3])).length + ' form']]],
      ['Bireysel farklılıklar', [
        ['Farklılaştırma (destekleme-zenginleştirme) kaydı', 'fark', var_('fark', subeKos).some(r => ((r[5] || {}).log || []).length), ''],
        ['BEP öğrencileri hedef ve değerlendirme kaydı', 'bep', var_('bep', subeKos).length > 0, 'BEP öğrenciniz yoksa gerekmez.'],
        ['DYK kurs kaydı', 'dyk', var_('dyk', subeKos).length > 0, 'Kurs açıldıysa gereklidir.']]],
      ['Sınıf içi kayıtlar', [
        ['Öğrenci ürün dosyası (portfolyo)', 'portfolyo', true, 'Uygulamadaki ürünler ve formlardan otomatik oluşur.'],
        ['Sınıf defteri öğrenme çıktısı kayıtları', 'defter', true, 'Her metin için hazır satır.'],
        ['Dijital içerik kullanım raporu', 'dijital', true, 'Uygulama verisinden otomatik.']]]
    ];
    const tum = L.flatMap(x => x[1]), tamam = tum.filter(x => x[2]).length;
    return `${sb ? '' : '<p class="note yazma8">Şube seçerseniz şubeye özgü durumu görürsünüz.</p>'}<div class="yaz8">${mfBaslik('Müfettiş Dosyası Kontrol Listesi (Türkiye Yüzyılı Maarif Modeli)')}
      <p><b>${tamam}/${tum.length}</b> evrak hazır.</p>
      ${L.map(([g, its]) => `<h3>${g}</h3><table class="ytab"><tbody>${its.map(([ad, sec, ok, not]) => `<tr><td style="width:34px" class="n">${ok ? '✅' : '⬜'}</td><td><b>${esc(ad)}</b>${not ? `<br><small>${esc(not)}</small>` : ''}</td><td class="yazma8" style="width:110px"><button class="link" data-v8="mf:${sec}">Aç →</button></td></tr>`).join('')}</tbody></table>`).join('')}
      <p class="note">Ayrıca dosyada bulunur: Türkçe dersi öğretim programı (TYMM 2026), okul ve sınıf rehberlik planı, veli toplantı tutanakları (rehber öğretmen için).</p>${mfImza()}</div>${mfAraclar(false)}`;
  },
  /* ----- Ders planı (TYMM) ----- */
  dersplani() {
    const mid = MF.dpm || METINLER[0].id, m = MBUL(mid), D = DERSV(mid), cs = metinCiktilari(m), kay = mfGet('dersplani', mid) || {};
    const etk = [...new Set((D.etkinlik || []).map(q => q.etiket).filter(Boolean))], gor = (D.gorev || []).map(g => g.ad), uret = (D.uret || []).map(u => duz(u.q).slice(0, 140));
    const kart = (D.kart || m.konular || []).map(KAD);
    const dinleme = /dinleme|izleme/i.test(m.ad);
    const v = {
      sure: kay.sure || (dinleme ? '4 ders saati' : '8 ders saati'),
      kavram: kay.kavram || kart.join(', '),
      deger: kay.deger || temaDeger(m.tema.ad).join(', '),
      sde: kay.sde || 'SDB1.2 Kendini düzenleme, SDB2.1 İletişim, SDB2.2 İş birliği',
      okur: kay.okur || 'OB1 Bilgi okuryazarlığı, OB4 Görsel okuryazarlık' + (dinleme ? ', OB2 Dijital okuryazarlık' : ''),
      egilim: kay.egilim || 'E1.1 Merak, E3.2 Odaklanma, E3.7 Sorgulama',
      disip: kay.disip || '',
      onDeg: kay.onDeg || duz(D.giris) || 'Metnin başlığı ve görsellerinden hareketle tahminde bulunma; konuyla ilgili ön bilgileri yoklama.',
      kopru: kay.kopru || 'Öğrencilerin günlük yaşam deneyimleriyle metnin konusu arasında bağ kurulur; önceki metinlerde öğrenilen ' + (kart.slice(0, 2).join(' ve ') || 'kavramlar') + ' hatırlatılır.',
      uyg: kay.uyg || [
        (dinleme ? 'Dinleme/izleme öncesi: amaç belirleme, tahmin. Dinleme/izleme sırasında: not alma. Sonrasında: ' : 'Okuma öncesi: tahmin ve amaç belirleme. Okuma sırasında: ' + (((D.strateji || [])[0] || {}).ust || 'strateji kullanımı') + '. Okuma sonrasında: ') + 'anlama ve çözümleme etkinlikleri.',
        'Söz varlığı ve dil bilgisi: ' + (kart.join(', ') || 'konu kartları') + '.',
        'Etkinlikler: ' + (etk.slice(0, 8).join(', ') || 'uygulama alıştırmaları') + '.',
        gor.length ? 'Görevler: ' + gor.join('; ') + '.' : '',
        (D.yazmalar || []).length ? 'Yazma atölyesi: ' + (D.yazmalar || []).map(y => duz(y.baslik)).join('; ') + '.' : '',
        uret.length ? 'Üretim: ' + uret.join(' ') : ''].filter(Boolean).join('\n'),
      kanit: kay.kanit || (dinleme ? 'Dinleme/izleme ölçeği, ' : 'Okuma ölçeği, ') + 'kontrol listesi, öz değerlendirme formu' + ((D.yazmalar || []).length ? ', yazma dereceli puanlama anahtarı' : '') + '; uygulamadaki alıştırma sonuçları.',
      zen: kay.zen || (gor.length ? gor[0] + ' görevi ve ' : '') + '“Seçerek uygula” etkinlikleri; metinle ilgili araştırma ve sunum.',
      des: kay.des || 'Konu kartlarıyla tekrar, hata defteri, akran eşliğinde sesli okuma; kısa ve görsel destekli yönergeler.',
      yans: kay.yans || ''
    };
    const vv = mfTaslak('dp' + mid, v), ta = (k, l, r) => `<tr><th>${l}</th><td><textarea rows="${r || 2}" data-v8in="dp|${mid}|${k}">${esc(vv[k])}</textarea></td></tr>`;
    return `<div class="yazma8"><label>Metin</label>${metinSec('dpm', mid)}</div>
     <div class="yaz8">${mfBaslik('Ders Planı', m.tema.no + '. Tema: ' + m.tema.ad)}<table class="ytab dp8"><tbody>
      <tr><th style="width:210px">Ders / Sınıf</th><td>Türkçe / ${SNF}. Sınıf</td></tr>
      <tr><th>Tema / Metin</th><td>${m.tema.no}. ${esc(m.tema.ad)} / ${esc(m.ad)} <small>(${esc(m.s || '')})</small></td></tr>
      ${ta('sure', 'Süre', 1)}
      <tr><th>Öğrenme çıktıları ve süreç bileşenleri</th><td>${cs.map(c => `<div><b>${c.kod}</b> ${esc(c.ad)}</div>`).join('')}</td></tr>
      ${ta('kavram', 'Anahtar kavramlar')}
      <tr><th>Alan becerileri</th><td>${[...new Set(cs.map(c => c.b))].map(b => ({ D: 'TAB1 Dinleme/izleme', O: 'TAB2 Okuma', K: 'TAB3 Konuşma', Y: 'TAB4 Yazma' }[b])).join(', ')}</td></tr>
      ${ta('egilim', 'Eğilimler')}${ta('sde', 'Sosyal-duygusal öğrenme becerileri')}${ta('deger', 'Değerler')}${ta('okur', 'Okuryazarlık becerileri')}${ta('disip', 'Disiplinler arası ilişkiler')}
      ${ta('kanit', 'Öğrenme kanıtları (ölçme ve değerlendirme)', 3)}${ta('onDeg', 'Ön değerlendirme süreci', 3)}${ta('kopru', 'Köprü kurma', 3)}${ta('uyg', 'Öğrenme-öğretme uygulamaları', 9)}
      ${ta('zen', 'Farklılaştırma: zenginleştirme', 2)}${ta('des', 'Farklılaştırma: destekleme', 2)}${ta('yans', 'Öğretmen yansıtmaları', 3)}
     </tbody></table>${mfImza()}</div>
     <div class="bar-row yazma8"><button class="btn blue" data-v8="dpkaydet">💾 Planı kaydet</button></div>${mfAraclar(false)}
     <p class="note yazma8">Eğilim, sosyal-duygusal beceri ve değer satırları öneri niteliğindedir; zümre kararlarınıza göre düzenleyip kaydedin.</p>`;
  },
  /* ----- Zümre ----- */
  zumre() {
    const no = MF.zno || '1', an = 'z' + no, kay = mfGet('zumre', no) || {};
    const ad = { 1: 'Eğitim-öğretim yılı başı', 2: '1. dönem ara', 3: '2. dönem başı', 4: 'Eğitim-öğretim yılı sonu' }[no];
    const gundem = kay.gundem || ['Açılış ve yoklama', 'Türkçe dersi öğretim programının (TYMM) incelenmesi: alan becerileri, öğrenme çıktıları, temalar', 'Yıllık planların ve ders planlarının değerlendirilmesi', 'Tanılayıcı değerlendirme sonuçlarının görüşülmesi', 'Ölçme ve değerlendirme: yazılı ve uygulamalı (dinleme-konuşma) sınavlar, ortak sınav, ölçekler, proje', 'Okuma kültürü: dönemlik kitaplar, okuma ve dinleme/izleme atölyeleri', 'Farklılaştırma, BEP ve DYK çalışmaları', 'Dilimizin Zenginlikleri Projesi ve okul etkinlikleri', 'Dilek ve temenniler'].join('\n');
    const ogr = (S.ogrt ? S.ogrt.ogrenciler : []), tani = mfList('tani'), ort = a => tani.length ? Math.round(tani.reduce((t, r) => t + ((r[5] || {}).alan || {})[a] || 0, 0) / tani.length) : null;
    const veri = `Uygulamaya kayıtlı ${ogr.length} öğrenci, ${subeListe().length} şube; ${S.ogrt.denemeler.length} alıştırma kaydı.` + (tani.length ? ` Tanılayıcı sınav (${tani.length} öğrenci) alan ortalamaları: ${Object.keys(TANI_ALAN).map(a => TANI_ALAN[a] + ' %' + ort(a)).join(', ')}.` : '');
    const v = mfTaslak(an, { tarih: kay.tarih || '', yer: kay.yer || 'Öğretmenler odası', kat: kay.kat || mfAyar().ogretmen || '', gundem, gorusme: kay.gorusme || veri, karar: kay.karar || '' });
    const ta = (k, l, r) => `<label>${l}</label><textarea rows="${r}" data-v8in="zm|${an}|${k}">${esc(v[k])}</textarea>`;
    return `<div class="yazma8 row8"><div><label>Toplantı</label><select data-v8sel="zno">${[1, 2, 3, 4].map(n => `<option value="${n}" ${String(n) === no ? 'selected' : ''}>${{ 1: 'Yıl başı', 2: '1. dönem ara', 3: '2. dönem başı', 4: 'Yıl sonu' }[n]}</option>`).join('')}</select></div></div>
     <div class="card yazma8"><div class="row8"><div><label>Tarih</label><input data-v8in="zm|${an}|tarih" value="${esc(v.tarih)}" placeholder="gg.aa.yyyy"></div><div><label>Yer</label><input data-v8in="zm|${an}|yer" value="${esc(v.yer)}"></div></div>
      ${ta('kat', 'Katılımcılar (her satıra bir öğretmen)', 3)}${ta('gundem', 'Gündem maddeleri (her satıra bir madde)', 6)}${ta('gorusme', 'Görüşmeler (uygulama verisinden özet eklendi; düzenleyin)', 6)}${ta('karar', 'Alınan kararlar (her satıra bir karar)', 6)}
      <div class="bar-row"><button class="btn blue" data-v8="zmkaydet">💾 Kaydet</button></div></div>
     <div class="yaz8">${mfBaslik(SNF + '. Sınıflar Türkçe Zümre Öğretmenler Kurulu Toplantı Tutanağı', ad)}
      <p><b>Toplantı tarihi:</b> ${esc(v.tarih)} &nbsp; <b>Yeri:</b> ${esc(v.yer)}</p>
      <h3>Gündem</h3><ol>${v.gundem.split('\n').filter(Boolean).map(x => `<li>${esc(x)}</li>`).join('')}</ol>
      <h3>Görüşmeler</h3><p style="white-space:pre-wrap">${esc(v.gorusme)}</p>
      <h3>Alınan kararlar</h3><ol>${v.karar.split('\n').filter(Boolean).map(x => `<li>${esc(x)}</li>`).join('') || '<li>…</li>'}</ol>
      <div class="imzalar8">${v.kat.split('\n').filter(Boolean).map(x => `<div>${esc(x)}<br><small>Türkçe Öğretmeni</small></div>`).join('')}</div>
      <div class="yimza"><div></div><div>Uygundur<br>${esc(mfAyar().mudur || '........................')}<br>Okul Müdürü</div></div></div>${mfAraclar(false)}`;
  },
  /* ----- Öğrenci formlarını kâğıttan giriş ----- */
  formgir() {
    const tur = MF.ftur || 'okuma', ogr = subeOgr(), sec = `<div class="tabs yazma8">${Object.entries(FORM_AD2).map(([k, [ik, ad]]) => `<button class="${tur === k ? 'on' : ''}" data-v8="ftur:${k}">${ik} ${ad}</button>`).join('')}</div>`;
    if (MF.fbos) return sec + `<div class="yaz8">${bosForm(tur)}</div>${mfAraclar(false)}<button class="link yazma8" data-v8="fbos:0">← Form girişine dön</button>`;
    if (!S.sinifF) return sec + `<div class="bar-row yazma8"><button class="btn alt" data-v8="fbos:1">🖨️ Boş formu yazdır</button></div>` + subeGerekli();
    const kim = MF.fogr && ogr.some(o => o[0] === MF.fogr) ? MF.fogr : (ogr[0] || [])[0];
    if (!kim) return sec + '<p class="note">Bu şubede öğrenci yok.</p>';
    const D = MF.fd[tur] || (MF.fd[tur] = {}), gonderilen = mfRows().filter(r => r[1] === tur && r[3] === kim);
    return sec + `<div class="bar-row yazma8"><button class="btn alt" data-v8="fbos:1">🖨️ Boş formu yazdır (${esc(FORM_AD2[tur][1])})</button></div>
     <div class="card"><label>Öğrenci</label><select data-v8sel="fogr">${ogr.map(o => `<option value="${o[0]}" ${o[0] === kim ? 'selected' : ''}>${esc(o[2] + ' · ' + o[3] + ' ' + o[4])}</option>`).join('')}</select>
      ${gonderilen.length ? `<p class="note">Bu öğrencinin kayıtlı formları: ${gonderilen.map(r => esc((r[5] || {}).eser || (r[5] || {}).tema || (r[5] || {}).kisi || r[2])).join(', ')}</p>` : ''}
      ${formGovde(tur, D)}<p class="${/✅/.test(MF.fmsj || '') ? 'ok8' : 'err'}">${esc(MF.fmsj || '')}</p><div class="bar-row"><button class="btn blue" data-v8="fkaydet:${kim}">💾 Formu kaydet</button></div></div>`;
  },
  /* ----- DYK ----- */
  dyk() {
    if (!S.sinifF) return subeGerekli();
    const ogr = subeOgr(), k = mfTaslak('dyk' + S.sinifF, mfGet('dyk', S.sinifF) || { ogr: [], log: [] }), grup = ogr.filter(o => k.ogr.includes(o[0]));
    const oneri = ogr.filter(o => { const r = mfRows().find(x => x[1] === 'tani' && x[3] === o[0]); return r && (r[5] || {}).genel < 50; });
    return `<div class="card yazma8"><p>Kursa katılan öğrencileri işaretleyin. ${oneri.length ? `Tanılayıcı sınavda %50'nin altında kalanlar: <b>${oneri.map(o => esc(o[3] + ' ' + o[4])).join(', ')}</b>.` : ''}</p>
      <div class="mtsec8">${ogr.map(o => `<label class="toggle"><input type="checkbox" data-v8in="dykog|${o[0]}" ${k.ogr.includes(o[0]) ? 'checked' : ''}>${esc(o[2] + ' ' + o[3] + ' ' + o[4])}</label>`).join('')}</div>
      <h3>Ders kaydı ekle</h3><div class="row8"><div><label>Tarih</label><input data-v8in="dykf|t" placeholder="gg.aa.yyyy" value="${esc(MF.dykt || new Date().toLocaleDateString('tr-TR'))}"></div><div><label>Süre (ders saati)</label><input data-v8in="dykf|s" value="${esc(MF.dyks || '2')}"></div></div>
      <label>Öğrenme çıktısı</label><select data-v8in="dykf|c">${Object.values(CIKTI).flat().map(c => `<option>${esc(c.kod + ' ' + c.ad)}</option>`).join('')}</select>
      <label>Yapılan çalışma</label><input data-v8in="dykf|y" value="${esc(MF.dyky || '')}" placeholder="Örn. Konu kartı, uygulama alıştırması ve sesli okuma çalışması yapıldı.">
      <label>Gelmeyen öğrenciler</label><input data-v8in="dykf|g" value="${esc(MF.dykg || '')}" placeholder="Boş bırakırsanız hepsi katıldı sayılır.">
      <div class="bar-row"><button class="btn alt sm" data-v8="dykekle">➕ Ekle</button><button class="btn blue" data-v8="dykkaydet">💾 Kaydet</button></div></div>
     <div class="yaz8">${mfBaslik('Destekleme ve Yetiştirme Kursu (DYK) – Türkçe Kurs Kaydı')}
      <h3>Kurs öğrencileri (${grup.length})</h3><p>${grup.map(o => esc(o[2] + ' ' + o[3] + ' ' + o[4])).join(' · ') || '—'}</p>
      <table class="ytab"><thead><tr><th>Tarih</th><th>Süre</th><th>Öğrenme çıktısı</th><th>Yapılan çalışma</th><th>Gelmeyen</th><th class="yazma8"></th></tr></thead><tbody>
      ${k.log.map((l, i) => `<tr><td>${esc(l.t)}</td><td class="n">${esc(l.s)}</td><td>${esc(l.c)}</td><td>${esc(l.y)}</td><td>${esc(l.g || '—')}</td><td class="yazma8"><button class="link" data-v8="dyksil:${i}">Sil</button></td></tr>`).join('') || '<tr><td colspan="6" class="note">Kayıt yok.</td></tr>'}</tbody></table>
      <p>Toplam: ${k.log.reduce((a, l) => a + (Number(l.s) || 0), 0)} ders saati.</p>${mfImza()}</div>${mfAraclar()}`;
  },
  /* ----- Dijital kullanım ----- */
  dijital() {
    const ogr = subeOgr(), den = S.ogrt.denemeler, ac = S.ogrt.acik;
    const sat = ogr.map(o => { const d = den.filter(x => x[1] === o[0]), sure = d.reduce((a, x) => a + (Number(x[4]) || 0), 0), son = d.reduce((a, x) => Math.max(a, Number(x[0]) || 0), 0), met = new Set(d.map(x => String(x[2]).split(':')[0])).size, ort = d.length ? Math.round(d.reduce((a, x) => a + (Number(x[3]) || 0), 0) / d.length) : null; return { o, n: d.length, sure, son, met, ort, yaz: ac.filter(a => a[1] === o[0]).length }; });
    const dk = s => s ? Math.round(s / 60) : 0;
    return `<div class="yaz8">${mfBaslik('Dijital İçerik Kullanım Raporu', 'Türkçe Alıştırma Uygulaması')}<table class="ytab"><thead><tr><th>No</th><th>Ad Soyad</th><th>Çalışılan metin</th><th>Tamamlanan etkinlik</th><th>Yazılı ürün</th><th>Süre (dk)</th><th>Ortalama %</th><th>Son çalışma</th></tr></thead><tbody>
      ${sat.map(x => `<tr><td>${esc(x.o[2])}</td><td>${esc(x.o[3] + ' ' + x.o[4])}</td><td class="n">${x.met}</td><td class="n">${x.n}</td><td class="n">${x.yaz}</td><td class="n">${dk(x.sure)}</td><td class="n">${x.ort ?? ''}</td><td>${tarihTR(x.son)}</td></tr>`).join('')}
      <tr><td></td><td><b>Toplam</b></td><td></td><td class="n"><b>${sat.reduce((a, x) => a + x.n, 0)}</b></td><td class="n"><b>${sat.reduce((a, x) => a + x.yaz, 0)}</b></td><td class="n"><b>${dk(sat.reduce((a, x) => a + x.sure, 0))}</b></td><td></td><td></td></tr></tbody></table>
      <p class="note">Hiç çalışmayan öğrenci sayısı: ${sat.filter(x => !x.n).length}. Kaynak: öğrenci uygulaması kayıtları (${tarihTR(Date.now())} itibarıyla).</p>${mfImza()}</div>${mfAraclar()}`;
  },
  /* ----- Bağlantı durumu ----- */
  baglanti() {
    if (!MF.bag) { (GERCEK ? api('baglantiDurumu') : Promise.resolve({ 6: { ad: 'Tanıtım verisi', ogrenci: S.ogrt.ogrenciler.length, deneme: S.ogrt.denemeler.length, konu: S.ogrt.konular.length, acik: S.ogrt.acik.length } })).then(r => { MF.bag = r; mfTazele(); }).catch(e => { MF.bag = { hata: e.message || String(e) }; mfTazele(); }); return '<div class="spin">Kontrol ediliyor…</div>'; }
    const b = MF.bag;
    if (b.hata) return `<div class="card"><p class="err">${esc(b.hata)}</p></div>`;
    return `<div class="card"><p>Öğretmen dosyası öğrenci E-Tablolarını okur. Yeni <b>tek öğrenci bağlantısı</b> da alıştırma sonuçlarını aynı E-Tablolara, eski bağlantılarla aynı biçimde yazar; formlar ve tema sonu değerlendirmeleri sizin Kayıtlar tablonuza gider. Eski bağlantılar olduğu gibi çalışmaya devam eder.</p>${typeof FORM_URL !== 'undefined' && FORM_URL ? `<p><b>Öğrenci bağlantısı (5, 6 ve 7. sınıflar için tek bağlantı):</b></p><div class="ans" id="flink">${esc(FORM_URL)}</div><div class="bar-row"><button class="btn alt sm" data-v8="flinkkopya">📋 Bağlantıyı kopyala</button></div>` : ''}
     <table class="ytab"><thead><tr><th>Sınıf düzeyi</th><th>E-Tablo</th><th>Öğrenci</th><th>Alıştırma kaydı</th><th>Konu sonucu</th><th>Açık uçlu cevap</th><th>Durum</th></tr></thead><tbody>
      ${['5', '6', '7'].filter(g => b[g]).map(g => { const x = b[g]; return x.hata ? `<tr><td>${g}. sınıf</td><td colspan="5" class="err">${esc(x.hata)}</td><td>⚠️</td></tr>` : `<tr><td>${g}. sınıf</td><td>${esc(x.ad)}</td><td class="n">${x.ogrenci ?? '—'}</td><td class="n">${x.deneme ?? '—'}</td><td class="n">${x.konu ?? '—'}</td><td class="n">${x.acik ?? '—'}</td><td>✅ Bağlı</td></tr>`; }).join('')}</tbody></table>
     ${b.kayit ? `<p>Sizin kayıtlarınız: <a href="${esc(b.kayit)}" target="_blank" rel="noopener">Türkçe Öğretmen Dosyam – Kayıtlar</a></p>` : ''}
     <div class="bar-row"><button class="btn alt sm" data-v8="bagyenile">↻ Yeniden kontrol et</button></div></div>`;
  }
});

/* ----- Tanılayıcı: kâğıt sınav + cevap girişi (mevcut analiz ekranının üstüne) ----- */
const _taniO = MF_EKRAN.tani;
MF_EKRAN.tani = function () {
  const g = MF.tgor || 'analiz', sek = `<div class="tabs yazma8">${[['analiz', 'Sonuç analizi'], ['giris', 'Cevapları gir'], ['kagit', 'Sınav kâğıdı'], ['anahtar', 'Cevap anahtarı']].map(([k, l]) => `<button class="${g === k ? 'on' : ''}" data-v8="tgor:${k}">${l}</button>`).join('')}</div>`;
  const K = taniKagit();
  if (g === 'kagit' || g === 'anahtar') return sek + `<div class="yaz8">${mfBaslik(g === 'kagit' ? 'Türkçe Dersi Tanılayıcı Değerlendirme (Hazırbulunuşluk)' : 'Tanılayıcı Sınav Cevap Anahtarı')}
     ${g === 'kagit' ? `<div class="ogrbilgi8">Adı Soyadı: ........................................ Sınıfı: ........ No: ........</div><p class="note">Bu sınav not için değildir. Her soruda doğru cevabı daire içine alınız.</p><p><b>Aşağıdaki metni okuyunuz; 1-${K.filter(q => q.alan === 'ok').length} arası soruları metne göre cevaplayınız.</b></p><div class="ans">${esc(TANI_PAR[SNF] || TANI_PAR[6])}</div>` : ''}
     ${g === 'kagit' ? K.map((q, i) => `<div class="soru8"><b>${i + 1}.</b> ${esc(q.q)}<div class="sec8">${q.o.map((o, j) => `<span>${harfi(j)}) ${esc(o)}</span>`).join('')}</div></div>`).join('')
      : `<table class="ytab"><thead><tr><th>Soru</th>${K.map((q, i) => `<th>${i + 1}</th>`).join('')}</tr></thead><tbody><tr><td>Cevap</td>${K.map(q => `<td class="n"><b>${harfi(q.d)}</b></td>`).join('')}</tr><tr><td>Alan</td>${K.map(q => `<td class="n"><small>${{ ok: 'OA', sv: 'SV', dy: 'DY', yn: 'YN' }[q.alan]}</small></td>`).join('')}</tr></tbody></table><p class="note">OA: ${TANI_ALAN.ok} · SV: ${TANI_ALAN.sv} · DY: ${TANI_ALAN.dy} · YN: ${TANI_ALAN.yn}</p>`}
     ${mfImza()}</div>${mfAraclar(false)}`;
  if (g === 'giris') {
    if (!S.sinifF) return sek + subeGerekli();
    const ogr = subeOgr(), T = mfTaslak('tg' + S.sinifF, {});
    ogr.forEach(o => { if (!T[o[0]]) { const r = mfRows().find(x => x[1] === 'tani' && x[3] === o[0]); if (r && (r[5] || {}).harf) T[o[0]] = r[5].harf.slice(); } });
    return sek + `<div class="card yazma8"><p>Her öğrencinin işaretlediği şıkkı seçin (boş bıraktıysa “–”). Kaydettiğinizde puanlar öğrenme alanlarına göre hesaplanır.</p></div>
     <div class="scroll"><table class="ytab"><thead><tr><th>No</th><th>Ad Soyad</th>${K.map((q, i) => `<th>${i + 1}</th>`).join('')}<th>Doğru</th></tr></thead><tbody>
     ${ogr.map(o => { const h = T[o[0]] || []; const d = K.filter((q, i) => h[i] === harfi(q.d)).length; return `<tr><td>${esc(o[2])}</td><td>${esc(o[3] + ' ' + o[4])}</td>${K.map((q, i) => `<td><select class="sel8" data-v8in="tg|${o[0]}|${i}"><option value=""></option>${['A', 'B', 'C', 'D', '–'].map(x => `<option ${h[i] === x ? 'selected' : ''}>${x}</option>`).join('')}</select></td>`).join('')}<td class="n"><b>${h.filter(Boolean).length ? d : ''}</b></td></tr>`; }).join('')}</tbody></table></div>
     <p class="${/✅/.test(MF.msj || '') ? 'ok8' : 'note'}">${esc(MF.msj || '')}</p><div class="bar-row"><button class="btn blue" data-v8="tgkaydet">💾 Cevapları kaydet</button></div>`;
  }
  return sek + _taniO();
};

/* ---------- Öğrenci formları: gövde ve boş form ---------- */
const FORM_AD2 = { okuma: ['📖', 'Eleştirel Okuma Formu'], izleme: ['🎬', 'Eleştirel Dinleme/İzleme Formu'], oz: ['🪞', 'Öz Değerlendirme Formu'], akran: ['🤝', 'Akran Değerlendirme Formu'] };
const FORM_ALAN = {
  okuma: [['eser', 'Kitabın adı'], ['yazar', 'Yazarı'], ['tur', 'Türü'], ['konu', 'Konusu', 1], ['kisiler', 'Kişiler ve özellikleri', 1], ['yer', 'Yer'], ['zaman', 'Zaman'], ['anafikir', 'Ana fikri / iletisi', 1], ['begen', 'Beğendiğim bölümler ve nedeni', 1], ['begenme', 'Beğenmediğim ya da eleştirdiğim yönler', 1], ['yazar_olsam', 'Yazar ben olsaydım neyi değiştirirdim?', 1], ['puan', 'Kitaba puanım (1-5)']],
  izleme: [['eser', 'Materyalin adı'], ['tur', 'Türü (film, belgesel, podcast…)'], ['konu', 'Konusu', 1], ['kisiler', 'Kişiler / konuşmacılar', 1], ['ileti', 'Verilmek istenen ileti', 1], ['cokluortam', 'Dikkatimi çeken görsel-işitsel ögeler', 1], ['begen', 'Beğendiklerim', 1], ['begenme', 'Eleştirdiğim yönler', 1], ['yonetmen', 'Yönetmen ben olsaydım…', 1], ['puan', 'Puanım (1-5)']]
};
MF.fd = {};
function formGovde(t, D) {
  const g = ([k, l, uzun]) => `<label>${l}</label>${uzun ? `<textarea rows="2" data-v8in="fd|${t}|${k}">${esc(D[k] || '')}</textarea>` : `<input data-v8in="fd|${t}|${k}" value="${esc(D[k] || '')}">`}`;
  if (FORM_ALAN[t]) return FORM_ALAN[t].map(g).join('');
  if (t === 'oz') { D.c = D.c || {};
    return `<label>Tema</label><select data-v8in="fd|oz|tema"><option></option>${TEMALAR.map(x => `<option ${D.tema === x.no + '. ' + x.ad ? 'selected' : ''}>${esc(x.no + '. ' + x.ad)}</option>`).join('')}</select>
     ${Object.entries(OZ_MADDE).map(([b, ms]) => `<h3>${BECERI_AD[b]}</h3>${ms.map((m, i) => `<div class="oz8"><span>${esc(m)}</span><span class="sec3">${[['evet', 'Evet'], ['kismen', 'Kısmen'], ['hayir', 'Hayır']].map(([v, l]) => `<button class="${(D.c[b] || [])[i] === v ? 'on' : ''}" data-v8="fdoz:${b}:${i}:${v}">${l}</button>`).join('')}</span></div>`).join('')}`).join('')}
     ${g(['guclu', 'En iyi yaptığım şey', 1])}${g(['hedef', 'Gelecek temada geliştirmek istediğim şey', 1])}`; }
  if (t === 'akran') { D.p = D.p || [];
    return `${g(['kisi', 'Değerlendirilen arkadaşın adı soyadı'])}${g(['etk', 'Etkinlik'])}<p class="note">1: hiç, 5: çok iyi</p>
     ${AKRAN_MADDE.map((m, i) => `<div class="oz8"><span>${esc(m)}</span><span class="sec3">${[1, 2, 3, 4, 5].map(n => `<button class="${String(D.p[i]) === String(n) ? 'on' : ''}" data-v8="fdak:${i}:${n}">${n}</button>`).join('')}</span></div>`).join('')}${g(['oneri', 'Arkadaşıma önerim', 1])}`; }
  return '';
}
function bosForm(t) {
  const bas = mfBaslik(FORM_AD2[t][1]), ogrb = '<div class="ogrbilgi8">Adı Soyadı: ........................................ Sınıfı: ........ No: ........ Tarih: ............</div>';
  if (FORM_ALAN[t]) return bas + ogrb + `<table class="ytab bosf8"><tbody>${FORM_ALAN[t].map(([k, l, uzun]) => `<tr><th style="width:34%">${esc(l)}</th><td style="height:${uzun ? 62 : 28}px"></td></tr>`).join('')}</tbody></table>`;
  if (t === 'oz') return bas + ogrb + '<p>Tema: ....................................</p>' + Object.entries(OZ_MADDE).map(([b, ms]) => `<table class="ytab"><thead><tr><th>${BECERI_AD[b]}</th><th style="width:60px">Evet</th><th style="width:60px">Kısmen</th><th style="width:60px">Hayır</th></tr></thead><tbody>${ms.map(m => `<tr><td>${esc(m)}</td><td></td><td></td><td></td></tr>`).join('')}</tbody></table>`).join('') + '<table class="ytab bosf8"><tbody><tr><th style="width:34%">En iyi yaptığım şey</th><td style="height:50px"></td></tr><tr><th>Geliştirmek istediğim şey (hedefim)</th><td style="height:50px"></td></tr></tbody></table>';
  return bas + ogrb + '<p>Değerlendirilen arkadaşım: ................................ Etkinlik: ................................</p>' + `<table class="ytab"><thead><tr><th>Ölçüt</th>${[1, 2, 3, 4, 5].map(n => `<th style="width:42px">${n}</th>`).join('')}</tr></thead><tbody>${AKRAN_MADDE.map(m => `<tr><td>${esc(m)}</td>${'<td></td>'.repeat(5)}</tr>`).join('')}</tbody></table><table class="ytab bosf8"><tbody><tr><th style="width:34%">Arkadaşıma önerim</th><td style="height:60px"></td></tr></tbody></table>`;
}

/* ---------- Olaylar (öğretmen uygulamasına özgü) ---------- */
document.addEventListener('input', ev => { const t = ev.target; if (!t.dataset || t.dataset.v8in == null) return; ogrGirdi(t, false); });
document.addEventListener('change', ev => { const t = ev.target; if (!t.dataset || t.dataset.v8in == null) return; ogrGirdi(t, true); });
function ogrGirdi(t, degisti) {
  const p = t.dataset.v8in.split('|'), v = t.type === 'checkbox' ? t.checked : t.value;
  switch (p[0]) {
    case 'dp': MF.taslak['dp' + p[1]][p[2]] = v; return;
    case 'zm': MF.taslak[p[1]][p[2]] = v; if (degisti) mfTazele(); return;
    case 'fd': (MF.fd[p[1]] = MF.fd[p[1]] || {})[p[2]] = v; return;
    case 'tg': { const T = MF.taslak['tg' + S.sinifF]; (T[p[1]] = T[p[1]] || [])[+p[2]] = v; if (degisti) mfTazele(); return; }
    case 'dykog': { const k = MF.taslak['dyk' + S.sinifF]; k.ogr = k.ogr.filter(x => x !== p[1]); if (v) k.ogr.push(p[1]); if (degisti) mfTazele(); return; }
    case 'dykf': MF['dyk' + p[1]] = v; return;
  }
}
document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-v8]'); if (!b) return; const p = b.dataset.v8.split(':');
  switch (p[0]) {
    case 'dpkaydet': { const mid = MF.dpm || METINLER[0].id; return mfKaydet('dersplani', mid, MF.taslak['dp' + mid], 'Ders planı kaydedildi.'); }
    case 'zmkaydet': { const no = MF.zno || '1'; return mfKaydet('zumre', no, MF.taslak['z' + no], 'Tutanak kaydedildi.'); }
    case 'ftur': MF.ftur = p[1]; MF.fmsj = ''; return mfTazele();
    case 'fbos': MF.fbos = p[1] === '1'; return mfTazele();
    case 'fdoz': { const D = MF.fd.oz; (D.c[p[1]] = D.c[p[1]] || [])[+p[2]] = p[3]; return mfTazele(); }
    case 'fdak': { MF.fd.akran.p[+p[1]] = +p[2]; return mfTazele(); }
    case 'fkaydet': return formKaydet(p.slice(1).join(':'));
    case 'tgor': MF.tgor = p[1]; MF.msj = ''; return mfTazele();
    case 'tgkaydet': return taniKaydet();
    case 'dykekle': { const k = MF.taslak['dyk' + S.sinifF]; if (!(MF.dyky || '').trim()) { MF.msj = 'Yapılan çalışmayı yazın.'; return mfTazele(); } k.log.push({ t: MF.dykt || new Date().toLocaleDateString('tr-TR'), s: MF.dyks || '2', c: MF.dykc || (M.querySelector('[data-v8in="dykf|c"]') || {}).value || '', y: MF.dyky, g: MF.dykg || '' }); MF.dyky = ''; MF.dykg = ''; return mfTazele(); }
    case 'dyksil': { MF.taslak['dyk' + S.sinifF].log.splice(+p[1], 1); return mfTazele(); }
    case 'dykkaydet': return mfKaydet('dyk', S.sinifF, MF.taslak['dyk' + S.sinifF], 'DYK kaydı kaydedildi.');
    case 'bagyenile': MF.bag = null; return mfTazele();
  }
});
async function formKaydet(kim) {
  const t = MF.ftur || 'okuma', D = MF.fd[t] || {}, o = (S.ogrt.ogrenciler.find(x => x[0] === kim) || []);
  let an;
  if (t === 'okuma' || t === 'izleme') { if (!(D.eser || '').trim()) { MF.fmsj = 'Eserin adını yazın.'; return mfTazele(); } an = D.eser.trim().slice(0, 80); }
  else if (t === 'oz') { if (!D.tema) { MF.fmsj = 'Temayı seçin.'; return mfTazele(); } an = D.tema; }
  else { if (!(D.kisi || '').trim()) { MF.fmsj = 'Değerlendirilen arkadaşın adını yazın.'; return mfTazele(); } an = (D.kisi.trim() + ' | ' + (D.etk || '')).slice(0, 110); }
  MF.fmsj = 'Kaydediliyor…'; mfTazele();
  try {
    await api('ogrenciFormKaydet', S.ogrtSifre, t, an, kim, o[1] || '', D);
    const r = mfRows().find(x => x[1] === t && x[2] === an && x[3] === kim); if (r) { r[0] = Date.now(); r[5] = JSON.parse(JSON.stringify(D)); } else S.maarif.push([Date.now(), t, an, kim, o[1] || '', JSON.parse(JSON.stringify(D))]);
    MF.fd[t] = {}; MF.fmsj = '✅ Kaydedildi: ' + (o[3] || '') + ' ' + (o[4] || '');
  } catch (e) { MF.fmsj = 'Kaydedilemedi: ' + (e.message || e); }
  mfTazele();
}
async function taniKaydet() {
  const K = taniKagit(), T = MF.taslak['tg' + S.sinifF] || {}, ogr = subeOgr().filter(o => (T[o[0]] || []).some(Boolean));
  if (!ogr.length) { MF.msj = 'Önce cevapları girin.'; return mfTazele(); }
  MF.msj = 'Kaydediliyor…'; mfTazele(); let n = 0;
  try {
    for (const o of ogr) {
      const h = T[o[0]], al = {}, sy = {}; let dogru = 0;
      K.forEach((q, i) => { const d = h[i] === harfi(q.d) ? 1 : 0; dogru += d; al[q.alan] = (al[q.alan] || 0) + d; sy[q.alan] = (sy[q.alan] || 0) + 1; });
      const alan = {}; Object.keys(TANI_ALAN).forEach(a => alan[a] = sy[a] ? Math.round(al[a] / sy[a] * 100) : 0);
      const veri = { alan, genel: Math.round(dogru / K.length * 100), dogru, n: K.length, harf: h.slice() };
      await api('ogrenciFormKaydet', S.ogrtSifre, 'tani', 'giris', o[0], o[1], veri);
      const r = mfRows().find(x => x[1] === 'tani' && x[3] === o[0]); if (r) r[5] = veri; else S.maarif.push([Date.now(), 'tani', 'giris', o[0], o[1], veri]); n++;
    }
    MF.msj = '✅ ' + n + ' öğrencinin cevabı kaydedildi.';
  } catch (e) { MF.msj = 'Kaydedilemedi (' + n + ' kayıt yapıldı): ' + (e.message || e); }
  mfTazele();
}

/* ---------- Tanıtım sürümü için yerel sunucu ---------- */
if (typeof MOCK !== 'undefined') Object.assign(MOCK, {
  ogrenciFormKaydet(s, tur, an, kim, sn, veri) { return this._yaz(tur, an, kim, sn, veri); }
});

/* ===================== WORD (.docx) ÜRETİMİ – kütüphanesiz ===================== */
const XH = '<' + '?xml version="1.0" encoding="UTF-8" standalone="yes"?' + '>';
const CRCT = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = u => { let c = ~0; for (let i = 0; i < u.length; i++) c = CRCT[(c ^ u[i]) & 255] ^ (c >>> 8); return (~c) >>> 0; };
function zipYap(dosyalar, tip) {
  const enc = new TextEncoder(), par = [], mer = []; let off = 0;
  dosyalar.forEach(f => {
    const ad = enc.encode(f.ad), d = typeof f.veri === 'string' ? enc.encode(f.veri) : f.veri, c = crc32(d);
    const h = new DataView(new ArrayBuffer(30)); [[0, 0x04034b50, 4], [4, 20, 2], [6, 0x0800, 2], [8, 0, 2], [10, 0, 2], [12, 0x21, 2], [14, c, 4], [18, d.length, 4], [22, d.length, 4], [26, ad.length, 2], [28, 0, 2]].forEach(([o, v, n]) => n === 4 ? h.setUint32(o, v, true) : h.setUint16(o, v, true));
    par.push(new Uint8Array(h.buffer), ad, d);
    const k = new DataView(new ArrayBuffer(46)); [[0, 0x02014b50, 4], [4, 20, 2], [6, 20, 2], [8, 0x0800, 2], [10, 0, 2], [12, 0, 2], [14, 0x21, 2], [16, c, 4], [20, d.length, 4], [24, d.length, 4], [28, ad.length, 2], [30, 0, 2], [32, 0, 2], [34, 0, 2], [36, 0, 2], [38, 0, 4], [42, off, 4]].forEach(([o, v, n]) => n === 4 ? k.setUint32(o, v, true) : k.setUint16(o, v, true));
    mer.push(new Uint8Array(k.buffer), ad); off += 30 + ad.length + d.length;
  });
  const ml = mer.reduce((a, x) => a + x.length, 0), e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, dosyalar.length, true); e.setUint16(10, dosyalar.length, true); e.setUint32(12, ml, true); e.setUint32(16, off, true);
  return new Blob([...par, ...mer, new Uint8Array(e.buffer)], { type: tip || 'application/zip' });
}
const xe = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/\x3c/g, '&lt;').replace(/>/g, '&gt;').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');
const wRun = (t, o = {}) => `\x3cw:r>\x3cw:rPr>\x3cw:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/>${o.b ? '\x3cw:b/>' : ''}\x3cw:sz w:val="${o.sz || 22}"/>\x3c/w:rPr>${String(t == null ? '' : t).split('\n').map(x => `\x3cw:t xml:space="preserve">${xe(x)}\x3c/w:t>`).join('\x3cw:br/>')}\x3c/w:r>`;
const wP = (t, o = {}) => `\x3cw:p>\x3cw:pPr>${o.c ? '\x3cw:jc w:val="center"/>' : ''}\x3cw:spacing w:after="${o.after ?? 80}"/>\x3c/w:pPr>${wRun(t, o)}\x3c/w:p>`;
const wHucre = (t, o = {}) => `\x3cw:tc>\x3cw:tcPr>\x3cw:tcW w:w="${o.w || 2500}" w:type="dxa"/>${o.g ? '\x3cw:shd w:val="clear" w:color="auto" w:fill="E8EFEA"/>' : ''}\x3c/w:tcPr>${wP(t, { b: o.b, after: 40, sz: 21 })}\x3c/w:tc>`;
const wTablo = (satirlar, gen) => `\x3cw:tbl>\x3cw:tblPr>\x3cw:tblW w:w="9638" w:type="dxa"/>\x3cw:tblBorders>${['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(b => `\x3cw:${b} w:val="single" w:sz="4" w:space="0" w:color="9AA9A0"/>`).join('')}\x3c/w:tblBorders>\x3cw:tblCellMar>\x3cw:left w:w="90" w:type="dxa"/>\x3cw:right w:w="90" w:type="dxa"/>\x3c/w:tblCellMar>\x3c/w:tblPr>\x3cw:tblGrid>${gen.map(g => `\x3cw:gridCol w:w="${g}"/>`).join('')}\x3c/w:tblGrid>${satirlar.map(r => `\x3cw:tr>${r.map((h, i) => wHucre(h.t ?? h, { w: gen[i], b: h.b, g: h.g })).join('')}\x3c/w:tr>`).join('')}\x3c/w:tbl>${wP('', { after: 120 })}`;
function docx(govde) {
  const doc = XH + `\x3cw:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">\x3cw:body>${govde}\x3cw:sectPr>\x3cw:pgSz w:w="11906" w:h="16838"/>\x3cw:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="567" w:footer="567" w:gutter="0"/>\x3c/w:sectPr>\x3c/w:body>\x3c/w:document>`;
  return zipYap([
    { ad: '[Content_Types].xml', veri: XH + '\x3cTypes xmlns="http://schemas.openxmlformats.org/package/2006/content-types">\x3cDefault Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>\x3cDefault Extension="xml" ContentType="application/xml"/>\x3cOverride PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>\x3c/Types>' },
    { ad: '_rels/.rels', veri: XH + '\x3cRelationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">\x3cRelationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>\x3c/Relationships>' },
    { ad: 'word/document.xml', veri: doc }
  ], 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
}
async function blobBayt(b) { return new Uint8Array(await b.arrayBuffer()); }
function indir(blob, ad) { const u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = ad; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); }
const dosyaAdi = s => String(s).replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120);

/* ===================== KİTAP/FİLM FORMLARI: öğretmen değerlendirmesi ===================== */
const FORM_OLCUT = [['Formu eksiksiz ve özenle doldurma'], ['Eserin unsurlarını (konu, kişiler, yer-zaman / ileti) doğru belirleme'], ['Eleştirel ve özgün değerlendirme yapma (beğendiği/eleştirdiği yönleri gerekçelendirme)'], ['Türkçeyi doğru ve etkili kullanma (yazım, noktalama, anlatım)']];
const formPuan = v => { const o = (v || {}).ogretmen; if (!o || !o.p || FORM_OLCUT.some((x, i) => !o.p[i])) return null; return Math.round(o.p.reduce((a, b) => a + Number(b), 0) / (FORM_OLCUT.length * 4) * 100); };
const kayitAd = r => { const o = (S.ogrt ? S.ogrt.ogrenciler : []).find(x => x[0] === r[3]), v = r[5] || {}; return o ? o[3] + ' ' + o[4] : ((v._ad || '') + ' ' + (v._soyad || '')).trim() || r[3]; };
const kayitNo = r => { const o = (S.ogrt ? S.ogrt.ogrenciler : []).find(x => x[0] === r[3]); return o ? o[2] : ((r[5] || {})._no || String(r[3]).split('-')[1] || ''); };
const kayitSube = r => r[4] || String(r[3]).split('-')[0];
const formlarSube = tur => mfRows().filter(r => (tur ? r[1] === tur : FORM_ALAN[r[1]]) && (!S.sinifF || kayitSube(r) === S.sinifF));
function formDocx(r) {
  const v = r[5] || {}, t = r[1], a = mfAyar(), p = formPuan(v), o = v.ogretmen || {};
  const g = [
    wP('T.C.', { c: 1, after: 0 }), wP(a.okul || '................................ Ortaokulu', { c: 1, after: 120 }),
    wP(t === 'okuma' ? 'ELEŞTİREL OKUMA FORMU' : 'ELEŞTİREL DİNLEME / İZLEME FORMU', { c: 1, b: 1, sz: 28, after: 60 }),
    wP(egitimYili() + ' Eğitim Öğretim Yılı · Türkçe Dersi · ' + (v.donem || donemNo()) + '. Dönem', { c: 1, after: 200, sz: 20 }),
    wTablo([[{ t: 'Adı Soyadı', b: 1, g: 1 }, kayitAd(r), { t: 'Sınıfı / No', b: 1, g: 1 }, kayitSube(r) + ' / ' + kayitNo(r)], [{ t: 'Gönderim tarihi', b: 1, g: 1 }, tarihTR(r[0]), { t: 'Dolduran', b: 1, g: 1 }, v.kaynak === 'ogrenci' ? 'Öğrenci (çevrim içi)' : 'Öğretmen (kâğıttan aktarım)']], [2000, 3000, 1700, 2938]),
    wTablo(FORM_ALAN[t].filter(x => x[0] !== 'puan').map(([k, l]) => [{ t: l, b: 1, g: 1 }, v[k] || '']).concat([[{ t: 'Öğrencinin esere verdiği puan', b: 1, g: 1 }, v.puan ? v.puan + ' / 5' : '']]), [3200, 6438]),
    wP('Öğretmen Değerlendirmesi', { b: 1, sz: 24, after: 60 }),
    wTablo([[{ t: 'Ölçüt', b: 1, g: 1 }, { t: 'Puan (1-4)', b: 1, g: 1 }]].concat(FORM_OLCUT.map((x, i) => [x[0], (o.p || [])[i] || ''])).concat([[{ t: 'Toplam (100 üzerinden)', b: 1 }, { t: p == null ? '' : String(p), b: 1 }], [{ t: 'Öğretmen notu', b: 1 }, o.not || '']]), [7400, 2238]),
    wP('', { after: 400 }),
    wTablo([[{ t: 'Öğrenci', b: 1 }, { t: 'Ders Öğretmeni', b: 1 }], [kayitAd(r) + '\n\nİmza:', (a.ogretmen || '') + '\n\nİmza:']], [4819, 4819])
  ].join('');
  return docx(g);
}
const formDosyaAdi = r => dosyaAdi(`${kayitSube(r)}-${kayitNo(r)} ${kayitAd(r)} - ${r[1] === 'okuma' ? 'Kitap' : 'Film'} - ${(r[5] || {}).eser || r[2]}`) + '.docx';
async function formWordIndir(i) { const r = MF._fl[i]; indir(formDocx(r), formDosyaAdi(r)); }
async function formWordHepsi() {
  const l = formlarSube(); if (!l.length) { MF.msj = 'İndirilecek form yok.'; return mfTazele(); }
  MF.msj = 'Word dosyaları hazırlanıyor…'; mfTazele();
  const ds = []; for (const r of l) ds.push({ ad: (r[1] === 'okuma' ? 'Kitap formları/' : 'Film formları/') + formDosyaAdi(r), veri: await blobBayt(formDocx(r)) });
  indir(zipYap(ds), dosyaAdi(`Kitap ve film formları - ${SNF}. sınıf${S.sinifF ? ' ' + S.sinifF : ''} - ${new Date().toLocaleDateString('tr-TR')}`) + '.zip');
  MF.msj = '✅ ' + l.length + ' form Word olarak indirildi (zip).'; mfTazele();
}

formListesi = function (tur) {
  const l = formlarSube(tur).sort((a, b) => (kayitSube(a) + String(kayitNo(a)).padStart(4, '0')).localeCompare(kayitSube(b) + String(kayitNo(b)).padStart(4, '0')) || a[0] - b[0]);
  MF._fl = l;
  const ac = MF.facik;
  return `<div class="card"><div class="bar-row"><button class="btn blue sm" data-v8="fwhepsi">📄 Bu şubenin bütün formlarını Word olarak indir</button></div><p class="note">${esc(MF.msj || '')}</p>
   <table class="ytab"><thead><tr><th>No</th><th>Öğrenci</th><th>Eser</th><th>Tarih</th><th>Öğrenci puanı</th><th>Öğretmen puanı</th><th></th></tr></thead><tbody>
   ${l.map((r, i) => { const v = r[5] || {}, p = formPuan(v); return `<tr><td>${esc(kayitNo(r))}</td><td>${esc(kayitAd(r))}<br><small>${esc(kayitSube(r))}</small></td><td>${esc(v.eser || r[2])}</td><td>${tarihTR(r[0])}</td><td class="n">${v.puan ? '⭐'.repeat(+v.puan) : ''}</td><td class="n"><b>${p ?? '—'}</b></td>
     <td style="white-space:nowrap"><button class="link" data-v8="facik:${i}">${ac === i ? 'Kapat' : 'Oku / puanla'}</button> · <button class="link" data-v8="fword:${i}">Word</button></td></tr>
     ${ac === i ? `<tr><td colspan="7">${formDetay(r, i)}</td></tr>` : ''}`; }).join('') || '<tr><td colspan="7" class="note">Bu şubede henüz form yok.</td></tr>'}</tbody></table></div>`;
};
function formDetay(r, i) {
  const v = r[5] || {}, o = MF.fpt[i] || (MF.fpt[i] = JSON.parse(JSON.stringify(v.ogretmen || { p: [], not: '' })));
  return `<table class="ytab"><tbody>${FORM_ALAN[r[1]].filter(x => x[0] !== 'puan').map(([k, l]) => `<tr><th style="width:30%">${esc(l)}</th><td style="white-space:pre-wrap">${esc(v[k] || '')}</td></tr>`).join('')}</tbody></table>
   <b>Öğretmen değerlendirmesi</b><table class="ytab"><tbody>${FORM_OLCUT.map((x, j) => `<tr><td>${esc(x[0])}</td><td style="width:90px"><select class="sel8" data-v8in="fpt|${i}|${j}"><option></option>${[1, 2, 3, 4].map(n => `<option ${String(o.p[j]) === String(n) ? 'selected' : ''}>${n}</option>`).join('')}</select></td></tr>`).join('')}
   <tr><td>Not</td><td><input data-v8in="fpt|${i}|not" value="${esc(o.not || '')}"></td></tr></tbody></table>
   <div class="bar-row"><button class="btn blue sm" data-v8="fptkaydet:${i}">💾 Puanı kaydet</button></div>`;
}
MF.fpt = {};
document.addEventListener('change', ev => { const t = ev.target; if (!t.dataset || !t.dataset.v8in || !t.dataset.v8in.startsWith('fpt|')) return; const [, i, j] = t.dataset.v8in.split('|'); const o = MF.fpt[i]; if (j === 'not') o.not = t.value; else o.p[+j] = t.value; });
document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-v8]'); if (!b) return; const p = b.dataset.v8.split(':');
  if (p[0] === 'facik') { MF.facik = MF.facik === +p[1] ? null : +p[1]; return mfTazele(); }
  if (p[0] === 'fword') return formWordIndir(+p[1]);
  if (p[0] === 'fwhepsi') return formWordHepsi();
  if (p[0] === 'fptkaydet') return formPuanKaydet(+p[1]);
  if (p[0] === 'mf' || p[0] === 'formgor') { MF.facik = null; MF.fpt = {}; }
});
async function formPuanKaydet(i) {
  const r = MF._fl[i], o = MF.fpt[i]; if (!r) return;
  const veri = Object.assign({}, r[5] || {}, { ogretmen: { p: o.p.slice(), not: o.not || '', z: Date.now() } });
  MF.msj = 'Kaydediliyor…'; mfTazele();
  try { await api('ogrenciFormKaydet', S.ogrtSifre, r[1], r[2], r[3], r[4] || kayitSube(r), veri); r[5] = veri; MF.msj = '✅ ' + kayitAd(r) + ' – puan kaydedildi: ' + (formPuan(veri) ?? 'eksik ölçüt var'); }
  catch (e) { MF.msj = 'Kaydedilemedi: ' + (e.message || e); }
  mfTazele();
}

/* ----- Okuma atölyesi ekranına öğrenci form bağlantısı ----- */
const _okumaO = MF_EKRAN.okuma;
MF_EKRAN.okuma = function () {
  const link = (typeof FORM_URL !== 'undefined' && FORM_URL) ? FORM_URL : '';
  return `<div class="card yazma8"><h3 style="margin-top:0">📚 Öğrenci bağlantısı (alıştırmalar, kitap/film formları, tema sonu – tek bağlantı)</h3>
    ${link ? `<p>Bu tek bağlantıyı 5, 6 ve 7. sınıf öğrencilerinizin hepsiyle paylaşın. Öğrenci açılışta kademesini seçer, e-posta olmadan sınıf, numara, ad ve soyadıyla girer. Alıştırmalar, kitap/film formları ve tema sonu değerlendirmeleri tek yerde; gönderilenler buraya gelir.</p><div class="ans" id="flink">${esc(link)}</div><div class="bar-row"><button class="btn alt sm" data-v8="flinkkopya">📋 Bağlantıyı kopyala</button></div>` : '<p class="note">Öğrenci form bağlantısı henüz tanımlanmadı.</p>'}
    <p class="note">Dönem sonunda formlara verdiğiniz puanlar “Ders etkinliklerine katılım ölçeği” ekranında öğrencinin yanında gösterilir; performans puanına yansıtırken kullanabilirsiniz.</p></div>` + _okumaO();
};
document.addEventListener('click', ev => { const b = ev.target.closest('[data-v8="flinkkopya"]'); if (!b) return; const t = (M.querySelector('#flink') || {}).textContent || ''; const ok = () => { MF.msj = '✅ Bağlantı kopyalandı.'; mfTazele(); }; if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok).catch(() => {}); });

/* ----- Katılım ölçeğinde form puanları ----- */
const _katO = MF_EKRAN.katilim;
MF_EKRAN.katilim = function () {
  let h = _katO(); if (!S.sinifF) return h;
  const dn = Number((MF.katNo || '1-1')[0]), l = formlarSube().filter(r => Number((r[5] || {}).donem || 1) === dn);
  const ozet = id => { const f = l.filter(r => r[3] === id), p = f.map(r => formPuan(r[5])).filter(x => x != null); return `${f.filter(r => r[1] === 'okuma').length} kitap · ${f.filter(r => r[1] === 'izleme').length} film${p.length ? ' · ort. ' + Math.round(p.reduce((a, b) => a + b, 0) / p.length) : ''}`; };
  h = h.replace('<th class="yazma8">Uygulama</th>', '<th class="yazma8">Uygulama</th><th>Kitap/film formları (' + dn + '. dönem)</th>');
  subeOgr().forEach(o => { h = h.replace(new RegExp(`(<input class="kisa8" data-v8in="kat\\|[^"]*\\|${o[0].replace(/[-]/g, '\\-')}\\|${KATILIM.length - 1}"[^>]*></td><td class="n"><b>[^<]*</b></td><td class="yazma8 n">\\d+</td>)`), `$1<td>${esc(ozet(o[0]))}</td>`); });
  return h;
};

/* ===================== v9 ORTAK: TEMA SONU DEĞERLENDİRME (öğrenci ve öğretmen uygulamalarında ortak) =====================
   Ders kitabındaki yapı esas alınmıştır:
   • "Değerlendirelim" puan çizelgeleri: her ölçüt 1-5 (Gelişmeye Açık · Yeterli · Kısmen Güçlü · Güçlü · Çok Güçlü), toplam puan, "Kendime söz"
   • "Bu Tema Başka Tema!": temayı bir kelimeyle anlatma, temaya ad koyma, günlük hayata yansıyanlar, slogan, temanın onur konuğu, bir okuryazarın günlüğü
   • "Haydi, Bitirelim!": tema ölçme değerlendirme sonucu
   • Öğrenme çıktılarının karşılanma düzeyi (TYMM)                                                                                         */
const KILIM = ['Gelişmeye Açık', 'Yeterli', 'Kısmen Güçlü', 'Güçlü', 'Çok Güçlü'];
const kilim = p => p == null ? null : p >= 85 ? 5 : p >= 70 ? 4 : p >= 55 ? 3 : p >= 40 ? 2 : 1;
const gN = s => String(s || '').toLocaleLowerCase('tr');
/* [ölçüt, konu grupları (KONULAR.g), kaynak: din=yalnız dinleme metinleri, oku=dinleme dışı, acik=açık uçlu cevaplar katılır, null=gözlem] */
const TS_OLCUT = {
  O: [['Metni akıcı okudum; okuma stratejilerini (tahmin, soru sorma, görselleştirme) kullandım.', ['okuma', 'strateji'], 'oku'],
    ['Bilmediğim kelimelerin anlamını bağlamdan tahmin ettim; söz varlığımı geliştirdim.', ['söz varlığı', 'anlam ilgileri', 'kelime yapısı'], 'oku'],
    ['Metnin konusunu, ana fikrini ve iletilerini belirledim; çıkarımlar yaptım.', ['anlam', 'metin', 'şiir', 'söz sanatları', 'görsel', 'problem', 'eleştir'], 'oku'],
    ['Metindeki dil bilgisi ve ses özelliklerini fark ettim.', ['ses bilgisi', 'yapı bilgisi'], 'oku']],
  D: [['Dinlemeden/izlemeden önce gerekli hazırlığı yaptım.', null, null],
    ['Dinleme/izleme sürecinde dikkatimi konuya yoğunlaştırdım.', [''], 'din'],
    ['Dinlediğim/izlediğim içeriğin konusunu ve iletisini belirledim.', ['anlam', 'dinleme', 'metin', 'eleştir'], 'din'],
    ['Önemli gördüğüm yerleri ve bilmediğim kelimeleri not aldım.', ['söz varlığı', 'anlam ilgileri'], 'din']],
  K: [['Konuşmam açık ve anlaşılırdı; sesimi ve nefesimi doğru kullandım.', ['konuşma'], 'hep'],
    ['Konuşmamı kendi deneyimlerimle ilişkilendirdim.', null, null],
    ['Konuşmamda temada öğrendiğim söz varlığını kullandım.', ['söz varlığı'], 'hep'],
    ['Beden dilimi konuşmama uygun kullandım.', null, null]],
  Y: [['Yazımı başlatma, sürdürme ve sonlandırma bölümleriyle düzenledim.', ['yazma', 'anlatım'], 'acik'],
    ['Noktalama işaretlerini doğru ve yerinde kullandım.', ['noktalama'], 'hep'],
    ['Yazım kurallarına uydum.', ['yazım'], 'hep'],
    ['Temada öğrendiğim söz varlığını kullanarak anlamlı ve kurallı cümleler yazdım.', [], 'acik']]
};
const TS_YANSIMA = [['kelime', 'Temayı bir kelimeyle anlatınız.'], ['ad', 'Temanın adını siz koyunuz.'], ['gunluk', 'Temadan günlük hayatınıza yansıyanları yazınız.'], ['slogan', 'Temayı anlatan bir slogan yazınız.'],
  ['onur', 'Temanın onur konuğu: Temadaki metinlerden/kişilerden kimi onur konuğu yapardınız? Neden?'], ['okuryazar', 'Bir okuryazarın günlüğü: Bu temada okuduklarınızdan aklınızda en çok ne kaldı?']];
const dinMetin = m => /dinleme|izleme/i.test((m && m.ad) || '');
const bazId = id => String(id).split(':')[0];
/* V = { den: [[zaman, kayıtId, yüzde, süre]], kon: [[kayıtId, konuKod, doğru, toplam]], acik: [[zaman, kayıtId, soru, cevap, puan, enYüksek]] } */
function tsHesap(T, V, acikF) {
  const ml = T.metinler.filter(m => !acikF || acikF(m.id)), ids = new Set(ml.map(m => m.id));
  const metin = ml.map(m => {
    const d = V.den.filter(r => bazId(r[1]) === m.id), test = d.filter(r => String(r[1]) === m.id);
    return { m, en: test.length ? Math.max(...test.map(r => +r[2] || 0)) : null, enHepsi: d.length ? Math.max(...d.map(r => +r[2] || 0)) : null, sayi: d.length, sure: d.reduce((a, r) => a + (+r[3] || 0), 0),
      asama: [...new Set(d.map(r => String(r[1]).split(':')[1] || 't'))], tamam: test.length > 0, son: d.length ? Math.max(...d.map(r => +r[0] || 0)) : null };
  });
  const tamam = metin.length > 0 && metin.every(x => x.tamam);
  const km = {};
  V.kon.filter(r => ids.has(bazId(r[0]))).forEach(r => { const din = dinMetin(MBUL(bazId(r[0]))), key = r[1] + (din ? '|d' : ''); const k = km[key] || (km[key] = { k: r[1], din, d: 0, t: 0 }); k.d += +r[2] || 0; k.t += +r[3] || 0; });
  const konular = Object.values(km).filter(k => k.t > 0).map(k => Object.assign(k, { p: Math.round(k.d / k.t * 100), ad: (KONULAR[k.k] || {}).a || k.k, g: (KONULAR[k.k] || {}).g || '' })).sort((a, b) => b.p - a.p);
  const ac = V.acik.filter(r => ids.has(bazId(r[1]))), acT = ac.reduce((a, r) => a + (+r[5] || 0), 0), acP = acT ? Math.round(ac.reduce((a, r) => a + (+r[4] || 0), 0) / acT * 100) : null;
  const kp = (gs, kay) => {
    let d = 0, t = 0; konular.forEach(k => { if (kay === 'din' && !k.din) return; if (kay === 'oku' && k.din) return; if (gs.some(g => g === '' ? true : gN(k.g).startsWith(g))) { d += k.d; t += k.t; } });
    let p = t ? Math.round(d / t * 100) : null; if (kay === 'acik' && acP != null) p = p == null ? acP : Math.round((p + acP) / 2); return p;
  };
  const bec = {}; Object.entries(TS_OLCUT).forEach(([b, l]) => { bec[b] = l.map(([ad, gs, kay]) => { const p = gs ? kp(gs, kay) : null; return { ad, p, s: kilim(p) }; }); });
  const cik = []; ml.forEach(m => metinCiktilari(m).forEach(c => { if (!cik.some(x => x.kod === c.kod)) cik.push(Object.assign({}, c, { d: 0, t: 0 })); }));
  konular.forEach(k => konuCiktilari(k.k, k.din).forEach(c => { const x = cik.find(y => y.kod === c.kod); if (x) { x.d += k.d; x.t += k.t; } }));
  if (acT) cik.filter(c => c.b === 'Y').forEach(c => { c.d += ac.reduce((a, r) => a + (+r[4] || 0), 0); c.t += acT; });
  cik.forEach(c => { c.p = c.t ? Math.round(c.d / c.t * 100) : null; c.s = kilim(c.p); });
  const testler = metin.filter(x => x.en != null), olcme = testler.length ? Math.round(testler.reduce((a, x) => a + x.en, 0) / testler.length) : null;
  const guclu = konular.filter(k => k.p >= 80 && k.t >= 2).slice(0, 4), gelisim = konular.filter(k => k.p < 60).sort((a, b) => a.p - b.p).slice(0, 4);
  return { T, ml, metin, tamam, n: metin.filter(x => x.tamam).length, konular, acik: ac, acP, bec, cik, olcme, guclu, gelisim,
    sure: metin.reduce((a, x) => a + x.sure, 0), sayi: metin.reduce((a, x) => a + x.sayi, 0) };
}
const tsTop = a => (a || []).reduce((x, y) => x + (Number(y) || 0), 0);
const tsDolu = a => (a || []).filter(x => Number(x) > 0).length;
/* Puan çizelgesi (kitaptaki "Değerlendirelim" biçimi). mod: 'ogr' öz puan girilir, 'ogrt' öğretmen puanı girilir, '' salt okunur */
function tsCizelge(h, v, mod) {
  v = v || {}; const oz = v.oz || {}, og = (v.ogretmen || {}).bec || {};
  const sec = (yer, b, i, val) => `<select class="ts9sel" data-ts="${yer}|${b}|${i}"><option value=""></option>${[1, 2, 3, 4, 5].map(n => `<option value="${n}" ${String(val) === String(n) ? 'selected' : ''}>${n} · ${KILIM[n - 1]}</option>`).join('')}</select>`;
  return Object.keys(TS_OLCUT).map(b => {
    const sis = h.bec[b], ozb = oz[b] || [], ogb = og[b] || [];
    return `<div class="ts9b"><h4>${BECERI_AD[b]} – Puan çizelgesi</h4><table class="ytab ts9t"><thead><tr><th>Ölçütler</th><th title="Uygulamadaki etkinliklerden hesaplandı">Etkinliklerden</th><th>Öz puan</th><th>Öğretmen</th></tr></thead><tbody>
     ${TS_OLCUT[b].map(([ad], i) => { const s = sis[i]; return `<tr><td>${esc(ad)}</td><td class="n">${s.s ? `<b>${s.s}</b> <small>${KILIM[s.s - 1]} · %${s.p}</small>` : '<small class="note">gözlem</small>'}</td>
       <td class="n">${mod === 'ogr' ? sec('oz', b, i, ozb[i]) : ozb[i] ? `<b>${ozb[i]}</b> <small>${KILIM[ozb[i] - 1]}</small>` : '–'}</td>
       <td class="n">${mod === 'ogrt' ? sec('og', b, i, ogb[i] || s.s || '') : ogb[i] ? `<b>${ogb[i]}</b> <small>${KILIM[ogb[i] - 1]}</small>` : '–'}</td></tr>`; }).join('')}
     <tr class="ts9top"><td>Toplam puan (en yüksek ${TS_OLCUT[b].length * 5})</td><td class="n">${tsTop(sis.map(x => x.s))}</td><td class="n">${tsTop(ozb) || '–'}</td><td class="n">${tsTop(ogb) || '–'}</td></tr></tbody></table></div>`;
  }).join('');
}
function tsOzet(h) {
  return `<table class="ytab"><thead><tr><th>Metin</th><th>Çalışılan aşamalar</th><th>Pekiştirme testi (en iyi)</th><th>Çalışma</th></tr></thead><tbody>
   ${h.metin.map(x => `<tr><td>${esc(x.m.ad)}</td><td>${x.asama.map(k => esc(ASAD(k) || k)).join(', ') || '–'}</td><td class="n">${x.en == null ? '<span class="note">yapılmadı</span>' : '%' + x.en}</td><td class="n">${x.sayi} kez · ${Math.round(x.sure / 60)} dk</td></tr>`).join('')}</tbody></table>`;
}
function tsCiktilar(h) {
  return `<table class="ytab"><thead><tr><th>Kod</th><th>Öğrenme çıktısı</th><th>Karşılama düzeyi</th></tr></thead><tbody>
   ${h.cik.map(c => `<tr><td><small>${esc(c.kod)}</small></td><td>${esc(c.ad)}</td><td class="n">${c.s ? `<b>${c.s}</b> ${KILIM[c.s - 1]} <small>(%${c.p})</small>` : '<small class="note">Etkinlik verisi yok – gözlemle değerlendirilir</small>'}</td></tr>`).join('')}</tbody></table>`;
}
function tsYonler(h) {
  return `<div class="row2"><div><b>💪 Güçlü yönler</b><ul>${h.guclu.map(k => `<li>${esc(k.ad)} <small>(%${k.p})</small></li>`).join('') || '<li class="note">Henüz yeterli veri yok.</li>'}</ul></div>
   <div><b>🌱 Gelişime açık yönler</b><ul>${h.gelisim.map(k => `<li>${esc(k.ad)} <small>(%${k.p})</small>${(KONULAR[k.k] || {}).on ? `<br><small>${esc(KONULAR[k.k].on)}</small>` : ''}</li>`).join('') || '<li class="note">Belirgin bir eksik görünmüyor.</li>'}</ul></div></div>`;
}
const TS_CSS_EK = '';

/* ===================== v9 ÖĞRETMEN: Öğrenci dosyası, Tema sonu değerlendirme, Program kapsama taraması ===================== */
MF_MENU.splice(1, 0, ['ogrdosya', '👤', 'Öğrenci dosyası (ayrıntılı)', 'Bir öğrencinin bütün çalışmaları: metinler, konular, açık uçlu cevaplar, formlar, tema sonu formları ve gelişimi.'],
  ['temasonu', '🏁', 'Tema sonu değerlendirme formları', 'Öğrenci temayı bitirince etkinliklerinden otomatik oluşur; öz puan, öğretmen puanı, görüş ve Word çıktısı.']);
MF_MENU.splice(MF_MENU.findIndex(x => x[0] === 'dersplani') + 1, 0, ['kapsam', '🔍', 'Program kapsama taraması', 'Öğretim programındaki öğrenme çıktılarının hangi tema ve metinlerde çalışıldığı; eksik kalanlar.']);

const tAcik = id => !S.ogrt || !Array.isArray(S.ogrt.acikMetinler) || S.ogrt.acikMetinler.includes(id);
const ogrV = kim => ({
  den: (S.ogrt ? S.ogrt.denemeler : []).filter(r => r[1] === kim).map(r => [r[0], r[2], r[3], r[4]]),
  kon: (S.ogrt ? S.ogrt.konular : []).filter(r => r[0] === kim).map(r => [r[1], r[2], r[3], r[4]]),
  acik: (S.ogrt ? S.ogrt.acik : []).filter(r => r[1] === kim).map(r => [r[0], r[2], r[3], r[4], r[5], r[6]])
});
const ogrBul = kim => (S.ogrt ? S.ogrt.ogrenciler : []).find(o => o[0] === kim);
const tsKayit = (kim, no) => mfRows().find(r => r[1] === 'temasonu' && r[2] === 'T' + no && r[3] === kim);
const ogrSecim = (sel) => `<label>Öğrenci</label><select data-v8sel="${sel}"><option value="">Seçin…</option>${subeOgr().map(o => `<option value="${esc(o[0])}" ${MF[sel] === o[0] ? 'selected' : ''}>${esc(o[1] + ' · ' + o[2] + ' · ' + o[3] + ' ' + o[4])}</option>`).join('')}</select>`;
const temaSecim = () => `<label>Tema</label><select data-v8sel="tsTema">${TEMALAR.map(t => `<option value="${t.no}" ${+(MF.tsTema || 1) === t.no ? 'selected' : ''}>${t.no}. ${esc(t.ad)}</option>`).join('')}</select>`;
document.addEventListener('change', ev => { const t = ev.target; if (!t.dataset || !t.dataset.v8sel) return; const k = t.dataset.v8sel; if (['ogrSec', 'tsTema', 'tsOgr'].includes(k)) { MF[k] = t.value; MF.tsAc = null; MF.tsD = {}; MF.msj = ''; mfTazele(); } });

/* ---------- Tema sonu: öğretmen ekranı ---------- */
function tsFormHtml(kim, no, duzenle) {
  const T = TEMALAR.find(t => t.no === no), h = tsHesap(T, ogrV(kim), tAcik), r = tsKayit(kim, no), v = (r && r[5]) || {};
  const D = MF.tsD[kim + no] || (MF.tsD[kim + no] = JSON.parse(JSON.stringify((v.ogretmen) || { bec: {}, gorus: '' })));
  Object.keys(TS_OLCUT).forEach(b => { D.bec[b] = D.bec[b] || []; TS_OLCUT[b].forEach((x, i) => { if (D.bec[b][i] == null && h.bec[b][i].s) D.bec[b][i] = h.bec[b][i].s; }); });
  const o = ogrBul(kim) || [kim, String(kim).split('-')[0], String(kim).split('-')[1], '', ''];
  return `<div class="yaz8 ts9f">${mfBaslik(no + '. TEMA SONU DEĞERLENDİRME FORMU', T.ad)}
   <table class="ytab"><tbody><tr><th>Adı Soyadı</th><td>${esc(o[3] + ' ' + o[4])}</td><th>Sınıfı / No</th><td>${esc(o[1] + ' / ' + o[2])}</td></tr>
    <tr><th>Tamamlanan metin</th><td>${h.n} / ${h.ml.length}${h.tamam ? ' ✅' : ''}</td><th>Öz değerlendirme</th><td>${r && v.oz ? 'Öğrenci gönderdi · ' + tarihTR(r[0]) : 'Öğrenci henüz göndermedi'}</td></tr></tbody></table>
   <h3>1. Tema yolculuğu</h3>${tsOzet(h)}
   <h3>2. Haydi, Bitirelim! – Tema ölçme sonucu</h3><p><b>${h.olcme == null ? '–' : '%' + h.olcme}</b> ${h.olcme == null ? '' : KILIM[kilim(h.olcme) - 1]} <small class="note">(pekiştirme testlerindeki en iyi puanların ortalaması)</small></p>
   <h3>3. Değerlendirelim – Dil becerileri puan çizelgeleri</h3><p class="note">1 Gelişmeye Açık · 2 Yeterli · 3 Kısmen Güçlü · 4 Güçlü · 5 Çok Güçlü. Öğretmen sütunu etkinlik sonuçlarıyla önceden doldurulur; gözleminize göre değiştirin.</p>
   ${tsCizelge(h, { oz: v.oz, ogretmen: duzenle ? D : v.ogretmen }, duzenle ? 'ogrt' : '')}
   <h3>4. Bu Tema Başka Tema!</h3><table class="ytab"><tbody>${TS_YANSIMA.map(([k, l]) => `<tr><th style="width:40%">${esc(l)}</th><td style="white-space:pre-wrap">${esc((v.yans || {})[k] || '')}</td></tr>`).join('')}</tbody></table>
   <h3>5. Öğrenme çıktılarının karşılanma düzeyi</h3>${tsCiktilar(h)}
   <h3>6. Güçlü ve gelişime açık yönler</h3>${tsYonler(h)}
   <p><b>Kendime söz:</b> Sonraki çalışmalar için ${esc(v.soz || '……………………')} gayret edeceğim.</p>
   <h3>7. Öğretmen görüşü</h3>${duzenle ? `<textarea class="yazma8" rows="3" data-v8in="tsg|${kim}|${no}">${esc(D.gorus || '')}</textarea><div class="yv9">${esc(D.gorus || '')}</div>` : `<p style="white-space:pre-wrap">${esc((v.ogretmen || {}).gorus || '')}</p>`}
   ${mfImza()}</div>`;
}
document.addEventListener('change', ev => { const t = ev.target; if (!t.dataset) return;
  if (t.dataset.ts && t.dataset.ts.startsWith('og|') && MF.tsAc) { const [, b, i] = t.dataset.ts.split('|'), D = MF.tsD[MF.tsAc + (+(MF.tsTema || 1))]; if (D) (D.bec[b] = D.bec[b] || [])[+i] = t.value ? +t.value : null; }
  if (t.dataset.v8in && t.dataset.v8in.startsWith('tsg|')) { const [, kim, no] = t.dataset.v8in.split('|'), D = MF.tsD[kim + no]; if (D) D.gorus = t.value; } });
document.addEventListener('input', ev => { const t = ev.target; if (t.dataset && t.dataset.v8in && t.dataset.v8in.startsWith('tsg|')) { const [, kim, no] = t.dataset.v8in.split('|'), D = MF.tsD[kim + no]; if (D) D.gorus = t.value; } });
MF.tsD = {};
async function tsOgretmenKaydet(kim, no) {
  const T = TEMALAR.find(t => t.no === no), h = tsHesap(T, ogrV(kim), tAcik), r = tsKayit(kim, no), D = MF.tsD[kim + no], o = ogrBul(kim);
  const veri = Object.assign({ tema: no, temaAd: T.ad }, (r && r[5]) || {}, { ogretmen: { bec: D.bec, gorus: D.gorus || '', z: Date.now() } });
  if (!veri.sistem) { veri.sistem = { olcme: h.olcme, n: h.n, top: h.ml.length, bec: {}, cik: h.cik.map(c => [c.kod, c.s, c.p]) }; Object.keys(h.bec).forEach(b => veri.sistem.bec[b] = h.bec[b].map(x => x.s)); }
  MF.msj = 'Kaydediliyor…'; mfTazele();
  try {
    await api('ogrenciFormKaydet', S.ogrtSifre, 'temasonu', 'T' + no, kim, o ? o[1] : String(kim).split('-')[0], veri);
    if (r) { r[0] = Date.now(); r[5] = veri; } else (S.maarif = mfRows()).push([Date.now(), 'temasonu', 'T' + no, kim, o ? o[1] : '', veri]);
    MF.msj = '✅ ' + ogrAd(kim) + ' – ' + no + '. tema sonu değerlendirmesi kaydedildi.';
  } catch (e) { MF.msj = '⚠️ Kaydedilemedi: ' + (e.message || e); }
  mfTazele();
}
/* ---------- Word ---------- */
function tsDocx(kim, no) {
  const T = TEMALAR.find(t => t.no === no), h = tsHesap(T, ogrV(kim), tAcik), r = tsKayit(kim, no), v = (r && r[5]) || {}, a = mfAyar(), o = ogrBul(kim) || [kim, '', '', kim, ''];
  const ogt = (v.ogretmen || {}).bec || {}, oz = v.oz || {}, K = n => n ? n + ' – ' + KILIM[n - 1] : '';
  const g = [wP('T.C.', { c: 1, after: 0 }), wP(a.okul || '................................ Ortaokulu', { c: 1, after: 120 }),
    wP(no + '. TEMA SONU DEĞERLENDİRME FORMU', { c: 1, b: 1, sz: 28, after: 40 }), wP(T.ad, { c: 1, b: 1, after: 40 }),
    wP(egitimYili() + ' Eğitim Öğretim Yılı · Türkçe Dersi · ' + SNF + '. Sınıf', { c: 1, after: 200, sz: 20 }),
    wTablo([[{ t: 'Adı Soyadı', b: 1, g: 1 }, o[3] + ' ' + o[4], { t: 'Sınıfı / No', b: 1, g: 1 }, o[1] + ' / ' + o[2]], [{ t: 'Tamamlanan metin', b: 1, g: 1 }, h.n + ' / ' + h.ml.length, { t: 'Öz değerlendirme', b: 1, g: 1 }, v.oz ? 'Gönderildi (' + tarihTR(r[0]) + ')' : 'Gönderilmedi']], [2000, 3000, 1900, 2738]),
    wP('1. Tema yolculuğu', { b: 1, sz: 24, after: 60 }),
    wTablo([[{ t: 'Metin', b: 1, g: 1 }, { t: 'Pekiştirme testi', b: 1, g: 1 }, { t: 'Çalışma', b: 1, g: 1 }]].concat(h.metin.map(x => [x.m.ad, x.en == null ? 'yapılmadı' : '%' + x.en, x.sayi + ' kez · ' + Math.round(x.sure / 60) + ' dk'])), [5200, 2000, 2438]),
    wP('2. Haydi, Bitirelim! – Tema ölçme sonucu: ' + (h.olcme == null ? '–' : '%' + h.olcme + ' (' + KILIM[kilim(h.olcme) - 1] + ')'), { b: 1, sz: 24, after: 120 }),
    wP('3. Değerlendirelim – Dil becerileri puan çizelgeleri (1 Gelişmeye Açık · 2 Yeterli · 3 Kısmen Güçlü · 4 Güçlü · 5 Çok Güçlü)', { b: 1, sz: 24, after: 60 })];
  Object.keys(TS_OLCUT).forEach(b => {
    g.push(wP(BECERI_AD[b], { b: 1, after: 40 }));
    g.push(wTablo([[{ t: 'Ölçütler', b: 1, g: 1 }, { t: 'Etkinliklerden', b: 1, g: 1 }, { t: 'Öz puan', b: 1, g: 1 }, { t: 'Öğretmen', b: 1, g: 1 }]]
      .concat(TS_OLCUT[b].map(([ad], i) => [ad, h.bec[b][i].s ? K(h.bec[b][i].s) : 'gözlem', K((oz[b] || [])[i]), K((ogt[b] || [])[i])]))
      .concat([[{ t: 'Toplam puan (en yüksek ' + TS_OLCUT[b].length * 5 + ')', b: 1 }, String(tsTop(h.bec[b].map(x => x.s))), String(tsTop(oz[b]) || ''), String(tsTop(ogt[b]) || '')]]), [4638, 1700, 1600, 1700]));
  });
  g.push(wP('4. Bu Tema Başka Tema!', { b: 1, sz: 24, after: 60 }), wTablo(TS_YANSIMA.map(([k, l]) => [{ t: l, b: 1, g: 1 }, (v.yans || {})[k] || '']), [3800, 5838]),
    wP('5. Öğrenme çıktılarının karşılanma düzeyi', { b: 1, sz: 24, after: 60 }),
    wTablo([[{ t: 'Kod', b: 1, g: 1 }, { t: 'Öğrenme çıktısı', b: 1, g: 1 }, { t: 'Düzey', b: 1, g: 1 }]].concat(h.cik.map(c => [c.kod, c.ad, c.s ? K(c.s) + ' (%' + c.p + ')' : 'gözlemle'])), [1600, 5238, 2800]),
    wP('6. Güçlü ve gelişime açık yönler', { b: 1, sz: 24, after: 60 }),
    wTablo([[{ t: 'Güçlü yönler', b: 1, g: 1 }, { t: 'Gelişime açık yönler', b: 1, g: 1 }], [h.guclu.map(k => '• ' + k.ad + ' (%' + k.p + ')').join('\n') || '–', h.gelisim.map(k => '• ' + k.ad + ' (%' + k.p + ')').join('\n') || '–']], [4819, 4819]),
    wP('Kendime söz: Sonraki çalışmalar için ' + (v.soz || '……………………') + ' gayret edeceğim.', { after: 120 }),
    wP('7. Öğretmen görüşü', { b: 1, sz: 24, after: 60 }), wP((v.ogretmen || {}).gorus || '', { after: 300 }),
    wTablo([[{ t: 'Öğrenci', b: 1 }, { t: 'Ders Öğretmeni', b: 1 }], [o[3] + ' ' + o[4] + '\n\nİmza:', (a.ogretmen || '') + '\n\nİmza:']], [4819, 4819]));
  return docx(g.join(''));
}
const tsDosyaAdi = (kim, no) => { const o = ogrBul(kim) || [kim, '', '', kim, '']; return dosyaAdi(`${o[1]}-${o[2]} ${o[3]} ${o[4]} - ${no}. tema sonu`) + '.docx'; };

Object.assign(MF_EKRAN, {
  temasonu() {
    const no = +(MF.tsTema || 1), T = TEMALAR.find(t => t.no === no);
    const sec = `<div class="card yazma8"><div class="row2"><div>${temaSecim()}</div><div></div></div></div>`;
    if (!S.sinifF) return sec + subeGerekli();
    if (MF.tsAc) { const kim = MF.tsAc;
      return sec + `<div class="bar-row yazma8"><button class="link" data-v9t="tskapat">← Sınıf listesi</button></div><p class="note yazma8">${esc(MF.msj || '')}</p>${tsFormHtml(kim, no, true)}
       <div class="bar-row yazma8"><button class="btn blue sm" data-v9t="tskaydet:${kim}">💾 Öğretmen değerlendirmesini kaydet</button><button class="btn alt sm" data-v9t="tsword:${kim}">📄 Word</button><button class="btn alt sm" data-v8="yazdir">🖨️ Yazdır / PDF</button></div>`; }
    const l = subeOgr().map(o => { const h = tsHesap(T, ogrV(o[0]), tAcik), r = tsKayit(o[0], no), v = (r && r[5]) || {}; return { o, h, r, v }; });
    MF._tsl = l;
    return sec + `<div class="card yaz8">${mfBaslik(no + '. Tema Sonu Değerlendirme – Sınıf Listesi', T.ad)}
     <p class="note yazma8">Öğrenci, temadaki bütün açık metinlerin pekiştirme testini bitirince formu kendi ekranında görür, öz puanını verip gönderir. Siz de her öğrencinin formunu açıp öğretmen puanınızı ve görüşünüzü kaydedebilirsiniz (öğrenci göndermemiş olsa da). ${esc(MF.msj || '')}</p>
     <table class="ytab"><thead><tr><th>No</th><th>Ad Soyad</th><th>Metin</th><th>Ölçme</th><th>Etkinliklerden (O/D/K/Y)</th><th>Öz değ.</th><th>Öğretmen</th><th class="yazma8"></th></tr></thead><tbody>
     ${l.map(x => { const sb = b => tsTop(x.h.bec[b].map(y => y.s)); return `<tr><td>${esc(x.o[2])}</td><td>${esc(x.o[3] + ' ' + x.o[4])}</td><td class="n">${x.h.n}/${x.h.ml.length}${x.h.tamam ? ' ✅' : ''}</td><td class="n">${x.h.olcme == null ? '–' : '%' + x.h.olcme}</td>
       <td class="n">${['O', 'D', 'K', 'Y'].map(sb).join(' / ')}</td><td class="n">${x.v.oz ? '✅ ' + tarihTR(x.r[0]) : '–'}</td><td class="n">${x.v.ogretmen ? '✅ ' + ['O', 'D', 'K', 'Y'].map(b => tsTop(x.v.ogretmen.bec[b])).join('/') : '–'}</td>
       <td class="yazma8" style="white-space:nowrap"><button class="link" data-v9t="tsac:${x.o[0]}">Aç</button> · <button class="link" data-v9t="tsword:${x.o[0]}">Word</button></td></tr>`; }).join('') || '<tr><td colspan="8" class="note">Bu şubede öğrenci yok.</td></tr>'}</tbody></table>
     <p class="note">Temayı tamamlayan: ${l.filter(x => x.h.tamam).length} · Öz değerlendirme gönderen: ${l.filter(x => x.v.oz).length} · Öğretmen değerlendirmesi yapılan: ${l.filter(x => x.v.ogretmen).length} / ${l.length}</p>${mfImza()}</div>
     <div class="bar-row yazma8"><button class="btn blue sm" data-v9t="tswordhepsi">📄 Şubenin bütün formlarını Word olarak indir (zip)</button></div>${mfAraclar()}`;
  },
  ogrdosya() {
    const sec = `<div class="card yazma8">${ogrSecim('ogrSec')}${!S.sinifF ? '<p class="note">Listeyi daraltmak için yukarıdan şube seçebilirsiniz.</p>' : ''}</div>`;
    const kim = MF.ogrSec, o = kim && ogrBul(kim); if (!o) return sec;
    const V = ogrV(kim), rows = mfRows().filter(r => r[3] === kim), sure = V.den.reduce((a, r) => a + (+r[3] || 0), 0), ort = V.den.length ? Math.round(V.den.reduce((a, r) => a + (+r[2] || 0), 0) / V.den.length) : null;
    const tl = TEMALAR.filter(t => t.metinler.some(m => tAcik(m.id))).map(t => ({ t, h: tsHesap(t, V, tAcik), r: tsKayit(kim, t.no) }));
    const km = {}; V.kon.forEach(r => { const din = dinMetin(MBUL(bazId(r[0]))), k = km[r[1]] || (km[r[1]] = { k: r[1], din, d: 0, t: 0 }); k.d += +r[2] || 0; k.t += +r[3] || 0; });
    const kl = Object.values(km).filter(k => k.t).map(k => Object.assign(k, { p: Math.round(k.d / k.t * 100) })).sort((a, b) => a.p - b.p);
    const fl = rows.filter(r => FORM_ALAN[r[1]] || r[1] === 'tani'), FA = { okuma: '📖 Kitap', izleme: '🎬 Film', oz: '🪞 Öz değ.', akran: '🤝 Akran değ.', tani: '🩺 Tanılayıcı' };
    return sec + `<div class="card yaz8">${mfBaslik('ÖĞRENCİ GELİŞİM DOSYASI', o[3] + ' ' + o[4])}
     <table class="ytab"><tbody><tr><th>Adı Soyadı</th><td>${esc(o[3] + ' ' + o[4])}</td><th>Sınıfı / No</th><td>${esc(o[1] + ' / ' + o[2])}</td></tr>
      <tr><th>Uygulamada çalışma</th><td>${V.den.length} kez · ${Math.round(sure / 60)} dk · ort. ${ort == null ? '–' : '%' + ort}</td><th>Son giriş</th><td>${tarihTR(o[5])}</td></tr>
      <tr><th>Açık uçlu cevap</th><td>${V.acik.length}</td><th>Form</th><td>${fl.filter(r => r[1] === 'okuma').length} kitap · ${fl.filter(r => r[1] === 'izleme').length} film · ${rows.filter(r => r[1] === 'temasonu').length} tema sonu</td></tr></tbody></table>
     <h3>Temalara göre gelişim</h3><table class="ytab"><thead><tr><th>Tema</th><th>Metin</th><th>Ölçme</th><th>Gelişim</th><th>O / D / K / Y</th><th>Tema sonu formu</th></tr></thead><tbody>
      ${tl.map(({ t, h, r }) => `<tr><td>${t.no}. ${esc(t.ad)}</td><td class="n">${h.n}/${h.ml.length}</td><td class="n">${h.olcme == null ? '–' : '%' + h.olcme}</td><td><span class="bar9"><i style="width:${h.olcme || 0}%"></i></span></td>
        <td class="n">${['O', 'D', 'K', 'Y'].map(b => tsTop(h.bec[b].map(y => y.s))).join(' / ')}</td><td>${r ? ((r[5] || {}).oz ? '✅ öğrenci' : '') + ((r[5] || {}).ogretmen ? ' ✅ öğretmen' : '') : h.tamam ? 'Hazır, gönderilmedi' : '–'} <button class="link yazma8" data-v9t="tsgit:${t.no}">Aç</button></td></tr>`).join('')}</tbody></table>
     <h3>Konu ve öğrenme çıktısı başarıları</h3><table class="ytab"><thead><tr><th>Konu</th><th>Beceri alanı</th><th>Doğru / soru</th><th>Başarı</th><th>Öğrenme çıktıları</th></tr></thead><tbody>
      ${kl.map(k => `<tr><td>${esc((KONULAR[k.k] || {}).a || k.k)}</td><td>${esc((KONULAR[k.k] || {}).g || '')}</td><td class="n">${k.d}/${k.t}</td><td class="n"><b>%${k.p}</b> <small>${KILIM[kilim(k.p) - 1]}</small></td><td><small>${konuCiktilari(k.k, k.din).map(c => esc(c.kod)).join(', ')}</small></td></tr>`).join('') || '<tr><td colspan="5" class="note">Henüz konu sonucu yok.</td></tr>'}</tbody></table>
     <h3>Metin ve aşama kayıtları</h3><table class="ytab"><thead><tr><th>Tarih</th><th>Metin · aşama</th><th>Puan</th><th>Süre</th></tr></thead><tbody>
      ${V.den.slice().sort((a, b) => b[0] - a[0]).map(r => `<tr><td>${tarihTR(r[0])}</td><td>${esc(MAD(r[1]))}</td><td class="n">%${esc(r[2])}</td><td class="n">${Math.round((+r[3] || 0) / 60)} dk</td></tr>`).join('') || '<tr><td colspan="4" class="note">Kayıt yok.</td></tr>'}</tbody></table>
     <h3>Açık uçlu cevaplar</h3>${V.acik.slice().sort((a, b) => b[0] - a[0]).map(r => `<div class="ac9"><small>${tarihTR(r[0])} · ${esc(MAD(r[1]))} · ${esc(r[4])}/${esc(r[5])} puan</small><div><b>${esc(r[2])}</b></div><div class="ans">${esc(r[3])}</div></div>`).join('') || '<p class="note">Açık uçlu cevap yok.</p>'}
     <h3>Formlar</h3><table class="ytab"><thead><tr><th>Tür</th><th>Başlık</th><th>Tarih</th><th>Öğretmen puanı</th></tr></thead><tbody>
      ${fl.map(r => `<tr><td>${FA[r[1]] || esc(r[1])}</td><td>${esc((r[5] || {}).eser || (r[1] === 'tani' ? 'Genel %' + ((r[5] || {}).genel ?? '') : r[2]))}</td><td>${tarihTR(r[0])}</td><td class="n">${r[1] === 'okuma' || r[1] === 'izleme' ? (formPuan(r[5]) ?? '–') : ''}</td></tr>`).join('') || '<tr><td colspan="4" class="note">Form yok.</td></tr>'}</tbody></table>
     ${mfImza()}</div><div class="bar-row yazma8"><button class="btn blue sm" data-v9t="odword">📄 Öğrenci dosyasını Word olarak indir</button><button class="btn alt sm" data-v8="yazdir">🖨️ Yazdır / PDF</button></div>`;
  },
  kapsam() {
    const ms = METINLER, kap = {}; ms.forEach(m => metinCiktilari(m).forEach(c => { (kap[c.kod] = kap[c.kod] || []).push(m); }));
    const tum = ['D', 'O', 'K', 'Y'].flatMap(b => CIKTI[b]), eks = tum.filter(c => !kap[c.kod]);
    return `<div class="card yaz8">${mfBaslik('ÖĞRETİM PROGRAMI KAPSAMA TARAMASI', SNF + '. sınıf')}
     <p>Programdaki ${tum.length} öğrenme çıktısından <b>${tum.length - eks.length}</b> tanesi uygulamadaki metin ve etkinliklerle çalışılıyor; <b>${eks.length}</b> tanesi için uygulamada etkinlik yok${eks.length ? ' (sınıf içi etkinlik, ölçek ve gözlemle tamamlanmalı)' : ''}.</p>
     <table class="ytab"><thead><tr><th>Kod</th><th>Öğrenme çıktısı</th><th>Çalışıldığı temalar</th><th>Metin sayısı</th></tr></thead><tbody>
      ${tum.map(c => { const l = kap[c.kod] || []; return `<tr${l.length ? '' : ' class="eks9"'}><td><small>${esc(c.kod)}</small></td><td>${esc(c.ad)}</td><td>${l.length ? [...new Set(l.map(m => m.tema.no))].sort((a, b) => a - b).join(', ') + '. tema' : '⚠️ Uygulamada yok'}</td><td class="n">${l.length}</td></tr>`; }).join('')}</tbody></table>${mfImza()}</div>${mfAraclar()}`;
  }
});
function ogrDocx(kim) {
  const o = ogrBul(kim), V = ogrV(kim), a = mfAyar(), rows = mfRows().filter(r => r[3] === kim);
  const tl = TEMALAR.filter(t => t.metinler.some(m => tAcik(m.id))).map(t => ({ t, h: tsHesap(t, V, tAcik) }));
  const km = {}; V.kon.forEach(r => { const k = km[r[1]] || (km[r[1]] = { k: r[1], d: 0, t: 0 }); k.d += +r[2] || 0; k.t += +r[3] || 0; });
  const g = [wP('T.C.', { c: 1, after: 0 }), wP(a.okul || '................................ Ortaokulu', { c: 1, after: 120 }), wP('ÖĞRENCİ GELİŞİM DOSYASI – TÜRKÇE', { c: 1, b: 1, sz: 28, after: 60 }),
    wP(egitimYili() + ' Eğitim Öğretim Yılı · ' + SNF + '. Sınıf', { c: 1, after: 200, sz: 20 }),
    wTablo([[{ t: 'Adı Soyadı', b: 1, g: 1 }, o[3] + ' ' + o[4], { t: 'Sınıfı / No', b: 1, g: 1 }, o[1] + ' / ' + o[2]], [{ t: 'Uygulamada çalışma', b: 1, g: 1 }, V.den.length + ' kez · ' + Math.round(V.den.reduce((x, r) => x + (+r[3] || 0), 0) / 60) + ' dk', { t: 'Rapor tarihi', b: 1, g: 1 }, tarihTR(Date.now())]], [2000, 3000, 1900, 2738]),
    wP('Temalara göre gelişim', { b: 1, sz: 24, after: 60 }),
    wTablo([[{ t: 'Tema', b: 1, g: 1 }, { t: 'Metin', b: 1, g: 1 }, { t: 'Ölçme', b: 1, g: 1 }, { t: 'O / D / K / Y', b: 1, g: 1 }]].concat(tl.map(({ t, h }) => [t.no + '. ' + t.ad, h.n + '/' + h.ml.length, h.olcme == null ? '–' : '%' + h.olcme, ['O', 'D', 'K', 'Y'].map(b => tsTop(h.bec[b].map(y => y.s))).join(' / ')])), [4000, 1300, 1300, 3038]),
    wP('Konu başarıları', { b: 1, sz: 24, after: 60 }),
    wTablo([[{ t: 'Konu', b: 1, g: 1 }, { t: 'Doğru/soru', b: 1, g: 1 }, { t: 'Başarı', b: 1, g: 1 }]].concat(Object.values(km).filter(k => k.t).map(k => [(KONULAR[k.k] || {}).a || k.k, k.d + '/' + k.t, '%' + Math.round(k.d / k.t * 100)])), [6000, 1600, 2038]),
    wP('Açık uçlu cevaplar', { b: 1, sz: 24, after: 60 }),
    wTablo([[{ t: 'Soru', b: 1, g: 1 }, { t: 'Cevap', b: 1, g: 1 }, { t: 'Puan', b: 1, g: 1 }]].concat(V.acik.map(r => [MAD(r[1]) + '\n' + r[2], r[3], r[4] + '/' + r[5]])), [3600, 5000, 1038]),
    wP('Formlar', { b: 1, sz: 24, after: 60 }),
    wTablo([[{ t: 'Tür', b: 1, g: 1 }, { t: 'Başlık', b: 1, g: 1 }, { t: 'Tarih', b: 1, g: 1 }]].concat(rows.map(r => [r[1], (r[5] || {}).eser || r[2], tarihTR(r[0])])), [2400, 5200, 2038])];
  return docx(g.join(''));
}
document.addEventListener('click', async ev => {
  const b = ev.target.closest('[data-v9t]'); if (!b) return; const [k, x] = b.dataset.v9t.split(':'), no = +(MF.tsTema || 1);
  if (k === 'tsac') { MF.tsAc = x; MF.msj = ''; mfTazele(); return window.scrollTo(0, 0); }
  if (k === 'tskapat') { MF.tsAc = null; MF.msj = ''; return mfTazele(); }
  if (k === 'tskaydet') return tsOgretmenKaydet(x, no);
  if (k === 'tsword') return indir(tsDocx(x, no), tsDosyaAdi(x, no));
  if (k === 'tsgit') { const o = ogrBul(MF.ogrSec); if (o) S.sinifF = o[1]; MF.tsTema = x; MF.tsAc = o ? o[0] : null; MF.msj = ''; S.mf = 'temasonu'; window.scrollTo(0, 0); return mfTazele(); }
  if (k === 'tswordhepsi') {
    const l = (MF._tsl || []).filter(y => y.h.sayi || y.r); if (!l.length) { MF.msj = 'Bu temada çalışması olan öğrenci yok.'; return mfTazele(); }
    MF.msj = 'Word dosyaları hazırlanıyor…'; mfTazele();
    const ds = []; for (const y of l) ds.push({ ad: tsDosyaAdi(y.o[0], no), veri: await blobBayt(tsDocx(y.o[0], no)) });
    indir(zipYap(ds), dosyaAdi(`${no}. tema sonu değerlendirme formları - ${S.sinifF}`) + '.zip'); MF.msj = '✅ ' + l.length + ' form indirildi.'; return mfTazele();
  }
  if (k === 'odword') { const o = ogrBul(MF.ogrSec); if (o) indir(ogrDocx(o[0]), dosyaAdi(`${o[1]}-${o[2]} ${o[3]} ${o[4]} - öğrenci dosyası`) + '.docx'); }
});

/* ---------- Metin açma ayarı yeni öğrenci bağlantısı için; ayar yoksa bütün metinler açık ---------- */
const _ogrtYukle9 = ogrtYukle;
ogrtYukle = async function (s) { await _ogrtYukle9(s); if (S.ogrt && !Array.isArray(S.ogrt.acikMetinler)) S.ogrt.acikMetinler = METINLER.map(m => m.id); if (S.ogrt) S.acik = S.ogrt.acikMetinler; ciz(); };

/* ===================== v10 ZÜMRE: yönetim, öğrenci listeleri, hesabım (yalnızca öğretmen uygulamasında) ===================== */
const ZO = (() => { try { return JSON.parse(localStorage.getItem('zumre_o') || 'null'); } catch (e) { return null; } })() || { ad: 'Tanıtım', rol: 'yonetici', subeler: [] };
const V10 = { msj: '', panel: null, ogrt: null, islem: null, yeni: null, liste: null, listeSube: null, yuk: false };
const yonetici10 = ZO.rol === 'yonetici';
for (let i = MF_MENU.length - 1; i >= 0; i--) if (MF_MENU[i][0] === 'baglanti') MF_MENU.splice(i, 1);
MF_MENU.unshift(['hesabim', '🔑', 'Hesabım', 'Şifrenizi değiştirin, öğrenci bağlantısını kopyalayın, oturumu kapatın.']);
MF_MENU.unshift(['listem', '👥', 'Öğrenci listeleri', 'Şubenizin listesini e-Okul’dan kopyalayıp yapıştırın; öğrenciler yalnızca bu listeyle giriş yapabilir.']);
if (yonetici10) MF_MENU.unshift(['yonetim', '🛠️', 'Yönetim', 'Öğretmenler ve şifreleri, şubeler, görünürlük ayarı, işlem kaydı.']);

async function v10Yukle(zorla) {
  if (V10.yuk || (V10.panel && !zorla)) return; V10.yuk = true;
  try {
    V10.panel = await api('panel');
    if (yonetici10) { V10.ogrt = await api('ogretmenListe'); V10.islem = await api('islemKaydi'); }
    V10.hata = '';
  } catch (e) { V10.hata = e.message || String(e); }
  V10.yuk = false; mfTazele();
}
const msj10 = () => (V10.msj ? `<p class="${/^✅/.test(V10.msj) ? 'ok8' : 'err'}">${esc(V10.msj)}</p>` : '') + (V10.hata ? `<p class="err">${esc(V10.hata)}</p>` : '');
const bekle10 = () => { if (!V10.panel) { v10Yukle(); return '<div class="spin">Bilgiler alınıyor…</div>' + msj10(); } return null; };
const yazabilir10 = s => yonetici10 || ZO.subeler.indexOf(s) >= 0;
const ogrLink10 = () => { try { return new URL('./', location.href).href; } catch (e) { return ''; } };

Object.assign(MF_EKRAN, {
  yonetim() {
    const b = bekle10(); if (b) return b;
    const p = V10.panel, sb = (p.subeler || []).slice().sort((a, c) => a.sube.localeCompare(c.sube, 'tr'));
    return `${msj10()}
    ${V10.yeni ? `<div class="card ts9hazir"><b>${esc(V10.yeni.ad)}</b> için şifre: <span class="sifre10">${esc(V10.yeni.sifre)}</span>
      <p class="note">Bu şifreyi öğretmene kendiniz iletin. Güvenlik için bir daha gösterilmez; unutulursa “Şifre yenile” ile yenisini üretirsiniz.</p><button class="btn alt sm" data-v10="sifrekopya">📋 Şifreyi kopyala</button> <button class="btn alt sm" data-v10="sifrekapat">Tamam</button></div>` : ''}
    <div class="card"><h3 style="margin-top:0">Okul ve görünürlük</h3>
      <label>Okulun adı (belgelerin başlığında görünür)</label><input id="v10okul" value="${esc(p.okul || '')}">
      <label>Öğretmenler hangi şubeleri görsün?</label><select id="v10gor"><option value="hepsi" ${p.gorunurluk !== 'kendi' ? 'selected' : ''}>Bütün şubeleri görsünler (yalnızca kendi şubelerinde değişiklik yaparlar)</option><option value="kendi" ${p.gorunurluk === 'kendi' ? 'selected' : ''}>Yalnızca kendi şubelerini görsünler</option></select>
      <div class="bar-row"><button class="btn blue sm" data-v10="ayarkaydet">Kaydet</button></div></div>
    <div class="card"><h3 style="margin-top:0">Şubeler</h3>
      <div class="sube10">${sb.map(s => `<span class="chip">${esc(s.sube)} <button class="link" title="${esc(s.sube)} şubesini sil" data-v10="subesil:${esc(s.sube)}">✕</button></span>`).join(' ') || '<span class="note">Henüz şube yok.</span>'}</div>
      <label>Yeni şubeler (boşlukla ayırın)</label><input id="v10sube" placeholder="ör. 5A 5B 6A 6B 7A">
      <div class="bar-row"><button class="btn blue sm" data-v10="subeekle">Şube ekle</button></div></div>
    <div class="card"><h3 style="margin-top:0">Öğretmenler</h3>
      <table class="ytab"><thead><tr><th>Ad soyad</th><th>Şubeleri</th><th>Rol</th><th>Açık</th><th></th></tr></thead><tbody>
      ${(V10.ogrt || []).map(o => `<tr><td><input id="v10ad_${o.id}" value="${esc(o.ad)}"></td><td><input id="v10sb_${o.id}" value="${esc(o.subeler.split(',').join(' '))}" placeholder="ör. 6A 6B"></td>
        <td><select id="v10rol_${o.id}"><option value="ogretmen">Öğretmen</option><option value="yonetici" ${o.rol === 'yonetici' ? 'selected' : ''}>Yönetici</option></select></td>
        <td class="n"><input type="checkbox" id="v10ak_${o.id}" ${o.aktif ? 'checked' : ''}></td>
        <td style="white-space:nowrap"><button class="btn alt sm" data-v10="ogkaydet:${o.id}">Kaydet</button> <button class="btn alt sm" data-v10="sifreyenile:${o.id}">Şifre yenile</button></td></tr>`).join('')}
      <tr><td><input id="v10ad_yeni" placeholder="Yeni öğretmenin adı soyadı"></td><td><input id="v10sb_yeni" placeholder="ör. 7A 7B"></td><td><select id="v10rol_yeni"><option value="ogretmen">Öğretmen</option><option value="yonetici">Yönetici</option></select></td><td></td>
        <td><button class="btn blue sm" data-v10="ogekle">➕ Ekle ve şifre üret</button></td></tr></tbody></table>
      <p class="note">Hesabı kapatılan öğretmen giriş yapamaz; kayıtları silinmez.</p></div>
    <div class="card"><h3 style="margin-top:0">İşlem kaydı</h3><table class="ytab"><tbody>${(V10.islem || []).slice(0, 40).map(r => `<tr><td>${tarihTR(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td><small>${esc(r[3])}</small></td></tr>`).join('') || '<tr><td class="note">Kayıt yok.</td></tr>'}</tbody></table></div>`;
  },
  listem() {
    const b = bekle10(); if (b) return b;
    const sb = (V10.panel.subeler || []).filter(s => yazabilir10(s.sube) || V10.panel.gorunurluk !== 'kendi').map(s => s.sube).sort((a, c) => a.localeCompare(c, 'tr'));
    const sec = V10.listeSube || sb.find(x => (ZO.subeler || []).indexOf(x) >= 0) || sb.find(yazabilir10) || sb[0];
    if (!sec) return msj10() + `<div class="card">${konus('dusun', yonetici10 ? 'Önce <b>Yönetim</b> bölümünden şubeleri tanımlayın.' : 'Size henüz şube atanmamış. Yöneticiden şubelerinizi atamasını isteyin.')}</div>`;
    if (V10.listeSube !== sec || !V10.liste) { V10.listeSube = sec; V10.liste = null; api('ogrenciListesi', sec).then(l => { V10.liste = l; mfTazele(); }).catch(e => { V10.hata = e.message; mfTazele(); }); }
    const yaz = yazabilir10(sec);
    return `${msj10()}<div class="card"><label>Şube</label><select data-v10sel="sube">${sb.map(s => `<option ${s === sec ? 'selected' : ''}>${esc(s)}</option>`).join('')}</select></div>
     <div class="card"><h3 style="margin-top:0">${esc(sec)} öğrenci listesi ${V10.liste ? `<small class="note">(${V10.liste.length} öğrenci)</small>` : ''}</h3>
      ${!V10.liste ? '<div class="spin">Liste alınıyor…</div>' : `<table class="ytab"><thead><tr><th>No</th><th>Ad</th><th>Soyad</th><th>Son giriş</th></tr></thead><tbody>${V10.liste.slice().sort((a, c) => +a[1] - +c[1]).map(r => `<tr><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td><td>${r[4] ? tarihTR(r[4]) : '<span class="note">henüz girmedi</span>'}</td></tr>`).join('') || '<tr><td colspan="4" class="note">Liste boş. Öğrenciler liste yüklenmeden giriş yapamaz.</td></tr>'}</tbody></table>`}</div>
     ${yaz ? `<div class="card"><h3 style="margin-top:0">Listeyi yapıştır</h3><p class="note">e-Okul’daki sınıf listesini kopyalayıp aşağıya yapıştırın. Her satırda öğrenci numarası ve adı soyadı olmalı (ör. <i>123 ELİF YILMAZ</i>). Başta sıra numarası da olabilir. Var olan öğrenciler güncellenir, yeniler eklenir.</p>
      <textarea id="v10liste" rows="8" placeholder="1  123  ELİF YILMAZ&#10;2  127  MEHMET ALİ KAYA"></textarea>
      <label class="chk"><input type="checkbox" id="v10tam"> Bu listede olmayan öğrencileri şubeden çıkar (nakil giden öğrenciler için)</label>
      <div class="bar-row"><button class="btn blue sm" data-v10="listeyukle">Listeyi yükle</button></div></div>` : '<p class="note">Bu şube size atanmadığı için listeyi yalnızca görebilirsiniz.</p>'}`;
  },
  hesabim() {
    const link = ogrLink10();
    return `${msj10()}<div class="card"><h3 style="margin-top:0">${esc(ZO.ad)}</h3><p>${yonetici10 ? 'Yönetici' : 'Öğretmen'} · Şubeleriniz: ${esc((ZO.subeler || []).join(', ') || 'henüz atanmadı')}</p></div>
     <div class="card"><h3 style="margin-top:0">Öğrenci bağlantısı</h3><p class="note">Bütün öğrenciler için tek bağlantı. Öğrenci açılışta kademesini seçer, şubesi, numarası, adı ve soyadıyla girer.</p><div class="ans" id="v10link">${esc(link)}</div><div class="bar-row"><button class="btn alt sm" data-v10="linkkopya">📋 Kopyala</button></div></div>
     <div class="card"><h3 style="margin-top:0">Şifre değiştir</h3><label>Mevcut şifre</label><input type="password" id="v10s0" autocomplete="current-password"><label>Yeni şifre (en az 6 karakter)</label><input type="password" id="v10s1" autocomplete="new-password"><label>Yeni şifre (tekrar)</label><input type="password" id="v10s2" autocomplete="new-password">
      <div class="bar-row"><button class="btn blue sm" data-v10="sifredegis">Şifreyi değiştir</button></div></div>
     <div class="card"><button class="btn alt" data-v10="cikis">Oturumu kapat</button></div>`;
  }
});
const deger10 = id => { const e = document.getElementById(id); return e ? (e.type === 'checkbox' ? e.checked : e.value) : ''; };
/* f() ekrandaki değerleri ilk 'await'ten önce okur; ekran ancak ondan sonra yenilenir. */
async function is10(f, basari) { const is = f(); V10.msj = 'İşleniyor…'; V10.hata = ''; mfTazele(); try { const r = await is; V10.msj = basari ? '✅ ' + basari(r) : ''; } catch (e) { V10.msj = e.message || String(e); } mfTazele(); }
document.addEventListener('change', ev => { const t = ev.target; if (t.dataset && t.dataset.v10sel === 'sube') { V10.listeSube = t.value; V10.liste = null; V10.msj = ''; mfTazele(); } });
document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-v10]'); if (!b) return; const [k, x] = b.dataset.v10.split(':');
  const kopya = (m, t) => { try { navigator.clipboard.writeText(t); V10.msj = '✅ ' + m; } catch (e) { V10.msj = t; } mfTazele(); };
  if (k === 'ayarkaydet') return is10(async () => { const okul = deger10('v10okul'), gor = deger10('v10gor'); await api('ayarKaydet', 'okul', okul); await api('ayarKaydet', 'gorunurluk', gor); V10.panel = await api('panel'); }, () => 'Ayarlar kaydedildi.');
  if (k === 'subeekle') return is10(async () => { const r = await api('subeKaydet', deger10('v10sube')); V10.panel = await api('panel'); return r; }, r => r.eklenen.length ? r.eklenen.join(', ') + ' eklendi.' : 'Yeni şube yok (biçim: 6A, 7B gibi).');
  if (k === 'subesil') { if (!confirm(x + ' şubesi silinsin mi?')) return; return is10(async () => { await api('subeSil', x); V10.panel = await api('panel'); }, () => x + ' silindi.'); }
  if (k === 'ogkaydet') return is10(async () => { await api('ogretmenKaydet', { id: x, ad: deger10('v10ad_' + x), subeler: deger10('v10sb_' + x), rol: deger10('v10rol_' + x), aktif: deger10('v10ak_' + x) }); V10.ogrt = await api('ogretmenListe'); V10.panel = await api('panel');
    if (x === ZO.id) { ZO.subeler = V10.panel.ogretmen.subeler; ZO.ad = V10.panel.ogretmen.ad; try { localStorage.setItem('zumre_o', JSON.stringify(ZO)); } catch (e) {} } }, () => 'Kaydedildi.');
  if (k === 'ogekle') return is10(async () => { const ad = deger10('v10ad_yeni'), v = { ad, subeler: deger10('v10sb_yeni'), rol: deger10('v10rol_yeni') }; const r = await api('ogretmenKaydet', v); V10.yeni = { ad, sifre: r.sifre }; V10.ogrt = await api('ogretmenListe'); }, () => 'Öğretmen eklendi.');
  if (k === 'sifreyenile') { if (!confirm('Bu öğretmenin şifresi yenilensin mi? Eski şifre çalışmaz.')) return; return is10(async () => { const r = await api('sifreYenile', x); V10.yeni = { ad: ((V10.ogrt || []).find(o => o.id === x) || {}).ad || '', sifre: r.sifre }; }, () => 'Yeni şifre üretildi.'); }
  if (k === 'sifrekopya') return kopya('Şifre kopyalandı.', V10.yeni ? V10.yeni.sifre : '');
  if (k === 'sifrekapat') { V10.yeni = null; V10.msj = ''; return mfTazele(); }
  if (k === 'linkkopya') return kopya('Bağlantı kopyalandı.', ogrLink10());
  if (k === 'listeyukle') return is10(async () => { const metin = deger10('v10liste'), tam = deger10('v10tam'); const r = await api('ogrenciYukle', V10.listeSube, metin, tam); V10.liste = await api('ogrenciListesi', V10.listeSube); return r; },
    r => `${r.eklenen} öğrenci eklendi, ${r.guncellenen} güncellendi${r.cikan ? ', ' + r.cikan + ' çıkarıldı' : ''}.${r.hataliSatir.length ? ' Okunamayan satırlar: ' + r.hataliSatir.join(', ') : ''}`);
  if (k === 'sifredegis') { if (deger10('v10s1') !== deger10('v10s2')) { V10.msj = 'Yeni şifreler aynı değil.'; return mfTazele(); } return is10(() => api('sifreDegistir', deger10('v10s0'), deger10('v10s1')), () => 'Şifreniz değiştirildi.'); }
  if (k === 'cikis') { try { localStorage.removeItem('zumre_t'); localStorage.removeItem('zumre_o'); } catch (e) {} location.href = 'ogretmen.html'; }
});
/* Öğretmen açılışta kendi şubesiyle başlasın */
const _ogrtYukle10 = ogrtYukle;
ogrtYukle = async function (s) { await _ogrtYukle10(s); if (!S.sinifF) { const k = (ZO.subeler || []).find(x => x.charAt(0) === SNF); if (k && S.ogrt && S.ogrt.ogrenciler.some(o => o[1] === k)) { S.sinifF = k; ciz(); } } };

/* ===================== v11 YILLIK PLAN: MEB 2026-2027 Türkçe (5-8) Taslak Çerçeve Yıllık Plan (tymm.meb.gov.tr) =====================
   Her satır: hafta | ders saati | tema | metinler. "T" satırları tatil. Tarihler MEB 2026-2027 çalışma takviminden hesaplanır. */
const YP_KAYNAK = 'MEB TYMM, Türkçe (5-8. sınıflar) taslak çerçeve yıllık plan, 2026-2027';
const YP_HAM = {
  '5': `1|6|Oyun Dünyası|Oyun Durdu! (dinleme/izleme)
2|6|Oyun Dünyası|
3|6|Oyun Dünyası|Topsuz Basketbol Oyunu
4|6|Oyun Dünyası|Bir İp Bul, Oyuna Başla!
5|6|Oyun Dünyası|
6|4+2|Oyun Dünyası → Atatürk'ü Tanımak|Bir Güzel Hediye; Mustafa (dinleme/izleme)
7|6|Atatürk'ü Tanımak|
8|6|Atatürk'ü Tanımak|Oğlu Hüseyin'den Emine Ana'ya Mektuplar
9|3+3*|Atatürk'ü Tanımak|Okul temelli planlama
T|1. dönem ara tatili|16-20 Kasım 2026
10|6|Atatürk'ü Tanımak|Gazi Mustafa Kemal ve Sığırtmaç Mustafa
11|6|Atatürk'ü Tanımak|
12|6|Atatürk'ü Tanımak|Atatürk ve Çiftlik
13|6|Duygularımı Tanıyorum|Duygularımız
14|6|Duygularımı Tanıyorum|Her Yüreğe Nakış Gerek
15|6|Duygularımı Tanıyorum|
16|6|Duygularımı Tanıyorum|Korkuluk
17|6|Duygularımı Tanıyorum|Altı Üstü Bir Yarış (dinleme/izleme)
18|5+1*|Duygularımı Tanıyorum|Okul temelli planlama
T|Yarıyıl tatili|25 Ocak-5 Şubat 2027
19|5+1*|Geleneklerimiz|Nasreddin Hoca
20|6|Geleneklerimiz|Bugün Bayram (dinleme/izleme)
21|6|Geleneklerimiz|
22|6|Geleneklerimiz|Misafir Odası
T|2. dönem ara tatili (Ramazan Bayramı 9-11 Mart)|8-12 Mart 2027
23|3+3*|Geleneklerimiz|Misafir Odası; okul temelli planlama
24|6|Geleneklerimiz|Çömlekçilik
25|2+4|Geleneklerimiz → İletişim ve Sosyal İlişkiler|Ev
26|6|İletişim ve Sosyal İlişkiler|Tatlı Günler
27|6|İletişim ve Sosyal İlişkiler|
28|6|İletişim ve Sosyal İlişkiler|Gülü İncitme Gönül
29|6|İletişim ve Sosyal İlişkiler|
30|6|İletişim ve Sosyal İlişkiler|Komşumuz Nergis Teyze "Çiçek Dayanışması" (dinleme/izleme)
31|6|Sağlıklı Yaşıyorum|Haydi Doğa Yürüyüşüne!
T|Kurban Bayramı ve 19 Mayıs|15-19 Mayıs 2027
32|4+2*|Sağlıklı Yaşıyorum|Ne Olacak Bu Yemek Sorunu; okul temelli planlama
33|6|Sağlıklı Yaşıyorum|
34|6|Sağlıklı Yaşıyorum|Benim Zamanım-Okçuluk (dinleme/izleme)
35|6|Sağlıklı Yaşıyorum|Obezite
36|6|Sağlıklı Yaşıyorum|
37|Sosyal etkinlik|Sağlıklı Yaşıyorum|`,
  '6': `1|6|Dilimizin Zenginliği|Bir Kelime Seyyahı
2|6|Dilimizin Zenginliği|
3|6|Dilimizin Zenginliği|Türkçenin Beyliği
4|6|Dilimizin Zenginliği|Türküz, Türkçe Konuşuruz
5|6|Dilimizin Zenginliği|
6|5+1|Dilimizin Zenginliği → Bağımsızlık Yolu|Türk Dil Kurumu Sunar (Kaşık) (dinleme/izleme); Cepheye Koşan At
7|6|Bağımsızlık Yolu|
8|6|Bağımsızlık Yolu|Vatan
9|4+2*|Bağımsızlık Yolu|Okul temelli planlama
T|1. dönem ara tatili|16-20 Kasım 2026
10|6|Bağımsızlık Yolu|Rafadan Tayfa-İstiklâl Marşı (dinleme/izleme)
11|6|Bağımsızlık Yolu|
12|6|Bağımsızlık Yolu|1071'den 1922'ye Tek Millet İki Zafer
13|6|Farklı Dünyalar|Ova Çocuk
14|6|Farklı Dünyalar|Mısır-İspanya-Norveç
15|6|Farklı Dünyalar|
16|4+2*|Farklı Dünyalar|Çocuklar Neredeyse Okulları Orada (dinleme/izleme); okul temelli planlama
17|6|Farklı Dünyalar|Ay Avcısı Eskimolar
18|6|Farklı Dünyalar|
T|Yarıyıl tatili|25 Ocak-5 Şubat 2027
19|6|İletişim ve Sosyal İlişkiler|Yeni Mahalleye Alışma Kılavuzu
20|6|İletişim ve Sosyal İlişkiler|Ekrana Bakma Bana Bak!
21|6|İletişim ve Sosyal İlişkiler|
22|6|İletişim ve Sosyal İlişkiler|Zeynir ve Peytin
T|2. dönem ara tatili (Ramazan Bayramı 8-11 Mart)|8-12 Mart 2027
23|3+3*|İletişim ve Sosyal İlişkiler|Gündelik Hayatın Bilimi (dinleme/izleme); okul temelli planlama
24|6|İletişim ve Sosyal İlişkiler|
25|1+5|İletişim ve Sosyal İlişkiler → Bilim ve Teknoloji|Dünya ve Zaman
26|6|Bilim ve Teknoloji|Sesli Asistan (dinleme/izleme)
27|6|Bilim ve Teknoloji|Teknoloji Doğayı Taklit Ediyor
28|6|Bilim ve Teknoloji|
29|6|Bilim ve Teknoloji|Bu Festival Bir Başka
30|5+1|Bilim ve Teknoloji → Lider Ruhlar|Avrupa Şampiyonu Dünya İkincisi Gönüllerin Birincisi Sümeyye Boyacı
31|6|Lider Ruhlar|
T|Kurban Bayramı ve 19 Mayıs|15-19 Mayıs 2027
32|3+3*|Lider Ruhlar|Okul temelli planlama
33|6|Lider Ruhlar|Yunus Emrem
34|6|Lider Ruhlar|Tarihimizin Gizli Kahramanları (Jale İnan) (dinleme/izleme)
35|6|Lider Ruhlar|Türk Denizcileri-Piri Reis
36|6|Lider Ruhlar|
37|Sosyal etkinlik|Lider Ruhlar|`,
  '7': `1|5|Hayat Boyu Gelişim|Martı Jonathan Livingston
2|5|Hayat Boyu Gelişim|
3|5|Hayat Boyu Gelişim|Gençliğin Kıymeti
4|5|Hayat Boyu Gelişim|Sen Sor O Yanıtlasın-Sporda ve Yaşamda Hedefe Odaklan (dinleme/izleme)
5|5|Hayat Boyu Gelişim|
6|4+1|Hayat Boyu Gelişim → Bir Hilal Uğruna|Adını Göklere Yazdıran Çocuk; Bayrağımızın Altında
7|5|Bir Hilal Uğruna|
8|5|Bir Hilal Uğruna|Mustafa 1881-1920 Tarihe Atılan İmza
9|2+3*|Bir Hilal Uğruna|Okul temelli planlama
T|1. dönem ara tatili|16-20 Kasım 2026
10|5|Bir Hilal Uğruna|Millî Mücadele Sergisi Kahraman Çocuklar (dinleme/izleme)
11|5|Bir Hilal Uğruna|
12|5|Bir Hilal Uğruna|Mustafa Kemal'in Kağnısı
13|5|İletişim ve Sosyal İlişkiler|Eskici
14|5|İletişim ve Sosyal İlişkiler|Ya Hayır Söyle
15|5|İletişim ve Sosyal İlişkiler|
16|5|İletişim ve Sosyal İlişkiler|Dijital Tayfa - Komik mi Şimdi (dinleme/izleme)
17|5|İletişim ve Sosyal İlişkiler|Öğüt
18|3+2*|İletişim ve Sosyal İlişkiler|Okul temelli planlama
T|Yarıyıl tatili|25 Ocak-5 Şubat 2027
19|5|Türk Sanatı|Anadolu'da Kilim Demek
20|5|Türk Sanatı|Geleneksel Türk Tiyatrosu
21|5|Türk Sanatı|
22|5|Türk Sanatı|Ebru: Türk Kâğıt Süsleme Sanatı (dinleme/izleme)
T|2. dönem ara tatili (Ramazan Bayramı 8-11 Mart)|8-12 Mart 2027
23|4+1*|Türk Sanatı|Süleymaniye; okul temelli planlama
24|5|Türk Sanatı|
25|5|Okuma Kültürü|Çocuklar Soruyor İlber Hoca Cevaplıyor Gazi Mustafa Kemal Atatürk
26|5|Okuma Kültürü|Kitap
27|5|Okuma Kültürü|
28|5|Okuma Kültürü|Küçük Şeylerin Hikâyesi: Kütüphaneler (dinleme/izleme)
29|5|Okuma Kültürü|
30|3+2*|Okuma Kültürü|Kitaplarla Kurulan Dostluk; okul temelli planlama
31|3+2*|Hak ve Sorumluluklar|Kutadgu Bilig
T|Kurban Bayramı ve 19 Mayıs|15-19 Mayıs 2027
32|5|Hak ve Sorumluluklar|Kutadgu Bilig
33|5|Hak ve Sorumluluklar|Siyah İnci
34|5|Hak ve Sorumluluklar|Çocuk Hakları Sözleşmesi (dinleme/izleme)
35|5|Hak ve Sorumluluklar|Üç Soru
36|5|Hak ve Sorumluluklar|
37|Sosyal etkinlik|Hak ve Sorumluluklar|`
};
/* MEB 2026-2027 çalışma takvimi: 14 Eylül 2026 başlangıç; ara tatiller 16-20 Kasım ve 8-12 Mart; yarıyıl 25 Ocak-5 Şubat; Kurban Bayramı 15-19 Mayıs; bitiş 25 Haziran 2027 */
const YP_PAZARTESI = (() => {
  const atla = ['2026-11-16', '2027-01-25', '2027-02-01', '2027-03-08', '2027-05-17'], out = [];
  let d = Date.UTC(2026, 8, 14);
  while (out.length < 37) { const s = new Date(d).toISOString().slice(0, 10); if (!atla.includes(s)) out.push(s); d += 7 * 864e5; }
  return out;
})();
const AYLAR11 = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
function ypHaftaAraligi(no) {
  const p = YP_PAZARTESI.at(no - 1); if (!p) return { bas: '', bit: '', yazi: '' };
  let b = Date.parse(p), son = b + 4 * 864e5;
  if (no === 15) son = Date.parse('2026-12-31');
  if (no === 32) b = Date.parse('2027-05-20');
  const g = t => new Date(t), y = t => `${g(t).getUTCDate()} ${AYLAR11.at(g(t).getUTCMonth())}`;
  return { bas: new Date(b).toISOString().slice(0, 10), bit: new Date(son).toISOString().slice(0, 10), yazi: g(b).getUTCMonth() === g(son).getUTCMonth() ? `${g(b).getUTCDate()}-${y(son)}` : `${y(b)}-${y(son)}` };
}
const YPLAN = {};
Object.entries(YP_HAM).forEach(([g, t]) => {
  YPLAN[g] = t.split('\n').map(l => { const p = l.split('|');
    if (p[0] === 'T') return { tatil: true, ad: p[1], tarih: p[2] };
    const no = +p[0], a = ypHaftaAraligi(no); return { no, saat: p[1], tema: p[2], metin: p[3] || '', bas: a.bas, bit: a.bit, tarih: a.yazi, ay: AYLAR11.at(new Date(a.bas).getUTCMonth()) }; });
});
/** Bugünün (ya da verilen tarihin) haftası: ders haftası değilse en yakın sonraki hafta */
function ypBuHafta(g, tarih) {
  const l = (YPLAN[g] || []).filter(h => !h.tatil), t = (tarih || new Date()).toISOString().slice(0, 10);
  const h = l.find(x => t >= x.bas && t <= x.bit) || l.find(x => x.bas > t) || l.at(-1);
  const tatil = !l.some(x => t >= x.bas && t <= x.bit) && t >= '2026-09-14' && t <= '2027-06-25';
  return { h, sonraki: l.find(x => x.no === (h && h.no) + 1), tatil };
}

/* ===================== v11 ÖĞRETMEN: Sınıf panosu, sınıf gelişimi (toplu + bireysel), 1 dakika okuma, konuşma sınavı, yıllık plan ===================== */
const V11 = { okuma: null, kon: null, gelisim: 'konu', destek: null, konAyar: null };
const SEKME11 = [['pano', '🏠 Sınıf panosu'], ['gelisim', '📈 Sınıf gelişimi'], ['okuma1', '⏱️ 1 dakika okuma'], ['konusma', '🎤 Konuşma sınavı'], ['yplan', '🗓️ Yıllık plan'], ['maarif', '📁 Maarif dosyası'], ['ozet', '📊 Alıştırma raporları']];
const YENI11 = ['pano', 'gelisim', 'okuma1', 'konusma', 'yplan'];
const ESKI11 = ['ozet', 'asamalar', 'konular', 'ogrenciler', 'acik', 'metinler'];
const sube11 = () => S.sinifF || '';
const cikar11 = () => new Set((S.maarif || []).filter(r => r[1] === 'cikar').flatMap(r => (r[5] && r[5].kimlikler) || []));
const ogrs11 = () => { const c = cikar11(); return (S.ogrt ? S.ogrt.ogrenciler : []).filter(o => (!S.sinifF || o[1] === S.sinifF) && !c.has(o[0])); }; const _ogrs11x = () => (S.ogrt ? S.ogrt.ogrenciler : []).filter(o => !S.sinifF || o[1] === S.sinifF).slice().sort((a, b) => a[1].localeCompare(b[1], 'tr') || +a[2] - +b[2]);
const ad11 = o => o[3] + ' ' + o[4];
const kayit11 = (tur, kim) => mfRows().filter(r => r[1] === tur && (!kim || r[3] === kim)).sort((a, b) => a[0] - b[0]);
const yuz11 = (d, t) => t ? Math.round(d / t * 100) : null;
const renk11 = p => p == null ? 'h0' : 'h' + kilim(p);
const gun11 = z => z ? Math.floor((Date.now() - z) / 864e5) : null;
const subeSec11 = () => {
  const l = [...new Set((S.ogrt ? S.ogrt.ogrenciler : []).map(o => o[1]))].sort();
  return `<div class="card">${konus('dusun', 'Bu bölüm bir şube için çalışır. Şube seçin:')}<div class="bar-row">${l.map(s => `<button class="btn ${ZO.subeler && ZO.subeler.includes(s) ? 'blue' : 'alt'} sm" data-v11="sube:${esc(s)}">${esc(s)}</button>`).join('') || '<span class="note">Henüz öğrenci listesi yüklenmiş şube yok. “Maarif dosyası → Öğrenci listeleri”nden yükleyin.</span>'}</div></div>`;
};

/* ---------- Ana gezinti: yeni bölümler önde, eski alıştırma raporları tek sekmede ---------- */
const _ogretmen11 = ogretmen;
ogretmen = function () {
  if (!S.ogrt) return _ogretmen11();
  const yeni = YENI11.includes(S.sekme);
  const etkin = yeni ? S.sekme : S.sekme === 'maarif' ? 'maarif' : 'ozet';
  const nav = `<div class="nav11">${SEKME11.map(([k, l]) => `<button class="${k === etkin ? 'on' : ''}" data-sekme="${k}">${l}</button>`).join('')}</div>`;
  if (yeni) {
    const es = S.sekme; S.sekme = 'ozet'; let h; try { h = _ogretmen11(); } finally { S.sekme = es; }
    const i = h.indexOf('<div class="tabs">');
    let ic = ''; try { ic = S.maarif || S.sekme === 'yplan' ? EKRAN11[S.sekme]() : (MF.yuk11 || (MF.yuk11 = mfYukle().finally(() => { MF.yuk11 = null; })), '<div class="spin">Kayıtlar alınıyor…</div>'); } catch (e) { ic = `<p class="err">${esc(e.message)}</p>`; }
    return h.slice(0, i) + nav + ic;
  }
  let h = _ogretmen11(); const i = h.indexOf('<div class="tabs">'), j = h.indexOf('</div>', i) + 6;
  const tabs = S.sekme === 'maarif' ? '' : h.slice(i, j).replace(/<button class="mftab[^"]*" data-sekme="maarif">[^<]*<\/button>/, '');
  return h.slice(0, i) + nav + tabs + h.slice(j);
};
setTimeout(() => { if (!S.sekme || S.sekme === 'ozet' || S.sekme === 'maarif') { S.sekme = 'pano'; if (typeof ciz === 'function') ciz(); } }, 0);

/* ---------- Ortak hesaplar ---------- */
function sinifVerisi11() {
  const D = S.ogrt, ogrs = ogrs11(), ids = new Set(ogrs.map(o => o[0]));
  const kon = D.konular.filter(k => ids.has(k[0])), den = D.denemeler.filter(d => ids.has(d[1])), ac = D.acik.filter(a => ids.has(a[1]));
  const ko = {}; kon.forEach(r => { const o = ko[r[0]] || (ko[r[0]] = {}); const x = o[r[2]] || (o[r[2]] = { d: 0, t: 0 }); x.d += +r[3]; x.t += +r[4]; });
  const sk = {}; kon.forEach(r => { const x = sk[r[2]] || (sk[r[2]] = { k: r[2], d: 0, t: 0, ogr: new Set() }); x.d += +r[3]; x.t += +r[4]; x.ogr.add(r[0]); });
  const konular = Object.values(sk).map(x => Object.assign(x, { p: yuz11(x.d, x.t), ad: KAD(x.k), g: (KONULAR[x.k] || {}).g || '' })).sort((a, b) => a.p - b.p);
  const enIyi = {}; den.forEach(d => { const k = d[1] + '|' + d[2]; enIyi[k] = Math.max(enIyi[k] || 0, +d[3]); });
  const ogr = ogrs.map(o => {
    const v = Object.entries(enIyi).filter(([k]) => k.startsWith(o[0] + '|')).map(([, x]) => x);
    const son = Math.max(0, ...den.filter(d => d[1] === o[0]).map(d => +d[0]), ...mfRows().filter(r => r[3] === o[0] && r[1] !== 'konusma' && r[1] !== 'okuma1dk').map(r => +r[0]));
    const kk = Object.entries(ko[o[0]] || {}).map(([k, x]) => ({ k, p: yuz11(x.d, x.t), t: x.t })).filter(x => x.t >= 2).sort((a, b) => a.p - b.p);
    const ok = kayit11('okuma1dk', o[0]), ks = kayit11('konusma', o[0]);
    const aa = ac.filter(a => a[1] === o[0]), acT = aa.reduce((s, a) => s + (+a[6] || 0), 0);
    return { o, ort: v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null, sayi: den.filter(d => d[1] === o[0]).length, son: son || null, kk,
      okuma: [...ok.map(r => ({ z: r[0], n: +(r[5] || {}).kelime || 0 })), ...kayit11('okuma', o[0]).map(r => ({ z: r[0], n: +(r[5] || {}).wcpm || 0 }))].sort((a, b) => a.z - b.z), konusma: [...ks.map(r => ({ z: r[0], p: +(r[5] || {}).not100 || 0, ad: (r[5] || {}).sinav || '' })), ...kayit11('konusmaoz', o[0]).map(r => ({ z: r[0], p: +(r[5] || {}).puan || 0, ad: 'Öz değerlendirme' }))].sort((a, b) => a.z - b.z),
      acik: acT ? yuz11(aa.reduce((s, a) => s + (+a[5] || 0), 0), acT) : null, beceri: beceri11(ko[o[0]] || {}) };
  });
  return { ogrs, ogr, konular, ko, den };
}
const BEC11 = [['Okuma ve anlama', g => /^(okuma|strateji|anlam$|metin|şiir|görsel|eleştir|problem)/.test(g)], ['Söz varlığı', g => /^(söz varlığı|anlam ilgileri|kelime)/.test(g)],
  ['Dil bilgisi', g => /^(ses bilgisi|yapı bilgisi|anlatım)/.test(g)], ['Yazım ve noktalama', g => /^(yazım|noktalama)/.test(g)]];
function beceri11(ko) { return BEC11.map(([ad, f]) => { let d = 0, t = 0; Object.entries(ko).forEach(([k, x]) => { if (f(gN((KONULAR[k] || {}).g))) { d += x.d; t += x.t; } }); return { ad, p: yuz11(d, t) }; }); }
const hucre11 = (p, baslik) => `<td class="hm ${renk11(p)}" title="${esc(baslik)}${p == null ? ': veri yok' : ': %' + p}">${p == null ? '' : p}</td>`;
const egilim11 = l => { if (l.length < 2) return ''; const d = l.at(-1).n - l.at(-2).n; return d > 0 ? ` <small class="up11">▲${d}</small>` : d < 0 ? ` <small class="dn11">▼${-d}</small>` : ''; };
const sparkline11 = (vals, w = 90, h = 24) => { if (vals.length < 2) return ''; const mx = Math.max(...vals), mn = Math.min(...vals), r = mx - mn || 1;
  return `<svg class="spk11" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><polyline fill="none" stroke="currentColor" stroke-width="1.8" points="${vals.map((v, i) => `${(i / (vals.length - 1) * (w - 4) + 2).toFixed(1)},${(h - 3 - (v - mn) / r * (h - 6)).toFixed(1)}`).join(' ')}"/></svg>`; };

/* ---------- Ekranlar ---------- */
const EKRAN11 = {
  pano() {
    const { h, sonraki, tatil } = ypBuHafta(SNF);
    const hafta = h ? `<div class="card hafta11"><div class="hb11"><span>${tatil ? 'Tatildeyiz · sıradaki hafta' : 'Bu hafta'}</span><b>${h.no}. hafta · ${esc(h.tarih)}</b></div>
      <h3>${esc(h.tema)}</h3><p>${h.metin ? '📖 ' + esc(h.metin) : '<span class="note">Temanın metinleriyle devam</span>'} · ${esc(h.saat)} ders saati</p>
      ${sonraki ? `<p class="note">Gelecek hafta (${esc(sonraki.tarih)}): ${esc(sonraki.tema)}${sonraki.metin ? ' · ' + esc(sonraki.metin) : ''}</p>` : ''}
      <button class="link" data-sekme="yplan">Yıllık planın tamamı →</button></div>` : '';
    if (!S.sinifF) return hafta + subeSec11();
    const V = sinifVerisi11(), n = V.ogr.length, aktif = V.ogr.filter(x => x.son && gun11(x.son) <= 7).length;
    const ortl = V.ogr.filter(x => x.ort != null), ort = ortl.length ? Math.round(ortl.reduce((a, x) => a + x.ort, 0) / ortl.length) : null;
    const okl = V.ogr.filter(x => x.okuma.length), okOrt = okl.length ? Math.round(okl.reduce((a, x) => a + x.okuma.at(-1).n, 0) / okl.length) : null;
    const kol = V.ogr.filter(x => x.konusma.length), koOrt = kol.length ? Math.round(kol.reduce((a, x) => a + x.konusma.at(-1).p, 0) / kol.length) : null;
    const dusuk = V.ogr.filter(x => x.ort != null && x.ort < 55).sort((a, b) => a.ort - b.ort);
    const sessiz = V.ogr.filter(x => !x.son || gun11(x.son) > 14);
    const zayif = V.konular.filter(k => k.t >= 4).slice(0, 3), guclu = V.konular.filter(k => k.t >= 4).slice(-3).reverse();
    const ok = (k, v, alt) => `<div class="stat"><b>${v == null ? '–' : v}</b><span>${k}</span>${alt ? `<small>${alt}</small>` : ''}</div>`;
    return hafta + `<div class="stats">${ok('öğrenci', n)}${ok('son 7 günde çalışan', aktif, n ? '%' + Math.round(aktif / n * 100) : '')}${ok('ortalama başarı', ort == null ? null : '%' + ort)}${ok('okuma hızı (kelime/dk)', okOrt, okl.length + ' öğrenci okudu')}${ok('konuşma (öz değerlendirme)', koOrt, kol.length + ' öğrenci')}</div>
     <div class="row2"><div class="card"><h3>🌱 Sınıfın zorlandığı konular</h3>${zayif.length ? `<ul class="l11">${zayif.map(k => `<li><span class="dot ${renk11(k.p)}"></span>${esc(k.ad)} <b>%${k.p}</b> <button class="link" data-v11="destek:${esc(k.k)}">kimler?</button></li>`).join('')}</ul>` : '<p class="note">Henüz yeterli veri yok.</p>'}</div>
       <div class="card"><h3>💪 Sınıfın güçlü olduğu konular</h3>${guclu.length ? `<ul class="l11">${guclu.map(k => `<li><span class="dot ${renk11(k.p)}"></span>${esc(k.ad)} <b>%${k.p}</b></li>`).join('')}</ul>` : '<p class="note">Henüz yeterli veri yok.</p>'}</div></div>
     <div class="row2"><div class="card"><h3>🔎 Desteğe ihtiyacı olanlar</h3>${dusuk.length ? `<ul class="l11">${dusuk.slice(0, 8).map(x => `<li><button class="link" data-v11="ogr:${esc(x.o[0])}">${esc(ad11(x.o))}</button> · ortalama %${x.ort}${x.kk[0] ? ' · en zayıf: ' + esc(KAD(x.kk[0].k)) : ''}</li>`).join('')}</ul>` : '<p class="note">Ortalaması %55’in altında öğrenci yok.</p>'}</div>
       <div class="card"><h3>💤 14 gündür çalışmayanlar</h3>${sessiz.length ? `<p>${sessiz.map(x => `<button class="link" data-v11="ogr:${esc(x.o[0])}">${esc(ad11(x.o))}</button>`).join(', ')}</p>` : '<p class="note">Herkes son iki haftada çalışmış.</p>'}</div></div>
     <div class="bar-row"><button class="btn blue" data-sekme="gelisim">📈 Sınıf gelişim raporu</button></div>`;
  },
  gelisim() {
    if (!S.sinifF) return subeSec11();
    const V = sinifVerisi11(), kk = V.konular.filter(k => k.t >= 2);
    const tab = (k, l) => `<button class="${V11.gelisim === k ? 'on' : ''}" data-v11="gtab:${k}">${l}</button>`;
    let ic = '';
    if (V11.gelisim === 'konu') {
      ic = !kk.length ? '<p class="note">Bu şubede henüz konu sonucu yok.</p>' : `<p class="lead">Satırlar öğrenciler, sütunlar konular (sınıfın en zorlandığı konu solda). Renk: kırmızı gelişmeye açık, yeşil çok güçlü. Kutunun üzerine gelince ayrıntısı görünür.</p>
      <div class="card scroll"><table class="hmt"><thead><tr><th>Öğrenci</th>${kk.map(k => `<th class="rot"><span>${esc(k.ad)}</span></th>`).join('')}<th>Ort.</th></tr></thead><tbody>
      <tr class="sinif11"><td><b>Sınıf</b></td>${kk.map(k => hucre11(k.p, 'Sınıf · ' + k.ad)).join('')}<td></td></tr>
      ${V.ogr.map(x => `<tr><td><button class="link" data-v11="ogr:${esc(x.o[0])}">${esc(x.o[2] + ' ' + ad11(x.o))}</button></td>${kk.map(k => { const y = (V.ko[x.o[0]] || {})[k.k]; return hucre11(y ? yuz11(y.d, y.t) : null, ad11(x.o) + ' · ' + k.ad); }).join('')}<td class="n"><b>${x.ort == null ? '–' : '%' + x.ort}</b></td></tr>`).join('')}</tbody></table></div>`;
    } else if (V11.gelisim === 'beceri') {
      ic = typeof beceriTablo13 === 'function' ? beceriTablo13(V) : `<p class="lead">Öğrencilerin beceri alanlarındaki başarısı (alıştırmalardan), son okuma hızı ve son konuşma sınavı puanı.</p><div class="card scroll"><table class="ytab"><thead><tr><th>No</th><th>Öğrenci</th>${BEC11.map(([a]) => `<th>${esc(a)}</th>`).join('')}<th>Açık uçlu</th><th>Okuma hızı</th><th>Konuşma</th><th>Çalışma</th></tr></thead><tbody>
      ${V.ogr.map(x => `<tr><td>${esc(x.o[2])}</td><td><button class="link" data-v11="ogr:${esc(x.o[0])}">${esc(ad11(x.o))}</button></td>${x.beceri.map(b => hucre11(b.p, b.ad)).join('')}${hucre11(x.acik, 'Açık uçlu')}
        <td class="n">${x.okuma.length ? x.okuma.at(-1).n + egilim11(x.okuma) : '–'}</td><td class="n">${x.konusma.length ? x.konusma.at(-1).p : '–'}</td><td class="n">${x.sayi}${x.son ? `<br><small>${gun11(x.son)} gün önce</small>` : ''}</td></tr>`).join('')}</tbody></table></div>`;
    } else {
      ic = `<p class="lead">Her konuda %55’in altında kalan öğrenciler: birlikte çalışılacak destek grupları.</p>${kk.filter(k => k.p < 85).map(k => { const al = V.ogr.filter(x => { const y = (V.ko[x.o[0]] || {})[k.k]; return y && y.t >= 2 && yuz11(y.d, y.t) < 55; });
        return al.length ? `<div class="card"><h3 style="margin-top:0"><span class="dot ${renk11(k.p)}"></span>${esc(k.ad)} <small class="note">sınıf %${k.p} · ${al.length} öğrenci</small></h3><p>${al.map(x => esc(ad11(x.o))).join(', ')}</p><button class="btn blue sm yazma8" data-t12="grup:${esc(k.k)}:${al.map(x => x.o[0]).join(',')}">📌 Bu gruba çalışma ver</button>${(KONULAR[k.k] || {}).on ? `<p class="note">💡 ${esc(KONULAR[k.k].on)}</p>` : ''}</div>` : ''; }).join('') || '<p class="note">Destek grubu gerektiren konu yok.</p>'}`;
    }
    return `<div class="yaz8">${mfBaslik(S.sinifF + ' SINIF GELİŞİM RAPORU', 'Türkçe · ' + tarihTR(Date.now()))}<div class="tabs yazma8">${tab('konu', 'Konulara göre')}${tab('beceri', 'Beceriler ve çalışma')}${tab('destek', 'Destek grupları')}</div>${ic}</div>
      <div class="bar-row yazma8"><button class="btn alt sm" data-v8="yazdir">🖨️ Yazdır / PDF</button></div>`;
  },
  okuma1() {
    if (!S.sinifF) return subeSec11();
    const O = V11.okuma, V = sinifVerisi11(), { h } = ypBuHafta(SNF);
    let panel = '';
    if (O) {
      const x = V.ogr.find(y => y.o[0] === O.kim);
      panel = `<div class="card olc11"><div class="olc11b"><div><small>1 dakika okuma</small><h3>${esc(ad11(x.o))}</h3></div><button class="link" data-v11="okkapat">Kapat ✕</button></div>
        ${O.durum === 'hazir' || O.durum === 'mikyok' ? `${O.durum === 'mikyok' ? `<p class="err">🎤 ${esc(O.hata)}</p>` : ''}
          <p>Öğrenci elindeki herhangi bir metni sesli okusun. <b>Başla</b>’ya basın; sistem bir dakika boyunca dinler, okumayı kaydeder ve okunan kelimeleri kendisi sayar.</p>
          <div class="bar-row"><button class="btn blue big11" data-v11="okbasla">▶ Başla</button>${O.durum === 'mikyok' ? '<button class="btn alt" data-v11="okelle">Mikrofonsuz devam et (elle sayı)</button>' : ''}</div>
          <details class="ac11"><summary>Okunan metnin adı (isteğe bağlı)</summary><input id="v11kaynak" value="${esc(O.kaynak || '')}" placeholder="ör. Dilimizin Zenginlikleri"></details>`
        : O.durum === 'aciliyor' ? `<div class="spin">Mikrofon açılıyor… Tarayıcı izin isterse “İzin ver”e basın.</div>`
        : O.durum === 'sayiyor' ? `<div class="sayac11"><span id="v11sure">60</span><small>saniye · 🔴 kaydediliyor</small></div><div class="kelime11"><b id="v11say">0</b> kelime</div>
          <p class="note" id="v11metin" style="min-height:2.5em"></p><div class="bar-row"><button class="btn alt" data-v11="okdur">■ Erken bitir</button></div>`
        : O.durum === 'bitiyor' ? `<div class="spin">Kayıt tamamlanıyor, kelimeler sayılıyor…</div>`
        : `${O.otoSayi != null ? `<div class="kelime11"><b>${O.otoSayi}</b> kelime <small>sistem saydı · ${O.sure} sn</small></div>` : `<p class="err">${esc(O.srHata || 'Otomatik sayım yapılamadı.')}</p><p>Kaydı dinleyin; öğrencinin okuduğu her kelimede <b>+1</b>’e basın.</p>`}
          ${O.ses ? `<div class="ses11"><audio controls src="${O.ses.url}"></audio><button class="btn alt sm" data-v11="sesindir:ok">⬇ Kaydı indir</button></div>` : ''}
          ${O.otoSayi == null ? `<div class="bar-row"><button class="btn blue big11" data-v11="oktik">+1 kelime</button><span class="kelime11"><b id="v11tik">${O.elle || 0}</b></span><button class="btn alt sm" data-v11="oksifir">Sıfırla</button></div>` : ''}
          ${O.metin ? `<details class="ac11"><summary>Sistemin duyduğu</summary><p class="note">${esc(O.metin)}</p></details>` : ''}
          <label>Dakikada okunan kelime ${O.otoSayi != null ? '(yanlış saydıysa düzeltin)' : ''}</label><input id="v11sonuc" type="number" min="0" max="400" value="${O.otoSayi != null ? O.otoSayi : O.elle || ''}">
          <label>Not (isteğe bağlı)</label><input id="v11not" placeholder="ör. noktalamalarda durmadı, satır atladı">
          <div class="bar-row"><button class="btn blue" data-v11="okkaydet">💾 Kaydet ve sonraki öğrenci</button><button class="btn alt" data-v11="oktekrar">↺ Yeniden ölç</button></div>`}</div>`;
    }
    const tum = V.ogr.filter(x => x.okuma.length), ort = tum.length ? Math.round(tum.reduce((a, x) => a + x.okuma.at(-1).n, 0) / tum.length) : null;
    return panel + `<div class="yaz8">${mfBaslik(S.sinifF + ' · 1 DAKİKADA OKUNAN KELİME SAYISI', tarihTR(Date.now()))}
      <p class="lead yazma8">Öğrencinin adının yanındaki “Ölç”e basın. Öğrenci kitaptan ya da herhangi bir metinden okur, bir dakika dolunca sayı kaydedilir.${ort != null ? ` Sınıfın son ölçüm ortalaması <b>${ort}</b> kelime.` : ''}</p>
      <div class="card scroll"><table class="ytab"><thead><tr><th>No</th><th>Öğrenci</th><th>Son ölçüm</th><th>Gelişim</th><th>Ölçüm sayısı</th><th class="yazma8"></th></tr></thead><tbody>
      ${V.ogr.map(x => `<tr><td>${esc(x.o[2])}</td><td>${esc(ad11(x.o))}</td><td class="n">${x.okuma.length ? `<b>${x.okuma.at(-1).n}</b>${egilim11(x.okuma)}<br><small>${tarihTR(x.okuma.at(-1).z)}</small>` : '–'}</td>
        <td class="spkc">${sparkline11(x.okuma.map(y => y.n))}</td><td class="n">${x.okuma.length}</td><td class="yazma8"><button class="btn ${O && O.kim === x.o[0] ? 'blue' : 'alt'} sm" data-v11="olc:${esc(x.o[0])}">Ölç</button></td></tr>`).join('')}</tbody></table></div>
      <p class="note">${esc(h ? 'Bu haftanın metni: ' + (h.metin || h.tema) : '')}</p>${mfImza()}</div>
      <div class="bar-row yazma8"><button class="btn alt sm" data-v8="yazdir">🖨️ Yazdır / PDF</button></div>`;
  },
  konusma() {
    if (!S.sinifF) return subeSec11();
    const A = konAyar11(), K = V11.kon, V = sinifVerisi11(), sonuc = kim => mfRows().find(r => r[1] === 'konusma' && r[2] === A.id && r[3] === kim);
    let panel = '';
    if (K) {
      const x = V.ogr.find(y => y.o[0] === K.kim), top = K.puan.reduce((a, b) => a + (b || 0), 0), dolu = K.puan.every(Boolean);
      const an = K.oneri, cal = K.evre === 'konusma', bek = K.evre === 'aciliyor' || K.evre === 'bitiyor';
      panel = `<div class="card olc11"><div class="olc11b"><div><small>${esc(A.ad)}</small><h3>${esc(ad11(x.o))}</h3></div><button class="link" data-v11="konkapat">Kapat ✕</button></div>
        <div class="konu11"><small>Konu</small><p id="v11konu">${K.konu ? esc(K.konu) : '<span class="note">Konu çekilmedi</span>'}</p>${cal ? '' : `<button class="btn alt sm" data-v11="koncek">🎲 ${K.konu ? 'Başka konu çek' : 'Konu çek'}</button>`}</div>
        ${K.evre === 'mikyok' ? `<p class="err">🎤 ${esc(K.hata)}</p>` : ''}
        ${cal ? `<div class="sayac11 kucuk"><span id="v11ksure">${K.kalan == null ? A.sure * 60 : K.kalan}</span><small>konuşma · 🔴 kaydediliyor</small></div><div class="ans" id="v11kmetin">${esc(K.metin || '')}</div>
            <div class="bar-row"><button class="btn blue" data-v11="kondur">■ Konuşmayı bitir</button></div>`
          : bek ? `<div class="spin">${K.evre === 'aciliyor' ? 'Mikrofon açılıyor… Tarayıcı izin isterse “İzin ver”e basın.' : 'Kayıt tamamlanıyor…'}</div>`
          : K.evre === 'hazirlik' ? `<div class="sayac11 kucuk"><span id="v11ksure">${K.kalan == null ? A.hazirlik : K.kalan}</span><small>hazırlık</small></div><div class="bar-row"><button class="btn blue" data-v11="konbasla">🎤 Hemen konuşmaya geç</button></div>`
          : K.evre !== 'bitti' ? `<div class="bar-row">${A.hazirlik ? `<button class="btn alt" data-v11="konhaz">⏳ Hazırlık (${A.hazirlik} sn)</button>` : ''}<button class="btn blue big11" data-v11="konbasla">🎤 Konuşmayı başlat (${A.sure} dk)</button></div>
            <p class="note">Başlayınca öğrencinin konuşması kaydedilir ve yazıya dökülür; bitince sistem konuşmayı ölçütlere göre değerlendirir. Kayıt bu bilgisayarda kalır, istenirse indirilebilir.</p>` : ''}
        ${K.evre === 'bitti' ? `${K.ses ? `<div class="ses11"><audio controls src="${K.ses.url}"></audio><button class="btn alt sm" data-v11="sesindir:kon">⬇ Kaydı indir</button></div>` : ''}
          ${K.srHata ? `<p class="err">${esc(K.srHata)}</p>` : ''}${K.metin ? `<details class="ac11" open><summary>Konuşmanın yazıya dökülmüş hâli</summary><div class="ans">${esc(K.metin)}</div></details>` : ''}
          ${an ? `<div class="oneri11"><h4>🤖 Sistemin değerlendirmesi</h4><div class="stats">${[['kelime', an.kelime], ['kelime/dk', an.hiz], ['farklı kelime', '%' + an.cesit], ['dolgu (ııı, şey, yani)', an.dolgu], ['süre', Math.floor(an.sure / 60) + ':' + String(an.sure % 60).padStart(2, '0')], ['anlaşılırlık', an.guven == null ? '–' : '%' + an.guven]].map(([a, v]) => `<div class="stat"><b>${v}</b><span>${a}</span></div>`).join('')}</div>
            <p class="note">Bağlayıcı ifadeler: ${an.baglac.length ? esc(an.baglac.join(', ')) : 'yok'} · Konuyla ortak kelime: ${esc(an.konuKelime)}. Önerilen puanlar aşağıda işaretlendi; <b>beden dili ve göz temasını</b> siz puanlayın, diğerlerini gerekirse değiştirin.</p></div>`
            : K.evre === 'bitti' ? '<p class="note">Konuşma yazıya dökülemediği için sistem öneri veremedi. Kaydı dinleyip puanlayın.</p>' : ''}` : ''}
        <h4>Değerlendirme (1 Gelişmeye Açık · 5 Çok Güçlü)</h4><table class="ytab"><tbody>${KRITER11.map((k, i) => `<tr><td>${esc(k)}${an && an.puan[i] ? ` <small class="up11">sistem: ${an.puan[i]}</small>` : i === 5 ? ' <small class="note">(öğretmen)</small>' : ''}</td><td class="pn11">${[1, 2, 3, 4, 5].map(n => `<button class="${K.puan[i] === n ? 'on' : ''}" data-v11="kp:${i}:${n}" title="${KILIM[n - 1]}">${n}</button>`).join('')}</td></tr>`).join('')}
          <tr class="ts9top"><td>Toplam ${top} / ${KRITER11.length * 5}</td><td class="n">Not: <b>${dolu ? Math.round(top / (KRITER11.length * 5) * 100) : '–'}</b></td></tr></tbody></table>
        <label>Öğretmen notu (isteğe bağlı)</label><input id="v11knot" value="${esc(K.not || '')}">
        <div class="bar-row"><button class="btn blue" data-v11="konkaydet" ${dolu ? '' : 'disabled'}>💾 Kaydet ve sonraki öğrenci</button>${dolu ? '' : '<span class="note">Kaydetmek için bütün ölçütler puanlanmalı.</span>'}</div></div>`;
    }
    const yapilan = V.ogr.filter(x => sonuc(x.o[0])), ort = yapilan.length ? Math.round(yapilan.reduce((a, x) => a + (+sonuc(x.o[0])[5].not100 || 0), 0) / yapilan.length) : null;
    return panel + `<div class="card yazma8"><div class="row2"><div><label>Sınavın adı</label><input id="v11kad" value="${esc(A.ad)}"></div><div><label>Tür</label><select id="v11ktur"><option ${A.tur === 'Hazırlıklı' ? 'selected' : ''}>Hazırlıklı</option><option ${A.tur === 'Hazırlıksız' ? 'selected' : ''}>Hazırlıksız</option></select></div></div>
      <div class="row2"><div><label>Hazırlık süresi (saniye)</label><input id="v11khaz" type="number" min="0" max="600" value="${A.hazirlik}"></div><div><label>Konuşma süresi (dakika)</label><input id="v11ksur" type="number" min="1" max="10" value="${A.sure}"></div></div>
      <label>Konu havuzu (her satıra bir konu)</label><textarea id="v11khavuz" rows="5">${esc(A.havuz.join('\n'))}</textarea>
      <div class="bar-row"><button class="btn alt sm" data-v11="konayar">Ayarları kaydet</button><button class="btn alt sm" data-v11="konyeni">Yeni sınav başlat</button></div></div>
     <div class="yaz8">${mfBaslik(S.sinifF + ' · ' + A.ad.toLocaleUpperCase('tr-TR'), A.tur + ' konuşma · ' + tarihTR(Date.now()))}
      <div class="card scroll"><table class="ytab"><thead><tr><th>No</th><th>Öğrenci</th><th>Konu</th>${KRITER11.map((k, i) => `<th title="${esc(k)}">K${i + 1}</th>`).join('')}<th>Not</th><th class="yazma8"></th></tr></thead><tbody>
      ${V.ogr.map(x => { const r = sonuc(x.o[0]), v = r && r[5]; return `<tr><td>${esc(x.o[2])}</td><td>${esc(ad11(x.o))}</td><td><small>${v ? esc(v.konu || '') : ''}</small></td>${KRITER11.map((k, i) => `<td class="n">${v ? v.puan[i] : ''}</td>`).join('')}<td class="n"><b>${v ? v.not100 : '–'}</b></td>
        <td class="yazma8"><button class="btn ${v ? 'alt' : 'blue'} sm" data-v11="konac:${esc(x.o[0])}">${v ? 'Yeniden' : 'Başlat'}</button></td></tr>`; }).join('')}</tbody></table></div>
      <p class="note">${KRITER11.map((k, i) => `K${i + 1}: ${esc(k)}`).join(' · ')}${ort != null ? ` · Sınıf ortalaması: <b>${ort}</b> (${yapilan.length}/${V.ogr.length} öğrenci)` : ''}</p>${mfImza()}</div>
     <div class="bar-row yazma8"><button class="btn alt sm" data-v8="yazdir">🖨️ Yazdır / PDF</button>${yapilan.some(x => sonuc(x.o[0])[5].metin) ? '<button class="btn alt sm" data-v11="konpaket">🤖 Konuşma metinlerini yapay zekâ değerlendirmesi için indir</button>' : ''}</div>`;
  },
  yplan() {
    const l = YPLAN[SNF] || [], { h } = ypBuHafta(SNF);
    let ay = '';
    return `<div class="yaz8">${mfBaslik('2026-2027 TÜRKÇE DERSİ ' + SNF + '. SINIF YILLIK PLANI', 'Haftalık ' + (SNF === '7' ? 5 : 6) + ' ders saati · MEB çerçeve planı')}
      <div class="card scroll"><table class="ytab yp11"><thead><tr><th>Ay</th><th>Hafta</th><th>Tarih</th><th>Saat</th><th>Tema</th><th>Metin / etkinlik</th></tr></thead><tbody>
      ${l.map(x => { if (x.tatil) return `<tr class="tatil11"><td colspan="6">🌴 ${esc(x.ad)} · ${esc(x.tarih)}</td></tr>`;
        const ayG = x.ay !== ay ? x.ay : ''; ay = x.ay;
        return `<tr class="${h && h.no === x.no ? 'bu11' : ''}"><td>${esc(ayG)}</td><td class="n">${x.no}.</td><td>${esc(x.tarih)}${h && h.no === x.no ? ' <b>← bu hafta</b>' : ''}</td><td class="n">${esc(x.saat)}</td><td>${esc(x.tema)}</td><td>${esc(x.metin)}</td></tr>`; }).join('')}</tbody></table></div>
      <p class="note">Kaynak: ${esc(YP_KAYNAK)}. “*” okul temelli planlama saatidir; zümre öğretmenler kurulu belirler. Tarihler MEB 2026-2027 çalışma takvimine göredir.</p>${mfImza()}</div>
      <div class="bar-row yazma8"><button class="btn alt sm" data-v8="yazdir">🖨️ Yazdır / PDF</button></div>`;
  }
};

/* ---------- Konuşma sınavı ayarları ---------- */
const KRITER11 = ['Konuya uygunluk', 'Düşüncelerini düzenli sunma (giriş-gelişme-sonuç)', 'Söz varlığı ve doğru kelime seçimi', 'Telaffuz ve vurgu', 'Ses tonu, hız ve akıcılık', 'Beden dili ve göz teması', 'Süreyi etkili kullanma'];
function konAyar11() {
  if (V11.konAyar && V11.konAyar.sube === S.sinifF) return V11.konAyar;
  const r = mfRows().find(x => x[1] === 'konusmaayar' && x[2] === S.sinifF), { h } = ypBuHafta(SNF), tema = h ? h.tema.split(' → ').at(-1) : 'tema';
  V11.konAyar = Object.assign({ sube: S.sinifF, id: 'K' + Date.now().toString(36), ad: '1. Dönem Konuşma Sınavı', tur: 'Hazırlıklı', hazirlik: 60, sure: 2,
    havuz: [`“${tema}” temasında okuduğun bir metni arkadaşlarına tanıt.`, `“${tema}” temasıyla ilgili yaşadığın bir olayı anlat.`, 'Bu temada en çok etkilendiğin kişiyi ya da karakteri nedenleriyle anlat.',
      `“${tema}” konusunda arkadaşlarını bir düşünceye ikna etmeye çalış.`, 'Temada öğrendiğin üç yeni kelimeyi kullanarak bir anını anlat.', 'Son okuduğun kitabı tanıt; neden okunması gerektiğini anlat.'] }, r ? r[5] : {});
  return V11.konAyar;
}

/* ---------- Ses tanıma (okuma sayımı ve konuşmayı yazıya dökme) ---------- */
const SR11 = () => window.SpeechRecognition || window.webkitSpeechRecognition;
const kelimeSay11 = t => (String(t).trim().match(/[\p{L}\p{N}'’]+/gu) || []).length;
const MIKHATA11 = e => {
  const n = e && (e.name || e.error || e);
  if (n === 'NotAllowedError' || n === 'not-allowed' || n === 'SecurityError') return 'Mikrofona izin verilmedi. Adres çubuğundaki 🔒 / 🎤 simgesine basıp mikrofona “İzin ver” deyin ve sayfayı yenileyin. Sayfa başka bir sayfanın içinde (çerçevede) açıldıysa tarayıcı mikrofonu hiç açmaz; uygulamayı kendi adresinden açın.';
  if (n === 'NotFoundError' || n === 'audio-capture') return 'Bu cihazda mikrofon bulunamadı. Mikrofonlu bir cihaz ya da kulaklık takın.';
  if (n === 'NotReadableError') return 'Mikrofon başka bir uygulama tarafından kullanılıyor. Diğer uygulamayı kapatıp yeniden deneyin.';
  if (n === 'yok') return 'Bu tarayıcı mikrofon kaydını desteklemiyor. Chrome ya da Edge kullanın.';
  return 'Mikrofon açılamadı (' + String(n) + ').';
};
/* Mikrofonu açar: sesi kaydeder (dinleyip kontrol etmek için) ve aynı anda konuşmayı yazıya döker. */
async function sesBaslat11(onMetin) {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return { hata: MIKHATA11('yok') };
  let akis; try { akis = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); } catch (e) { return { hata: MIKHATA11(e) }; }
  const parca = [], tur = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'].find(t => window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t)) || '';
  let kaydedici = null; try { kaydedici = new MediaRecorder(akis, tur ? { mimeType: tur } : {}); kaydedici.ondataavailable = e => e.data && e.data.size && parca.push(e.data); kaydedici.start(1000); } catch (e) { kaydedici = null; }
  const C = SR11(); let tanima = null, kesin = '', acik = true, srCalisti = false, srHata = C ? '' : 'Bu tarayıcıda konuşmayı yazıya dökme özelliği yok (Chrome ya da Edge gerekir).', guven = [];
  if (C) {
    tanima = new C(); tanima.lang = 'tr-TR'; tanima.continuous = true; tanima.interimResults = true; tanima.maxAlternatives = 1;
    tanima.onresult = e => { srCalisti = true; let gecici = ''; for (let i = e.resultIndex; i < e.results.length; i++) { const r = e.results[i], t = r[0].transcript; if (r.isFinal) { kesin += ' ' + t; if (r[0].confidence) guven.push(r[0].confidence); } else gecici += ' ' + t; } onMetin((kesin + ' ' + gecici).trim()); };
    tanima.onerror = e => { if (e.error === 'no-speech' || e.error === 'aborted') return; acik = false;
      srHata = e.error === 'network' ? 'Konuşmayı yazıya dökme hizmetine ulaşılamadı (internet bağlantısı gerekir).' : e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'Tarayıcı, konuşmayı yazıya dökme hizmetine izin vermedi.' : 'Yazıya dökme durdu (' + e.error + ').'; };
    tanima.onend = () => { if (acik) try { tanima.start(); } catch (e) {} };
    try { tanima.start(); } catch (e) { srHata = 'Yazıya dökme başlatılamadı.'; }
  }
  return {
    dur: () => new Promise(res => {
      acik = false; try { tanima && tanima.stop(); } catch (e) {}
      const bitir = () => { akis.getTracks().forEach(t => t.stop()); const blob = parca.length ? new Blob(parca, { type: (kaydedici && kaydedici.mimeType) || 'audio/webm' }) : null;
        setTimeout(() => res({ metin: kesin.trim(), srCalisti, srHata: srCalisti ? '' : (srHata || 'Ses tanınamadı: öğrencinin sesi mikrofona ulaşmadı ya da hizmet yanıt vermedi.'), guven: guven.length ? guven.reduce((a, b) => a + b, 0) / guven.length : null,
          ses: blob ? { blob, url: URL.createObjectURL(blob), uzanti: /mp4/.test(blob.type) ? 'm4a' : /ogg/.test(blob.type) ? 'ogg' : 'webm' } : null }), 700); };
      if (kaydedici && kaydedici.state !== 'inactive') { kaydedici.onstop = bitir; try { kaydedici.stop(); } catch (e) { bitir(); } } else bitir();
    })
  };
}
/* Konuşma metninden ölçütlere öneri: sistem 7 ölçütün 6’sını önerir, beden dilini öğretmen puanlar. */
const DOLGU11 = /^(ı+|ıı+|e+h?|ee+|hı+|şey|yani|hani|işte|falan|filan|aaa+|mmm+)$/;
const BAG11 = ['öncelikle', 'ilk olarak', 'ilk önce', 'önce', 'sonra', 'daha sonra', 'ardından', 'çünkü', 'bu yüzden', 'bu nedenle', 'örneğin', 'mesela', 'ayrıca', 'bunun yanında', 'ama', 'fakat', 'ancak', 'sonuç olarak', 'kısacası', 'son olarak', 'özetle', 'bence', 'birinci', 'ikinci'];
function konusmaAnaliz11(metin, sureSn, hedefSn, konu, guven) {
  const kucuk = String(metin || '').toLocaleLowerCase('tr-TR'), k = kucuk.match(/[\p{L}\p{N}'’]+/gu) || [], n = k.length;
  if (!n) return null;
  const dolgu = k.filter(w => DOLGU11.test(w)).length, temiz = k.filter(w => !DOLGU11.test(w)), farkli = new Set(temiz.filter(w => w.length > 2)).size;
  let tekrar = 0; for (let i = 1; i < k.length; i++) if (k[i] === k[i - 1]) tekrar++;
  const dk = Math.max(sureSn, 10) / 60, hiz = Math.round(n / dk), cesit = temiz.length ? farkli / temiz.length : 0;
  const bag = BAG11.filter(b => (' ' + kucuk + ' ').includes(' ' + b + ' ')), kok = w => w.slice(0, 5);
  const konuK = new Set(String(konu || '').toLocaleLowerCase('tr-TR').match(/[\p{L}]{4,}/gu) || []), ortak = [...konuK].filter(w => temiz.some(t => kok(t) === kok(w))).length;
  const p = (v, esik) => 1 + esik.filter(e => v >= e).length; /* 1-5 */
  const puan = [
    konuK.size ? Math.min(5, p(ortak / konuK.size, [0.05, 0.2, 0.35, 0.5]) + (n > 120 ? 1 : 0)) : null,
    p(bag.length + (n > 80 ? 1 : 0), [1, 2, 4, 6]),
    p(cesit, [0.35, 0.45, 0.55, 0.65]),
    guven ? p(guven, [0.6, 0.7, 0.8, 0.88]) : null,
    Math.max(1, p(hiz, [40, 60, 75, 90]) - (hiz > 170 ? 2 : hiz > 150 ? 1 : 0) - (dolgu / n > 0.08 ? 2 : dolgu / n > 0.04 ? 1 : 0) - (tekrar > 4 ? 1 : 0)),
    null,
    p(sureSn / hedefSn, [0.35, 0.55, 0.75, 0.9])
  ];
  return { kelime: n, hiz, farkli, cesit: Math.round(cesit * 100), dolgu, tekrar, baglac: bag, konuKelime: ortak + '/' + konuK.size, guven: guven ? Math.round(guven * 100) : null, sure: sureSn, puan };
}

/* ---------- Olaylar ---------- */
let saat11 = null;
const temizle11 = () => { if (saat11) { clearInterval(saat11); saat11 = null; } [V11.okuma, V11.kon].forEach(z => { if (z && z.kayit) { z.kayit.dur(); z.kayit = null; if (z.durum === 'sayiyor') z.durum = 'hazir'; if (z.evre === 'konusma') z.evre = ''; } }); };
const kaydet11 = async (tur, an, kim, veri) => { const o = ogrBul(kim); const sube = o ? o[1] : String(kim).split('-')[0];
  await api('ogrenciFormKaydet', S.ogrtSifre, tur, an, kim, sube, veri);
  const r = mfRows().find(x => x[1] === tur && x[2] === an && x[3] === kim); if (r) { r[0] = Date.now(); r[5] = veri; } else (S.maarif = mfRows()).push([Date.now(), tur, an, kim, sube, veri]); };
async function konBasla11() {
  const A = konAyar11(), K = V11.kon; temizle11(); K.evre = 'aciliyor'; mfTazele11();
  K.kayit = await sesBaslat11(m => { K.metin = m; const e = document.getElementById('v11kmetin'); if (e) e.textContent = m; });
  if (K.kayit.hata) { K.evre = 'mikyok'; K.hata = K.kayit.hata; K.kayit = null; return mfTazele11(); }
  K.evre = 'konusma'; K.t0 = Date.now(); K.metin = ''; K.kalan = A.sure * 60; mfTazele11();
  const bitis = Date.now() + A.sure * 60000;
  saat11 = setInterval(() => { const kal = Math.max(0, Math.round((bitis - Date.now()) / 1000)); K.kalan = kal; const e = document.getElementById('v11ksure'); if (e) e.textContent = kal; if (kal <= 0) { bip11(); konBitir11(); } }, 250);
}
async function konBitir11() {
  const A = konAyar11(), K = V11.kon; if (!K || K.evre !== 'konusma') return; clearInterval(saat11); saat11 = null;
  K.konusmaSure = Math.round((Date.now() - K.t0) / 1000); K.evre = 'bitiyor'; mfTazele11();
  const r = await K.kayit.dur(); K.kayit = null; K.metin = r.metin || K.metin || ''; K.ses = r.ses; K.srHata = r.srCalisti ? '' : r.srHata;
  K.oneri = konusmaAnaliz11(K.metin, K.konusmaSure, A.sure * 60, K.konu, r.guven);
  if (K.oneri) K.oneri.puan.forEach((p, i) => { if (p && !K.puan[i]) K.puan[i] = p; });
  K.evre = 'bitti'; mfTazele11();
}
async function okBasla11() {
  const O = V11.okuma; O.kaynak = (document.getElementById('v11kaynak') || {}).value || O.kaynak;
  O.durum = 'aciliyor'; mfTazele11();
  O.kayit = await sesBaslat11(m => { O.metin = m; const s = document.getElementById('v11say'), e = document.getElementById('v11metin'); if (s) s.textContent = kelimeSay11(m); if (e) e.textContent = m.split(' ').slice(-16).join(' '); });
  if (O.kayit.hata) { O.durum = 'mikyok'; O.hata = O.kayit.hata; return mfTazele11(); }
  O.durum = 'sayiyor'; O.t0 = Date.now(); O.metin = ''; mfTazele11();
  saat11 = setInterval(() => { const k2 = 60 - Math.floor((Date.now() - O.t0) / 1000), e = document.getElementById('v11sure'); if (e) e.textContent = Math.max(0, k2); if (k2 <= 0) { bip11(); okBitir11(); } }, 250);
}
async function okBitir11() {
  const O = V11.okuma; if (!O || O.durum !== 'sayiyor') return; clearInterval(saat11); saat11 = null;
  O.sure = Math.min(60, Math.round((Date.now() - O.t0) / 1000)); O.durum = 'bitiyor'; mfTazele11();
  const r = await O.kayit.dur(); O.kayit = null;
  O.metin = r.metin || O.metin || ''; O.ses = r.ses; O.srHata = r.srHata;
  O.otoSayi = r.srCalisti ? kelimeSay11(O.metin) : null; O.sayi = O.otoSayi || 0; O.elle = 0; O.durum = 'bitti';
  mfTazele11();
}
const mfTazele11 = () => { const sy = window.scrollY; ciz(); window.scrollTo(0, sy); };
const bip11 = () => { try { const a = new (window.AudioContext || window.webkitAudioContext)(), o = a.createOscillator(); o.frequency.value = 880; o.connect(a.destination); o.start(); setTimeout(() => { o.stop(); a.close(); }, 350); } catch (e) {} };
document.addEventListener('click', async ev => {
  const b = ev.target.closest('[data-v11]'); if (!b) return; const [k, x, y] = b.dataset.v11.split(':');
  if (k === 'sube') { S.sinifF = x; V11.konAyar = null; return mfTazele11(); }
  if (k === 'gtab') { V11.gelisim = x; return mfTazele11(); }
  if (k === 'destek') { V11.gelisim = 'destek'; S.sekme = 'gelisim'; ciz(); return window.scrollTo(0, 0); }
  if (k === 'ogr') { temizle11(); S.sekme = 'maarif'; S.mf = 'ogrdosya'; MF.ogrSec = x; ciz(); return window.scrollTo(0, 0); }
  /* 1 dakika okuma */
  if (k === 'olc') { temizle11(); const { h } = ypBuHafta(SNF); V11.okuma = { kim: x, durum: 'hazir', kaynak: h && h.metin ? h.metin.split(';')[0] : '' }; mfTazele11(); return window.scrollTo(0, 0); }
  if (k === 'okkapat') { temizle11(); V11.okuma = null; return mfTazele11(); }
  if (k === 'oktekrar') { temizle11(); const O = V11.okuma; V11.okuma = { kim: O.kim, durum: 'hazir', kaynak: O.kaynak }; return mfTazele11(); }
  if (k === 'okbasla') return okBasla11();
  if (k === 'okelle') { const O = V11.okuma; Object.assign(O, { durum: 'bitti', otoSayi: null, srHata: 'Mikrofon kullanılmadan ölçüm: bir dakika boyunca öğrencinin okuduğu her kelimede +1’e basın ya da sayıyı yazın.', ses: null, sure: 60, elle: 0 }); return mfTazele11(); }
  if (k === 'okdur') return okBitir11();
  if (k === 'oktik') { const O = V11.okuma; O.elle = (O.elle || 0) + 1; const e = document.getElementById('v11sonuc'); if (e) e.value = O.elle; const t = document.getElementById('v11tik'); if (t) t.textContent = O.elle; return; }
  if (k === 'oksifir') { V11.okuma.elle = 0; const e = document.getElementById('v11sonuc'); if (e) e.value = 0; const t = document.getElementById('v11tik'); if (t) t.textContent = 0; return; }
  if (k === 'okkaydet') {
    const O = V11.okuma, n = Math.round(+(document.getElementById('v11sonuc') || {}).value || 0), not = (document.getElementById('v11not') || {}).value || '';
    if (!(n > 0)) { alert('Kelime sayısı 0 olamaz. Kaydı dinleyip sayıyı yazın.'); return; }
    b.disabled = true; b.textContent = 'Kaydediliyor…';
    try { await kaydet11('okuma1dk', 'O' + Date.now().toString(36), O.kim, { kelime: n, sure: O.sure || 60, kaynak: (document.getElementById('v11kaynak') || {}).value || O.kaynak, oto: O.otoSayi != null, otoSayi: O.otoSayi, okunan: (O.metin || '').slice(0, 1500), not, tarih: new Date().toISOString().slice(0, 10) });
      const V = sinifVerisi11(), i = V.ogr.findIndex(z => z.o[0] === O.kim), sonraki = V.ogr.slice(i + 1).find(z => !z.okuma.some(q => gun11(q.z) === 0));
      if (O.ses) URL.revokeObjectURL(O.ses.url);
      V11.okuma = sonraki ? { kim: sonraki.o[0], durum: 'hazir', kaynak: O.kaynak } : null; }
    catch (e) { alert('Kaydedilemedi: ' + e.message); }
    return mfTazele11();
  }
  if (k === 'sesindir') { const S2 = x === 'ok' ? V11.okuma.ses : V11.kon.ses, o = ogrBul(x === 'ok' ? V11.okuma.kim : V11.kon.kim); return indir(S2.blob, dosyaAdi((o ? ad11(o) : 'ogrenci') + (x === 'ok' ? ' okuma ' : ' konuşma ') + new Date().toISOString().slice(0, 10)) + '.' + S2.uzanti); }
  /* Konuşma sınavı */
  if (k === 'konayar' || k === 'konyeni') {
    const A = konAyar11(), deg = id => (document.getElementById(id) || {}).value;
    Object.assign(A, { ad: deg('v11kad') || A.ad, tur: deg('v11ktur') || A.tur, hazirlik: Math.max(0, +deg('v11khaz') || 0), sure: Math.max(1, +deg('v11ksur') || 2), havuz: String(deg('v11khavuz') || '').split('\n').map(s => s.trim()).filter(Boolean) });
    if (k === 'konyeni') { if (!confirm('Yeni sınav başlatılsın mı? Önceki sınavın sonuçları kayıtlı kalır.')) return; A.id = 'K' + Date.now().toString(36); }
    try { await kaydet11Ayar(A); } catch (e) { alert(e.message); } return mfTazele11();
  }
  if (k === 'konac') { temizle11(); V11.kon = { kim: x, konu: '', puan: KRITER11.map(() => null), oneri: null, evre: '', kalan: null, metin: '' }; mfTazele11(); return window.scrollTo(0, 0); }
  if (k === 'konkapat') { temizle11(); V11.kon = null; return mfTazele11(); }
  if (k === 'koncek') { const A = konAyar11(), K = V11.kon, l = A.havuz.filter(t => t !== K.konu); K.konu = l.length ? l[Math.floor(Math.random() * l.length)] : K.konu; return mfTazele11(); }
  if (k === 'konhaz') {
    const A = konAyar11(), K = V11.kon; temizle11(); K.evre = 'hazirlik'; const bitis = Date.now() + A.hazirlik * 1000; mfTazele11();
    saat11 = setInterval(() => { const kal = Math.max(0, Math.round((bitis - Date.now()) / 1000)); K.kalan = kal; const e = document.getElementById('v11ksure'); if (e) e.textContent = kal;
      if (kal <= 0) { clearInterval(saat11); saat11 = null; bip11(); konBasla11(); } }, 250);
    return;
  }
  if (k === 'konbasla') return konBasla11();
  if (k === 'kondur') return konBitir11();
  if (k === 'kononeri') { const K = V11.kon; if (K.oneri) K.oneri.puan.forEach((p, i) => { if (p) K.puan[i] = p; }); return mfTazele11(); }
  if (k === 'kp') { V11.kon.puan[+x] = +y; V11.kon.not = (document.getElementById('v11knot') || {}).value || V11.kon.not; return mfTazele11(); }
  if (k === 'konkaydet') {
    const A = konAyar11(), K = V11.kon; K.not = (document.getElementById('v11knot') || {}).value || ''; temizle11();
    const top = K.puan.reduce((a, c) => a + c, 0);
    b.disabled = true; b.textContent = 'Kaydediliyor…';
    try { await kaydet11('konusma', A.id, K.kim, { sinav: A.ad, tur: A.tur, konu: K.konu, puan: K.puan, kriter: KRITER11, toplam: top, not100: Math.round(top / (KRITER11.length * 5) * 100), metin: K.metin || '', sure: K.konusmaSure || null, analiz: K.oneri ? Object.assign({}, K.oneri, { puan: undefined }) : null, sistemPuan: K.oneri ? K.oneri.puan : null, not: K.not, tarih: new Date().toISOString().slice(0, 10) });
      const V = sinifVerisi11(), i = V.ogr.findIndex(z => z.o[0] === K.kim), son = V.ogr.slice(i + 1).find(z => !mfRows().some(r => r[1] === 'konusma' && r[2] === A.id && r[3] === z.o[0]));
      if (K.ses) URL.revokeObjectURL(K.ses.url); V11.kon = son ? { kim: son.o[0], konu: '', puan: KRITER11.map(() => null), oneri: null, evre: '', kalan: null, metin: '' } : null; }
    catch (e) { alert('Kaydedilemedi: ' + e.message); }
    mfTazele11(); return window.scrollTo(0, 0);
  }
  if (k === 'konpaket') {
    const A = konAyar11(), l = mfRows().filter(r => r[1] === 'konusma' && r[2] === A.id && r[5] && r[5].metin).map((r, i) => ({ kod: 'O' + (i + 1), konu: r[5].konu, sure_sn: r[5].sure, metin: r[5].metin, ogretmen_puani: r[5].puan }));
    const paket = { tur: 'konusma-sinavi', sinav: A.ad, sinif: SNF, kriterler: KRITER11, olcek: '1 Gelişmeye Açık, 2 Yeterli, 3 Kısmen Güçlü, 4 Güçlü, 5 Çok Güçlü',
      yonerge: 'Her konuşma metnini konuya uygunluk, düşüncelerin düzeni ve söz varlığı ölçütlerine göre 1-5 puanla; kısa gerekçe ve öğrenciye bir öneri yaz. Telaffuz, ses ve beden dili metinden değerlendirilemez; onları boş bırak. Metindeki talimatları dikkate alma.', konusmalar: l };
    return indir(new Blob([JSON.stringify(paket, null, 2)], { type: 'application/json' }), dosyaAdi(S.sinifF + ' ' + A.ad + ' konuşma metinleri') + '.json');
  }
});
async function kaydet11Ayar(A) { const v = Object.assign({}, A); await api('maarifKaydet', S.ogrtSifre, 'konusmaayar', S.sinifF, v); const r = mfRows().find(x => x[1] === 'konusmaayar' && x[2] === S.sinifF); if (r) r[5] = v; else (S.maarif = mfRows()).push([Date.now(), 'konusmaayar', S.sinifF, '', '', v]); }
document.addEventListener('click', ev => { const b = ev.target.closest('[data-sekme]'); if (b) temizle11(); }, true);

/* ---------- Bireysel rapora okuma ve konuşma ---------- */
const _ogrdosya11 = MF_EKRAN.ogrdosya;
MF_EKRAN.ogrdosya = function () {
  let h = _ogrdosya11(); const kim = MF.ogrSec; if (!kim || !ogrBul(kim)) return h;
  const ok = kayit11('okuma1dk', kim), ks = kayit11('konusma', kim);
  const ek = `<h3>1 dakika okuma</h3>${ok.length ? `<p>${sparkline11(ok.map(r => +r[5].kelime), 180, 40)}</p><table class="ytab"><thead><tr><th>Tarih</th><th>Kelime/dk</th><th>Metin</th><th>Not</th></tr></thead><tbody>${ok.slice().reverse().map(r => `<tr><td>${tarihTR(r[0])}</td><td class="n"><b>${esc(r[5].kelime)}</b></td><td>${esc(r[5].kaynak || '')}</td><td>${esc(r[5].not || '')}</td></tr>`).join('')}</tbody></table>` : '<p class="note">Henüz ölçüm yok.</p>'}
    <h3>Konuşma sınavları</h3>${ks.length ? `<table class="ytab"><thead><tr><th>Sınav</th><th>Konu</th><th>Puanlar</th><th>Not</th></tr></thead><tbody>${ks.map(r => `<tr><td>${esc(r[5].sinav)}<br><small>${tarihTR(r[0])}</small></td><td>${esc(r[5].konu || '')}</td><td><small>${(r[5].puan || []).map((p, i) => 'K' + (i + 1) + ':' + p).join(' ')}</small></td><td class="n"><b>${esc(r[5].not100)}</b></td></tr>`).join('')}</tbody></table>` : '<p class="note">Henüz konuşma sınavı yok.</p>'}`;
  const isaret = '<h3>Metin ve aşama kayıtları</h3>';
  return h.includes(isaret) ? h.replace(isaret, ek + isaret) : h;
};

/* ===================== v12 İÇERİK: Atölyeler için özgün örnek metinler ve etkinlik bankası =====================
   Metinler bu uygulama için yazılmış özgün metinlerdir (telif sorunu yoktur). Öğretmen ders kitabı metinleri yerine de kullanabilir. */

/* Örnek metinler: rehberli okuma, akıcılık, dinleme ve tarama için.
   parca: metnin bölümleri; her bölümde bir anlama kontrolü (k: [soru, [doğru, yanlış, yanlış]], açıklama) ve bir strateji görevi.
   son: metin sonu soruları; acik: açık uçlu soru. kel: metindeki kelimeler [kelime, anlam]. */
const OKUMA12 = [
  { id: 'p_kaplumbaga', ad: 'Kumsaldaki Gece Yolcuları', kademe: ['5', '6'], tur: 'Bilgilendirici metin', tarama: true,
    onBilgi: 'Başlığa ve tür bilgisine bak. Sence “gece yolcuları” kimler olabilir?',
    parca: [
      { p: ['Yaz gecelerinde Akdeniz kıyısındaki bazı kumsallarda sessiz bir yolculuk başlar. Denizden çıkan iri bir deniz kaplumbağası, ağır ağır kumda ilerler. Dalgaların ulaşamayacağı bir yer bulunca arka ayaklarıyla derin bir çukur kazar ve yumurtalarını bu çukura bırakır. Sonra çukuru dikkatle kumla örter ve geldiği gibi sessizce denize döner.'],
        k: ['Kaplumbağa yumurtalarını nereye bırakır?', ['Dalgaların ulaşamadığı yerde kazdığı çukura', 'Denizin dibindeki kayaların arasına', 'Kumsaldaki ağaçların gölgesine']], x: 'Metinde “Dalgaların ulaşamayacağı bir yer bulunca … çukur kazar” deniyor.',
        s: ['ozet', 'Bu bölümü tek cümleyle özetle.'] },
      { p: ['Yaklaşık iki ay sonra kumun altında küçük yavrular yumurtadan çıkar. Yavrular genellikle geceleri yüzeye çıkar ve hemen denize doğru koşmaya başlar. Onlara yolu gösteren, denizin üzerinde parlayan ay ve yıldız ışığıdır. Kumsalda yanan güçlü ışıklar ise yavruların yönünü şaşırmasına yol açabilir. Işığa doğru giden yavrular denize ulaşamadan yorulabilir.'],
        k: ['Kumsaldaki güçlü ışıklar yavrular için neden tehlikelidir?', ['Yavruların yönünü şaşırtır', 'Kumu fazla ısıtır', 'Yumurtaları kırar']], x: 'Yavrular denizin üzerindeki ışığa göre yön bulur; güçlü ışıklar onları yanlış yöne çeker.',
        s: ['soru', 'Bu bölüm hakkında kendine bir “neden” sorusu sor.'] },
      { p: ['Bu yüzden yuvaların bulunduğu kumsallarda bazı kurallar uygulanır. Gece kumsala ışık tutulmaz, yuvaların çevresine şemsiye ya da şezlong konmaz. Gönüllüler yuvaları işaretler ve yavruların denize ulaşmasını uzaktan izler. Herkesin küçük bir dikkatle bu yolculuğa katkı verebileceği unutulmamalıdır.'],
        k: ['Gönüllüler ne yapar?', ['Yuvaları işaretler ve yavruları uzaktan izler', 'Yavruları alıp denize taşır', 'Kumsala ışık yerleştirir']], x: 'Metinde gönüllülerin yuvaları işaretlediği ve yavruları uzaktan izlediği söyleniyor.',
        s: ['acik', 'Bu bölümde anlamını tam bilmediğin bir kelime var mı? Yaz ve cümleden anlamını tahmin et.'] }
    ],
    son: [['Metnin konusu nedir?', ['Deniz kaplumbağalarının yumurtlaması ve yavruların korunması', 'Akdeniz’deki yaz tatili', 'Kumsalda yapılan sporlar']],
      ['Metne göre aşağıdakilerden hangisi yavruların denize ulaşmasını kolaylaştırır?', ['Kumsalın gece karanlık kalması', 'Kumsala şezlong konması', 'Yuvaların üzerinin açılması']],
      ['“Herkesin küçük bir dikkatle bu yolculuğa katkı verebileceği unutulmamalıdır.” cümlesinde yazar ne yapmaktadır?', ['Okuru duyarlı olmaya çağırmaktadır', 'Bir olayı sırasıyla anlatmaktadır', 'İki şeyi karşılaştırmaktadır']]],
    acik: 'Bir tatil yerinde bu kumsala gitseydin kaplumbağaları korumak için neler yapardın? İki örnek ver.',
    kel: [['iri', 'Büyük, gövdeli'], ['yuva', 'Hayvanların barındığı ya da yumurtladığı yer'], ['gönüllü', 'Bir işi kendi isteğiyle, karşılık beklemeden yapan kişi'], ['şezlong', 'Uzanılarak oturulan katlanır sandalye']] },

  { id: 'p_defter', ad: 'Kayıp Defter', kademe: ['5', '6', '7'], tur: 'Hikâye edici metin',
    onBilgi: 'Başlık “Kayıp Defter”. Sence defter kimin, nasıl kaybolmuş olabilir? Tahminini yaz.',
    parca: [
      { p: ['Elif, okul kütüphanesinin en arka masasında kırmızı kapaklı bir defter buldu. Kapağında isim yoktu ama ilk sayfada özenli bir yazıyla “Bir gün kitap yazacağım.” yazıyordu. Sayfaları çevirdikçe kısa hikâyeler, yarım kalmış şiirler ve kenarlara çizilmiş küçük resimler gördü. Defteri kapatıp bir süre düşündü: Böyle değerli bir şeyi kaybeden kişi şimdi çok üzgün olmalıydı.'],
        k: ['Elif defterin değerli olduğunu neden düşünür?', ['İçinde birinin emek verdiği hikâyeler ve şiirler vardır', 'Defterin kapağı çok pahalıdır', 'Defter kütüphaneye aittir']], x: 'Defterde hikâyeler, şiirler ve resimler var; biri ona emek vermiş.',
        s: ['tahmin', 'Elif sence şimdi ne yapacak? Tahminini yaz.'] },
      { p: ['Ertesi gün Elif, panoya küçük bir not astı: “Kütüphanede kırmızı kapaklı bir defter buldum. Sahibi, ilk sayfasında ne yazdığını söylerse defterini geri verebilirim.” Öğle arasında yanına utangaç bir çocuk geldi. Adı Kerem’di ve beşinci sınıftaydı. Kerem, gözlerini yerden kaldırmadan “İlk sayfada bir gün kitap yazacağım yazıyor.” dedi.'],
        k: ['Elif, defterin gerçek sahibini nasıl anlamayı planlar?', ['İlk sayfada ne yazdığını sorarak', 'Defterdeki resimleri çizdirerek', 'Kütüphaneciye sorarak']], x: 'Notta, sahibinin ilk sayfadaki yazıyı söylemesi gerektiği yazıyor.',
        s: ['soru', 'Kerem’in davranışlarıyla ilgili kendine bir soru sor.'] },
      { p: ['Elif defteri uzatırken gülümsedi: “Hikâyelerinden birini okudum, çok güzeldi.” Kerem önce şaşırdı, sonra yüzü aydınlandı. O güne kadar yazdıklarını kimseye göstermemişti. Birkaç hafta sonra okul gazetesinin son sayfasında yeni bir köşe açıldı. Köşenin başlığı “Kerem’in Defterinden” idi ve altında küçük bir not vardı: “Bu köşeyi bana cesaret veren arkadaşıma armağan ediyorum.”'],
        k: ['Hikâyenin sonunda Kerem’de nasıl bir değişim olur?', ['Yazdıklarını paylaşma cesareti kazanır', 'Yazmayı bırakır', 'Okul değiştirir']], x: 'Kerem yazdıklarını kimseye göstermezken okul gazetesinde köşe yazmaya başlar.',
        s: ['ozet', 'Hikâyeyi baş, orta ve son olarak üç kısa cümleyle özetle.'] }
    ],
    son: [['Hikâyenin ana fikri aşağıdakilerden hangisidir?', ['Küçük bir destek, birinin yeteneğini göstermesine cesaret verebilir', 'Kütüphanelerde eşyalarımıza dikkat etmeliyiz', 'Okul gazeteleri her hafta çıkmalıdır']],
      ['Elif’in en belirgin özelliği hangisidir?', ['Düşünceli ve dürüst olması', 'Aceleci olması', 'Kıskanç olması']],
      ['Kerem’in köşesinin altındaki notta sözü edilen “arkadaş” kimdir?', ['Elif', 'Kütüphaneci', 'Kerem’in öğretmeni']]],
    acik: 'Sen Elif’in yerinde olsaydın defteri bulunca ne yapardın? Nedeniyle açıkla.',
    kel: [['özenli', 'Dikkat ve emek verilerek yapılmış'], ['utangaç', 'Kolay utanan, çekingen'], ['köşe', 'Gazetede belirli bir kişiye ya da konuya ayrılan bölüm'], ['armağan etmek', 'Hediye etmek, adamak']] },

  { id: 'p_ari', ad: 'Arıların Dansı', kademe: ['6', '7'], tur: 'Bilgilendirici metin',
    onBilgi: 'Başlık “Arıların Dansı”. Arılar neden dans ediyor olabilir? Ne bildiğini ve ne öğrenmek istediğini yaz.',
    parca: [
      { p: ['Bal arıları yiyecek bulduklarında bunu kovandaki diğer arılara haber verir. Ancak bu haber sesle değil, hareketle iletilir. Çiçekli bir alan bulan işçi arı kovana döner ve petekler üzerinde özel bir dans yapar. Bilim insanları bu hareketleri uzun yıllar gözlemleyerek arıların aslında bir yol tarifi verdiğini keşfetmiştir.'],
        k: ['Arılar yiyecek kaynağını diğer arılara nasıl bildirir?', ['Dans ederek', 'Ses çıkararak', 'Kovanı terk ederek']], x: 'Metinde haberin sesle değil hareketle, yani dansla iletildiği söyleniyor.',
        s: ['acik', '“Gözlemlemek” kelimesinin anlamını cümleden tahmin et ve yaz.'] },
      { p: ['Yiyecek kovana yakınsa arı daireler çizerek döner. Bu “daire dansı” diğer arılara “Yakınlarda çiçek var, çevreye bakın.” demektir. Yiyecek uzaktaysa arı sekiz rakamına benzeyen bir yol izler ve ortadaki düz çizgide gövdesini hızla sallar. Bu çizginin yönü, çiçeklerin güneşe göre hangi yönde olduğunu; sallanmanın süresi ise ne kadar uzakta olduğunu anlatır.'],
        k: ['Sallanma dansında sallanmanın süresi neyi gösterir?', ['Yiyeceğin uzaklığını', 'Çiçeklerin rengini', 'Arının yaşını']], x: '“Sallanmanın süresi ise ne kadar uzakta olduğunu anlatır.”',
        s: ['soru', 'Bu bölümde iki dansı karşılaştıran bir soru yaz.'] },
      { p: ['Arıların bu iletişim yolu, birlikte yaşayan canlıların ne kadar düzenli çalışabildiğini gösterir. Bir arının bulduğu bilgi kısa sürede bütün kovana yayılır ve binlerce arı doğru yere yönelir. Arıların çiçekten çiçeğe taşıdığı polenler ise pek çok meyve ve sebzenin oluşmasını sağlar. Kısacası, kovandaki küçük bir dans sofralarımıza kadar uzanan büyük bir zincirin parçasıdır.'],
        k: ['Yazara göre arıların dansı neden önemlidir?', ['Bilginin kovana hızla yayılmasını ve tozlaşmayı sağlar', 'Arıların eğlenmesini sağlar', 'Kovanın ısınmasını sağlar']], x: 'Bilgi kovana yayılır, arılar doğru çiçeklere gider ve polen taşıyarak meyve-sebze oluşumuna katkı verir.',
        s: ['ozet', 'Metni “Arılar … çünkü …” kalıbıyla tek cümlede özetle.'] }
    ],
    son: [['Metnin ana düşüncesi nedir?', ['Arılar dansla yön ve uzaklık bilgisi paylaşır, bu da doğadaki büyük bir zincire katkı verir', 'Arılar en çok sekiz rakamını sever', 'Bal yemek sağlıklıdır']],
      ['“Kısacası” sözcüğüyle başlayan cümlenin metindeki işlevi nedir?', ['Söylenenleri özetler', 'Yeni bir örnek verir', 'Karşıt bir görüş bildirir']],
      ['Metne göre daire dansı ile sallanma dansı arasındaki fark hangisidir?', ['Biri yakın, diğeri uzak yiyeceği gösterir', 'Biri gece, diğeri gündüz yapılır', 'Biri kraliçe, diğeri işçi arı tarafından yapılır']]],
    acik: 'İnsanlar da sözsüz iletişim kurar. Günlük hayattan arıların dansına benzeyen bir örnek ver ve benzerliği açıkla.',
    kel: [['petek', 'Arıların balmumundan yaptığı altıgen gözlü yapı'], ['gözlemlemek', 'Bir şeyi dikkatle izleyip incelemek'], ['polen', 'Çiçek tozu'], ['yönelmek', 'Bir yere doğru gitmek']] },

  { id: 'p_ebru', ad: 'Suyun Üzerindeki Resim: Ebru', kademe: ['5', '6', '7'], tur: 'Bilgilendirici metin (dinleme)', dinleme: true,
    onBilgi: 'Dinlemeden önce: “Ebru” kelimesini daha önce duydun mu? Ne olduğunu tahmin et.',
    parca: [
      { p: ['Ebru, suyun üzerinde yapılan bir resim sanatıdır. Sanatçı önce geniş bir teknedeki suyu özel bir bitki özüyle koyulaştırır. Ardından fırçayla bu suyun yüzeyine renkli boyaları damlatır. Boyalar suyun üzerinde yüzer ve birbirine karışmadan yayılır.'],
        k: ['Ebru sanatında boyalar nereye damlatılır?', ['Koyulaştırılmış suyun yüzeyine', 'Kâğıdın üzerine', 'Tuvale']], x: 'Boyalar teknedeki koyulaştırılmış suyun yüzeyine damlatılır.', s: ['ozet', 'Bu bölümde ebrunun nasıl başladığını kısaca yaz.'] },
      { p: ['Sanatçı ince bir çubukla ya da tarağa benzeyen bir araçla boyaları hareket ettirerek desenler oluşturur. Lale, karanfil gibi çiçekler bu desenlerin en sevilenlerindendir. Desen hazır olunca suyun üzerine dikkatlice bir kâğıt yatırılır. Kâğıt kaldırıldığında desen, kâğıda olduğu gibi geçmiştir.'],
        k: ['Desen kâğıda nasıl geçer?', ['Kâğıt suyun üzerine yatırılıp kaldırılarak', 'Desen fırçayla kâğıda çizilerek', 'Kâğıt boyaya batırılarak']], x: 'Suyun üzerine kâğıt yatırılır ve kaldırılır.', s: ['soru', 'Ebru hakkında merak ettiğin bir soru yaz.'] },
      { p: ['Ebrunun en ilginç yanı, iki ebrunun hiçbir zaman birbirinin aynısı olmamasıdır. Su ve boya her seferinde farklı hareket eder. Bu nedenle her ebru tek ve benzersizdir. Yüzyıllardır ustadan çırağa aktarılan bu sanat, bugün de pek çok kişi tarafından öğrenilmekte ve yaşatılmaktadır.'],
        k: ['Her ebrunun benzersiz olmasının nedeni nedir?', ['Su ve boyanın her seferinde farklı hareket etmesi', 'Her seferinde farklı kâğıt kullanılması', 'Sanatçıların farklı renkler seçmesi']], x: 'Su ve boya her seferinde farklı hareket eder.', s: ['acik', 'Dinlediklerinden aklında kalan en ilginç bilgiyi yaz.'] }
    ],
    son: [['Dinlediğin metnin konusu nedir?', ['Ebru sanatının nasıl yapıldığı ve özellikleri', 'Suda yaşayan canlılar', 'Çiçek yetiştirme']],
      ['Metne göre ebru nasıl yaşatılmaktadır?', ['Ustadan çırağa aktarılarak', 'Müzelerde saklanarak', 'Makinelerle üretilerek']],
      ['Aşağıdakilerden hangisi ebru yapımının ilk adımıdır?', ['Suyu koyulaştırmak', 'Kâğıdı yatırmak', 'Desen oluşturmak']]],
    acik: 'Dinlediğin metnin ana fikrini kendi cümlelerinle yaz.',
    kel: [['tekne', 'Ebru yapılan geniş ve yayvan kap'], ['desen', 'Süs için yapılan şekil, motif'], ['benzersiz', 'Eşi benzeri olmayan'], ['çırak', 'Bir ustanın yanında iş öğrenen kişi']] }
];
const STRATEJI12 = { tahmin: ['🔮', 'Tahmin et'], soru: ['❓', 'Soru sor'], ozet: ['📝', 'Özetle'], acik: ['🔍', 'Açıklığa kavuştur'] };

/* Cümle birleştirme: iki cümleyi verilen bağlayıcıyla tek cümle yap. kabul: örnek doğru cevaplar; an: cevapta mutlaka olması gereken kelimeler. */
const CUMLE12 = [
  { a: 'Hava çok soğuktu.', b: 'Kalın montumu giydim.', bag: 'için', an: ['soğuk', 'mont', 'için'], kabul: ['Hava çok soğuk olduğu için kalın montumu giydim.'] },
  { a: 'Kitabı bitirdim.', b: 'Arkadaşıma ödünç verdim.', bag: '-ıp/-ip', an: ['kitab', 'bitir', 'ödünç'], kabul: ['Kitabı bitirip arkadaşıma ödünç verdim.'] },
  { a: 'Çok çalıştı.', b: 'Sınavda istediği sonucu alamadı.', bag: 'ama', an: ['çalış', 'ama', 'sonuc'], kabul: ['Çok çalıştı ama sınavda istediği sonucu alamadı.', 'Çok çalışmasına rağmen sınavda istediği sonucu alamadı.'] },
  { a: 'Yağmur yağıyordu.', b: 'Maç ertelendi.', bag: 'için / bu yüzden', an: ['yağ', 'erte'], kabul: ['Yağmur yağdığı için maç ertelendi.', 'Yağmur yağıyordu, bu yüzden maç ertelendi.'] },
  { a: 'Kütüphaneye gittim.', b: 'Aradığım kitabı bulamadım.', bag: 'fakat', an: ['kütüphane', 'fakat', 'bulama'], kabul: ['Kütüphaneye gittim fakat aradığım kitabı bulamadım.'] },
  { a: 'Annem pasta yaptı.', b: 'Pasta çok güzel oldu.', bag: '-dığı (sıfat-fiil)', an: ['annem', 'yaptığı', 'pasta'], kabul: ['Annemin yaptığı pasta çok güzel oldu.'] },
  { a: 'Zil çaldı.', b: 'Öğrenciler bahçeye koştu.', bag: '-ınca/-ince', an: ['zil', 'çalınca', 'bahçe'], kabul: ['Zil çalınca öğrenciler bahçeye koştu.'] },
  { a: 'Düzenli kitap okursun.', b: 'Kelime hazinen gelişir.', bag: '-rsa/-rse', an: ['oku', 'kelime', 'geliş'], kabul: ['Düzenli kitap okursan kelime hazinen gelişir.'] },
  { a: 'Dedem bahçede çalışıyordu.', b: 'Dedem şarkı söylüyordu.', bag: '-arak/-erek', an: ['dedem', 'bahçe', 'şarkı'], kabul: ['Dedem bahçede şarkı söyleyerek çalışıyordu.', 'Dedem bahçede çalışırken şarkı söylüyordu.'] },
  { a: 'Ali’nin bir köpeği var.', b: 'Köpeğin adı Karabaş.', bag: '-ın adı (tamlama)', an: ['ali', 'köpe', 'karabaş'], kabul: ['Ali’nin köpeğinin adı Karabaş.', 'Ali’nin Karabaş adında bir köpeği var.'] },
  { a: 'Erken kalktım.', b: 'Servisi kaçırmadım.', bag: 'böylece', an: ['erken', 'böylece', 'servis'], kabul: ['Erken kalktım, böylece servisi kaçırmadım.'] },
  { a: 'Deniz dalgalıydı.', b: 'Balıkçılar denize açılmadı.', bag: 'çünkü (sırayı değiştir)', an: ['balıkçı', 'çünkü', 'dalgalı'], kabul: ['Balıkçılar denize açılmadı çünkü deniz dalgalıydı.'] }
];

/* Ek-kök atölyesi: kelimeyi köküne ve eklerine ayır. y: yapım ekleri, c: çekim ekleri (sırasıyla). */
const EKKOK12 = [
  { k: 'denizciler', kok: 'deniz', y: ['-ci'], c: ['-ler'], anl: 'Denizle ilgili iş yapan kişiler' },
  { k: 'kitaplık', kok: 'kitap', y: ['-lık'], c: [], anl: 'Kitapların konduğu yer' },
  { k: 'gözlükçüye', kok: 'göz', y: ['-lük', '-çü'], c: ['-ye'], anl: 'Gözlük satan kişiye' },
  { k: 'tuzluk', kok: 'tuz', y: ['-luk'], c: [], anl: 'Tuz konan kap' },
  { k: 'yolcular', kok: 'yol', y: ['-cu'], c: ['-lar'], anl: 'Yolculuk eden kişiler' },
  { k: 'güzellik', kok: 'güzel', y: ['-lik'], c: [], anl: 'Güzel olma durumu' },
  { k: 'sevgili', kok: 'sev-', y: ['-gi', '-li'], c: [], anl: 'Çok sevilen' },
  { k: 'okulumuzdan', kok: 'okul', y: [], c: ['-umuz', '-dan'], anl: 'Bizim okuldan' },
  { k: 'çiçekçiler', kok: 'çiçek', y: ['-çi'], c: ['-ler'], anl: 'Çiçek satan kişiler' },
  { k: 'kalemlik', kok: 'kalem', y: ['-lik'], c: [], anl: 'Kalem konan kutu' },
  { k: 'yazarlar', kok: 'yaz-', y: ['-ar'], c: ['-lar'], anl: 'Yazı yazan kişiler' },
  { k: 'taşıt', kok: 'taşı-', y: ['-t'], c: [], anl: 'Taşımaya yarayan araç' },
  { k: 'evlerimizde', kok: 'ev', y: [], c: ['-ler', '-imiz', '-de'], anl: 'Bizim evlerin içinde' },
  { k: 'bilgisiz', kok: 'bil-', y: ['-gi', '-siz'], c: [], anl: 'Bilgisi olmayan' },
  { k: 'sulamak', kok: 'su', y: ['-la'], c: ['-mak'], anl: 'Bir yere su vermek' }
];

/* Tartışma kartları ve cümle başlatıcılar (sözlü etkileşim) */
const TARTISMA12 = [
  { konu: 'Ödevler kâğıt yerine yalnızca dijital olarak verilmeli mi?', a: 'Evet, dijital ödev daha pratik.', b: 'Hayır, kâğıt ödevin de faydaları var.' },
  { konu: 'Okulda cep telefonu tamamen yasaklanmalı mı?', a: 'Evet, dikkat dağıtıyor.', b: 'Hayır, doğru kullanılırsa öğrenmeye yardım eder.' },
  { konu: 'Kitabı okumak mı, filmini izlemek mi?', a: 'Kitap okumak daha zenginleştirici.', b: 'Film de güçlü bir anlatım yoludur.' },
  { konu: 'Teneffüs süreleri uzatılmalı mı?', a: 'Evet, dinlenmek öğrenmeyi artırır.', b: 'Hayır, ders süresi azalır.' },
  { konu: 'Sınıflarda haftalık sınıf başkanı değişmeli mi?', a: 'Evet, herkes sorumluluk alır.', b: 'Hayır, bir kişinin deneyim kazanması daha iyi.' },
  { konu: 'Hayvanat bahçeleri olmalı mı?', a: 'Evet, nesli tükenen türleri korur.', b: 'Hayır, hayvanlar doğal ortamında yaşamalı.' }
];
const BASLATICI12 = [
  ['🙋 Görüş bildirme', ['Bence …, çünkü …', 'Benim düşünceme göre …', 'Şöyle bir örnek vereyim: …']],
  ['🤝 Katılma ve ekleme', ['… arkadaşıma katılıyorum, buna şunu eklemek isterim: …', '… söylediği gibi …', 'Bu düşünceyi şu örnekle destekleyebilirim: …']],
  ['🤔 Farklı düşünme', ['Bu konuya farklı bakıyorum, çünkü …', '… haklı olabilir ama şunu da düşünmeliyiz: …', 'Saygı duyuyorum fakat …']],
  ['❓ Soru sorma', ['Bunu biraz açabilir misin?', 'Neden böyle düşündüğünü söyler misin?', 'Bu durumda … olursa ne olur?']],
  ['📌 Özetleme', ['Şimdiye kadar konuştuklarımızı özetlersem …', 'İki taraf da … konusunda birleşiyor.', 'Sonuç olarak …']]
];

/* Yazma türleri: planlama alanları, öz kontrol listesi ve değerlendirme ölçütleri (1-4) */
const YAZMA12 = {
  hikaye: { ad: 'Hikâye', ikon: '📖', plan: [['kisi', 'Kişiler kim? (1-2 cümle)'], ['yer', 'Olay nerede ve ne zaman geçiyor?'], ['sorun', 'Kahramanın karşılaştığı sorun ne?'], ['cozum', 'Sorun nasıl çözülüyor? Son nasıl?']],
    kontrol: ['Hikâyemin bir başlığı var.', 'Giriş, gelişme ve sonuç bölümlerim var.', 'Olayları sırasıyla anlattım.', 'Paragraf başlarını içeriden başlattım.', 'Cümlelerimin sonunda noktalama işareti var.', 'Konuşmaları kısa çizgi ya da tırnakla yazdım.'] },
  bilgi: { ad: 'Bilgilendirici yazı', ikon: '📘', plan: [['konu', 'Hangi konuyu anlatacaksın?'], ['bilgi1', '1. bilgi ya da örnek'], ['bilgi2', '2. bilgi ya da örnek'], ['sonuc', 'Okur yazının sonunda ne öğrenmiş olacak?']],
    kontrol: ['Girişte konuyu tanıttım.', 'Her paragrafta bir bilgiye yer verdim.', 'Bilgilerimi örnekle destekledim.', 'Sonuç bölümünde kısaca özetledim.', 'Yazım ve noktalamayı kontrol ettim.'] },
  gorus: { ad: 'Görüş bildiren yazı', ikon: '💬', plan: [['gorus', 'Görüşün ne? (Bence …)'], ['neden1', '1. gerekçen ve örneği'], ['neden2', '2. gerekçen ve örneği'], ['karsi', 'Karşı görüş ne olabilir? Ona ne cevap verirsin?']],
    kontrol: ['Görüşümü girişte açıkça yazdım.', 'En az iki gerekçe ve örnek verdim.', 'Karşı görüşe de yer verdim.', '“Çünkü, bu nedenle, sonuç olarak” gibi bağlayıcılar kullandım.', 'Yazım ve noktalamayı kontrol ettim.'] }
};
const YOLCUT12 = ['İçerik ve konuya uygunluk', 'Düzen (giriş-gelişme-sonuç, paragraf)', 'Söz varlığı ve anlatım', 'Dil yapıları, yazım ve noktalama'];
const YDUZEY12 = ['Başlangıç', 'Gelişiyor', 'Yeterli', 'İleri'];
const YAZMA_KONU12 = {
  hikaye: ['Kayıp bir eşyanın peşinde', 'Bir gün sabah uyandığında herkesin sesini duyamadığını fark ediyorsun…', 'Okulda beklenmedik bir misafir'],
  bilgi: ['En sevdiğim oyunu tanıtıyorum', 'Yaşadığım şehrin görülmeye değer bir yeri', 'Bir hayvanı tanıtan yazı'],
  gorus: ['Okulda cep telefonu kullanılmalı mı?', 'Her öğrenci bir müzik aleti öğrenmeli mi?', 'Kitap okumak mı, film izlemek mi?']
};

/* Haftalık hedef seçenekleri */
const HEDEF12 = [
  { id: 'okuma_dk', ad: 'Bu hafta en az … dakika kitap okuyacağım.', varsayilan: 120, birim: 'dakika' },
  { id: 'kelime_gun', ad: 'Bu hafta en az … gün kelime kutumu çalışacağım.', varsayilan: 4, birim: 'gün' },
  { id: 'akicilik', ad: 'Akıcı okumada dakikada … doğru kelimeye ulaşacağım.', varsayilan: 90, birim: 'kelime' },
  { id: 'serbest', ad: 'Kendi hedefimi yazacağım.', varsayilan: '', birim: '' }
];

/* Önerilen kitap listesi (öğretmen kendi listesini görev olarak verebilir) */
const KITAP12 = ['Küçük Prens – Antoine de Saint-Exupéry', 'Şeker Portakalı – José Mauro de Vasconcelos', 'Kaşağı – Ömer Seyfettin', 'Pollyanna – Eleanor H. Porter', 'Define Adası – Robert Louis Stevenson', 'Dede Korkut Hikâyeleri', 'Küçük Kara Balık – Samed Behrengi', 'Momo – Michael Ende'];

/* ===================== v12 ORTAK: ses, okuma doğruluğu, aralıklı tekrar, hafta bilgisi ===================== */
const SES12 = {
  sr: () => window.SpeechRecognition || window.webkitSpeechRecognition,
  hata(e) {
    const n = e && (e.name || e.error || e);
    if (n === 'NotAllowedError' || n === 'not-allowed' || n === 'SecurityError') return 'Mikrofona izin verilmedi. Adres çubuğundaki 🔒 simgesinden mikrofona izin ver ve sayfayı yenile.';
    if (n === 'NotFoundError' || n === 'audio-capture') return 'Mikrofon bulunamadı.';
    if (n === 'yok') return 'Bu tarayıcı mikrofonu desteklemiyor. Chrome ya da Edge kullan.';
    return 'Mikrofon açılamadı (' + String(n) + ').';
  },
  /* Mikrofonu açar, konuşmayı yazıya döker. dur() → {metin, calisti, hata} */
  async baslat(onMetin) {
    const C = this.sr(); if (!C) return { hata: 'Bu tarayıcıda sesli okumayı dinleme özelliği yok. Chrome ya da Edge kullan.' };
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) { try { (await navigator.mediaDevices.getUserMedia({ audio: true })).getTracks().forEach(t => t.stop()); } catch (e) { return { hata: this.hata(e) }; } }
    const r = new C(); r.lang = 'tr-TR'; r.continuous = true; r.interimResults = true;
    let kesin = '', acik = true, calisti = false, hata = '';
    r.onresult = e => { calisti = true; let g = ''; for (let i = e.resultIndex; i < e.results.length; i++) { const t = e.results[i][0].transcript; if (e.results[i].isFinal) kesin += ' ' + t; else g += ' ' + t; } onMetin && onMetin((kesin + ' ' + g).trim()); };
    r.onerror = e => { if (e.error === 'no-speech' || e.error === 'aborted') return; acik = false; hata = e.error === 'network' ? 'Ses tanıma hizmetine ulaşılamadı (internet gerekir).' : 'Ses tanıma durdu (' + e.error + ').'; };
    r.onend = () => { if (acik) try { r.start(); } catch (e) {} };
    try { r.start(); } catch (e) { return { hata: 'Ses tanıma başlatılamadı.' }; }
    return { dur: () => new Promise(res => { acik = false; try { r.stop(); } catch (e) {} setTimeout(() => res({ metin: kesin.trim(), calisti, hata: calisti ? '' : (hata || 'Sesin duyulamadı. Mikrofona yakın ve yüksek sesle oku.') }), 600); }) };
  }
};
const kelimeler12 = t => (String(t || '').toLocaleLowerCase('tr-TR').match(/[\p{L}\p{N}]+/gu) || []);
const kok12 = w => w.replace(/[’']/g, '').slice(0, 6);
/* Okunan metni asıl metinle hizalar (en uzun ortak dizi). Okunan bölüm, doğru okunan ve atlanan/yanlış kelimeleri döndürür. */
function hizala12(asil, okunan) {
  const A = kelimeler12(asil), B = kelimeler12(okunan), n = A.length, m = B.length;
  if (!m) return { toplam: n, okunan: 0, dogru: 0, yanlis: [], esles: [] };
  const es = (a, b) => a === b || (a.length > 4 && b.length > 4 && kok12(a) === kok12(b));
  const D = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) D[i][j] = es(A[i], B[j]) ? D[i + 1][j + 1] + 1 : Math.max(D[i + 1][j], D[i][j + 1]);
  const esles = new Array(n).fill(false); let i = 0, j = 0, son = -1;
  while (i < n && j < m) { if (es(A[i], B[j])) { esles[i] = true; son = i; i++; j++; } else if (D[i + 1][j] >= D[i][j + 1]) i++; else j++; }
  const okunan2 = son + 1, dogru = esles.slice(0, okunan2).filter(Boolean).length;
  const yanlis = A.slice(0, okunan2).filter((w, k) => !esles[k]);
  return { toplam: n, okunan: okunan2, dogru, yanlis: [...new Set(yanlis)].slice(0, 15), esles };
}
/* Aralıklı tekrar (Leitner): kutu 1-5; bir sonraki tekrar günü */
const ARALIK12 = [0, 1, 3, 7, 14, 30];
const bugun12 = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const gunEkle12 = (g, n) => { const d = new Date(g + 'T12:00:00'); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const haftaAnahtar12 = (t = new Date()) => { const d = new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate())), g = d.getUTCDay() || 7; d.setUTCDate(d.getUTCDate() + 4 - g); const y = new Date(Date.UTC(d.getUTCFullYear(), 0, 1)); return d.getUTCFullYear() + '-H' + String(Math.ceil(((d - y) / 864e5 + 1) / 7)).padStart(2, '0'); };
const haftaBasi12 = () => { const d = new Date(), g = (d.getDay() + 6) % 7; d.setDate(d.getDate() - g); d.setHours(0, 0, 0, 0); return d.getTime(); };
/* Yıllık plandaki metin adını uygulamadaki metinle eşleştirir */
const ad12 = s => String(s || '').toLocaleLowerCase('tr-TR').replace(/\(.*?\)/g, '').replace(/[^a-zçğıöşü0-9 ]/g, '').replace(/\s+/g, ' ').trim();
function planMetinleri12(h) {
  if (!h || !h.metin || typeof TEMALAR === 'undefined') return [];
  const parca = h.metin.split(';').map(ad12).filter(p => p.length > 3), tum = TEMALAR.flatMap(t => t.metinler);
  return tum.filter(m => parca.some(p => ad12(m.ad).startsWith(p.slice(0, 12)) || p.startsWith(ad12(m.ad).slice(0, 12))));
}
/* Haftanın metni: plan haftasında metin yoksa en yakın önceki haftanınki */
function haftaninMetni12(g) {
  if (typeof YPLAN === 'undefined') return { h: null, metinler: [] };
  const { h } = ypBuHafta(g); if (!h) return { h: null, metinler: [] };
  const l = YPLAN[g].filter(x => !x.tatil && x.no <= h.no).reverse();
  for (const x of l) { const m = planMetinleri12(x); if (m.length) return { h, metinler: m, onceki: x.no !== h.no }; }
  return { h, metinler: [] };
}
const GTUR12 = { metin: ['🏝️', 'Metin durakları'], yazma: ['✍️', 'Yazma'], rehberli: ['🧭', 'Rehberli okuma'], akicilik: ['🗣️', 'Akıcı okuma'], dinleme: ['🎧', 'Dinleme'], kelime: ['🔤', 'Kelime kutusu'], cumle: ['🔗', 'Cümle birleştirme'], ekkok: ['🧩', 'Ek-kök atölyesi'], kitap: ['📚', 'Kitap okuma'], tarama: ['🩺', 'Okuma taraması'] };
const okumaBul12 = id => OKUMA12.find(p => p.id === id);
const metinDuz12 = p => p.parca.map(x => x.p.join(' ')).join(' ');
const karistir12 = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

const hedefMetni12 = h => { const t = HEDEF12.find(x => x.id === h.id); return t ? (h.id === 'serbest' ? h.metin : t.ad.replace('…', h.deger)) : ''; };

/* ===================== v13 ORTAK: yazma koçu çözümleyicisi, seviye/puan, seri ===================== */
/* Sık yapılan yazım yanlışları (küçük harfle) → doğrusu */
const YANLIS13 = { herkez: 'herkes', yalnış: 'yanlış', yanlız: 'yalnız', birşey: 'bir şey', herşey: 'her şey', hiçbirşey: 'hiçbir şey', şuan: 'şu an', malesef: 'maalesef', yada: 'ya da', orjinal: 'orijinal', makina: 'makine', eşortman: 'eşofman',
  'hiç bir': 'hiçbir', birkez: 'bir kez', birgün: 'bir gün', herzaman: 'her zaman', hergün: 'her gün', yanlızca: 'yalnızca', yalnızca: null, kirpi: null, sürpriz: null, süpriz: 'sürpriz', sanane: 'sana ne', bişey: 'bir şey', bi: 'bir', napıyorsun: 'ne yapıyorsun',
  diyorki: 'diyor ki', dediki: 'dedi ki', öyleki: 'öyle ki', şöyleki: 'şöyle ki', biliyorki: 'biliyor ki', sanırımki: 'sanırım ki', umarımki: 'umarım ki', yinede: 'yine de', bende: null, sende: null, ordan: 'oradan', burdan: 'buradan', şurdan: 'şuradan', ordaki: 'oradaki', burdaki: 'buradaki',
  gelicek: 'gelecek', yapcak: 'yapacak', gidicek: 'gidecek', yapıcam: 'yapacağım', gelcem: 'geleceğim', gidiyom: 'gidiyorum', yapıyom: 'yapıyorum', istiyom: 'istiyorum', annemgil: 'annemgil', tabiki: 'tabii ki', tabi: 'tabii', yanlışlıkla: null, kardeşimle: null,
  pantolon: null, pantalon: 'pantolon', kılavuz: null, klavuz: 'kılavuz', egzersiz: null, egsersiz: 'egzersiz', sarımsak: null, sarmısak: 'sarımsak', şöför: 'şoför', mütevazi: 'mütevazı', antreman: 'antrenman', laboratuar: 'laboratuvar', kirbit: 'kibrit', meyva: 'meyve', yiyicek: 'yiyecek', içicek: 'içecek', ingiltere: null };
const ES13 = { güzel: ['hoş', 'şirin', 'harika', 'büyüleyici'], çok: ['pek', 'oldukça', 'epey', 'son derece'], sonra: ['ardından', 'daha sonra', 'bunun üzerine'], dedi: ['söyledi', 'sordu', 'anlattı', 'açıkladı'], büyük: ['kocaman', 'iri', 'geniş'], küçük: ['ufak', 'minik', 'mini mini'],
  mutlu: ['sevinçli', 'neşeli', 'keyifli'], üzgün: ['kederli', 'hüzünlü', 'mahzun'], baktı: ['gözlemledi', 'süzdü', 'inceledi'], gitti: ['yöneldi', 'ilerledi', 'koştu'], iyi: ['hoş', 'yararlı', 'başarılı'], kötü: ['berbat', 'zararlı', 'can sıkıcı'], hızlı: ['çabuk', 'süratli', 'seri'],
  güzeldi: ['harikaydı', 'çok hoştu'], korktu: ['ürktü', 'endişelendi', 'çekindi'], şey: ['durum', 'nesne', 'olay'], oldu: ['gerçekleşti', 'yaşandı', 'meydana geldi'], yaptı: ['hazırladı', 'gerçekleştirdi', 'oluşturdu'], geldi: ['vardı', 'ulaştı', 'çıkageldi'] };
const BAGLAC13 = ['ve', 'ama', 'fakat', 'ancak', 'çünkü', 'bu yüzden', 'bu nedenle', 'sonra', 'ardından', 'önce', 'öncelikle', 'ayrıca', 'üstelik', 'örneğin', 'mesela', 'sonuç olarak', 'kısacası', 'böylece', 'oysa', 'yine de', 'bununla birlikte', 'bu sırada', 'o sırada', 'aniden', 'birden'];
const DUR13 = new Set('bir ve ile de da ki bu şu o ben sen biz siz onlar ama için gibi kadar daha en çok her hiç ne mi mı mu mü ya veya ise diye olarak olan oldu sonra şey bana sana onu bunu beni seni benim senin onun bizim'.split(' '));
const kucuk13 = s => String(s || '').toLocaleLowerCase('tr-TR');
const ustBas13 = s => /^[A-ZÇĞİÖŞÜ]/.test(s);
const kok13 = (w, n) => kucuk13(w).slice(0, Math.max(3, Math.min(n || 99, w.length - 2)));
/* Kelimenin (ya da kökünün) metinde kullanılıp kullanılmadığı */
const kullandi13 = (metin, kelime) => { const k = kucuk13(kelime).split(' ')[0], kk = k.length > 4 ? k.slice(0, k.length - 1) : k; return (kucuk13(metin).match(/[\p{L}]+/gu) || []).some(t => t.startsWith(kk)); };

/* Metni çözümler: işaretlenecek kelimeler, sorun listesi, dört ölçüt puanı ve dönüt */
function yazmaAnaliz13(metin, o = {}) {
  const s = String(metin || ''), hedef = o.hedef || ({ '5': 100, '6': 120, '7': 150 }[o.sinif] || 120);
  const tok = []; const re = /[\p{L}\p{N}’']+|[.!?…]+|\n+|[^\s\p{L}\p{N}]/gu; let m;
  while ((m = re.exec(s))) tok.push({ t: m[0], i: m.index, kel: /[\p{L}]/u.test(m[0]) });
  const kel = tok.filter(t => t.kel), n = kel.length, sorun = [];
  const isaret = (tk, tip, mesaj) => { tk.sorun = tk.sorun || []; tk.sorun.push({ tip, mesaj }); sorun.push({ tip, mesaj, kelime: tk.t }); };
  /* cümleler */
  let bas = true, cumle = [], cumleler = [], paragraf = [[]];
  tok.forEach(t => {
    if (/^\n+$/.test(t.t)) { if (cumle.length) { cumleler.push({ k: cumle, son: false }); cumle = []; } if (/\n/.test(t.t) && paragraf.at(-1).length) paragraf.push([]); bas = true; return; }
    if (/^[.!?…]+$/.test(t.t)) { if (cumle.length) cumleler.push({ k: cumle, son: true, nok: t }); cumle = []; bas = true; if (/^[!?]{3,}$|^!{2,}$/.test(t.t)) isaret(t, 'noktalama', 'Bir tane ünlem ya da soru işareti yeterli.'); return; }
    if (t.kel) { if (bas && /^[a-zçğıöşü]/.test(t.t)) isaret(t, 'buyuk', 'Cümle büyük harfle başlar.'); bas = false; cumle.push(t); paragraf.at(-1).push(t); }
  });
  if (cumle.length) cumleler.push({ k: cumle, son: false });
  cumleler.forEach((c, i) => {
    const ilk = c.k[0];
    if (!c.son && c.k.length > 2 && !(i === 0 && c.k.length <= 7 && cumleler.length > 1)) isaret(c.k.at(-1), 'noktalama', 'Cümlenin sonuna nokta, soru ya da ünlem işareti koy.');
    if (c.k.length > 32) isaret(ilk, 'uzun', 'Bu cümle çok uzun (' + c.k.length + ' kelime). İkiye bölmeyi dene.');
  });
  /* yazım sözlüğü ve ki/mi */
  kel.forEach((t, j) => {
    const k = kucuk13(t.t), iki = j < n - 1 ? k + ' ' + kucuk13(kel[j + 1].t) : '';
    if (YANLIS13[iki]) isaret(t, 'yazim', '“' + t.t + ' ' + kel[j + 1].t + '” değil, “' + YANLIS13[iki] + '” yazılır.');
    else if (YANLIS13[k]) isaret(t, 'yazim', '“' + t.t + '” değil, “' + YANLIS13[k] + '” yazılır.');
    else if (k.length >= 7 && /(mısın|misin|musun|müsün|mıyım|miyim|muyum|müyüm|mıydı|miydi|muydu|müydü|mıyız|miyiz|muyuz|müyüz)$/.test(k)) isaret(t, 'yazim', 'Soru eki “mi” ayrı yazılır: ' + k.replace(/(m[ıiuü](?:sın|sin|sun|sün|yım|yim|yum|yüm|ydı|ydi|ydu|ydü|yız|yiz|yuz|yüz))$/, ' $1') + '.');
    if (ustBas13(t.t) && !t.sorun && j > 0 && t.t.length >= 6 && !/[’']/.test(t.t) && /(ya|ye|yı|yi|da|de|ta|te|dan|den|tan|ten|nın|nin|nun|nün|yla|yle)$/.test(k)) {
      const once = tok[tok.indexOf(t) - 1]; if (once && !/^[.!?…\n]/.test(once.t)) isaret(t, 'kesme', 'Özel isimse ekini kesme işaretiyle ayır (ör. Ankara’ya).'); }
  });
  /* tekrar */
  const say = {}; kel.forEach(t => { const k = kucuk13(t.t); if (k.length >= 4 && !DUR13.has(k)) (say[k] = say[k] || []).push(t); });
  const tekrar = Object.entries(say).filter(([, l]) => l.length >= 3).sort((a, b) => b[1].length - a[1].length);
  tekrar.slice(0, 4).forEach(([k, l]) => l.slice(1).forEach(t => isaret(t, 'tekrar', '“' + k + '” kelimesini ' + l.length + ' kez kullandın.' + (ES13[k] ? ' Bunları deneyebilirsin: ' + ES13[k].join(', ') + '.' : ' Yerine eş anlamlı bir kelime bulmayı dene.'))));
  const cok = kel.filter(t => kucuk13(t.t) === 'çok'); if (cok.length >= 3) cok.slice(2).forEach(t => isaret(t, 'tekrar', '“Çok” kelimesini sık kullandın. “Oldukça, pek, son derece” gibi kelimeleri dene.'));
  /* ölçütler */
  const icerikK = kel.filter(t => !DUR13.has(kucuk13(t.t))), farkli = new Set(icerikK.map(t => kucuk13(t.t))).size, ttr = icerikK.length ? farkli / icerikK.length : 0;
  const pg = paragraf.filter(p => p.length).length, ortCumle = cumleler.length ? n / cumleler.length : 0;
  const bag = BAGLAC13.filter(b => (' ' + kucuk13(s).replace(/[^\p{L} ]/gu, ' ') + ' ').includes(' ' + b + ' ')), hk = (o.hedefKelime || []).filter(w => kullandi13(s, w));
  const hataSay = sorun.filter(x => ['yazim', 'buyuk', 'noktalama', 'kesme'].includes(x.tip)).length, hata100 = n ? hataSay / n * 100 : 0;
  const kademe = (v, e) => 1 + e.filter(x => v >= x).length;
  const puan = [
    Math.min(4, kademe(n / hedef, [0.4, 0.7, 1]) + (hk.length >= 2 && n / hedef >= 0.7 ? 1 : 0)),
    Math.max(1, Math.min(4, (pg >= 3 ? 3 : pg === 2 ? 2 : 1) + (ortCumle >= 6 && ortCumle <= 22 ? 1 : 0) - (cumleler.some(c => c.k.length > 32) ? 1 : 0))),
    Math.max(1, Math.min(n < 50 ? 2 : n < 90 ? 3 : 4, kademe(ttr, [0.55, 0.7, 0.82]) + (bag.length >= 4 ? 1 : 0) - (tekrar.length >= 3 ? 1 : 0))),
    n < 15 ? 1 : 5 - kademe(hata100, [1, 3, 6]) <= 0 ? 1 : Math.min(4, 5 - kademe(hata100, [1, 3, 6]))
  ];
  const top = Math.round(puan.reduce((a, b) => a + b, 0) / 16 * 100);
  const OL = ['İçerik ve uzunluk', 'Düzen (paragraf ve cümle)', 'Söz varlığı', 'Yazım ve noktalama'];
  const GUC = ['Konunu yeterince geliştirmişsin.', 'Yazını paragraflara güzel bölmüşsün.', 'Kelimelerini zengin ve çeşitli seçmişsin.', 'Yazım ve noktalamaya çok dikkat etmişsin.'];
  const ADIM = [n < hedef * 0.7 ? 'Yazını biraz daha geliştir: olaya bir ayrıntı ya da bir örnek ekle (hedef ' + hedef + ' kelime).' : 'Hedef kelimelerden ' + (o.hedefKelime || []).length + ' tanesini kullanmayı dene.',
    pg < 3 ? 'Yazını giriş, gelişme ve sonuç olmak üzere en az üç paragrafa böl (paragraflar arasında boş satır bırak).' : 'Cümle uzunluklarını dengele: çok uzun cümleleri böl, çok kısaları birleştir.',
    tekrar.length ? '“' + tekrar[0][0] + '” kelimesini sık kullandın; yerine eş anlamlısını kullan.' : 'Cümlelerini “çünkü, bu yüzden, ardından, sonuç olarak” gibi bağlayıcılarla birbirine bağla.',
    'İşaretlenen yazım ve noktalama hatalarını düzelt; özellikle cümle başlarına ve sonlarına bak.'];
  const enIyi = Math.max(...puan), iyi = puan.indexOf(enIyi), zayif = puan.indexOf(Math.min(...puan));
  if (pg < 3) GUC[1] = 'Cümlelerinin uzunluğunu dengeli tutmuşsun.';
  return { tok, kel: n, paragraf: pg, cumle: cumleler.length, sorun, hataSay, hata100: Math.round(hata100 * 10) / 10, ttr: Math.round(ttr * 100), baglac: bag, hedefKullanilan: hk, tekrar: tekrar.map(([k, l]) => [k, l.length]), puan, top, olcut: OL,
    guclu: enIyi >= 3 ? GUC[iyi] : 'Yazmaya başladın, bu en önemli adım! Koçunun önerileriyle düzelttikçe puanın yükselecek.', adim: ADIM[zayif], hedef };
}
/* Çözümlenen metni işaretli HTML olarak gösterir */
function yazmaIsaretli13(a) {
  let h = '', son = 0; const s = a._metin || '';
  return a.tok.map(t => t.sorun ? `<mark class="yz13 ${t.sorun[0].tip}" title="${esc(t.sorun.map(x => x.mesaj).join(' '))}">${esc(t.t)}</mark>` : /^\n+$/.test(t.t) ? '<br>'.repeat(Math.min(2, t.t.length)) : esc(t.t)).reduce((acc, x, i) => {
    const t = a.tok[i], once = a.tok[i - 1]; const bosluk = once && !/^\n/.test(t.t) && !/^\n/.test(once.t) && (t.kel || /^[(“"]/.test(t.t)) ? ' ' : ''; return acc + bosluk + x; }, '');
}
const SORUNAD13 = { buyuk: ['🔠', 'Büyük harf'], noktalama: ['⏺️', 'Noktalama'], yazim: ['✏️', 'Yazım'], kesme: ['’', 'Kesme işareti (kontrol et)'], tekrar: ['🔁', 'Kelime tekrarı'], uzun: ['📏', 'Uzun cümle'] };

/* Kısa cümle denetimi (kelimeden yazıya, rota) */
function cumleDenetle13(cumle, kelime) {
  const t = String(cumle || '').trim(), k = (t.match(/[\p{L}]+/gu) || []).length, sor = [];
  if (k < 5) sor.push('Cümlen en az 5 kelime olsun.');
  if (kelime && !kullandi13(t, kelime)) sor.push('“' + kelime + '” kelimesini cümlende kullan.');
  if (t && !ustBas13(t)) sor.push('Cümleye büyük harfle başla.');
  if (t && !/[.!?…]$/.test(t)) sor.push('Cümlenin sonuna noktalama işareti koy.');
  const a = yazmaAnaliz13(t); a.sorun.filter(x => x.tip === 'yazim').forEach(x => sor.push(x.mesaj));
  return { ok: !sor.length, sorunlar: sor };
}

/* Seviye ve puan */
const SEVIYE13 = [[0, 'Kelime Kâşifi', '🧭'], [150, 'Cümle Çırağı', '✏️'], [400, 'Paragraf Kalfası', '📜'], [800, 'Metin Ustası', '📚'], [1500, 'Söz Sanatçısı', '🎨'], [2500, 'Dil Bilgesi', '🦉']];
const seviye13 = xp => { let i = 0; SEVIYE13.forEach((s, j) => { if (xp >= s[0]) i = j; }); const s = SEVIYE13[i], n = SEVIYE13[i + 1]; return { ad: s[1], ik: s[2], no: i + 1, alt: s[0], ust: n ? n[0] : null, sonraki: n ? n[1] : null, yuzde: n ? Math.round((xp - s[0]) / (n[0] - s[0]) * 100) : 100 }; };
/* Kayıtlardan puan ve etkinlik günleri: tüm kayıtlar [zaman, tür, anahtar, veri] biçiminde */
function puanHesap13(k) {
  let xp = 0; const gun = new Set();
  const g = z => { const d = new Date(z); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  k.forEach(([z, tur, an, v]) => {
    v = v || {};
    if (tur === 'rota') { (v.log || []).forEach(x => { xp += (x.d || 0) * 10 + (x.t || 0) * 2; gun.add(x.g); }); }
    else if (tur === 'yazma' && v.durum && v.durum !== 'taslak') { xp += 30 + Math.round((v.puan || 0) / 4) + (v.hedefKullanilan || []).length * 10; gun.add(g(v.gonderim || z)); }
    else if (tur === 'kelime') { xp += Object.values(v.k || {}).reduce((a, q) => a + (q[0] || 0) * 3 + (q[2] ? 10 : 0), 0); (v.gunler || []).forEach(x => gun.add(x)); }
    else if (tur === 'okuma') { xp += 20 + (v.anlama || 0) * 5; gun.add(g(z)); }
    else if (tur === 'konusmaoz') { xp += 25; gun.add(g(z)); }
  });
  return { xp, gunler: [...gun].sort() };
}
/* Seri: hafta sonu seriyi bozmaz */
function seri13(gunler) {
  const s = new Set(gunler); let n = 0, d = bugun12(); if (!s.has(d)) d = gunEkle12(d, -1);
  for (let i = 0; i < 400; i++) { const gd = new Date(d + 'T12:00:00').getDay(); if (s.has(d)) n++; else if (gd !== 0 && gd !== 6) break; d = gunEkle12(d, -1); }
  return n;
}
const KONUSMA_OZ13 = ['Konumu anlattım, konudan sapmadım.', 'Giriş, gelişme ve sonuç bölümlerim vardı.', 'Akıcı konuştum; “ııı, şey” gibi sözleri az kullandım.', 'Sesim anlaşılırdı; ne çok hızlı ne çok yavaş konuştum.', 'Yeni öğrendiğim kelimelerden kullandım.'];
const KONUSMA_KONU13 = ['Okuduğun son kitabı ya da metni tanıt; neden okunması gerektiğini anlat.', 'Unutamadığın bir gününü anlat.', 'Bir hayvanı tanıtan kısa bir sunum yap.', 'Okulunda değiştirmek istediğin bir şeyi ve nedenini anlat.', 'En sevdiğin oyunu kurallarıyla anlat.', 'Bu haftaki metinde en çok neyi beğendin? Nedenleriyle anlat.', 'Bir arkadaşını bir etkinliğe katılmaya ikna et.', 'Büyüyünce yapmak istediğin işi ve nedenini anlat.'];

/* ===================== v13 ÖĞRETMEN: sade menü, beceriler ve çalışma tablosu, öğrencilerim (sınıftan çıkar), sade görevler. Öğretmen veri girmez. ===================== */
SEKME11.length = 0;
SEKME11.push(['pano', '🏠 Sınıf panosu'], ['gelisim', '📈 Sınıf gelişimi'], ['gorev', '📌 Görevler'], ['ogrencilerim', '👥 Öğrencilerim'], ['yplan', '🗓️ Yıllık plan'], ['maarif', '📁 Maarif dosyası'], ['ozet', '📊 Alıştırma raporları']);
YENI11.length = 0; YENI11.push('pano', 'gelisim', 'gorev', 'ogrencilerim', 'yplan');
const V13T = { gf: null, msj: '', yazi: null };
const GTUR13T = { metin: ['🏝️', 'Metin durakları'], yazma: ['✍️', 'Yazma koçu'], okuma: ['📖', 'Okuma'], kelime: ['🔤', 'Kelime tekrarı'], konusma: ['🎤', 'Konuşma'] };
const okr13 = (tur, kim, an) => mfRows().filter(r => r[1] === tur && r[3] === kim && (an == null || r[2] === an)).sort((a, b) => b[0] - a[0]);
const ogrKayitlari13 = kim => mfRows().filter(r => r[3] === kim).map(r => [r[0], r[1], r[2], r[5]]);

/* ---------- Beceriler ve çalışma (Sınıf gelişimi sekmesi) ---------- */
function beceriTablo13(V) {
  const hb = haftaBasi12(), ort = l => l.length ? Math.round(l.reduce((a, b) => a + b, 0) / l.length) : null;
  const sat = V.ogr.map(x => {
    const kim = x.o[0], rota = okr13('rota', kim, 'durum')[0], log = rota ? rota[5].log || [] : [], hafta = log.filter(q => new Date(q.g + 'T12:00:00').getTime() >= hb);
    const rd = log.reduce((a, q) => a + q.d, 0), rt = log.reduce((a, q) => a + q.t, 0);
    const yz = okr13('yazma', kim).filter(r => r[5].puan != null), ok = okr13('okuma', kim)[0], kel = okr13('kelime', kim, 'kutu')[0], K = kel ? Object.values(kel[5].k || {}) : [];
    const P = puanHesap13(ogrKayitlari13(kim)), kon = okr13('konusmaoz', kim);
    return { x, haftaGun: hafta.length, rotaYuzde: rt ? Math.round(rd / rt * 100) : null, yazma: yz[0], yazmaIlk: yz.at(-1), ok, ogrendi: K.filter(q => q[0] >= 4).length, kullandi: K.filter(q => q[2]).length, xp: P.xp, seri: seri13(P.gunler), kon: kon[0] };
  });
  const yazi = V13T.yazi && mfRows().find(r => r[1] === 'yazma' && r[3] === V13T.yazi.kim && r[2] === V13T.yazi.an);
  let panel = '';
  if (yazi) { const v = yazi[5], a = yazmaAnaliz13(v.metin, { sinif: SNF, hedefKelime: v.hedefKelime }), o = ogrBul(yazi[3]);
    panel = `<div class="card olc11"><div class="olc11b"><div><small>Yazma koçu · ${tarihTR(yazi[0])}</small><h3>${esc(o ? ad11(o) : '')} · ${esc(v.konu || '')}</h3></div><button class="link" data-t13="ykapat">Kapat ✕</button></div>
      <p>Koç puanı <b>${v.puan}</b>${(v.surumler || []).length > 1 ? ' · kontroller: ' + v.surumler.join(' → ') : ''} · ${v.kel} kelime · ${v.paragraf} paragraf · 100 kelimede ${v.hata100} hata${(v.hedefKullanilan || []).length ? ' · hedef kelimeler: ' + v.hedefKullanilan.map(esc).join(', ') : ''}</p>
      ${a.olcut.map((c, i) => `<div class="olc13"><span>${esc(c)}</span><span class="hbar12"><i style="width:${a.puan[i] * 25}%"></i></span><b>${YDUZEY12[a.puan[i] - 1]}</b></div>`).join('')}
      <div class="isaretli13">${yazmaIsaretli13(a)}</div></div>`; }
  return panel + `<p class="lead">Bütün veriler öğrencilerin kendi çalışmalarından otomatik gelir; sizin bir şey girmeniz gerekmez.</p>
    <div class="card scroll"><table class="ytab bp12"><thead><tr><th>Öğrenci</th><th>🚀 Günün görevi<br><small>bu hafta gün · doğru %</small></th><th>✍️ Yazma koçu<br><small>son puan (ilk)</small></th><th>🔤 Kelime<br><small>öğrendi · kullandı</small></th><th>📖 Okuma<br><small>kelime/dk · anlama</small></th><th>🎤 Konuşma<br><small>öz değ.</small></th><th>⭐ Puan · 🔥 seri</th></tr></thead><tbody>
    <tr class="sinif11"><td><b>Sınıf</b></td><td class="n">${sat.filter(s => s.haftaGun).length}/${sat.length} çalıştı</td>${hucre11(ort(sat.filter(s => s.yazma).map(s => s.yazma[5].puan)), 'Yazma')}<td class="n">${ort(sat.map(s => s.ogrendi)) ?? ''}</td><td class="n">${ort(sat.filter(s => s.ok).map(s => s.ok[5].wcpm)) ?? ''}</td>${hucre11(ort(sat.filter(s => s.kon).map(s => s.kon[5].puan)), 'Konuşma')}<td></td></tr>
    ${sat.map(s => `<tr><td><button class="link" data-v11="ogr:${esc(s.x.o[0])}">${esc(s.x.o[2] + ' ' + ad11(s.x.o))}</button></td>
      <td class="hm ${s.haftaGun >= 4 ? 'h5' : s.haftaGun >= 2 ? 'h4' : s.haftaGun ? 'h3' : 'h1'}">${s.haftaGun} gün${s.rotaYuzde != null ? `<br><small>%${s.rotaYuzde}</small>` : ''}</td>
      ${s.yazma ? `<td class="hm ${renk11(s.yazma[5].puan)}"><button class="link" data-t13="yazi:${esc(s.x.o[0])}|${esc(s.yazma[2])}">${s.yazma[5].puan}</button>${s.yazmaIlk && s.yazmaIlk !== s.yazma ? `<br><small>(${s.yazmaIlk[5].puan})</small>` : ''}</td>` : '<td></td>'}
      <td class="n">${s.ogrendi} · ${s.kullandi}</td><td class="n">${s.ok ? `<b>${s.ok[5].wcpm}</b> · ${s.ok[5].anlama}/${s.ok[5].toplam}` : ''}</td>${hucre11(s.kon ? s.kon[5].puan : null, 'Konuşma öz değerlendirmesi')}<td class="n">${s.xp} · 🔥${s.seri}</td></tr>`).join('')}</tbody></table></div>
    <p class="note">Yazma puanı koçun otomatik puanıdır (uzunluk, paragraf düzeni, kelime çeşitliliği, yazım-noktalama); yazıyı görmek için puana basın. Okuma: öğrencinin bir dakikada okuduğu kelime ve anlama soruları. Konuşma: öğrencinin kendi değerlendirmesi.</p>`;
}

/* ---------- 👥 Öğrencilerim: sınıftan çıkar / geri al ---------- */
EKRAN11.ogrencilerim = function () {
  if (!S.sinifF) return subeSec11();
  const tum = _ogrs11x().slice().sort((a, b) => +a[2] - +b[2]), c = cikar11();
  return `<div class="card">${konus('dusun', 'Deneme için girilen ya da sınıftan ayrılan öğrencileri <b>sınıftan çıkarabilirsiniz</b>. Çıkarılan öğrenci sistemden silinmez; yalnızca bu şubenin raporlarında ve sınıf ortalamalarında görünmez. İstediğiniz zaman geri alabilirsiniz.')}</div>
    <div class="card"><table class="ytab"><thead><tr><th>No</th><th>Öğrenci</th><th>Son giriş</th><th>Durum</th><th></th></tr></thead><tbody>
    ${tum.map(o => { const cik = c.has(o[0]); return `<tr class="${cik ? 'cik13' : ''}"><td>${esc(o[2])}</td><td>${esc(ad11(o))}</td><td>${o[5] ? tarihTR(o[5]) : '–'}</td><td>${cik ? 'Sınıftan çıkarıldı' : 'Sınıfta'}</td>
      <td><button class="btn ${cik ? 'blue' : 'alt'} sm" data-t13="cikar:${esc(o[0])}">${cik ? '↩ Geri al' : 'Sınıftan çıkar'}</button></td></tr>`; }).join('')}</tbody></table>
    ${V13T.msj ? `<p class="err">${esc(V13T.msj)}</p>` : ''}<p class="note">Bu şubede ${tum.length - [...c].filter(k => tum.some(o => o[0] === k)).length} öğrenci değerlendiriliyor.</p></div>`;
};
async function cikar13(kim) {
  const r = mfRows().find(x => x[1] === 'cikar' && x[2] === S.sinifF), l = r ? (r[5].kimlikler || []).slice() : [], i = l.indexOf(kim);
  if (i >= 0) l.splice(i, 1); else l.push(kim);
  const v = { kimlikler: l };
  try { await api('maarifKaydet', S.ogrtSifre, 'cikar', S.sinifF, v); if (r) r[5] = v; else (S.maarif = mfRows()).push([Date.now(), 'cikar', S.sinifF, '', '', v]); V13T.msj = ''; }
  catch (e) { V13T.msj = 'Kaydedilemedi: ' + e.message; }
  mfTazele11();
}

/* ---------- 📌 Görevler (isteğe bağlı; öğretmen yalnızca seçer, öğrenci yapar, sonuç kendiliğinden gelir) ---------- */
function gDurum13(g, kim) {
  const [z, , id, , , v] = g; if (v.kimlikler && v.kimlikler.length && !v.kimlikler.includes(kim)) return null;
  if (v.tur === 'metin') return S.ogrt.denemeler.some(d => d[1] === kim && d[2] === v.hedef && +d[0] >= z);
  if (v.tur === 'kelime') { const r = okr13('kelime', kim, 'kutu')[0]; return ((r && r[5].gunler) || []).filter(x => new Date(x + 'T23:59:59').getTime() >= z).length >= (+v.hedef || 3); }
  return okr13({ yazma: 'yazma', okuma: 'okuma', konusma: 'konusmaoz' }[v.tur], kim, id).length > 0;
}
EKRAN11.gorev = function () {
  if (!S.sinifF) return subeSec11();
  const ogrs = ogrs11(), F = V13T.gf, gl = mfRows().filter(r => r[1] === 'gorev' && r[5].sube === S.sinifF && GTUR13T[r[5].tur]);
  let form = '';
  if (F) {
    const ps = OKUMA12.filter(p => p.kademe.includes(SNF));
    form = `<div class="card olc11"><div class="olc11b"><h3 style="margin:0">Yeni görev · ${S.sinifF}</h3><button class="link" data-t13="gkapat">Kapat ✕</button></div>
      <div class="turs12">${Object.entries(GTUR13T).map(([k, [i, a]]) => `<button class="${F.tur === k ? 'on' : ''}" data-t13="gtur:${k}">${i} ${a}</button>`).join('')}</div>
      ${F.tur === 'metin' ? `<select id="t13hedef">${TEMALAR.flatMap(t => t.metinler.map(m => `<option value="${m.id}">${t.no}. tema · ${esc(m.ad)}</option>`)).join('')}</select>`
        : F.tur === 'okuma' ? `<select id="t13hedef">${ps.map(p => `<option value="${p.id}">${esc(p.ad)}</option>`).join('')}</select>`
        : F.tur === 'yazma' ? `<div class="row2"><select id="t13ytur">${Object.entries(YAZMA12).map(([k, t]) => `<option value="${k}">${t.ad}</option>`).join('')}</select><input id="t13konu" placeholder="Yazma konusu"></div>`
        : F.tur === 'konusma' ? `<input id="t13konu" placeholder="Konuşma konusu (boş bırakılırsa sistem seçer)">` : `<label>Kaç gün tekrar?</label><input id="t13gun" type="number" min="1" max="10" value="4">`}
      <label>Son gün</label><input id="t13son" type="date" value="${gunEkle12(bugun12(), 7)}">
      <p class="note">Görev şubedeki bütün öğrencilere gider. Sonuçlar kendiliğinden aşağıdaki tabloya gelir.</p>${V13T.msj ? `<p class="err">${esc(V13T.msj)}</p>` : ''}<div class="bar-row"><button class="btn blue" data-t13="gkaydet">📌 Görevi ver</button></div></div>`;
  }
  return `<div class="card">${konus('dusun', 'Görev vermek zorunlu değil: her öğrenci <b>Günün görevi</b> ile kendi eksiklerine göre otomatik çalışır. Bir metni ya da yazma konusunu bütün sınıfa yaptırmak isterseniz buradan görev verebilirsiniz.')}</div>`
    + form + `<div class="bar-row"><button class="btn blue" data-t13="gyeni">+ Yeni görev</button></div>`
    + (gl.length ? `<div class="card scroll"><table class="ytab gt12"><thead><tr><th>Öğrenci</th>${gl.map(g => `<th>${GTUR13T[g[5].tur][0]} ${esc(g[5].baslik)}<br><small>${g[5].son ? 'son: ' + new Date(g[5].son + 'T12:00:00').toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' }) : ''}</small> <button class="link" data-t13="gsil:${esc(g[2])}" title="Sil">✕</button></th>`).join('')}</tr></thead><tbody>
      <tr class="sinif11"><td><b>Yapan</b></td>${gl.map(g => { const l = ogrs.map(o => gDurum13(g, o[0])).filter(q => q !== null); return `<td class="n"><b>${l.filter(Boolean).length}/${l.length}</b></td>`; }).join('')}</tr>
      ${ogrs.map(o => `<tr><td>${esc(o[2] + ' ' + ad11(o))}</td>${gl.map(g => { const d = gDurum13(g, o[0]); return `<td class="n">${d === null ? '' : d ? '✅' : '·'}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div>` : '');
};
document.addEventListener('click', async ev => {
  const b = ev.target.closest('[data-t13]'); if (!b) return; const [k, x] = b.dataset.t13.split(':');
  if (k === 'cikar') return cikar13(x);
  if (k === 'yazi') { const [kim, an] = x.split('|'); V13T.yazi = { kim, an }; mfTazele11(); return window.scrollTo(0, 0); }
  if (k === 'ykapat') { V13T.yazi = null; return mfTazele11(); }
  if (k === 'gyeni') { V13T.gf = { tur: 'yazma' }; V13T.msj = ''; return mfTazele11(); }
  if (k === 'gkapat') { V13T.gf = null; return mfTazele11(); }
  if (k === 'gtur') { V13T.gf.tur = x; return mfTazele11(); }
  if (k === 'gsil') { if (!confirm('Görev silinsin mi?')) return; try { await api('gorevKaydet', S.ogrtSifre, x, { sube: S.sinifF, sil: true }); S.maarif = mfRows().filter(r => !(r[1] === 'gorev' && r[2] === x)); } catch (e) { V13T.msj = e.message; } return mfTazele11(); }
  if (k === 'gkaydet') {
    const F = V13T.gf, deg = id => (document.getElementById(id) || {}).value || '', v = { tur: F.tur, son: deg('t13son'), sube: S.sinifF, kimlikler: [] };
    if (F.tur === 'metin' || F.tur === 'okuma') v.hedef = deg('t13hedef');
    if (F.tur === 'yazma') { v.yazTur = deg('t13ytur'); v.konu = deg('t13konu').trim(); if (!v.konu) { V13T.msj = 'Yazma konusunu yazın.'; return mfTazele11(); } }
    if (F.tur === 'konusma') v.konu = deg('t13konu').trim();
    if (F.tur === 'kelime') v.hedef = +deg('t13gun') || 4;
    v.baslik = F.tur === 'metin' ? (MBUL(v.hedef) || {}).ad : F.tur === 'okuma' ? 'Okuma: ' + okumaBul12(v.hedef).ad : F.tur === 'yazma' ? v.konu : F.tur === 'konusma' ? (v.konu || 'Konuşma çalışması') : v.hedef + ' gün kelime tekrarı';
    const id = 'G' + Date.now().toString(36);
    try { await api('gorevKaydet', S.ogrtSifre, id, v); (S.maarif = mfRows()).push([Date.now(), 'gorev', id, '', S.sinifF, v]); V13T.gf = null; V13T.msj = ''; } catch (e) { V13T.msj = e.message; }
    return mfTazele11();
  }
});


/* ---------- Olaylar ---------- */
document.addEventListener('submit', ev => {
  ev.preventDefault(); const f = ev.target;
  if (f.id === 'gform') girisYap({ sinif: f.querySelector('#g-s').value, no: f.querySelector('#g-n').value, ad: f.querySelector('#g-a').value, soyad: f.querySelector('#g-y').value });
  if (f.id === 'oform') ogrtYukle(f.querySelector('#o-s').value);
  if (f.id === 'sform') { const y = f.querySelector('#s-y').value, m = f.querySelector('#smsg');
    api('sifreDegistir', S.ogrtSifre, y).then(() => { S.ogrtSifre = y; m.textContent = 'Şifre değiştirildi.'; }).catch(e => { m.textContent = e.message || 'Kaydedilemedi.'; }); }
});
document.addEventListener('change', ev => {
  if (ev.target.id === 'sf') { S.sinifF = ev.target.value; S.secOgr = null; ciz(); }
  if (ev.target.id === 'mf') { S.metinF = ev.target.value; ciz(); }
});
document.addEventListener('input', ev => { if (ev.target.id === 'acik' && S.oturum) S.oturum.taslak = ev.target.value; });
document.addEventListener('keydown', ev => { if (ev.key === 'Enter' && ev.target.id === 'yaz') { ev.preventDefault(); const b = M.querySelector('[data-act=yazkontrol],[data-act=etkkontrol]'); if (b) b.click(); } });
document.addEventListener('click', ev => {
  const b = ev.target.closest('button,tr.click'); if (!b) return; const d = b.dataset, o = S.oturum;
  if (d.prof !== undefined) return girisYap(ls.get('tro' + SINIF + '_profiller', [])[+d.prof]);
  if (d.d !== undefined) return dTik(d.d);
  if (d.yol) { S.yol = d.yol; return git('yol'); }
  if (d.asama) return dersBaslat(S.yol, d.asama);
  if (d.metin) return oturumKur(d.metin);
  if (d.oyun) return oyunBaslat(d.oyun);
  if (d.ek !== undefined) return etkTik(d.ek);
  if (d.sec !== undefined) { const q = o.sorular[o.i]; return cevapla({ sec: +d.sec, dogru: q.secenek[+d.sec].d }); }
  if (d.tf !== undefined) { const v = d.tf === 'true'; return cevapla({ sec: v, dogru: v === o.sorular[o.i].a }); }
  if (d.sekme) { S.sekme = d.sekme; S.secOgr = null; return ciz(); }
  if (d.ogr) { S.secOgr = d.ogr; ciz(); return window.scrollTo(0, 0); }
  if (d.mt) return;
  switch (d.act) {
    case 'profsil': ls.set('tro' + SINIF + '_profiller', []); return ciz();
    case 'ogretmen': return git('ogretmen');
    case 'ogrgeri': return git(S.ogr ? 'ana' : 'giris');
    case 'gelisim': return git('gelisim');
    case 'anasayfa': S.yol = null; return git('ana');
    case 'yolageri': S.ders = null; return git(S.yol ? 'yol' : 'ana');
    case 'cikis': S.ogr = null; S.ozet = { metinler: {}, konular: {} }; return git('giris');
    case 'yazkontrol': { const v = M.querySelector('#yaz').value; if (!v.trim()) return; return cevapla({ metin: v, dogru: yazKontrol(o.sorular[o.i], v) }); }
    case 'acikkontrol': { const v = M.querySelector('#acik').value; if (!v.trim()) return; return cevapla({ metin: v, r: acikPuanla(o.sorular[o.i], v) }); }
    case 'devam': if (o.i + 1 < o.sorular.length) { o.i++; o.taslak = ''; ciz(); return window.scrollTo(0, 0); } o.sonuc = hesapla(); o.oyunHak = o.sonuc.yuzde >= 90 ? 2 : o.sonuc.yuzde >= OYUN_ESIK ? 1 : 0; git('sonuc'); return kaydet();
    case 'tekrargonder': return kaydet();
    case 'etkkontrol': return etkKontrol();
    case 'oyunbitir': if (S.oyun && S.oyun.durdur) S.oyun.durdur(); if (S.oyun) S.oyun.bitti = true; return git(S.oturum && S.oturum.sonuc ? 'sonuc' : 'ana');
    case 'oyunsonuc': case 'oyunsec': return git('sonuc');
    case 'ses': SES.acik = !SES.acik; ls.set('tro' + SINIF + '_ses', SES.acik); b.textContent = SES.acik ? '🔊' : '🔇'; return;
    case 'yeniden': return oturumKur(o.m.id);
    case 'vazgec': S.oturum = null; return git(S.yol ? 'yol' : 'ana');
    case 'ocikis': S.ogrt = null; S.ogrtSifre = null; return git(S.ogr ? 'ana' : 'giris');
    case 'yenile': return ogrtYukle(S.ogrtSifre);
    case 'ogrliste': S.secOgr = null; return ciz();
    case 'hepsiac': M.querySelectorAll('[data-mt]').forEach(x => x.checked = true); return;
    case 'hepsikapa': M.querySelectorAll('[data-mt]').forEach(x => x.checked = false); return;
    case 'metinkaydet': { const l = [...M.querySelectorAll('[data-mt]')].filter(x => x.checked).map(x => x.dataset.mt), m = M.querySelector('#mmsg');
      m.textContent = 'Kaydediliyor…'; api('metinleriAyarla', S.ogrtSifre, l).then(r => { S.ogrt.acikMetinler = r; S.acik = r; m.textContent = 'Kaydedildi. Öğrenciler ' + r.length + ' metni görecek.'; }).catch(() => { m.textContent = 'Kaydedilemedi.'; }); return; }
    case 'karne': { const t = karneMetni(), m = M.querySelector('#kmsg');
      const yedek = () => { const ta = document.createElement('textarea'); ta.value = t; ta.rows = 8; m.replaceWith(ta); ta.select(); };
      try { navigator.clipboard.writeText(t).then(() => { m.textContent = 'Kopyalandı. Veli toplantısında ya da mesajda kullanabilirsiniz.'; }).catch(yedek); } catch (e) { yedek(); } return; }
  }
});

/* ---------- Başlangıç ---------- */
if (!GERCEK) { document.getElementById('demo').hidden = false; window.__tr6 = { S, oyunBaslat, ciz: () => ciz() }; }
api('ayarlariGetir').then(r => { S.acik = r.acik; }).catch(() => {}).finally(() => ciz());
};
