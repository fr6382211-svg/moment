import { useEffect, useState } from "react";
import { DualHomeStage } from "../components/DualHomeStage";
import { useArchive } from "../context/ArchiveContext";
import { STORY_SCENES, TOTAL_FILM_DURATION_MS } from "../data/storyScenes";
import { canSpeak, speakLine, stopSpeaking } from "../lib/voiceNarration";

export function DuaRumahPage() {
  const { openPlateLightbox, openIntro } = useArchive();
  const [sceneIdx, setSceneIdx] = useState(0);
  const [lineIdx, setLineIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [voiceOn, setVoiceOn] = useState(false);

  const scene = STORY_SCENES[sceneIdx];
  const spoken = scene.transcript[lineIdx] ?? scene.transcript[0];
  const activeMsgIdx = Math.min(lineIdx, scene.messages.length - 1);
  const mins = Math.floor(TOTAL_FILM_DURATION_MS / 60000);
  const secs = Math.floor((TOTAL_FILM_DURATION_MS % 60000) / 1000);

  useEffect(() => {
    if (!playing) {
      stopSpeaking();
      return;
    }

    const advance = () => {
      if (lineIdx + 1 < scene.transcript.length) {
        setLineIdx((prev) => prev + 1);
      } else {
        setSceneIdx((s) => (s + 1) % STORY_SCENES.length);
        setLineIdx(0);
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
      const safety = window.setTimeout(advance, spoken.durationMs + 5000);
      return () => {
        cancelled = true;
        window.clearTimeout(safety);
        stopSpeaking();
      };
    }

    const t = window.setTimeout(advance, spoken.durationMs);
    return () => window.clearTimeout(t);
  }, [playing, voiceOn, sceneIdx, lineIdx, scene.transcript.length, spoken]);

  useEffect(() => () => stopSpeaking(), []);

  return (
    <div className="wrap">
      <div className="chapter-intro">
        <div>
          <span className="mono-label accent-label">
            Film Pendek · {mins}m {String(secs).padStart(2, "0")}d
          </span>
          <h1>
            Fathur &amp; Maya <em>Berdua</em>
          </h1>
        </div>
        <div className="chapter-intro-right">
          <p>
            Kisah nyata kita dalam Bahasa Indonesia dari dua kamar yang berjarak 426,8 km—mengalir
            sendiri seperti film, hangat, manis, dan penuh tawa dari awal sampai hari ini.
          </p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "flex-end" }}>
            <button className="btn-serif" onClick={openIntro}>
              Putar Film Layar Penuh
            </button>
            <button className="btn-ghost" onClick={() => setPlaying((p) => !p)}>
              {playing ? "Jeda" : "Lanjutkan"}
            </button>
            {canSpeak() && (
              <button
                className="btn-ghost"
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
            {typeof scene.plateId === "number" && (
              <button className="btn-ghost" onClick={() => openPlateLightbox(scene.plateId!)}>
                Chat Asli
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="scene-meta-header">
        <div className="scene-meta-left">
          <span className="ms-roman">Babak {scene.roman}</span>
          <span className="mono-label">
            {scene.date} · {scene.time} · {scene.platform}
          </span>
        </div>
        <h2>{scene.title}</h2>
        <p className="scene-caption">{scene.caption}</p>
      </div>

      <DualHomeStage
        scene={scene}
        activeMsgIndex={activeMsgIdx}
        activeSpeaker={spoken.speaker}
        isSpeaking={playing}
      />

      <div className={`screenplay-active speaker-${spoken.speaker}`} aria-live="polite">
        <div className="sub-meta">
          <span className="sub-speaker">{spoken.label}</span>
          {spoken.tone && <span className="sub-tone">{spoken.tone}</span>}
          <span className="sub-clock">
            {lineIdx + 1} / {scene.transcript.length}
          </span>
        </div>
        <p className="sub-line">“{spoken.line}”</p>
      </div>

      <div className="theatre-lower-grid">
        <div className="stage-chat-feed">
          <div className="stage-chat-head">
            <span className="mono-label accent-label">Transkrip Film · Babak {scene.roman}</span>
            <span className="mono-label">Mengalir otomatis</span>
          </div>
          <div className="transcript-list">
            {scene.transcript.map((tr, i) => (
              <div
                key={`${scene.id}-tr-${i}`}
                className={`transcript-row sp-${tr.speaker} ${i === lineIdx ? "active" : ""}`}
              >
                <div className="tr-meta">
                  <span className="tr-name">{tr.label}</span>
                  {tr.tone && <span className="tr-tone">{tr.tone}</span>}
                </div>
                <p className="tr-text">“{tr.line}”</p>
              </div>
            ))}
          </div>
        </div>

        <div className="stage-chat-feed">
          <div className="stage-chat-head">
            <span className="mono-label accent-label">Chat Asli · Babak {scene.roman}</span>
            <span className="mono-label">{scene.date}</span>
          </div>
          <div className="stage-bubbles">
            {scene.messages.map((m, i) => (
              <div
                key={`${scene.id}-${i}`}
                className={`story-bubble from-${m.from} shown ${i === activeMsgIdx ? "current" : ""}`}
              >
                {m.from !== "system" && (
                  <span className="sb-who">
                    {m.from === "fathur" ? "Fathur · Tuban" : "Maya · Kawali"}
                    {m.time ? ` · ${m.time}` : ""}
                  </span>
                )}
                <span className="sb-text">{m.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
