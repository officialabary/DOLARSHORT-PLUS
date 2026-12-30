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
const ADMIN_PASS = "AZKA123";
const cekPass = (p: string) => p.trim().toUpperCase() === ADMIN_PASS;
const TICKER_TEXT = "📢 FOLLOW AZKAFAR.TV  •  Facebook: Azkafartv  •  TikTok: @azkafartv  •  YouTube: @azkafartv  •  Instagram: @azkafartv  •  FOLLOW SEMUA BIAR GAK KETINGGALAN DRAMA BARU  •  ";
const LINK_PENONTON = "https://dolarshort-plus.vercel.app/";
const noEp = (v: any) => { const n = parseInt(String(v?.episode ?? v ?? "").replace(/[^0-9]/g, ""), 10); return isNaN(n) ? 0 : n; };
const bersihJudul = (t: string) => { const c = String(t || "").replace(/^(ep|EP|Ep|episode|Episode)\s*\d+\s*[-–—:.]?\s*/i, "").trim(); const low = c.toLowerCase(); if (low.includes("hina") || low.includes("balas") || low.includes("takdir") || low.includes("udah") || low.includes("rumah") || low.includes("amira") || low.includes("dunia") || low === "drama baru" || low === "") return JUDUL; return c || JUDUL; };
const labelEp = (ep: number) => `Ep ${noEp(ep)}`;
type Cmt = { id: number; user_name: string; text: string; likes: number; parent_id: number | null; created_at: string };
type Vid = { id?: number; episode: any; title: string; video_url: string; thumbnail_url: string; drama: string; description?: string };
type Misi = { id: string; icon: string; judul: string; desc: string; koin: number; done: boolean };
const LED_STYLE = `@keyframes tickerJalan { 0%{ transform: translateX(0) } 100%{ transform: translateX(-50%) } }`;
const FALLBACK_VIDS: Vid[] = [
  { id: 9991, episode: 1, title: JUDUL, video_url: VIDEO_BARU, thumbnail_url: "", drama: JUDUL, description: "Ep 1 - ADIK KANDUNGKU RACUN" },
  { id: 9992, episode: 2, title: JUDUL, video_url: VIDEO_EP2, thumbnail_url: "", drama: JUDUL, description: "Ep 2 - ADIK KANDUNGKU RACUN" },
];
export default function Page() {
  const [view, setView] = useState<"home" | "player" | "admin">("home");
  const [current, setCurrent] = useState(1);
  const playerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [liked, setLiked] = useState<Record<number, boolean>>({});
  const [saved, setSaved] = useState<Record<number, boolean>>({});
  const [followed, setFollowed] = useState(false);
  const [showComment, setShowComment] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [toast, setToast] = useState("");
  const [showAdminGate, setShowAdminGate] = useState(false);
  const [adminGatePass, setAdminGatePass] = useState("");
  const [adminError, setAdminError] = useState("");
  const [likedComments, setLikedComments] = useState<Record<number, boolean>>({});
  const [dbComments, setDbComments] = useState<Cmt[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [koin, setKoin] = useState(0);
  const [adminVids, setAdminVids] = useState<Vid[]>([]);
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
  const [admSearch, setAdmSearch] = useState("");
  useEffect(() => { const s = document.createElement("script"); (s as any).dataset.zone = AD_ZONE; s.src = AD_URL; s.async = true; document.body.appendChild(s); return () => { try { document.body.removeChild(s); } catch {} }; }, []);
  useEffect(() => { const sk = localStorage.getItem("azka_koin"); if (sk) setKoin(parseInt(sk)); const sm = localStorage.getItem("azka_misi"); if (sm) setMisiList(JSON.parse(sm)); }, []);
  useEffect(() => { localStorage.setItem("azka_koin", koin.toString()); localStorage.setItem("azka_misi", JSON.stringify(misiList)); }, [koin, misiList]);
  const autoMisi = (id: string) => { const m = misiList.find(x => x.id === id); if (m && !m.done) { setMisiList(p => p.map(x => x.id === id ? { ...x, done: true } : x)); setKoin(k => k + m.koin); showToast(`✅ Misi selesai +${m.koin} koin!`); } };
  const loadVids = async () => { try { const r = await fetch(`${SUPABASE_URL}/rest/v1/videos?order=episode.asc`, { headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` } }); const d = await r.json(); if (Array.isArray(d) && d.length > 0) setAdminVids([...d].sort((a, b) => noEp(a) - noEp(b))); } catch {} };
  useEffect(() => { loadVids(); }, []);
  const curVideo = adminVids.find(v => noEp(v) === noEp(current))?.video_url || VIDEOS[current] || VIDEO_BARU;
  const curTitleRaw = adminVids.find(v => noEp(v) === noEp(current))?.title || JUDUL;
  const curTitle = `${labelEp(current)} - ${bersihJudul(curTitleRaw)}`;
  const sortedVids = adminVids.length > 0 ? [...adminVids].sort((a, b) => noEp(a) - noEp(b)) : FALLBACK_VIDS;
  const maxEp = sortedVids.length > 0 ? Math.max(...sortedVids.map(v => noEp(v))) : 2;
  const nextEpNum = noEp(current) + 1;
  const hasNext = nextEpNum <= maxEp;
  const showToastFn = (t: string) => { setToast(t); setTimeout(() => setToast(""), 3000); };
  const showToast = showToastFn;
  const loadComments = async (ep: number) => { try { const res = await fetch(`${SUPABASE_URL}/rest/v1/comments?episode=eq.${ep}&order=created_at.asc`, { headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` } }); const data = await res.json(); if (Array.isArray(data)) setDbComments(data); } catch {} };
  useEffect(() => { loadComments(current); }, [current]);
  const playEp = (n: number) => { const nn = noEp(n); setCurrent(nn); setView("player"); setShowComment(false); setTimeout(() => { playerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }); const v = videoRef.current; if (v) { v.load(); v.play().catch(() => {}); } }, 300); autoMisi("nonton"); };
  const onVideoEnded = () => { autoMisi("nonton"); if (!hasNext) { showToast("🎉 Udah Ep terakhir!"); return; } setShowAdLock(true); setAdUnlocked(false); setCountdown(3); };
  useEffect(() => { if (!adUnlocked || !showAdLock) return; if (countdown <= 0) { setShowAdLock(false); setAdUnlocked(false); playEp(nextEpNum); return; } const t = setTimeout(() => setCountdown(c => c - 1), 1000); return () => clearTimeout(t); }, [adUnlocked, showAdLock, countdown]);
  const toggleLike = () => { const w = !liked[current]; setLiked(p => ({ ...p, [current]: w })); if (w) autoMisi("like"); showToast(w ? "❤️ Kamu suka!" : "Like dibatalin"); };
  const toggleSave = () => { setSaved(p => ({ ...p, [current]: !p[current] })); if (!saved[current]) autoMisi("bintang"); showToast(saved[current] ? "⭐ Bintang dihapus" : "⭐ Dikasih Bintang!"); };
  const toggleFollow = () => { setFollowed(!followed); if (!followed) autoMisi("follow"); showToast(followed ? "Batal follow" : "✅ Udah follow!"); };
  const copyLink = async () => { await navigator.clipboard.writeText(LINK_PENONTON); autoMisi("share"); showToast("🔗 Link disalin!"); };
  const sendComment = async () => { if (!commentText.trim()) return; const res = await fetch(`${SUPABASE_URL}/rest/v1/comments`, { method: "POST", headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json", Prefer: "return=representation" }, body: JSON.stringify({ episode: current, user_name: isAdmin ? "Admin AZKAFAR" : "@kamu", text: commentText.trim(), likes: 0, parent_id: null }) }); if (res.ok) { setCommentText(""); autoMisi("komen"); showToast("💬 Komen terkirim!"); loadComments(current); } };
  const toggleCommentLike = async (c: Cmt) => { const isLiked = likedComments[c.id]; const newLikes = c.likes + (isLiked ? -1 : 1); setLikedComments(p => ({ ...p, [c.id]: !isLiked })); setDbComments(p => p.map(x => x.id === c.id ? { ...x, likes: newLikes } : x)); await fetch(`${SUPABASE_URL}/rest/v1/comments?id=eq.${c.id}`, { method: "PATCH", headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json" }, body: JSON.stringify({ likes: newLikes }) }); };
  const goBeranda = () => { setView("home"); window.scrollTo({ top: 0 }); };
  const klikProfile = () => { setAdminError(""); if (isAdmin) { setView("admin"); return; } setShowAdminGate(true); };
  const masukAdmin = () => { if (!adminGatePass.trim()) { setAdminError("❌ Password belum diisi! Ketik AZKA123"); return; } if (cekPass(adminGatePass)) { setIsAdmin(true); setShowAdminGate(false); setAdminGatePass(""); setAdminError(""); showToast("✅ Selamat datang Admin!"); setView("admin"); } else { setAdminError(`❌ Password salah! Harusnya: AZKA123`); } };
  const keluarAdmin = () => { setIsAdmin(false); setView("home"); setAdminGatePass(""); showToast("👋 Keluar dari Admin"); };
  const uploadFile = async (file: File, folder: string) => { setAdmUploading(`Upload ${folder}...`); const name = `${folder}/${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`; const res = await fetch(`${SUPABASE_URL}/storage/v1/object/${folder}/${name}`, { method: "POST", headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": file.type, "x-upsert": "true" }, body: file }); if (!res.ok) throw new Error("Upload gagal"); setAdmUploading(""); return `${SUPABASE_URL}/storage/v1/object/public/${folder}/${name}`; };
  const simpanAdmin = async () => { const epBersih = noEp(admEp); if (!admTitle.trim() || (!admVideo.trim() && !admVideoFile)) { showToast("❌ Judul + Video wajib diisi!"); return; } if (!admThumb.trim() && !admThumbFile) { showToast("❌ Thumbnail wajib diisi!"); return; } setAdmLoading(true); try { let fv = admVideo.trim(); let ft = admThumb.trim(); if (admVideoFile) fv = await uploadFile(admVideoFile, "videos"); if (admThumbFile) ft = await uploadFile(admThumbFile, "thumbnails"); const payload = { episode: epBersih, title: admTitle.trim(), video_url: fv, thumbnail_url: ft, drama: admDrama.trim() || JUDUL, description: admDesc.trim() }; let res; if (admEditId) { res = await fetch(`${SUPABASE_URL}/rest/v1/videos?id=eq.${admEditId}`, { method: "PATCH", headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json", Prefer: "return=representation" }, body: JSON.stringify(payload) }); } else { res = await fetch(`${SUPABASE_URL}/rest/v1/videos`, { method: "POST", headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json", Prefer: "return=representation" }, body: JSON.stringify(payload) }); } if (!res.ok) throw new Error(await res.text()); showToast(admEditId ? "✅ Berhasil di-update!" : "✅ Video ditambah! Langsung tayang!"); setAdmTitle(JUDUL); setAdmVideo(""); setAdmThumb(""); setAdmDesc(""); setAdmVideoFile(null); setAdmThumbFile(null); setAdmEditId(null); setAdmEp(epBersih + 1); loadVids(); } catch (e: any) { showToast("❌ Gagal: " + e.message); } setAdmLoading(false); };
  const hapusVideo = async (id: number) => { if (!confirm("Hapus video ini? Hanya Admin yang bisa hapus.")) return; await fetch(`${SUPABASE_URL}/rest/v1/videos?id=eq.${id}`, { method: "DELETE", headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` } }); showToast("🗑️ Video dihapus"); loadVids(); };
  const editVideo = (v: Vid) => { setAdmEditId(v.id || null); setAdmEp(noEp(v.episode)); setAdmTitle(v.title); setAdmVideo(v.video_url); setAdmThumb(v.thumbnail_url); setAdmDrama(v.drama); setAdmDesc(v.description || ""); window.scrollTo({ top: 0 }); showToast("✏️ Edit Ep " + noEp(v.episode) + " - Edit Judul & Deskripsi di form atas"); };
  const hapusJudul = () => { setAdmTitle(""); showToast("🗑️ Judul dihapus - isi judul baru"); };
  const hapusDeskripsi = () => { setAdmDesc(""); showToast("🗑️ Deskripsi dihapus - isi deskripsi baru"); };
  const batalEdit = () => { setAdmEditId(null); setAdmTitle(JUDUL); setAdmVideo(""); setAdmThumb(""); setAdmDesc(""); setAdmVideoFile(null); setAdmThumbFile(null); setAdmEp(sortedVids.length + 1); showToast("Batal edit"); };
  const filteredAdmin = sortedVids.filter(v => (bersihJudul(v.title) + " " + (v.description || "") + " Ep" + noEp(v)).toLowerCase().includes(admSearch.toLowerCase()));
  if (view === "admin") {
    return (
      <div style={{ background: "#fff", color: "#111", minHeight: "100vh", fontFamily: "system-ui", paddingBottom: 40 }}>
        <style>{LED_STYLE}</style>
        <div style={{ background: "#111", color: "#fff", padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div><div style={{ fontWeight: 900, fontSize: 18 }}>🔐 PANEL ADMIN</div><div style={{ fontSize: 11, color: "#ffb3c1" }}>HANYA ADMIN - PENONTON TIDAK BISA AKSES</div></div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={goBeranda} style={{ background: "#fff", color: "#111", border: 0, padding: "8px 12px", borderRadius: 20, fontWeight: 700, fontSize: 12 }}>Lihat Penonton</button>
            <button onClick={keluarAdmin} style={{ background: "#ff2a5a", color: "#fff", border: 0, padding: "8px 12px", borderRadius: 20, fontWeight: 700, fontSize: 12 }}>Keluar</button>
          </div>
        </div>
        <div style={{ padding: 16 }}>
          <div style={{ display: "flex", gap: 10 }}>
            <div style={{ flex: 1, background: "#111", color: "#fff", padding: 14, borderRadius: 14 }}><div style={{ fontSize: 11, opacity: 0.7 }}>Total Video</div><div style={{ fontSize: 22, fontWeight: 900 }}>{sortedVids.length}</div></div>
            <div style={{ flex: 1, background: "#ff2a5a", color: "#fff", padding: 14, borderRadius: 14 }}><div style={{ fontSize: 11, opacity: 0.8 }}>Episode Terakhir</div><div style={{ fontSize: 22, fontWeight: 900 }}>Ep {maxEp}</div></div>
            <div style={{ flex: 1, background: "#f1f1f1", padding: 14, borderRadius: 14 }}><div style={{ fontSize: 11, color: "#666" }}>Mode</div><div style={{ fontSize: 14, fontWeight: 900 }}>{admEditId ? "✏️ EDIT" : "➕ TAMBAH"}</div></div>
          </div>
          <h3 style={{ marginTop: 20 }}>{admEditId ? `✏️ Edit Ep ${noEp(admEp)} - Ubah Judul / Deskripsi / Video` : "➕ Upload Video Baru"}</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 10, background: "#f7f7f7", padding: 14, borderRadius: 14 }}>
            <label style={{ fontSize: 12, fontWeight: 700 }}>JUDUL VIDEO <button onClick={hapusJudul} style={{ marginLeft: 8, background: "#ff2a5a", color: "#fff", border: 0, padding: "3px 8px", borderRadius: 8, fontSize: 11 }}>Hapus Judul</button></label>
            <input value={admTitle} onChange={e => setAdmTitle(e.target.value)} placeholder="Judul Video" style={{ padding: 12, borderRadius: 10, border: "1px solid #ddd", background: "#fff", color: "#111" }} />
            <label style={{ fontSize: 12, fontWeight: 700 }}>DESKRIPSI <button onClick={hapusDeskripsi} style={{ marginLeft: 8, background: "#ff2a5a", color: "#fff", border: 0, padding: "3px 8px", borderRadius: 8, fontSize: 11 }}>Hapus Deskripsi</button></label>
            <textarea value={admDesc} onChange={e => setAdmDesc(e.target.value)} placeholder="Deskripsi video..." style={{ padding: 12, borderRadius: 10, border: "1px solid #ddd", background: "#fff", color: "#111", minHeight: 70 }} />
            <div style={{ display: "flex", gap: 10 }}>
              <input type="number" value={admEp} onChange={e => setAdmEp(parseInt(e.target.value) || 0)} placeholder="Episode" style={{ flex: 1, padding: 12, borderRadius: 10, border: "1px solid #ddd", background: "#fff", color: "#111" }} />
              <input value={admDrama} onChange={e => setAdmDrama(e.target.value)} placeholder="Nama Drama" style={{ flex: 1, padding: 12, borderRadius: 10, border: "1px solid #ddd", background: "#fff", color: "#111" }} />
            </div>
            <label style={{ fontSize: 12, fontWeight: 700 }}>VIDEO - Link atau Upload File</label>
            <input value={admVideo} onChange={e => setAdmVideo(e.target.value)} placeholder="Link Video" style={{ padding: 12, borderRadius: 10, border: "1px solid #ddd", background: "#fff", color: "#111" }} />
            <input type="file" accept="video/*" onChange={e => setAdmVideoFile(e.target.files?.[0] || null)} />
            {admVideoFile && <div style={{ fontSize: 12, color: "#111" }}>📹 File: {admVideoFile.name}</div>}
            <label style={{ fontSize: 12, fontWeight: 700 }}>THUMBNAIL - Link atau Upload Gambar</label>
            <input value={admThumb} onChange={e => setAdmThumb(e.target.value)} placeholder="Link Thumbnail" style={{ padding: 12, borderRadius: 10, border: "1px solid #ddd", background: "#fff", color: "#111" }} />
            <input type="file" accept="image/*" onChange={e => setAdmThumbFile(e.target.files?.[0] || null)} />
            {admThumbFile && <div style={{ fontSize: 12 }}>🖼️ File: {admThumbFile.name}</div>}
            {admUploading && <p>{admUploading}</p>}
            <button onClick={simpanAdmin} disabled={admLoading} style={{ background: "#111", color: "#fff", border: 0, padding: 14, borderRadius: 12, fontWeight: 800 }}>{admLoading ? "Menyimpan..." : admEditId ? "💾 SIMPAN PERUBAHAN" : "⬆️ UPLOAD & TAYANGKAN"}</button>
            {admEditId && <button onClick={batalEdit} style={{ background: "#fff", color: "#111", border: "1px solid #ddd", padding: 12, borderRadius: 12, fontWeight: 700 }}>Batal Edit</button>}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 24 }}>
            <h3 style={{ margin: 0 }}>📺 Monitor Semua Video ({filteredAdmin.length})</h3>
          </div>
          <input value={admSearch} onChange={e => setAdmSearch(e.target.value)} placeholder="🔍 Cari judul / deskripsi / Ep..." style={{ width: "100%", padding: 12, borderRadius: 10, border: "1px solid #ddd", marginTop: 10, boxSizing: "border-box" }} />
          <p style={{ fontSize: 12, color: "#666" }}>Hanya Admin yang bisa Edit / Hapus. Penonton tidak bisa lihat halaman ini.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10, marginTop: 10 }}>
            {filteredAdmin.map(v => (
              <div key={v.id} style={{ background: "#fff", borderRadius: 14, overflow: "hidden", border: "1px solid #e5e5e5", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
                <div style={{ position: "relative", width: "100%", aspectRatio: "9/16", background: "#000" }}>
                  {v.thumbnail_url ? (
                    <img src={v.thumbnail_url} alt={v.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  ) : (
                    <video src={v.video_url} muted playsInline preload="metadata" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  )}
                  <span style={{ position: "absolute", top: 8, left: 8, background: "#111", color: "#fff", fontSize: 11, padding: "4px 8px", borderRadius: 8, fontWeight: 700 }}>Ep {noEp(v.episode)}</span>
                  <span style={{ position: "absolute", top: 8, right: 8, background: "#ff2a5a", color: "#fff", fontSize: 10, padding: "4px 8px", borderRadius: 8 }}>ADMIN ONLY</span>
                </div>
                <div style={{ padding: 10 }}>
                  <div style={{ fontSize: 13, fontWeight: 800, lineHeight: 1.3, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{bersihJudul(v.title)}</div>
                  <div style={{ fontSize: 11, color: "#666", marginTop: 4, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{v.description || "Tidak ada deskripsi"}</div>
                  <div style={{ fontSize: 10, color: "#999", marginTop: 4 }}>{v.drama} • ID: {v.id}</div>
                  <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
                    <button onClick={() => editVideo(v)} style={{ flex: 1, background: "#111", color: "#fff", border: 0, padding: "9px 0", borderRadius: 9, fontSize: 12, fontWeight: 700 }}>✏️ Edit</button>
                    <button onClick={() => hapusVideo(v.id || 0)} style={{ flex: 1, background: "#ff2a5a", color: "#fff", border: 0, padding: "9px 0", borderRadius: 9, fontSize: 12, fontWeight: 700 }}>🗑️ Hapus</button>
                  </div>
                  <button onClick={() => { setCurrent(noEp(v)); setView("player"); }} style={{ width: "100%", background: "#f1f1f1", color: "#111", border: 0, padding: "8px 0", borderRadius: 9, fontSize: 12, fontWeight: 700, marginTop: 6 }}>▶️ Preview Sebagai Penonton</button>
                </div>
              </div>
            ))}
          </div>
          {filteredAdmin.length === 0 && <p style={{ textAlign: "center", color: "#888", marginTop: 20 }}>Tidak ada video. Upload di atas.</p>}
        </div>
        {toast && <div style={{ position: "fixed", bottom: 20, left: "50%", transform: "translateX(-50%)", background: "#111", color: "#fff", padding: "10px 16px", borderRadius: 20, fontSize: 13, fontWeight: 600, zIndex: 99 }}>{toast}</div>}
      </div>
    );
  }
  return (
    <div style={{ background: "#0a0618", color: "#fff", minHeight: "100vh", paddingBottom: 80, fontFamily: "system-ui" }}>
      <style>{LED_STYLE}</style>
      {view === "player" ? (
        <div ref={playerRef} style={{ padding: 14 }}>
          <button onClick={goBeranda} style={{ background: "#2a1a4a", color: "#fff", border: 0, padding: "10px 16px", borderRadius: 12 }}>← Beranda</button>
          <h2 style={{ marginTop: 16 }}>{curTitle}</h2>
          <video ref={videoRef} src={curVideo} controls autoPlay playsInline onEnded={onVideoEnded} style={{ width: "100%", aspectRatio: "9/16", background: "#000", borderRadius: 16, marginTop: 12 }} />
          <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
            <button onClick={toggleLike} style={{ flex: 1, background: liked[current] ? "#ff2a5a" : "#2a1a4a", color: "#fff", border: 0, padding: 12, borderRadius: 12 }}>{liked[current] ? "❤️ Disukai" : "🤍 Suka"}</button>
            <button onClick={toggleSave} style={{ flex: 1, background: "#2a1a4a", color: "#fff", border: 0, padding: 12, borderRadius: 12 }}>⭐ Bintang</button>
            <button onClick={toggleFollow} style={{ flex: 1, background: followed ? "#2a1a4a" : "#ff2a5a", color: "#fff", border: 0, padding: 12, borderRadius: 12 }}>{followed ? "✅ Diikuti" : "➕ Follow"}</button>
            <button onClick={copyLink} style={{ flex: 1, background: "#2a1a4a", color: "#fff", border: 0, padding: 12, borderRadius: 12 }}>🔗 Share</button>
          </div>
          <button onClick={() => setShowComment(!showComment)} style={{ width: "100%", background: "#1a0b33", color: "#fff", border: "1px solid #2a1a4a", padding: 12, borderRadius: 12, marginTop: 12 }}>💬 Komentar ({dbComments.length}) - Klik untuk buka</button>
          {showComment && (
            <div style={{ marginTop: 12 }}>
              <div style={{ display: "flex", gap: 8 }}>
                <input value={commentText} onChange={e => setCommentText(e.target.value)} placeholder="Tulis komentar..." style={{ flex: 1, padding: 12, borderRadius: 10, border: "1px solid #333", background: "#140b2e", color: "#fff" }} />
                <button onClick={sendComment} style={{ background: "#ff2a5a", color: "#fff", border: 0, padding: "12px 16px", borderRadius: 10 }}>Kirim</button>
              </div>
              {dbComments.map(c => (
                <div key={c.id} style={{ background: "#140b2e", padding: 10, borderRadius: 12, marginTop: 8 }}>
                  <div style={{ fontSize: 12, fontWeight: 700 }}>{c.user_name}</div>
                  <div style={{ fontSize: 13, marginTop: 4 }}>{c.text}</div>
                  <button onClick={() => toggleCommentLike(c)} style={{ background: "transparent", color: "#fff", border: 0, fontSize: 12, marginTop: 6 }}>❤️ {c.likes}</button>
                </div>
              ))}
              {dbComments.length === 0 && <p style={{ fontSize: 12, color: "#888", marginTop: 10 }}>Belum ada komentar. Jadi yang pertama komen!</p>}
            </div>
          )}
          <h3 style={{ marginTop: 20 }}>Episode Lainnya</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
            {sortedVids.map(v => (
              <div key={v.id} onClick={() => playEp(noEp(v))} style={{ cursor: "pointer" }}>
                <div style={{ position: "relative", width: "100%", aspectRatio: "9/16", borderRadius: 14, overflow: "hidden", background: "#140b2e", border: noEp(v) === current ? "2px solid #ff2a5a" : "1px solid #2a1a4a" }}>
                  {v.thumbnail_url ? <img src={v.thumbnail_url} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <video src={v.video_url} muted playsInline preload="metadata" style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
                  <span style={{ position: "absolute", top: 8, left: 8, background: "rgba(0,0,0,0.7)", fontSize: 11, padding: "3px 8px", borderRadius: 8 }}>Ep {noEp(v)}</span>
                  <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ width: 40, height: 40, background: "rgba(0,0,0,0.6)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>▶</div></div>
                </div>
                <p style={{ fontSize: 12, fontWeight: 700, margin: "6px 0 0" }}>{bersihJudul(v.title)}</p>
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
                      <video src={v.video_url} muted playsInline preload="metadata" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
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
            <h3>🔐 Login Admin - Hanya Admin</h3>
            <p style={{ fontSize: 12, color: "#aaa" }}>Penonton tidak bisa masuk sini. Masukkan password Admin.</p>
            <input type="password" value={adminGatePass} onChange={e => setAdminGatePass(e.target.value)} placeholder="Password Admin" style={{ width: "100%", padding: 12, borderRadius: 10, border: "1px solid #333", background: "#0a0618", color: "#fff", marginTop: 10, boxSizing: "border-box" }} />
            {adminError && <p style={{ color: "#ff6a6a", fontSize: 13 }}>{adminError}</p>}
            <button onClick={masukAdmin} style={{ width: "100%", background: "#ff2a5a", color: "#fff", border: 0, padding: 12, borderRadius: 10, marginTop: 12, fontWeight: 700 }}>MASUK ADMIN</button>
            <button onClick={() => setShowAdminGate(false)} style={{ width: "100%", background: "transparent", color: "#888", border: 0, padding: 10, marginTop: 6 }}>Batal - Kembali Nonton</button>
          </div>
        </div>
      )}
    </div>
  );
}
