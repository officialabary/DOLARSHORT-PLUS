import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050312] text-white"
      style={{ backgroundImage: "url('/bg.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}>
      <div className="min-h-screen bg-black/70 pb-32">
        <header className="pt-10 text-center">
          <h1 className="text-4xl font-black tracking-tight">AZKAFAR.TV</h1>
          <p className="text-cyan-300 tracking-[0.3em] mt-1">DRAMA SHORTS</p>
        </header>
        <div className="px-4 mt-6">
          <input placeholder="Search drama, episode..."
            className="w-full rounded-full bg-white/10 border border-cyan-400/50 px-5 py-3 outline-none" />
        </div>
        <section className="px-4 mt-8">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold">Trending Now</h2>
            <span className="text-cyan-300 text-sm">See all</span>
          </div>
          <div className="grid grid-cols-3 gap-3 mt-4">
            {[1,2,3].map(i => (
              <Link key={i} href="/watch/demo" className="rounded-xl overflow-hidden border border-white/10 bg-black/50">
                <div className="h-36 bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center text-3xl">▶</div>
                <p className="p-2 text-xs">EP 12 • Drama {i}</p>
              </Link>
            ))}
          </div>
        </section>
        <section className="px-4 mt-8">
          <h2 className="text-xl font-bold">Continue Watching</h2>
          <Link href="/watch/demo" className="block mt-4 rounded-2xl overflow-hidden border border-pink-500/60">
            <div className="h-52 bg-black/60 flex items-center justify-center">
              <div className="text-6xl text-pink-400">▶</div>
            </div>
            <p className="p-3 text-sm">EP 10 • The Betrayal | 08:32 / 12:45</p>
          </Link>
        </section>
        <nav className="fixed bottom-4 left-4 right-4 flex justify-around bg-black/80 border border-pink-500/50 rounded-full py-3 text-xs">
          <span>Home</span><span>Shorts</span>
          <Link href="/admin/upload">Create</Link>
          <span>Saved</span><span>Profile</span>
        </nav>
      </div>
    </div>
  );
}
