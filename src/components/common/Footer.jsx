import { Link } from "react-router-dom";

const links = {
  "Interview Prep": [
    { label: "AI Interview",     to: "/interview/ai"        },
    { label: "Technical Round",  to: "/interview/technical" },
    { label: "Resume Analysis",  to: "/interview/resume"    },
    { label: "Readiness Report", to: "/interview/readiness" },
  ],
  "Live Interview": [
    { label: "Book HR",             to: "/interview/book-hr"        },
    { label: "Upcoming Interviews", to: "/interview/upcoming"       },
    { label: "Join Interview",      to: "/interview/join"           },
    { label: "Final Feedback",      to: "/interview/final-feedback" },
  ],
  "Company": [
    { label: "About Us",    to: "#" },
    { label: "Blog",        to: "#" },
    { label: "Careers",     to: "#" },
    { label: "Contact",     to: "#" },
  ],
};

const socials = [
  { label: "Twitter",   icon: "𝕏",  color: "#111827" },
  { label: "LinkedIn",  icon: "in", color: "#0077b5" },
  { label: "YouTube",   icon: "▶",  color: "#ef4444" },
  { label: "Instagram", icon: "📷", color: "#e1306c" },
];

const stats = [
  { val: "50K+",  label: "Students" },
  { val: "200+",  label: "HR Experts" },
  { val: "98%",   label: "Success Rate" },
  { val: "4.9★",  label: "Rating" },
];

export default function Footer() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        .ft-root { font-family:'Plus Jakarta Sans',sans-serif; background:#0f0f1a; color:#fff; }
        .ft-link { font-size:13.5px; color:#9ca3af; text-decoration:none; font-weight:500; transition:color .15s; display:block; padding:4px 0; }
        .ft-link:hover { color:#818cf8; }
        .social-btn { width:36px;height:36px;border-radius:10px;border:1px solid #2a2a3e;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;color:#9ca3af;text-decoration:none;transition:all .2s;background:#1a1a2e; }
        .social-btn:hover { border-color:#6366f1;color:#fff;background:#6366f1; }
        .bottom-link { font-size:12.5px;color:#6b7280;text-decoration:none;font-weight:500;transition:color .15s; }
        .bottom-link:hover { color:#818cf8; }
        .col-head { font-size:11px;font-weight:700;color:#e5e7eb;text-transform:uppercase;letter-spacing:1px;margin-bottom:16px; }
        .newsletter-inp { flex:1;border:1px solid #2a2a3e;border-right:none;border-radius:"8px 0 0 8px";padding:10px 14px;font-size:13px;outline:none;font-family:inherit;color:#fff;background:#1a1a2e; }
        .newsletter-inp::placeholder { color:#4b5563; }
      `}</style>

      <footer className="ft-root">

        {/* ── Stats banner ── */}
        <div style={{ borderBottom:"1px solid #1e1e30", padding:"28px 0" }}>
          <div style={{ maxWidth:1100, margin:"0 auto", padding:"0 24px", display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16 }}>
            {stats.map(s => (
              <div key={s.label} style={{ textAlign:"center" }}>
                <p style={{ fontSize:26, fontWeight:800, color:"#818cf8", lineHeight:1 }}>{s.val}</p>
                <p style={{ fontSize:12, color:"#6b7280", marginTop:5, fontWeight:500 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Main grid ── */}
        <div style={{ maxWidth:1100, margin:"0 auto", padding:"52px 24px 0" }}>
          <div style={{ display:"grid", gridTemplateColumns:"1.7fr 1fr 1fr 1fr 1.2fr", gap:"32px 36px", marginBottom:48 }}>

            {/* Brand */}
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:16 }}>
                <div style={{ width:36, height:36, borderRadius:10, background:"linear-gradient(135deg,#6366f1,#818cf8)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, boxShadow:"0 4px 12px rgba(99,102,241,0.4)" }}>
                  🎯
                </div>
                <span style={{ fontSize:21, fontWeight:800, color:"#fff", letterSpacing:"-0.4px" }}>PREAi</span>
              </div>

              <p style={{ fontSize:13.5, color:"#6b7280", lineHeight:1.8, maxWidth:230, marginBottom:24 }}>
                AI-powered interview prep platform helping students and professionals land their dream jobs.
              </p>

              {/* Socials */}
              <div style={{ display:"flex", gap:8, marginBottom:24 }}>
                {socials.map(s => (
                  <a key={s.label} href="#" className="social-btn" title={s.label}>{s.icon}</a>
                ))}
              </div>

              {/* Badge */}
              <div style={{ display:"inline-flex", alignItems:"center", gap:7, background:"#1a1a2e", border:"1px solid #2a2a3e", borderRadius:20, padding:"6px 14px" }}>
                <span style={{ fontSize:14 }}>🏆</span>
                <span style={{ fontSize:12, color:"#9ca3af", fontWeight:600 }}>#1 Interview Prep Platform</span>
              </div>
            </div>

            {/* Link columns */}
            {Object.entries(links).map(([heading, items]) => (
              <div key={heading}>
                <p className="col-head">{heading}</p>
                <ul style={{ listStyle:"none", padding:0, margin:0 }}>
                  {items.map(item => (
                    <li key={item.to}>
                      <Link to={item.to} className="ft-link">{item.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Newsletter + contact */}
            <div>
              <p className="col-head">Stay Updated</p>
              <p style={{ fontSize:13, color:"#6b7280", marginBottom:14, lineHeight:1.6 }}>
                Get weekly interview tips and platform updates.
              </p>
              <div style={{ display:"flex", marginBottom:24 }}>
                <input
                  className="newsletter-inp"
                  placeholder="Your email"
                  style={{ flex:1, border:"1px solid #2a2a3e", borderRight:"none", borderRadius:"8px 0 0 8px", padding:"10px 14px", fontSize:13, outline:"none", fontFamily:"inherit", color:"#fff", background:"#1a1a2e" }}
                />
                <button style={{ background:"linear-gradient(135deg,#6366f1,#818cf8)", color:"#fff", border:"none", borderRadius:"0 8px 8px 0", padding:"10px 16px", fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"inherit" }}>
                  →
                </button>
              </div>

              <p className="col-head">Contact</p>
              <div style={{ display:"flex", flexDirection:"column", gap:9 }}>
                {[
                  { icon:"📧", val:"support@preai.com" },
                  { icon:"📞", val:"+91 9876543210"    },
                  { icon:"📍", val:"India"              },
                ].map(c => (
                  <div key={c.val} style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <span style={{ fontSize:14 }}>{c.icon}</span>
                    <span style={{ fontSize:13, color:"#6b7280", fontWeight:500 }}>{c.val}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Divider */}
          <div style={{ borderTop:"1px solid #1e1e30" }} />

          {/* Bottom bar */}
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"18px 0 22px", flexWrap:"wrap", gap:12 }}>
            <p style={{ fontSize:12.5, color:"#4b5563" }}>
              © {new Date().getFullYear()} <span style={{ color:"#818cf8", fontWeight:700 }}>PREAi</span>. All Rights Reserved. Made with ❤️ in India.
            </p>
            <div style={{ display:"flex", gap:20 }}>
              {["Privacy Policy", "Terms of Service", "Support", "Sitemap"].map(l => (
                <a key={l} href="#" className="bottom-link">{l}</a>
              ))}
            </div>
          </div>

        </div>
      </footer>
    </>
  );
}