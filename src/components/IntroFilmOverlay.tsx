import { useCallback, useEffect, useRef, useState } from "react";
import {
  CLOSING_CREDITS_MS,
  INTERTITLE_MS,
  OPENING_TITLE_MS,
  STORY_SCENES,
  TOTAL_FILM_DURATION_MS,
} from "../data/storyScenes";
import { canSpeak, speakLine, stopSpeaking } from "../lib/voiceNarration";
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
  const [phase, setPhase] = useState<FilmPhase>("opening");
  const [sceneIdx, setSceneIdx] = useState(0);
  const [lineIdx, setLineIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [voiceOn, setVoiceOn] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [closing, setClosing] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const closingRef = useRef(false);

  const scene = STORY_SCENES[sceneIdx];
  const spoken = scene.transcript[lineIdx] ?? scene.transcript[0];

  const handleClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    stopSpeaking();
    setClosing(true);
    window.setTimeout(() => onClose(), 480);
  }, [onClose]);

  // Smooth elapsed runtime ticker for bottom cinema progress line
  useEffect(() => {
    if (!playing || closing) return;
    const id = window.setInterval(() => {
      setElapsedMs((e) => Math.min(TOTAL_FILM_DURATION_MS, e + 250));
    }, 250);
    return () => window.clearInterval(id);
  }, [playing, closing]);

  // Typewriter subtitle effect during spoken scenes
  useEffect(() => {
    if (phase !== "scene") {
      setTypedText("");
      return;
    }
    setTypedText("");
    let i = 0;
    const full = spoken.line;
    const stepMs = Math.max(20, Math.min(34, Math.floor((spoken.durationMs * 0.52) / Math.max(1, full.length / 2))));
    const tick = window.setInterval(() => {
      i += 2;
      if (i >= full.length) {
        setTypedText(full);
        window.clearInterval(tick);
      } else {
        setTypedText(full.slice(0, i));
      }
    }, stepMs);
    return () => window.clearInterval(tick);
  }, [phase, spoken.line, spoken.durationMs]);

  // Seamless flowing cinema sequencer (no Next/Back needed)
  useEffect(() => {
    if (!playing || closing) {
      stopSpeaking();
      return;
    }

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

    // phase === "scene"
    const advance = () => {
      if (lineIdx + 1 < scene.transcript.length) {
        setLineIdx((l) => l + 1);
      } else if (sceneIdx + 1 < STORY_SCENES.length) {
        setSceneIdx((s) => s + 1);
        setLineIdx(0);
        setPhase("intertitle");
      } else {
        setPhase("credits");
      }
    };

    if (voiceOn && canSpeak()) {
      let cancelled = false;
      speakLine(spoken.line, spoken.speaker, () => {
        if (!cancelled) {
          window.setTimeout(() => {
            if (!cancelled) advance();
          }, 650);
        }
      });
      const safety = window.setTimeout(advance, spoken.durationMs + 5500);
      return () => {
        cancelled = true;
        window.clearTimeout(safety);
        stopSpeaking();
      };
    }

    const t = window.setTimeout(advance, spoken.durationMs);
    return () => window.clearTimeout(t);
  }, [phase, playing, closing, voiceOn, sceneIdx, lineIdx, scene.transcript.length, spoken, handleClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === " ") {
        e.preventDefault();
        setPlaying((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      stopSpeaking();
    };
  }, [handleClose]);

  const progressPct = Math.min(100, (elapsedMs / TOTAL_FILM_DURATION_MS) * 100);

  return (
    <div
      className={`intro-overlay cinema-flow ${closing ? "is-closing" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Film Pendek Dua Rumah — Fathur & Maya"
      onClick={() => setPlaying((p) => !p)}
    >
      {/* Subtle minimal cinema corner controls */}
      <div className="cinema-chrome" onClick={(e) => e.stopPropagation()}>
        <div className="cinema-brand-min">
          <span className="intro-mono">F&amp;M</span>
          <span className="cinema-timer">
            {formatTime(elapsedMs)} / {formatTime(TOTAL_FILM_DURATION_MS)}
          </span>
        </div>

        <div className="intro-top-actions">
          {canSpeak() && (
            <button
              type="button"
              className={`intro-chip ${voiceOn ? "active" : ""}`}
              onClick={() => {
                setVoiceOn((v) => {
                  if (v) stopSpeaking();
                  return !v;
                });
              }}
            >
              {voiceOn ? "Suara · Aktif" : "Suara · Mati"}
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
          <span className="cinema-card-meta">02 Juni 2026 · 426,8 km · Bahasa Indonesia</span>
        </div>
      )}

      {/* Phase 2: Intertitle between chapters */}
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

      {/* Phase 3: Active Dual-POV Film Scene */}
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
              isSpeaking={playing}
              cinemaMode
            />
          </div>

          <div className={`intro-subtitle speaker-${spoken.speaker}`} aria-live="polite">
            <div className="sub-meta">
              <span className="sub-speaker">{spoken.label}</span>
              {spoken.tone && <span className="sub-tone">{spoken.tone}</span>}
              <span className="sub-clock">{scene.time}</span>
            </div>
            <p className="sub-line">
              “{typedText}”
              {typedText.length < spoken.line.length && <span className="sub-cursor">|</span>}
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
            208.718 pesan. 179 hari tanpa jeda. 426,8 kilometer yang selalu kalah oleh rindu.
            <br />
            Dan masih akan terus berjalan… sampai jarak kita jadi nol.
          </p>
          <span className="cinema-card-meta">Dibuat hangat banget oleh acuu, untuk bubie tercinta.</span>
        </div>
      )}

      {/* Subtle paused pill only when user taps to pause */}
      {!playing && !closing && (
        <div className="cinema-paused-pill">Dijeda · Ketuk layar untuk melanjutkan</div>
      )}

      {/* Razor-thin bottom cinema progress bar */}
      <div className="cinema-edge-progress" aria-hidden="true">
        <div className="cinema-edge-fill" style={{ width: `${progressPct}%` }} />
      </div>
    </div>
  );
}
