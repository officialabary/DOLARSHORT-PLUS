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
        <Script data-cfasync="false" src="https://bancadeltempoidea.org/14/a867d4e96d5097a19214613e489f38f" strategy="afterInteractive" />
        {/* ADSTERRA NATIVE BANNER */}
        <Script async data-cfasync="false" src="https://bancadeltempoidea.org/21/520174442744d775dcde" strategy="afterInteractive" />
        {/* ADSTERRA POPUNDER - ANTAR EPISODE */}
        <Script data-cfasync="false" src="https://aarerns.org/1/274792a625b8d58c1aa0e3cf88cc/2" strategy="afterInteractive" />
      </body>
    </html>
  );
}
