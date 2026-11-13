# Portfolio Rizki — Redesign "rute jaringan" (November 2026)

## Tujuan

Portfolio statis satu halaman yang membantu recruiter dan calon klien memahami kemampuan Rizki dengan cepat. Seluruh teks berbahasa Indonesia; istilah teknis tetap Inggris.

## Struktur halaman

- `index.html`: halaman utama dengan section `#top`, `#karya`, `#keahlian`, `#jejak`, `#kontak`.
- `resume.html`: CV tanpa foto. Tampilan layar gelap, tampilan cetak putih A4 satu halaman.
- `Mochammad-Rizki-Anugrah-CV.pdf`: hasil cetak `resume.html`, dipakai tombol Unduh PDF.
- `projects.html`, `about.html`, `contact.html`: redirect ke section terkait.
- `cvPortofolio.md`: sumber fakta CV.

## Prinsip desain

- Identitas: topologi jaringan dan traceroute (latar belakang TKJ), bukan hujan huruf Matrix.
- Warna: latar `#0b0d10`, teks `#e9e6df`, sinyal oranye `#ff7a33`, status hijau `#3fbf8f`.
- Tipografi: Syne (judul), Plus Jakarta Sans (isi), JetBrains Mono (data: tanggal, stack, URL).
- Tidak ada label kecil di atas judul. Judul berdiri sendiri.
- Daftar teknologi hanya ada di satu tempat: rail berjalan "Stack yang saya pakai" di section Keahlian.
- Foto hanya satu, versi duotone gelap di section Jejak. Hero dan CV tanpa foto.

## Animasi dan interaksi

Semuanya CSS, SVG, dan sedikit JavaScript. Tidak ada canvas, WebGL, atau library.

- **Hero interaktif:** sorotan titik oranye mengikuti kursor atau jari; node peta jaringan melayang dan tertarik ke arah kursor, garisnya ikut bergerak. Saat dibuka, judul muncul kata demi kata lalu peta menyala node demi node.
- **Scroll:** judul section muncul kata demi kata; proyek unggulan masuk dari kiri dan kanan; baris keahlian meluncur dari kiri; garis riwayat tergambar dan catatannya muncul berurutan. Di browser yang mendukung `animation-timeline`, screenshot bergeser di dalam bingkainya dan hero memudar saat ditinggalkan.
- **Rel traceroute:** indikator posisi di kanan (desktop lebar) atau bar tipis di bawah (HP).
- **Rail stack:** tiga baris berjalan berlawanan arah, berhenti saat disentuh kursor. Salinan untuk putaran dibuat oleh `app.js`, bukan ditulis dua kali di HTML.

Aturan ringan: hanya `transform` dan `opacity` yang dianimasikan, animasi hero dan rail berhenti saat di luar layar, dan semuanya mati pada `prefers-reduced-motion`. Tanpa JavaScript seluruh konten tetap terbaca.

## Showcase proyek

Tiga unggulan dengan screenshot asli (`assetimage/shot-*.webp`): MorrizStore, Muara Aspirasi, TaskFlow. Tiga yang masih dikerjakan tampil sebagai baris yang bisa dibuka: RT 05 Takeda, Air Bersih KSM, Padelized Court Bintaro.

Memperbarui screenshot: ambil tangkapan 1440×900 dari situs live, kecilkan ke 1200×750 (unggulan) atau 800×500, simpan sebagai WebP.

## Memperbarui PDF CV

Jalankan server lokal, lalu:

`chrome --headless=new --no-pdf-header-footer --print-to-pdf=Mochammad-Rizki-Anugrah-CV.pdf http://localhost:4173/resume.html`

## Hosting

Semua asset memakai path relatif. Situs live `morriztech.cloud` dilayani nginx dalam container Coolify di VPS.

### Versi aset wajib diperbarui saat rilis

Setelah mengedit `styles.css` atau `app.js`, jalankan `node scripts/version-assets.mjs` lalu commit HTML dan direktori `assets/`. Nama file memuat hash konten agar browser tidak memasangkan HTML baru dengan CSS atau JavaScript lama. Upload aset terlebih dahulu, lalu ganti HTML terakhir.

Pada 28 Oktober 2026 perbaikan cache diterapkan langsung pada filesystem container yang sedang berjalan (backup `/var/backups/portfolio-before-cachefix-20261028.tar`), bukan lewat rebuild image. Recreate dari image lama dapat mengembalikan versi lama; deployment berikutnya harus membangun repository `main` terbaru.

## Pemeriksaan lokal

- `node --check app.js`
- `python -m http.server 4173`, lalu cek lebar 375, 768, dan 1440 px: tidak ada scroll horizontal.
- Pastikan semua tautan proyek, GitHub, WhatsApp, email, dan unduhan CV terbuka.
- Pratinjau cetak `resume.html` muat satu halaman A4.
