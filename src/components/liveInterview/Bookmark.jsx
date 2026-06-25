cat > /mnt/user-data/outputs/Bookmarks.jsx << 'ENDOFFILE'
import { useState } from "react";

const allBookmarks = [
  {
    id: 1, type: "AI Interview", category: "Frontend",
    title: "Frontend Developer - AI Interview",
    desc: "Practice round covering React hooks, state management, and component lifecycle.",
    date: "May 28, 2025", score: 88, tags: ["React", "Hooks", "JavaScript"],
    iconBg: "#ede9fe", iconColor: "#7c3aed", letter: "F",
  },
  {
    id: 2, type: "Technical Practice", category: "DSA",
    title: "Arrays & Strings - DSA Practice",
    desc: "Solved 8 problems on two-pointer technique and sliding window approach.",
    date: "May 25, 2025", score: 76, tags: ["Arrays", "Two Pointers", "Hashing"],
    iconBg: "#dcfce7", iconColor: "#16a34a", letter: "A",
  },
  {
    id: 3, type: "Live HR Interview", category: "Behavioural",
    title: "HR Behavioural Round",
    desc: "Covered conflict resolution, leadership style, and career goals in depth.",
    date: "May 22, 2025", score: 92, tags: ["Communication", "Leadership", "Goals"],
    iconBg: "#ffedd5", iconColor: "#ea580c", letter: "H",
  },
  {
    id: 4, type: "Technical Practice", category: "System Design",
    title: "System Design - URL Shortener",
    desc: "Designed scalable architecture for a URL shortener with caching and load balancing.",
    date: "May 19, 2025", score: 61, tags: ["System Design", "Caching", "Scalability"],
    iconBg: "#dbeafe", iconColor: "#2563eb", letter: "S",
  },
  {
    id: 5, type: "AI Interview", category: "MERN Stack",
    title: "MERN Stack Deep Dive",
    desc: "In-depth questions on MongoDB aggregation, Express middleware, and Node.js streams.",
    date: "May 16, 2025", score: 84, tags: ["MongoDB", "Express", "Node.js"],
    iconBg: "#ede9fe", iconColor: "#7c3aed", letter: "M",
  },
  {
    id: 6, type: "Resume Review", category: "Resume",
    title: "Resume ATS Optimisation",
    desc: "AI feedback on keyword density, formatting, and ATS compatibility score.",
    date: "May 13, 2025", score: 79, tags: ["Resume", "ATS", "Keywords"],
    iconBg: "#fef9c3", iconColor: "#ca8a04", letter: "R",
  },
];

const typeConfig = {
  "AI Interview":        { color: "#7c3aed", bg: "#ede9fe" },
  "Technical Practice":  { color: "#16a34a", bg: "#dcfce7" },
  "Live HR Interview":   { color: "#ea580c", bg: "#ffedd5" },
  "Resume Review":       { color: "#ca8a04", bg: "#fef9c3" },
};

const filterTabs = ["All", "AI Interview", "Technical Practice", "Live HR Interview", "Resume Review"];

const scoreColor = s => s >= 80 ? "#22c55e" : s >= 65 ? "#f97316" : "#ef4444";

