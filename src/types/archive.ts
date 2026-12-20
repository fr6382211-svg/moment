export type ArchiveCategory = "awal-cerita" | "ngambek-lucu" | "hangat" | "pelajaran";
export type PhotoCategory = "agustus" | "september" | "pilihan" | "desember";
export type DeepTalkCategory = "hangat-manja" | "tentang-kita" | "kejujuran-peluk" | "mimpi-nanti";

export type CorrespondenceLine = [string, string];

export interface SiteConfig {
  id: string;
  couple_title: string;
  partner_one_name: string;
  partner_two_name: string;
  partner_one_birthday: string;
  partner_two_birthday: string;
  origin_timestamp: string;
  hero_eyebrow: string;
  hero_epigraph: string;
  counter_caption: string;
  poem_title: string;
  poem_subtitle: string;
  poem_stanzas: string[][];
  poem_signature: string;
  footer_dedication: string;
  footer_colophon: string;
}

export interface ChatPlate {
  id: number;
  roman: string;
  category: ArchiveCategory;
  image_url: string;
  crop_class: string;
  display_date: string;
  place_label: string;
  title: string;
  story: string;
  correspondence_lines: CorrespondenceLine[];
  sort_order: number;
}

export interface TimelineChapter {
  id: number;
  roman: string;
  display_date: string;
  display_time: string;
  tag_label: string;
  tone: "" | "sage" | "rain";
  category: ArchiveCategory;
  title: string;
  body: string;
  plate_ids: number[];
  correspondence_lines?: CorrespondenceLine[] | null;
  quote_text?: string | null;
  sort_order: number;
}

export interface PhotoItem {
  id: number;
  code: string;
  category: PhotoCategory;
  image_url: string;
  display_date: string;
  place_label: string;
  title: string;
  story: string;
  archive_note: string;
  sort_order: number;
}

export interface ChatStatRow {
  key: string;
  value: string;
  em?: string;
}

export interface ChatStat {
  platform: "whatsapp" | "telegram" | "instagram" | "total";
  display_label: string;
  total_messages: number;
  summary_note: string;
  detail_rows: ChatStatRow[];
  sort_order: number;
}

export interface LetterItem {
  id: number;
  mark: string;
  tone: "" | "sage" | "rain";
  display_date: string;
  subtitle: string;
  title: string;
  excerpt: string;
  body_paragraphs: string[];
  signature: string;
  sender: string;
  sort_order: number;
}

export interface TimeCapsule {
  id: number;
  unlock_date: string;
  display_date: string;
  title: string;
  description: string;
  sealed_message?: string | null;
  sort_order: number;
}

export interface PlaceItem {
  id: number;
  name: string;
  region: string;
  latitude: number;
  longitude: number;
  coord_label: string;
  image_url: string;
  crop_class: string;
  description: string;
  sort_order: number;
}

export interface WishItem {
  id: number;
  label: string;
  message: string;
  author: string;
  linked_letter_id?: number | null;
  linked_plate_id?: number | null;
  sort_order: number;
  created_at?: string;
}

export interface DeepTalkQuestion {
  id: number;
  category: DeepTalkCategory;
  question: string;
  subtitle_prompt?: string | null;
  asked_by: string;
  is_featured: boolean;
  sort_order: number;
  created_at?: string;
}

export interface DeepTalkAnswer {
  id: number;
  question_id: number;
  author: "Maya" | "Fathur";
  answer: string;
  mood: string;
  is_favorite: boolean;
  created_at: string;
  updated_at?: string;
}

export interface FullArchiveData {
  siteConfig: SiteConfig;
  chatPlates: ChatPlate[];
  timelineChapters: TimelineChapter[];
  photos: PhotoItem[];
  chatStats: ChatStat[];
  letters: LetterItem[];
  timeCapsules: TimeCapsule[];
  places: PlaceItem[];
  wishes: WishItem[];
  deepTalkQuestions: DeepTalkQuestion[];
  deepTalkAnswers: DeepTalkAnswer[];
  source: "supabase" | "api" | "local";
}
