# Dokumentasi & Changelog Perbaikan Portofolio - Mochammad Rizki Anugrah

Dokumen ini berisi pencatatan resmi mengenai perbaikan UI/UX, responsivitas navigasi mobile, eliminasi duplikasi konten, dan penguatan penyajian informasi untuk Rekruter/HR pada website portofolio Mochammad Rizki Anugrah.

---

## 📋 Ringkasan Perbaikan Utama

### 1. Perbaikan Responsivitas Navigasi Mobile (Mobile-First Navigation)
* **Masalah Sebelumnya**: Pada layar smartphone (320px–430px) & tablet (`md` breakpoint), menu navigasi 5 tombol mudah terpotong atau saling berhimpitan karena container menggunakan `overflow-hidden`.
* **Solusi**:
  - **Hamburger Menu & Dropdown Responsif**: Menambahkan tombol Hamburger Menu (`#mobile-menu-btn`) dan dropdown khusus (`#mobile-menu-dropdown`) pada tampilan layar mobile (`< sm`), yang terintegrasi dengan JavaScript di `app.js`.
  - **Scrollable Horizontal Tabs**: Bar navigasi desktop/tablet kini memiliki pembungkus scroll horizontal (`overflow-x-auto no-scrollbar whitespace-nowrap`) sehingga menu tidak akan pernah terpotong di berbagai resolusi layar.
  - **Optimasi Header Bar Browser**: Mengurangi padding topbar pada layar kecil untuk menyisakan ruang maksimal bagi konten.

### 2. Eliminasi Duplikasi Konten (Clean & Focused Sub-pages)
* **Masalah Sebelumnya**: Seksi "Keahlian & Infrastruktur IT" (`#mockup-secondary`), 4 service cards, right panel, terminal, dan footer diulang secara identik di 5 file HTML. Menyebabkan halaman sub menjadi sangat panjang dan mengabaikan fokus utama.
* **Solusi**:
  - Seksi sekunder (`#mockup-secondary`) **hanya dipertahankan di Halaman Utama (`index.html`)** sebagai ikhtisar lengkap.
  - Halaman **`about.html`**, **`projects.html`**, **`contact.html`**, dan **`resume.html`** dibersihkan dari seksi duplikat tersebut. Setiap halaman kini tampil lebih cepat, bersih, dan berfokus penuh pada konten spesifiknya masing-masing.

### 3. Penyempurnaan Right Panel Berorientasi Rekruter (Recruiter-First Info Panel)
* **Masalah Sebelumnya**: Right panel memuat istilah teknis desain konseptual seperti *"Modernist Aesthetic"*, *"Manual Asset Integration"*, *"Non-Generic Slicing"*, yang terkesan seperti mempresentasikan desain kepada sesama desainer dibanding menunjukkan kualifikasi kepada Rekruter/HR.
* **Solusi**:
  - Memperbarui Right Panel pada seluruh file HTML dengan informasi praktis yang dibutuhkan HR/Perekrut:
    - **Availability**: `🟢 Open to Work / Projects`
    - **Lokasi**: Pamulang, Tangerang Selatan, Banten
    - **Pendidikan**: S1 Teknik Informatika (Universitas Budi Luhur) & Alumni TKJ
    - **Tech Stack Utama**: Web Dev (HTML/CSS/JS, Tailwind), Android (Java/XML), UI/UX (Figma), IT Support (Networking/Troubleshooting).
    - **Tautan Cepat**: Link langsung ke Unduh Resume CV, GitHub (`github.com/morrispes5`), Email, dan WhatsApp Fast-Reply.
  - **Interactive Terminal (`RizkiOS`)**: Tetap dipertahankan sebagai bukti kemampuan teknis interaktif dengan perintah bermanfaat (`/profile`, `/skills`, `/education`, `/contact`, `/neofetch`).

### 4. Penambahan Visual Tech Stack & Tools Section pada Home Page (`index.html`)
* **Pengembangan**: Menambahkan kisi-kisi (grid) responsif di bagian bawah Halaman Utama yang menampilkan 14 logo resmi teknologi dan tools:
  - **Frontend**: HTML5, CSS3, JavaScript, Tailwind CSS
  - **Backend & Database**: Node.js, PHP, MySQL, Prisma
  - **Mobile**: Java, Kotlin, Android
  - **Tools**: Git, GitHub, Figma
* **Desain & Responsivitas**:
  - Logo SVG resmi berwarna dengan nama teknologi di bawahnya.
  - Grid responsif: 7 logo per baris pada Desktop (`lg`), dan 3–4 logo per baris pada Android/Mobile (`< sm`) agar tidak terpotong.
  - Menggunakan efek hover terinterintegrasi (kartu terangkat naik dengan transisi border ke warna peach `#F5B041`).
  - Bagian "Universitas Budi Luhur - S1 Teknik Informatika" tetap dipertahankan dengan rapi sebagai teks di bagian bawah.

### 5. Pembaruan Terminal Output Command `/skills` (`app.js`)
* **Pengembangan**: Mengubah output grafik persentase lama pada command `/skills` di terminal interaktif `RizkiOS` menjadi struktur ASCII/CLI berkategori:
  - **FRONTEND**: HTML5, CSS3, JavaScript, Tailwind CSS
  - **BACKEND**: Node.js, PHP
  - **DATABASE & ORM**: MySQL (Database), Prisma (ORM)
  - **MOBILE DEVELOPMENT**: Java, Kotlin, Android, Android XML Layout
  - **TOOLS & DESIGN**: Git, GitHub, Figma, google stich
  - **IT INFRASTRUCTURE**: IT Support, Computer Networking, Router Config, Troubleshooting
* **Kepatuhan Ketentuan**:
  - Menghilangkan persentase subyektif.
  - Memperjelas Prisma sebagai ORM (bukan Database).
  - Mengatur lebar baris ASCII maksimal 38 karakter sehingga tidak terjadi horizontal overflow pada layar Android kecil.

---

## 📁 Struktur Berkas Proyek

```
myportofolio/
├── index.html          # Halaman Utama (Formal Hero + Secondary Services + Recruiter Panel)
├── resume.html         # Pengalaman Kerja, Pendidikan, & Skill Bars
├── projects.html       # Portfolio Proyek Android, Web Dev, UI/UX, & Services
├── about.html          # Story Profil, Hobi, & Latar Belakang
├── contact.html        # Form Kontak Berkeamanan Tinggi + Direct Channels (WA/Email)
├── cvPortofolio.md     # Resume Format Markdown yang Dapat Diunduh
├── styles.css          # Master Stylesheet (Custom Font, Animation, & Utilities)
├── app.js              # Master Script (Loading, Greetings, Tilt, Particles, Mobile Menu, Terminal)
├── DOCUMENTATION.md    # Dokumentasi Resmi Pembaruan Sistem (File ini)
└── assetimage/         # Folder Aset Foto Formal & Non-formal
```

---

## 🛠️ Riwayat Commit & Deployment

Semua perbaikan telah diuji secara lokal dan dipush langsung ke repositori GitHub resmi:
- **Repository**: [https://github.com/morrispes5/myportofolio](https://github.com/morrispes5/myportofolio)
- **Branch**: `main`
