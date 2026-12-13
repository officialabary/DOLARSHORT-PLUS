"use client"
import { useState } from "react"
import { supabase } from "@/lib/supabase"

export default function Upload() {
  const [title, setTitle] = useState("")
  const [drama, setDrama] = useState("")
  const [episode, setEpisode] = useState("")
  const [desc, setDesc] = useState("")
  const [file, setFile] = useState<any>(null)
  const [progress, setProgress] = useState(0)
  const [uploading, setUploading] = useState(false)

  async function handleUpload() {
    if (!file || !title || !drama || !episode) return alert("Isi semua dulu!")
    setUploading(true)
    setProgress(0)

    const fileName = `${Date.now()}_${file.name.replace(/\s/g,"_")}`
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

    // Upload pake XHR biar ada progress %
    const xhr = new XMLHttpRequest()
    xhr.open("POST", `${supabaseUrl}/storage/v1/object/videos/${fileName}`)
    xhr.setRequestHeader("apikey", anonKey || "")
    xhr.setRequestHeader("Authorization", `Bearer ${anonKey}`)
    xhr.setRequestHeader("Content-Type", file.type)

    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) {
        const pct = Math.round((e.loaded / e.total) * 100)
        setProgress(pct)
      }
    }

    xhr.onload = async () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        const { data: pub } = supabase.storage.from("videos").getPublicUrl(fileName)
        const { error } = await supabase.from("videos").insert([{ title, drama, episode, description: desc, video_url: pub.publicUrl }])
        if (error) alert("Gagal simpan: " + error.message)
        else { alert("✅ BERHASIL DIUPLOAD!"); setProgress(0); setUploading(false); window.location.href = "/admin/videos" }
      } else {
        alert("Gagal upload: " + xhr.responseText)
        setUploading(false)
      }
    }
    xhr.onerror = () => { alert("Koneksi putus, coba lagi!"); setUploading(false) }
    xhr.send(file)
  }

  return (
    <div style={{background:"#000",minHeight:"100vh",color:"white",padding:16}}>
      <a href="/admin" style={{color:"white"}}>← Admin</a>
      <h2 style={{marginTop:10}}>Upload Video Baru</h2>
      <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Judul Video" style={{width:"100%",padding:12,borderRadius:10,background:"#222",color:"white",border:"none",marginTop:12}} />
      <input value={drama} onChange={e=>setDrama(e.target.value)} placeholder="Nama Drama (misal: Drama 1)" style={{width:"100%",padding:12,borderRadius:10,background:"#222",color:"white",border:"none",marginTop:10}} />
      <input value={episode} onChange={e=>setEpisode(e.target.value)} placeholder="Episode (misal: EP 1)" style={{width:"100%",padding:12,borderRadius:10,background:"#222",color:"white",border:"none",marginTop:10}} />
      <textarea value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Deskripsi" style={{width:"100%",padding:12,borderRadius:10,background:"#222",color:"white",border:"none",marginTop:10,minHeight:80}} />
      <input type="file" accept="video/*" onChange={e=>setFile(e.target.files?.[0])} style={{marginTop:12}} />
      {file && <p style={{color:"#aaa",fontSize:13,marginTop:6}}>📁 {file.name} - {(file.size/1024/1024).toFixed(1)} MB</p>}

      {uploading && (
        <div style={{marginTop:16}}>
          <div style={{display:"flex",justifyContent:"space-between"}}><span>Uploading...</span><b>{progress}%</b></div>
          <div style={{background:"#222",height:14,borderRadius:99,overflow:"hidden",marginTop:8}}>
            <div style={{width:`${progress}%`,background:"#e50914",height:"100%",transition:"width 0.3s",textAlign:"center",color:"white",fontSize:11}}>{progress}%</div>
          </div>
          <p style={{color:"#aaa",fontSize:12,marginTop:6}}>Jangan keluar halaman ini sampe 100%</p>
        </div>
      )}

      <button onClick={handleUpload} disabled={uploading} style={{width:"100%",padding:16,background: uploading ? "#444" : "#e50914",color:"white",borderRadius:10,border:"none",fontWeight:"bold",marginTop:16}}>
        {uploading ? `UPLOADING... ${progress}%` : "UPLOAD VIDEO"}
      </button>
    </div>
  )
        }
