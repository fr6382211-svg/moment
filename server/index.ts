import fs from "node:fs";
import path from "node:path";
import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { createClient } from "@supabase/supabase-js";
import { createSupabaseContext } from "@supabase/server";

// Load local .env safely if present (Node 24 has loadEnvFile too, keep fallback lightweight)
const envPath = path.resolve(process.cwd(), ".env");
if (fs.existsSync(envPath)) {
  const raw = fs.readFileSync(envPath, "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq < 1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim();
    if (!process.env[key]) process.env[key] = val;
  }
}

const SUPABASE_URL = process.env.SUPABASE_URL ?? "";
const SUPABASE_PUBLISHABLE_KEY = process.env.SUPABASE_PUBLISHABLE_KEY ?? "";
const SUPABASE_SECRET_KEY = process.env.SUPABASE_SECRET_KEY ?? "";
const DEEPSEEK_API_KEY = (
  process.env.TOKEN_AI_LINGKARMAYA_API_KEY ??
  process.env.DEEPSEEK_API_KEY ??
  process.env.ANTHROPIC_AUTH_TOKEN ??
  ""
).trim();
const DEEPSEEK_BASE_URL = (
  process.env.DEEPSEEK_BASE_URL ??
  process.env.ANTHROPIC_BASE_URL ??
  "https://tokenai.lingkarmaya.id"
).replace(/\/+$/, "");
const DEEPSEEK_MODEL = (
  process.env.DEEPSEEK_MODEL ??
  process.env.ANTHROPIC_MODEL ??
  "deepseek-hemat:v4-flash"
).trim();
const DEEPSEEK_FAST_MODEL = (
  process.env.DEEPSEEK_FAST_MODEL ?? "glm-5.3-flash"
).trim();
const hasDeepSeekKey =
  Boolean(DEEPSEEK_API_KEY) &&
  !DEEPSEEK_API_KEY.includes("your_deepseek_api_key");
const hasRealSecret =
  Boolean(SUPABASE_SECRET_KEY) &&
  !SUPABASE_SECRET_KEY.includes("PASTE_REAL_") &&
  !SUPABASE_SECRET_KEY.includes("•");

const publicClient =
  SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY
    ? createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
        auth: { persistSession: false, autoRefreshToken: false },
      })
    : null;

const app = new Hono();

app.use(
  "/api/*",
  cors({
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
    allowMethods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allowHeaders: ["Content-Type", "Authorization", "apikey"],
  })
);

function getDbClient() {
  if (!publicClient) {
    throw new Error("SUPABASE_URL / SUPABASE_PUBLISHABLE_KEY belum diisi di .env");
  }
  return publicClient;
}

app.get("/api/health", (c) => {
  return c.json({
    ok: true,
    supabaseConfigured: Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY),
    serverSecretConfigured: hasRealSecret,
    jwksConfigured: Boolean(process.env.SUPABASE_JWKS_URL),
    deepseekConfigured: hasDeepSeekKey,
    deepseekBaseUrl: DEEPSEEK_BASE_URL,
    deepseekModel: DEEPSEEK_MODEL,
    runtime: "@supabase/server",
  });
});

// Status konfigurasi DeepSeek (tanpa pernah membocorkan API key ke client)
app.get("/api/ai/status", (c) => {
  return c.json({
    ok: true,
    configured: hasDeepSeekKey,
    baseUrl: DEEPSEEK_BASE_URL,
    model: DEEPSEEK_MODEL,
  });
});

