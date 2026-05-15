"use client";
import Link from "next/link";

const footerLinks = {
  Explore: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/#about" },
    { label: "Our Services", href: "/#services" },
    { label: "AI Advantage", href: "/#ai" },
    { label: "Dev Center", href: "/#odc" },
  ],
  Services: [
    { label: "SRE as a Service", href: "/services/sre-as-a-service" },
    { label: "Monitoring & Observability", href: "/services/monitoring-observability" },
    { label: "DevOps Automation", href: "/services/devops-automation" },
    { label: "CloudOps", href: "/services/cloudops" },
    { label: "Web Hosting for SMBs", href: "/services/web-hosting-smb" },
  ],
  Contact: [
    { label: "hello@mavision.in", href: "mailto:hello@mavision.in" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/yuvaraj-g-686880201/" },
    { label: "Pricing", href: "/pricing" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms & Conditions", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer style={{
      background: "var(--bg2)", borderTop: "1px solid var(--border)",
      padding: "4rem 5% 2rem", position: "relative", zIndex: 1,
    }}>
      <div style={{
        display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr",
        gap: "3rem", marginBottom: "3rem",
      }} className="footer-grid">
        {/* Brand */}
        <div>
          <Link href="/" style={{
            display: "inline-flex", alignItems: "center", gap: 10,
            textDecoration: "none", marginBottom: "1rem",
          }}>
            <div style={{
              width: 34, height: 34, borderRadius: 8,
              background: "linear-gradient(135deg, var(--g), var(--cyan))",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "var(--font-mono)", fontSize: "0.85rem", fontWeight: 700,
              color: "var(--bg)",
            }}>MX</div>
            <span style={{ fontFamily: "var(--font-h)", fontSize: "1.25rem", fontWeight: 800, color: "var(--text)" }}>
              Monitronix<span style={{ color: "var(--g)" }}>.</span>
            </span>
          </Link>
          <p style={{ fontSize: "0.875rem", color: "var(--muted)", lineHeight: 1.7, maxWidth: 280, marginTop: "0.75rem" }}>
            Engineering high-performance, ultra-reliable infrastructure for modern enterprises.
            A product of Mavi Solution Pvt. Ltd.
          </p>
          <div style={{
            marginTop: "1.25rem", display: "flex", alignItems: "center", gap: 8,
            fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--g)",
          }}>
            <div className="pulse-dot" />
            All Systems Operational
          </div>
        </div>

        {/* Link Columns */}
        {Object.entries(footerLinks).map(([title, links]) => (
          <div key={title}>
            <h4 style={{
              fontFamily: "var(--font-h)", fontSize: "0.85rem", fontWeight: 700,
              marginBottom: "1rem", letterSpacing: "0.02em",
            }}>{title}</h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} style={{
                    fontSize: "0.83rem", color: "var(--muted)", textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                    onMouseEnter={e => (e.currentTarget.style.color = "var(--g)")}
                    onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div style={{
        borderTop: "1px solid var(--border)", paddingTop: "1.5rem",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        flexWrap: "wrap", gap: "1rem",
      }}>
        <div style={{ fontSize: "0.78rem", color: "var(--muted)", fontFamily: "var(--font-mono)" }}>
          © 2026 Mavi Solution Pvt. Ltd. All Rights Reserved.
        </div>
        <div style={{
          display: "flex", alignItems: "center", gap: 8,
          fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--g)",
        }}>
          <div className="pulse-dot" />
          NODE_ID: 882-XQ-CLUSTER · RELIABILITY PROTOCOLS ACTIVE
        </div>
      </div>

    </footer>
  );
}
