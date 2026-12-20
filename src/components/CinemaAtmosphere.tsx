import { useEffect, useRef } from "react";
import type { RoomMood } from "../data/storyScenes";

interface CinemaAtmosphereProps {
  mood: RoomMood;
  side: "fathur" | "maya" | "both";
  hasRain?: boolean;
  hasCandle?: boolean;
  asleep?: boolean;
  phonePulse?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  phase: number;
  speed: number;
  kind: "mote" | "rain" | "steam" | "ember" | "star" | "zzz";
}

/**
 * Real-time lightweight 60fps atmospheric canvas layered softly over each 3D shot:
 * rain streaks, rising mug steam, flickering candle embers, twinkling stars,
 * drifting golden dust motes, sleepy dream motes, and subtle phone-glow pulses.
 */
export function CinemaAtmosphere({
  mood,
  side,
  hasRain = false,
  hasCandle = false,
  asleep = false,
  phonePulse = false,
}: CinemaAtmosphereProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];

    const buildParticles = () => {
      particles = [];
      // Warm drifting dust motes for every shot
      const moteCount = mood === "sunrise" ? 28 : 16;
      for (let i = 0; i < moteCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: -0.14 - Math.random() * 0.25,
          r: 1.1 + Math.random() * 2.4,
          alpha: 0.16 + Math.random() * 0.36,
          phase: Math.random() * Math.PI * 2,
          speed: 0.008 + Math.random() * 0.015,
          kind: "mote",
        });
      }

      // Falling rain streaks on rainy morning window
      if (hasRain && (side === "maya" || side === "both")) {
        for (let i = 0; i < 42; i++) {
          particles.push({
            x: Math.random() * width * 0.62,
            y: Math.random() * height,
            vx: -0.55 - Math.random() * 0.4,
            vy: 3.4 + Math.random() * 3.8,
            r: 8 + Math.random() * 14,
            alpha: 0.16 + Math.random() * 0.24,
            phase: Math.random() * Math.PI * 2,
            speed: 0.02,
            kind: "rain",
          });
        }
      }

      // Cozy rising steam from Fathur's warm mug / sunrise coffee table
      if (side === "fathur" || side === "both") {
        const steamBaseX = side === "both" ? width * 0.16 : width * 0.72;
        const steamBaseY = side === "both" ? height * 0.54 : height * 0.66;
        for (let i = 0; i < 7; i++) {
          particles.push({
            x: steamBaseX + (Math.random() - 0.5) * 18,
            y: steamBaseY - Math.random() * 48,
            vx: (Math.random() - 0.5) * 0.18,
            vy: -0.36 - Math.random() * 0.28,
            r: 9 + Math.random() * 14,
            alpha: 0.04 + Math.random() * 0.07,
            phase: Math.random() * Math.PI * 2,
            speed: 0.016 + Math.random() * 0.01,
            kind: "steam",
          });
        }
      }

      // Warm birthday candle embers / fairy sparkle
      if (hasCandle) {
        for (let i = 0; i < 18; i++) {
          particles.push({
            x: width * (0.28 + Math.random() * 0.44),
            y: height * (0.45 + Math.random() * 0.45),
            vx: (Math.random() - 0.5) * 0.35,
            vy: -0.45 - Math.random() * 0.55,
            r: 1.4 + Math.random() * 2.5,
            alpha: 0.35 + Math.random() * 0.5,
            phase: Math.random() * Math.PI * 2,
            speed: 0.03 + Math.random() * 0.03,
            kind: "ember",
          });
        }
      }

      // Twinkling window stars at twilight/evening/lateNight
      if (mood === "twilight" || mood === "evening" || mood === "lateNight") {
        for (let i = 0; i < 12; i++) {
          const sx = side === "fathur" ? width * (0.72 + Math.random() * 0.24) : width * (0.04 + Math.random() * 0.28);
          particles.push({
            x: sx,
            y: height * (0.12 + Math.random() * 0.42),
            vx: 0,
            vy: 0,
            r: 1.0 + Math.random() * 1.4,
            alpha: 0.35 + Math.random() * 0.45,
            phase: Math.random() * Math.PI * 2,
            speed: 0.025 + Math.random() * 0.03,
            kind: "star",
          });
        }
      }

      // Sleepy floating dream Zzz motes when Maya sleeps
      if (asleep && side === "maya") {
        for (let i = 0; i < 3; i++) {
          particles.push({
            x: width * 0.62,
            y: height * (0.38 - i * 0.08),
            vx: 0.16,
            vy: -0.26,
            r: 10 + i * 2.5,
            alpha: 0.0,
            phase: i * 2.1,
            speed: 0.012,
            kind: "zzz",
          });
        }
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles();
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let t = 0;
    const draw = () => {
      t += 1;
      ctx.clearRect(0, 0, width, height);

      // Subtle animated phone-screen glow breathing gently on character face/chest
      if (phonePulse && !asleep && side !== "both") {
        const pulse = 0.06 + Math.sin(t * 0.055) * 0.035;
        const gx = side === "fathur" ? width * 0.62 : width * 0.42;
        const gy = height * 0.64;
        const rad = Math.min(width, height) * 0.48;
        const grad = ctx.createRadialGradient(gx, gy, 4, gx, gy, rad);
        grad.addColorStop(0, `rgba(255, 224, 178, ${pulse.toFixed(3)})`);
        grad.addColorStop(1, "rgba(255, 224, 178, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // Soft flickering birthday candle halo
      if (hasCandle) {
        const flick = 0.1 + Math.sin(t * 0.16) * 0.03 + Math.cos(t * 0.27) * 0.02;
        const cx = width * 0.5;
        const cy = height * 0.68;
        const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, height * 0.42);
        grad.addColorStop(0, `rgba(255, 200, 112, ${flick.toFixed(3)})`);
        grad.addColorStop(1, "rgba(255, 165, 82, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      for (const p of particles) {
        p.phase += p.speed;

        if (p.kind === "mote") {
          p.x += p.vx + Math.sin(p.phase) * 0.14;
          p.y += p.vy;
          if (p.y < -8) {
            p.y = height + 8;
            p.x = Math.random() * width;
          }
          if (p.x < -8) p.x = width + 8;
          if (p.x > width + 8) p.x = -8;
          const a = p.alpha * (0.55 + Math.sin(p.phase * 1.6) * 0.45);
          ctx.fillStyle = mood === "rain"
            ? `rgba(210, 228, 244, ${a.toFixed(3)})`
            : `rgba(255, 234, 192, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === "rain") {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y > height + 20) {
            p.y = -20;
            p.x = Math.random() * width * 0.68;
          }
          ctx.strokeStyle = `rgba(220, 236, 250, ${p.alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.vx * 2.2, p.y + p.r);
          ctx.stroke();
        } else if (p.kind === "steam") {
          const baseY = side === "both" ? height * 0.54 : height * 0.66;
          p.y += p.vy;
          p.x += Math.sin(p.phase) * 0.34;
          const rise = Math.max(0, baseY - p.y);
          const fade = Math.max(0, 1 - rise / 78);
          if (rise > 78) {
            p.y = baseY;
            p.x = (side === "both" ? width * 0.16 : width * 0.72) + (Math.random() - 0.5) * 16;
          }
          const grad = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.r * (1 + (1 - fade) * 0.6));
          grad.addColorStop(0, `rgba(255, 248, 236, ${(p.alpha * fade).toFixed(3)})`);
          grad.addColorStop(1, "rgba(255, 248, 236, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * (1 + (1 - fade) * 0.6), 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === "ember") {
          p.x += p.vx + Math.sin(p.phase) * 0.2;
          p.y += p.vy;
          if (p.y < height * 0.12) {
            p.y = height * 0.85;
            p.x = width * (0.28 + Math.random() * 0.44);
          }
          const a = p.alpha * (0.45 + Math.sin(p.phase * 2.2) * 0.55);
          ctx.fillStyle = `rgba(255, 214, 128, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === "star") {
          const twinkle = p.alpha * (0.3 + (Math.sin(p.phase) * 0.5 + 0.5) * 0.7);
          ctx.fillStyle = `rgba(255, 244, 214, ${twinkle.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === "zzz") {
          const cycle = (p.phase % (Math.PI * 2)) / (Math.PI * 2);
          const zx = width * 0.58 + cycle * 28 + Math.sin(p.phase * 2) * 4;
          const zy = height * 0.44 - cycle * 58;
          const za = Math.sin(cycle * Math.PI) * 0.55;
          ctx.fillStyle = `rgba(255, 242, 222, ${za.toFixed(3)})`;
          ctx.font = `italic 500 ${Math.round(p.r + cycle * 6)}px 'Cormorant Garamond', Georgia, serif`;
          ctx.fillText("z", zx, zy);
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [mood, side, hasRain, hasCandle, asleep, phonePulse]);

  return <canvas ref={canvasRef} className="cine3d-fx-canvas" aria-hidden="true" />;
}
