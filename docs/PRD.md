# PRD: Automotive & Motorcycle Showroom Web + CMS (Phase 1: Landing Page)

## 1. Overview

Platform web katalog dan manajemen konten (CMS) untuk showroom mobil dan motor premium/pilihan. Mengusung estetika editorial otomotif modern dengan sentuhan Liquid Glassmorphism, tipografi tegas, dan animasi transisi yang mulus.

## 2. Target & Tujuan Fase 1

Membangun \*\*Landing Page (Homepage)\*\* dengan arsitektur data yang sudah siap dihubungkan ke CMS (Supabase) pada fase berikutnya.

## 3. Spesifikasi Fungsional Landing Page

### A. Top Navigation Bar

- \*\*Layout:\*\* Sticky/Fixed top bar dengan efek *liquid glass* transparan (`backdrop-blur`, border specular tipis).

- \*\*Kiri Atas:\*\* Logo perusahaan showroom (SVG/Image + Brand Name).

- \*\*Kanan / Tengah:\*\* Menu navigasi utama: `Information`, `FAQ`, `Contact` (smooth scroll ke section terkait atau routing ke halaman khusus) + indikator visual hover.

### B. Hero Section

- \*\*Visual Utama:\*\* Full-viewport (`100vh`) menampilkan visual mobil dan motor showroom berkualitas tinggi dengan *dark gradient overlay* (`linear-gradient` / vignette gelap) agar teks di atasnya sangat kontras.

- \*\*Visual Enhancement:\*\* Layer subtle Three.js / WebGL *ambient light reflection* & *mouse-reactive parallax* agar terasa hidup.

- \*\*Konten:\*\*

  - Tagline/Badge kecil (contoh: `CURATED PERFORMANCE & LUXURY`).

  - Headline besar ala jargon showroom (contoh: *"Precision Built. Driven by Passion."*).

  - Sub-headline singkat di area bawah/samping (mengadopsi asimetri editorial referensi).

  - CTA Button utama: \*\*`Browse Katalog`\*\* (gaya *liquid glass button* dengan efek kilau saat di-hover, mengarah ke section katalog / `/catalog`).

### C. Section 1: Featured Catalog Slider (`Browse Catalog`)

- \*\*Konten:\*\* Menampilkan maksimal \*\*10 unit unggulan\*\* (kombinasi mobil & motor) yang ditandai `is_featured = true`.

- \*\*Interaksi:\*\* Horizontal slider mulus dengan tombol navigasi Previous/Next, indikator progres, dan drag/swipe support.

- \*\*Card UI:\*\* Foto unit rasio 16:10 atau 4:3, badge kategori (`Mobil` / `Motor`), tahun, nama unit, spesifikasi singkat (misal: `518 HP` / `1000 CC`, transmisi, kilometer), dan harga dalam panel *liquid glass*.

- \*\*Footer Section:\*\* Tombol \*\*`Browse More`\*\* di bagian bawah tengah untuk mengarahkan pengguna ke halaman katalog lengkap (`/catalog`).

### D. Section 2: Automotive News Grid (`Berita Otomotif`)

- \*\*Konten:\*\* Menampilkan \*\*3 artikel berita terbaru\*\* seputar otomotif/showroom (nantinya dikelola melalui Admin CMS).

- \*\*Layout:\*\* Grid 3 kolom dengan nuansa *clean editorial* (latar terang `#F4F4F2` seperti bagian bawah referensi untuk menciptakan kontras ritme visual antara gelap dan terang).

- \*\*Card UI:\*\* Thumbnail gambar, tanggal rilis, kategori berita, judul artikel (max 2 baris), ringkasan singkat (excerpt).

- \*\*Footer Section:\*\* Tombol \*\*`Browse More`\*\* untuk mengarahkan ke halaman daftar berita lengkap (`/news`).

### E. Section 3: Contact Us & Inquiry Form

- \*\*Layout:\*\* 2 Kolom (Kiri: Direct Contact Info, Kanan: Inquiry Form Card).

- \*\*Kolom Kiri:\*\*

  - Judul ajakan konsultasi/jadwal kunjungan showroom.

  - Tombol/Kartu \*\*WhatsApp\*\* (langsung membuka [`https://wa.me/...`](https://wa.me/...`) dengan pesan pre-filled).

  - Informasi \*\*Email Showroom\*\*, alamat showroom, dan jam operasional.

- \*\*Kolom Kanan (Liquid Glass Card):\*\*

  - Form input:

    1. `Nama` (Text, wajib)

    2. `Nomor Telepon` (Tel/Numeric, wajib)

    3. `Isi Pertanyaan` (Textarea, wajib)

  - Tombol \*\*`Kirim`\*\* dengan loading state & notifikasi toast sukses/gagal.

  - Backend: Mengirim payload ke `/api/contact` yang meneruskan pesan ke email resmi showroom.