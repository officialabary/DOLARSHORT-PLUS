"use client";
import { useState } from "react";

export default function Page() {
  const [current, setCurrent] = useState(61);
  const [range, setRange] = useState<[number, number]>([61, 90]);

  const eps: number[] = [];
  for (let i = range[0]; i <= range[1]; i++) eps.push(i);

  return (
    <div style={{minHeight:'100vh',backgroundColor:'#070412',color:'#fff',backgroundImage:"url('/bg.jpg')",backgroundSize:'cover',backgroundPosition:'center top',backgroundRepeat:'no-repeat',paddingBottom:90}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'18px 16px'}}>
        <div style={{fontWeight:900,fontSize:19,color:'#38bdf8',letterSpacing:.5}}>▶ AZKAFAR<span style={{color:'#ec4899'}}>.TV</span></div>
        <div style={{fontSize:20}}>🔍 🔔 👤</div>
      </div>

      <div style={{margin:'0 14px',background:'rgba(15,10,35,.92)',border:'1px solid rgba(255,255,255,.12)',borderRadius:22,padding:18}}>
        <span style={{display:'inline-block',background:'linear-gradient(90deg,#7c3aed,#ec4899)',padding:'7px 13px',borderRadius:999,fontSize:12,fontWeight:800}}>✓ SERBA GRATIS</span>
        <h1 style={{fontSize:32,lineHeight:1.15,margin:'14px 0'}}>Gratis semua episode,<br/>tanpa bayar</h1>
        <div style={{display:'flex',gap:12,background:'rgba(0,0,0,.35)',border:'1px solid rgba(255,255,255,.12)',borderRadius:16,padding:12,alignItems:'center'}}>
          <div style={{flex:1,minWidth:0}}>
            <h2 style={{fontSize:19,lineHeight:1.3,margin:0}}>DI HINA MANTAN DI BALAS TAKDIR</h2>
            <p style={{fontSize:11,color:'#c4b5fd',marginTop:6}}>Romance • Drama • 102 episode • 2024 • 24m</p>
          </div>
          <img src="/thumb.jpg" alt="thumbnail" style={{width:92,height:108,objectFit:'cover',borderRadius:12,flexShrink:0}} />
        </div>
        <div style={{display:'flex',gap:10,marginTop:16}}>
          <button onClick={()=>setCurrent(61)} style={{flex:1,padding:13,borderRadius:12,border:'none',fontWeight:800,fontSize:14,background:'linear-gradient(90deg,#7c3aed,#ec4899)',color:'#fff',cursor:'pointer'}}>▶ Lanjut Tonton</button>
          <button style={{flex:1,padding:13,borderRadius:12,background:'transparent',color:'#fff',border:'1.5px solid #a855f7',fontWeight:800,fontSize:14}}>Detail ⓘ</button>
        </div>
        <div style={{marginTop:16,background:'#000',borderRadius:12,padding:12,textAlign:'center',fontSize:14}}>
          🎬 Lagi muter: <b>Ep {current}</b>
        </div>
      </div>

      <div style={{padding:'20px 14px'}}>
        <h3 style={{fontSize:21,margin:'0 0 14px'}}>Pilih Episode</h3>
        <div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:14}}>
          {([[1,30],[31,60],[61,90],[91,102]] as [number,number][]).map(([a,b]) => (
            <button key={a} onClick={()=>setRange([a,b])} style={{padding:'10px 16px',borderRadius:10,border:'none',fontWeight:700,cursor:'pointer',background: range[0]===a ? 'linear-gradient(90deg,#7c3aed,#ec4899)' : '#2a2340',color:'#fff'}}>{a}-{b}</button>
          ))}
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(4, minmax(0,1fr))',gap:10,width:'100%'}}>
          {eps.map((n) => (
            <div key={n} onClick={()=>setCurrent(n)} style={{padding:'15px 0',textAlign:'center',borderRadius:10,background: n===current ? 'linear-gradient(135deg,#7c3aed,#ec4899)' : '#0f0a25',border:'1.5px solid #7c3aed',fontWeight:700,fontSize:14,cursor:'pointer',whiteSpace:'nowrap',overflow:'hidden'}}>Ep {n}</div>
          ))}
        </div>
      </div>

      <div style={{textAlign:'center',fontSize:11,color:'#9ca3af',padding:'10px 0'}}>AZKAFAR.TV • DOLARSHORT • Streaming Gratis 24/7</div>
    </div>
  );
}
