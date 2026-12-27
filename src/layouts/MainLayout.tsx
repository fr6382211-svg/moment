import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { AmbientParticles } from "../components/AmbientParticles";
import { MusicDock } from "../components/MusicDock";
import { useArchive } from "../context/ArchiveContext";

export function MainLayout() {
  const { data, theme, toggleTheme } = useArchive();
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

  const sourceLabel =
    data.source === "supabase"
      ? "Tersambung · Supabase"
      : data.source === "api"
      ? "Tersambung · API Server"
      : "Mode Pratinjau · Siap Sinkron DB";

  return (
    <div className="app-shell">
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
              <span>{theme === "dark" ? "Kertas Hangat" : "Malam Berdua"}</span>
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
        <div className="footer-monogram">F &amp; M</div>
        <p className="footer-dedication">{data.siteConfig.footer_dedication}</p>
        <p className="mono-label footer-colophon">{data.siteConfig.footer_colophon}</p>
        <div className="db-badge" title="Status koneksi database Supabase">
          <span className={`db-dot ${data.source !== "local" ? "live" : ""}`} />
          <span>{sourceLabel}</span>
        </div>
      </footer>
    </div>
  );
}
