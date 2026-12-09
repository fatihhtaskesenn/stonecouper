import type { Metadata } from "next";
import { ServicesView } from "@/components/site/services-view";

export const metadata: Metadata = {
  title: "Ürünler",
  description:
    "Sadece tanıtım sitesi değil; ciro, ön muhasebe, stok, randevu ve e-ticaret süreçlerinizi tek panelden yöneten sektörel yazılım ürünleri.",
};

export default function ServicesPage() {
  return <ServicesView />;
}
