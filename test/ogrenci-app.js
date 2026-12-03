window.__ana = function () {
const SINIF = window.__SNF || '6'; const APP_URL = window.__URL || ''; const FORM_URL = window.__FURL || '';
/* ---------- Sunucu bağlantısı (Google Apps Script) ya da tanıtım için yerel taklit ---------- */
const GERCEK = !!window.__API;
const MOCK = (() => {
  const KEY = 'tr6_demo_v1'; let mem = null;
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
  document.getElementById('ttl').textContent = S.ekran === 'ogretmen' ? 'Öğretmen paneli' : 'Türkçe ' + SINIF + '. Sınıf Alıştırma';
}
function ciz() { baslik(); if (S.oyun && S.ekran !== 'oyun' && S.oyun.durdur && !S.oyun.bitti) { S.oyun.durdur(); S.oyun.bitti = true; }
  M.innerHTML = ({ giris, ana: ana5, yol: yolEkrani, ders: dersEkrani, soru, sonuc, gelisim, ogretmen, oyun: oyunEkrani })[S.ekran](); const f = M.querySelector('[data-focus]'); if (f) f.focus(); }
function git(e) { S.ekran = e; S.hata = ''; ciz(); window.scrollTo(0, 0); }

/* ---------- Giriş ---------- */
function giris() {
  const pr = ls.get('tru' + SINIF + '_profiller', []);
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
    const pr = ls.get('tru' + SINIF + '_profiller', []).filter(p => !(p.sinif === r.ogrenci.sinif && String(p.no) === String(r.ogrenci.no)));
    pr.unshift({ sinif: r.ogrenci.sinif, no: r.ogrenci.no, ad: r.ogrenci.ad, soyad: r.ogrenci.soyad }); ls.set('tru' + SINIF + '_profiller', pr.slice(0, 6));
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
  if (c.dogru || (c.r && c.r.p === c.r.max)) { o.seri++; o.enSeri = Math.max(o.enSeri, o.seri); if (o.enSeri > ls.get('tru' + SINIF + '_seri', 0)) ls.set('tru' + SINIF + '_seri', o.enSeri); SES.iyi(); } else { o.seri = 0; SES.kotu(); }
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
  const seri = ls.get('tru' + SINIF + '_seri', 0); r.push({ i: '🔥', a: 'Seri Ustası', gr: 'Bir alıştırmada 6 doğru üst üste', kaz: seri >= 6, p: Math.min(100, Math.round(seri / 6 * 100)) });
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
const rekorAl = () => ls.get('tru' + SINIF + '_rekor', {});
function rekorYaz(oyun, p) { const r = rekorAl(); const y = !r[oyun] || p > r[oyun]; if (y) { r[oyun] = p; ls.set('tru' + SINIF + '_rekor', r); } return y; }

/* Küçük sesler */
const SES = { acik: ls.get('tru' + SINIF + '_ses', true), ctx: null,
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
   <div class="pul"><span>🧳 ${bit} / ${top} aşama tamam</span><span>🔥 En uzun seri: ${ls.get('tru' + SINIF + '_seri', 0)}</span></div>${murek('mutlu', 'zip')}</div>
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
  if (!r.not) { if (r.puan >= .99) { d.seri++; if (d.seri > ls.get('tru' + SINIF + '_seri', 0)) ls.set('tru' + SINIF + '_seri', d.seri); SES.iyi(); } else { d.seri = 0; SES.kotu(); } }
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
const v7k = n => 'tru' + SINIF + '_v7' + n + '_' + (S.ogr ? S.ogr.kimlik : 'misafir');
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
    { ik: '🔥', ad: 'Seri Ustası', ac: 'Art arda 10 doğru cevap ver.', on: ls.get('tru' + SINIF + '_seri', 0) >= 10 }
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
   <div class="pul"><span>⭐ ${Y.y} / ${Y.t} yıldız</span><span>🏅 ${kaz.length} / ${R.length} rozet</span><span>🔥 En uzun seri: ${ls.get('tru' + SINIF + '_seri', 0)}</span></div>${murek('mutlu', 'zip')}</div>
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

/* ======================= ÖĞRENCİ: 📝 FORMLARIM ======================= */
const FR = { d: {}, msj: '', liste: null };
const FORM_AD = { okuma: ['📖', 'Eleştirel Okuma Formu', 'Okuduğun kitabı çözümle.'], izleme: ['🎬', 'Eleştirel Dinleme/İzleme Formu', 'İzlediğin film, belgesel ya da dinlediğin podcast için.'], oz: ['🪞', 'Öz Değerlendirme', 'Tema sonunda kendini değerlendir.'], akran: ['🤝', 'Akran Değerlendirme', 'Arkadaşının konuşmasını/sunumunu değerlendir.'], tani: ['🩺', 'Tanılayıcı Sınav', 'Yılın başında bir kez çöz; öğretmenin seni daha iyi tanısın.'] };
async function frListe() { try { FR.liste = await api('ogrenciFormlari', S.ogr.kimlik); } catch (e) { FR.liste = []; } if (S.frm) ciz(); }
function formlarEkrani() {
  const t = S.frm, l = FR.liste;
  if (l === null) { frListe(); }
  if (t === 'menu') return `<button class="link" data-v8="frm:">← Metinler</button><h2>📝 Formlarım</h2><p class="lead">Öğretmenin bu formları derslerde senden isteyecek. Doldurduğun formlar öğretmeninin dosyasına gider.</p>
    ${Object.entries(FORM_AD).map(([k, [ik, ad, ac]]) => { const n = (l || []).filter(r => r[1] === k).length; return `<button class="mfkart ogr8" data-v8="frm:${k}"><i>${ik}</i><b>${ad}</b><small>${ac}${n ? ` · ✅ ${n} kez gönderdin` : ''}</small></button>`; }).join('')}`;
  const [ik, ad] = FORM_AD[t], D = FR.d[t] || (FR.d[t] = {}), geri = `<button class="link" data-v8="frm:menu">← Formlarım</button><h2>${ik} ${ad}</h2>`, msj = FR.msj ? `<p class="${/✅/.test(FR.msj) ? 'ok8' : 'err'}">${esc(FR.msj)}</p>` : '';
  const g = (k, l2, ph, uzun) => `<label>${l2}</label>${uzun ? `<textarea rows="3" data-fr="${k}" placeholder="${esc(ph || '')}">${esc(D[k] || '')}</textarea>` : `<input data-fr="${k}" value="${esc(D[k] || '')}" placeholder="${esc(ph || '')}">`}`;
  const gonder = `${msj}<div class="bar-row"><button class="btn blue" data-v8="frgonder">Gönder</button></div>`;
  if (t === 'okuma') return geri + `<div class="card">${g('eser', 'Kitabın adı')}${g('yazar', 'Yazarı')}${g('tur', 'Türü', 'Roman, hikâye, masal, şiir…')}${g('konu', 'Konusu', '', 1)}${g('kisiler', 'Kişiler ve özellikleri', '', 1)}<div class="row2"><div>${g('yer', 'Yer')}</div><div>${g('zaman', 'Zaman')}</div></div>${g('anafikir', 'Ana fikri / iletisi', '', 1)}${g('begen', 'Beğendiğim bölümler ve nedeni', '', 1)}${g('begenme', 'Beğenmediğim ya da eleştirdiğim yönler', '', 1)}${g('yazar_olsam', 'Yazar ben olsaydım neyi değiştirirdim?', '', 1)}<label>Kitaba puanım</label><select data-fr="puan"><option></option>${[1, 2, 3, 4, 5].map(n => `<option ${String(D.puan) === String(n) ? 'selected' : ''}>${n}</option>`).join('')}</select>${gonder}</div>`;
  if (t === 'izleme') return geri + `<div class="card">${g('eser', 'Materyalin adı')}${g('tur', 'Türü', 'Film, belgesel, çizgi film, podcast…')}${g('konu', 'Konusu', '', 1)}${g('kisiler', 'Kişiler / konuşmacılar', '', 1)}${g('ileti', 'Verilmek istenen ileti', '', 1)}${g('cokluortam', 'Dikkatimi çeken görsel-işitsel ögeler (müzik, renk, efekt, kamera…)', '', 1)}${g('begen', 'Beğendiklerim', '', 1)}${g('begenme', 'Eleştirdiğim yönler', '', 1)}${g('yonetmen', 'Yönetmen ben olsaydım…', '', 1)}<label>Puanım</label><select data-fr="puan"><option></option>${[1, 2, 3, 4, 5].map(n => `<option ${String(D.puan) === String(n) ? 'selected' : ''}>${n}</option>`).join('')}</select>${gonder}</div>`;
  if (t === 'oz') { D.c = D.c || {};
    return geri + `<div class="card"><label>Tema</label><select data-fr="tema"><option></option>${TEMALAR.map(x => `<option ${D.tema === x.no + '. ' + x.ad ? 'selected' : ''}>${esc(x.no + '. ' + x.ad)}</option>`).join('')}</select>
     ${Object.entries(OZ_MADDE).map(([b, ms]) => `<h3>${BECERI_AD[b]}</h3>${ms.map((m, i) => `<div class="oz8"><span>${esc(m)}</span><span class="sec3">${[['evet', 'Evet'], ['kismen', 'Kısmen'], ['hayir', 'Hayır']].map(([v, l2]) => `<button class="${(D.c[b] || [])[i] === v ? 'on' : ''}" data-v8="froz:${b}:${i}:${v}">${l2}</button>`).join('')}</span></div>`).join('')}`).join('')}
     ${g('guclu', 'En iyi yaptığım şey', '', 1)}${g('hedef', 'Gelecek temada geliştirmek istediğim şey (hedefim)', '', 1)}${gonder}</div>`; }
  if (t === 'akran') { D.p = D.p || [];
    return geri + `<div class="card">${g('kisi', 'Değerlendirdiğin arkadaşının adı soyadı')}${g('etk', 'Etkinlik', 'Örn. 4. tema konuşma atölyesi')}<p class="note">1: hiç, 5: çok iyi</p>
     ${AKRAN_MADDE.map((m, i) => `<div class="oz8"><span>${esc(m)}</span><span class="sec3">${[1, 2, 3, 4, 5].map(n => `<button class="${String(D.p[i]) === String(n) ? 'on' : ''}" data-v8="frak:${i}:${n}">${n}</button>`).join('')}</span></div>`).join('')}
     ${g('oneri', 'Arkadaşıma önerim', '', 1)}${gonder}</div>`; }
  if (t === 'tani') {
    if ((l || []).some(r => r[1] === 'tani') && !D.bitti) return geri + `<div class="card">${konus('mutlu', 'Tanılayıcı sınavı daha önce çözdün. Teşekkürler!')}</div>`;
    const Q = TANI[SNF] || TANI[6]; if (!D.sira) { D.sira = Q.map(q => karistir(q[2].map((x, i) => ({ x, d: i === 0 })))); D.c = []; }
    if (D.bitti) return geri + `<div class="card">${konus('mutlu', `Sınavı bitirdin. ${Q.length} sorudan <b>${D.dogru}</b> tanesini doğru yaptın. Sonucun öğretmenine gönderildi.`)}</div>`;
    return geri + `<div class="card"><p class="note">Bu sınav not için değil; öğretmenin neyi bildiğini, neye ihtiyacın olduğunu görmek için. Her soruyu dikkatle oku.</p><div class="ans">${esc(TANI_PAR[SNF] || TANI_PAR[6])}</div>
     ${Q.map((q, i) => `<div class="soru8"><b>${i + 1}.</b> ${esc(q[1])}<div class="tsec8">${D.sira[i].map((o, j) => `<button class="${D.c[i] === j ? 'on' : ''}" data-v8="frtani:${i}:${j}">${'ABCD'[j]}) ${esc(o.x)}</button>`).join('')}</div></div>`).join('')}
     <p class="note">${D.c.filter(x => x != null).length} / ${Q.length} soru cevaplandı.</p>${gonder}</div>`;
  }
  return geri;
}
async function frGonder() {
  const t = S.frm, D = FR.d[t] || {}; let veri, an;
  if (t === 'okuma' || t === 'izleme') { if (!(D.eser || '').trim()) { FR.msj = 'Eserin adını yaz.'; return ciz(); } if (!(D.konu || '').trim() || !(D.anafikir || D.ileti || '').trim()) { FR.msj = 'Konu ve ana fikir/ileti bölümlerini doldur.'; return ciz(); } veri = Object.assign({}, D); an = (D.eser || '').trim().slice(0, 80); }
  else if (t === 'oz') { if (!D.tema) { FR.msj = 'Temayı seç.'; return ciz(); } const eksik = Object.entries(OZ_MADDE).some(([b, ms]) => ms.some((m, i) => !(D.c[b] || [])[i])); if (eksik) { FR.msj = 'Bütün maddeleri işaretle.'; return ciz(); } veri = Object.assign({}, D); an = D.tema; }
  else if (t === 'akran') { if (!(D.kisi || '').trim()) { FR.msj = 'Arkadaşının adını yaz.'; return ciz(); } if (AKRAN_MADDE.some((m, i) => !D.p[i])) { FR.msj = 'Bütün maddeleri puanla.'; return ciz(); } veri = Object.assign({}, D); an = (D.kisi.trim() + ' | ' + (D.etk || '')).slice(0, 110); }
  else if (t === 'tani') {
    const Q = TANI[SNF] || TANI[6]; if (Q.some((q, i) => D.c[i] == null)) { FR.msj = 'Bütün soruları cevapla.'; return ciz(); }
    const al = {}, sy = {}; let dogru = 0; Q.forEach((q, i) => { const d = D.sira[i][D.c[i]].d ? 1 : 0; dogru += d; al[q[0]] = (al[q[0]] || 0) + d; sy[q[0]] = (sy[q[0]] || 0) + 1; });
    const alan = {}; Object.keys(TANI_ALAN).forEach(a => alan[a] = sy[a] ? Math.round(al[a] / sy[a] * 100) : 0);
    veri = { alan, genel: Math.round(dogru / Q.length * 100), dogru, n: Q.length, cevap: Q.map((q, i) => D.sira[i][D.c[i]].x) }; an = 'giris'; D.dogru = dogru;
  }
  FR.msj = 'Gönderiliyor…'; ciz();
  try { const r = await api('ogrenciForm', { kimlik: S.ogr.kimlik, tur: t, anahtar: an, veri }); if (r && r.hata) throw new Error(r.hata);
    FR.msj = '✅ Gönderildi. Öğretmenin formunu görebilir.'; (FR.liste = FR.liste || []).push([Date.now(), t, an]); if (t === 'tani') D.bitti = true; else FR.d[t] = {};
  } catch (e) { FR.msj = 'Gönderilemedi: ' + (e.message || e) + ' İnternetini kontrol edip yeniden dene.'; }
  ciz();
}
const _ana8 = ana5;
ana5 = function () {
  if (S.frm) return formlarEkrani();
  return _ana8().replace('<button class="btn alt" data-act="gelisim">', '<button class="btn alt" data-v8="frm:menu">📝 Formlarım</button><button class="btn alt" data-act="gelisim">');
};
document.addEventListener('click', ev => { const b = ev.target.closest('[data-act]'); if (b && /^(cikis|anasayfa|ogretmen)$/.test(b.dataset.act)) { S.frm = null; FR.liste = null; FR.d = {}; } }, true);
document.addEventListener('input', ev => { const t = ev.target; if (t.dataset && t.dataset.fr && S.frm) { (FR.d[S.frm] = FR.d[S.frm] || {})[t.dataset.fr] = t.value; } });
document.addEventListener('change', ev => { const t = ev.target; if (t.dataset && t.dataset.fr && S.frm) { (FR.d[S.frm] = FR.d[S.frm] || {})[t.dataset.fr] = t.value; } });
document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-v8]'); if (!b) return; const p = b.dataset.v8.split(':');
  if (p[0] === 'frm') { S.frm = p[1] || null; FR.msj = ''; if (!S.frm) S.ekran = 'ana'; ciz(); window.scrollTo(0, 0); return; }
  if (p[0] === 'frgonder') return frGonder();
  if (p[0] === 'froz') { const D = FR.d.oz; (D.c[p[1]] = D.c[p[1]] || [])[+p[2]] = p[3]; FR.msj = ''; return mfTazele(); }
  if (p[0] === 'frak') { FR.d.akran.p[+p[1]] = +p[2]; FR.msj = ''; return mfTazele(); }
  if (p[0] === 'frtani') { FR.d.tani.c[+p[1]] = +p[2]; FR.msj = ''; return mfTazele(); }
});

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

/* ===================== v9 ÖĞRENCİ: TEK BAĞLANTI (kademe seçimi, Çalışmalarım, Tema Sonu Değerlendirme) ===================== */
const OGR_URL = (typeof window !== 'undefined' && window.__URL) || '';
const V9 = { c: null, yuk: false, msj: '', d: {} };
if (typeof mfTazele === 'undefined') window.mfTazele = () => { const sy = window.scrollY; ciz(); window.scrollTo(0, sy); };
/* Her sunucu çağrısında öğrencinin kimliği (sınıf, no, ad, soyad) gönderilir; sunucu adı kayıtla karşılaştırır. */
window.__KIM = () => S.ogr ? { sinif: S.ogr.sinif, no: S.ogr.no, ad: S.ogr.ad, soyad: S.ogr.soyad } : null;
const kademeDegis = () => OGR_URL ? `<a class="btn alt sm" target="_top" href="${esc(OGR_URL)}">🎓 ${SNF}. sınıf · Kademeyi değiştir</a>` : '';

/* ---------- Tanıtım (yerel) sunucusu ---------- */
if (typeof MOCK !== 'undefined') Object.assign(MOCK, {
  _mf() { try { return JSON.parse(localStorage.getItem('tr6_demo_mf') || '[]'); } catch (e) { return []; } },
  _mfK(v) { try { localStorage.setItem('tr6_demo_mf', JSON.stringify(v)); } catch (e) {} },
  _yaz(tur, an, kim, sn, veri) { const v = this._mf(), z = Date.now(), i = v.findIndex(r => r[1] === tur && r[2] === an && String(r[3]) === String(kim)); const r = [z, tur, an, kim, sn, veri]; if (i >= 0) v[i] = r; else v.push(r); this._mfK(v); return { ok: true, z }; },
  ogrenciForm(p) { return this._yaz(p.tur, p.anahtar, p.kimlik, String(p.kimlik).split('-')[0], p.veri); },
  ogrenciFormlari(kim) { return this._mf().filter(r => String(r[3]) === String(kim)).map(r => [r[0], r[1], r[2]]); },
  temaSonuKaydet(p) { const kim = S.ogr.kimlik, v = this._mf().find(r => r[1] === 'temasonu' && r[2] === 'T' + p.tema && r[3] === kim); const d = Object.assign({}, p); if (v && v[5] && v[5].ogretmen) d.ogretmen = v[5].ogretmen; return this._yaz('temasonu', 'T' + p.tema, kim, kim.split('-')[0], d); },
  calismalarim() {
    const kim = S.ogr.kimlik; let d = {}; try { d = JSON.parse(localStorage.getItem('tr6_demo_v1') || '{}'); } catch (e) {}
    return { den: (d.den || []).filter(r => r[1] === kim).map(r => [r[0], r[2], r[3], r[4]]), kon: (d.kon || []).filter(r => r[0] === kim).map(r => [r[1], r[2], r[3], r[4]]),
      acik: (d.acik || []).filter(r => r[1] === kim).map(r => [r[0], r[2], r[3], r[4], r[5], r[6]]), kayit: this._mf().filter(r => r[3] === kim).map(r => [r[0], r[1], r[2], r[5]]) };
  }
});

async function v9Yukle() {
  if (V9.yuk) return; V9.yuk = true;
  try { V9.c = await api('calismalarim'); V9.hata = ''; } catch (e) { V9.c = null; V9.hata = 'Çalışmaların alınamadı: ' + (e.message || e); }
  V9.yuk = false; V9.oz = S.ozet; if (S.v9 || S.ekran === 'ana') mfTazele();
}
const v9Hesap = T => tsHesap(T, V9.c || { den: [], kon: [], acik: [] }, acikMi);
const v9Kayit = (tur, an) => ((V9.c && V9.c.kayit) || []).find(r => r[1] === tur && (an == null || r[2] === an));
const sure9 = sn => { const d = Math.round((sn || 0) / 60); return d < 60 ? d + ' dk' : Math.floor(d / 60) + ' sa ' + (d % 60) + ' dk'; };
const tarih9 = z => z ? new Date(z).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' }) : '';

function calismalarimEkrani() {
  if (!V9.c) { if (!V9.yuk && !V9.hata) v9Yukle(); return `<button class="link" data-v9="">← Ana sayfa</button><h2>📂 Çalışmalarım</h2>${V9.hata ? `<p class="err">${esc(V9.hata)}</p><button class="btn blue" data-v9="yenile">Yeniden dene</button>` : '<div class="spin">Çalışmaların getiriliyor…</div>'}`; }
  const c = V9.c, top = c.den.length, sure = c.den.reduce((a, r) => a + (+r[3] || 0), 0), ort = top ? Math.round(c.den.reduce((a, r) => a + (+r[2] || 0), 0) / top) : 0;
  const temalar = TEMALAR.filter(t => t.metinler.some(m => acikMi(m.id)));
  const FAD = { okuma: '📖 Kitap formu', izleme: '🎬 Film formu', oz: '🪞 Öz değerlendirme', akran: '🤝 Akran değerlendirme', tani: '🩺 Tanılayıcı sınav', temasonu: '🏁 Tema sonu değerlendirme' };
  return `<button class="link" data-v9="">← Ana sayfa</button><h2>📂 Çalışmalarım</h2>
   <div class="pul9"><span><b>${top}</b> çalışma</span><span><b>${sure9(sure)}</b> süre</span><span>Ortalama <b>%${ort}</b></span><span><b>${(c.kayit || []).length}</b> form</span></div>
   <h3>🏁 Temalarım</h3><div class="ts9grid">${temalar.map(t => { const h = v9Hesap(t), k = v9Kayit('temasonu', 'T' + t.no);
     return `<button class="mfkart ogr8" data-v9="ts:${t.no}"><i>${k ? '✅' : h.tamam ? '🏁' : '🧭'}</i><b>${t.no}. Tema: ${esc(t.ad)}</b><small>${h.n} / ${h.ml.length} metin tamam${h.olcme != null ? ' · Tema puanım %' + h.olcme : ''}<br>${k ? 'Tema sonu formunu gönderdin' + ((k[3] || {}).ogretmen ? ' · öğretmenin değerlendirdi' : '') : h.tamam ? 'Tema sonu değerlendirme formun hazır!' : 'Tema bitince tema sonu formun açılır'}</small></button>`; }).join('')}</div>
   <h3>📚 Metin metin çalışmalarım</h3><div class="card"><table class="ytab"><thead><tr><th>Tarih</th><th>Metin · aşama</th><th>Puan</th><th>Süre</th></tr></thead><tbody>
    ${c.den.slice().sort((a, b) => b[0] - a[0]).map(r => `<tr><td>${tarih9(r[0])}</td><td>${esc(MAD(r[1]))}</td><td class="n"><b>%${esc(r[2])}</b></td><td class="n">${sure9(r[3])}</td></tr>`).join('') || '<tr><td colspan="4" class="note">Henüz çalışma yok.</td></tr>'}</tbody></table></div>
   <h3>✍️ Açık uçlu cevaplarım</h3>${c.acik.length ? c.acik.slice().sort((a, b) => b[0] - a[0]).map(r => `<div class="card ac9"><small>${esc(MAD(r[1]))} · ${tarih9(r[0])} · ${esc(r[4])}/${esc(r[5])} puan</small><p><b>${esc(r[2])}</b></p><p class="ans">${esc(r[3])}</p></div>`).join('') : '<p class="note">Henüz açık uçlu cevabın yok.</p>'}
   <h3>📝 Gönderdiğim formlar</h3><div class="card"><table class="ytab"><tbody>${(c.kayit || []).slice().sort((a, b) => b[0] - a[0]).map(r => `<tr><td>${FAD[r[1]] || esc(r[1])}</td><td>${esc(r[1] === 'temasonu' ? r[2].replace('T', '') + '. tema' : r[2])}</td><td>${tarih9(r[0])}</td></tr>`).join('') || '<tr><td class="note">Henüz form göndermedin. Ana sayfadaki “Formlarım” bölümünden kitap ve film formlarını doldurabilirsin.</td></tr>'}</tbody></table></div>`;
}

function temaSonuEkrani(no) {
  if (!V9.c) { if (!V9.yuk && !V9.hata) v9Yukle(); return `<button class="link" data-v9="calis">← Çalışmalarım</button>${V9.hata ? `<p class="err">${esc(V9.hata)}</p>` : '<div class="spin">Hazırlanıyor…</div>'}`; }
  const T = TEMALAR.find(t => t.no === no); if (!T) return '';
  const h = v9Hesap(T), k = v9Kayit('temasonu', 'T' + no), D = V9.d[no] || (V9.d[no] = JSON.parse(JSON.stringify(k ? { oz: k[3].oz || {}, yans: k[3].yans || {}, soz: k[3].soz || '' } : { oz: {}, yans: {}, soz: '' })));
  const geri = `<button class="link" data-v9="calis">← Çalışmalarım</button>`;
  const bas = `<div class="hero t${no}"><h2>🏁 ${no}. Tema Sonu Değerlendirme</h2><p>${esc(T.ad)} · ${esc(S.ogr.ad + ' ' + S.ogr.soyad)} · ${esc(S.ogr.sinif)} / ${esc(S.ogr.no)}</p></div>`;
  if (!h.tamam && !k) {
    const eks = h.metin.filter(x => !x.tamam);
    return geri + bas + `<div class="card">${konus('dusun', `Tema sonu formun, temadaki bütün metinlerin <b>Pekiştirme Testi</b>ni bitirince otomatik hazırlanacak. ${h.n} / ${h.ml.length} metni tamamladın.`)}
     <p><b>Bitirmen gerekenler:</b></p><ul>${eks.map(x => `<li><button class="link" data-yol="${x.m.id}">${esc(x.m.ad)}</button></li>`).join('')}</ul></div>`;
  }
  const og = k && k[3] && k[3].ogretmen;
  return geri + bas + (k ? `<p class="ok8">✅ Bu formu ${tarih9(k[0])} tarihinde gönderdin. İstersen düzeltip yeniden gönderebilirsin.</p>` : `<div class="card">${konus('kutla', 'Temayı tamamladın, tebrikler! Etkinliklerinden senin için tema sonu değerlendirme formu hazırlandı. Kendi puanlarını ver, yansıtma bölümünü doldur ve gönder.')}</div>`)
   + (og && (og.gorus || og.bec) ? `<div class="card ogrt9"><b>👩‍🏫 Öğretmenimin görüşü</b><p>${esc(og.gorus || 'Öğretmenin formunu değerlendirdi.')}</p></div>` : '')
   + `<div class="card"><h3>🧭 Tema yolculuğum</h3>${tsOzet(h)}</div>
   <div class="card"><h3>✅ Haydi, Bitirelim! – Tema ölçme sonucum</h3><p class="ts9buyuk">${h.olcme == null ? '–' : '%' + h.olcme} <small>${h.olcme == null ? '' : KILIM[kilim(h.olcme) - 1]}</small></p><p class="note">Temadaki metinlerin pekiştirme testlerindeki en iyi puanlarının ortalaması.</p></div>
   <div class="card"><h3>📏 Değerlendirelim</h3><p class="note">Ölçütteki her davranışı gerçekleştirme durumuna göre kendine 1-5 arasında puan ver: 1 Gelişmeye Açık · 2 Yeterli · 3 Kısmen Güçlü · 4 Güçlü · 5 Çok Güçlü. “Etkinliklerden” sütunu uygulamadaki çalışmalarından hesaplandı.</p>${tsCizelge(h, { oz: D.oz, ogretmen: og }, 'ogr')}</div>
   <div class="card"><h3>🌈 Bu Tema Başka Tema!</h3>${TS_YANSIMA.map(([kk, l]) => `<label>${esc(l)}</label><textarea rows="2" data-ts="yans|${kk}">${esc(D.yans[kk] || '')}</textarea>`).join('')}</div>
   <div class="card"><h3>🎯 Öğrenme çıktılarım</h3>${tsCiktilar(h)}</div>
   <div class="card"><h3>🔎 Güçlü ve gelişime açık yönlerim</h3>${tsYonler(h)}
    <label>Kendime söz: Sonraki çalışmalar için …………… gayret edeceğim.</label><textarea rows="2" data-ts="soz|" placeholder="Örn. noktalama işaretlerini daha dikkatli kullanmaya">${esc(D.soz || '')}</textarea>
    ${V9.msj ? `<p class="${/✅/.test(V9.msj) ? 'ok8' : 'err'}">${esc(V9.msj)}</p>` : ''}<div class="bar-row"><button class="btn blue" data-v9="tsgonder:${no}">${k ? 'Güncelle ve gönder' : 'Gönder'}</button></div></div>`;
}
async function tsGonder(no) {
  const T = TEMALAR.find(t => t.no === no), h = v9Hesap(T), D = V9.d[no];
  const eksik = Object.keys(TS_OLCUT).some(b => TS_OLCUT[b].some((x, i) => !Number((D.oz[b] || [])[i])));
  if (eksik) { V9.msj = 'Değerlendirelim bölümündeki bütün ölçütlere puan ver.'; return mfTazele(); }
  if (!(D.yans.kelime || '').trim() || !(D.soz || '').trim()) { V9.msj = 'En azından “Temayı bir kelimeyle anlatınız” ve “Kendime söz” bölümlerini doldur.'; return mfTazele(); }
  const sistem = { olcme: h.olcme, n: h.n, top: h.ml.length, sure: h.sure, sayi: h.sayi, bec: {}, cik: h.cik.map(c => [c.kod, c.s, c.p]), guclu: h.guclu.map(k => [k.k, k.p]), gelisim: h.gelisim.map(k => [k.k, k.p]) };
  Object.keys(h.bec).forEach(b => sistem.bec[b] = h.bec[b].map(x => x.s));
  V9.msj = 'Gönderiliyor…'; mfTazele();
  try {
    const r = await api('temaSonuKaydet', { tema: no, temaAd: T.ad, oz: D.oz, yans: D.yans, soz: D.soz, sistem }); if (r && r.hata) throw new Error(r.hata);
    V9.msj = '✅ Tema sonu formun öğretmenine gönderildi.'; V9.c = null; V9.d = {}; await v9Yukle();
  } catch (e) { V9.msj = 'Gönderilemedi: ' + (e.message || e) + ' İnternetini kontrol edip yeniden dene.'; }
  mfTazele();
}

/* ---------- Ana sayfa ve giriş ekranına eklemeler ---------- */
const _ana9 = ana5;
ana5 = function () {
  if (S.v9 === 'calis') return calismalarimEkrani();
  if (S.v9 && S.v9.startsWith('ts:')) return temaSonuEkrani(+S.v9.slice(3));
  if (S.ogr && !V9.yuk && !V9.hata && (!V9.c || V9.oz !== S.ozet)) v9Yukle();
  let h = _ana9();
  const hazir = V9.c ? TEMALAR.filter(t => t.metinler.some(m => acikMi(m.id)) && v9Hesap(t).tamam && !v9Kayit('temasonu', 'T' + t.no)) : [];
  h = h.replace('<button class="btn alt" data-act="gelisim">', `<button class="btn alt" data-v9="calis">📂 Çalışmalarım</button><button class="btn alt" data-act="gelisim">`);
  if (hazir.length) h = h.replace(/(<div class="arac7 ust">)/, `<div class="card ts9hazir">${konus('kutla', `${hazir.map(t => `<b>${t.no}. tema</b>`).join(', ')} bitti! Tema sonu değerlendirme formun hazır.`)}<div class="bar-row">${hazir.map(t => `<button class="btn blue" data-v9="ts:${t.no}">🏁 ${t.no}. tema sonu formunu doldur</button>`).join('')}</div></div>$1`);
  return h.replace(/(<div class="arac7 ust">)/, `$1${kademeDegis()}`);
};
const _giris9 = giris;
giris = function () {
  return `<div class="card kad9">🎓 <b>${SNF}. sınıf</b> kademesi seçili. ${kademeDegis()}</div>` + _giris9().replace('<button class="link" data-act="ogretmen">Öğretmen girişi</button>', '');
};
document.addEventListener('click', ev => { const b = ev.target.closest('[data-act]'); if (b && /^(cikis|anasayfa|ogretmen)$/.test(b.dataset.act)) { S.v9 = null; V9.c = null; V9.d = {}; V9.msj = ''; } if (b && b.dataset.act === 'yeniden') V9.c = null; }, true);
document.addEventListener('click', ev => { const b = ev.target.closest('[data-yol]'); if (b) { S.v9 = null; } }, true);
document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-v9]'); if (!b) return; const p = b.dataset.v9;
  if (p === 'yenile') { V9.hata = ''; V9.c = null; return mfTazele(); }
  if (p.startsWith('tsgonder:')) return tsGonder(+p.split(':')[1]);
  S.v9 = p || null; S.frm = null; V9.msj = ''; if (p === 'calis') { V9.c = null; V9.hata = ''; }
  S.ekran = 'ana'; ciz(); window.scrollTo(0, 0);
});
const tsGir = t => { if (!t.dataset || !t.dataset.ts || !S.v9 || !S.v9.startsWith('ts:')) return; const D = V9.d[+S.v9.slice(3)]; if (!D) return; const [yer, a, i] = t.dataset.ts.split('|');
  if (yer === 'oz') (D.oz[a] = D.oz[a] || [])[+i] = t.value ? +t.value : null; else if (yer === 'yans') D.yans[a] = t.value; else if (yer === 'soz') D.soz = t.value; V9.msj = ''; };
