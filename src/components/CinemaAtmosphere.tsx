import { useEffect, useRef } from "react";
import type { RoomMood } from "../data/storyScenes";

interface CinemaAtmosphereProps {
  mood: RoomMood;
  side: "fathur" | "maya" | "both";
  hasRain?: boolean;
  hasCandle?: boolean;
  asleep?: boolean;
  phonePulse?: boolean;
  heartBurstKey?: number;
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
  kind: "mote" | "rain" | "steam" | "ember" | "star" | "zzz" | "heart";
  life?: number;
  maxLife?: number;
}

function drawMiniHeart(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, alpha: number, color: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 12, size / 12);
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, 3);
  ctx.bezierCurveTo(0, -1, -6, -3, -6, 1.5);
  ctx.bezierCurveTo(-6, 5.5, 0, 8.5, 0, 10.5);
  ctx.bezierCurveTo(0, 8.5, 6, 5.5, 6, 1.5);
  ctx.bezierCurveTo(6, -3, 0, -1, 0, 3);
  ctx.fill();
  ctx.restore();
}

/**
 * Real-time lightweight 60fps atmospheric canvas layered softly over each 3D shot:
 * rain streaks, rising mug steam, flickering candle bloom, twinkling stars,
 * drifting golden dust motes, sunrise god-rays, sleepy dream motes,
 * phone-glow pulses, and delicate heart/sparkle bursts on sweet dialogue beats.
 */
