"use client";
import { useState, useRef } from "react";

const AD_URL = "https://asiafilm.org/4/bdbc5525d9985fb792fb7b3b7c6d2edf";
const YT_URL = "https://youtube.com/@azkafartv?si=37l7UXSVmbUKoWse";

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

type Cmt = { id: number; user: string; text: string; likes: number; replies: { user: string; text: string }[] };

export default function Page() {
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
  const [activeTab, setActiveTab] = useState("beranda");
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminPass, setAdminPass] = useState("");
  const [replyTo, setReplyTo] = useState<number | null>(null);
  const [replyText, setReplyText] = useState("");
  const [likedComments, setLikedComments] = useState<Record<number, boolean>>({});
  const [comments, setComments] = useState<Record<number, Cmt[]>>({
    1: [{ id: 1, user: "@penonton1", text: "Seru banget 🔥", likes: 24, replies: [{ user: "Admin AZKAFAR", text: "Makasih! Lanjut Ep 2 ya 🔥" }] }, { id: 2, user: "@penonton2", text: "Lanjut Ep 2 dong!", likes: 12, replies: [] }],
    15: [{ id: 1, user: "@penonton1", text: "Akhirnya Ep 15 keluar!", likes: 31, replies: [{ user: "Admin AZKAFAR", text: "Iya! Jangan lupa share ya 🙏" }] }],
    16: [{ id: 1, user: "@penonton1", text: "Ep 16 akhirnya rilis! 🔥", likes: 45, replies: [{ user: "Admin AZKAFAR", text: "Iya! Tonton sampe abis ya 🔥" }] }],
  });

  const showToast = (t: string) => { setToast(t); setTimeout(() => setToast(""), 2200); };
  const playEp = (n: number) => {
    if (!VIDEOS[n]) { alert("Ep " + n + " belum ada / Coming Soon"); return; }
    setCurrent(n); setShowComment(false); setShowSetting(false); window.open(AD_URL, "_blank");
    setTimeout(() => { playerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }); const v = videoRef.current; if (v) { v.playbackRate = speed; v.load(); v.play().catch(() => {}); } }, 300);
  };
  const spawnHearts = () => { const arr = Array.from({ length: 12 }, (_, i) => ({ id: Date.now() + i, x: 20 + Math.random() * 60, size: 18 + Math.random() * 26, delay: Math.random() * 0.4 })); setHearts(arr); setTimeout(() => setHearts([]), 1600); };
  const toggleLike = () => { const willLike = !liked[current]; setLiked(p => ({ ...p, [current]: willLike })); if (willLike) spawnHearts(); showToast(willLike ? "❤️ Kamu suka Ep " + current : "Like dibatalin"); };
  const toggleSave = () => { setSaved(p => ({ ...p, [current]: !p[current] })); showToast(saved[current] ? "Dihapus dari simpanan" : "🔖 Disimpan!"); };
  const toggleFollow = () => { setFollowed(!followed); showToast(!followed ? "✅ Kamu udah follow AZKAFAR.TV" : "Batal follow AZKAFAR.TV"); if (!followed) window.open(AD_URL, "_blank"); };
  const doShare = async () => { const url = window.location.href + "?ep=" + current; try { if (navigator.share) { await navigator.share({ title: "DI HINA MANTAN - Ep " + current, text: "Nonton Ep " + current + " gratis!", url }); } else { await navigator.clipboard.writeText(url); showToast("🔗 Link Ep " + current + " disalin!"); } } catch { await navigator.clipboard.writeText(url); showToast("🔗 Link Ep " + current + " disalin!"); } };
  const changeSpeed = (s: number) => { setSpeed(s); if (videoRef.current) videoRef.current.playbackRate = s; showToast("⏩ Kecepatan: " + s + "x"); };
  const changeRes = (r: string) => { setRes(r); showToast("🎬 Resolusi: " + r); };
  const sendComment = () => { if (!commentText.trim()) return; const list = comments[current] || []; const newC: Cmt = { id: Date.now(), user: isAdmin ? "Admin AZKAFAR" : "@kamu", text: commentText.trim(), likes: 0, replies: [] }; setComments(p => ({ ...p, [current]: [...list, newC] })); setCommentText(""); showToast("💬 Komen terkirim!"); };
  const toggleCommentLike = (id: number) => { const isLiked = likedComments[id]; setLikedComments(p => ({ ...p, [id]: !isLiked })); setComments(p => ({ ...p, [current]: (p[current] || []).map(c => c.id === id ? { ...c, likes: c.likes + (isLiked ? -1 : 1) } : c) })); };
  const tryReply = (id: number) => { if (!isAdmin) { showToast("🔒 Hanya Admin yang bisa balas"); setShowAdminLogin(true); return; } setReplyTo(replyTo === id ? null : id); };
  const sendReply = (id: number) => { if (!replyText.trim()) return; setComments(p => ({ ...p, [current]: (p[current] || []).map(c => c.id === id ? { ...c, replies: [...c.replies, { user: "Admin AZKAFAR", text: replyText.trim() }] } : c) })); setReplyText(""); setReplyTo(null); showToast("✅ Balasan terkirim!"); };
  const loginAdmin = () => { if (adminPass === "AZKA123") { setIsAdmin(true); setShowAdminLogin(false); showToast("✅ Login Admin berhasil!"); } else showToast("❌ Password salah"); };

  const likeCount = (BASE_LIKE[current] || 0) + (liked[current] ? 1 : 0);
  const saveCount = (BASE_SAVE[current] || 0) + (saved[current] ? 1 : 0);
  const commentList = comments[current] || [{ id: 999, user: "@penonton1", text: "Seru banget 🔥", likes: 18, replies: [{ user: "Admin AZKAFAR", text: "Makasih udah nonton! 🔥" }] }];
  const commentCount = (BASE_COMMENT[current] || 0) + commentList.length;
  const shareCount = BASE_SHARE[current] || 0;
  const eps = Array.from({ length: 16 }, (_, i) => i + 1);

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
                <img src="/thumb.jpg" alt="AZKAFAR" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div onClick={toggleFollow} style={{ marginTop: -12, width: 20, height: 20, borderRadius: "50%", background: followed ? "#4ade80" : "#fe2c55", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 900, cursor: "pointer", border: "2px solid #000", lineHeight: 1 }}>{followed ? "✓" : "+"}</div>
              <span style={{ fontSize: 10, marginTop: 2, fontWeight: 700 }}>{followed ? "Followed" : "Follow"}</span>
            </div>
            <div onClick={toggleLike} style={{ display: "flex", flexDirection: "column", alignItems: "center", cursor: "pointer" }}>
              <div style={{ fontSize: 32 }}>{liked[current] ? "❤️" : "🤍"}</div>
              <span style={{ fontSize: 12, fontWeight: 700 }}>{likeCount.toLocaleString("id-ID")}</span>
            </div>
            <div onClick={() => setShowComment(!showComment)} style={{ display: "flex", flexDirection: "column", alignItems: "center", cursor: "pointer" }}>
              <div style={{ fontSize: 30 }}>💬</div>
              <span style={{ fontSize: 12, fontWeight: 700 }}>{commentCount}</span>
            </div>
            <div onClick={toggleSave} style={{ display: "flex", flexDirection: "column", alignItems: "center", cursor: "pointer" }}>
              <div style={{ fontSize: 30, color: saved[current] ? "#facc15" : "#fff" }}>{saved[current] ? "🔖" : "📑"}</div>
              <span style={{ fontSize: 12, fontWeight: 700 }}>{saveCount.toLocaleString("id-ID")}</span>
            </div>
            <div onClick={doShare} style={{ display: "flex", flexDirection: "column", alignItems: "center", cursor: "pointer" }}>
              <div style={{ fontSize: 34, lineHeight: 1, transform: "rotate(-8deg)" }}>➦</div>
              <span style={{ fontSize: 12, fontWeight: 700 }}>{shareCount}</span>
            </div>
          </div>
          <div style={{ position: "absolute", left: 10, bottom: 70, right: 70, zIndex: 9, pointerEvents: "none" }}>
            <div style={{ fontWeight: 800, fontSize: 15 }}>@azkafar.tv</div>
            <div style={{ fontSize: 12, opacity: 0.9, marginTop: 2 }}>DI HINA MANTAN DI BALAS TAKDIR - Ep {current} 🔥 #dramashort #fyp</div>
          </div>
          <div onClick={() => setShowSetting(!showSetting)} style={{ padding: "10px 12px", fontSize: 14, textAlign: "center", cursor: "pointer" }}>🎬 Lagi muter: <b>Ep {current}</b> • 16 Episode • ⚙️ Kualitas</div>
        </div>

        {showSetting && (
          <div style={{ marginTop: 12, background: "#0f0a25", border: "1px solid rgba(255,255,255,.15)", borderRadius: 14, padding: 14 }}>
            <div style={{ fontWeight: 900, fontSize: 16, marginBottom: 12 }}>Kualitas</div>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 6 }}>⏩ Kecepatan Pemutaran</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
              {[0.5, 0.75, 1, 1.25, 1.5, 2].map(s => (
                <button key={s} onClick={() => changeSpeed(s)} style={{ padding: "8px 14px", borderRadius: 999, border: "none", background: speed === s ? "#ec4899" : "#2a2340", color: "#fff", fontWeight: 800, fontSize: 12 }}>{s}x</button>
              ))}
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 6 }}>🎬 Resolusi</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
              {["Otomatis", "360P", "480P", "720P HD", "1080P Full HD"].map(r => (
                <button key={r} onClick={() => changeRes(r)} style={{ padding: "8px 12px", borderRadius: 999, border: "none", background: res === r ? "#7c3aed" : "#2a2340", color: "#fff", fontWeight: 700, fontSize: 12 }}>{r}</button>
              ))}
            </div>
            <a href={VIDEOS[current]} download style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "linear-gradient(90deg,#7c3aed,#ec4899)", padding: "12px 14px", borderRadius: 12, color: "#fff", fontWeight: 800, textDecoration: "none", fontSize: 14 }}>☁️ Unduh • Tonton Offline <span>›</span></a>
            <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 8 }}>Aktif: {speed}x • {res}</div>
          </div>
        )}

        {showComment && (
          <div style={{ marginTop: 12, background: "#0f0a25", borderRadius: 12, padding: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontWeight: 800 }}>💬 Komentar Ep {current} ({commentCount})</div>
              <button onClick={() => setShowAdminLogin(true)} style={{ background: isAdmin ? "#16a34a" : "#2a2340", color: "#fff", border: "none", padding: "6px 10px", borderRadius: 999, fontSize: 11, fontWeight: 800 }}>{isAdmin ? "✅ Admin" : "Login Admin"}</button>
            </div>
            {showAdminLogin && !isAdmin && (
              <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                <input value={adminPass} onChange={e => setAdminPass(e.target.value)} placeholder="Password Admin" type="password" style={{ flex: 1, padding: "10px 12px", borderRadius: 999, border: "1px solid rgba(255,255,255,.2)", background: "#000", color: "#fff", outline: "none" }} />
                <button onClick={loginAdmin} style={{ padding: "10px 14px", borderRadius: 999, border: "none", background: "#ec4899", color: "#fff", fontWeight: 800 }}>Masuk</button>
              </div>
            )}
            {commentList.map((c) => (
              <div key={c.id} style={{ padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,.08)" }}>
                <div style={{ display: "flex", gap: 8 }}>
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: c.user.includes("Admin") ? "#ec4899" : "#7c3aed", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, flexShrink: 0 }}>👤</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13 }}><b>{c.user}</b> • {c.text}</div>
                    <div style={{ display: "flex", gap: 14, alignItems: "center", marginTop: 4 }}>
                      <div onClick={() => tryReply(c.id)} style={{ fontSize: 12, color: "#a78bfa", cursor: "pointer", fontWeight: 700 }}>↩ Balas</div>
                      <div onClick={() => toggleCommentLike(c.id)} style={{ fontSize: 13, cursor: "pointer" }}>❤️ {c.likes}</div>
                    </div>
                    {c.replies.map((r, idx) => (
                      <div key={idx} style={{ marginTop: 6, paddingLeft: 8, borderLeft: "2px solid #ec4899", fontSize: 12 }}><b>{r.user}</b> • {r.text}</div>
                    ))}
                    {replyTo === c.id && (
                      <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
                        <input value={replyText} onChange={e => setReplyText(e.target.value)} placeholder="Balas sebagai Admin..." style={{ flex: 1, padding: "8px 10px", borderRadius: 999, border: "1px solid rgba(255,255,255,.2)", background: "#000", color: "#fff", outline: "none", fontSize: 12 }} />
                        <button onClick={() => sendReply(c.id)} style={{ padding: "8px 12px", borderRadius: 999, border: "none", background: "#ec4899", color: "#fff", fontWeight: 800, fontSize: 12 }}>Kirim</button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
            <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
              <input value={commentText} onChange={e => setCommentText(e.target.value)} placeholder="Tulis komentar..." style={{ flex: 1, padding: "10px 12px", borderRadius: 999, border: "1px solid rgba(255,255,255,.2)", background: "#000", color: "#fff", outline: "none" }} />
              <button onClick={sendComment} style={{ padding: "10px 16px", borderRadius: 999, border: "none", background: "#ec4899", color: "#fff", fontWeight: 800 }}>Kirim</button>
            </div>
          </div>
        )}

        <div style={{ marginTop: 16 }}>
          <div style={{ fontWeight: 900, fontSize: 16, marginBottom: 8 }}>📺 Semua Episode - DI HINA MANTAN DI BALAS TAKDIR</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
            {eps.map(n => (
              <button key={n} onClick={() => playEp(n)} style={{ padding: "12px 0", borderRadius: 12, border: "none", background: current === n ? "#ec4899" : "#2a2340", color: "#fff", fontWeight: 800, fontSize: 13, cursor: "pointer" }}>Ep {n}</button>
            ))}
          </div>
          <div style={{ textAlign: "center", fontSize: 12, color: "#a78bfa", marginTop: 12 }}>Gratis semua episode, tanpa bayar • Nonton sampe abis 🔥</div>
        </div>
      </div>

      <div style={{ margin: "16px 14px 0", textAlign: "center", opacity: 0.5, fontSize: 28, fontWeight: 900, letterSpacing: 2 }}>AZKAFAR.TV</div>
      <div style={{ textAlign: "center", fontSize: 12, color: "#9ca3af", marginTop: 4 }}>© 2026 AZKAFAR.TV</div>

      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "#0f0a25", borderTop: "1px solid rgba(255,255,255,.12)", display: "flex", justifyContent: "space-around", padding: "10px 0 12px", zIndex: 50 }}>
        <div onClick={() => { setActiveTab("beranda"); window.scrollTo({ top: 0, behavior: "smooth" }); }} style={{ textAlign: "center", cursor: "pointer", color: activeTab === "beranda" ? "#ec4899" : "#fff" }}><div style={{ fontSize: 20 }}>🏠</div><div style={{ fontSize: 11 }}>Beranda</div></div>
        <div onClick={() => { setActiveTab("youtube"); window.open(YT_URL, "_blank"); }} style={{ textAlign: "center", cursor: "pointer" }}><div style={{ fontSize: 20 }}>▶️</div><div style={{ fontSize: 11 }}>YouTube</div></div>
        <div onClick={() => { setActiveTab("upload"); showToast("📩 Upload via kolom komentar / YouTube @azkafartv"); }} style={{ textAlign: "center", cursor: "pointer" }}><div style={{ fontSize: 20 }}>➕</div><div style={{ fontSize: 11 }}>Upload</div></div>
        <div onClick={() => { setActiveTab("inbox"); setShowComment(true); playerRef.current?.scrollIntoView({ behavior: "smooth" }); }} style={{ textAlign: "center", cursor: "pointer" }}><div style={{ fontSize: 20 }}>💬</div><div style={{ fontSize: 11 }}>Inbox</div></div>
        <div onClick={() => { setActiveTab("profil"); showToast("👤 Profil - AZKAFAR.TV"); }} style={{ textAlign: "center", cursor: "pointer" }}><div style={{ fontSize: 20 }}>👤</div><div style={{ fontSize: 11 }}>Profil</div></div>
      </div>

      {toast && <div style={{ position: "fixed", bottom: 80, left: "50%", transform: "translateX(-50%)", background: "#111", border: "1px solid rgba(255,255,255,.2)", padding: "10px 16px", borderRadius: 999, fontSize: 13, fontWeight: 700, zIndex: 99, whiteSpace: "nowrap" }}>{toast}</div>}
    </div>
  );
}
