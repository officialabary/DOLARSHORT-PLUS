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
  const playerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // ICON VIDEO - LIKE / FOLLOW / SAVE / SHARE
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(12500);
  const [followed, setFollowed] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const s = document.createElement("script");
    s.src = AD_URL;
    s.async = true;
    document.head.appendChild(s);
    return () => { document.head.removeChild(s); };
  }, []);

  const eps: number[] = [];
  for (let i = range[0]; i <= range[1]; i++) eps.push(i);

  const playEp = (n: number) => {
    setCurrent(n);
    window.open(AD_URL, "_blank");
    setTimeout(() => {
      playerRef.current?.scrollIntoView({behavior:'smooth', block:'center'});
      videoRef.current?.play();
    }, 150);
  };

  const toggleLike = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  const shareLink = typeof window !== "undefined" ? window.location.href : "";
  const shareText = `Nonton DI HINA MANTAN DI BALAS TAKDIR - Ep ${current} GRATIS di AZKAFAR.TV!`;

  const copyLink = async () => {
    try { await navigator.clipboard.writeText(shareLink); } catch {}
    setCopied(true);
    setTimeout(()=>setCopied(false), 2000);
  };

  return (
    <div style={{minHeight:'100vh',backgroundColor:'#070412',color:'#fff',backgroundImage:"url('/bg.jpg')",backgroundSize:'cover',backgroundPosition:'center top',paddingBottom:90}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'18px 16px'}}>
        <div style={{fontWeight:900,fontSize:19,color:'#38bdf8'}}>▶ AZKAFAR<span style={{color:'#ec4899'}}>.TV</span></div>
        <div style={{fontSize:20}}>🔍 🔔 👤</div>
      </div>

      <div style={{margin:'0 14px',background:'rgba(15,10,35,.92)',border:'1px solid rgba(255,255,255,.12)',borderRadius:22,padding:18}}>
        <span style={{display:'inline-block',background:'linear-gradient(90deg,#7c3aed,#ec4899)',padding:'7px 13px',borderRadius:999,fontSize:12,fontWeight:800}}>✓ SERBA GRATIS</span>
        <h1 style={{fontSize:32,lineHeight:1.15,margin:'14px 0'}}>Gratis semua episode,<br/>tanpa bayar</h1>

        {/* ATAS: CUMA THUMBNAIL FOTO AJA, GAK JADI VIDEO LAGI */}
        <div style={{display:'flex',gap:12,background:'rgba(0,0,0,.35)',borderRadius:16,padding:12,alignItems:'center'}}>
          <div style={{flex:1,minWidth:0}}>
            <h2 style={{fontSize:19,lineHeight:1.3,margin:0}}>DI HINA MANTAN DI BALAS TAKDIR</h2>
            <p style={{fontSize:11,color:'#c4b5fd',marginTop:6}}>Romance • Drama • 102 episode • 2024 • 24m</p>
            <p style={{fontSize:11,color:'#4ade80',marginTop:6}}>▶ Pencet foto di kanan buat nonton</p>
          </div>
          <div onClick={()=>playEp(current)} style={{position:'relative',width:92,height:108,flexShrink:0,cursor:'pointer'}}>
            <img src="/thumb.jpg" style={{width:'100%',height:'100%',objectFit:'cover',borderRadius:12}} />
            <div style={{position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center',fontSize:30,background:'rgba(0,0,0,.25)',borderRadius:12}}>▶</div>
          </div>
        </div>

        {/* VIDEO + ICON SAMPING KAYA TIKTOK */}
        <div ref={playerRef} style={{marginTop:16,background:'#000',borderRadius:12,overflow:'hidden',position:'relative'}}>
          <video key={current} ref={videoRef} controls playsInline preload="metadata" poster="/thumb.jpg" style={{width:'100%',display:'block',aspectRatio:'9/16',maxHeight:520,background:'#000'}} src={VIDEOS[current]} />

          {/* ICON KANAN - NEMPEL DI VIDEO */}
          <div style={{position:'absolute',right:10,top:'50%',transform:'translateY(-50%)',display:'flex',flexDirection:'column',alignItems:'center',gap:14,zIndex:10}}>
            {/* AVATAR LOGO + FOLLOW + */}
            <div style={{position:'relative',textAlign:'center'}}>
              <img src="/logo.jpg" style={{width:46,height:46,borderRadius:999,border:'2px solid #fff',objectFit:'cover',background:'#000',display:'block'}} />
              <div onClick={()=>setFollowed(!followed)} style={{position:'absolute',bottom:-8,left:'50%',transform:'translateX(-50%)',width:20,height:20,borderRadius:999,background: followed ? '#22c55e' : '#ec4899',color:'#fff',fontSize:14,lineHeight:'20px',textAlign:'center',cursor:'pointer',border:'2px solid #fff'}}>{followed ? '✓' : '+'}</div>
              <div style={{fontSize:9,marginTop:10,color:'#fff',textShadow:'0 1px 3px #000'}}>{followed ? 'Diikuti' : 'Follow'}</div>
            </div>

            {/* LOVE MERAH */}
            <div onClick={toggleLike} style={{textAlign:'center',cursor:'pointer'}}>
              <div style={{width:46,height:46,borderRadius:999,background:'rgba(0,0,0,.55)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:26,border: liked ? '2px solid #ef4444' : '1px solid rgba(255,255,255,.3)'}}>{liked ? '❤️' : '🤍'}</div>
              <div style={{fontSize:11,fontWeight:700,marginTop:4,textShadow:'0 1px 3px #000'}}>{likeCount >= 1000 ? (likeCount/1000).toFixed(1)+'K' : likeCount}</div>
            </div>

            {/* SAVE */}
            <div onClick={()=>setSaved(!saved)} style={{textAlign:'center',cursor:'pointer'}}>
              <div style={{width:46,height:46,borderRadius:999,background:'rgba(0,0,0,.55)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:22,border: saved ? '2px solid #f59e0b' : '1px solid rgba(255,255,255,.3)'}}>{saved ? '🔖' : '📑'}</div>
              <div style={{fontSize:11,fontWeight:700,marginTop:4,textShadow:'0 1px 3px #000'}}>{saved ? 'Tersimpan' : 'Simpan'}</div>
            </div>

            {/* SHARE */}
            <div onClick={()=>setShowShare(true)} style={{textAlign:'center',cursor:'pointer'}}>
              <div style={{width:46,height:46,borderRadius:999,background:'rgba(0,0,0,.55)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:22,border:'1px solid rgba(255,255,255,.3)'}}>↗️</div>
              <div style={{fontSize:11,fontWeight:700,marginTop:4,textShadow:'0 1px 3px #000'}}>Bagikan</div>
            </div>

            {/* DOWNLOAD */}
            <a href={VIDEOS[current]} download target="_blank" style={{textAlign:'center',textDecoration:'none',color:'#fff'}}>
              <div style={{width:46,height:46,borderRadius:999,background:'rgba(0,0,0,.55)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:22,border:'1px solid rgba(255,255,255,.3)'}}>⬇️</div>
              <div style={{fontSize:11,fontWeight:700,marginTop:4,textShadow:'0 1px 3px #000'}}>Unduh</div>
            </a>
          </div>

          <div style={{padding:'10px 12px',fontSize:14,textAlign:'center'}}>🎬 Lagi muter: <b>Ep {current}</b> • 14 Episode • ❤️ {likeCount.toLocaleString()} suka • {followed ? '✅ Udah Follow' : '➕ Follow AZKAFAR.TV'}</div>
        </div>

        <div style={{display:'flex',gap:10,marginTop:12}}>
          <button onClick={()=>playEp(1)} style={{flex:1,padding:13,borderRadius:12,border:'none',fontWeight:800,background:'linear-gradient(90deg,#7c3aed,#ec4899)',color:'#fff'}}>▶ Lanjut Tonton</button>
          <a href={AD_URL} target="_blank" style={{flex:1,padding:13,borderRadius:12,background:'transparent',color:'#fff',border:'1.5px solid #a855f7',fontWeight:800,textAlign:'center',textDecoration:'none'}}>Detail ⓘ</a>
        </div>
      </div>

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

      {/* POPUP SHARE KE SEMUA SOSMED + WA */}
      {showShare && (
        <div onClick={()=>setShowShare(false)} style={{position:'fixed',inset:0,background:'rgba(0,0,0,.7)',zIndex:100,display:'flex',alignItems:'flex-end',justifyContent:'center'}}>
          <div onClick={(e)=>e.stopPropagation()} style={{background:'#1e1b3a',width:'100%',maxWidth:500,borderRadius:'20px 20px 0 0',padding:20,paddingBottom:30}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <div style={{fontWeight:800,fontSize:16}}>Bagikan Ep {current}</div>
              <div onClick={()=>setShowShare(false)} style={{cursor:'pointer',fontSize:20}}>✕</div>
            </div>
            <div style={{fontSize:12,color:'#9ca3af',marginTop:4}}>DI HINA MANTAN DI BALAS TAKDIR - Ep {current} • Gratis di AZKAFAR.TV</div>
            <div style={{display:'flex',gap:12,marginTop:18,overflowX:'auto'}}>
              <a href={`https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareLink)}`} target="_blank" style={{textAlign:'center',textDecoration:'none',color:'#fff',minWidth:60}}>
                <div style={{width:52,height:52,borderRadius:999,background:'#25D366',display:'flex',alignItems:'center',justifyContent:'center',fontSize:24,margin:'0 auto'}}>💬</div>
                <div style={{fontSize:11,marginTop:6}}>WhatsApp</div>
              </a>
              <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareLink)}`} target="_blank" style={{textAlign:'center',textDecoration:'none',color:'#fff',minWidth:60}}>
                <div style={{width:52,height:52,borderRadius:999,background:'#1877F2',display:'flex',alignItems:'center',justifyContent:'center',fontSize:24,margin:'0 auto'}}>f</div>
                <div style={{fontSize:11,marginTop:6}}>Facebook</div>
              </a>
              <a href={`https://t.me/share/url?url=${encodeURIComponent(shareLink)}&text=${encodeURIComponent(shareText)}`} target="_blank" style={{textAlign:'center',textDecoration:'none',color:'#fff',minWidth:60}}>
                <div style={{width:52,height:52,borderRadius:999,background:'#229ED9',display:'flex',alignItems:'center',justifyContent:'center',fontSize:24,margin:'0 auto'}}>✈️</div>
                <div style={{fontSize:11,marginTop:6}}>Telegram</div>
              </a>
              <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareLink)}`} target="_blank" style={{textAlign:'center',textDecoration:'none',color:'#fff',minWidth:60}}>
                <div style={{width:52,height:52,borderRadius:999,background:'#000',border:'1px solid #fff',display:'flex',alignItems:'center',justifyContent:'center',fontSize:20,margin:'0 auto'}}>𝕏</div>
                <div style={{fontSize:11,marginTop:6}}>X / Twitter</div>
              </a>
              <div onClick={copyLink} style={{textAlign:'center',cursor:'pointer',minWidth:60}}>
                <div style={{width:52,height:52,borderRadius:999,background:'#2a2340',display:'flex',alignItems:'center',justifyContent:'center',fontSize:22,margin:'0 auto'}}>🔗</div>
                <div style={{fontSize:11,marginTop:6}}>{copied ? '✅ Tersalin!' : 'Salin Link'}</div>
              </div>
            </div>
            <button onClick={()=>{window.open(AD_URL,'_blank'); setShowShare(false);}} style={{width:'100%',marginTop:18,padding:13,borderRadius:12,border:'none',background:'linear-gradient(90deg,#f59e0b,#ec4899)',color:'#fff',fontWeight:800}}>🔥 Bagikan & Nonton Tanpa Iklan</button>
          </div>
        </div>
      )}

      <div style={{textAlign:'center',fontSize:11,color:'#9ca3af'}}>AZKAFAR.TV • DOLARSHORT • Streaming Gratis 24/7</div>
    </div>
  );
}
