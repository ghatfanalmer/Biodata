# Ghatfan Almer — Personal Portfolio

Portofolio web interaktif yang dirancang dengan estetika monokrom **Obsidian & Bone White**, menampilkan pengalaman kerja, sertifikasi, keterampilan teknis, serta informasi kontak secara modern dan responsif.

## ✨ Fitur Utama

- **Desain Monokrom & Tipografi Presisi:** Menggunakan palet warna *Obsidian* dan *Bone White* dengan tata letak bersih dan proporsional.
- **Latar Belakang & Pencahayaan Interaktif:** Animasi partikel kanvas (`canvas-bg.js`) serta efek *cursor spotlight* (`cursor-spotlight.js`) yang merespons pergerakan kursor.
- **Interactive Skills & Tools Showcase (`about.html`):**
  - 4 kategori keahlian utama: **Reverse Engineer**, **Web Development**, **Data Analyst**, dan **Design**.
  - Efek **Hex-Scramble Decoder** saat berpindah kategori atau alat.
  - Panel pratinjau teknis dengan ilustrasi skematik vektor SVG animasi dan deskripsi fungsi tiap *tool*.
- **Galeri Sertifikasi:** Menampilkan daftar sertifikasi profesional (IBM, Pustekinfo, UNPAM) dalam format SVG tajam.
- **Jam Real-Time WIB (`contact.html`):** Penunjuk waktu langsung zona `Asia/Jakarta` (`HH.MM.SS WIB`) menggunakan `tabular-nums` agar angka tetap stabil setiap detiknya.

## 📁 Struktur Proyek

```text
portfolio-ghatfan/
├── index.html              # Halaman utama (Hero & navigasi)
├── about.html              # Halaman profil, sertifikasi, dan Skills & Tools
├── contact.html            # Halaman kontak, tautan sosial, dan jam WIB real-time
├── assets/
│   ├── certs/              # Aset sertifikat dalam format SVG
│   ├── favicon.svg         # Ikon tab browser
│   └── logo-black-parade.svg
├── css/
│   ├── variables.css       # Variabel warna, tipografi, dan spasi global
│   ├── global.css          # Gaya dasar, reset, dan komponen bersama
│   ├── home.css            # Gaya khusus halaman utama
│   ├── about.css           # Gaya halaman About & modul interaktif Skills & Tools
│   └── contact.css         # Gaya halaman Contact
└── js/
    ├── navigation.js       # Logika navigasi dan menu responsif
    ├── canvas-bg.js        # Efek latar belakang kanvas interaktif
    ├── cursor-spotlight.js # Efek sorotan kursor dinamis
    ├── text-rotator.js     # Animasi rotasi teks pada halaman utama
    ├── about-interactive.js# Logika saklar kategori, hex-decoder, & SVG skematik
    └── contact.js          # Logika jam real-time WIB dan interaksi kontak
```

## 🛠️ Teknologi yang Digunakan

- **HTML5** (Semantik & Aksesibel)
- **CSS3** (Custom Properties, Grid, Flexbox, Animasi Keyframes)
- **Vanilla JavaScript (ES6+)** (Tanpa dependensi *framework* eksternal agar ringan dan cepat dimuat)
- **SVG** (Grafik vektor untuk ikon, sertifikat, dan diagram skematik)

## 🚀 Cara Menjalankan Secara Lokal

Karena proyek ini dibangun menggunakan HTML, CSS, dan JavaScript murni, Anda dapat langsung menjalankannya tanpa proses *build*:

1. **Clone repository ini:**
   ```bash
   git clone https://github.com/ghatfanalmer/NAMA-REPO.git
   ```
2. **Masuk ke direktori proyek:**
   ```bash
   cd portfolio-ghatfan
   ```
3. **Buka di browser:**
   Klik dua kali file `index.html`, atau gunakan ekstensi **Live Server** di VS Code untuk pengalaman pengembangan lokal terbaik.

## 🌐 Deployment (GitHub Pages)

1. Buka tab **Settings** pada repository GitHub Anda.
2. Pilih menu **Pages** di bilah sisi kiri.
3. Pada bagian **Build and deployment > Source**, pilih **Deploy from a branch**.
4. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
5. Situs akan aktif dalam beberapa saat di alamat `https://ghatfanalmer.github.io/NAMA-REPO/`.
