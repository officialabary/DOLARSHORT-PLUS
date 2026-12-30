"use client";
import { useState, useRef, useEffect } from "react";

const AD_URL = "https://asiafilm.org/4/bdbc5525d9985fb792fb7b3b7c6d2edf";
const YT_URL = "https://youtube.com/@azkafartv";
const JASA_URL = "https://promptdrama-id.vercel.app/";
const SUPABASE_URL = "https://yjmwhgbznwcancbihvia.supabase.co";
const SUPABASE_KEY = "sb_publishable_5yhqIa-UQcJFuSCi4IvxSA_Lpxg2QZZ";
const JUDUL = "DRAMA BARU";
const VIDEO_BARU = "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1798531207412.mp4";
const VIDEOS: Record<number, string> = { 1: VIDEO_BARU };
const AVATAR = "/logo-azkafar.jpg";
const AVATAR_FALLBACK = "/icon-512.jpg";
const KOIN_PER_RUPIAH = 10;
const MIN_TARIK_KOIN = 100000;
const hitungSaldo = (k: number) => Math.floor(k / KOIN_PER_RUPIAH);
const formatRp = (n: number) => "Rp " + n.toLocaleString("id-ID");
// === TULISAN JALAN - IKLAN SOSMED ===
const TICKER_TEXT = "📢 FOLLOW AZKAFAR.TV  •  Facebook: Azkafartv  •  TikTok: @azkafartv  •  YouTube: @azkafartv  •  Instagram: @azkafartv  •  FOLLOW SEMUA BIAR GAK KETINGGALAN DRAMA BARU  •  ";
const LED_COLORS = ["#ff0080", "#00e5ff", "#ffe600", "#00ff6a", "#a855f7", "#ff6a00", "#ff2d55", "#22ffcc", "#ffcc00", "#00ffaa", "#ff00ff", "#00b3ff", "#ff9900", "#7CFF00", "#ff3366", "#00ffff", "#ffdd00"];
const getLed = (n: number) => LED_COLORS[(n - 1) % LED_COLORS.length];
const BASE_LIKE: Record<number, number> = { 1: 1200000, 2: 850000, 3: 920000, 4: 640000, 5: 1100000, 6: 480000, 7: 730000, 8: 890000, 9: 1500000, 10: 670000, 11: 540000, 12: 980000, 13: 410000, 14: 760000, 15: 1300000, 16: 2100000, 17: 1750000 };
const BASE_COMMENT: Record<number, number> = { 1: 18400, 2: 12100, 3: 15200, 4: 8900, 5: 21000, 6: 5400, 7: 9800, 8: 13400, 9: 25600, 10: 8700, 11: 6200, 12: 14800, 13: 4100, 14: 10200, 15: 19800, 16: 31200, 17: 27400 };
const BASE_SAVE: Record<number, number> = { 1: 89000, 2: 62000, 3: 71000, 4: 43000, 5: 95000, 6: 31000, 7: 54000, 8: 68000, 9: 112000, 10: 48000, 11: 39000, 12: 74000, 13: 28000, 14: 56000, 15: 102000, 16: 145000, 17: 98000 };
const BASE_SHARE: Record<number, number> = { 1: 12400, 2: 8900, 3: 10200, 4: 6700, 5: 15600, 6: 4200, 7: 7800, 8: 9100, 9: 18900, 10: 7100, 11: 5400, 12: 9800, 13: 3600, 14: 8200, 15: 13400, 16: 22100, 17: 15600 };
const formatRame = (n: number) => { if (n >= 1000000) return (n / 1000000).toFixed(1).replace(".0", "") + "M"; if (n >= 1000) return (n / 1000).toFixed(1).replace(".0", "") + "K"; return n.toString(); };
type Cmt = { id: number; user_name: string; text: string; likes: number; parent_id: number | null; created_at: string };
type Vid = { episode: number; title: string; video_url: string; thumbnail_url: string; drama: string };
type Misi = { id: string; icon: string; judul: string; desc: string; koin: number; done: boolean };

