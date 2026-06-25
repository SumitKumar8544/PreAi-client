import { Outlet, Link } from "react-router-dom";
import Footer from "../components/common/Footer";

const MainLayout = () => {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#f5f6fa" }}>
      
      {/* ── Navbar ── */}
      <header style={{ background: "#fff", borderBottom: "1px solid #ebebf5", position: "sticky", top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>

          {/* Logo */}
          <Link to="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <div style={{ width: 34, height: 34, borderRadius: 9, background: "linear-gradient(135deg,#6366f1,#818cf8)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, boxShadow: "0 4px 10px rgba(99,102,241,0.3)" }}>
              🎯
            </div>
            <span style={{ fontSize: 18, fontWeight: 800, color: "#1e1b4b", letterSpacing: "-0.3px", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>PREAi</span>
          </Link>

          {/* Nav links */}
          <nav style={{ display: "flex", alignItems: "center", gap: 32 }}>
            {[
              { label: "Home",     to: "/"        },
              { label: "Features", to: "/features" },
              { label: "Pricing",  to: "/pricing"  },
              { label: "Contact",  to: "/contact"  },
            ].map(n => (
              <Link key={n.to} to={n.to} style={{ fontSize: 14, fontWeight: 500, color: "#6b7280", textDecoration: "none", transition: "color .15s", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                onMouseEnter={e => e.target.style.color = "#6366f1"}
                onMouseLeave={e => e.target.style.color = "#6b7280"}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          {/* Auth buttons */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Link to="/login" style={{ padding: "8px 18px", border: "1.5px solid #e5e7eb", borderRadius: 9, fontSize: 14, fontWeight: 600, color: "#374151", textDecoration: "none", background: "#fff", transition: "all .15s", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              onMouseEnter={e => { e.target.style.borderColor = "#6366f1"; e.target.style.color = "#6366f1"; }}
              onMouseLeave={e => { e.target.style.borderColor = "#e5e7eb"; e.target.style.color = "#374151"; }}
            >
              Login
            </Link>
            <Link to="/register" style={{ padding: "8px 18px", background: "linear-gradient(135deg,#6366f1,#818cf8)", color: "#fff", borderRadius: 9, fontSize: 14, fontWeight: 600, textDecoration: "none", boxShadow: "0 4px 12px rgba(99,102,241,0.3)", transition: "opacity .15s", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              onMouseEnter={e => e.target.style.opacity = "0.88"}
              onMouseLeave={e => e.target.style.opacity = "1"}
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* ── Page content ── */}
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      {/* ── Full Footer ── */}
      <Footer />

    </div>
  );
};

export default MainLayout;