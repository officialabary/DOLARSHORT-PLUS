"use client";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";

function WatchContent() {
  const params = useSearchParams();
  const title = params.get("t") || "I Married the Ice Prince";
  const drama = params.get("d") || "I Married the Ice Prince";
  const episode = params.get("ep") || "EP 1";
  const videoUrl = params.get("v") || "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4";
  const [copied, setCopied] = useState(false);
  const [url, setUrl] = useState("");

  // Ambil URL halaman ini buat di-share
  if (typeof window !== "undefined" && !url) {
    setUrl(window.location.href);
  }

  const shareText = `Nonton ${drama} - ${episode} | ${title} di DOLARSHORT+`;
  const shareUrl = url || `https://dolarshort-plus.vercel.app/watch`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert(shareUrl);
    }
  };

  const nativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: shareText, text: shareText, url: shareUrl });
      } catch {}
    } else {
      copyLink();
    }
  };

  return (
    <div style={{ background: "#000", minHeight: "100vh", color: "#fff", padding: "16px", maxWidth: "480px", margin: "0 auto" }}>
      <a href="/" style={{ color: "#aaa", textDecoration: "none" }}>← Kembali</a>
      <video src={videoUrl} controls autoPlay playsInline style={{ width: "100%", borderRadius: "12px", marginTop: "12px", background: "#111", aspectRatio: "9/16" }} />
      <h1 style={{ fontSize: "20px", margin: "12px 0 4px" }}>{title}</h1>
      <p style={{ color: "#aaa", margin: 0 }}>{drama} • {episode}</p>

      <h3 style={{ marginTop: "20px" }}>Bagikan Video Ini</h3>
      <button onClick={nativeShare} style={{ width: "100%", padding: "14px", background: "#f97316", color: "#fff", border: "none", borderRadius: "10px", fontWeight: "bold", fontSize: "16px" }}>
        ↗ Bagikan ke Semua Aplikasi
      </button>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginTop: "10px" }}>
        <a href={`https://wa.me/?text=${encodeURIComponent(shareText + " " + shareUrl)}`} target="_blank" style={{ background: "#25D366", color: "#fff", textAlign: "center", padding: "12px", borderRadius: "10px", textDecoration: "none", fontWeight: "bold" }}>WhatsApp</a>
        <a href={`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`} target="_blank" style={{ background: "#229ED9", color: "#fff", textAlign: "center", padding: "12px", borderRadius: "10px", textDecoration: "none", fontWeight: "bold" }}>Telegram</a>
        <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`} target="_blank" style={{ background: "#1877F2", color: "#fff", textAlign: "center", padding: "12px", borderRadius: "10px", textDecoration: "none", fontWeight: "bold" }}>Facebook</a>
        <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`} target="_blank" style={{ background: "#000", color: "#fff", textAlign: "center", padding: "12px", borderRadius: "10px", textDecoration: "none", fontWeight: "bold", border: "1px solid #333" }}>X / Twitter</a>
      </div>

      <button onClick={copyLink} style={{ width: "100%", padding: "12px", marginTop: "10px", background: "#222", color: "#fff", border: "1px solid #444", borderRadius: "10px" }}>
        {copied ? "✅ Link Tersalin!" : "🔗 Salin Link"}
      </button>
      <p style={{ color: "#888", fontSize: "12px", textAlign: "center", marginTop: "10px" }}>Bagikan ke TikTok / IG: pencet Bagikan ke Semua Aplikasi, pilih TikTok / Instagram</p>
    </div>
  );
}

export default function WatchPage() {
  return (
    <Suspense fallback={<div style={{ color: "#fff", padding: "20px" }}>Loading...</div>}>
      <WatchContent />
    </Suspense>
  );
          }
