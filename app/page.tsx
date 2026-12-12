"use client";
import { useState } from "react";
import Link from "next/link";

const SAMPLE = "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4";

export default function Home() {
  const [muted, setMuted] = useState(true);

  return (
    <div style={{ minHeight: "100vh", background: "#050312", color: "white", fontFamily: "sans-serif", backgroundImage: "url('/bg.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}>
      <div style={{ minHeight: "100vh", background: "rgba(0,0,0,0.7)", paddingBottom: 110 }}>
        <header style={{ paddingTop: 36, textAlign: "center" }}>
          <h1 style={{ fontSize: 36, fontWeight: 900, margin: 0 }}>AZKAFAR.TV</h1>
          <p style={{ color: "#22d3ee", letterSpacing: 5, marginTop: 4, fontSize: 13 }}>DRAMA SHORTS</p>
        </header>

        <section style={{ padding: "0 16px", marginTop: 24 }}>
          <div style={{ position: "relative", borderRadius: 20, overflow: "hidden", border: "1px solid rgba(236,72,153,0.6)" }}>
            <video autoPlay muted={muted} loop playsInline preload="auto" src={SAMPLE} style={{ width: "100%", height: 320, objectFit: "cover", display: "block" }} />
            <button onClick={() => setMuted(!muted)} style={{ position: "absolute", bottom: 12, right: 12, background: "rgba(0,0,0,0.8)", color: "white", border: "1px solid white", borderRadius: 999, padding: "8px 14px", fontSize: 13 }}>
              {muted ? "🔇 Nyalakan Volume" : "🔊 Matikan Volume"}
            </button>
            <div style={{ position: "absolute", bottom: 12, left: 12, background: "rgba(0,0,0,0.7)", padding: "6px 10px", borderRadius: 999, fontSize: 12 }}>🔴 LIVE • EP 10</div>
          </div>
          <p style={{ fontSize: 12, color: "#aaa", marginTop: 8 }}>Video auto-muter. Pencet tombol di video buat nyalain suaranya.</p>
        </section>

        <section style={{ padding: "0 16px", marginTop: 30 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>Trending Now</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginTop: 16 }}>
            {[1,2,3].map(i => (
              <Link key={i} href="/watch/demo" style={{ borderRadius: 14, overflow: "hidden", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(0,0,0,0.5)", textDecoration: "none", color: "white", display: "block" }}>
                <video autoPlay muted loop playsInline preload="auto" src={SAMPLE} style={{ width: "100%", height: 140, objectFit: "cover", display: "block" }} />
                <p style={{ padding: 8, fontSize: 12, margin: 0 }}>EP 12 • Drama {i}</p>
              </Link>
            ))}
          </div>
        </section>

        <nav style={{ position: "fixed", bottom: 16, left: 16, right: 16, display: "flex", justifyContent: "space-around", background: "rgba(0,0,0,0.85)", border: "1px solid rgba(236,72,153,0.5)", borderRadius: 999, padding: "14px 0", fontSize: 12 }}>
          <span>Home</span><span>Shorts</span>
          <Link href="/admin/upload" style={{ color: "white", textDecoration: "none" }}>Create</Link>
          <span>Saved</span><span>Profile</span>
        </nav>
      </div>
    </div>
  );
      }