document.addEventListener('input', ev => tsGir(ev.target));
document.addEventListener('change', ev => tsGir(ev.target));

/* ===================== v10 ÖĞRENCİ: zümre sistemine uyarlama ===================== */
const _giris10 = giris;
giris = function () {
  return _giris10().replace('<label for="g-s">Sınıfın</label><input id="g-s" placeholder="örn. 6A"', '<label for="g-s">Şuben</label><input id="g-s" placeholder="örn. ' + SNF + 'A"')
    .replace('İlk kez giriyorsan bilgilerini yaz:', 'Bilgilerini öğretmeninin listesindeki gibi yaz:');
};

/* ===================== v11 ÖĞRENCİ: Okuma hızım ve konuşma sınavlarım ===================== */
const _calis11 = calismalarimEkrani;
calismalarimEkrani = function () {
  let h = _calis11(); const c = V9.c; if (!c) return h;
  const k = c.kayit || [], ok = k.filter(r => r[1] === 'okuma1dk').sort((a, b) => a[0] - b[0]), ks = k.filter(r => r[1] === 'konusma').sort((a, b) => b[0] - a[0]);
  if (!ok.length && !ks.length) return h;
  const mx = Math.max(...ok.map(r => +r[3].kelime || 0), 1);
  const ek = (ok.length ? `<h3>⏱️ Okuma hızım</h3><div class="card"><p>Bir dakikada okuduğun kelime sayısı. Son ölçüm: <b>${esc(ok.at(-1)[3].kelime)}</b> kelime${ok.length > 1 ? (ok.at(-1)[3].kelime - ok.at(-2)[3].kelime >= 0 ? ' · bir önceki ölçüme göre <b>+' + (ok.at(-1)[3].kelime - ok.at(-2)[3].kelime) + '</b> 🎉' : ' · biraz daha sesli okuma pratiği yapalım') : ''}</p>
     <div class="okb11">${ok.map(r => `<div><span style="height:${Math.round((+r[3].kelime || 0) / mx * 100)}%"></span><b>${esc(r[3].kelime)}</b><small>${tarih9(r[0])}</small></div>`).join('')}</div></div>` : '')
    + (ks.length ? `<h3>🎤 Konuşma sınavlarım</h3>${ks.map(r => { const d = r[3] || {}; return `<div class="card"><small>${esc(d.sinav || '')} · ${tarih9(r[0])}</small><p><b>${esc(d.konu || '')}</b></p><p>Notun: <b>${esc(d.not100)}</b></p>
      <table class="ytab"><tbody>${(d.kriter || []).map((x, i) => `<tr><td>${esc(x)}</td><td>${esc(KILIM[(d.puan || [])[i] - 1] || '')}</td></tr>`).join('')}</tbody></table>${d.not ? `<p class="note">Öğretmeninin notu: ${esc(d.not)}</p>` : ''}</div>`; }).join('')}` : '');
  const isaret = '<h3>📚 Metin metin çalışmalarım</h3>';
  h = h.includes(isaret) ? h.replace(isaret, ek + isaret) : h + ek;
  return h.replace(/<td>okuma1dk<\/td><td>[^<]*<\/td>/g, '<td>⏱️ 1 dakika okuma</td><td></td>').replace(/<td>konusma<\/td><td>[^<]*<\/td>/g, '<td>🎤 Konuşma sınavı</td><td></td>');
};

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

