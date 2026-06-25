import { Outlet, NavLink, useLocation } from "react-router-dom";

const menuItems = [
  { name: "Dashboard",          path: "/dashboard",           icon: "grid"        },
  { name: "AI Interview",       path: "/interview/ai",        icon: "mic"         },
  { name: "Technical Practice", path: "/interview/technical", icon: "code"        },
  { name: "Resume Review",      path: "/interview/resume",    icon: "file-text"   },
  { name: "Reports",            path: "/interview/readiness", icon: "bar-chart-2" },
  { name: "Live HR Interview",  path: "/interview/book-hr",   icon: "user-check", badge: "New" },
  { name: "Interview History",  path: "/interview/history",   icon: "rotate-ccw"  },
  { name: "Bookmarks",          path: "/interview/bookmarks", icon: "bookmark"    },
  { name: "Profile",            path: "/profile",             icon: "user"        },
  { name: "Settings",           path: "/settings",            icon: "settings"    },
];

const pageTitles = {
  "/dashboard":           "Dashboard",
  "/interview/ai":        "AI Interview",
  "/interview/technical": "Technical Practice",
  "/interview/resume":    "Resume Review",
  "/interview/readiness": "Reports",
  "/interview/book-hr":   "Live HR Interview",
  "/interview/history":   "Interview History",
  "/interview/bookmarks": "Bookmarks",
  "/profile":             "My Profile",
  "/settings":            "Settings",
};

const icons = {
  grid: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>`,
  mic: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>`,
  code: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  "file-text": `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`,
  "bar-chart-2": `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  "user-check": `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><polyline points="17 11 19 13 23 9"/></svg>`,
  "rotate-ccw": `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.67"/></svg>`,
  bookmark: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
  user: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  settings: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  bell: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
  search: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
};

function Icon({ name, size = 18 }) {
  return (
    <span
      style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: size, height: size, flexShrink: 0 }}
      dangerouslySetInnerHTML={{ __html: icons[name] || "" }}
    />
  );
}

