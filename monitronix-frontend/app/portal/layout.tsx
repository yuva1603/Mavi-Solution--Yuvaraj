"use client";
import { useEffect, useState, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { LayoutDashboard, AlertTriangle, Bell, BarChart3, LogOut, Users, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const isLoginPage = pathname === "/portal/login";
  const { theme, setTheme } = useTheme();

  const [user, setUser] = useState<{ fullName: string; email: string; role: string; tenantName: string } | null>(null);
  const [mounted, setMounted] = useState(false);

  const logout = useCallback(() => {
    localStorage.removeItem("mx_token");
    localStorage.removeItem("mx_user");
    router.push("/portal/login");
  }, [router]);

  useEffect(() => {
    setMounted(true);
    // Skip auth guard on the login page itself — avoids infinite redirect loop
    if (isLoginPage) return;
    const token = localStorage.getItem("mx_token");
    const userStr = localStorage.getItem("mx_user");
    if (!token || !userStr) { router.push("/portal/login"); return; }
    setUser(JSON.parse(userStr));
  }, [router, logout, isLoginPage]);

  const navItems = [
    { href: "/portal/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/portal/incidents", icon: AlertTriangle, label: "Incidents" },
    { href: "/portal/alerts",    icon: Bell,          label: "Alerts" },
    { href: "/portal/reports",   icon: BarChart3,     label: "SLA Reports" },
  ];

  if (user?.role === "SUPER_ADMIN") {
    navItems.push({ href: "/portal/clients", icon: Users, label: "Clients" });
  }

  // Login page: render without sidebar or auth spinner
  if (isLoginPage) return <>{children}</>;

  if (!user || !mounted) return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: "var(--font-mono)", color: "var(--g)", fontSize: "0.9rem" }}>Authenticating…</div>
    </div>
  );

  return (
    <div style={{ display: "flex", minHeight: "100vh", position: "relative", zIndex: 1 }}>
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -60, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{ width: 240, background: "var(--bg2)", borderRight: "1px solid var(--border)", display: "flex", flexDirection: "column", position: "sticky", top: 0, height: "100vh" }}
      >
        {/* Logo */}
        <div style={{ padding: "1.25rem 1.5rem", borderBottom: "1px solid var(--border)" }}>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
            <div style={{ width: 30, height: 30, borderRadius: 7, background: "linear-gradient(135deg,var(--g),var(--cyan))", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--bg)", fontSize: "0.75rem" }}>MX</div>
            <span style={{ fontFamily: "var(--font-h)", fontWeight: 800, fontSize: "1rem", color: "var(--text)" }}>Monitronix<span style={{ color: "var(--g)" }}>.</span></span>
          </Link>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: "0.75rem", fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--g)" }}>
            <div className="pulse-dot" style={{ width: 5, height: 5 }} /> All Systems Operational
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "1rem 0.75rem", display: "flex", flexDirection: "column", gap: 4 }}>
          {navItems.map(({ href, icon: Icon, label }) => {
            const active = pathname === href;
            return (
              <Link key={href} href={href} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8, textDecoration: "none", color: active ? "var(--g)" : "var(--muted)", background: active ? "rgba(0,232,122,0.08)" : "transparent", fontSize: "0.875rem", fontWeight: 500, transition: "all 0.2s" }}
                onMouseEnter={e => { if (!active) (e.currentTarget.style.color = "var(--text)"); }}
                onMouseLeave={e => { if (!active) (e.currentTarget.style.color = "var(--muted)"); }}
              >
                <Icon size={16} /> {label}
              </Link>
            );
          })}
        </nav>

        {/* User & Actions */}
        <div style={{ padding: "1rem", borderTop: "1px solid var(--border)" }}>
          <div style={{ padding: "0.75rem", background: "var(--bg3)", borderRadius: 8, marginBottom: "0.5rem" }}>
            <div style={{ fontSize: "0.83rem", fontWeight: 600, color: "var(--text)", marginBottom: 2 }}>{user.fullName}</div>
            <div style={{ fontSize: "0.72rem", color: "var(--muted)", fontFamily: "var(--font-mono)" }}>{user.role}</div>
            <div style={{ fontSize: "0.7rem", color: "var(--muted)", marginTop: 2 }}>{user.tenantName}</div>
          </div>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} style={{ display: "flex", alignItems: "center", justifyContent: "center", flex: 1, padding: "8px", background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 6, cursor: "pointer", color: "var(--text)", transition: "all 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = "var(--g)")}
              onMouseLeave={e => (e.currentTarget.style.borderColor = "var(--border)")}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <button onClick={logout} style={{ display: "flex", alignItems: "center", justifyContent: "center", flex: 1, padding: "8px", background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 6, cursor: "pointer", color: "var(--muted)", transition: "all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.color = "var(--red)"; e.currentTarget.style.borderColor = "rgba(255,68,68,0.3)"; }}
              onMouseLeave={e => { e.currentTarget.style.color = "var(--muted)"; e.currentTarget.style.borderColor = "var(--border)"; }}
              title="Sign Out"
            >
              <LogOut size={15} />
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Main content */}
      <main style={{ flex: 1, overflow: "auto", padding: "2rem" }}>
        {children}
      </main>
    </div>
  );
}