/* ===================== v13 ÖĞRENCİ: Günün görevi (kişisel rota), yazma koçu, kelimelerim (kelimeden yazıya), okuma, konuşma, seviye/seri/sınıf hedefi ===================== */
const V13 = { d: null, msj: '', g: null, gyuk: false, oz: null, ozyuk: false };
const kayitlar13 = (tur, an) => ((V9.c && V9.c.kayit) || []).filter(r => r[1] === tur && (an == null || r[2] === an));
const kayit13 = (tur, an) => kayitlar13(tur, an).sort((a, b) => b[0] - a[0])[0];
const veri13 = (tur, an, bos) => { const k = kayit13(tur, an); return JSON.parse(JSON.stringify((k && k[3]) || bos)); };
async function kaydet13(tur, an, veri) {
  const r = await api('ogrenciForm', { kimlik: S.ogr.kimlik, tur, anahtar: an, veri }); if (r && r.hata) throw new Error(r.hata);
  if (V9.c) { const l = V9.c.kayit = V9.c.kayit || [], i = l.findIndex(x => x[1] === tur && x[2] === an), satir = [Date.now(), tur, an, veri]; if (i >= 0) l[i] = satir; else l.push(satir); }
  V13.oz = null;
}
const git13 = (e, d) => { V13.d = d || null; V13.msj = ''; S.v13 = e; S.v9 = null; S.ekran = 'ana'; ciz(); window.scrollTo(0, 0); };
const geri13 = (h = '') => `<div class="bar-row"><button class="btn alt sm" data-v13="${h}">← ${h ? 'Geri' : 'Ana sayfa'}</button></div>`;
const msj13 = () => V13.msj ? `<p class="${/^✅/.test(V13.msj) ? 'ok8' : 'err'}">${esc(V13.msj)}</p>` : '';
const secB13 = (ops, ad, secili, kilit, dogru) => `<div class="sec12">${ops.map((o, i) => `<button class="sec12b ${kilit ? (i === dogru ? 'dg' : i === secili ? 'yn' : '') : secili === i ? 'on' : ''}" data-v13="${ad}:${i}" ${kilit ? 'disabled' : ''}>${o}</button>`).join('')}</div>`;
const benimPuan13 = () => puanHesap13(((V9.c && V9.c.kayit) || []));
async function ozYukle13() { if (V13.ozyuk) return; V13.ozyuk = true; try { V13.oz = await api('sinifOzet'); } catch (e) { V13.oz = {}; } V13.ozyuk = false; mfTazele(); }
async function gorevYukle13() { if (V13.gyuk) return; V13.gyuk = true; try { V13.g = (await api('gorevlerim')) || []; } catch (e) { V13.g = []; } V13.gyuk = false; mfTazele(); }

