import type { Metadata } from "next";
import AdScript from "./components/AdScript";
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
        <AdScript />
      </body>
    </html>
  );
}
