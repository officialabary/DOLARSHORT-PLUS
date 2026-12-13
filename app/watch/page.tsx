"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Video = {
  id: string;
  title: string;
  description: string;
  video_url: string;
  thumbnail_url: string;
  series: string;
  episode: number;
};

function epNum(ep: any) {
  const n = parseInt(String(ep).replace(/[^0-9]/g, ""));
  return isNaN(n) ? 0 : n;
}
function mapRow(r: any): Video {
  return {
    id: String(r.id),
    title: r.title || "",
    description: r.caption || r.description || "",
    video_url: r.video_url || "",
    thumbnail_url: r.thumbnail_url || r.thumbnail || r.cover || "",
    series: r.drama || r.series || "",
    episode: epNum(r.episode),
  };
}

function WatchContent() {
  const router = useRouter();
  const search = useSearchParams();
  const id = search.get("v");
  const [video, setVideo] = useState<Video | null>(null);
  const [list, setList] = useState<Video[]>([]);
  const [unlocked, setUnlocked] = useState<string[]>([]);
  const [showAd, setShowAd] = useState(false);
  const [count, setCount] = useState(15);
  const [targetEp, setTargetEp] = useState<Video | null>(null);
  const [status, setStatus] = useState("Loading...");
  const [videoError, setVideoError] = useState(false);

  useEffect(() => { loadVideo(); }, [id]);

  async function loadVideo() {
    if (!id) { setStatus("ID video kosong"); return; }
    setVideo(null); setVideoError(false); setStatus("Loading...");
    const { data: all, error } = await supabase.from("videos").select("*");
    if (error) { setStatus("Gagal ambil data: " + error.message); return; }
    if (!all || all.length === 0) { setStatus("Tabel videos kosong!"); return; }
    const mapped = all.map(mapRow);
    const found = mapped.find((v) => v.id === String(id));
    if (!found) { setStatus("Video tidak ditemukan. ID: " + id + " | Total: " + mapped.length); return; }
    setVideo(found);
    const same = mapped.filter((v) => v.series === found.series).sort((a, b) => a.episode - b.episode);
    setList(same.length > 0 ? same : mapped.sort((a, b) => a.episode - b.episode));
    setUnlocked(JSON.parse(localStorage.getItem("unlocked_eps") || "[]"));
  }

  useEffect(() => {
    if (showAd && count > 0) {
      const t = setTimeout(() => setCount(count - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [showAd, count]);

  function clickEp(ep: Video) {
    const isUnlocked = unlocked.includes(String(ep.id)) || ep.episode === 1;
    if (isUnlocked) { setVideo(null); window.location.replace(`/watch?v=${ep.id}`); return; }
    setTargetEp(ep); setCount(15); setShowAd(true);
  }

  function finishAd() {
    if (!targetEp) return;
    const nu = [...unlocked, String(targetEp.id)];
    setUnlocked(nu); localStorage.setItem("unlocked_eps", JSON.stringify(nu));
    setShowAd(false); setVideo(null);
    window.location.replace(`/watch?v=${targetEp.id}`);
  }

  if (!video) return <div className="p-10 text-center text-white bg-black min-h-screen">{status}</div>;

  const nextEp = list.find((v) => v.episode === video.episode + 1);
  const prevEp = list.find((v) => v.episode === video.episode - 1);

  return (
    <div className="min-h-screen bg-black text-white p-4">
      <button onClick={() => router.push("/")} className="mb-4 text-gray-300">← Beranda</button>
      <h1 className="text-xl font-bold mb-2">{video.title}</h1>
      {videoError && <div className="bg-red-600 p-3 rounded mb-2">⚠️ Video gagal dimuat! Link rusak / kosong: {video.video_url || "(KOSONG)"}</div>}
      <video key={video.id} src={video.video_url} controls autoPlay playsInline onEnded={() => { if (nextEp) clickEp(nextEp); }} onError={() => setVideoError(true)} className="w-full max-h-[70vh] bg-black rounded" />
      <p className="mt-2 text-sm text-gray-400">Episode {video.episode} • {video.series}</p>
      <p className="text-gray-400 mb-4">{video.description}</p>
      <div className="flex gap-3 mb-6">
        <button disabled={!prevEp} onClick={() => prevEp && clickEp(prevEp)} className="px-4 py-2 bg-gray-700 rounded disabled:opacity-30">← Prev</button>
        <button disabled={!nextEp} onClick={() => nextEp && clickEp(nextEp)} className="px-4 py-2 bg-red-600 rounded disabled:opacity-30">Next →</button>
      </div>
      <h2 className="font-bold mb-2">Episode Lainnya</h2>
      <div className="grid grid-cols-2 gap-3">
        {list.map((ep) => {
          const isLocked = !unlocked.includes(String(ep.id)) && ep.episode !== 1;
          return (
            <button key={ep.id} onClick={() => clickEp(ep)} className="relative text-left p-2 rounded bg-gray-800">
              {ep.thumbnail_url ? <img src={ep.thumbnail_url} className="w-full rounded mb-1" /> : <div className="w-full h-24 bg-gray-700 rounded mb-1 flex items-center justify-center">▶️ EP {ep.episode}</div>}
              <p className="text-sm">{ep.title} - EP {ep.episode}</p>
              {isLocked && <span className="absolute inset-0 flex items-center justify-center bg-black/60 text-3xl">🔒</span>}
            </button>
          );
        })}
      </div>
      {showAd && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
          <div className="bg-white text-black p-6 rounded text-center max-w-sm w-full">
            <h2 className="text-xl font-bold mb-2">Iklan</h2>
            <div id="container-520174442744d775dcde"></div>
            <p className="my-3">Tunggu {count} detik...</p>
            <button disabled={count > 0} onClick={finishAd} className="px-4 py-2 bg-red-600 text-white rounded disabled:opacity-30">{count > 0 ? `Tunggu ${count}s` : `Lanjut ke EP ${targetEp?.episode}`}</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function WatchPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-white bg-black min-h-screen">Loading...</div>}>
      <WatchContent />
    </Suspense>
  );
}
