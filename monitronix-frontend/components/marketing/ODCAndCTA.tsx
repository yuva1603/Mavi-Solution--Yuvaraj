"use client";
import { RevealOnScroll } from "@/components/shared/AnimationUtils";
import Link from "next/link";

const ODC_FEATURES = [
  { icon: "🔗", title: "Seamless Integration", desc: "Your tools, your workflows, your rituals. We join your standups, your Jira, your Slack — not the other way around." },
  { icon: "📐", title: "Full Stack Coverage", desc: "React, Next.js, Java Spring Boot, Python FastAPI, Node.js, MySQL, PostgreSQL — whatever your stack demands." },
  { icon: "🏃", title: "Agile Sprint Delivery", desc: "2-week sprint cycles, velocity tracking, and transparent delivery — backed by SRE-grade deployment practices." },
  { icon: "💰", title: "Cost-Effective Scale", desc: "Senior engineering talent at 60–70% cost vs in-house hiring. Scale up in 2 weeks, scale down with zero friction." },
];

const SPRINT_COLS = [
  { header: "In Progress", count: 3, cards: [{ title: "SRE Dashboard v2 API", meta: "MX-0041 · 5 pts", tag: "Backend", tagColor: "rgba(0,207,255,0.12)", tagTxt: "var(--cyan)" }, { title: "Alert Rule Engine UI", meta: "MX-0043 · 3 pts", tag: "Frontend", tagColor: "rgba(0,232,122,0.1)", tagTxt: "var(--g)" }, { title: "K8s Auto-Scaling Config", meta: "MX-0044 · 8 pts", tag: "Infra", tagColor: "rgba(255,179,71,0.1)", tagTxt: "var(--amber)" }] },
  { header: "Review", count: 2, cards: [{ title: "MySQL Query Optimizer", meta: "MX-0038 · 5 pts", tag: "Backend", tagColor: "rgba(0,207,255,0.12)", tagTxt: "var(--cyan)" }, { title: "Login Flow SSO", meta: "MX-0039 · 3 pts", tag: "Frontend", tagColor: "rgba(0,232,122,0.1)", tagTxt: "var(--g)" }] },
  { header: "Done", count: 5, cards: [{ title: "Grafana Alerts Setup", meta: "MX-0031 · 5 pts ✓", tag: "Infra", tagColor: "rgba(255,179,71,0.1)", tagTxt: "var(--amber)" }, { title: "CI/CD Pipeline Terraform", meta: "MX-0032 · 8 pts ✓", tag: "Infra", tagColor: "rgba(255,179,71,0.1)", tagTxt: "var(--amber)" }] },
];

const ONBOARDING_CHECKS = ["24×7 SRE coverage & global support","Live in 3–5 days","Guaranteed SLAs with reporting","Cost-effective vs in-house SRE"];

