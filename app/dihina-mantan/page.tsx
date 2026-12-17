"use client";
import { useState, useRef, useEffect } from "react";

const AD_URL = "https://asiafilm.org/4/bdbc5525d9985fb792fb7b3b7c6d2edf";
const YT_URL = "https://youtube.com/@azkafartv?si=37l7UXSVmbUKoWse";
const TIKTOK_URL = "https://www.tiktok.com/@azkafartv?_r=1&_t=ZS-9CIByP6OTpp";
const WA_URL = "https://wa.me/62817260111?text=Halo%20Arif%20AZKAFAR.TV%2C%20saya%20mau%20kirim%20video%20%2F%20tanya%20episode";
const WA_NUMBER = "0817260111";
const WA_NAME = "Arif";
const SUPABASE_URL = "https://yjmwhgbznwcancbihvia.supabase.co";
const SUPABASE_KEY = "sb_publishable_5yhqIa-UQcJFuSCi4IvxSA_Lpxg2QZZ";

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
  14: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108511.mp4",
  15: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108525.mp4",
  16: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/lv_0_20261215194820.mp4",
  17: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/lv_0_20261215194820.mp4",
  18: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/Ajeng%20dan%20Adit.mp4",
};

const BASE_LIKE: Record<number, number> = { 1: 2423, 2: 1890, 3: 3102, 4: 1544, 5: 4210, 6: 987, 7: 2750, 8: 1980, 9: 3560, 10: 2210, 11: 1780, 12: 2900, 13: 1650, 14: 3120, 15: 5200, 16: 6100, 17: 6800, 18: 7400 };
const BASE_COMMENT: Record<number, number> = { 1: 50, 2: 42, 3: 88, 4: 31, 5: 120, 6: 25, 7: 64, 8: 48, 9: 92, 10: 55, 11: 38, 12: 71, 13: 29, 14: 84, 15: 143, 16: 167, 17: 189, 18: 210 };
const BASE_SAVE: Record<number, number> = { 1: 162, 2: 120, 3: 210, 4: 98, 5: 340, 6: 76, 7: 188, 8: 140, 9: 245, 10: 160, 11: 112, 12: 195, 13: 90, 14: 220, 15: 410, 16: 480, 17: 540, 18: 610 };
const BASE_SHARE: Record<number, number> = { 1: 43, 2: 35, 3: 61, 4: 22, 5: 89, 6: 18, 7: 52, 8: 39, 9: 67, 10: 44, 11: 30, 12: 58, 13: 21, 14: 63, 15: 98, 16: 112, 17: 130, 18: 148 };

type Cmt = { id: number; user_name: string; text: string; likes: number; parent_id: number | null; created_at: string };

