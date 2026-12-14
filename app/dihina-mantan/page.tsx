"use client";
import { useState, useEffect } from "react";

// KODE IKLAN LU - JANGAN DIHAPUS!
const AD_URL = "https://asiafilm.org/4/bdbc5525d9985fb792fb7b3b7c6d2edf";

export default function DihinaMantan() {
  const [ep, setEp] = useState(14);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(12800);
  const [followed, setFollowed] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState<number[]>([]);

  useEffect(() => {
    const s = document.createElement("script");
    s.src = AD_URL; s.async = true; document.head.appendChild(s);
    const dl = localStorage.getItem("downloaded-eps");
    if (dl) setDownloaded(JSON.parse(dl));
    const lk = localStorage.getItem("liked-dihina");
    if (lk === "1") { setLiked(true); setLikeCount(12801); }
    const fl = localStorage.getItem("follow-azkafar");
    if (fl === "1") setFollowed(true);
    const sv = localStorage.getItem("saved-dramas");
    if (sv && JSON.parse(sv).includes("dihina-mantan")) setSaved(true);
    return () => { document.head.removeChild(s); };
  }, []);

  const toggleLike = () => {
    const next = !liked;
    setLiked(next);
    setLikeCount(next ? likeCount + 1 : likeCount - 1);
    localStorage.setItem("liked-dihina", next ? "1" : "0");
    if (next) window.open(AD_URL, "_blank");
  };

  const toggleFollow = () => {
    const next = !followed;
    setFollowed(next);
    localStorage.setItem("follow-azkafar", next ? "1" : "0");
  };

  const toggleSave = () => {
    const next = !saved;
    setSaved(next);
    const old = JSON.parse(localStorage.getItem("saved-dramas") || "[]");
    const nextList = next ? [...old, "dihina-mantan"] : old.filter((x: string) => x !== "dihina-mantan");
    localStorage.setItem("saved-dramas", JSON.stringify(nextList));
  };

  const handleDownload = () => {
    if (!downloaded.includes(ep)) {
      const next = [...downloaded, ep];
      setDownloaded(next);
      localStorage.setItem("downloaded-eps", JSON.stringify(next));
      window.open(AD_URL, "_blank");
    }
  };

  const shareUrl = typeof window !== "undefined" ? window.location.href : "https://azkafar.tv/dihina-mantan";
  const shareText = "NONTON GRATIS! DI HINA MANTAN DI BALAS TAKDIR - Ep " + ep + " di AZKAFAR.TV 🔥";

  const copyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{minHeight:'100vh',backgroundColor:'#070412',color:'#fff',backgroundImage:"url('/bg.jpg')",backgroundSize:'cover',backgroundPosition:'center',paddingBottom:20}}>
      {/* HEADER */}
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'14px 16px'}}>
        <a href="/" style={{color:'#fff',textDecoration:'none',fontSize:20}}>←</a>
        <div style={{fontWeight:900,color:'#38bdf8'}}>▶ AZKAFAR<span style={{color:'#ec4899'}}>.TV</span></div>
        <div style={{width:20}}></div>
      </div>

      {/* VIDEO + ICON SAMPING KAYA TIKTOK */}
      <div style={{margin:'0 12px',position:'relative',background:'#000',borderRadius:20,overflow:'hidden',aspectRatio:'16/9'}}>
        <img src="/thumb.jpg" style={{width:'100%',height:'100%',objectFit:'cover',position:'absolute',inset:0}} />
        <div style={{position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center',background:'rgba(0,0,0,.35)'}}>
          <div onClick={() => window.open(AD_URL, "_blank")} style={{width:68,height:68,borderRadius:999,background:'rgba(255,255,255,.95)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:26,color:'#000',cursor:'pointer'}}>▶</div>
        </div>
        <div style={{position:'absolute',top:10,left:10,background:'rgba(0,0,0,.6)',padding:'5px 10px',borderRadius:999,fontSize:11}}>Ep {ep} / 102 • Sedang Tayang</div>
        <div style={{position:'absolute',bottom:10,left:10,fontSize:11,background:'rgba(0,0,0,.6)',padding:'5px 10px',borderRadius:999}}>▶ 12.5K ditonton • Gratis</div>

        {/* ICON KANAN - LOVE, FOLLOW, SAVE, SHARE */}
        <div style={{position:'absolute',right:10,bottom:10,display:'flex',flexDirection:'column',alignItems:'center',gap:14}}>
          {/* AVATAR LOGO + FOLLOW + */}
          <div style={{position:'relative',textAlign:'center'}}>
            <img src="/logo.jpg" style={{width:46,height:46,borderRadius:999,border:'2px solid #fff',objectFit:'cover',background:'#000',display:'block'}} />
            <div onClick={toggleFollow} style={{position:'absolute',bottom:-8,left:'50%',transform:'translateX(-50%)',width:20,height:20,borderRadius:999,background: followed ? '#22c55e' : '#ef4444',display:'flex',alignItems:'center',justifyContent:'center',fontSize:14,fontWeight:900,cursor:'pointer',border:'2px solid #fff'}}>{followed ? '✓' : '+'}</div>
            <div style={{fontSize:9,marginTop:10}}>{followed ? 'Diikuti' : 'Follow'}</div>
          </div>

          {/* LOVE MERAH */}
          <div onClick={toggleLike} style={{textAlign:'center',cursor:'pointer'}}>
            <div style={{fontSize:34,lineHeight:1,filter: liked ? 'drop-shadow(0 0 8px #ef4444)' : 'none',transform: liked ? 'scale(1.15)' : 'scale(1)',transition:'all .2s'}}>{liked ? '❤️' : '🤍'}</div>
            <div style={{fontSize:11,fontWeight:800,marginTop:2}}>{likeCount >= 1000 ? (likeCount/1000).toFixed(1) + 'K' : likeCount}</div>
          </div>

          {/* SAVE VIDEO */}
          <div onClick={toggleSave} style={{textAlign:'center',cursor:'pointer'}}>
            <div style={{fontSize:30}}>{saved ? '🔖' : '📌'}</div>
            <div style={{fontSize:11}}>{saved ? 'Tersimpan' : 'Simpan'}</div>
          </div>

          {/* SHARE */}
          <div onClick={() => setShowShare(true)} style={{textAlign:'center',cursor:'pointer'}}>
            <div style={{fontSize:30}}>↗️</div>
            <div style={{fontSize:11}}>Bagikan</div>
          </div>

          {/* DOWNLOAD */}
          <div onClick={handleDownload} style={{textAlign:'center',cursor:'pointer'}}>
            <div style={{fontSize:28}}>{downloaded.includes(ep) ? '✅' : '⬇️'}</div>
            <div style={{fontSize:11}}>{downloaded.includes(ep) ? 'Terunduh' : 'Unduh'}</div>
          </div>
        </div>
      </div>

      {/* JUDUL + TOMBOL */}
      <div style={{padding:'16px 14px'}}>
        <h1 style={{fontSize:22,margin:0,lineHeight:1.3}}>DI HINA MANTAN DI BALAS TAKDIR</h1>
        <p style={{fontSize:12,color:'#9ca3af',margin:'8px 0'}}>Romance • Drama • 102 Episode • AZKAFAR.TV • {followed ? '✅ Kamu sudah Follow AZKAFAR.TV' : 'Follow biar gak ketinggalan Ep baru!'}</p>
        <div style={{display:'flex',gap:10}}>
          <button onClick={toggleLike} style={{flex:1,padding:12,borderRadius:12,border:'none',background: liked ? '#ef4444' : '#2a2340',color:'#fff',fontWeight:800}}>{liked ? '❤️ Disukai' : '🤍 Suka'}</button>
          <button onClick={toggleSave} style={{flex:1,padding:12,borderRadius:12,border:'1.5px solid #a855f7',background:'transparent',color:'#fff',fontWeight:800}}>{saved ? '✓ Tersimpan' : '🔖 Simpan'}</button>
          <button onClick={() => setShowShare(true)} style={{flex:1,padding:12,borderRadius:12,border:'none',background:'#25D366',color:'#fff',fontWeight:800}}>↗️ Bagikan</button>
        </div>
      </div>

      {/* EPISODE */}
      <div style={{padding:'0 14px'}}>
        <h3 style={{margin:'10px 0'}}>Semua Episode (102)</h3>
        <div style={{display:'flex',flexWrap:'wrap',gap:8}}>
          {Array.from({length:20}, (_, i) => i + 1).map(n => (
            <button key={n} onClick={() => { setEp(n); window.open(AD_URL, "_blank"); window.scrollTo({top:0,behavior:'smooth'}); }} style={{padding:'10px 14px',borderRadius:10,border:'none',background: ep===n ? 'linear-gradient(90deg,#7c3aed,#ec4899)' : '#1e1b3a',color:'#fff',fontWeight: ep===n ? 800 : 400}}>Ep {n}</button>
          ))}
        </div>
        <div style={{fontSize:12,color:'#9ca3af',marginTop:10}}>Ep 21-102 akan dibuka setelah Ep 20 ditonton. Ep baru tiap hari!</div>
      </div>

      {/* POPUP SHARE KE SEMUA SOSMED */}
      {showShare && (
        <div onClick={() => setShowShare(false)} style={{position:'fixed',inset:0,background:'rgba(0,0,0,.7)',zIndex:100,display:'flex',alignItems:'flex-end'}}>
          <div onClick={(e) => e.stopPropagation()} style={{width:'100%',background:'#1e1b3a',borderRadius:'20px 20px 0 0',padding:20}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <div style={{fontWeight:800,fontSize:17}}>Bagikan ke Teman</div>
              <div onClick={() => setShowShare(false)} style={{cursor:'pointer',fontSize:20}}>✕</div>
            </div>
            <div style={{fontSize:12,color:'#9ca3af',margin:'6px 0 16px'}}>DI HINA MANTAN - Ep {ep} • Gratis di AZKAFAR.TV</div>
            <div style={{display:'flex',justifyContent:'space-around',textAlign:'center'}}>
              <a href={`https://wa.me/?text=${encodeURIComponent(shareText + " " + shareUrl)}`} target="_blank" style={{textDecoration:'none',color:'#fff'}}><div style={{width:52,height:52,borderRadius:999,background:'#25D366',display:'flex',alignItems:'center',justifyContent:'center',fontSize:24}}>💬</div><div style={{fontSize:11,marginTop:6}}>WhatsApp</div></a>
              <a href={`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`} target="_blank" style={{textDecoration:'none',color:'#fff'}}><div style={{width:52,height:52,borderRadius:999,background:'#229ED9',display:'flex',alignItems:'center',justifyContent:'center',fontSize:24}}>✈️</div><div style={{fontSize:11,marginTop:6}}>Telegram</div></a>
              <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`} target="_blank" style={{textDecoration:'none',color:'#fff'}}><div style={{width:52,height:52,borderRadius:999,background:'#1877F2',display:'flex',alignItems:'center',justifyContent:'center',fontSize:24}}>f</div><div style={{fontSize:11,marginTop:6}}>Facebook</div></a>
              <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText + " " + shareUrl)}`} target="_blank" style={{textDecoration:'none',color:'#fff'}}><div style={{width:52,height:52,borderRadius:999,background:'#000',display:'flex',alignItems:'center',justifyContent:'center',fontSize:20,border:'1px solid #fff'}}>𝕏</div><div style={{fontSize:11,marginTop:6}}>X / Twitter</div></a>
              <a href={`https://www.instagram.com/`} target="_blank" style={{textDecoration:'none',color:'#fff'}}><div style={{width:52,height:52,borderRadius:999,background:'linear-gradient(45deg,#f09433,#dc2743,#bc1888)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:24}}>📷</div><div style={{fontSize:11,marginTop:6}}>Instagram</div></a>
            </div>
            <button onClick={copyLink} style={{width:'100%',marginTop:18,padding:13,borderRadius:12,border:'none',background: copied ? '#22c55e' : '#2a2340',color:'#fff',fontWeight:800}}>{copied ? '✅ Link Tersalin!' : '🔗 Salin Link'}</button>
            <div style={{fontSize:11,color:'#9ca3af',textAlign:'center',marginTop:8}}>Buat TikTok: pencet Salin Link, paste di bio / caption TikTok lu.</div>
          </div>
        </div>
      )}
    </div>
  );
    }
