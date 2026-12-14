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
  const [likeCount, setLikeCount] = useState(12800);
  const [followed, setFollowed] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [copied, setCopied] = useState(false);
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
      playerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      videoRef.current?.play();
    }, 150);
  };

  const shareText = `NONTON GRATIS! DI HINA MANTAN DI BALAS TAKDIR - Ep ${current} di AZKAFAR.TV`;
  const shareUrl = typeof window !== "undefined" ? window.location.href : "https://azkafar.tv/dihina-mantan";

  // INI YANG BIKIN MUNCUL SHEET KAYAK DI SCREENSHOT LU - PAKAI SHARE BAWAAN HP
  const doNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: "AZKAFAR.TV", text: shareText, url: shareUrl });
        return;
      } catch (e) { /* user batal, biarin */ }
    }
    setShowShare(true);
  };

  const copyLink = async () => {
    try { await navigator.clipboard.writeText(shareUrl); } catch (e) {}
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const openWA = () => window.open(`https://wa.me/?text=${encodeURIComponent(shareText + " " + shareUrl)}`, "_blank");
  const openFB = () => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, "_blank");
  const openTG = () => window.open(`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`, "_blank");
  const openX = () => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`, "_blank");

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#070412', color: '#fff', backgroundImage: "url('/bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center top', paddingBottom: 90 }}>
      {/* HEADER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px' }}>
        <a href="/" style={{ fontWeight: 900, fontSize: 18, color: '#38bdf8', textDecoration: 'none' }}>▶ AZKAFAR<span style={{ color: '#ec4899' }}>.TV</span></a>
        <div style={{ fontSize: 18 }}>🔍 🔔 👤</div>
      </div>

      <div style={{ margin: '0 10px', background: 'rgba(15,10,35,.92)', border: '1px solid rgba(255,255,255,.12)', borderRadius: 18, padding: 12 }}>
        <span style={{ display: 'inline-block', background: 'linear-gradient(90deg,#7c3aed,#ec4899)', padding: '5px 10px', borderRadius: 999, fontSize: 10, fontWeight: 800 }}>✓ SERBA GRATIS</span>
        <h1 style={{ fontSize: 20, lineHeight: 1.2, margin: '10px 0 4px' }}>DI HINA MANTAN DI BALAS TAKDIR</h1>
        <p style={{ fontSize: 11, color: '#c4b5fd', margin: '0 0 10px' }}>Romance • Drama • 102 episode • 2024 • 24m</p>

        {/* VIDEO TIKTOK 9:16 - TANPA THUMBNAIL DI ATAS */}
        <div ref={playerRef} style={{ position: 'relative', background: '#000', borderRadius: 14, overflow: 'hidden' }}>
          <video key={current} ref={videoRef} controls playsInline preload="metadata" poster="/thumb.jpg" style={{ width: '100%', display: 'block', aspectRatio: '9/16', maxHeight: 560, background: '#000', objectFit: 'cover' }} src={VIDEOS[current]} />
          
          {/* ICON KANAN KAYAK TIKTOK */}
          <div style={{ position: 'absolute', right: 8, bottom: 70, display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center', zIndex: 5 }}>
            {/* AVATAR LOGO AZKAFAR.TV + FOLLOW + */}
            <div style={{ position: 'relative', textAlign: 'center' }}>
              <img src="/logo.jpg" style={{ width: 44, height: 44, borderRadius: 999, border: '2px solid #fff', objectFit: 'cover', background: '#000', display: 'block' }} />
              <button onClick={() => setFollowed(!followed)} style={{ position: 'absolute', bottom: -9, left: '50%', transform: 'translateX(-50%)', width: 20, height: 20, borderRadius: 999, border: '2px solid #fff', background: followed ? '#fff' : '#fe2c55', color: followed ? '#fe2c55' : '#fff', fontSize: 14, lineHeight: 1, cursor: 'pointer' }}>{followed ? '✓' : '+'}</button>
            </div>
            {/* LOVE MERAH */}
            <div style={{ textAlign: 'center' }}>
              <button onClick={() => { setLiked(!liked); setLikeCount(liked ? likeCount - 1 : likeCount + 1); }} style={{ width: 44, height: 44, borderRadius: 999, border: 'none', background: 'rgba(0,0,0,.45)', fontSize: 24, cursor: 'pointer', color: liked ? '#fe2c55' : '#fff' }}>{liked ? '❤️' : '♡'}</button>
              <div style={{ fontSize: 11, fontWeight: 700, marginTop: 2 }}>{likeCount >= 1000 ? (likeCount / 1000).toFixed(1) + 'K' : likeCount}</div>
            </div>
            {/* SAVE */}
            <div style={{ textAlign: 'center' }}>
              <button onClick={() => setSaved(!saved)} style={{ width: 44, height: 44, borderRadius: 999, border: 'none', background: 'rgba(0,0,0,.45)', fontSize: 22, cursor: 'pointer' }}>{saved ? '🔖' : '📑'}</button>
              <div style={{ fontSize: 11 }}>{saved ? 'Tersimpan' : 'Simpan'}</div>
            </div>
            {/* SHARE - INI YANG BUKA SHEET ANDROID */}
            <div style={{ textAlign: 'center' }}>
              <button onClick={doNativeShare} style={{ width: 44, height: 44, borderRadius: 999, border: 'none', background: 'rgba(0,0,0,.45)', fontSize: 22, cursor: 'pointer' }}>↗️</button>
              <div style={{ fontSize: 11 }}>Bagikan</div>
            </div>
            {/* DOWNLOAD */}
            <div style={{ textAlign: 'center' }}>
              <a href={VIDEOS[current]} download target="_blank" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 44, height: 44, borderRadius: 999, background: 'rgba(0,0,0,.45)', fontSize: 20, textDecoration: 'none' }}>⬇️</a>
              <div style={{ fontSize: 11 }}>Unduh</div>
            </div>
          </div>

          {/* JUDUL DI ATAS VIDEO KIRI BAWAH */}
          <div style={{ position: 'absolute', left: 10, bottom: 12, right: 70, zIndex: 4, textShadow: '0 1px 6px rgba(0,0,0,.9)' }}>
            <div style={{ fontWeight: 800, fontSize: 13 }}>@azkafartv</div>
            <div style={{ fontSize: 11, color: '#e5e7eb', marginTop: 2 }}>Ep {current} • DI HINA MANTAN DI BALAS TAKDIR 🔥 #dramachina #fyp</div>
          </div>
        </div>

        {/* TOMBOL BAWAH VIDEO - DIPERKECIL */}
        <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
          <button onClick={() => playEp(1)} style={{ flex: 1, padding: '9px 0', borderRadius: 10, border: 'none', fontWeight: 800, fontSize: 12, background: 'linear-gradient(90deg,#7c3aed,#ec4899)', color: '#fff' }}>▶ Lanjut Tonton</button>
          <button onClick={doNativeShare} style={{ flex: 1, padding: '9px 0', borderRadius: 10, background: 'transparent', color: '#fff', border: '1.2px solid #a855f7', fontWeight: 800, fontSize: 12 }}>↗️ Bagikan</button>
          <button onClick={() => setSaved(!saved)} style={{ padding: '9px 12px', borderRadius: 10, background: 'transparent', color: '#fff', border: '1.2px solid #a855f7', fontWeight: 800, fontSize: 12 }}>{saved ? '✓ Tersimpan' : '🔖 Simpan'}</button>
        </div>
        <div style={{ padding: '8px 0 2px', fontSize: 12, textAlign: 'center' }}>🎬 Lagi muter: <b>Ep {current}</b> • 14 Episode</div>
      </div>

      <a href={AD_URL} target="_blank" style={{ display: 'block', margin: '12px 10px 0', background: 'linear-gradient(90deg,#f59e0b,#ec4899)', padding: 11, borderRadius: 10, textAlign: 'center', color: '#fff', fontWeight: 800, textDecoration: 'none', fontSize: 12 }}>
        🔥 KLIK DI SINI - NONTON GRATIS TANPA IKLAN 🔥
      </a>

      {/* URUTAN EPISODE - DIPERTAHANKAN, JANGAN DIHAPUS */}
      <div style={{ padding: '16px 10px' }}>
        <h3 style={{ fontSize: 18, margin: '0 0 12px' }}>Pilih Episode - Urut 1 sampai 14</h3>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
          {([[1, 14], [15, 30], [31, 60], [61, 90], [91, 102]] as [number, number][]).map(([a, b]) => (
            <button key={a} onClick={() => setRange([a, b])} style={{ padding: '8px 12px', borderRadius: 9, border: 'none', fontWeight: 700, fontSize: 12, background: range[0] === a ? 'linear-gradient(90deg,#7c3aed,#ec4899)' : '#2a2340', color: '#fff' }}>{a}-{b}</button>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0,1fr))', gap: 8, width: '100%' }}>
          {eps.map((n) => (
            <div key={n} onClick={() => playEp(n)} style={{ padding: '13px 0', textAlign: 'center', borderRadius: 9, background: n === current ? 'linear-gradient(135deg,#7c3aed,#ec4899)' : '#0f0a25', border: '1.5px solid #7c3aed', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>Ep {n}</div>
          ))}
        </div>
      </div>
      <div style={{ textAlign: 'center', fontSize: 11, color: '#9ca3af' }}>AZKAFAR.TV • DOLARSHORT • Streaming Gratis 24/7</div>

      {/* SHEET CADANGAN - CUMA MUNCUL KALO HP GAK SUPPORT NATIVE SHARE (DI LAPTOP) */}
      {showShare && (
        <div onClick={() => setShowShare(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.7)', zIndex: 100, display: 'flex', alignItems: 'flex-end' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ width: '100%', background: '#1c1c1e', borderRadius: '20px 20px 0 0', padding: '14px 16px 22px', maxHeight: '80vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button onClick={() => setShowShare(false)} style={{ background: 'none', border: 'none', color: '#3b82f6', fontSize: 16, fontWeight: 700 }}>Batalkan</button>
              <div style={{ width: 40, height: 4, background: '#444', borderRadius: 999 }} />
              <div style={{ width: 60 }} />
            </div>
            <div style={{ textAlign: 'center', color: '#3b82f6', fontSize: 13, marginTop: 12, wordBreak: 'break-all' }}>{shareUrl}</div>
            <div style={{ textAlign: 'center', marginTop: 10 }}>
              <button onClick={copyLink} style={{ background: '#2c2c2e', border: 'none', color: '#fff', padding: '8px 18px', borderRadius: 999, fontSize: 14 }}>{copied ? '✓ Tersalin!' : '📋 Salin'}</button>
            </div>
            <div style={{ fontSize: 11, color: '#9ca3af', textAlign: 'center', margin: '14px 0 10px' }}>Bagikan via:</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, textAlign: 'center' }}>
              {[
                { name: 'WhatsApp', img: 'https://cdn.simpleicons.org/whatsapp/25D366', fn: openWA },
                { name: 'Facebook', img: 'https://cdn.simpleicons.org/facebook/1877F2', fn: openFB },
                { name: 'Telegram', img: 'https://cdn.simpleicons.org/telegram/26A5E4', fn: openTG },
                { name: 'X / Twitter', img: 'https://cdn.simpleicons.org/x/ffffff', fn: openX },
                { name: 'Instagram', img: 'https://cdn.simpleicons.org/instagram/E1306C', fn: openFB },
                { name: 'TikTok', img: 'https://cdn.simpleicons.org/tiktok/ffffff', fn: openFB },
                { name: 'Gmail', img: 'https://cdn.simpleicons.org/gmail/EA4335', fn: openFB },
                { name: 'Salin Link', img: 'https://cdn.simpleicons.org/link/ffffff', fn: copyLink },
              ].map((s) => (
                <button key={s.name} onClick={s.fn} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>
                  <div style={{ width: 52, height: 52, margin: '0 auto', borderRadius: 14, background: '#2c2c2e', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <img src={s.img} style={{ width: 30, height: 30, objectFit: 'contain' }} />
                  </div>
                  <div style={{ fontSize: 11, marginTop: 6 }}>{s.name}</div>
                </button>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: 14, fontSize: 11, color: '#9ca3af' }}>● ● ● ●</div>
            <button onClick={doNativeShare} style={{ width: '100%', marginTop: 12, padding: 12, borderRadius: 12, border: 'none', background: 'linear-gradient(90deg,#7c3aed,#ec4899)', color: '#fff', fontWeight: 800 }}>📤 Buka Share HP (WhatsApp, FB, dll)</button>
            <div style={{ textAlign: 'center', fontSize: 11, color: '#9ca3af', marginTop: 8 }}>Di HP Android, tombol ini bakal nampilin persis kayak screenshot TikTok lu, lengkap sama kontak WA lu.</div>
          </div>
        </div>
      )}
    </div>
  );
}
