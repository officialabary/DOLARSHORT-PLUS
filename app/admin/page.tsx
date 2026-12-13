"use client"
export default function Admin() {
  return (
    <div style={{background:"#000",minHeight:"100vh",color:"white",padding:20}}>
      <a href="/" style={{color:"white"}}>← Beranda</a>
      <h1 style={{marginTop:10}}>Admin Panel</h1>
      <a href="/admin/upload" style={{display:"block",background:"#e50914",color:"white",padding:16,borderRadius:12,marginTop:20,textAlign:"center",fontWeight:"bold"}}>⬆️ Upload Video Baru</a>
      <a href="/admin/videos" style={{display:"block",background:"#222",color:"white",padding:16,borderRadius:12,marginTop:12,textAlign:"center",fontWeight:"bold"}}>📺 Daftar Video / Edit / Hapus</a>
    </div>
  )
}