export default function Page() {
  const [view, setView] = useState<"home" | "player">("home");
  const [current, setCurrent] = useState(1);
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
  const [showProfile, setShowProfile] = useState(false);
  const [likedComments, setLikedComments] = useState<Record<number, boolean>>({});
  const [dbComments, setDbComments] = useState<Cmt[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminPass, setAdminPass] = useState("");
  const [replyTo, setReplyTo] = useState<number | null>(null);
  const [replyText, setReplyText] = useState("");
  const [search, setSearch] = useState("");
  const [showHadiah, setShowHadiah] = useState(false);
  const [koin, setKoin] = useState(0);
  const [checkin, setCheckin] = useState(false);
  const [adminVids, setAdminVids] = useState<Vid[]>([]);
  const [misiList, setMisiList] = useState<Misi[]>([
    { id: "checkin", icon: "📅", judul: "Check-in Harian", desc: "Buka aplikasi hari ini", koin: 200, done: false },
    { id: "nonton", icon: "▶️", judul: "Nonton 1 Episode", desc: "Tonton sampai habis", koin: 300, done: false },
    { id: "like", icon: "❤️", judul: "Kasih Like", desc: "Like 1 video", koin: 100, done: false },
    { id: "komen", icon: "💬", judul: "Komen", desc: "Tulis 1 komentar", koin: 150, done: false },
    { id: "share", icon: "🔗", judul: "Bagikan", desc: "Share link ke teman", koin: 200, done: false },
    { id: "bintang", icon: "⭐", judul: "Kasih Bintang", desc: "Simpan 1 video", koin: 100, done: false },
    { id: "follow", icon: "➕", judul: "Follow AZKAFAR.TV", desc: "Follow akun ini", koin: 250, done: false },
  ]);
  const [showTarik, setShowTarik] = useState(false);

  useEffect(() => { const savedKoin = localStorage.getItem("azka_koin"); if (savedKoin) setKoin(parseInt(savedKoin)); const savedMisi = localStorage.getItem("azka_misi"); if (savedMisi) setMisiList(JSON.parse(savedMisi)); const lastDay = localStorage.getItem("azka_last_day"); const today = new Date().toDateString(); if (lastDay !== today) { localStorage.setItem("azka_last_day", today); setMisiList(p => p.map(m => ({ ...m, done: false }))); setCheckin(false); } }, []);
  useEffect(() => { localStorage.setItem("azka_koin", koin.toString()); localStorage.setItem("azka_misi", JSON.stringify(misiList)); }, [koin, misiList]);
  const klaimMisi = (id: string) => { const m = misiList.find(x => x.id === id); if (!m || m.done) return; setMisiList(p => p.map(x => x.id === id ? { ...x, done: true } : x)); setKoin(k => k + m.koin); showToast(`✅ +${m.koin} koin - ${m.judul}`); };
  const autoMisi = (id: string) => { const m = misiList.find(x => x.id === id); if (m && !m.done) { setMisiList(p => p.map(x => x.id === id ? { ...x, done: true } : x)); setKoin(k => k + m.koin); showToast(`✅ Misi selesai +${m.koin} koin!`); } };

  useEffect(() => { const load = async () => { try { const r = await fetch(`${SUPABASE_URL}/rest/v1/videos?order=episode.asc`, { headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` } }); const d = await r.json(); if (Array.isArray(d)) setAdminVids(d); } catch {} }; load(); }, []);
  const getAdmin = (ep: number) => adminVids.find(v => v.episode === ep);
  const curThumb = getAdmin(current)?.thumbnail_url || "/thumb.jpg";
  const curVideo = getAdmin(current)?.video_url || VIDEOS[current] || VIDEO_BARU;
  const curTitle = getAdmin(current)?.title || `${JUDUL} - Ep ${current}`;
  const showToastFn = (t: string) => { setToast(t); setTimeout(() => setToast(""), 2500); };
  const showToast = showToastFn;
  const loadComments = async (ep: number) => { try { const res = await fetch(`${SUPABASE_URL}/rest/v1/comments?episode=eq.${ep}&order=created_at.asc`, { headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` } }); const data = await res.json(); if (Array.isArray(data)) setDbComments(data); } catch {} };
  useEffect(() => { loadComments(current); }, [current]);
  const playEp = (n: number) => { if (n !== 1) { alert("Ep " + n + " belum ada, baru Ep 1"); return; } setCurrent(n); setView("player"); setShowComment(false); window.open(AD_URL, "_blank"); setTimeout(() => { playerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }); const v = videoRef.current; if (v) { v.load(); v.play().catch(() => {}); } }, 300); autoMisi("nonton"); };
  const spawnHearts = () => { const arr = Array.from({ length: 12 }, (_, i) => ({ id: Date.now() + i, x: 20 + Math.random() * 60, size: 18 + Math.random() * 26, delay: Math.random() * 0.4 })); setHearts(arr); setTimeout(() => setHearts([]), 1600); };
  const toggleLike = () => { const w = !liked[current]; setLiked(p => ({ ...p, [current]: w })); if (w) { spawnHearts(); autoMisi("like"); } showToast(w ? "❤️ Kamu suka!" : "Like dibatalin"); };
  const toggleSave = () => { setSaved(p => ({ ...p, [current]: !p[current] })); if (!saved[current]) autoMisi("bintang"); showToast(saved[current] ? "⭐ Bintang dihapus" : "⭐ Dikasih Bintang!"); };
  const toggleFollow = () => { setFollowed(!followed); if (!followed) autoMisi("follow"); showToast(followed ? "Batal follow" : "✅ Udah follow!"); };
  const doShare = async () => { await navigator.clipboard.writeText(window.location.href); autoMisi("share"); showToast("🔗 Link disalin!"); };
  const sendComment = async () => { if (!commentText.trim()) return; const res = await fetch(`${SUPABASE_URL}/rest/v1/comments`, { method: "POST", headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json", Prefer: "return=representation" }, body: JSON.stringify({ episode: current, user_name: isAdmin ? "Admin AZKAFAR" : "@kamu", text: commentText.trim(), likes: 0, parent_id: null }) }); if (res.ok) { setCommentText(""); autoMisi("komen"); showToast("💬 Komen terkirim!"); loadComments(current); } };
  const toggleCommentLike = async (c: Cmt) => { const isLiked = likedComments[c.id]; const newLikes = c.likes + (isLiked ? -1 : 1); setLikedComments(p => ({ ...p, [c.id]: !isLiked })); setDbComments(p => p.map(x => x.id === c.id ? { ...x, likes: newLikes } : x)); await fetch(`${SUPABASE_URL}/rest/v1/comments?id=eq.${c.id}`, { method: "PATCH", headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json" }, body: JSON.stringify({ likes: newLikes }) }); };
  const sendReply = async (pid: number) => { if (!replyText.trim()) return; const res = await fetch(`${SUPABASE_URL}/rest/v1/comments`, { method: "POST", headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json", Prefer: "return=representation" }, body: JSON.stringify({ episode: current, user_name: "Admin AZKAFAR", text: replyText.trim(), likes: 0, parent_id: pid }) }); if (res.ok) { setReplyText(""); setReplyTo(null); loadComments(current); } };
  const loginAdmin = () => { if (adminPass === "AZKA123") { setIsAdmin(true); setShowAdminLogin(false); showToast("✅ Login Admin berhasil!"); } else showToast("❌ Password salah"); };
  const goBeranda = () => { setView("home"); window.scrollTo({ top: 0 }); };
  const doCheckin = () => { if (checkin) return; klaimMisi("checkin"); setCheckin(true); };
  const topComments = dbComments.filter(c => !c.parent_id);
  const likeCount = (BASE_LIKE[current] || 1200000) + (liked[current] ? 1 : 0);
  const commentCount = (BASE_COMMENT[current] || 18400) + topComments.length;
  const saveCount = (BASE_SAVE[current] || 89000) + (saved[current] ? 1 : 0);
  const shareCount = BASE_SHARE[current] || 12400;
  const saldo = hitungSaldo(koin);
  const progressTarik = Math.min(100, Math.floor((koin / MIN_TARIK_KOIN) * 100));

  const Ticker = () => (
    <div style={{ overflow: "hidden", whiteSpace: "nowrap", background: "#000", borderBottom: "1.5px solid #ec4899", padding: "7px 0" }}>
      <div style={{ display: "inline-block", animation: "tickerJalan 28s linear infinite", fontSize: 12, fontWeight: 800, color: "#fff", textShadow: "0 0 8px #ec4899" }}>
        <span style={{ paddingRight: 40 }}>{TICKER_TEXT}</span><span style={{ paddingRight: 40 }}>{TICKER_TEXT}</span>
      </div>
    </div>
  );

  const MisiPanel = () => (
    <div style={{ background: "#fff", color: "#000", borderRadius: 20, padding: 16, width: "100%", maxWidth: 400, maxHeight: "85vh", overflowY: "auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><h3 style={{ margin: 0 }}>🎁 Misi Harian</h3><div onClick={() => setShowHadiah(false)} style={{ fontSize: 20, cursor: "pointer" }}>✕</div></div>
      <div style={{ display: "flex", gap: 12, marginTop: 12, background: "#fef3c7", padding: 12, borderRadius: 12 }}><div style={{ flex: 1 }}><div style={{ fontSize: 11, color: "#666" }}>Koin 🪙</div><div style={{ fontSize: 22, fontWeight: 900 }}>{koin.toLocaleString("id-ID")}</div></div><div style={{ flex: 1 }}><div style={{ fontSize: 11, color: "#666" }}>Saldo (Poin)</div><div style={{ fontSize: 22, fontWeight: 900 }}>{formatRp(saldo)}</div><div style={{ fontSize: 10, color: "#888" }}>10.000 koin = Rp 1.000</div></div></div>
      <div style={{ marginTop: 12 }}><div style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}><span>Menuju Tarik Tunai ({formatRp(10000)})</span><span style={{ fontWeight: 800 }}>{progressTarik}%</span></div><div style={{ height: 8, background: "#eee", borderRadius: 99, marginTop: 6 }}><div style={{ width: `${progressTarik}%`, height: "100%", background: "linear-gradient(90deg,#facc15,#f59e0b)", borderRadius: 99 }} /></div></div>
      <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 10 }}>{misiList.map(m => (<div key={m.id} style={{ display: "flex", alignItems: "center", gap: 10, background: m.done ? "#f0fdf4" : "#f8f8f8", padding: 10, borderRadius: 12, border: m.done ? "1px solid #22c55e" : "1px solid #eee" }}><div style={{ fontSize: 26 }}>{m.icon}</div><div style={{ flex: 1 }}><div style={{ fontWeight: 800, fontSize: 13 }}>{m.judul}</div><div style={{ fontSize: 11, color: "#666" }}>{m.desc} • +{m.koin} koin</div></div>{m.done ? <div style={{ background: "#22c55e", color: "#fff", padding: "6px 12px", borderRadius: 999, fontSize: 11, fontWeight: 800 }}>✓ Selesai</div> : <button onClick={() => { if (m.id === "checkin") doCheckin(); else if (m.id === "nonton") playEp(1); else showToast("Lakukan dulu: " + m.judul); }} style={{ background: "#facc15", border: 0, padding: "8px 12px", borderRadius: 999, fontWeight: 800, fontSize: 12 }}>Kerjakan</button>}</div>))}</div>
      <button onClick={() => setShowTarik(true)} style={{ width: "100%", marginTop: 14, padding: 13, borderRadius: 999, background: koin >= MIN_TARIK_KOIN ? "#22c55e" : "#ddd", color: koin >= MIN_TARIK_KOIN ? "#fff" : "#888", border: 0, fontWeight: 900 }}>{koin >= MIN_TARIK_KOIN ? "💰 Klaim Tarik Tunai Rp 10.000" : `🔒 Tarik Tunai - Butuh ${MIN_TARIK_KOIN.toLocaleString("id-ID")} Koin`}</button>
      <div style={{ fontSize: 11, color: "#888", marginTop: 10, lineHeight: 1.5 }}>⚠️ Koin adalah poin apresiasi, bukan gaji. Penarikan TIDAK otomatis. Admin verifikasi manual. JANGAN kirim nomor DANA / OTP ke siapapun yang ngaku Admin.</div>
      {showTarik && (<div style={{ marginTop: 12, background: "#f0fdf4", border: "1.5px solid #22c55e", padding: 12, borderRadius: 12 }}><div style={{ fontWeight: 900 }}>✅ Pengajuan Terkirim!</div><div style={{ fontSize: 12, marginTop: 4 }}>Kode Klaim: AZKA-{koin}-{new Date().getDate()}{new Date().getMonth() + 1}</div><button onClick={() => setShowTarik(false)} style={{ marginTop: 8, width: "100%", padding: 10, borderRadius: 999, background: "#22c55e", color: "#fff", border: 0, fontWeight: 800 }}>Tutup</button></div>)}
    </div>
  );

  if (view === "home") {
    return (
      <div style={{ background: "#05010f", color: "#fff", minHeight: "100vh", paddingBottom: 110, fontFamily: "sans-serif" }}>
        <style>{`@keyframes ledBlink { 0%,100%{ opacity:1; box-shadow:0 0 12px currentColor, 0 0 25px currentColor } 50%{ opacity:0.7; box-shadow:0 0 4px currentColor } } @keyframes tickerJalan { 0%{ transform: translateX(0) } 100%{ transform: translateX(-50%) } }`}</style>
        <Ticker />
        <div style={{ textAlign: "center", padding: "18px 14px 6px" }}><img src={AVATAR} onError={(e)=>{ (e.target as any).src = AVATAR_FALLBACK }} style={{ width: 90, height: 90, borderRadius: 20, objectFit: "cover", boxShadow: "0 0 20px #ec4899" }} /><div style={{ fontSize: 32, fontWeight: 900, marginTop: 6 }}>AZKAFAR.TV</div><div style={{ color: "#22d3ee", letterSpacing: 6, fontSize: 14, fontWeight: 700 }}>DRAMA SHORTS</div></div>
        <div style={{ margin: 14, display: "flex", alignItems: "center", background: "#120a2a", border: "1.5px solid #7c3aed", borderRadius: 999, padding: "12px 16px", gap: 10 }}><span>🔍</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search drama..." style={{ flex: 1, background: "transparent", border: "none", outline: "none", color: "#fff" }} /><span>☰</span></div>
        <div onClick={() => setShowHadiah(true)} style={{ margin: "0 14px", background: "linear-gradient(90deg,#facc15,#f59e0b)", borderRadius: 14, padding: "12px 14px", display: "flex", justifyContent: "space-between", color: "#000", cursor: "pointer" }}><div><div style={{ fontSize: 11, fontWeight: 700 }}>Koin 🪙</div><div style={{ fontSize: 20, fontWeight: 900 }}>{koin.toLocaleString("id-ID")}</div></div><div><div style={{ fontSize: 11 }}>Saldo (Poin)</div><div style={{ fontSize: 18, fontWeight: 900 }}>{formatRp(saldo)}</div></div><div style={{ background: "#fff", padding: "6px 10px", borderRadius: 999, fontSize: 11, fontWeight: 900 }}>🎁 Misi Harian</div></div>
        <div style={{ display: "flex", justifyContent: "space-between", padding: "16px 14px 10px" }}><h2 style={{ margin: 0 }}>Trending Now</h2><span style={{ color: "#22d3ee" }}>See all ›</span></div>
        <div style={{ display: "flex", gap: 12, overflowX: "auto", padding: "0 14px" }}>
          <div onClick={() => playEp(1)} style={{ minWidth: 150, cursor: "pointer" }}><div style={{ position: "relative", width: 150, height: 210, borderRadius: 16, overflow: "hidden", border: `2px solid ${getLed(1)}`, boxShadow: `0 0 18px ${getLed(1)}` }}><img src={curThumb} style={{ width: "100%", height: "100%", objectFit: "cover" }} /><span style={{ position: "absolute", top: 8, left: 8, background: "#ef4444", padding: "4px 8px", borderRadius: 6, fontSize: 11, fontWeight: 900 }}>HOT</span><span style={{ position: "absolute", top: 8, right: 8, background: "#facc15", color: "#000", padding: "3px 6px", borderRadius: 6, fontSize: 10, fontWeight: 900 }}>TOP 1</span><div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(transparent, rgba(0,0,0,.9))", padding: "18px 8px 8px", fontSize: 12, fontWeight: 700 }}>{JUDUL} - Ep 1 • BARU! • ❤️ {formatRame(likeCount)}</div></div><div style={{ fontSize: 12, color: "#aaa", marginTop: 6 }}>EP 1 • {formatRame(likeCount)} likes • Gratis</div></div>
        </div>
        <h2 style={{ padding: "20px 14px 10px", margin: 0 }}>Continue Watching</h2>
        <div onClick={() => playEp(1)} style={{ margin: "0 14px", borderRadius: 20, overflow: "hidden", border: "2px solid #22d3ee", boxShadow: "0 0 20px #22d3ee", cursor: "pointer" }}><div style={{ position: "relative", height: 200 }}><img src={curThumb} style={{ width: "100%", height: "100%", objectFit: "cover" }} /><div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 70, height: 70, borderRadius: "50%", border: "2px solid #22d3ee", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, background: "rgba(0,0,0,.4)" }}>▶</div><div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: 12, background: "linear-gradient(transparent, rgba(0,0,0,.9))" }}><div style={{ height: 4, background: "#333", borderRadius: 99 }}><div style={{ width: "65%", height: "100%", background: "#22d3ee" }} /></div><div style={{ fontSize: 12, marginTop: 8 }}>{JUDUL} - Ep 1 | ❤️ {formatRame(likeCount)} • 08:32 / 12:45</div></div></div></div>
        <a href={AD_URL} target="_blank" style={{ display: "block", margin: "20px 14px 0", background: "linear-gradient(90deg,#f59e0b,#ec4899)", padding: 14, borderRadius: 12, textAlign: "center", color: "#fff", fontWeight: 800, textDecoration: "none", fontSize: 14 }}>🔥 NONTON GRATIS TANPA IKLAN 🔥</a>
        <a href={JASA_URL} target="_blank" style={{ display: "block", margin: "12px 14px 0", background: "linear-gradient(90deg,#7c3aed,#22d3ee)", padding: 14, borderRadius: 12, textAlign: "center", color: "#fff", fontWeight: 800, textDecoration: "none", fontSize: 14 }}>🎬 Jasa bikin drama film - Klik di sini 🎬</a>
        <div style={{ position: "fixed", bottom: 12, left: 12, right: 12, background: "#0a0618", border: "1.5px solid #a855f7", borderRadius: 999, display: "flex", justifyContent: "space-around", padding: "10px 0", zIndex: 99 }}>{[{ n: "Home", i: "🏠" }, { n: "Shorts", i: "🎬" }, { n: "Create", i: "➕" }, { n: "Saved", i: "⭐" }, { n: "Profile", i: "👤" }].map(x => (<div key={x.n} onClick={() => { if (x.n === "Shorts") playEp(1); if (x.n === "Profile") window.location.href = "/admin"; }} style={{ textAlign: "center", cursor: "pointer" }}><div style={{ fontSize: 22 }}>{x.i}</div><div style={{ fontSize: 11 }}>{x.n}</div></div>))}</div>
        {showHadiah && (<div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.8)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}><MisiPanel /></div>)}
        {toast && <div style={{ position: "fixed", bottom: 90, left: "50%", transform: "translateX(-50%)", background: "#222", padding: "10px 16px", borderRadius: 999, zIndex: 300 }}>{toast}</div>}
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#070412", color: "#fff", paddingBottom: 90 }}>
      <style>{`@keyframes flyHeart { 0%{ transform: translateY(0) scale(0.6); opacity:0 } 15%{ opacity:1 } 100%{ transform: translateY(-320px) scale(1.2); opacity:0 } } @keyframes ledBlink { 0%,100%{ opacity:1; box-shadow:0 0 12px currentColor, 0 0 25px currentColor } 50%{ opacity:0.7; box-shadow:0 0 4px currentColor } } @keyframes tickerJalan { 0%{ transform: translateX(0) } 100%{ transform: translateX(-50%) } }`}</style>
      <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 16px" }}><div onClick={goBeranda} style={{ fontWeight: 900, fontSize: 19, color: "#38bdf8", cursor: "pointer" }}>← AZKAFAR<span style={{ color: "#ec4899" }}>.TV</span></div><span style={{ background: "linear-gradient(90deg,#7c3aed,#ec4899)", padding: "7px 13px", borderRadius: 999, fontSize: 12, fontWeight: 800 }}>✓ SERBA GRATIS</span></div>
      <Ticker />
      <div style={{ margin: "0 14px", background: "rgba(15,10,35,.92)", borderRadius: 22, padding: "8px 14px 14px" }}>
        <div ref={playerRef} style={{ background: "#000", borderRadius: 12, overflow: "hidden", maxWidth: 420, margin: "0 auto", position: "relative", border: `2px solid ${getLed(current)}`, boxShadow: `0 0 20px ${getLed(current)}` }}>
          <video key={current} ref={videoRef} controls playsInline preload="auto" poster={curThumb} onDoubleClick={spawnHearts} style={{ width: "100%", aspectRatio: "9/16", objectFit: "contain", background: "#000" }} src={curVideo} />
          {hearts.map(h => (<div key={h.id} style={{ position: "absolute", left: h.x + "%", bottom: 90, fontSize: h.size, animation: `flyHeart 1.4s ease-out ${h.delay}s forwards` }}>❤️</div>))}
          <div style={{ position: "absolute", right: 10, bottom: 70, display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}><div onClick={toggleFollow} style={{ width: 52, height: 52, borderRadius: "50%", overflow: "hidden", border: "2px solid #fff", boxShadow: "0 0 15px #ec4899" }}><img src={AVATAR} onError={(e)=>{ (e.target as any).src = AVATAR_FALLBACK }} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></div><div onClick={toggleFollow} style={{ marginTop: -12, width: 20, height: 20, borderRadius: "50%", background: followed ? "#4ade80" : "#fe2c55", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, border: "2px solid #000" }}>{followed ? "✓" : "+"}</div></div>
            <div onClick={toggleLike} style={{ textAlign: "center", cursor: "pointer" }}><div style={{ fontSize: 32 }}>{liked[current] ? "❤️" : "🤍"}</div><div style={{ fontSize: 12, fontWeight: 700 }}>{formatRame(likeCount)}</div></div>
            <div onClick={() => { setShowComment(!showComment); loadComments(current); }} style={{ textAlign: "center", cursor: "pointer" }}><div style={{ fontSize: 30 }}>💬</div><div style={{ fontSize: 12, fontWeight: 700 }}>{formatRame(commentCount)}</div></div>
            <div onClick={toggleSave} style={{ textAlign: "center", cursor: "pointer" }}><div style={{ fontSize: 32, color: saved[current] ? "#facc15" : "#fff", textShadow: saved[current] ? "0 0 15px #facc15" : "none" }}>{saved[current] ? "⭐" : "☆"}</div><div style={{ fontSize: 12, fontWeight: 700 }}>{formatRame(saveCount)}</div></div>
            <div onClick={doShare} style={{ textAlign: "center", cursor: "pointer" }}><div style={{ fontSize: 34 }}>➦</div><div style={{ fontSize: 12, fontWeight: 700 }}>{formatRame(shareCount)}</div></div>
          </div>
          <div style={{ position: "absolute", left: 10, bottom: 70, right: 70, pointerEvents: "none" }}><div style={{ fontWeight: 800 }}>@azkafar.tv</div><div style={{ fontSize: 12 }}>{curTitle} 🔥 #dramashort #fyp</div></div>
          <div onClick={() => setShowSetting(!showSetting)} style={{ padding: "10px 12px", textAlign: "center", cursor: "pointer", color: getLed(current), fontWeight: 800 }}>🎬 Lagi muter: <b>Ep {current}</b> • ⚙️ Kualitas</div>
        </div>
        {showSetting && (<div style={{ marginTop: 12, background: "#0f0a25", borderRadius: 14, padding: 14 }}><div style={{ fontWeight: 900 }}>Kualitas</div><div style={{ display: "flex", gap: 8, margin: "10px 0" }}>{[0.5, 1, 1.5, 2].map(s => (<button key={s} onClick={() => { setSpeed(s); if (videoRef.current) videoRef.current.playbackRate = s; }} style={{ padding: "8px 14px", borderRadius: 999, background: speed === s ? "#ec4899" : "#2a2340", color: "#fff", border: 0, fontWeight: 800 }}>{s}x</button>))}</div><div style={{ display: "flex", gap: 8 }}>{["360P", "720P HD", "1080P"].map(r => (<button key={r} onClick={() => setRes(r)} style={{ padding: "8px 12px", borderRadius: 999, background: res === r ? "#7c3aed" : "#2a2340", color: "#fff", border: 0 }}>{r}</button>))}</div><a href={curVideo} download style={{ display: "block", marginTop: 12, background: "linear-gradient(90deg,#7c3aed,#ec4899)", padding: 12, borderRadius: 12, color: "#fff", fontWeight: 800, textAlign: "center", textDecoration: "none" }}>☁️ Unduh • Tonton Offline</a></div>)}
        {showComment && (<div style={{ marginTop: 12, background: "#0f0a25", borderRadius: 12, padding: 12 }}><div style={{ display: "flex", justifyContent: "space-between" }}><div style={{ fontWeight: 800 }}>💬 Komentar Ep {current} ({formatRame(commentCount)})</div><button onClick={() => setShowAdminLogin(true)} style={{ background: isAdmin ? "#16a34a" : "#2a2340", color: "#fff", border: 0, padding: "6px 10px", borderRadius: 999, fontSize: 11, fontWeight: 800 }}>{isAdmin ? "✅ Admin" : "Login Admin"}</button></div><div style={{ fontSize: 11, color: "#a78bfa", marginTop: 4 }}>Komen REAL • Kesimpen otomatis • Admin bisa balas + like</div>{showAdminLogin && !isAdmin && (<div style={{ display: "flex", gap: 8, marginTop: 10 }}><input value={adminPass} onChange={e => setAdminPass(e.target.value)} placeholder="Password Admin" type="password" style={{ flex: 1, padding: 10, borderRadius: 999, background: "#000", color: "#fff", border: "1px solid #333" }} /><button onClick={loginAdmin} style={{ padding: "10px 14px", borderRadius: 999, background: "#ec4899", color: "#fff", border: 0, fontWeight: 800 }}>Masuk</button></div>)}{topComments.length === 0 && <div style={{ fontSize: 13, color: "#9ca3af", marginTop: 10 }}>Belum ada komen REAL. Jadilah yang pertama! 🔥</div>}{topComments.map(c => (<div key={c.id} style={{ padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,.08)" }}><div style={{ display: "flex", gap: 8 }}><div style={{ width: 28, height: 28, borderRadius: "50%", background: c.user_name.includes("Admin") ? "#ec4899" : "#7c3aed", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12 }}>👤</div><div style={{ flex: 1 }}><div style={{ fontSize: 13 }}><b>{c.user_name}</b> • {c.text}</div><div style={{ display: "flex", gap: 14, marginTop: 4 }}><div onClick={() => { if (!isAdmin) { showToast("🔒 Hanya Admin bisa balas"); setShowAdminLogin(true); return; } setReplyTo(c.id); }} style={{ fontSize: 12, color: "#a78bfa", cursor: "pointer", fontWeight: 700 }}>↩ Balas</div><div onClick={() => toggleCommentLike(c)} style={{ fontSize: 13, cursor: "pointer", fontWeight: 700, color: likedComments[c.id] ? "#fe2c55" : "#fff" }}>{likedComments[c.id] ? "❤️" : "🤍"} {c.likes}</div></div>{dbComments.filter(r => r.parent_id === c.id).map(r => (<div key={r.id} style={{ marginLeft: 8, marginTop: 6, background: "rgba(236,72,153,.15)", padding: "8px 10px", borderRadius: 10, fontSize: 12 }}><b style={{ color: "#f9a8d4" }}>{r.user_name} ✓</b> • {r.text}</div>))}{replyTo === c.id && isAdmin && (<div style={{ display: "flex", gap: 6, marginTop: 8 }}><input value={replyText} onChange={e => setReplyText(e.target.value)} placeholder="Balas sebagai Admin..." style={{ flex: 1, padding: 8, borderRadius: 999, background: "#000", color: "#fff", border: "1px solid #ec4899" }} /><button onClick={() => sendReply(c.id)} style={{ padding: "8px 12px", borderRadius: 999, background: "#ec4899", color: "#fff", border: 0 }}>Balas</button></div>)}</div></div></div>))}<div style={{ display: "flex", gap: 8, marginTop: 10 }}><input value={commentText} onChange={e => setCommentText(e.target.value)} placeholder="Tulis komentar..." style={{ flex: 1, padding: 10, borderRadius: 999, background: "#000", color: "#fff", border: "1px solid #333" }} /><button onClick={sendComment} style={{ padding: "10px 16px", borderRadius: 999, background: "#fe2c55", color: "#fff", border: 0, fontWeight: 800 }}>Kirim</button></div></div>)}
        <div style={{ display: "flex", gap: 10, marginTop: 12 }}><button onClick={() => playEp(1)} style={{ flex: 1, padding: 13, borderRadius: 12, background: "linear-gradient(90deg,#7c3aed,#ec4899)", color: "#fff", border: 0, fontWeight: 800 }}>▶ Tonton Lagi</button><a href={AD_URL} target="_blank" style={{ flex: 1, padding: 13, borderRadius: 12, border: "1.5px solid #a855f7", color: "#fff", textAlign: "center", textDecoration: "none", fontWeight: 800 }}>Detail ⓘ</a></div>
        <a href={JASA_URL} target="_blank" style={{ display: "block", margin: "12px 0 0", background: "linear-gradient(90deg,#7c3aed,#22d3ee)", padding: 14, borderRadius: 12, textAlign: "center", color: "#fff", fontWeight: 800, textDecoration: "none", fontSize: 14 }}>🎬 Jasa bikin drama film - Pesan Sekarang 🎬</a>
        <div style={{ paddingTop: 16 }}><h3>✨ Pilih Episode - LED Warna Warni ✨</h3><div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>{[1, 2, 3, 4].map(n => (<div key={n} onClick={() => playEp(n)} style={{ padding: "16px 0", textAlign: "center", borderRadius: 12, background: n === 1 ? `linear-gradient(135deg, ${getLed(n)}, #000)` : "#0f0a25", border: `2px solid ${getLed(n)}`, color: getLed(n), fontWeight: 900, fontSize: 15, cursor: "pointer", animation: `ledBlink 1.8s ease-in-out ${n * 0.25}s infinite`, textShadow: `0 0 10px ${getLed(n)}`, opacity: n === 1 ? 1 : 0.65 }}>Ep {n}<div style={{ fontSize: 10, fontWeight: 700, color: "#fff", textShadow: "none" }}>{n === 1 ? "❤️ 1.2M" : `🔒 ${formatRame(BASE_LIKE[n] || 0)}`}</div></div>))}</div></div>
      </div>
      {toast && <div style={{ position: "fixed", bottom: 90, left: "50%", transform: "translateX(-50%)", background: "#000", border: "1px solid #ec4899", padding: "10px 16px", borderRadius: 999, zIndex: 300 }}>{toast}</div>}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "#000", borderTop: "1px solid rgba(255,255,255,.15)", display: "flex", justifyContent: "space-around", padding: "8px 0 10px" }}>
        <div onClick={goBeranda} style={{ textAlign: "center" }}><div style={{ fontSize: 22 }}>🏠</div><div style={{ fontSize: 11 }}>Beranda</div></div>
        <div onClick={() => playEp(1)} style={{ textAlign: "center" }}><div style={{ fontSize: 22 }}>▶️</div><div style={{ fontSize: 11 }}>Shorts</div></div>
        <div onClick={() => window.location.href = "/admin"} style={{ textAlign: "center" }}><div style={{ fontSize: 22 }}>➕</div><div style={{ fontSize: 11 }}>Upload</div></div>
        <div onClick={() => setShowComment(true)} style={{ textAlign: "center" }}><div style={{ fontSize: 22 }}>💬</div><div style={{ fontSize: 11 }}>Kotak Masuk</div></div>
        <div onClick={() => setShowProfile(true)} style={{ textAlign: "center" }}><div style={{ fontSize: 22 }}>👤</div><div style={{ fontSize: 11 }}>Profil</div></div>
      </div>
      {showProfile && (<div onClick={() => setShowProfile(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.7)", zIndex: 1000, display: "flex", alignItems: "flex-end", justifyContent: "center" }}><div onClick={e => e.stopPropagation()} style={{ width: "100%", maxWidth: 480, background: "#140b2e", borderRadius: "20px 20px 0 0", padding: 20 }}><div style={{ display: "flex", gap: 12, alignItems: "center" }}><img src={AVATAR} onError={(e)=>{ (e.target as any).src = AVATAR_FALLBACK }} style={{ width: 56, height: 56, borderRadius: "50%", objectFit: "cover", border: "2px solid #ec4899" }} /><div><div style={{ fontWeight: 900 }}>@azkafar.tv</div><div style={{ fontSize: 12, color: "#aaa" }}>AZKAFAR.TV • ⭐ 89K • ❤️ 1.2M • Koin: {koin.toLocaleString("id-ID")}</div></div></div><button onClick={() => setShowHadiah(true)} style={{ width: "100%", marginTop: 14, background: "#facc15", color: "#000", border: 0, padding: 12, borderRadius: 12, fontWeight: 900 }}>🎁 Lihat Misi Harian</button><button onClick={() => setShowProfile(false)} style={{ width: "100%", marginTop: 8, background: "#2a2340", color: "#fff", border: 0, padding: 12, borderRadius: 12 }}>Tutup</button></div></div>)}
      {showHadiah && (<div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.8)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}><MisiPanel /></div>)}
    </div>
  );
}
