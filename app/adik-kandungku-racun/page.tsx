"use client";
import { useState, useEffect, useRef } from "react";

const AD_URL = "https://asiafilm.org/iklan-lu";
const SUPABASE_URL = "https://yjmwhgbznwcancbihvia.supabase.co";
const SUPABASE_KEY = "sb_publishable_5yhqIa-UQcJFuSCi4IvxSA_Lpxg2QZZ";

// Fallback kalo Admin belum isi - pake yang lama lu
const FALLBACK_VIDEOS = ["https://streamtape.com/e/EP1-LU", "https://streamtape.com/e/EP2-LU", "https://streamtape.com/e/EP3-LU", "https://streamtape.com/e/EP3-LU"];
const FALLBACK_TITLES = ["Adik Kandungku Racun - Ep 1", "Adik Kandungku Racun - Ep 2", "Adik Kandungku Racun - Ep 3"];

type Vid = { episode: number; title: string; video_url: string; thumbnail_url: string; drama: string };

export default function Page() {
  const [ep, setEp] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [unlocked, setUnlocked] = useState<Record<number, boolean>>({ 1: true });
  const [toast, setToast] = useState("");
  const [showAd, setShowAd] = useState(false);
  const [pendingEp, setPendingEp] = useState(1);
  const [adDone, setAdDone] = useState(false);
  const [videos, setVideos] = useState<Vid[]>([]);
  const timerRef = useRef<any>(null);

  // === NYAMBUNG KE ADMIN ===
  useEffect(() => {
    const load = async () => {
      try {
        const r = await fetch(`${SUPABASE_URL}/rest/v1/videos?order=episode.asc`, { headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` } });
        const data = await r.json();
        if (Array.isArray(data)) {
          // Filter yang dramanya Adik Kandungku Racun, kalo gak ketemu, pake semua video
          const filtered = data.filter((v: Vid) => (v.drama || "").toLowerCase().includes("adik") || (v.drama || "").toLowerCase().includes("racun") || (v.title || "").toLowerCase().includes("adik"));
          setVideos(filtered.length > 0 ? filtered : data);
        }
      } catch {}
    };
    load();
  }, []);

  const getVid = (n: number) => {
    const v = videos.find(x => x.episode === n);
    if (v) return { video: v.video_url, title: v.title || `Adik Kandungku Racun - Ep ${n}`, thumb: v.thumbnail_url || "/poster-adik.jpg" };
    return { video: FALLBACK_VIDEOS[n - 1] || "", title: FALLBACK_TITLES[n - 1] || `Adik Kandungku Racun - Ep ${n}`, thumb: "/poster-adik.jpg" };
  };

  const cur = getVid(ep);
  // INI YANG LU TANDAI TADI: Foto Follow + Poster = thumbnail dari Admin
  const POSTER = cur.thumb;

  const showToast = (t: string) => { setToast(t); setTimeout(() => setToast(""), 2500); };
  const goEp = (target: number) => { setEp(target); setPlaying(false); if (!unlocked[target]) { setPendingEp(target); setShowAd(true); setAdDone(false); if (timerRef.current) clearTimeout(timerRef.current); timerRef.current = setTimeout(() => setAdDone(true), 5000); } };
  const openAd = () => { window.open(AD_URL, "_blank"); setAdDone(true); if (timerRef.current) clearTimeout(timerRef.current); };
  const claimUnlock = () => { setUnlocked(p => ({ ...p, [pendingEp]: true })); setShowAd(false); setEp(pendingEp); setPlaying(true); showToast("✅ Ep " + pendingEp + " kebuka!"); };

  const VIDEOS = [1, 2, 3, 4, 5, 6, 7, 8].map(n => getVid(n).video).filter(Boolean);
  const TITLES = [1, 2, 3, 4, 5, 6, 7, 8].map(n => getVid(n).title);

  return (
    <div style={{ background: "#000", color: "#fff", minHeight: "100vh", padding: 12, fontFamily: "sans-serif" }}>
      <div style={{ maxWidth: 430, margin: "0 auto" }}>
        <a href="/" style={{ color: "#aaa", fontSize: 13, textDecoration: "none" }}>← Semua Drama</a>
        <div style={{ position: "relative", width: "100%", aspectRatio: "9/16", background: "#111", borderRadius: 16, overflow: "hidden", marginTop: 10 }}>
          {playing ? (
            <iframe key={ep} src={cur.video} style={{ width: "100%", height: "100%", border: 0 }} allowFullScreen />
          ) : (
            <div onClick={() => setPlaying(true)} style={{ width: "100%", height: "100%", position: "relative", cursor: "pointer" }}>
              <img src={POSTER} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              {/* FOTO FOLLOW - sekarang ngikut thumbnail Admin */}
              <img src={POSTER} style={{ position: "absolute", right: 12, bottom: 90, width: 52, height: 52, borderRadius: "50%", objectFit: "cover", border: "2px solid #fff" }} />
              <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", fontSize: 70 }}>▶️</div>
              <div style={{ position: "absolute", bottom: 12, left: 12, right: 12, fontWeight: 800, fontSize: 14 }}>{cur.title}</div>
            </div>
          )}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
          <button onClick={() => goEp(ep - 1)} disabled={ep === 1} style={{ padding: "10px 14px", borderRadius: 99, background: "#222", color: "#fff", border: 0 }}>← Prev</button>
          <span style={{ fontWeight: "bold" }}>Ep {ep}</span>
          <button onClick={() => goEp(ep + 1)} disabled={ep === VIDEOS.length} style={{ padding: "10px 14px", borderRadius: 99, background: "#ec4899", color: "#fff", border: 0, fontWeight: 800 }}>Next →</button>
        </div>

        <h3 style={{ marginTop: 16 }}>Semua Episode</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
          {VIDEOS.map((_, i) => { const n = i + 1; const isOpen = unlocked[n]; const isActive = n === ep; return (<button key={n} onClick={() => goEp(n)} style={{ padding: "12px 0", borderRadius: 10, background: isActive ? "#ec4899" : "#222", color: "#fff", border: 0, fontWeight: 700 }}>{isOpen ? `Ep ${n}` : `🔒 Ep ${n}`}</button>); })}
        </div>
        <p style={{ color: "#666", fontSize: 12, textAlign: "center", marginTop: 20 }}>© DOLARSHORT-PLUS • AZKAFAR.TV</p>
        <div style={{ color: "#888", fontSize: 12, textAlign: "center" }}>{videos.length > 0 ? `✅ ${videos.length} video dari Admin ketemu` : "⏳ Ngambil dari Admin..."}</div>
      </div>

      {toast && <div style={{ position: "fixed", bottom: 20, left: "50%", transform: "translateX(-50%)", background: "#222", padding: "10px 16px", borderRadius: 99, fontSize: 13 }}>{toast}</div>}
      {showAd && <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.92)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}><div style={{ background: "#1a1a1a", borderRadius: 16, padding: 20, textAlign: "center", maxWidth: 360, width: "100%" }}><h3>🔓 Buka Ep {pendingEp}</h3><p style={{ fontSize: 13, color: "#aaa" }}>Tonton iklan 5 detik buat buka episode ini</p><button onClick={openAd} style={{ width: "100%", padding: 14, borderRadius: 10, background: "#f59e0b", fontWeight: 800, border: 0, marginTop: 10 }}>▶️ Tonton Iklan</button><button onClick={claimUnlock} disabled={!adDone} style={{ width: "100%", padding: 14, borderRadius: 10, background: adDone ? "#22c55e" : "#333", color: "#fff", fontWeight: 800, border: 0, marginTop: 10 }}>{adDone ? "✅ Klaim & Nonton" : "⏳ Tunggu 5 detik..."}</button><button onClick={() => setShowAd(false)} style={{ background: "none", border: 0, color: "#888", marginTop: 10 }}>Batal</button></div></div>}
    </div>
  );
}
