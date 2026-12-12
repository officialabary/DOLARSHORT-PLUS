"use client";
import { useState } from "react";
import Link from "next/link";

const SAMPLE = "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4";

// ICON SVG - bukan emoji lagi
const Icon = ({ d, active }: { d: string, active?: boolean }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? "white" : "none"} stroke={active ? "white" : "#9ca3af"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);

export default function Home() {
  const [muted, setMuted] = useState(true);
  return (
    <div style={{ minHeight: "100vh", background: "#050312", color: "white", fontFamily: "sans-serif", position: "relative" }}>
      {/* BG */}
      <div style={{ position: "fixed", inset: 0, zIndex: 0, backgroundImage: "url('/bg.jpg')", backgroundSize: "cover", backgroundPosition: "center", filter: "blur(10px)", opacity: 0.32, transform: "scale(1.1)" }} />
      <div style={{ position: "fixed", inset: 0, zIndex: 0, background: "linear-gradient(to bottom, rgba(5,3,18,0.1), rgba(5,3,18,0.96))" }} />

      <div style={{ position: "relative", zIndex: 1, paddingBottom: 110 }}>
        {/* LOGO BARU */}
        <header style={{ paddingTop: 34, textAlign: "center" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
            <div style={{ width: 42, height: 42, borderRadius: 12, background: "linear-gradient(135deg,#ec4899,#22d3ee)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 22, boxShadow: "0 0 20px rgba(236,72,153,0.6)" }}>A</div>
            <h1 style={{ fontSize: 32, fontWeight: 900, margin: 0, letterSpacing: 1 }}>AZKAFAR<span style={{ color: "#ec4899" }}>.TV</span></h1>
          </div>
          <p style={{ color: "#22d3ee", letterSpacing: 6, marginTop: 6, fontSize: 12, fontWeight: 700 }}>DRAMA SHORTS</p>
        </header>

        {/* VIDEO */}
        <section style={{ padding: "0 16px", marginTop: 22 }}>
          <div style={{ position: "relative", borderRadius: 20, overflow: "hidden", border: "1px solid rgba(236,72,153,0.5)" }}>
            <video autoPlay muted={muted} loop playsInline preload="auto" src={SAMPLE} style={{ width: "100%", height: 210, objectFit: "cover", display: "block" }} />
            <button onClick={() => setMuted(!muted)} style={{ position: "absolute", bottom: 12, right: 12, background: "rgba(0,0,0,0.8)", color: "white", border: "1px solid white", borderRadius: 20, padding: "8px 12px", fontSize: 12 }}>{muted ? "🔇 Nyalakan Volume" : "🔊 Matikan Volume"}</button>
            <div style={{ position: "absolute", bottom: 12, left: 12, background: "rgba(0,0,0,0.7)", padding: "6px 10px", borderRadius: 10, fontSize: 12 }}>🔥 TRENDING #1</div>
          </div>
        </section>

        {/* TRENDING */}
        <section style={{ padding: "0 16px", marginTop: 28 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>Trending Now</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginTop: 14 }}>
            {[1,2,3].map(i => (
              <Link key={i} href="/watch/demo" style={{ borderRadius: 14, overflow: "hidden", border: "1px solid rgba(255,255,255,0.15)", textDecoration: "none", color: "white", background: "#111" }}>
                <div style={{ height: 140, background: "#000", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>▶️</div>
                <p style={{ padding: 8, fontSize: 12, margin: 0 }}>EP {i} • Drama {i}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* NAV BARU - ICON SVG RAPI */}
        <nav style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "rgba(8,5,25,0.97)", borderTop: "1px solid rgba(255,255,255,0.12)", padding: "10px 16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 20 }}>
          <button style={{ background: "none", border: "none", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, minWidth: 56 }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M12 2l10 10-2 2-8-8-8 8-2-2zM5 14v8h14v-8h-3v5H8v-5z"/></svg>
            <span style={{ fontSize: 11, color: "white", fontWeight: 700 }}>Home</span>
          </button>
          <button style={{ background: "none", border: "none", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, minWidth: 56 }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#9ca3af"><path d="M8 5v14l11-7z"/></svg>
            <span style={{ fontSize: 11, color: "#9ca3af" }}>Shorts</span>
          </button>
          <Link href="/admin/upload" style={{ textDecoration: "none" }}>
            <div style={{ width: 52, height: 52, borderRadius: 16, background: "linear-gradient(135deg,#ec4899,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, color: "white", fontWeight: 300, boxShadow: "0 8px 22px rgba(236,72,153,0.55)", marginTop: -18 }}>+</div>
          </Link>
          <button style={{ background: "none", border: "none", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, minWidth: 56 }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2"><path d="M6 3h12v18l-6-5-6 5z"/></svg>
            <span style={{ fontSize: 11, color: "#9ca3af" }}>Saved</span>
          </button>
          <button style={{ background: "none", border: "none", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, minWidth: 56 }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>
            <span style={{ fontSize: 11, color: "#9ca3af" }}>Profile</span>
          </button>
        </nav>
      </div>
    </div>
  );
      }
