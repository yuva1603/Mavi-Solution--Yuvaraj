"use client";
import { RevealOnScroll, AnimatedCounter } from "@/components/shared/AnimationUtils";

const METRICS = [
  { target: 85, suffix: "%", label: "MTTR Reduction", desc: "Avg across all clients" },
  { target: 99, suffix: "%", label: "Alert Volume Cut", desc: "AI aggregation layer" },
  { target: 3, suffix: "–5 days", label: "Onboarding Time", desc: "From signup to live" },
  { target: 99.98, suffix: "%", decimals: 2, label: "Uptime Delivered", desc: "30-day rolling SLA" },
];

const STACK_CATS = [
  { label: "Cloud Infrastructure", tools: [{ icon: "☁️", name: "AWS" }, { icon: "🔷", name: "Azure" }, { icon: "🌐", name: "GCP" }] },
  { label: "Containers & Orchestration", tools: [{ icon: "🐳", name: "Docker" }, { icon: "⚓", name: "Kubernetes" }, { icon: "🔁", name: "Helm" }, { icon: "🔗", name: "Istio" }] },
  { label: "Monitoring & Observability", tools: [{ icon: "📈", name: "Prometheus" }, { icon: "📊", name: "Grafana" }, { icon: "🐶", name: "Datadog" }, { icon: "🔍", name: "New Relic" }, { icon: "📦", name: "ELK Stack" }] },
  { label: "Automation & IaC", tools: [{ icon: "🏗️", name: "Terraform" }, { icon: "🤖", name: "Ansible" }, { icon: "⚙️", name: "Jenkins" }, { icon: "🐙", name: "GitHub Actions" }] },
  { label: "Incident Management", tools: [{ icon: "📟", name: "PagerDuty" }, { icon: "🔔", name: "Opsgenie" }, { icon: "💬", name: "Slack Bots" }] },
];

export function MetricsSection() {
  return (
    <section style={{ padding: "100px 5%", textAlign: "center", position: "relative", zIndex: 1 }}>
      <RevealOnScroll><div className="section-label" style={{ justifyContent: "center" }}>Operational Success</div></RevealOnScroll>
      <RevealOnScroll delay={0.1}>
        <h2 style={{ fontFamily: "var(--font-h)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: "0.75rem" }}>
          Results That Speak<br />For Themselves
        </h2>
      </RevealOnScroll>
      <RevealOnScroll delay={0.2}>
        <p style={{ color: "var(--muted)", fontSize: "1rem", maxWidth: 520, margin: "0 auto 3.5rem", lineHeight: 1.8 }}>
          Real numbers from production deployments across our managed client base.
        </p>
      </RevealOnScroll>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 1, border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden", background: "var(--border)" }} className="metrics-responsive">
        {METRICS.map((m, i) => (
          <RevealOnScroll key={m.label} delay={i * 0.08}>
            <div style={{ background: "var(--bg2)", padding: "2.5rem 1.5rem", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem", transition: "background 0.3s" }}
              onMouseEnter={e => (e.currentTarget.style.background = "var(--surface)")}
              onMouseLeave={e => (e.currentTarget.style.background = "var(--bg2)")}
            >
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "3rem", fontWeight: 700, color: "var(--g)", lineHeight: 1 }}>
                <AnimatedCounter target={m.target} suffix={m.suffix} decimals={m.decimals} />
              </div>
              <div style={{ fontSize: "0.8rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em" }}>{m.label}</div>
              <div style={{ fontSize: "0.8rem", color: "var(--text)", opacity: 0.7 }}>{m.desc}</div>
            </div>
          </RevealOnScroll>
        ))}
      </div>

      <style jsx>{`@media (max-width: 768px) { .metrics-responsive { grid-template-columns: repeat(2,1fr) !important; } }`}</style>
    </section>
  );
}

export function StackSection() {
  return (
    <section id="stack" style={{ padding: "100px 5%", textAlign: "center", position: "relative", zIndex: 1 }}>
      <RevealOnScroll><div className="section-label" style={{ justifyContent: "center" }}>Trusted Tooling</div></RevealOnScroll>
      <RevealOnScroll delay={0.1}>
        <h2 style={{ fontFamily: "var(--font-h)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: "0.75rem" }}>
          The Monitronix Stack
        </h2>
      </RevealOnScroll>
      <RevealOnScroll delay={0.2}>
        <p style={{ color: "var(--muted)", fontSize: "1rem", maxWidth: 520, margin: "0 auto 3.5rem", lineHeight: 1.8 }}>
          Industry-standard tools, battle-tested configurations, and zero proprietary lock-in.
        </p>
      </RevealOnScroll>

      <RevealOnScroll delay={0.3}>
        <div>
          {STACK_CATS.map((cat) => (
            <div key={cat.label} style={{ marginBottom: "2.5rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "1rem" }}>
                {cat.label}
                <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
                {cat.tools.map(t => (
                  <div key={t.name} style={{ display: "flex", alignItems: "center", gap: 8, background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 8, padding: "10px 18px", fontFamily: "var(--font-mono)", fontSize: "0.8rem", color: "var(--text)", transition: "all 0.25s ease", cursor: "default" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--g)"; e.currentTarget.style.color = "var(--g)"; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.background = "rgba(0,232,122,0.05)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text)"; e.currentTarget.style.transform = "none"; e.currentTarget.style.background = "var(--bg2)"; }}
                  >
                    <span>{t.icon}</span> {t.name}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </RevealOnScroll>
    </section>
  );
}
