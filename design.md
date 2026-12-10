# DESIGN SYSTEM & VISUAL RULES — COKO ROTI

## 1. Prinsip Utama (Anti-AI Slop)
Dokumen ini mengikat seluruh pembuatan antarmuka (UI) frontend Next.js + Tailwind CSS.
- **DILARANG** menggunakan animasi `animate-pulse`, `animate-ping`, `animate-bounce`, atau titik indikator status berkedip.
- **DILARANG** menambahkan *badge*/*pill* kecil mengambang di atas judul utama (seperti "New", "Best Quality", "100% Organic").
- **DILARANG** menggunakan gradasi warna (`bg-gradient-*`), *glassmorphism* (`backdrop-blur`), lingkaran cahaya buram (*glow blobs*), atau *shadow* tebal (`shadow-xl`, `shadow-2xl`).
- **DILARANG** menggunakan *Lorem Ipsum* atau mengarang teks pemasaran sendiri. Gunakan hanya teks yang tercantum di `PRD.md`.

## 2. Palet Warna (Solid & Flat)
- **Navy Gelap (Hero Kiri):** `#0E2A47`
- **Krem Hangat (Latar Utama & Hero Kanan):** `#F3EFE6`
- **Putih Bersih (Kartu Produk & Latar Selang-Seling):** `#FFFFFF`
- **Kuning Hangat (CTA Hero, Testimoni, Pita Bawah Katalog):** `#FBB03B`
- **Terakota (Tombol Aksen Navbar & Footer):** `#B85032`
- **Teks Utama (Hitam Arang):** `#1C1917`
- **Teks Sekunder (Abu Hangat):** `#57534E`

## 3. Tipografi
- Gunakan **Plus Jakarta Sans** (atau padanan *geometric sans-serif* tebal untuk judul dan reguler untuk paragraf).
- Judul Hero: `text-5xl md:text-7xl font-extrabold uppercase tracking-tight leading-[0.95]`.
- Judul Section: `text-3xl md:text-5xl font-bold tracking-tight`.
- Paragraf: maksimal 3 baris per blok dengan lebar `max-w-prose` dan `leading-relaxed`.

## 4. Tata Letak Per Bagian (Sesuai Referensi)
1. **Navbar & Hero Section (Split 2 Warna):**
   - Latar terbagi vertikal: kiri `#0E2A47` (48% lebar), kanan `#F3EFE6` (52% lebar), dengan 1 foto roti *close-up* besar di tengah perbatasan warna.
   - **Navbar:** Logo `COKO ROTI` di kiri, 4 link menu (`Produk`, `Tentang Kami`, `Kemitraan`, `Kontak`) di tengah-kiri, tombol kapsul `#B85032` (`Katalog Roti`) dan ikon pencarian di kanan.
   - **Konten Kiri:** 1 baris subjudul kecil uppercase, judul besar 3–4 baris (`HANGAT DARI OVEN KAMI.`), dan 1 tombol kapsul kuning `#FBB03B` (`Jelajahi Roti ->`).
   - **Elemen Dihapus:** DILARANG menampilkan diagram lingkaran/garis anotasi, teks tulisan tangan miring, teks pojok kanan atas/bawah, maupun blok lokasi di pojok kiri bawah.
2. **Pita Teks Berjalan 1 (Infinite Marquee):**
   - Latar `#1C1917`, teks `#F3EFE6` uppercase ukuran `text-xs font-semibold tracking-widest`.
   - Bergerak mulus dari kanan ke kiri (`animation: marquee 25s linear infinite`) dengan duplikasi konten 2x agar menyambung tanpa jeda.
   - Isi teks: `DIPANGGANG SEGAR SETIAP PAGI` • `TANPA BAHAN PENGAWET` • `COKELAT PILIHAN` • `100% HALAL & HIGIENIS` • `GANDUM BERKUALITAS`.
3. **Bento Grid 4 Kategori:**
   - Grid asimetris 2 kolom utama: kiri 1 kartu tinggi (*Roti Manis*), kanan atas 1 kartu lebar (*Roti Tawar*), kanan bawah 2 kartu sejajar (*Kue & Pastri* dan *Suplai Mitra*).
   - Setiap kartu memiliki foto latar penuh dengan *overlay* gelap tipis di bawah, judul kategori putih, dan tombol panah bulat `#FBB03B` di pojok kanan bawah.
4. **Katalog Produk Interaktif:**
   - Baris tombol filter kapsul (`Semua`, `Roti Tawar`, `Roti Manis`, `Kue & Pastri`, `Suplai Mitra`). Tombol aktif berlatar `#1C1917` teks putih; non-aktif berborder `#1C1917`.
   - Grid 4 kolom (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6`).
   - Kartu produk putih (`bg-white rounded-2xl overflow-hidden border border-stone-200`): gambar atas rasio `aspect-[4/3] object-cover`, bagian bawah berisi nama produk, kategori, harga/gramasi, dan tombol bulat hitam `+` di kanan bawah untuk membuka modal detail komposisi/nilai gizi.
5. **Pita Teks Berjalan 2 (Infinite Marquee):**
   - Latar `#FBB03B`, teks `#1C1917` uppercase ukuran `text-xs font-bold tracking-widest`.
   - Bergerak mulus dari kanan ke kiri.
   - Isi teks: `LEMBUT` • `LUMER` • `HANGAT` • `HARUM MENTEGA` • `RENYAH DI LUAR` • `PADAT BERGIZI`.
6. **Tentang Kami (Tata Letak Zig-Zag):**
   - **Blok 1:** Foto dapur/pemanggangan di kiri (`rounded-2xl`), cerita singkat Coko Roti + jam operasional & info sertifikasi Halal/BPOM di kanan.
   - **Blok 2:** Teks proses fermentasi & pemilihan bahan di kiri, foto roti artisan/gandum di kanan.
   - **Blok 3 (Keunggulan Roti):** 1 foto roti di tengah diapit 3 kartu poin keunggulan di kiri dan 3 kartu poin keunggulan di kanan (latar krem lembut `#FAF7F2`, tanpa lingkaran buram dekoratif).
7. **Testimoni Mitra & Seksi Form Kemitraan:**
   - **Testimoni:** Blok penuh berlatar `#FBB03B`, ikon tanda kutip di atas, kutipan besar rata tengah (`text-2xl md:text-4xl font-bold`), kapsul nama mitra di bawahnya, dan 2 tombol panah bulat (kiri-kanan).
   - **Form Kemitraan:** Latar `#F3EFE6`, 2 kolom sejajar—kiri berisi penjelasan skema kemitraan agen/kafe, kanan berisi form pendaftaran bersih terhubung ke API Rust.
8. **CTA Penutup & Footer:**
   - CTA rata tengah berlatar `#F3EFE6` dengan judul besar (`SIAP MENYAJIKAN ROTI TERBAIK.`), subjudul 1 baris, dan 2 tombol kapsul (`Lihat Katalog ->` solid `#B85032` dan `Daftar Mitra ->` outline).
   - Dipisah garis tipis `border-stone-300` dengan footer 4 kolom (*Brand*, *Produk*, *Perusahaan & Alamat*, *Info Promo*).