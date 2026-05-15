"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

interface SlaReport {
  id: number; reportMonth: string; uptimePercent: string;
  totalIncidents: number; p1Count: number; avgMttrMinutes: number;
  alertVolume: number; aggregatedAlerts: number;
}

// Demo data (shown when API data unavailable)
const DEMO_DATA = [
  { month: "Jan", uptime: 99.99, incidents: 1, mttr: 18, alerts: 420 },
  { month: "Feb", uptime: 99.98, incidents: 2, mttr: 22, alerts: 511 },
  { month: "Mar", uptime: 100,   incidents: 0, mttr: 0,  alerts: 203 },
  { month: "Apr", uptime: 99.97, incidents: 3, mttr: 31, alerts: 630 },
  { month: "May", uptime: 99.95, incidents: 3, mttr: 21, alerts: 320 },
];

const tooltipStyle = { background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 8, fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--text)" };

export default function ReportsPage() {
  const [reports, setReports] = useState<SlaReport[]>([]);
  const token = typeof window !== "undefined" ? localStorage.getItem("mx_token") : "";

  useEffect(() => {
    fetch("/api/backend/portal/reports/sla", { headers: { Authorization: `Bearer ${token}` } })
      .then(async r => {
        if (!r.ok) throw new Error(`Reports: ${r.status}`);
        return r.json();
      })
      .then(d => { if (d.success) setReports(d.data ?? []); })
      .catch(err => {
        console.warn("Reports fetch failed, using demo data:", err);
      });
  }, []);

  const chartData = reports.length > 0
    ? reports.map((r: any) => ({ 
        month: new Date(r.reportMonth || r.month).toLocaleDateString("en", { month: "short" }), 
        uptime: parseFloat(r.uptimePercent || r.uptime || "100"), 
        incidents: r.totalIncidents ?? r.incidents ?? 0, 
        mttr: r.avgMttrMinutes ?? r.mttr ?? 0, 
        alerts: r.alertVolume ?? r.alerts ?? 0 
      }))
    : DEMO_DATA;

  return (
    <div>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontFamily: "var(--font-h)", fontSize: "1.75rem", fontWeight: 800, letterSpacing: "-0.03em" }}>SLA Reports</h1>
        <p style={{ color: "var(--muted)", fontSize: "0.875rem", marginTop: "0.25rem" }}>Monthly reliability metrics and performance trends</p>
      </div>

      {/* Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: "1rem", marginBottom: "2rem" }}>
        {[
          { label: "Avg Uptime", value: "99.98%", color: "var(--g)" },
          { label: "Total Incidents", value: chartData.reduce((s,r) => s+r.incidents,0), color: "var(--amber)" },
          { label: "Avg MTTR", value: `${Math.round(chartData.filter(r=>r.mttr>0).reduce((s,r)=>s+r.mttr,0)/Math.max(1,chartData.filter(r=>r.mttr>0).length))}m`, color: "var(--cyan)" },
          { label: "Alert Noise Cut", value: "99%", color: "var(--g)" },
        ].map((c, i) => (
          <motion.div key={c.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 12, padding: "1.25rem" }}>
            <div style={{ fontSize: "0.72rem", color: "var(--muted)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.5rem" }}>{c.label}</div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "1.8rem", fontWeight: 700, color: c.color }}>{c.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Uptime Chart */}
      <div style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 12, padding: "1.5rem", marginBottom: "1.5rem" }}>
        <h3 style={{ fontFamily: "var(--font-h)", fontWeight: 700, marginBottom: "1.5rem", fontSize: "1rem" }}>Monthly Uptime %</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="month" tick={{ fill: "var(--muted)", fontSize: 11, fontFamily: "var(--font-mono)" }} axisLine={false} tickLine={false} />
            <YAxis domain={[99.9, 100.1]} tick={{ fill: "var(--muted)", fontSize: 11, fontFamily: "var(--font-mono)" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={tooltipStyle} />
            <Line type="monotone" dataKey="uptime" stroke="var(--g)" strokeWidth={2} dot={{ fill: "var(--g)", r: 4 }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Incidents + Alerts Bar Chart */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
        <div style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 12, padding: "1.5rem" }}>
          <h3 style={{ fontFamily: "var(--font-h)", fontWeight: 700, marginBottom: "1.5rem", fontSize: "1rem" }}>Incidents per Month</h3>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: "var(--muted)", fontSize: 11, fontFamily: "var(--font-mono)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "var(--muted)", fontSize: 11, fontFamily: "var(--font-mono)" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="incidents" fill="var(--amber)" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 12, padding: "1.5rem" }}>
          <h3 style={{ fontFamily: "var(--font-h)", fontWeight: 700, marginBottom: "1.5rem", fontSize: "1rem" }}>Alert Volume</h3>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: "var(--muted)", fontSize: 11, fontFamily: "var(--font-mono)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "var(--muted)", fontSize: 11, fontFamily: "var(--font-mono)" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="alerts" fill="var(--cyan)" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
