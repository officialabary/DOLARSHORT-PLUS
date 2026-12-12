import Link from "next/link";

export default function Home() {
  return (
    <div style={{ minHeight: "100vh", background: "#050312", color: "white", fontFamily: "sans-serif", backgroundImage: "url('/bg.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}>
      <div style={{ minHeight: "100vh", background: "rgba(0,0,0,0.7)", paddingBottom: 110 }}>
        <header style={{ paddingTop: 36, textAlign: "center" }}>
          <h1 style={{ fontSize: 36, fontWeight: 900, margin: 0 }}>AZKAFAR.TV</h1>
          <p style={{ color: "#22d3ee", letterSpacing: 5, marginTop: 4, fontSize: 13 }}>DRAMA SHORTS</p>
        </header>
        <div style={{ padding: "0 16px", marginTop: 24 }}>
          <input placeholder="Search drama, episode..." style={{ width: "100%", boxSizing: "border-box", borderRadius: 999, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(34,211,238,0.5)", padding: "12px 20px", color: "white", outline: "none" }} />
        </div>
        <section style={{ padding: "0 16px", marginTop: 30 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>Trending Now</h2>
            <span style={{ color: "#22d3ee", fontSize: 13 }}>See all &gt;</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginTop: 16 }}>
            {[1,2,3].map(i => (
              <Link key={i} href="/watch/demo" style={{ borderRadius: 14, overflow: "hidden", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(0,0,0,0.5)", textDecoration: "none", color: "white" }}>
                <div style={{ height: 140, background: "linear-gradient(135deg,#7c3aed,#06b6d4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>▶</div>
                <p style={{ padding: 8, fontSize: 12, margin: 0 }}>EP 12 • Drama {i}</p>
              </Link>
            ))}
          </div>
        </section>
        <section style={{ padding: "0 16px", marginTop: 30 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700 }}>Continue Watching</h2>
          <Link href="/watch/demo" style={{ display: "block", marginTop: 16, borderRadius: 20, overflow: "hidden", border: "1px solid rgba(236,72,153,0.6)", textDecoration: "none", color: "white" }}>
            <div style={{ height: 200, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ fontSize: 60, color: "#f472b6" }}>▶</div>
            </div>
            <p style={{ padding: 12, fontSize: 14, margin: 0 }}>EP 10 • The Betrayal | 08:32 / 12:45</p>
          </Link>
        </section>
        <nav style={{ position: "fixed", bottom: 16, left: 16, right: 16, display: "flex", justifyContent: "space-around", background: "rgba(0,0,0,0.85)", border: "1px solid rgba(236,72,153,0.5)", borderRadius: 999, padding: "14px 0", fontSize: 12 }}>
          <span>Home</span><span>Shorts</span>
          <Link href="/admin/upload" style={{ color: "white", textDecoration: "none" }}>Create</Link>
          <span>Saved</span><span>Profile</span>
        </nav>
      </div>
    </div>
  );
}
