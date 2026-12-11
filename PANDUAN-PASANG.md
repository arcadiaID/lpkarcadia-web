# Panduan Pasang: lpkarcadia.com

Website utama LPK Arcadia (HTML + CSS + JS biasa, tanpa database). Bahasa Indonesia & Jepang.

## Pasang pertama kali (cPanel Rumahweb)
1. cPanel → **Git™ Version Control** → **Create** → aktifkan *Clone a Repository*.
   - Clone URL: `https://github.com/arcadiaID/lpkarcadia-web.git`
   - Repository Path: `repositories/lpkarcadia-web` (BUKAN public_html)
2. Manage → **Pull or Deploy** → **Deploy HEAD Commit**. File `.cpanel.yml` menyalin website ke `public_html`.
3. Arahkan domain lpkarcadia.com ke hosting Rumahweb (lihat bagian *Domain*).
4. cPanel → **SSL/TLS Status** → **Run AutoSSL** supaya https aktif.

## Memperbarui website
cPanel → Git™ Version Control → **Manage** → **Pull or Deploy** → **Update from Remote**, lalu **Deploy HEAD Commit**.

## Saat pendaftaran online dibuka (2027)
Di `assets/situs.js`, ubah `PENDAFTARAN_DIBUKA = false` menjadi `true`.
Jadwal tes diambil otomatis dari `https://daftar.lpkarcadia.com/jadwal-publik.php`.

## Domain
Nameserver lpkarcadia.com memakai DNS Rumahweb (nsid1–4.rumahweb). Di Member Area Rumahweb → Domain → lpkarcadia.com:
- Matikan **Domain/URL Forwarding** ke WordPress.
- DNS: `A @ → IP hosting cPanel` (sama dengan IP daftar.lpkarcadia.com), dan `CNAME www → lpkarcadia.com`.
