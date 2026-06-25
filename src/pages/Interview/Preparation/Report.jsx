import { Link } from "react-router-dom";

const scores = {
  communication:  82,
  technical:      88,
  confidence:     79,
  problemSolving: 85,
};

const history = [
  { date: "May 28", score: 74 },
  { date: "May 25", score: 78 },
  { date: "May 22", score: 71 },
  { date: "May 19", score: 65 },
  { date: "May 15", score: 60 },
];

const recommendations = [
  { type: "good", text: "Strong technical understanding across DSA and system design." },
  { type: "good", text: "Communication is clear and well-structured in AI interviews." },
  { type: "good", text: "Problem-solving approach shows structured thinking." },
  { type: "warn", text: "Work on confidence — take longer pauses before answering." },
  { type: "warn", text: "Practice more STAR-format behavioral questions." },
  { type: "warn", text: "Resume descriptions need more measurable outcomes." },
];

const scoreCards = [
  { label: "Communication",   key: "communication",  icon: "💬", color: "#6366f1", bg: "#eef2ff" },
  { label: "Technical Skills",key: "technical",       icon: "💻", color: "#22c55e", bg: "#dcfce7" },
  { label: "Confidence",      key: "confidence",      icon: "🎯", color: "#f97316", bg: "#ffedd5" },
  { label: "Problem Solving", key: "problemSolving",  icon: "🧩", color: "#06b6d4", bg: "#cffafe" },
];

function RadialGauge({ value }) {
  const r = 70;
  const circ = 2 * Math.PI * r;
  const offset = circ - (value / 100) * circ;
  const color = value >= 80 ? "#22c55e" : value >= 70 ? "#6366f1" : "#f97316";
  return (
    <svg width="180" height="180" viewBox="0 0 180 180">
      <defs>
        <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.7" />
          <stop offset="100%" stopColor={color} />
        </linearGradient>
      </defs>
      <circle cx="90" cy="90" r={r} fill="none" stroke="#f0f0f8" strokeWidth="14" />
      <circle
        cx="90" cy="90" r={r}
        fill="none"
        stroke="url(#gaugeGrad)"
        strokeWidth="14"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        strokeLinecap="round"
        transform="rotate(-90 90 90)"
        style={{ transition: "stroke-dashoffset 1.2s ease" }}
      />
      <text x="90" y="84" textAnchor="middle" fontSize="30" fontWeight="800" fill="#1e1b4b">{value}%</text>
      <text x="90" y="106" textAnchor="middle" fontSize="12" fontWeight="600" fill="#9ca3af">Overall</text>
    </svg>
  );
}

function MiniRing({ value, color }) {
  const r = 18;
  const circ = 2 * Math.PI * r;
  const offset = circ - (value / 100) * circ;
  return (
    <svg width="48" height="48" viewBox="0 0 48 48">
      <circle cx="24" cy="24" r={r} fill="none" stroke="#f0f0f8" strokeWidth="5" />
      <circle cx="24" cy="24" r={r} fill="none" stroke={color} strokeWidth="5"
        strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
        transform="rotate(-90 24 24)" style={{ transition: "stroke-dashoffset .9s ease" }} />
      <text x="24" y="28" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1e1b4b">{value}</text>
    </svg>
  );
}

