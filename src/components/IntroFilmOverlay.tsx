import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CLOSING_CREDITS_MS,
  INTERTITLE_MS,
  OPENING_TITLE_MS,
  STORY_SCENES,
  TOTAL_FILM_DURATION_MS,
} from "../data/storyScenes";
import { useMusic } from "../context/MusicContext";
import { DualHomeStage } from "./DualHomeStage";

type FilmPhase = "opening" | "intertitle" | "scene" | "credits";

interface IntroFilmOverlayProps {
  onClose: () => void;
}

function formatTime(ms: number): string {
  const sec = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function IntroFilmOverlay({ onClose }: IntroFilmOverlayProps) {
  const { isPlaying: musicOn, currentTrack, mode: musicMode, togglePlay: toggleMusic, nextTrack } = useMusic();
  const [phase, setPhase] = useState<FilmPhase>("opening");
  const [sceneIdx, setSceneIdx] = useState(0);
  const [lineIdx, setLineIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [showPhone, setShowPhone] = useState(true);
  const [activeWordIdx, setActiveWordIdx] = useState(0);
  const [closing, setClosing] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const closingRef = useRef(false);

  const scene = STORY_SCENES[sceneIdx];
  const spoken = scene.transcript[lineIdx] ?? scene.transcript[0];
  const words = useMemo(() => spoken.line.trim().split(/\s+/), [spoken.line]);

  const handleClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    setClosing(true);
    window.setTimeout(() => onClose(), 480);
  }, [onClose]);

  // Smooth elapsed timer for razor-thin bottom progress line
  useEffect(() => {
    if (!playing || closing) return;
    const id = window.setInterval(() => {
      setElapsedMs((e) => Math.min(TOTAL_FILM_DURATION_MS, e + 250));
    }, 250);
    return () => window.clearInterval(id);
  }, [playing, closing]);

  // Viral social-reel kinetic word-by-word highlight synchronized to line duration
  useEffect(() => {
    if (phase !== "scene") {
      setActiveWordIdx(0);
      return;
    }
    if (!playing) return;
    const perWord = Math.max(110, Math.floor((spoken.durationMs * 0.78) / Math.max(1, words.length)));
    const tick = window.setInterval(() => {
      setActiveWordIdx((i) => Math.min(words.length - 1, i + 1));
    }, perWord);
    return () => window.clearInterval(tick);
  }, [phase, playing, spoken.durationMs, words.length, lineIdx, sceneIdx]);

  useEffect(() => {
    setActiveWordIdx(0);
  }, [sceneIdx, lineIdx, phase]);

  // Seamless flowing 10-minute cinema sequencer
  useEffect(() => {
    if (!playing || closing) return;

    if (phase === "opening") {
      const t = window.setTimeout(() => {
        setPhase("scene");
        setSceneIdx(0);
        setLineIdx(0);
      }, OPENING_TITLE_MS);
      return () => window.clearTimeout(t);
    }

    if (phase === "intertitle") {
      const t = window.setTimeout(() => {
        setPhase("scene");
        setLineIdx(0);
      }, INTERTITLE_MS);
      return () => window.clearTimeout(t);
    }

    if (phase === "credits") {
      const t = window.setTimeout(() => {
        handleClose();
      }, CLOSING_CREDITS_MS);
      return () => window.clearTimeout(t);
    }

    const t = window.setTimeout(() => {
      if (lineIdx + 1 < scene.transcript.length) {
        setLineIdx((l) => l + 1);
      } else if (sceneIdx + 1 < STORY_SCENES.length) {
        setSceneIdx((s) => s + 1);
        setLineIdx(0);
        setPhase("intertitle");
      } else {
        setPhase("credits");
      }
    }, spoken.durationMs);

    return () => window.clearTimeout(t);
  }, [phase, playing, closing, sceneIdx, lineIdx, scene.transcript.length, spoken.durationMs, handleClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === " ") {
        e.preventDefault();
        setPlaying((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleClose]);

  const progressPct = Math.min(100, (elapsedMs / TOTAL_FILM_DURATION_MS) * 100);
  const songLabel =
    musicMode === "lofi" ? "Piano Lo-Fi" : `${currentTrack.title} · ${currentTrack.artist}`;

  return (
    <div
      className={`intro-overlay cinema-flow ${closing ? "is-closing" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Film Pendek Dua Rumah — Fathur & Maya"
      onClick={() => setPlaying((p) => !p)}
    >
      {/* Floating warm bokeh ambience */}
      <div className="cinema-bokeh" aria-hidden="true">
        <span /><span /><span /><span />
      </div>

      {/* Minimal cinema top chrome */}
      <div className="cinema-chrome" onClick={(e) => e.stopPropagation()}>
        <div className="cinema-brand-min">
          <span className="intro-mono">F&amp;M</span>
          <span className="cinema-timer">
            {formatTime(elapsedMs)} / {formatTime(TOTAL_FILM_DURATION_MS)}
          </span>
        </div>

        <div className="intro-top-actions">
          <button
            type="button"
            className={`intro-chip ${showPhone ? "active" : ""}`}
            onClick={() => setShowPhone((s) => !s)}
            title="Tampilkan atau sembunyikan notifikasi chat"
          >
            {showPhone ? "Chat · Tampil" : "Chat · Sembunyi"}
          </button>
          <button
            type="button"
            className={`intro-chip ${musicOn ? "active" : ""}`}
            onClick={toggleMusic}
            title="Putar lagu kita (Glenn Fredly - Kasih Putih / Dudy Oris - Laksana Surgaku)"
          >
            {musicOn ? `♪ ${songLabel}` : `♪ Putar · ${songLabel}`}
          </button>
          {musicMode === "youtube" && (
            <button
              type="button"
              className="intro-chip"
              onClick={nextTrack}
              title="Ganti lagu"
            >
              Ganti Lagu
            </button>
          )}
          <button type="button" className="intro-skip" onClick={handleClose}>
            Lewati
          </button>
        </div>
      </div>

      {/* Phase 1: Opening Title Card */}
      {phase === "opening" && (
        <div className="cinema-card phase-fade">
          <span className="cinema-card-eyebrow">Sebuah Film Pendek Tentang Dua Rumah</span>
          <h1 className="cinema-card-title">
            Fathur <em>&amp;</em> Maya
          </h1>
          <div className="cinema-card-rule" />
          <p className="cinema-card-sub">
            Dari dua huruf di ruang tanpa nama, menuju dua ratus delapan ribu lebih pesan hangat
            antara Tuban dan Kawali.
          </p>
          <span className="cinema-card-meta">
            02 Juni 2026 · 426,8 km · Naskah AI DeepSeek (Bahasa Indonesia)
          </span>
        </div>
      )}

      {/* Phase 2: Chapter Intertitle */}
      {phase === "intertitle" && (
        <div className="cinema-card phase-fade" key={`inter-${scene.id}`}>
          <span className="cinema-card-eyebrow">Babak {scene.roman}</span>
          <h2 className="cinema-card-chapter">{scene.title}</h2>
          <div className="cinema-card-rule" />
          <span className="cinema-card-meta">
            {scene.date} · {scene.time} · {scene.platform}
          </span>
        </div>
      )}

      {/* Phase 3: Active Viral-Reel Dual-POV Scene */}
      {phase === "scene" && (
        <div className="intro-inner phase-fade" key={`scene-${scene.id}`}>
          <div className="cinema-scene-eyebrow">
            <span>Babak {scene.roman}</span>
            <span>·</span>
            <span>{scene.title}</span>
            <span>·</span>
            <span>{scene.date}</span>
          </div>

          <div className="intro-stage-wrap">
            <DualHomeStage
              scene={scene}
              activeMsgIndex={Math.min(lineIdx, scene.messages.length - 1)}
              activeSpeaker={spoken.speaker}
              activeLine={spoken}
              isSpeaking={playing}
              cinemaMode
              showPhonePopup={showPhone}
            />
          </div>

          <div className={`intro-subtitle speaker-${spoken.speaker}`} aria-live="polite">
            <div className="sub-meta">
              <span className="sub-speaker">{spoken.label}</span>
              {spoken.tone && <span className="sub-tone">{spoken.tone}</span>}
              <span className="sub-clock">{scene.time}</span>
            </div>
            <p className="sub-line">
              “
              {words.map((w, idx) => (
                <span
                  key={`${scene.id}-${lineIdx}-${idx}`}
                  className={`caption-word ${
                    idx < activeWordIdx ? "past" : idx === activeWordIdx ? "now" : "future"
                  }`}
                >
                  {w}
                  {idx < words.length - 1 ? " " : ""}
                </span>
              ))}
              ”
            </p>
          </div>
        </div>
      )}

      {/* Phase 4: Closing Credits */}
      {phase === "credits" && (
        <div className="cinema-card phase-fade">
          <span className="cinema-card-eyebrow">Terima Kasih Sudah Menonton</span>
          <h2 className="cinema-card-title">
            Fathur <em>&amp;</em> Maya
          </h2>
          <div className="cinema-card-rule" />
          <p className="cinema-card-sub">
            208.718 pesan. 179 hari tanpa putus. 42.311 kali kata “sayanggg” dan 19.671 kali
            “bubbeiii / bubeiii”.
            <br />
            “muachhhh · tiatiiiiii yaaaaa sayangggggg tintacuuuuuuu · haveee funnn cayangggcuu.”
          </p>
          <span className="cinema-card-meta">Dibuat hangat banget oleh acuu, untuk bubbeiii tercinta.</span>
        </div>
      )}

      {!playing && !closing && (
        <div className="cinema-paused-pill">Dijeda · Ketuk layar untuk melanjutkan</div>
      )}

      <div className="cinema-edge-progress" aria-hidden="true">
        <div className="cinema-edge-fill" style={{ width: `${progressPct}%` }} />
      </div>
    </div>
  );
}
