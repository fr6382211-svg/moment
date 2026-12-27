import { useMemo, useState } from "react";
import { useArchive } from "../context/ArchiveContext";

const FILTERS = [
  { key: "semua", label: "Semua (117)" },
  { key: "chat", label: "Chat (8)" },
  { key: "agustus", label: "22 Agu (11)" },
  { key: "september", label: "06 Sep (29)" },
  { key: "pilihan", label: "Pilihan (20)" },
  { key: "desember", label: "20 Des (49)" },
];

const HEADINGS: Record<string, [string, string, string]> = {
  semua: ["109 Foto ", "Favorit", " Kita"],
  agustus: ["11 Potret ", "22 Agustus", ""],
  september: ["29 Potret ", "06 September", ""],
  pilihan: ["20 Foto ", "Pilihan", " Kita"],
  desember: ["49 Momen ", "20 Desember", ""],
};

export function GalleryPage() {
  const { data, openPlateLightbox, openPhotoLightbox } = useArchive();
  const [filter, setFilter] = useState("semua");
  const [search, setSearch] = useState("");

  const q = search.trim().toLowerCase();
  const showChat = filter === "semua" || filter === "chat";
  const showPhotos = filter !== "chat";

  const filteredPlates = useMemo(() => {
    if (!q) return data.chatPlates;
    return data.chatPlates.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.display_date.toLowerCase().includes(q) ||
        p.story.toLowerCase().includes(q)
    );
  }, [data.chatPlates, q]);

  const photoList = useMemo(() => {
    const base =
      filter === "semua" ? data.photos : data.photos.filter((p) => p.category === filter);
    if (!q) return base;
    return base.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.display_date.toLowerCase().includes(q) ||
        p.story.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q)
    );
  }, [data.photos, filter, q]);

  const heading = HEADINGS[filter] ?? HEADINGS.semua;

  const handleStartSlideshow = () => {
    if (photoList.length > 0) {
      openPhotoLightbox(photoList[0].id, photoList, true);
    } else if (filteredPlates.length > 0) {
      openPlateLightbox(filteredPlates[0].id);
    }
  };

  const handleRandomFrame = () => {
    if (photoList.length > 0) {
      const pick = photoList[Math.floor(Math.random() * photoList.length)];
      openPhotoLightbox(pick.id, photoList, false);
    } else if (filteredPlates.length > 0) {
      const pick = filteredPlates[Math.floor(Math.random() * filteredPlates.length)];
      openPlateLightbox(pick.id);
    }
  };

  return (
    <div className="wrap">
      <div className="chapter-intro">
        <div>
          <span className="mono-label accent-label">Bab II · Arsip Visual</span>
          <h1>
            {data.chatPlates.length + data.photos.length} <em>Bingkai</em> Kenangan
          </h1>
        </div>
        <div className="chapter-intro-right">
          <p>
            Delapan tangkapan layar arsip obrolan plus 109 foto cantik dan manis dari empat koleksi
            kesayangan acuu—semuanya rapi tanpa nama bawaan WhatsApp.
          </p>
          <div className="filter-tabs">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                className={`filter-tab ${filter === f.key ? "active" : ""}`}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="gallery-tools-bar">
        <div className="gallery-search-wrap">
          <input
            type="search"
            className="editorial-input gallery-search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari judul foto, tanggal, atau cerita kenangan…"
            aria-label="Cari bingkai kenangan"
          />
          {search && (
            <button
              type="button"
              className="gallery-search-clear"
              onClick={() => setSearch("")}
              aria-label="Hapus pencarian"
            >
              ×
            </button>
          )}
        </div>
        <div className="gallery-tools-actions">
          <button
            type="button"
            className="btn-ghost"
            onClick={handleRandomFrame}
            disabled={photoList.length === 0 && filteredPlates.length === 0}
          >
            ↻ Acak Bingkai
          </button>
          <button
            type="button"
            className="btn-serif"
            onClick={handleStartSlideshow}
            disabled={photoList.length === 0 && filteredPlates.length === 0}
          >
            ▶ Mulai Slideshow
          </button>
        </div>
      </div>

      {showChat && filteredPlates.length > 0 && (
        <div className="exhibition-grid">
          {filteredPlates.map((p) => (
            <figure className="ex-item" key={p.id} onClick={() => openPlateLightbox(p.id)}>
              <div className="plate-frame">
                <div className="plate-crop">
                  <img src={p.image_url} alt={p.title} className={p.crop_class} loading="lazy" />
                  <div className="plate-hover-veil">
                    <span>Buka Cerita →</span>
                  </div>
                </div>
              </div>
              <figcaption className="ex-caption">
                <div className="ex-caption-top">
                  <span className="ex-roman">Plate {p.roman}</span>
                  <span className="ex-date">{p.display_date}</span>
                </div>
                <div className="ex-title">{p.title}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {showPhotos && (
        <div>
          <div className="gallery-divider">
            <div>
              <span className="mono-label accent-label">
                Koleksi Potret Pribadi{q ? ` · ${photoList.length} cocok` : ""}
              </span>
              <h2>
                {heading[0]}
                <em>{heading[1]}</em>
                {heading[2]}
              </h2>
            </div>
            <p>
              Klik bingkai mana saja untuk membuka ukuran penuh atau tekan tombol{" "}
              <em>Mulai Slideshow</em> buat menikmati kenangan otomatis.
            </p>
          </div>
          {photoList.length === 0 ? (
            <div className="empty-archive-note">
              Belum ada bingkai yang cocok dengan kata <em>“{search}”</em>. Coba kata lain yaa~
            </div>
          ) : (
            <div className="koleksi-grid">
              {photoList.map((p) => (
                <figure
                  className="kol-item"
                  key={p.id}
                  onClick={() => openPhotoLightbox(p.id, photoList)}
                >
                  <div className="plate-frame">
                    <div className="plate-crop">
                      <img src={p.image_url} alt={p.title} loading="lazy" />
                      <div className="plate-hover-veil">
                        <span>{p.code}</span>
                      </div>
                    </div>
                  </div>
                  <figcaption className="kol-cap">
                    <span>{p.title}</span>
                    <span>{p.display_date.replace(" 2026", "")}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
