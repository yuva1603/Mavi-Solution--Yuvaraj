"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Users, ShieldCheck, Mail, Building, Settings, List, Loader2, Trash2, Edit3, Globe, Activity } from "lucide-react";
import toast from "react-hot-toast";
import api from "@/lib/api";

export default function ClientsPage() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [clients, setClients] = useState<any[]>([]);
  
  const [form, setForm] = useState({
    id: null as number | null,
    companyName: "",
    fullName: "",
    email: "",
    password: "",
    plan: "STARTER",
    industry: "",
    limit: 10,
    subscriptionDetails: "1 Year Standard SLA",
    servicesChosen: [] as string[]
  });

  const availableServices = [
    "SRE as a Service",
    "Monitoring & Observability",
    "DevOps Automation",
    "CloudOps",
    "Performance Engineering",
    "Web Hosting for SMBs",
    "Offshore Dev Center"
  ];

  const fetchClients = async () => {
    setLoading(true);
    try {
      const res = await api.get("/admin/clients");
      setClients(res.data.data || []);
    } catch (err: any) {
      toast.error("Failed to fetch clients");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const userStr = localStorage.getItem("mx_user");
      if (userStr) {
        const user = JSON.parse(userStr);
        if (user.role === "SUPER_ADMIN") {
          setIsAdmin(true);
          fetchClients();
        }
      }
    }
  }, []);

  const toggleService = (service: string) => {
    setForm(prev => ({
      ...prev,
      servicesChosen: prev.servicesChosen.includes(service)
        ? prev.servicesChosen.filter(s => s !== service)
        : [...prev.servicesChosen, service]
    }));
  };

  const resetForm = () => {
    setForm({
      id: null, companyName: "", fullName: "", email: "", password: "", plan: "STARTER",
      industry: "", limit: 10, subscriptionDetails: "1 Year Standard SLA", servicesChosen: []
    });
    setIsEditing(false);
  };

  const handleCreateOrUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    try {
      if (isEditing && form.id) {
        await api.put(`/admin/clients/${form.id}`, form);
        toast.success("Client updated successfully");
      } else {
        await api.post("/admin/clients", form);
        toast.success("Client onboarded successfully");
      }
      setShowForm(false);
      resetForm();
      fetchClients();
    } catch (err: any) {
      toast.error(err.message || "Operation failed");
    } finally {
      setProcessing(false);
    }
  };

  const handleEdit = (client: any) => {
    setIsEditing(true);
    setForm({
      id: client.id,
      companyName: client.companyName,
      fullName: client.users?.[0]?.fullName || "",
      email: client.contactEmail,
      password: "", // Don't show password
      plan: client.plan || "STARTER",
      industry: client.industry || "",
      limit: 10,
      subscriptionDetails: "1 Year Standard SLA",
      servicesChosen: []
    });
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this client? This will remove all associated users and data.")) return;
    try {
      await api.delete(`/admin/clients/${id}`);
      toast.success("Client deleted successfully");
      fetchClients();
    } catch (err: any) {
      toast.error("Failed to delete client");
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "12px 14px", background: "var(--bg3)", border: "1px solid var(--border)",
    borderRadius: 8, color: "var(--text)", fontFamily: "var(--font-b)", fontSize: "0.9rem",
    outline: "none", transition: "border-color 0.2s"
  };

  if (!isAdmin) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "60vh", color: "var(--muted)" }}>
        <ShieldCheck size={48} style={{ opacity: 0.2, marginBottom: "1rem" }} />
        <h2 style={{ fontFamily: "var(--font-h)" }}>Access Denied</h2>
        <p style={{ fontSize: "0.9rem" }}>Only SUPER_ADMIN users can access Client Management.</p>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ fontFamily: "var(--font-h)", fontSize: "1.75rem", fontWeight: 800, letterSpacing: "-0.03em" }}>Client Management</h1>
          <p style={{ color: "var(--muted)", fontSize: "0.875rem", marginTop: "0.25rem" }}>Onboard and manage tenant subscriptions</p>
        </div>
        <motion.button 
          whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} 
          onClick={() => { resetForm(); setShowForm(true); }}
          style={{ display: "flex", alignItems: "center", gap: 8, background: "var(--g)", color: "var(--bg)", border: "none", padding: "10px 20px", borderRadius: 8, fontFamily: "var(--font-b)", fontWeight: 600, cursor: "pointer", fontSize: "0.875rem" }}
        >
          <Plus size={16} /> Onboard New Client
        </motion.button>
      </div>

      {loading ? (
        <div style={{ display: "flex", justifyContent: "center", padding: "4rem" }}>
          <Loader2 className="animate-spin" size={32} style={{ color: "var(--g)" }} />
        </div>
      ) : clients.length === 0 ? (
        <div style={{ padding: "4rem", textAlign: "center", background: "var(--bg2)", borderRadius: 14, border: "1px dashed var(--border)" }}>
          <Users size={32} style={{ color: "var(--muted)", margin: "0 auto 1rem" }} />
          <p style={{ color: "var(--muted)" }}>No clients found. Click "Onboard New Client" to provision a new tenant.</p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.5rem" }}>
          {clients.map(client => (
            <motion.div 
              key={client.id}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 14, padding: "1.5rem", position: "relative", overflow: "hidden" }}
            >
              <div style={{ position: "absolute", top: 0, right: 0, padding: "0.5rem", display: "flex", gap: "0.5rem" }}>
                <button onClick={() => handleEdit(client)} style={{ background: "transparent", border: "none", color: "var(--muted)", cursor: "pointer", padding: 4 }} title="Edit Client"><Edit3 size={16} /></button>
                <button onClick={() => handleDelete(client.id)} style={{ background: "transparent", border: "none", color: "#ff4444", cursor: "pointer", padding: 4 }} title="Delete Client"><Trash2 size={16} /></button>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: "rgba(0,232,122,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--g)" }}>
                  <Building size={24} />
                </div>
                <div>
                  <h3 style={{ fontFamily: "var(--font-h)", fontWeight: 700, margin: 0 }}>{client.companyName}</h3>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, color: "var(--muted)", fontSize: "0.75rem" }}>
                    <Globe size={12} /> {client.industry || "General"}
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", fontSize: "0.85rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--text)" }}>
                  <Mail size={14} style={{ color: "var(--muted)" }} /> {client.contactEmail}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ padding: "2px 8px", borderRadius: 4, background: client.plan === "ENTERPRISE" ? "rgba(255,193,7,0.1)" : "rgba(0,188,212,0.1)", color: client.plan === "ENTERPRISE" ? "var(--amber)" : "var(--cyan)", fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase" }}>
                    {client.plan} PLAN
                  </div>
                  <div style={{ padding: "2px 8px", borderRadius: 4, background: client.isActive ? "rgba(0,232,122,0.1)" : "rgba(255,68,68,0.1)", color: client.isActive ? "var(--g)" : "#ff4444", fontSize: "0.7rem", fontWeight: 700 }}>
                    {client.isActive ? "ACTIVE" : "INACTIVE"}
                  </div>
                </div>
              </div>

              <div style={{ marginTop: "1.5rem", paddingTop: "1rem", borderTop: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontSize: "0.7rem", color: "var(--muted)" }}>
                  Created {new Date(client.createdAt).toLocaleDateString()}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 4, color: "var(--g)", fontSize: "0.75rem", fontWeight: 600 }}>
                   <Activity size={12} /> System Healthy
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", zIndex: 999, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem", overflowY: "auto" }}
            onClick={e => e.target === e.currentTarget && setShowForm(false)}
          >
            <motion.div initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0, y: 20 }}
              style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 16, padding: "2.5rem", width: "100%", maxWidth: 650, position: "relative", margin: "auto" }}>
              
              <div style={{ marginBottom: "2rem" }}>
                <h2 style={{ fontFamily: "var(--font-h)", fontWeight: 800, fontSize: "1.5rem", color: "var(--text)" }}>{isEditing ? "Update Client" : "Provision New Client"}</h2>
                <p style={{ color: "var(--muted)", fontSize: "0.85rem", marginTop: 4 }}>{isEditing ? "Modify tenant workspace settings." : "This will automatically create a dedicated Tenant workspace and Admin credential."}</p>
              </div>

              <form onSubmit={handleCreateOrUpdate} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                {/* 1. Company Details */}
                <div style={{ background: "var(--bg3)", padding: "1.25rem", borderRadius: 12, border: "1px solid var(--border)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--cyan)", marginBottom: "1rem", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 700 }}>
                    <Building size={14} /> Company Profile
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                    <input required placeholder="Company Name *" value={form.companyName} onChange={e => setForm(f => ({...f, companyName: e.target.value}))} style={inputStyle} />
                    <input placeholder="Industry (e.g. Fintech)" value={form.industry} onChange={e => setForm(f => ({...f, industry: e.target.value}))} style={inputStyle} />
                  </div>
                </div>

                {/* 2. Admin Credentials */}
                <div style={{ background: "var(--bg3)", padding: "1.25rem", borderRadius: 12, border: "1px solid var(--border)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--g)", marginBottom: "1rem", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 700 }}>
                    <ShieldCheck size={14} /> Admin Credential
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                    <input required placeholder="Admin Full Name *" value={form.fullName} onChange={e => setForm(f => ({...f, fullName: e.target.value}))} style={inputStyle} />
                    <input required type="email" placeholder="Admin Email *" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} style={inputStyle} />
                    <input type="password" placeholder={isEditing ? "New Password (leave blank to keep current)" : "Initial Password *"} required={!isEditing} value={form.password} onChange={e => setForm(f => ({...f, password: e.target.value}))} style={{...inputStyle, gridColumn: "span 2"}} />
                  </div>
                </div>

                {/* 3. Subscription & Services */}
                <div style={{ background: "var(--bg3)", padding: "1.25rem", borderRadius: 12, border: "1px solid var(--border)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--amber)", marginBottom: "1rem", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 700 }}>
                    <Settings size={14} /> Subscription & Limits
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                    <select value={form.plan} onChange={e => setForm(f => ({...f, plan: e.target.value}))} style={{...inputStyle, appearance: "none"}}>
                      <option value="STARTER">Starter Plan</option>
                      <option value="GROWTH">Growth Plan</option>
                      <option value="ENTERPRISE">Enterprise Plan</option>
                    </select>
                    <input type="number" placeholder="User Limit (e.g. 10)" value={form.limit} onChange={e => setForm(f => ({...f, limit: parseInt(e.target.value) || 0}))} style={inputStyle} />
                    <input placeholder="Subscription Specs (e.g. 1 Year SLA)" value={form.subscriptionDetails} onChange={e => setForm(f => ({...f, subscriptionDetails: e.target.value}))} style={{...inputStyle, gridColumn: "span 2"}} />
                  </div>

                  <label style={{ display: "block", fontSize: "0.8rem", color: "var(--muted)", marginBottom: "0.75rem" }}>Provisioned Services:</label>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                    {availableServices.map(service => {
                      const isSelected = form.servicesChosen.includes(service);
                      return (
                        <div key={service} onClick={() => toggleService(service)} style={{
                          padding: "6px 12px", borderRadius: 20, fontSize: "0.75rem", cursor: "pointer", userSelect: "none", transition: "all 0.2s",
                          background: isSelected ? "rgba(0,232,122,0.15)" : "transparent",
                          color: isSelected ? "var(--g)" : "var(--muted)",
                          border: `1px solid ${isSelected ? "rgba(0,232,122,0.3)" : "var(--border)"}`
                        }}>
                          {service}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div style={{ display: "flex", gap: "1rem", marginTop: "0.5rem" }}>
                  <button type="button" onClick={() => setShowForm(false)} style={{ flex: 1, padding: "14px", background: "transparent", border: "1px solid var(--border)", borderRadius: 10, color: "var(--muted)", cursor: "pointer", fontWeight: 600 }}>Cancel</button>
                  <button type="submit" disabled={processing} style={{ flex: 2, padding: "14px", background: "var(--g)", border: "none", borderRadius: 10, color: "var(--bg)", fontWeight: 700, cursor: processing ? "not-allowed" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                    {processing ? <><Loader2 size={16} className="animate-spin" /> Processing...</> : (isEditing ? "Update Client" : "Complete Onboarding")}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
