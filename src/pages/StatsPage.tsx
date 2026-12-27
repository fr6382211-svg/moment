import { useEffect, useMemo, useState } from "react";
import { useArchive } from "../context/ArchiveContext";

const MONTHLY_WA = [
  { month: "Jun*", count: 856 },
  { month: "Jul", count: 12160 },
  { month: "Agu", count: 44113 },
  { month: "Sep", count: 40419 },
  { month: "Okt", count: 47440, peak: true },
  { month: "Nov", count: 34859 },
  { month: "Des*", count: 18012 },
];

const LOVE_WORDS = [
  { word: "sayanggg / sayang", total: 42311, fathur: 38495, maya: 3816, note: "Panggilan paling nggak pernah absen setiap hari." },
  { word: "bubbeiii / bubeiii", total: 19671, fathur: 11146, maya: 8525, note: "Panggilan paling seimbang di antara kita berdua." },
  { word: "cayanggg / cayangcuuu", total: 12194, fathur: 10279, maya: 1915, note: "Versi paling manja tiap lagi kangen." },
  { word: "bobo / tidur", total: 4373, fathur: 2535, maya: 1838, note: "Pengingat lembut tiap malam sebelum merem." },
  { word: "maap / maaf", total: 2680, fathur: 1618, maya: 1062, note: "Selalu cepat saling melunak kalau ada salah paham." },
  { word: "makan / mam", total: 1872, fathur: 466, maya: 1406, note: "Maya paling rajin ngingetin acuu makan yaa~" },
  { word: "cemangat / semangat", total: 1677, fathur: 1118, maya: 559, note: "Penyemangat setia dari Tuban dan Kawali." },
  { word: "tiatiiii / hati-hati", total: 1402, fathur: 937, maya: 465, note: "Selalu nemenin pas salah satu lagi di jalan." },
  { word: "tintaku / tintacu", total: 1333, fathur: 1153, maya: 180, note: "Nama kontak paling manis di WhatsApp." },
  { word: "muachhhh", total: 1305, fathur: 1231, maya: 74, note: "Penutup wajib biar bobonya nyenyak." },
  { word: "tantik / cantik", total: 982, fathur: 944, maya: 38, note: "Cara acuu bikin pipi bubie merah." },
  { word: "kangen / rindu", total: 941, fathur: 721, maya: 220, note: "Yang selalu kalahin jarak 426,8 km." },
  { word: "makaciii", total: 340, fathur: 58, maya: 282, note: "Maya paling manis dan tulus bilang terima kasih." },
];

const PEAK_DAYS = [
  { date: "05 September 2026", count: 2262 },
  { date: "06 September 2026", count: 2213 },
  { date: "22 Oktober 2026", count: 2109 },
  { date: "14 Oktober 2026", count: 2094 },
  { date: "10 Agustus 2026", count: 2075 },
];

const PRIME_HOURS = [
  { hour: "18:00", count: 13763 },
  { hour: "19:00", count: 16005 },
  { hour: "20:00", count: 15918 },
  { hour: "21:00", count: 17575, peak: true },
  { hour: "22:00", count: 16721 },
];

