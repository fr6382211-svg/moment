import type { StoryScene } from "../data/storyScenes";
import { PhoneChatPopup } from "./PhoneChatPopup";

function getFathurImage(scene: StoryScene): string {
  if (scene.mood === "lateNight" || scene.fathur.emotion === "pout") {
    return "/assets/film3d/fathur-pout.jpg";
  }
  if (scene.mood === "sunrise") {
    return "/assets/film3d/both-sunrise.jpg";
  }
  return "/assets/film3d/fathur-evening.jpg";
}

function getMayaImage(scene: StoryScene): string {
  if (scene.maya.asleep) return "/assets/film3d/maya-sleep.jpg";
  if (scene.maya.hasCakeCandle) return "/assets/film3d/maya-birthday.jpg";
  if (scene.maya.hasRain) return "/assets/film3d/maya-rain.jpg";
  if (scene.mood === "sunrise") return "/assets/film3d/both-sunrise.jpg";
  return "/assets/film3d/maya-evening.jpg";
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
  cinemaMode = false,
  showPhonePopup = true,
}: DualHomeStageProps) {
  const isSunriseFinale = scene.mood === "sunrise";
  const fathurActive = activeSpeaker === "fathur";
  const mayaActive = activeSpeaker === "maya";

  const fathurImg = getFathurImage(scene);
  const mayaImg = getMayaImage(scene);

  return (
    <div className={`cine3d-frame ${cinemaMode ? "is-cinema" : ""}`}>
      {isSunriseFinale ? (
        <div className="cine3d-single">
          <img
            src="/assets/film3d/both-sunrise.jpg"
            alt="Fathur dan Maya tersenyum bersama di bawah matahari pagi"
            className="cine3d-img ken-burns-slow"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = "/assets/film3d/fathur-evening.jpg";
            }}
          />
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
          {/* LEFT: FATHUR 3D FILM SHOT */}
          <div className={`cine3d-shot ${fathurActive ? "is-active" : mayaActive ? "is-soft" : ""}`}>
            <img
              key={fathurImg}
              src={fathurImg}
              alt={`Fathur di ${scene.fathur.city}`}
              className="cine3d-img ken-burns-left"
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

          {/* RIGHT: MAYA 3D FILM SHOT */}
          <div className={`cine3d-shot ${mayaActive ? "is-active" : fathurActive ? "is-soft" : ""}`}>
            <img
              key={mayaImg}
              src={mayaImg}
              alt={`Maya di ${scene.maya.city}`}
              className="cine3d-img ken-burns-right"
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
