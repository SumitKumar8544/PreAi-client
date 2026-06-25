import { useState } from "react";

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
};

const allInterviews = [
  { id: 1, title: "Frontend Developer Round 1", type: "AI Interview",        date: "2025-05-28", duration: "32 min", score: 88, status: "Passed",  topics: ["React", "JavaScript", "CSS"] },
  { id: 2, title: "DSA — Arrays & Strings",      type: "Technical Practice", date: "2025-05-25", duration: "45 min", score: 76, status: "Passed",  topics: ["Arrays", "Two Pointers", "Hashing"] },
  { id: 3, title: "HR Behavioural Round",         type: "Live HR Interview",  date: "2025-05-22", duration: "28 min", score: 92, status: "Passed",  topics: ["Communication", "Team Work", "Goals"] },
  { id: 4, title: "System Design Basics",         type: "Technical Practice", date: "2025-05-19", duration: "50 min", score: 61, status: "Failed",  topics: ["System Design", "Scalability"] },
  { id: 5, title: "MERN Stack Deep Dive",         type: "AI Interview",       date: "2025-05-16", duration: "38 min", score: 84, status: "Passed",  topics: ["MongoDB", "Express", "React", "Node"] },
  { id: 6, title: "Resume Review Session",        type: "Resume Review",      date: "2025-05-13", duration: "20 min", score: 79, status: "Reviewed", topics: ["Resume", "ATS", "Keywords"] },
  { id: 7, title: "Frontend Developer Round 2",   type: "AI Interview",       date: "2025-05-10", duration: "35 min", score: 90, status: "Passed",  topics: ["React Hooks", "Redux", "Performance"] },
  { id: 8, title: "DSA — Trees & Graphs",         type: "Technical Practice", date: "2025-05-07", duration: "55 min", score: 58, status: "Failed",  topics: ["BFS", "DFS", "Binary Tree"] },
  { id: 9, title: "Mock HR Interview",            type: "Live HR Interview",  date: "2025-05-04", duration: "30 min", score: 87, status: "Passed",  topics: ["Conflict Resolution", "Leadership"] },
  { id: 10, title: "JavaScript Advanced Concepts",type: "AI Interview",       date: "2025-05-01", duration: "40 min", score: 83, status: "Passed",  topics: ["Closures", "Promises", "Event Loop"] },
];

const typeConfig = {
  "AI Interview":        { color: "#5046e5", bg: "#eeecff",  icon: "🤖" },
  "Technical Practice":  { color: "#0caf60", bg: "#e6f9f0",  icon: "💻" },
  "Live HR Interview":   { color: "#f97316", bg: "#fff3e8",  icon: "🎙️" },
  "Resume Review":       { color: "#7c3aed", bg: "#f3e8ff",  icon: "📄" },
};

const statusConfig = {
  "Passed":   { color: "#0caf60", bg: "#e6f9f0" },
  "Failed":   { color: "#e53e3e", bg: "#fff0f0" },
  "Reviewed": { color: "#7c3aed", bg: "#f3e8ff" },
};

const filterTypes = ["All", "AI Interview", "Technical Practice", "Live HR Interview", "Resume Review"];
const sortOptions  = ["Newest First", "Oldest First", "Highest Score", "Lowest Score"];

const summaryStats = [
  { label: "Total Sessions",  value: allInterviews.length,                                                  color: "#5046e5", bg: "#eeecff" },
  { label: "Passed",          value: allInterviews.filter(i => i.status === "Passed").length,               color: "#0caf60", bg: "#e6f9f0" },
  { label: "Failed",          value: allInterviews.filter(i => i.status === "Failed").length,               color: "#e53e3e", bg: "#fff0f0" },
  { label: "Avg. Score",      value: Math.round(allInterviews.reduce((s, i) => s + i.score, 0) / allInterviews.length) + "%", color: "#f97316", bg: "#fff3e8" },
];

