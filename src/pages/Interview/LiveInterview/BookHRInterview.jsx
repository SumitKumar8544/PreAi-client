import { useState } from "react";

const roles = [
  "Frontend Developer",
  "MERN Developer",
  "Java Developer",
  "Python Developer",
  "Full Stack Developer",
  "Backend Developer",
  "DevOps Engineer",
];

const interviewTypes = [
  { value: "HR Round",         icon: "👥", desc: "Culture fit, background & motivations" },
  { value: "Managerial Round", icon: "🏢", desc: "Leadership, teamwork & project ownership" },
  { value: "Behavioral Round", icon: "🧠", desc: "STAR-format situational questions" },
];

const timeSlots = [
  "09:00 AM", "10:00 AM", "11:00 AM",
  "12:00 PM", "02:00 PM", "03:00 PM",
  "04:00 PM", "05:00 PM",
];

const hrPanelists = [
  { name: "Priya Sharma",   role: "HR Lead · Infosys",       exp: "8 yrs", rating: 4.9, avatar: "PS" },
  { name: "Rahul Mehta",    role: "Talent Manager · TCS",    exp: "6 yrs", rating: 4.7, avatar: "RM" },
  { name: "Sneha Kapoor",   role: "Sr. Recruiter · Wipro",   exp: "5 yrs", rating: 4.8, avatar: "SK" },
];

const avatarColors = ["#6366f1", "#06b6d4", "#f97316"];

