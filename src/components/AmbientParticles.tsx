const MOTES = [
  { left: "6%", top: "14%", size: 4, dur: 11, delay: 0.2, kind: "warm" },
  { left: "14%", top: "68%", size: 3, dur: 13, delay: 1.5, kind: "soft" },
  { left: "21%", top: "32%", size: 5, dur: 15, delay: 0.8, kind: "warm" },
  { left: "29%", top: "82%", size: 3, dur: 12, delay: 2.3, kind: "sage" },
  { left: "37%", top: "18%", size: 4, dur: 14, delay: 3.1, kind: "soft" },
  { left: "44%", top: "54%", size: 3, dur: 16, delay: 1.1, kind: "warm" },
  { left: "52%", top: "24%", size: 4, dur: 12, delay: 2.7, kind: "soft" },
  { left: "60%", top: "76%", size: 5, dur: 14, delay: 0.5, kind: "warm" },
  { left: "68%", top: "40%", size: 3, dur: 13, delay: 3.6, kind: "sage" },
  { left: "75%", top: "16%", size: 4, dur: 11, delay: 1.9, kind: "warm" },
  { left: "82%", top: "62%", size: 3, dur: 15, delay: 2.4, kind: "soft" },
  { left: "89%", top: "28%", size: 5, dur: 13, delay: 0.9, kind: "warm" },
  { left: "93%", top: "84%", size: 3, dur: 12, delay: 3.4, kind: "soft" },
  { left: "11%", top: "46%", size: 3, dur: 14, delay: 2.1, kind: "warm" },
  { left: "48%", top: "88%", size: 4, dur: 15, delay: 1.4, kind: "sage" },
  { left: "71%", top: "90%", size: 3, dur: 13, delay: 0.7, kind: "warm" },
] as const;

export function AmbientParticles() {
  return (
    <div className="ambient-motes" aria-hidden="true">
      {MOTES.map((m, idx) => (
        <span
          key={idx}
          className={`ambient-mote mote-${m.kind}`}
          style={{
            left: m.left,
            top: m.top,
            width: `${m.size}px`,
            height: `${m.size}px`,
            animationDuration: `${m.dur}s`,
            animationDelay: `${m.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
