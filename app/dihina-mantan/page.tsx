"use client";

import { useMemo, useRef, useState } from "react";

const VIDEOS: Record<number, string> = {
  1: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108524.mp4",
  2: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108523.mp4",
  3: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108522.mp4",
  4: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108521.mp4",
  5: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108520.mp4",
  6: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108519.mp4",
  7: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108518.mp4",
  8: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108517.mp4",
  9: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108516.mp4",
  10: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108515.mp4",
  11: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108514.mp4",
  12: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108513.mp4",
  13: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108512.mp4",
  14: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108511.mp4",
  15: "https://yjmwhgbznwcancbihvia.supabase.co/storage/v1/object/public/videos/ssstik.io_1797208108525.mp4",
  16: "",
  17: "",
  18: "",
  19: "",
  20: "",
  21: "",
  22: "",
  23: "",
  24: "",
  25: "",
  26: "",
  27: "",
  28: "",
  29: "",
  30: "",
};

const EP_TITLE: Record<number, string> = {
  1: "DI HINA MANTAN DI BALAS TAKDIR - EP 1",
  2: "DI HINA MANTAN DI BALAS TAKDIR - EP 2",
  3: "DI HINA MANTAN DI BALAS TAKDIR - EP 3",
  4: "DI HINA MANTAN DI BALAS TAKDIR - EP 4",
  5: "DI HINA MANTAN DI BALAS TAKDIR - EP 5",
  6: "DI HINA MANTAN DI BALAS TAKDIR - EP 6",
  7: "DI HINA MANTAN DI BALAS TAKDIR - EP 7",
  8: "DI HINA MANTAN DI BALAS TAKDIR - EP 8",
  9: "DI HINA MANTAN DI BALAS TAKDIR - EP 9",
  10: "DI HINA MANTAN DI BALAS TAKDIR - EP 10",
  11: "DI HINA MANTAN DI BALAS TAKDIR - EP 11",
  12: "DI HINA MANTAN DI BALAS TAKDIR - EP 12",
  13: "DI HINA MANTAN DI BALAS TAKDIR - EP 13",
  14: "DI HINA MANTAN DI BALAS TAKDIR - EP 14",
  15: "DI HINA MANTAN DI BALAS TAKDIR - EP 15",
  16: "DI HINA MANTAN DI BALAS TAKDIR - EP 16",
  17: "DI HINA MANTAN DI BALAS TAKDIR - EP 17",
  18: "DI HINA MANTAN DI BALAS TAKDIR - EP 18",
  19: "DI HINA MANTAN DI BALAS TAKDIR - EP 19",
  20: "DI HINA MANTAN DI BALAS TAKDIR - EP 20",
  21: "DI HINA MANTAN DI BALAS TAKDIR - EP 21",
  22: "DI HINA MANTAN DI BALAS TAKDIR - EP 22",
  23: "DI HINA MANTAN DI BALAS TAKDIR - EP 23",
  24: "DI HINA MANTAN DI BALAS TAKDIR - EP 24",
  25: "DI HINA MANTAN DI BALAS TAKDIR - EP 25",
  26: "DI HINA MANTAN DI BALAS TAKDIR - EP 26",
  27: "DI HINA MANTAN DI BALAS TAKDIR - EP 27",
  28: "DI HINA MANTAN DI BALAS TAKDIR - EP 28",
  29: "DI HINA MANTAN DI BALAS TAKDIR - EP 29",
  30: "DI HINA MANTAN DI BALAS TAKDIR - EP 30",
};

const ADS = [
  "https://otieu.com/4/10102825",
  "https://otieu.com/4/10101330",
  "https://otieu.com/4/10101335",
];

export default function Page() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [current, setCurrent] = useState(1);
  const [range, setRange] = useState<[number, number]>([1, 14]);

  const eps = useMemo(() => {
    const arr: number[] = [];
    for (let i = range[0]; i <= range[1]; i++) arr.push(i);
    return arr;
  }, [range]);

  const playEp = (n: number) => {
    if (!VIDEOS[n]) {
      alert("Episode " + n + " belum tersedia / belum upload!");
      return;
    }
    setCurrent(n);
    const ad = ADS[Math.floor(Math.random() * ADS.length)];
    window.open(ad, "_blank");
    setTimeout(() => {
      videoRef.current?.play().catch(() => {});
    }, 300);
  };

  return (
    <div style={{ background: "#0b0b0f", minHeight: "100vh", color: "#fff", padding: 16 }}>
      <a href="/" style={{ color: "#aaa", textDecoration: "none" }}>← Kembali</a>
      <h1 style={{ fontSize: 20, marginTop: 12 }}>{EP_TITLE[current]}</h1>

      <div style={{ maxWidth: 900, margin: "16px auto" }}>
        {VIDEOS[current] ? (
          <video
            key={current}
            ref={videoRef}
            src={VIDEOS[current]}
            controls
            playsInline
            preload="auto"
            style={{ width: "100%", borderRadius: 12, background: "#000", aspectRatio: "16/9" }}
          />
        ) : (
          <div style={{ width: "100%", aspectRatio: "16/9", background: "#000", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 20 }}>
            Episode {current} belum tersedia.<br />Silahkan pilih episode lain.
          </div>
        )}

        <div style={{ display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
          <button onClick={() => setRange([1, 14])} style={{ padding: "8px 14px", borderRadius: 8, border: "1px solid #333", background: range[0] === 1 ? "#e50914" : "#222", color: "#fff" }}>Ep 1-14</button>
          <button onClick={() => setRange([15, 30])} style={{ padding: "8px 14px", borderRadius: 8, border: "1px solid #333", background: range[0] === 15 ? "#e50914" : "#222", color: "#fff" }}>Ep 15-30</button>
        </div>

        <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
          {eps.map((n) => (
            <button
              key={n}
              onClick={() => playEp(n)}
              style={{
                padding: "10px 14px",
                borderRadius: 8,
                border: "1px solid #333",
                background: current === n ? "#e50914" : VIDEOS[n] ? "#222" : "#111",
                color: VIDEOS[n] ? "#fff" : "#666",
                cursor: "pointer",
              }}
            >
              Ep {n}
            </button>
          ))}
        </div>

        <p style={{ color: "#888", fontSize: 13, marginTop: 16 }}>
          Kalau EP 16-30 masih abu-abu, artinya link-nya belum lu isi. Tinggal edit baris <b>16: ""</b> dst di code atas.
        </p>
      </div>
    </div>
  );
}
