import { Link } from "react-router-dom";
import { useState } from "react";

const performanceData = [42, 55, 48, 60, 58, 72, 80];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function MiniLineChart() {
  const width = 320, height = 120, padX = 10, padY = 10;
  const max = Math.max(...performanceData);
  const min = Math.min(...performanceData);
  const pts = performanceData.map((v, i) => {
    const x = padX + (i / (performanceData.length - 1)) * (width - padX * 2);
    const y = padY + ((max - v) / (max - min)) * (height - padY * 2);
    return [x, y];
  });
  const polyline = pts.map(([x, y]) => `${x},${y}`).join(" ");
  const area = [
    `${pts[0][0]},${height - padY}`,
    ...pts.map(([x, y]) => `${x},${y}`),
    `${pts[pts.length - 1][0]},${height - padY}`,
  ].join(" ");

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="100%" preserveAspectRatio="none">
      <defs>
        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#818cf8" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#818cf8" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <polygon points={area} fill="url(#areaGrad)" />
      <polyline points={polyline} fill="none" stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.5" fill="#6366f1" stroke="white" strokeWidth="1.5" />
      ))}
    </svg>
  );
}

function CircleProgress({ value }) {
  const r = 42, circ = 2 * Math.PI * r;
  const offset = circ - (value / 100) * circ;
  return (
    <svg width="110" height="110" viewBox="0 0 110 110" style={{ flexShrink: 0 }}>
      <circle cx="55" cy="55" r={r} fill="none" stroke="#e5e7eb" strokeWidth="9" />
      <circle cx="55" cy="55" r={r} fill="none" stroke="url(#ringGrad)" strokeWidth="9"
        strokeDasharray={circ} strokeDashoffset={offset}
        strokeLinecap="round" transform="rotate(-90 55 55)"
        style={{ transition: "stroke-dashoffset 0.8s ease" }} />
      <defs>
        <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
      </defs>
      <text x="55" y="52" textAnchor="middle" fontSize="17" fontWeight="800" fill="#1e1b4b" fontFamily="Plus Jakarta Sans, sans-serif">{value}%</text>
    </svg>
  );
}

// Colored SVG icons matching the screenshot exactly
const PracticeIcons = {
  ai: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="6" width="18" height="13" rx="2" fill="#7c3aed" opacity="0.15"/>
      <path d="M8 10h8M8 14h5" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="12" cy="3" r="1.5" fill="#7c3aed"/>
      <path d="M12 4.5V6" stroke="#7c3aed" strokeWidth="1.5" strokeLinecap="round"/>
      <rect x="3" y="6" width="18" height="13" rx="2" stroke="#7c3aed" strokeWidth="1.5"/>
    </svg>
  ),
  technical: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="2" fill="none"/>
      <polyline points="7 8 3 12 7 16" stroke="#16a34a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
      <polyline points="17 8 21 12 17 16" stroke="#16a34a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
      <line x1="14" y1="4" x2="10" y2="20" stroke="#16a34a" strokeWidth="2.2" strokeLinecap="round"/>
    </svg>
  ),
  resume: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" fill="#2563eb" opacity="0.12" stroke="#2563eb" strokeWidth="1.5" strokeLinejoin="round"/>
      <polyline points="14 2 14 8 20 8" stroke="#2563eb" strokeWidth="1.5" strokeLinejoin="round"/>
      <line x1="8" y1="13" x2="16" y2="13" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="8" y1="17" x2="13" y2="17" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  hr: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <circle cx="9" cy="7" r="4" fill="#ea580c" opacity="0.15" stroke="#ea580c" strokeWidth="1.5"/>
      <path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" stroke="#ea580c" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M16 11l2 2 4-4" stroke="#ea580c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
};

