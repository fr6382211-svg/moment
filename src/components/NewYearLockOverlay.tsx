import { useEffect, useState } from "react";

// Waktu pertama kali file proyek ini dibuat (terverifikasi dari metadata file proyek: 20 Des 2026 10:28:26 WIB)
export const PROJECT_CREATED_ISO = "2026-12-20T10:28:26+07:00";
// Waktu pembukaan kunci: Tahun Baru 1 Januari 2027 · 00:00:00 WIB
export const NEW_YEAR_UNLOCK_ISO = "2027-01-01T00:00:00+07:00";

function splitDuration(ms: number) {
  const safe = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(safe / 86400);
  const hours = Math.floor((safe % 86400) / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  return {
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    mins: String(mins).padStart(2, "0"),
    secs: String(secs).padStart(2, "0"),
  };
}

function formatWibClock(date: Date) {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      timeZone: "Asia/Jakarta",
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(date);
  } catch {
    return date.toLocaleString("id-ID");
  }
}

interface NewYearLockOverlayProps {
  onReopenLetter: () => void;
  onUnlocked: () => void;
}

export function NewYearLockOverlay({ onReopenLetter, onUnlocked }: NewYearLockOverlayProps) {
  const [nowMs, setNowMs] = useState(() => Date.now());

  const createdMs = new Date(PROJECT_CREATED_ISO).getTime();
  const unlockMs = new Date(NEW_YEAR_UNLOCK_ISO).getTime();

  // Halaman di belakang tetap bisa digulir (scroll) secara bebas sambil tetap terkunci blur matte 85%
  useEffect(() => {
    const id = window.setInterval(() => {
      const current = Date.now();
      setNowMs(current);
      if (current >= unlockMs) {
        onUnlocked();
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [unlockMs, onUnlocked]);

  const remainingMs = Math.max(0, unlockMs - nowMs);
  const elapsedMs = Math.max(0, nowMs - createdMs);
  const totalSpanMs = Math.max(1, unlockMs - createdMs);
  const progressPct = Math.min(100, Math.max(0, Math.round((elapsedMs / totalSpanMs) * 100)));

  const countdown = splitDuration(remainingMs);
  const elapsed = splitDuration(elapsedMs);
  const nowFormatted = formatWibClock(new Date(nowMs));

  return (
    <div
      className="ny-lock-backdrop"
      role="region"
      aria-labelledby="ny-lock-title"
    >
      {/* Partikel cahaya & bokeh hangat di lapisan matte */}
      <div className="ny-ambient-layer" aria-hidden="true">
        <span className="ny-orb orb-a" />
        <span className="ny-orb orb-b" />
        <span className="ny-star s1">✦</span>
        <span className="ny-star s2">♥</span>
        <span className="ny-star s3">✦</span>
        <span className="ny-star s4">♡</span>
        <span className="ny-star s5">✦</span>
        <span className="ny-star s6">✿</span>
      </div>

      <div className="ny-lock-card">
        <div className="ny-card-shimmer" aria-hidden="true" />

        <div className="ny-lock-crest" aria-hidden="true">
          <span className="ny-crest-line" />
          <span className="ny-crest-badge">F&amp;M</span>
          <span className="ny-crest-line" />
        </div>

        <span className="mono-label accent-label ny-eyebrow">
          Terkunci Sementara · Dibuka 01 Januari 2027 · 00:00 WIB
        </span>

        <h2 id="ny-lock-title" className="ny-title">
          MAAFF YAA SAYANGG, BELUM WAKTUNYA DAN MASIH DALAM PROSES.
        </h2>

        {/* HITUNG MUNDUR MENUJU TAHUN BARU */}
        <div className="ny-countdown-box">
          <span className="mono-label ny-box-label">Hitung Mundur Menuju Tahun Baru</span>
          <div className="ny-timer-grid">
            <div className="ny-tile">
              <span key={`d-${countdown.days}`} className="ny-num ny-flip-anim">
                {countdown.days}
              </span>
              <span className="ny-unit">Hari</span>
            </div>
            <div className="ny-tile">
              <span key={`h-${countdown.hours}`} className="ny-num ny-flip-anim">
                {countdown.hours}
              </span>
              <span className="ny-unit">Jam</span>
            </div>
            <div className="ny-tile">
              <span key={`m-${countdown.mins}`} className="ny-num ny-flip-anim">
                {countdown.mins}
              </span>
              <span className="ny-unit">Menit</span>
            </div>
            <div className="ny-tile is-seconds">
              <span key={`s-${countdown.secs}`} className="ny-num ny-tick-anim">
                {countdown.secs}
              </span>
              <span className="ny-unit">Detik</span>
              <span key={`ring-${countdown.secs}`} className="ny-sec-ripple" aria-hidden="true" />
            </div>
          </div>
          <div className="ny-progress-wrap" aria-hidden="true">
            <div className="ny-progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        {/* WAKTU PEMBUATAN FILE PERTAMA KALI SAMPAI SEKARANG */}
        <div className="ny-elapsed-box">
          <div className="ny-elapsed-head">
            <span className="mono-label accent-label">Waktu Pengerjaan Website Ini</span>
            <span className="mono-label">Mulai · 20 Des 2026 · 10:28:26 WIB</span>
          </div>
          <div className="ny-elapsed-counter">
            <span>
              <strong>{elapsed.days}</strong> hari
            </span>
            <i aria-hidden="true">·</i>
            <span>
              <strong>{elapsed.hours}</strong> jam
            </span>
            <i aria-hidden="true">·</i>
            <span>
              <strong>{elapsed.mins}</strong> menit
            </span>
            <i aria-hidden="true">·</i>
            <span className="ny-elapsed-sec">
              <strong key={`el-${elapsed.secs}`} className="ny-tick-subtle">
                {elapsed.secs}
              </strong>{" "}
              detik
            </span>
          </div>
          <div className="ny-realtime-row mono-label">
            <span className="ny-live-dot" aria-hidden="true" />
            <span>Sekarang · {nowFormatted} WIB</span>
          </div>
        </div>

        <div className="ny-actions">
          <button type="button" className="btn-ghost" onClick={onReopenLetter}>
            Baca Ulang Surat Pembuka
          </button>
          <span className="ny-scroll-hint mono-label">
            ↕ Gulir halaman untuk mengintip samar-samar
          </span>
        </div>
      </div>
    </div>
  );
}
