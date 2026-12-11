"use client";
import { useState } from "react";
import { createClient } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";
export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  async function handleLogin(e: any) {
    e.preventDefault();
    setMsg("Loading...");
    const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) { setMsg(error.message); return; }
    router.push("/admin");
  }
  return (
    <div style={{ maxWidth: 400, margin: "80px auto", padding: 20 }}>
      <h1 style={{ fontSize: 28, fontWeight: "bold", textAlign: "center" }}>Login Admin</h1>
      <p style={{ textAlign: "center", opacity: 0.7 }}>DOLARSHORT-PLUS</p>
      <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 20 }}>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ padding: 12, borderRadius: 8, border: "1px solid #333", background: "#111", color: "#fff" }} />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ padding: 12, borderRadius: 8, border: "1px solid #333", background: "#111", color: "#fff" }} />
        <button type="submit" style={{ padding: 12, borderRadius: 8, background: "#22c55e", color: "#000", fontWeight: "bold" }}>Login</button>
      </form>
      {msg && <p style={{ marginTop: 12, textAlign: "center" }}>{msg}</p>}
    </div>
  );
}
