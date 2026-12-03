/* Türkçe Zümre – ortak yükleyici: veri servisi bağlantısı, öğretmen girişi, uygulama dosyalarının yüklenmesi */
(function () {
  var oku = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var yaz = function (k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var API = function () { return window.__API_URL || ''; };
  window.zOku = oku; window.zYaz = yaz;
  function cagir(fn, args) {
    return fetch(API(), { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ fn: fn, args: args || [], g: window.__SNF || '6', kim: window.__KIM ? window.__KIM() : null, t: oku('zumre_t') }) })
      .then(function (r) { if (!r.ok) throw new Error('Sunucuya ulaşılamadı (' + r.status + ').'); return r.json(); },
        function () { throw new Error('İnternet bağlantısı yok ya da sunucuya ulaşılamadı. Bağlantını kontrol edip yeniden dene.'); })
      .then(function (r) {
        if (r.hata) {
          if (/^OTURUM:/.test(r.hata) && window.__ROL === 'ogretmen') { yaz('zumre_t', null); setTimeout(function () { location.reload(); }, 1800); }
          throw new Error(String(r.hata).replace(/^OTURUM:\s*/, ''));
        }
        return r.sonuc;
      });
  }
  if (API()) window.__API = cagir; else if (window.__DEMO) window.__API = window.__DEMO;
  var DB_ = window.__DEMO_BILGI;
  window.addEventListener('error', function (e) {
    var d = document.getElementById('main');
    if (d && !window.__basladi) d.innerHTML = '<p class="err">Bir hata oluştu: ' + esc(e.message) + '. Sayfayı yenileyin.</p>';
  });
  function sirala(liste) {
    return liste.reduce(function (p, src) {
      return p.then(function () { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = function () { no(new Error(src.split('?')[0] + ' indirilemedi')); }; document.head.appendChild(s); }); });
    }, Promise.resolve());
  }
  function girisEkrani(main) {
    main.innerHTML = '<div class="spin">Bağlanılıyor…</div>';
    window.__API('kurulumDurumu').then(function (d) {
      if (!d.kurulu) {
        main.innerHTML = '<form class="card giris10" id="kurform"><h2>İlk kurulum</h2><p class="note">Sistem henüz kurulmamış. Bu formu dolduran kişi <b>yönetici</b> olur; öğretmenleri ve şubeleri o ekler.</p>'
          + '<label>Adınız soyadınız</label><input id="k-ad" required autocomplete="name"><label>Okulun adı</label><input id="k-okul" placeholder="ör. Sultan Çiftliği Ortaokulu">'
          + '<label>Yönetici şifreniz (en az 6 karakter)</label><input type="password" id="k-s1" required autocomplete="new-password"><label>Şifre (tekrar)</label><input type="password" id="k-s2" required autocomplete="new-password">'
          + '<p class="err" id="k-hata"></p><button class="btn blue" type="submit">Kurulumu tamamla</button></form>';
        document.getElementById('kurform').onsubmit = function (ev) {
          ev.preventDefault(); var h = document.getElementById('k-hata'), s1 = document.getElementById('k-s1').value;
          if (s1 !== document.getElementById('k-s2').value) { h.textContent = 'Şifreler aynı değil.'; return; }
          h.textContent = 'Kuruluyor…';
          window.__API('ilkKurulum', [document.getElementById('k-ad').value, s1, document.getElementById('k-okul').value]).then(oturumAc, function (e) { h.textContent = e.message; });
        };
        return;
      }
      main.innerHTML = '<form class="card giris10" id="girform"><h2>Öğretmen girişi</h2>' + (d.okul ? '<p class="note">' + esc(d.okul) + ' · Türkçe zümresi</p>' : '')
        + '<label>Şifreniz</label><input type="password" id="g-sifre" required autocomplete="current-password" autofocus>'
        + '<p class="err" id="g-hata"></p><button class="btn blue" type="submit">Giriş yap</button><p class="note">Şifrenizi yönetici verir. Unuttuysanız yöneticiden yenisini isteyin.</p>'
        + (DB_ ? '<p class="demo">Tanıtım şifreleri · Yönetici: <b>' + DB_.sifre.yonetici + '</b> · Öğretmen (Ayşe Öğretmen, 6B ve 7A): <b>' + DB_.sifre.ogretmen + '</b></p>' : '')
        + '<p><a href="index.html">← Öğrenci girişine dön</a></p></form>';
      document.getElementById('girform').onsubmit = function (ev) {
        ev.preventDefault(); var h = document.getElementById('g-hata'); h.textContent = 'Kontrol ediliyor…';
        window.__API('ogretmenGiris', [document.getElementById('g-sifre').value]).then(oturumAc, function (e) { h.textContent = e.message; });
      };
    }, function (e) { main.innerHTML = '<p class="err">' + esc(e.message) + '</p><button class="btn blue" onclick="location.reload()">Yeniden dene</button>'; });
  }
  function oturumAc(r) { yaz('zumre_t', r.t); yaz('zumre_o', JSON.stringify(r.ogretmen)); location.reload(); }
  window.zBaslat = function (rol, V) {
    window.__ROL = rol;
    var q = new URLSearchParams(location.search), main = document.getElementById('main'), g;
    if (rol === 'ogrenci') {
      g = q.get('s'); if (!/^[567]$/.test(g || '')) { location.replace('index.html'); return; }
      window.__URL = 'index.html';
    } else {
      if (window.__API && !oku('zumre_t')) { girisEkrani(main); return; }
      var o = {}; try { o = JSON.parse(oku('zumre_o') || '{}') || {}; } catch (e) {}
      g = q.get('s'); if (!/^[567]$/.test(g || '')) g = ((o.subeler || []).map(function (s) { return s.charAt(0); }).filter(function (x) { return /[567]/.test(x); })[0]) || '6';
      window.__URL = 'ogretmen.html'; window.__FURL = new URL('./', location.href).href;
    }
    window.__SNF = g;
    if (DB_) { var d = document.getElementById('demo'); if (d) { d.hidden = false; d.innerHTML = 'Tanıtım sürümü: veriler yalnızca bu tarayıcıda tutulur. '
      + (rol === 'ogrenci' ? 'Örnek öğrenciler: ' + Object.keys(DB_.ogrenci).filter(function (s) { return s.charAt(0) === g; }).map(function (s) { var o = DB_.ogrenci[s][0]; return s + ' · ' + o[0] + ' · ' + o[1] + ' ' + o[2]; }).join(' | ') + '. ' : '')
      + '<a href="index.html">Ana sayfa</a> · <a href="#" onclick="zDemoSifirla();return false">Tanıtımı sıfırla</a>'; } }
    var l = ['icerik.js']; if (g !== '6') l.push('veri' + g + '.js'); l.push(rol + '-app.js');
    sirala(l.map(function (f) { return f + '?v=' + V[f]; })).then(function () { window.__basladi = true; window.__ana(); },
      function (e) { main.innerHTML = '<p class="err">Uygulama yüklenemedi: ' + esc(e.message) + '. İnternet bağlantınızı kontrol edin.</p><button class="btn blue" onclick="location.reload()">Yeniden dene</button>'; });
  };
  if (API() && 'serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(function () {});
})();
