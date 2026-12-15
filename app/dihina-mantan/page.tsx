"use client";
import { useState, useRef } from "react";

const VIDEOS: Record<number, string> = {
  1: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108524.mp4",
  2: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108523.mp4",
  3: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108522.mp4",
  4: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108521.mp4",
  5: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108520.mp4",
  6: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108519.mp4",
  7: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108518.mp4",
  8: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108517.mp4",
  9: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108516.mp4",
  10: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108515.mp4",
  11: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108514.mp4",
  12: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108513.mp4",
  13: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108512.mp4",
  14: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108511.mp4",
  15: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108525.mp4"
};

const RANGES: [number, number][] = [[1,14],[15,30],[31,60],[61,90],[91,102]];

export default function Page() {
  const [current, setCurrent] = useState(15);
  const [range, setRange] = useState<[number, number]>([15,30]);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [followed, setFollowed] = useState(false);
  const [likes, setLikes] = useState(2423);
  const videoRef = useRef<HTMLVideoElement>(null);

  const playEp = (n: number) => {
    if (!VIDEOS[n]) { alert("Episode " + n + " belum tersedia / Coming Soon"); return; }
    setCurrent(n);
    setTimeout(() => { videoRef.current?.load(); videoRef.current?.play().catch(() => {}); }, 100);
  };

  const toggleLike = () => {
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
  };

  const share = async () => {
    const url = window.location.href;
    const text = "Nonton DI HINA MANTAN DI BALAS TAKDIR - Ep " + current + " di AZKAFAR.TV " + url;
    if (navigator.share) {
      try { await navigator.share({ title: "DI HINA MANTAN DI BALAS TAKDIR - AZKAFAR.TV", text: text, url: url }); return; } catch (e) { return; }
    }
    try { await navigator.clipboard.writeText(text); alert("Link tersalin!"); } catch (e) { alert(text); }
  };

  const eps: number[] = [];
  for (let i = range[0]; i <= range[1]; i++) { eps.push(i); }

  return (
    <div style={{ minHeight: "100vh", background: "#070412", color: "#fff", paddingBottom: 20 }}>
      <div style={{ position: "relative", margin: 12, borderRadius: 20, overflow: "hidden", background: "#000", aspectRatio: "9/12", maxHeight: 640 }}>
        <video key={current} ref={videoRef} src={VIDEOS[current]} controls playsInline preload="auto" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", right: 8, bottom: 70, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, zIndex: 5 }}>
          <button style={{ background: "rgba(0,0,0,.4)", border: "none", borderRadius: "50%", width: 38, height: 38, fontSize: 18, cursor: "pointer", marginBottom: 8 }}>🏳️</button>
          <div style={{ position: "relative", width: 56, height: 56, marginBottom: 4 }}>
            <img src="/thumb.jpg" alt="profil" style={{ width: 56, height: 56, borderRadius: "50%", objectFit: "cover", border: "2px solid #ec4899" }} />
            <span style={{ position: "absolute", top: -6, left: "50%", transform: "translateX(-50%)", background: "#ec4899", color: "#fff", fontSize: 8, fontWeight: 900, padding: "2px 5px", borderRadius: 999 }}>LIVE</span>
            <button onClick={() => setFollowed(!followed)} style={{ position: "absolute", bottom: -8, left: "50%", transform: "translateX(-50%)", width: 22, height: 22, borderRadius: "50%", background: followed ? "#22c55e" : "#fe2c55", color: "#fff", border: "2px solid #fff", fontSize: 14, lineHeight: 1, cursor: "pointer" }}>{followed ? "✓" : "+"}</button>
          </div>
          <button onClick={toggleLike} style={{ background: "none", border: "none", fontSize: 34, cursor: "pointer", lineHeight: 1 }}>{liked ? "❤️" : "🤍"}</button>
          <span style={{ fontSize: 12, fontWeight: 700 }}>{likes.toLocaleString("id-ID")}</span>
          <button onClick={() => alert("Komentar: 50 komentar")} style={{ background: "none", border: "none", fontSize: 32, cursor: "pointer", lineHeight: 1, marginTop: 8 }}>💬</button>
          <span style={{ fontSize: 12, fontWeight: 700 }}>50</span>
          <button onClick={() => setSaved(!saved)} style={{ background: "none", border: "none", fontSize: 30, cursor: "pointer", lineHeight: 1, marginTop: 8 }}>{saved ? "🔖" : "🤍"}</button>
          <span style={{ fontSize: 12, fontWeight: 700 }}>{saved ? "163" : "162"}</span>
          <button onClick={share} style={{ background: "none", border: "none", fontSize: 32, cursor: "pointer", lineHeight: 1, marginTop: 8 }}>↗️</button>
          <span style={{ fontSize: 12, fontWeight: 700 }}>43</span>
          <div style={{ width: 44, height: 44, borderRadius: "50%", overflow: "hidden", border: "4px solid #222", marginTop: 10 }}>
            <img src="/thumb.jpg" alt="disc" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        </div>
        <div style={{ position: "absolute", left: 12, bottom: 70, right: 80, zIndex: 5, pointerEvents: "none" }}>
          <div style={{ fontWeight: 800, fontSize: 16 }}>@azkafartv ✓</div>
          <div style={{ fontSize: 13, marginTop: 4 }}>DI HINA MANTAN DI BALAS TAKDIR - Ep {current} 🔥</div>
          <div style={{ fontSize: 13, color: "#ddd" }}>#dihina #mantan #takdir</div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 8, padding: "0 12px" }}>
        <button onClick={() => playEp(current + 1)} style={{ flex: 1, padding: 12, borderRadius: 12, border: "none", background: "linear-gradient(90deg,#ec4899,#a855f7)", color: "#fff", fontWeight: 800, cursor: "pointer" }}>▶ Lanjut Tonton</button>
        <button onClick={() => setSaved(!saved)} style={{ flex: 1, padding: 12, borderRadius: 12, background: "#000", color: "#fff", border: "1px solid #a855f7", fontWeight: 800, cursor: "pointer" }}>{saved ? "✓ Tersimpan" : "🔖 Simpan"}</button>
        <button onClick={share} style={{ flex: 1, padding: 12, borderRadius: 12, border: "none", background: "#22c55e", color: "#fff", fontWeight: 800, cursor: "pointer" }}>➡️ Bagikan</button>
      </div>
      <a href="https://yourdomain.com/iklan1" target="_blank" style={{ display: "block", margin: "14px 12px", padding: 13, borderRadius: 12, background: "linear-gradient(90deg,#f59e0b,#ec4899)", color: "#fff", textAlign: "center", fontWeight: 900, textDecoration: "none", fontSize: 14 }}>🔥 KLIK DI SINI - NONTON GRATIS TANPA IKLAN 🔥</a>
      <div style={{ padding: "0 12px" }}>
        <h3 style={{ fontSize: 20, margin: "8px 0" }}>Pilih Episode - {range[0]} Sampai {range[1]}</h3>
        <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 8 }}>
          {RANGES.map((r) => (
            <button key={r[0]} onClick={() => setRange(r)} style={{ padding: "10px 16px", borderRadius: 999, border: "none", whiteSpace: "nowrap", cursor: "pointer", fontWeight: 800, background: range[0] === r[0] ? "linear-gradient(90deg,#ec4899,#a855f7)" : "#1e1b3a", color: "#fff" }}>{r[0]}-{r[1]}</button>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginTop: 10 }}>
          {eps.map((n) => (
            <button key={n} onClick={() => playEp(n)} style={{ padding: "14px 0", borderRadius: 12, border: "1px solid #a855f7", cursor: "pointer", fontWeight: 800, background: n === current ? "linear-gradient(90deg,#ec4899,#a855f7)" : "#140f2e", color: "#fff", opacity: VIDEOS[n] ? 1 : 0.45 }}>Ep {n}</button>
          ))}
        </div>
        <p style={{ fontSize: 12, color: "#9ca3af", textAlign: "center", marginTop: 12 }}>Ep 16-102 Coming Soon</p>
      </div>
    </div>
  );
}
