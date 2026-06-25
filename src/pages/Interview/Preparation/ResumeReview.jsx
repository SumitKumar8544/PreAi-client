import { useState, useRef } from "react";

const aiQuestions = [
  { tag: "Project", q: "Walk me through your MERN Stack project architecture and the key decisions you made." },
  { tag: "Auth", q: "How did you implement authentication — JWT, sessions, or OAuth? What trade-offs did you consider?" },
  { tag: "Problem Solving", q: "What was the most challenging bug you faced during development and how did you resolve it?" },
  { tag: "Database", q: "Why did you choose MongoDB over a relational database like PostgreSQL for this project?" },
  { tag: "Performance", q: "How did you handle performance optimization in your React frontend?" },
];

const insights = [
  { type: "good", text: "Strong technical project section with clear stack details." },
  { type: "good", text: "Skills are well-categorized and easy to scan." },
  { type: "good", text: "Work experience follows a clear reverse-chronological order." },
  { type: "warn", text: "Add measurable achievements (e.g. 'Reduced load time by 40%')." },
  { type: "warn", text: "Project descriptions are brief — add tech challenges and outcomes." },
  { type: "warn", text: "Consider adding a LinkedIn or GitHub profile link." },
];

const atsScores = [
  { label: "Keyword Match",    value: 86, color: "#22c55e" },
  { label: "Formatting",       value: 92, color: "#6366f1" },
  { label: "Readability",      value: 78, color: "#f97316" },
  { label: "Section Coverage", value: 70, color: "#06b6d4" },
];

function ScoreBar({ label, value, color }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: "#374151" }}>{label}</span>
        <span style={{ fontSize: 13, fontWeight: 700, color }}>{value}%</span>
      </div>
      <div style={{ background: "#f0f0f8", borderRadius: 99, height: 8 }}>
        <div style={{ width: `${value}%`, background: color, height: 8, borderRadius: 99, transition: "width .9s ease" }} />
      </div>
    </div>
  );
}

