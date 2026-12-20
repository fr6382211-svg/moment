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
    runtime: "@supabase/server",
  });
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
  console.log(`Supabase configured: ${Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY)} | Secret key set: ${hasRealSecret}`);
});
