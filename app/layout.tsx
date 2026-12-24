import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "AZKAFAR.TV",
  description: "Nonton Drama Pendek - AZKAFAR.TV",
  manifest: "/manifest.json",
  themeColor: "#0a0a12",
  icons: {
    icon: "/icon-192.png",
    apple: "/icon-192.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        {children}
        <Script id="monetag-popunder" strategy="afterInteractive">
          {`(function(s){s.dataset.zone='12561335',s.src='https://al5sm.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))`}
        </Script>
      </body>
    </html>
  );
}
