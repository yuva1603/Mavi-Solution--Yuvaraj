"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Filter, CheckCircle2, Clock, AlertTriangle } from "lucide-react";
import toast from "react-hot-toast";

interface Incident {
  id: number; title: string; severity: string; status: string;
  affectedService: string; mttrMinutes?: number;
  startedAt: string; resolvedAt?: string; createdAt: string;
}

const SEV_COLOR: Record<string, string> = { P1: "var(--red)", P2: "var(--amber)", P3: "var(--cyan)", P4: "var(--muted)" };
const STATUS_COLOR: Record<string, string> = { OPEN: "var(--red)", INVESTIGATING: "var(--amber)", MITIGATED: "var(--cyan)", RESOLVED: "var(--g)" };

export default function IncidentsPage() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({ title: "", severity: "P3", affectedService: "", description: "" });

  const token = typeof window !== "undefined" ? localStorage.getItem("mx_token") : "";
  const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };

  const load = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/backend/portal/incidents?size=50", { headers });
      if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
      const data = await res.json();
      if (data.success) setIncidents(data.data?.content ?? []);
    } catch (err: any) {
      console.error("Incidents load error:", err);
      toast.error("Failed to load incidents");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const createIncident = async (e: React.FormEvent) => {
    e.preventDefault(); setCreating(true);
    try {
      const res = await fetch("/api/backend/portal/incidents", { method: "POST", headers, body: JSON.stringify(form) });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      toast.success("Incident created");
      setShowCreate(false);
      setForm({ title: "", severity: "P3", affectedService: "", description: "" });
      load();
    } catch (e: unknown) { toast.error(e instanceof Error ? e.message : "Failed"); }
    finally { setCreating(false); }
  };

  const resolve = async (id: number) => {
    await fetch(`/api/backend/portal/incidents/${id}`, {
      method: "PATCH", headers,
      body: JSON.stringify({ status: "RESOLVED", updateMessage: "Resolved via portal" }),
    });
    toast.success("Incident resolved");
    load();
  };

  const inputStyle: React.CSSProperties = { width: "100%", padding: "10px 14px", background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--text)", fontFamily: "var(--font-b)", fontSize: "0.9rem", outline: "none" };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ fontFamily: "var(--font-h)", fontSize: "1.75rem", fontWeight: 800, letterSpacing: "-0.03em" }}>Incidents</h1>
          <p style={{ color: "var(--muted)", fontSize: "0.875rem", marginTop: "0.25rem" }}>{incidents.length} total · {incidents.filter(i => i.status !== "RESOLVED").length} active</p>
        </div>
        <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => setShowCreate(true)}
          style={{ display: "flex", alignItems: "center", gap: 8, background: "var(--g)", color: "var(--bg)", border: "none", padding: "10px 20px", borderRadius: 8, fontFamily: "var(--font-b)", fontWeight: 600, cursor: "pointer", fontSize: "0.875rem" }}>
          <Plus size={16} /> New Incident
        </motion.button>
      </div>

      {/* Create modal */}
      <AnimatePresence>
        {showCreate && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 999, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}
            onClick={e => e.target === e.currentTarget && setShowCreate(false)}
          >
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 14, padding: "2rem", width: "100%", maxWidth: 480 }}>
              <h2 style={{ fontFamily: "var(--font-h)", fontWeight: 800, marginBottom: "1.5rem" }}>Create Incident</h2>
              <form onSubmit={createIncident} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <input required placeholder="Incident title *" value={form.title} onChange={e => setForm(f => ({...f, title: e.target.value}))} style={inputStyle} />
                <input placeholder="Affected service" value={form.affectedService} onChange={e => setForm(f => ({...f, affectedService: e.target.value}))} style={inputStyle} />
                <select value={form.severity} onChange={e => setForm(f => ({...f, severity: e.target.value}))} style={{ ...inputStyle, appearance: "none" }}>
                  <option>P1</option><option>P2</option><option>P3</option><option>P4</option>
                </select>
                <textarea placeholder="Description" rows={3} value={form.description} onChange={e => setForm(f => ({...f, description: e.target.value}))} style={{ ...inputStyle, resize: "vertical" }} />
                <div style={{ display: "flex", gap: "0.75rem" }}>
                  <button type="button" onClick={() => setShowCreate(false)} style={{ flex: 1, padding: "10px", background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--muted)", cursor: "pointer" }}>Cancel</button>
                  <button type="submit" disabled={creating} style={{ flex: 2, padding: "10px", background: "var(--g)", border: "none", borderRadius: 8, color: "var(--bg)", fontWeight: 700, cursor: "pointer" }}>
                    {creating ? "Creating…" : "Create Incident"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Table */}
      <div style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.875rem" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border)", background: "var(--bg3)" }}>
                {["SEV","Title","Service","Status","MTTR","Created","Action"].map(h => (
                  <th key={h} style={{ padding: "0.75rem 1rem", textAlign: "left", fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 500 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {incidents.map((inc, i) => (
                <motion.tr key={inc.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}
                  onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.02)")}
                  onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                >
                  <td style={{ padding: "0.875rem 1rem" }}>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", fontWeight: 700, color: SEV_COLOR[inc.severity], background: `${SEV_COLOR[inc.severity]}18`, padding: "3px 8px", borderRadius: 4 }}>{inc.severity}</span>
                  </td>
                  <td style={{ padding: "0.875rem 1rem", maxWidth: 280 }}>
                    <div style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{inc.title}</div>
                  </td>
                  <td style={{ padding: "0.875rem 1rem", color: "var(--muted)", fontFamily: "var(--font-mono)", fontSize: "0.75rem" }}>{inc.affectedService || "—"}</td>
                  <td style={{ padding: "0.875rem 1rem" }}>
                    <span style={{ fontSize: "0.72rem", color: STATUS_COLOR[inc.status], fontFamily: "var(--font-mono)", textTransform: "uppercase" }}>{inc.status}</span>
                  </td>
                  <td style={{ padding: "0.875rem 1rem", fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: inc.mttrMinutes ? "var(--g)" : "var(--muted)" }}>
                    {inc.mttrMinutes ? `${inc.mttrMinutes}m` : "—"}
                  </td>
                  <td style={{ padding: "0.875rem 1rem", color: "var(--muted)", fontSize: "0.75rem" }}>
                    {new Date(inc.createdAt).toLocaleDateString()}
                  </td>
                  <td style={{ padding: "0.875rem 1rem" }}>
                    {inc.status !== "RESOLVED" && (
                      <button onClick={() => resolve(inc.id)} style={{ display: "flex", alignItems: "center", gap: 5, background: "rgba(0,232,122,0.1)", border: "1px solid rgba(0,232,122,0.25)", color: "var(--g)", padding: "5px 10px", borderRadius: 6, cursor: "pointer", fontSize: "0.72rem", fontFamily: "var(--font-mono)" }}>
                        <CheckCircle2 size={12} /> Resolve
                      </button>
                    )}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          {loading && <div style={{ padding: "2rem", textAlign: "center", color: "var(--muted)" }}>Loading…</div>}
          {!loading && incidents.length === 0 && (
            <div style={{ padding: "3rem", textAlign: "center", color: "var(--muted)" }}>
              <CheckCircle2 size={28} style={{ color: "var(--g)", margin: "0 auto 0.75rem" }} />
              No incidents found
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
