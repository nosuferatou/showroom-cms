# TECH STACK & ARCHITECTURE RULES

## 1. Core Stack

- **Framework:** Next.js 15 (App Router, Server & Client Components)

- **Language:** TypeScript (Strict mode, hindari `any`)

- **Styling:** Tailwind CSS v4 + Custom Liquid Glass utilities di `globals.css`

## 2. UI, Motion & 3D Libraries (Wajib Konsisten)

- **Icons:** `lucide-react` (Jangan install react-icons atau fontawesome)

- **Animation:** `framer-motion` untuk transisi komponen, modal, dan micro-interactions

- **Smooth Scroll:** `lenis` (Global wrapper di `SmoothScroll.tsx`)

- **Carousel/Slider:** `embla-carousel-react` (Jangan gunakan Swiper atau Slick)

- **3D / WebGL:** `@react-three/fiber` & `@react-three/drei` (Hanya untuk ambient layer ringan, wajib `pointer-events-none`)

## 3. Forms, Validation & Email

- **Form State:** `react-hook-form`

- **Schema Validation:** `zod` (Dipakai bersama di Client Form & Server API Route)

- **Email Service:** `resend` via Next.js Route Handler (`/api/contact`)

## 4. Database & CMS (Fase Selanjutnya)

- **Backend-as-a-Service:** Supabase (PostgreSQL, Storage Bucket untuk foto unit/berita, Supabase Auth untuk Admin)

- **Data Pattern:** Pisahkan mock data di `src/data/` dengan struktur type yang identik dengan tabel database agar migrasi ke Supabase tinggal mengganti layer fetching.