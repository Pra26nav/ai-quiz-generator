import { useEffect, useState } from "react";

const STEPS = [
  { label: "Downloading audio from YouTube...", duration: 3000 },
  { label: "Loading Whisper model...", duration: 4000 },
  { label: "Transcribing audio...", duration: 8000 },
  { label: "Generating quiz with Claude...", duration: 5000 },
];

export default function Loader() {
  const [stepIdx, setStepIdx] = useState(0);
  const [dots, setDots] = useState("");

  useEffect(() => {
    let elapsed = 0;
    const timers = STEPS.map((step, i) => {
      const t = setTimeout(() => setStepIdx(i), elapsed);
      elapsed += step.duration;
      return t;
    });
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setDots((d) => (d.length >= 3 ? "" : d + ".")), 400);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="card" style={{ maxWidth: 500 }}>
      {/* Pulsing orb */}
      <div style={{ display: "flex", justifyContent: "center", marginBottom: "1.75rem" }}>
        <div style={{
          width: 56, height: 56,
          borderRadius: "50%",
          background: "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
          boxShadow: "0 0 30px rgba(124,106,247,0.5)",
          animation: "pulse 1.4s ease-in-out infinite",
        }} />
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.15); opacity: 0.7; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <p style={{
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        fontSize: "16px",
        textAlign: "center",
        marginBottom: "1.5rem",
        animation: "fadeIn 0.3s ease",
        key: stepIdx,
      }}>
        {STEPS[stepIdx]?.label}{dots}
      </p>

      {/* Step list */}
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {STEPS.map((step, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "center", gap: "10px",
            opacity: i > stepIdx ? 0.3 : 1,
            transition: "opacity 0.4s",
          }}>
            <div style={{
              width: 8, height: 8, borderRadius: "50%",
              background: i < stepIdx ? "var(--success)" : i === stepIdx ? "var(--accent)" : "var(--border)",
              boxShadow: i === stepIdx ? "0 0 8px var(--accent)" : "none",
              flexShrink: 0,
              transition: "background 0.3s",
            }} />
            <span style={{
              fontSize: "12px",
              color: i === stepIdx ? "var(--text)" : "var(--text-muted)",
            }}>
              {step.label}
            </span>
          </div>
        ))}
      </div>

      <p style={{ color: "var(--text-muted)", fontSize: "11px", marginTop: "1.25rem", textAlign: "center" }}>
        This may take 1–3 minutes depending on video length.
      </p>
    </div>
  );
}