export default function DashboardLayout() {
  const { pathname } = useLocation();
  const title = pageTitles[pathname] ?? "Interview Journey";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .layout-root {
          display: flex;
          background: #f5f6fa;
          font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif;
          flex: 1;
        }

        /* ── Sidebar ── */
        .sidebar {
          width: 240px;
          min-width: 240px;
          background: #ffffff;
          border-right: 1px solid #ebebf5;
          display: flex;
          flex-direction: column;
          position: sticky;
          top: 0;
          height: 100vh;
          overflow-y: auto;
        }

        /* ── Brand: sticky so it never scrolls away ── */
        .sidebar-brand {
          padding: 20px 20px 16px;
          display: flex;
          align-items: center;
          gap: 12px;
          border-bottom: 1px solid #f0f0f8;
          position: sticky;
          top: 0;
          z-index: 10;
          background: #ffffff;
          flex-shrink: 0;
        }

        /* ── Brand icon: soft lavender square, pink target SVG ── */
        .brand-icon {
          width: 44px;
          height: 44px;
          background: #EDE9FE;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .brand-name { font-size: 16px; font-weight: 800; color: #1e1b4b; letter-spacing: -0.3px; line-height: 1.2; }
        .brand-sub  { font-size: 11px; color: #a0a3b1; font-weight: 500; margin-top: 2px; }

        .sidebar-nav {
          padding: 10px 12px;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 1px;
          overflow-y: auto;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 12px;
          border-radius: 10px;
          text-decoration: none;
          font-size: 13.5px;
          font-weight: 500;
          color: #6b7280;
          transition: background .15s, color .15s;
        }
        .nav-link:hover  { background: #f5f5ff; color: #4f46e5; }
        .nav-link.active { background: #eeeeff; color: #4f46e5; font-weight: 600; }
        .nav-icon-wrap { display: flex; align-items: center; justify-content: center; flex-shrink: 0; color: #9ca3af; }
        .nav-link:hover  .nav-icon-wrap,
        .nav-link.active .nav-icon-wrap { color: #4f46e5; }
        .nav-badge {
          margin-left: auto;
          background: #f97316;
          color: #fff;
          font-size: 10px;
          font-weight: 700;
          padding: 2px 8px;
          border-radius: 99px;
        }

        /* Upgrade box */
        .upgrade-box {
          margin: 12px;
          padding: 16px;
          background: linear-gradient(135deg, #fef9ee, #fff8e6);
          border: 1px solid #fde68a;
          border-radius: 14px;
          flex-shrink: 0;
        }
        .upgrade-title { font-size: 13px; font-weight: 700; color: #1e1b4b; margin-bottom: 5px; display: flex; align-items: center; gap: 6px; }
        .upgrade-desc  { font-size: 11.5px; color: #9ca3af; line-height: 1.5; margin-bottom: 12px; }
        .upgrade-btn {
          width: 100%;
          padding: 9px 0;
          background: linear-gradient(135deg, #6366f1, #818cf8);
          color: #fff;
          border: none;
          border-radius: 8px;
          font-size: 12.5px;
          font-weight: 700;
          cursor: pointer;
          transition: opacity .15s;
          font-family: inherit;
        }
        .upgrade-btn:hover { opacity: .88; }

        /* ── Main wrapper ── */
        .main-wrapper { flex: 1; display: flex; flex-direction: column; min-width: 0; }
        .page-content  { flex: 1; padding: 24px 28px; }

        /* Topbar */
        .topbar {
          background: #ffffff;
          border-bottom: 1px solid #ebebf5;
          padding: 0 28px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: sticky;
          top: 0;
          z-index: 10;
        }
        .topbar-greeting-name { font-size: 17px; font-weight: 800; color: #1e1b4b; letter-spacing: -0.3px; line-height: 1.2; }
        .topbar-greeting-sub  { font-size: 12px; color: #9ca3af; font-weight: 500; margin-top: 1px; }
        .topbar-right { display: flex; align-items: center; gap: 10px; }
        .search-box {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #f5f6fa;
          border: 1px solid #ebebf5;
          border-radius: 10px;
          padding: 8px 14px;
          min-width: 200px;
          font-size: 13px;
          color: #b0b3c6;
          cursor: text;
        }
        .icon-btn {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: #f5f6fa;
          border: 1px solid #ebebf5;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: #6b7280;
          position: relative;
          transition: background .15s;
        }
        .icon-btn:hover { background: #eeeeff; color: #4f46e5; }
        .notif-dot {
          position: absolute;
          top: 7px;
          right: 7px;
          width: 7px;
          height: 7px;
          background: #6366f1;
          border-radius: 50%;
          border: 1.5px solid #fff;
        }
        .topbar-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid #e0e0f5;
          cursor: pointer;
        }

        /* ── Footer ── */
        .dashboard-footer {
          border-top: 1px solid #f0f0f8;
          padding: 14px 28px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #fff;
          flex-shrink: 0;
          width: 100%;
        }
        .footer-link {
          font-size: 12px;
          color: #9ca3af;
          text-decoration: none;
          font-weight: 500;
          transition: color .15s;
        }
        .footer-link:hover { color: #6366f1; }
      `}</style>

      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>

        {/* ── Top row: sidebar + main ── */}
        <div className="layout-root">

          {/* Sidebar */}
          <aside className="sidebar">

            {/* Brand — sticky, never moves */}
            <div className="sidebar-brand">
              <div className="brand-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="10" stroke="#F472B6" strokeWidth="2"/>
                  <circle cx="12" cy="12" r="5"  stroke="#F472B6" strokeWidth="2"/>
                  <circle cx="12" cy="12" r="1.8" fill="#F472B6"/>
                  <line x1="17" y1="7" x2="21" y2="3" stroke="#F472B6" strokeWidth="2" strokeLinecap="round"/>
                  <polyline points="18,3 21,3 21,6" fill="none" stroke="#F472B6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <div className="brand-name">PREAi</div>
                <div className="brand-sub">Interview Preparation</div>
              </div>
            </div>

            {/* Nav links */}
            <nav className="sidebar-nav">
              {menuItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
                >
                  <span className="nav-icon-wrap"><Icon name={item.icon} /></span>
                  {item.name}
                  {item.badge && <span className="nav-badge">{item.badge}</span>}
                </NavLink>
              ))}
            </nav>

            {/* Upgrade box */}
            <div className="upgrade-box">
              <div className="upgrade-title"><span>👑</span> Upgrade to Pro</div>
              <div className="upgrade-desc">Unlock advanced reports, unlimited interviews &amp; more.</div>
              <button className="upgrade-btn">Upgrade Now</button>
            </div>

          </aside>

          {/* Main */}
          <div className="main-wrapper">
            <header className="topbar">
              <div>
                <div className="topbar-greeting-name">Hello, Sumit 👋</div>
                <div className="topbar-greeting-sub">Let's ace your next interview</div>
              </div>
              <div className="topbar-right">
                <div className="search-box">
                  <Icon name="search" size={16} />
                  <span>Search anything...</span>
                </div>
                <div className="icon-btn">
                  <Icon name="bell" />
                  <span className="notif-dot" />
                </div>
                <img src="https://i.pravatar.cc/40?img=47" alt="User" className="topbar-avatar" />
              </div>
            </header>

            <main className="page-content">
              <Outlet />
            </main>
          </div>

        </div>

        {/* ── Full-width footer ── */}
        <footer className="dashboard-footer">
          <p style={{ fontSize: 12, color: "#9ca3af" }}>
            © {new Date().getFullYear()} <span style={{ color: "#6366f1", fontWeight: 600 }}>PREAi</span>. All Rights Reserved.
          </p>
          <div style={{ display: "flex", gap: 20 }}>
            {["Privacy Policy", "Terms of Service", "Support"].map(l => (
              <a key={l} href="#" className="footer-link">{l}</a>
            ))}
          </div>
        </footer>

      </div>
    </>
  );
}