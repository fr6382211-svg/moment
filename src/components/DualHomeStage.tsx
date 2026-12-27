import { type CSSProperties, type MouseEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { SpokenLine, StoryScene } from "../data/storyScenes";
import { getFilmVideoSrc } from "../data/videoManifest";
import { assetUrl } from "../lib/assetUrl";
import { CinemaAtmosphere } from "./CinemaAtmosphere";
import { PhoneChatPopup } from "./PhoneChatPopup";

type ActingMood = "calm" | "laugh" | "shy" | "pout";

function classifyActing(line?: SpokenLine): { mood: ActingMood; isSweet: boolean } {
  if (!line) return { mood: "calm", isSweet: false };
  const hay = `${line.tone ?? ""} ${line.line}`.toLowerCase();
  const isSweet = /sayang|bub|cayang|love|muach|haru|rindu|kangen|manja|peluk|nyaman|hangat|manis/.test(hay);
  if (/ngambek|betmut|cemburu|jutek|sedih|tunggu|bingung|read ajaa|ditinggal/.test(hay)) {
    return { mood: "pout", isSweet };
  }
  if (/ketawa|tawa|geli|lucu|kiw|semangat|nakal|goda|pede|bahagia|seneng|asik|hepi/.test(hay)) {
    return { mood: "laugh", isSweet };
  }
  if (/malu|merona|haru|lembut|manis|hangat|manja|rindu|sayang|nyaman|peluk/.test(hay)) {
    return { mood: "shy", isSweet };
  }
  return { mood: "calm", isSweet };
}

function getFathurFrames(scene: StoryScene): string[] {
  if (scene.mood === "lateNight" || scene.fathur.emotion === "pout") {
    return [assetUrl("/assets/film3d/fathur-pout.jpg"), assetUrl("/assets/film3d/fathur-pout-2.jpg")];
  }
  if (scene.mood === "sunrise") {
    return [assetUrl("/assets/film3d/both-sunrise.jpg")];
  }
  return [
    assetUrl("/assets/film3d/fathur-evening.jpg"),
    assetUrl("/assets/film3d/fathur-evening-2.jpg"),
    assetUrl("/assets/film3d/fathur-evening-3.jpg"),
  ];
}

function getMayaFrames(scene: StoryScene): string[] {
  if (scene.maya.asleep) return [assetUrl("/assets/film3d/maya-sleep.jpg")];
  if (scene.maya.hasCakeCandle) return [assetUrl("/assets/film3d/maya-birthday.jpg")];
  if (scene.maya.hasRain) return [assetUrl("/assets/film3d/maya-rain.jpg")];
  if (scene.mood === "sunrise") return [assetUrl("/assets/film3d/both-sunrise.jpg")];
  return [
    assetUrl("/assets/film3d/maya-evening.jpg"),
    assetUrl("/assets/film3d/maya-evening-2.jpg"),
    assetUrl("/assets/film3d/maya-evening-3.jpg"),
  ];
}

function getFathurClipKey(scene: StoryScene): string {
  if (scene.mood === "lateNight" || scene.fathur.emotion === "pout") return "fathur-pout";
  if (scene.mood === "sunrise") return "both-sunrise";
  return "fathur-evening";
}

function getMayaClipKey(scene: StoryScene): string {
  if (scene.maya.asleep) return "maya-sleep";
  if (scene.maya.hasCakeCandle) return "maya-birthday";
  if (scene.maya.hasRain) return "maya-rain";
  if (scene.mood === "sunrise") return "both-sunrise";
  return "maya-evening";
}

function pickPoseIndex(mood: ActingMood, total: number, fallback: number): number {
  if (total <= 1) return 0;
  if (total === 2) return mood === "calm" ? fallback % 2 : 1;
  if (mood === "laugh") return 1;
  if (mood === "shy") return 2;
  return fallback % total;
}

function LoopingClip({
  src,
  alt,
  playing,
  className = "",
}: {
  src: string;
  alt: string;
  playing: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (playing) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [playing, src]);
  return (
    <video
      ref={ref}
      src={src}
      aria-label={alt}
      className={`cine3d-video ${className}`}
      autoPlay
      loop
      muted
      playsInline
    />
  );
}

interface DualHomeStageProps {
  scene: StoryScene;
  activeMsgIndex: number;
  activeSpeaker?: "fathur" | "maya" | "narrator" | "none";
  activeLine?: SpokenLine;
  isSpeaking?: boolean;
  cinemaMode?: boolean;
  showPhonePopup?: boolean;
}

export function DualHomeStage({
  scene,
  activeMsgIndex,
  activeSpeaker = "none",
  activeLine,
  isSpeaking = true,
  cinemaMode = false,
  showPhonePopup = true,
}: DualHomeStageProps) {
  const isSunriseFinale = scene.mood === "sunrise";
  const fathurActive = activeSpeaker === "fathur";
  const mayaActive = activeSpeaker === "maya";

  const fathurFrames = useMemo(() => getFathurFrames(scene), [scene]);
  const mayaFrames = useMemo(() => getMayaFrames(scene), [scene]);
  const fathurVideo = getFilmVideoSrc(getFathurClipKey(scene));
  const mayaVideo = getFilmVideoSrc(getMayaClipKey(scene));
  const sunriseVideo = getFilmVideoSrc("both-sunrise");

  const { mood: actingMood, isSweet } = useMemo(() => classifyActing(activeLine), [activeLine]);

  const [fathurFrameIdx, setFathurFrameIdx] = useState(0);
  const [mayaFrameIdx, setMayaFrameIdx] = useState(0);
  const [heartKey, setHeartKey] = useState(0);
  const [pulseDir, setPulseDir] = useState<"to-maya" | "to-fathur" | null>(null);
  const [pulseKey, setPulseKey] = useState(0);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  // Reset frame index whenever scene changes
  useEffect(() => {
    setFathurFrameIdx(0);
    setMayaFrameIdx(0);
  }, [scene.id]);

  // Direct emotion-reactive acting whenever a new dialogue line plays
  useEffect(() => {
    if (!activeLine) return;
    if (fathurActive) {
      setFathurFrameIdx((prev) => pickPoseIndex(actingMood, fathurFrames.length, prev + 1));
      setPulseDir("to-maya");
      setPulseKey((k) => k + 1);
      // Maya listens and reacts subtly a beat later
      if (mayaFrames.length > 1) {
        const reactTimer = window.setTimeout(() => {
          setMayaFrameIdx(actingMood === "laugh" ? 1 : actingMood === "shy" ? Math.min(2, mayaFrames.length - 1) : 0);
        }, 720);
        return () => window.clearTimeout(reactTimer);
      }
    } else if (mayaActive) {
      setMayaFrameIdx((prev) => pickPoseIndex(actingMood, mayaFrames.length, prev + 1));
      setPulseDir("to-fathur");
      setPulseKey((k) => k + 1);
      if (fathurFrames.length > 1) {
        const reactTimer = window.setTimeout(() => {
          setFathurFrameIdx(actingMood === "laugh" ? 1 : actingMood === "shy" ? Math.min(2, fathurFrames.length - 1) : 0);
        }, 760);
        return () => window.clearTimeout(reactTimer);
      }
    }
  }, [activeLine, fathurActive, mayaActive, actingMood, fathurFrames.length, mayaFrames.length]);

  // Trigger warm floating heart shimmer on sweet lines
  useEffect(() => {
    if (!isSweet || !isSpeaking) return;
    setHeartKey((k) => k + 1);
  }, [isSweet, isSpeaking, activeLine, activeMsgIndex]);

  // Gentle organic secondary micro-beats so characters never stay frozen mid-sentence
  useEffect(() => {
    if (!isSpeaking) return;
    const fId = window.setInterval(() => {
      if (fathurFrames.length > 1 && !fathurActive) {
        setFathurFrameIdx((i) => (i + 1) % fathurFrames.length);
      }
    }, 4300);
    const mId = window.setInterval(() => {
      if (mayaFrames.length > 1 && !mayaActive) {
        setMayaFrameIdx((i) => (i + 1) % mayaFrames.length);
      }
    }, 4700);
    return () => {
      window.clearInterval(fId);
      window.clearInterval(mId);
    };
  }, [isSpeaking, fathurActive, mayaActive, fathurFrames.length, mayaFrames.length]);

  const handleMouseMove = useCallback((e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    setParallax({ x: Number((nx * 7).toFixed(2)), y: Number((ny * 5).toFixed(2)) });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setParallax({ x: 0, y: 0 });
  }, []);

  const activeFathurIdx = Math.min(fathurFrameIdx, fathurFrames.length - 1);
  const activeMayaIdx = Math.min(mayaFrameIdx, mayaFrames.length - 1);

  const stageStyle = {
    "--px": `${parallax.x}px`,
    "--py": `${parallax.y}px`,
  } as CSSProperties;

  const activeMsg = scene.messages[Math.min(activeMsgIndex, scene.messages.length - 1)];
  const toastAvatar =
    activeMsg?.from === "fathur"
      ? fathurFrames[activeFathurIdx]
      : activeMsg?.from === "maya"
      ? mayaFrames[activeMayaIdx]
      : undefined;

  return (
    <div
      className={`cine3d-frame ${cinemaMode ? "is-cinema" : ""} ${!isSpeaking ? "is-paused" : ""}`}
      style={stageStyle}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {isSunriseFinale ? (
        <div className="cine3d-single">
          {sunriseVideo ? (
            <LoopingClip
              src={sunriseVideo}
              alt="Fathur dan Maya tersenyum bersama di bawah matahari pagi"
              playing={isSpeaking}
              className="is-sunrise"
            />
          ) : (
            <div className="cine3d-actor-parallax">
              <div className={`cine3d-actor cine-breath-slow ${actingMood === "laugh" ? "act-laugh" : actingMood === "shy" ? "act-shy" : ""}`}>
                <img
                  src={assetUrl("/assets/film3d/both-sunrise.jpg")}
                  alt="Fathur dan Maya tersenyum bersama di bawah matahari pagi"
                  className="cine3d-frame-img is-visible"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = assetUrl("/assets/film3d/fathur-evening.jpg");
                  }}
                />
              </div>
            </div>
          )}
          <CinemaAtmosphere mood={scene.mood} side="both" heartBurstKey={heartKey} />
          <div className="cine3d-vignette" aria-hidden="true" />
          <div className="cine3d-single-badge">
            <span className="cine3d-dot" />
            <span>Tuban &amp; Kawali · 0 km di Hati</span>
          </div>
          <PhoneChatPopup
            scene={scene}
            activeMsgIndex={activeMsgIndex}
            visible={showPhonePopup}
            avatarSrc={toastAvatar}
          />
        </div>
      ) : (
        <div className="cine3d-split">
          {/* LEFT: FATHUR ANIMATED 3D CHARACTER SEQUENCE */}
          <div className={`cine3d-shot ${fathurActive ? "is-active" : mayaActive ? "is-soft" : ""}`}>
            {fathurVideo ? (
              <LoopingClip
                src={fathurVideo}
                alt={`Fathur di ${scene.fathur.city}`}
                playing={isSpeaking}
              />
            ) : (
              <div className="cine3d-actor-parallax">
                <div
                  className={`cine3d-actor cine-breath-left ${fathurActive ? "is-talking" : ""} ${
                    fathurActive ? `act-${actingMood}` : ""
                  }`}
                >
                  {fathurFrames.map((src, idx) => (
                    <img
                      key={src}
                      src={src}
                      alt={`Fathur di ${scene.fathur.city}`}
                      className={`cine3d-frame-img ${idx === activeFathurIdx ? "is-visible" : ""}`}
                    />
                  ))}
                </div>
              </div>
            )}
            <CinemaAtmosphere
              mood={scene.mood}
              side="fathur"
              phonePulse={fathurActive || Boolean(scene.fathur.phoneActive)}
              heartBurstKey={fathurActive ? heartKey : 0}
            />
            <div className="cine3d-vignette" aria-hidden="true" />
            <div className="cine3d-corner top-left">
              <span className={`cine3d-pill ${fathurActive ? "speaking" : ""}`}>
                {fathurActive && (
                  <span className="eq-bars" aria-hidden="true">
                    <i /><i /><i />
                  </span>
                )}
                Fathur · {scene.fathur.city}
              </span>
            </div>
          </div>

          {/* Delicate glowing center hairline divider + traveling message spark */}
          <div className="cine3d-seam" aria-hidden="true">
            <span className="cine3d-dist">{scene.distanceLabel}</span>
            {pulseDir && (
              <span key={pulseKey} className={`cine3d-signal-spark ${pulseDir}`} />
            )}
          </div>

          {/* RIGHT: MAYA ANIMATED 3D CHARACTER SEQUENCE */}
          <div className={`cine3d-shot ${mayaActive ? "is-active" : fathurActive ? "is-soft" : ""}`}>
            {mayaVideo ? (
              <LoopingClip
                src={mayaVideo}
                alt={`Maya di ${scene.maya.city}`}
                playing={isSpeaking}
              />
            ) : (
              <div className="cine3d-actor-parallax right">
                <div
                  className={`cine3d-actor ${
                    scene.maya.asleep ? "cine-breath-sleep" : "cine-breath-right"
                  } ${mayaActive && !scene.maya.asleep ? "is-talking" : ""} ${
                    mayaActive && !scene.maya.asleep ? `act-${actingMood}` : ""
                  }`}
                >
                  {mayaFrames.map((src, idx) => (
                    <img
                      key={src}
                      src={src}
                      alt={`Maya di ${scene.maya.city}`}
                      className={`cine3d-frame-img ${idx === activeMayaIdx ? "is-visible" : ""}`}
                    />
                  ))}
                </div>
              </div>
            )}
            <CinemaAtmosphere
              mood={scene.mood}
              side="maya"
              hasRain={Boolean(scene.maya.hasRain)}
              hasCandle={Boolean(scene.maya.hasCakeCandle)}
              asleep={Boolean(scene.maya.asleep)}
              phonePulse={mayaActive || Boolean(scene.maya.phoneActive)}
              heartBurstKey={mayaActive && !scene.maya.asleep ? heartKey : 0}
            />
            <div className="cine3d-vignette" aria-hidden="true" />
            <div className="cine3d-corner top-right">
              <span className={`cine3d-pill maya ${mayaActive ? "speaking" : ""}`}>
                {mayaActive && !scene.maya.asleep && (
                  <span className="eq-bars" aria-hidden="true">
                    <i /><i /><i />
                  </span>
                )}
                Maya · {scene.maya.city}
              </span>
            </div>
          </div>

          {/* Subtle frosted-glass chat notification toast floating along bottom edge */}
          <PhoneChatPopup
            scene={scene}
            activeMsgIndex={activeMsgIndex}
            visible={showPhonePopup}
            avatarSrc={toastAvatar}
          />
        </div>
      )}

      {!cinemaMode && !isSunriseFinale && (
        <div className="cine3d-thoughts">
          <div className="pov-thought">
            <span className="mono-label accent-label">Isi Hati Fathur</span>
            <p>{scene.fathur.thought}</p>
          </div>
          <div className="pov-thought right">
            <span className="mono-label accent-label">Isi Hati Maya</span>
            <p>{scene.maya.thought}</p>
          </div>
        </div>
      )}
    </div>
  );
}
