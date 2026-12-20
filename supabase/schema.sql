-- =====================================================================
-- FATHUR & MAYA — SUPABASE DATABASE SCHEMA (EDISI 02 JUNI 2026)
-- Menyimpan seluruh arsip: konfigurasi, linimasa, tangkapan layar chat,
-- 109 foto koleksi, statistik pesan, surat, kapsul waktu, peta jarak,
-- ucapan-ucapan, serta ruang Deep Talk & jawaban Maya/Fathur.
-- =====================================================================

create extension if not exists "pgcrypto";

-- Helper trigger updated_at
create or replace function public.handle_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 1. Site Config (Identitas & Teks Sampul / Puisi)
create table if not exists public.site_config (
  id text primary key default 'main',
  couple_title text not null,
  partner_one_name text not null,
  partner_two_name text not null,
  partner_one_birthday text not null,
  partner_two_birthday text not null,
  origin_timestamp timestamptz not null,
  hero_eyebrow text not null,
  hero_epigraph text not null,
  counter_caption text not null,
  poem_title text not null,
  poem_subtitle text not null,
  poem_stanzas jsonb not null default '[]'::jsonb,
  poem_signature text not null,
  footer_dedication text not null,
  footer_colophon text not null,
  updated_at timestamptz default now()
);

-- 2. Chat Plates (8 Tangkapan Layar Obrolan Asli)
create table if not exists public.chat_plates (
  id integer primary key,
  roman text not null,
  category text not null check (category in ('awal-cerita', 'ngambek-lucu', 'hangat', 'pelajaran')),
  image_url text not null,
  crop_class text not null default '',
  display_date text not null,
  place_label text not null,
  title text not null,
  story text not null,
  correspondence_lines jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0,
  created_at timestamptz default now()
);

-- 3. Timeline Chapters (8 Babak Kronik)
create table if not exists public.timeline_chapters (
  id serial primary key,
  roman text not null unique,
  display_date text not null,
  display_time text not null,
  tag_label text not null,
  tone text not null default '' check (tone in ('', 'sage', 'rain')),
  category text not null check (category in ('awal-cerita', 'ngambek-lucu', 'hangat', 'pelajaran')),
  title text not null,
  body text not null,
  plate_ids integer[] not null default '{}',
  correspondence_lines jsonb,
  quote_text text,
  sort_order integer not null default 0,
  created_at timestamptz default now()
);

-- 4. Photos (109 Foto Unik Koleksi — tanpa nama bawaan WhatsApp)
create table if not exists public.photos (
  id serial primary key,
  code text not null unique,
  category text not null check (category in ('agustus', 'september', 'pilihan', 'desember')),
  image_url text not null,
  display_date text not null,
  place_label text not null,
  title text not null,
  story text not null,
  archive_note text not null,
  sort_order integer not null default 0,
  created_at timestamptz default now()
);

-- 5. Chat Statistics (WhatsApp, Telegram, Instagram DM, Total)
create table if not exists public.chat_stats (
  platform text primary key check (platform in ('whatsapp', 'telegram', 'instagram', 'total')),
  display_label text not null,
  total_messages integer not null,
  summary_note text not null,
  detail_rows jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0,
  updated_at timestamptz default now()
);

-- 6. Letters (Surat Terbuka — bisa ditambah kapan saja)
create table if not exists public.letters (
  id serial primary key,
  mark text not null,
  tone text not null default '' check (tone in ('', 'sage', 'rain')),
  display_date text not null,
  subtitle text not null,
  title text not null,
  excerpt text not null,
  body_paragraphs jsonb not null default '[]'::jsonb,
  signature text not null,
  sender text not null default 'Fathur',
  sort_order integer not null default 0,
  created_at timestamptz default now()
);

-- 7. Time Capsules (Arsip Tersegel)
create table if not exists public.time_capsules (
  id serial primary key,
  unlock_date date not null,
  display_date text not null,
  title text not null,
  description text not null,
  sealed_message text,
  sort_order integer not null default 0,
  created_at timestamptz default now()
);

-- 8. Places (Tasikmalaya, Kawali/Ciamis, Tuban)
create table if not exists public.places (
  id serial primary key,
  name text not null unique,
  region text not null,
  latitude double precision not null,
  longitude double precision not null,
  coord_label text not null,
  image_url text not null,
  crop_class text not null default '',
  description text not null,
  sort_order integer not null default 0
);