const practiceCards = [
  {
    key: "ai", label: "AI Interview",
    desc: "Practice with AI interviewer and get real-time feedback.",
    btnLabel: "Start Practice →", btnBg: "#6366f1", btnColor: "#fff",
    iconBg: "#ede9fe", to: "/interview/ai",
  },
  {
    key: "technical", label: "Technical Practice",
    desc: "Solve coding problems and improve DSA skills.",
    btnLabel: "Start Practice →", btnBg: "#fff", btnColor: "#16a34a",
    btnBorder: "1.5px solid #16a34a", iconBg: "#dcfce7", to: "/interview/technical",
  },
  {
    key: "resume", label: "Resume Review",
    desc: "Get AI-powered feedback on your resume.",
    btnLabel: "Upload Resume →", btnBg: "#fff", btnColor: "#2563eb",
    btnBorder: "1.5px solid #2563eb", iconBg: "#dbeafe", to: "/interview/resume",
  },
  {
    key: "hr", label: "Live HR Interview",
    desc: "Connect with HRs and practice real interviews.",
    btnLabel: "Book Interview →", btnBg: "#f97316", btnColor: "#fff",
    iconBg: "#ffedd5", to: "/interview/book-hr", isNew: true,
  },
];

const recentInterviews = [
  { iconBg: "#ede9fe", iconColor: "#7c3aed", letter: "F", title: "Frontend Developer - AI Interview", time: "Today, 10:30 AM", score: 85, scoreColor: "#22c55e" },
  { iconBg: "#dbeafe", iconColor: "#2563eb", letter: "J", title: "Java Developer - Technical Round",    time: "Yesterday, 02:15 PM", score: 72, scoreColor: "#f97316" },
  { iconBg: "#ffedd5", iconColor: "#ea580c", letter: "H", title: "HR Round - Practice",                time: "May 20, 2024",          score: 68, scoreColor: "#f97316" },
];

const skillBars = [
  { label: "System Design", value: 40, color: "#ef4444" },
  { label: "Communication", value: 60, color: "#f97316" },
  { label: "DSA",           value: 75, color: "#22c55e" },
];

