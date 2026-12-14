/* LPK Arcadia · lpkarcadia.com */
(function () {
  'use strict';
  var URL_JADWAL = 'https://daftar.lpkarcadia.com/jadwal-publik.php';
  // Ganti menjadi true saat daftar.lpkarcadia.com resmi dibuka (launching 2027).
  // Selama false: semua tombol Daftar menampilkan pesan "segera dibuka" + tombol WhatsApp.
  var PENDAFTARAN_DIBUKA = false;
  var akar = document.documentElement;

  /* ---------- Bahasa ID / 日本語 ---------- */
  function setBahasa(b) {
    akar.setAttribute('data-bahasa', b);
    akar.setAttribute('lang', b);
    document.querySelectorAll('.ganti-bahasa button').forEach(function (t) {
      t.setAttribute('aria-pressed', String(t.dataset.ke === b));
    });
    try { localStorage.setItem('bahasa', b); } catch (e) {}
    tampilkanJadwal();
  }
  var awal = 'id';
  try { awal = localStorage.getItem('bahasa') || (/^ja/i.test(navigator.language) ? 'ja' : 'id'); } catch (e) {}
  if (/[?&]lang=ja/.test(location.search)) awal = 'ja';
  document.querySelectorAll('.ganti-bahasa button').forEach(function (t) {
    t.addEventListener('click', function () { setBahasa(t.dataset.ke); });
  });

  /* ---------- Menu HP ---------- */
  var burger = document.querySelector('.burger'), menu = document.getElementById('menu');
  burger.addEventListener('click', function () {
    var buka = menu.classList.toggle('buka');
    burger.setAttribute('aria-expanded', String(buka));
  });
  menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { menu.classList.remove('buka'); burger.setAttribute('aria-expanded', 'false'); });
  });

  /* ---------- Jadwal tes dari daftar.lpkarcadia.com ---------- */
  var dataJadwal = null; // null = belum dimuat, [] = kosong
  var BLN = {
    id: ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'],
    ja: ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月']
  };
  var HARI = { id: ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'], ja: ['日曜日','月曜日','火曜日','水曜日','木曜日','金曜日','土曜日'] };
  function dua(n) { return (n < 10 ? '0' : '') + n; }
  // Semua jam ditampilkan dalam WIB (UTC+7), apa pun zona waktu HP pengunjung.
  function wib(iso) { var d = new Date(iso); return new Date(d.getTime() + (7 * 60 + d.getTimezoneOffset()) * 60000); }
  function sisaWaktu(iso, b) {
    var ms = new Date(iso).getTime() - Date.now();
    if (ms <= 0) return '';
    var hari = Math.floor(ms / 864e5), jam = Math.floor(ms % 864e5 / 36e5);
    if (b === 'ja') return hari > 0 ? 'あと' + hari + '日' + jam + '時間' : 'あと' + jam + '時間';
    return hari > 0 ? hari + ' hari ' + jam + ' jam lagi' : jam + ' jam lagi';
  }
  function tampilkanJadwal() {
    var ol = document.getElementById('daftar-jadwal');
    var b = akar.getAttribute('data-bahasa');
    if (ol && !PENDAFTARAN_DIBUKA) {
      ol.innerHTML = '<li class="segera">' + (b === 'ja'
        ? '<b>オンライン申し込みは2027年に始まります。</b>テストの日程はその時にここに表示されます。今はWhatsAppで申し込みができます。'
        : '<b>Pendaftaran online dibuka tahun 2027.</b> Jadwal tes akan tampil di sini. Untuk sementara, pendaftaran dilayani lewat WhatsApp.') + '</li>';
      return;
    }
    if (!ol || dataJadwal === null) return;
    if (!dataJadwal.length) {
      ol.innerHTML = '<li class="jadwal kosong">' + (b === 'ja'
        ? '次のテスト日程はもうすぐ発表します。今申し込んでおくと、日程が出た時に選べます。'
        : 'Jadwal tes berikutnya segera dibuka. Daftar sekarang, lalu pilih jadwal begitu tersedia.') + '</li>';
      return;
    }
    ol.innerHTML = dataJadwal.map(function (j) {
      var d = wib(j.mulai), jam = dua(d.getHours()) + '.' + dua(d.getMinutes());
      var hari = HARI[b][d.getDay()];
      var baris1 = b === 'ja' ? (d.getMonth() + 1) + '月' + d.getDate() + '日（' + hari.charAt(0) + '）' : hari;
      var baris2 = b === 'ja' ? jam.replace('.', ':') + ' 開始（WIB・インドネシア西部時間）' : 'Pukul ' + jam + ' WIB';
      return '<li class="jadwal"><div class="jadwal-tgl"><b>' + d.getDate() + '</b><small>' + BLN[b][d.getMonth()] + '</small></div>' +
        '<div class="jadwal-info"><b>' + baris1 + '</b><small>' + baris2 + '</small><br><span class="hitung" data-mulai="' + j.mulai + '">' + sisaWaktu(j.mulai, b) + '</span></div></li>';
    }).join('');
  }
  function muatJadwal() {
    if (!window.fetch) { dataJadwal = []; tampilkanJadwal(); return; }
    fetch(URL_JADWAL, { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (d) { dataJadwal = (d && d.jadwal) ? d.jadwal.slice(0, 3) : []; })
      .catch(function () { dataJadwal = []; })
      .then(tampilkanJadwal);
  }
  setInterval(function () {
    var b = akar.getAttribute('data-bahasa');
    document.querySelectorAll('.hitung[data-mulai]').forEach(function (s) { s.textContent = sisaWaktu(s.dataset.mulai, b); });
  }, 60000);

  /* ---------- Animasi rute & grafik saat digeser ---------- */
  var rute = document.querySelector('.rute');
  function majuRute() {
    if (!rute) return;
    var r = rute.getBoundingClientRect(), tengah = window.innerHeight * 0.6;
    var p = Math.max(0, Math.min(1, (tengah - r.top) / r.height));
    rute.style.setProperty('--maju', (p * 100).toFixed(1) + '%');
    rute.querySelectorAll('.halte').forEach(function (h) {
      if (h.getBoundingClientRect().top < tengah) h.classList.add('sampai');
    });
  }
  window.addEventListener('scroll', majuRute, { passive: true });
  window.addEventListener('resize', majuRute);
  var sebaran = document.querySelector('.sebaran');
  if ('IntersectionObserver' in window && sebaran) {
    new IntersectionObserver(function (es, o) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('tampil'); o.disconnect(); } });
    }, { threshold: 0.3 }).observe(sebaran);
  } else if (sebaran) sebaran.classList.add('tampil');

  /* ---------- Tombol Daftar saat sistem belum dibuka ---------- */
  if (!PENDAFTARAN_DIBUKA) {
    var papan = document.getElementById('papan-jadwal');
    if (papan) papan.classList.add('belum-buka');
    var dialog = document.getElementById('pesan-daftar');
    document.querySelectorAll('a[href^="https://daftar.lpkarcadia.com"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (!dialog || typeof dialog.showModal !== 'function') return; // browser sangat lama: biarkan link biasa
        e.preventDefault();
        dialog.showModal();
      });
    });
    if (dialog) dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
  }

  setBahasa(awal);
  majuRute();
  if (PENDAFTARAN_DIBUKA) muatJadwal();
})();
