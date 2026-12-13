"use client";
import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!);
export default function AdminVideos() {
  const [videos, setVideos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    supabase.from("videos").select("*").order("created_at", { ascending: false }).then(({ data }) => {
      if (data) setVideos(data);
      setLoading(false);
    });
  }, []);
  return (
    <main style={{ background: "#000", color: "#fff", minHeight: "100vh", padding: 20, fontFamily: "sans-serif", maxWidth: 600, margin: "0 auto" }}>
      <a href="/admin/upload" style={{ background: "#F97316", color: "#fff", padding: "10px 16px", borderRadius: 20, textDecoration: "none", fontWeight: "bold", display: "inline-block" }}>+ Upload Baru</a>
      <h1 style={{ fontSize: 22, marginTop: 20 }}>📋 Daftar Video ({videos.length})</h1>
      {loading && <p>Memuat...</p>}
      {!loading && videos.length === 0 && <p style={{ color: "#aaa" }}>Belum ada video.</p>}
      {videos.map((v: any) => (
        <div key={v.id} style={{ background: "#111", borderRadius: 14, padding: 14, marginBottom: 12, display: "flex", gap: 12, alignItems: "center" }}>
          <video src={v.video_url} style={{ width: 90, height: 120, objectFit: "cover", borderRadius: 8, background: "#000" }} preload="metadata" />
          <div style={{ flex: 1 }}>
            <b style={{ fontSize: 14 }}>{v.title}</b>
            <p style={{ fontSize: 12, color: "#aaa", margin: "4px 0" }}>{v.drama} • {v.episode}</p>
            <p style={{ fontSize: 12, color: "#888", margin: 0 }}>{v.caption}</p>
            <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
              <a href={`/admin/edit?id=${v.id}`} style={{ background: "#F97316", color: "#fff", padding: "6px 14px", borderRadius: 20, fontSize: 12, fontWeight: "bold", textDecoration: "none" }}>✏️ Edit Judul & Deskripsi</a>
              <a href={`/watch?v=${encodeURIComponent(v.video_url)}&t=${encodeURIComponent(v.title)}`} style={{ background: "#222", color: "#fff", padding: "6px 14px", borderRadius: 20, fontSize: 12, textDecoration: "none" }}>Lihat</a>
            </div>
          </div>
        </div>
      ))}
      <a href="/" style={{ color: "#F97316", textDecoration: "none", display: "block", textAlign: "center", marginTop: 20 }}>← Kembali ke Beranda</a>
    </main>
  );
}
