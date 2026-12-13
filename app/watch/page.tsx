"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);

type Video = { id: string; title: string; description: string; video_url: string; thumbnail_url: string; series: string; episode: number };

function WatchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const id = searchParams.get("v") || "";
  const [video, setVideo] = useState<Video | null>(null);
  const [episodes, setEpisodes] = useState<Video[]>([]);
  const [status, setStatus] = useState("Loading...");
  const [showAd, setShowAd] = useState(false);
  const [countdown, setCountdown] = useState(15);
  const [pendingEp, setPendingEp] = useState<Video | null>(null);

  useEffect(() => { loadVideo(); }, [id]);

  // Load Native Banner Adsterra pas iklan muncul
  useEffect(() => {
    if (!showAd) return;
    const s = document.createElement("script");
    s.async = true; s.setAttribute("data-cfasync", "false");
    s.src = "https://candidlymystified.com/bd13c5d76ea8e5a01a7c9d1b0a1e2f3a/invoke.js";
    document.getElementById("adsterra-native-box")?.appendChild(s);
    return () => { s.remove(); };
  }, [showAd]);

  async function loadVideo() {
    if (!id) { setStatus("ID kosong"); return; }
    const { data, error } = await supabase.from("videos").select("*").order("episode", { ascending: true });
    if (error) { setStatus("Error: " + error.message); return; }
    const mapped = (data || []).map((r: any) => ({ id: String(r.id), title: r.title || "Video", description: r.description || "", video_url: r.video_url || r.file_url || "", thumbnail_url: r.thumbnail_url || "", series: r.series || "", episode: Number(r.episode) || 0 }));
    setEpisodes(mapped);
    if (id.startsWith("http")) {
      const byUrl = mapped.find((v) => v.video_url === id);
      if (byUrl) { setVideo(byUrl); setStatus(""); if (byUrl.series) setEpisodes(mapped.filter((v) => v.series === byUrl.series)); }
      else { setVideo({ id: id, title: "Video", description: "", video_url: id, thumbnail_url: "", series: "", episode: 0 }); setStatus(""); }
      return;
    }
    const found = mapped.find((v) => v.id === String(id) || v.video_url === id);
    if (!found) { setStatus(`Video tidak ditemukan. ID: ${id} | Total: ${mapped.length}`); return; }
    setVideo(found); setStatus("");
    if (found.series) setEpisodes(mapped.filter((v) => v.series === found.series));
  }

  function clickEp(ep: Video) {
    if (ep.id === id || ep.video_url === id) return;
    setPendingEp(ep); setShowAd(true); setCountdown(15);
    const timer = setInterval(() => { setCountdown((c) => { if (c <= 1) { clearInterval(timer); return 0; } return c - 1; }); }, 1000);
  }

  function lanjut() { if (!pendingEp) return; setShowAd(false); router.push(`/watch?v=${pendingEp.id}`); }

  if (status) return <div style={{ padding: 20, color: "#fff", background: "#000", minHeight: "100vh" }}>{status}</div>;

  return (
    <div style={{ background: "#000", color: "#fff", minHeight: "100vh", padding: 16 }}>
      <button onClick={() => router.push("/")} style={{ marginBottom: 12 }}>← Kembali</button>
      <h1>{video?.title}</h1>
      {video && <video src={video.video_url} controls autoPlay playsInline style={{ width: "100%", maxHeight: "70vh", background: "#000" }} />}
      <p>{video?.description}</p>
      <h3 style={{ marginTop: 20 }}>Episode Lain</h3>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        {episodes.map((ep) => (
          <button key={ep.id} onClick={() => clickEp(ep)} style={{ background: (ep.id === id || ep.video_url === id) ? "#e50914" : "#222", color: "#fff", padding: "10px 14px", borderRadius: 8, border: "none" }}>
            EP {ep.episode || ep.title}
          </button>
        ))}
      </div>
      {showAd && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.95)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", zIndex: 99, padding: 16, textAlign: "center" }}>
          <p style={{ color: "#aaa", fontSize: 12 }}>IKLAN - ADSTERRA</p>
          <div id="adsterra-native-box" style={{ width: "100%", maxWidth: 400, minHeight: 250, background: "#111", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
            <div id="container-bd13c5d76ea8e5a01a7c9d1b0a1e2f3a"></div>
          </div>
          <p style={{ fontSize: 48, margin: "12px 0 0" }}>{countdown}</p>
          <p>Tunggu {countdown} detik... Tutup tab iklan yang kebuka kalo ada.</p>
          {countdown === 0 && <button onClick={lanjut} style={{ background: "#e50914", color: "#fff", padding: "12px 24px", borderRadius: 8, border: "none", fontSize: 18 }}>Lanjut →</button>}
        </div>
      )}
    </div>
  );
}

export default function WatchPage() {
  return <Suspense fallback={<div style={{ padding: 20, background: "#000", color: "#fff" }}>Loading...</div>}><WatchContent /></Suspense>;
}
