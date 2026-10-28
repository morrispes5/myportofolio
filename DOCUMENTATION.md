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

## Showcase proyek

Bagian Work menampilkan proyek yang dapat dibuka publik, dengan label yang membedakan aplikasi/website publik dari preview dan panduan:

- **MorrizStore** — toko produk digital: <https://morrizstore.morriztech.cloud/>.
- **Muara Aspirasi** — portal aspirasi kampus: <https://muaraaspirasi.netlify.app/>.
- **TaskFlow** — aplikasi produktivitas local-first: <https://morrispes5.github.io/taskflow-focus-game/>.
- **RT 05 Takeda** — preview website publik; layanan lain masih dikembangkan: <https://rt05takeda.vercel.app/>.
- **Air Bersih KSM** — panduan publik; aplikasi pengurus memakai akses terpisah: <https://morrispes5.github.io/Airbersih-KSM/>.
- **Padelized Court Bintaro** — preview website booking: <https://padelized-court-bintaro.vercel.app/>.

Filter dan panel “Di balik proyek” membantu pengunjung menjelajahi koleksi. Gambar MorrizStore, Muara, dan RT05 berasal dari halaman publik proyek terkait; kartu TaskFlow memakai visual konsep yang sudah ada. Filter muncul saat JavaScript tersedia, sementara semua kartu tetap dapat dibaca tanpa JavaScript. Animasi menghormati pengaturan reduced motion.

## Hosting

Semua asset memakai path relatif, sehingga cocok untuk GitHub Pages dan custom domain.

### Versi aset wajib diperbarui saat rilis

Setelah mengedit `styles.css` atau `app.js`, jalankan `node scripts/version-assets.mjs` lalu commit HTML dan direktori `assets/` yang dihasilkan. Nama file memuat hash konten agar browser tidak memasangkan HTML baru dengan CSS atau JavaScript lama. Simpan aset versi sebelumnya untuk tab yang masih memuat HTML lama. Upload aset terlebih dahulu, lalu ganti HTML terakhir.

Pada 28 Oktober 2026, Chrome pada domain produksi memperlihatkan HTML enam proyek dengan stylesheet lama tanpa aturan `.showcase-grid`; akibatnya layout menjadi blok polos dan filter tersembunyi. Perbaikan menggunakan nama aset berversi, serta mengecilkan heading dan mengoreksi minimum lebar grid untuk layar sempit.

Perbaikan diterapkan pada filesystem container portfolio yang sedang berjalan, dengan backup `/var/backups/portfolio-before-cachefix-20261028.tar`. Ini bukan rebuild image Coolify. Recreate dari image lama dapat mengembalikan versi lama; deployment terkelola berikutnya harus membangun repository `main` terbaru.

## Pemeriksaan lokal

- Validasi sintaks JavaScript: `node --check app.js`
- Buka web melalui static server, lalu cek desktop, tablet, dan lebar 390px.
- Pastikan semua navigation, CTA, link CV, live demo, GitHub, WhatsApp, dan email dapat dibuka.
