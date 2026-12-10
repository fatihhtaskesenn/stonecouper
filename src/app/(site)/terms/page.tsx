import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kullanım Koşulları",
  description: "Stone Couper web sitesi kullanım koşulları.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24 space-y-6">
      <h1 className="text-3xl font-bold text-[#05192D]">Kullanım Koşulları</h1>
      <p className="text-sm leading-relaxed text-neutral-700">
        Bu web sitesinde yer alan tüm içerik, tasarım öğeleri, marka logosu ve yazılım dokümantasyonları STONE COUPER&apos;a aittir. İzinsiz kopyalanması veya ticari amaçla çoğaltılması yasaktır.
      </p>
    </div>
  );
}
