# DESIGN SYSTEM: Editorial Automotive + Liquid Glassmorphism

## 1. Aesthetic Direction

Menggabungkan **Swiss Editorial Automotive** (seperti referensi Porsche 911 GT3 RS: kontras warna ekstrem antara *obsidian dark* dan *warm off-white*, grid presisi, tipografi besar berjarak rapat, aksen merah performa) dengan **Liquid Glassmorphism** (permukaan kaca bening ber-blur tinggi, *specular rim light* di tepi border, refleksi cahaya dinamis, dan sudut membulat `20px–28px`).

## 2. Color Palette

- **Obsidian Dark (Hero & Contact Bg):** `#0A0A0C`

- **Editorial Off-White (Catalog & News Bg):** `#F4F4F2`

- **Pure Surface White:** `#FFFFFF`

- **Charcoal Ink (Text on Light):** `#111113`

- **Muted Slate (Secondary Text):** `#6E6E73`

- **Performance Crimson (Primary Accent / Hover / Active Dot):** `#E11D2A`

- **Liquid Glass Dark:** `rgba(18, 18, 22, 0.52)` + `backdrop-filter: blur(20px) saturate(180%)`

- **Liquid Glass Light:** `rgba(255, 255, 255, 0.65)` + `backdrop-filter: blur(24px) saturate(180%)`

- **Specular Border:** `1px solid rgba(255, 255, 255, 0.18)` (dark) / `1px solid rgba(255, 255, 255, 0.7)` (light)

## 3. Typography (Google Fonts via `next/font`)

- **Display & Headings:** `Plus Jakarta Sans` (Weight: 600, 700; Letter-spacing: `-0.03em`; Line-height: `1.05`) — Modern, geometris, sangat tajam untuk headline ala otomotif Eropa.

- **Body & UI:** `Inter` (Weight: 400, 500, 600) — Keterbacaan tinggi untuk deskripsi, spesifikasi, dan form.

- **Technical Specs / Numbers:** `JetBrains Mono` (Weight: 500) — Untuk angka tenaga (HP/CC), tahun, harga, dan nomor urut section (`01`, `02`, `03`).

## 4. Liquid Glass Component Rules

- Gunakan shadow berlapis (`0 8px 32px rgba(0, 0, 0, 0.25)`) dipadukan dengan `inset 0 1px 0 0 rgba(255, 255, 255, 0.25)` untuk menciptakan efek ketebalan kaca cair.

- Tombol utama menggunakan bentuk `rounded-full` dengan animasi *shimmer sweep* saat di-hover.

## 5. Motion & Interaction Guidelines

- Gunakan custom cubic-bezier `[0.22, 1, 0.36, 1]` untuk semua transisi masuk (\*reveal\*).

- Implementasikan *smooth scrolling* (Lenis) di seluruh halaman.

- Hindari animasi patah; setiap card dan tombol harus merespons kursor secara organik.