"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";

import api from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/auth/login", { email, password });
      const data = res.data;

      // Store JWT
      localStorage.setItem("mx_token", data.data.accessToken);
      localStorage.setItem("mx_user", JSON.stringify({
        email: data.data.email,
        fullName: data.data.fullName,
        role: data.data.role,
        tenantName: data.data.tenantName,
      }));
      toast.success("Welcome back!");
      router.push("/portal/dashboard");
    } catch (err: any) {
      toast.error(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "12px 44px 12px 16px",
    background: "var(--bg3)", border: "1px solid var(--border)",
    borderRadius: 8, color: "var(--text)",
    fontFamily: "var(--font-b)", fontSize: "0.95rem",
    outline: "none", transition: "border-color 0.2s",
    boxSizing: "border-box",
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem", position: "relative", zIndex: 1 }}>
      {/* Glow */}
      <div style={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,232,122,0.08), transparent 70%)", filter: "blur(60px)", top: "30%", left: "50%", transform: "translateX(-50%)", pointerEvents: "none" }} />

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        style={{ width: "100%", maxWidth: 420 }}
      >
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: "linear-gradient(135deg, var(--g), var(--cyan))", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--bg)", fontSize: "0.9rem" }}>MX</div>
            <span style={{ fontFamily: "var(--font-h)", fontSize: "1.4rem", fontWeight: 800, color: "var(--text)" }}>Monitronix<span style={{ color: "var(--g)" }}>.</span></span>
          </Link>
          <p style={{ color: "var(--muted)", fontSize: "0.875rem", marginTop: "0.75rem" }}>Sign in to your SRE portal</p>
        </div>

        {/* Form Card */}
        <div style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 14, padding: "2rem" }}>
          <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>

            {/* Email */}
            <div>
              <label style={{ display: "block", fontSize: "0.8rem", color: "var(--muted)", marginBottom: "0.5rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.08em" }}>Email</label>
              <input
                type="email" required value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@company.com"
                style={inputStyle}
                onFocus={e => (e.target.style.borderColor = "var(--g)")}
                onBlur={e => (e.target.style.borderColor = "var(--border)")}
              />
            </div>

            {/* Password with toggle */}
            <div>
              <label style={{ display: "block", fontSize: "0.8rem", color: "var(--muted)", marginBottom: "0.5rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.08em" }}>Password</label>
              <div style={{ position: "relative" }}>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  style={inputStyle}
                  onFocus={e => (e.target.style.borderColor = "var(--g)")}
                  onBlur={e => (e.target.style.borderColor = "var(--border)")}
                />
                {/* Eye toggle button */}
                <button
                  type="button"
                  onClick={() => setShowPassword(prev => !prev)}
                  style={{
                    position: "absolute",
                    right: 12,
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "var(--muted)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 4,
                    borderRadius: 4,
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = "var(--g)")}
                  onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  <motion.span
                    key={showPassword ? "eye-off" : "eye"}
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.15 }}
                    style={{ display: "flex" }}
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </motion.span>
                </button>
              </div>
            </div>

            <motion.button
              type="submit" disabled={loading}
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              style={{ width: "100%", padding: "13px", background: loading ? "rgba(0,232,122,0.5)" : "var(--g)", color: "var(--bg)", border: "none", borderRadius: 8, fontFamily: "var(--font-b)", fontWeight: 700, fontSize: "0.95rem", cursor: loading ? "not-allowed" : "pointer" }}
            >
              {loading ? "Signing in…" : "Sign In →"}
            </motion.button>
          </form>

          {/* Demo credentials hint */}
          {/* <div style={{ marginTop: "1.5rem", padding: "0.75rem", background: "rgba(0,207,255,0.06)", border: "1px solid rgba(0,207,255,0.15)", borderRadius: 8 }}> */}
          {/* <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--cyan)", marginBottom: "0.4rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>Demo Credentials</div> */}
          {/* <div style={{ fontSize: "0.78rem", color: "var(--muted)" }}>Admin: <span style={{ color: "var(--text)" }}>admin@mavision.in</span> / <span style={{ color: "var(--text)" }}>Admin@123</span></div> */}
          {/* <div style={{ fontSize: "0.78rem", color: "var(--muted)", marginTop: 2 }}>Client: <span style={{ color: "var(--text)" }}>client@placibo.io</span> / <span style={{ color: "var(--text)" }}>Client@123</span></div> */}
          {/* </div> */}
        </div>

        <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
          <Link href="/" style={{ fontSize: "0.83rem", color: "var(--muted)", textDecoration: "none" }}>
            ← Back to Monitronix
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
