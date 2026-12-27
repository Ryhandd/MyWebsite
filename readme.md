# Rayhand N. U. Wumu — Personal Portfolio

[![Live Site](https://img.shields.io/badge/Live-rayhand.vercel.app-black?style=for-the-badge&logo=vercel)](https://rayhand.vercel.app)
[![Status](https://img.shields.io/badge/Status-Informatics%20Student-7eb8d4?style=for-the-badge)](https://github.com/Ryhandd)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=black)

Repositori website portofolio pribadi saya: satu halaman yang merangkum profil, proyek perangkat lunak, dan karya visual. Website ini dibangun tanpa framework dan tanpa build step, sehingga bisa dibuka langsung dari file statis dan di-deploy apa adanya.

**Live:** [rayhand.vercel.app](https://rayhand.vercel.app)

---

## Daftar Isi

- [Isi Website](#isi-website)
- [Fitur](#fitur)
- [Proyek yang Ditampilkan](#proyek-yang-ditampilkan)
- [Tech Stack](#tech-stack)
- [Struktur Proyek](#struktur-proyek)
- [Menjalankan Secara Lokal](#menjalankan-secara-lokal)
- [Mengubah Konten](#mengubah-konten)
- [Deployment](#deployment)
- [Kontak](#kontak)

---

## Isi Website

Halaman dibagi menjadi beberapa bagian, berurutan dari atas ke bawah:

| Bagian | Isi |
|---|---|
| **Navbar** | Navigasi ke About, Projects, dan Gallery, plus tombol Contact (WhatsApp). Di layar kecil berubah menjadi menu hamburger. |
| **About** | Foto profil, nama, peran yang berganti otomatis (efek mengetik), bio, tautan GitHub/Instagram/WhatsApp, statistik singkat, dan daftar teknologi utama. |
| **Music Player** | Pemutar lagu *Summertime* (My Chemical Romance) lengkap dengan kontrol dan visualizer. |
| **Tech Marquee** | Pita teknologi yang berjalan terus: Rust, Tauri, JavaScript, Node.js, Python, OpenCV, MediaPipe, React, Preact, Supabase, WebSockets, C/C++, Java, Bash, MySQL, Linux. |
| **Featured Projects** | Empat proyek unggulan: Ry-Optimizer, RyzuBot, SearchScreenshot, dan OmniWidget. |
| **Mini Projects / Archive** | Enam proyek kecil: bot, game, widget Android, editor kode, dan skill AI. |
| **Creative Gallery** | Delapan sketsa/ilustrasi tangan dalam layout masonry. |
| **Footer** | Nama, hak cipta, dan tautan sosial. |

---

## Fitur

### Interaksi & Animasi
- **Intro loader** dengan hitungan 000–100, lalu nama muncul per huruf dan elemen About masuk berurutan.
- **Latar ambient**: jaringan partikel yang bereaksi terhadap kursor, ditambah gradien cahaya yang bergerak pelan.
- **Kursor kustom** (desktop): lingkaran pengikut yang membesar di atas elemen interaktif dan menampilkan label "VIEW" di galeri.
- **Kartu proyek 3D**: kartu miring mengikuti posisi kursor dengan efek sorotan; kartu pertama memiliki garis cahaya berputar.
- **Tombol magnetik** pada tombol kontak, sosial, dan play.
- **Scroll reveal**: kartu dan galeri muncul bertahap saat di-scroll, judul bagian mendapat garis bawah animasi, dan label bagian memakai efek *text scramble*.
- **Indikator navbar** yang bergeser mengikuti menu aktif, serta progress bar scroll di bagian atas layar.
- **Statistik animasi**: angka Projects, Languages, dan Artworks menghitung naik saat halaman dibuka.
- **Efek klik** berupa percikan ✦ kecil.

### Music Player
- Play/pause, mundur/maju 10 detik, seek lewat progress bar, dan pengaturan volume.
- Piringan berputar saat lagu diputar.
- **Visualizer real-time** berbasis Web Audio API: bar mengikuti frekuensi lagu dan piringan berpendar mengikuti bass. Saat dibuka lewat `file://`, visualizer otomatis kembali ke animasi CSS.
- Tombol unduh MP3.

### Multi-Bahasa (i18n)
- Tiga bahasa: **Indonesia (ID)**, **Inggris (EN)**, dan **Jepang (JP)**, berganti tanpa reload.
- Bio, deskripsi proyek, label bagian, statistik, dan footer ikut diterjemahkan.
- Mode Jepang memakai font Noto Sans JP agar teks terbaca dengan baik.

### Galeri & Lightbox
- Layout masonry responsif (3 kolom di desktop, 2 di tablet, 1 di ponsel kecil).
- Lightbox dengan tombol sebelumnya/berikutnya, penomoran (`01 / 08`), navigasi panah keyboard, tutup dengan `Esc`, dan swipe di perangkat sentuh.
- Efek parallax ringan pada gambar saat di-hover.

### Aksesibilitas & Ketahanan
- Menghormati `prefers-reduced-motion`: semua animasi dimatikan untuk pengunjung yang mengaktifkannya.
- Item galeri bisa difokus dan dibuka dengan keyboard (`Tab` + `Enter`), dan fokus dikembalikan setelah lightbox ditutup.
- Fokus terlihat (*focus-visible*) pada tombol dan tautan, serta `aria-label` pada tombol ikon.
- Jika GSAP gagal dimuat, website tetap tampil lengkap tanpa animasi. Loader juga hilang sendiri setelah 6 detik sebagai pengaman.
- Kursor kustom dan efek tilt hanya aktif pada perangkat dengan mouse.

---

## Proyek yang Ditampilkan

### Featured Projects

| Proyek | Kategori | Deskripsi | Teknologi | Tautan |
|---|---|---|---|---|
| **Ry-Optimizer** | Android Root | Pembeku aplikasi latar belakang di level kernel, game booster, dan pembersih mendalam untuk Android yang sudah di-root (Magisk, KernelSU, KSU Next, SukiSU, APatch). Dilengkapi aplikasi ringan di layar utama dan WebUI. | Shell | [Download](https://github.com/Ryhandd/Ry-Optimizer/releases/latest) · [GitHub](https://github.com/Ryhandd/Ry-Optimizer) |
| **RyzuBot** | Automation · Online | Bot WhatsApp multi-fungsi berbasis Baileys: downloader (YouTube, TikTok, IG, FB, Spotify), sticker & audio sticker, AI chat, game, Werewolf, RPG ekonomi, dan admin grup. Sesi tersimpan di MongoDB. | JavaScript, Baileys, MongoDB | [Website](https://ryzubot.vercel.app/) · [GitHub](https://github.com/Ryhandd/RyzuBot) |
| **SearchScreenshot** | Android App | Cari kata di dalam screenshot, langsung di HP. OCR offline, hasil disorot di gambar, filter transaksi, resi, chat, link, dan tanggal. Kunci sidik jari, scan otomatis, tanpa izin internet. | Kotlin | [Download](https://github.com/Ryhandd/SearchScreenshot/releases/latest) · [GitHub](https://github.com/Ryhandd/SearchScreenshot) |
| **OmniWidget** | Desktop App | Widget desktop modular bergaya Dynamic Island untuk Windows: to-do, pomodoro, clipboard terenkripsi, konverter berkas, kontrol musik, dan lainnya. Dibangun dengan Tauri + Rust. | Tauri, Rust, Preact | [Download](https://github.com/Ryhandd/OmniWidget/releases/latest) · [GitHub](https://github.com/Ryhandd/OmniWidget) |

### Mini Projects / Archive

| Proyek | Kategori | Deskripsi | Teknologi | Tautan |
|---|---|---|---|---|
| **RyzuBotz** | Automation · Online | Bot Discord dengan pemutar musik dan perintah pencarian anime/media. | JavaScript | [Invite](https://discord.com/oauth2/authorize?client_id=1516151726397325394&permissions=3229696&integration_type=0&scope=bot) · [GitHub](https://github.com/Ryhandd/RyzuBotz) |
| **AE86City** | Game | Game menyetir Toyota AE86 di kota low-poly untuk Windows, Android, dan iOS. Mesin 4A-GE dengan data asli, transmisi manual atau otomatis, dan kopling yang bisa diinjak sendiri. | Godot 3.5, GDScript | [Download](https://github.com/Ryhandd/AE86City/releases/latest) · [GitHub](https://github.com/Ryhandd/AE86City) |
| **SpaceDodge** | Game | Game arcade sederhana dengan kontrol yang adiktif. | JavaScript | [Play](https://space-dodge-theta.vercel.app/) · [GitHub](https://github.com/Ryhandd/SpaceDodge) |
| **KuotaKu** | Android Widget | Widget monitor kuota internet super ringan untuk Android: sisa kuota per SIM dan hitung mundur masa aktif. Lewat USSD & SMS, semua operator, dual SIM, Material You. | Kotlin | [Download](https://github.com/Ryhandd/KuotaKu/releases/latest) · [GitHub](https://github.com/Ryhandd/KuotaKu) |
| **RyCode** | Desktop App | Editor kode ringan dengan file explorer, tabbed editor, quick open, dan terminal lokal. | Tauri v2, Rust, CodeMirror 6 | [Download](https://github.com/Ryhandd/RyCode/releases/latest) · [GitHub](https://github.com/Ryhandd/RyCode) |
| **3d-animation** | AI Skill | Claude skill untuk membuat video animasi cerita: tokoh boneka kertas ber-outline tinta di dunia 3D, lengkap dengan naskah, kamera, dan suara, sampai jadi MP4 vertikal siap upload. | Python, three.js | [GitHub](https://github.com/Ryhandd/3d-animation) |

---|---|---|---|---|
| **RyzuBot** | Automation · Online | Bot WhatsApp serbaguna dengan fitur lengkap. | JavaScript | [Website](https://ryzubot.vercel.app/) · [GitHub](https://github.com/Ryhandd/RyzuBot) |
| **RyzuBotz** | Automation · Online | Bot Discord dengan pemutar musik dan perintah pencarian anime/media. | JavaScript | [GitHub](https://github.com/Ryhandd/RyzuBotz) |
| **SpaceDodge** | Game | Game arcade sederhana dengan kontrol yang adiktif. | JavaScript | [Play](https://space-dodge-theta.vercel.app/) · [GitHub](https://github.com/Ryhandd/SpaceDodge) |

---

## Tech Stack

| Komponen | Teknologi |
|---|---|
| **Markup & Style** | HTML5, CSS3 (custom properties, grid, `@property`) |
| **Logika** | Vanilla JavaScript (tanpa framework) |
| **Animasi** | GSAP 3 + ScrollTrigger (CDN), Canvas 2D |
| **Audio** | HTML5 Audio, Web Audio API |
| **Font** | DM Serif Display, DM Mono, Outfit, Noto Sans JP (Google Fonts) |
| **Ikon** | Font Awesome 6 |
| **Hosting** | Vercel |

GSAP adalah satu-satunya library JavaScript yang dipakai, dan hanya untuk animasi. Seluruh logika lain (i18n, music player, lightbox, navigasi) ditulis dengan JavaScript murni.

---

## Struktur Proyek

```
.
├── index.html       # Struktur halaman dan seluruh konten
├── style.css        # Tema dasar, layout, dan komponen
├── fx.css           # Gaya untuk animasi dan efek interaktif
├── script.js        # i18n, navbar, music player, lightbox
├── fx.js            # Loader, partikel, kursor, tilt, scroll reveal, visualizer
├── Summertime.mp3   # Lagu untuk music player
└── README.md
```

---

## Menjalankan Secara Lokal

Tidak ada dependensi yang perlu di-install. Clone repositori, lalu jalankan server statis apa saja:

```bash
git clone https://github.com/Ryhandd/MyWebsite.git
cd MyWebsite
python -m http.server 5500
```

Buka `http://localhost:5500`. Membuka `index.html` langsung juga bisa, tetapi visualizer audio hanya aktif saat halaman disajikan lewat `http(s)`.

---

## Mengubah Konten

| Yang ingin diubah | Lokasi |
|---|---|
| Teks bio, deskripsi proyek, label bagian | Objek `translations` di `script.js` (isi ketiga bahasa: `id`, `en`, `ja`) |
| Menambah kartu proyek | Salin satu `<article class="project-card">` di `index.html`, lalu tambahkan key deskripsinya ke `translations` |
| Menambah karya galeri | Salin satu `.gallery-item` di `index.html` (gunakan `gallery-tall` atau `gallery-wide` untuk ukuran besar) |
| Angka statistik | Atribut `data-count` pada `.stat-num` di `index.html` |
| Daftar peran yang diketik | Array `roles` di `fx.js` |
| Warna tema | Variabel CSS di `:root` pada `style.css` |

---

## Deployment

Website di-deploy ke **Vercel** sebagai situs statis. Setiap push ke branch `main` langsung memicu deployment baru, tanpa konfigurasi build.

---

## Kontak

Saya terbuka untuk kolaborasi proyek dan diskusi seputar web development, automation, dan computer vision.

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/Ryhandd)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=flat-square&logo=instagram&logoColor=white)](https://www.instagram.com/rayhand_wumu)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=flat-square&logo=whatsapp&logoColor=white)](https://wa.me/628971614687)

---

© 2026 Rayhand N. U. Wumu. All rights reserved. Lagu *Summertime* adalah milik My Chemical Romance dan hanya digunakan sebagai bagian dari showcase pribadi.
