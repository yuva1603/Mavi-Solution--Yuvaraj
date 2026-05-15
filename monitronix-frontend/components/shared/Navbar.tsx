"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/#about",    label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/#ai",       label: "AI Layer" },
  { href: "/#stack",    label: "Stack" },
  { href: "/pricing",   label: "Pricing" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
          padding: "0 5%", height: "68px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          background: scrolled ? "rgba(4,8,15,0.97)" : "rgba(4,8,15,0.72)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid var(--border)",
          boxShadow: scrolled ? "0 4px 40px rgba(0,0,0,0.5)" : "none",
          transition: "background 0.3s ease, box-shadow 0.3s ease",
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
          <div style={{
            width: 34, height: 34, borderRadius: 8,
            background: "linear-gradient(135deg, var(--g), var(--cyan))",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "var(--font-mono)", fontSize: "0.85rem", fontWeight: 700,
            color: "var(--bg)",
          }}>MX</div>
          <span style={{
            fontFamily: "var(--font-h)", fontSize: "1.25rem", fontWeight: 800,
            color: "var(--text)", letterSpacing: "-0.02em",
          }}>
            Monitronix<span style={{ color: "var(--g)" }}>.</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <ul style={{
          display: "flex", alignItems: "center", gap: "2rem",
          listStyle: "none", margin: 0,
        }} className="hidden md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} style={{
                color: "var(--muted)", textDecoration: "none",
                fontSize: "0.78rem", fontWeight: 500,
                textTransform: "uppercase", letterSpacing: "0.05em",
                transition: "color 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--g)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <div style={{
              display: "flex", alignItems: "center", gap: 6,
              fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--g)",
              border: "1px solid rgba(0,232,122,0.3)", padding: "4px 10px",
              borderRadius: 100, background: "rgba(0,232,122,0.06)",
            }}>
              <div className="pulse-dot" />
              All Systems Operational
            </div>
          </li>
        </ul>

        {/* CTA */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <Link href="/#contact"
            style={{
              background: "var(--g)", color: "var(--bg)", border: "none",
              padding: "9px 22px", borderRadius: 6,
              fontFamily: "var(--font-b)", fontWeight: 600, fontSize: "0.85rem",
              textDecoration: "none", display: "inline-block",
              transition: "all 0.2s ease",
            }}
            className="hidden md:inline-block"
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.background = "var(--g2)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.background = "var(--g)";
              (e.currentTarget as HTMLElement).style.transform = "none";
            }}
          >
            Get Started →
          </Link>

          <Link href="/portal/login"
            style={{
              background: "transparent", color: "var(--muted)",
              border: "1px solid var(--border)", padding: "9px 18px", borderRadius: 6,
              fontFamily: "var(--font-b)", fontWeight: 500, fontSize: "0.82rem",
              textDecoration: "none",
              transition: "all 0.2s ease",
            }}
            className="hidden md:inline-block"
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.color = "var(--g)";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,232,122,0.4)";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.color = "var(--muted)";
              (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
            }}
          >
            Portal Login
          </Link>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              background: "none", border: "none", cursor: "pointer",
              color: "var(--text)", padding: 4,
            }}
            className="md:hidden"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            style={{
              position: "fixed", top: 68, left: 0, right: 0, zIndex: 999,
              background: "rgba(4,8,15,0.98)", backdropFilter: "blur(20px)",
              borderBottom: "1px solid var(--border)",
              padding: "1.5rem 5%", display: "flex", flexDirection: "column", gap: "1.25rem",
            }}
          >
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}
                onClick={() => setMobileOpen(false)}
                style={{
                  color: "var(--text)", textDecoration: "none",
                  fontSize: "1rem", fontFamily: "var(--font-h)", fontWeight: 600,
                }}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/#contact" onClick={() => setMobileOpen(false)}
              style={{
                background: "var(--g)", color: "var(--bg)",
                padding: "12px 24px", borderRadius: 8, textDecoration: "none",
                fontWeight: 600, textAlign: "center",
              }}
            >
              Get Started →
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
