import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { AmbientParticles } from "../components/AmbientParticles";
import { MusicDock } from "../components/MusicDock";
import { useArchive } from "../context/ArchiveContext";
import { useDeviceMode } from "../hooks/useDeviceMode";

export function MainLayout() {
  const { data, theme, toggleTheme, isSiteLocked } = useArchive();
  const { device, isMobile } = useDeviceMode();
  const location = useLocation();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      if (max <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / max) * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [location.pathname]);



  return (
    <div className={`app-shell device-${device} ${isSiteLocked ? "is-site-locked" : ""}`}>
      <AmbientParticles />

      <header className="site-header">
        <div className="header-inner">
          <NavLink to="/" className="monogram-brand" aria-label="Beranda Fathur dan Maya">
            <span className="monogram-mark">F&amp;M</span>
            <span className="brand-text">{data.siteConfig.couple_title}</span>
          </NavLink>

          <nav className="desktop-nav" aria-label="Navigasi utama">
            <NavLink to="/" end>
              Beranda
            </NavLink>
            <NavLink to="/cerita">Dua Rumah</NavLink>
            <NavLink to="/linimasa">Linimasa</NavLink>
            <NavLink to="/arsip">Arsip</NavLink>
            <NavLink to="/statistik">Statistik</NavLink>
            <NavLink to="/surat">Surat</NavLink>
            <NavLink to="/deep-talk">Deep Talk</NavLink>
            <NavLink to="/peta">Peta</NavLink>
          </nav>

          <div className="header-right">
            <button
              className="theme-switch"
              onClick={toggleTheme}
              title="Ganti suasana tampilan"
            >
              <span className="theme-icon" aria-hidden="true">
                {theme === "dark" ? "☀" : "☾"}
              </span>
              {!isMobile && (
                <span>{theme === "dark" ? "Kertas Hangat" : "Malam Berdua"}</span>
              )}
            </button>
          </div>
        </div>
        <div className="reading-progress-track" aria-hidden="true">
          <div
            className="reading-progress-bar"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      <main key={location.pathname} className="page-anim">
        <Outlet />
      </main>

      <nav className="mobile-bar" aria-label="Navigasi bawah mobile">
        <NavLink to="/" end>
          Awal
        </NavLink>
        <NavLink to="/cerita">Animasi</NavLink>
        <NavLink to="/linimasa">Kisah</NavLink>
        <NavLink to="/arsip">Arsip</NavLink>
        <NavLink to="/statistik">Angka</NavLink>
        <NavLink to="/surat">Surat</NavLink>
        <NavLink to="/deep-talk">Talk</NavLink>
        <NavLink to="/peta">Peta</NavLink>
      </nav>

      <MusicDock />

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-monogram-wrap" aria-hidden="true">
            <span className="footer-line" />
            <span className="footer-monogram">F &amp; M</span>
            <span className="footer-line" />
          </div>
          <p className="mono-label accent-label footer-credit">
            Dibuat oleh Fathur · Sejak 20 Desember 2026
          </p>
          <p className="footer-dedication">
            Dibuat untuk selalu dapat mengenang semua momen kebersamaan kita.
          </p>
          <div className="footer-cities mono-label">
            <span>Tasikmalaya</span>
            <span className="footer-sep" aria-hidden="true">·</span>
            <span>Kawali</span>
            <span className="footer-sep" aria-hidden="true">·</span>
            <span>Tuban</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