function MiniSparkline() {
  const w = 200, h = 60, pad = 8;
  const vals = history.map(h => h.score);
  const min = Math.min(...vals) - 5, max = Math.max(...vals) + 5;
  const pts = vals.map((v, i) => {
    const x = pad + (i / (vals.length - 1)) * (w - pad * 2);
    const y = pad + ((max - v) / (max - min)) * (h - pad * 2);
    return `${x},${y}`;
  }).join(" ");
  const area = [`${pad},${h - pad}`, ...pts.split(" "), `${w - pad},${h - pad}`].join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: "100%", height: 60 }}>
      <defs>
        <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6366f1" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill="url(#sparkGrad)" />
      <polyline points={pts} fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Report() {
  const overall = Math.round(Object.values(scores).reduce((s, v) => s + v, 0) / 4);
  const eligible = overall >= 70;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .rep-root { font-family:'Plus Jakarta Sans',sans-serif; max-width:960px; margin:0 auto; }
        .card { background:#fff; border-radius:16px; box-shadow:0 1px 3px rgba(0,0,0,0.06),0 4px 16px rgba(0,0,0,0.04); }
        .btn { display:inline-flex;align-items:center;gap:7px;padding:11px 22px;border-radius:10px;font-size:14px;font-weight:600;cursor:pointer;border:none;transition:opacity .15s,transform .12s;font-family:inherit;text-decoration:none; }
        .btn:hover { opacity:.88;transform:translateY(-1px); }
        @keyframes fadeUp { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
        .fade-up { animation:fadeUp .5s ease forwards; }
      `}</style>

      <div className="rep-root">
        {/* Header */}
        <div style={{ marginBottom: 20 }}>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: "#1e1b4b", letterSpacing: "-0.4px" }}>📊 Readiness Report</h1>
          <p style={{ color: "#6b7280", fontSize: 14, marginTop: 4 }}>Your complete interview preparation status and Live HR eligibility.</p>
        </div>

        {/* Top row: gauge + score cards */}
        <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 20, marginBottom: 20, alignItems: "stretch" }}>
          {/* Gauge card */}
          <div className="card" style={{ padding: "28px 36px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, minWidth: 220 }}>
            <RadialGauge value={overall} />
            <div style={{ textAlign: "center" }}>
              <span style={{
                display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 16px",
                borderRadius: 20, fontSize: 12, fontWeight: 700,
                background: eligible ? "#dcfce7" : "#ffedd5",
                color: eligible ? "#16a34a" : "#c2410c"
              }}>
                {eligible ? "🎉 HR Interview Eligible" : "⏳ Keep Practicing"}
              </span>
            </div>
            <p style={{ fontSize: 12, color: "#9ca3af", textAlign: "center", maxWidth: 160 }}>
              {eligible ? "You've crossed the 70% threshold!" : "Reach 70% to unlock Live HR interviews."}
            </p>
          </div>

          {/* 4 score cards */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {scoreCards.map(s => (
              <div key={s.key} className="card fade-up" style={{ padding: "20px 22px", display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 46, height: 46, borderRadius: 12, background: s.bg, fontSize: 22, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {s.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 12, color: "#9ca3af", fontWeight: 500, marginBottom: 2 }}>{s.label}</p>
                  <p style={{ fontSize: 26, fontWeight: 800, color: s.color, lineHeight: 1 }}>{scores[s.key]}%</p>
                </div>
                <MiniRing value={scores[s.key]} color={s.color} />
              </div>
            ))}
          </div>
        </div>

        {/* Score trend + Recommendations */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
          {/* Score history */}
          <div className="card" style={{ padding: 24 }}>
            <p style={{ fontWeight: 700, fontSize: 15, color: "#1e1b4b", marginBottom: 4 }}>Score Trend</p>
            <p style={{ fontSize: 12, color: "#9ca3af", marginBottom: 16 }}>Your last 5 practice sessions</p>
            <MiniSparkline />
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
              {history.map(h => (
                <div key={h.date} style={{ textAlign: "center" }}>
                  <p style={{ fontSize: 13, fontWeight: 700, color: "#6366f1" }}>{h.score}%</p>
                  <p style={{ fontSize: 10, color: "#9ca3af", marginTop: 2 }}>{h.date}</p>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 16, padding: "10px 14px", background: "#f0fdf4", borderRadius: 10, display: "flex", alignItems: "center", gap: 8 }}>
              <span>📈</span>
              <p style={{ fontSize: 13, color: "#15803d", fontWeight: 500 }}>+8% improvement in the last 2 weeks!</p>
            </div>
          </div>

          {/* Recommendations */}
          <div className="card" style={{ padding: 24 }}>
            <p style={{ fontWeight: 700, fontSize: 15, color: "#1e1b4b", marginBottom: 16 }}>💡 Recommendations</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {recommendations.map((r, i) => (
                <div key={i} style={{
                  display: "flex", gap: 10, padding: "10px 12px", borderRadius: 10,
                  background: r.type === "good" ? "#f0fdf4" : "#fffbeb",
                  border: `1px solid ${r.type === "good" ? "#bbf7d0" : "#fde68a"}`
                }}>
                  <span style={{ fontSize: 14 }}>{r.type === "good" ? "✅" : "⚠️"}</span>
                  <p style={{ fontSize: 13, color: r.type === "good" ? "#15803d" : "#92400e", fontWeight: 500, lineHeight: 1.5 }}>{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* HR Eligibility Banner */}
        <div className="card" style={{
          padding: 28,
          background: eligible
            ? "linear-gradient(135deg,#f0fdf4,#dcfce7)"
            : "linear-gradient(135deg,#fffbeb,#ffedd5)",
          border: `1.5px solid ${eligible ? "#bbf7d0" : "#fde68a"}`
        }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <span style={{ fontSize: 28 }}>{eligible ? "🎉" : "⏳"}</span>
                <p style={{ fontWeight: 800, fontSize: 17, color: eligible ? "#15803d" : "#92400e" }}>
                  {eligible ? "You're eligible for a Live HR Interview!" : "Not quite there yet — keep going!"}
                </p>
              </div>
              <p style={{ fontSize: 13.5, color: eligible ? "#166534" : "#b45309", maxWidth: 480, lineHeight: 1.6 }}>
                {eligible
                  ? "Your overall score of " + overall + "% meets the 70% threshold. Book a session with a real HR professional now."
                  : `You need ${70 - overall} more points to unlock Live HR Interviews. Focus on confidence and behavioral questions.`}
              </p>
            </div>
            {eligible ? (
              <Link to="/interview/book-hr" className="btn" style={{ background: "linear-gradient(135deg,#22c55e,#16a34a)", color: "#fff", boxShadow: "0 4px 14px rgba(34,197,94,0.3)", whiteSpace: "nowrap" }}>
                📅 Book HR Interview
              </Link>
            ) : (
              <Link to="/interview/ai" className="btn" style={{ background: "linear-gradient(135deg,#6366f1,#818cf8)", color: "#fff", boxShadow: "0 4px 14px rgba(99,102,241,0.3)", whiteSpace: "nowrap" }}>
                🤖 Practice More
              </Link>
            )}
          </div>

          {/* Mini progress to 70 */}
          {!eligible && (
            <div style={{ marginTop: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                <span style={{ fontSize: 12, color: "#92400e", fontWeight: 600 }}>Progress to eligibility</span>
                <span style={{ fontSize: 12, color: "#92400e", fontWeight: 700 }}>{overall}% / 70%</span>
              </div>
              <div style={{ background: "#fde68a", borderRadius: 99, height: 8 }}>
                <div style={{ width: `${(overall / 70) * 100}%`, background: "#f97316", height: 8, borderRadius: 99, transition: "width .9s ease" }} />
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}