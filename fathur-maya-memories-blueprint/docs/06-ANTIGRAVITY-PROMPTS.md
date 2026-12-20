# 06 — Panduan Prompt Bertahap untuk Google Antigravity

Gunakan prompt di bawah ini secara berurutan di panel Agent **Google Antigravity** setelah kamu membuka folder rancangan ini sebagai Project. Karena `GEMINI.md` dan `AGENTS.md` sudah ada di root, Antigravity akan otomatis memahami konteks dan aturan desainnya.

---

## Prompt 1 — Inisialisasi Proyek & Design System
> Copy-paste prompt ini untuk memulai fondasi proyek:

```text
Baca @docs/01-PRD.md, @docs/02-DESIGN-SYSTEM.md, @docs/03-ARCHITECTURE-TECHSTACK.md, dan @design/design-tokens.json.

Buatkan fondasi proyek website "Momen Kita — Fathur & Maya" menggunakan Vite + React + TypeScript + React Router (`react-router-dom`) + Tailwind CSS + Framer Motion + Lucide React di workspace ini (tetap pertahankan folder docs/, design/, preview/, dan data-templates/ sebagai referensi).

Yang perlu disiapkan di tahap ini:
1. Setup Tailwind CSS, Google Fonts (Cormorant Garamond, Plus Jakarta Sans, Caveat, JetBrains Mono), dan CSS variables untuk tema Light ("Kertas Hangat") dan Dark ("Malam Berdua") mengacu ke `design/design-tokens.json`.
2. Tambahkan meta tag privacy `<meta name="robots" content="noindex, nofollow" />`, `public/robots.txt`, serta `vercel.json` dengan rewrite SPA agar semua route halaman (`/linimasa`, `/galeri`, `/surat`, dll.) tetap berjalan saat di-refresh.
3. Buat `src/types/memories.ts` sesuai @docs/05-DATABASE-SCHEMA.md.
4. Salin seluruh file contoh dari `data-templates/*.example.json` ke `src/data/*.json` (bersihkan field `_panduan` di `siteConfig.json`) agar siap dipakai.
5. Buat komponen `SafeImage` yang menampilkan kartu placeholder Polaroid estetik jika file gambar lokal belum tersedia.
6. Verifikasi dengan `npm run build`.
```

---

## Prompt 2 — Routing Multi-Halaman, Navigasi, Theme Toggle & Passcode Gate
```text
Rujuk @docs/04-WIREFRAME-SITEMAP.md dan @preview/wireframe-preview.html.

Implementasikan arsitektur multi-halaman dengan React Router:
1. Setup `BrowserRouter` di `App.tsx` untuk route `/`, `/linimasa`, `/galeri`, `/surat`, `/jejak`, `/impian` (plus `ScrollToTop` saat pindah halaman) serta `MainLayout` yang membungkus navigasi, `<Outlet />`, dan `Footer`.
2. Hook `useTheme` dengan persistensi localStorage dan komponen `ThemeToggle` untuk berpindah mulus antara tema "Kertas Hangat" (light) dan "Malam Berdua" (dark).
3. Komponen `PasscodeGate` bergaya editorial minimalis dengan keypad angka (nyaman di HP), dukungan keyboard, tombol petunjuk kode, animasi shake halus saat kode salah, dan transisi masuk halus saat benar. Status enabled & kode diambil dari `src/data/siteConfig.json`.
4. `Navbar` desktop dengan efek kaca lembut (backdrop blur) dan penanda link aktif (`NavLink`), serta `MobileBottomNav` khusus layar HP yang menyorot halaman aktif.
```

---

## Prompt 3 — Halaman Beranda (`HomePage`) & Live Relationship Counter
```text
Bangun halaman `HomePage` (`/`) berdasarkan @docs/01-PRD.md dan gaya visual @preview/wireframe-preview.html:
1. Tampilkan judul editorial "Fathur & Maya", tagline, dan subjudul dari `siteConfig.json`.
2. Buat hook `useRelationshipTimer` yang menghitung selisih kalender real-time yang akurat (Tahun, Bulan, Hari, Jam, Menit, Detik) dari `anniversaryDate` dengan angka `tabular-nums`.
3. Tampilkan kolase 2–3 kartu Polaroid unggulan dengan kemiringan natural halus dan animasi hover.
4. Sertakan tombol CTA "Jelajahi Linimasa" (mengarah ke `/linimasa`) dan "Buka Surat Kecil" (mengarah ke `/surat`), ditambah kartu shortcut "Jelajahi Ruang Kita" menuju halaman-halaman terpisah lainnya.
```

---

## Prompt 4 — Halaman Linimasa (`/linimasa`) & Halaman Galeri (`/galeri`) + Lightbox
```text
Bangun dua halaman terpisah berikut dengan data dari `src/data/timeline.json` dan `src/data/gallery.json`:

1. `TimelinePage` (`/linimasa`):
   - Filter kategori (Semua, Awal Cerita, Jalan-Jalan, Momen Kecil, Milestone).
   - Layout zig-zag di desktop dan garis kiri rapi di mobile.
   - Animasi scroll reveal halus dengan Framer Motion.

2. `GalleryPage` (`/galeri`):
   - Grid Polaroid responsif dengan caption font Caveat dan kemiringan tipis natural per kartu.
   - Filter kategori (Semua, Jalan-Jalan, Kuliner, Random, Spesial).
   - `LightboxModal` ketika foto diklik: tampilkan foto penuh, tanggal, lokasi, cerita di balik foto, serta tombol Next/Prev dan dukungan tombol panah/Escape di keyboard.
```

---

## Prompt 5 — Halaman Surat "Open When..." & Time Capsule (`/surat`)
```text
Bangun halaman `LettersPage` (`/surat`) dari `src/data/letters.json`:
1. Filter tipe surat (`Semua`, `Open When`, `Time Capsule`) dan kartu bergaya amplop kertas dengan segel lilin (wax seal) estetik.
2. Untuk tipe `open-when`: saat diklik, buka `LetterModal` dengan desain kertas surat hangat, tanggal penulisan, isi paragraf yang nyaman dibaca, dan tanda tangan bergaya tulisan tangan (Caveat).
3. Untuk tipe `time-capsule`: cek `unlockDate` terhadap tanggal hari ini. Jika belum waktunya, tampilkan status terkunci beserta hitung mundur berapa hari lagi bisa dibuka. Jika sudah melewati `unlockDate`, otomatis bisa dibuka seperti surat biasa.
```

---

## Prompt 6 — Halaman Impian (`/impian`), Halaman Peta Jejak (`/jejak`) & Mini Vinyl Player Persisten
```text
Tambahkan halaman dan elemen persisten berikut:
1. `WishlistPage` (`/impian` dari `src/data/wishlist.json`): progress bar pencapaian mimpi berdua, filter (Semua / Terwujud / Segera), dan tampilan estetik dengan aksen sage untuk item yang sudah tercapai.
2. `PlacesPage` (`/jejak` dari `src/data/places.json`): peta interaktif menggunakan `leaflet` dan `react-leaflet` dengan tile peta yang bersih/estetik, marker custom warna terracotta, dan popup berisi nama tempat, tanggal, foto, serta cerita singkat.
3. `MiniVinylPlayer` (`src/data/playlist.json`): dipasang di `MainLayout` agar tetap aktif dan tidak terputus saat berpindah antar halaman; bisa di-expand/collapse, menampilkan animasi piringan berputar saat aktif, catatan "Kenapa lagu ini?", dan tombol link ke Spotify jika file audio lokal belum diisi.
```

---

## Prompt 7 — Polish Final, Responsif & Siap Deploy ke Vercel
```text
Lakukan audit menyeluruh terhadap seluruh aplikasi:
1. Cek responsivitas pada lebar 375px (mobile), 768px (tablet), dan 1440px (desktop). Pastikan tidak ada horizontal overflow.
2. Pastikan semua animasi menghormati `prefers-reduced-motion`.
3. Periksa kontras teks pada mode Light ("Kertas Hangat") dan Dark ("Malam Berdua").
4. Jalankan `npx tsc --noEmit` dan `npm run build`, perbaiki seluruh error atau warning.
5. Buat panduan singkat di `DEPLOY.md` untuk upload ke GitHub Private Repo dan deploy ke Vercel.
```

---

## Prompt 8 (Opsional Fase 2) — Upgrade ke Supabase & Halaman Admin Upload HP
```text
Baca @docs/05-DATABASE-SCHEMA.md bagian Skema PostgreSQL/Supabase.
Tambahkan integrasi Supabase secara opsional (dengan fallback otomatis ke data JSON lokal jika env `VITE_SUPABASE_URL` belum diisi) serta buatkan halaman `/admin` yang diproteksi Supabase Auth agar Fathur & Maya bisa mengunggah foto Polaroid, menambah linimasa, menulis surat baru, dan mencentang bucket list langsung dari HP.
```
