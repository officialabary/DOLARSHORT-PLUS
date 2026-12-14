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
  const [likeCount, setLikeCount] = useState(12500);
  const [followed, setFollowed] = useState(false);
  const [saved, setSaved] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const playerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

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
    setTimeout(() => {
      playerRef.current?.scrollIntoView({behavior:'smooth', block:'center'});
      videoRef.current?.play();
    }, 150);
  };

  const toggleLike = () => { setLiked(!liked); setLikeCount(liked ? likeCount-1 : likeCount+1); };
  const toggleFollow = () => setFollowed(!followed);
  const toggleSave = () => setSaved(!saved);
  const toggleDownload = () => { setDownloaded(!downloaded); if(!downloaded) window.open(AD_URL, "_blank"); };

  const shareText = `Nonton DI HINA MANTAN DI BALAS TAKDIR Ep ${current} GRATIS di AZKAFAR.TV`;
  const shareUrl = typeof window !== "undefined" ? window.location.href : "https://azkafar.tv/dihina-mantan";

  return (
    <div style={{minHeight:'100vh',backgroundColor:'#070412',color:'#fff',backgroundImage:"url('/bg.jpg')",backgroundSize:'cover',backgroundPosition:'center top',paddingBottom:90}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'18px 16px'}}>
        <a href="/" style={{fontWeight:900,fontSize:19,color:'#38bdf8',textDecoration:'none'}}>▶ AZKAFAR<span style={{color:'#ec4899'}}>.TV</span></a>
        <div style={{fontSize:20}}>🔍 🔔 👤</div>
      </div>

      <div style={{margin:'0 14px',background:'rgba(15,10,35,.92)',border:'1px solid rgba(255,255,255,.12)',borderRadius:22,padding:14}}>
        <span style={{display:'inline-block',background:'linear-gradient(90deg,#7c3aed,#ec4899)',padding:'6px 11px',borderRadius:999,fontSize:11,fontWeight:800}}>✓ SERBA GRATIS</span>
        <h1 style={{fontSize:22,lineHeight:1.2,margin:'10px 0 4px'}}>DI HINA MANTAN DI BALAS TAKDIR</h1>
        <p style={{fontSize:11,color:'#c4b5fd',margin:'0 0 12px'}}>Romance • Drama • 102 episode • 2024</p>

        {/* VIDEO 9:16 ALA TIKTOK + ICON KANAN */}
        <div ref={playerRef} style={{position:'relative',background:'#000',borderRadius:16,overflow:'hidden'}}>
          <video key={current} ref={videoRef} controls playsInline preload="metadata" poster="/thumb.jpg" style={{width:'100%',display:'block',aspectRatio:'9/16',maxHeight:560,background:'#000',objectFit:'cover'}} src={VIDEOS[current]} />

          {/* ICON KANAN VIDEO - KAYAK TIKTOK */}
          <div style={{position:'absolute',right:10,top:'50%',transform:'translateY(-50%)',display:'flex',flexDirection:'column',gap:14,alignItems:'center',zIndex:10}}>
            {/* LOGO + FOLLOW */}
            <div style={{position:'relative',textAlign:'center'}}>
              <img src="/logo.jpg" style={{width:46,height:46,borderRadius:999,border:'2px solid #fff',objectFit:'cover',background:'#000',display:'block'}} />
              <button onClick={toggleFollow} style={{position:'absolute',bottom:-8,left:'50%',transform:'translateX(-50%)',width:20,height:20,borderRadius:999,border:'2px solid #fff',background: followed ? '#22c55e' : '#ec4899',color:'#fff',fontSize:13,fontWeight:900,lineHeight:1,cursor:'pointer',padding:0}}>{followed ? '✓' : '+'}</button>
            </div>

            {/* LOVE MERAH */}
            <div style={{textAlign:'center'}}>
              <button onClick={toggleLike} style={{width:46,height:46,borderRadius:999,border:'none',background:'rgba(0,0,0,.55)',fontSize:24,cursor:'pointer'}}>{liked ? '❤️' : '🤍'}</button>
              <div style={{fontSize:11,fontWeight:800,marginTop:2}}>{(likeCount/1000).toFixed(1)}K</div>
            </div>

            {/* SIMPAN */}
            <div style={{textAlign:'center'}}>
              <button onClick={toggleSave} style={{width:46,height:46,borderRadius:999,border:'none',background:'rgba(0,0,0,.55)',fontSize:20,cursor:'pointer'}}>{saved ? '📋' : '📄'}</button>
              <div style={{fontSize:11,fontWeight:700}}>{saved ? 'Tersimpan' : 'Simpan'}</div>
            </div>

            {/* BAGIKAN */}
            <div style={{textAlign:'center'}}>
              <button onClick={()=>setShowShare(true)} style={{width:46,height:46,borderRadius:999,border:'none',background:'rgba(0,0,0,.55)',fontSize:20,cursor:'pointer'}}>↗️</button>
              <div style={{fontSize:11,fontWeight:700}}>Bagikan</div>
            </div>

            {/* UNDUH */}
            <div style={{textAlign:'center'}}>
              <button onClick={toggleDownload} style={{width:46,height:46,borderRadius:999,border:'none',background:'rgba(0,0,0,.55)',fontSize:20,cursor:'pointer'}}>{downloaded ? '✅' : '⬇️'}</button>
              <div style={{fontSize:11,fontWeight:700}}>{downloaded ? 'Terunduh' : 'Unduh'}</div>
            </div>
          </div>

          {/* JUDUL DI ATAS VIDEO */}
          <div style={{position:'absolute',left:10,bottom:10,right:70,background:'linear-gradient(transparent, rgba(0,0,0,.75))',padding:'20px 8px 8px',borderRadius:10}}>
            <div style={{fontSize:13,fontWeight:800}}>🎬 Lagi muter: Ep {current} • 14 Episode</div>
            <div style={{fontSize:11,color:'#e5e7eb'}}>❤️ {likeCount.toLocaleString()} suka • {followed ? '✓ Mengikuti' : '+ Follow'} AZKAFAR.TV</div>
          </div>
        </div>

        {/* TOMBOL BAWAH VIDEO - DIPERKECIL */}
        <div style={{display:'flex',gap:8,marginTop:12}}>
          <button onClick={()=>playEp(current < 14 ? current+1 : 1)} style={{flex:1,padding:'10px 8px',borderRadius:10,border:'none',fontWeight:800,background:'linear-gradient(90deg,#7c3aed,#ec4899)',color:'#fff',fontSize:13}}>▶ Lanjut Tonton</button>
          <button onClick={()=>setShowDetail(!showDetail)} style={{flex:1,padding:'10px 8px',borderRadius:10,background:'transparent',color:'#fff',border:'1.5px solid #a855f7',fontWeight:800,fontSize:13}}>Detail ⓘ</button>
        </div>
        {showDetail && <div style={{marginTop:10,background:'rgba(0,0,0,.35)',padding:10,borderRadius:10,fontSize:12,lineHeight:1.5}}>Dihina mantan, dibalas takdir! Gadis miskin yang direndahkan mantan & keluarganya, ternyata pewaris konglomerat. Sekarang giliran dia yang bikin mereka menyesal. Romance • Drama • 102 Episode.</div>}
      </div>

      <a href={AD_URL} target="_blank" style={{display:'block',margin:'16px 14px 0',background:'linear-gradient(90deg,#f59e0b,#ec4899)',padding:12,borderRadius:12,textAlign:'center',color:'#fff',fontWeight:800,textDecoration:'none',fontSize:13}}>
        🔥 KLIK DI SINI - NONTON GRATIS TANPA IKLAN 🔥
      </a>

      {/* URUTAN EPISODE - TETAP, JANGAN DIHAPUS */}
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

      {/* POPUP BAGIKAN - WA + SOSMED */}
      {showShare && (
        <div onClick={()=>setShowShare(false)} style={{position:'fixed',inset:0,background:'rgba(0,0,0,.7)',zIndex:100,display:'flex',alignItems:'flex-end'}}>
          <div onClick={(e)=>e.stopPropagation()} style={{width:'100%',background:'#1e1b3a',borderRadius:'20px 20px 0 0',padding:20}}>
            <div style={{fontWeight:800,fontSize:16,marginBottom:14}}>Bagikan Ep {current} ke:</div>
            <div style={{display:'flex',gap:12,flexWrap:'wrap'}}>
              <a href={`https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`} target="_blank" style={{flex:1,minWidth:70,background:'#25D366',color:'#fff',padding:12,borderRadius:12,textAlign:'center',textDecoration:'none',fontWeight:800,fontSize:13}}>WhatsApp</a>
              <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`} target="_blank" style={{flex:1,minWidth:70,background:'#1877F2',color:'#fff',padding:12,borderRadius:12,textAlign:'center',textDecoration:'none',fontWeight:800,fontSize:13}}>Facebook</a>
              <a href={`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`} target="_blank" style={{flex:1,minWidth:70,background:'#0088cc',color:'#fff',padding:12,borderRadius:12,textAlign:'center',textDecoration:'none',fontWeight:800,fontSize:13}}>Telegram</a>
              <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`} target="_blank" style={{flex:1,minWidth:70,background:'#000',color:'#fff',padding:12,borderRadius:12,textAlign:'center',textDecoration:'none',fontWeight:800,fontSize:13,border:'1px solid #333'}}>X / Twitter</a>
            </div>
            <button onClick={()=>{navigator.clipboard.writeText(shareUrl); alert('Link disalin!');}} style={{width:'100%',marginTop:12,padding:12,borderRadius:12,border:'1px solid #a855f7',background:'transparent',color:'#fff',fontWeight:800}}>📋 Salin Link</button>
            <button onClick={()=>setShowShare(false)} style={{width:'100%',marginTop:8,padding:12,borderRadius:12,border:'none',background:'#2a2340',color:'#fff'}}>Tutup</button>
          </div>
        </div>
      )}

      <div style={{textAlign:'center',fontSize:11,color:'#9ca3af'}}>AZKAFAR.TV • DOLARSHORT • Streaming Gratis 24/7</div>
    </div>
  );
          }