// Generator konten hangat & manja dengan DeepSeek (server-side proxy)
app.post("/api/ai/generate", async (c) => {
  if (!hasDeepSeekKey) {
    return c.json(
      { ok: false, error: "DEEPSEEK_API_KEY belum diisi di .env server." },
      500
    );
  }

  const body = await c.req.json<{
    mode?: string;
    topic?: string;
    category?: string;
    author?: string;
    question?: string;
  }>();

  const mode = body.mode ?? "wish";
  const topic = (body.topic ?? "").trim();
  const category = (body.category ?? "hangat-manja").trim();
  const author = (body.author ?? "Fathur").trim();
  const question = (body.question ?? "").trim();

  const systemPrompt = [
    "Kamu adalah penulis pendamping untuk arsip cinta pribadi Fathur (Tuban, Jatim, 12 April, sapaan 'acuu') dan Maya Azahra (Tasikmalaya/Kawali Ciamis, 30 Juni, sapaan 'bubie'/'bubbeiiii'/'cayanggg'/'princesss zhra').",
    "Mereka pertama kali bertemu di Anonymous Chat @chatbot pada 2 Juni 2026 pukul 18:55 WIB, pindah ke Telegram 'za' di malam yang sama pukul 20:52, lalu ke WhatsApp 'tintakuuuu' pada 25 Juni 2026 (197.859 pesan dalam 179 hari tanpa putus, plus 8.140 Telegram & 2.719 IG). Jarak Tasikmalaya–Tuban sekitar 426,8 km.",
    "Gaya bahasa wajib: hangat, tulus, romantis, manis dan manja secukupnya (gunakan 'acuu', 'kamuu', 'bubie'/'sayanggg' secara alami), elegan, terasa seperti manusia yang benar-benar jatuh cinta — hindari bahasa kaku, klise puitis berlebihan, atau gaya AI slop.",
    "Balas dalam format JSON murni tanpa markdown code fence."
  ].join(" ");

  let userPrompt = "";
  if (mode === "deep-talk-question") {
    userPrompt = `Buatkan 1 pertanyaan Deep Talk yang hangat, dalam, dan manja dalam kategori "${category}" dari ${author} untuk pasangannya${topic ? ` tentang "${topic}"` : ""}. Format JSON: {"question":"...","subtitle":"catatan kecil lembut di bawah pertanyaan"}`;
  } else if (mode === "deep-talk-reply") {
    userPrompt = `Buatkan draf jawaban yang hangat, jujur, lembut, dan manja dari ${author} untuk pertanyaan Deep Talk: "${question || topic || "hal kecil yang paling bikin kangen"}". Format JSON: {"result":"isi jawaban 2-4 kalimat"}`;
  } else if (mode === "letter") {
    userPrompt = `Buatkan surat hangat dan manja dari ${author} untuk pasangannya${topic ? ` dengan topik "${topic}"` : ""}. 2 sampai 3 paragraf singkat yang menyentuh. Format JSON: {"title":"judul singkat hangat","result":"paragraf 1\\n\\nparagraf 2"}`;
  } else if (mode === "poem") {
    userPrompt = `Buatkan puisi pendek hangat (2-3 bait, 4 baris per bait) dari ${author}${topic ? ` tentang "${topic}"` : " tentang rindu jarak jauh"}. Format JSON: {"title":"judul puisi","result":"isi puisi"}`;
  } else {
    userPrompt = `Buatkan 1 ucapan singkat hangat dan manja (1-2 kalimat) dari ${author}${topic ? ` tentang "${topic}"` : ""}. Format JSON: {"result":"isi ucapan tanpa tanda kutip berlebih"}`;
  }

  try {
    const endpoint = DEEPSEEK_BASE_URL.endsWith("/v1")
      ? `${DEEPSEEK_BASE_URL}/chat/completions`
      : `${DEEPSEEK_BASE_URL}/v1/chat/completions`;
    const chosenModel = DEEPSEEK_MODEL;

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${DEEPSEEK_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: chosenModel,
        temperature: 0.85,
        max_tokens: 1000,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
      }),
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => "");
      return c.json(
        {
          ok: false,
          error:
            response.status === 401
              ? `DeepSeek API menolak key (HTTP 401 Unauthorized) pada ${DEEPSEEK_BASE_URL}. Pastikan DEEPSEEK_API_KEY & DEEPSEEK_BASE_URL di .env sudah sesuai penyedia key.`
              : `DeepSeek API error HTTP ${response.status}${errText ? `: ${errText.slice(0, 180)}` : ""}`,
        },
        502
      );
    }

    const payload = (await response.json()) as {
      model?: string;
      choices?: Array<{ message?: { content?: string } }>;
    };
    const rawContent = payload.choices?.[0]?.message?.content?.trim() ?? "";
    const cleaned = rawContent
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();

    try {
      const parsed = JSON.parse(cleaned) as {
        question?: string;
        subtitle?: string;
        title?: string;
        result?: string;
      };
      return c.json({
        ok: true,
        model: payload.model ?? DEEPSEEK_MODEL,
        title: parsed.title,
        subtitle: parsed.subtitle,
        result: parsed.question ?? parsed.result ?? rawContent,
      });
    } catch {
      return c.json({
        ok: true,
        model: payload.model ?? DEEPSEEK_MODEL,
        result: rawContent,
      });
    }
  } catch (err) {
    return c.json(
      {
        ok: false,
        error:
          err instanceof Error
            ? `Gagal menghubungi ${DEEPSEEK_BASE_URL}: ${err.message}`
            : "Gagal menghubungi DeepSeek API.",
      },
      502
    );
  }
});