type DictSort = "total" | "fathur" | "maya";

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
  const [dictSort, setDictSort] = useState<DictSort>("total");
  const wa = data.chatStats.find((s) => s.platform === "whatsapp");
  const ig = data.chatStats.find((s) => s.platform === "instagram");
  const maxMonth = Math.max(...MONTHLY_WA.map((m) => m.count));
  const maxHour = Math.max(...PRIME_HOURS.map((h) => h.count));

  const sortedWords = useMemo(() => {
    const copy = [...LOVE_WORDS];
    if (dictSort === "fathur") {
      copy.sort((a, b) => b.fathur / b.total - a.fathur / a.total);
    } else if (dictSort === "maya") {
      copy.sort((a, b) => b.maya / b.total - a.maya / a.total);
    } else {
      copy.sort((a, b) => b.total - a.total);
    }
    return copy;
  }, [dictSort]);

  return (
    <div className="wrap">
      <div className="chapter-intro">
        <div>
          <span className="mono-label accent-label">Bab III · Arsip Angka</span>
          <h1>
            Jejak <em>Kata</em> Kita
          </h1>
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

      {/* Ritme Bulanan WhatsApp (data asli dari export .txt) */}
      <div className="stats-block">
        <div className="ig-subledger-head" style={{ marginBottom: 26 }}>
          <span className="mono-label accent-label">Ritme Bulanan WhatsApp · 197.859 Pesan</span>
          <p>
            Bulan paling ramai kita ada di <strong>Oktober 2026 (47.440 pesan)</strong>.
            Catatan kecil: *Juni dihitung mulai 25 Juni &amp; *Desember sampai pagi 20 Des 2026.
          </p>
        </div>
        <div className="bar-chart-grid">
          {MONTHLY_WA.map((m) => (
            <div className="bar-col" key={m.month}>
              <span className="bar-val">{m.count.toLocaleString("id-ID")}</span>
              <div className="bar-track">
                <div
                  className={`bar-fill ${m.peak ? "peak" : ""}`}
                  style={{ height: `${Math.max(4, Math.round((m.count / maxMonth) * 100))}%` }}
                />
              </div>
              <span className={`bar-key ${m.peak ? "accent-label" : ""}`}>{m.month}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Kamus Bahasa Kita (frekuensi asli dari export WA) */}
      <div className="stats-block">
        <div className="dict-header-row">
          <div className="ig-subledger-head">
            <span className="mono-label accent-label">Kamus Bahasa Kita · Gaya Bicara Asli</span>
            <p>
              Kebiasaan paling gemas kita: manjangin huruf akhir — <em>“sayanggg”, “bubbeiii”,
              “acuuu”, “kamuuu”, “tidaaa”, “cudaaa”, “yagiii”, “iyaaaa”, “muachhhh”, “tiatiiii”</em>.
              Pesan paling terakhir pagi 20 Desember 08:01:{" "}
              <em>“muachhhh · tiatiiiiii yaaaaa sayangggggg tintacuuuuuuu · haveee funnn cayangggcuu”</em>.
            </p>
          </div>
          <div className="filter-tabs dict-sort-tabs" aria-label="Urutkan kamus bahasa">
            <button
              type="button"
              className={`filter-tab ${dictSort === "total" ? "active" : ""}`}
              onClick={() => setDictSort("total")}
            >
              Terbanyak
            </button>
            <button
              type="button"
              className={`filter-tab ${dictSort === "fathur" ? "active" : ""}`}
              onClick={() => setDictSort("fathur")}
            >
              Khas Fathur
            </button>
            <button
              type="button"
              className={`filter-tab ${dictSort === "maya" ? "active" : ""}`}
              onClick={() => setDictSort("maya")}
            >
              Khas Maya
            </button>
          </div>
        </div>
        <div className="dict-grid">
          {sortedWords.map((w) => {
            const fathurPct = Math.round((w.fathur / w.total) * 100);
            const mayaPct = 100 - fathurPct;
            return (
              <div className="dict-card" key={w.word}>
                <div className="dict-top">
                  <span className="dict-word">{w.word}</span>
                  <span className="dict-total">{w.total.toLocaleString("id-ID")}×</span>
                </div>
                <div className="dict-ratio-bar" title={`Fathur ${fathurPct}% · Maya ${mayaPct}%`}>
                  <span className="dict-ratio-fathur" style={{ width: `${fathurPct}%` }} />
                  <span className="dict-ratio-maya" style={{ width: `${mayaPct}%` }} />
                </div>
                <div className="dict-split">
                  <span>Fathur: {w.fathur.toLocaleString("id-ID")}× ({fathurPct}%)</span>
                  <span>Maya: {w.maya.toLocaleString("id-ID")}× ({mayaPct}%)</span>
                </div>
                <p className="dict-note">{w.note}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Jam Primetime & 5 Hari Teramai */}
      <div className="ig-subledger">
        <div className="ig-subledger-head">
          <span className="mono-label accent-label">Jam Primetime &amp; 5 Hari Teramai</span>
          <p>
            Waktu paling ramai kita ngobrol selalu malam hari antara pukul <strong>18:00–22:59 WIB</strong>,
            dengan puncak di jam <strong>21:00 (17.575 pesan)</strong>.
          </p>
          <div className="prime-hours">
            {PRIME_HOURS.map((h) => (
              <div className="ph-row" key={h.hour}>
                <span className="mono-label">{h.hour}</span>
                <div className="ph-track">
                  <div
                    className={`ph-fill ${h.peak ? "peak" : ""}`}
                    style={{ width: `${Math.round((h.count / maxHour) * 100)}%` }}
                  />
                </div>
                <span className="ph-val">{h.count.toLocaleString("id-ID")}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="ig-table">
          {PEAK_DAYS.map((d, i) => (
            <div className="ig-row" key={d.date}>
              <span className="ig-row-key">Puncak #{i + 1}</span>
              <span className="ig-row-val">
                {d.date} <em>({d.count.toLocaleString("id-ID")} pesan dalam sehari)</em>
              </span>
            </div>
          ))}
        </div>
      </div>

      {wa && (
        <div className="ig-subledger">
          <div className="ig-subledger-head">
            <span className="mono-label accent-label">Rincian Arsip WhatsApp</span>
            <p>Seratus tujuh puluh sembilan hari tanpa satu pun hari acuu sanggup tidaaa nyariin kamuuu.</p>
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
            <p>Tempat favorit acuu buat kirim Reels lucu, lihat Story tantik kamuuu, dan tetap nyariin kamuuu di sela hari.</p>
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
