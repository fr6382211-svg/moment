import { LOCAL_SEED_ARCHIVE } from "../data/seedData";
import type {
  DeepTalkAnswer,
  DeepTalkCategory,
  DeepTalkQuestion,
  FullArchiveData,
  LetterItem,
  WishItem,
} from "../types/archive";
import { assetUrl } from "./assetUrl";
import { supabase } from "./supabaseClient";

function normalizeArchiveAssets(archive: FullArchiveData): FullArchiveData {
  return {
    ...archive,
    chatPlates: archive.chatPlates.map((p) => ({ ...p, image_url: assetUrl(p.image_url) })),
    photos: archive.photos.map((p) => ({ ...p, image_url: assetUrl(p.image_url) })),
    places: archive.places.map((p) => ({ ...p, image_url: assetUrl(p.image_url) })),
  };
}

const LOCAL_CACHE_KEY = "fm_archive_local_writes_v1";

interface LocalWrites {
  wishes: WishItem[];
  letters: LetterItem[];
  questions: DeepTalkQuestion[];
  answers: DeepTalkAnswer[];
}

function readLocalWrites(): LocalWrites {
  try {
    const raw = localStorage.getItem(LOCAL_CACHE_KEY);
    if (!raw) return { wishes: [], letters: [], questions: [], answers: [] };
    return JSON.parse(raw) as LocalWrites;
  } catch {
    return { wishes: [], letters: [], questions: [], answers: [] };
  }
}

function saveLocalWrites(data: LocalWrites) {
  try {
    localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(data));
  } catch {
    // ignore quota issues
  }
}

function mergeWithLocalFallback(): FullArchiveData {
  const local = readLocalWrites();
  return normalizeArchiveAssets({
    ...LOCAL_SEED_ARCHIVE,
    wishes: [...LOCAL_SEED_ARCHIVE.wishes, ...local.wishes],
    letters: [...LOCAL_SEED_ARCHIVE.letters, ...local.letters],
    deepTalkQuestions: [...LOCAL_SEED_ARCHIVE.deepTalkQuestions, ...local.questions],
    deepTalkAnswers: [...local.answers, ...LOCAL_SEED_ARCHIVE.deepTalkAnswers],
    source: "local",
  });
}

export async function loadArchiveData(): Promise<FullArchiveData> {
  // 1) Try direct Supabase client first (works seamlessly on Vercel/static hosting too!)
  if (supabase) {
    try {
      const [
        configRes,
        platesRes,
        timelineRes,
        photosRes,
        statsRes,
        lettersRes,
        capsulesRes,
        placesRes,
        wishesRes,
        questionsRes,
        answersRes,
      ] = await Promise.all([
        supabase.from("site_config").select("*").eq("id", "main").maybeSingle(),
        supabase.from("chat_plates").select("*").order("sort_order", { ascending: true }),
        supabase.from("timeline_chapters").select("*").order("sort_order", { ascending: true }),
        supabase.from("photos").select("*").order("sort_order", { ascending: true }),
        supabase.from("chat_stats").select("*").order("sort_order", { ascending: true }),
        supabase.from("letters").select("*").order("sort_order", { ascending: true }),
        supabase.from("time_capsules").select("*").order("sort_order", { ascending: true }),
        supabase.from("places").select("*").order("sort_order", { ascending: true }),
        supabase.from("wishes").select("*").order("sort_order", { ascending: true }).order("id", { ascending: true }),
        supabase.from("deep_talk_questions").select("*").order("sort_order", { ascending: true }).order("id", { ascending: true }),
        supabase.from("deep_talk_answers").select("*").order("created_at", { ascending: false }),
      ]);

      const hasError = [
        configRes.error,
        platesRes.error,
        timelineRes.error,
        photosRes.error,
        statsRes.error,
        lettersRes.error,
        capsulesRes.error,
        placesRes.error,
        wishesRes.error,
        questionsRes.error,
        answersRes.error,
      ].some(Boolean);

      if (!hasError && configRes.data && (platesRes.data?.length ?? 0) > 0) {
        return normalizeArchiveAssets({
          siteConfig: configRes.data,
          chatPlates: platesRes.data ?? LOCAL_SEED_ARCHIVE.chatPlates,
          timelineChapters: timelineRes.data ?? LOCAL_SEED_ARCHIVE.timelineChapters,
          photos: photosRes.data ?? LOCAL_SEED_ARCHIVE.photos,
          chatStats: statsRes.data ?? LOCAL_SEED_ARCHIVE.chatStats,
          letters: lettersRes.data ?? LOCAL_SEED_ARCHIVE.letters,
          timeCapsules: capsulesRes.data ?? LOCAL_SEED_ARCHIVE.timeCapsules,
          places: placesRes.data ?? LOCAL_SEED_ARCHIVE.places,
          wishes: wishesRes.data ?? LOCAL_SEED_ARCHIVE.wishes,
          deepTalkQuestions:
            questionsRes.data && questionsRes.data.length > 0
              ? questionsRes.data
              : LOCAL_SEED_ARCHIVE.deepTalkQuestions,
          deepTalkAnswers: answersRes.data ?? [],
          source: "supabase",
        });
      }
    } catch {
      // Fallback below
    }
  }

  // 2) Try local @supabase/server API backend if running
  try {
    const res = await fetch("/api/archive");
    if (res.ok) {
      const json = (await res.json()) as { ok: boolean; data?: FullArchiveData };
      if (json.ok && json.data?.siteConfig) {
        return normalizeArchiveAssets({ ...json.data, source: "api" });
      }
    }
  } catch {
    // Fallback below
  }

  // 3) Graceful local seed fallback (before SQL schema/seed is executed)
  return mergeWithLocalFallback();
}

