import { Suspense } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { CookieConsent } from "@/components/site/cookie-consent";
import { JsonLd } from "@/components/seo/json-ld";
import { getSiteSettings } from "@/lib/content/queries";

const SITE_URL = "https://www.stonecouper.com";

const ORGANIZATION_AND_WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Stone Couper",
      alternateName: ["STONE COUPER", "StoneCouper", "Stone Couper Yazılım"],
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo/stone-couper-logo.png`,
      },
      email: "stonecouper0@gmail.com",
      sameAs: ["https://www.instagram.com/stonecouper/"],
      description:
        "İşletmelere özel dijital vitrin, e-ticaret, satış, ciro takibi, ön muhasebe ve yönetim sistemleri geliştiren yazılım ve teknoloji şirketi.",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Stone Couper",
      alternateName: "StoneCouper",
      inLanguage: "tr-TR",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
  ],
};

async function SiteShell({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();

  return (
    <div className="flex min-h-screen flex-col pb-24 lg:pb-0">
      <Suspense fallback={<div className="hidden lg:block lg:h-20" />}>
        <SiteHeader settings={settings} />
      </Suspense>
      <main className="flex-1 pt-2 lg:pt-20">
        <Suspense fallback={<div className="min-h-[60vh]" />}>{children}</Suspense>
      </main>
      <SiteFooter settings={settings} />
      <CookieConsent />
    </div>
  );
}

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={ORGANIZATION_AND_WEBSITE_SCHEMA} />
      <Suspense fallback={<div className="min-h-screen bg-[#F4F3EF]" />}>
        <SiteShell>{children}</SiteShell>
      </Suspense>
    </>
  );
}
