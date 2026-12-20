import type { FathurEmotion, MayaEmotion, RoomMood, StoryScene } from "../data/storyScenes";

interface SkyTheme {
  top: string;
  bottom: string;
  roomWall: string;
  roomFloor: string;
  lampOpacity: number;
  starsOpacity: number;
  sunOpacity: number;
  moonOpacity: number;
}

const MOOD_THEME: Record<RoomMood, SkyTheme> = {
  twilight: {
    top: "#3A3A5A",
    bottom: "#C98972",
    roomWall: "#F2E2D0",
    roomFloor: "#DEC7AE",
    lampOpacity: 0.72,
    starsOpacity: 0.45,
    sunOpacity: 0.15,
    moonOpacity: 0.4,
  },
  evening: {
    top: "#22263C",
    bottom: "#5D5266",
    roomWall: "#EFE0CD",
    roomFloor: "#D8C1A8",
    lampOpacity: 0.88,
    starsOpacity: 0.85,
    sunOpacity: 0,
    moonOpacity: 0.85,
  },
  golden: {
    top: "#6B566E",
    bottom: "#E7A977",
    roomWall: "#F6E7D4",
    roomFloor: "#E2CAAE",
    lampOpacity: 0.65,
    starsOpacity: 0.25,
    sunOpacity: 0.48,
    moonOpacity: 0,
  },
  birthday: {
    top: "#1D1F36",
    bottom: "#463954",
    roomWall: "#ECE0D1",
    roomFloor: "#D4BEA6",
    lampOpacity: 0.94,
    starsOpacity: 1,
    sunOpacity: 0,
    moonOpacity: 0.95,
  },
  lateNight: {
    top: "#141828",
    bottom: "#29314A",
    roomWall: "#DFD2C3",
    roomFloor: "#C6B19A",
    lampOpacity: 0.45,
    starsOpacity: 0.9,
    sunOpacity: 0,
    moonOpacity: 0.9,
  },
  playful: {
    top: "#2A2B45",
    bottom: "#6F596B",
    roomWall: "#F3E4D2",
    roomFloor: "#DDC6AC",
    lampOpacity: 0.82,
    starsOpacity: 0.7,
    sunOpacity: 0,
    moonOpacity: 0.7,
  },
  warmGlow: {
    top: "#2D2537",
    bottom: "#8B5F58",
    roomWall: "#F6E3CE",
    roomFloor: "#DFC3A6",
    lampOpacity: 1,
    starsOpacity: 0.92,
    sunOpacity: 0.1,
    moonOpacity: 0.8,
  },
  rain: {
    top: "#4B5763",
    bottom: "#8F9AA3",
    roomWall: "#E4DCD4",
    roomFloor: "#CFC3B8",
    lampOpacity: 0.58,
    starsOpacity: 0,
    sunOpacity: 0,
    moonOpacity: 0,
  },
  sunrise: {
    top: "#D89A7E",
    bottom: "#FCE1B8",
    roomWall: "#FAF0E1",
    roomFloor: "#E8D3B8",
    lampOpacity: 0.35,
    starsOpacity: 0,
    sunOpacity: 0.9,
    moonOpacity: 0,
  },
};

