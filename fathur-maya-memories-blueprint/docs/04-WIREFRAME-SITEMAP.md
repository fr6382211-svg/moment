# 04 — Sitemap & Wireframe Layout

## 1. Sitemap & Alur Navigasi (Multi-Page)

```text
[Passcode Gate (Opsional)]
        │ (Kode benar)
        ▼
[MainLayout — Navigasi Persisten + Mini Vinyl Player]
   ├── /            → Beranda (Hero Sampul + Live Counter 6 Satuan + Kolase + Kartu Menu)
   ├── /linimasa    → Halaman Linimasa Perjalanan (Filter Babak / Tahun)
   ├── /galeri      → Halaman Polaroid Wall (Filter Kategori + Lightbox Modal)
   ├── /surat       → Halaman Surat ("Open When..." & Time Capsule Terkunci)
   ├── /jejak       → Halaman Peta Interaktif Tempat Kenangan (P1)
   ├── /impian      → Halaman Bucket List & Progress Mimpi Berdua
   └── /kuis        → Halaman Mini Quiz "Seberapa Ingat Kita?" (Opsional P1)

[Elemen Global Persisten (Tetap Aktif Saat Berpindah Halaman)]
   ├── Desktop: Top Navbar transparan (blur) + Indikator Halaman Aktif + Toggle Tema
   ├── Mobile : Bottom Navigation Bar (Beranda, Linimasa, Galeri, Surat, Impian + akses Jejak)
   └── Global : Floating Mini Vinyl Music Player (pojok kanan bawah, lagu tidak putus saat pindah halaman)
```

---

## 2. Wireframe — Layar Kunci (*Passcode Gate*)

```text
+--------------------------------------------------+
|                                                  |
|                 [ Ikon Segel / Hati ]            |
|                                                  |
|                  Fathur & Maya                   |
|       "Ruang kecil untuk semua cerita kita"      |
|                                                  |
|              ( • )  ( • )  ( ○ )  ( ○ )          |
|                                                  |
|               [ 1 ]   [ 2 ]   [ 3 ]              |
|               [ 4 ]   [ 5 ]   [ 6 ]              |
|               [ 7 ]   [ 8 ]   [ 9 ]              |
|               [ ? ]   [ 0 ]   [ ⌫ ]              |
|                                                  |
|         Petunjuk: Tanggal spesial kita :)        |
+--------------------------------------------------+
```

---

## 3. Wireframe — Halaman Beranda (`/` — Desktop vs Mobile)

### Desktop (`>= 1024px`) — *Asymmetric Magazine Spread*
```text
+----------------------------------------------------------------------+
|  Fathur & Maya · 02·06·26  [Beranda] Linimasa Galeri Surat Jejak Impian [☾]|
+----------------------------------------------------------------------+
|                                                                      |
|   SEJAK 2 JUNI 2026                         +---------------+        |
|   Fathur & Maya                             |  [ Polaroid ] | (tilt) |
|   Dari pertemuan pertama di awal Juni,      |  "Awal Juni"  |        |
|   obrolan Telegram → WhatsApp, hingga       +---------------+        |
|   hari-hari kecil yang jadi rumah.                +---------------+  |
|                                                   |  [ Polaroid ] |  |
|   Waktu berjalan sejak pertama bertemu:    [Note] |  "Senja"      |  |
|   00 Thn | 06 Bln | 15 Hr | 19 Jam | ...   25 Jun +---------------+  |
|   [ Buka Linimasa → ]   [ Baca Surat ]                               |
|                                                                      |
|   +--------------------+   Daftar Isi Halaman Kita                   |
|   | Penanda Tanggal    |   01  Linimasa           →                  |
|   | 02 Jun  Bertemu    |   02  Galeri Polaroid    →                  |
|   | 25 Jun  TG → WA    |   03  Surat & Kapsul     →                  |
|   | 30 Jun  Ultah Maya |   04  Peta Jejak         →                  |
|   | 12 Apr  Ultah Fathur   05  Impian Berdua      →                  |
|   +--------------------+                                             |
+----------------------------------------------------------------------+
```

