"use client";
import { Suspense, useEffect, useState, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
const AD_LINK = "https://asiafilm.org/4/bdbc5525d9985fb792fb7b3b7c6d2edf";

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
  const timerRef = useRef<any>(null);

  useEffect(() => { loadVideo(); }, [id]);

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

  function startAd(nextEp: Video) {
    window.open(AD_LINK, "_blank");
    setPendingEp(nextEp); setShowAd(true); setCountdown(15);
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) { clearInterval(timerRef.current); return 0; }
        return c - 1;
      });
    }, 1000);
  }

  function clickEp(ep: Video) {
    if (ep.id === id || ep.video_url === id) return;
    startAd(ep);
  }

  // INI YANG BARU: VIDEO ABIS -> OTOMATIS IKLAN -> EPISODE BERIKUTNYA
  function handleEnded() {
    if (!video) return;
    const idx = episodes.findIndex((ep) => ep.id === video.id || ep.video_url === video.video_url);
    const nextEp = episodes[idx + 1];
    if (!nextEp) return;
    startAd(nextEp);
  }

  function lanjut() { if (!pendingEp) return; setShowAd(false); router.push(`/watch?v=${pendingEp.id}`); }

  if (status) return <div style={{ padding: 20, color: "#fff", background: "transparent", minHeight: "100vh" }}>{status}</div>;
  const isActive = (ep: Video) => ep.id === id || ep.video_url === id;

  return (
    <div style={{ background: "transparent", color: "#fff", minHeight: "100vh", padding: 16 }}>
      <button onClick={() => router.push("/")} style={{ marginBottom: 12 }}>← Kembali</button>
      <h1>{video?.title}</h1>
      {video && <video src={video.video_url} controls autoPlay playsInline onEnded={handleEnded} style={{ width: "100%", maxHeight: "70vh", background: "#000", borderRadius: 12 }} />}
      <p>{video?.description}</p>
      <h3 style={{ marginTop: 20 }}>Episode Lain</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {episodes.map((ep, idx) => (
          <button key={ep.id} onClick={() => clickEp(ep)} style={{ display: "flex", gap: 12, alignItems: "center", textAlign: "left", background: isActive(ep) ? "#e50914" : "rgba(255,255,255,0.08)", color: "#fff", padding: 10, borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)", width: "100%" }}>
            <div style={{ width: 110, height: 150, flexShrink: 0, background: "#333", borderRadius: 8, overflow: "hidden", position: "relative" }}>
              {ep.thumbnail_url ? (
                <img src={ep.thumbnail_url} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <video src={ep.video_url} muted playsInline preload="metadata" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              )}
              <span style={{ position: "absolute", bottom: 6, left: 6, background: "rgba(0,0,0,0.8)", padding: "2px 8px", borderRadius: 6, fontSize: 12, fontWeight: "bold" }}>EP {ep.episode || idx + 1}</span>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: "bold", fontSize: 15, lineHeight: 1.3 }}>{ep.title}</div>
              <div style={{ color: "#bbb", fontSize: 13, marginTop: 6 }}>Episode {ep.episode || idx + 1} {isActive(ep) ? "• Sedang Diputar" : "• Tap untuk Nonton"}</div>
            </div>
            <div style={{ fontSize: 20 }}>▶</div>
          </button>
        ))}
      </div>
      {showAd && (
        <div style={{ position: "fixed", inset: 0, background: "#000", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", zIndex: 99, padding: 20, textAlign: "center" }}>
          <p style={{ fontSize: 60, margin: 0 }}>📺</p>
          <h2 style={{ margin: "12px 0 6px" }}>Iklan Sedang Diputar</h2>
          <p style={{ color: "#aaa", margin: "0 0 16px" }}>Iklan dibuka di tab baru.<br/>Tutup / liat sebentar, terus balik ke sini.</p>
          <p style={{ fontSize: 64, fontWeight: "bold", margin: "8px 0" }}>{countdown}</p>
          <p>Video berikutnya terbuka dalam {countdown} detik...</p>
          {countdown === 0 ? (
            <button onClick={lanjut} style={{ background: "#e50914", color: "#fff", padding: "14px 28px", borderRadius: 10, border: "none", fontSize: 18, marginTop: 12 }}>Lanjut Nonton →</button>
          ) : (
            <button onClick={() => window.open(AD_LINK, "_blank")} style={{ background: "#222", color: "#fff", padding: "10px 20px", borderRadius: 8, border: "1px solid #444", marginTop: 12 }}>Lihat Iklan Lagi</button>
          )}
        </div>
      )}
    </div>
  );
}

export default function WatchPage() {
  return <Suspense fallback={<div style={{ padding: 20, background: "transparent", color: "#fff" }}>Loading...</div>}><WatchContent /></Suspense>;
}
