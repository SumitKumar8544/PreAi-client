import { Link } from "react-router-dom";
import { useState } from "react";

const interviews = [
  {
    id: 1,
    company: "Google",
    logo: "G",
    logoColor: "#4285f4",
    logoBg: "#e8f0fe",
    role: "Frontend Developer",
    date: "15 June 2026",
    time: "11:00 AM",
    type: "HR Round",
    interviewer: "Sarah Johnson",
    status: "Scheduled",
    daysLeft: 14,
  },
  {
    id: 2,
    company: "Microsoft",
    logo: "M",
    logoColor: "#00a4ef",
    logoBg: "#e8f4fd",
    role: "MERN Stack Developer",
    date: "18 June 2026",
    time: "02:30 PM",
    type: "Technical Round",
    interviewer: "Rahul Mehta",
    status: "Scheduled",
    daysLeft: 17,
  },
];

export default function UpcomingInterview() {
  const [list, setList] = useState(interviews);

  const handleCancel = (id) => {
    setList((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .ui-root { font-family:'Plus Jakarta Sans',sans-serif; max-width:900px; margin:0 auto; }
        .card { background:#fff; border-radius:16px; box-shadow:0 1px 3px rgba(0,0,0,0.06),0 4px 16px rgba(0,0,0,0.04); }
        .btn { display:inline-flex;align-items:center;gap:7px;padding:10px 20px;border-radius:10px;font-size:13.5px;font-weight:600;cursor:pointer;border:none;transition:opacity .15s,transform .12s;font-family:inherit;text-decoration:none; }
        .btn:hover { opacity:.88;transform:translateY(-1px); }
        .interview-card { background:#fff;border-radius:16px;border:1.5px solid #f0f0f8;transition:box-shadow .2s,border-color .2s; }
        .interview-card:hover { box-shadow:0 4px 24px rgba(99,102,241,0.1);border-color:#c7d2fe; }
        .meta-chip { display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:20px;font-size:12px;font-weight:600; }
        .stat-card { background:#fafbff;border:1px solid #f0f0f8;border-radius:12px;padding:18px 22px; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
        .fade-up { animation:fadeUp .4s ease forwards; }
      `}</style>

      <div className="ui-root">
        {/* Header */}
        <div style={{ marginBottom: 20 }}>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: "#1e1b4b", letterSpacing: "-0.4px" }}>📅 Upcoming Interviews</h1>
          <p style={{ color: "#6b7280", fontSize: 14, marginTop: 4 }}>View and manage your scheduled HR interviews.</p>
        </div>

        {/* Stats row */}
        <div style={{ display: "flex", gap: 16, marginBottom: 24, flexWrap: "wrap" }}>
          {[
            { label: "Total Interviews",     val: list.length, color: "#6366f1", icon: "📋" },
            { label: "Upcoming This Week",   val: list.filter(i => i.daysLeft <= 7).length, color: "#22c55e", icon: "🗓️" },
            { label: "Completed",            val: 5, color: "#f97316", icon: "✅" },
          ].map(s => (
            <div key={s.label} className="stat-card" style={{ flex: 1 }}>
              <p style={{ fontSize: 12, color: "#9ca3af", fontWeight: 500 }}>{s.icon} {s.label}</p>
              <p style={{ fontSize: 28, fontWeight: 800, color: s.color, marginTop: 4, lineHeight: 1 }}>{s.val}</p>
            </div>
          ))}
        </div>

        {/* Interview cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {list.length === 0 && (
            <div className="card" style={{ padding: 48, textAlign: "center" }}>
              <div style={{ fontSize: 48, marginBottom: 14 }}>📭</div>
              <p style={{ fontWeight: 700, fontSize: 16, color: "#1e1b4b", marginBottom: 6 }}>No upcoming interviews</p>
              <p style={{ fontSize: 13.5, color: "#9ca3af" }}>Book a live HR interview to get started.</p>
              <Link to="/interview/book-hr" className="btn" style={{ background: "linear-gradient(135deg,#6366f1,#818cf8)", color: "#fff", marginTop: 20, boxShadow: "0 4px 14px rgba(99,102,241,0.28)" }}>
                📅 Book HR Interview
              </Link>
            </div>
          )}

          {list.map((iv, idx) => (
            <div key={iv.id} className="interview-card fade-up" style={{ padding: 24, animationDelay: `${idx * 0.08}s` }}>
              <div style={{ display: "flex", gap: 18, alignItems: "flex-start" }}>
                {/* Company logo */}
                <div style={{ width: 52, height: 52, borderRadius: 14, background: iv.logoBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 800, color: iv.logoColor, flexShrink: 0, border: `1.5px solid ${iv.logoBg}` }}>
                  {iv.logo}
                </div>

                {/* Main info */}
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 4 }}>
                    <h2 style={{ fontSize: 18, fontWeight: 800, color: "#1e1b4b" }}>{iv.company}</h2>
                    <span className="meta-chip" style={{ background: "#dcfce7", color: "#16a34a" }}>● {iv.status}</span>
                    <span className="meta-chip" style={{ background: "#eef2ff", color: "#6366f1" }}>{iv.type}</span>
                  </div>
                  <p style={{ fontSize: 13.5, color: "#6b7280", marginBottom: 14 }}>{iv.role}</p>

                  {/* Meta details */}
                  <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
                    {[
                      { icon: "📅", label: "Date",        val: iv.date },
                      { icon: "⏰", label: "Time",        val: iv.time },
                      { icon: "👤", label: "Interviewer", val: iv.interviewer },
                      { icon: "⏳", label: "In",          val: `${iv.daysLeft} days` },
                    ].map(m => (
                      <div key={m.label} style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                        <span style={{ fontSize: 11, color: "#9ca3af", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>{m.icon} {m.label}</span>
                        <span style={{ fontSize: 13.5, fontWeight: 700, color: "#1e1b4b" }}>{m.val}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action buttons */}
                <div style={{ display: "flex", flexDirection: "column", gap: 8, flexShrink: 0 }}>
                  <Link
                    to="/interview/join"
                    className="btn"
                    style={{ background: "linear-gradient(135deg,#6366f1,#818cf8)", color: "#fff", boxShadow: "0 4px 12px rgba(99,102,241,0.28)" }}
                  >
                    🎯 Join
                  </Link>
                  <button
                    className="btn"
                    onClick={() => handleCancel(iv.id)}
                    style={{ background: "#fff1f2", color: "#ef4444", border: "1.5px solid #fecdd3" }}
                  >
                    ✕ Cancel
                  </button>
                </div>
              </div>

              {/* Countdown bar */}
              <div style={{ marginTop: 18, paddingTop: 16, borderTop: "1px solid #f5f5f8" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontSize: 11, color: "#9ca3af", fontWeight: 600 }}>TIME UNTIL INTERVIEW</span>
                  <span style={{ fontSize: 11, fontWeight: 700, color: "#6366f1" }}>{iv.daysLeft} days remaining</span>
                </div>
                <div style={{ background: "#f0f0f8", borderRadius: 99, height: 6 }}>
                  <div style={{ width: `${Math.max(10, 100 - (iv.daysLeft / 30) * 100)}%`, background: "linear-gradient(90deg,#6366f1,#818cf8)", height: 6, borderRadius: 99, transition: "width .8s ease" }} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Book more CTA */}
        {list.length > 0 && (
          <div className="card" style={{ marginTop: 20, padding: "20px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 14 }}>
            <div>
              <p style={{ fontWeight: 700, fontSize: 15, color: "#1e1b4b" }}>Want more practice?</p>
              <p style={{ fontSize: 13, color: "#9ca3af", marginTop: 2 }}>Book another live HR session with an industry professional.</p>
            </div>
            <Link to="/interview/book-hr" className="btn" style={{ background: "linear-gradient(135deg,#6366f1,#818cf8)", color: "#fff", boxShadow: "0 4px 14px rgba(99,102,241,0.28)" }}>
              📅 Book HR Interview
            </Link>
          </div>
        )}
      </div>
    </>
  );
}