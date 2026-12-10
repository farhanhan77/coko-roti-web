# PRODUCT REQUIREMENTS DOCUMENT (PRD) — COKO ROTI (MVP)

## 1. Ringkasan Proyek
**Coko Roti** adalah *company website* dan katalog digital untuk perusahaan produksi roti (*bakery* & *central kitchen*) yang melayani konsumen ritel serta suplai mitra B2B (kafe, kedai kopi, dan agen reseller).

- **Frontend:** Next.js (App Router), TypeScript, Tailwind CSS.
- **Backend:** Rust (Loco.rs atau Axum) + SeaORM/SQLx.
- **Database:** PostgreSQL.

---

## 2. Daftar Halaman & Fitur MVP

### A. Halaman Utama (`/`)
1. **Hero Section:**
   - Subjudul: `DIPANGGANG SEGAR SETIAP HARI.`
   - Judul Utama: `HANGAT DARI OVEN KAMI.`
   - CTA Utama: `Jelajahi Roti` (scroll ke katalog).
2. **Katalog Produk (Terhubung ke `GET /api/products`):**
   - Menampilkan 4 kategori: `Roti Tawar`, `Roti Manis`, `Kue & Pastri`, `Suplai Mitra`.
   - Filter kategori secara *client-side* atau query parameter `?category=`.
   - Klik kartu atau tombol `+` membuka modal detail produk (deskripsi, berat bersih/gramasi, komposisi utama, dan informasi alergen).
3. **Tentang Kami (`#tentang-kami`):**
   - Profil singkat standar kualitas Coko Roti (bahan gandum pilihan, cokelat asli, sertifikasi Halal MUI & BPOM).
   - 6 poin keunggulan produk (Tanpa Pengawet Buatan, Fermentasi Alami, Cokelat Kakao Asli, Dipanggang Setiap Subuh, Kemasan Higienis, Harga Terjangkau).
4. **Testimoni & Form Kemitraan (`#kemitraan`):**
   - Slider 3 testimoni mitra kafe dan agen distributor.
   - Form pendaftaran mitra (`POST /api/partnerships`) dengan field:
     - `business_name` (Nama Usaha / Toko)
     - `owner_name` (Nama Penanggung Jawab)
     - `whatsapp` (Nomor WhatsApp aktif)
     - `city` (Kota / Kabupaten)
     - `partnership_type` (Pilihan: `Agen Reseller` atau `Suplai Kafe / Resto`)
     - `notes` (Kebutuhan estimasi per minggu — opsional)
5. **Footer:**
   - Alamat pabrik/dapur pusat, jam operasional (`Senin – Minggu, 06.00 – 20.00 WIB`), tautan navigasi, dan form langganan email (`POST /api/subscribers`).

### B. Halaman Admin CMS (`/admin`)
- **Login Admin (`/admin/login`):** Autentikasi menggunakan email & password yang menghasilkan token JWT dari backend Rust (`POST /api/auth/login`).
- **Manajemen Produk (`/admin/products`):**
  - Tabel daftar seluruh varian roti (foto, nama, kategori, harga, status stok).
  - Form tambah dan edit produk (`POST /api/admin/products`, `PUT /api/admin/products/:id`, `DELETE /api/admin/products/:id`).
- **Daftar Pengajuan Mitra (`/admin/partnerships`):**
  - Tabel pengajuan kemitraan yang masuk dari form website (`GET /api/admin/partnerships`).
  - Tombol ubah status pengajuan: `Baru`, `Dihubungi`, `Disetujui`, `Ditolak` (`PATCH /api/admin/partnerships/:id/status`).

---

## 3. Skema Database PostgreSQL

### Tabel `products`
| Kolom | Tipe Data | Keterangan |
| :--- | :--- | :--- |
| `id` | `UUID` / `SERIAL` | Primary Key |
| `name` | `VARCHAR(120)` | Nama varian roti (misal: *Coko Lava Bun*) |
| `slug` | `VARCHAR(140)` | Unique slug untuk URL/identifikasi |
| `category` | `VARCHAR(50)` | `Roti Tawar`, `Roti Manis`, `Kue & Pastri`, `Suplai Mitra` |
| `description` | `TEXT` | Deskripsi singkat rasa dan tekstur |
| `ingredients` | `TEXT` | Daftar komposisi bahan & info alergen |
| `weight_grams` | `INTEGER` | Berat bersih kemasan dalam gram |
| `price_idr` | `INTEGER` | Harga dalam Rupiah (disimpan sebagai integer tanpa desimal) |
| `image_url` | `VARCHAR(255)` | Path lokal (`/images/products/...`) atau URL gambar |
| `is_featured` | `BOOLEAN` | Penanda produk unggulan |
| `created_at` | `TIMESTAMPTZ` | Waktu dibuat |

### Tabel `partnerships`
| Kolom | Tipe Data | Keterangan |
| :--- | :--- | :--- |
| `id` | `UUID` / `SERIAL` | Primary Key |
| `business_name` | `VARCHAR(120)` | Nama toko/kafe calon mitra |
| `owner_name` | `VARCHAR(100)` | Nama pemohon |
| `whatsapp` | `VARCHAR(25)` | Nomor WhatsApp |
| `city` | `VARCHAR(80)` | Kota domisili usaha |
| `partnership_type` | `VARCHAR(40)` | `Agen Reseller` atau `Suplai Kafe` |
| `notes` | `TEXT` | Catatan tambahan |
| `status` | `VARCHAR(20)` | Default: `pending` (`pending`, `contacted`, `approved`, `rejected`) |
| `created_at` | `TIMESTAMPTZ` | Waktu pengajuan masuk |

---

## 4. Kontrak Endpoint REST API (Backend Rust)

### Public Endpoints
- `GET /api/products` — Mengambil semua daftar produk (mendukung query `?category=Roti%20Manis`).
- `GET /api/products/:slug` — Mengambil detail satu produk berdasarkan slug.
- `POST /api/partnerships` — Menerima data pendaftaran mitra baru dari form frontend.

### Protected Endpoints (Wajib Header `Authorization: Bearer <token>`)
- `POST /api/auth/login` — Login admin dan mengembalikan JWT token.
- `POST /api/admin/products` — Menambahkan produk roti baru.
- `PUT /api/admin/products/:id` — Memperbarui data produk.
- `DELETE /api/admin/products/:id` — Menghapus produk.
- `GET /api/admin/partnerships` — Melihat seluruh daftar pendaftaran mitra.
- `PATCH /api/admin/partnerships/:id/status` — Memperbarui status tindak lanjut mitra.

---

## 5. Data Awal (Seed Data — 8 Varian Roti)
1. **Roti Tawar Kupas Lembut** (`Roti Tawar`, 350g, Rp15.000)
2. **Roti Tawar Gandum Utuh** (`Roti Tawar`, 400g, Rp19.000)
3. **Coko Lava Bun** (`Roti Manis`, 90g, Rp11.000)
4. **Roti Sobek Cokelat Keju** (`Roti Manis`, 280g, Rp22.000)
5. **Roti Krim Moka Klasik** (`Roti Manis`, 85g, Rp9.500)
6. **Brownies Panggang Cokelat** (`Kue & Pastri`, 250g, Rp32.000)
7. **Bolu Gulung Cokelat** (`Kue & Pastri`, 300g, Rp28.000)
8. **Paket Burger Bun Wijaya (Isi 12)** (`Suplai Mitra`, 720g, Rp36.000)