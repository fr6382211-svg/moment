# 01 — Product Requirements Document (PRD)
## Website Momen Kita: Fathur & Maya

---

## 1. Ringkasan Produk
Website **Momen Kita (Fathur & Maya)** adalah ruang arsip digital pribadi yang dirancang layaknya buku harian dan album Polaroid modern. Tujuannya bukan sekadar menyimpan foto, melainkan merangkai cerita, perasaan, tempat yang pernah disinggahi, lagu pengiring, surat rahasia, hingga daftar impian masa depan berdua dalam satu pengalaman web yang hangat dan personal.

## 2. Tujuan Utama
1. **Mengabadikan perjalanan**: menyusun momen penting maupun momen sederhana secara kronologis agar mudah dikenang kembali.
2. **Menghadirkan kejutan personal**: fitur surat *Open When* dan *Time Capsule* yang bisa dibuka saat momen tertentu atau di tanggal masa depan.
3. **Mudah dikelola & dikembangkan**: fase awal cukup edit JSON & masukkan foto, fase lanjut bisa ditambah panel admin untuk unggah langsung dari HP.
4. **Aman & privat**: tidak muncul di pencarian Google dan memiliki layar kunci kode rahasia berdua.

## 3. Persona & Skenario Penggunaan
- **Fathur (Pembuat & Kurator Utama)**: memperbarui cerita, menambahkan foto perjalanan baru, menulis surat kejutan, dan mengembangkan fitur tambahan lewat Antigravity.
- **Maya (Pasangan & Pembaca Utama)**: membuka website lewat HP saat anniversary, ulang tahun, atau saat sedang rindu; membaca surat, memutar lagu kenangan, dan mencentang bucket list bersama.

---

## 4. Prioritas Fitur (Scope & Phases)

### Fase 1 — MVP Inti (Prioritas P0: Wajib Ada di Rilis Pertama)

#### 4.1 Layar Kunci Kode Rahasia (*Passcode Gate*) — Opsional via Config
- **Deskripsi**: Halaman pembuka minimalis sebelum masuk ke isi website. Meminta 4–6 digit kode rahasia (misalnya tanggal jadian `DDMMYY`).
- **Fitur detail**:
  - Input PIN bergaya estetik dengan tombol angka (nyaman di HP) dan dukungan keyboard.
  - Tombol bantuan halus ("Lupa kodenya? Klik untuk petunjuk").
  - Menyimpan status buka kunci di `sessionStorage` atau `localStorage` (opsional) agar tidak perlu input ulang saat refresh.
  - Dapat dimatikan/dinyalakan melalui `site-config.json` (`passcode.enabled: true/false`).

#### 4.2 Hero & Live Relationship Counter ("Sampul Kisah Kita")
- **Deskripsi**: Bagian pembuka yang langsung membangun suasana emosional.
- **Elemen**:
  - Judul editorial: *Fathur & Maya*.
  - Subjudul / dedikasi singkat yang bisa dikustomisasi.
  - **Live Counter Real-Time**: menghitung lama kebersamaan dalam format `Tahun • Bulan • Hari • Jam • Menit • Detik` secara live berdasarkan `anniversaryDate` di config.
  - Kolase 2–3 foto Polaroid unggulan dengan animasi melayang sangat halus.
  - Tombol CTA: *"Mulai Menjelajah"* dan toggle tema *Kertas Hangat / Malam Berdua*.

#### 4.3 Linimasa Perjalanan (*Timeline Cerita*)
- **Deskripsi**: Garis waktu vertikal (desktop: zig-zag kiri-kanan, mobile: garis kiri rapi) yang menceritakan babak demi babak hubungan.
- **Fitur detail**:
  - Filter berdasarkan **Babak/Kategori** (*Semua*, *Awal Cerita*, *Jalan-Jalan*, *Momen Kecil*, *Milestone*) atau **Tahun**.
  - Setiap item memuat: tanggal, judul momen, tag lokasi, foto (bisa 1 atau lebih), cerita singkat, dan quote/highlight opsional.
  - Animasi muncul bertahap (*scroll reveal*).

