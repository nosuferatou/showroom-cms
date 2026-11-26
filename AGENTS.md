# Project Context & Rules for OpenCode

Sebelum membuat atau mengubah file apa pun di project ini, selalu patuhi spesifikasi pada dokumen berikut:

1. `docs/[PRD.md](http://PRD.md)` — Alur fitur, struktur section, dan requirement fungsional.

2. `docs/[DESIGN.md](http://DESIGN.md)` — Palet warna, tipografi, dan aturan komponen Liquid Glassmorphism.

3. `docs/[TECHSTACK.md](http://TECHSTACK.md)` — Library yang diizinkan dan standar arsitektur kode.

Aturan Eksekusi:

- Kerjakan fitur secara modular sesuai folder di `src/`.

- Jangan menginstall library baru di luar `docs/[TECHSTACK.md](http://TECHSTACK.md)` tanpa izin.

- Pastikan komponen interaktif menggunakan `"use client"` hanya pada leaf component yang membutuhkan, bukan pada keseluruhan page.