-- 9. Wishes (Ucapan-Ucapan di Beranda — bisa ditambah oleh Fathur / Maya)
create table if not exists public.wishes (
  id serial primary key,
  label text not null,
  message text not null check (char_length(message) between 3 and 1000),
  author text not null check (char_length(author) between 1 and 120),
  linked_letter_id integer references public.letters(id) on delete set null,
  linked_plate_id integer references public.chat_plates(id) on delete set null,
  sort_order integer not null default 100,
  created_at timestamptz default now()
);

-- 10. Deep Talk Questions (Pertanyaan Hangat & Manja untuk Maya)
create table if not exists public.deep_talk_questions (
  id serial primary key,
  category text not null check (category in ('hangat-manja', 'tentang-kita', 'kejujuran-peluk', 'mimpi-nanti')),
  question text not null check (char_length(question) between 5 and 600),
  subtitle_prompt text,
  asked_by text not null default 'Fathur',
  is_featured boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz default now()
);

-- 11. Deep Talk Answers (Jawaban Maya / Fathur yang tersimpan di Database)
create table if not exists public.deep_talk_answers (
  id serial primary key,
  question_id integer not null references public.deep_talk_questions(id) on delete cascade,
  author text not null default 'Maya' check (author in ('Maya', 'Fathur')),
  answer text not null check (char_length(answer) between 1 and 4000),
  mood text default 'Hangat',
  is_favorite boolean not null default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

drop trigger if exists set_deep_talk_answers_updated_at on public.deep_talk_answers;
create trigger set_deep_talk_answers_updated_at
  before update on public.deep_talk_answers
  for each row execute function public.handle_updated_at();

-- Indexes
create index if not exists idx_photos_category on public.photos(category, sort_order);
create index if not exists idx_timeline_sort on public.timeline_chapters(sort_order);
create index if not exists idx_deep_talk_answers_qid on public.deep_talk_answers(question_id, created_at desc);

-- =====================================================================
-- ROW LEVEL SECURITY (RLS)
-- Catatan: Untuk kenyamanan Maya membuka & langsung menjawab Deep Talk
-- tanpa login rumit, policy berikut mengizinkan baca arsip & simpan
-- jawaban/ucapan dengan batas panjang kolom. Jika nanti ingin privat
-- penuh dengan Supabase Auth, ubah `using (true)` menjadi
-- `using (auth.role() = 'authenticated')`.
-- =====================================================================
alter table public.site_config enable row level security;
alter table public.chat_plates enable row level security;
alter table public.timeline_chapters enable row level security;
alter table public.photos enable row level security;
alter table public.chat_stats enable row level security;
alter table public.letters enable row level security;
alter table public.time_capsules enable row level security;
alter table public.places enable row level security;
alter table public.wishes enable row level security;
alter table public.deep_talk_questions enable row level security;
alter table public.deep_talk_answers enable row level security;

-- Public read access for the archive
do $$
declare
  t text;
begin
  foreach t in array array[
    'site_config', 'chat_plates', 'timeline_chapters', 'photos',
    'chat_stats', 'letters', 'time_capsules', 'places',
    'wishes', 'deep_talk_questions', 'deep_talk_answers'
  ] loop
    execute format('drop policy if exists "read_%s" on public.%I', t, t);
    execute format('create policy "read_%s" on public.%I for select using (true)', t, t);
  end loop;
end $$;

-- Write policies for interactive sections (Maya & Fathur)
drop policy if exists "insert_wishes" on public.wishes;
create policy "insert_wishes" on public.wishes for insert with check (char_length(message) between 3 and 1000);

drop policy if exists "insert_letters" on public.letters;
create policy "insert_letters" on public.letters for insert with check (char_length(title) between 2 and 200);

drop policy if exists "insert_deep_talk_questions" on public.deep_talk_questions;
create policy "insert_deep_talk_questions" on public.deep_talk_questions for insert with check (char_length(question) between 5 and 600);

drop policy if exists "insert_deep_talk_answers" on public.deep_talk_answers;
create policy "insert_deep_talk_answers" on public.deep_talk_answers for insert with check (char_length(answer) between 1 and 4000);

drop policy if exists "update_deep_talk_answers" on public.deep_talk_answers;
create policy "update_deep_talk_answers" on public.deep_talk_answers for update using (true) with check (char_length(answer) between 1 and 4000);

drop policy if exists "delete_deep_talk_answers" on public.deep_talk_answers;
create policy "delete_deep_talk_answers" on public.deep_talk_answers for delete using (true);
