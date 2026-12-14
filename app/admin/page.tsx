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
  const [uploadingThumb, setUploadingThumb] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [videos, setVideos] = useState<any[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [editId, setEditId] = useState<any>(null);
  const [form, setForm] = useState({ title: "", drama: "Drama 1", episode: "", video_url: "", thumbnail_url: "" });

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
    if (!email) { setMsg("Isi email dulu"); return; }
    setLoading(true);
    const { error } = await supabase.auth.signInWithOtp({ email: email.trim(), options: { shouldCreateUser: false } });
    setLoading(false);
    if (error) { setMsg("Gagal kirim OTP: " + error.message); return; }
    setMsg("Kode OTP udah dikirim ke " + email);
    setMode("otp");
  }

  async function handleVerifyOtp() {
    if (!otp || !newPass) { setMsg("Isi OTP + password baru"); return; }
    setLoading(true);
    const { error } = await supabase.auth.verifyOtp({ email: email.trim(), token: otp.trim(), type: "email" });
    setLoading(false);
    if (error) { setMsg("OTP salah: " + error.message); return; }
    const { error: err2 } = await supabase.auth.updateUser({ password: newPass });
    if (err2) { setMsg("Gagal ganti password: " + err2.message); return; }
    setMsg("Password berhasil diganti! Silakan login.");
    setMode("login"); setPassword(""); setOtp(""); setNewPass("");
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setUser(null); setPassword(""); setMsg("");
  }

  function startAdd() {
    setForm({ title: "", drama: "Drama 1", episode: "", video_url: "", thumbnail_url: "" });
    setEditId(null); setShowAdd(true);
  }

  function startEdit(v: any) {
    setForm({ title: v.title || "", drama: v.drama || "Drama 1", episode: String(v.episode || ""), video_url: v.video_url || v.url || "", thumbnail_url: v.thumbnail_url || v.thumbnail || "" });
    setEditId(v.id); setShowAdd(true);
  }

  // UPLOAD THUMBNAIL DARI GALERI
  async function handleThumbFile(e: any) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingThumb(true);
    const fileName = `thumb-${Date.now()}-${file.name}`;
    const { error } = await supabase.storage.from("thumbnails").upload(fileName, file);
    if (error) { alert("Gagal upload foto: " + error.message + "\n\nPastikan di Supabase udah bikin Bucket namanya 'thumbnails' dan Public."); setUploadingThumb(false); return; }
    const { data } = supabase.storage.from("thumbnails").getPublicUrl(fileName);
    setForm({ ...form, thumbnail_url: data.publicUrl });
    setUploadingThumb(false);
  }

  // UPLOAD VIDEO DARI HP
  async function handleVideoFile(e: any) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingVideo(true);
    const fileName = `video-${Date.now()}-${file.name}`;
    const { error } = await supabase.storage.from("videos").upload(fileName, file);
    if (error) { alert("Gagal upload video: " + error.message + "\n\nPastikan di Supabase udah bikin Bucket namanya 'videos' dan Public."); setUploadingVideo(false); return; }
    const { data } = supabase.storage.from("videos").getPublicUrl(fileName);
    setForm({ ...form, video_url: data.publicUrl });
    setUploadingVideo(false);
  }

  async function handleSave() {
    if (!form.title || !form.episode || !form.video_url) { alert("Isi Judul, Episode, dan Video!"); return; }
    setLoading(true);
    const payload = { title: form.title, drama: form.drama, episode: parseInt(form.episode), video_url: form.video_url, thumbnail_url: form.thumbnail_url };
    let error = null;
    if (editId) {
      const res = await supabase.from("videos").update(payload).eq("id", editId);
      error = res.error;
    } else {
      const res = await supabase.from("videos").insert([payload]);
      error = res.error;
    }
    setLoading(false);
    if (error) { alert("Gagal simpan: " + error.message); return; }
    setShowAdd(false); setEditId(null); loadVideos();
  }

  async function handleDelete(id: any, title: string) {
    if (!confirm("Yakin mau hapus video: " + title + " ?")) return;
    const { error } = await supabase.from("videos").delete().eq("id", id);
    if (error) { alert("Gagal hapus: " + error.message); return; }
    loadVideos();
  }

  if (user) {
    return (
      <div style={{ minHeight: "100vh", background: "#0a0a12", color: "#fff", padding: 16, paddingBottom: 40 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div><b>AZKAFAR.TV</b><div style={{ fontSize: 12, color: "#aaa" }}>Login sebagai {user.email}</div></div>
          <button onClick={handleLogout} style={{ background: "#e50914", color: "#fff", border: "none", padding: "8px 14px", borderRadius: 20 }}>Logout</button>
        </div>

        <h2 style={{ marginTop: 20 }}>Daftar Video ({videos.length})</h2>
        <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
          <button onClick={() => window.location.href = "/"} style={{ background: "#e50914", color: "#fff", border: "none", padding: "10px 16px", borderRadius: 20, fontWeight: "bold" }}>← Lihat Web Utama</button>
          <button onClick={startAdd} style={{ background: "#06b6d4", color: "#fff", border: "none", padding: "10px 16px", borderRadius: 20, fontWeight: "bold" }}>✏️ Edit Halaman Video</button>
        </div>

        {showAdd && (
          <div style={{ background: "rgba(255,255,255,0.08)", padding: 16, borderRadius: 16, marginBottom: 16 }}>
            <b>{editId ? "Edit Video" : "Edit Halaman Video - Tambah Baru"}</b>
            <label style={{ display: "block", fontSize: 12, color: "#bbb", marginTop: 12 }}>Judul Video</label>
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Di Hina Mantan Di Balas Takdir" style={{ width: "100%", padding: 10, borderRadius: 10, border: "1px solid #333", background: "#111", color: "#fff", marginTop: 4, boxSizing: "border-box" }} />
            <label style={{ display: "block", fontSize: 12, color: "#bbb", marginTop: 10 }}>Drama</label>
            <input value={form.drama} onChange={(e) => setForm({ ...form, drama: e.target.value })} placeholder="Drama 1" style={{ width: "100%", padding: 10, borderRadius: 10, border: "1px solid #333", background: "#111", color: "#fff", marginTop: 4, boxSizing: "border-box" }} />
            <label style={{ display: "block", fontSize: 12, color: "#bbb", marginTop: 10 }}>Episode (angka aja - buat urutan rapi)</label>
            <input value={form.episode} onChange={(e) => setForm({ ...form, episode: e.target.value })} placeholder="1" inputMode="numeric" style={{ width: "100%", padding: 10, borderRadius: 10, border: "1px solid #333", background: "#111", color: "#fff", marginTop: 4, boxSizing: "border-box" }} />

            <label style={{ display: "block", fontSize: 12, color: "#bbb", marginTop: 10 }}>Video</label>
            <label style={{ display: "block", background: "#222", padding: 12, borderRadius: 10, textAlign: "center", marginTop: 4, cursor: "pointer" }}>
              {uploadingVideo ? "⏳ Mengupload Video..." : form.video_url ? "✅ Video Terpilih - Klik untuk Ganti" : "📁 Pilih Video dari HP / Galeri"}
              <input type="file" accept="video/*" onChange={handleVideoFile} style={{ display: "none" }} />
            </label>
            <input value={form.video_url} onChange={(e) => setForm({ ...form, video_url: e.target.value })} placeholder="Atau paste link https://..." style={{ width: "100%", padding: 10, borderRadius: 10, border: "1px solid #333", background: "#111", color: "#fff", marginTop: 6, boxSizing: "border-box" }} />

            <label style={{ display: "block", fontSize: 12, color: "#bbb", marginTop: 12 }}>Thumbnail / Cover</label>
            {form.thumbnail_url && <img src={form.thumbnail_url} style={{ width: "100%", height: 180, objectFit: "cover", borderRadius: 12, marginTop: 6 }} />}
            <label style={{ display: "block", background: "#f59e0b", color: "#000", padding: 12, borderRadius: 10, textAlign: "center", marginTop: 6, cursor: "pointer", fontWeight: "bold" }}>
              {uploadingThumb ? "⏳ Mengupload Foto..." : "📷 Pilih Foto dari Galeri untuk Thumbnail"}
              <input type="file" accept="image/*" onChange={handleThumbFile} style={{ display: "none" }} />
            </label>
            <input value={form.thumbnail_url} onChange={(e) => setForm({ ...form, thumbnail_url: e.target.value })} placeholder="Atau paste link foto https://..." style={{ width: "100%", padding: 10, borderRadius: 10, border: "1px solid #333", background: "#111", color: "#fff", marginTop: 6, boxSizing: "border-box" }} />

            <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
              <button onClick={handleSave} disabled={loading} style={{ flex: 1, background: "#06b6d4", color: "#fff", border: "none", padding: 12, borderRadius: 12, fontWeight: "bold" }}>{loading ? "Menyimpan..." : "SIMPAN"}</button>
              <button onClick={() => setShowAdd(false)} style={{ flex: 1, background: "#333", color: "#fff", border: "none", padding: 12, borderRadius: 12 }}>Batal</button>
            </div>
          </div>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {videos.map((v: any) => (
            <div key={v.id} style={{ background: "rgba(255,255,255,0.07)", padding: 12, borderRadius: 12, display: "flex", gap: 12 }}>
              {v.thumbnail_url ? <img src={v.thumbnail_url} style={{ width: 90, height: 120, objectFit: "cover", borderRadius: 10 }} /> : <div style={{ width: 90, height: 120, background: "#222", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>🎬</div>}
              <div style={{ flex: 1 }}>
                <b>{v.title}</b><div style={{ fontSize: 13, color: "#bbb" }}>{v.drama} • EP {v.episode}</div>
                <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                  <button onClick={() => startEdit(v)} style={{ flex: 1, background: "#f59e0b", color: "#000", border: "none", padding: "8px 0", borderRadius: 10, fontWeight: "bold" }}>✏️ Edit</button>
                  <button onClick={() => handleDelete(v.id, v.title)} style={{ flex: 1, background: "#e50914", color: "#fff", border: "none", padding: "8px 0", borderRadius: 10, fontWeight: "bold" }}>🗑️ Hapus</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", backgroundImage: "url(/bg.jpg)", backgroundSize: "cover", backgroundPosition: "center", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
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
            <p style={{ fontSize: 13, color: "#bbb", margin: "0 0 12px" }}>Kode dikirim ke {email}.</p>
            <label style={{ fontSize: 13, color: "#ccc" }}>Kode OTP (6 digit)</label>
            <input value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="123456" inputMode="numeric" style={{ width: "100%", padding: 12, borderRadius: 12, border: "1px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.1)", color: "#fff", margin: "6px 0 12px", boxSizing: "border-box", letterSpacing: 4, textAlign: "center", fontSize: 18 }} />
            <label style={{ fontSize: 13, color: "#ccc" }}>Password Baru</label>
            <input type="password" value={newPass} onChange={(e) => setNewPass(e.target.value)} placeholder="Password baru" style={{ width: "100%", padding: 12, borderRadius: 12, border: "1px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.1)", color: "#fff", margin: "6px 0 12px", boxSizing: "border-box" }} />
            <button onClick={handleVerifyOtp} disabled={loading} style={{ width: "100%", padding: 13, borderRadius: 12, border: "none", background: "linear-gradient(90deg,#06b6d4,#d946ef)", color: "#fff", fontWeight: "bold" }}>{loading ? "Memverifikasi..." : "GANTI PASSWORD & MASUK"}</button>
            <button onClick={() => setMode("login")} style={{ background: "none", border: "none", color: "#aaa", fontSize: 13, padding: "12px 0 0", width: "100%" }}>← Kembali ke Login</button>
          </>
        )}
        {msg && <p style={{ background: "rgba(255,255,255,0.1)", padding: 10, borderRadius: 10, fontSize: 13, marginTop: 14 }}>{msg}</p>}
      </div>
    </div>
  );
}