### Mobile (`~390px`) — *Left-Aligned Editorial Flow*
```text
+------------------------------+
| Fathur & Maya         [☾/☀]  |
+------------------------------+
| SEJAK 2 JUNI 2026            |
| Fathur & Maya                |
| "Dari pertemuan pertama..."  |
|                              |
|  00 Thn | 06 Bln | 15 Hr     |
|  19 Jam | 49 Mnt | 36 Dtk    |
|                              |
| [Buka Linimasa →] [Surat]    |
|                              |
|   [ Cluster Polaroid + Note ]|
|   [ Penanda Tanggal Penting ]|
|   [ Daftar Isi 01–05 ]       |
+------------------------------+
| ⌂  |  ⏳  |  📷  |  ✉  |  📍  |  ✓ | <- Sticky Bottom Nav + Vinyl Disc
+------------------------------+
```

---

## 4. Wireframe — Halaman Linimasa (`/linimasa`) — *3 Babak Evolusi Obrolan + Milestone*

```text
+----------------------------------------------------------------------+
|  Linimasa Kisah Kita             [Semua] [Awal Cerita] [Milestone]   |
|----------------------------------------------------------------------|
|  [01 · 18:55] Anon @chatbot ("co" / "cewe" / "18" / "20")            |
|        ↓ 1 jam 57 menit kemudian                                     |
|  [02 · 20:52] Telegram Pribadi ("za" & "fathurr" · princesss zhra)   |
|        ↓ 23 hari kemudian                                            |
|  [03 · 18:00] WhatsApp ("tintakuuuu" · "bubie" · "haiii sayanggg")   |
|        ↓ 5 hari kemudian                                             |
|  [04 · 00:00] Chapter 21 Maya ("Happy 21st birthday, bubbeiiii!")    |
|        ↓ 6 bulan kemudian                                            |
|  [05 · 02 Des] Enam Bulan Sejak "co" dan "cewe"                      |
+----------------------------------------------------------------------+
```
*(Tiap babak disertai cuplikan transkrip chat bergaya editorial + thumbnail tangkapan layar asli yang bisa diklik untuk dilihat penuh).*

---

## 5. Wireframe — Halaman Galeri Polaroid & Lightbox (`/galeri`) — *Staggered Scrapbook Wall*

```text
+----------------------------------------------------------------------+
|  Dinding Kenangan                  [Semua] [Spesial] [Jalan] [Random]|
|----------------------------------------------------------------------|
|  +-----------------+                                                 |
|  | [   Foto 1   ]  |   +--------------+                              |
|  |  (tilt -1.8°)   |   | [  Foto 2  ] |    +-------------+           |
|  +-----------------+   | (offset +42) |    | [  Foto 3 ] |           |
|                        +--------------+    +-------------+           |
|       +--------------+                                               |
|       | [  Foto 4  ] |     +-----------------------------------+     |
|       +--------------+     | Catatan Album (handwritten note)  |     |
|                            +-----------------------------------+     |
+----------------------------------------------------------------------+
```
*(Mobile: 2 kolom zig-zag dengan offset vertikal antar kolom agar tetap terasa seperti papan tempel foto).*

---

## 6. Wireframe — Halaman Surat (`/surat`) — *Split Desk & Time Capsule Vault*

```text
+----------------------------------------------------------------------+
|  Surat Kecil Untukmu              Amplop Open When + Time Capsule    |
|----------------------------------------------------------------------|
|  AMPLOP TERBUKA (Open When)       |  ARSIP TERKUNCI (Time Capsule)   |
|  +---------------------------+    |  +----------------------------+  |
|  | \   [Segel F]   / [OPEN]  |    |  | 🔒 Kapsul 12 April 2027    |  |
|  |  "Buka saat harimu..."    |    |  |    Terkunci · xxx hari lagi|  |
|  +---------------------------+    |  +----------------------------+  |
|     +---------------------------+ |  +----------------------------+  |
|     | \   [Segel F]   / [25 JUN]| |  | 🔒 Kapsul 02 Juni 2027     |  |
|     |  "Buka saat ingat awal.." | |  |    Terkunci · xxx hari lagi|  |
|     +---------------------------+ |  +----------------------------+  |
+----------------------------------------------------------------------+
```
