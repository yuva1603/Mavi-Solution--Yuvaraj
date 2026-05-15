"use client";
import { useState, useEffect } from "react";
import { RevealOnScroll } from "@/components/shared/AnimationUtils";
import { motion } from "framer-motion";

const MARQUEE_ITEMS = ["AWS","Azure","GCP","Kubernetes","Docker","Terraform","Grafana","Prometheus","Datadog","PagerDuty","Jenkins","Ansible","Opsgenie","ELK Stack","New Relic","GitHub Actions"];

const AI_FEATURES = [
  { num: "01", label: "Aggregation", title: "Smart Alert Aggregation", desc: "When a server goes down, it fires hundreds of correlated alerts. Our AI engine groups them into one root-cause incident, eliminating alert storms and engineer burnout.", stat: "📉 450 alerts → 1 clean notification" },
  { num: "02", label: "Analysis", title: "AI-Powered Log Analysis", desc: "Scanning thousands of log lines in seconds, our engine finds the needle in the haystack — the exact anomaly that triggered the incident, with contextual reasoning.", stat: "⚡ 4 hours → 4 seconds. MTTR ↓85%" },
  { num: "03", label: "Healing", title: "Self-Healing Systems", desc: "Automated runbooks triggered by pattern detection — pods restarted, connections drained, traffic re-routed, all without waking a human engineer at 3 AM.", stat: "🔄 Zero-touch remediation active" },
];

const ALERT_TYPES = ["crit","warn","warn","info","crit","warn","info","info"];

export function MarqueeStrip() {
  return (
    <div style={{ background: "var(--bg2)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", padding: "16px 0", overflow: "hidden", whiteSpace: "nowrap", position: "relative", zIndex: 1 }}>
      <div style={{ display: "inline-flex", animation: "marquee 22s linear infinite" }}>
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
          <div key={i} style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--muted)", padding: "0 2.5rem", borderRight: "1px solid var(--border)" }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--g)" }} />
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

export function AISection() {
  const [activeTab, setActiveTab] = useState<"before"|"after">("before");
  const alertDots = Array.from({ length: 72 }, (_, i) => ALERT_TYPES[i % ALERT_TYPES.length]);

  return (
    <section id="ai" style={{ background: "var(--bg2)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", padding: "100px 5%", position: "relative", zIndex: 1 }}>
      <RevealOnScroll><div className="section-label">Intelligence Layer</div></RevealOnScroll>
      <RevealOnScroll delay={0.1}>
        <h2 style={{ fontFamily: "var(--font-h)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: "0.75rem" }}>
          The Monitronix AI Advantage
        </h2>
      </RevealOnScroll>
      <RevealOnScroll delay={0.2}>
        <p style={{ color: "var(--muted)", fontSize: "1rem", maxWidth: 560, lineHeight: 1.8 }}>
          We turn 500 screams into one calm conversation. AI-native operations that eliminate noise and accelerate recovery.
        </p>
      </RevealOnScroll>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center", marginTop: "3.5rem" }} className="ai-responsive-grid">
        {/* Left: Features */}
        <RevealOnScroll>
          <div>
            {AI_FEATURES.map((f, i) => (
              <div key={i} style={{ marginBottom: "2.5rem" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--g)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.5rem" }}>
                  {f.num} · {f.label}
                </div>
                <h3 style={{ fontFamily: "var(--font-h)", fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.5rem", letterSpacing: "-0.02em" }}>{f.title}</h3>
                <p style={{ fontSize: "0.88rem", color: "var(--muted)", lineHeight: 1.7 }}>{f.desc}</p>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: "0.75rem", fontFamily: "var(--font-mono)", fontSize: "0.8rem", color: "var(--g)", background: "rgba(0,232,122,0.08)", border: "1px solid rgba(0,232,122,0.18)", padding: "5px 12px", borderRadius: 6 }}>
                  {f.stat}
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>

        {/* Right: Alert Visualizer */}
        <RevealOnScroll delay={0.2}>
          <div style={{ background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 14, padding: "1.5rem", position: "relative", overflow: "hidden" }}>
            {/* Tabs */}
            <div style={{ display: "flex", marginBottom: "1.25rem" }}>
              {(["before","after"] as const).map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} style={{ flex: 1, padding: 8, background: "none", border: "none", borderBottom: `2px solid ${activeTab === tab ? "var(--g)" : "transparent"}`, fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: activeTab === tab ? "var(--g)" : "var(--muted)", cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.06em", transition: "all 0.2s" }}>
                  {tab === "before" ? "Before Monitronix" : "After Monitronix"}
                </button>
              ))}
            </div>

            {activeTab === "before" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--red)", marginBottom: "0.75rem" }}>
                  🔴 ALERT STORM — 450 simultaneous alerts fired
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 4 }}>
                  {alertDots.map((type, i) => (
                    <div key={i} style={{ height: 18, borderRadius: 3, background: type === "crit" ? "var(--red)" : type === "warn" ? "var(--amber)" : "var(--cyan)", animation: `alertFlicker 0.3s ease ${i * 0.05}s infinite alternate` }} />
                  ))}
                </div>
                <div style={{ marginTop: "1rem", padding: "0.75rem", background: "rgba(255,68,68,0.08)", border: "1px solid rgba(255,68,68,0.2)", borderRadius: 6 }}>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--red)" }}>CEO PHONE: 450 UNREAD ALERTS</div>
                  <div style={{ fontSize: "0.78rem", color: "var(--muted)", marginTop: 4 }}>Engineers paralysed. Root cause unknown. Panic mode.</div>
                </div>
              </motion.div>
            )}

            {activeTab === "after" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--g)", marginBottom: "0.75rem" }}>✅ AI AGGREGATION — 1 consolidated incident</div>
                <div style={{ background: "rgba(0,232,122,0.07)", border: "1px solid rgba(0,232,122,0.2)", borderRadius: 8, padding: "1rem 1.25rem" }}>
                  {["Root cause identified: DB connection pool exhausted","Auto-remediation: DB restarted in 12s","Customer impact: ZERO"].map((line, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: "var(--font-mono)", fontSize: "0.78rem", marginTop: i > 0 ? 6 : 0 }}>
                      <span style={{ color: "var(--g)" }}>✓</span>
                      <span style={{ color: "var(--text)" }}>{line}</span>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: "1rem", padding: "0.75rem", background: "rgba(0,232,122,0.07)", border: "1px solid rgba(0,232,122,0.2)", borderRadius: 6 }}>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--g)" }}>NOTIFICATION SENT: 1 CLEAN SUMMARY</div>
                  <div style={{ fontSize: "0.78rem", color: "var(--muted)", marginTop: 4 }}>Engineers slept. CEO calm. Platform stable.</div>
                </div>
              </motion.div>
            )}

            {/* Stats Row */}
            <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
              {[["85%","MTTR Reduction"],["99%","Alert Noise Cut"],["0","Customer Impact"]].map(([num, lbl]) => (
                <div key={lbl} style={{ flex: 1, background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 8, padding: "0.75rem", textAlign: "center" }}>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "1.4rem", fontWeight: 700, color: "var(--g)" }}>{num}</div>
                  <div style={{ fontSize: "0.68rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em" }}>{lbl}</div>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>

      <style jsx>{`
        @media (max-width: 768px) { .ai-responsive-grid { grid-template-columns: 1fr !important; } }
        @keyframes alertFlicker { from { opacity: 0.4; } to { opacity: 1; } }
      `}</style>
    </section>
  );
}