#### 4.4 Galeri Kenangan Polaroid (*Album Foto*)
- **Deskripsi**: Koleksi foto bergaya cetakan Polaroid dengan bingkai putih hangat, caption tulisan tangan (`Caveat`), dan kemiringan natural tipis (`-2deg` s.d. `+2deg`) yang otomatis lurus saat di-hover.
- **Fitur detail**:
  - Layout Masonry / Responsive Grid (1–2 kolom di HP, 3–4 kolom di desktop).
  - Filter kategori (*Semua*, *Jalan-Jalan*, *Kuliner*, *Random & Lucu*, *Spesial*).
  - **Lightbox Modal**: klik foto untuk memperbesar, melihat tanggal, lokasi, cerita di balik foto, serta navigasi geser kiri/kanan (dan tombol panah keyboard).

#### 4.5 Surat Kecil & Kapsul Waktu (*Open When & Time Capsule*)
- **Deskripsi**: Kumpulan kartu berbentuk amplop kertas yang bisa diklik untuk dibuka.
- **Dua jenis surat**:
  1. **Open When Letters**: surat tematik (*"Buka saat kamu lagi capek"*, *"Buka saat kita lagi kangen"*, *"Buka saat kamu butuh alasan buat tersenyum"*).
  2. **Time Capsule**: surat terkunci hingga tanggal tertentu (`unlockDate`). Sebelum tanggal tiba, kartu menampilkan status terkunci + hitung mundur hari menuju tanggal buka.
- **Interaksi**: animasi amplop terbuka lalu menampilkan kertas surat bertekstur dengan tanggal dan tanda tangan pengirim.

#### 4.6 Bucket List & Mimpi Berdua (*Wishlist Kita*)
- **Deskripsi**: Daftar rencana dan impian bersama — mulai dari hal sederhana (makan bakso hujan-hujan) sampai target besar (liburan bareng, wisuda, dll).
- **Fitur detail**:
  - Progress bar visual: misal *"4 dari 12 mimpi sudah terwujud"*.
  - Filter status: *Semua*, *Sudah Terwujud*, *Segera Kita Wujudkan*.
  - Item yang sudah terwujud menampilkan tanda centang, tanggal tercapai, dan tombol lihat foto kenangannya (opsional).

---

### Fase 1.5 — Pengaya Pengalaman (Prioritas P1)

#### 4.7 Soundtrack Kita (*Floating Mini Vinyl Player*)
- Pemutar musik mini melayang di pojok bawah dengan animasi piringan hitam/kaset berputar saat diputar.
- Daftar lagu kenangan lengkap dengan catatan *"Kenapa lagu ini spesial buat kita"*.
- Mendukung file audio lokal (`/audio/*.mp3`) atau embed Spotify/YouTube Music.
- **Aturan UX**: tidak pernah autoplay paksa dengan suara keras; selalu dimulai atas klik pengguna.

#### 4.8 Peta Jejak Kita (*Memory Map*)
- Peta interaktif menggunakan **Leaflet** (gratis, tanpa API key kartu kredit) dengan style peta hangat/minimalis.
- Pin lokasi tempat-tempat berkesan (misalnya tempat pertama ketemu, spot kuliner favorit, lokasi jalan-jalan).
- Klik pin memunculkan kartu popup berisi foto kecil, tanggal kunjungan, dan cerita singkat.

#### 4.9 Sudut Seru: Mini Quiz *"Seberapa Ingat Kita?"*
- 5–8 pertanyaan santai dan lucu seputar momen Fathur & Maya.
- Di akhir kuis muncul skor beserta pesan manis yang berbeda sesuai rentang skor.

---

### Fase 2 — Upgrade Dinamis & Upload dari HP (Prioritas P2 / Masa Depan)
- Integrasi **Supabase** (Auth + Postgres Database + Private Storage Bucket).
- Halaman rahasia `/admin` yang hanya bisa diakses oleh akun Fathur & Maya.
- Form tambah momen, upload foto langsung dari galeri HP (dengan auto-compress di sisi client), tambah surat baru, dan centang bucket list secara real-time tanpa perlu edit file JSON dan re-deploy.

---

## 5. Kriteria Keberhasilan (Definition of Done MVP)
1. Website dapat dibuka dengan cepat di HP (skor performa Lighthouse > 85).
2. Semua data berasal dari file terstruktur sehingga mudah diubah dalam < 5 menit.
3. Tidak ada gambar rusak meskipun pengguna belum memasukkan foto asli (placeholder estetik aktif).
4. Navigasi antar halaman mulus baik lewat navbar desktop maupun bottom bar mobile tanpa menghentikan audio player yang sedang diputar.
5. Privasi terjaga (`noindex`, passcode gate berfungsi).