function FathurFace({ emotion, talking }: { emotion: FathurEmotion; talking: boolean }) {
  const showBlush =
    emotion === "blush" || emotion === "softLove" || emotion === "shySmile" || emotion === "peaceful";
  const happyEyes = emotion === "happy" || emotion === "softLove" || emotion === "peaceful";
  const poutBrows = emotion === "pout";
  const worryBrows = emotion === "apology";

  return (
    <g>
      {showBlush && (
        <>
          <ellipse cx="143" cy="185" rx="7.5" ry="4" fill="#CE7A68" opacity={emotion === "blush" ? 0.58 : 0.34} />
          <ellipse cx="177" cy="185" rx="7.5" ry="4" fill="#CE7A68" opacity={emotion === "blush" ? 0.58 : 0.34} />
        </>
      )}

      {/* Full natural dark eyebrows matching Fathur's photo */}
      {poutBrows ? (
        <>
          <path d="M139 164.5 L154 167.5" stroke="#1B1613" strokeWidth="3.0" strokeLinecap="round" />
          <path d="M181 164.5 L166 167.5" stroke="#1B1613" strokeWidth="3.0" strokeLinecap="round" />
        </>
      ) : worryBrows ? (
        <>
          <path d="M139 168 L154 164" stroke="#1B1613" strokeWidth="2.9" strokeLinecap="round" />
          <path d="M181 168 L166 164" stroke="#1B1613" strokeWidth="2.9" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M139.5 165 Q147 162 154 165.5" stroke="#1B1613" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <path d="M166 165.5 Q173 162 180.5 165" stroke="#1B1613" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </>
      )}

      {/* Eyes behind glasses */}
      {happyEyes ? (
        <>
          <path d="M142.5 176.5 Q147 172.5 151.5 176.5" stroke="#1E1714" strokeWidth="2.0" fill="none" strokeLinecap="round" />
          <path d="M168.5 176.5 Q173 172.5 177.5 176.5" stroke="#1E1714" strokeWidth="2.0" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <g className="char-blink">
          <circle cx="147.2" cy="176" r="2.6" fill="#1B1512" />
          <circle cx="172.8" cy="176" r="2.6" fill="#1B1512" />
          <circle cx="148.1" cy="175" r="0.9" fill="#FFFBF4" />
          <circle cx="173.7" cy="175" r="0.9" fill="#FFFBF4" />
        </g>
      )}

      {/* Signature bold black square-rounded glasses with corner rivets */}
      <g>
        <rect x="135.5" y="169" width="21.5" height="15.5" rx="4.2" fill="#FFFFFF" fillOpacity="0.14" stroke="#1A1716" strokeWidth="2.6" />
        <rect x="163" y="169" width="21.5" height="15.5" rx="4.2" fill="#FFFFFF" fillOpacity="0.14" stroke="#1A1716" strokeWidth="2.6" />
        <path d="M157 174 Q160 172.2 163 174" stroke="#1A1716" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <line x1="132" y1="173.5" x2="135.5" y2="173.5" stroke="#1A1716" strokeWidth="2.2" />
        <line x1="184.5" y1="173.5" x2="188" y2="173.5" stroke="#1A1716" strokeWidth="2.2" />
        {/* Silver corner rivets */}
        <circle cx="137.4" cy="171.6" r="0.7" fill="#EAE6E0" />
        <circle cx="182.6" cy="171.6" r="0.7" fill="#EAE6E0" />
        {/* Subtle lens sheen */}
        <path d="M139 172.5 L143 172.5" stroke="#FFFFFF" strokeWidth="1" opacity="0.5" strokeLinecap="round" />
        <path d="M166.5 172.5 L170.5 172.5" stroke="#FFFFFF" strokeWidth="1" opacity="0.5" strokeLinecap="round" />
      </g>

      {/* Subtle cute nose */}
      <path d="M158.2 183 Q160 185 161.8 183" stroke="#9C6A4A" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.75" />

      {/* Mouth — including Fathur's signature cute pout from the photo */}
      {talking ? (
        <ellipse cx="160" cy="192" rx="4.6" ry="3.2" fill="#8C4E42" className="mouth-talk" />
      ) : (
        <>
          {emotion === "pout" && (
            <g>
              <path d="M152 191.5 Q160 187.5 168 191.5" stroke="#854D40" strokeWidth="2.1" fill="none" strokeLinecap="round" />
              <path d="M155 194.2 Q160 192.4 165 194.2" stroke="#AE6D5D" strokeWidth="1.2" fill="none" strokeLinecap="round" />
            </g>
          )}
          {emotion === "apology" && (
            <path d="M155 192 Q160 189 165 192" stroke="#854D40" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          )}
          {emotion === "curious" && (
            <path d="M154.5 190.8 Q160 193.4 165.5 190.2" stroke="#854D40" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          )}
          {(emotion === "happy" || emotion === "softLove" || emotion === "peaceful") && (
            <path d="M152.5 189.8 Q160 196.2 167.5 189.8" stroke="#854D40" strokeWidth="1.95" fill="none" strokeLinecap="round" />
          )}
          {(emotion === "blush" || emotion === "shySmile") && (
            <path d="M154 190.8 Q160 194.6 166 190.5" stroke="#854D40" strokeWidth="1.85" fill="none" strokeLinecap="round" />
          )}
        </>
      )}
    </g>
  );
}

