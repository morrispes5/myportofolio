# Portfolio Rizki — Redesign 2026

## Tujuan

Portfolio statis satu halaman yang membantu recruiter dan calon klien memahami kemampuan Rizki dengan cepat. Bahasa utama Indonesia, dengan istilah teknis seperlunya.

## Struktur halaman

- `index.html` adalah halaman utama dengan anchor: Work, Services, Skills, About, Experience, dan Contact.
- `resume.html` adalah CV formal dan dapat dicetak lewat browser.
- `projects.html`, `about.html`, dan `contact.html` adalah compatibility redirect ke section yang relevan di `index.html`.
- `cvPortofolio.md` menyimpan CV dalam Markdown dan memuat project portfolio yang akurat.

## Prinsip desain

- Editorial high contrast: off-white, hitam, dan orange.
- Tipografi `Syne` untuk heading dan `Plus Jakarta Sans` untuk isi.
- Background foto formal dihapus secara lokal tanpa menggambar ulang subjek. Cutout half-body 4:5 ditempatkan langsung di atas surface halaman agar menyatu tanpa kotak putih.
- Animasi dipakai secukupnya: scroll reveal, rail teknologi yang bergerak pelan dan berhenti saat di-hover, active navigation, mobile menu, dan back-to-top.
- Tidak ada loading screen, particle, terminal Matrix, efek tilt 3D, atau form kontak simulasi.

## Project live

Portfolio saat ini menampilkan dua project live yang dapat dicoba langsung.

- Live: <https://morrispes5.github.io/taskflow-focus-game/>
- Repository: <https://github.com/morrispes5/taskflow-focus-game>

MorrizStore — Digital Marketplace

- Live: <https://morrizstore.morriztech.cloud/>
- Fokus: katalog produk digital, checkout, akun, dan pemantauan pesanan.

Project lain hanya ditambahkan ketika sudah siap dipublikasikan; tidak ada placeholder yang mengklaim status live.

## Hosting

Semua asset memakai path relatif, sehingga cocok untuk GitHub Pages dan custom domain. Perubahan domain/DNS dan deployment tidak termasuk dalam redesign ini.

## Pemeriksaan lokal

- Validasi sintaks JavaScript: `node --check app.js`
- Buka web melalui static server, lalu cek desktop, tablet, dan lebar 390px.
- Pastikan semua navigation, CTA, link CV, live demo, GitHub, WhatsApp, dan email dapat dibuka.
