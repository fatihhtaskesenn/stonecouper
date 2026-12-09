import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "STONE COUPER | Dijital Ürün ve Yazılım Mühendisliği",
    template: "%s | STONE COUPER",
  },
  description:
    "Web, mobil ve özel yazılım çözümleriyle fikirlerinizi gerçek, ölçeklenebilir dijital ürünlere dönüştürüyoruz.",
  keywords: [
    "STONE COUPER",
    "yazılım şirketi",
    "web geliştirme",
    "mobil uygulama geliştirme",
    "özel yazılım",
    "dijital ürün stüdyosu",
    "otomasyon",
  ],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: "STONE COUPER",
    title: "STONE COUPER | Dijital Ürün ve Yazılım Mühendisliği",
    description:
      "Web, mobil ve özel yazılım çözümleriyle fikirlerinizi gerçek, ölçeklenebilir dijital ürünlere dönüştürüyoruz.",
    images: [
      {
        url: "/logo/stone-couper-logo.png",
        width: 1200,
        height: 630,
        alt: "STONE COUPER",
      },
    ],
  },
  icons: {
    icon: "/logo/stone-couper-logo.png",
    apple: "/logo/stone-couper-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col bg-[#F4F3EF] text-[#05192D] selection:bg-sky-500/20 selection:text-[#05192D]">
        <div aria-hidden="true" className="ambient-stage">
          <div className="ambient-tone-warm" />
          <div className="ambient-tone-cool" />
          <div className="ambient-wave" />
          <div className="ambient-grain" />
        </div>
        {children}
        <Toaster
          theme="light"
          position="top-right"
          toastOptions={{
            style: {
              background: "#ffffff",
              border: "1px solid rgba(5, 25, 45, 0.12)",
              color: "#05192D",
            },
          }}
        />
      </body>
    </html>
  );
}