function MayaFace({ emotion, talking }: { emotion: MayaEmotion; talking: boolean }) {
  const showBlush =
    emotion === "blush" || emotion === "softLove" || emotion === "happy" || emotion === "peaceful";
  const asleep = emotion === "sleep";
  const happyEyes = emotion === "happy" || emotion === "softLove" || emotion === "peaceful";
  const worried = emotion === "worried" || emotion === "tears";

  return (
    <g>
      {showBlush && (
        <>
          <ellipse cx="144" cy="184" rx="8.5" ry="4.5" fill="#DF8E82" opacity={emotion === "blush" ? 0.68 : 0.4} />
          <ellipse cx="176" cy="184" rx="8.5" ry="4.5" fill="#DF8E82" opacity={emotion === "blush" ? 0.68 : 0.4} />
        </>
      )}

      {worried ? (
        <>
          <path d="M142 170 L153 166" stroke="#3B2B23" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M178 170 L167 166" stroke="#3B2B23" strokeWidth="1.7" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M143 167 Q148 164.5 153 167" stroke="#3B2B23" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M167 167 Q172 164.5 177 167" stroke="#3B2B23" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </>
      )}

      {asleep ? (
        <>
          <path d="M144 176 Q148.5 180 153 176" stroke="#2A1F1A" strokeWidth="1.9" fill="none" strokeLinecap="round" />
          <path d="M167 176 Q171.5 180 176 176" stroke="#2A1F1A" strokeWidth="1.9" fill="none" strokeLinecap="round" />
        </>
      ) : happyEyes ? (
        <>
          <path d="M144 176 Q148.5 171 153 176" stroke="#2A1F1A" strokeWidth="2.0" fill="none" strokeLinecap="round" />
          <path d="M167 176 Q171.5 171 176 176" stroke="#2A1F1A" strokeWidth="2.0" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <g className="char-blink">
          <circle cx="148.5" cy="176" r="2.8" fill="#2A1F1A" />
          <circle cx="171.5" cy="176" r="2.8" fill="#2A1F1A" />
          <circle cx="149.4" cy="175" r="0.95" fill="#FFFBF4" />
          <circle cx="172.4" cy="175" r="0.95" fill="#FFFBF4" />
        </g>
      )}

      {emotion === "tears" && (
        <g className="char-tear">
          <path d="M146 181 Q143.5 186 146 188 Q148.5 186 146 181 Z" fill="#8CC0D8" opacity="0.9" />
          <path d="M174 181 Q171.5 186 174 188 Q176.5 186 174 181 Z" fill="#8CC0D8" opacity="0.9" />
        </g>
      )}

      {/* Subtle warm nose */}
      <path d="M158.8 182.2 Q160 184 161.2 182.2" stroke="#B68262" strokeWidth="1.1" fill="none" strokeLinecap="round" opacity="0.7" />

      {talking && !asleep ? (
        <ellipse cx="160" cy="190" rx="4.2" ry="3" fill="#B55859" className="mouth-talk" />
      ) : (
        <>
          {asleep && (
            <path d="M156.5 189.5 Q160 191.5 163.5 189.5" stroke="#B55859" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          )}
          {emotion === "tears" && (
            <path d="M155 192 Q160 187.5 165 192" stroke="#B55859" strokeWidth="1.7" fill="none" strokeLinecap="round" />
          )}
          {emotion === "worried" && (
            <circle cx="160" cy="190" r="2.2" fill="none" stroke="#B55859" strokeWidth="1.6" />
          )}
          {emotion === "curious" && (
            <path d="M154.5 189 Q160 192.6 165.5 189" stroke="#B55859" strokeWidth="1.75" fill="none" strokeLinecap="round" />
          )}
          {(emotion === "happy" || emotion === "softLove" || emotion === "peaceful") && (
            <path d="M152.2 187.8 Q160 195.8 167.8 187.8" fill="#C96A6B" fillOpacity="0.24" stroke="#B55859" strokeWidth="1.9" strokeLinecap="round" />
          )}
          {emotion === "blush" && (
            <path d="M153.5 188.6 Q160 194 166.5 188.4" stroke="#B55859" strokeWidth="1.85" fill="none" strokeLinecap="round" />
          )}
        </>
      )}
    </g>
  );
}

interface DualHomeStageProps {
  scene: StoryScene;
  activeMsgIndex: number;
  activeSpeaker?: "fathur" | "maya" | "narrator" | "none";
  isSpeaking?: boolean;
  cinemaMode?: boolean;
}

