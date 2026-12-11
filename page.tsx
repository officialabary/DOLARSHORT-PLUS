 "use client";
import { useState } from "react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function shorten(e: React.FormEvent) {
    e.preventDefault(); setError(""); setResult("");
    try {
      const parsed = new URL(url);
      if (!["http:", "https:"].includes(parsed.protocol)) throw new Error("Gunakan URL http atau https.");
    } catch { setError("Masukkan URL lengkap yang valid, diawali https://"); return; }
    setBusy(true);
    try {
      const res = await fetch("/api/shorten", { method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify({url}) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal membuat tautan.");
      setResult(data.shortUrl);
    } catch (err) { setError(err instanceof Error ? err.message : "Terjadi kesalahan."); }
    finally { setBusy(false); }
  }

  return <>
    <header className="top"><div className="wrap nav">
      <a className="brand" href="/"><span className="brandmark">↗</span>DOLARSHORT <span style={{color:"#60a5fa"}}>PLUS</span></a>
      <nav className="navlinks"><a className="hide" href="#fitur">Fitur</a><a className="hide" href="#cara-kerja">Cara kerja</a><a href="/login">Masuk</a><a className="btn" href="/register">Daftar gratis</a></nav>
    </div></header>
    <main>
      <section className="hero"><div className="wrap">
        <div className="eyebrow">SHORT LINKS · SMART ANALYTICS</div>
        <h1>Bagikan lebih singkat.<br/><span style={{color:"#60a5fa"}}>Jangkau lebih luas.</span></h1>
        <p>Kelola tautan, pahami performa klik, dan kembangkan audiens Anda melalui satu dashboard sederhana.</p>
        <form className="shortbox" onSubmit={shorten}>
          <input aria-label="URL tujuan" placeholder="Tempel URL panjang Anda, contoh https://..." value={url} onChange={e=>setUrl(e.target.value)}/>
          <button className="btn" disabled={busy}>{busy ? "Memproses..." : "Persingkat URL →"}</button>
        </form>
        {error && <div className="notice" style={{color:"#fecaca"}}>{error}</div>}
        {result && <div className="result" style={{maxWidth:720,margin:"14px auto 0",textAlign:"left"}}>Tautan berhasil dibuat: <a href={result} target="_blank" rel="noreferrer"><strong>{result}</strong></a></div>}
        <div className="notice">Tautan dan statistik hanya dihitung untuk trafik yang valid. Hindari spam dan klik buatan.</div>
      </div></section>
      <section className="section" id="fitur"><div className="wrap">
        <h2>Semua yang dibutuhkan untuk mengelola tautan</h2><p className="sub">Mulai dari tautan pendek hingga laporan performa.</p>
        <div className="cards">
          <article className="card"><div className="ico">↗</div><h3>Short URL</h3><p>Buat tautan pendek dengan kode unik dan tujuan yang dapat dikelola.</p></article>
          <article className="card"><div className="ico">▥</div><h3>Analytics</h3><p>Siapkan pelacakan kunjungan, waktu, dan performa tautan.</p></article>
          <article className="card"><div className="ico">◈</div><h3>Publisher tools</h3><p>Struktur awal untuk pengaturan monetisasi yang mengikuti kebijakan mitra iklan.</p></article>
        </div>
      </div></section>
      <section className="section" id="cara-kerja" style={{background:"#eef2f8"}}><div className="wrap">
        <h2>Mulai dalam tiga langkah</h2><p className="sub">Buat akun, persingkat tautan, lalu pantau performanya.</p>
        <div className="cards"><article className="card"><span className="pill">01 · Akun</span><h3>Daftar</h3><p>Buat akun pengguna untuk mengelola tautan Anda.</p></article><article className="card"><span className="pill">02 · Tautan</span><h3>Persingkat</h3><p>Tempel tautan tujuan dan bagikan alamat pendek.</p></article><article className="card"><span className="pill">03 · Analitik</span><h3>Pantau</h3><p>Gunakan statistik untuk memahami kinerja konten.</p></article></div>
      </div></section>
    </main>
    <footer className="footer"><div className="wrap">© {new Date().getFullYear()} DOLARSHORT PLUS. Gunakan layanan secara bertanggung jawab.</div></footer>
  </>;
}
