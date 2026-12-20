# 05 — Model Data & Skema Database

Dokumen ini menyediakan **dua lapis skema**:
1. **Fase 1 (Local JSON / TypeScript)** — langsung dipakai untuk MVP di Vite/React.
2. **Fase 2 (PostgreSQL / Supabase)** — siap pakai saat nanti upgrade ke fitur upload langsung dari HP.

---

## 1. TypeScript Interfaces (`src/types/memories.ts`)

```ts
export interface SiteConfig {
  coupleNames: {
    partnerOne: string; // "Fathur"
    partnerTwo: string; // "Maya"
    displayTitle: string; // "Fathur & Maya"
  };
  anniversaryDate: string; // ISO string: "2026-06-02T00:00:00+07:00"
  birthdays?: {
    partnerOne: string; // "04-12" (12 April)
    partnerTwo: string; // "06-30" (30 Juni)
  };
  specialDates?: Array<{
    date: string; // "MM-DD" atau "YYYY-MM-DD"
    label: string;
  }>;
  heroTagline: string;
  heroSubtitle: string;
  footerNote: string;
  passcode: {
    enabled: boolean;
    code: string; // Contoh: "0206" atau "020626"
    hint: string;
    title: string;
  };
  defaultTheme: "light" | "dark";
}

export type TimelineCategory =
  | "awal-cerita"
  | "jalan-jalan"
  | "momen-kecil"
  | "milestone";

export interface TimelineItem {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  category: TimelineCategory;
  location: string;
  story: string;
  quote?: string;
  image: string; // Path ke /images/timeline/...
  imageAlt: string;
  featured?: boolean;
}

export type GalleryCategory =
  | "jalan-jalan"
  | "kuliner"
  | "random"
  | "spesial";

export interface GalleryPhoto {
  id: string;
  src: string;
  caption: string; // Ditampilkan dengan font Caveat
  date: string;
  location: string;
  category: GalleryCategory;
  story: string;
  takenBy?: "Fathur" | "Maya" | "Berdua";
  rotation?: number; // -2.5 s.d. 2.5 derajat
}

export interface LetterItem {
  id: string;
  type: "open-when" | "time-capsule";
  title: string;
  subtitle: string;
  from: string;
  to: string;
  writtenDate: string;
  unlockDate?: string; // Wajib jika type === "time-capsule" (YYYY-MM-DD)
  content: string[]; // Array paragraf agar rapi
  closingNote: string;
  accentColor?: "terracotta" | "sage" | "gold";
}

export interface MemoryPlace {
  id: string;
  name: string;
  city: string;
  coordinates: [number, number]; // [lat, lng]
  visitedDate: string;
  shortMemory: string;
  image?: string;
  tag: string;
}

export interface PlaylistTrack {
  id: string;
  title: string;
  artist: string;
  note: string;
  audioUrl?: string; // Lokal /audio/song.mp3
  spotifyUrl?: string; // Alternatif link Spotify
  coverImage?: string;
}

export interface WishlistItem {
  id: string;
  title: string;
  category: "travel" | "kuliner" | "aktivitas" | "masa-depan";
  completed: boolean;
  completedDate?: string;
  note?: string;
  proofImage?: string;
}
```

---

## 2. Skema PostgreSQL / Supabase (Siap Pakai untuk Fase 2)

```sql
-- Aktifkan ekstensi UUID
create extension if not exists "pgcrypto";

-- 1. Tabel Linimasa Momen
create table public.timeline_moments (
  id uuid primary key default gen_random_uuid(),
  moment_date date not null,
  title text not null,
  category text not null check (category in ('awal-cerita', 'jalan-jalan', 'momen-kecil', 'milestone')),
  location text,
  story text not null,
  quote text,
  image_path text,
  is_featured boolean default false,
  created_by uuid references auth.users(id),
  created_at timestamptz default now()
);

-- 2. Tabel Galeri Foto Polaroid
create table public.gallery_photos (
  id uuid primary key default gen_random_uuid(),
  image_path text not null,
  caption text not null,
  taken_date date,
  location text,
  category text not null check (category in ('jalan-jalan', 'kuliner', 'random', 'spesial')),
  story text,
  taken_by text default 'Berdua',
  created_by uuid references auth.users(id),
  created_at timestamptz default now()
);

-- 3. Tabel Surat & Time Capsule
create table public.letters (
  id uuid primary key default gen_random_uuid(),
  letter_type text not null check (letter_type in ('open-when', 'time-capsule')),
  title text not null,
  subtitle text,
  sender_name text not null,
  recipient_name text not null,
  written_date date not null default current_date,
  unlock_date date,
  content text not null,
  closing_note text,
  created_by uuid references auth.users(id),
  created_at timestamptz default now()
);

-- 4. Tabel Tempat Kenangan
create table public.memory_places (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  city text,
  latitude double precision not null,
  longitude double precision not null,
  visited_date date,
  short_memory text,
  image_path text,
  tag text,
  created_at timestamptz default now()
);

-- 5. Tabel Bucket List / Wishlist
create table public.wishlist_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null check (category in ('travel', 'kuliner', 'aktivitas', 'masa-depan')),
  completed boolean default false,
  completed_date date,
  note text,
  proof_image_path text,
  created_at timestamptz default now()
);

-- Aktifkan Row Level Security (RLS)
alter table public.timeline_moments enable row level security;
alter table public.gallery_photos enable row level security;
alter table public.letters enable row level security;
alter table public.memory_places enable row level security;
alter table public.wishlist_items enable row level security;

-- Contoh Policy: Hanya user terautentikasi (Fathur & Maya) yang boleh baca & tulis
create policy "Couple only access - timeline"
  on public.timeline_moments for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');
```
