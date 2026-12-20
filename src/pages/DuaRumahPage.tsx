import { useEffect, useState } from "react";
import { DualHomeStage } from "../components/DualHomeStage";
import { useArchive } from "../context/ArchiveContext";
import { STORY_SCENES } from "../data/storyScenes";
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

  useEffect(() => {
    setLineIdx(0);
    stopSpeaking();
  }, [sceneIdx]);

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
          }, 500);
        }
      });
      const safety = window.setTimeout(advance, Math.max(6500, spoken.durationMs ?? 5000) + 4000);
      return () => {
        cancelled = true;
        window.clearTimeout(safety);
        stopSpeaking();
      };
    } else {
      const t = window.setTimeout(advance, spoken.durationMs ?? 4500);
      return () => window.clearTimeout(t);
    }
  }, [playing, voiceOn, sceneIdx, lineIdx, scene.transcript.length, spoken]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const goScene = (idx: number) => {
    stopSpeaking();
    setSceneIdx((idx + STORY_SCENES.length) % STORY_SCENES.length);
  };

  return (
    <div className="wrap">
      <div className="chapter-intro">
        <div>
          <span className="mono-label accent-label">Teater Cerita · Dua Rumah</span>
          <h1>
            Fathur &amp; Maya <em>Berdua</em>
          </h1>
        </div>
        <div className="chapter-intro-right">
          <p>
            Kisah nyata kita dari sudut pandang dua kamar yang berjarak 426,8 km—lengkap dengan
            transkrip suara Fathur &amp; Maya dari sapaan pertama sampai saling pulang setiap hari.
          </p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "flex-end" }}>
            <button className="btn-serif" onClick={() => setPlaying((p) => !p)}>
              {playing ? "Jeda Cerita" : "Putar Otomatis"}
            </button>
            <button className="btn-ghost" onClick={openIntro}>
              Layar Penuh (Intro)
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

      {/* Upgraded Dual-POV Stage with live speaking lips, spotlight & clock */}
      <DualHomeStage
        scene={scene}
        activeMsgIndex={activeMsgIdx}
        activeSpeaker={spoken.speaker}
        isSpeaking={playing}
      />

      {/* Active spoken dialogue line */}
      <div className={`screenplay-active speaker-${spoken.speaker}`} aria-live="polite">
        <div className="sub-meta">
          <span className="sub-speaker">{spoken.label}</span>
          {spoken.tone && <span className="sub-tone">{spoken.tone}</span>}
          <span className="sub-clock">
            Dialog {lineIdx + 1} / {scene.transcript.length}
          </span>
        </div>
        <p className="sub-line">“{spoken.line}”</p>
      </div>

      {/* Screenplay Transcript + Chat Evidence Side-by-Side */}
      <div className="theatre-lower-grid">
        <div className="stage-chat-feed">
          <div className="stage-chat-head">
            <span className="mono-label accent-label">Transkrip Dialog · Babak {scene.roman}</span>
            <span className="mono-label">Klik baris untuk lompat</span>
          </div>
          <div className="transcript-list">
            {scene.transcript.map((tr, i) => (
              <button
                key={`${scene.id}-tr-${i}`}
                type="button"
                onClick={() => {
                  stopSpeaking();
                  setPlaying(false);
                  setLineIdx(i);
                }}
                className={`transcript-row sp-${tr.speaker} ${i === lineIdx ? "active" : ""}`}
              >
                <div className="tr-meta">
                  <span className="tr-name">{tr.label}</span>
                  {tr.tone && <span className="tr-tone">{tr.tone}</span>}
                </div>
                <p className="tr-text">“{tr.line}”</p>
              </button>
            ))}
          </div>
        </div>

        <div className="stage-chat-feed">
          <div className="stage-chat-head">
            <span className="mono-label accent-label">Chat Asli · Babak {scene.roman}</span>
            <div className="stage-controls">
              <button className="text-link" onClick={() => goScene(sceneIdx - 1)}>
                ← Sebelumnya
              </button>
              <button className="text-link" onClick={() => goScene(sceneIdx + 1)}>
                Berikutnya →
              </button>
            </div>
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

      {/* Chapter selector strip */}
      <div className="scene-strip" role="tablist" aria-label="Pilih babak cerita">
        {STORY_SCENES.map((s, idx) => (
          <button
            key={s.id}
            role="tab"
            aria-selected={idx === sceneIdx}
            className={`scene-pill ${idx === sceneIdx ? "active" : ""}`}
            onClick={() => goScene(idx)}
          >
            <span className="sp-roman">{s.roman}</span>
            <span className="sp-label">{s.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
