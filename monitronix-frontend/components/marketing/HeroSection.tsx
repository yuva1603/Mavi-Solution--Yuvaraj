"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { AnimatedCounter } from "@/components/shared/AnimationUtils";

const TERMINAL_LINES = [
  { type: "cmd",     text: " monitronix status --cluster prod-882-XQ" },
  { type: "out",     text: "Connecting to cluster prod-882-XQ..." },
  { type: "success", text: "✓ Cluster healthy — 24 pods running, 0 degraded" },
  { type: "out",     text: "Checking alert queue..." },
  { type: "success", text: "✓ AI aggregation active — 450 raw alerts → 1 incident" },
  { type: "out",     text: "Scanning log anomalies (last 15m)..." },
  { type: "warn",    text: "⚠ DB connection spike detected at 14:32:07 UTC" },
  { type: "success", text: "✓ Auto-remediation triggered — DB restarted, zero impact" },
];

const lineColors: Record<string, string> = {
  cmd:     "var(--text)",
  out:     "var(--muted)",
  success: "var(--g)",
  warn:    "var(--amber)",
};

const metrics = [
  { value: 99.98, suffix: "%", decimals: 2, label: "Uptime SLA",      trend: "↑ 30-day avg" },
  { value: 85,    suffix: "%", prefix: "↓", label: "MTTR Reduction",  trend: "vs. industry avg" },
  { value: 99,    suffix: "%", prefix: "↓", label: "Alert Volume Cut", trend: "AI aggregation" },
  { value: 3,     suffix: " days",           label: "Onboarding",      trend: "avg completion" },
];

export default function HeroSection() {
  const [shownLines, setShownLines] = useState(0);

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setShownLines(i);
      if (i >= TERMINAL_LINES.length) clearInterval(timer);
    }, 500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        padding: "120px 5% 80px", position: "relative", textAlign: "center", zIndex: 1,
      }}
    >
      {/* Glow Orbs */}
      <motion.div
        animate={{ y: [0, -30, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute", width: 500, height: 500, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,232,122,0.12), transparent 70%)",
          filter: "blur(80px)", top: -150, left: -100, pointerEvents: "none",
        }}
      />
      <motion.div
        animate={{ y: [0, -30, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        style={{
          position: "absolute", width: 400, height: 400, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,207,255,0.1), transparent 70%)",
          filter: "blur(80px)", top: "10%", right: -80, pointerEvents: "none",
        }}
      />

      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--cyan)",
          border: "1px solid rgba(0,207,255,0.25)", padding: "6px 14px",
          borderRadius: 100, background: "rgba(0,207,255,0.07)", marginBottom: "2rem",
        }}
      >
        <div className="pulse-dot" style={{ background: "var(--cyan)" }} />
        SRE-as-a-Service · DevOps · CloudOps · Offshore Dev
      </motion.div>

      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        style={{
          fontFamily: "var(--font-h)",
          fontSize: "clamp(2.8rem, 6vw, 5.5rem)",
          fontWeight: 800, lineHeight: 1.08, letterSpacing: "-0.04em",
          maxWidth: 900, marginBottom: "1.5rem",
        }}
      >
        We Don&apos;t Just Build.<br />
        We{" "}
        <span style={{ color: "var(--g)" }}>Engineer</span>{" "}
        <span style={{ color: "var(--cyan)" }}>Reliability.</span>
      </motion.h1>

      {/* Subheading */}
      <motion.p
        initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        style={{
          fontSize: "1.1rem", color: "var(--muted)", maxWidth: 600,
          margin: "0 auto 2.5rem", fontWeight: 300, lineHeight: 1.8,
        }}
      >
        Maxi Vision bridges the gap between shipping code and staying online —
        proactive SRE, intelligent monitoring, and high-performance infrastructure
        for companies that can&apos;t afford downtime.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
        style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}
      >
        <Link href="/#contact" className="btn-primary">Secure Your Infrastructure</Link>
        <Link href="/#services" className="btn-outline">Explore Services ↓</Link>
      </motion.div>

      {/* Metrics Bar */}
      <motion.div
        initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
        style={{
          display: "flex", alignItems: "center", marginTop: "4rem",
          border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden",
          background: "rgba(14,28,47,0.6)", backdropFilter: "blur(12px)",
          width: "100%", maxWidth: 720,
        }}
      >
        {metrics.map((m, i) => (
          <div key={i} style={{
            flex: 1, padding: "1.2rem 1.5rem", textAlign: "center",
            borderRight: i < metrics.length - 1 ? "1px solid var(--border)" : "none",
          }}>
            <span style={{
              fontFamily: "var(--font-mono)", fontSize: "1.8rem",
              fontWeight: 700, color: "var(--g)", display: "block", lineHeight: 1,
            }}>
              <AnimatedCounter
                target={m.value}
                suffix={m.suffix}
                prefix={m.prefix}
                decimals={m.decimals}
              />
            </span>
            <div style={{ fontSize: "0.72rem", color: "var(--muted)", marginTop: 4, textTransform: "uppercase", letterSpacing: "0.08em" }}>
              {m.label}
            </div>
            <div style={{ fontSize: "0.65rem", color: "var(--g)", fontFamily: "var(--font-mono)", marginTop: 2 }}>
              {m.trend}
            </div>
          </div>
        ))}
      </motion.div>

      {/* Terminal */}
      <motion.div
        initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
        style={{
          width: "100%", maxWidth: 680, marginTop: "2rem",
          background: "var(--bg2)", border: "1px solid var(--border)",
          borderRadius: 10, overflow: "hidden", textAlign: "left",
        }}
      >
        {/* Terminal Header */}
        <div style={{
          display: "flex", alignItems: "center", gap: 6,
          padding: "10px 14px", background: "var(--bg3)",
          borderBottom: "1px solid var(--border)",
        }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ff5f56" }} />
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ffbd2e" }} />
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#27c93f" }} />
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--muted)", marginLeft: "auto" }}>
            monitronix-sre ~ live-stream
          </div>
        </div>
        {/* Terminal Body */}
        <div style={{ padding: 16, fontFamily: "var(--font-mono)", fontSize: "0.8rem", lineHeight: 1.8 }}>
          {TERMINAL_LINES.slice(0, shownLines).map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              style={{ display: "flex", gap: 8 }}
            >
              {line.type === "cmd" ? (
                <>
                  <span style={{ color: "var(--g)" }}>$</span>
                  <span style={{ color: lineColors[line.type] }}>{line.text}</span>
                </>
              ) : (
                <span style={{ color: lineColors[line.type], paddingLeft: 16 }}>{line.text}</span>
              )}
            </motion.div>
          ))}
          {shownLines < TERMINAL_LINES.length && (
            <div style={{ display: "flex", gap: 8 }}>
              <span style={{ color: "var(--g)" }}>$</span>
              <span><span className="t-cursor" /></span>
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
}
