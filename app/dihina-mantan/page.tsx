"use client";
import { useState, useRef, useEffect } from "react";

const AD_URL = "https://asiafilm.org/4/bdbc5525d9985fb792fb7b3b7c6d2edf";
const YT_URL = "https://youtube.com/@azkafartv?si=37l7UXSVmbUKoWse";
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
};

const BASE_LIKE: Record<number, number> = { 1: 2423, 2: 1890, 3: 3102, 4: 1544, 5: 4210, 6: 987, 7: 2750, 8: 1980, 9: 3560, 10: 2210, 11: 1780, 12: 2900, 13: 1650, 14: 3120, 15: 5200, 16: 6100 };
const BASE_COMMENT: Record<number, number> = { 1: 50, 2: 42, 3: 88, 4: 31, 5: 120, 6: 25, 7: 64, 8: 48, 9: 92, 10: 55, 11: 38, 12: 71, 13: 29, 14: 84, 15: 143, 16: 167 };
const BASE_SAVE: Record<number, number> = { 1: 162, 2: 120, 3: 210, 4: 98, 5: 340, 6: 76, 7: 188, 8: 140, 9: 245, 10: 160, 11: 112, 12: 195, 13: 90, 14: 220, 15: 410, 16: 480 };
const BASE_SHARE: Record<number, number> = { 1: 43, 2: 35, 3: 61, 4: 22, 5: 89, 6: 18, 7: 52, 8: 39, 9: 67, 10: 44, 11: 30, 12: 58, 13: 21, 14: 63, 15: 98, 16: 112 };

type Cmt = { id: number; user_name: string; text: string; likes: number; parent_id: number | null; created_at: string };

export default function Page() {
  const [current, setCurrent] = useState(1);
  const [range, setRange] = useState<[number, number]>([1, 16]);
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
  const eps: number[] = [];
  for (let i = range[0]; i <= range[1]; i++) eps.push(i);
  const showToast = (t: string) => { setToast(t); setTimeout(() => setToast(""), 2200); };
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
    setTimeout(() => { playerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }); const v = videoRef.current; if (v) { v.playbackRate = speed; v.load(); v.play().catch(() => {}); } }, 300);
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
  const goBeranda = () => { setActiveTab("beranda"); setShowUpload(false); setShowProfile(false); setCurrent(1); setRange([1, 16]); setShowComment(false); window.scrollTo({ top: 0, behavior: "smooth" }); showToast("🏠 Beranda - Ep 1"); };
  const goYoutube = () => { setActiveTab("youtube"); window.open(YT_URL, "_blank"); showToast("▶️ Buka YouTube @azkafartv"); };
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
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px 6px" }}>
        <div style={{ fontWeight: 900, fontSize: 19, color: "#38bdf8" }}>▶ AZKAFAR<span style={{ color: "#ec4899" }}>.TV</span></div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <a href={YT_URL} target="_blank" style={{ display: "flex", alignItems: "center", gap: 5, background: "#FF0000", padding: "7px 11px", borderRadius: 999, fontSize: 12, fontWeight: 800, color: "#fff", textDecoration: "none" }}>
            <span style={{ background: "#fff", color: "#FF0000", width: 18, height: 18, borderRadius: 5, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10 }}>▶</span> YouTube
          </a>
          <span style={{ display: "inline-block", background: "linear-gradient(90deg,#7c3aed,#ec4899)", padding: "7px 13px", borderRadius: 999, fontSize: 12, fontWeight: 800 }}>✓ SERBA GRATIS</span>
        </div>
      </div>
      <div style={{ margin: "0 14px", background: "rgba(15,10,35,.92)", border: "1px solid rgba(255,255,255,.12)", borderRadius: 22, padding: "8px 14px 14px" }}>
        <div ref={playerRef} style={{ marginTop: 2, background: "#000", borderRadius: 12, overflow: "hidden", maxWidth: 420, marginLeft: "auto", marginRight: "auto", position: "relative" }}>
          <video key={current} ref={videoRef} controls playsInline preload="auto" poster="/thumb.jpg" onDoubleClick={spawnHearts} style={{ width: "100%", display: "block", aspectRatio: "9/16", height: "auto", background: "#000", objectFit: "contain" }} src={VIDEOS[current]} />
          {hearts.map(h => (
            <div key={h.id} style={{ position: "absolute", left: h.x + "%", bottom: 90, fontSize: h.size, zIndex: 30, pointerEvents: "none", animation: `flyHeart 1.4s ease-out ${h.delay}s forwards` }}>❤️</div>
          ))}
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
              <span style={{ fontSize: 12, fontWeight: 700 }}>{saveCount.toLocale
