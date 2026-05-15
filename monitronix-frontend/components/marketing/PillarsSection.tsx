"use client";
import { RevealOnScroll } from "@/components/shared/AnimationUtils";
import { useRef } from "react";
import { useInView } from "framer-motion";

const PILLARS = [
  { num: "01 / OBSERVE", icon: "📊", title: "Observability & Monitoring", desc: "Single panes of glass with Grafana, Prometheus, and Datadog — real-time insights across every layer of your stack.", badge: "Enterprise Ready" },
  { num: "02 / RESPOND", icon: "🚨", title: "Incident Management", desc: "24/7 proactive on-call rotation via PagerDuty/Opsgenie. Deep root cause analysis that prevents recurrence.", badge: "Enterprise Ready" },
  { num: "03 / AUTOMATE", icon: "⚙️", title: "Infrastructure as Code", desc: "Terraform and Ansible-powered environments — version-controlled, repeatable, and zero human error in deployments.", badge: "Enterprise Ready" },
  { num: "04 / OPTIMIZE", icon: "⚡", title: "Performance Engineering", desc: "Continuous load testing, capacity planning, and fine-tuning to maximize throughput while cutting cloud costs.", badge: "Enterprise Ready" },
  { num: "05 / SCALE", icon: "🌐", title: "Cloud-Native Scaling", desc: "Auto-scaling architecture across AWS, Azure, and GCP — engineered to grow from 100 to 1M+ users without sweat.", badge: "Enterprise Ready" },
];

const SLA_DATA = [
  { service: "Web Tier",  pct: 99.98 },
  { service: "API Layer", pct: 99.95 },
  { service: "Database",  pct: 99.99 },
  { service: "Monitoring", pct: 100 },
];

function SLACard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  return (
    <div ref={ref} style={{ background: "var(--bg2)", padding: "2rem 1.75rem", position: "relative", overflow: "hidden" }}>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--g)", letterSpacing: "0.1em", marginBottom: "0.75rem" }}>SLA</div>
      {SLA_DATA.map(s => (
        <div key={s.service} style={{ display: "flex", alignItems: "center", gap: "1rem", padding: "0.9rem 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
          <span style={{ fontSize: "0.85rem", fontWeight: 500, flex: 1 }}>{s.service}</span>
          <div style={{ flex: 2, height: 6, background: "rgba(255,255,255,0.05)", borderRadius: 100, overflow: "hidden" }}>
            <div style={{ height: "100%", borderRadius: 100, background: "var(--g)", width: inView ? `${s.pct}%` : "0%", transition: "width 1.5s cubic-bezier(0.16,1,0.3,1)" }} />
          </div>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "var(--g)", minWidth: 55, textAlign: "right" }}>{s.pct}%</span>
        </div>
      ))}
      <span style={{ display: "inline-block", marginTop: "1rem", fontFamily: "var(--font-mono)", fontSize: "0.65rem", letterSpacing: "0.08em", color: "var(--g)", background: "rgba(0,232,122,0.1)", border: "1px solid rgba(0,232,122,0.2)", padding: "3px 10px", borderRadius: 100, textTransform: "uppercase" }}>Live SLA Dashboard</span>
    </div>
  );
}

export default function PillarsSection() {
  return (
    <section id="about" style={{ padding: "100px 5%", position: "relative", zIndex: 1 }}>
      <RevealOnScroll><div className="section-label">Corporate DNA</div></RevealOnScroll>
      <RevealOnScroll delay={0.1}>
        <h2 style={{ fontFamily: "var(--font-h)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: "0.75rem" }}>
          SRE is the Foundation<br />of Everything We Build
        </h2>
      </RevealOnScroll>
      <RevealOnScroll delay={0.2}>
        <p style={{ color: "var(--muted)", fontSize: "1rem", maxWidth: 560, lineHeight: 1.8, marginBottom: "3.5rem" }}>
          We move away from reactive firefighting and focus on engineering reliability, automation, and observability into the very fabric of your infrastructure.
        </p>
      </RevealOnScroll>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5px", border: "1.5px solid var(--border)", borderRadius: 14, overflow: "hidden" }}>
        {PILLARS.map((p, i) => (
          <RevealOnScroll key={p.title} delay={i * 0.07}>
            <div style={{ background: "var(--bg2)", padding: "2rem 1.75rem", position: "relative", overflow: "hidden", transition: "background 0.3s ease" }}
              onMouseEnter={e => (e.currentTarget.style.background = "var(--surface)")}
              onMouseLeave={e => (e.currentTarget.style.background = "var(--bg2)")}
            >
              {/* top accent line */}
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg,var(--g),var(--cyan))", transform: "scaleX(0)", transformOrigin: "left", transition: "transform 0.4s ease" }}
                className="pillar-accent"
              />
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--g)", letterSpacing: "0.1em", marginBottom: "0.75rem" }}>{p.num}</div>
              <div style={{ width: 44, height: 44, borderRadius: 10, background: "rgba(0,232,122,0.1)", border: "1px solid rgba(0,232,122,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.3rem", marginBottom: "1rem" }}>{p.icon}</div>
              <h3 style={{ fontFamily: "var(--font-h)", fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.5rem" }}>{p.title}</h3>
              <p style={{ fontSize: "0.875rem", color: "var(--muted)", lineHeight: 1.7 }}>{p.desc}</p>
              <span style={{ display: "inline-block", marginTop: "1rem", fontFamily: "var(--font-mono)", fontSize: "0.65rem", letterSpacing: "0.08em", color: "var(--g)", background: "rgba(0,232,122,0.1)", border: "1px solid rgba(0,232,122,0.2)", padding: "3px 10px", borderRadius: 100, textTransform: "uppercase" }}>{p.badge}</span>
            </div>
          </RevealOnScroll>
        ))}
        <RevealOnScroll delay={0.35}>
          <SLACard />
        </RevealOnScroll>
      </div>
    </section>
  );
}
