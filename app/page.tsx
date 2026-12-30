"use client";
import { useState, useRef, useEffect } from "react";
const AD_ZONE = "12602790";
const AD_URL = "https://al5sm.com/tag.min.js";
const JASA_URL = "https://promptdrama-id.vercel.app/";
const SUPABASE_URL = "https://yjmwhgbznwcancbihvia.supabase.co";
const SUPABASE_KEY = "sb_publishable_5yhqIa-UQcJFuSCi4IvxSA_Lpxg2QZZ";
const JUDUL = "ADIK KANDUNGKU RACUN";
const VIDEO_BARU = "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1798531207412.mp4";
const VIDEO_EP2 = "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/lv_0_20261228210120.mp4";
const VIDEOS: Record<number, string> = { 1: VIDEO_BARU, 2: VIDEO_EP2 };
const AVATAR = "/logo-azkafar.jpg";
const AVATAR_FALLBACK = "/icon-512.jpg";
const ADMIN_PASS = "AZKA123";
const cekPass = (p: string) => p.trim().toUpperCase() === ADMIN_PASS;
const KOIN_PER_RUPIAH = 10;
const MIN_TARIK_KOIN = 100000;
const hitungSaldo = (k: number) => Math.floor(k / KOIN_PER_RUPIAH);
const formatRp = (n: number) => "Rp " + n.toLocaleString("id-ID");
const TICKER_TEXT = "📢 FOLLOW AZKAFAR.TV  •  Facebook: Azkafartv  •  TikTok: @azkafartv  •  YouTube: @azkafartv  •  Instagram: @azkafartv  •  FOLLOW SEMUA BIAR GAK KETINGGALAN DRAMA BARU  •  ";
const LINK_PENONTON = "https://dolarshort-plus.vercel.app/";
const noEp = (v: any) => { const n = parseInt(String(v?.episode ?? v ?? "").replace(/[^0-9]/g, ""), 10); return isNaN(n) ? 0 : n; };
const bersihJudul = (t: string) => { const c = String(t || "").replace(/^(ep|EP|Ep|episode|Episode)\s*\d+\s*[-–—:.]?\s*/i, "").trim(); const low = c.toLowerCase(); if (low.includes("hina") || low.includes("balas") || low.includes("takdir") || low.includes("udah") || low.includes("rumah") || low.includes("amira") || low.includes("dunia") || low === "drama baru" || low === "") return JUDUL; return c || JUDUL; };
const labelEp = (ep: number) => `Ep ${noEp(ep)}`;
const SEED_KOMEN: Record<number, { user: string; text: string; likes: number; time: string }[]> = {
  1: [
    { user: "@azkafar.tv", text: "🔥 Ep 1 Adik Kandungku Racun udah tayang! Menurut kalian endingnya bakal gimana? 👇", likes: 1240, time: "1j" },
    { user: "@azkafar.tv", text: "Makasih udah nonton sampe habis 🙏 Kasih ⭐ + share ya!", likes: 890, time: "1j" },
    { user: "@azkafar.tv", text: "Tim yang nonton sampe nangis mana suaranya? 😭 Komen 'MEWEK'!", likes: 756, time: "58mnt" },
    { user: "@azkafar.tv", text: "Jangan lupa kerjain Misi Harian ya, kumpulin koinnya 🎁", likes: 642, time: "45mnt" },
    { user: "@azkafar.tv", text: "Ep 2 udah ada! Klik Ep 2 di bawah ya ⬇️", likes: 980, time: "30mnt" },
  ],
  2: [
    { user: "@azkafar.tv", text: "🔥 Ep 2 Adik Kandungku Racun BARU RILIS! Lebih seru dari Ep 1?", likes: 1120, time: "1j" },
    { user: "@azkafar.tv", text: "Di Ep 2 ini adegan paling bikin kaget yang mana? 😱", likes: 840, time: "55mnt" },
    { user: "@azkafar.tv", text: "Makasih yang udah support AZKAFAR.TV dari Ep 1 🙏 Share Ep 2 ini ya!", likes: 720, time: "40mnt" },
    { user: "@azkafar.tv", text: "Kalo Ep 2 tembus rame, Ep 3 langsung gua kebut! Komen 'LANJUT'!", likes: 910, time: "20mnt" },
  ],
};
const LED_COLORS = ["#ff0080", "#00e5ff", "#ffe600", "#00ff6a", "#a855f7", "#ff6a00", "#ff2d55", "#22ffcc", "#ffcc00", "#00ffaa", "#ff00ff", "#00b3ff", "#ff9900", "#7CFF00", "#ff3366", "#00ffff", "#ffdd00"];
const getLed = (n: number) => LED_COLORS[(noEp(n) - 1 + LED_COLORS.length) % LED_COLORS.length];
const BASE_LIKE: Record<number, number> = { 1: 1200000, 2: 850000, 3: 920000, 4: 640000, 5: 1100000, 6: 480000, 7: 730000, 8: 890000, 9: 1500000, 10: 670000, 11: 540000, 12: 980000, 13: 410000, 14: 760000, 15: 1300000, 16: 2100000, 17: 1750000 };
const BASE_COMMENT: Record<number, number> = { 1: 18400, 2: 12100, 3: 15200, 4: 8900, 5: 21000, 6: 5400, 7: 9800, 8: 13400, 9: 25600, 10: 8700, 11: 6200, 12: 14800, 13: 4100, 14: 10200, 15: 19800, 16: 31200, 17: 27400 };
const BASE_SAVE: Record<number, number> = { 1: 89000, 2: 62000, 3: 71000, 4: 43000, 5: 95000, 6: 31000, 7: 54000, 8: 68000, 9: 112000, 10: 48000, 11: 39000, 12: 74000, 13: 28000, 14: 56000, 15: 102000, 16: 145000, 17: 98000 };
const BASE_SHARE: Record<number, number> = { 1: 12400, 2: 8900, 3: 10200, 4: 6700, 5: 15600, 6: 4200, 7: 7800, 8: 9100, 9: 18900, 10: 7100, 11: 5400, 12: 9800, 13: 3600, 14: 8200, 15: 13400, 16: 22100, 17: 15600 };
const formatRame = (n: number) => { if (n >= 1000000) return (n / 1000000).toFixed(1).replace(".0", "") + "M"; if (n >= 1000) return (n / 1000).toFixed(1).replace(".0", "") + "K"; return n.toString(); };
type Cmt = { id: number; user_name: string; text: string; likes: number; parent_id: number | null; created_at: string };
type Vid = { id?: number; episode: any; title: string; video_url: string; thumbnail_url: string; drama: string; description?: string };
type Misi = { id: string; icon: string; judul: string; desc: string; koin: number; done: boolean };
const LED_STYLE = `@keyframes ledBlink { 0%,100%{ opacity:1; box-shadow:0 0 14px currentColor, 0 0 28px currentColor } 50%{ opacity:.75; box-shadow:0 0 4px currentColor, 0 0 10px currentColor } } @keyframes ledDot { 0%,100%{ transform:scale(1); opacity:1; box-shadow:0 0 10px currentColor, 0 0 20px currentColor } 50%{ transform:scale(1.4); opacity:.6; box-shadow:0 0 4px currentColor } } @keyframes tickerJalan { 0%{ transform: translateX(0) } 100%{ transform: translateX(-50%) } } @keyframes flyHeart { 0%{ transform: translateY(0) scale(0.6); opacity:0 } 15%{ opacity:1 } 100%{ transform: translateY(-320px) scale(1.2); opacity:0 } } @keyframes lockPulse { 0%,100%{ transform:scale(1) } 50%{ transform:scale(1.05) } }`;
const FALLBACK_VIDS: Vid[] = [
  { id: 9991, episode: 1, title: JUDUL, video_url: VIDEO_BARU, thumbnail_url: "", drama: JUDUL },
  { id: 9992, episode: 2, title: JUDUL, video_url: VIDEO_EP2, thumbnail_url: "", drama: JUDUL },
];
export default function Page() {
  const [view, setView] = useState<"home" | "player" | "admin">("home");
  const [current, setCurrent] = useState(1);
  const [epGroup, setEpGroup] = useState(0);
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
  const [showAdminGate, setShowAdminGate] = useState(false);
  const [adminGatePass, setAdminGatePass] = useState("");
  const [adminError, setAdminError] = useState("");
  const [showPass, setShowPass] = useState(false);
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
  const [showShare, setShowShare] = useState(false);
  const [tidakTertarik, setTidakTertarik] = useState(false);
  const [showAdLock, setShowAdLock] = useState(false);
  const [adUnlocked, setAdUnlocked] = useState(false);
  const [countdown, setCountdown] = useState(3);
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
  const [admEp, setAdmEp] = useState(3);
  const [admTitle, setAdmTitle] = useState(JUDUL);
  const [admVideo, setAdmVideo] = useState("");
  const [admThumb, setAdmThumb] = useState("");
  const [admDesc, setAdmDesc] = useState("");
  const [admDrama, setAdmDrama] = useState(JUDUL);
  const [admLoading, setAdmLoading] = useState(false);
  const [admEditId, setAdmEditId] = useState<number | null>(null);
  const [admVideoFile, setAdmVideoFile] = useState<File | null>(null);
  const [admThumbFile, setAdmThumbFile] = useState<File | null>(null);
  const [admUploading, setAdmUploading] = useState("");
  useEffect(() => { const s = document.createElement("script"); (s as any).dataset.zone = AD_ZONE; s.src = AD_URL; s.async = true; document.body.appendChild(s); return () => { try { document.body.removeChild(s); } catch {} }; }, []);
  useEffect(() => { const sk = localStorage.getItem("azka_koin"); if (sk) setKoin(parseInt(sk)); const sm = localStorage.getItem("azka_misi"); if (sm) setMisiList(JSON.parse(sm)); const ld = localStorage.getItem("azka_last_day"); const today = new Date().toDateString(); if (ld !== today) { localStorage.setItem("azka_last_day", today); setMisiList(p => p.map(m => ({ ...m, done: false }))); setCheckin(false); } }, []);
  useEffect(() => { localStorage.setItem("azka_koin", koin.toString()); localStorage.setItem("azka_misi", JSON.stringify(misiList)); }, [koin, misiList]);
  const klaimMisi = (id: string) => { const m = misiList.find(x => x.id === id); if (!m || m.done) return; setMisiList(p => p.map(x => x.id === id ? { ...x, done: true } : x)); setKoin(k => k + m.koin); showToast(`✅ +${m.koin} koin - ${m.judul}`); };
  const autoMisi = (id: string) => { const m = misiList.find(x => x.id === id); if (m && !m.done) { setMisiList(p => p.map(x => x.id === id ? { ...x, done: true } : x)); setKoin(k => k + m.koin); showToast(`✅ Misi selesai +${m.koin} koin!`); } };
  const loadVids = async () => { try { const r = await fetch(`${SUPABASE_URL}/rest/v1/videos?order=episode.asc`, { headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` } }); const d = await r.json(); if (Array.isArray(d) && d.length > 0) setAdminVids([...d].sort((a, b) => noEp(a) - noEp(b))); } catch {} };
  useEffect(() => { loadVids(); }, []);
  const getAdmin = (ep: number) => adminVids.find(v => noEp(v) === noEp(ep));
  const curThumb = getAdmin(current)?.thumbnail_url || "";
  const curVideo = getAdmin(current)?.video_url || VIDEOS[current] || VIDEO_BARU;
  const curTitleRaw = getAdmin(current)?.title || JUDUL;
  const curTitle = `${labelEp(current)} - ${bersihJudul(curTitleRaw)}`;
  const curDesc = getAdmin(current)?.description || "";
  const sortedVids = adminVids.length > 0 ? [...adminVids].sort((a, b) => noEp(a) - noEp(b)) : FALLBACK_VIDS;
  const maxEp = sortedVids.length > 0 ? Math.max(...sortedVids.map(v => noEp(v))) : 2;
  const nextEpNum = noEp(current) + 1;
  const hasNext = nextEpNum <= maxEp;
  const groups: { label: string; from: number; to: number }[] = [];
  for (let s = 1; s <= maxEp; s += 30) { groups.push({ label: `${s}-${Math.min(s + 29, maxEp)}`, from: s, to: Math.min(s + 29, maxEp) }); }
  const activeGroup = groups[epGroup] || groups[0] || { label: "1-30", from: 1, to: 30 };
  const groupVids = sortedVids.filter(v => noEp(v) >= activeGroup.from && noEp(v) <= activeGroup.to);
  useEffect(() => { const g = Math.floor((noEp(current) - 1) / 30); if (g !== epGroup) setEpGroup(g); }, [current]);
  const showToastFn = (t: string) => { setToast(t); setTimeout(() => setToast(""), 3000); };
  const showToast = showToastFn;
  const loadComments = async (ep: number) => { try { const res = await fetch(`${SUPABASE_URL}/rest/v1/comments?episode=eq.${ep}&order=created_at.asc`, { headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` } }); const data = await res.json(); if (Array.isArray(data)) setDbComments(data); } catch {} };
  useEffect(() => { loadComments(current); }, [current]);
  const playEp = (n: number) => { const nn = noEp(n); if (nn > maxEp && adminVids.length > 0) { showToast("🔒 Ep " + nn + " belum ada, baru sampai Ep " + maxEp); return; } if (nn > noEp(current) + 1 && !adUnlocked) { showToast("🔒 Tonton Ep " + noEp(current) + " sampe habis dulu + buka kunci iklan! Gak bisa loncat ke Ep " + nn); setShowAdLock(true); return; } setCurrent(nn); setView("player"); setShowComment(false); setShowAdLock(false); setAdUnlocked(false); setCountdown(3); setTimeout(() => { playerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }); const v = videoRef.current; if (v) { v.load(); v.play().catch(() => {}); } }, 300); autoMisi("nonton"); };
  const onVideoEnded = () => { autoMisi("nonton"); if (!hasNext) { showToast("🎉 Udah Ep terakhir! Tunggu Ep baru ya!"); return; } setShowAdLock(true); setAdUnlocked(false); setCountdown(3); };
  const bukaKunciIklan = () => { setAdUnlocked(true); showToast("✅ Iklan dibuka! Otomatis ke Ep berikutnya..."); };
  useEffect(() => { if (!adUnlocked || !showAdLock) return; if (countdown <= 0) { setShowAdLock(false); setAdUnlocked(false); playEp(nextEpNum); return; } const t = setTimeout(() => setCountdown(c => c - 1), 1000); return () => clearTimeout(t); }, [adUnlocked, showAdLock, countdown]);
  const spawnHearts = () => { const arr = Array.from({ length: 12 }, (_, i) => ({ id: Date.now() + i, x: 20 + Math.random() * 60, size: 18 + Math.random() * 26, delay: Math.random() * 0.4 })); setHearts(arr); setTimeout(() => setHearts([]), 1600); };
  const toggleLike = () => { const w = !liked[current]; setLiked(p => ({ ...p, [current]: w })); if (w) { spawnHearts(); autoMisi("like"); } showToast(w ? "❤️ Kamu suka!" : "Like dibatalin"); };
  const toggleSave = () => { setSaved(p => ({ ...p, [current]: !p[current] })); if (!saved[current]) autoMisi("bintang"); showToast(saved[current] ? "⭐ Bintang dihapus" : "⭐ Dikasih Bintang!"); };
  const toggleFollow = () => { setFollowed(!followed); if (!followed) autoMisi("follow"); showToast(followed ? "Batal follow" : "✅ Udah follow!"); };
  const shareText = `Nonton ${curTitle} di AZKAFAR.TV 🔥 Gratis! ${LINK_PENONTON}`;
  const doShare = async () => { setShowShare(true); };
  const copyLink = async () => { await navigator.clipboard.writeText(LINK_PENONTON); autoMisi("share"); setShowShare(false); showToast("🔗 Link disalin!"); };
  const shareWA = () => { window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, "_blank"); autoMisi("share"); };
  const shareFB = () => { window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(LINK_PENONTON)}`, "_blank"); autoMisi("share"); };
  const shareSMS = () => { window.open(`sms:?body=${encodeURIComponent(shareText)}`, "_blank"); autoMisi("share"); };
  const shareNative = async () => { try { await (navigator as any).share({ title: "AZKAFAR.TV", text: shareText, url: LINK_PENONTON }); autoMisi("share"); } catch { copyLink(); } };
  const sendComment = async () => { if (!commentText.trim()) return; const res = await fetch(`${SUPABASE_URL}/rest/v1/comments`, { method: "POST", headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json", Prefer: "return=representation" }, body: JSON.stringify({ episode: current, user_name: isAdmin ? "Admin AZKAFAR" : "@kamu", text: commentText.trim(), likes: 0, parent_id: null }) }); if (res.ok) { setCommentText(""); autoMisi("komen"); showToast("💬 Komen terkirim!"); loadComments(current); } };
  const toggleCommentLike = async (c: Cmt) => { const isLiked = likedComments[c.id]; const newLikes = c.likes + (isLiked ? -1 : 1); setLikedComments(p => ({ ...p, [c.id]: !isLiked })); setDbComments(p => p.map(x => x.id === c.id ? { ...x, likes: newLikes } : x)); await fetch(`${SUPABASE_URL}/rest/v1/comments?id=eq.${c.id}`, { method: "PATCH", headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json" }, body: JSON.stringify({ likes: newLikes }) }); };
  const sendReply = async (pid: number) => { if (!replyText.trim()) return; const res = await fetch(`${SUPABASE_URL}/rest/v1/comments`, { method: "POST", headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json", Prefer: "return=representation" }, body: JSON.stringify({ episode: current, user_name: "Admin AZKAFAR", text: replyText.trim(), likes: 0, parent_id: pid }) }); if (res.ok) { setReplyText(""); setReplyTo(null); loadComments(current); } };
  const loginAdmin = () => { if (cekPass(adminPass)) { setIsAdmin(true); setShowAdminLogin(false); setAdminError(""); showToast("✅ Login Admin berhasil!"); } else setAdminError("❌ Password salah! Coba AZKA123"); };
  const goBeranda = () => { setView("home"); window.scrollTo({ top: 0 }); };
  const doCheckin = () => { if (checkin) return; klaimMisi("checkin"); setCheckin(true); };
  const klikProfile = () => { setAdminError(""); if (isAdmin) { setView("admin"); return; } setShowAdminGate(true); };
  const masukAdmin = () => { if (!adminGatePass.trim()) { setAdminError("❌ Password belum diisi! Ketik AZKA123"); return; } if (cekPass(adminGatePass)) { setIsAdmin(true); setShowAdminGate(false); setAdminGatePass(""); setAdminError(""); showToast("✅ Selamat datang Admin!"); setView("admin"); } else { setAdminError(`❌ Password salah! Yang kamu ketik: "${adminGatePass}" - Harusnya: AZKA123`); } };
  const uploadFile = async (file: File, folder: string) => { setAdmUploading(`Upload ${folder}...`); const name = `${folder}/${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`; const res = await fetch(`${SUPABASE_URL}/storage/v1/object/${folder}/${name}`, { method: "POST", headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": file.type, "x-upsert": "true" }, body: file }); if (!res.ok) throw new Error("Upload gagal"); setAdmUploading(""); return `${SUPABASE_URL}/storage/v1/object/public/${folder}/${name}`; };
  const simpanAdmin = async () => { const epBersih = noEp(admEp); if (!admTitle.trim() || (!admVideo.trim() && !admVideoFile)) { showToast("❌ Judul + Video wajib diisi!"); return; } if (!admThumb.trim() && !admThumbFile) { showToast("❌ Thumbnail wajib diisi!"); return; } setAdmLoading(true); try { let fv = admVideo.trim(); let ft = admThumb.trim(); if (admVideoFile) fv = await uploadFile(admVideoFile, "videos"); if (admThumbFile) ft = await uploadFile(admThumbFile, "thumbnails"); const payload = { episode: epBersih, title: admTitle.trim(), video_url: fv, thumbnail_url: ft, drama: admDrama.trim() || JUDUL, description: admDesc.trim() }; let res; if (admEditId) { res = await fetch(`${SUPABASE_URL}/rest/v1/videos?id=eq.${admEditId}`, { method: "PATCH", headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json", Prefer: "return=representation" }, body: JSON.stringify(payload) }); } else { res = await fetch(`${SUPABASE_URL}/rest/v1/videos`, { method: "POST", headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json", Prefer: "return=representation" }, body: JSON.stringify(payload) }); } if (!res.ok) throw new Error(await res.text()); showToast(admEditId ? "✅ Berhasil di-update!" : "✅ Video ditambah! Langsung tayang!"); setAdmTitle(JUDUL); setAdmVideo(""); setAdmThumb(""); setAdmDesc(""); setAdmVideoFile(null); setAdmThumbFile(null); setAdmEditId(null); setAdmEp(epBersih + 1); loadVids(); } catch (e: any) { showToast("❌ Gagal: " + e.message); } setAdmLoading(false); };
  const hapusVideo = async (id: number) => { if (!confirm("Hapus video ini?")) return; await fetch(`${SUPABASE_URL}/rest/v1/videos?id=eq.${id}`, { method: "DELETE", headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` } }); showToast("🗑️ Video dihapus"); loadVids(); };
  const editVideo = (v: Vid) => { setAdmEditId(v.id || null); setAdmEp(noEp(v.episode)); setAdmTitle(v.title); setAdmVideo(v.video_url); setAdmThumb(v.thumbnail_url); setAdmDrama(v.drama); setAdmDesc(v.description || ""); window.scrollTo({ top: 0 }); showToast("✏️ Edit Ep " + noEp(v.episode)); };
  return (
    <div style={{ background: "#0a0618", color: "#fff", minHeight: "100vh", paddingBottom: 80, fontFamily: "system-ui" }}>
      <style>{LED_STYLE}</style>
      {view === "admin" ? (
        <div style={{ padding: 16 }}>
          <button onClick={goBeranda} style={{ background: "#2a1a4a", color: "#fff", border: 0, padding: "10px 16px", borderRadius: 12 }}>← Beranda</button>
          <h2 style={{ marginTop: 16 }}>Admin - Tambah / Edit Video</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 12 }}>
            <input value={admTitle} onChange={e => setAdmTitle(e.target.value)} placeholder="Judul Video" style={{ padding: 12, borderRadius: 10, border: "1px solid #333", background: "#140b2e", color: "#fff" }} />
            <input value={admDrama} onChange={e => setAdmDrama(e.target.value)} placeholder="Drama" style={{ padding: 12, borderRadius: 10, border: "1px solid #333", background: "#140b2e", color: "#fff" }} />
            <input type="number" value={admEp} onChange={e => setAdmEp(parseInt(e.target.value) || 0)} placeholder="Episode" style={{ padding: 12, borderRadius: 10, border: "1px solid #333", background: "#140b2e", color: "#fff" }} />
            <input value={admVideo} onChange={e => setAdmVideo(e.target.value)} placeholder="Link Video / atau upload di bawah" style={{ padding: 12, borderRadius: 10, border: "1px solid #333", background: "#140b2e", color: "#fff" }} />
            <input type="file" accept="video/*" onChange={e => setAdmVideoFile(e.target.files?.[0] || null)} style={{ color: "#fff" }} />
            <input value={admThumb} onChange={e => setAdmThumb(e.target.value)} placeholder="Link Thumbnail" style={{ padding: 12, borderRadius: 10, border: "1px solid #333", background: "#140b2e", color: "#fff" }} />
            <input type="file" accept="image/*" onChange={e => setAdmThumbFile(e.target.files?.[0] || null)} style={{ color: "#fff" }} />
            <textarea value={admDesc} onChange={e => setAdmDesc(e.target.value)} placeholder="Deskripsi" style={{ padding: 12, borderRadius: 10, border: "1px solid #333", background: "#140b2e", color: "#fff" }} />
            <button onClick={simpanAdmin} disabled={admLoading} style={{ background: "#ff2a5a", color: "#fff", border: 0, padding: 14, borderRadius: 12, fontWeight: 700 }}>{admLoading ? "Menyimpan..." : admEditId ? "UPDATE" : "SIMPAN"}</button>
            {admUploading && <p>{admUploading}</p>}
          </div>
          <h3 style={{ marginTop: 24 }}>Daftar Video ({sortedVids.length})</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10, marginTop: 12 }}>
            {sortedVids.map(v => (
              <div key={v.id} style={{ background: "#140b2e", borderRadius: 14, overflow: "hidden", border: "1px solid #2a1a4a" }}>
                <div onClick={() => editVideo(v)} style={{ position: "relative", width: "100%", aspectRatio: "9/16", background: "#000", cursor: "pointer" }}>
                  {v.thumbnail_url ? (
                    <img src={v.thumbnail_url} alt={v.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  ) : (
                    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "#888", fontSize: 12 }}>No Thumbnail</div>
                  )}
                  <span style={{ position: "absolute", top: 8, left: 8, background: "rgba(0,0,0,0.7)", color: "#fff", fontSize: 11, padding: "3px 8px", borderRadius: 8 }}>Ep {noEp(v.episode)}</span>
                </div>
                <div style={{ padding: 8 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, lineHeight: 1.3, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{bersihJudul(v.title)}</div>
                  <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
                    <button onClick={() => editVideo(v)} style={{ flex: 1, background: "#2a1a4a", color: "#fff", border: 0, padding: "6px 0", borderRadius: 8, fontSize: 12 }}>Edit</button>
                    <button onClick={() => hapusVideo(v.id || 0)} style={{ flex: 1, background: "#ff2a5a", color: "#fff", border: 0, padding: "6px 0", borderRadius: 8, fontSize: 12 }}>Hapus</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <div style={{ padding: "14px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ fontWeight: 800, fontSize: 20 }}>AZKAFAR<span style={{ color: "#ff2a5a" }}>.TV</span></div>
            <button onClick={klikProfile} style={{ background: "#2a1a4a", color: "#fff", border: 0, padding: "8px 14px", borderRadius: 20 }}>👤 Admin</button>
          </div>
          <div style={{ overflow: "hidden", whiteSpace: "nowrap", background: "#ff2a5a", padding: "6px 0" }}>
            <div style={{ display: "inline-block", animation: "tickerJalan 20s linear infinite" }}>{TICKER_TEXT}{TICKER_TEXT}</div>
          </div>
          <h2 style={{ padding: "20px 14px 10px", margin: 0 }}>Pilih Episode</h2>
          <div style={{ display: "flex", gap: 12, overflowX: "auto", padding: "10px 14px" }}>
            {sortedVids.slice(0, 10).map((v: any) => {
              const n = noEp(v);
              const c = getLed(n);
              return (
                <button key={v.id} onClick={() => playEp(n)} style={{ minWidth: 140, textAlign: "left", background: n === current ? "#ff2a5a" : "#1a0b33", color: "#fff", border: "1px solid #2a1a4a", borderRadius: 14, padding: "10px 12px", cursor: "pointer" }}>
                  <div style={{ fontSize: 12, opacity: 0.8 }}>Episode {n}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{v.title}</div>
                </button>
              );
            })}
          </div>
          <h2 style={{ padding: "20px 14px 10px", margin: 0 }}>Semua Video</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10, padding: "0 14px 20px" }}>
            {sortedVids.map((v: any) => {
              const n = noEp(v);
              return (
                <div key={v.id} onClick={() => playEp(n)} style={{ cursor: "pointer" }}>
                  <div style={{ position: "relative", width: "100%", aspectRatio: "9/16", borderRadius: 16, overflow: "hidden", background: "#140b2e", border: "1px solid #2a1a4a" }}>
                    {v.thumbnail_url ? (
                      <img src={v.thumbnail_url} alt={v.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    ) : (
                      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "#888", fontSize: 12 }}>No Thumbnail</div>
                    )}
                    <span style={{ position: "absolute", top: 8, left: 8, background: "rgba(0,0,0,0.7)", color: "#fff", fontSize: 11, padding: "3px 8px", borderRadius: 8 }}>Ep {n}</span>
                    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <div style={{ width: 44, height: 44, background: "rgba(0,0,0,0.6)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 18 }}>▶</div>
                    </div>
                  </div>
                  <p style={{ margin: "8px 0 0", fontSize: 13, fontWeight: 700, lineHeight: 1.3, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{bersihJudul(v.title)}</p>
                  <p style={{ margin: "2px 0 0", fontSize: 11, color: "#888" }}>{v.drama}</p>
                </div>
              );
            })}
          </div>
          <a href={JASA_URL} target="_blank" style={{ display: "block", margin: "0 14px 20px", background: "#1a0b33", padding: 14, borderRadius: 14, color: "#fff", textDecoration: "none", textAlign: "center" }}>Jasa Buat Drama? Klik Disini</a>
          <div style={{ padding: "0 14px", textAlign: "center", color: "#888", fontSize: 12 }}>© AZKAFAR.TV - {JUDUL}</div>
        </div>
      )}
      {toast && <div style={{ position: "fixed", bottom: 90, left: "50%", transform: "translateX(-50%)", background: "#fff", color: "#000", padding: "10px 16px", borderRadius: 20, fontSize: 13, fontWeight: 600, zIndex: 99 }}>{toast}</div>}
      {showAdminGate && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: 16 }}>
          <div style={{ background: "#140b2e", padding: 20, borderRadius: 16, width: "100%", maxWidth: 360 }}>
            <h3>Login Admin</h3>
            <input type="password" value={adminGatePass} onChange={e => setAdminGatePass(e.target.value)} placeholder="Password Admin" style={{ width: "100%", padding: 12, borderRadius: 10, border: "1px solid #333", background: "#0a0618", color: "#fff", marginTop: 10, boxSizing: "border-box" }} />
            {adminError && <p style={{ color: "#ff6a6a", fontSize: 13 }}>{adminError}</p>}
            <button onClick={masukAdmin} style={{ width: "100%", background: "#ff2a5a", color: "#fff", border: 0, padding: 12, borderRadius: 10, marginTop: 12, fontWeight: 700 }}>MASUK</button>
            <button onClick={() => setShowAdminGate(false)} style={{ width: "100%", background: "transparent", color: "#888", border: 0, padding: 10, marginTop: 6 }}>Batal</button>
          </div>
        </div>
      )}
    </div>
  );
}
