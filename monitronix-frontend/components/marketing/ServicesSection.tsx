"use client";
import { useEffect, useRef } from "react";
import { RevealOnScroll } from "@/components/shared/AnimationUtils";

const SERVICES = [
  { icon: "🛡️", title: "SRE as a Service", desc: "Proactive incident management, 24/7 on-call response, and deep Root Cause Analysis for maximum platform stability.", tools: ["PagerDuty", "Opsgenie", "RCA", "On-Call"], href: "/services/sre-as-a-service" },
  { icon: "📡", title: "Monitoring & Observability", desc: "Single panes of glass with real-time dashboards, distributed tracing, and intelligent logging pipelines.", tools: ["Grafana", "Prometheus", "Datadog", "Jaeger"], href: "/services/monitoring-observability" },
  { icon: "🔧", title: "DevOps Automation", desc: "High-performance CI/CD pipelines and Infrastructure as Code at scale with Terraform and Ansible.", tools: ["Terraform", "Ansible", "Jenkins", "GitHub Actions"], href: "/services/devops-automation" },
  { icon: "☁️", title: "CloudOps", desc: "Cloud management — cost optimization, dynamic auto-scaling, multi-region failover, and disaster recovery.", tools: ["AWS", "Azure", "GCP", "FinOps"], href: "/services/cloudops" },
  { icon: "🚀", title: "Performance Engineering", desc: "Rigorous load testing, capacity planning, and infrastructure-level fine-tuning to eliminate bottlenecks.", tools: ["k6", "Locust", "APM", "Profiling"], href: "/services/performance" },
  { icon: "🏗️", title: "Web Hosting for SMBs", desc: "Reliable managed hosting — secure, SSL/TLS, CDN, DDoS Shield, fully monitored 24/7.", tools: ["Managed", "SSL/TLS", "CDN", "DDoS Shield"], href: "/services/web-hosting-smb" },
];

export default function ServicesSection() {
  return (
    <section id="services" style={{ padding: "80px 5%", position: "relative", zIndex: 1 }}>
      <RevealOnScroll><div className="section-label">Core Offerings</div></RevealOnScroll>
      <RevealOnScroll delay={0.1}>
        <h2 style={{ fontFamily: "var(--font-h)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: "0.75rem" }}>
          Our Expertise
        </h2>
      </RevealOnScroll>
      <RevealOnScroll delay={0.2}>
        <p style={{ color: "var(--muted)", fontSize: "1rem", maxWidth: 560, lineHeight: 1.8, marginBottom: "3.5rem" }}>
          End-to-end reliability and development services built for the modern cloud era.
        </p>
      </RevealOnScroll>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 1, border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden", background: "var(--border)" }}>
        {SERVICES.map((s, i) => (
          <RevealOnScroll key={s.title} delay={i * 0.07}>
            <ServiceCard {...s} />
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}

function ServiceCard({ icon, title, desc, tools }: typeof SERVICES[0]) {
  const ref = useRef<HTMLDivElement>(null);
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current; if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };
  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      style={{
        background: "var(--bg2)", padding: "2rem 1.75rem",
        position: "relative", overflow: "hidden", cursor: "default",
        transition: "background 0.3s ease",
      }}
      onMouseEnter={e => (e.currentTarget.style.background = "var(--bg3)")}
      onMouseLeave={e => (e.currentTarget.style.background = "var(--bg2)")}
    >
      {/* Arrow */}
      <div style={{
        position: "absolute", top: "1.75rem", right: "1.75rem",
        width: 28, height: 28, borderRadius: "50%",
        border: "1px solid rgba(255,255,255,0.1)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "0.85rem", color: "var(--muted)", transition: "all 0.3s ease",
      }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--g)"; e.currentTarget.style.color = "var(--g)"; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "var(--muted)"; }}
      >↗</div>

      {/* Icon */}
      <div style={{
        width: 50, height: 50, borderRadius: 12,
        background: "rgba(0,207,255,0.08)", border: "1px solid rgba(0,207,255,0.18)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "1.4rem", marginBottom: "1.25rem",
      }}>{icon}</div>

      <h3 style={{ fontFamily: "var(--font-h)", fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.6rem" }}>{title}</h3>
      <p style={{ fontSize: "0.875rem", color: "var(--muted)", lineHeight: 1.7, marginBottom: "1.25rem" }}>{desc}</p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {tools.map(t => <span key={t} className="tool-tag">{t}</span>)}
      </div>
    </div>
  );
}
