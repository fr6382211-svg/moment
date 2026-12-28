import { useEffect, useRef, useState } from "react";
import { useMusic } from "../context/MusicContext";
import { useDeviceMode } from "../hooks/useDeviceMode";

const OPENING_PARAGRAPHS: { text: string; emphasize?: boolean; closing?: boolean }[] = [
  {
    text: "sayangggkuuu cintakuuu cantikkuu, bacaa yaaa sayanggg",
  },
  {
    text: "sebelumnya aku ingin minta maafff banyaaakkk bangettt sama sayangggkuuu atas semua sikap aku semalem, aku benerbenerr minta maaf yaaaa sayanggg. aku tahu semalam aku banyak salah sama kamuu cintaaa, dan aku juga sadar kalau sikap aku semalam malah membuat sayangggkuuu kesal, kecewa, merasa terganggu, bahkan sampai menangis karena aku maaf yaa sayanggg",
  },
  {
    text: "sayanggg, semalam aku agakk sedih. aku juga sudah bilangg ke sayangggkuuu kalau aku ngerasaa ada sesuatu yang hilang gituu, tetapi akunyaa sendiri tidak tahu apa yang membuat aku merasa begitu. aku cuma ingin cerita, ingin bercerita apa yang sedang aku rasakan saat itu ke sayangggku, dan ingin confide sama kamunyaa cintaaa setelah selesai pengajian, itu juga menjadi salah satu alasan aku tungguin kamunyaa sayangggku",
  },
  {
    text: "makanya dari awal aku sudah tanya apaaa kita boleh call pass pengajian selesaii dan beress semuanyaaa dan sayang bilang ayo, aku senang sekalii sayanggg. aku jadi tungguinn kamunyaaa sampai selesai semua sayangg, sampaii beress semuaa. aku tauu kamuuu pulang sampaii malam, dan melakukan hal-hal lainnya, seperti biasanyaa. aku tungguin semuanya, sayanggg. bahkan aku sempat kebobohan, tapii aku bangun lagi karena ingat kalau aku sedang menunggu kamuuu",
  },
  {
    text: "namun, ketika sayangggkuuu sudah sudaa pulangg dan beress semuaa dan ternyata ingin menonton sena, aku malah bersikap seperti itu, jadi rewel, bawel, spam chatt, spam call, bahkan sampai melakukan hal-hal yang seharusnya tidak perlu aku lakukan ke kamunyaa cintaa",
  },
  {
    text: "maaaffff ya sayangggg.",
  },
  {
    text: "akuu benar-benar minta maaf karena belumm bisa memahami keadaan kamuuu saat itu. akuu juga tidak tahu kalau ternyata ingin menonton samaa mama. seharusnya aku bisa lebih mengerti dan tidak langsung terbawa perasaan sendiri",
  },
  {
    text: "aku sadar bahwa aku egois, sayanggg. aku terlalu fokus dengan keinginanku untuk bercerita dann call samaa kamunyaaa, sampai lupa kalau sayangg juga punya waktu sendiri. aku ingin ditemani, tetapi aku malah membuat cintaakuu merasa tidak nyaman. aku ingin didengarkan, tetapi aku justru tidak mendengarkan keinginan kamunyaaa sayanggg",
  },
  {
    text: "aku tidaaa ingin menjadikan kesedihan aku sebagai alasan untuk membenarkan semua sikapku semalam",
  },
  {
    text: "aku minta maaf kalau selama ini aku sering terlalu rewel, terlalu banyak spamm kamunyaaa sayangggkuuu, atau terkadang kurang mengendalikan perasaan aku sendirii aku tidak ingin cintaa merasa capek menghadapi sifat aku dan tidak ingin sayangg merasa setiap kali ingin melakukan sesuatu harus risihh kayak begituu lagii",
  },
  {
    text: "sayanggg, kamunyaaa boleh kok punya waktu sendiri. sayangg haruss menonton bersama mama, istirahat, quality time yang kamuu suka, dan boleh melakukan hal-hal yang membuat sayanggg bahagia. aku tidak ingin posesiff sayangg.",
  },
  {
    text: "aku ingin kita hari-harinya saling manja, saling happy dengan kitanyaa masing-masing, saling mendukung kesibukan satu sama lain, dan tetap saling menyayangi tanpa harus merasa terbebani, dan saling ngabarin satu sama lain",
  },
  {
    text: "kalau aku sedang sedih, aku akan belajar menyampaikannya dengan lebih baik lagii yaa sayangg, kalau sayangggkuuu sedang sibuk, aku akan belajar menunggu dengann lebii baik lagii dan kalau cintaaa sedang ingin waktu sendiri, aku akan berusaha memhamii kamunyaaa sayanggg",
  },
  {
    text: "aku tidak ingin hanya cumaaa maaff maaf hari ini, lalu besok mengulangi kesalahan yang sama lagii sayanggg, akuu nyesell bangett semalemm. aku ingin benar-benar memperbaiki sikap aku, sayanggg",
  },
  {
    text: "maafff yaaaa cintakuuu, ayankk jadiii menangisss karena sikap aku, maafff karena aku belum bisa menjadi seseorang yang cukup dewasa dalam menghadapi perasaannya sendiri",
  },
  {
    text: "aku sayanggg bangettt sama sayangggkuuu, dan justru karena itu aku ingin belajar memperlakukan sayangkuuu dengan lebih baik lagii dann lagii",
  },
  {
    text: "maaaciii karena selama ini sudah banyak memberikan aku waktu, perhatian, dan kasih sayang. aku masiii punya banyak kekurangan, masih sering salah, masih seringg bangett buatt kamunyaa sebell, tapiii aku ingin terus belajar memperbaiki semuanya, sayangggquu",
  },
  {
    text: "sekali lagi, maaafkan akuuu ya sayangggkuuuu.",
  },
  {
    text: "aku ingin kita tetap happyy satu sama lainn, tetap teruss saling memahami, tetap saling menyayangi, dan tetap bisa menikmati hari-hari kita tanpa harus saling menyakiti karena hal-hal yang sebenarnya bisa kita komunikasikan dengan baik",
  },
  {
    text: "aku tidak ingin hanya menjadi seseorang yang selalu bilang sayang, cintaaa, dll kepada kamuu. aku ingin menjadi seseorang yang bisa membuat cintaaa benar-benar merasakan disayangi dan dicintaii melalui sikap aku",
    emphasize: true,
  },
  {
    text: "i love youuu, sayangggkuuuu. ❤️",
    closing: true,
  },
];