export default function Bookmarks() {
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch]       = useState("");
  const [removed, setRemoved]     = useState([]);

  const visible = allBookmarks
    .filter(b => !removed.includes(b.id))
    .filter(b => activeTab === "All" || b.type === activeTab)
    .filter(b =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
    );

  return (
    <div style={{ fontFamily: "'Plus Jakarta Sans','Segoe UI',sans-serif", background: "#f5f6fa", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        .card { background: #fff; border-radius: 16px; box-shadow: 0 1px 4px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04); }
        .bm-card {
          background: #fff; border-radius: 14px;
          border: 1px solid #f0f0f8;
          padding: 18px 20px;
          display: flex; flex-direction: column; gap: 12px;
          transition: box-shadow 0.15s, transform 0.15s;
          box-shadow: 0 1px 4px rgba(0,0,0,0.05);
        }
        .bm-card:hover { box-shadow: 0 4px 20px rgba(99,102,241,0.1); transform: translateY(-2px); }
        .tab-btn {
          padding: 7px 16px; border-radius: 99px; font-size: 12.5px; font-weight: 600;
          cursor: pointer; border: 1.5px solid; transition: all 0.15s; white-space: nowrap;
        }
        .remove-btn {
          background: none; border: none; cursor: pointer;
          color: #d1d5db; font-size: 18px; line-height: 1;
          padding: 2px 4px; border-radius: 6px; transition: color 0.15s, background 0.15s;
        }
        .remove-btn:hover { color: #ef4444; background: #fff0f0; }
        .action-btn {
          flex: 1; padding: 8px 0; border-radius: 8px; font-size: 12.5px; font-weight: 600;
          cursor: pointer; border: 1.5px solid; transition: opacity 0.15s;
        }
        .action-btn:hover { opacity: 0.8; }
      `}</style>

      {/* Header card */}
      <div className="card" style={{ padding: "20px 22px", marginBottom: 20, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 18, fontWeight: 800, color: "#1e1b4b", letterSpacing: "-0.3px" }}>🔖 Bookmarks</h1>
          <p style={{ fontSize: 13, color: "#9ca3af", marginTop: 3 }}>Your saved interviews and practice sessions.</p>
        </div>
        <div style={{
          background: "#ede9fe", color: "#7c3aed",
          borderRadius: 99, padding: "5px 16px",
          fontSize: 13, fontWeight: 700,
        }}>
          {visible.length} saved
        </div>
      </div>

      {/* Search + filters */}
      <div className="card" style={{ padding: "14px 18px", marginBottom: 18, display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
        {/* Search */}
        <div style={{ flex: "1 1 200px", position: "relative" }}>
          <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontSize: 15, color: "#9ca3af" }}>🔍</span>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search bookmarks or tags…"
            style={{
              width: "100%", padding: "9px 12px 9px 36px",
              borderRadius: 10, border: "1.5px solid #e5e7eb",
              fontSize: 13, color: "#1a1a2e", background: "#fafaff",
              outline: "none", boxSizing: "border-box",
            }}
          />
        </div>
        {/* Filter tabs */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {filterTabs.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} className="tab-btn"
              style={{
                borderColor: activeTab === tab ? "#6366f1" : "#e5e7eb",
                background: activeTab === tab ? "#6366f1" : "#fff",
                color: activeTab === tab ? "#fff" : "#6b7280",
              }}>
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Empty state */}
      {visible.length === 0 && (
        <div className="card" style={{ padding: "52px 24px", textAlign: "center" }}>
          <div style={{ fontSize: 44, marginBottom: 14 }}>🔖</div>
          <p style={{ fontSize: 16, fontWeight: 700, color: "#1e1b4b" }}>No bookmarks found</p>
          <p style={{ fontSize: 13, color: "#9ca3af", marginTop: 6 }}>Try a different filter or search term.</p>
        </div>
      )}

      {/* Grid */}
      {visible.length > 0 && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
          {visible.map(b => {
            const tc = typeConfig[b.type];
            return (
              <div key={b.id} className="bm-card">
                {/* Top row */}
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{
                      width: 42, height: 42, borderRadius: 11, flexShrink: 0,
                      background: b.iconBg, color: b.iconColor,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 16, fontWeight: 800,
                    }}>
                      {b.letter}
                    </div>
                    <div>
                      <p style={{ fontSize: 13.5, fontWeight: 700, color: "#111827", lineHeight: 1.3 }}>{b.title}</p>
                      <span style={{
                        display: "inline-block", marginTop: 4,
                        fontSize: 10.5, fontWeight: 700, padding: "2px 9px",
                        borderRadius: 99, background: tc.bg, color: tc.color,
                      }}>
                        {b.type}
                      </span>
                    </div>
                  </div>
                  <button className="remove-btn" onClick={() => setRemoved(r => [...r, b.id])} title="Remove bookmark">
                    ✕
                  </button>
                </div>

                {/* Desc */}
                <p style={{ fontSize: 12.5, color: "#6b7280", lineHeight: 1.6 }}>{b.desc}</p>

                {/* Tags */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {b.tags.map(tag => (
                    <span key={tag} style={{
                      fontSize: 11, fontWeight: 600, padding: "3px 10px",
                      borderRadius: 99, background: "#f3f4f6", color: "#6b7280",
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Footer */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 10, borderTop: "1px solid #f3f4f6" }}>
                  <div style={{ display: "flex", gap: 14 }}>
                    <div>
                      <p style={{ fontSize: 10.5, color: "#9ca3af" }}>Score</p>
                      <p style={{ fontSize: 15, fontWeight: 800, color: scoreColor(b.score) }}>{b.score}%</p>
                    </div>
                    <div>
                      <p style={{ fontSize: 10.5, color: "#9ca3af" }}>Date</p>
                      <p style={{ fontSize: 12, fontWeight: 600, color: "#374151" }}>{b.date}</p>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button className="action-btn"
                      style={{ background: "#6366f1", color: "#fff", borderColor: "#6366f1", padding: "8px 14px" }}>
                      View →
                    </button>
                    <button className="action-btn"
                      style={{ background: "#fff", color: "#6366f1", borderColor: "#e0e0f8", padding: "8px 14px" }}>
                      Retry
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}