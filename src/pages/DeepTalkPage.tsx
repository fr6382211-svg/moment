import { FormEvent, useMemo, useState } from "react";
import { useArchive } from "../context/ArchiveContext";
import { generateWithDeepSeek } from "../lib/aiApi";
import type { DeepTalkCategory, DeepTalkQuestion } from "../types/archive";

const CATEGORIES: { key: "semua" | DeepTalkCategory; label: string }[] = [
  { key: "semua", label: "Semua" },
  { key: "hangat-manja", label: "Hangat & Manja" },
  { key: "tentang-kita", label: "Tentang Kita" },
  { key: "kejujuran-peluk", label: "Kejujuran & Peluk" },
  { key: "mimpi-nanti", label: "Mimpi & Nanti" },
];

const CAT_LABEL: Record<DeepTalkCategory, string> = {
  "hangat-manja": "Hangat & Manja",
  "tentang-kita": "Tentang Kita",
  "kejujuran-peluk": "Kejujuran & Peluk",
  "mimpi-nanti": "Mimpi & Nanti",
};

const MOODS = ["Hangat", "Manja", "Kangen", "Haru", "Lucu", "Jujur"];

function QuestionCard({ q, index }: { q: DeepTalkQuestion; index: number }) {
  const { data, addDeepTalkAnswer, toggleAnswerFavorite } = useArchive();
  const [openForm, setOpenForm] = useState(false);
  const [author, setAuthor] = useState<"Maya" | "Fathur">("Maya");
  const [mood, setMood] = useState("Hangat");
  const [answer, setAnswer] = useState("");
  const [saving, setSaving] = useState(false);
  const [drafting, setDrafting] = useState(false);
  const [msg, setMsg] = useState("");

  const handleAiDraft = async () => {
    setDrafting(true);
    setMsg("");
    try {
      const res = await generateWithDeepSeek({
        mode: "deep-talk-reply",
        author,
        question: q.question,
      });
      if (res.ok && res.result) {
        setAnswer(res.result);
        setMsg(`Draf dibuat dengan DeepSeek (${res.model ?? "deepseek-chat"}) — silakan edit biar makin dari hati.`);
      } else {
        setMsg(res.error ?? "Gagal membuat draf dari DeepSeek.");
      }
    } finally {
      setDrafting(false);
    }
  };

  const answers = useMemo(
    () => data.deepTalkAnswers.filter((a) => a.question_id === q.id),
    [data.deepTalkAnswers, q.id]
  );

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!answer.trim()) return;
    setSaving(true);
    try {
      await addDeepTalkAnswer({
        question_id: q.id,
        author,
        answer: answer.trim(),
        mood,
      });
      setAnswer("");
      setOpenForm(false);
      setMsg(
        data.source === "local"
          ? "Tersimpan sementara di browser — begitu SQL Supabase dijalankan, otomatis tersimpan ke database!"
          : "Makaciii sayanggg, jawaban bubie udah tersimpan rapi di database."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <article className="dt-card">
      <div className="dt-card-top">
        <span className="dt-num">
          Pertanyaan {String(index + 1).padStart(2, "0")} · {CAT_LABEL[q.category]}
        </span>
        <span className="mono-label">
          Dari {q.asked_by} {answers.length > 0 ? `· ${answers.length} jawaban` : "· Belum dijawab"}
        </span>
      </div>

      <h2 className="dt-question">{q.question}</h2>
      {q.subtitle_prompt && <p className="dt-prompt">{q.subtitle_prompt}</p>}

      <div style={{ display: "flex", gap: 18, alignItems: "center", flexWrap: "wrap", position: "relative", zIndex: 2 }}>
        <button className="text-link" onClick={() => setOpenForm((v) => !v)}>
          {openForm ? "Tutup kolom jawaban" : answers.length > 0 ? "Tambah balasan / cerita →" : "Tulis jawaban bubie →"}
        </button>
        {msg && <span className="form-feedback">{msg}</span>}
      </div>

      {openForm && (
        <form className="editorial-form" onSubmit={handleSave}>
          <div className="editorial-form-row">
            <select
              className="editorial-select"
              value={author}
              onChange={(e) => setAuthor(e.target.value as "Maya" | "Fathur")}
            >
              <option value="Maya">Dijawab oleh: Maya (bubie)</option>
              <option value="Fathur">Dijawab oleh: Fathur (acuu)</option>
            </select>
            <select
              className="editorial-select"
              value={mood}
              onChange={(e) => setMood(e.target.value)}
            >
              {MOODS.map((m) => (
                <option key={m} value={m}>
                  Nuansa hati: {m}
                </option>
              ))}
            </select>
          </div>
          <textarea
            className="editorial-textarea"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Jawab pelan-pelan dari hati kamuu yaa… acuu baca setiap katanya."
            required
          />
          <div className="form-actions">
            <button
              type="button"
              className="btn-ghost"
              onClick={handleAiDraft}
              disabled={drafting}
            >
              {drafting ? "Menyusun dengan DeepSeek…" : "Bantu Susun (DeepSeek)"}
            </button>
            <button type="submit" className="btn-serif" disabled={saving}>
              {saving ? "Menyimpan…" : "Simpan Jawaban"}
            </button>
          </div>
        </form>
      )}

      {answers.length > 0 && (
        <div className="dt-answers">
          {answers.map((a) => (
            <div className={`dt-answer-item ${a.is_favorite ? "fav" : ""}`} key={a.id}>
              <div className="dt-answer-meta">
                <span className="mono-label">
                  {a.author} · {a.mood} ·{" "}
                  {new Date(a.created_at).toLocaleDateString("id-ID", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
                <button
                  className={`dt-fav-btn ${a.is_favorite ? "active" : ""}`}
                  onClick={() => toggleAnswerFavorite(a.id, a.is_favorite)}
                >
                  {a.is_favorite ? "★ Tersimpan di Hati" : "☆ Simpan di Hati"}
                </button>
              </div>
              <p className="dt-answer-text">{a.answer}</p>
            </div>
          ))}
        </div>
      )}
    </article>
  );
}

export function DeepTalkPage() {
  const { data, addDeepTalkQuestion } = useArchive();
  const [cat, setCat] = useState<"semua" | DeepTalkCategory>("semua");
  const [showAddQ, setShowAddQ] = useState(false);
  const [newCat, setNewCat] = useState<DeepTalkCategory>("hangat-manja");
  const [newQ, setNewQ] = useState("");
  const [newPrompt, setNewPrompt] = useState("");
  const [newBy, setNewBy] = useState("Fathur");
  const [adding, setAdding] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiNote, setAiNote] = useState("");

  const handleGenerateQuestion = async () => {
    setAiLoading(true);
    setAiNote("");
    try {
      const res = await generateWithDeepSeek({
        mode: "deep-talk-question",
        category: newCat,
        author: newBy,
        topic: newQ.trim() || undefined,
      });
      if (res.ok && res.result) {
        setNewQ(res.result);
        if (res.subtitle) setNewPrompt(res.subtitle);
        setAiNote(`Dibuat dengan DeepSeek (${res.model ?? "deepseek-chat"}) — cek & simpan kalau sudah pas.`);
      } else {
        setAiNote(res.error ?? "Gagal membuat pertanyaan dari DeepSeek.");
      }
    } finally {
      setAiLoading(false);
    }
  };

  const list =
    cat === "semua"
      ? data.deepTalkQuestions
      : data.deepTalkQuestions.filter((q) => q.category === cat);

  const answeredCount = new Set(data.deepTalkAnswers.map((a) => a.question_id)).size;

  const handleAddQuestion = async (e: FormEvent) => {
    e.preventDefault();
    if (newQ.trim().length < 5) return;
    setAdding(true);
    try {
      await addDeepTalkQuestion({
        category: newCat,
        question: newQ.trim(),
        subtitle_prompt: newPrompt.trim() || undefined,
        asked_by: newBy,
      });
      setNewQ("");
      setNewPrompt("");
      setShowAddQ(false);
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="wrap">
      <div className="chapter-intro">
        <div>
          <span className="mono-label accent-label">Bab V · Ruang Bicara Hati</span>
          <h1>
            Deep Talk <em>Berdua</em>
          </h1>
        </div>
        <div className="chapter-intro-right">
          <p>
            Sini duduk pelan-pelan bareng acuu, bubie. Pertanyaan-pertanyaan hangat ini khusus buat
            kita makin saling ngerti—dan setiap jawaban kamuu bakal tersimpan rapi di database.
          </p>
          <div className="filter-tabs">
            {CATEGORIES.map((c) => (
              <button
                key={c.key}
                className={`filter-tab ${cat === c.key ? "active" : ""}`}
                onClick={() => setCat(c.key)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="dt-summary-bar">
        <p className="dt-progress-text">
          Sudah <strong>{answeredCount}</strong> dari{" "}
          <strong>{data.deepTalkQuestions.length}</strong> pertanyaan terjawab (
          <strong>{data.deepTalkAnswers.length}</strong> cerita tersimpan).
        </p>
        <button className="btn-ghost" onClick={() => setShowAddQ((v) => !v)}>
          {showAddQ ? "Tutup Form" : "+ Tambah Pertanyaan"}
        </button>
      </div>

      {showAddQ && (
        <form className="editorial-form" onSubmit={handleAddQuestion} style={{ maxWidth: 900, margin: "0 auto 36px" }}>
          <span className="mono-label accent-label">Titip Pertanyaan Deep Talk Baru</span>
          <div className="editorial-form-row">
            <select
              className="editorial-select"
              value={newCat}
              onChange={(e) => setNewCat(e.target.value as DeepTalkCategory)}
            >
              <option value="hangat-manja">Kategori: Hangat &amp; Manja</option>
              <option value="tentang-kita">Kategori: Tentang Kita</option>
              <option value="kejujuran-peluk">Kategori: Kejujuran &amp; Peluk</option>
              <option value="mimpi-nanti">Kategori: Mimpi &amp; Nanti</option>
            </select>
            <select
              className="editorial-select"
              value={newBy}
              onChange={(e) => setNewBy(e.target.value)}
            >
              <option value="Fathur">Ditanya oleh: Fathur</option>
              <option value="Maya">Ditanya oleh: Maya</option>
            </select>
          </div>
          <input
            className="editorial-input"
            value={newQ}
            onChange={(e) => setNewQ(e.target.value)}
            placeholder="Tulis pertanyaan yang pengin ditanyain dari hati…"
            required
          />
          <input
            className="editorial-input"
            value={newPrompt}
            onChange={(e) => setNewPrompt(e.target.value)}
            placeholder="Catatan kecil manis di bawah pertanyaan (opsional)"
          />
          <div className="form-actions">
            <button
              type="button"
              className="btn-ghost"
              onClick={handleGenerateQuestion}
              disabled={aiLoading}
            >
              {aiLoading ? "Membuat dengan DeepSeek…" : "Buat Pertanyaan (DeepSeek)"}
            </button>
            <button type="submit" className="btn-serif" disabled={adding}>
              {adding ? "Menyimpan…" : "Tambahkan"}
            </button>
          </div>
          {aiNote && <p className="form-feedback">{aiNote}</p>}
        </form>
      )}

      <div className="dt-grid">
        {list.map((q, idx) => (
          <QuestionCard key={q.id} q={q} index={idx} />
        ))}
      </div>
    </div>
  );
}
