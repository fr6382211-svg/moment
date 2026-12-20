import { FormEvent, useState } from "react";
import { useArchive } from "../context/ArchiveContext";
import { generateWithDeepSeek } from "../lib/aiApi";

export function LettersPage() {
  const { data, openLetter, addLetter } = useArchive();
  const [showForm, setShowForm] = useState(false);
  const [sender, setSender] = useState("Maya");
  const [tone, setTone] = useState<"" | "sage" | "rain">("");
  const [title, setTitle] = useState("");
  const [bodyText, setBodyText] = useState("");
  const [signature, setSignature] = useState("");
  const [saving, setSaving] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [feedback, setFeedback] = useState("");

  const handleAiLetter = async () => {
    setAiLoading(true);
    setFeedback("");
    try {
      const res = await generateWithDeepSeek({
        mode: "letter",
        author: sender,
        topic: title.trim() || "kangen dan rasa syukur punya kamu",
      });
      if (res.ok && res.result) {
        if (res.title && !title.trim()) setTitle(res.title);
        setBodyText(res.result);
        setFeedback(`Draf surat dibuat dengan DeepSeek (${res.model ?? "deepseek-chat"}).`);
      } else {
        setFeedback(res.error ?? "Gagal membuat draf surat.");
      }
    } finally {
      setAiLoading(false);
    }
  };

  const now = new Date();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const paragraphs = bodyText
      .split(/\n+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (!title.trim() || paragraphs.length === 0) return;
    setSaving(true);
    try {
      await addLetter({
        title: title.trim(),
        excerpt: paragraphs[0].slice(0, 125) + (paragraphs[0].length > 125 ? "…" : ""),
        body_paragraphs: paragraphs,
        signature: signature.trim() || `dengan sayang, ${sender}`,
        sender,
        tone,
      });
      setTitle("");
      setBodyText("");
      setSignature("");
      setShowForm(false);
      setFeedback(
        data.source === "local"
          ? "Surat tersimpan sementara di browser — begitu SQL Supabase aktif, masuk ke database!"
          : "Surat barumu udah tersimpan manis di database kita."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="wrap">
      <div className="chapter-intro">
        <div>
          <span className="mono-label accent-label">Bab IV · Korespondensi</span>
          <h1>
            Surat Untuk <em>Maya</em>
          </h1>
        </div>
        <div className="chapter-intro-right">
          <p>
            Lembar surat manja buat dibaca kapan pun bubie kangen atau pengin dipeluk acuu, plus
            dua kapsul waktu yang manis banget.
          </p>
          <button className="btn-ghost" onClick={() => setShowForm((v) => !v)}>
            {showForm ? "Tutup Form" : "+ Tulis Surat Baru"}
          </button>
        </div>
      </div>

      {feedback && <p className="form-feedback" style={{ marginBottom: 24 }}>{feedback}</p>}

      {showForm && (
        <form className="editorial-form" onSubmit={handleSubmit} style={{ marginBottom: 42 }}>
          <span className="mono-label accent-label">Tulis Surat &amp; Simpan ke Database</span>
          <div className="editorial-form-row">
            <select
              className="editorial-select"
              value={sender}
              onChange={(e) => setSender(e.target.value)}
            >
              <option value="Maya">Dari: Maya</option>
              <option value="Fathur">Dari: Fathur</option>
            </select>
            <select
              className="editorial-select"
              value={tone}
              onChange={(e) => setTone(e.target.value as "" | "sage" | "rain")}
            >
              <option value="">Segel: Hangat (Terakota)</option>
              <option value="sage">Segel: Lembut (Sage)</option>
              <option value="rain">Segel: Rindu (Hujan)</option>
            </select>
          </div>
          <input
            className="editorial-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Judul surat (mis. Waktu acuu kangen banget sama bubie)"
            required
          />
          <textarea
            className="editorial-textarea"
            style={{ minHeight: 140 }}
            value={bodyText}
            onChange={(e) => setBodyText(e.target.value)}
            placeholder="Tulis isi suratmu di sini… (pisahkan paragraf dengan Enter)"
            required
          />
          <input
            className="editorial-input"
            value={signature}
            onChange={(e) => setSignature(e.target.value)}
            placeholder={`Tanda tangan penutup (mis. yang selalu sayang kamuu, ${sender})`}
          />
          <div className="form-actions">
            <button
              type="button"
              className="btn-ghost"
              onClick={handleAiLetter}
              disabled={aiLoading}
            >
              {aiLoading ? "Menulis dengan DeepSeek…" : "Bantu Tulis (DeepSeek)"}
            </button>
            <button type="submit" className="btn-serif" disabled={saving}>
              {saving ? "Menyimpan…" : "Simpan Surat"}
            </button>
          </div>
        </form>
      )}

      <div className="letters-layout">
        <div className="sheet-list">
          {data.letters.map((l) => (
            <article className="stationery-sheet" key={l.id} onClick={() => openLetter(l)}>
              <div className="sheet-top">
                <span className={`wax-dot ${l.tone}`}>{l.mark}</span>
                <span className="mono-label">{l.display_date}</span>
              </div>
              <h3>{l.title}</h3>
              <p>{l.excerpt}</p>
              <span className="text-link">Buka surat →</span>
            </article>
          ))}
        </div>

        <aside className="folio-sidebar">
          <span className="mono-label accent-label">Arsip Tersegel · Time Capsule</span>
          {data.timeCapsules.map((c) => {
            const left = Math.max(
              0,
              Math.ceil((new Date(`${c.unlock_date}T00:00:00+07:00`).getTime() - now.getTime()) / 86400000)
            );
            return (
              <div className="folio-item" key={c.id}>
                <div className="mono-label">{c.display_date}</div>
                <h4>{c.title}</h4>
                <p>{c.description}</p>
                <span className="folio-timer">
                  {left === 0 ? "Sudah bisa dibuka" : `Tersegel · ${left} hari lagi`}
                </span>
              </div>
            );
          })}
        </aside>
      </div>
    </div>
  );
}
