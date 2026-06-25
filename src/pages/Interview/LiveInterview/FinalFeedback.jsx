import { useState, useEffect } from "react";

const S = {
  page: {
    maxWidth: 900,
    margin: "0 auto",
    padding: "24px 20px",
    background: "#F0F2FF",
    minHeight: "100vh",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
  },
  card: {
    background: "#fff",
    borderRadius: 16,
    boxShadow: "0 2px 12px rgba(80,80,180,0.07)",
    padding: "24px",
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: "#1a1a2e",
    margin: "0 0 18px",
  },
};

const scores = [
  { key: "communication",   label: "Communication",   value: 88, color: "#5046e5", bg: "#eeecff", track: "#d4d1fc" },
  { key: "technical",       label: "Technical Skills", value: 84, color: "#0caf60", bg: "#e6f9f0", track: "#b3efd4" },
  { key: "confidence",      label: "Confidence",       value: 90, color: "#f97316", bg: "#fff3e8", track: "#fcd9b6" },
  { key: "problemSolving",  label: "Problem Solving",  value: 82, color: "#e53e3e", bg: "#fff0f0", track: "#fbb6b6" },
];

const overall = Math.round(scores.reduce((s, v) => s + v.value, 0) / scores.length);

const strengths = [
  "Strong and articulate communication skills",
  "Excellent confidence level throughout",
  "Good core technical understanding",
  "Positive and collaborative interview attitude",
];

const improvements = [
  "Improve system design knowledge and patterns",
  "Practice more DSA problems regularly",
  "Provide more real-world project examples",
  "Improve response structure using STAR method",
];

function RingChart({ value, color, track, size = 120, stroke = 10 }) {
  const [v, setV] = useState(0);
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  useEffect(() => { const t = setTimeout(() => setV(value), 100); return () => clearTimeout(t); }, [value]);
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={circ - (v / 100) * circ}
        style={{ transition: "stroke-dashoffset 1.1s cubic-bezier(.4,0,.2,1)" }} />
    </svg>
  );
}

export default function FinalFeedback() {
  const [bars, setBars] = useState(false);
  useEffect(() => { const t = setTimeout(() => setBars(true), 120); return () => clearTimeout(t); }, []);

  return (
    <div style={S.page}>

      {/* Header */}
      <div style={S.card}>
        <h1 style={{ ...S.sectionTitle, fontSize: 22, margin: 0 }}>⭐ Final Interview Feedback</h1>
        <p style={{ color: "#9394a5", marginTop: 6, marginBottom: 0, fontSize: 14 }}>
          Detailed performance analysis after your interview journey.
        </p>
      </div>

      {/* Overall score hero */}
      <div style={{
        ...S.card,
        background: "linear-gradient(135deg, #5046e5 0%, #7c6ff7 100%)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        flexWrap: "wrap", gap: 20,
      }}>
        <div>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 14, margin: "0 0 6px" }}>Overall Performance Score</p>
          <div style={{ fontSize: 56, fontWeight: 800, color: "#fff", lineHeight: 1 }}>{overall}%</div>
          <div style={{
            marginTop: 12, display: "inline-block",
            background: "rgba(255,255,255,0.2)", color: "#fff",
            borderRadius: 99, padding: "5px 16px", fontSize: 13, fontWeight: 600,
          }}>
            🎉 Excellent Performance
          </div>
        </div>
        <div style={{ position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
          <RingChart value={overall} color="#fff" track="rgba(255,255,255,0.25)" size={130} stroke={11} />
          <div style={{ position: "absolute", textAlign: "center" }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: "#fff" }}>{overall}</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)" }}>/ 100</div>
          </div>
        </div>
      </div>

      {/* Score cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 16, marginBottom: 20 }}>
        {scores.map(s => (
          <div key={s.key} style={{ ...S.card, marginBottom: 0, textAlign: "center", padding: "20px 16px" }}>
            <div style={{ position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: 10 }}>
              <RingChart value={s.value} color={s.color} track={s.track} size={80} stroke={7} />
              <div style={{ position: "absolute", fontSize: 15, fontWeight: 800, color: s.color }}>{s.value}</div>
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#1a1a2e" }}>{s.label}</div>
            <div style={{ marginTop: 8, height: 5, borderRadius: 99, background: s.track, overflow: "hidden" }}>
              <div style={{
                height: "100%", borderRadius: 99, background: s.color,
                width: bars ? `${s.value}%` : "0%",
                transition: "width 1.1s cubic-bezier(.4,0,.2,1)",
              }} />
            </div>
          </div>
        ))}
      </div>

      {/* Strengths + Improvements */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
        <div style={S.card}>
          <h3 style={S.sectionTitle}>💪 Strengths</h3>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
            {strengths.map((t, i) => (
              <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 13, color: "#374151", lineHeight: 1.5 }}>
                <span style={{
                  marginTop: 2, flexShrink: 0,
                  width: 18, height: 18, borderRadius: "50%",
                  background: "#e6f9f0", color: "#0caf60",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 11, fontWeight: 700,
                }}>✓</span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div style={S.card}>
          <h3 style={S.sectionTitle}>📈 Areas for Improvement</h3>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
            {improvements.map((t, i) => (
              <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 13, color: "#374151", lineHeight: 1.5 }}>
                <span style={{
                  marginTop: 2, flexShrink: 0,
                  width: 18, height: 18, borderRadius: "50%",
                  background: "#fff3e8", color: "#f97316",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 11, fontWeight: 700,
                }}>!</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Recommendation */}
      <div style={{
        ...S.card, marginBottom: 0,
        background: "#e6f9f0",
        border: "1.5px solid #b3efd4",
      }}>
        <h3 style={{ ...S.sectionTitle, color: "#0caf60", marginBottom: 10 }}>🎯 AI Recommendation</h3>
        <p style={{ margin: 0, fontSize: 14, color: "#374151", lineHeight: 1.7 }}>
          You are interview-ready for most <strong>Frontend</strong> and <strong>MERN Stack Developer</strong> roles.
          Continue practicing advanced technical questions and system design concepts to further improve your chances of success.
        </p>
      </div>

    </div>
  );
}