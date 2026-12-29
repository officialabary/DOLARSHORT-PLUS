"use client";
import { useState, useRef } from "react";
const AD_URL = "https://asiafilm.org/iklan-lu";
const POSTER = "/poster-adik.jpg";
const VIDEOS = ["https://streamtape.com/e/EP1-LU","https://streamtape.com/e/EP2-LU","https://streamtape.com/e/EP3-LU","https://streamtape.com/e/EP4-LU","https://streamtape.com/e/EP5-LU"];
const TITLES = ["Adik Kandungku Racun - Ep 1","Adik Kandungku Racun - Ep 2","Adik Kandungku Racun - Ep 3","Adik Kandungku Racun - Ep 4","Adik Kandungku Racun - Ep 5"];
export default function Page() {
  const [ep, setEp] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [unlocked, setUnlocked] = useState<Record<number, boolean>>({ 1: true });
  const [toast, setToast] = useState("");
  const [showAd, setShowAd] = useState(false);
  const [pendingEp, setPendingEp] = useState(1);
  const [adDone, setAdDone] = useState(false);
  const timerRef = useRef<any>(null);
  const showToast = (m: string) => { setToast(m); setTimeout(() => setToast(""), 2500); };
  const goEp = (target: number) => { if (target < 1 || target > VIDEOS.length) return; if (unlocked[target]) { setEp(target); setPlaying(false); window.scrollTo({ top: 0, behavior: "smooth" }); } else { setPendingEp(target); setAdDone(false); setShowAd(true); } };
  const openAd = () => { window.open(AD_URL, "_blank"); setAdDone(false); if (timerRef.current) clearTimeout(timerRef.current); timerRef.current = setTimeout(() => setAdDone(true), 10000); };
  const claimUnlock = () => { setUnlocked((p) => ({ ...p, [pendingEp]: true })); setShowAd(false); setEp(pendingEp); setPlaying(false); window.scrollTo({ top: 0, behavior: "smooth" }); showToast("Ep " + pendingEp + " kebuka!"); };
  return (
    <div style={{ background: "#000", color: "#fff", minHeight: "100vh", padding: 12, fontFamily: "sans-serif" }}>
      <div style={{ maxWidth: 430, margin: "0 auto" }}>
        <a href="/" style={{ color: "#aaa", fontSize: 13, textDecoration: "none" }}>← Semua Drama</a>
        <div style={{ position: "relative", width: "100%", aspectRatio: "9/16", background: "#111", borderRadius: 16, overflow: "hidden", marginTop: 10, border: "1px solid #222" }}>
          {!playing ? (<div onClick={() => setPlaying(true)} style={{ position: "absolute", inset: 0, cursor: "pointer" }}><img src={POSTER} alt="poster" style={{ width: "100%", height: "100%", objectFit: "cover" }} /><div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.9), transparent 60%)" }} /><div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ width: 72, height: 72, borderRadius: "50%", background: "rgba(255,255,255,0.95)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, color: "#000" }}>▶</div></div><div style={{ position: "absolute", bottom: 12, left: 12, right: 12 }}><div style={{ fontWeight: "bold", fontSize: 16 }}>Adik Kandungku Penghancur Rumah Tanggaku</div><div style={{ fontSize: 12, color: "#ddd" }}>Ep {ep} • Klik poster buat nonton</div></div></div>) : (<iframe key={ep} src={VIDEOS[ep - 1]} allowFullScreen style={{ width: "100%", height: "100%", border: 0 }} />)}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
          <button onClick={() => goEp(ep - 1)} disabled={ep === 1} style={{ padding: "10px 14px", borderRadius: 99, background: "#222", color: "#fff", border: 0, opacity: ep === 1 ? 0.4 : 1 }}>◀ Prev</button>
          <span style={{ fontWeight: "bold" }}>Ep {ep} / {VIDEOS.length}</span>
          <button onClick={() => goEp(ep + 1)} disabled={ep === VIDEOS.length} style={{ padding: "10px 14px", borderRadius: 99, background: "#e11d48", color: "#fff", border: 0, opacity: ep === VIDEOS.length ? 0.4 : 1 }}>Next ▶</button>
        </div>
        <h3 style={{ marginTop: 16 }}>Semua Episode</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {VIDEOS.map((_, i) => { const n = i + 1; const isOpen = !!unlocked[n]; const isActive = n === ep; return (<button key={n} onClick={() => goEp(n)} style={{ display: "flex", alignItems: "center", gap: 10, padding: 8, borderRadius: 12, background: isActive ? "#e11d48" : "#1a1a1a", color: "#fff", border: 0, textAlign: "left" }}><img src={POSTER} style={{ width: 44, height: 78, objectFit: "cover", borderRadius: 8 }} /><span style={{ flex: 1, fontSize: 14 }}>{TITLES[i]}</span><span>{isOpen ? "▶" : "🔒"}</span></button>); })}
        </div>
        <p style={{ color: "#666", fontSize: 12, textAlign: "center", marginTop: 20 }}>© DOLARSHORT-PLUS • AZKAFARTV</p>
      </div>
      {toast && <div style={{ position: "fixed", bottom: 20, left: "50%", transform: "translateX(-50%)", background: "#22c55e", color: "#000", padding: "10px 16px", borderRadius: 99, fontWeight: "bold", zIndex: 99 }}>{toast}</div>}
      {showAd && (<div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.92)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}><div style={{ background: "#111", borderRadius: 16, padding: 20, maxWidth: 380, width: "100%", textAlign: "center", border: "1px solid #333" }}><div style={{ fontSize: 40 }}>🔒</div><h2 style={{ margin: "8px 0" }}>Ep {pendingEp} Terkunci</h2><p style={{ color: "#aaa", fontSize: 14 }}>Nonton iklan dulu 10 detik, baru Ep {pendingEp} kebuka.</p><button onClick={openAd} style={{ width: "100%", padding: 14, borderRadius: 10, background: "#facc15", fontWeight: "bold", border: 0, fontSize: 16, marginTop: 10 }}>▶ TONTON IKLAN 10 DETIK</button><button onClick={claimUnlock} disabled={!adDone} style={{ width: "100%", padding: 14, borderRadius: 10, background: adDone ? "#22c55e" : "#333", color: adDone ? "#000" : "#888", fontWeight: "bold", border: 0, fontSize: 16, marginTop: 10 }}>{adDone ? "✅ KLAIM & BUKA EP " + pendingEp : "⏳ Tunggu 10 Detik..."}</button><button onClick={() => setShowAd(false)} style={{ background: "none", color: "#888", border: 0, marginTop: 12 }}>Batal</button></div></div>)}
    </div>
  );
}
