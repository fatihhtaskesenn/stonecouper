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

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.stonecouper.com"
).replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Stone Couper | İşletmelere Özel Yazılım ve Dijital Çözümler",
    template: "%s | Stone Couper",
  },
  description:
    "Stone Couper; işletmelere özel dijital vitrin, e-ticaret, satış, ciro takibi, ön muhasebe ve yönetim sistemleri geliştiren yazılım ve teknoloji şirketidir.",
  applicationName: "Stone Couper",
  authors: [{ name: "Stone Couper", url: SITE_URL }],
  creator: "Stone Couper",
  publisher: "Stone Couper",
  keywords: [
    "Stone Couper",
    "StoneCouper",
    "Stone Couper Yazılım",
    "Stone Couper Teknoloji",
    "Stone Couper Software",
    "işletmelere özel yazılım",
    "işletme yönetim sistemleri",
    "işletmelere özel web sitesi",
    "satış takip sistemi",
    "ciro takip sistemi",
    "ön muhasebe yazılımı",
    "özel yazılım geliştirme",
    "dijital işletme sistemleri",
  ],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: SITE_URL,
    siteName: "Stone Couper",
    title: "Stone Couper | İşletmelere Özel Yazılım ve Dijital Çözümler",
    description:
      "Stone Couper; işletmelere özel dijital vitrin, e-ticaret, satış, ciro takibi, ön muhasebe ve yönetim sistemleri geliştiren yazılım ve teknoloji şirketidir.",
    images: [
      {
        url: "/logo/stone-couper-logo.png",
        width: 1200,
        height: 630,
        alt: "Stone Couper — İşletmelere Özel Yazılım ve Dijital Çözümler",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Stone Couper | İşletmelere Özel Yazılım ve Dijital Çözümler",
    description:
      "İşletmelere özel dijital vitrin, e-ticaret, ciro takibi, ön muhasebe ve yönetim sistemleri.",
    images: ["/logo/stone-couper-logo.png"],
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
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
          <div className="ambient-wave" />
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
