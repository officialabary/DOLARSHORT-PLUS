"use client";

import { useRef, useState, useMemo } from "react";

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
};

const EP_TITLE: Record<number, string> = {
  1: "Kisah Amira, Anak Desa yang Merantau ke Kota",
  2: "Amira Mulai Bekerja di Kota",
  3: "Amira Bertemu Sahabat Baru di Kota",
  4: "Amira Mulai Merasa Nyaman di Kota",
  5: "Amira Dihina Mantan di Tempat Umum",
  6: "Amira Bangkit Setelah Dihina Mantan",
  7: "Amira Mulai Menata Hidup Baru",
  8: "Amira Bertemu Pria Baik Hati",
  9: "Amira dan Cinta Baru yang Tumbuh",
  10: "Amira Mulai Sukses dan Dikenal",
  11: "Amira Bertemu Mantan Lagi",
  12: "Amira Tetap Tenang Walau Dihina",
  13: "Amira Membuktikan Dirinya Berhasil",
  14: "Amira Mulai Hidup Bahagia",
  15: "Amira dan Takdir Baru yang Indah",
};

const ADS = [
  "https://yourdomain.com/iklan1",
  "https://yourdomain.com/iklan2",
  "https://yourdomain.com/iklan3",
];

export default function Page() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [current, setCurrent] = useState(1);
  const [range, setRange] = useState<[number, number]>([1, 14]);
  const [showAd, setShowAd] = useState(false);
  const [pendingEp, setPendingEp] = useState<number | null>(null);

  const eps = useMemo(() => {
    const arr: number[] = [];
    for (let i = range[0]; i <= range[1]; i++) arr.push(i);
    return arr;
  }, [range]);

  const playEp = (n: number) => {
    if (!VIDEOS[n]) return;
    setCurrent(n);
    const idx = Math.floor(Math.random() * ADS.length);
    window.open(ADS[idx], "_blank");
    setTimeout(() => {
      videoRef.current?.play().catch(() => {});
    }, 300);
  };

  const renderButtons = (list: number[], active: number) => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
      {list.map((n) => (
        <button
          key={n}
          onClick={() => playEp(n)}
          style={{
            padding: "8px 14px",
            borderRadius: 999,
            border: "none",
            cursor: "pointer",
            fontWeight: 700,
            background: n === active ? "#22c55e" : "#e5e7eb",
            color: n === active ? "#fff" : "#111",
          }}
        >
          Ep {n}
        </button>
      ))}
    </div>
  );

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
      <h1 style={{ textAlign: "center", fontSize: 22, fontWeight: 800 }}>
        DI HINA MANTAN DI BALAS TAKDIR
      </h1>
      <p style={{ textAlign: "center", color: "#666" }}>
        {EP_TITLE[current]} - Ep {current}
      </p>

      <video
        ref={videoRef}
        src={VIDEOS[current]}
        controls
        playsInline
        preload="auto"
        style={{ width: "100%", borderRadius: 12, background: "#000", aspectRatio: "16/9" }}
      />

      <div style={{ display: "flex", gap: 8, justifyContent: "center", margin: "16px 0" }}>
        <button onClick={() => setRange([1, 14])} style={{ padding: "8px 16px", borderRadius: 999, border: "1px solid #ddd", cursor: "pointer", background: range[0] === 1 ? "#111" : "#fff", color: range[0] === 1 ? "#fff" : "#111" }}>Ep 1-14</button>
        <button onClick={() => setRange([15, 30])} style={{ padding: "8px 16px", borderRadius: 999, border: "1px solid #ddd", cursor: "pointer", background: range[0] === 15 ? "#111" : "#fff", color: range[0] === 15 ? "#fff" : "#111" }}>Ep 15-30</button>
      </div>

      {renderButtons(eps, current)}

      <div style={{ marginTop: 24, background: "#f8f8f8", padding: 16, borderRadius: 12 }}>
        <h3>Semua Episode</h3>
        {renderButtons(Array.from({ length: 15 }, (_, i) => i + 1), current)}
      </div>
    </main>
  );
                     }