export default function Page() {
  const [current, setCurrent] = useState(1);
  const [range, setRange] = useState<[number, number]>([1, 18]);
  const playerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [liked, setLiked] = useState<Record<number, boolean>>({});
  const [saved, setSaved] = useState<Record<number, boolean>>({});
  const [followed, setFollowed] = useState(false);
  const [showComment, setShowComment] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [toast, setToast] = useState("");
  const [speed, setSpeed] = useState(1);
  const [res, setRes] = useState("720P HD");
  const [showSetting, setShowSetting] = useState(false);
  const [hearts, setHearts] = useState<{ id: number; x: number; size: number; delay: number }[]>([]);
  const [activeTab, setActiveTab] = useState("beranda");
  const [showUpload, setShowUpload] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [likedComments, setLikedComments] = useState<Record<number, boolean>>({});
  const [dbComments, setDbComments] = useState<Cmt[]>([]);
  const [loadingCmt, setLoadingCmt] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminPass, setAdminPass] = useState("");
  const [replyTo, setReplyTo] = useState<number | null>(null);
  const [replyText, setReplyText] = useState("");
  const [isStuck, setIsStuck] = useState(false);
  const eps: number[] = [];
  for (let i = range[0]; i <= range[1]; i++) eps.push(i);
  const showToast = (t: string) => { setToast(t); setTimeout(() => setToast(""), 2200); };
  useEffect(() => {
    const onScroll = () => { setIsStuck(window.scrollY > 320); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const loadComments = async (ep: number) => {
    setLoadingCmt(true);
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/comments?episode=eq.${ep}&order=created_at.asc`, { headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` } });
      const data = await res.json();
      if (Array.isArray(data)) setDbComments(data);
    } catch {}
    setLoadingCmt(false);
  };
  useEffect(() => { loadComments(current); }, [current]);
  const playEp = (n: number) => {
    if (!VIDEOS[n]) { alert("Ep " + n + " belum ada / Coming Soon"); return; }
    setCurrent(n); setShowComment(false); setShowSetting(false); window.open(AD_URL, "_blank");
    setTimeout(() => { window.scrollTo({ top: 0, behavior: "smooth" }); const v = videoRef.current; if (v) { v.playbackRate = speed; v.load(); v.play().catch(() => {}); } }, 300);
  };
  const spawnHearts = () => { const arr = Array.from({ length: 12 }, (_, i) => ({ id: Date.now() + i, x: 20 + Math.random() * 60, size: 18 + Math.random() * 26, delay: Math.random() * 0.4 })); setHearts(arr); setTimeout(() => setHearts([]), 1600); };
  const toggleLike = () => { const willLike = !liked[current]; setLiked(p => ({ ...p, [current]: willLike })); if (willLike) spawnHearts(); showToast(willLike ? "❤️ Kamu suka Ep " + current : "Like dibatalin"); };
  const toggleSave = () => { setSaved(p => ({ ...p, [current]: !p[current] })); showToast(saved[current] ? "Dihapus dari simpanan" : "🔖 Disimpan! Cek di Profil"); };
  const toggleFollow = () => { setFollowed(!followed); showToast(!followed ? "✅ Kamu udah follow AZKAFAR.TV" : "Batal follow AZKAFAR.TV"); if (!followed) window.open(AD_URL, "_blank"); };
  const doShare = async () => { const url = window.location.href + "?ep=" + current; try { if (navigator.share) { await navigator.share({ title: "DI HINA MANTAN - Ep " + current, text: "Nonton Ep " + current + " gratis!", url }); } else { await navigator.clipboard.writeText(url); showToast("🔗 Link Ep " + current + " disalin!"); } } catch { await navigator.clipboard.writeText(url); showToast("🔗 Link Ep " + current + " disalin!"); } };
  const changeSpeed = (s: number) => { setSpeed(s); if (videoRef.current) videoRef.current.playbackRate = s; showToast("⏩ Kecepatan: " + s + "x"); };
  const changeRes = (r: string) => { setRes(r); showToast("🎬 Resolusi: " + r + " • Jernih kaya Netflix"); };
  const sendComment = async () => {
    if (!commentText.trim()) return;
    const res = await fetch(`${SUPABASE_URL}/rest/v1/comments`, { method: "POST", headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json", Prefer: "return=representation" }, body: JSON.stringify({ episode: current, user_name: isAdmin ? "Admin AZKAFAR" : "@kamu", text: commentText.trim(), likes: 0, parent_id: null }) });
    if (res.ok) { setCommentText(""); showToast("💬 Komen terkirim! Semua orang bisa liat"); loadComments(current); }
    else showToast("❌ Gagal kirim, cek tabel comments di Supabase");
  };
  const toggleCommentLike = async (c: Cmt) => {
    const isLiked = likedComments[c.id];
    const newLikes = c.likes + (isLiked ? -1 : 1);
    setLikedComments(p => ({ ...p, [c.id]: !isLiked }));
    setDbComments(p => p.map(x => x.id === c.id ? { ...x, likes: newLikes } : x));
    await fetch(`${SUPABASE_URL}/rest/v1/comments?id=eq.${c.id}`, { method: "PATCH", headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json" }, body: JSON.stringify({ likes: newLikes }) });
  };
  const tryReply = (id: number) => { if (!isAdmin) { showToast("🔒 Hanya Admin yang bisa balas komentar"); setShowAdminLogin(true); return; } setReplyTo(replyTo === id ? null : id); };
  const sendReply = async (parentId: number) => {
    if (!replyText.trim()) return;
    const res = await fetch(`${SUPABASE_URL}/rest/v1/comments`, { method: "POST", headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json", Prefer: "return=representation" }, body: JSON.stringify({ episode: current, user_name: "Admin AZKAFAR", text: replyText.trim(), likes: 0, parent_id: parentId }) });
    if (res.ok) { setReplyText(""); setReplyTo(null); showToast("✅ Balasan Admin terkirim!"); loadComments(current); }
  };
  const loginAdmin = () => { if (adminPass === "AZKA123") { setIsAdmin(true); setShowAdminLogin(false); showToast("✅ Login Admin berhasil! Sekarang bisa balas + like komen"); } else showToast("❌ Password Admin salah"); };
  const goBeranda = () => { setActiveTab("beranda"); setShowUpload(false); setShowProfile(false); setCurrent(1); setRange([1, 18]); setShowComment(false); window.scrollTo({ top: 0, behavior: "smooth" }); showToast("🏠 Beranda - Ep 1"); };
  const goYoutube = () => { setActiveTab("youtube"); window.open(YT_URL, "_blank"); showToast("▶️ Buka YouTube @azkafartv"); };
  const goTiktok = () => { setActiveTab("tiktok"); window.open(TIKTOK_URL, "_blank"); showToast("🎵 Buka TikTok @azkafartv"); };
  const goUpload = () => { setActiveTab("upload"); setShowProfile(false); setShowUpload(true); };
  const goInbox = () => { setActiveTab("inbox"); setShowUpload(false); setShowProfile(false); setShowComment(true); loadComments(current); setTimeout(() => playerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 100); showToast("💬 Kotak Masuk - Komentar Ep " + current); };
  const goProfile = () => { setActiveTab("profil"); setShowUpload(false); setShowProfile(true); };
  const closePopups = () => { setShowUpload(false); setShowProfile(false); };
  const likeCount = (BASE_LIKE[current] || 0) + (liked[current] ? 1 : 0);
  const saveCount = (BASE_SAVE[current] || 0) + (saved[current] ? 1 : 0);
  const topComments = dbComments.filter(c => !c.parent_id);
  const commentCount = (BASE_COMMENT[current] || 0) + topComments.length;
  const shareCount = BASE_SHARE[current] || 0;

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#070412", color: "#fff", backgroundImage: "url('/bg.jpg')", backgroundSize: "cover", backgroundPosition: "center top", paddingBottom: 90 }}>
      <style>{`@keyframes flyHeart { 0%{ transform: translateY(0) scale(0.6) rotate(-10deg); opacity:0 } 15%{ opacity:1 } 100%{ transform: translateY(-320px) scale(1.2) rotate(15deg); opacity:0 } }`}</style>
      <div style={{ position: "sticky", top: 0, zIndex: 200, background: "rgba(7,4,18,.96)", backdropFilter: "blur(8px)", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px 8px", borderBottom: "1px solid rgba(255,255,255,.08)" }}>
        <div style={{ fontWeight: 900, fontSize: 19, color: "#38bdf8" }}>▶ AZKAFAR<span style={{ color: "#ec4899" }}>.TV</span></div>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <a href={TIKTOK_URL} target="_blank" style={{ display: "flex", alignItems: "center", gap: 5, background: "#000", border: "1px solid #25F4EE", padding: "7px 10px", borderRadius: 999, fontSize: 12, fontWeight: 800, color: "#fff", textDecoration: "none" }}>
            <span style={{ fontSize: 14 }}>🎵</span> TikTok
          </a>
          <a href={YT_URL} target="_blank" style={{ display: "flex", alignItems: "center", gap: 5, background: "#FF0000", padding: "7px 10px", borderRadius: 999, fontSize: 12, fontWeight: 800, color: "#fff", textDecoration: "none" }}>
            <span style={{ background: "#fff", color: "#FF0000", width: 18, height: 18, borderRadius: 5, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10 }}>▶</span> YouTube
          </a>
          <span style={{ display: "inline-block", background: "linear-gradient(90deg,#7c3aed,#ec4899)", padding: "7px 10px", borderRadius: 999, fontSize: 11, fontWeight: 800 }}>✓ GRATIS</span>
        </div>
      </div>

      {/* STICKY VIDEO PLAYER - Nempel di atas pas scroll */}
      <div ref={playerRef} style={{ position: "sticky", top: 52, zIndex: 150, background: "#070412", padding: "10px 14px 10px", borderBottom: "1px solid rgba(255,255,255,.1)" }}>
        <div style={{ background: "#000", borderRadius: 12, overflow: "hidden", maxWidth: isStuck ? 300 : 420, marginLeft: "auto", marginRight: "auto", position: "relative", transition: "max-width .3s ease", boxShadow: "0 10px 30px rgba(0,0,0,.5)" }}>
          <video key={current} ref={videoRef} controls playsInline preload="auto" poster="/thumb.jpg" onDoubleClick={spawnHearts} style={{ width: "100%", display: "block", aspectRatio: isStuck ? "16/9" : "9/16", height: "auto", maxHeight: isStuck ? 170 : "none", background: "#000", objectFit: "contain", transition: "all .3s ease" }} src={VIDEOS[current]} />
          {hearts.map(h => (
            <div key={h.id} style={{ position: "absolute", left: h.x + "%", bottom: 90, fontSize: h.size, zIndex: 30, pointerEvents: "none", animation: `flyHeart 1.4s ease-out ${h.delay}s forwards` }}>❤️</div>
          ))}
          {!isStuck && (
            <>
              <div style={{ position: "absolute", right: 10, bottom: 70, display: "flex", flexDirection: "column", gap: 16, alignItems: "center", zIndex: 10 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", position: "relative" }}>
                  <div onClick={toggleFollow} style={{ width: 48, height: 48, borderRadius: "50%", overflow: "hidden", border: followed ? "2px solid #4ade80" : "2px solid #fff", cursor: "pointer" }}>
                    <img src="/thumb.jpg" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div onClick={toggleFollow} style={{ marginTop: -12, width: 20, height: 20, borderRadius: "50%", background: followed ? "#4ade80" : "#fe2c55", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 900, cursor: "pointer", border: "2px solid #000", lineHeight: 1 }}>{followed ? "✓" : "+"}</div>
                  <span style={{ fontSize: 10, marginTop: 2, fontWeight: 700 }}>{followed ? "Followed" : "Follow"}</span>
                </div>
                <div onClick={toggleLike} style={{ display: "flex", flexDirection: "column", alignItems: "center", cursor: "pointer" }}>
                  <div style={{ fontSize: 32, color: liked[current] ? "#fe2c55" : "#fff", textShadow: "0 0 8px rgba(0,0,0,.6)" }}>{liked[current] ? "❤️" : "🤍"}</div>
                  <span style={{ fontSize: 12, fontWeight: 700 }}>{likeCount.toLocaleString("id-ID")}</span>
                </div>
                <div onClick={() => { setShowComment(!showComment); loadComments(current); }} style={{ display: "flex", flexDirection: "column", alignItems: "center", cursor: "pointer" }}>
                  <div style={{ fontSize: 30 }}>💬</div>
                  <span style={{ fontSize: 12, fontWeight: 700 }}>{commentCount}</span>
                </div>
                <div onClick={toggleSave} style={{ display: "flex", flexDirection: "column", alignItems: "center", cursor: "pointer" }}>
                  <div style={{ fontSize: 30, color: saved[current] ? "#facc15" : "#fff" }}>{saved[current] ? "🔖" : "📑"}</div>
                  <span style={{ fontSize: 12, fontWeight: 700 }}>{saveCount.toLocaleString("id-ID")}</span>
                </div>
                <div onClick={doShare} style={{ display: "flex", flexDirection: "column", alignItems: "center", cursor: "pointer" }}>
                  <div style={{ fontSize: 34, lineHeight: 1, color: "#fff", textShadow: "0 0 6px rgba(0,0,0,.7)", transform: "rotate(-8deg)" }}>➦</div>
                  <span style={{ fontSize: 12, fontWeight: 700 }}>{shareCount}</span>
                </div>
              </div>
              <div style={{ position: "absolute", left: 10, bottom: 70, right: 70, zIndex: 9, pointerEvents: "none" }}>
                <div style={{ fontWeight: 800, fontSize: 15 }}>@azkafar.tv</div>
                <div style={{ fontSize: 12, opacity: 0.9, marginTop: 2 }}>DI HINA MANTAN DI BALAS TAKDIR - Ep {current} 🔥 #dramashort #fyp</div>
              </div>
            </>
          )}
          <div onClick={() => setShowSetting(!showSetting)} style={{ padding: "10px 12px", fontSize: 14, textAlign: "center", cursor: "pointer", background: "#000" }}>🎬 Lagi muter: <b>Ep {current}</b> • 18 Episode • ⚙️ Kualitas {isStuck ? "• ⬆️ Klik Ep di bawah" : ""}</div>
        </div>
        {isStuck && (
          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 8 }}>
            <button onClick={toggleLike} style={{ padding: "7px 14px", borderRadius: 999, border: "none", background: liked[current] ? "#fe2c55" : "#2a2340", color: "#fff", fontWeight: 800, fontSize: 12 }}>{liked[current] ? "❤️" : "🤍"} {likeCount.toLocaleString("id-ID")}</button>
            <button onClick={() => { setShowComment(true); loadComments(current); window.scrollTo({ top: 0, behavior: "smooth" }); }} style={{ padding: "7px 14px", borderRadius: 999, border: "none", background: "#2a2340", color: "#fff", fontWeight: 800, fontSize: 12 }}>💬 {commentCount}</button>
            <button onClick={doShare} style={{ padding: "7px 14px", borderRadius: 999, border: "none", background: "#2a2340", color: "#fff", fontWeight: 800, fontSize: 12 }}>➦ {shareCount}</button>
            <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ padding: "7px 14px", borderRadius: 999, border: "none", background: "linear-gradient(90deg,#7c3aed,#ec4899)", color: "#fff", fontWeight: 800, fontSize: 12 }}>⬆️ Full</button>
          </div>
        )}
      </div>

      <div style={{ margin: "12px 14px 0", background: "rgba(15,10,35,.92)", border: "1px solid rgba(255,255,255,.12)", borderRadius: 22, padding: "8px 14px 14px" }}>
        {showSetting && (
          <div style={{ marginTop: 8, background: "#0f0a25", border: "1px solid rgba(255,255,255,.15)", borderRadius: 14, padding: 14 }}>
            <div style={{ fontWeight: 900, fontSize: 16, marginBottom: 4 }}>Kualitas</div>
            <div style={{ fontSize: 12, color: "#a78bfa", marginBottom: 12 }}>Otomatis | Menyesuaikan sendiri</div>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 6 }}>⏩ Kecepatan Pemutaran</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
              {[0.5, 0.75, 1, 1.25, 1.5, 2].map(s => (
                <button key={s} onClick={() => changeSpeed(s)} style={{ padding: "8px 14px", borderRadius: 999, border: "none", background: speed === s ? "#ec4899" : "#2a2340", color: "#fff", fontWeight: 800, fontSize: 12 }}>{s}x</button>
              ))}
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 6 }}>🎬 Resolusi • Jernih kaya Netflix</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
              {["Otomatis", "360P", "480P", "720P HD", "1080P Full HD"].map(r => (
                <button key={r} onClick={() => changeRes(r)} style={{ padding: "8px 12px", borderRadius: 999, border: "none", background: res === r ? "#7c3aed" : "#2a2340", color: "#fff", fontWeight: 700, fontSize: 12 }}>{r}</button>
              ))}
            </div>
            <a href={VIDEOS[current]} download style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "linear-gradient(90deg,#7c3aed,#ec4899)", padding: "12px 14px", borderRadius: 12, color: "#fff", fontWeight: 800, textDecoration: "none", fontSize: 14 }}>☁️ Unduh • Tonton Offline <span>›</span></a>
            <div onClick={() => showToast("📩 Laporan terkirim ke Admin")} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10, padding: "10px 4px", fontSize: 13, color: "#d1d5db", cursor: "pointer" }}>📢 Laporkan <span>›</span></div>
            <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 4 }}>Aktif: {speed}x • {res} • Streaming HD</div>
          </div>
        )}
        {showComment && (
          <div style={{ marginTop: 12, background: "#0f0a25", borderRadius: 12, padding: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontWeight: 800 }}>💬 Komentar Ep {current} ({commentCount})</div>
              <button onClick={() => setShowAdminLogin(true)} style={{ background: isAdmin ? "#16a34a" : "#2a2340", color: "#fff", border: "none", padding: "6px 10px", borderRadius: 999, fontSize: 11, fontWeight: 800 }}>{isAdmin ? "✅ Admin" : "Login Admin"}</button>
            </div>
            <div style={{ fontSize: 11, color: "#a78bfa", marginTop: 4 }}>Live dari Supabase • Semua penonton bisa liat • Admin bisa balas + like</div>
            {showAdminLogin && !isAdmin && (
              <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                <input value={adminPass} onChange={e => setAdminPass(e.target.value)} placeholder="Password Admin" type="password" style={{ flex: 1, padding: "10px 12px", borderRadius: 999, border: "1px solid rgba(255,255,255,.2)", background: "#000", color: "#fff", outline: "none" }} />
                <button onClick={loginAdmin} style={{ padding: "10px 14px", borderRadius: 999, border: "none", background: "#ec4899", color: "#fff", fontWeight: 800 }}>Masuk</button>
              </div>
            )}
            {loadingCmt && <div style={{ fontSize: 12, color: "#9ca3af", marginTop: 10 }}>Memuat komentar...</div>}
            {!loadingCmt && topComments.length === 0 && <div style={{ fontSize: 13, color: "#9ca3af", marginTop: 10 }}>Belum ada komentar. Jadilah yang pertama komen! 🔥</div>}
            {topComments.map((c) => (
              <div key={c.id} style={{ padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,.08)" }}>
                <div style={{ display: "flex", gap: 8 }}>
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: c.user_name.includes("Admin") ? "#ec4899" : "#7c3aed", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, flexShrink: 0 }}>👤</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13 }}><b>{c.user_name}</b> • {c.text}</div>
                    <div style={{ display: "flex", gap: 14, alignItems: "center", marginTop: 4 }}>
                      <div onClick={() => tryReply(c.id)} style={{ fontSize: 12, color: "#a78bfa", cursor: "pointer", fontWeight: 700 }}>↩ Balas {isAdmin ? "" : "• Admin Only"}</div>
                      <div onClick={() => toggleCommentLike(c)} style={{ fontSize: 13, cursor: "pointer", fontWeight: 700, color: likedComments[c.id] ? "#fe2c55" : "#fff" }}>{likedComments[c.id] ? "❤️" : "🤍"} {c.likes}</div>
                    </div>
                    {dbComments.filter(r => r.parent_id === c.id).map((r) => (
                      <div key={r.id} style={{ display: "flex", gap: 6, marginTop: 8, marginLeft: 8, background: "rgba(236,72,153,.15)", padding: "8px 10px", borderRadius: 10 }}>
                        <div style={{ fontSize: 12 }}><b style={{ color: "#f9a8d4" }}>{r.user_name} ✓</b> • {r.text}</div>
                      </div>
                    ))}
                    {replyTo === c.id && isAdmin && (
                      <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
                        <input value={replyText} onChange={e => setReplyText(e.target.value)} placeholder="Balas sebagai Admin..." style={{ flex: 1, padding: "8px 10px", borderRadius: 999, border: "1px solid #ec4899", background: "#000", color: "#fff", outline: "none", fontSize: 12 }} />
                        <button onClick={() => sendReply(c.id)} style={{ padding: "8px 12px", borderRadius: 999, border: "none", background: "#ec4899", color: "#fff", fontWeight: 800, fontSize: 12 }}>Balas</button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
            <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
              <input value={commentText} onChange={(e) => setCommentText(e.target.value)} placeholder="Tulis komentar..." style={{ flex: 1, padding: "10px 12px", borderRadius: 999, border: "1px solid rgba(255,255,255,.2)", background: "#000", color: "#fff", outline: "none" }} />
              <button onClick={sendComment} style={{ padding: "10px 16px", borderRadius: 999, border: "none", background: "#fe2c55", color: "#fff", fontWeight: 800 }}>Kirim</button>
            </div>
          </div>
        )}
        <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
          <button onClick={() => playEp(current === 18 ? 1 : current + 1)} style={{ flex: 1, padding: 13, borderRadius: 12, border: "none", fontWeight: 800, background: "linear-gradient(90deg,#7c3aed,#ec4899)", color: "#fff" }}>▶ Lanjut Tonton</button>
          <a href={AD_URL} target="_blank" style={{ flex: 1, padding: 13, borderRadius: 12, background: "transparent", color: "#fff", border: "1.5px solid #a855f7", fontWeight: 800, textAlign: "center", textDecoration: "none" }}>Detail ⓘ</a>
        </div>
        <div style={{ paddingTop: 16 }}>
          <h3 style={{ fontSize: 18, margin: "0 0 12px" }}>Pilih Episode - Urut 1 sampai 18</h3>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
            {([[1,18],[19,30],[31,60],[61,90],[91,102]] as [number,number][]).map(([a,b]) => (
              <button key={a} onClick={() => setRange([a,b])} style={{ padding: "10px 16px", borderRadius: 10, border: "none", fontWeight: 700, background: range[0] === a ? "linear-gradient(90deg,#7c3aed,#ec4899)" : "#2a2340", color: "#fff" }}>{a}-{b}</button>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0,1fr))", gap: 10, width: "100%" }}>
            {eps.map((n) => (
              <div key={n} onClick={() => playEp(n)} style={{ padding: "15px 0", textAlign: "center", borderRadius: 10, background: n === current ? "linear-gradient(135deg,#7c3aed,#ec4899)" : "#0f0a25", border: "1.5px solid #7c3aed", fontWeight: 700, fontSize: 14, cursor: "pointer", opacity: VIDEOS[n] ? 1 : 0.45 }}>Ep {n}</div>
            ))}
          </div>
        </div>
      </div>
      <a href={TIKTOK_URL} target="_blank" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, margin: "16px 14px 0", background: "#000", border: "1.5px solid #25F4EE", padding: 14, borderRadius: 12, textAlign: "center", color: "#fff", fontWeight: 800, textDecoration: "none", fontSize: 14 }}>
        <span style={{ fontSize: 18 }}>🎵</span> FOLLOW TIKTOK - @azkafartv
      </a>
      <a href={YT_URL} target="_blank" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, margin: "12px 14px 0", background: "linear-gradient(90deg,#FF0000,#cc0000)", padding: 14, borderRadius: 12, textAlign: "center", color: "#fff", fontWeight: 800, textDecoration: "none", fontSize: 14 }}>
        <span style={{ background: "#fff", color: "#FF0000", width: 28, height: 28, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>▶</span> SUBSCRIBE YOUTUBE - @azkafartv 🔔
      </a>
      <a href={AD_URL} target="_blank" style={{ display: "block", margin: "12px 14px 0", background: "linear-gradient(90deg,#f59e0b,#ec4899)", padding: 14, borderRadius: 12, textAlign: "center", color: "#fff", fontWeight: 800, textDecoration: "none", fontSize: 14 }}>
        🔥 KLIK DI SINI - NONTON GRATIS TANPA IKLAN 🔥
      </a>
      <a href={WA_URL} target="_blank" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, margin: "12px 14px 0", background: "#25D366", padding: 14, borderRadius: 12, textAlign: "center", color: "#fff", fontWeight: 800, textDecoration: "none", fontSize: 14 }}>
        💬 WhatsApp Admin - {WA_NAME} ({WA_NUMBER})
      </a>
      <div style={{ textAlign: "center", fontSize: 11, color: "#9ca3af", marginTop: 16 }}>AZKAFAR.TV • DOLARSHORT • Streaming Gratis 24/7</div>
      {toast && <div style={{ position: "fixed", bottom: 90, left: "50%", transform: "translateX(-50%)", background: "#000", border: "1px solid #ec4899", padding: "10px 16px", borderRadius: 999, fontSize: 13, fontWeight: 700, zIndex: 999, whiteSpace: "nowrap" }}>{toast}</div>}
      {showUpload && (
        <div onClick={closePopups} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.7)", zIndex: 1000, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
          <div onClick={e => e.stopPropagation()} style={{ width: "100%", maxWidth: 480, background: "#140b2e", borderRadius: "20px 20px 0 0", padding: 20, paddingBottom: 30 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontWeight: 900, fontSize: 18 }}>➕ Upload Video</div>
              <div onClick={closePopups} style={{ fontSize: 22, cursor: "pointer" }}>✕</div>
            </div>
            <p style={{ fontSize: 13, color: "#c4b5fd", lineHeight: 1.5 }}>Punya video drama / mau request episode baru? Kirim langsung ke Admin, nanti Admin yang upload ke AZKAFAR.TV.</p>
            <a href={WA_URL} target="_blank" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: "#25D366", color: "#fff", padding: 14, borderRadius: 12, fontWeight: 800, textDecoration: "none", fontSize: 14 }}>💬 Kirim Video via WhatsApp - {WA_NAME}</a>
            <div style={{ textAlign: "center", fontSize: 12, color: "#9ca3af", marginTop: 10 }}>{WA_NUMBER} • Balas 1x24 jam</div>
            <button onClick={goTiktok} style={{ width: "100%", marginTop: 10, background: "#000", color: "#fff", border: "1.5px solid #25F4EE", padding: 13, borderRadius: 12, fontWeight: 800 }}>🎵 Buka TikTok @azkafartv</button>
            <button onClick={goYoutube} style={{ width: "100%", marginTop: 10, background: "#FF0000", color: "#fff", border: "none", padding: 13, borderRadius: 12, fontWeight: 800 }}>▶️ Upload ke YouTube @azkafartv</button>
            <button onClick={closePopups} style={{ width: "100%", marginTop: 10, background: "#2a2340", color: "#fff", border: "none", padding: 12, borderRadius: 12, fontWeight: 700 }}>Tutup</button>
          </div>
        </div>
      )}
      {showProfile && (
        <div onClick={closePopups} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.7)", zIndex: 1000, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
          <div onClick={e => e.stopPropagation()} style={{ width: "100%", maxWidth: 480, background: "#140b2e", borderRadius: "20px 20px 0 0", padding: 20, paddingBottom: 30 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontWeight: 900, fontSize: 18 }}>👤 Profil</div>
              <div onClick={closePopups} style={{ fontSize: 22, cursor: "pointer" }}>✕</div>
            </div>
            <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 14, background: "rgba(255,255,255,.06)", padding: 12, borderRadius: 14 }}>
              <img src="/thumb.jpg" style={{ width: 56, height: 56, borderRadius: "50%", objectFit: "cover" }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 900, fontSize: 16 }}>@azkafar.tv</div>
                <div style={{ fontSize: 12, color: "#c4b5fd" }}>AZKAFAR.TV • Admin: {WA_NAME}</div>
                <div style={{ fontSize: 12, color: "#9ca3af" }}>18 Episode • Gratis • Drama Short</div>
              </div>
              <button onClick={toggleFollow} style={{ background: followed ? "#16a34a" : "#fe2c55", color: "#fff", border: "none", padding: "8px 14px", borderRadius: 999, fontWeight: 800, fontSize: 12 }}>{followed ? "✓ Followed" : "+ Follow"}</button>
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
              <div style={{ flex: 1, textAlign: "center", background: "rgba(255,255,255,.06)", padding: 12, borderRadius: 12 }}><div style={{ fontWeight: 900 }}>18</div><div style={{ fontSize: 11, color: "#9ca3af" }}>Video</div></div>
              <div style={{ flex: 1, textAlign: "center", background: "rgba(255,255,255,.06)", padding: 12, borderRadius: 12 }}><div style={{ fontWeight: 900 }}>{saveCount.toLocaleString("id-ID")}</div><div style={{ fontSize: 11, color: "#9ca3af" }}>Disimpan</div></div>
              <div style={{ flex: 1, textAlign: "center", background: "rgba(255,255,255,.06)", padding: 12, borderRadius: 12 }}><div style={{ fontWeight: 900 }}>{likeCount.toLocaleString("id-ID")}</div><div style={{ fontSize: 11, color: "#9ca3af" }}>Like Ep {current}</div></div>
            </div>
            <a href={TIKTOK_URL} target="_blank" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: "#000", color: "#fff", border: "1.5px solid #25F4EE", padding: 13, borderRadius: 12, fontWeight: 800, textDecoration: "none", fontSize: 14, marginTop: 14 }}>🎵 Follow TikTok - @azkafartv</a>
            <a href={WA_URL} target="_blank" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: "#25D366", color: "#fff", padding: 13, borderRadius: 12, fontWeight: 800, textDecoration: "none", fontSize: 14, marginTop: 10 }}>💬 Chat WhatsApp - {WA_NAME} ({WA_NUMBER})</a>
            <a href={YT_URL} target="_blank" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: "#FF0000", color: "#fff", padding: 13, borderRadius: 12, fontWeight: 800, textDecoration: "none", fontSize: 14, marginTop: 10 }}>▶️ Subscribe YouTube @azkafartv</a>
            <button onClick={() => { closePopups(); goBeranda(); }} style={{ width: "100%", marginTop: 10, background: "#2a2340", color: "#fff", border: "none", padding: 12, borderRadius: 12, fontWeight: 700 }}>🏠 Balik ke Beranda</button>
          </div>
        </div>
      )}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "#000", borderTop: "1px solid rgba(255,255,255,.15)", display: "flex", justifyContent: "space-around", padding: "8px 0 10px", zIndex: 999 }}>
        <div onClick={goBeranda} style={{ textAlign: "center", cursor: "pointer", opacity: activeTab === "beranda" ? 1 : 0.6 }}><div style={{ fontSize: 22 }}>🏠</div><div style={{ fontSize: 11, fontWeight: activeTab === "beranda" ? 800 : 400 }}>Beranda</div></div>
        <div onClick={goYoutube} style={{ textAlign: "center", cursor: "pointer", opacity: activeTab === "youtube" ? 1 : 0.6 }}><div style={{ fontSize: 22 }}>▶️</div><div style={{ fontSize: 11, color: "#FF0000", fontWeight: 800 }}>YouTube</div></div>
        <div onClick={goUpload} style={{ textAlign: "center", cursor: "pointer", opacity: activeTab === "upload" ? 1 : 0.9 }}><div style={{ fontSize: 22, background: activeTab === "upload" ? "#fe2c55" : "#fff", color: activeTab === "upload" ? "#fff" : "#000", borderRadius: 8, padding: "0 12px", fontWeight: 900, border: "2px solid #fe2c55" }}>+</div><div style={{ fontSize: 11 }}>Upload</div></div>
        <div onClick={goInbox} style={{ textAlign: "center", cursor: "pointer", opacity: activeTab === "inbox" ? 1 : 0.6 }}><div style={{ fontSize: 22 }}>💬</div><div style={{ fontSize: 11, fontWeight: activeTab === "inbox" ? 800 : 400 }}>Kotak Masuk</div></div>
        <div onClick={goProfile} style={{ textAlign: "center", cursor: "pointer", opacity: activeTab === "profil" ? 1 : 0.6 }}><div style={{ fontSize: 22 }}>👤</div><div style={{ fontSize: 11, fontWeight: activeTab === "profil" ? 800 : 400 }}>Profil</div></div>
      </div>
    </div>
  );
}
