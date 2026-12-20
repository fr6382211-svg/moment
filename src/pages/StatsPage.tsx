import { useEffect, useState } from "react";
import { useArchive } from "../context/ArchiveContext";

function AnimatedNumber({ target }: { target: number }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const dur = 950;
    let raf = 0;
    const frame = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return <>{val.toLocaleString("id-ID")}</>;
}

export function StatsPage() {
  const { data } = useArchive();
  const wa = data.chatStats.find((s) => s.platform === "whatsapp");
  const ig = data.chatStats.find((s) => s.platform === "instagram");

  return (
    <div className="wrap">
      <div className="chapter-intro">
        <div>
          <span className="mono-label accent-label">Bab III · Arsip Angka</span>
          <h1>
            Jejak <em>Kata</em> Kita
          </h1>
        </div>
        <div className="chapter-intro-right">
          <p>
            Segini banyaknya kata-kata manja dan rindu yang kita simpan bareng—dari WhatsApp,
            Telegram, sampai Instagram—tanpa pernah bosan sedikit pun.
          </p>
        </div>
      </div>

      <div className="colophon-grid">
        {data.chatStats.map((stat) => (
          <div className="colophon-item" key={stat.platform}>
            <div className={`colophon-num ${stat.platform === "whatsapp" ? "accent" : ""}`}>
              <AnimatedNumber target={stat.total_messages} />
            </div>
            <span className="mono-label colophon-title">{stat.display_label}</span>
            <p className="colophon-desc">{stat.summary_note}</p>
          </div>
        ))}
      </div>

      {wa && (
        <div className="ig-subledger">
          <div className="ig-subledger-head">
            <span className="mono-label accent-label">Rincian Arsip WhatsApp</span>
            <p>Seratus tujuh puluh sembilan hari tanpa satu pun hari acuu sanggup nggak nyariin kamuu.</p>
          </div>
          <div className="ig-table">
            {wa.detail_rows.map((r, i) => (
              <div className="ig-row" key={i}>
                <span className="ig-row-key">{r.key}</span>
                <span className="ig-row-val">
                  {r.value}
                  {r.em && <em>{r.em}</em>}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {ig && (
        <div className="ig-subledger">
          <div className="ig-subledger-head">
            <span className="mono-label accent-label">Rincian Arsip Instagram</span>
            <p>Tempat favorit acuu buat kirim Reels lucu, lihat Story cantik kamuu, dan tetap nyariin kamuu di sela hari.</p>
          </div>
          <div className="ig-table">
            {ig.detail_rows.map((r, i) => (
              <div className="ig-row" key={i}>
                <span className="ig-row-key">{r.key}</span>
                <span className="ig-row-val">
                  {r.value}
                  {r.em && <em>{r.em}</em>}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
