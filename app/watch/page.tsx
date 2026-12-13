"use client";
import { useEffect, useRef, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);

type Video = { id: string; title: string; description: string; video_url: string; thumbnail_url: string; series: string; episode: number };

export default function WatchPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const id = searchParams.get("v") || "";
  const [video, setVideo] = useState<Video | null>(null);
  const [episodes, setEpisodes] = useState<Video[]>([]);
  const [status, setStatus] = useState("Loading...");
  const [showAd, setShowAd] = useState(false);
  const [countdown, setCountdown] = useState(15);
  const [pendingEp, setPendingEp] = useState<Video | null>(null);
  const [canPlay, setCanPlay] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => { loadVideo(); }, [id]);

  async function loadVideo() {
    if (!id) { setStatus("ID kosong"); return; }
    // Kalau yang dikirim link langsung, langsung putar tanpa cari di database
    if (id.startsWith("http")) {
      setVideo({ id: id, title: "Video", description: "", video_url: id, thumbnail_url: "", series: "", episode: 0 });
      setStatus(""); setCanPlay(true);
      loadEpisodes(""); return;
    }
    const { data, error } = await supabase.from("videos").select("*").order("episode", { ascending: true });
    if (error) { setStatus("Error: " + error.message); return; }
    const mapped = (data || []).map((r: any) => ({ id: String(r.id), title: r.title || "Video", description: r.description || "", video_url: r.video_url || r.file_url || "", thumbnail_url: r.thumbnail_url || "", series: r.series || "", episode: Number(r.episode) || 0 }));
    const found = mapped.find((v) => v.id === String(id) || v.video_url === id);
    if (!found) { setStatus(`Video tidak ditemukan. ID: ${id} | Total: ${mapped.length}`); return; }
    setVideo(found); setStatus(""); setCanPlay(true);
    loadEpisodes(found.series, mapped);
  }

  async function loadEpisodes(series?: string, preloaded?: Video[]) {
    let list = preloaded;
    if (!list) {
      const { data } = await supabase.from("videos").select("*").order("episode", { ascending: true });
      list = (data || []).map((r: any) => ({ id: String(r.id), title: r.title || "Video", description: r.description || "", video_url: r.video_url || r.file_url || "", thumbnail_url: r.thumbnail_url || "", series: r.series || "", episode: Number(r.episode) || 0 }));
    }
    if (series) list = list.filter((v) => v.series === series);
    setEpisodes(list);
  }

  function clickEp(ep: Video) {
    if (ep.id === id) return;
    setPendingEp(ep); setShowAd(true); setCountdown(15);
    const timer = setInterval(() => { setCountdown((c) => { if (c <= 1) { clearInterval(timer); return 0; } return c - 1; }); }, 1000);
  }

  function lanjut() { if (!pendingEp) return; setShowAd(false); router.push(`/watch?v=${pendingEp.id}`); }

  if (status) return <div style={{ padding: 20, color: "#fff", background: "#000", minHeight: "100vh" }}>{status}</div>;

  return (
    <div style={{ background: "#000", color: "#fff", minHeight: "100vh", padding: 16 }}>
      <button onClick={() => router.push("/")} style={{ marginBottom: 12 }}>← Kembali</button>
      <h1>{video?.title}</h1>
      {video && <video ref={videoRef} src={video.video_url} controls autoPlay playsInline style={{ width: "100%", maxHeight: "70vh", background: "#000" }} />}
      <p>{video?.description}</p>
      <h3 style={{ marginTop: 20 }}>Episode Lain</h3>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        {episodes.map((ep) => (
          <button key={ep.id} onClick={() => clickEp(ep)} style={{ background: ep.id === id ? "#e50914" : "#222", color: "#fff", padding: "10px 14px", borderRadius: 8, border: "none" }}>
            EP {ep.episode || ep.title}
          </button>
        ))}
      </div>
      {showAd && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.95)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", zIndex: 99 }}>
          <p>IKLAN</p>
          <p style={{ fontSize: 48 }}>{countdown}</p>
          <p>Tunggu {countdown} detik...</p>
          {countdown === 0 && <button onClick={lanjut} style={{ background: "#e50914", color: "#fff", padding: "12px 24px", borderRadius: 8, border: "none", fontSize: 18 }}>Lanjut →</button>}
        </div>
      )}
    </div>
  );
}
