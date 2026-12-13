import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

export const metadata: Metadata = {
  title: "DolarShort+",
  description: "Nonton Drama Pendek Gratis",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {/* SOCIAL BAR - Adsterra */}
        <Script strategy="afterInteractive" src="https://bancadeltempoidea.org/14/a867d4e96d5097a19214613e489f38f" />
        {/* NATIVE BANNER - Adsterra */}
        <Script strategy="afterInteractive" src="https://bancadeltempoidea.org/27/520174442744d775dcde" />
        {/* POPUNDER - Adsterra */}
        <Script strategy="afterInteractive" src="https://aererns.org/1/274792a629bd658d1aa08c3cf08cc/2" />
        {children}
      </body>
    </html>
  );
}