export default function Dashboard() {
  const [timePeriod, setTimePeriod] = useState("This Week");

  return (
    <div style={{ fontFamily: "'Plus Jakarta Sans', 'Segoe UI', sans-serif", background: "#f5f6fa", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        .card { background: #fff; border-radius: 16px; box-shadow: 0 1px 4px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04); }
        .prac-btn {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 9px 18px; border-radius: 9px; font-size: 13px; font-weight: 600;
          cursor: pointer; text-decoration: none; border: none;
          transition: opacity 0.15s, transform 0.12s; white-space: nowrap;
        }
        .prac-btn:hover { opacity: 0.85; transform: translateY(-1px); }
        .sec-title { font-size: 15px; font-weight: 700; color: #111827; }
        .badge-new {
          background: linear-gradient(135deg,#f43f5e,#fb923c);
          color: #fff; font-size: 10px; font-weight: 700;
          padding: 2px 9px; border-radius: 20px; letter-spacing: 0.4px;
        }
      `}</style>

      {/* Practice Mode */}
      <div className="card" style={{ padding: 22, marginBottom: 20 }}>
        <p className="sec-title" style={{ marginBottom: 16 }}>Choose Your Practice Mode</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>
          {practiceCards.map((m) => (
            <div key={m.key} style={{
              background: "#fafbff", border: "1px solid #f0f0f8",
              borderRadius: 14, padding: 18, position: "relative",
              display: "flex", flexDirection: "column",
            }}>
              {m.isNew && (
                <span className="badge-new" style={{ position: "absolute", top: 12, right: 12 }}>New</span>
              )}
              <div style={{
                width: 50, height: 50, borderRadius: 14, background: m.iconBg,
                display: "flex", alignItems: "center", justifyContent: "center",
                marginBottom: 13,
              }}>
                {PracticeIcons[m.key]}
              </div>
              <p style={{ fontWeight: 700, fontSize: 14.5, color: "#111827", marginBottom: 6 }}>{m.label}</p>
              <p style={{ fontSize: 12.5, color: "#6b7280", lineHeight: 1.55, marginBottom: 16, flex: 1 }}>{m.desc}</p>
              <Link to={m.to} className="prac-btn"
                style={{ background: m.btnBg, color: m.btnColor, border: m.btnBorder || "none", alignSelf: "flex-start" }}>
                {m.btnLabel}
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Progress + Chart */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 18 }}>

        {/* Your Progress */}
        <div className="card" style={{ padding: 22 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
            <p className="sec-title">Your Progress</p>
            <select value={timePeriod} onChange={e => setTimePeriod(e.target.value)}
              style={{ border: "1px solid #e5e7eb", borderRadius: 8, padding: "5px 10px", fontSize: 12.5, color: "#374151", background: "#fff", cursor: "pointer" }}>
              <option>This Week</option>
              <option>This Month</option>
              <option>All Time</option>
            </select>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <CircleProgress value={78} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px 20px", flex: 1 }}>
              {[
                { label: "Interviews Done", val: "12",  color: "#6366f1" },
                { label: "Avg. Score",      val: "85%", color: "#22c55e" },
                { label: "Strong Areas",    val: "18",  color: "#22c55e" },
                { label: "Weak Areas",      val: "05",  color: "#ef4444" },
              ].map(s => (
                <div key={s.label}>
                  <p style={{ fontSize: 24, fontWeight: 800, color: s.color, lineHeight: 1 }}>{s.val}</p>
                  <p style={{ fontSize: 11.5, color: "#9ca3af", marginTop: 3 }}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>
          <p style={{ fontSize: 13, color: "#6b7280", marginTop: 16 }}>Keep it up! You are doing great.</p>
        </div>

        {/* Recent Performance */}
        <div className="card" style={{ padding: 22 }}>
          <p className="sec-title" style={{ marginBottom: 12 }}>Recent Performance</p>
          <div style={{ display: "flex", justifyContent: "space-between", color: "#9ca3af", fontSize: 11.5, marginBottom: 6, paddingLeft: 2 }}>
            {[100, 75, 50, 25, 0].map(n => <span key={n}>{n}</span>)}
          </div>
          <div style={{ height: 108 }}>
            <MiniLineChart />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
            {days.map(d => (
              <span key={d} style={{ fontSize: 11.5, color: "#9ca3af" }}>{d}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Interviews + Top Skills */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>

        {/* Recent Interviews */}
        <div className="card" style={{ padding: 22 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <p className="sec-title">Recent Interviews</p>
            <Link to="/interview/history" style={{ fontSize: 13, color: "#6366f1", fontWeight: 600, textDecoration: "none" }}>View All</Link>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {recentInterviews.map((item, idx) => (
              <div key={item.title} style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                paddingTop: idx === 0 ? 0 : 12,
                paddingBottom: idx === recentInterviews.length - 1 ? 0 : 12,
                borderBottom: idx < recentInterviews.length - 1 ? "1px solid #f3f4f6" : "none",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: 10,
                    background: item.iconBg, color: item.iconColor,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 15, fontWeight: 800,
                  }}>
                    {item.letter}
                  </div>
                  <div>
                    <p style={{ fontSize: 13.5, fontWeight: 600, color: "#111827" }}>{item.title}</p>
                    <p style={{ fontSize: 11.5, color: "#9ca3af", marginTop: 2 }}>{item.time}</p>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: item.scoreColor }}>{item.score}%</span>
                  <span style={{ color: "#d1d5db", fontSize: 16 }}>›</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Skills */}
        <div className="card" style={{ padding: 22 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
            <p className="sec-title">Top Skills to Improve</p>
            <Link to="/skills" style={{ fontSize: 13, color: "#6366f1", fontWeight: 600, textDecoration: "none" }}>View All</Link>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {skillBars.map(s => (
              <div key={s.label}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
                  <span style={{ fontSize: 13.5, fontWeight: 600, color: "#374151" }}>{s.label}</span>
                  <span style={{ fontSize: 13, color: "#6b7280", fontWeight: 500 }}>{s.value}%</span>
                </div>
                <div style={{ height: 8, background: "#f3f4f6", borderRadius: 99, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${s.value}%`, background: s.color, borderRadius: 99, transition: "width 0.8s ease" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}