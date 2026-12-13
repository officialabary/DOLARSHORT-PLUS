"use client";
import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!);

export default function Home() {
  const [videos, setVideos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from("videos").select("*").order("created_at", { ascending: false });
      if (data) setVideos(data);
      setLoading(false);
    }
    load();
  }, []);

  const featured = videos[0];

  return (
    <main style={{ background: "#000", color: "#fff", minHeight: "100vh", fontFamily: "sans-serif", paddingBottom: 40 }}>
      <header style={{ display: "flex", justifyContent: "space-between", padding: "16px 20px", alignItems: "center" }}>
        <b style={{ fontSize: 22 }}>DOLAR<span style={{ color: "#F97316" }}>SHORT</span></b>
        <a href="/admin/upload" style={{ background: "#F97316", color: "#fff", padding: "8px 14px", borderRadius: 20, textDecoration: "none", fontSize: 13, fontWeight: "bold" }}>+ Upload</a>
      </header>

      {featured ? (
        <a href={`/watch?v=${encodeURIComponent(featured.video_url)}&t=${encodeURIComponent(featured.title)}&drama=${encodeURIComponent(featured.drama || "")}&ep=${encodeURIComponent(featured.episode || "")}&caption=${encodeURIComponent(featured.caption || "")}`} style={{ textDecoration: "none", color: "#fff" }}>
          <div style={{ margin: "0 16px", borderRadius: 16, overflow: "hidden", background: "#111" }}>
            <video src={featured.video_url} controls style={{ width: "100%", aspectRatio: "16/9", background: "#000" }} />
            <div style={{ padding: 14 }}>
              <div style={{ background: "#F97316", display: "inline-block", padding: "4px 10px", borderRadius: 20, fontSize: 12, fontWeight: "bold" }}>FEATURED</div>
              <h2 style={{ margin: "10px 0 4px" }}>{featured.title}</h2>
              <p style={{ color: "#aaa", margin: 0 }}>{featured.drama} • {featured.episode}</p>
              <p style={{ color: "#F97316", fontWeight: "bold", marginTop: 10 }}>▶ Tonton Sekarang</p>
            </div>
          </div>
        </a>
      ) : (
        <div style={{ margin: "0 16px", padding: 30, background: "#111", borderRadius: 16, textAlign: "center", color: "#aaa" }}>
          {loading ? "Memuat video..." : "Belum ada video. Upload dulu di /admin/upload"}
        </div>
      )}

      <h3 style={{ padding: "20px 16px 10px" }}>🔥 Trending Now</h3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, padding: "0 16px" }}>
        {videos.map((v: any) => (
          <a key={v.id} href={`/watch?v=${encodeURIComponent(v.video_url)}&t=${encodeURIComponent(v.title)}&drama=${encodeURIComponent(v.drama || "")}&ep=${encodeURIComponent(v.episode || "")}&caption=${encodeURIComponent(v.caption || "")}`} style={{ textDecoration: "none", color: "#fff" }}>
            <div style={{ background: "#111", borderRadius: 12, overflow: "hidden" }}>
              <video src={v.video_url} style={{ width: "100%", aspectRatio: "9/16", objectFit: "cover", background: "#000" }} preload="metadata" />
              <div style={{ padding: 8 }}>
                <p style={{ fontSize: 12, fontWeight: "bold", margin: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{v.title}</p>
                <p style={{ fontSize: 11, color: "#aaa", margin: "4px 0 0" }}>{v.drama} • {v.episode}</p>
              </div>
            </div>
          </a>
        ))}
      </div>
    </main>
  );
}