export function ODCSection() {
  return (
    <section id="odc" style={{ background: "var(--bg2)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", padding: "100px 5%", position: "relative", zIndex: 1 }}>
      <RevealOnScroll><div className="section-label">Offshore Dev Center</div></RevealOnScroll>
      <RevealOnScroll delay={0.1}>
        <h2 style={{ fontFamily: "var(--font-h)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: "0.75rem" }}>
          Dedicated Engineering<br />Teams, On Demand
        </h2>
      </RevealOnScroll>
      <RevealOnScroll delay={0.2}>
        <p style={{ color: "var(--muted)", fontSize: "1rem", maxWidth: 560, lineHeight: 1.8, marginBottom: "3rem" }}>
          Full-stack Agile squads that plug directly into your organization — skilled, DevOps-native, and SRE-aware.
        </p>
      </RevealOnScroll>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "4rem", alignItems: "start" }} className="odc-responsive">
        {/* Features */}
        <RevealOnScroll>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {ODC_FEATURES.map(f => (
              <div key={f.title} style={{ display: "flex", gap: "1rem", alignItems: "flex-start", padding: "1.25rem", background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 10, transition: "border-color 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(0,232,122,0.3)")}
                onMouseLeave={e => (e.currentTarget.style.borderColor = "var(--border)")}
              >
                <div style={{ width: 38, height: 38, borderRadius: 8, flexShrink: 0, background: "rgba(0,232,122,0.1)", border: "1px solid rgba(0,232,122,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem" }}>{f.icon}</div>
                <div>
                  <div style={{ fontFamily: "var(--font-h)", fontSize: "0.95rem", fontWeight: 700, marginBottom: "0.25rem" }}>{f.title}</div>
                  <div style={{ fontSize: "0.83rem", color: "var(--muted)", lineHeight: 1.6 }}>{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>

        {/* Sprint Board */}
        <RevealOnScroll delay={0.2}>
          <div style={{ background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden" }}>
            <div style={{ background: "var(--surface)", borderBottom: "1px solid var(--border)", padding: "1rem 1.25rem", display: "flex", alignItems: "center", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: "0.75rem" }}>
              <span>Sprint Board — Client: Placibo Technologies</span>
              <span style={{ color: "var(--g)", display: "flex", alignItems: "center", gap: 5 }}>
                <div className="pulse-dot" /> Sprint 12 Active
              </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", background: "var(--border)", gap: 1 }}>
              {SPRINT_COLS.map((col, ci) => (
                <div key={col.header} style={{ background: "var(--bg3)", padding: "1rem" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: "0.68rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--muted)", marginBottom: "0.75rem" }}>
                    {col.header}
                    <span style={{ background: "rgba(0,232,122,0.12)", color: "var(--g)", borderRadius: 100, width: 18, height: 18, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.65rem" }}>{col.count}</span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {col.cards.map(card => (
                      <div key={card.meta} style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 8, padding: "0.75rem" }}>
                        <div style={{ fontSize: "0.8rem", fontWeight: 500, marginBottom: "0.4rem" }}>{card.title}</div>
                        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--muted)" }}>{card.meta}</div>
                        <span style={{ display: "inline-block", marginTop: "0.5rem", fontFamily: "var(--font-mono)", fontSize: "0.6rem", padding: "2px 7px", borderRadius: 3, background: card.tagColor, color: card.tagTxt }}>{card.tag}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>

      <style jsx>{`@media (max-width: 900px) { .odc-responsive { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
}

export function CTASection() {
  return (
    <section id="contact" style={{ padding: "100px 5%", textAlign: "center", position: "relative", zIndex: 1, background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(0,232,122,0.06) 0%, transparent 70%)" }}>
      <RevealOnScroll><div className="section-label" style={{ justifyContent: "center" }}>Get Started</div></RevealOnScroll>
      <RevealOnScroll delay={0.1}>
        <h2 style={{ fontFamily: "var(--font-h)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: "1rem" }}>
          Talk to Our SRE Team Today
        </h2>
      </RevealOnScroll>
      <RevealOnScroll delay={0.2}>
        <p style={{ color: "var(--muted)", fontSize: "1rem", maxWidth: 500, margin: "0 auto 2.5rem", lineHeight: 1.8 }}>
          Whether you need 24×7 infrastructure monitoring or a dedicated dev squad, we&apos;re ready to engineer your reliability roadmap.
        </p>
      </RevealOnScroll>
      <RevealOnScroll delay={0.25}>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap", marginBottom: "3rem" }}>
          <a href="mailto:hello@mavision.in" className="btn-primary">Send Us an Email</a>
          <a href="#" className="btn-outline">Connect on LinkedIn</a>
        </div>
      </RevealOnScroll>
      <RevealOnScroll delay={0.35}>
        <div style={{ display: "flex", gap: "1.5rem", justifyContent: "center", flexWrap: "wrap" }}>
          {ONBOARDING_CHECKS.map(c => (
            <div key={c} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.85rem", color: "var(--muted)" }}>
              <span style={{ color: "var(--g)" }}>✓</span> {c}
            </div>
          ))}
        </div>
      </RevealOnScroll>
    </section>
  );
}
