"use client"
import { useEffect, useState, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { supabase } from "@/lib/supabase"

function WatchContent() {
  const search = useSearchParams()
  const id = search.get("v")
  const [video, setVideo] = useState<any>(null)
  const [list, setList] = useState<any[]>([])
  const [unlocked, setUnlocked] = useState<string[]>([])
  const [showAd, setShowAd] = useState(false)
  const [count, setCount] = useState(15)
  const [targetEp, setTargetEp] = useState<any>(null)

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("unlocked_eps") || "[]")
    setUnlocked(saved)
    if (id) loadVideo(id)
  }, [id])

  async function loadVideo(vid: string) {
    const { data } = await supabase.from("videos").select("*").eq("id", vid).single()
    if (data) {
      setVideo(data)
      const { data: all } = await supabase.from("videos").select("*").eq("drama", data.drama).order("episode", { ascending: true })
      setList(all || [])
    }
  }

  function getEpNum(ep: string) {
    const m = ep.match(/\d+/)
    return m ? parseInt(m[0]) : 1
  }

  function isLocked(v: any) {
    if (getEpNum(v.episode) === 1) return false
    return !unlocked.includes(v.id)
  }

  function clickEp(v: any) {
    if (!isLocked(v)) {
      window.location.href = `/watch?v=${v.id}`
    } else {
      setTargetEp(v)
      setShowAd(true)
      setCount(15)
    }
  }

  // BARU: VIDEO HABIS -> IKLAN -> AUTO NEXT
  function handleVideoEnded() {
    if (!video || list.length === 0) return
    const idx = list.findIndex((v) => v.id === video.id)
    const next = list[idx + 1]
    if (!next) return
    setTargetEp(next)
    setShowAd(true)
    setCount(5)
  }

  useEffect(() => {
    if (!showAd) return
    if (count <= 0) return
    const t = setTimeout(() => setCount(count - 1), 1000)
    return () => clearTimeout(t)
  }, [showAd, count])

  function finishAd() {
    if (!targetEp) return
    const newUnlocked = [...unlocked, targetEp.id]
    setUnlocked(newUnlocked)
    localStorage.setItem("unlocked_eps", JSON.stringify(newUnlocked))
    setShowAd(false)
    window.location.href = `/watch?v=${targetEp.id}`
  }

  if (!video) return <div style={{ color: "white", padding: 20 }}>Loading...</div>

  return (
    <div style={{ background: "#000", minHeight: "100vh", color: "white", padding: 12 }}>
      <a href="/" style={{ color: "white" }}>← Kembali</a>
      <h2 style={{ marginTop: 10 }}>{video.drama} - {video.episode}</h2>
      <video src={video.video_url} controls autoPlay onEnded={handleVideoEnded} style={{ width: "100%", borderRadius: 12, marginTop: 10 }} />
      <h3 style={{ marginTop: 10 }}>{video.title}</h3>
      <p style={{ color: "#aaa" }}>{video.description}</p>
      <h3 style={{ marginTop: 20 }}>📺 Semua Episode ({list.length}) - EP 1 Gratis, Lainnya Kunci Iklan</h3>
      {list.map((v: any) => {
        const locked = isLocked(v)
        return (
          <div key={v.id} onClick={() => clickEp(v)} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: 12, marginTop: 8, background: "#111", borderRadius: 10, cursor: "pointer" }}>
            <span>{locked ? "🔒 " : "▶️ "}{v.episode} - {v.title?.slice(0, 40)}</span>
            <span>{locked ? "Nonton Iklan" : "Nonton"}</span>
          </div>
        )
      })}

      {showAd && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.95)", zIndex: 999, padding: 20, overflowY: "auto" }}>
          <h2 style={{ textAlign: "center" }}>🔒 Episode Terkunci</h2>
          <p style={{ textAlign: "center", color: "#aaa" }}>Nonton iklan sampai habis untuk membuka {targetEp?.episode}</p>
          <div style={{ textAlign: "center", padding: 15, border: "1px solid #333", borderRadius: 12, marginTop: 15 }}>
            <p style={{ fontSize: 12, color: "#888" }}>IKLAN - ADSTERRA</p>
            <div id="container-52017442746d775cdc9dd0c2f1293824"></div>
            <p style={{ fontSize: 12, color: "#888", marginTop: 10 }}>Video berikutnya jalan otomatis setelah iklan</p>
            <div style={{ background: "#222", height: 8, borderRadius: 99, overflow: "hidden", marginTop: 10 }}>
              <div style={{ width: `${((15 - count) / 15) * 100}%`, background: "#e50914", height: "100%", transition: "width 1s" }}></div>
            </div>
            <button onClick={finishAd} disabled={count > 0} style={{ width: "100%", padding: 16, marginTop: 20, borderRadius: 12, background: count > 0 ? "#333" : "#e50914", color: "white", fontSize: 16 }}>
              {count > 0 ? `Tunggu (${count}) detik...` : `▶️ Lanjut ke ${targetEp?.episode}`}
            </button>
            <button onClick={() => setShowAd(false)} style={{ width: "100%", padding: 12, marginTop: 10, background: "transparent", color: "#aaa", border: "none" }}>Batal</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default function WatchPage() {
  return <Suspense><WatchContent /></Suspense>
  }
