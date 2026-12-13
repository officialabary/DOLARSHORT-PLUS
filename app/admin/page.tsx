"use client";
import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);

export default function AdminPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [mode, setMode] = useState<"login" | "forgot" | "otp">("login");
  const [otp, setOtp] = useState("");
  const [newPass, setNewPass] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [videos, setVideos] = useState<any[]>([]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user) { setUser(data.session.user); loadVideos(); }
    });
  }, []);

  async function loadVideos() {
    const { data } = await supabase.from("videos").select("*").order("episode", { ascending: true });
    setVideos(data || []);
  }

  async function handleLogin() {
    if (!email || !password) { setMsg("Isi username / email & password dulu"); return; }
    setLoading(true); setMsg("");
    const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setLoading(false);
    if (error) { setMsg("Login gagal: " + error.message); return; }
    setUser(data.user); loadVideos();
  }

  async function handleForgot() {
    if (!email) { setMsg("Isi email dulu di kolom Username"); return; }
    setLoading(true);
    const { error } = await supabase.auth.signInWithOtp({ email: email.trim(), options: { shouldCreateUser: false } });
    setLoading(false);
    if (error) { setMsg("Gagal kirim OTP: " + error.message); return; }
    setMsg("Kode OTP 6 digit udah dikirim ke email " + email + ". Cek inbox / spam.");
    setMode("otp");
  }

  async function handleVerifyOtp() {
    if (!otp || !newPass) { setMsg("Isi OTP + password baru"); return; }
    setLoading(true);
    const { error } = await supabase.auth.verifyOtp({ email: email.trim(), token: otp.trim(), type: "email" });
    setLoading(false);
    if (error) { setMsg("OTP salah / kadaluarsa: " + error.message); return; }
    const { error: err2 } = await supabase.auth.updateUser({ password: newPass });
    if (err2) { setMsg("Gagal ganti password: " + err2.message); return; }
    setMsg("Password berhasil diganti! Silakan login dengan password baru.");
    setMode("login"); setPassword(""); setOtp(""); setNewPass("");
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setUser(null); setPassword(""); setMsg("");
  }

  if (user) {
    return (
      <div style={{ minHeight: "100vh", background: "#0a0a12", color: "#fff", padding: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div><b>AZKAFAR.TV</b><div style={{ fontSize: 12, color: "#aaa" }}>Login sebagai {user.email}</div></div>
          <button onClick={handleLogout} style={{ background: "#e50914", color: "#fff", border: "none", padding: "8px 14px", borderRadius: 20 }}>Logout</button>
        </div>
        <h2 style={{ marginTop: 20 }}>Daftar Video ({videos.length})</h2>
        <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
          <button onClick={() => window.open("https://dolarshort.vercel.app", "_blank")} style={{ background: "#e50914", color: "#fff", border: "none", padding: "10px 16px", borderRadius: 20, fontWeight: "bold" }}>▶ Lihat Web Utama (DOLARSHORT)</button>
          <button onClick={() => window.open("https://dolarshort-plus.vercel.app", "_blank")} style={{ background: "rgba(255,255,255,0.1)", color: "#fff", border: "1px solid rgba(255,255,255,0.2)", padding: "10px 16px", borderRadius: 20 }}>Lihat Web PLUS</button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {videos.map((v: any) => (
            <div key={v.id} style={{ background: "rgba(255,255,255,0.07)", padding: 12, borderRadius: 12 }}>
              <b>{v.title}</b><div style={{ fontSize: 13, color: "#bbb" }}>{v.drama} • EP {v.episode}</div>
            </div>
          ))}
        </div>
        <p style={{ color: "#888", fontSize: 12, marginTop: 16 }}>Upload video baru tetap lewat Supabase &gt; SQL Editor kayak kemarin.</p>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", backgroundImage: "url(/admin-bg.jpg)", backgroundSize: "cover", backgroundPosition: "center", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div style={{ width: "100%", maxWidth: 400, background: "rgba(0,0,0,0.72)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 20, padding: 24, color: "#fff", boxShadow: "0 20px 60px rgba(0,0,0,0.6)" }}>
        <div style={{ textAlign: "center", marginBottom: 18 }}>
          <div style={{ fontSize: 28, fontWeight: "bold", letterSpacing: 1 }}>AZKAFAR.TV</div>
          <div style={{ fontSize: 11, letterSpacing: 4, color: "#aaa" }}>TV CHANNEL • ADMIN</div>
        </div>

        {mode === "login" && (
          <>
            <label style={{ fontSize: 13, color: "#ccc" }}>Username / Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@email.com" style={{ width: "100%", padding: 12, borderRadius: 12, border: "1px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.1)", color: "#fff", margin: "6px 0 12px", boxSizing: "border-box" }} />
            <label style={{ fontSize: 13, color: "#ccc" }}>Password</label>
            <div style={{ display: "flex", gap: 8, margin: "6px 0 4px" }}>
              <input type={showPass ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" style={{ flex: 1, padding: 12, borderRadius: 12, border: "1px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.1)", color: "#fff", boxSizing: "border-box" }} />
              <button onClick={() => setShowPass(!showPass)} style={{ background: "rgba(255,255,255,0.15)", color: "#fff", border: "none", borderRadius: 12, padding: "0 12px" }}>{showPass ? "🙈" : "👁️"}</button>
            </div>
            <button onClick={() => setMode("forgot")} style={{ background: "none", border: "none", color: "#38bdf8", fontSize: 13, padding: "8px 0", width: "100%", textAlign: "right" }}>Lupa Password?</button>
            <button onClick={handleLogin} disabled={loading} style={{ width: "100%", padding: 13, borderRadius: 12, border: "none", background: "linear-gradient(90deg,#06b6d4,#d946ef)", color: "#fff", fontWeight: "bold", fontSize: 15, marginTop: 8 }}>{loading ? "Memproses..." : "MASUK"}</button>
          </>
        )}

        {mode === "forgot" && (
          <>
            <h3 style={{ margin: "0 0 6px" }}>Lupa Password</h3>
            <p style={{ fontSize: 13, color: "#bbb", margin: "0 0 12px" }}>Masukin email admin, nanti dikirim kode OTP 6 digit.</p>
            <label style={{ fontSize: 13, color: "#ccc" }}>Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@email.com" style={{ width: "100%", padding: 12, borderRadius: 12, border: "1px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.1)", color: "#fff", margin: "6px 0 12px", boxSizing: "border-box" }} />
            <button onClick={handleForgot} disabled={loading} style={{ width: "100%", padding: 13, borderRadius: 12, border: "none", background: "linear-gradient(90deg,#06b6d4,#d946ef)", color: "#fff", fontWeight: "bold" }}>{loading ? "Mengirim..." : "KIRIM KODE OTP"}</button>
            <button onClick={() => setMode("login")} style={{ background: "none", border: "none", color: "#aaa", fontSize: 13, padding: "12px 0 0", width: "100%" }}>← Kembali ke Login</button>
          </>
        )}

        {mode === "otp" && (
          <>
            <h3 style={{ margin: "0 0 6px" }}>Masukkan Kode OTP</h3>
            <p style={{ fontSize: 13, color: "#bbb", margin: "0 0 12px" }}>Kode dikirim ke {email}. Cek inbox / spam.</p>
            <label style={{ fontSize: 13, color: "#ccc" }}>Kode OTP (6 digit)</label>
            <input value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="123456" inputMode="numeric" style={{ width: "100%", padding: 12, borderRadius: 12, border: "1px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.1)", color: "#fff", margin: "6px 0 12px", boxSizing: "border-box", letterSpacing: 4, textAlign: "center", fontSize: 18 }} />
            <label style={{ fontSize: 13, color: "#ccc" }}>Password Baru</label>
            <input type="password" value={newPass} onChange={(e) => setNewPass(e.target.value)} placeholder="Password baru" style={{ width: "100%", padding: 12, borderRadius: 12, border: "1px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.1)", color: "#fff", margin: "6px 0 12px", boxSizing: "border-box" }} />
            <button onClick={handleVerifyOtp} disabled={loading} style={{ width: "100%", padding: 13, borderRadius: 12, border: "none", background: "linear-gradient(90deg,#06b6d4,#d946ef)", color: "#fff", fontWeight: "bold" }}>{loading ? "Memverifikasi..." : "GANTI PASSWORD & MASUK"}</button>
            <button onClick={() => setMode("login")} style={{ background: "none", border: "none", color: "#aaa", fontSize: 13, padding: "12px 0 0", width: "100%" }}>← Kembali ke Login</button>
          </>
        )}

        {msg && <p style={{ background: "rgba(255,255,255,0.1)", padding: 10, borderRadius: 10, fontSize: 13, marginTop: 14 }}>{msg}</p>}
        <p style={{ textAlign: "center", fontSize: 11, color: "#777", marginTop: 16 }}>Hanya Admin AZKAFAR.TV yang bisa masuk</p>
      </div>
    </div>
  );
}
