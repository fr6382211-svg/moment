export function canSpeak(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function stopSpeaking() {
  if (canSpeak()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

export function speakLine(
  text: string,
  speaker: "fathur" | "maya" | "narrator",
  onEnd?: () => void
) {
  if (!canSpeak()) {
    onEnd?.();
    return;
  }
  stopSpeaking();
  const cleanText = text.replace(/[()“”"]/g, "").trim();
  if (!cleanText || cleanText.startsWith("Zzz")) {
    onEnd?.();
    return;
  }

  const utter = new SpeechSynthesisUtterance(cleanText);
  utter.lang = "id-ID";

  const voices = window.speechSynthesis.getVoices();
  const idVoices = voices.filter((v) => v.lang.toLowerCase().startsWith("id"));
  const femaleHint = (v: SpeechSynthesisVoice) =>
    /gadis|female|woman|siti|putri|ayu|google bahasa indonesia/i.test(v.name);
  const maleHint = (v: SpeechSynthesisVoice) =>
    /ardi|male|man|budi|andika|david/i.test(v.name);

  if (speaker === "fathur") {
    utter.voice = idVoices.find(maleHint) ?? idVoices[0] ?? null;
    utter.pitch = 0.88;
    utter.rate = 0.96;
  } else if (speaker === "maya") {
    utter.voice = idVoices.find(femaleHint) ?? idVoices[1] ?? idVoices[0] ?? null;
    utter.pitch = 1.16;
    utter.rate = 0.94;
  } else {
    utter.voice = idVoices[0] ?? null;
    utter.pitch = 1.0;
    utter.rate = 0.95;
  }

  utter.onend = () => onEnd?.();
  utter.onerror = () => onEnd?.();

  try {
    window.speechSynthesis.speak(utter);
  } catch {
    onEnd?.();
  }
}