// Contoh route yang memanfaatkan createSupabaseContext dari @supabase/server
// (akan memverifikasi token JWT / publishable key ketika auth dikirim).
app.get("/api/auth-check", async (c) => {
  const { data: ctx, error } = await createSupabaseContext(c.req.raw, {
    auth: "publishable",
  });
  if (error) {
    return c.json(error.toJSON(), { status: error.status as 401 });
  }
  return c.json({
    ok: true,
    authMode: "publishable",
    hasClient: Boolean(ctx.supabase),
  });
});

// Ambil seluruh arsip Fathur & Maya dari Supabase Postgres
app.get("/api/archive", async (c) => {
  try {
    const db = getDbClient();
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
      db.from("site_config").select("*").eq("id", "main").maybeSingle(),
      db.from("chat_plates").select("*").order("sort_order", { ascending: true }),
      db.from("timeline_chapters").select("*").order("sort_order", { ascending: true }),
      db.from("photos").select("*").order("sort_order", { ascending: true }),
      db.from("chat_stats").select("*").order("sort_order", { ascending: true }),
      db.from("letters").select("*").order("sort_order", { ascending: true }),
      db.from("time_capsules").select("*").order("sort_order", { ascending: true }),
      db.from("places").select("*").order("sort_order", { ascending: true }),
      db.from("wishes").select("*").order("sort_order", { ascending: true }).order("id", { ascending: true }),
      db.from("deep_talk_questions").select("*").order("sort_order", { ascending: true }).order("id", { ascending: true }),
      db.from("deep_talk_answers").select("*").order("created_at", { ascending: false }),
    ]);

    const firstError = [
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
    ].find(Boolean);

    if (firstError) {
      return c.json({ ok: false, error: firstError.message }, 500);
    }

    return c.json({
      ok: true,
      source: "api",
      data: {
        siteConfig: configRes.data,
        chatPlates: platesRes.data ?? [],
        timelineChapters: timelineRes.data ?? [],
        photos: photosRes.data ?? [],
        chatStats: statsRes.data ?? [],
        letters: lettersRes.data ?? [],
        timeCapsules: capsulesRes.data ?? [],
        places: placesRes.data ?? [],
        wishes: wishesRes.data ?? [],
        deepTalkQuestions: questionsRes.data ?? [],
        deepTalkAnswers: answersRes.data ?? [],
      },
    });
  } catch (err) {
    return c.json(
      { ok: false, error: err instanceof Error ? err.message : "Unknown error" },
      500
    );
  }
});

// Tambah Ucapan baru ke Beranda
app.post("/api/wishes", async (c) => {
  const body = await c.req.json<{ label?: string; message?: string; author?: string }>();
  const message = (body.message ?? "").trim();
  const author = (body.author ?? "Maya").trim();
  const label = (body.label ?? "Catatan Baru").trim();
  if (message.length < 3) {
    return c.json({ ok: false, error: "Ucapan minimal 3 karakter yaa." }, 400);
  }
  const db = getDbClient();
  const { data, error } = await db
    .from("wishes")
    .insert({ label, message, author, sort_order: 200 })
    .select()
    .single();
  if (error) return c.json({ ok: false, error: error.message }, 500);
  return c.json({ ok: true, data }, 201);
});

