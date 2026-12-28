import { useState } from "react";
import { useMusic } from "../context/MusicContext";

function formatClock(sec: number) {
  if (!Number.isFinite(sec) || sec <= 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function MusicDock() {
  const {
    tracks,
    trackIndex,
    currentTrack,
    isPlaying,
    volume,
    currentTime,
    duration,
    togglePlay,
    selectTrack,
    nextTrack,
    prevTrack,
    setVolume,
    seekTo,
  } = useMusic();
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`music-dock ${expanded ? "is-open" : ""}`}>
      {expanded && (
        <div className="music-popover" role="region" aria-label="Pemutar lagu Fathur & Maya">
          <div className="mp-head">
            <span className="mono-label accent-label">Soundtrack Kita</span>
            <button
              type="button"
              className="mp-close"
              onClick={() => setExpanded(false)}
              aria-label="Perkecil pemutar lagu"
            >
              Tutup
            </button>
          </div>

          <div className="mp-now">
            <div className="mp-title">
              Lagu {currentTrack.number} · {currentTrack.title}
            </div>
            <div className="mp-artist">{currentTrack.artist}</div>
            <p className="mp-note">{currentTrack.moodNote}</p>
          </div>

          <div className="mp-seek-wrap">
            <input
              type="range"
              className="mp-seek"
              min={0}
              max={duration > 0 ? Math.floor(duration) : 100}
              value={Math.floor(currentTime)}
              onChange={(e) => seekTo(Number(e.target.value))}
              aria-label="Posisi lagu"
            />
            <div className="mp-time-row mono-label">
              <span>{formatClock(currentTime)}</span>
              <span>{formatClock(duration)}</span>
            </div>
          </div>

          <div className="mp-controls">
            <button type="button" className="mp-btn" onClick={prevTrack} aria-label="Lagu sebelumnya">
              ←
            </button>
            <button type="button" className="mp-btn primary" onClick={togglePlay}>
              {isPlaying ? "Jeda" : "Putar"}
            </button>
            <button type="button" className="mp-btn" onClick={nextTrack} aria-label="Lagu berikutnya">
              →
            </button>
          </div>

          <label className="mp-vol">
            <span className="mono-label">Volume {volume}%</span>
            <input
              type="range"
              min={0}
              max={100}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
            />
          </label>

          <div className="mp-tracklist">
            {tracks.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                className={`mp-track ${idx === trackIndex ? "active" : ""}`}
                onClick={() => selectTrack(idx, true)}
              >
                <span className="mp-t-idx">Lagu {t.number}</span>
                <span className="mp-t-info">
                  <strong>{t.title}</strong>
                  <small>{t.artist}</small>
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="music-pill">
        <button
          type="button"
          className={`mp-pill-play ${isPlaying ? "playing" : ""}`}
          onClick={togglePlay}
          title={isPlaying ? "Jeda musik" : "Putar lagu kita"}
          aria-label={isPlaying ? "Jeda musik" : "Putar lagu kita"}
        >
          {isPlaying ? "❚❚" : "▶"}
        </button>
        <button
          type="button"
          className="mp-pill-label"
          onClick={() => setExpanded((v) => !v)}
          title="Buka daftar lagu"
        >
          <span className="mp-pill-eyebrow">
            {isPlaying ? `Lagu ${currentTrack.number} · Diputar` : `Lagu ${currentTrack.number}`}
          </span>
          <span className="mp-pill-song">{currentTrack.title}</span>
        </button>
      </div>
    </div>
  );
}
