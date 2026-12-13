"use client";
import { Suspense, useEffect, useState, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
const AD_LINK = "https://asiafilm.org/4/bdbc5525d9985fb792fb7b3b7c6d2edf";

type Video = { id: string; title: string; description: string; video_url: string; thumbnail_url: string; drama: string; episode: number };

function WatchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const vParam = searchParams.get("v") || "";
  const dramaParam = searchParams.get("drama") || "";
  const [video, setVideo] = useState<Video | null>(null);
  const [episodes, setEpisodes] = useState<Video[]>([]);
  const [status, setStatus] = useState("Loading...");
  const [showAd, setShowAd] = useState(false);
  const [countdown, setCountdown] = useState(15);
  const [pendingEp, setPendingEp] = useState<Video | null>(null);
  const timerRef = useRef<any>(null);
  const alreadyTriggeredRef = useRef(false);

  useEffect(() => { alreadyTriggeredRef.current = false; loadVideo(); window.scrollTo(0, 0); }, [vParam]);

  useEffect(() => {
    if (showAd && countdown === 0 && pendingEp) {
      const t = setTimeout(() => {
        setShowAd(false);
        alreadyTriggeredRef.current = false;
        router.push(`/watch?v=${encodeURIComponent(pendingEp.video_url)}&t=${encodeURIComponent(pendingEp.title)}&drama=${encodeURIComponent(pendingEp.drama || "")}`);
        window.scrollTo(0, 0);
      }, 500);
      return () => clearTimeout(t);
    }
  }, [countdown, showAd, pendingEp]);

  async function loadVideo() {
    if (!vParam) { setStatus("ID kosong"); return; }
    const { data, error } = await supabase.from("videos").select("*").order("episode", { ascending: true });
    if (error) { setStatus("Error: " + error.message); return; }
    const mapped = (data || []).map((r: any) => ({ id: String(r.id), title: r.title || "Video", description: r.description || "", video_url: r.video_url || r.file_url || "", thumbnail_url: r.thumbnail_url || "", drama: r.drama || r.series || "", episode: Number(r.episode) || 0 }));
    const found = mapped.find((x) => x.video_url === vParam || x.id === vParam);
    if (!found) { setStatus("Video tidak ditemukan"); return; }
    setVideo(found); setStatus("");
    const dramaName = found.drama || dramaParam;
    if (dramaName) setEpisodes(mapped.filter((x) => x.drama === dramaName));
    else setEpisodes(mapped);
  }

  function startAd(nextEp: Video) {
    if (alreadyTriggeredRef.current) return;
    alreadyTriggeredRef.current = true;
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
    if (ep.video_url === vParam) return;
    alreadyTriggeredRef.current = false;
    startAd(ep);
  }

  function goNextAuto() {
    if (!video) return;
    const idx = episodes.findIndex((ep) => ep.video_url === video.video_url);
    const nextEp = episodes[idx + 1];
    if (!nextEp) return;
    startAd(nextEp);
  }

  function handleTimeUpdate(e: any) {
    const v = e.target;
    if (!v.duration || !isFinite(v.duration)) return;
    if (alreadyTriggeredRef.current) return;
    if (v.currentTime >= v.duration - 1) {
      goNextAuto();
    }
  }

  if (status) return <div style={{ padding: 20, color: "#fff", background: "transparent", minHeight: "100vh" }}>{status}</div>;
  const isActive = (ep: Video) => ep.video_url === vParam;
  const nextEp = video ? episodes[episodes.findIndex((ep) => ep.video_url === video.video_url) + 1] : null;

  return (
    <div style={{ background: "transparent", color: "#fff", minHeight: "100vh", padding: 16 }}>
      <button onClick={() => router.push("/")} style={{ marginBottom: 12, background: "rgba(255,255,255,0.1)", color: "#fff", border: "1px solid rgba(255,255,255,0.15)", padding: "8px 14px", borderRadius: 20 }}>← Kembali</button>
      <h1 style={{ fontSize: 20, lineHeight: 1.3 }}>{video?.title}</h1>
      {video && <video key={video.video_url} src={video.video_url} controls autoPlay playsInline onEnded={goNextAuto} onTimeUpdate={handleTimeUpdate} style={{ width: "100%", maxHeight: "70vh", background: "#000", borderRadius: 16 }} />}
      <p style={{ color: "#ccc", fontSize: 14, lineHeight: 1.5 }}>{video?.description}</p>

      {nextEp && (
        <div style={{ margin: "16px 0", padding: 14, background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 12, color: "#aaa" }}>Berikutnya</div>
            <div style={{ fontWeight: "bold", fontSize: 14, marginTop: 2 }}>EP {nextEp.episode} • {nextEp.title}</div>
          </div>
          <div style={{ fontSize: 20 }}>▶</div>
        </div>
      )}

      <h3 style={{ marginTop: 20 }}>Episode Lain</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {episodes.map((ep, idx) => (
          <button key={ep.id} onClick={() => clickEp(ep)} style={{ display: "flex", gap: 12, alignItems: "center", textAlign: "left", background: isActive(ep) ? "#e50914" : "rgba(255,255,255,0.08)", color: "#fff", padding: 10, borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)", width: "100%" }}>
            <div style={{ width: 110, height: 150, flexShrink: 0, background: "#333", borderRadius: 8, overflow: "hidden", position: "relative" }}>
              {ep.thumbnail_url ? <img src={ep.thumbnail_url} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <video src={ep.video_url} muted playsInline preload="metadata" style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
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
          <h2 style={{ margin: "12px 0 6px" }}>Memuat Video Berikutnya...</h2>
          <p style={{ color: "#aaa", margin: "0 0 16px" }}>Mohon tunggu sebentar.</p>
          <p style={{ fontSize: 64, fontWeight: "bold", margin: "8px 0" }}>{countdown}</p>
          <p>Video berikutnya terbuka otomatis dalam {countdown} detik...</p>
        </div>
      )}
    </div>
  );
}

export default function WatchPage() {
  return <Suspense fallback={<div style={{ padding: 20, background: "transparent", color: "#fff" }}>Loading...</div>}><WatchContent /></Suspense>;
}
