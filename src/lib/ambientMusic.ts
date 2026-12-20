// Warm, organic Lo-Fi electric piano / pad ambient music generator (Web Audio API).
// Zero robotic TTS voice — plays soft romantic seventh chords like viral LDR story reels.

let audioCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let loopTimer: number | null = null;
let isPlaying = false;

// Warm major-7th / add9 romantic chord progression (Fmaj7 -> Em7 -> Dm9 -> Cmaj7)
const CHORDS: number[][] = [
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [164.81, 196.0, 246.94, 293.66], // Em7
  [146.83, 220.0, 261.63, 329.63], // Dm9
  [130.81, 196.0, 246.94, 329.63], // Cmaj7
];
let chordIdx = 0;

function playSoftChord(freqs: number[], ctx: AudioContext, dest: AudioNode) {
  const now = ctx.currentTime;
  const dur = 4.6;

  freqs.forEach((f, idx) => {
    const osc = ctx.createOscillator();
    const sub = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(f, now);
    sub.type = "sine";
    sub.frequency.setValueAtTime(f * 2, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(760 + idx * 90, now);

    const startOffset = idx * 0.11; // gentle harp/piano roll feel
    gain.gain.setValueAtTime(0.0001, now + startOffset);
    gain.gain.exponentialRampToValueAtTime(0.032 / (idx * 0.15 + 1), now + startOffset + 0.55);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + dur);

    const subGain = ctx.createGain();
    subGain.gain.value = 0.22;

    osc.connect(filter);
    sub.connect(subGain);
    subGain.connect(filter);
    filter.connect(gain);
    gain.connect(dest);

    osc.start(now + startOffset);
    sub.start(now + startOffset);
    osc.stop(now + startOffset + dur + 0.1);
    sub.stop(now + startOffset + dur + 0.1);
  });
}

export function startAmbientMusic(): boolean {
  if (typeof window === "undefined") return false;
  if (isPlaying) return true;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;
    if (!audioCtx) {
      audioCtx = new AudioCtx();
      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0.85, audioCtx.currentTime);
      masterGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    isPlaying = true;
    const tick = () => {
      if (!isPlaying || !audioCtx || !masterGain) return;
      playSoftChord(CHORDS[chordIdx % CHORDS.length], audioCtx, masterGain);
      chordIdx++;
    };
    tick();
    loopTimer = window.setInterval(tick, 4400);
    return true;
  } catch {
    return false;
  }
}

export function stopAmbientMusic() {
  isPlaying = false;
  if (loopTimer !== null) {
    window.clearInterval(loopTimer);
    loopTimer = null;
  }
}

export function isAmbientPlaying(): boolean {
  return isPlaying;
}