// Tambah Surat baru
app.post("/api/letters", async (c) => {
  const body = await c.req.json<{
    title?: string;
    excerpt?: string;
    paragraphs?: string[];
    signature?: string;
    sender?: string;
    tone?: "" | "sage" | "rain";
  }>();
  const title = (body.title ?? "").trim();
  const paragraphs = (body.paragraphs ?? []).map((p) => p.trim()).filter(Boolean);
  if (title.length < 2 || paragraphs.length === 0) {
    return c.json({ ok: false, error: "Judul dan isi surat nggak boleh kosong." }, 400);
  }
  const today = new Date().toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
  const sender = (body.sender ?? "Maya").trim();
  const db = getDbClient();
  const { data, error } = await db
    .from("letters")
    .insert({
      mark: sender.charAt(0).toUpperCase() || "M",
      tone: body.tone ?? "",
      display_date: today,
      subtitle: `Surat Hangat · Dari ${sender}`,
      title,
      excerpt: (body.excerpt ?? paragraphs[0].slice(0, 120)).trim(),
      body_paragraphs: paragraphs,
      signature: (body.signature ?? `dengan sayang, ${sender}`).trim(),
      sender,
      sort_order: 50,
    })
    .select()
    .single();
  if (error) return c.json({ ok: false, error: error.message }, 500);
  return c.json({ ok: true, data }, 201);
});

// Tambah Pertanyaan Deep Talk baru
app.post("/api/deep-talk/questions", async (c) => {
  const body = await c.req.json<{
    category?: string;
    question?: string;
    subtitle_prompt?: string;
    asked_by?: string;
  }>();
  const question = (body.question ?? "").trim();
  if (question.length < 5) {
    return c.json({ ok: false, error: "Pertanyaan minimal 5 karakter yaa." }, 400);
  }
  const db = getDbClient();
  const { data, error } = await db
    .from("deep_talk_questions")
    .insert({
      category: body.category ?? "hangat-manja",
      question,
      subtitle_prompt: (body.subtitle_prompt ?? "").trim() || null,
      asked_by: (body.asked_by ?? "Fathur").trim(),
      is_featured: false,
      sort_order: 100,
    })
    .select()
    .single();
  if (error) return c.json({ ok: false, error: error.message }, 500);
  return c.json({ ok: true, data }, 201);
});

// Simpan Jawaban Deep Talk
app.post("/api/deep-talk/answers", async (c) => {
  const body = await c.req.json<{
    question_id?: number;
    author?: "Maya" | "Fathur";
    answer?: string;
    mood?: string;
  }>();
  const answer = (body.answer ?? "").trim();
  if (!body.question_id || !answer) {
    return c.json({ ok: false, error: "Jawaban nggak boleh kosong yaa, sayanggg." }, 400);
  }
  const db = getDbClient();
  const { data, error } = await db
    .from("deep_talk_answers")
    .insert({
      question_id: body.question_id,
      author: body.author === "Fathur" ? "Fathur" : "Maya",
      answer,
      mood: body.mood ?? "Hangat",
      is_favorite: false,
    })
    .select()
    .single();
  if (error) return c.json({ ok: false, error: error.message }, 500);
  return c.json({ ok: true, data }, 201);
});

// Toggle favorit pada jawaban Deep Talk
app.patch("/api/deep-talk/answers/:id", async (c) => {
  const id = Number(c.req.param("id"));
  const body = await c.req.json<{ is_favorite?: boolean; answer?: string }>();
  const patch: Record<string, unknown> = {};
  if (typeof body.is_favorite === "boolean") patch.is_favorite = body.is_favorite;
  if (typeof body.answer === "string" && body.answer.trim()) patch.answer = body.answer.trim();
  const db = getDbClient();
  const { data, error } = await db
    .from("deep_talk_answers")
    .update(patch)
    .eq("id", id)
    .select()
    .single();
  if (error) return c.json({ ok: false, error: error.message }, 500);
  return c.json({ ok: true, data });
});

const port = Number(process.env.PORT ?? 8787);
serve({ fetch: app.fetch, port }, (info) => {
  console.log(`Fathur & Maya API server running at http://127.0.0.1:${info.port}`);
  console.log(`Supabase configured: ${Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY)} | Secret key set: ${hasRealSecret} | DeepSeek set: ${hasDeepSeekKey}`);
});
