"use client";
import Head from "next/head";
import { useState } from "react";

export default function Page() {
  const [current] = useState(61);

  return (
    <>
    <Head>
      <meta name="monetag" content="de11e30d56182400595550a1a58214a0" />
    </Head>
    <div style={{minHeight:'100vh',backgroundColor:'#070412',color:'#fff',backgroundImage:"url('/bg.jpg')",backgroundSize:'cover',backgroundPosition:'center top',backgroundRepeat:'no-repeat',paddingBottom:90}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'18px 16px'}}>
        <div style={{fontWeight:900,fontSize:19,color:'#38bdf8',letterSpacing:.5}}>▶ AZKAFAR<span style={{color:'#ec4899'}}>.TV</span></div>
        <div style={{fontSize:20}}>🔍 🔔 👤</div>
      </div>

      <div style={{margin:'0 14px',background:'rgba(15,10,35,.92)',border:'1px solid rgba(255,255,255,.12)',borderRadius:22,padding:18}}>
        <span style={{display:'inline-block',background:'linear-gradient(90deg,#7c3aed,#ec4899)',padding:'7px 13px',borderRadius:999,fontSize:12,fontWeight:800}}>✓ SERBA GRATIS</span>
        <h1 style={{fontSize:32,lineHeight:1.15,margin:'14px 0'}}>Gratis semua episode,<br/>tanpa bayar</h1>

        {/* DRAMA UTAMA - KLIK LANGSUNG KE HALAMAN BARU */}
        <a href="/dihina-mantan" style={{textDecoration:'none',color:'#fff',display:'block'}}>
          <div style={{display:'flex',gap:12,background:'rgba(0,0,0,.35)',border:'1px solid rgba(255,255,255,.12)',borderRadius:16,padding:12,alignItems:'center'}}>
            <div style={{flex:1,minWidth:0}}>
              <h2 style={{fontSize:19,lineHeight:1.3,margin:0}}>DI HINA MANTAN DI BALAS TAKDIR</h2>
              <p style={{fontSize:11,color:'#c4b5fd',marginTop:6}}>Romance • Drama • 102 episode • 2024 • 24m</p>
              <p style={{fontSize:11,color:'#4ade80',marginTop:6}}>● Sedang Tayang - Ep {current}</p>
            </div>
            <img src="/thumb.jpg" alt="thumbnail" style={{width:92,height:108,objectFit:'cover',borderRadius:12,flexShrink:0}} />
          </div>
        </a>

        <div style={{display:'flex',gap:10,marginTop:16}}>
          <a href="/dihina-mantan" style={{flex:1,padding:13,borderRadius:12,background:'linear-gradient(90deg,#7c3aed,#ec4899)',color:'#fff',fontWeight:800,fontSize:14,textAlign:'center',textDecoration:'none'}}>▶ Lanjut Tonton</a>
          <a href="/dihina-mantan" style={{flex:1,padding:13,borderRadius:12,background:'transparent',color:'#fff',border:'1.5px solid #a855f7',fontWeight:800,fontSize:14,textAlign:'center',textDecoration:'none'}}>Detail ⓘ</a>
        </div>
      </div>

      <div style={{padding:'20px 14px'}}>
        <h3 style={{fontSize:21,margin:'0 0 14px'}}>Semua Drama</h3>
        <a href="/dihina-mantan" style={{textDecoration:'none',color:'#fff',display:'block'}}>
          <div style={{display:'flex',gap:12,background:'rgba(15,10,35,.92)',border:'1px solid rgba(255,255,255,.12)',borderRadius:16,padding:12,alignItems:'center'}}>
            <img src="/thumb.jpg" style={{width:72,height:88,objectFit:'cover',borderRadius:10}} />
            <div style={{flex:1}}>
              <div style={{fontWeight:800,fontSize:15}}>DI HINA MANTAN DI BALAS TAKDIR</div>
              <div style={{fontSize:11,color:'#9ca3af',marginTop:4}}>102 Episode • Romance • Drama</div>
              <div style={{fontSize:11,color:'#4ade80',marginTop:4}}>▶ Lanjut Ep {current}</div>
            </div>
            <div style={{fontSize:20}}>›</div>
          </div>
        </a>
        <p style={{fontSize:12,color:'#9ca3af',marginTop:14,textAlign:'center'}}>Drama baru akan muncul di sini otomatis kalo lu nambah halaman baru.</p>
      </div>

      <div style={{textAlign:'center',fontSize:11,color:'#9ca3af',padding:'10px 0'}}>AZKAFAR.TV • DOLARSHORT • Streaming Gratis 24/7</div>

      <div style={{position:'fixed',bottom:0,left:0,right:0,background:'#150f2e',display:'flex',justifyContent:'space-around',padding:'12px 0 16px',borderTop:'1px solid rgba(255,255,255,.1)'}}>
        <div style={{textAlign:'center',fontSize:11,color:'#a855f7'}}>🏠<br/>Beranda</div>
        <div style={{textAlign:'center',fontSize:11,color:'#9ca3af'}}>🔥<br/>Populer</div>
        <div style={{textAlign:'center',fontSize:11,color:'#9ca3af'}}>🔖<br/>Simpan</div>
        <div style={{textAlign:'center',fontSize:11,color:'#9ca3af'}}>⬇️<br/>Unduhan</div>
      </div>
    </div>
    </>
  );
}