export default function BookHRInterview() {
  const [form, setForm]         = useState({ role: "", interviewType: "", date: "", time: "" });
  const [panelist, setPanelist] = useState(null);
  const [booked, setBooked]     = useState(false);
  const [loading, setLoading]   = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const ready = form.role && form.interviewType && form.date && form.time && panelist !== null;

  const handleBook = async () => {
    if (!ready) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1400));
    setLoading(false);
    setBooked(true);
  };

  if (booked) {
    const p = hrPanelists[panelist];
    return (
      <>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
          .bk-root { font-family:'Plus Jakarta Sans',sans-serif; max-width:560px; margin:0 auto; }
          .card { background:#fff;border-radius:16px;box-shadow:0 1px 3px rgba(0,0,0,0.06),0 4px 16px rgba(0,0,0,0.04); }
          .btn { display:inline-flex;align-items:center;gap:7px;padding:11px 22px;border-radius:10px;font-size:14px;font-weight:600;cursor:pointer;border:none;transition:opacity .15s,transform .12s;font-family:inherit; }
          .btn:hover { opacity:.88;transform:translateY(-1px); }
          @keyframes pop { 0%{transform:scale(.8);opacity:0} 70%{transform:scale(1.08)} 100%{transform:scale(1);opacity:1} }
          .pop { animation:pop .5s ease forwards; }
        `}</style>
        <div className="bk-root">
          <div className="card pop" style={{ padding: 40, textAlign: "center" }}>
            <div style={{ width: 72, height: 72, borderRadius: "50%", background: "#dcfce7", margin: "0 auto 16px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36 }}>🎉</div>
            <h2 style={{ fontSize: 22, fontWeight: 800, color: "#1e1b4b", marginBottom: 8 }}>Interview Booked!</h2>
            <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 28 }}>Your session has been confirmed. A calendar invite will be sent to your email.</p>
            <div style={{ background: "#f5f6fa", borderRadius: 14, padding: 20, marginBottom: 24, textAlign: "left" }}>
              {[
                { label: "Role",       val: form.role },
                { label: "Type",       val: form.interviewType },
                { label: "Date",       val: form.date },
                { label: "Time",       val: form.time },
                { label: "Panelist",   val: p.name },
              ].map(r => (
                <div key={r.label} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: "1px solid #ebebf5" }}>
                  <span style={{ fontSize: 13, color: "#9ca3af", fontWeight: 500 }}>{r.label}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "#1e1b4b" }}>{r.val}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
              <button className="btn" style={{ background: "linear-gradient(135deg,#6366f1,#818cf8)", color: "#fff" }} onClick={() => { setBooked(false); setForm({ role:"",interviewType:"",date:"",time:"" }); setPanelist(null); }}>
                + Book Another
              </button>
              <button className="btn" style={{ background: "#f5f6fa", color: "#6b7280", border: "1.5px solid #e5e7eb" }}>
                📅 Add to Calendar
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .bk-root { font-family:'Plus Jakarta Sans',sans-serif; max-width:820px; margin:0 auto; }
        .card { background:#fff;border-radius:16px;box-shadow:0 1px 3px rgba(0,0,0,0.06),0 4px 16px rgba(0,0,0,0.04); }
        .btn { display:inline-flex;align-items:center;gap:7px;padding:11px 22px;border-radius:10px;font-size:14px;font-weight:600;cursor:pointer;border:none;transition:opacity .15s,transform .12s;font-family:inherit; }
        .btn:hover { opacity:.88;transform:translateY(-1px); }
        .btn:disabled { opacity:.4;cursor:not-allowed;transform:none; }
        .field-label { font-size:13px;font-weight:700;color:#374151;margin-bottom:8px;display:block; }
        .sel { width:100%;border:1.5px solid #e5e7eb;border-radius:10px;padding:11px 14px;font-size:14px;font-family:inherit;color:#1e1b4b;background:#fafbff;outline:none;cursor:pointer;transition:border-color .2s;appearance:none; }
        .sel:focus { border-color:#6366f1;background:#fff; }
        .inp { width:100%;border:1.5px solid #e5e7eb;border-radius:10px;padding:11px 14px;font-size:14px;font-family:inherit;color:#1e1b4b;background:#fafbff;outline:none;transition:border-color .2s; }
        .inp:focus { border-color:#6366f1;background:#fff; }
        .type-chip { flex:1;border:1.5px solid #e5e7eb;border-radius:12px;padding:14px;cursor:pointer;transition:border-color .15s,background .15s;background:#fff; }
        .type-chip:hover { border-color:#a5b4fc;background:#f5f5ff; }
        .type-chip.active { border-color:#6366f1;background:#eef2ff; }
        .slot { padding:8px 14px;border:1.5px solid #e5e7eb;border-radius:9px;font-size:13px;font-weight:600;cursor:pointer;transition:border-color .15s,background .15s,color .15s;color:#374151;background:#fff; }
        .slot:hover { border-color:#a5b4fc;color:#6366f1; }
        .slot.active { border-color:#6366f1;background:#eef2ff;color:#6366f1; }
        .panelist-card { border:1.5px solid #e5e7eb;border-radius:12px;padding:14px 16px;cursor:pointer;transition:border-color .15s,background .15s;display:flex;align-items:center;gap:12px; }
        .panelist-card:hover { border-color:#a5b4fc;background:#fafbff; }
        .panelist-card.active { border-color:#6366f1;background:#eef2ff; }
        @keyframes spin { to{transform:rotate(360deg)} }
        .spin { animation:spin 1s linear infinite;display:inline-block; }
      `}</style>

      <div className="bk-root">
        {/* Header */}
        <div style={{ marginBottom: 20 }}>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: "#1e1b4b", letterSpacing: "-0.4px" }}>📅 Book HR Interview</h1>
          <p style={{ color: "#6b7280", fontSize: 14, marginTop: 4 }}>Schedule a mock HR interview with an industry professional.</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 20, alignItems: "start" }}>
          {/* Left: form */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

            {/* Role + Interview Type */}
            <div className="card" style={{ padding: 24 }}>
              <p style={{ fontWeight: 700, fontSize: 15, color: "#1e1b4b", marginBottom: 18 }}>1. Select Role & Type</p>

              <label className="field-label">Job Role</label>
              <div style={{ position: "relative", marginBottom: 20 }}>
                <select className="sel" value={form.role} onChange={e => set("role", e.target.value)}>
                  <option value="">Choose a role...</option>
                  {roles.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
                <span style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: "#9ca3af" }}>⌄</span>
              </div>

              <label className="field-label">Interview Type</label>
              <div style={{ display: "flex", gap: 10 }}>
                {interviewTypes.map(t => (
                  <div
                    key={t.value}
                    className={`type-chip${form.interviewType === t.value ? " active" : ""}`}
                    onClick={() => set("interviewType", t.value)}
                  >
                    <div style={{ fontSize: 22, marginBottom: 6 }}>{t.icon}</div>
                    <p style={{ fontSize: 13, fontWeight: 700, color: "#1e1b4b", marginBottom: 3 }}>{t.value}</p>
                    <p style={{ fontSize: 11, color: "#9ca3af", lineHeight: 1.4 }}>{t.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Date & Time */}
            <div className="card" style={{ padding: 24 }}>
              <p style={{ fontWeight: 700, fontSize: 15, color: "#1e1b4b", marginBottom: 18 }}>2. Pick Date & Time</p>

              <label className="field-label">Interview Date</label>
              <input
                type="date"
                className="inp"
                value={form.date}
                onChange={e => set("date", e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                style={{ marginBottom: 20 }}
              />

              <label className="field-label">Available Time Slots</label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {timeSlots.map(t => (
                  <div
                    key={t}
                    className={`slot${form.time === t ? " active" : ""}`}
                    onClick={() => set("time", t)}
                  >
                    {t}
                  </div>
                ))}
              </div>
            </div>

            {/* Panelist */}
            <div className="card" style={{ padding: 24 }}>
              <p style={{ fontWeight: 700, fontSize: 15, color: "#1e1b4b", marginBottom: 18 }}>3. Choose HR Panelist</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {hrPanelists.map((p, i) => (
                  <div
                    key={p.name}
                    className={`panelist-card${panelist === i ? " active" : ""}`}
                    onClick={() => setPanelist(i)}
                  >
                    <div style={{ width: 42, height: 42, borderRadius: "50%", background: avatarColors[i], display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 14, flexShrink: 0 }}>
                      {p.avatar}
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: 700, fontSize: 14, color: "#1e1b4b" }}>{p.name}</p>
                      <p style={{ fontSize: 12, color: "#9ca3af", marginTop: 2 }}>{p.role}</p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <p style={{ fontSize: 13, fontWeight: 700, color: "#f97316" }}>⭐ {p.rating}</p>
                      <p style={{ fontSize: 11, color: "#9ca3af", marginTop: 2 }}>{p.exp} exp</p>
                    </div>
                    {panelist === i && (
                      <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#6366f1", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <span style={{ color: "#fff", fontSize: 11, fontWeight: 800 }}>✓</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: summary */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16, position: "sticky", top: 80 }}>
            {/* Readiness */}
            <div className="card" style={{ padding: 20, background: "linear-gradient(135deg,#f0fdf4,#dcfce7)", border: "1.5px solid #bbf7d0" }}>
              <p style={{ fontWeight: 700, fontSize: 13, color: "#15803d", marginBottom: 10 }}>🎯 Readiness Score</p>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div>
                  <p style={{ fontSize: 30, fontWeight: 800, color: "#16a34a", lineHeight: 1 }}>82%</p>
                  <p style={{ fontSize: 11, color: "#86efac", marginTop: 2 }}>Overall Score</p>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ background: "rgba(255,255,255,0.5)", borderRadius: 99, height: 7 }}>
                    <div style={{ width: "82%", background: "#22c55e", height: 7, borderRadius: 99 }} />
                  </div>
                  <p style={{ fontSize: 11, color: "#15803d", marginTop: 6, fontWeight: 600 }}>✓ Eligible for Live HR Interview</p>
                </div>
              </div>
            </div>

            {/* Booking summary */}
            <div className="card" style={{ padding: 20 }}>
              <p style={{ fontWeight: 700, fontSize: 14, color: "#1e1b4b", marginBottom: 14 }}>📋 Booking Summary</p>
              {[
                { label: "Role",     val: form.role || "—" },
                { label: "Type",     val: form.interviewType || "—" },
                { label: "Date",     val: form.date || "—" },
                { label: "Time",     val: form.time || "—" },
                { label: "Panelist", val: panelist !== null ? hrPanelists[panelist].name : "—" },
              ].map(r => (
                <div key={r.label} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #f0f0f8" }}>
                  <span style={{ fontSize: 12, color: "#9ca3af", fontWeight: 500 }}>{r.label}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: r.val === "—" ? "#d1d5db" : "#1e1b4b", maxWidth: 140, textAlign: "right" }}>{r.val}</span>
                </div>
              ))}

              <button
                className="btn"
                onClick={handleBook}
                disabled={!ready || loading}
                style={{ width: "100%", marginTop: 18, justifyContent: "center", background: ready ? "linear-gradient(135deg,#6366f1,#818cf8)" : "#e5e7eb", color: ready ? "#fff" : "#9ca3af", boxShadow: ready ? "0 4px 14px rgba(99,102,241,0.3)" : "none" }}
              >
                {loading ? <><span className="spin">⟳</span> Booking...</> : "📅 Confirm Booking"}
              </button>

              {!ready && (
                <p style={{ fontSize: 11, color: "#9ca3af", textAlign: "center", marginTop: 10 }}>
                  Complete all fields to confirm
                </p>
              )}
            </div>

            {/* Info note */}
            <div style={{ padding: "14px 16px", background: "#f5f6fa", borderRadius: 12, border: "1px solid #ebebf5" }}>
              <p style={{ fontSize: 12, color: "#6b7280", lineHeight: 1.6 }}>
                💡 Sessions are <strong>45 minutes</strong> long. You'll receive a Zoom link 30 minutes before the interview.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}