interface OpeningLetterModalProps {
  onComplete: () => void;
}

export function OpeningLetterModal({ onComplete }: OpeningLetterModalProps) {
  const { tracks, trackIndex, currentTrack, isPlaying, togglePlay, startPlaying, selectTrack, nextTrack } =
    useMusic();
  const { isMobile } = useDeviceMode();
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const autoTriedRef = useRef(false);

  const [progress, setProgress] = useState(0);
  const [hasReadFull, setHasReadFull] = useState(false);
  const [nudge, setNudge] = useState(false);
  const [closing, setClosing] = useState(false);

  // Lock background page scrolling while mandatory opening letter is open
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Try gentle music autoplay on mount; if browser blocks, start on first tap inside letter
  useEffect(() => {
    if (!autoTriedRef.current && !isPlaying) {
      autoTriedRef.current = true;
      startPlaying();
    }
  }, [isPlaying, startPlaying]);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 12) {
      setProgress(100);
      setHasReadFull(true);
      return;
    }
    const pct = Math.min(100, Math.max(0, Math.round((el.scrollTop / maxScroll) * 100)));
    setProgress(pct);
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 28) {
      setHasReadFull(true);
    }
  };

  const handleBackdropTap = () => {
    if (!hasReadFull) {
      setNudge(true);
      window.setTimeout(() => setNudge(false), 620);
    }
  };

  const handleContinue = () => {
    if (!hasReadFull) {
      setNudge(true);
      window.setTimeout(() => setNudge(false), 620);
      return;
    }
    setClosing(true);
    window.setTimeout(() => {
      onComplete();
    }, 460);
  };

  return (
    <div
      className={`opening-letter-backdrop ${isMobile ? "is-mobile-focus" : ""} ${closing ? "is-closing" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="opening-letter-title"
      onClick={handleBackdropTap}
    >
      {!isMobile && (
        <div className="opening-sparkles" aria-hidden="true">
          <span className="os-dot d1">✦</span>
          <span className="os-dot d2">♥</span>
          <span className="os-dot d3">✦</span>
          <span className="os-dot d4">♡</span>
          <span className="os-dot d5">✦</span>
        </div>
      )}

      <div
        className={`opening-letter-card ${isMobile ? "is-mobile-focus" : ""} ${nudge ? "is-nudging" : ""} ${closing ? "is-closing" : ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="ol-progress-track" aria-hidden="true">
          <div className="ol-progress-fill" style={{ width: `${progress}%` }} />
        </div>

        <header className="ol-header">
          {isMobile ? (
            <div className="ol-mobile-bar">
              <h2 id="opening-letter-title" className="ol-mobile-title">
                Untuk Sayangggkuuu
              </h2>
              <div className="ol-mobile-audio">
                <button
                  type="button"
                  className={`ol-mini-audio-btn ${isPlaying ? "playing" : ""}`}
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Jeda lagu" : "Putar lagu"}
                  title={`Lagu ${currentTrack.number}: ${currentTrack.title}`}
                >
                  {isPlaying ? "❚❚" : "▶"} ♪{currentTrack.number}
                </button>
                <button
                  type="button"
                  className="ol-mini-next-btn"
                  onClick={nextTrack}
                  aria-label="Ganti lagu"
                  title="Ganti ke lagu berikutnya"
                >
                  ↻
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="ol-header-top">
                <span className="ol-seal" aria-hidden="true">F&amp;M</span>
                <div className="ol-title-group">
                  <span className="mono-label accent-label">Surat Untuk Maya · Baca Pelan-Pelan</span>
                  <h2 id="opening-letter-title">Untuk Sayangggkuuu, Cintakuuu</h2>
                </div>
              </div>

              <div className="ol-music-bar">
                <button
                  type="button"
                  className={`ol-music-btn ${isPlaying ? "playing" : ""}`}
                  onClick={togglePlay}
                >
                  <span className="ol-eq" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>
                    {isPlaying ? "Jeda" : "Putar"} · Lagu {currentTrack.number}: {currentTrack.title}
                  </span>
                </button>
                <div className="ol-track-pills">
                  {tracks.map((t, idx) => (
                    <button
                      key={t.id}
                      type="button"
                      className={`ol-track-chip ${idx === trackIndex ? "active" : ""}`}
                      onClick={() => selectTrack(idx, true)}
                    >
                      Lagu {t.number} · {t.title}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </header>

        <div
          ref={scrollRef}
          className="ol-scroll-body"
          onScroll={handleScroll}
          tabIndex={0}
          aria-label="Isi surat untuk Maya"
        >
          <div className="ol-paper-inner">
            {OPENING_PARAGRAPHS.map((p, idx) => (
              <p
                key={idx}
                className={`ol-para ${p.emphasize ? "is-emphasize" : ""} ${p.closing ? "is-closing-line" : ""}`}
                style={{ animationDelay: `${Math.min(idx * 45, 550)}ms` }}
              >
                {p.text}
              </p>
            ))}
            <div className="ol-end-ornament" aria-hidden="true">
              <span />
              <i>♥</i>
              <span />
            </div>
          </div>
        </div>

        <footer className="ol-footer">
          <div className="ol-status-text">
            {hasReadFull ? (
              <span className="ol-ready-note">
                {isMobile ? "✦ Sudah terbaca semua" : "✦ Terima kasih sudah membaca sampai akhir, sayanggg."}
              </span>
            ) : (
              <span className={`ol-lock-note ${nudge ? "is-warn" : ""}`}>
                {isMobile
                  ? `Baca sampai akhir (${progress}%)`
                  : `Baca sampai akhir surat dulu yaa (${progress}%) — belum bisa dilewati ↓`}
              </span>
            )}
          </div>
          <button
            type="button"
            className={`ol-continue-btn ${hasReadFull ? "is-unlocked" : "is-locked"}`}
            onClick={handleContinue}
            aria-disabled={!hasReadFull}
          >
            {hasReadFull ? "Masuk ♥" : isMobile ? "Gulir ↓" : "Gulir Sampai Selesai ↓"}
          </button>
        </footer>
      </div>
    </div>
  );
}
