import { Suspense } from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { CookieConsent } from "@/components/site/cookie-consent";
import { getSiteSettings } from "@/lib/content/queries";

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
    <Suspense fallback={<div className="min-h-screen bg-[#F4F3EF]" />}>
      <SiteShell>{children}</SiteShell>
    </Suspense>
  );
}
