import { useEffect, useMemo, useRef, useState } from "react";
import type { StoryScene } from "../data/storyScenes";
import { getFilmVideoSrc } from "../data/videoManifest";
import { CinemaAtmosphere } from "./CinemaAtmosphere";
import { PhoneChatPopup } from "./PhoneChatPopup";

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

function getFathurFrames(scene: StoryScene): string[] {
  if (scene.mood === "lateNight" || scene.fathur.emotion === "pout") {
    return ["/assets/film3d/fathur-pout.jpg", "/assets/film3d/fathur-pout-2.jpg"];
  }
  if (scene.mood === "sunrise") {
    return ["/assets/film3d/both-sunrise.jpg"];
  }
  return [
    "/assets/film3d/fathur-evening.jpg",
    "/assets/film3d/fathur-evening-2.jpg",
    "/assets/film3d/fathur-evening-3.jpg",
  ];
}

function getMayaFrames(scene: StoryScene): string[] {
  if (scene.maya.asleep) return ["/assets/film3d/maya-sleep.jpg"];
  if (scene.maya.hasCakeCandle) return ["/assets/film3d/maya-birthday.jpg"];
  if (scene.maya.hasRain) return ["/assets/film3d/maya-rain.jpg"];
  if (scene.mood === "sunrise") return ["/assets/film3d/both-sunrise.jpg"];
  return [
    "/assets/film3d/maya-evening.jpg",
    "/assets/film3d/maya-evening-2.jpg",
    "/assets/film3d/maya-evening-3.jpg",
  ];
}

interface DualHomeStageProps {
  scene: StoryScene;
  activeMsgIndex: number;
  activeSpeaker?: "fathur" | "maya" | "narrator" | "none";
  isSpeaking?: boolean;
  cinemaMode?: boolean;
  showPhonePopup?: boolean;
}

export function DualHomeStage({
  scene,
  activeMsgIndex,
  activeSpeaker = "none",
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

  const [fathurFrameIdx, setFathurFrameIdx] = useState(0);
  const [mayaFrameIdx, setMayaFrameIdx] = useState(0);

  // Reset frame index whenever scene changes
  useEffect(() => {
    setFathurFrameIdx(0);
    setMayaFrameIdx(0);
  }, [scene.id]);

  // Continuous living pose animation loop for Fathur (pauses when film is paused)
  useEffect(() => {
    if (!isSpeaking || fathurFrames.length <= 1) return;
    const intervalMs = fathurActive ? 2100 : 3400;
    const id = window.setInterval(() => {
      setFathurFrameIdx((i) => (i + 1) % fathurFrames.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [isSpeaking, fathurActive, fathurFrames.length]);

  // Continuous living pose animation loop for Maya (offset timing so both feel organic)
  useEffect(() => {
    if (!isSpeaking || mayaFrames.length <= 1) return;
    const intervalMs = mayaActive ? 2250 : 3650;
    const id = window.setInterval(() => {
      setMayaFrameIdx((i) => (i + 1) % mayaFrames.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [isSpeaking, mayaActive, mayaFrames.length]);

  // Expressive immediate pose reaction whenever a new chat message lands
  useEffect(() => {
    if (fathurFrames.length > 1 && fathurActive) {
      setFathurFrameIdx((activeMsgIndex % (fathurFrames.length - 1)) + 1);
    }
    if (mayaFrames.length > 1 && mayaActive) {
      setMayaFrameIdx((activeMsgIndex % (mayaFrames.length - 1)) + 1);
    }
  }, [activeMsgIndex, fathurActive, mayaActive, fathurFrames.length, mayaFrames.length]);

  const activeFathurIdx = Math.min(fathurFrameIdx, fathurFrames.length - 1);
  const activeMayaIdx = Math.min(mayaFrameIdx, mayaFrames.length - 1);

  return (
    <div className={`cine3d-frame ${cinemaMode ? "is-cinema" : ""} ${!isSpeaking ? "is-paused" : ""}`}>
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
            <div className="cine3d-actor cine-breath-slow">
              <img
                src="/assets/film3d/both-sunrise.jpg"
                alt="Fathur dan Maya tersenyum bersama di bawah matahari pagi"
                className="cine3d-frame-img is-visible"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = "/assets/film3d/fathur-evening.jpg";
                }}
              />
            </div>
          )}
          <CinemaAtmosphere mood={scene.mood} side="both" />
          <div className="cine3d-vignette" aria-hidden="true" />
          <div className="cine3d-single-badge">
            <span className="cine3d-dot" />
            <span>Tuban &amp; Kawali · 0 km di Hati</span>
          </div>
          <PhoneChatPopup
            scene={scene}
            activeMsgIndex={activeMsgIndex}
            visible={showPhonePopup}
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
              <div className={`cine3d-actor cine-breath-left ${fathurActive ? "is-talking" : ""}`}>
                {fathurFrames.map((src, idx) => (
                  <img
                    key={src}
                    src={src}
                    alt={`Fathur di ${scene.fathur.city}`}
                    className={`cine3d-frame-img ${idx === activeFathurIdx ? "is-visible" : ""}`}
                  />
                ))}
              </div>
            )}
            <CinemaAtmosphere
              mood={scene.mood}
              side="fathur"
              phonePulse={fathurActive || Boolean(scene.fathur.phoneActive)}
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

          {/* Delicate glowing center hairline divider */}
          <div className="cine3d-seam" aria-hidden="true">
            <span className="cine3d-dist">{scene.distanceLabel}</span>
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
              <div
                className={`cine3d-actor ${
                  scene.maya.asleep ? "cine-breath-sleep" : "cine-breath-right"
                } ${mayaActive && !scene.maya.asleep ? "is-talking" : ""}`}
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
            )}
            <CinemaAtmosphere
              mood={scene.mood}
              side="maya"
              hasRain={Boolean(scene.maya.hasRain)}
              hasCandle={Boolean(scene.maya.hasCakeCandle)}
              asleep={Boolean(scene.maya.asleep)}
              phonePulse={mayaActive || Boolean(scene.maya.phoneActive)}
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
