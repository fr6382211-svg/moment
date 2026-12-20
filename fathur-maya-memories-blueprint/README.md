# Fathur & Maya — Blueprint Website "Momen Kita"

Paket ini adalah **rancangan lengkap (blueprint kit)** siap kembang untuk membangun website kenangan dan perjalanan hubungan **Fathur & Maya** menggunakan **Google Antigravity**.

Konsep utama website ini adalah **Warm Editorial Scrapbook / Jurnal Digital Polaroid**: terasa hangat, intim, estetik, rapi di HP maupun laptop, dan mudah diisi ulang dengan foto, cerita, surat, hingga rencana masa depan berdua.

---

## Isi Paket Rancangan

```text
fathur-maya-memories-blueprint/
├── README.md                          # Panduan utama ini
├── GEMINI.md                          # Context & aturan otomatis untuk Google Antigravity
├── AGENTS.md                          # Panduan arsitektur & konvensi agent
├── docs/
│   ├── 01-PRD.md                      # Spesifikasi fitur lengkap (MVP, P1, Phase 2)
│   ├── 02-DESIGN-SYSTEM.md            # Palet warna, tipografi, gaya visual & animasi
│   ├── 03-ARCHITECTURE-TECHSTACK.md   # Rekomendasi tech stack, struktur folder & privasi
│   ├── 04-WIREFRAME-SITEMAP.md        # Peta halaman & wireframe Desktop + Mobile
│   ├── 05-DATABASE-SCHEMA.md          # Interface TypeScript, skema JSON & SQL Supabase
│   └── 06-ANTIGRAVITY-PROMPTS.md      # Prompt bertahap siap copy-paste ke Antigravity
├── data-templates/
│   ├── site-config.example.json       # Nama, tanggal jadian, passcode, quote utama
│   ├── timeline.example.json          # Data linimasa perjalanan
│   ├── gallery.example.json           # Data galeri Polaroid
│   ├── letters.example.json           # Data surat "Open When..." & Time Capsule
│   ├── places.example.json            # Data peta lokasi kenangan
│   ├── playlist.example.json          # Data soundtrack berdua
│   └── wishlist.example.json          # Data bucket list & impian
├── design/
│   └── design-tokens.json             # Token desain terstruktur (warna, font, shadow)
└── preview/
    └── wireframe-preview.html         # Pratinjau visual interaktif (buka langsung di browser)
```

---

## Cara Mulai Mengembangkan dengan Google Antigravity

1. **Ekstrak file ZIP** ini ke folder proyek lokalmu (misalnya `Documents/fathur-maya-web`).
2. **Lihat dulu konsep visualnya**: buka file `preview/wireframe-preview.html` di browser (klik dua kali) untuk merasakan vibe warna, tipografi, animasi Polaroid, penghitung hari, dan kartu suratnya.
3. **Buka folder di Google Antigravity**:
   - Buat Project baru di Antigravity dan arahkan ke folder hasil ekstrak ini.
   - Antigravity akan otomatis membaca `GEMINI.md` dan `AGENTS.md` sebagai aturan serta konteks proyek.
4. **Eksekusi bertahap lewat prompt**:
   - Buka `docs/06-ANTIGRAVITY-PROMPTS.md`.
   - Jalankan Prompt 1 sampai Prompt 7 secara berurutan agar hasil kode rapi, modular, dan minim bug.
5. **Isi data asli Fathur & Maya**:
   - Sesuaikan file di `data-templates/` (tanggal jadian, kode rahasia, foto, cerita, surat, lagu, dan bucket list), lalu salin ke folder data aplikasi yang sudah dibangun.

---

## Catatan Privasi

Website kenangan bersifat personal. Di dalam rancangan ini sudah disertakan:
- **Passcode Gate opsional** di halaman depan (misalnya kombinasi tanggal jadian).
- **Meta tag `noindex, nofollow`** agar foto dan cerita pribadi tidak terindeks oleh mesin pencari seperti Google.
- Jalur upgrade ke **Supabase Auth + Private Storage** jika nanti ingin mengunggah foto langsung dari HP secara aman.
