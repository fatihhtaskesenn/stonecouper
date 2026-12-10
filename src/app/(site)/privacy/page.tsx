import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gizlilik Politikası",
  description: "Stone Couper gizlilik ve kişisel veri güvenliği politikası.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24 space-y-6">
      <h1 className="text-3xl font-bold text-[#05192D]">Gizlilik Politikası</h1>
      <p className="text-sm leading-relaxed text-neutral-700">
        STONE COUPER olarak kişisel verilerinizin gizliliğine ve güvenliğine önem veriyoruz. İletişim formları aracılığıyla paylaşılan ad, e-posta, telefon ve proje bilgileri yalnızca talebinizin değerlendirilmesi ve sizinle iletişime geçilmesi amacıyla işlenir.
      </p>
      <p className="text-sm leading-relaxed text-neutral-600">
        Verileriniz üçüncü taraflarla paylaşılmaz, yetkisiz erişime karşı satır bazlı güvenlik politikaları (RLS) ile korunur.
      </p>
    </div>
  );
}
