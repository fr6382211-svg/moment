# 03 — Arsitektur & Rekomendasi Tech Stack

## 1. Pilihan Tech Stack

### Opsi A — MVP Cepat, Ringan & Gratis 100% (DIREKOMENDASIKAN UNTUK MULAI)
Cocok untuk membangun versi pertama yang sangat cepat, halus, dan mudah dideploy ke **Vercel / Netlify / Cloudflare Pages**.

| Layer | Teknologi | Alasan Pemilihan |
|---|---|---|
| Framework | **Vite + React 19 + TypeScript** | Build super cepat, zero boilerplate rumit, sangat cocok dikembangkan bertahap di Antigravity. |
| Routing | **React Router (`react-router-dom`)** | Navigasi multi-halaman (`/`, `/linimasa`, `/galeri`, `/surat`, `/jejak`, `/impian`) yang cepat tanpa reload browser, menjaga pemutar musik tetap aktif. |
| Styling | **Tailwind CSS v4** | Memudahkan implementasi design tokens, dark mode, dan layout responsif. |
| Animasi | **Framer Motion (`motion/react`)** | Transisi Polaroid, modal amplop, dan scroll reveal sangat mulus. |
| Ikon | **Lucide React** | Ikon tipis, konsisten, dan elegan. |
| Peta (P1) | **Leaflet + React-Leaflet** | Gratis tanpa kartu kredit, ringan, bisa pakai tile peta bergaya estetik (CartoDB Voyager/Positron). |
| Data & Media | **JSON terstruktur + folder `/public/images/`** | Sangat mudah diedit langsung atau diganti kapan saja. |
| Hosting | **Vercel** (Free Hobby Tier) | Deploy otomatis dari GitHub, HTTPS gratis, CDN cepat. |

### Opsi B — Versi Fullstack + Admin Upload dari HP (Fase 2)
Jika nanti Fathur & Maya ingin bisa langsung buka `/admin` dari HP, upload foto baru, dan menulis cerita tanpa menyentuh kode:
- **Framework**: Next.js (App Router) + TypeScript + Tailwind CSS (atau tetap Vite + React dengan Supabase client).
- **Database & Auth**: **Supabase** (PostgreSQL + Auth email/password khusus 2 akun: Fathur & Maya).
- **Storage Foto**: **Supabase Storage (Private Bucket)** atau **Cloudinary** untuk optimasi ukuran foto otomatis.

---

## 2. Struktur Folder Aplikasi yang Disarankan

```text
src/
├── main.tsx
├── App.tsx
├── index.css                      # Tailwind + CSS variables Light/Dark + Font imports
├── types/
│   └── memories.ts                # Semua TypeScript interfaces
├── data/                          # Disalin & diisi dari folder data-templates/
│   ├── siteConfig.json
│   ├── timeline.json
│   ├── gallery.json
│   ├── letters.json
│   ├── places.json
│   ├── playlist.json
│   └── wishlist.json
├── hooks/
│   ├── useTheme.ts                # Toggle Light ("Kertas Hangat") / Dark ("Malam Berdua")
│   ├── useRelationshipTimer.ts    # Kalkulasi live tahun/bulan/hari/jam/menit/detik
│   ├── usePasscode.ts             # Validasi passcode & session persistence
│   └── useAudioPlayer.ts          # Kontrol play/pause/next/progress untuk mini vinyl player
├── components/
│   ├── layout/
│   │   ├── MainLayout.tsx         # Wrapper bersama (Navbar, Outlet, Footer, MiniVinylPlayer persisten)
│   │   ├── Navbar.tsx             # Top nav desktop + active link indicator + blur backdrop
│   │   ├── MobileBottomNav.tsx    # Bottom navigation ergonomis untuk jempol di HP
│   │   └── Footer.tsx
│   ├── ui/
│   │   ├── SectionHeader.tsx
│   │   ├── PolaroidCard.tsx
│   │   ├── LightboxModal.tsx
│   │   ├── EnvelopeCard.tsx
│   │   ├── LetterModal.tsx
│   │   ├── ThemeToggle.tsx
│   │   └── SafeImage.tsx          # Menampilkan placeholder estetik jika file gambar belum ada
│   └── sections/
│       ├── PasscodeGate.tsx
│       ├── HeroCounter.tsx
│       ├── TimelineView.tsx
│       ├── GalleryGrid.tsx
│       ├── LettersGrid.tsx
│       ├── PlacesMap.tsx
│       ├── WishlistBoard.tsx
│       ├── QuizCard.tsx
│       └── MiniVinylPlayer.tsx
├── pages/
│   ├── HomePage.tsx               # Halaman Sampul (Hero, Live Counter, Kolase, Menu Ruang Kita)
│   ├── TimelinePage.tsx           # Halaman Linimasa Perjalanan
│   ├── GalleryPage.tsx            # Halaman Album Polaroid + Lightbox
│   ├── LettersPage.tsx            # Halaman Surat Open When & Time Capsule
│   ├── PlacesPage.tsx             # Halaman Peta Jejak Kenangan
│   ├── WishlistPage.tsx           # Halaman Bucket List & Impian
│   └── QuizPage.tsx               # Halaman Mini Quiz (Opsional P1)
└── utils/
    ├── dateUtils.ts               # Format tanggal Indonesia ("14 Februari 2025") & countdown
    └── cn.ts                      # Helper gabung class Tailwind
```

---

## 3. Strategi Optimasi Foto & Performa
Foto dari kamera HP biasanya berukuran 3–8 MB per file. Jika dimasukkan mentah, website akan lambat dibuka di jaringan seluler.
1. **Format WebP**: konversi foto ke `.webp` dengan lebar maksimum `1400px` (kualitas 80%) sehingga ukuran turun jadi ~100–250 KB tanpa terlihat pecah.
2. **Lazy Loading**: semua foto di luar Hero wajib memakai `loading="lazy"` dan `decoding="async"`.
3. **Aspect Ratio Tetap**: tentukan `aspect-[4/5]` atau `aspect-square` pada frame Polaroid agar layout tidak melompat (*Cumulative Layout Shift = 0*).

---

## 4. Privasi & Keamanan
1. **Anti-Indexing Mesin Pencari**:
   - Tambahkan `<meta name="robots" content="noindex, nofollow" />` di `index.html`.
   - Tambahkan file `public/robots.txt`:
     ```text
     User-agent: *
     Disallow: /
     ```
2. **Passcode Gate (Fase 1)**:
   - Bermanfaat sebagai pembuka romantis dan penghalang kasual bagi orang asing yang tidak sengaja membuka link.
   - *Catatan jujur*: pada web statis murni, data JSON tetap ada di bundle client. Jika ingin privasi ketat tingkat server (foto tidak bisa diakses sama sekali tanpa login), lanjutkan ke **Fase 2 (Supabase Auth + Signed URLs)**.
3. **Repository GitHub & SPA Rewrite**:
   - Atur repository GitHub menjadi **Private** agar foto-foto pribadi tidak dapat ditelusuri publik, lalu hubungkan repo private tersebut ke Vercel.
   - Tambahkan `vercel.json` dengan rewrite semua route ke `/index.html` agar akses langsung atau refresh pada URL halaman seperti `/galeri` atau `/surat` tidak menghasilkan error 404.
