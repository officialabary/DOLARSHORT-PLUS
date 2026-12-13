import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

export const metadata: Metadata = {
  title: "DOLARSHORT PLUS",
  description: "Short links, analytics, and publisher tools.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>
        {children}
        {/* ADSTERRA SOCIAL BAR */}
        <Script data-cfasync="false" src="https://bancadeltempoidea.org/14/af867d4e9d65097a19214613e489f38f" strategy="afterInteractive" />
        {/* ADSTERRA NATIVE BANNER */}
        <Script async fetchPriority="high" data-cfasync="false" src="https://bancadeltempoidea.org/21/52017442746d775cdc9dd0c2f1293824" strategy="afterInteractive" />
        {/* ADSTERRA POPUNDER - ANTAR EPISODE */}
        <Script data-cfasync="false" src="https://aarems.org/1/2747924a625b88d58c1aa0e3cf880c72" strategy="afterInteractive" />
      </body>
    </html>
  );
}
