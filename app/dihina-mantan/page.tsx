"use client";
import { useState, useEffect } from "react";

// === KODE IKLAN LU - JANGAN DIHAPUS, INI SUMBER DOLAR ===
const AD_URL = "https://asiafilm.org/4/bdbc5525d9985fb792fb7b3b7c6d2edf";

// === 14 VIDEO LU - TINGGAL GANTI LINK-NYA DI SINI AJA ===
// Kalo video lu di folder public/videos, formatnya: /videos/ep1.mp4
// Kalo video lu di Drive/YouTube, paste link-nya di sini
const VIDEOS: Record<number, string> = {
  1: "/videos/ep1.mp4",
  2: "/videos/ep2.mp4",
  3: "/videos/ep3.mp4",
  4: "/videos/ep4.mp4",
  5: "/videos/ep5.mp4",
  6: "/videos/ep6.mp4",
  7: "/videos/ep7.mp4",
  8: "/videos/ep8.mp4",
  9: "/videos/ep9.mp4",
  10: "/videos/ep10.mp4",
  11: "/videos/ep11.mp4",
  12: "/videos/ep12.mp4",
  13: "/videos/ep13.mp4",
  14: "/videos/ep14.mp4",
};

export default function Page() {
  const [current, setCurrent] = useState(1);
  const [range, setRange] = useState<[number, number]>([1, 14]);

  // LOAD IKLAN OTOMATIS PAS HALAMAN DIBUKA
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
    // Buka iklan 1x pas klik episode (biar dolar jalan), video tetep muter
    window.open(AD_URL, "_blank");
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
        <div style={{display:'flex',gap:12,background:'rgba(0,0,0,.35)',borderRadius:16,padding:12,alignItems:'center'}}>
          <div style={{flex:1,minWidth:0}}>
            <h2 style={{fontSize:19,lineHeight:1.3,margin:0}}>DI HINA MANTAN DI BALAS TAKDIR</h2>
            <p style={{fontSize:11,color:'#c4b5fd',marginTop:6}}>Romance • Drama • 102 episode • 2024 • 24m</p>
          </div>
          <img src="/thumb.jpg" style={{width:92,height:108,objectFit:'cover',borderRadius:12,flexShrink:0}} />
        </div>

        {/* PLAYER VIDEO */}
        <div style={{marginTop:16,background:'#000',borderRadius:12,overflow:'hidden'}}>
          <video key={current} controls playsInline style={{width:'100%',display:'block'}} src={VIDEOS[current]}>
            Browser lu gak support video.
          </video>
          <div style={{padding:'10px 12px',fontSize:14,textAlign:'center'}}>🎬 Lagi muter: <b>Ep {current}</b> • 14 Episode</div>
        </div>

        <div style={{display:'flex',gap:10,marginTop:12}}>
          <button onClick={()=>playEp(1)} style={{flex:1,padding:13,borderRadius:12,border:'none',fontWeight:800,background:'linear-gradient(90deg,#7c3aed,#ec4899)',color:'#fff'}}>▶ Lanjut Tonton</button>
          <a href={AD_URL} target="_blank" style={{flex:1,padding:13,borderRadius:12,background:'transparent',color:'#fff',border:'1.5px solid #a855f7',fontWeight:800,textAlign:'center',textDecoration:'none'}}>Detail ⓘ</a>
        </div>
      </div>

      {/* BANNER IKLAN - BIAR TETEP AKTIF */}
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
        <p style={{fontSize:12,color:'#9ca3af',marginTop:12,textAlign:'center'}}>Ep 15 ke atas akan aktif kalo lu udah upload video lanjutannya.</p>
      </div>
      <div style={{textAlign:'center',fontSize:11,color:'#9ca3af'}}>AZKAFAR.TV • DOLARSHORT • Streaming Gratis 24/7</div>
    </div>
  );
          }
