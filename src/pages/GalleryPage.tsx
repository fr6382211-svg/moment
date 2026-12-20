import { useState } from "react";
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

  const showChat = filter === "semua" || filter === "chat";
  const showPhotos = filter !== "chat";
  const photoList =
    filter === "semua" ? data.photos : data.photos.filter((p) => p.category === filter);
  const heading = HEADINGS[filter] ?? HEADINGS.semua;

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

      {showChat && (
        <div className="exhibition-grid">
          {data.chatPlates.map((p) => (
            <figure className="ex-item" key={p.id} onClick={() => openPlateLightbox(p.id)}>
              <div className="plate-frame">
                <div className="plate-crop">
                  <img src={p.image_url} alt={p.title} className={p.crop_class} loading="lazy" />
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
              <span className="mono-label accent-label">Koleksi Potret Pribadi</span>
              <h2>
                {heading[0]}
                <em>{heading[1]}</em>
                {heading[2]}
              </h2>
            </div>
            <p>
              Klik bingkai mana saja untuk membuka ukuran penuh atau tekan tombol{" "}
              <em>Slideshow</em> di dalam tampilan pameran.
            </p>
          </div>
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
                  </div>
                </div>
                <figcaption className="kol-cap">
                  <span>{p.title}</span>
                  <span>{p.display_date.replace(" 2026", "")}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