export function DualHomeStage({
  scene,
  activeMsgIndex,
  activeSpeaker = "none",
  isSpeaking = false,
  cinemaMode = false,
}: DualHomeStageProps) {
  const sky = MOOD_THEME[scene.mood];
  const activeMsg = scene.messages[activeMsgIndex] ?? scene.messages[0];
  const fathurActive = activeSpeaker === "fathur";
  const mayaActive = activeSpeaker === "maya";
  const fathurDim = mayaActive && !scene.maya.asleep;
  const mayaDim = fathurActive;

  const orbDir =
    fathurActive || activeMsg?.from === "fathur"
      ? "go-right"
      : mayaActive || activeMsg?.from === "maya"
      ? "go-left"
      : "idle";

  const showMotes =
    scene.mood === "birthday" || scene.mood === "warmGlow" || scene.mood === "sunrise" || scene.mood === "golden";

  return (
    <div className={`stage-shell mood-${scene.mood} ${cinemaMode ? "cinema-stage" : ""}`}>
      {/* LEFT HOME — FATHUR (TUBAN) */}
      <div
        className={`room-panel room-fathur ${fathurActive ? "is-speaking" : ""} ${fathurDim ? "is-listening" : ""}`}
      >
        <div className="room-label-bar">
          <span className="mono-label accent-label speaking-pill">
            {fathurActive ? (
              <>
                <span className="eq-bars" aria-hidden="true">
                  <i /><i /><i />
                </span>
                Fathur · Tuban
              </>
            ) : (
              "POV Fathur"
            )}
          </span>
          <span className="room-city">{scene.fathur.city}</span>
        </div>

        <svg viewBox="0 0 320 300" className="room-svg" role="img" aria-label={`Kamar Fathur di ${scene.fathur.city}`}>
          <defs>
            <linearGradient id={`skyF-${cinemaMode ? "c" : "p"}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={sky.top} />
              <stop offset="100%" stopColor={sky.bottom} />
            </linearGradient>
            <radialGradient id={`lampGlowF-${cinemaMode ? "c" : "p"}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFDFA8" stopOpacity={0.62 * sky.lampOpacity} />
              <stop offset="100%" stopColor="#FFDFA8" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`phoneGlowF-${cinemaMode ? "c" : "p"}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFE8BE" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#FFE8BE" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect x="0" y="0" width="320" height="236" fill={sky.roomWall} />
          <rect x="0" y="236" width="320" height="64" fill={sky.roomFloor} />
          <line x1="0" y1="236" x2="320" y2="236" stroke="#C5AC91" strokeWidth="1.5" />

          {/* Window overlooking Tuban coastal sky */}
          <rect x="34" y="28" width="120" height="106" rx="2" fill={`url(#skyF-${cinemaMode ? "c" : "p"})`} stroke="#7F6652" strokeWidth="4" />
          <g opacity={sky.starsOpacity} className="twinkle-group">
            <circle cx="56" cy="48" r="1.4" fill="#FFFBF4" />
            <circle cx="88" cy="42" r="1" fill="#FFFBF4" />
            <circle cx="122" cy="54" r="1.5" fill="#FFFBF4" />
            <circle cx="72" cy="68" r="1.1" fill="#FFFBF4" />
            <circle cx="136" cy="70" r="1" fill="#FFFBF4" />
          </g>
          <g opacity={sky.moonOpacity}>
            <circle cx="128" cy="52" r="11" fill="#FFF4D6" />
            <circle cx="133" cy="49" r="9.5" fill={sky.top} />
          </g>
          <circle cx="94" cy="112" r="22" fill="#FFE6A8" opacity={sky.sunOpacity} />
          <rect x="36" y="108" width="116" height="24" fill="#324B5E" opacity="0.45" />
          <path d="M40 116 Q70 112 100 116 T150 116" stroke="#FFF4D6" strokeWidth="1" fill="none" opacity="0.35" />
          <line x1="94" y1="28" x2="94" y2="134" stroke="#7F6652" strokeWidth="2.5" />
          <line x1="34" y1="84" x2="154" y2="84" stroke="#7F6652" strokeWidth="2.5" />
          <path d="M26 24 L48 24 Q42 82 40 144 L26 144 Z" fill="#EFE4D5" opacity="0.88" className="curtain-sway" />
          <path d="M140 24 L162 24 L162 144 L148 144 Q146 82 140 24 Z" fill="#EFE4D5" opacity="0.88" className="curtain-sway" />

          {/* Shelf, books, clock & note */}
          <rect x="210" y="64" width="84" height="6" rx="1" fill="#9E7E64" />
          <rect x="218" y="42" width="10" height="22" fill="#6D7D67" />
          <rect x="230" y="46" width="12" height="18" fill="#A95446" />
          <rect x="245" y="44" width="8" height="20" fill="#D5B692" />
          <rect x="268" y="76" width="22" height="20" fill="#FFF8EC" stroke="#D7C3AA" strokeWidth="0.8" transform="rotate(4 278 86)" />
          <text x="279" y="88" textAnchor="middle" fontSize="5" fill="#635147" fontFamily="monospace" transform="rotate(4 278 86)">12 Apr</text>

          {/* Desk lamp + digital clock */}
          <circle cx="62" cy="184" r="68" fill={`url(#lampGlowF-${cinemaMode ? "c" : "p"})`} />
          <rect x="24" y="218" width="76" height="44" rx="2" fill="#9B7A5E" />
          <rect x="29" y="205" width="32" height="13" rx="2" fill="#2A1F1A" />
          <text x="45" y="214" textAnchor="middle" fontSize="6.5" fill="#FFE2A8" fontFamily="monospace">{scene.clockDisplay}</text>
          <rect x="52" y="212" width="26" height="6" fill="#6B513D" />
          <line x1="65" y1="212" x2="65" y2="180" stroke="#6B513D" strokeWidth="3" />
          <path d="M47 182 L83 182 L75 162 L55 162 Z" fill="#D8A774" stroke="#6B513D" strokeWidth="1.2" />

          {/* Steaming warm mug */}
          <rect x="81" y="206" width="13" height="12" rx="2" fill="#FFF8EC" stroke="#8C7360" strokeWidth="1" />
          <path d="M94 209 Q99 212 94 215" fill="none" stroke="#8C7360" strokeWidth="1.1" />
          <path d="M85 203 Q83 198 86 194" stroke="#FFFFFF" strokeWidth="1.1" fill="none" opacity="0.65" className="steam-rise" />

          {/* Bed */}
          <rect x="116" y="220" width="174" height="58" rx="8" fill="#B89B82" />
          <rect x="122" y="212" width="52" height="24" rx="8" fill="#FFF6E8" stroke="#D9C4AA" strokeWidth="1" />

          {/* Warm dust motes */}
          {showMotes && (
            <g className="motes-float" fill="#FFE6A8" opacity="0.65">
              <circle cx="80" cy="145" r="1.5" />
              <circle cx="240" cy="128" r="1.3" />
              <circle cx="195" cy="108" r="1.2" />
            </g>
          )}

          {/* Character: Fathur (matched to real photo — cream ribbed zip shirt, bold black glasses, warm skin, full dark wavy hair) */}
          <g className={`char-breathe ${fathurActive ? "char-tilt-right" : ""}`}>
            {/* Cream/ivory ribbed zip overshirt (or dark jacket in Scene VII) */}
            <path
              d="M120 252 Q122 204 160 200 Q198 204 200 252 Z"
              fill={scene.fathur.wearingJacket ? "#343942" : "#F1EDE6"}
              stroke="#2A1F1A"
              strokeWidth="1.4"
            />
            {!scene.fathur.wearingJacket && (
              <>
                {/* Subtle vertical ribbed texture */}
                <line x1="138" y1="210" x2="138" y2="251" stroke="#DDD6CA" strokeWidth="1" />
                <line x1="146" y1="208" x2="146" y2="251" stroke="#DDD6CA" strokeWidth="1" />
                <line x1="174" y1="208" x2="174" y2="251" stroke="#DDD6CA" strokeWidth="1" />
                <line x1="182" y1="210" x2="182" y2="251" stroke="#DDD6CA" strokeWidth="1" />
                {/* Shirt collar & silver zipper */}
                <path d="M148 200 L160 218 L172 200" fill="#E6E0D5" stroke="#2A1F1A" strokeWidth="1.1" />
                <line x1="160" y1="218" x2="160" y2="252" stroke="#8F8A82" strokeWidth="1.4" />
                <rect x="158.2" y="220" width="3.6" height="5" rx="0.8" fill="#B6B3AE" />
              </>
            )}
            {scene.fathur.wearingJacket && (
              <path d="M150 204 L160 248 L170 204" fill="#F1EDE6" stroke="#2A1F1A" strokeWidth="1" />
            )}
            {/* Neck */}
            <rect x="152.5" y="193" width="15" height="14" rx="4" fill="#CE966C" />
            {/* Face — warm golden-tan skin */}
            <circle cx="160" cy="174" r="28" fill="#D9A378" stroke="#2A1F1A" strokeWidth="1.35" />
            {/* Ears */}
            <circle cx="131.5" cy="176" r="4.8" fill="#CE966C" />
            <circle cx="188.5" cy="176" r="4.8" fill="#CE966C" />
            {/* Short thick dark wavy hair swept gently up */}
            <path
              d="M130 173 Q127 148 144 139 Q160 132 178 140 Q192 149 190 173 Q185 153 173 151 Q160 155 148 149 Q136 153 130 173 Z"
              fill="#181412"
            />
            <path d="M143 144 Q158 136 175 144" stroke="#3B332F" strokeWidth="2.1" fill="none" strokeLinecap="round" opacity="0.55" />
            <path d="M149 150 Q160 144 172 148" stroke="#2F2824" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.65" />

            <FathurFace emotion={scene.fathur.emotion} talking={fathurActive && isSpeaking} />

            {scene.fathur.phoneActive && (
              <g className={fathurActive || activeMsg?.from === "fathur" ? "phone-send-pulse" : ""}>
                <circle cx="204" cy="206" r="30" fill={`url(#phoneGlowF-${cinemaMode ? "c" : "p"})`} />
                <rect x="196" y="193" width="16" height="26" rx="3" fill="#2A1F1A" transform="rotate(-14 204 206)" />
                <rect x="198" y="195.5" width="12" height="20" rx="1.5" fill="#FFF2D6" transform="rotate(-14 204 206)" />
                <circle cx="196" cy="214" r="6" fill="#D9A378" stroke="#2A1F1A" strokeWidth="1" />
              </g>
            )}
          </g>

          {scene.fathur.hasHeartGlow && (
            <path
              d="M214 146 C214 140 205 140 205 146 C205 151 214 157 214 157 C214 157 223 151 223 146 C223 140 214 140 214 146 Z"
              fill="#C76A58"
              opacity="0.82"
              className="heart-float"
            />
          )}

          {/* Small cozy plant */}
          <rect x="268" y="218" width="18" height="20" rx="2" fill="#B87A60" />
          <path d="M277 218 Q268 202 273 196 Q277 204 277 218 Z" fill="#62755D" />
          <path d="M277 218 Q286 200 282 194 Q277 204 277 218 Z" fill="#778E70" />
        </svg>

        {!cinemaMode && (
          <div className="pov-thought">
            <span className="mono-label">Isi Hati · {scene.fathur.activity}</span>
            <p>{scene.fathur.thought}</p>
          </div>
        )}
      </div>

      {/* CENTER BRIDGE — VIRAL REEL ANIMATED ARC & FLYING MESSAGE */}
      <div className="bridge-col" aria-hidden="true">
        <div className="bridge-line" />
        <div className={`bridge-traveler ${orbDir}`}>
          <span className="travel-heart">{scene.mood === "sunrise" ? "♡" : fathurActive ? "✉" : mayaActive ? "♡" : "✦"}</span>
        </div>
        <div className="bridge-orb-track">
          <span className={`bridge-spark ${orbDir}`} />
          <span className={`bridge-spark d2 ${orbDir}`} />
        </div>
        <div className="bridge-badge">{scene.distanceLabel}</div>
        <div className="bridge-line" />
      </div>

      {/* RIGHT HOME — MAYA (KAWALI · TASIKMALAYA) */}
      <div
        className={`room-panel room-maya ${mayaActive ? "is-speaking" : ""} ${mayaDim ? "is-listening" : ""}`}
      >
        <div className="room-label-bar">
          <span className="mono-label accent-label speaking-pill maya-pill">
            {mayaActive ? (
              scene.maya.asleep ? (
                "Maya · tertidur"
              ) : (
                <>
                  <span className="eq-bars" aria-hidden="true">
                    <i /><i /><i />
                  </span>
                  Maya · Kawali
                </>
              )
            ) : (
              "POV Maya"
            )}
          </span>
          <span className="room-city">{scene.maya.city}</span>
        </div>

        <svg viewBox="0 0 320 300" className="room-svg" role="img" aria-label={`Kamar Maya di ${scene.maya.city}`}>
          <defs>
            <linearGradient id={`skyM-${cinemaMode ? "c" : "p"}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={sky.top} />
              <stop offset="100%" stopColor={sky.bottom} />
            </linearGradient>
            <radialGradient id={`lampGlowM-${cinemaMode ? "c" : "p"}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFE1B0" stopOpacity={0.68 * sky.lampOpacity} />
              <stop offset="100%" stopColor="#FFE1B0" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`phoneGlowM-${cinemaMode ? "c" : "p"}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFE8C2" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#FFE8C2" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect x="0" y="0" width="320" height="236" fill={sky.roomWall} />
          <rect x="0" y="236" width="320" height="64" fill={sky.roomFloor} />
          <line x1="0" y1="236" x2="320" y2="236" stroke="#C5AC91" strokeWidth="1.5" />

          {/* Window overlooking Priangan hills */}
          <rect x="166" y="28" width="120" height="106" rx="2" fill={`url(#skyM-${cinemaMode ? "c" : "p"})`} stroke="#7F6652" strokeWidth="4" />
          <g opacity={sky.starsOpacity} className="twinkle-group">
            <circle cx="192" cy="46" r="1.4" fill="#FFFBF4" />
            <circle cx="222" cy="40" r="1.1" fill="#FFFBF4" />
            <circle cx="256" cy="52" r="1.5" fill="#FFFBF4" />
            <circle cx="206" cy="68" r="1" fill="#FFFBF4" />
          </g>
          <g opacity={sky.moonOpacity}>
            <circle cx="200" cy="52" r="10" fill="#FFF4D6" />
            <circle cx="205" cy="49" r="8.6" fill={sky.top} />
          </g>
          <circle cx="226" cy="108" r="22" fill="#FFE6A8" opacity={sky.sunOpacity} />
          <path d="M168 132 L168 110 Q200 92 228 110 Q258 94 284 108 L284 132 Z" fill="#415249" opacity="0.58" />

          {scene.maya.hasRain && (
            <g className="rain-streaks" stroke="#DCE7EF" strokeWidth="1.2" opacity="0.78">
              <line x1="184" y1="36" x2="176" y2="56" />
              <line x1="210" y1="48" x2="202" y2="68" />
              <line x1="242" y1="40" x2="234" y2="60" />
              <line x1="266" y1="64" x2="258" y2="84" />
              <line x1="196" y1="84" x2="188" y2="104" />
              <line x1="230" y1="92" x2="222" y2="112" />
              <line x1="258" y1="96" x2="250" y2="116" />
            </g>
          )}

          <line x1="226" y1="28" x2="226" y2="134" stroke="#7F6652" strokeWidth="2.5" />
          <line x1="166" y1="84" x2="286" y2="84" stroke="#7F6652" strokeWidth="2.5" />
          <path d="M160 28 Q226 44 292 28" stroke="#9E7E64" strokeWidth="0.9" fill="none" />
          {[174, 194, 214, 234, 254, 274].map((x, i) => (
            <circle
              key={x}
              cx={x}
              cy={34 + (i === 2 || i === 3 ? 3 : 0)}
              r="2.4"
              fill="#FFE2A1"
              opacity={sky.lampOpacity}
              className="twinkle-dot"
            />
          ))}
          <path d="M158 24 L178 24 Q174 82 172 144 L158 144 Z" fill="#EFE4D5" opacity="0.88" className="curtain-sway" />
          <path d="M274 24 L294 24 L294 144 L280 144 Q278 82 274 24 Z" fill="#EFE4D5" opacity="0.88" className="curtain-sway" />

          {/* Shelf & note */}
          <rect x="28" y="64" width="84" height="6" rx="1" fill="#9E7E64" />
          <rect x="38" y="44" width="11" height="20" fill="#B57E74" />
          <rect x="52" y="40" width="9" height="24" fill="#6F806B" />
          <rect x="64" y="47" width="12" height="17" fill="#DEC4A7" />
          <rect x="34" y="76" width="22" height="20" fill="#FFF8EC" stroke="#D7C3AA" strokeWidth="0.8" transform="rotate(-4 45 86)" />
          <text x="45" y="88" textAnchor="middle" fontSize="5" fill="#635147" fontFamily="monospace" transform="rotate(-4 45 86)">30 Jun</text>

          {/* Nightstand, lamp & digital clock */}
          <circle cx="258" cy="184" r="68" fill={`url(#lampGlowM-${cinemaMode ? "c" : "p"})`} />
          <rect x="220" y="218" width="76" height="44" rx="2" fill="#9B7A5E" />
          <rect x="259" y="205" width="32" height="13" rx="2" fill="#2A1F1A" />
          <text x="275" y="214" textAnchor="middle" fontSize="6.5" fill="#FFE2A8" fontFamily="monospace">{scene.clockDisplay}</text>
          <rect x="236" y="212" width="26" height="6" fill="#6B513D" />
          <line x1="249" y1="212" x2="249" y2="180" stroke="#6B513D" strokeWidth="3" />
          <path d="M231 182 L267 182 L259 162 L239 162 Z" fill="#E3B383" stroke="#6B513D" strokeWidth="1.2" />

          {scene.maya.hasCakeCandle && (
            <g>
              <rect x="222" y="205" width="18" height="13" rx="3" fill="#B97365" />
              <path d="M220 205 Q231 197 242 205 Z" fill="#FFF6E8" />
              <rect x="229.5" y="191" width="3" height="10" fill="#DBA970" />
              <ellipse cx="231" cy="187" rx="3" ry="5" fill="#FFD166" className="candle-flicker" />
              <circle cx="231" cy="187" r="10" fill="#FFD166" opacity="0.28" className="candle-flicker" />
            </g>
          )}

          {/* Bed */}
          <rect x="30" y="220" width="176" height="58" rx="8" fill="#C4A592" />
          <rect x="148" y="212" width="52" height="24" rx="8" fill="#FFF6E8" stroke="#D9C4AA" strokeWidth="1" />

          {showMotes && (
            <g className="motes-float" fill="#FFE6A8" opacity="0.65">
              <circle cx="110" cy="128" r="1.4" />
              <circle cx="72" cy="152" r="1.5" />
              <circle cx="240" cy="138" r="1.2" />
            </g>
          )}

          {/* Character: Maya (matched to real photo — sleek black hijab, cute dark visor cap on top, dusty mauve zip jacket) */}
          <g className={`${scene.maya.asleep ? "char-sleep" : "char-breathe"} ${mayaActive && !scene.maya.asleep ? "char-tilt-left" : ""}`}>
            {/* Dusty mauve / rose-pink zip-up jacket */}
            <path d="M120 252 Q122 200 160 198 Q198 200 200 252 Z" fill="#C9A8AE" stroke="#2A1F1A" strokeWidth="1.35" />
            <line x1="160" y1="214" x2="160" y2="252" stroke="#9B7C82" strokeWidth="1.2" />
            {/* Sleek black hijab drape & shoulder wrap */}
            <path
              d="M124 204 Q122 141 160 137 Q198 141 196 204 Q188 222 160 220 Q132 222 124 204 Z"
              fill="#1E2024"
              stroke="#121316"
              strokeWidth="1.2"
            />
            {/* Tail drape over shoulder */}
            <path d="M174 204 Q194 214 198 232 L183 234 Q176 218 164 212 Z" fill="#18191D" />
            {/* Soft charcoal hijab folds */}
            <path d="M132 198 Q160 214 188 198" fill="none" stroke="#363940" strokeWidth="1.5" opacity="0.8" />
            {/* Cute dark cap / visor perched slightly above hijab just like the photo */}
            {!scene.maya.asleep && (
              <g transform="rotate(-10 160 144)">
                <path d="M135 144 Q160 120 185 144 Z" fill="#2A2C32" stroke="#15161A" strokeWidth="1.1" />
                <ellipse cx="160" cy="144" rx="28" ry="6.5" fill="#1E2024" stroke="#454850" strokeWidth="1" />
              </g>
            )}
            {/* Inner face framed gently by jet-black hijab */}
            <ellipse cx="160" cy="176" rx="22" ry="24.5" fill="#E6B994" stroke="#18191D" strokeWidth="1.1" />
            <MayaFace emotion={scene.maya.emotion} talking={mayaActive && isSpeaking} />

            {scene.maya.asleep && (
              <path d="M112 224 Q160 214 204 226 L204 268 L112 268 Z" fill="#B57E74" opacity="0.92" />
            )}

            {scene.maya.phoneActive && (
              <g className={mayaActive || activeMsg?.from === "maya" ? "phone-send-pulse" : ""}>
                <circle cx="116" cy="206" r="30" fill={`url(#phoneGlowM-${cinemaMode ? "c" : "p"})`} />
                <rect x="108" y="193" width="16" height="26" rx="3" fill="#2A1F1A" transform="rotate(14 116 206)" />
                <rect x="110" y="195.5" width="12" height="20" rx="1.5" fill={scene.maya.hasNoSignal ? "#DFE5EA" : "#FFF2D6"} transform="rotate(14 116 206)" />
                {scene.maya.hasNoSignal && (
                  <text x="116" y="209" textAnchor="middle" fontSize="6" fill="#A95446" fontWeight="bold" transform="rotate(14 116 206)">!</text>
                )}
                <circle cx="124" cy="214" r="6" fill="#E6B994" stroke="#2A1F1A" strokeWidth="1" />
                {/* Delicate silver bracelet glint matching photo */}
                <rect x="122" y="219" width="7" height="2" rx="1" fill="#CFD6DD" transform="rotate(-18 125 220)" />
              </g>
            )}
          </g>

          {scene.maya.asleep && (
            <g className="zzz-float" fill="#635147" fontFamily="Georgia, serif" fontStyle="italic">
              <text x="118" y="150" fontSize="13">z</text>
              <text x="106" y="136" fontSize="11" opacity="0.75">z</text>
              <text x="96" y="124" fontSize="9" opacity="0.55">z</text>
            </g>
          )}

          {scene.maya.hasHeartGlow && (
            <path
              d="M106 146 C106 140 97 140 97 146 C97 151 106 157 106 157 C106 157 115 151 115 146 C115 140 106 140 106 146 Z"
              fill="#C76A58"
              opacity="0.82"
              className="heart-float"
            />
          )}

          {scene.maya.hasNoSignal && (
            <text x="72" y="182" textAnchor="middle" fontSize="7" fill="#A95446" fontFamily="monospace">
              kuota habis
            </text>
          )}
        </svg>

        {!cinemaMode && (
          <div className="pov-thought">
            <span className="mono-label">Isi Hati · {scene.maya.activity}</span>
            <p>{scene.maya.thought}</p>
          </div>
        )}
      </div>
    </div>
  );
}
