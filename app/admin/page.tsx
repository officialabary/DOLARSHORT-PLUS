"use client"
import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"

export default function AdminVideos() {
  const [videos, setVideos] = useState<any[]>([])
  const [editing, setEditing] = useState<any>(null)
  const [title, setTitle] = useState("")
  const [desc, setDesc] = useState("")

  useEffect(() => { load() }, [])

  async function load() {
    const { data } = await supabase.from("videos").select("*").order("created_at", { ascending: false })
    setVideos(data || [])
  }

  async function saveEdit() {
    const { error } = await supabase.from("videos").update({ title, description: desc }).eq("id", editing.id)
    if (error) alert("Gagal: " + error.message)
    else { alert("✅ BERHASIL DIUPDATE!"); setEditing(null); load() }
  }

  async function deleteVideo(v: any) {
    if (!confirm(`Hapus ${v.episode} - ${v.title}?`)) return
    // hapus file dari storage dulu
    const fileName = v.video_url?.split("/videos/")[1]
    if (fileName) await supabase.storage.from("videos").remove([decodeURIComponent(fileName)])
    const { error } = await supabase.from("videos").delete().eq("id", v.id)
    if (error) alert("Gagal hapus: " + error.message)
    else { alert("✅ Terhapus!"); load() }
  }

  return (
    <div style={{background:"#000",minHeight:"100vh",color:"white",padding:16}}>
      <a href="/admin" style={{color:"white"}}>← Admin</a>
      <h2 style={{marginTop:10}}>Daftar Video ({videos.length})</h2>
      <a href="/admin/upload" style={{display:"inline-block",background:"#e50914",color:"white",padding:"10px 16px",borderRadius:10,marginTop:10,fontWeight:"bold"}}>+ Upload Baru</a>
      {videos.map((v:any) => (
        <div key={v.id} style={{background:"#111",padding:14,borderRadius:12,marginTop:12}}>
          <b>{v.drama} - {v.episode}</b>
          <p style={{color:"#aaa",fontSize:13}}>{v.title}</p>
          <div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:10}}>
            <button onClick={() => { setEditing(v); setTitle(v.title); setDesc(v.description||"") }} style={{background:"#222",color:"white",padding:"8px 12px",borderRadius:8,border:"none"}}>✏️ Edit Judul & Deskripsi</button>
            <a href={`/watch?v=${v.id}`} style={{background:"#222",color:"white",padding:"8px 12px",borderRadius:8}}>Lihat</a>
            <button onClick={() => deleteVideo(v)} style={{background:"#ff0000",color:"white",padding:"8px 12px",borderRadius:8,border:"none",fontWeight:"bold"}}>🗑️ Hapus</button>
          </div>
        </div>
      ))}
      {editing && (
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.9)",padding:20}}>
          <h3>Edit {editing.episode}</h3>
          <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Judul" style={{width:"100%",padding:12,borderRadius:10,background:"#222",color:"white",border:"none",marginTop:12}} />
          <textarea value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Deskripsi" style={{width:"100%",padding:12,borderRadius:10,background:"#222",color:"white",border:"none",marginTop:10,minHeight:100}} />
          <button onClick={saveEdit} style={{width:"100%",padding:14,background:"#e50914",color:"white",borderRadius:10,border:"none",fontWeight:"bold",marginTop:12}}>SIMPAN PERUBAHAN</button>
          <button onClick={()=>setEditing(null)} style={{width:"100%",padding:12,background:"transparent",color:"#aaa",border:"none",marginTop:8}}>Batal</button>
        </div>
      )}
    </div>
  )
          }
