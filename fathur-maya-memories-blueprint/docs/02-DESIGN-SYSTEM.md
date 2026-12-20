# 02 — Design System & Panduan Visual

## 1. Filosofi Visual: *Timeless Heirloom Monograph (Edisi Buku Kenangan)*
Bayangkan sebuah buku kenangan bersampul linen gading yang dicetak terbatas—elegan, tenang, dewasa, dan romantis. Tidak ada stiker mencolok, tidak ada sudut bulat berlebihan seperti dashboard aplikasi, tidak ada efek dekoratif norak. Keindahan lahir dari **ruang kosong yang lega**, **tipografi serif klasik**, **garis tipis `1px` (*hairline rules*)**, dan **foto yang dibingkai bersih seperti cetakan pameran**.

### Prinsip Utama (Elegan, Romantis & Anti-AI-Slop)
1. **Tanpa Kotak Berlebihan**: Biarkan teks duduk langsung di atas kanvas kertas gading (`#F9F5EE`) menggunakan pemisah garis tipis `1px`, bukan kartu putih bertumpuk dengan bayangan tebal.
2. **Sudut Tajam & Halus (`2px–4px`)**: Hindari kartu serba bulat (`border-radius: 16px+`) dan pill warna-warni yang menumpuk di atas foto.
3. **Bingkai Pameran Bersih (*Museum Plates*)**: Setiap tangkapan layar asli ditampilkan tanpa badge/stiker di atas gambarnya—cukup bingkai matte tipis dan keterangan angka Romawi (`Plate I`, `Plate II`, …) di bawahnya.
4. **Dialog Seperti Surat di Buku (*Correspondence Typography*)**: Cuplikan chat disusun rapi seperti kutipan surat atau naskah novel dengan garis vertikal tipis, bukan gelembung chat bulat generik.
5. **Satu Aksen Tertahan**: Gunakan rosewood/terracotta redup (`#9C5246` di mode terang, `#C9A46E` kuningan redup di mode gelap) secara hemat untuk huruf miring, penanda aktif, dan segel monogram.

---

## 2. Palet Warna

### Light Mode — *Kertas Hangat*
| Peran | Nama Token | Hex | Penggunaan |
|---|---|---|---|
| Background Utama | `bg-primary` | `#FAF7F2` | Latar kanvas utama (krem kertas hangat) |
| Background Sekunder | `bg-secondary` | `#F3ECE2` | Section pemisah, kartu halus, badge |
| Surface / Kartu | `surface` | `#FFFFFF` | Bingkai Polaroid, kartu cerita, modal surat |
| Teks Utama | `text-primary` | `#2B2420` | Judul, paragraf utama (espresso gelap) |
| Teks Sekunder | `text-secondary` | `#6E6259` | Tanggal, lokasi, deskripsi pendukung |
| Aksen Utama | `accent-primary` | `#C87D6B` | Tombol utama, highlight romantis (terracotta rose) |
| Aksen Hover | `accent-hover` | `#B26856` | State hover tombol utama |
| Aksen Lembut | `accent-soft` | `#F4E3DC` | Tag aktif, latar ikon, highlight kutipan |
| Aksen Pendukung | `accent-sage` | `#7D8E7A` | Status "Terwujud" di bucket list, tag alam |
| Garis Batas | `border` | `#E6DDD2` | Divider halus, outline kartu |

### Dark Mode — *Malam Berdua*
| Peran | Nama Token | Hex | Penggunaan |
|---|---|---|---|
| Background Utama | `bg-primary` | `#161210` | Latar utama cokelat arang hangat |
| Background Sekunder | `bg-secondary` | `#1E1916` | Section pemisah |
| Surface / Kartu | `surface` | `#26201C` | Kartu cerita, modal, bingkai Polaroid gelap |
| Teks Utama | `text-primary` | `#F4ECE4` | Judul & teks isi (putih gading hangat) |
| Teks Sekunder | `text-secondary` | `#A99B8E` | Metadata & subjudul |
| Aksen Utama | `accent-primary` | `#D8B384` | Warm champagne gold |
| Aksen Hover | `accent-hover` | `#E4C59D` | State hover |
| Aksen Lembut | `accent-soft` | `#332922` | Tag aktif & latar ikon |
| Aksen Pendukung | `accent-sage` | `#8FA68B` | Status "Terwujud" |
| Garis Batas | `border` | `#382F29` | Divider & outline |

