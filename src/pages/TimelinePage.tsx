import { useArchive } from "../context/ArchiveContext";

export function TimelinePage() {
  const { data, openPlateLightbox } = useArchive();

  return (
    <div className="wrap">
      <div className="chapter-intro">
        <div>
          <span className="mono-label accent-label">Bab I · Kronik</span>
          <h1>
            Dari <em>Anon</em> Menjadi Rumah
          </h1>
        </div>
      </div>

      <div className="manuscript">
        {data.timelineChapters.map((c) => (
          <article className="ms-entry" key={c.id}>
            <div className="ms-margin">
              <span className="ms-roman">Bab {c.roman}</span>
              <span className="ms-date">{c.display_date}</span>
              <span className="ms-time">{c.display_time}</span>
              <span className={`ms-tag ${c.tone}`}>{c.tag_label}</span>
            </div>
            <div className="ms-body">
              <h2>{c.title}</h2>
              <p>{c.body}</p>
              {c.correspondence_lines && c.correspondence_lines.length > 0 && (
                <div className={`correspondence ${c.tone}`}>
                  {c.correspondence_lines.map(([who, text], i) => (
                    <div className="corr-line" key={i}>
                      <span className="corr-who">{who}</span>
                      {text}
                    </div>
                  ))}
                </div>
              )}
              {c.quote_text && (
                <div className={`correspondence ${c.tone}`}>
                  <div className="corr-line quote-only">{c.quote_text}</div>
                </div>
              )}
            </div>
            <div className="ms-plates">
              {c.plate_ids.map((pid) => {
                const p = data.chatPlates.find((item) => item.id === pid);
                if (!p) return null;
                return (
                  <div className="ms-thumb" key={pid} onClick={() => openPlateLightbox(pid)}>
                    <div className="plate-crop">
                      <img src={p.image_url} alt={p.title} className={p.crop_class} />
                    </div>
                    <div className="ms-thumb-cap">Plate {p.roman}</div>
                  </div>
                );
              })}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