export function CinemaAtmosphere({
  mood,
  side,
  hasRain = false,
  hasCandle = false,
  asleep = false,
  phonePulse = false,
  heartBurstKey = 0,
}: CinemaAtmosphereProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const sizeRef = useRef({ width: 0, height: 0 });

  // Spawn delicate drifting warm hearts whenever a sweet/affectionate line triggers
  useEffect(() => {
    if (!heartBurstKey) return;
    const { width, height } = sizeRef.current;
    if (width <= 0 || height <= 0) return;
    const originX = side === "both" ? width * 0.5 : side === "fathur" ? width * 0.62 : width * 0.42;
    const count = side === "both" ? 5 : 3;
    for (let i = 0; i < count; i++) {
      particlesRef.current.push({
        x: originX + (Math.random() - 0.5) * (width * 0.24),
        y: height * (0.58 + Math.random() * 0.14),
        vx: (Math.random() - 0.5) * 0.48 + (side === "fathur" ? 0.22 : side === "maya" ? -0.22 : 0),
        vy: -0.58 - Math.random() * 0.42,
        r: 7 + Math.random() * 5,
        alpha: 0.62 + Math.random() * 0.25,
        phase: Math.random() * Math.PI * 2,
        speed: 0.035 + Math.random() * 0.02,
        kind: "heart",
        life: 0,
        maxLife: 150 + Math.random() * 55,
      });
    }
  }, [heartBurstKey, side]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const buildParticles = () => {
      const list: Particle[] = [];
      const moteCount = mood === "sunrise" ? 32 : 18;
      for (let i = 0; i < moteCount; i++) {
        list.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: -0.14 - Math.random() * 0.26,
          r: 1.0 + Math.random() * 2.5,
          alpha: 0.16 + Math.random() * 0.38,
          phase: Math.random() * Math.PI * 2,
          speed: 0.009 + Math.random() * 0.015,
          kind: "mote",
        });
      }

      if (hasRain && (side === "maya" || side === "both")) {
        for (let i = 0; i < 48; i++) {
          list.push({
            x: Math.random() * width * 0.62,
            y: Math.random() * height,
            vx: -0.58 - Math.random() * 0.45,
            vy: 3.6 + Math.random() * 4.2,
            r: 9 + Math.random() * 15,
            alpha: 0.15 + Math.random() * 0.26,
            phase: Math.random() * Math.PI * 2,
            speed: 0.02,
            kind: "rain",
          });
        }
      }

      if (side === "fathur" || side === "both") {
        const steamBaseX = side === "both" ? width * 0.16 : width * 0.72;
        const steamBaseY = side === "both" ? height * 0.54 : height * 0.66;
        for (let i = 0; i < 8; i++) {
          list.push({
            x: steamBaseX + (Math.random() - 0.5) * 18,
            y: steamBaseY - Math.random() * 54,
            vx: (Math.random() - 0.5) * 0.18,
            vy: -0.38 - Math.random() * 0.3,
            r: 10 + Math.random() * 15,
            alpha: 0.045 + Math.random() * 0.075,
            phase: Math.random() * Math.PI * 2,
            speed: 0.018 + Math.random() * 0.012,
            kind: "steam",
          });
        }
      }

      if (hasCandle) {
        for (let i = 0; i < 20; i++) {
          list.push({
            x: width * (0.28 + Math.random() * 0.44),
            y: height * (0.42 + Math.random() * 0.48),
            vx: (Math.random() - 0.5) * 0.35,
            vy: -0.45 - Math.random() * 0.58,
            r: 1.4 + Math.random() * 2.6,
            alpha: 0.35 + Math.random() * 0.52,
            phase: Math.random() * Math.PI * 2,
            speed: 0.03 + Math.random() * 0.03,
            kind: "ember",
          });
        }
      }

      if (mood === "twilight" || mood === "evening" || mood === "lateNight") {
        for (let i = 0; i < 14; i++) {
          const sx = side === "fathur" ? width * (0.7 + Math.random() * 0.25) : width * (0.04 + Math.random() * 0.3);
          list.push({
            x: sx,
            y: height * (0.1 + Math.random() * 0.44),
            vx: 0,
            vy: 0,
            r: 1.0 + Math.random() * 1.5,
            alpha: 0.35 + Math.random() * 0.48,
            phase: Math.random() * Math.PI * 2,
            speed: 0.024 + Math.random() * 0.032,
            kind: "star",
          });
        }
      }

      if (asleep && side === "maya") {
        for (let i = 0; i < 3; i++) {
          list.push({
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

      particlesRef.current = list;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      sizeRef.current = { width, height };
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

      // Gentle drifting golden sunbeam shafts on sunrise finale
      if (mood === "sunrise" && side === "both") {
        const sway = Math.sin(t * 0.008) * width * 0.04;
        const beam = ctx.createLinearGradient(width * 0.15 + sway, 0, width * 0.72 + sway, height);
        beam.addColorStop(0, "rgba(255, 224, 158, 0.14)");
        beam.addColorStop(0.55, "rgba(255, 212, 138, 0.05)");
        beam.addColorStop(1, "rgba(255, 212, 138, 0)");
        ctx.fillStyle = beam;
        ctx.fillRect(0, 0, width, height);
      }

      // Subtle animated phone-screen glow breathing gently on character face/chest
      if (phonePulse && !asleep && side !== "both") {
        const pulse = 0.065 + Math.sin(t * 0.06) * 0.038;
        const gx = side === "fathur" ? width * 0.62 : width * 0.42;
        const gy = height * 0.64;
        const rad = Math.min(width, height) * 0.5;
        const grad = ctx.createRadialGradient(gx, gy, 4, gx, gy, rad);
        grad.addColorStop(0, `rgba(255, 224, 178, ${pulse.toFixed(3)})`);
        grad.addColorStop(1, "rgba(255, 224, 178, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // Dual-layer flickering birthday candle bloom
      if (hasCandle) {
        const flick = 0.11 + Math.sin(t * 0.16) * 0.032 + Math.cos(t * 0.29) * 0.022;
        const cx = width * 0.74;
        const cy = height * 0.58;
        const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, height * 0.48);
        grad.addColorStop(0, `rgba(255, 206, 118, ${flick.toFixed(3)})`);
        grad.addColorStop(0.5, `rgba(255, 172, 92, ${(flick * 0.45).toFixed(3)})`);
        grad.addColorStop(1, "rgba(255, 165, 82, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.phase += p.speed;

        if (p.kind === "heart") {
          p.life = (p.life ?? 0) + 1;
          const progress = p.life / (p.maxLife ?? 160);
          if (progress >= 1) {
            list.splice(i, 1);
            continue;
          }
          p.x += p.vx + Math.sin(p.phase * 1.4) * 0.38;
          p.y += p.vy;
          const fade = Math.sin(progress * Math.PI);
          const color = side === "maya" ? "#F4C2BE" : "#F5D29A";
          drawMiniHeart(ctx, p.x, p.y, p.r * (0.85 + fade * 0.28), p.alpha * fade, color);
          continue;
        }

        if (p.kind === "mote") {
          p.x += p.vx + Math.sin(p.phase) * 0.16;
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
          p.x += Math.sin(p.phase) * 0.36;
          const rise = Math.max(0, baseY - p.y);
          const fade = Math.max(0, 1 - rise / 82);
          if (rise > 82) {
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
          p.x += p.vx + Math.sin(p.phase) * 0.22;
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
