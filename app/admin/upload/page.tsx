"use client";
import { useState } from "react";
import { createClient } from "@supabase/supabase-js";
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!);

export default function UploadPage() {
  const [title, setTitle] = useState("");
  const [drama, setDrama] = useState("");
  const [episode, setEpisode] = useState("EP 1");
  const [caption, setCaption] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function upload() {
    if (!file || !title) { setMsg("Judul + video wajib diisi"); return; }
    setLoading(true); setMsg("Uploading...");
    const name = Date.now() + "-" + file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
    const { error: upErr } = await supabase.storage.from("videos").upload(name, file);
    if (upErr) { setMsg("Gagal upload: " + upErr.message); setLoading(false); return; }
    const { data } = supabase.storage.from("videos").getPublicUrl(name);
    const { error: dbErr } = await supabase.from("videos").insert({ title, drama, episode, caption, video_url: data.publicUrl, likes: 0 });
    if (dbErr) setMsg("Gagal simpan: " + dbErr.message);
    else { setMsg("BERHASIL UPLOAD!"); setTitle(""); setDrama(""); setCaption(""); setFile(null); }
    setLoading(false);
  }

  const inputStyle = { width: "100%", padding: 12, marginBottom: 12, borderRadius: 8, border: "1px solid #333", background: "#111", color: "#fff" } as const;

  return (
    <main style={{ padding: 24, maxWidth: 600, margin: "0 auto", fontFamily: "sans-serif", background: "#000", color: "#fff", minHeight: "100vh" }}>
      <h1>UPLOAD DRAMA</h1>
      <p>Judul Video</p>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Contoh: EP 1" style={inputStyle} />
      <p>Nama Drama</p>
      <input value={drama} onChange={e => setDrama(e.target.value)} placeholder="Contoh: Drama 1" style={inputStyle} />
      <p>Episode</p>
      <input value={episode} onChange={e => setEpisode(e.target.value)} placeholder="EP 1" style={inputStyle} />
      <p>Caption</p>
      <textarea value={caption} onChange={e => setCaption(e.target.value)} placeholder="Cerita singkat..." style={inputStyle} />
      <p>Pilih Video (MP4)</p>
      <input type="file" accept="video/*" onChange={e => setFile(e.target.files?.[0] || null)} style={{ marginBottom: 16, color: "#fff" }} />
      <br />
      <button onClick={upload} disabled={loading} style={{ padding: "12px 20px", background: "#f97316", color: "#fff", border: "none", borderRadius: 8, fontWeight: "bold", width: "100%" }}>
        {loading ? "Uploading..." : "UPLOAD VIDEO"}
      </button>
      <p>{msg}</p>
      <br /><a href="/admin" style={{ color: "#f97316" }}>← Balik ke Admin</a>
    </main>
  );
      }
