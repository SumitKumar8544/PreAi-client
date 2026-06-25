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
  sectionTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: "#1a1a2e",
    margin: "0 0 20px",
  },
  label: {
    fontSize: 12,
    color: "#9394a5",
    marginBottom: 2,
  },
  value: {
    fontSize: 14,
    fontWeight: 600,
    color: "#1a1a2e",
  },
};

const user = {
  name: "Sumit Kumar",
  email: "sumit@example.com",
  role: "Frontend Developer",
  phone: "+91 9876543210",
  location: "India",
  bio: "Aspiring MERN Stack Developer passionate about web development and AI.",
  avatar: "https://i.pravatar.cc/150?img=11",
};

const stats = [
  { label: "AI Interviews", value: 15, color: "#5046e5", bg: "#eeecff" },
  { label: "Technical Practice", value: 10, color: "#0caf60", bg: "#e6f9f0" },
  { label: "Live HR Rounds", value: 3, color: "#f97316", bg: "#fff3e8" },
  { label: "Avg. Score", value: "84%", color: "#e53e3e", bg: "#fff0f0" },
];

const skills = [
  { label: "React", color: "#5046e5", bg: "#eeecff" },
  { label: "Node.js", color: "#0caf60", bg: "#e6f9f0" },
  { label: "MongoDB", color: "#0caf60", bg: "#e6f9f0" },
  { label: "JavaScript", color: "#d97706", bg: "#fffbeb" },
  { label: "Tailwind CSS", color: "#5046e5", bg: "#eeecff" },
  { label: "Express.js", color: "#374151", bg: "#f3f4f6" },
];

const infoRows = [
  { icon: "👤", label: "Full Name", value: user.name },
  { icon: "✉️", label: "Email", value: user.email },
  { icon: "📞", label: "Phone", value: user.phone },
  { icon: "📍", label: "Location", value: user.location },
];

export default function Profile() {
  const [imgErr, setImgErr] = useState(false);
  const initials = user.name.split(" ").map(n => n[0]).join("");

  return (
    <div style={S.page}>

      {/* Header */}
      <div style={S.card}>
        <h1 style={{ ...S.sectionTitle, fontSize: 22, margin: 0 }}>👤 My Profile</h1>
        <p style={{ color: "#9394a5", marginTop: 6, marginBottom: 0, fontSize: 14 }}>
          Manage your account information and interview profile.
        </p>
      </div>

      {/* Profile Hero */}
      <div style={{ ...S.card, display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
        <div style={{ position: "relative" }}>
          {!imgErr ? (
            <img
              src={user.avatar}
              alt={user.name}
              onError={() => setImgErr(true)}
              style={{ width: 100, height: 100, borderRadius: "50%", border: "4px solid #5046e5", objectFit: "cover", display: "block" }}
            />
          ) : (
            <div style={{
              width: 100, height: 100, borderRadius: "50%",
              background: "#eeecff", border: "4px solid #5046e5",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 28, fontWeight: 700, color: "#5046e5",
            }}>{initials}</div>
          )}
          <div style={{
            position: "absolute", bottom: 4, right: 4,
            width: 14, height: 14, borderRadius: "50%",
            background: "#0caf60", border: "2.5px solid #fff",
          }} />
        </div>
        <div style={{ flex: 1 }}>
          <h2 style={{ margin: "0 0 4px", fontSize: 22, fontWeight: 700, color: "#1a1a2e" }}>{user.name}</h2>
          <p style={{ margin: "0 0 8px", color: "#5046e5", fontWeight: 600, fontSize: 14 }}>{user.role}</p>
          <p style={{ margin: 0, color: "#6b7280", fontSize: 13, lineHeight: 1.6 }}>{user.bio}</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button style={{
            padding: "10px 22px", borderRadius: 10, fontWeight: 600, fontSize: 14,
            background: "#5046e5", color: "#fff", border: "none", cursor: "pointer",
          }}>
            Edit Profile →
          </button>
          <button style={{
            padding: "10px 22px", borderRadius: 10, fontWeight: 600, fontSize: 14,
            background: "#fff", color: "#e53e3e", border: "1.5px solid #fca5a5", cursor: "pointer",
          }}>
            Logout
          </button>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 16, marginBottom: 20 }}>
        {stats.map((s, i) => (
          <div key={i} style={{ ...S.card, marginBottom: 0, textAlign: "center", padding: "20px 16px" }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 12, color: "#9394a5", marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Info + Skills */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>

        {/* Personal Info */}
        <div style={S.card}>
          <h3 style={S.sectionTitle}>Personal Information</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {infoRows.map((row, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 10,
                  background: "#eeecff",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 16, flexShrink: 0,
                }}>
                  {row.icon}
                </div>
                <div>
                  <div style={S.label}>{row.label}</div>
                  <div style={S.value}>{row.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div style={S.card}>
          <h3 style={S.sectionTitle}>Skills</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {skills.map((s, i) => (
              <span key={i} style={{
                padding: "7px 16px", borderRadius: 99,
                background: s.bg, color: s.color,
                fontSize: 13, fontWeight: 600,
              }}>
                {s.label}
              </span>
            ))}
          </div>

          <div style={{ marginTop: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ fontSize: 13, color: "#6b7280", fontWeight: 500 }}>Interview Readiness</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: "#0caf60" }}>84%</span>
            </div>
            <div style={{ height: 8, borderRadius: 99, background: "#e6f9f0", overflow: "hidden" }}>
              <div style={{ height: "100%", width: "84%", borderRadius: 99, background: "#0caf60" }} />
            </div>
            <p style={{ fontSize: 12, color: "#9394a5", marginTop: 10, marginBottom: 0 }}>
              🎉 Keep it up! You are doing great.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}