export default function InterviewHistory() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [sortBy, setSortBy]             = useState("Newest First");
  const [search, setSearch]             = useState("");
  const [expanded, setExpanded]         = useState(null);

  const filtered = allInterviews
    .filter(i => activeFilter === "All" || i.type === activeFilter)
    .filter(i => i.title.toLowerCase().includes(search.toLowerCase()) ||
                 i.topics.some(t => t.toLowerCase().includes(search.toLowerCase())))
    .sort((a, b) => {
      if (sortBy === "Newest First")  return new Date(b.date) - new Date(a.date);
      if (sortBy === "Oldest First")  return new Date(a.date) - new Date(b.date);
      if (sortBy === "Highest Score") return b.score - a.score;
      if (sortBy === "Lowest Score")  return a.score - b.score;
      return 0;
    });

  const fmtDate = d => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

  const scoreColor = s => s >= 80 ? "#0caf60" : s >= 65 ? "#f97316" : "#e53e3e";
  const scoreLabel = s => s >= 80 ? "Great" : s >= 65 ? "Average" : "Needs Work";

  return (
    <div style={S.page}>

      {/* Header */}
      <div style={S.card}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: "#1a1a2e", margin: "0 0 6px" }}>
          📋 Interview History
        </h1>
        <p style={{ color: "#9394a5", margin: 0, fontSize: 14 }}>
          Track all your past interview sessions and performance trends.
        </p>
      </div>

      {/* Summary stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 14, marginBottom: 20 }}>
        {summaryStats.map((s, i) => (
          <div key={i} style={{ ...S.card, marginBottom: 0, padding: "18px 20px", display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <span style={{ fontSize: 22, fontWeight: 800, color: s.color }}>{s.value}</span>
            </div>
            <span style={{ fontSize: 13, color: "#6b7280", fontWeight: 500, lineHeight: 1.3 }}>{s.label}</span>
          </div>
        ))}
      </div>

      {/* Filters + search */}
      <div style={{ ...S.card, padding: "16px 20px", display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
        {/* Search */}
        <div style={{ flex: "1 1 200px", position: "relative" }}>
          <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontSize: 16 }}>🔍</span>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by title or topic…"
            style={{
              width: "100%", padding: "9px 12px 9px 36px",
              borderRadius: 10, border: "1.5px solid #e5e7f0",
              fontSize: 13, color: "#1a1a2e", background: "#fafaff",
              outline: "none", boxSizing: "border-box",
            }}
          />
        </div>

        {/* Type filters */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {filterTypes.map(f => (
            <button key={f} onClick={() => setActiveFilter(f)} style={{
              padding: "7px 14px", borderRadius: 99, fontSize: 12, fontWeight: 600,
              cursor: "pointer", border: "1.5px solid",
              borderColor: activeFilter === f ? "#5046e5" : "#e5e7f0",
              background: activeFilter === f ? "#5046e5" : "#fff",
              color: activeFilter === f ? "#fff" : "#6b7280",
              transition: "all 0.15s",
            }}>
              {f}
            </button>
          ))}
        </div>

        {/* Sort */}
        <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{
          padding: "8px 14px", borderRadius: 10, border: "1.5px solid #e5e7f0",
          fontSize: 13, color: "#374151", background: "#fafaff", cursor: "pointer", outline: "none",
        }}>
          {sortOptions.map(o => <option key={o}>{o}</option>)}
        </select>
      </div>

      {/* Results count */}
      <p style={{ fontSize: 13, color: "#9394a5", margin: "-10px 0 14px 4px" }}>
        Showing <strong style={{ color: "#5046e5" }}>{filtered.length}</strong> of {allInterviews.length} sessions
      </p>

      {/* Interview list */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {filtered.length === 0 && (
          <div style={{ ...S.card, textAlign: "center", padding: "48px 24px", color: "#9394a5" }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
            <p style={{ margin: 0, fontSize: 15, fontWeight: 600 }}>No interviews found</p>
            <p style={{ margin: "6px 0 0", fontSize: 13 }}>Try adjusting your filters or search query.</p>
          </div>
        )}

        {filtered.map(interview => {
          const tc = typeConfig[interview.type];
          const sc = statusConfig[interview.status];
          const isOpen = expanded === interview.id;

          return (
            <div key={interview.id} style={{
              ...S.card, marginBottom: 0,
              border: isOpen ? "1.5px solid #5046e5" : "1.5px solid transparent",
              transition: "border 0.2s",
            }}>
              {/* Row */}
              <div
                onClick={() => setExpanded(isOpen ? null : interview.id)}
                style={{ display: "flex", alignItems: "center", gap: 16, cursor: "pointer", flexWrap: "wrap" }}
              >
                {/* Icon */}
                <div style={{
                  width: 46, height: 46, borderRadius: 12,
                  background: tc.bg, display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: 22, flexShrink: 0,
                }}>
                  {tc.icon}
                </div>

                {/* Title + meta */}
                <div style={{ flex: 1, minWidth: 160 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, color: "#1a1a2e" }}>{interview.title}</div>
                  <div style={{ fontSize: 12, color: "#9394a5", marginTop: 3, display: "flex", gap: 10, flexWrap: "wrap" }}>
                    <span style={{ color: tc.color, fontWeight: 600 }}>{interview.type}</span>
                    <span>📅 {fmtDate(interview.date)}</span>
                    <span>⏱ {interview.duration}</span>
                  </div>
                </div>

                {/* Score */}
                <div style={{ textAlign: "center", minWidth: 60 }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: scoreColor(interview.score) }}>
                    {interview.score}%
                  </div>
                  <div style={{ fontSize: 11, color: scoreColor(interview.score), fontWeight: 600 }}>
                    {scoreLabel(interview.score)}
                  </div>
                </div>

                {/* Status badge */}
                <span style={{
                  padding: "5px 14px", borderRadius: 99,
                  fontSize: 12, fontWeight: 700,
                  background: sc.bg, color: sc.color,
                  flexShrink: 0,
                }}>
                  {interview.status}
                </span>

                {/* Chevron */}
                <span style={{ fontSize: 16, color: "#9394a5", transition: "transform 0.2s", transform: isOpen ? "rotate(180deg)" : "rotate(0deg)", flexShrink: 0 }}>
                  ▾
                </span>
              </div>

              {/* Expanded detail */}
              {isOpen && (
                <div style={{
                  marginTop: 18, paddingTop: 18,
                  borderTop: "1px solid #f0f0f8",
                  display: "flex", flexWrap: "wrap", gap: 24,
                }}>
                  {/* Topics */}
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <p style={{ fontSize: 12, fontWeight: 700, color: "#9394a5", margin: "0 0 10px", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                      Topics Covered
                    </p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {interview.topics.map((t, i) => (
                        <span key={i} style={{
                          padding: "5px 12px", borderRadius: 99,
                          background: tc.bg, color: tc.color,
                          fontSize: 12, fontWeight: 600,
                        }}>{t}</span>
                      ))}
                    </div>
                  </div>

                  {/* Score bar */}
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <p style={{ fontSize: 12, fontWeight: 700, color: "#9394a5", margin: "0 0 10px", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                      Score Breakdown
                    </p>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ flex: 1, height: 10, borderRadius: 99, background: "#f0f0f8", overflow: "hidden" }}>
                        <div style={{
                          height: "100%", borderRadius: 99,
                          width: `${interview.score}%`,
                          background: scoreColor(interview.score),
                        }} />
                      </div>
                      <span style={{ fontSize: 16, fontWeight: 800, color: scoreColor(interview.score), minWidth: 42 }}>
                        {interview.score}%
                      </span>
                    </div>
                    <p style={{ fontSize: 12, color: "#9394a5", margin: "8px 0 0" }}>
                      Duration: <strong style={{ color: "#374151" }}>{interview.duration}</strong>
                      &nbsp;·&nbsp; Date: <strong style={{ color: "#374151" }}>{fmtDate(interview.date)}</strong>
                    </p>
                  </div>

                  {/* CTA */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 8, justifyContent: "center" }}>
                    <button style={{
                      padding: "9px 20px", borderRadius: 10, fontSize: 13, fontWeight: 600,
                      background: "#5046e5", color: "#fff", border: "none", cursor: "pointer",
                    }}>
                      View Full Report →
                    </button>
                    <button style={{
                      padding: "9px 20px", borderRadius: 10, fontSize: 13, fontWeight: 600,
                      background: "#fff", color: "#5046e5",
                      border: "1.5px solid #d4d1fc", cursor: "pointer",
                    }}>
                      Retry Session
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}