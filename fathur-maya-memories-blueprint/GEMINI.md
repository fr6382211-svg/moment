# Project Context & Rules — Website Momen Kita (Fathur & Maya)

## 1. Identitas Proyek
Proyek ini adalah website kenangan pribadi bertema romantis-editorial untuk **Fathur & Maya**. Website mendokumentasikan perjalanan hubungan, linimasa momen, galeri foto Polaroid, surat interaktif ("Open When" & Time Capsule), peta jejak kenangan, playlist lagu berdua, dan bucket list masa depan.

## 2. Sumber Kebenaran (Blueprint References)
Sebelum menulis kode atau membuat komponen baru, selalu rujuk dokumen berikut di workspace:
- Product Requirements: `@docs/01-PRD.md`
- Design System & Aesthetic: `@docs/02-DESIGN-SYSTEM.md`
- Tech Stack & Architecture: `@docs/03-ARCHITECTURE-TECHSTACK.md`
- Wireframes & Sitemap: `@docs/04-WIREFRAME-SITEMAP.md`
- Data Models & Schema: `@docs/05-DATABASE-SCHEMA.md`
- Design Tokens: `@design/design-tokens.json`
- Visual Reference Prototype: `@preview/wireframe-preview.html`
- Sample Data Templates: `@data-templates/`

## 3. Prinsip Desain Wajib (Visual Guardrails)
- **Aesthetic Direction**: *Timeless Heirloom Love Monograph* (Kinfolk × Parisian Stationery × Museum Print Archive).
- **DILARANG**: Warna pink neon mencolok, efek hati jatuh berlebihan, gradien pelangi generik, layout kaku seperti dashboard/SaaS, kartu serba bulat dengan bayangan tebal, stiker/pill warna-warni di atas foto, emoji sebagai ikon UI, atau gelembung chat generik berlebihan.
- **WAJIB (Heirloom Craft)**: Kanvas kertas gading dengan tekstur halus, pemisah garis tipis `1px` (*hairline*), sudut arsip tenang (`2px–4px`), angka Romawi (`I–VIII`) untuk daftar *Plate* pameran, tipografi *correspondence* seperti kutipan buku untuk transkrip chat, ikon SVG garis tipis seragam, dan monogram editorial *`F & M`*.
- **WAJIB**:
  - Mode Terang (*Kertas Hangat*): background `#FAF7F2`, surface `#FFFFFF`, teks utama `#2B2420`, aksen terracotta/blush `#C87D6B`, sage `#7D8E7A`.
  - Mode Gelap (*Malam Berdua*): background `#161210`, surface `#26201C`, teks utama `#F4ECE4`, aksen warm gold `#D8B384`, soft rose `#D48E7D`.
  - Tipografi: `Cormorant Garamond` (Display/Heading), `Plus Jakarta Sans` (Body/UI), `Caveat` (Caption Polaroid / catatan tangan), `JetBrains Mono` (tanggal & live counter).
  - Mobile-first: desain harus terasa sangat nyaman dibuka dari layar smartphone (375px–430px) sekaligus elegan di desktop.
  - Animasi halus menggunakan Framer Motion dengan dukungan `prefers-reduced-motion`.

## 4. Konvensi Teknis
- Default MVP Stack: **Vite + React + TypeScript + React Router + Tailwind CSS + Framer Motion + Lucide React** (kecuali user secara eksplisit meminta Next.js + Supabase).
- Arsitektur **Multi-Page (Client-Side Routing)**: setiap fitur utama memiliki halaman tersendiri (`/`, `/linimasa`, `/galeri`, `/surat`, `/jejak`, `/impian`, `/kuis`) dengan layout bersama (`MainLayout`) agar pemutar musik mini tetap berjalan mulus saat berpindah halaman.
- Gunakan **TypeScript strict mode**; jangan gunakan tipe `any`.
- Pisahkan data dari UI: semua teks momen, foto, surat, dan konfigurasi diambil dari file data JSON/TS terstruktur agar Fathur mudah memperbarui konten tanpa mengacak-acak komponen.
- Semua teks antarmuka (UI copy) menggunakan **Bahasa Indonesia yang hangat, tulus, dan natural**.
- Selalu tambahkan `<meta name="robots" content="noindex, nofollow" />` pada HTML root untuk menjaga privasi.
- Selalu sediakan fallback UI yang rapi jika gambar lokal belum diisi (misalnya placeholder Polaroid estetik, bukan icon broken image).

## 5. Cara Kerja Agent
1. Buat rencana singkat sebelum membuat banyak file.
2. Bangun halaman dan komponen secara modular per fitur (`pages/` dan `components/` untuk `hero`, `timeline`, `gallery`, `letters`, `places`, `playlist`, `wishlist`).
3. Setelah melakukan perubahan besar, jalankan build/typecheck (`npm run build` atau `tsc --noEmit`) untuk memverifikasi tidak ada error.
