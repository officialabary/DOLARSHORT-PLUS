"use client";
import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
type Profile = { id: string; display_name: string | null; created_at: string };
export default function AdminPage() {
  const [email, setEmail] = useState("");
  const [users, setUsers] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { window.location.href = "/login"; return; }
      setEmail(user.email || "");
      if (user.email !== "officialabary@gmail.com") { setMsg("Akun ini bukan admin."); setLoading(false); return; }
      const { data, error } = await supabase.from("profiles").select("id, display_name, created_at").order("created_at", { ascending: false });
      if (error) setMsg("Gagal load: " + error.message); else setUsers(data || []);
      setLoading(false);
    })();
  }, []);
  if (loading) return <main style={{ padding: 24 }}>Loading admin...</main>;
  if (msg) return <main style={{ padding: 24 }}><h1>Admin</h1><p>{msg}</p></main>;
  return (
    <main style={{ padding: 24, maxWidth: 800, margin: "0 auto", fontFamily: "sans-serif" }}>
      <h1>AREA ADMIN - AKTIF</h1>
      <p>Login sebagai: <b>{email}</b></p>
      <p>Total user di profiles: <b>{users.length}</b></p>
      <h2>Daftar User</h2>
      {users.map((u) => (<p key={u.id}>{u.display_name || "-"} - {new Date(u.created_at).toLocaleString("id-ID")}</p>))}
      {users.length === 0 && <p>Belum ada user di profiles.</p>}
      <br />
      <button onClick={async () => { await supabase.auth.signOut(); window.location.href = "/login"; }}>Logout</button>
    </main>
  );
}
