# Fathur & Maya — Arsip Kenangan & Deep Talk

Arsip digital elegan dan hangat untuk **Fathur & Maya** (sejak **02 Juni 2026 · 18:55 WIB**), dibangun dengan **React + Vite + TypeScript + Supabase (`@supabase/supabase-js` & `@supabase/server`) + Leaflet**.

## Halaman Utama
1. **Beranda (`/`)** — Sampul, penghitung durasi live, *Perjalanan Kita*, *Ucapan-Ucapan* (bisa ditambah & tersimpan ke DB), dan puisi *Empat Ratus Dua Puluh Enam Kilometer*.
2. **Linimasa (`/linimasa`)** — 8 babak kronik dengan kutipan asli chat.
3. **Arsip (`/arsip`)** — 117 bingkai (8 tangkapan layar chat + 109 foto unik koleksi yang sudah diganti namanya) lengkap dengan *Lightbox Slideshow*.
4. **Statistik (`/statistik`)** — `197.859` WA (`179/179 hari`), `8.140` Telegram, `2.719` Instagram DM, total **`208.718`** pesan.
5. **Surat (`/surat`)** — 4 surat terbuka, 2 kapsul waktu (`12 April 2027` & `02 Juni 2027`), dan form tulis surat baru ke DB.
6. **Deep Talk (`/deep-talk`)** — 16 pertanyaan hangat & manja untuk Maya (4 kategori: *Hangat & Manja*, *Tentang Kita*, *Kejujuran & Peluk*, *Mimpi & Nanti*). Jawaban & pertanyaan baru tersimpan ke Supabase.
7. **Peta (`/peta`)** — Peta interaktif Leaflet + OpenStreetMap untuk **Tasikmalaya**, **Kawali (Ciamis)**, dan **Tuban** (`22,2 km`, `409,8 km`, `426,8 km`).

## Setup Database Supabase (Wajib untuk Penyimpanan Penuh)
1. Buka dashboard Supabase project kamu → **SQL Editor**.
2. Jalankan isi file [`supabase/schema.sql`](supabase/schema.sql).
3. Jalankan isi file [`supabase/seed.sql`](supabase/seed.sql).
4. Salin Secret Key asli dari **Settings → API Keys** ke file `.env` pada baris `SUPABASE_SECRET_KEY=...` (jangan pernah commit `.env` ke Git!).

## Integrasi DeepSeek / TokenAI LingkarMaya (Server-Side)
API key disimpan **hanya** di sisi server (`.env`, tanpa prefix `VITE_`, tidak pernah dikirim ke browser atau di-commit ke Git):
```env
TOKEN_AI_LINGKARMAYA_API_KEY=your_tokenai_api_key_here
DEEPSEEK_BASE_URL=https://tokenai.lingkarmaya.id
DEEPSEEK_MODEL=deepseek-hemat:v4-flash
DEEPSEEK_FAST_MODEL=glm-5.3-flash
```
Endpoint backend `POST /api/ai/generate` mendukung mode `deep-talk-question`, `deep-talk-reply`, `letter`, `wish`, dan `poem`.

## Menjalankan Secara Lokal
```bash
npm install
npm run dev          # Frontend Vite (http://localhost:5173)
npm run dev:server   # Backend API @supabase/server (http://127.0.0.1:8787)
```

> Catatan: Meskipun tabel Supabase belum dijalankan, website tetap berjalan mulus memakai data seed lokal dan menyimpan tulisan baru sementara di `localStorage`.

## Build Produksi
```bash
npm run build
```

## Push ke GitHub
Buat repository baru (kosong) di GitHub, lalu jalankan:
```bash
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git branch -M main
git push -u origin main
```
