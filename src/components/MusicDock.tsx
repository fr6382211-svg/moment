import { useState } from "react";
import { useMusic } from "../context/MusicContext";

export function MusicDock() {
  const {
    tracks,
    trackIndex,
    currentTrack,
    isPlaying,
    volume,
    mode,
    embedError,
    togglePlay,
    selectTrack,
    nextTrack,
    prevTrack,
    setVolume,
    toggleMode,
  } = useMusic();
  const [expanded, setExpanded] = useState(false);

  const label = mode === "lofi" ? "Piano Lo-Fi Lembut" : `${currentTrack.title} — ${currentTrack.artist}`;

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
              {mode === "lofi" ? "Piano Lo-Fi Lembut" : currentTrack.title}
            </div>
            <div className="mp-artist">
              {mode === "lofi" ? "Musik Latar Hangat" : currentTrack.artist}
            </div>
            {mode === "youtube" && <p className="mp-note">{currentTrack.moodNote}</p>}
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

          {mode === "youtube" && (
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
          )}

          <div className="mp-tracklist">
            {tracks.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                className={`mp-track ${mode === "youtube" && idx === trackIndex ? "active" : ""}`}
                onClick={() => selectTrack(idx, true)}
              >
                <span className="mp-t-idx">{idx + 1}.</span>
                <span className="mp-t-info">
                  <strong>{t.title}</strong>
                  <small>{t.artist}</small>
                </span>
              </button>
            ))}
          </div>

          <div className="mp-foot">
            <button type="button" className="mp-mode-link" onClick={toggleMode}>
              {mode === "youtube" ? "Ganti ke Piano Lo-Fi" : "Kembali ke Lagu YouTube"}
            </button>
            <a
              href={currentTrack.url}
              target="_blank"
              rel="noreferrer"
              className="mp-mode-link"
            >
              YouTube ↗
            </a>
          </div>

          {embedError && mode === "youtube" && (
            <p className="mp-err">
              Embed YouTube diblokir di browser ini. Klik <em>Ganti ke Piano Lo-Fi</em> atau buka lewat tautan YouTube di atas.
            </p>
          )}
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
            {isPlaying ? "Sedang diputar" : "Lagu kita"}
          </span>
          <span className="mp-pill-song">{label}</span>
        </button>
      </div>
    </div>
  );
}
