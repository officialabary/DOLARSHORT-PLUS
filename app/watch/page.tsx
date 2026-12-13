"use client";
import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

function WatchContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const [video, setVideo] = useState<any>(null);
  const [copied, setCopied] = useState(false);
  const [shareUrl, setShareUrl] = useState("");

  useEffect(() => {
    setShareUrl(window.location.href);
    async function load() {
      let q = supabase.from("videos").select("*").order("created_at", { ascending: false });
      if (id) q = q.eq("id", id);
      const { data } = await q.limit(1).single();
      if (data) setVideo(data);
    }
    load();
  }, [id]);

  if (!video) return <div style={{color:"white",padding:20}}>Loading video...</div>;

  const text = `${video.title || video.nama_drama} - Episode ${video.episode} | Nonton di DolarShort+`;
  const wa = `https://wa.me/?text=${encodeURIComponent(text + " " + shareUrl)}`;
  const tg = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(text)}`;
  const fb = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
  const x = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl)}`;

  const copyLink = async () => {
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(()=>setCopied(false),2000);
  };

  const nativeShare = async () => {
    if (navigator.share) {
      try { await navigator.share({ title: text, text, url: shareUrl }); } catch {}
    } else { copyLink(); }
  };

  const btn: any = { flex:1, padding:"12px 6px", borderRadius:12, border:"none", fontWeight:"bold", fontSize:13, cursor:"pointer", color:"white" };

  return (
    <div style={{background:"#0a0a0a",minHeight:"100vh",color:"white",padding:16,maxWidth:600,margin:"0 auto"}}>
      <a href="/" style={{color:"#aaa",textDecoration:"none"}}>← Kembali</a>
      <video src={video.video_url} controls autoPlay playsInline style={{width:"100%",borderRadius:16,marginTop:12,background:"black",aspectRatio:"9/16",objectFit:"cover"}} />
      <h2 style={{margin:"12px 0 4px"}}>{video.title}</h2>
      <p style={{color:"#aaa",margin:0}}>{video.nama_drama} • Episode {video.episode}</p>
      <p style={{color:"#ccc"}}>{video.caption}</p>

      <div style={{background:"#1a1a1a",padding:14,borderRadius:16,marginTop:16}}>
        <p style={{margin:"0 0 12px",fontWeight:"bold"}}>🔗 Bagikan Video Ini</p>
        <div style={{display:"flex",gap:8,marginBottom:8}}>
          <button onClick={()=>window.open(wa,"_blank")} style={{...btn,background:"#25D366"}}>WhatsApp</button>
          <button onClick={()=>window.open(tg,"_blank")} style={{...btn,background:"#229ED9"}}>Telegram</button>
          <button onClick={()=>window.open(fb,"_blank")} style={{...btn,background:"#1877F2"}}>Facebook</button>
          <button onClick={()=>window.open(x,"_blank")} style={{...btn,background:"black",border:"1px solid #333"}}>X / Twitter</button>
        </div>
        <div style={{display:"flex",gap:8}}>
          <button onClick={copyLink} style={{...btn,background:"#333"}}>{copied ? "✅ Tersalin!" : "📋 Salin Link"}</button>
          <button onClick={nativeShare} style={{...btn,background:"#f97316"}}>📤 Share Lainnya</button>
        </div>
        <p style={{fontSize:12,color:"#888",margin:"10px 0 0",wordBreak:"break-all"}}>{shareUrl}</p>
      </div>
    </div>
  );
}

export default function WatchPage() {
  return <Suspense fallback={<div style={{color:"white",padding:20}}>Loading...</div>}><WatchContent /></Suspense>;
      }