export async function createDeepTalkAnswer(
  input: {
    question_id: number;
    author: "Maya" | "Fathur";
    answer: string;
    mood: string;
  },
  source: FullArchiveData["source"]
): Promise<DeepTalkAnswer> {
  if (source === "supabase" && supabase) {
    const { data, error } = await supabase
      .from("deep_talk_answers")
      .insert({ ...input, is_favorite: false })
      .select()
      .single();
    if (!error && data) return data as DeepTalkAnswer;
  }
  if (source === "api") {
    const res = await fetch("/api/deep-talk/answers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    if (res.ok) {
      const json = (await res.json()) as { ok: boolean; data?: DeepTalkAnswer };
      if (json.ok && json.data) return json.data;
    }
  }
  const saved: DeepTalkAnswer = {
    id: Date.now(),
    ...input,
    is_favorite: false,
    created_at: new Date().toISOString(),
  };
  const local = readLocalWrites();
  local.answers = [saved, ...local.answers];
  saveLocalWrites(local);
  return saved;
}

export async function toggleFavoriteAnswer(
  id: number,
  is_favorite: boolean,
  source: FullArchiveData["source"]
): Promise<boolean> {
  if (source === "supabase" && supabase) {
    const { error } = await supabase
      .from("deep_talk_answers")
      .update({ is_favorite })
      .eq("id", id);
    if (!error) return true;
  }
  if (source === "api") {
    const res = await fetch(`/api/deep-talk/answers/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_favorite }),
    });
    if (res.ok) return true;
  }
  const local = readLocalWrites();
  local.answers = local.answers.map((a) => (a.id === id ? { ...a, is_favorite } : a));
  saveLocalWrites(local);
  return true;
}

export async function createDeepTalkQuestion(
  input: {
    category: DeepTalkCategory;
    question: string;
    subtitle_prompt?: string;
    asked_by: string;
  },
  source: FullArchiveData["source"]
): Promise<DeepTalkQuestion> {
  if (source === "supabase" && supabase) {
    const { data, error } = await supabase
      .from("deep_talk_questions")
      .insert({
        category: input.category,
        question: input.question,
        subtitle_prompt: input.subtitle_prompt || null,
        asked_by: input.asked_by,
        is_featured: false,
        sort_order: 100,
      })
      .select()
      .single();
    if (!error && data) return data as DeepTalkQuestion;
  }
  if (source === "api") {
    const res = await fetch("/api/deep-talk/questions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    if (res.ok) {
      const json = (await res.json()) as { ok: boolean; data?: DeepTalkQuestion };
      if (json.ok && json.data) return json.data;
    }
  }
  const saved: DeepTalkQuestion = {
    id: Date.now(),
    category: input.category,
    question: input.question,
    subtitle_prompt: input.subtitle_prompt || null,
    asked_by: input.asked_by,
    is_featured: false,
    sort_order: 100,
    created_at: new Date().toISOString(),
  };
  const local = readLocalWrites();
  local.questions = [...local.questions, saved];
  saveLocalWrites(local);
  return saved;
}

export async function createWish(
  input: { label: string; message: string; author: string },
  source: FullArchiveData["source"]
): Promise<WishItem> {
  if (source === "supabase" && supabase) {
    const { data, error } = await supabase
      .from("wishes")
      .insert({ ...input, sort_order: 200 })
      .select()
      .single();
    if (!error && data) return data as WishItem;
  }
  if (source === "api") {
    const res = await fetch("/api/wishes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    if (res.ok) {
      const json = (await res.json()) as { ok: boolean; data?: WishItem };
      if (json.ok && json.data) return json.data;
    }
  }
  const saved: WishItem = {
    id: Date.now(),
    ...input,
    sort_order: 200,
    created_at: new Date().toISOString(),
  };
  const local = readLocalWrites();
  local.wishes = [...local.wishes, saved];
  saveLocalWrites(local);
  return saved;
}

export async function createLetter(
  input: {
    title: string;
    excerpt: string;
    body_paragraphs: string[];
    signature: string;
    sender: string;
    tone: "" | "sage" | "rain";
  },
  source: FullArchiveData["source"]
): Promise<LetterItem> {
  const display_date = new Date().toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
  const mark = input.sender.charAt(0).toUpperCase() || "M";
  const subtitle = `Surat Hangat · Dari ${input.sender}`;

  if (source === "supabase" && supabase) {
    const { data, error } = await supabase
      .from("letters")
      .insert({
        mark,
        tone: input.tone,
        display_date,
        subtitle,
        title: input.title,
        excerpt: input.excerpt,
        body_paragraphs: input.body_paragraphs,
        signature: input.signature,
        sender: input.sender,
        sort_order: 50,
      })
      .select()
      .single();
    if (!error && data) return data as LetterItem;
  }
  if (source === "api") {
    const res = await fetch("/api/letters", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: input.title,
        excerpt: input.excerpt,
        paragraphs: input.body_paragraphs,
        signature: input.signature,
        sender: input.sender,
        tone: input.tone,
      }),
    });
    if (res.ok) {
      const json = (await res.json()) as { ok: boolean; data?: LetterItem };
      if (json.ok && json.data) return json.data;
    }
  }
  const saved: LetterItem = {
    id: Date.now(),
    mark,
    tone: input.tone,
    display_date,
    subtitle,
    title: input.title,
    excerpt: input.excerpt,
    body_paragraphs: input.body_paragraphs,
    signature: input.signature,
    sender: input.sender,
    sort_order: 50,
  };
  const local = readLocalWrites();
  local.letters = [...local.letters, saved];
  saveLocalWrites(local);
  return saved;
}
