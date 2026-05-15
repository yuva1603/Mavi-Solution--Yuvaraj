"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Bell, Search, Filter, ShieldAlert, Activity, CheckCircle2 } from "lucide-react";
import toast from "react-hot-toast";

interface Alert {
  id: string;
  name: string;
  source: string;
  severity: "CRITICAL" | "WARNING" | "INFO";
  message: string;
  firedAt: string;
  status: "ACTIVE" | "RESOLVED";
}

const SEV_COLOR = { CRITICAL: "var(--red)", WARNING: "var(--amber)", INFO: "var(--cyan)" };

const MOCK_ALERTS: Alert[] = [
  { id: "ALT-8921", name: "High CPU Usage", source: "Datadog", severity: "CRITICAL", message: "CPU usage exceeded 95% on production-db-cluster-01", firedAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(), status: "ACTIVE" },
  { id: "ALT-8920", name: "API Latency Spike", source: "Prometheus", severity: "WARNING", message: "P99 latency > 2000ms on payment-gateway-service", firedAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(), status: "ACTIVE" },
  { id: "ALT-8919", name: "Memory Leak Detected", source: "New Relic", severity: "WARNING", message: "Heap size growing linearly on frontend-node-03", firedAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(), status: "ACTIVE" },
  { id: "ALT-8915", name: "Database Failover", source: "AWS RDS", severity: "INFO", message: "Automated multi-AZ failover completed successfully", firedAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), status: "RESOLVED" },
  { id: "ALT-8910", name: "DDoS Attempt Blocked", source: "Cloudflare", severity: "INFO", message: "Blocked 50k requests/sec from suspected botnet", firedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), status: "RESOLVED" },
];

export default function AlertsPage() {
  const [alerts, setAlerts] = useState<Alert[]>(MOCK_ALERTS);

  const resolveAlert = (id: string) => {
    setAlerts(alerts.map(a => a.id === id ? { ...a, status: "RESOLVED" } : a));
    toast.success("Alert marked as resolved");
  };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ fontFamily: "var(--font-h)", fontSize: "1.75rem", fontWeight: 800, letterSpacing: "-0.03em" }}>Real-time Alerts</h1>
          <p style={{ color: "var(--muted)", fontSize: "0.875rem", marginTop: "0.25rem" }}>
            {alerts.length} total · {alerts.filter(a => a.status === "ACTIVE").length} active anomalies detected
          </p>
        </div>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <button style={{ display: "flex", alignItems: "center", gap: 8, background: "var(--bg3)", color: "var(--text)", border: "1px solid var(--border)", padding: "10px 16px", borderRadius: 8, fontFamily: "var(--font-b)", fontWeight: 600, cursor: "pointer", fontSize: "0.875rem" }}>
            <Filter size={16} /> Filter
          </button>
          <button style={{ display: "flex", alignItems: "center", gap: 8, background: "var(--bg3)", color: "var(--text)", border: "1px solid var(--border)", padding: "10px 16px", borderRadius: 8, fontFamily: "var(--font-b)", fontWeight: 600, cursor: "pointer", fontSize: "0.875rem" }}>
            <Search size={16} /> Search
          </button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.25rem" }}>
        {alerts.map((alert, i) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            style={{ 
              background: "var(--bg2)", 
              border: `1px solid ${alert.status === "ACTIVE" ? SEV_COLOR[alert.severity] + "40" : "var(--border)"}`, 
              borderRadius: 12, 
              padding: "1.5rem",
              position: "relative",
              overflow: "hidden"
            }}
          >
            {/* Top right gradient glow for active alerts */}
            {alert.status === "ACTIVE" && (
              <div style={{ position: "absolute", top: -30, right: -30, width: 100, height: 100, background: SEV_COLOR[alert.severity], filter: "blur(40px)", opacity: 0.15, pointerEvents: "none" }} />
            )}

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: `${SEV_COLOR[alert.severity]}15`, color: SEV_COLOR[alert.severity], display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {alert.severity === "CRITICAL" ? <ShieldAlert size={18} /> : alert.severity === "WARNING" ? <Activity size={18} /> : <Bell size={18} />}
                </div>
                <div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 2 }}>{alert.source} • {alert.id}</div>
                  <h3 style={{ fontSize: "1.05rem", fontWeight: 700, margin: 0 }}>{alert.name}</h3>
                </div>
              </div>
            </div>

            <p style={{ color: "var(--muted)", fontSize: "0.875rem", lineHeight: 1.5, marginBottom: "1.25rem", minHeight: 42 }}>
              {alert.message}
            </p>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid var(--border)", paddingTop: "1rem" }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--muted)" }}>
                {new Date(alert.firedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {new Date(alert.firedAt).toLocaleDateString()}
              </div>
              
              {alert.status === "ACTIVE" ? (
                <button 
                  onClick={() => resolveAlert(alert.id)}
                  style={{ display: "flex", alignItems: "center", gap: 5, background: "rgba(0,232,122,0.1)", border: "1px solid rgba(0,232,122,0.25)", color: "var(--g)", padding: "5px 12px", borderRadius: 6, cursor: "pointer", fontSize: "0.75rem", fontFamily: "var(--font-mono)", fontWeight: 600, transition: "background 0.2s" }}
                >
                  <CheckCircle2 size={13} /> Acknowledge
                </button>
              ) : (
                <div style={{ display: "flex", alignItems: "center", gap: 5, color: "var(--muted)", fontSize: "0.75rem", fontFamily: "var(--font-mono)", fontWeight: 600 }}>
                  <CheckCircle2 size={13} /> Resolved
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
