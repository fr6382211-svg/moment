import { FormEvent, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useArchive } from "../context/ArchiveContext";
import { generateWithDeepSeek } from "../lib/aiApi";

function useDuration(originIso: string) {
  const [d, setD] = useState({ y: "00", mo: "00", da: "00", h: "00", mi: "00", s: "00" });
  useEffect(() => {
    const origin = new Date(originIso);
    const tick = () => {
      const now = new Date();
      if (now < origin) return;
      let y = now.getFullYear() - origin.getFullYear();
      let mo = now.getMonth() - origin.getMonth();
      let da = now.getDate() - origin.getDate();
      let h = now.getHours() - origin.getHours();
      let mi = now.getMinutes() - origin.getMinutes();
      let s = now.getSeconds() - origin.getSeconds();
      if (s < 0) { s += 60; mi--; }
      if (mi < 0) { mi += 60; h--; }
      if (h < 0) { h += 24; da--; }
      if (da < 0) { da += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); mo--; }
      if (mo < 0) { mo += 12; y--; }
      setD({
        y: String(y).padStart(2, "0"),
        mo: String(mo).padStart(2, "0"),
        da: String(da).padStart(2, "0"),
        h: String(h).padStart(2, "0"),
        mi: String(mi).padStart(2, "0"),
        s: String(s).padStart(2, "0"),
      });
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [originIso]);
  return d;
}

export function HomePage() {
  const { data, openPlateLightbox, openLetterById, openIntro, addWish } = useArchive();
  const dur = useDuration(data.siteConfig.origin_timestamp);
  const [showWishForm, setShowWishForm] = useState(false);
  const [wishAuthor, setWishAuthor] = useState("Maya");
  const [wishLabel, setWishLabel] = useState("Catatan Manja");
  const [wishMsg, setWishMsg] = useState("");
  const [wishSaving, setWishSaving] = useState(false);
  const [wishAiLoading, setWishAiLoading] = useState(false);
  const [wishNote, setWishNote] = useState("");

  const handleAiWish = async () => {
    setWishAiLoading(true);
    setWishNote("");
    try {
      const res = await generateWithDeepSeek({
        mode: "wish",
        author: wishAuthor.trim() || "Fathur",
        topic: wishLabel.trim() || "pelukan hangat dari jauh",
      });
      if (res.ok && res.result) {
        setWishMsg(res.result);
        setWishNote(`Draf ucapan dibuat dengan DeepSeek (${res.model ?? "deepseek-chat"}).`);
      } else {
        setWishNote(res.error ?? "Gagal menyusun ucapan.");
      }
    } finally {
      setWishAiLoading(false);
    }
  };

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("in-view");
        });
      },
      { threshold: 0.14 }
    );
    document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [data.wishes.length]);

  const handleWishSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (wishMsg.trim().length < 3) return;
    setWishSaving(true);
    try {
      await addWish({
        label: wishLabel.trim() || "Catatan Hangat",
        message: `“${wishMsg.trim().replace(/^[“"]|[”"]$/g, "")}”`,
        author: wishAuthor.trim() || "Maya",
      });
      setWishMsg("");
      setShowWishForm(false);
      setWishNote(
        data.source === "local"
          ? "Tersimpan sementara di browser — begitu SQL Supabase aktif, otomatis masuk database!"
          : "Udah tersimpan rapi di database kita yaa, sayanggg."
      );
    } finally {
      setWishSaving(false);
    }
  };

  return (
    <div className="wrap">
      {/* 1. SAMPUL */}
      <div className="cover-spread">
        <div className="hero-stagger">
          <span className="mono-label accent-label cover-eyebrow">
            {data.siteConfig.hero_eyebrow}
          </span>
          <h1 className="cover-title">
            {data.siteConfig.partner_one_name}
            <br />
            <em>&amp;</em> {data.siteConfig.partner_two_name}
          </h1>
          <p className="cover-epigraph">{data.siteConfig.hero_epigraph}</p>
          <div className="duration-line draw-line">
            <span className="mono-label duration-caption">
              {data.siteConfig.counter_caption}
            </span>
            <div className="duration-units">
              <div><span className="d-val">{dur.y}</span><span className="d-key">Tahun</span></div>
              <div><span className="d-val">{dur.mo}</span><span className="d-key">Bulan</span></div>
              <div><span className="d-val">{dur.da}</span><span className="d-key">Hari</span></div>
              <div><span className="d-val">{dur.h}</span><span className="d-key">Jam</span></div>
              <div><span className="d-val">{dur.mi}</span><span className="d-key">Menit</span></div>
              <div><span className="d-val">{dur.s}</span><span className="d-key">Detik</span></div>
            </div>
          </div>
          <div className="cover-actions">
            <button type="button" className="btn-serif" onClick={openIntro}>
              Putar Film Pembuka
            </button>
            <Link to="/cerita" className="text-link">
              Buka Dua Rumah →
            </Link>
          </div>
        </div>

        <div className="cover-plates">
          <div className="plate-frame cover-plate-main" onClick={() => openPlateLightbox(1)}>
            <div className="plate-meta-line">
              <span>Plate II — princesss zhra</span>
              <span className="mono-label">20:52</span>
            </div>
            <div className="plate-crop">
              <img src="/assets/02-telegram-za.jpg" alt="Plate II — Telegram za" className="crop-tele" />
            </div>
          </div>
          <div className="plate-frame cover-plate-sub" onClick={() => openPlateLightbox(0)}>
            <div className="plate-crop">
              <img src="/assets/01-anon-telegram.jpg" alt="Plate I — Anonymous Chat" className="crop-anon" />
            </div>
            <div className="plate-meta-line">
              <span>Plate I</span>
              <span className="mono-label">18:55</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. PERJALANAN KITA */}
      <section className="home-section reveal">
        <div className="section-eyebrow-row">
          <div>
            <span className="mono-label accent-label">Perjalanan Kita</span>
            <h2>
              Dari <em>Anon</em> Hingga Hari Ini
            </h2>
          </div>
          <Link to="/linimasa" className="text-link">
            Baca 8 babak lengkap →
          </Link>
        </div>
        <div className="journey-strip">
          <div className="journey-step" onClick={() => openPlateLightbox(0)}>
            <span className="j-roman">I</span>
            <span className="j-date">02 Juni · 18:55</span>
            <h3>Anon @chatbot</h3>
            <p>Dua kata lucu “co” dan “cewe”, usia 18 dan 20, eh si berondong baik hati ini malah jatuh sayang beneran.</p>
          </div>
          <div className="journey-step" onClick={() => openPlateLightbox(1)}>
            <span className="j-roman">II</span>
            <span className="j-date">02 Juni · 20:52</span>
            <h3>Telegram “za”</h3>
            <p>Nggak tahan lama-lama ngobrol tanpa nama, langsung nyari kamuu biar bisa panggil “princesss zhra~”.</p>
          </div>
          <div className="journey-step" onClick={() => openPlateLightbox(2)}>
            <span className="j-roman">III</span>
            <span className="j-date">25 Juni · 18:00</span>
            <h3>WhatsApp “tintakuuuu”</h3>
            <p>Rumah ternyaman buat 197.859 pesan kita—179 hari berturut-turut acuu nggak pernah tega absen nyariin bubie.</p>
          </div>
          <Link to="/peta" className="journey-step" style={{ textDecoration: "none", color: "inherit" }}>
            <span className="j-roman">IV</span>
            <span className="j-date">Tiga Kota</span>
            <h3>Rindu yang Nempel</h3>
            <p>Tasikmalaya, Kawali (Ciamis), sampai Tuban—jauh di peta sih, tapi hati acuu nempelnya tetap ke kamuu.</p>
          </Link>
        </div>
      </section>

      {/* 3. UCAPAN-UCAPAN */}
      <section className="home-section reveal">
        <div className="section-eyebrow-row">
          <div>
            <span className="mono-label accent-label">Ucapan-Ucapan</span>
            <h2>
              Kata yang <em>Tinggal</em> di Hati
            </h2>
          </div>
          <div style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center" }}>
            <button className="btn-ghost" onClick={() => setShowWishForm((v) => !v)}>
              {showWishForm ? "Tutup Form" : "+ Titip Ucapan"}
            </button>
            <Link to="/surat" className="text-link">
              Buka semua surat →
            </Link>
          </div>
        </div>

        <div className="wishes-grid">
          {data.wishes.map((w) => (
            <article
              key={w.id}
              className="wish-card"
              onClick={() => {
                if (w.linked_letter_id) openLetterById(w.linked_letter_id);
                else if (typeof w.linked_plate_id === "number") openPlateLightbox(w.linked_plate_id);
              }}
            >
              <span className="mono-label accent-label">{w.label}</span>
              <p className="wish-text">{w.message}</p>
              <span className="wish-attr">{w.author}</span>
            </article>
          ))}
        </div>

        {wishNote && <p className="form-feedback" style={{ marginTop: 18 }}>{wishNote}</p>}

        {showWishForm && (
          <form className="editorial-form" onSubmit={handleWishSubmit}>
            <span className="mono-label accent-label">Titip Ucapan Baru ke Database</span>
            <div className="editorial-form-row">
              <input
                className="editorial-input"
                value={wishAuthor}
                onChange={(e) => setWishAuthor(e.target.value)}
                placeholder="Dari siapa (mis. Maya)"
              />
              <input
                className="editorial-input"
                value={wishLabel}
                onChange={(e) => setWishLabel(e.target.value)}
                placeholder="Label kecil (mis. Malam Kangen)"
              />
            </div>
            <textarea
              className="editorial-textarea"
              value={wishMsg}
              onChange={(e) => setWishMsg(e.target.value)}
              placeholder="Tulis kata-kata hangat atau manja buat disimpan di Beranda…"
              required
            />
            <div className="form-actions">
              <button
                type="button"
                className="btn-ghost"
                onClick={handleAiWish}
                disabled={wishAiLoading}
              >
                {wishAiLoading ? "Menyusun dengan DeepSeek…" : "Bantu Susun (DeepSeek)"}
              </button>
              <button type="submit" className="btn-serif" disabled={wishSaving}>
                {wishSaving ? "Menyimpan…" : "Simpan Ucapan"}
              </button>
            </div>
          </form>
        )}
      </section>

      {/* 4. PUISI */}
      <section className="poem-section">
        <div className="poem-wrap">
          <div className="poem-rule reveal" />
          <h2 className="poem-title reveal">{data.siteConfig.poem_title}</h2>
          <span className="mono-label poem-subtitle reveal">
            {data.siteConfig.poem_subtitle}
          </span>
          <div className="poem-stanzas">
            {data.siteConfig.poem_stanzas.map((stanza, si) => (
              <p
                key={si}
                className={`stanza reveal ${si === data.siteConfig.poem_stanzas.length - 1 ? "em-stanza" : ""}`}
              >
                {stanza.map((line, li) => (
                  <span key={li}>
                    {line}
                    {li < stanza.length - 1 && <br />}
                  </span>
                ))}
              </p>
            ))}
          </div>
          <div className="poem-signature reveal">{data.siteConfig.poem_signature}</div>
        </div>
      </section>

      {/* QUIET DIRECTORY */}
      <div className="quiet-directory reveal">
        <span className="mono-label">Pojok Kecil Lainnya</span>
        <div className="quiet-links">
          <Link to="/cerita" className="text-link">Animasi Dua Rumah →</Link>
          <Link to="/arsip" className="text-link">Arsip 117 Bingkai →</Link>
          <Link to="/statistik" className="text-link">Statistik 208.718 Pesan →</Link>
          <Link to="/deep-talk" className="text-link">16 Pertanyaan Deep Talk →</Link>
          <Link to="/peta" className="text-link">Peta Jarak Kita →</Link>
          <Link to="/surat" className="text-link">Surat Untuk Bubie →</Link>
        </div>
      </div>
    </div>
  );
}
