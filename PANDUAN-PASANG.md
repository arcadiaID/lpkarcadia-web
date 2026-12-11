# Panduan Pasang: lpkarcadia.com

Website utama LPK Arcadia (HTML + CSS + JS biasa, tanpa database). Bahasa Indonesia & Jepang.

## Pasang pertama kali (cPanel Rumahweb)
1. cPanel → **Git™ Version Control** → **Create** → aktifkan *Clone a Repository*.
   - Clone URL: `https://github.com/arcadiaID/lpkarcadia-web.git`
   - Repository Path: `public_html` (folder website utama lpkarcadia.com — isi lama dicadangkan dulu)
2. Arahkan domain lpkarcadia.com ke hosting Rumahweb (lihat bagian *Domain*).
3. cPanel → **SSL/TLS Status** → **Run AutoSSL** supaya https aktif.

## Memperbarui website
cPanel → Git™ Version Control → **Manage** → **Pull or Deploy** → **Update from Remote**.

## Saat pendaftaran online dibuka (2027)
Di `assets/situs.js`, ubah `PENDAFTARAN_DIBUKA = false` menjadi `true`.
Jadwal tes diambil otomatis dari `https://daftar.lpkarcadia.com/jadwal-publik.php`.
