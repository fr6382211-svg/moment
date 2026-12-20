import { useEffect, useMemo, useState } from "react";
import { STORY_SCENES } from "../data/storyScenes";
import { canSpeak, speakLine, stopSpeaking } from "../lib/voiceNarration";
import { DualHomeStage } from "./DualHomeStage";

interface IntroFilmOverlayProps {
  onClose: () => void;
}

export function IntroFilmOverlay({ onClose }: IntroFilmOverlayProps) {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [lineIdx, setLineIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [voiceOn, setVoiceOn] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [closing, setClosing] = useState(false);

  const flatTimeline = useMemo(() => {
    const out: { sIdx: number; lIdx: number }[] = [];
    STORY_SCENES.forEach((s, sIdx) => {
      s.transcript.forEach((_, lIdx) => out.push({ sIdx, lIdx }));
    });
    return out;
  }, []);

  const currentStep = useMemo(() => {
    const i = flatTimeline.findIndex((p) => p.sIdx === sceneIdx && p.lIdx === lineIdx);
    return Math.max(0, i);
  }, [flatTimeline, sceneIdx, lineIdx]);

  const scene = STORY_SCENES[sceneIdx];
  const spoken = scene.transcript[lineIdx] ?? scene.transcript[0];

  const handleClose = () => {
    stopSpeaking();
    setClosing(true);
    window.setTimeout(() => onClose(), 340);
  };

  // Typewriter subtitle effect
  useEffect(() => {
    setTypedText("");
    let i = 0;
    const full = spoken.line;
    const tick = window.setInterval(() => {
      i += 2;
      if (i >= full.length) {
        setTypedText(full);
        window.clearInterval(tick);
      } else {
        setTypedText(full.slice(0, i));
      }
    }, 24);
    return () => window.clearInterval(tick);
  }, [spoken.line]);

  // Advance playback automatically (sync with Web Speech API if voice is enabled!)
  useEffect(() => {
    if (!playing) {
      stopSpeaking();
      return;
    }

    const advance = () => {
      if (lineIdx + 1 < scene.transcript.length) {
        setLineIdx((l) => l + 1);
      } else if (sceneIdx + 1 < STORY_SCENES.length) {
        setSceneIdx((s) => s + 1);
        setLineIdx(0);
      } else {
        // Finished film cleanly -> pause on finale so user can read or click "Masuk ke Website"
        setPlaying(false);
      }
    };

    if (voiceOn && canSpeak()) {
      let cancelled = false;
      speakLine(spoken.line, spoken.speaker, () => {
        if (!cancelled) {
          window.setTimeout(() => {
            if (!cancelled) advance();
          }, 550);
        }
      });
      // Safety timer in case speechSynthesis hangs silently on some browsers
      const safety = window.setTimeout(advance, Math.max(6500, spoken.durationMs ?? 5000) + 4500);
      return () => {
        cancelled = true;
        window.clearTimeout(safety);
        stopSpeaking();
      };
    } else {
      const timer = window.setTimeout(advance, spoken.durationMs ?? 4500);
      return () => window.clearTimeout(timer);
    }
  }, [playing, voiceOn, sceneIdx, lineIdx, scene.transcript.length, spoken]);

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
  }, []);

  const progressPct = ((currentStep + 1) / flatTimeline.length) * 100;
  const isFinale = sceneIdx === STORY_SCENES.length - 1 && lineIdx === scene.transcript.length - 1;

  const goPrev = () => {
    stopSpeaking();
    if (lineIdx > 0) setLineIdx(lineIdx - 1);
    else if (sceneIdx > 0) {
      const prevScene = STORY_SCENES[sceneIdx - 1];
      setSceneIdx(sceneIdx - 1);
      setLineIdx(prevScene.transcript.length - 1);
    }
  };

  const goNext = () => {
    stopSpeaking();
    if (lineIdx + 1 < scene.transcript.length) setLineIdx(lineIdx + 1);
    else if (sceneIdx + 1 < STORY_SCENES.length) {
      setSceneIdx(sceneIdx + 1);
      setLineIdx(0);
    }
  };

  const toggleVoice = () => {
    setVoiceOn((v) => {
      const next = !v;
      if (!next) stopSpeaking();
      return next;
    });
  };

  return (
    <div
      className={`intro-overlay ${closing ? "is-closing" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Film Animasi Pembuka Fathur & Maya"
    >
      <div className="intro-inner">
        {/* Top cinema bar */}
        <div className="intro-topbar">
          <div className="intro-brand">
            <span className="intro-mono">F&amp;M</span>
            <div>
              <div className="intro-eyebrow">Film Pembuka · Dua Rumah</div>
              <div className="intro-title-sm">
                Babak {scene.roman} — {scene.title}
              </div>
            </div>
          </div>

          <div className="intro-top-actions">
            {canSpeak() && (
              <button
                type="button"
                className={`intro-chip ${voiceOn ? "active" : ""}`}
                onClick={toggleVoice}
                title="Nyalakan suara narasi Fathur & Maya (browser Speech Synthesis)"
              >
                {voiceOn ? "Suara · Aktif" : "Suara · Mati"}
              </button>
            )}
            <button type="button" className="intro-skip" onClick={handleClose}>
              {isFinale ? "Masuk ke Website →" : "Lewati →"}
            </button>
          </div>
        </div>

        {/* Animated Dual-POV Stage */}
        <div className="intro-stage-wrap">
          <DualHomeStage
            scene={scene}
            activeMsgIndex={Math.min(lineIdx, scene.messages.length - 1)}
            activeSpeaker={spoken.speaker}
            isSpeaking={playing}
            cinemaMode
          />
        </div>

        {/* Live Spoken Subtitle / Transcript */}
        <div className={`intro-subtitle speaker-${spoken.speaker}`} aria-live="polite">
          <div className="sub-meta">
            <span className="sub-speaker">{spoken.label}</span>
            {spoken.tone && <span className="sub-tone">{spoken.tone}</span>}
            <span className="sub-clock">
              {scene.date} · {scene.time}
            </span>
          </div>
          <p className="sub-line">
            “{typedText}”
            {typedText.length < spoken.line.length && <span className="sub-cursor">|</span>}
          </p>
        </div>

        {/* Playback timeline & controls */}
        <div className="intro-footer-bar">
          <div className="intro-progress-track">
            <div className="intro-progress-fill" style={{ width: `${progressPct}%` }} />
          </div>

          <div className="intro-controls-row">
            <div className="intro-btn-group">
              <button type="button" className="intro-btn" onClick={goPrev} disabled={sceneIdx === 0 && lineIdx === 0}>
                ← Mundur
              </button>
              <button type="button" className="intro-btn primary" onClick={() => setPlaying((p) => !p)}>
                {playing ? "Jeda" : isFinale ? "Putar Lagi" : "Lanjutkan"}
              </button>
              <button
                type="button"
                className="intro-btn"
                onClick={isFinale ? handleClose : goNext}
              >
                {isFinale ? "Buka Arsip →" : "Lanjut →"}
              </button>
            </div>

            <div className="intro-chapter-dots" role="tablist" aria-label="Pilih babak intro">
              {STORY_SCENES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === sceneIdx}
                  className={`intro-dot ${idx === sceneIdx ? "active" : ""}`}
                  onClick={() => {
                    stopSpeaking();
                    setSceneIdx(idx);
                    setLineIdx(0);
                  }}
                  title={`Babak ${s.roman}: ${s.title}`}
                >
                  {s.roman}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
