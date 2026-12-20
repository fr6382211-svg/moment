import { useEffect, useState } from "react";
import { DualHomeStage } from "../components/DualHomeStage";
import { useArchive } from "../context/ArchiveContext";
import { STORY_SCENES } from "../data/storyScenes";

export function DuaRumahPage() {
  const { openPlateLightbox } = useArchive();
  const [sceneIdx, setSceneIdx] = useState(0);
  const [msgIdx, setMsgIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  const scene = STORY_SCENES[sceneIdx];

  // Auto-cycle messages within the active scene
  useEffect(() => {
    setMsgIdx(0);
  }, [sceneIdx]);

  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => {
      setMsgIdx((prev) => {
        if (prev + 1 < scene.messages.length) return prev + 1;
        setSceneIdx((s) => (s + 1) % STORY_SCENES.length);
        return 0;
      });
    }, 3400);
    return () => window.clearInterval(t);
  }, [playing, scene.messages.length]);

  const goScene = (idx: number) => {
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
            Kisah nyata kita dari sudut pandang dua kamar yang berjarak 426,8 km—dari sapaan
            pertama di @chatbot, ulang tahun ke-21 tepat nol-nol, ngambek manja, sampai saling
            pulang setiap hari.
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <button
              className="btn-serif"
              onClick={() => setPlaying((p) => !p)}
            >
              {playing ? "Jeda Cerita" : "Putar Otomatis"}
            </button>
            {typeof scene.plateId === "number" && (
              <button
                className="btn-ghost"
                onClick={() => openPlateLightbox(scene.plateId!)}
              >
                Lihat Chat Asli
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Active scene headline */}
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

      {/* Animated Dual-POV Stage */}
      <DualHomeStage scene={scene} activeMsgIndex={msgIdx} />

      {/* Synchronized message stream */}
      <div className="stage-chat-feed" aria-live="polite">
        <div className="stage-chat-head">
          <span className="mono-label accent-label">Percakapan di Babak {scene.roman}</span>
          <div className="stage-controls">
            <button className="text-link" onClick={() => goScene(sceneIdx - 1)}>
              ← Babak Sebelumnya
            </button>
            <button className="text-link" onClick={() => goScene(sceneIdx + 1)}>
              Babak Berikutnya →
            </button>
          </div>
        </div>

        <div className="stage-bubbles">
          {scene.messages.map((m, i) => {
            const visible = i <= msgIdx;
            const current = i === msgIdx;
            return (
              <button
                key={`${scene.id}-${i}`}
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setMsgIdx(i);
                }}
                className={`story-bubble from-${m.from} ${visible ? "shown" : ""} ${current ? "current" : ""}`}
              >
                {m.from !== "system" && (
                  <span className="sb-who">
                    {m.from === "fathur" ? "Fathur · Tuban" : "Maya · Kawali"}
                    {m.time ? ` · ${m.time}` : ""}
                  </span>
                )}
                <span className="sb-text">{m.text}</span>
              </button>
            );
          })}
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