/* ================= Ana sayfa ================= */
function rotaBugun13() { const v = veri13('rota', 'durum', {}); return (v.log || []).find(x => x.g === bugun12()); }
function gorevDurum13(g) {
  const [z, id, v] = g;
  if (v.tur === 'metin') return (V9.c && (V9.c.den || []).some(d => d[1] === v.hedef && d[0] >= z));
  if (v.tur === 'kelime') { const k = veri13('kelime', 'kutu', {}); return ((k.gunler || []).filter(x => new Date(x + 'T23:59:59').getTime() >= z).length) >= (+v.hedef || 3); }
  return !!kayit13({ yazma: 'yazma', okuma: 'okuma', konusma: 'konusmaoz' }[v.tur], id);
}
const GTUR13 = { metin: ['🏝️', 'Metin durakları'], yazma: ['✍️', 'Yazma koçu'], okuma: ['📖', 'Okuma'], kelime: ['🔤', 'Kelime tekrarı'], konusma: ['🎤', 'Konuşma'] };
function anaEk13() {
  if (!V13.g && !V13.gyuk) gorevYukle13(); if (!V13.oz && !V13.ozyuk) ozYukle13();
  const P = benimPuan13(), sv = seviye13(P.xp), seri = seri13(P.gunler), bugun = rotaBugun13(), oz = V13.oz || {};
  const { h, metinler, onceki } = haftaninMetni12(SNF), gl = (V13.g || []).filter(g => GTUR13[g[2].tur]), acik = gl.filter(g => !gorevDurum13(g));
  return `<div class="card hero13">
    <div class="sv13"><span class="svik13">${sv.ik}</span><div><b>${sv.ad}</b><small>${sv.no}. seviye · ⭐ ${P.xp} puan${sv.sonraki ? ' · ' + sv.sonraki + ' için ' + (sv.ust - P.xp) + ' puan' : ''}</small><span class="hbar12"><i style="width:${sv.yuzde}%"></i></span></div><div class="seri13"><b>🔥 ${seri}</b><small>gün seri</small></div></div>
    <button class="rota13b ${bugun ? 'bitti' : ''}" data-v13="rota"><span>${bugun ? '✅' : '🚀'}</span><div><b>${bugun ? 'Bugünün görevi tamam!' : 'Günün görevi'}</b><small>${bugun ? bugun.d + '/' + bugun.t + ' doğru · İstersen bir tur daha çalış' : 'Sana özel 10 dakikalık çalışma: tekrarlar, zorlandığın konular, yeni kelimeler'}</small></div></button>
    ${oz.hedef ? `<div class="sinif13"><small>🤝 ${esc(S.ogr.sinif)} sınıf hedefi · bu hafta</small><span class="hbar12"><i style="width:${Math.min(100, Math.round(oz.gun / oz.hedef * 100))}%"></i></span><small>${oz.gun} / ${oz.hedef} çalışma günü ${oz.gun >= oz.hedef ? '🎉 Sınıfça başardınız!' : '· Her çalışman sınıfına da katkı'}</small></div>` : ''}
  </div>
  <div class="dort13">${[['yazma', '✍️', 'Yazma koçu', 'Yaz, koçun anında puanlasın'], ['kelime', '🔤', 'Kelimelerim', 'Öğren, tekrar et, yazında kullan'], ['okuma', '📖', 'Okuma', 'Hızını ve anlamanı ölç'], ['konusma', '🎤', 'Konuşma', 'Kaydet, dinle, değerlendir']]
    .map(([k, i, a, x]) => `<button data-v13="${k}"><span>${i}</span><b>${a}</b><small>${x}</small></button>`).join('')}</div>
  ${h ? `<div class="card hafta13"><small>📅 Bu hafta · ${h.no}. hafta · ${esc(h.tarih)} · ${esc(h.tema.split(' → ').at(-1))}</small>
    ${metinler.length ? `<div class="bar-row">${metinler.map(m => acikMi(m.id) ? `<button class="btn ${onceki ? 'alt' : 'blue'} sm" data-yol="${m.id}">🏝️ ${esc(m.ad)}</button>` : '').join('')}</div>` : ''}
    ${acik.length ? `<h4>📌 Öğretmeninin verdiği görevler</h4>${acik.map(g => { const [, id, v] = g, [ik, ad] = GTUR13[v.tur]; return `<div class="gorev12"><span class="gik12">${ik}</span><div><b>${esc(v.baslik || ad)}</b><small>${v.son ? kalanGun13(v.son) : ''}</small></div>${v.tur === 'metin' ? (acikMi(v.hedef) ? `<button class="btn blue sm" data-yol="${esc(v.hedef)}">Başla</button>` : '') : `<button class="btn blue sm" data-v13="gorev:${esc(id)}">Başla</button>`}</div>`; }).join('')}` : gl.length ? '<p class="note">✅ Öğretmeninin verdiği görevlerin hepsini yaptın.</p>' : ''}</div>` : ''}`;
}
const norm13 = s => String(s || '').toLocaleLowerCase('tr-TR').replace(/[’']/g, '').replace(/[^a-zçğıöşü0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const kalanGun13 = s => { const g = Math.ceil((new Date(s + 'T23:59:59') - Date.now()) / 864e5); return g < 0 ? 'Süresi geçti' : g === 0 ? 'Bugün son gün' : g + ' gün kaldı'; };
const _ana13 = ana5;
ana5 = function () {
  if (S.v13 && S.ogr) { try { return EKRAN13(S.v13); } catch (e) { console.error(e); return geri13() + `<p class="err">${esc(e.message)}</p>`; } }
  const h = _ana13(); if (!S.ogr || S.v9) return h;
  const i = h.indexOf('<div class="arac7 ust">'); if (i < 0) return h;
  const j = h.indexOf('</div>', i) + 6;
  const h2 = h.slice(0, i).replace(/<span>🔥 En uzun seri:[^<]*<\/span>/, '').replace('Öğretmeninin açtığı metinler birer ada. Her adada durakları geç, yıldız topla, rozet kazan.', 'Bugün Türkçende bir adım daha!');
  return h2 + anaEk13() + `<h3 class="kitap13">📘 Ders kitabı metinleri</h3>` + h.slice(i, j).replace('arac7 ust', 'arac7 ust kucuk13') + h.slice(j);
};
function EKRAN13(e) {
  const [k, a, b] = e.split(':');
  if (k === 'rota') return rota13();
  if (k === 'yazma') return yazmaListe13();
  if (k === 'yz') return yazmaKoc13(a);
  if (k === 'kelime') return kelimelerim13();
  if (k === 'okuma') return okumaListe13();
  if (k === 'ok') return okuma13(a, b);
  if (k === 'konusma') return konusma13(a);
  return geri13();
}

/* ================= GÜNÜN GÖREVİ: kişisel öğrenme rotası ================= */
function soruBankasi13() {
  const l = []; TEMALAR.forEach(t => t.metinler.forEach(m => { if (!acikMi(m.id)) return; (m.sorular || []).forEach((q, i) => { if (['mc', 'tf', 'yaz'].includes(q.t)) l.push({ id: m.id + '#' + i, q, m }); }); }));
  return l;
}
function rotaKur13() {
  const v = veri13('rota', 'durum', { q: {}, log: [] }), b = bugun12(), banka = soruBankasi13(), Q = v.q || {};
  const kon = {}; ((V9.c && V9.c.kon) || []).forEach(r => { const x = kon[r[1]] = kon[r[1]] || { d: 0, t: 0 }; x.d += +r[2]; x.t += +r[3]; });
  const zayif = Object.entries(kon).filter(([, x]) => x.t >= 2).sort((a, c) => a[1].d / a[1].t - c[1].d / c[1].t).slice(0, 3).map(([k]) => k);
  const hafta = haftaninMetni12(SNF).metinler.map(m => m.id), sec = new Set(), items = [];
  const ekle = (l, n, kaynak) => { karistir12(l).filter(x => !sec.has(x.id)).slice(0, n).forEach(x => { sec.add(x.id); items.push({ tip: 'soru', kaynak, ...x }); }); };
  ekle(banka.filter(x => Q[x.id] && Q[x.id][1] <= b && Q[x.id][0] < 5).sort((a, c) => Q[a.id][1].localeCompare(Q[c.id][1])), 3, 'tekrar');
  ekle(banka.filter(x => zayif.includes(x.q.k) && !Q[x.id]), 3, 'zayif');
  ekle(banka.filter(x => hafta.includes(x.m.id) && !Q[x.id]), 2, 'hafta');
  ekle(banka.filter(x => !Q[x.id]), 8 - items.length, 'yeni');
  if (items.length < 8) ekle(banka, 8 - items.length, 'karisik');
  const kv = veri13('kelime', 'kutu', { k: {}, gunler: [], ekle: [] }), havuz = kelimeHavuz13(), kelSira = kelimeSira13(kv, havuz).slice(0, 2);
  kelSira.forEach(w => items.push({ tip: 'kelime', w, an: havuz.get(w), ops: karistir12([w, ...karistir12([...havuz.keys()].filter(x => x !== w)).slice(0, 3)]) }));
  const gunNo = new Date().getDate();
  if (gunNo % 2) { const c = CUMLE12[gunNo % CUMLE12.length]; items.push({ tip: 'cumle', c }); }
  else { const e = EKKOK12[gunNo % EKKOK12.length], kk = e.kok.replace('-', ''); items.push({ tip: 'ekkok', e, ops: karistir12([kk, ...[...new Set([e.k.slice(0, Math.max(2, kk.length - 1)), e.k.slice(0, kk.length + 2), e.k.slice(0, kk.length + 1)].filter(x => x !== kk && x.length < e.k.length))].slice(0, 3)]) }); }
  const yw = [...havuz.keys()].find(w => kv.k[w] && !kv.k[w][2]) || [...havuz.keys()][gunNo % Math.max(1, havuz.size)];
  if (yw) items.push({ tip: 'yaz', w: yw, an: havuz.get(yw) });
  items.forEach(x => { if (x.tip === 'soru' && x.q.t === 'mc') x.ops = karistir12(x.q.o.map((o, i) => [o, i])); });
  return { mod: 'rota', items, i: 0, dogru: 0, v, kv, zayif, cevap: null, durum: null, giris: '' };
}
const KAYNAK13 = { tekrar: ['🔁', 'Tekrar: bunu daha önce yanlış yapmıştın'], zayif: ['🌱', 'Zorlandığın bir konu'], hafta: ['📅', 'Bu haftanın metninden'], yeni: ['✨', 'Yeni soru'], karisik: ['🎲', 'Karışık'] };
function rota13() {
  let d = V13.d; if (!d || d.mod !== 'rota') d = V13.d = rotaKur13();
  const n = d.items.length;
  if (!n) return geri13() + `<div class="card">${konus('dusun', 'Öğretmenin metin açınca sana özel görevler burada belirecek.')}</div>`;
  if (d.i >= n) return rotaSon13();
  const x = d.items[d.i], cevapli = d.durum != null;
  let ic = '';
  if (x.tip === 'soru') {
    const q = x.q, [ik, ka] = KAYNAK13[x.kaynak];
    ic = `<div class="kay13">${ik} ${ka} · ${esc(KAD(q.k) || '')} · <small>${esc(x.m.ad)}</small></div><p class="soru13">${q.q}</p>`;
    if (q.t === 'mc') ic += secB13(x.ops.map(o => o[0]), 'rc', d.cevap, cevapli, x.ops.findIndex(o => o[1] === 0));
    else if (q.t === 'tf') ic += secB13(['✔️ Doğru', '✖️ Yanlış'], 'rc', d.cevap, cevapli, q.a ? 0 : 1);
    else ic += `<input class="giris13" data-y13="giris" value="${esc(d.giris)}" ${cevapli ? 'readonly' : ''} placeholder="Cevabını yaz">${cevapli ? '' : '<div class="bar-row"><button class="btn blue" data-v13="ryaz">Kontrol et</button></div>'}`;
    if (cevapli) ic += `<div class="geri13 ${d.durum ? 'ok' : 'no'}"><b>${d.durum ? '✅ Doğru!' : '❌ Doğrusu:'}</b> ${!d.durum && q.t === 'yaz' ? esc(q.a[0]) + ' ' : ''}${q.x ? '<p>💡 ' + q.x + '</p>' : ''}</div>`;
  } else if (x.tip === 'kelime') {
    ic = `<div class="kay13">🔤 Kelime tekrarı</div><p class="anlam12">“${esc(x.an)}”</p><p class="note">Bu anlama gelen kelime hangisi?</p>` + secB13(x.ops.map(esc), 'rc', d.cevap, cevapli, x.ops.indexOf(x.w));
  } else if (x.tip === 'cumle') {
    ic = `<div class="kay13">🔗 Cümle birleştirme</div><p class="cum12">1️⃣ ${esc(x.c.a)}<br>2️⃣ ${esc(x.c.b)}</p><p>Bu iki cümleyi <b>${esc(x.c.bag)}</b> ile tek cümle yap.</p><textarea rows="2" data-y13="giris" ${cevapli ? 'readonly' : ''}>${esc(d.giris)}</textarea>`
      + (cevapli ? `<div class="geri13 ${d.durum ? 'ok' : 'no'}"><b>${d.durum ? '✅ Harika!' : '💡 Örnek:'}</b> ${esc(x.c.kabul[0])}</div>` : `<div class="bar-row"><button class="btn blue" data-v13="rcumle">Kontrol et</button></div>`);
  } else if (x.tip === 'ekkok') {
    const e = x.e; ic = `<div class="kay13">🧩 Ek-kök</div><p class="anlam12">${esc(e.k)}</p><p class="note">Bu kelimenin kökü hangisi?</p>` + secB13(x.ops.map(esc), 'rc', d.cevap, cevapli, x.ops.indexOf(e.kok.replace('-', '')))
      + (cevapli ? `<p class="parca12k"><span class="kok12">${esc(e.kok)}</span>${e.y.map(y => `<span class="yap12">${esc(y)}</span>`).join('')}${e.c.map(y => `<span class="cek12">${esc(y)}</span>`).join('')}</p><p class="note">🟦 kök · 🟩 yapım eki (yeni kelime yapar) · 🟧 çekim eki · ${esc(e.anl)}</p>` : '');
  } else if (x.tip === 'yaz') {
    ic = `<div class="kay13">✍️ Kelimeden yazıya</div><p><b>${esc(x.w)}</b>: ${esc(x.an)}</p><p>Bu kelimeyi kullanarak kendi cümleni yaz.</p><textarea rows="2" data-y13="giris" ${cevapli ? 'readonly' : ''}>${esc(d.giris)}</textarea>`
      + (d.sorun && !cevapli ? `<ul class="sor13">${d.sorun.map(s => `<li>${esc(s)}</li>`).join('')}</ul>` : '') + (cevapli ? `<div class="geri13 ok"><b>✅ Güzel cümle!</b> “${esc(x.w)}” artık senin kelime hazinende.</div>` : `<div class="bar-row"><button class="btn blue" data-v13="ryazkel">Kontrol et</button>${d.deneme >= 2 ? '<button class="btn alt" data-v13="rgec">Geç</button>' : ''}</div>`);
  }
  return geri13() + `<div class="rotabas13"><b>🚀 Günün görevi</b><span>${d.i + 1} / ${n}</span></div><span class="hbar12 buyuk"><i style="width:${Math.round(d.i / n * 100)}%"></i></span>
    <div class="card rota13">${ic}${cevapli ? `<div class="bar-row"><button class="btn blue big11" data-v13="rdevam">${d.i === n - 1 ? 'Bitir 🏁' : 'Devam →'}</button></div>` : ''}</div>`;
}
function rotaCevap13(dogru) {
  const d = V13.d, x = d.items[d.i], b = bugun12(); d.durum = dogru; if (dogru) d.dogru++;
  if (x.tip === 'soru') { const Q = d.v.q = d.v.q || {}, s = Q[x.id]; if (dogru) { const kutu = s ? Math.min(5, s[0] + 1) : 2; Q[x.id] = [kutu, gunEkle12(b, ARALIK12[kutu])]; } else Q[x.id] = [1, gunEkle12(b, 1)]; }
  if (x.tip === 'kelime' || x.tip === 'yaz') { const K = d.kv.k[x.w] || [0, b]; if (x.tip === 'kelime') { K[0] = dogru ? Math.min(5, K[0] + 1) : 1; K[1] = gunEkle12(b, dogru ? ARALIK12[K[0]] : 1); } else { K[2] = 1; if (!K[0]) { K[0] = 1; K[1] = gunEkle12(b, 1); } } d.kv.k[x.w] = K; }
  mfTazele();
}
async function rotaKaydet13() {
  const d = V13.d, b = bugun12(), log = d.v.log = d.v.log || [], i = log.findIndex(x => x.g === b);
  if (i >= 0) { log[i].d += d.dogru; log[i].t += d.items.length; } else log.push({ g: b, d: d.dogru, t: d.items.length });
  d.v.log = log.slice(-120); if (!d.kv.gunler.includes(b)) d.kv.gunler.push(b);
  try { await kaydet13('rota', 'durum', d.v); await kaydet13('kelime', 'kutu', d.kv); d.kaydedildi = true; } catch (e) { V13.msj = 'Kaydedilemedi: ' + e.message; }
  mfTazele(); if (typeof konfeti === 'function' && d.dogru / d.items.length >= .7) setTimeout(konfeti, 80);
}
function rotaSon13() {
  const d = V13.d, n = d.items.length, P = benimPuan13(), sv = seviye13(P.xp), yarin = Object.values(d.v.q || {}).filter(q => q[1] <= gunEkle12(bugun12(), 1) && q[0] < 5).length;
  if (!d.kaydedildi && !d.kaydediliyor) { d.kaydediliyor = true; rotaKaydet13(); }
  const oran = d.dogru / n, soz = oran >= .9 ? 'Muhteşemsin! 🌟' : oran >= .7 ? 'Çok iyi gidiyorsun! 💪' : oran >= .5 ? 'Güzel çalıştın, yanlışların yarın karşına çıkacak.' : 'Hatalar öğrenmenin parçası. Yarın bu soruları yeniden göreceksin ve daha iyi olacaksın!';
  return geri13() + `<div class="card son13"><h2>🏁 Günün görevi bitti!</h2><p class="buyuk13">${d.dogru} / ${n} doğru</p><p>${soz}</p>
    <div class="stats"><div class="stat"><b>+${d.dogru * 10 + n * 2}</b><span>puan kazandın</span></div><div class="stat"><b>🔥 ${seri13(P.gunler)}</b><span>gün seri</span></div><div class="stat"><b>${sv.ik}</b><span>${sv.ad}</span></div></div>
    ${yarin ? `<p class="note">🔁 Yarın ${yarin} soruyu yeniden göreceksin. Aralıklarla tekrar etmek öğrendiklerini kalıcı yapar.</p>` : ''}${d.zayif.length ? `<p class="note">🌱 Üzerinde çalıştığın konular: ${d.zayif.map(k => esc(KAD(k))).join(', ')}</p>` : ''}
    ${msj13()}<div class="bar-row"><button class="btn alt" data-v13="">Ana sayfa</button><button class="btn blue" data-v13="rotayeni">Bir tur daha</button></div></div>`;
}

/* ================= YAZMA KOÇU ================= */
const taslakAnahtar13 = an => 'z13_taslak_' + (S.ogr ? S.ogr.kimlik : '') + '_' + an;
function yazmaListe13() {
  const l = kayitlar13('yazma').filter(r => r[3].durum && r[3].durum !== 'taslak').sort((a, b) => b[0] - a[0]);
  const gy = (V13.g || []).filter(g => g[2].tur === 'yazma' && !kayit13('yazma', g[1]));
  return geri13() + `<h2>✍️ Yazma koçu</h2><div class="card">${konus('dusun', 'Yaz, sonra <b>“Koçum kontrol etsin”</b> düğmesine bas. Koçun yazını hemen puanlar, hatalarını işaretler ve neyi geliştirebileceğini söyler. Düzelt, yeniden kontrol ettir, puanını yükselt!')}</div>
   ${gy.length ? `<div class="card"><h3>📌 Öğretmeninin verdiği yazma görevleri</h3>${gy.map(g => `<button class="card yazl12" data-v13="yz:${esc(g[1])}"><b>${esc(g[2].konu || g[2].baslik)}</b><small>${esc((YAZMA12[g[2].yazTur] || {}).ad || '')}${g[2].son ? ' · ' + kalanGun13(g[2].son) : ''}</small></button>`).join('')}</div>` : ''}
   <div class="card"><h3>Yeni yazı</h3><div class="atg12">${Object.entries(YAZMA12).map(([k, t]) => `<button data-v13="yzyeni:${k}"><span>${t.ikon}</span><b>${t.ad}</b><small>${esc(YAZMA_KONU12[k][0])}…</small></button>`).join('')}</div></div>
   ${l.length ? `<h3>Yazılarım</h3>${l.map(r => { const v = r[3]; return `<div class="card yazl13"><b>${esc(v.konu || 'Yazı')}</b><small>${tarih9(r[0])} · ${v.kel || 0} kelime · koç puanı <b>${v.puan}</b>${(v.surumler || []).length > 1 ? ' (ilk: ' + v.surumler[0] + ')' : ''}${(v.hedefKullanilan || []).length ? ' · ✍️ ' + v.hedefKullanilan.length + ' hedef kelime' : ''}</small></div>`; }).join('')}` : ''}`;
}
function yazmaDurum13(an) {
  if (V13.d && V13.d.mod === 'yz' && V13.d.an === an) return V13.d;
  const g = (V13.g || []).find(x => x[1] === an), k = kayit13('yazma', an), kv = veri13('kelime', 'kutu', { k: {} }), havuz = kelimeHavuz13();
  const ogrenilen = [...havuz.keys()].filter(w => kv.k[w] && kv.k[w][0] >= 1 && !kv.k[w][2]), hedefKelime = karistir12(ogrenilen.length >= 3 ? ogrenilen : [...havuz.keys()]).slice(0, 3);
  let taslak = ''; try { taslak = localStorage.getItem(taslakAnahtar13(an)) || ''; } catch (e) {}
  const v = k ? k[3] : null, tur = g ? g[2].yazTur || 'hikaye' : v ? v.tur : V13.yeniTur || 'hikaye';
  return V13.d = { mod: 'yz', an, tur, konu: g ? g[2].konu || g[2].baslik : v ? v.konu : '', gorev: !!g, metin: v ? v.metin : taslak, hedefKelime: v ? v.hedefKelime || hedefKelime : hedefKelime, surumler: v ? v.surumler || [] : [], a: null, gonderildi: !!v };
}
function yazmaKoc13(an) {
  const d = yazmaDurum13(an), T = YAZMA12[d.tur] || YAZMA12.hikaye, a = d.a, onceki = kayitlar13('yazma').filter(r => r[2] !== an && r[3].durum === 'gonderildi').sort((x, y) => y[0] - x[0])[0];
  let h = geri13('yazma') + `<h2>${T.ikon} ${esc(T.ad)}</h2>
    <div class="card">${d.gorev || d.gonderildi ? `<p class="konu13">📝 ${esc(d.konu)}</p>` : `<label>Konun</label><input data-y13="konu" value="${esc(d.konu)}" list="k13"><datalist id="k13">${YAZMA_KONU12[d.tur].map(k => `<option value="${esc(k)}">`).join('')}</datalist>`}
    <p class="hk13">🎯 Hedef kelimeler (kullanırsan bonus puan): ${d.hedefKelime.map(w => `<span class="${d.metin && kullandi13(d.metin, w) ? 'on' : ''}">${esc(w)}</span>`).join('')}</p>
    <details class="ac11"><summary>💡 Yazmadan önce planla</summary>${T.plan.map(([, l]) => `<p class="note">• ${esc(l)}</p>`).join('')}<p class="note">Paragraflar arasında boş satır bırak: giriş, gelişme, sonuç.</p></details>
    <textarea rows="13" data-y13="metin" ${d.gonderildi ? 'readonly' : ''} placeholder="Başlığını yaz, sonra paragraflarını yaz…">${esc(d.metin || '')}</textarea>
    <p class="note" id="yz13say">${kelimeler12(d.metin).length} kelime · hedef ${({ '5': 100, '6': 120, '7': 150 })[SNF] || 120}</p>
    ${d.gonderildi ? (V13.msj ? msj13() : '<p class="ok8">📨 Bu yazını gönderdin.</p>') : `<div class="bar-row"><button class="btn blue big11" data-v13="yzkontrol">🔍 Koçum kontrol etsin</button></div>`}</div>`;
  if (a) {
    const tipler = {}; a.sorun.forEach(s => tipler[s.tip] = (tipler[s.tip] || 0) + 1);
    h += `<div class="card koc13"><div class="kocbas13"><div class="puan13"><b>${a.top}</b><small>/100</small></div><div>${d.surumler.length > 1 ? `<p>📈 ${d.surumler.join(' → ')}${a.top > d.surumler[d.surumler.length - 2] ? ' · Puanın yükseldi!' : ''}</p>` : '<p>İlk kontrol</p>'}
      ${onceki && onceki[3].hata100 != null ? `<p class="note">Önceki yazında 100 kelimede ${onceki[3].hata100} hata vardı, şimdi ${a.hata100}${a.hata100 < onceki[3].hata100 ? ' 🎉' : ''}.</p>` : ''}</div></div>
      ${a.olcut.map((o, i) => `<div class="olc13"><span>${esc(o)}</span><span class="hbar12"><i style="width:${a.puan[i] * 25}%"></i></span><b>${YDUZEY12[a.puan[i] - 1]}</b></div>`).join('')}
      <p>💪 <b>Güçlü yanın:</b> ${esc(a.guclu)}</p><p>🌱 <b>Şimdi şunu dene:</b> ${esc(a.adim)}</p>
      ${a.hedefKullanilan.length ? `<p>🎯 Hedef kelimelerden kullandıkların: <b>${a.hedefKullanilan.map(esc).join(', ')}</b></p>` : ''}
      ${a.sorun.length ? `<div class="tip13">${Object.entries(tipler).map(([t, n]) => `<span class="yz13 ${t}">${SORUNAD13[t][0]} ${SORUNAD13[t][1]}: ${n}</span>`).join('')}</div><p class="note">İşaretli kelimelere dokun ya da üzerine gel; ne yapman gerektiğini görürsün.</p>
        <div class="isaretli13">${yazmaIsaretli13(a)}</div><ul class="sor13">${[...new Set(a.sorun.map(s => s.mesaj))].slice(0, 8).map(s => `<li>${esc(s)}</li>`).join('')}</ul>` : '<p class="ok8">Koçun yazım ve noktalama hatası bulmadı. 👏</p>'}
      <p class="note">Koç; uzunluğa, paragraflara, kelime çeşitliliğine, yazım ve noktalamaya bakar. Yazının ne kadar ilgi çekici olduğunu ölçemez: bunun için yazını bir arkadaşına ya da ailene okut.</p>
      ${d.gonderildi ? '' : `${msj13()}<div class="bar-row"><button class="btn alt" data-v13="yzkontrol">🔁 Düzelttim, yeniden kontrol et</button><button class="btn blue" data-v13="yzgonder">📨 Yazımı gönder</button></div>`}</div>`;
  }
  return h;
}

/* ================= KELİMELERİM ================= */
function kelimeHavuz13() {
  const h = new Map(), ekle = (w, a) => { w = kucuk13(w).trim(); if (w && a && !h.has(w)) h.set(w, a); };
  (typeof v7acikMetinler === 'function' ? v7acikMetinler() : []).forEach(m => ((typeof KELIMELER !== 'undefined' && KELIMELER[m.id]) || []).forEach(([w, a]) => ekle(w, a)));
  OKUMA12.filter(p => p.kademe.includes(SNF)).forEach(p => p.kel.forEach(([w, a]) => ekle(w, a)));
  return h;
}
function kelimeSira13(v, h) { const K = v.k || {}, b = bugun12(); return [...[...h.keys()].filter(w => K[w] && K[w][1] <= b && K[w][0] < 5).sort((a, c) => K[a][1].localeCompare(K[c][1])), ...[...h.keys()].filter(w => !K[w]).slice(0, 4)]; }
function kelimelerim13() {
  const h = kelimeHavuz13(); let d = V13.d; if (!d || d.mod !== 'kel') d = V13.d = { mod: 'kel', v: veri13('kelime', 'kutu', { k: {}, gunler: [], ekle: [] }), sec: null, giris: '' };
  const K = d.v.k, ogr = [...h.keys()].filter(w => K[w] && K[w][0] >= 4), cal = [...h.keys()].filter(w => K[w] && K[w][0] < 4), kul = [...h.keys()].filter(w => K[w] && K[w][2]), sira = kelimeSira13(d.v, h);
  let ust = geri13() + `<h2>🔤 Kelimelerim</h2><div class="stats"><div class="stat"><b>${ogr.length}</b><span>🏆 öğrendiğim</span></div><div class="stat"><b>${cal.length}</b><span>📚 çalıştığım</span></div><div class="stat"><b>${kul.length}</b><span>✍️ cümlede kullandığım</span></div><div class="stat"><b>${h.size}</b><span>metinlerdeki kelime</span></div></div>
    <div class="card">${konus('dusun', 'Bir kelimeyi gerçekten öğrenmek için onu birkaç kez farklı günlerde hatırlaman ve kendi cümlende kullanman gerekir. Kelimeye dokun, cümlende kullan!')}</div>`;
  if (d.sec) {
    const w = d.sec; ust += `<div class="card kart12"><p class="anlam12">${esc(w)}</p><p>${esc(h.get(w))}</p>${K[w] && K[w][2] ? '<p class="ok8">✍️ Bu kelimeyi cümlende kullandın.</p>' : ''}
      <label>“${esc(w)}” kelimesiyle bir cümle yaz</label><textarea rows="2" data-y13="giris">${esc(d.giris)}</textarea>${d.sorun ? `<ul class="sor13">${d.sorun.map(s => `<li>${esc(s)}</li>`).join('')}</ul>` : ''}${msj13()}
      <div class="bar-row">${TTS.var ? `<button class="btn alt sm" data-v7="soyle:${esc(w)}">🔊</button>` : ''}<button class="btn blue" data-v13="kcumle">Kontrol et</button><button class="btn alt" data-v13="ksec:">Kapat</button></div></div>`;
  }
  ust += `<div class="bar-row">${sira.length ? `<button class="btn blue big11" data-v13="rota">🔁 Tekrar zamanı gelen ${sira.length} kelimeyi Günün görevinde çalış</button>` : ''}</div>`;
  const kutu = w => !K[w] ? 'Yeni' : K[w][0] >= 4 ? '🏆' : K[w][0] + '. kutu';
  return ust + `<div class="kliste13">${[...h.keys()].sort((a, b) => (K[b] ? K[b][0] : -1) - (K[a] ? K[a][0] : -1)).map(w => `<button data-v13="ksec:${esc(w)}" class="${K[w] && K[w][0] >= 4 ? 'ogr' : ''}"><b>${esc(w)}${K[w] && K[w][2] ? ' ✍️' : ''}</b><small>${kutu(w)}</small></button>`).join('')}</div>`;
}

/* ================= OKUMA: hız + anlama (kaldığın kelimeye dokun) ================= */
function okumaListe13() {
  const l = OKUMA12.filter(p => p.kademe.includes(SNF)), son = kayitlar13('okuma').sort((a, b) => b[0] - a[0]);
  return geri13() + `<h2>📖 Okuma</h2><div class="card">${konus('dusun', 'Metni sesli ve anlayarak oku. Bir dakika dolunca kaldığın kelimeye dokun. Sonra metinle ilgili soruları cevapla. Hem hızını hem anlamanı göreceksin. Önemli olan hızlı değil, anlayarak okumak!')}</div>
   ${son.length ? `<div class="card"><h3>Gelişimim</h3><table class="ytab"><thead><tr><th>Tarih</th><th>Metin</th><th>Kelime/dk</th><th>Anlama</th></tr></thead><tbody>${son.slice(0, 8).map(r => `<tr><td>${tarih9(r[0])}</td><td>${esc(r[3].ad)}</td><td class="n"><b>${r[3].wcpm}</b></td><td class="n">${r[3].anlama}/${r[3].toplam}</td></tr>`).join('')}</tbody></table></div>` : ''}
   <div class="metin12l">${l.map(p => `<button class="card" data-v13="ok:${p.id}"><b>${esc(p.ad)}</b><small>${esc(p.tur)}${kayitlar13('okuma').some(r => r[3].pid === p.id) ? ' · ✅ okudun' : ''}</small></button>`).join('')}</div>`;
}
let okSaat13 = null;
function okuma13(pid, gid) {
  const p = okumaBul12(pid); if (!p) return geri13('okuma');
  let d = V13.d; if (!d || d.mod !== 'ok' || d.pid !== pid) d = V13.d = { mod: 'ok', pid, gid, durum: 'hazir', son: -1, cev: {}, sorular: [...p.parca.map(x => [x.k[0], x.k[1]]), ...p.son].map(s => [s[0], karistir12(s[1].map((o, i) => [o, i]))]) };
  let wi = 0; const kel = () => p.parca.map(x => `<p>${x.p.join(' ').split(/\s+/).map(w => { const i = wi++; return d.durum === 'dokun' ? `<span class="okw13" data-v13="okw:${i}">${esc(w)}</span>` : `<span class="${d.son >= 0 && i <= d.son ? 'okundu13' : ''}">${esc(w)}</span>`; }).join(' ')}</p>`).join('');
  let h = geri13('okuma') + `<h2>📖 ${esc(p.ad)}</h2>`;
  if (d.durum === 'hazir') h += `<div class="card"><p>Hazır olduğunda <b>Başla</b>’ya bas ve metni sesli oku. Süre bir dakika.</p><div class="bar-row"><button class="btn blue big11" data-v13="okbasla">▶ Başla</button></div></div>`;
  if (d.durum === 'okuyor') h += msj13() + `<div class="card okbar13"><span class="sayac11 kucuk"><span id="ok13sure">60</span><small>saniye</small></span><button class="btn alt" data-v13="okbitti">Metni bitirdim</button></div>`;
  if (d.durum === 'dokun') h += `<div class="card dokun13">⏰ Süre doldu! <b>Kaldığın son kelimeye dokun.</b></div>`;
  if (d.durum === 'sorular' || d.durum === 'bitti') {
    h += `<div class="card"><p class="buyuk13">${d.wcpm} <small>kelime/dakika</small></p>${d.durum === 'bitti' ? `<p class="buyuk13">${d.dogru}/${d.sorular.length} <small>anlama</small></p><p>${d.dogru / d.sorular.length >= .8 ? 'Hem akıcı hem anlayarak okudun! 🌟' : 'Okurken anlamaya da odaklan; gerekirse biraz yavaşla.'}</p>${msj13()}<div class="bar-row"><button class="btn alt" data-v13="okuma">Başka metin</button></div>` : '<p class="note">Şimdi metinle ilgili soruları cevapla. Metne bakmadan cevaplamaya çalış.</p>'}</div>`;
    if (d.durum === 'sorular') return h + `<div class="card">${d.sorular.map((s, i) => `<p><b>${esc(s[0])}</b></p>` + secB13(s[1].map(o => esc(o[0])), 'oks:' + i, d.cev[i], false, -1)).join('')}${msj13()}<div class="bar-row"><button class="btn blue" data-v13="okgonder">Bitir</button></div></div>`;
    return h;
  }
  return h + `<div class="card okumametin12 buyuk12 ${d.durum === 'hazir' ? 'bulanik13' : ''}">${kel()}</div>`;
}

/* ================= KONUŞMA: kayıt + öz değerlendirme ================= */
let kSaat13 = null;
function konusma13(gid) {
  let d = V13.d; if (!d || d.mod !== 'kon') { const g = (V13.g || []).find(x => x[1] === gid); d = V13.d = { mod: 'kon', gid, konu: g && g[2].konu ? g[2].konu : KONUSMA_KONU13[Math.floor(Math.random() * KONUSMA_KONU13.length)], durum: 'hazir', oz: [], sure: 0 }; }
  const son = kayitlar13('konusmaoz').sort((a, b) => b[0] - a[0])[0];
  let h = geri13() + `<h2>🎤 Konuşma</h2><div class="card konu11"><small>Konun</small><p>${esc(d.konu)}</p>${d.durum === 'hazir' ? '<button class="btn alt sm" data-v13="kkonu">🎲 Başka konu</button>' : ''}</div>`;
  if (d.durum === 'hazir') h += `<div class="card"><b>💡 Konuşmanı planla</b><p class="note">Giriş: “Size … anlatmak istiyorum.” · Gelişme: “Öncelikle … Ardından … Çünkü …” · Sonuç: “Kısacası …”</p>${son && son[3].hedef ? `<p>🎯 Geçen sefer kendine şu hedefi koymuştun: <b>${esc(son[3].hedef)}</b></p>` : ''}
    <div class="bar-row"><button class="btn blue big11" data-v13="kbasla">🎙️ Kaydı başlat</button></div><p class="note">En fazla 2 dakika. Kayıt yalnızca bu cihazda kalır; kendini dinlemen için.</p>${d.hata ? `<p class="err">${esc(d.hata)}</p><div class="bar-row"><button class="btn alt" data-v13="kkayitsiz">Kayıt olmadan konuştum, değerlendireyim</button></div>` : ''}</div>`;
  if (d.durum === 'kayit') h += `<div class="card"><div class="sayac11 kucuk"><span id="k13sure">0</span><small>saniye · 🔴 kaydediliyor</small></div><div class="bar-row"><button class="btn blue" data-v13="kdur">■ Bitir</button></div></div>`;
  if (d.durum === 'dinle' || d.durum === 'bitti') {
    h += `<div class="card">${d.ses ? `<p>🎧 Kendini dinle:</p><audio controls src="${d.ses}"></audio>` : ''}<p class="note">Süre: ${Math.floor(d.sure / 60)}:${String(d.sure % 60).padStart(2, '0')}</p></div>
      <div class="card"><h3>Kendini değerlendir</h3>${KONUSMA_OZ13.map((o, i) => `<div class="oz13"><span>${esc(o)}</span><div>${['😐 Geliştirmeliyim', '🙂 İyiydi', '🤩 Çok iyiydi'].map((e, j) => `<button class="${d.oz[i] === j + 1 ? 'on' : ''}" data-v13="koz:${i}:${j + 1}" ${d.durum === 'bitti' ? 'disabled' : ''}>${e}</button>`).join('')}</div></div>`).join('')}
      ${d.durum === 'bitti' ? `<p class="ok8">✅ Kaydedildi. Hedefin: ${esc(d.hedef)}</p><div class="bar-row"><button class="btn alt" data-v13="konusma">Yeni konuşma</button></div>` : `${msj13()}<div class="bar-row"><button class="btn blue" data-v13="kkaydet">Kaydet</button></div>`}</div>`;
  }
  return h;
}

/* ================= Olaylar ================= */
document.addEventListener('input', ev => {
  const t = ev.target, k = t.dataset && t.dataset.y13; if (!k || !V13.d) return; V13.d[k] = t.value; V13.msj = '';
  if (k === 'metin') { try { localStorage.setItem(taslakAnahtar13(V13.d.an), t.value); } catch (e) {} const e = document.getElementById('yz13say'); if (e) e.textContent = kelimeler12(t.value).length + ' kelime · hedef ' + (({ '5': 100, '6': 120, '7': 150 })[SNF] || 120); }
});
document.addEventListener('click', ev => { const b = ev.target.closest('[data-act],[data-v9],[data-yol],[data-v7]'); if (b && !b.closest('[data-v13]') && S.v13 && !(b.dataset.v7 || '').startsWith('soyle')) { S.v13 = null; V13.d = null; } if (b && b.dataset.act === 'cikis') { V13.g = null; V13.oz = null; } }, true);
document.addEventListener('click', async ev => {
  const b = ev.target.closest('[data-v13]'); if (!b) return; const p = b.dataset.v13, [k, x, y] = p.split(':'), d = V13.d;
  if (p === '' || ['rota', 'yazma', 'kelime', 'okuma', 'konusma'].includes(p)) { clearInterval(okSaat13); clearInterval(kSaat13); TTS.dur(); return git13(p || null); }
  if (k === 'gorev') { const g = (V13.g || []).find(q => q[1] === x); if (!g) return; const v = g[2]; if (v.tur === 'yazma') return git13('yz:' + x); if (v.tur === 'okuma') return git13('ok:' + v.hedef + ':' + x); if (v.tur === 'konusma') return git13('konusma:' + x); return git13('rota'); }
  /* rota */
  if (k === 'rotayeni') { V13.d = null; return git13('rota'); }
  if (k === 'rc') { if (d.durum != null) return; d.cevap = +x; const it = d.items[d.i]; let ok;
    if (it.tip === 'soru') ok = it.q.t === 'mc' ? it.ops[+x][1] === 0 : (+x === 0) === !!it.q.a; else if (it.tip === 'kelime') ok = it.ops[+x] === it.w; else ok = it.ops[+x] === it.e.kok.replace('-', '');
    return rotaCevap13(ok); }
  if (k === 'ryaz') { const it = d.items[d.i], n = s => String(s || '').replace(/[’']/g, '’').replace(/\s+/g, ' ').trim().toLocaleLowerCase('tr-TR'); if (!n(d.giris)) return; return rotaCevap13(it.q.a.some(a => n(a) === n(d.giris))); }
  if (k === 'rcumle') { const c = d.items[d.i].c, nn = norm13(d.giris); if (!nn) return; const ok = c.kabul.some(q => norm13(q) === nn) || (c.an.every(a => nn.includes(norm13(a))) && (String(d.giris).match(/[.!?]/g) || []).length <= 1); return rotaCevap13(ok); }
  if (k === 'ryazkel') { const it = d.items[d.i], r = cumleDenetle13(d.giris, it.w); d.deneme = (d.deneme || 0) + 1; if (r.ok) { d.sorun = null; return rotaCevap13(true); } d.sorun = r.sorunlar; return mfTazele(); }
  if (k === 'rgec') { d.durum = false; return mfTazele(); }
  if (k === 'rdevam') { d.i++; d.cevap = null; d.durum = null; d.giris = ''; d.sorun = null; d.deneme = 0; mfTazele(); return window.scrollTo(0, 0); }
  /* yazma koçu */
  if (k === 'yzyeni') { V13.yeniTur = x; return git13('yz:Y' + Date.now().toString(36)); }
  if (k === 'yz' || k === 'ok') return git13(p);
  if (k === 'yzkontrol') { if (kelimeler12(d.metin).length < 15) { V13.msj = 'Koçunun değerlendirebilmesi için en az 15 kelime yaz.'; d.a = null; return mfTazele(); }
    d.a = yazmaAnaliz13(d.metin, { sinif: SNF, hedefKelime: d.hedefKelime }); d.surumler.push(d.a.top); V13.msj = ''; mfTazele(); const e = document.querySelector('.koc13'); if (e) e.scrollIntoView({ behavior: 'smooth' }); return; }
  if (k === 'yzgonder') { if (!String(d.konu || '').trim()) { V13.msj = 'Önce konunu yaz.'; return mfTazele(); } const a = d.a = yazmaAnaliz13(d.metin, { sinif: SNF, hedefKelime: d.hedefKelime }); if (d.surumler.at(-1) !== a.top) d.surumler.push(a.top);
    if (a.kel < 40) { V13.msj = 'Yazın en az 40 kelime olsun.'; return mfTazele(); }
    const veri = { tur: d.tur, konu: d.konu, metin: d.metin, puan: a.top, olcut: a.puan, kel: a.kel, hataSay: a.hataSay, hata100: a.hata100, ttr: a.ttr, paragraf: a.paragraf, surumler: d.surumler.slice(-10), hedefKelime: d.hedefKelime, hedefKullanilan: a.hedefKullanilan, durum: 'gonderildi', gonderim: Date.now() };
    try { await kaydet13('yazma', d.an, veri); if (a.hedefKullanilan.length) { const kv = veri13('kelime', 'kutu', { k: {}, gunler: [], ekle: [] }); a.hedefKullanilan.forEach(w => { const K = kv.k[w] || [1, gunEkle12(bugun12(), 1)]; K[2] = 1; kv.k[w] = K; }); await kaydet13('kelime', 'kutu', kv); }
      try { localStorage.removeItem(taslakAnahtar13(d.an)); } catch (e) {} d.gonderildi = true; V13.msj = '✅ Yazın gönderildi. +' + (30 + Math.round(a.top / 4) + a.hedefKullanilan.length * 10) + ' puan!'; if (typeof konfeti === 'function') setTimeout(konfeti, 80); }
    catch (e) { V13.msj = 'Gönderilemedi: ' + e.message; }
    return mfTazele(); }
  /* kelimeler */
  if (k === 'ksec') { d.sec = x || null; d.giris = ''; d.sorun = null; V13.msj = ''; mfTazele(); return window.scrollTo(0, 0); }
  if (k === 'kcumle') { const r = cumleDenetle13(d.giris, d.sec); if (!r.ok) { d.sorun = r.sorunlar; return mfTazele(); } d.sorun = null; const K = d.v.k[d.sec] || [1, gunEkle12(bugun12(), 1)]; K[2] = 1; d.v.k[d.sec] = K; if (!d.v.gunler.includes(bugun12())) d.v.gunler.push(bugun12());
    try { await kaydet13('kelime', 'kutu', d.v); V13.msj = '✅ Harika cümle! +10 puan'; } catch (e) { V13.msj = e.message; } return mfTazele(); }
  /* okuma */
  if (k === 'okbasla') { d.durum = 'okuyor'; d.t0 = Date.now(); mfTazele(); okSaat13 = setInterval(() => { const kal = 60 - Math.floor((Date.now() - d.t0) / 1000), e = document.getElementById('ok13sure'); if (e) e.textContent = Math.max(0, kal); if (kal <= 0) { clearInterval(okSaat13); if (typeof bip11 === 'function') bip11(); d.durum = 'dokun'; d.sure = 60; mfTazele(); } }, 250); return; }
  if (k === 'okbitti') { clearInterval(okSaat13); const p2 = okumaBul12(d.pid), top = metinDuz12(p2).split(/\s+/).length; d.sure = Math.max(10, Math.round((Date.now() - d.t0) / 1000)); d.son = top - 1; d.wcpm = Math.round(top / (d.sure / 60)); if (d.wcpm > 220) { V13.msj = 'Bu çok hızlı görünüyor. Metni baştan sona sesli ve anlayarak oku, sonra “Metni bitirdim”e bas.'; d.durum = 'okuyor'; okSaat13 = setInterval(() => { const kal = 60 - Math.floor((Date.now() - d.t0) / 1000), e = document.getElementById('ok13sure'); if (e) e.textContent = Math.max(0, kal); if (kal <= 0) { clearInterval(okSaat13); d.durum = 'dokun'; d.sure = 60; V13.msj = ''; mfTazele(); } }, 250); return mfTazele(); } V13.msj = ''; d.durum = 'sorular'; return mfTazele(); }
  if (k === 'okw') { d.son = +x; d.wcpm = Math.round((+x + 1) / (d.sure / 60)); d.durum = 'sorular'; mfTazele(); return window.scrollTo(0, 0); }
  if (k === 'oks') { d.cev[+x] = +y; return mfTazele(); }
  if (k === 'okgonder') { if (d.sorular.some((s, i) => d.cev[i] == null)) { V13.msj = 'Bütün soruları cevapla.'; return mfTazele(); } d.dogru = d.sorular.filter((s, i) => s[1][d.cev[i]][1] === 0).length; const p2 = okumaBul12(d.pid);
    try { await kaydet13('okuma', d.gid || d.pid + '-' + Date.now().toString(36), { pid: d.pid, ad: p2.ad, wcpm: d.wcpm, sure: d.sure, anlama: d.dogru, toplam: d.sorular.length }); d.durum = 'bitti'; V13.msj = ''; } catch (e) { V13.msj = e.message; } return mfTazele(); }
  /* konuşma */
  if (k === 'kkonu') { d.konu = karistir12(KONUSMA_KONU13.filter(q => q !== d.konu))[0]; return mfTazele(); }
  if (k === 'kbasla') { d.hata = ''; try { const ak = await navigator.mediaDevices.getUserMedia({ audio: true }), parca = []; const r = new MediaRecorder(ak); r.ondataavailable = e => e.data.size && parca.push(e.data); r.onstop = () => { ak.getTracks().forEach(t => t.stop()); if (parca.length) d.ses = URL.createObjectURL(new Blob(parca, { type: r.mimeType || 'audio/webm' })); d.durum = 'dinle'; mfTazele(); }; r.start(); d.rec = r; d.durum = 'kayit'; d.t0 = Date.now(); mfTazele();
      kSaat13 = setInterval(() => { d.sure = Math.floor((Date.now() - d.t0) / 1000); const e = document.getElementById('k13sure'); if (e) e.textContent = d.sure; if (d.sure >= 120) { clearInterval(kSaat13); d.rec.stop(); } }, 300); }
    catch (e) { d.hata = SES12.hata(e); mfTazele(); } return; }
  if (k === 'kdur') { clearInterval(kSaat13); d.sure = Math.floor((Date.now() - d.t0) / 1000); if (d.rec && d.rec.state !== 'inactive') d.rec.stop(); return; }
  if (k === 'kkayitsiz') { d.durum = 'dinle'; d.sure = 0; return mfTazele(); }
  if (k === 'koz') { d.oz[+x] = +y; return mfTazele(); }
  if (k === 'kkaydet') { if (KONUSMA_OZ13.some((o, i) => !d.oz[i])) { V13.msj = 'Bütün maddeler için kendini değerlendir.'; return mfTazele(); } const en = d.oz.indexOf(Math.min(...d.oz)); d.hedef = KONUSMA_OZ13[en];
    try { await kaydet13('konusmaoz', d.gid || 'K' + Date.now().toString(36), { konu: d.konu, sure: d.sure, oz: d.oz, hedef: d.hedef, puan: Math.round(d.oz.reduce((a, c) => a + c, 0) / (KONUSMA_OZ13.length * 3) * 100) }); d.durum = 'bitti'; V13.msj = ''; } catch (e) { V13.msj = e.message; } return mfTazele(); }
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
  if (d.prof !== undefined) return girisYap(ls.get('tru' + SINIF + '_profiller', [])[+d.prof]);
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
    case 'profsil': ls.set('tru' + SINIF + '_profiller', []); return ciz();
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
    case 'ses': SES.acik = !SES.acik; ls.set('tru' + SINIF + '_ses', SES.acik); b.textContent = SES.acik ? '🔊' : '🔇'; return;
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
api('ayarlariGetir').then(r => { S.acik = Array.isArray(r.acik) ? r.acik : METINLER.map(m => m.id); }).catch(() => {}).finally(() => ciz());
};
