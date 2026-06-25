import React, { useState, useEffect } from "react";
import { Mic, Settings, Square, Clock, ArrowLeft, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";

const waveBars = [2,4,8,14,10,18,22,18,24,20,16,22,18,14,20,16,12,18,14,10,16,12,8,14,10,6,10,8,4,8,6,4,8,6,10,14,10,8,12,10];

function AIInterview() {
  const navigate = useNavigate();

  const [started, setStarted]           = useState(false);
  const [interviewType, setInterviewType] = useState("Technical Interview");
  const [techStack, setTechStack]       = useState("React");
  const [difficulty, setDifficulty]     = useState("Medium");
  const [time, setTime]                 = useState(525);
  const [tipsOpen, setTipsOpen]         = useState(false);
  const [muted, setMuted]               = useState(false);

  const transcript = "Virtual DOM is a lightweight copy of the actual DOM. React uses it to improve performance by updating only the changed parts in the real DOM...";
  const currentQuestion = "Explain the concept of Virtual DOM in React.";

  useEffect(() => {
    if (!started) return;
    const timer = setInterval(() => setTime(p => p > 0 ? p - 1 : 0), 1000);
    return () => clearInterval(timer);
  }, [started]);

  const formatTime = s => `${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;
  const pct = time / 525;
  const timerColor = time > 180 ? "#6366f1" : time > 60 ? "#f97316" : "#ef4444";

  // ── CONFIG ──────────────────────────────────────────
  if (!started) {
    const diffMeta = {
      Easy:   { color:"#22c55e", bg:"#dcfce7" },
      Medium: { color:"#f97316", bg:"#ffedd5" },
      Hard:   { color:"#ef4444", bg:"#fee2e2" },
    };

    return (
      <>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
          .cfg * { font-family:'Plus Jakarta Sans',sans-serif; box-sizing:border-box; }
          .cfg-sel { width:100%; border:1.5px solid #e5e7eb; border-radius:10px; padding:11px 14px; font-size:14px; color:#1e1b4b; background:#fafbff; outline:none; appearance:none; cursor:pointer; font-family:inherit; transition:border-color .2s; }
          .cfg-sel:focus { border-color:#6366f1; background:#fff; }
          .cfg-label { display:block; font-size:12px; font-weight:700; color:#374151; margin-bottom:7px; text-transform:uppercase; letter-spacing:.6px; }
          .diff-btn { flex:1; padding:10px 6px; border-radius:9px; border:1.5px solid #e5e7eb; cursor:pointer; text-align:center; font-size:13px; font-weight:700; font-family:inherit; background:#fff; transition:all .15s; }
          .start-btn { width:100%; padding:14px; border-radius:11px; border:none; font-size:15px; font-weight:800; cursor:pointer; font-family:inherit; background:linear-gradient(135deg,#f97316,#fb923c); color:#fff; box-shadow:0 6px 20px rgba(249,115,22,0.35); transition:opacity .15s,transform .12s; letter-spacing:-.2px; }
          .start-btn:hover { opacity:.9; transform:translateY(-1px); }
          .field-wrap { position:relative; }
          .chevron-icon { position:absolute; right:13px; top:50%; transform:translateY(-50%); pointer-events:none; color:#9ca3af; font-size:12px; }
        `}</style>

        <div className="cfg" style={{ minHeight:"100vh", background:"linear-gradient(135deg,#f0f4ff 0%,#faf5ff 100%)", display:"flex", alignItems:"center", justifyContent:"center", padding:24 }}>

          {/* Decorative blobs */}
          <div style={{ position:"fixed", top:-80, right:-80, width:300, height:300, borderRadius:"50%", background:"radial-gradient(circle,rgba(99,102,241,.12),transparent 70%)", pointerEvents:"none" }} />
          <div style={{ position:"fixed", bottom:-60, left:-60, width:240, height:240, borderRadius:"50%", background:"radial-gradient(circle,rgba(249,115,22,.1),transparent 70%)", pointerEvents:"none" }} />

          <div style={{ background:"#fff", borderRadius:20, padding:"36px 36px 32px", width:"100%", maxWidth:480, boxShadow:"0 8px 48px rgba(99,102,241,.12),0 2px 8px rgba(0,0,0,.06)", position:"relative" }}>

            {/* Top accent line */}
            <div style={{ position:"absolute", top:0, left:0, right:0, height:4, borderRadius:"20px 20px 0 0", background:"linear-gradient(90deg,#6366f1,#f97316,#818cf8)" }} />

            {/* Header */}
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:6 }}>
              <div style={{ width:44, height:44, borderRadius:12, background:"linear-gradient(135deg,#6366f1,#818cf8)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, boxShadow:"0 4px 12px rgba(99,102,241,.35)", flexShrink:0 }}>🤖</div>
              <div>
                <h1 style={{ fontSize:22, fontWeight:800, color:"#1e1b4b", margin:0, letterSpacing:"-0.4px" }}>Configure Interview</h1>
                <p style={{ fontSize:13, color:"#9ca3af", margin:0, marginTop:2 }}>Set up your personalized AI session</p>
              </div>
            </div>

            <div style={{ height:1, background:"#f0f0f8", margin:"18px 0" }} />

            {/* Interview Type */}
            <div style={{ marginBottom:16 }}>
              <label className="cfg-label">Interview Type</label>
              <div className="field-wrap">
                <select className="cfg-sel" value={interviewType} onChange={e => setInterviewType(e.target.value)}>
                  <option>Technical Interview</option>
                  <option>HR Interview</option>
                  <option>Resume Based Interview</option>
                  <option>Full Mock Interview</option>
                </select>
                <span className="chevron-icon">⌄</span>
              </div>
            </div>

            {/* Tech Stack */}
            <div style={{ marginBottom:16 }}>
              <label className="cfg-label">Technology Stack</label>
              <div className="field-wrap">
                <select className="cfg-sel" value={techStack} onChange={e => setTechStack(e.target.value)}>
                  {["React","MERN","Java","Python","Node.js","Full Stack","Vue.js","Angular"].map(s => <option key={s}>{s}</option>)}
                </select>
                <span className="chevron-icon">⌄</span>
              </div>
            </div>

            {/* Difficulty */}
            <div style={{ marginBottom:24 }}>
              <label className="cfg-label">Difficulty</label>
              <div style={{ display:"flex", gap:8 }}>
                {["Easy","Medium","Hard"].map(d => {
                  const m = diffMeta[d];
                  const active = difficulty === d;
                  return (
                    <button key={d} className="diff-btn"
                      style={{ borderColor: active ? m.color : "#e5e7eb", background: active ? m.bg : "#fff", color: active ? m.color : "#6b7280" }}
                      onClick={() => setDifficulty(d)}>
                      {d}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Info strip */}
            <div style={{ background:"#f8f9ff", border:"1px solid #e8eaf6", borderRadius:10, padding:"10px 14px", display:"flex", alignItems:"center", gap:8, marginBottom:20 }}>
              <span>⏱</span>
              <span style={{ fontSize:12.5, color:"#6b7280" }}>Session: <strong style={{ color:"#1e1b4b" }}>10 min</strong> · 5 questions · AI feedback after each answer</span>
            </div>

            <button className="start-btn" onClick={() => setStarted(true)}>🚀 Start Interview</button>
          </div>
        </div>
      </>
    );
  }

  // ── INTERVIEW SCREEN ────────────────────────────────
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .iv * { font-family:'Plus Jakarta Sans',sans-serif; box-sizing:border-box; }
        @keyframes live-blink { 0%,100%{opacity:1} 50%{opacity:.3} }
        .live-dot { animation:live-blink 1.8s ease-in-out infinite; }
        @keyframes wave-anim { 0%,100%{transform:scaleY(.3)} 50%{transform:scaleY(1)} }
        .chevron-tip { transition:transform .2s; display:inline-block; }
        .chevron-tip.open { transform:rotate(180deg); }
        @keyframes shimmer { 0%{opacity:.6} 50%{opacity:1} 100%{opacity:.6} }
        .ctrl-btn { display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer;border:none;background:none; }
        .ctrl-circle { width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;transition:all .2s; }
        .ctrl-circle:hover { transform:scale(1.08); }
        .ctrl-label { font-size:11px;color:#6b7280;font-weight:600; }
      `}</style>

      <div className="iv" style={{ minHeight:"100vh", background:"#f5f6fa", display:"flex", flexDirection:"column" }}>

        {/* ── TOP BAR ── */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"12px 28px", background:"#fff", borderBottom:"1px solid #ebebf5", boxShadow:"0 1px 8px rgba(0,0,0,.04)" }}>
          <div style={{ display:"flex", alignItems:"center", gap:12, cursor:"pointer" }} onClick={() => navigate("/dashboard")}>
            <div style={{ width:34, height:34, borderRadius:9, border:"1.5px solid #e5e7eb", display:"flex", alignItems:"center", justifyContent:"center", color:"#374151", transition:"all .15s" }}>
              <ArrowLeft size={16} />
            </div>
            <div>
              <p style={{ fontSize:15, fontWeight:800, color:"#1e1b4b", lineHeight:1 }}>AI Interview</p>
              <p style={{ fontSize:11, color:"#9ca3af", marginTop:2 }}>{interviewType} · <span style={{ color:"#6366f1", fontWeight:600 }}>{techStack}</span> · {difficulty}</p>
            </div>
          </div>

          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            {/* Progress pips */}
            <div style={{ display:"flex", gap:5, alignItems:"center" }}>
              {[1,2,3,4,5].map(i => (
                <div key={i} style={{ width: i === 3 ? 20 : 8, height:8, borderRadius:99, background: i < 3 ? "#6366f1" : i === 3 ? "#818cf8" : "#e5e7eb", transition:"all .3s" }} />
              ))}
            </div>
            <span style={{ fontSize:12, color:"#9ca3af", fontWeight:500 }}>Q 3/5</span>

            {/* Timer */}
            <div style={{ display:"flex", alignItems:"center", gap:7, background:"#f5f6fa", border:"1px solid #ebebf5", borderRadius:10, padding:"7px 14px" }}>
              <Clock size={14} color={timerColor} />
              <span style={{ fontSize:14, fontWeight:700, color:timerColor, fontVariantNumeric:"tabular-nums" }}>{formatTime(time)}</span>
            </div>

            <button style={{ background:"#fff1f2", border:"1.5px solid #fecdd3", color:"#ef4444", fontWeight:700, fontSize:13, padding:"7px 16px", borderRadius:9, cursor:"pointer", fontFamily:"inherit" }}>
              ⏹ End
            </button>
          </div>
        </div>

        {/* ── MAIN GRID ── */}
        <div style={{ flex:1, display:"flex", gap:20, padding:"24px 28px", maxWidth:1000, margin:"0 auto", width:"100%" }}>

          {/* LEFT: AI Interviewer */}
          <div style={{ width:380, flexShrink:0, display:"flex", flexDirection:"column", gap:12 }}>

            {/* Photo card */}
            <div style={{ borderRadius:18, overflow:"hidden", background:"#fff", boxShadow:"0 2px 20px rgba(99,102,241,.1),0 1px 4px rgba(0,0,0,.06)", border:"1px solid #ebebf5", flex:1, display:"flex", flexDirection:"column" }}>
              <div style={{ position:"relative", flex:1 }}>
                {/* Gradient overlay top */}
                <div style={{ position:"absolute", top:0, left:0, right:0, height:80, background:"linear-gradient(to bottom,rgba(99,102,241,.15),transparent)", zIndex:1 }} />

                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80"
                  alt="AI Interviewer"
                  style={{ width:"100%", height:320, objectFit:"cover", objectPosition:"top", display:"block" }}
                />

                {/* Top-left session badge */}
                <div style={{ position:"absolute", top:12, left:12, zIndex:2, display:"flex", alignItems:"center", gap:6, background:"rgba(99,102,241,.9)", backdropFilter:"blur(8px)", borderRadius:20, padding:"5px 12px" }}>
                  <span className="live-dot" style={{ width:7, height:7, borderRadius:"50%", background:"#4ade80", display:"inline-block" }} />
                  <span style={{ fontSize:11, color:"#fff", fontWeight:700, letterSpacing:".3px" }}>LIVE SESSION</span>
                </div>

                {/* Top-right question badge */}
                <div style={{ position:"absolute", top:12, right:12, zIndex:2, background:"rgba(0,0,0,.5)", backdropFilter:"blur(6px)", borderRadius:9, padding:"5px 12px" }}>
                  <span style={{ fontSize:12, color:"#fff", fontWeight:700 }}>Q3 / 5</span>
                </div>

                {/* Bottom label */}
                <div style={{ position:"absolute", bottom:14, left:14, zIndex:2, display:"flex", alignItems:"center", gap:7, background:"rgba(255,255,255,.92)", backdropFilter:"blur(8px)", borderRadius:20, padding:"6px 14px", boxShadow:"0 2px 10px rgba(0,0,0,.12)" }}>
                  <span style={{ fontSize:18 }}>🤖</span>
                  <div>
                    <p style={{ fontSize:12, fontWeight:700, color:"#1e1b4b", lineHeight:1 }}>AI Interviewer</p>
                    <p style={{ fontSize:10, color:"#22c55e", fontWeight:600, marginTop:2 }}>● Speaking</p>
                  </div>
                </div>
              </div>

              {/* Controls */}
              <div style={{ padding:"16px 20px", borderTop:"1px solid #f5f5f8", display:"flex", justifyContent:"space-around", alignItems:"center", background:"#fafbff" }}>
                <button className="ctrl-btn" onClick={() => setMuted(m => !m)}>
                  <div className="ctrl-circle" style={{ background: muted ? "#fee2e2" : "#f0f1ff", border:`1.5px solid ${muted?"#fecdd3":"#e0e0f5"}` }}>
                    <Mic size={18} color={muted ? "#ef4444" : "#6366f1"} />
                  </div>
                  <span className="ctrl-label" style={{ color: muted?"#ef4444":"#6b7280" }}>{muted?"Muted":"Mute"}</span>
                </button>

                <button className="ctrl-btn">
                  <div className="ctrl-circle" style={{ background:"linear-gradient(135deg,#ef4444,#f87171)", boxShadow:"0 4px 16px rgba(239,68,68,.4)", border:"none" }}>
                    <Square size={18} color="#fff" fill="#fff" />
                  </div>
                  <span className="ctrl-label">Stop</span>
                </button>

                <button className="ctrl-btn">
                  <div className="ctrl-circle" style={{ background:"#f0f1ff", border:"1.5px solid #e0e0f5" }}>
                    <Settings size={18} color="#6366f1" />
                  </div>
                  <span className="ctrl-label">Settings</span>
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT: Question + Response */}
          <div style={{ flex:1, display:"flex", flexDirection:"column", gap:14, minWidth:0 }}>

            {/* Question card */}
            <div style={{ background:"#fff", borderRadius:16, padding:"22px 24px", border:"1px solid #ebebf5", boxShadow:"0 1px 4px rgba(0,0,0,.04)" }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
                <span style={{ background:"#eef2ff", color:"#6366f1", fontSize:11, fontWeight:700, padding:"3px 10px", borderRadius:20, textTransform:"uppercase", letterSpacing:".5px" }}>Question 3 / 5</span>
                <span style={{ background:"#dcfce7", color:"#16a34a", fontSize:11, fontWeight:700, padding:"3px 10px", borderRadius:20 }}>{difficulty}</span>
              </div>
              <h2 style={{ fontSize:19, fontWeight:800, color:"#1e1b4b", lineHeight:1.5, margin:0 }}>{currentQuestion}</h2>
            </div>

            {/* Tips accordion */}
            <div style={{ background:"#fff", borderRadius:14, border:"1px solid #ebebf5", overflow:"hidden", boxShadow:"0 1px 4px rgba(0,0,0,.04)" }}>
              <div
                style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"13px 20px", cursor:"pointer" }}
                onClick={() => setTipsOpen(o => !o)}
              >
                <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <span style={{ fontSize:16 }}>💡</span>
                  <span style={{ fontSize:14, fontWeight:600, color:"#374151" }}>Answer Tips</span>
                </div>
                <span className={`chevron-tip${tipsOpen?" open":""}`} style={{ color:"#9ca3af", fontSize:14 }}>⌄</span>
              </div>
              {tipsOpen && (
                <div style={{ padding:"0 20px 16px", borderTop:"1px solid #f5f5f8" }}>
                  {["Explain what Virtual DOM is.", "Compare with Real DOM.", "Mention reconciliation & performance benefits."].map((t,i) => (
                    <div key={i} style={{ display:"flex", gap:10, padding:"8px 10px", background:"#f8f9ff", borderRadius:8, marginTop:8 }}>
                      <span style={{ color:"#6366f1", fontWeight:800, fontSize:13 }}>{i+1}.</span>
                      <span style={{ fontSize:13, color:"#374151" }}>{t}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Waveform card */}
            <div style={{ background:"#fff", borderRadius:14, border:"1px solid #ebebf5", padding:"18px 20px", boxShadow:"0 1px 4px rgba(0,0,0,.04)" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
                <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <span className="live-dot" style={{ width:8, height:8, borderRadius:"50%", background:"#a855f7", display:"inline-block" }} />
                  <span style={{ fontSize:14, fontWeight:700, color:"#111827" }}>Your Response</span>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:5 }}>
                  <Clock size={12} color="#9ca3af" />
                  <span style={{ fontSize:12, color:"#9ca3af" }}>01:25</span>
                </div>
              </div>

              <div style={{ background:"linear-gradient(135deg,#faf5ff,#f5f3ff)", border:"1px solid #ede9fe", borderRadius:12, padding:"14px 16px", display:"flex", alignItems:"center", justifyContent:"center", gap:2.5 }}>
                {waveBars.map((h, i) => (
                  <div key={i} style={{
                    width:3, borderRadius:99,
                    background: i<20 ? `hsl(${270+(i*2)},70%,55%)` : "#ddd6fe",
                    height:h+"px",
                    animation: i<20 ? `wave-anim ${.5+(i%5)*.12}s ease-in-out ${i*.04}s infinite` : "none",
                    transformOrigin:"center",
                  }} />
                ))}
              </div>
              <p style={{ marginTop:10, fontSize:12.5, color:"#7c3aed", fontWeight:600, display:"flex", alignItems:"center", gap:5 }}>
                <span style={{ animation:"shimmer 1.5s ease infinite", display:"inline-block" }}>●</span> Listening to your answer...
              </p>
            </div>

            {/* Transcript */}
            <div style={{ background:"#fff", borderRadius:14, border:"1px solid #ebebf5", padding:"18px 20px", boxShadow:"0 1px 4px rgba(0,0,0,.04)", flex:1 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
                <span style={{ fontSize:14, fontWeight:700, color:"#111827" }}>Transcript</span>
                <button style={{ fontSize:12.5, color:"#6366f1", fontWeight:600, background:"none", border:"none", cursor:"pointer", padding:0 }}>View All</button>
              </div>
              <p style={{ fontSize:13.5, color:"#6b7280", lineHeight:1.8 }}>{transcript}</p>
            </div>

            {/* Action buttons */}
            <div style={{ display:"flex", justifyContent:"flex-end", gap:10 }}>
              <button style={{ padding:"11px 24px", border:"1.5px solid #e5e7eb", borderRadius:10, fontSize:13.5, fontWeight:600, color:"#374151", background:"#fff", cursor:"pointer", fontFamily:"inherit", transition:"all .15s" }}
                onMouseEnter={e=>{e.target.style.borderColor="#6366f1";e.target.style.color="#6366f1";}}
                onMouseLeave={e=>{e.target.style.borderColor="#e5e7eb";e.target.style.color="#374151";}}>
                Skip
              </button>
              <button style={{ padding:"11px 26px", borderRadius:10, fontSize:13.5, fontWeight:700, color:"#fff", background:"linear-gradient(135deg,#f97316,#fb923c)", border:"none", cursor:"pointer", boxShadow:"0 4px 14px rgba(249,115,22,.35)", fontFamily:"inherit", transition:"opacity .15s,transform .12s" }}
                onMouseEnter={e=>{e.currentTarget.style.opacity=".9";e.currentTarget.style.transform="translateY(-1px)";}}
                onMouseLeave={e=>{e.currentTarget.style.opacity="1";e.currentTarget.style.transform="none";}}>
                Next Question →
              </button>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
export default AIInterview;