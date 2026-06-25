import { useState } from "react";

function Toggle({ checked, onChange }) {
  return (
    <div
      onClick={onChange}
      style={{
        width: 44, height: 24, borderRadius: 99, cursor: "pointer",
        background: checked ? "#6366f1" : "#e5e7eb",
        position: "relative", transition: "background .2s", flexShrink: 0,
      }}
    >
      <div style={{
        width: 18, height: 18, borderRadius: "50%", background: "#fff",
        position: "absolute", top: 3,
        left: checked ? 23 : 3,
        transition: "left .2s",
        boxShadow: "0 1px 4px rgba(0,0,0,0.18)",
      }} />
    </div>
  );
}

export default function Settings() {
  const [name,          setName]          = useState("Sumit Kumar");
  const [email,         setEmail]         = useState("sumit@example.com");
  const [phone,         setPhone]         = useState("+91 98765 43210");
  const [notifications, setNotifications] = useState(true);
  const [darkMode,      setDarkMode]      = useState(false);
  const [emailDigest,   setEmailDigest]   = useState(true);
  const [cameraEnabled, setCameraEnabled] = useState(true);
  const [micEnabled,    setMicEnabled]    = useState(true);
  const [autoRecord,    setAutoRecord]    = useState(false);
  const [saved,         setSaved]         = useState(false);
  const [showDelete,    setShowDelete]    = useState(false);

  const handleSave = async () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .st-root { font-family:'Plus Jakarta Sans',sans-serif; max-width:780px; margin:0 auto; display:flex; flex-direction:column; gap:20px; }
        .card { background:#fff; border-radius:16px; box-shadow:0 1px 3px rgba(0,0,0,0.06),0 4px 16px rgba(0,0,0,0.04); padding:28px; }
        .inp { width:100%; border:1.5px solid #e5e7eb; border-radius:10px; padding:11px 14px; font-size:14px; font-family:inherit; color:#1e1b4b; background:#fafbff; outline:none; transition:border-color .2s; }
        .inp:focus { border-color:#6366f1; background:#fff; }
        .btn { display:inline-flex;align-items:center;gap:7px;padding:10px 22px;border-radius:10px;font-size:14px;font-weight:600;cursor:pointer;border:none;transition:opacity .15s,transform .12s;font-family:inherit; }
        .btn:hover { opacity:.88;transform:translateY(-1px); }
        .section-title { font-size:15px;font-weight:700;color:#1e1b4b;margin-bottom:20px;display:flex;align-items:center;gap:8px; }
        .field-label { font-size:12px;font-weight:700;color:#9ca3af;text-transform:uppercase;letter-spacing:.6px;margin-bottom:7px;display:block; }
        .toggle-row { display:flex;align-items:center;justify-content:space-between;padding:13px 16px;border-radius:10px;border:1px solid #f0f0f8;transition:background .15s; }
        .toggle-row:hover { background:#fafbff; }
        @keyframes slideDown { from{opacity:0;transform:translateY(-8px)} to{opacity:1;transform:translateY(0)} }
        .slide-down { animation:slideDown .25s ease forwards; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
        .fade-up { animation:fadeUp .3s ease forwards; }
      `}</style>

      <div className="st-root">

        {/* Header */}
        <div>
          <h1 style={{ fontSize:24, fontWeight:800, color:"#1e1b4b", letterSpacing:"-0.4px" }}>⚙️ Settings</h1>
          <p style={{ fontSize:14, color:"#6b7280", marginTop:4 }}>Manage your account preferences and interview settings.</p>
        </div>

        {/* Account Settings */}
        <div className="card">
          <p className="section-title">👤 Account Settings</p>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }}>
            <div>
              <label className="field-label">Full Name</label>
              <input className="inp" value={name} onChange={e => setName(e.target.value)} placeholder="Full Name" />
            </div>
            <div>
              <label className="field-label">Phone</label>
              <input className="inp" value={phone} onChange={e => setPhone(e.target.value)} placeholder="Phone number" />
            </div>
          </div>

          <div style={{ marginBottom:20 }}>
            <label className="field-label">Email Address</label>
            <input className="inp" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
          </div>

          <div style={{ marginBottom:20 }}>
            <label className="field-label">Current Password</label>
            <input className="inp" type="password" placeholder="Enter to change password" />
          </div>

          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <button className="btn" onClick={handleSave} style={{ background:"linear-gradient(135deg,#6366f1,#818cf8)", color:"#fff", boxShadow:"0 4px 14px rgba(99,102,241,0.3)" }}>
              💾 Save Changes
            </button>
            {saved && (
              <span className="fade-up" style={{ fontSize:13, color:"#22c55e", fontWeight:600 }}>✅ Saved successfully!</span>
            )}
          </div>
        </div>

        {/* Preferences */}
        <div className="card">
          <p className="section-title">🎯 Preferences</p>
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {[
              { label:"Email Notifications", desc:"Receive updates about your interviews", val:notifications, set:setNotifications },
              { label:"Dark Mode",           desc:"Switch to dark interface theme",         val:darkMode,      set:setDarkMode      },
              { label:"Weekly Email Digest", desc:"Get a summary of your weekly progress",  val:emailDigest,   set:setEmailDigest   },
            ].map(s => (
              <div key={s.label} className="toggle-row">
                <div>
                  <p style={{ fontSize:14, fontWeight:600, color:"#1e1b4b" }}>{s.label}</p>
                  <p style={{ fontSize:12, color:"#9ca3af", marginTop:2 }}>{s.desc}</p>
                </div>
                <Toggle checked={s.val} onChange={() => s.set(v => !v)} />
              </div>
            ))}
          </div>
        </div>

        {/* Interview Settings */}
        <div className="card">
          <p className="section-title">🎤 Interview Settings</p>
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {[
              { label:"Enable Camera",      desc:"Turn on webcam during AI interviews",    val:cameraEnabled, set:setCameraEnabled },
              { label:"Enable Microphone",  desc:"Use mic for voice responses",            val:micEnabled,    set:setMicEnabled    },
              { label:"Auto-Record Sessions",desc:"Automatically save interview recordings", val:autoRecord,  set:setAutoRecord    },
            ].map(s => (
              <div key={s.label} className="toggle-row">
                <div>
                  <p style={{ fontSize:14, fontWeight:600, color:"#1e1b4b" }}>{s.label}</p>
                  <p style={{ fontSize:12, color:"#9ca3af", marginTop:2 }}>{s.desc}</p>
                </div>
                <Toggle checked={s.val} onChange={() => s.set(v => !v)} />
              </div>
            ))}
          </div>
        </div>

        {/* Danger Zone */}
        <div className="card" style={{ border:"1.5px solid #fecdd3" }}>
          <p className="section-title" style={{ color:"#ef4444" }}>🚨 Danger Zone</p>
          <p style={{ fontSize:13.5, color:"#6b7280", marginBottom:18, lineHeight:1.6 }}>
            These actions are permanent and cannot be undone. Please proceed with caution.
          </p>

          <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
            <button className="btn" style={{ background:"#fff7ed", color:"#f97316", border:"1.5px solid #fed7aa" }}>
              📤 Export My Data
            </button>
            <button
              className="btn"
              onClick={() => setShowDelete(v => !v)}
              style={{ background:"#fff1f2", color:"#ef4444", border:"1.5px solid #fecdd3" }}
            >
              🗑️ Delete Account
            </button>
          </div>

          {showDelete && (
            <div className="slide-down" style={{ marginTop:18, padding:"18px 20px", background:"#fff1f2", border:"1.5px solid #fecdd3", borderRadius:12 }}>
              <p style={{ fontSize:14, fontWeight:700, color:"#b91c1c", marginBottom:8 }}>Are you absolutely sure?</p>
              <p style={{ fontSize:13, color:"#6b7280", marginBottom:16, lineHeight:1.6 }}>
                This will permanently delete your account, all interview history, and progress data. This cannot be reversed.
              </p>
              <div style={{ display:"flex", gap:10 }}>
                <button className="btn" style={{ background:"#ef4444", color:"#fff", boxShadow:"0 4px 12px rgba(239,68,68,0.3)" }}>
                  Yes, Delete My Account
                </button>
                <button className="btn" onClick={() => setShowDelete(false)} style={{ background:"#fff", color:"#374151", border:"1.5px solid #e5e7eb" }}>
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </>
  );
}