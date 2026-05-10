import { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
    setMobileMenuOpen(false);
  };

  const isUpload = location.pathname === "/upload";

  return (
    <div className="min-h-dvh" style={{ background: "#F8FAFC" }}>
      {/* Navbar */}
      <nav
        className="sticky top-0 z-40 border-b"
        style={{
          background: "rgba(255,255,255,0.9)",
          backdropFilter: "blur(12px)",
          borderColor: "#E2E8F0",
        }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center transition-transform group-hover:scale-105"
                style={{ background: "linear-gradient(135deg, #1E3A5F, #2563EB)" }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="w-4 h-4">
                  <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"/>
                </svg>
              </div>
              <span className="font-bold text-lg tracking-tight" style={{ color: "#0F2040" }}>
                Meeting Brief
              </span>
            </button>

            {/* Desktop nav */}
            {user && (
              <div className="hidden sm:flex items-center gap-4">
                {!isUpload && (
                  <button
                    onClick={() => navigate("/upload")}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white cursor-pointer transition-all"
                    style={{
                      background: "linear-gradient(135deg, #1E3A5F, #2563EB)",
                      boxShadow: "0 2px 8px rgba(37,99,235,0.3)",
                    }}
                    onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 4px 14px rgba(37,99,235,0.4)")}
                    onMouseLeave={e => (e.currentTarget.style.boxShadow = "0 2px 8px rgba(37,99,235,0.3)")}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                      <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                    </svg>
                    Upload Meeting
                  </button>
                )}
                <div className="flex items-center gap-3 pl-4 border-l" style={{ borderColor: "#E2E8F0" }}>
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                    style={{ background: "linear-gradient(135deg, #1E3A5F, #2563EB)" }}
                  >
                    {user.full_name?.charAt(0).toUpperCase() || "U"}
                  </div>
                  <span className="text-sm font-medium" style={{ color: "#334155" }}>
                    {user.full_name}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="text-sm font-medium px-3 py-1.5 rounded-lg cursor-pointer transition-all"
                    style={{ color: "#64748B" }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = "#F1F5F9";
                      e.currentTarget.style.color = "#0F172A";
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.color = "#64748B";
                    }}
                  >
                    Sign out
                  </button>
                </div>
              </div>
            )}

            {/* Mobile menu button */}
            {user && (
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="sm:hidden p-2 rounded-lg cursor-pointer"
                style={{ color: "#64748B" }}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                    <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>
                  </svg>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Mobile dropdown */}
        {user && mobileMenuOpen && (
          <div className="sm:hidden border-t px-4 py-4 space-y-3" style={{ borderColor: "#E2E8F0", background: "#fff" }}>
            <div className="flex items-center gap-3 pb-3 border-b" style={{ borderColor: "#E2E8F0" }}>
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold"
                style={{ background: "linear-gradient(135deg, #1E3A5F, #2563EB)" }}
              >
                {user.full_name?.charAt(0).toUpperCase() || "U"}
              </div>
              <div>
                <p className="text-sm font-semibold" style={{ color: "#0F172A" }}>{user.full_name}</p>
                <p className="text-xs" style={{ color: "#94A3B8" }}>Logged in</p>
              </div>
            </div>
            {!isUpload && (
              <button
                onClick={() => { navigate("/upload"); setMobileMenuOpen(false); }}
                className="w-full flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-white cursor-pointer"
                style={{ background: "linear-gradient(135deg, #1E3A5F, #2563EB)" }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
                  <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
                Upload Meeting
              </button>
            )}
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium cursor-pointer"
              style={{ color: "#64748B", background: "#F8FAFC" }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
              Sign out
            </button>
          </div>
        )}
      </nav>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <Outlet />
      </main>
    </div>
  );
}
