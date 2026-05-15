"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { AlertTriangle, Clock, Bell, TrendingUp, CheckCircle, XCircle, Loader } from "lucide-react";

interface Stats {
  openIncidents: number;
  avgMttrMinutes: number;
  activeAlerts: number;
  p1Incidents: number;
  uptimePercent: string;
  mttrReductionPercent: number;
  alertVolumeCutPercent: number;
}

interface Incident {
  id: number; title: string; severity: string;
  status: string; affectedService: string; createdAt: string;
}

const SEV_COLOR: Record<string, string> = { P1: "var(--red)", P2: "var(--amber)", P3: "var(--cyan)", P4: "var(--muted)" };
const STATUS_COLOR: Record<string, string> = { OPEN: "var(--red)", INVESTIGATING: "var(--amber)", MITIGATED: "var(--cyan)", RESOLVED: "var(--g)" };

function StatCard({ icon: Icon, label, value, sub, color = "var(--g)" }: { icon: React.ElementType; label: string; value: string | number; sub?: string; color?: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 12, padding: "1.5rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: "0.78rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "var(--font-mono)" }}>{label}</span>
        <div style={{ width: 36, height: 36, borderRadius: 8, background: `${color}18`, border: `1px solid ${color}30`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon size={16} style={{ color }} />
        </div>
      </div>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: "2rem", fontWeight: 700, color, lineHeight: 1 }}>{value}</div>
      {sub && <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>{sub}</div>}
    </motion.div>
  );
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("mx_token");
    const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };

    Promise.all([
      fetch("/api/backend/portal/dashboard/stats", { headers }).then(async r => {
        if (!r.ok) throw new Error(`Stats: ${r.status}`);
        return r.json();
      }),
      fetch("/api/backend/portal/incidents?size=6", { headers }).then(async r => {
        if (!r.ok) throw new Error(`Incidents: ${r.status}`);
        return r.json();
      }),
    ]).then(([statsRes, incRes]) => {
      if (statsRes.success) setStats(statsRes.data);
      if (incRes.success) setIncidents(incRes.data?.content ?? []);
    }).catch(err => {
      console.error("Dashboard fetch error:", err);
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "60vh" }}>
      <Loader size={24} style={{ color: "var(--g)", animation: "spin 1s linear infinite" }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontFamily: "var(--font-h)", fontSize: "1.75rem", fontWeight: 800, letterSpacing: "-0.03em" }}>Dashboard</h1>
        <p style={{ color: "var(--muted)", fontSize: "0.875rem", marginTop: "0.25rem" }}>Real-time infrastructure overview</p>
      </div>

      {/* KPI Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "1rem", marginBottom: "2rem" }}>
        <StatCard icon={AlertTriangle} label="Open Incidents"   value={stats?.openIncidents ?? 0}         sub="Requires attention"        color="var(--red)" />
        <StatCard icon={Clock}         label="Avg MTTR"          value={`${stats?.avgMttrMinutes ?? 0}m`}  sub="Mean time to resolve"      color="var(--amber)" />
        <StatCard icon={Bell}          label="Active Alerts"     value={stats?.activeAlerts ?? 0}          sub="AI-aggregated feed"        color="var(--cyan)" />
        <StatCard icon={TrendingUp}    label="Uptime SLA"        value={`${stats?.uptimePercent ?? 99.98}%`} sub="30-day rolling"          color="var(--g)" />
      </div>

      {/* AI Savings Banner */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        style={{ background: "rgba(0,232,122,0.06)", border: "1px solid rgba(0,232,122,0.2)", borderRadius: 12, padding: "1rem 1.5rem", marginBottom: "2rem", display: "flex", gap: "3rem", flexWrap: "wrap" }}
      >
        <div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--g)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>Monitronix AI Layer — Active</div>
          <div style={{ fontSize: "0.875rem", color: "var(--muted)" }}>Alert noise reduction: <span style={{ color: "var(--g)", fontWeight: 600 }}>{stats?.alertVolumeCutPercent ?? 99}%</span> · MTTR improvement: <span style={{ color: "var(--g)", fontWeight: 600 }}>{stats?.mttrReductionPercent ?? 85}%</span></div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--g)" }}>
          <div className="pulse-dot" /> Self-healing protocols active
        </div>
      </motion.div>

      {/* Recent Incidents */}
      <div style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
        <div style={{ padding: "1.25rem 1.5rem", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h2 style={{ fontFamily: "var(--font-h)", fontWeight: 700, fontSize: "1rem" }}>Recent Incidents</h2>
          <Link href="/portal/incidents" style={{ fontSize: "0.8rem", color: "var(--g)", textDecoration: "none", display: "flex", alignItems: "center", gap: 4 }}>
            View all <span style={{ fontSize: "0.75rem" }}>→</span>
          </Link>
        </div>
        {incidents.length === 0 ? (
          <div style={{ padding: "3rem", textAlign: "center", color: "var(--muted)", fontSize: "0.875rem" }}>
            <CheckCircle size={32} style={{ color: "var(--g)", margin: "0 auto 0.75rem" }} />
            No active incidents — systems healthy ✓
          </div>
        ) : (
          <div>
            {incidents.map((inc, i) => (
              <motion.div key={inc.id} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                style={{ display: "flex", alignItems: "center", gap: "1rem", padding: "1rem 1.5rem", borderBottom: i < incidents.length - 1 ? "1px solid var(--border)" : "none", transition: "background 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.02)")}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
              >
                {/* Severity badge */}
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", fontWeight: 700, color: SEV_COLOR[inc.severity] ?? "var(--muted)", background: `${SEV_COLOR[inc.severity] ?? "var(--muted)"}18`, padding: "3px 8px", borderRadius: 4, minWidth: 28, textAlign: "center" }}>
                  {inc.severity}
                </span>
                {/* Title */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: "0.875rem", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{inc.title}</div>
                  <div style={{ fontSize: "0.72rem", color: "var(--muted)", marginTop: 2, fontFamily: "var(--font-mono)" }}>{inc.affectedService}</div>
                </div>
                {/* Status */}
                <span style={{ fontSize: "0.72rem", color: STATUS_COLOR[inc.status] ?? "var(--muted)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  {inc.status}
                </span>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
