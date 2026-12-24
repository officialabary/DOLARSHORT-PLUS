"use client";
import Script from "next/script";
import { usePathname } from "next/navigation";

export default function AdScript() {
  const pathname = usePathname();
  // Kalo lagi di /admin, JANGAN tampilkan iklan sama sekali
  if (pathname?.startsWith("/admin")) return null;

  return (
    <Script id="monetag-popunder" strategy="afterInteractive">
      {`(function(s){s.dataset.zone='12561335',s.src='https://al5sm.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))`}
    </Script>
  );
}