export default function ResumeReview() {
  const [resume, setResume]       = useState(null);
  const [dragging, setDragging]   = useState(false);
  const [analyzed, setAnalyzed]   = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [activeQ, setActiveQ]     = useState(null);
  const [answers, setAnswers]     = useState({});
  const fileRef = useRef();

  const handleFile = (file) => {
    if (!file) return;
    const allowed = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
    if (allowed.includes(file.type) || file.name.match(/\.(pdf|doc|docx)$/i)) {
      setResume(file);
      setAnalyzed(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const handleAnalyze = async () => {
    setAnalyzing(true);
    await new Promise(r => setTimeout(r, 1800));
    setAnalyzing(false);
    setAnalyzed(true);
  };

  const overallAts = Math.round(atsScores.reduce((s, x) => s + x.value, 0) / atsScores.length);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .rr-root { font-family:'Plus Jakarta Sans',sans-serif; max-width:920px; margin:0 auto; }
        .card { background:#fff; border-radius:16px; box-shadow:0 1px 3px rgba(0,0,0,0.06),0 4px 16px rgba(0,0,0,0.04); }
        .btn { display:inline-flex;align-items:center;gap:7px;padding:11px 22px;border-radius:10px;font-size:14px;font-weight:600;cursor:pointer;border:none;transition:opacity .15s,transform .12s;font-family:inherit; }
        .btn:hover { opacity:.88;transform:translateY(-1px); }
        .btn:disabled { opacity:.45;cursor:not-allowed;transform:none; }
        .drop-zone { border:2px dashed #c7d2fe;border-radius:14px;padding:40px 24px;text-align:center;cursor:pointer;transition:background .2s,border-color .2s; }
        .drop-zone.drag { background:#eef2ff;border-color:#6366f1; }
        .drop-zone:hover { background:#f5f5ff;border-color:#a5b4fc; }
        .q-card { border:1.5px solid #f0f0f8;border-radius:12px;overflow:hidden;transition:border-color .15s; }
        .q-card:hover { border-color:#c7d2fe; }
        .q-card.open { border-color:#6366f1; }
        .tag-badge { display:inline-flex;padding:3px 10px;border-radius:20px;font-size:11px;font-weight:700;background:#eef2ff;color:#6366f1; }
        .answer-box { width:100%;border:1.5px solid #e5e7eb;border-radius:10px;padding:14px;font-size:13.5px;font-family:inherit;resize:none;outline:none;color:#1e1b4b;background:#fafbff;transition:border-color .2s;line-height:1.7; }
        .answer-box:focus { border-color:#6366f1;background:#fff; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
        .fade-up { animation:fadeUp .4s ease forwards; }
        @keyframes spin { to{transform:rotate(360deg)} }
        .spin { animation:spin 1s linear infinite;display:inline-block; }
      `}</style>

      <div className="rr-root">
        {/* Header */}
        <div style={{ marginBottom: 20 }}>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: "#1e1b4b", letterSpacing: "-0.4px" }}>📄 Resume Review</h1>
          <p style={{ color: "#6b7280", fontSize: 14, marginTop: 4 }}>Upload your resume and get AI-generated interview questions tailored to your profile.</p>
        </div>

        {/* Upload card */}
        <div className="card" style={{ padding: 28, marginBottom: 20 }}>
          <p style={{ fontWeight: 700, fontSize: 16, color: "#1e1b4b", marginBottom: 18 }}>Upload Your Resume</p>

          <div
            className={`drop-zone${dragging ? " drag" : ""}`}
            onClick={() => fileRef.current.click()}
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
          >
            <div style={{ fontSize: 36, marginBottom: 10 }}>📤</div>
            <p style={{ fontWeight: 700, fontSize: 15, color: "#1e1b4b", marginBottom: 4 }}>
              {resume ? resume.name : "Drag & drop your resume here"}
            </p>
            <p style={{ fontSize: 13, color: "#9ca3af" }}>
              {resume ? `${(resume.size / 1024).toFixed(1)} KB · PDF, DOC, DOCX` : "Supports PDF, DOC, DOCX · Max 5 MB"}
            </p>
            {!resume && (
              <button className="btn" style={{ marginTop: 16, background: "#eef2ff", color: "#6366f1" }} onClick={e => { e.stopPropagation(); fileRef.current.click(); }}>
                Browse Files
              </button>
            )}
            <input ref={fileRef} type="file" accept=".pdf,.doc,.docx" style={{ display: "none" }} onChange={e => handleFile(e.target.files[0])} />
          </div>

          {resume && (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 16, padding: "14px 18px", background: "#f0fdf4", border: "1.5px solid #bbf7d0", borderRadius: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 22 }}>📎</span>
                <div>
                  <p style={{ fontWeight: 700, fontSize: 13.5, color: "#15803d" }}>{resume.name}</p>
                  <p style={{ fontSize: 12, color: "#86efac" }}>{(resume.size / 1024).toFixed(1)} KB · Ready to analyze</p>
                </div>
              </div>
              <button onClick={() => { setResume(null); setAnalyzed(false); }} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 18, color: "#9ca3af" }}>✕</button>
            </div>
          )}

          <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
            <button
              className="btn"
              onClick={handleAnalyze}
              disabled={!resume || analyzing}
              style={{ background: "linear-gradient(135deg,#6366f1,#818cf8)", color: "#fff", boxShadow: "0 4px 14px rgba(99,102,241,0.3)" }}
            >
              {analyzing ? <><span className="spin">⟳</span> Analyzing Resume...</> : "🔍 Analyze Resume"}
            </button>
            {analyzed && <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "#22c55e", fontWeight: 600 }}>✅ Analysis complete</span>}
          </div>
        </div>

        {analyzed && (
          <>
            {/* ATS Score */}
            <div className="card fade-up" style={{ padding: 28, marginBottom: 20 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 22 }}>
                <p style={{ fontWeight: 700, fontSize: 16, color: "#1e1b4b" }}>ATS Compatibility Score</p>
                <div style={{ textAlign: "center" }}>
                  <p style={{ fontSize: 32, fontWeight: 800, color: overallAts >= 80 ? "#22c55e" : "#f97316", lineHeight: 1 }}>{overallAts}%</p>
                  <p style={{ fontSize: 11, color: "#9ca3af", fontWeight: 600, marginTop: 2 }}>Overall</p>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 32px" }}>
                {atsScores.map(s => <ScoreBar key={s.label} {...s} />)}
              </div>
            </div>

            {/* AI Questions */}
            <div className="card fade-up" style={{ padding: 28, marginBottom: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                <p style={{ fontWeight: 700, fontSize: 16, color: "#1e1b4b" }}>🧠 AI-Generated Questions</p>
                <span style={{ fontSize: 12, color: "#9ca3af", fontWeight: 500 }}>{aiQuestions.length} questions based on your resume</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {aiQuestions.map((item, i) => (
                  <div key={i} className={`q-card${activeQ === i ? " open" : ""}`}>
                    {/* Question row */}
                    <div
                      style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", cursor: "pointer", background: activeQ === i ? "#fafbff" : "#fff" }}
                      onClick={() => setActiveQ(activeQ === i ? null : i)}
                    >
                      <div style={{ width: 26, height: 26, borderRadius: 8, background: activeQ === i ? "#6366f1" : "#f3f4f6", color: activeQ === i ? "#fff" : "#9ca3af", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>
                        Q{i + 1}
                      </div>
                      <span className="tag-badge">{item.tag}</span>
                      <p style={{ fontSize: 14, fontWeight: 500, color: "#1e1b4b", flex: 1 }}>{item.q}</p>
                      <span style={{ color: "#9ca3af", fontSize: 16, transition: "transform .2s", transform: activeQ === i ? "rotate(180deg)" : "none" }}>⌄</span>
                    </div>

                    {/* Answer area */}
                    {activeQ === i && (
                      <div style={{ padding: "0 16px 16px", borderTop: "1px solid #f0f0f8" }}>
                        <p style={{ fontSize: 12, fontWeight: 700, color: "#9ca3af", margin: "12px 0 8px", textTransform: "uppercase", letterSpacing: "0.7px" }}>Your Answer</p>
                        <textarea
                          className="answer-box"
                          rows={4}
                          placeholder="Type your answer here..."
                          value={answers[i] || ""}
                          onChange={e => setAnswers(a => ({ ...a, [i]: e.target.value }))}
                        />
                        <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
                          <button className="btn" style={{ background: "linear-gradient(135deg,#6366f1,#818cf8)", color: "#fff", fontSize: 13, padding: "8px 16px" }}>
                            ✅ Submit Answer
                          </button>
                          <button className="btn" style={{ background: "#f5f6fa", color: "#6b7280", fontSize: 13, padding: "8px 16px" }}>
                            🎤 Record Answer
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Resume Insights */}
            <div className="card fade-up" style={{ padding: 28 }}>
              <p style={{ fontWeight: 700, fontSize: 16, color: "#1e1b4b", marginBottom: 18 }}>💡 AI Resume Insights</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {insights.map((ins, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, padding: "12px 14px", background: ins.type === "good" ? "#f0fdf4" : "#fffbeb", border: `1px solid ${ins.type === "good" ? "#bbf7d0" : "#fde68a"}`, borderRadius: 10 }}>
                    <span style={{ fontSize: 16 }}>{ins.type === "good" ? "✅" : "⚠️"}</span>
                    <p style={{ fontSize: 13, color: ins.type === "good" ? "#15803d" : "#92400e", fontWeight: 500, lineHeight: 1.55 }}>{ins.text}</p>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 18, display: "flex", gap: 12 }}>
                <button className="btn" style={{ background: "linear-gradient(135deg,#6366f1,#818cf8)", color: "#fff", boxShadow: "0 4px 14px rgba(99,102,241,0.25)" }}>
                  📥 Download Report
                </button>
                <button className="btn" style={{ background: "#fff", color: "#6366f1", border: "1.5px solid #c7d2fe" }}>
                  🔄 Re-analyze
                </button>
              </div>
            </div>
          </>
        )}

        {/* Empty state before upload */}
        {!resume && !analyzed && (
          <div className="card" style={{ padding: 48, textAlign: "center" }}>
            <div style={{ fontSize: 52, marginBottom: 14 }}>📋</div>
            <p style={{ fontWeight: 700, fontSize: 16, color: "#1e1b4b", marginBottom: 8 }}>No resume uploaded yet</p>
            <p style={{ fontSize: 13.5, color: "#9ca3af", maxWidth: 340, margin: "0 auto" }}>Upload your resume above to receive AI-powered questions and detailed feedback tailored to your experience.</p>
          </div>
        )}
      </div>
    </>
  );
}