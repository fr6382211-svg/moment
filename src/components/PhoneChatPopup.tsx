import type { StoryScene } from "../data/storyScenes";

interface PhoneChatPopupProps {
  scene: StoryScene;
  activeMsgIndex: number;
  visible: boolean;
  compact?: boolean;
}

/**
 * Sleek, Apple-style translucent frosted-glass notification bubble
 * that glides in quietly at the lower edge — never blocking either character's face!
 */
export function PhoneChatPopup({
  scene,
  activeMsgIndex,
  visible,
}: PhoneChatPopupProps) {
  if (!visible || scene.messages.length === 0) return null;
  const msg = scene.messages[Math.min(activeMsgIndex, scene.messages.length - 1)];
  if (!msg) return null;

  const isAnon = scene.platform.toLowerCase().includes("chatbot");
  const isTele = scene.platform.toLowerCase().includes("telegram") && !isAnon;
  const appLabel = isAnon
    ? "Anonymous Chat"
    : isTele
    ? "Telegram · za"
    : scene.platform.toLowerCase().includes("instagram")
    ? "Instagram"
    : "WhatsApp · tintakuuuu";

  const isFathur = msg.from === "fathur";
  const isSystem = msg.from === "system";
  const senderLabel = isSystem
    ? appLabel
    : isFathur
    ? "Fathur · Tuban"
    : "Maya · Kawali";

  return (
    <div
      key={`${scene.id}-${activeMsgIndex}`}
      className={`glass-toast ${isFathur ? "align-left" : isSystem ? "align-center" : "align-right"}`}
      aria-live="polite"
    >
      <div className="gt-avatar-wrap">
        {isSystem ? (
          <span className="gt-sys-dot">✦</span>
        ) : (
          <img
            src={isFathur ? "/assets/film3d/fathur-evening.jpg" : "/assets/film3d/maya-evening.jpg"}
            alt={senderLabel}
            className="gt-avatar"
          />
        )}
      </div>
      <div className="gt-body">
        <div className="gt-meta">
          <span className="gt-sender">{senderLabel}</span>
          <span className="gt-app">
            {isSystem ? scene.date : `${msg.time ?? scene.clockDisplay} · ${appLabel}`}
          </span>
        </div>
        <div className="gt-text">{msg.text}</div>
      </div>
      {isFathur && <span className="gt-ticks" aria-hidden="true">✓✓</span>}
    </div>
  );
}
