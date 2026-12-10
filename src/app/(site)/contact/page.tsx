import { Suspense } from "react";
import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { getSiteSettings } from "@/lib/content/queries";
import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "@/components/site/contact-form";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "Stone Couper ile iletişime geçin; işletmenize özel web sitesi, e-ticaret, ciro takibi ve yönetim sistemi teklifi alın.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "İletişim | Stone Couper",
    description:
      "İşletmenize özel yazılım ve dijital yönetim sistemleri için Stone Couper ile iletişime geçin.",
    url: "/contact",
  },
};

async function ContactFormLoader({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;
  return <ContactForm defaultService={params.service} />;
}

async function ContactChannels() {
  const settings = await getSiteSettings();
  const email =
    settings.contact_email && settings.contact_email !== "info@stonecouper.com"
      ? settings.contact_email
      : "stonecouper0@gmail.com";
  const instagramUrl =
    settings.social_links?.instagram || "https://www.instagram.com/stonecouper/";
  const serviceArea =
    settings.contact_address && settings.contact_address !== "İstanbul, Türkiye"
      ? settings.contact_address
      : "Türkiye'nin Her Noktasında";

  return (
    <div className="space-y-8">
      <div className="space-y-6">
        {settings.contact_phone ? (
          <a
            href={`tel:${settings.contact_phone.replace(/\s+/g, "")}`}
            className="group flex items-start gap-3.5"
          >
            <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50 to-teal-100 text-emerald-700 shadow-[inset_0_1px_1px_rgba(255,255,255,0.85),0_3px_8px_rgba(5,25,45,0.08)] transition-transform duration-200 group-hover:scale-105">
              <Phone className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-medium text-neutral-500">Telefon</p>
              <p className="mt-0.5 inline-flex items-center gap-1.5 text-base font-semibold text-[#05192D] transition-colors group-hover:text-[#0284C7]">
                {settings.contact_phone}
                <ArrowUpRight className="h-3.5 w-3.5 opacity-40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
              </p>
            </div>
          </a>
        ) : null}

        <a href={`mailto:${email}`} className="group flex items-start gap-3.5">
          <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-200/80 bg-gradient-to-br from-sky-50 to-blue-100 text-[#0284C7] shadow-[inset_0_1px_1px_rgba(255,255,255,0.85),0_3px_8px_rgba(5,25,45,0.08)] transition-transform duration-200 group-hover:scale-105">
            <Mail className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-medium text-neutral-500">E-posta</p>
            <p className="mt-0.5 inline-flex items-center gap-1.5 text-base font-semibold text-[#05192D] transition-colors group-hover:text-[#0284C7]">
              {email}
              <ArrowUpRight className="h-3.5 w-3.5 opacity-40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
            </p>
          </div>
        </a>

        <a
          href={instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="group flex items-start gap-3.5"
        >
          <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-pink-200/80 bg-gradient-to-br from-amber-50 via-pink-50 to-fuchsia-100 text-pink-600 shadow-[inset_0_1px_1px_rgba(255,255,255,0.85),0_3px_8px_rgba(5,25,45,0.08)] transition-transform duration-200 group-hover:scale-105">
            <InstagramIcon className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-medium text-neutral-500">Instagram</p>
            <p className="mt-0.5 inline-flex items-center gap-1.5 text-base font-semibold text-[#05192D] transition-colors group-hover:text-[#0284C7]">
              @stonecouper
              <ArrowUpRight className="h-3.5 w-3.5 opacity-40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
            </p>
          </div>
        </a>

        <div className="flex items-start gap-3.5">
          <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50 to-violet-100 text-indigo-700 shadow-[inset_0_1px_1px_rgba(255,255,255,0.85),0_3px_8px_rgba(5,25,45,0.08)]">
            <MapPin className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-medium text-neutral-500">Hizmet Bölgesi</p>
            <p className="mt-0.5 text-base font-semibold text-[#05192D]">
              {serviceArea}
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-emerald-600/25 bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/70 p-5 shadow-[0_12px_30px_-18px_rgba(5,150,105,0.35)] space-y-2">
        <div className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
            24 Saat İçerisinde Dönüş
          </p>
        </div>
        <p className="text-[15px] font-medium leading-relaxed text-[#05192D]">
          Tüm ürün talepleri ve mesajlarınıza en geç{" "}
          <span className="font-bold text-emerald-700 underline decoration-emerald-500/50 decoration-2 underline-offset-4">
            24 saat içerisinde
          </span>{" "}
          birebir geri dönüş sağlıyoruz.
        </p>
      </div>
    </div>
  );
}

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-16">
      {/* Top Editorial Header: Centered Signature on Mobile, Bold Headline Left + Logo Right on Desktop */}
      <Reveal>
        <div className="flex flex-col items-center text-center gap-2 pb-7 sm:pb-10 border-b border-[#05192D]/12 md:flex-row md:items-center md:justify-between md:text-left md:gap-6">
          <div className="order-2 md:order-1 max-w-xl space-y-2.5 sm:space-y-3">
            <p className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#0284C7]">
              İletişim
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-[1.9rem] sm:text-4xl lg:text-5xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#05192D]">
              Projenizi birlikte şekillendirelim.
            </h1>
            <p className="mx-auto md:mx-0 max-w-md text-[14.5px] sm:text-[15.5px] leading-relaxed text-neutral-600">
              İhtiyacınız olan sektör paketi, mobil uygulama, masaüstü veya web projesi için doğrudan yazın.
            </p>
          </div>

          {/* Clean floating PNG logo — centered above on mobile, right-aligned on desktop */}
          <div className="order-1 md:order-2 w-[230px] -mt-6 -mb-5 sm:w-[300px] md:w-[380px] lg:w-[440px] shrink-0 pointer-events-none select-none md:-my-12 lg:-my-14">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo/stone-couper-logo.png"
              alt="STONE COUPER"
              className="w-full h-auto object-contain"
            />
          </div>
        </div>
      </Reveal>

      {/* Main Content: Form FIRST on mobile, Direct Channels (Left) + Form (Right) on desktop */}
      <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-16 lg:items-start">
        <div className="order-2 lg:order-1 lg:col-span-4">
          <Reveal delay={0.06}>
            <Suspense
              fallback={
                <div className="h-64 animate-pulse rounded-xl bg-white/40" />
              }
            >
              <ContactChannels />
            </Suspense>
          </Reveal>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-8">
          <Reveal delay={0.1}>
            <Suspense
              fallback={
                <div className="h-96 animate-pulse rounded-xl bg-white/40" />
              }
            >
              <ContactFormLoader searchParams={searchParams} />
            </Suspense>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
