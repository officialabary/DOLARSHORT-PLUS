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

function formatCount(n: number) {
  if (n >= 1000000) return (n / 1000000).toFixed(n % 1000000 === 0 ? 0 : 2).replace(/\.00$/, "") + "M";
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "K";
  return n.toString();
}

export default function Page() {
  const [current, setCurrent] = useState(1);
  const [range, setRange] = useState<[number, number]>([1, 14]);
  const playerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // === SEMUA ICON KANAN - FUNGSI MASING-MASING ===
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(1000000);
  const [followed, setFollowed] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveCount, setSaveCount] = useState(162);
  const [shareCount, setShareCount] = useState(43);
  const [showComments, setShowComments] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [showShareSheet, setShowShareSheet] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState([
    { name: "Sari", text: "Gila sih mantannya nyesel banget 😭", likes: 124 },
    { name: "Budi", text: "Ep 14 paling seru, ditunggu lanjutannya!", likes: 89 },
  ]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const s = document.createElement("script");
    s.src = AD_URL; s.async = true; document.head.appendChild(s);
    // Like ke-load dari HP, biar gak balik ke 1M terus
    const savedLike = localStorage.getItem("azka-like-" + current);
    const savedCount = localStorage.getItem("azka-likecount");
    if (savedCount) setLikeCount(parseInt(savedCount));
    if (savedLike === "1") setLiked(true);
    const sv = localStorage.getItem("azka-saved");
    if (sv === "1") setSaved(true);
    const fl = localStorage.getItem("azka-follow");
    if (fl === "1") setFollowed(true);
    return () => { document.head.removeChild(s); };
  }, [current]);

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

  // ❤️ LIKE - DARI 1M, NAMBAH TERUS TANPA BATAS
  const doLike = () => {
    const nextLiked = !liked;
    const nextCount = nextLiked ? likeCount + 1 : likeCount - 1;
    setLiked(nextLiked);
    setLikeCount(nextCount);
    localStorage.setItem("azka-like-" + current, nextLiked ? "1" : "0");
    localStorage.setItem("azka-likecount", String(nextCount));
    if (nextLiked) window.open(AD_URL, "_blank");
  };

  // ➕ FOLLOW
  const doFollow = () => {
    const next = !followed;
    setFollowed(next);
    localStorage.setItem("azka-follow", next ? "1" : "0");
  };

  // 🔖 SAVE
  const doSave = () => {
    const next = !saved;
    setSaved(next);
    setSaveCount(next ? saveCount + 1 : saveCount - 1);
    localStorage.setItem("azka-saved", next ? "1" : "0");
  };

  // ➡️ SHARE - BUKA SHEET ASLI ANDROID (logo asli WhatsApp, FB, dll)
  const doShare = async () => {
    const shareData = { title: "DI HINA MANTAN DI BALAS TAKDIR - Ep " + current, text: "Nonton gratis DI HINA MANTAN DI BALAS TAKDIR Ep " + current + " di AZKAFAR.TV 🔥", url: window.location.href };
    setShareCount(shareCount + 1);
    if (navigator.share) {
      try { await navigator.share(shareData); } catch (e) { }
    } else {
      setShowShareSheet(true);
    }
  };

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sendComment = () => {
    if (!commentText.trim()) return;
    setComments([{ name: "Kamu", text: commentText, likes: 0 }, ...comments]);
    setCommentText("");
  };

  const iconBtn: React.CSSProperties = { background: 'none', border: 'none', cursor: 'pointer', textAlign: 'center', color: '#fff', padding: 0 };
  const iconCircle: React.CSSProperties = { width: 44, height: 44, borderRadius: 999, background: 'rgba(0,0,0,.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, margin: '0 auto' };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#070412', color: '#fff', backgroundImage: "url('/bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center top', paddingBottom: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px' }}>
        <a href="/" style={{ fontWeight: 900, fontSize: 18, color: '#38bdf8', textDecoration: 'none' }}>▶ AZKAFAR<span style={{ color: '#ec4899' }}>.TV</span></a>
        <div style={{ fontSize: 19 }}>🔍 🔔 👤</div>
      </div>

      <div style={{ margin: '0 10px', background: 'rgba(15,10,35,.92)', border: '1px solid rgba(255,255,255,.12)', borderRadius: 20, padding: 12 }}>
        <span style={{ display: 'inline-block', background: 'linear-gradient(90deg,#7c3aed,#ec4899)', padding: '5px 10px', borderRadius: 999, fontSize: 11, fontWeight: 800 }}>✓ SERBA GRATIS</span>
        <h1 style={{ fontSize: 24, lineHeight: 1.2, margin: '10px 0' }}>DI HINA MANTAN<br />DI BALAS TAKDIR</h1>
        <p style={{ fontSize: 11, color: '#c4b5fd', margin: '0 0 10px' }}>Romance • Drama • 102 episode • 2024 • 🎬 Lagi muter: <b style={{ color: '#fff' }}>Ep {current}</b></p>

        {/* VIDEO 9:16 ALA TIKTOK - GAK ADA THUMBNAIL DI ATAS LAGI */}
        <div ref={playerRef} style={{ position: 'relative', background: '#000', borderRadius: 14, overflow: 'hidden' }}>
          <video key={current} ref={videoRef} controls playsInline preload="metadata" poster="/thumb.jpg" style={{ width: '100%', display: 'block', aspectRatio: '9/16', maxHeight: 540, background: '#000', objectFit: 'cover' }} src={VIDEOS[current]} onDoubleClick={doLike} />

          {/* ICON KANAN ALA TIKTOK - PERSIS SCREENSHOT LU */}
          <div style={{ position: 'absolute', right: 8, bottom: 55, display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center', zIndex: 10 }}>
            {/* 🚩 LAPORKAN */}
            <button onClick={() => setShowReport(true)} style={iconBtn}>
              <div style={iconCircle}>🚩</div>
            </button>

            {/* LOGO + FOLLOW */}
            <div style={{ position: 'relative', textAlign: 'center' }}>
              <img src="/logo.jpg" alt="AZKAFAR.TV" style={{ width: 46, height: 46, borderRadius: 999, border: '2px solid #fff', objectFit: 'cover', background: '#000', display: 'block' }} />
              <button onClick={doFollow} style={{ position: 'absolute', bottom: -9, left: '50%', transform: 'translateX(-50%)', width: 20, height: 20, borderRadius: 999, border: '2px solid #fff', background: followed ? '#22c55e' : '#fe2c55', color: '#fff', fontSize: 14, fontWeight: 900, lineHeight: 1, cursor: 'pointer', padding: 0 }}>
                {followed ? "✓" : "+"}
              </button>
            </div>

            {/* ❤️ SUKA - MULAI 1M */}
            <button onClick={doLike} style={iconBtn}>
              <div style={{ ...iconCircle, fontSize: 28, background: 'transparent' }}>{liked ? "❤️" : "🤍"}</div>
              <div style={{ fontSize: 11, fontWeight: 700, marginTop: 2 }}>{formatCount(likeCount)}</div>
            </button>

            {/* 💬 KOMEN */}
            <button onClick={() => setShowComments(true)} style={iconBtn}>
              <div style={iconCircle}>💬</div>
              <div style={{ fontSize: 11, fontWeight: 700, marginTop: 2 }}>{50 + comments.length - 2}</div>
            </button>

            {/* 🔖 SAVE */}
            <button onClick={doSave} style={iconBtn}>
              <div style={{ ...iconCircle, fontSize: 24 }}>{saved ? "🔖" : "📑"}</div>
              <div style={{ fontSize: 11, fontWeight: 700, marginTop: 2 }}>{saveCount}</div>
            </button>

            {/* ➡️ BAGIKAN */}
            <button onClick={doShare} style={iconBtn}>
              <div style={{ ...iconCircle, fontSize: 24 }}>➡️</div>
              <div style={{ fontSize: 11, fontWeight: 700, marginTop: 2 }}>{shareCount}</div>
            </button>
          </div>

          {/* JUDUL DI BAWAH KIRI VIDEO */}
          <div style={{ position: 'absolute', left: 10, bottom: 55, right: 70, zIndex: 9, textShadow: '0 1px 4px rgba(0,0,0,.9)' }}>
            <div style={{ fontWeight: 800, fontSize: 13 }}>@azkafartv ✓</div>
            <div style={{ fontSize: 11, marginTop: 2, lineHeight: 1.4 }}>DI HINA MANTAN DI BALAS TAKDIR - Ep {current} 🔥 #dihina #mantan #takdir</div>
          </div>
        </div>

        {/* TOMBOL DI BAWAH VIDEO - DIPERKECIL */}
        <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
          <button onClick={() => playEp(current)} style={{ flex: 1, padding: '9px 0', borderRadius: 10, border: 'none', fontWeight: 800, fontSize: 12, background: 'linear-gradient(90deg,#7c3aed,#ec4899)', color: '#fff' }}>▶ Lanjut Tonton</button>
          <button onClick={doSave} style={{ flex: 1, padding: '9px 0', borderRadius: 10, background: 'transparent', color: '#fff', border: '1px solid #a855f7', fontWeight: 700, fontSize: 12 }}>{saved ? "✓ Tersimpan" : "🔖 Simpan"}</button>
          <button onClick={doShare} style={{ padding: '9px 12px', borderRadius: 10, background: '#25D366', color: '#fff', border: 'none', fontWeight: 800, fontSize: 12 }}>➡️ Bagikan</button>
        </div>
      </div>

      <a href={AD_URL} target="_blank" style={{ display: 'block', margin: '12px 10px 0', background: 'linear-gradient(90deg,#f59e0b,#ec4899)', padding: '10px', borderRadius: 10, textAlign: 'center', color: '#fff', fontWeight: 800, textDecoration: 'none', fontSize: 12 }}>
        🔥 KLIK DI SINI - NONTON GRATIS TANPA IKLAN 🔥
      </a>

      {/* URUTAN EPISODE - TETAP ADA, JANGAN DIHAPUS */}
      <div style={{ padding: '18px 10px' }}>
        <h3 style={{ fontSize: 18, margin: '0 0 12px' }}>Pilih Episode - Urut 1 sampai 14</h3>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
          {([[1, 14], [15, 30], [31, 60], [61, 90], [91, 102]] as [number, number][]).map(([a, b]) => (
            <button key={a} onClick={() => setRange([a, b])} style={{ padding: '8px 14px', borderRadius: 10, border: 'none', fontWeight: 700, fontSize: 12, background: range[0] === a ? 'linear-gradient(90deg,#7c3aed,#ec4899)' : '#2a2340', color: '#fff' }}>{a}-{b}</button>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0,1fr))', gap: 8, width: '100%' }}>
          {eps.map((n) => (
            <div key={n} onClick={() => playEp(n)} style={{ padding: '12px 0', textAlign: 'center', borderRadius: 10, background: n === current ? 'linear-gradient(135deg,#7c3aed,#ec4899)' : '#0f0a25', border: '1.5px solid #7c3aed', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>Ep {n}</div>
          ))}
        </div>
      </div>
      <div style={{ textAlign: 'center', fontSize: 11, color: '#9ca3af', paddingBottom: 10 }}>AZKAFAR.TV • DOLARSHORT • Streaming Gratis 24/7</div>

      {/* KOMEN SHEET */}
      {showComments && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.6)', zIndex: 100, display: 'flex', alignItems: 'flex-end' }} onClick={() => setShowComments(false)}>
          <div onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxHeight: '70vh', background: '#1e1b3a', borderRadius: '18px 18px 0 0', padding: 14, overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><b>💬 {50 + comments.length - 2} Komentar</b><button onClick={() => setShowComments(false)} style={{ background: 'none', border: 'none', color: '#fff', fontSize: 20 }}>✕</button></div>
            <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {comments.map((c, i) => (
                <div key={i} style={{ display: 'flex', gap: 10 }}><img src="/logo.jpg" style={{ width: 32, height: 32, borderRadius: 999, objectFit: 'cover' }} /><div><div style={{ fontWeight: 700, fontSize: 12 }}>{c.name}</div><div style={{ fontSize: 13 }}>{c.text}</div><div style={{ fontSize: 11, color: '#9ca3af' }}>❤️ {c.likes} • Balas</div></div></div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 14, paddingBottom: 10 }}>
              <input value={commentText} onChange={(e) => setCommentText(e.target.value)} placeholder="Tambah komentar..." style={{ flex: 1, padding: 10, borderRadius: 999, border: 'none', outline: 'none', background: '#0f0a25', color: '#fff' }} />
              <button onClick={sendComment} style={{ padding: '10px 16px', borderRadius: 999, border: 'none', background: '#fe2c55', color: '#fff', fontWeight: 800 }}>Kirim</button>
            </div>
          </div>
        </div>
      )}

      {/* LAPORKAN */}
      {showReport && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.6)', zIndex: 100, display: 'flex', alignItems: 'flex-end' }} onClick={() => setShowReport(false)}>
          <div onClick={(e) => e.stopPropagation()} style={{ width: '100%', background: '#1e1b3a', borderRadius: '18px 18px 0 0', padding: 16 }}>
            <b>🚩 Laporkan Video Ini</b>
            {["Video tidak bisa diputar", "Kualitas jelek", "Judul tidak sesuai", "Konten tidak pantas"].map((r) => (
              <div key={r} onClick={() => { alert("Terima kasih, laporan '" + r + "' sudah dikirim ke AZKAFAR.TV"); setShowReport(false); }} style={{ padding: 12, background: '#0f0a25', borderRadius: 10, marginTop: 8, fontSize: 13, cursor: 'pointer' }}>{r}</div>
            ))}
            <button onClick={() => setShowReport(false)} style={{ width: '100%', marginTop: 12, padding: 12, borderRadius: 10, border: 'none', background: '#333', color: '#fff' }}>Batalkan</button>
          </div>
        </div>
      )}

      {/* SHARE FALLBACK - KALO HP GAK SUPPORT SHARE ASLI */}
      {showShareSheet && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.6)', zIndex: 100, display: 'flex', alignItems: 'flex-end' }} onClick={() => setShowShareSheet(false)}>
          <div onClick={(e) => e.stopPropagation()} style={{ width: '100%', background: '#fff', color: '#000', borderRadius: '18px 18px 0 0', padding: '14px 14px 20px' }}>
            <div style={{ textAlign: 'center', fontWeight: 800, fontSize: 14 }}>Bagikan video ini</div>
            <div style={{ display: 'flex', gap: 10, marginTop: 14, overflowX: 'auto' }}>
              <a href={`https://wa.me/?text=${encodeURIComponent("Nonton DI HINA MANTAN Ep " + current + " gratis di AZKAFAR.TV " + window.location.href)}`} target="_blank" style={{ textAlign: 'center', textDecoration: 'none', color: '#000', minWidth: 60 }}><img src="https://cdn.simpleicons.org/whatsapp/25D366" style={{ width: 48, height: 48 }} /><div style={{ fontSize: 11 }}>WhatsApp</div></a>
              <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`} target="_blank" style={{ textAlign: 'center', textDecoration: 'none', color: '#000', minWidth: 60 }}><img src="https://cdn.simpleicons.org/facebook/1877F2" style={{ width: 48, height: 48 }} /><div style={{ fontSize: 11 }}>Facebook</div></a>
              <a href={`https://t.me/share/url?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent("Nonton gratis Ep " + current)}`} target="_blank" style={{ textAlign: 'center', textDecoration: 'none', color: '#000', minWidth: 60 }}><img src="https://cdn.simpleicons.org/telegram/26A5E4" style={{ width: 48, height: 48 }} /><div style={{ fontSize: 11 }}>Telegram</div></a>
              <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("Nonton gratis Ep " + current)}&url=${encodeURIComponent(window.location.href)}`} target="_blank" style={{ textAlign: 'center', textDecoration: 'none', color: '#000', minWidth: 60 }}><img src="https://cdn.simpleicons.org/x/000000" style={{ width: 48, height: 48 }} /><div style={{ fontSize: 11 }}>X</div></a>
              <button onClick={copyLink} style={{ background: 'none', border: 'none', minWidth: 60 }}><div style={{ width: 48, height: 48, borderRadius: 999, background: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, margin: '0 auto' }}>🔗</div><div style={{ fontSize: 11 }}>{copied ? "Tersalin!" : "Salin Link"}</div></button>
            </div>
            <button onClick={() => setShowShareSheet(false)} style={{ width: '100%', marginTop: 16, padding: 12, borderRadius: 10, border: 'none', background: '#eee', fontWeight: 700 }}>Batalkan</button>
          </div>
        </div>
      )}
    </div>
  );
}
