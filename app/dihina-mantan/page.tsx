"use client";
import { useState, useEffect, useRef } from "react";

const AD_URL = "https://asiafilm.org/4/bdbc5525d9985fb792fb7b3b7c6d2edf";

const VIDEOS: Record<number, string> = {
  1: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797139074765.mp4",
  2: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797147827053.mp4",
  3: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797152680260.mp4",
  4: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797156357721.mp4",
  5: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797174225134.mp4",
  6: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797180072931.mp4",
  7: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797207778965.mp4",
  8: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797207829025.mp4",
  9: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797207873728.mp4",
  10: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797207911969.mp4",
  11: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797207951674.mp4",
  12: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208007569.mp4",
  13: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208056885.mp4",
  14: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108525.mp4",
};

export default function Page() {
  const [current, setCurrent] = useState(1);
  const [range, setRange] = useState<[number, number]>([1, 14]);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(142700);
  const [followed, setFollowed] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [speed, setSpeed] = useState(1);
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = document.createElement("script");
    s.src = AD_URL; s.async = true; document.head.appendChild(s);
    return () => { document.head.removeChild(s); };
  }, []);

  const eps: number[] = [];
  for (let i = range[0]; i <= range[1]; i++) eps.push(i);

  const playEp = (n: number) => {
    setCurrent(n);
    window.open(AD_URL, "_blank");
    setTimeout(() => { playerRef.current?.scrollIntoView({behavior:'smooth', block:'center'}); videoRef.current?.play(); }, 150);
  };

  const toggleLike = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
    if (!liked) { const h = document.getElementById("big-heart"); if (h) { h.style.display = "flex"; setTimeout(()=>{h.style.display="none";}, 800); } }
  };

  const shareLink = typeof window !== "undefined" ? window.location.href + "?ep=" + current : "";
  const shareText = `Nonton DI HINA MANTAN DI BALAS TAKDIR Ep ${current} GRATIS di AZKAFAR.TV! ${shareLink}`;

  const shareTo = (platform: string) => {
    const u = encodeURIComponent(shareLink);
    const t = encodeURIComponent(shareText);
    const links: Record<string, string> = {
      whatsapp: `https://wa.me/?text=${t}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
      telegram: `https://t.me/share/url?url=${u}&text=${t}`,
      twitter: `https://twitter.com/intent/tweet?text=${t}`,
      tiktok: `https://www.tiktok.com/`,
      instagram: `https://www.instagram.com/`,
    };
    if (platform === "copy") { navigator.clipboard?.writeText(shareLink); alert("Link berhasil di-copy! Tinggal paste ke WhatsApp / IG / TikTok"); }
    else window.open(links[platform], "_blank");
    setShowShare(false);
    window.open(AD_URL, "_blank");
  };

  const downloadEp = () => {
    const a = document.createElement("a");
    a.href = VIDEOS[current]; a.download = `dihina-mantan-ep${current}.mp4`; a.target = "_blank"; a.click();
    window.open(AD_URL, "_blank");
  };

  return (
    <div style={{minHeight:'100vh',backgroundColor:'#070412',color:'#fff',backgroundImage:"url('/bg.jpg')",backgroundSize:'cover',backgroundPosition:'center top',paddingBottom:90}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'18px 16px'}}>
        <a href="/" style={{fontWeight:900,fontSize:19,color:'#38bdf8',textDecoration:'none'}}>▶ AZKAFAR<span style={{color:'#ec4899'}}>.TV</span></a>
        <div style={{fontSize:20}}>🔍 🔔 👤</div>
      </div>

      <div style={{margin:'0 14px',background:'rgba(15,10,35,.92)',border:'1px solid rgba(255,255,255,.12)',borderRadius:22,padding:18}}>
        <span style={{display:'inline-block',background:'linear-gradient(90deg,#7c3aed,#ec4899)',padding:'7px 13px',borderRadius:999,fontSize:12,fontWeight:800}}>✓ SERBA GRATIS</span>
        <h1 style={{fontSize:32,lineHeight:1.15,margin:'14px 0'}}>Gratis semua episode,<br/>tanpa bayar</h1>
        <div style={{display:'flex',gap:12,background:'rgba(0,0,0,.35)',borderRadius:16,padding:12,alignItems:'center'}}>
          <div style={{flex:1,minWidth:0}}>
            <h2 style={{fontSize:19,lineHeight:1.3,margin:0}}>DI HINA MANTAN DI BALAS TAKDIR</h2>
            <p style={{fontSize:11,color:'#c4b5fd',marginTop:6}}>Romance • Drama • 102 episode • 2024 • 24m</p>
          </div>
          <div onClick={()=>playEp(current)} style={{position:'relative',width:92,height:108,flexShrink:0,cursor:'pointer'}}>
            <img src="/thumb.jpg" style={{width:'100%',height:'100%',objectFit:'cover',borderRadius:12}} />
            <div style={{position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center',fontSize:30,background:'rgba(0,0,0,.25)',borderRadius:12}}>▶</div>
          </div>
        </div>

        {/* VIDEO + ICON KANAN KAYAK TIKTOK */}
        <div ref={playerRef} style={{marginTop:16,background:'#000',borderRadius:12,overflow:'hidden',position:'relative'}}>
          <video key={current} ref={videoRef} controls playsInline preload="metadata" poster="/thumb.jpg" style={{width:'100%',display:'block',aspectRatio:'9/16',maxHeight:520,background:'#000'}} src={VIDEOS[current]} />
          {/* HATI GEDE PAS DI-LIKE */}
          <div id="big-heart" style={{display:'none',position:'absolute',inset:0,alignItems:'center',justifyContent:'center',fontSize:90,pointerEvents:'none'}}>❤️</div>
          {/* BAR ICON KANAN */}
          <div style={{position:'absolute',right:10,top:'50%',transform:'translateY(-50%)',display:'flex',flexDirection:'column',gap:14,alignItems:'center',zIndex:10}}>
            {/* FOTO PROFIL + FOLLOW */}
            <div style={{position:'relative',textAlign:'center'}}>
              <img src="/thumb.jpg" style={{width:44,height:44,borderRadius:'50%',objectFit:'cover',border:'2px solid #fff'}} />
              <div onClick={()=>setFollowed(!followed)} style={{position:'absolute',bottom:-8,left:'50%',transform:'translateX(-50%)',width:20,height:20,borderRadius:'50%',background: followed ? '#22c55e' : '#ef4444',color:'#fff',fontSize:13,display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',fontWeight:900}}>{followed ? "✓" : "+"}</div>
              <div style={{fontSize:9,marginTop:10}}>{followed ? "Mengikuti" : "Follow"}</div>
            </div>
            {/* LOVE */}
            <div onClick={toggleLike} style={{textAlign:'center',cursor:'pointer'}}>
              <div style={{fontSize:34,filter: liked ? 'none' : 'grayscale(1) brightness(2)'}}>❤️</div>
              <div style={{fontSize:11,fontWeight:700}}>{(likeCount/1000).toFixed(1)}K</div>
            </div>
            {/* BINTANG / SAVE */}
            <div onClick={()=>setSaved(!saved)} style={{textAlign:'center',cursor:'pointer'}}>
              <div style={{fontSize:30}}>{saved ? "⭐" : "☆"}</div>
              <div style={{fontSize:10}}>10.8m</div>
              <div style={{fontSize:9,color:'#9ca3af'}}>{saved ? "Tersimpan" : "Daftar"}</div>
            </div>
            {/* SAVE VIDEO */}
            <div onClick={()=>setSaved(!saved)} style={{textAlign:'center',cursor:'pointer'}}>
              <div style={{fontSize:28}}>📥</div>
              <div style={{fontSize:9}}>Simpan</div>
            </div>
            {/* SHARE */}
            <div onClick={()=>setShowShare(true)} style={{textAlign:'center',cursor:'pointer'}}>
              <div style={{fontSize:28}}>↗️</div>
              <div style={{fontSize:9}}>Bagikan</div>
            </div>
          </div>
          <div style={{padding:'10px 12px',fontSize:14,textAlign:'center'}}>🎬 Lagi muter: <b>Ep {current}</b> • {liked ? "❤️ Kamu suka video ini!" : "Pencet ❤️ kalo suka"} • Kecepatan: {speed}x</div>
        </div>

        {/* KONTROL KUALITAS + KECEPATAN + UNDUH */}
        <div style={{marginTop:12,background:'#1e1b3a',borderRadius:12,padding:12}}>
          <div style={{fontWeight:800,marginBottom:8}}>Kualitas</div>
          <div style={{display:'flex',gap:8,flexWrap:'wrap',fontSize:12}}>
            <button onClick={()=>{if(videoRef.current) videoRef.current.playbackRate=1; setSpeed(1);}} style={{padding:'8px 12px',borderRadius:8,border:'none',background: speed===1 ? '#a855f7' : '#2a2340',color:'#fff'}}>Kecepatan: 1.0x</button>
            <button onClick={()=>{if(videoRef.current) videoRef.current.playbackRate=1.5; setSpeed(1.5);}} style={{padding:'8px 12px',borderRadius:8,border:'none',background: speed===1.5 ? '#a855f7' : '#2a2340',color:'#fff'}}>1.5x</button>
            <button onClick={()=>{if(videoRef.current) videoRef.current.playbackRate=2; setSpeed(2);}} style={{padding:'8px 12px',borderRadius:8,border:'none',background: speed===2 ? '#a855f7' : '#2a2340',color:'#fff'}}>2x</button>
            <span style={{padding:'8px 12px',background:'#2a2340',borderRadius:8}}>HD • 720P</span>
          </div>
          <button onClick={downloadEp} style={{width:'100%',marginTop:10,padding:12,borderRadius:10,border:'none',background:'linear-gradient(90deg,#f59e0b,#ec4899)',color:'#fff',fontWeight:800}}>☁️ Unduh Ep {current} - Tonton Offline</button>
          <button onClick={()=>alert("Terima kasih, laporanmu udah dikirim. Tim AZKAFAR.TV akan cek video ini.")} style={{width:'100%',marginTop:8,padding:10,borderRadius:10,border:'none',background:'transparent',color:'#9ca3af',fontSize:12}}>📢 Laporkan Video</button>
        </div>

        <div style={{display:'flex',gap:10,marginTop:12}}>
          <button onClick={()=>playEp(1)} style={{flex:1,padding:13,borderRadius:12,border:'none',fontWeight:800,background:'linear-gradient(90deg,#7c3aed,#ec4899)',color:'#fff'}}>▶ Lanjut Tonton</button>
          <a href={AD_URL} target="_blank" style={{flex:1,padding:13,borderRadius:12,background:'transparent',color:'#fff',border:'1.5px solid #a855f7',fontWeight:800,textAlign:'center',textDecoration:'none'}}>Detail ⓘ</a>
        </div>
      </div>

      {/* POPUP SHARE KE SEMUA SOSMED */}
      {showShare && (
        <div onClick={()=>setShowShare(false)} style={{position:'fixed',inset:0,background:'rgba(0,0,0,.7)',zIndex:100,display:'flex',alignItems:'flex-end'}}>
          <div onClick={(e)=>e.stopPropagation()} style={{width:'100%',background:'#1e1b3a',borderRadius:'20px 20px 0 0',padding:20}}>
            <div style={{fontWeight:800,fontSize:17,marginBottom:4}}>Bagikan Ep {current} ke:</div>
            <div style={{fontSize:12,color:'#9ca3af',marginBottom:14}}>DI HINA MANTAN DI BALAS TAKDIR - Gratis di AZKAFAR.TV</div>
            <div style={{display:'flex',justifyContent:'space-around',textAlign:'center'}}>
              <div onClick={()=>shareTo("whatsapp")} style={{cursor:'pointer'}}><div style={{fontSize:32}}>💬</div><div style={{fontSize:11}}>WhatsApp</div></div>
              <div onClick={()=>shareTo("facebook")} style={{cursor:'pointer'}}><div style={{fontSize:32}}>📘</div><div style={{fontSize:11}}>Facebook</div></div>
              <div onClick={()=>shareTo("instagram")} style={{cursor:'pointer'}}><div style={{fontSize:32}}>📸</div><div style={{fontSize:11}}>Instagram</div></div>
              <div onClick={()=>shareTo("tiktok")} style={{cursor:'pointer'}}><div style={{fontSize:32}}>🎵</div><div style={{fontSize:11}}>TikTok</div></div>
              <div onClick={()=>shareTo("telegram")} style={{cursor:'pointer'}}><div style={{fontSize:32}}>✈️</div><div style={{fontSize:11}}>Telegram</div></div>
              <div onClick={()=>shareTo("copy")} style={{cursor:'pointer'}}><div style={{fontSize:32}}>🔗</div><div style={{fontSize:11}}>Copy Link</div></div>
            </div>
            <button onClick={()=>setShowShare(false)} style={{width:'100%',marginTop:16,padding:12,borderRadius:10,border:'none',background:'#2a2340',color:'#fff'}}>Tutup</button>
          </div>
        </div>
      )}

      <a href={AD_URL} target="_blank" style={{display:'block',margin:'16px 14px 0',background:'linear-gradient(90deg,#f59e0b,#ec4899)',padding:14,borderRadius:12,textAlign:'center',color:'#fff',fontWeight:800,textDecoration:'none',fontSize:14}}>
        🔥 KLIK DI SINI - NONTON GRATIS TANPA IKLAN 🔥
      </a>

      <div style={{padding:'20px 14px'}}>
        <h3 style={{fontSize:21,margin:'0 0 14px'}}>Pilih Episode - Urut 1 sampai 14</h3>
        <div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:14}}>
          {([[1,14],[15,30],[31,60],[61,90],[91,102]] as [number,number][]).map(([a,b]) => (
            <button key={a} onClick={()=>setRange([a,b])} style={{padding:'10px 16px',borderRadius:10,border:'none',fontWeight:700,background: range[0]===a ? 'linear-gradient(90deg,#7c3aed,#ec4899)' : '#2a2340',color:'#fff'}}>{a}-{b}</button>
          ))}
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(4, minmax(0,1fr))',gap:10,width:'100%'}}>
          {eps.map((n) => (
            <div key={n} onClick={()=>playEp(n)} style={{padding:'15px 0',textAlign:'center',borderRadius:10,background: n===current ? 'linear-gradient(135deg,#7c3aed,#ec4899)' : '#0f0a25',border:'1.5px solid #7c3aed',fontWeight:700,fontSize:14,cursor:'pointer'}}>Ep {n}</div>
          ))}
        </div>
      </div>
      <div style={{textAlign:'center',fontSize:11,color:'#9ca3af'}}>AZKAFAR.TV • DOLARSHORT • Streaming Gratis 24/7</div>
    </div>
  );
}
