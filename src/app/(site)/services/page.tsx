import type { Metadata } from "next";
import { ServicesView } from "@/components/site/services-view";

export const metadata: Metadata = {
  title: "İşletmelere Özel Yazılım Ürünleri",
  description:
    "Sadece tanıtım sitesi değil; ciro takibi, ön muhasebe, stok, randevu ve e-ticaret süreçlerinizi tek panelden yöneten sektöre özel dijital işletme sistemleri.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "İşletmelere Özel Yazılım Ürünleri | Stone Couper",
    description:
      "Ciro takibi, ön muhasebe, stok, randevu ve e-ticaret süreçlerinizi tek panelden yöneten sektöre özel yazılım sistemleri.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return <ServicesView />;
}
