"use client";
import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!);

function EditForm() {
  const params = useSearchParams();
  const router = useRouter();
  const id = params.get("id");
  const [title, setTitle] = useState("");
  const [drama, setDrama] = useState("");
  const [episode, setEpisode] = useState("");
  const [caption, setCaption] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    supabase.from("videos").select("*").eq("id", id).single().then(({ data }) => {
      if (data) {
        setTitle(data.title || "");
        setDrama(data.drama || "");
        setEpisode(data.episode || "");
        setCaption(data.caption || "");
      }
      setLoading(false);
    });
  }, [id]);

  async function save() {
    setMsg("Menyimpan...");
    const { error } = await supabase.from("videos").update({ title, drama, episode, caption }).eq("id", id);
    if (error) setMsg("Gagal: " + error.message);
    else {
      setMsg("✅ BERHASIL DIUPDATE!");
      setTimeout(() => router.push("/"), 1000);
    }
  }

  async function hapus() {
    if (!confirm("Yakin hapus video ini?")) return;
    await supabase.from("videos").delete().eq("id", id);
    router.push("/");
  }

  if (loading) return <p style={{ color: "#fff", padding: 20 }}>Memuat...</p>;
  if (!id) return <p style={{ color: "#fff", padding: 20 }}>Tidak ada ID video. Buka dari Daftar Video.</p>;

  const input = { width: "100%", padding: 12, borderRadius: 10, border: "1px solid #333", background: "#111", color: "#fff", marginBottom: 12, boxSizing: "border-box" as const };

  return (
    <main style={{ background: "#000", color: "#fff", minHeight: "100vh", padding: 20, fontFamily: "sans-serif", maxWidth: 500, margin: "0 auto" }}>
      <a href="/admin/videos" style={{ color: "#F97316", textDecoration: "none" }}>← Kembali ke Daftar</a>
      <h1 style={{ fontSize: 22 }}>✏️ Edit Video</h1>
      <label>Judul Video</label>
      <input style={input} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Judul Video" />
      <label>Nama Drama</label>
      <input style={input} value={drama} onChange={(e) => setDrama(e.target.value)} placeholder="Nama Drama" />
      <label>Episode</label>
      <input style={input} value={episode} onChange={(e) => setEpisode(e.target.value)} placeholder="EP 1" />
      <label>Deskripsi / Caption</label>
      <textarea style={{ ...input, minHeight: 100 }} value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Deskripsi video..." />
      <button onClick={save} style={{ width: "100%", background: "#F97316", color: "#fff", border: "none", padding: 14, borderRadius: 12, fontWeight: "bold", fontSize: 16 }}>💾 SIMPAN PERUBAHAN</button>
      <button onClick={hapus} style={{ width: "100%", background: "#333", color: "#ff5555", border: "none", padding: 12, borderRadius: 12, marginTop: 10, fontWeight: "bold" }}>🗑️ Hapus Video Ini</button>
      {msg && <p style={{ marginTop: 12, textAlign: "center" }}>{msg}</p>}
    </main>
  );
}

export default function EditPage() {
  return <Suspense><EditForm /></Suspense>;
        }
