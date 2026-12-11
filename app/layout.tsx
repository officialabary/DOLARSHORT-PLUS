import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DOLARSHORT PLUS",
  description: "Short links, analytics, and publisher tools.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