---

## 3. Tipografi

Gunakan Google Fonts berikut:
- **Display / Judul Besar**: `Cormorant Garamond` (Weight: 500, 600, 700 + Italic)
  - Kesan puitis, editorial, elegan. Ideal untuk *"Fathur & Maya"*, judul bab, dan kutipan.
- **UI & Teks Isi**: `Plus Jakarta Sans` (Weight: 400, 500, 600)
  - Sangat bersih, modern, dan enak dibaca panjang di layar HP.
- **Catatan Tangan / Polaroid Caption**: `Caveat` (Weight: 500, 600)
  - Dipakai khusus untuk caption di bawah foto Polaroid dan tanda tangan surat.
- **Tanggal & Angka Counter**: `JetBrains Mono` (Weight: 400, 500)
  - Menggunakan `tabular-nums` agar angka detik pada counter tidak bergoyang saat berubah.

### Skala Ukuran Teks
- `Hero Title`: `clamp(2.75rem, 6vw, 4.75rem)` — line-height `1.05`
- `Section Title (H2)`: `clamp(2rem, 4vw, 3rem)` — line-height `1.15`
- `Card Title (H3)`: `1.35rem` — line-height `1.3`
- `Body`: `1rem` (`16px`) — line-height `1.7`
- `Polaroid Caption`: `1.25rem` (`Caveat`)
- `Meta / Badge`: `0.75rem`–`0.8125rem` uppercase tracking `0.08em`

---

## 4. Komponen Khas & Gaya Micro-Interaction

### A. Kartu Polaroid
- Padding: `12px 12px 36px 12px` (margin bawah lebih lebar untuk caption tulisan tangan).
- Background: `#FFFFFF` (di dark mode bisa tetap kertas gading `#F6F1EA` dengan teks gelap agar terasa seperti foto fisik di atas meja gelap!).
- Rotasi idle: selang-seling `-1.5deg`, `1deg`, `-0.8deg`, `1.8deg`.
- Hover: `rotate(0deg) translateY(-6px) scale(1.02)` dengan durasi `300ms ease-out`.

### B. Kartu Amplop Surat (*Open When*)
- Tampilan tertutup: bentuk amplop dengan segel lilin (*wax seal*) kecil berwarna terracotta/gold dan label judul surat.
- Saat diklik: modal terbuka dengan transisi halus (scale + fade), menampilkan kertas surat bergaris tipis atau polos hangat, tanggal, isi pesan, dan tanda tangan `Caveat`.
- Jika `Time Capsule` belum waktunya dibuka: tampilkan ikon gembok halus + badge hitung mundur (contoh: *"Terbuka dalam 42 hari lagi"*).

### C. Animasi (Framer Motion Guidelines)
- **Scroll Reveal**: `initial={{ opacity: 0, y: 20 }}`, `whileInView={{ opacity: 1, y: 0 }}`, `viewport={{ once: true, amount: 0.2 }}`, `transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}`.
- **Hormati Aksesibilitas**: selalu bungkus root dengan `<MotionConfig reducedMotion="user">`.

---

## 5. Gaya Bahasa (*Tone of Voice*)
- Gunakan Bahasa Indonesia sehari-hari yang hangat dan tulus (pakai kata *"kita"*, *"kamu"*, *"aku"*).
- Hindari bahasa kaku seperti *"Sistem Arsip Relasi"* atau *"Data Memori Terdaftar"*.
- Contoh microcopy yang disarankan:
  - Passcode screen: *"Ruang Kecil Kita — Masukkan tanggal spesial kita untuk masuk."*
  - Empty filter: *"Belum ada momen di kategori ini, yuk segera bikin kenangan baru."*
  - Footer: *"Dibuat dengan sepenuh hati oleh Fathur untuk Maya."*
