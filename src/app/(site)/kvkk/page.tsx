import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni",
  description:
    "6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında Stone Couper aydınlatma metni.",
  alternates: {
    canonical: "/kvkk",
  },
};

export default function KvkkPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20 space-y-8">
      <div className="space-y-3 border-b border-neutral-950/10 pb-6">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0284C7]">
          6698 Sayılı Kanun
        </span>
        <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold tracking-tight text-[#05192D]">
          KVKK Aydınlatma Metni
        </h1>
        <p className="text-sm text-neutral-500">
          Son güncelleme: 2026 · Veri Sorumlusu: STONE COUPER
        </p>
      </div>

      <div className="space-y-7 text-sm sm:text-[15px] leading-relaxed text-neutral-700">
        <section className="space-y-2">
          <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#05192D]">
            1. Veri Sorumlusu
          </h2>
          <p>
            6698 sayılı Kişisel Verilerin Korunması Kanunu (&ldquo;KVKK&rdquo;) uyarınca kişisel verileriniz, veri sorumlusu sıfatıyla{" "}
            <strong className="text-[#05192D]">STONE COUPER</strong> tarafından aşağıda açıklanan kapsamda hukuka ve dürüstlük kurallarına uygun olarak işlenmektedir.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#05192D]">
            2. İşlenen Kişisel Veriler
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong className="text-[#05192D]">Kimlik Bilgileri:</strong> Ad, soyad.
            </li>
            <li>
              <strong className="text-[#05192D]">İletişim Bilgileri:</strong> Telefon numarası, şehir/konum bilgisi ve paylaşılması halinde e-posta adresi.
            </li>
            <li>
              <strong className="text-[#05192D]">Müşteri İşlem &amp; Talep Bilgileri:</strong> Seçilen sektör/hizmet kategorisi, proje açıklaması, tercih edilen özellikler ve iletişim kayıtları.
            </li>
            <li>
              <strong className="text-[#05192D]">İşlem Güvenliği Verileri:</strong> Çerez tercih kayıtları ve temel teknik oturum verileri.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#05192D]">
            3. Kişisel Verilerin İşlenme Amaçları ve Hukuki Sebepleri
          </h2>
          <p>
            Kişisel verileriniz; ürün ve hizmet taleplerinizin değerlendirilmesi, size özel teklif hazırlanması, en geç 24 saat içinde iletişim kurulması ve sözleşme öncesi süreçlerin yürütülmesi amaçlarıyla; KVKK&apos;nın 5. maddesinin 2. fıkrasında yer alan{" "}
            <em>&ldquo;bir sözleşmenin kurulması veya ifasıyla doğrudan doğruya ilgili olması&rdquo;</em>,{" "}
            <em>&ldquo;veri sorumlusunun meşru menfaatleri için zorunlu olması&rdquo;</em> ve gerekli hallerde{" "}
            <em>&ldquo;açık rızanızın bulunması&rdquo;</em> hukuki sebeplerine dayanılarak işlenmektedir.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#05192D]">
            4. Kişisel Verilerin Toplanma Yöntemi ve Saklama Süresi
          </h2>
          <p>
            Verileriniz web sitemizde yer alan iletişim ve proje başvuru formları ile elektronik ortamda toplanır; yalnızca yetkili kişilerin erişebildiği şifreli ve satır bazlı güvenlik politikalarıyla (RLS) korunan altyapıda saklanır. İşlenme amacı ortadan kalktığında veya yasal saklama süreleri sona erdiğinde veriler silinir, yok edilir veya anonim hale getirilir.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#05192D]">
            5. Kişisel Verilerin Aktarılması
          </h2>
          <p>
            Kişisel verileriniz pazarlama amacıyla üçüncü kişi veya kurumlara satılmaz ve aktarılmaz. Yalnızca sitenin teknik barındırma ve veritabanı altyapısının yürütülmesi için zorunlu olan güvenli bulut hizmet sağlayıcıları ile kanunen yetkili kamu kurumlarının hukuki talepleri kapsamında paylaşılabilir.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#05192D]">
            6. KVKK Madde 11 Kapsamındaki Haklarınız
          </h2>
          <p>KVKK&apos;nın 11. maddesi uyarınca veri sorumlusu olarak bize başvurarak:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme,</li>
            <li>İşlenmişse buna ilişkin bilgi talep etme,</li>
            <li>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
            <li>Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,</li>
            <li>Eksik veya yanlış işlenmişse düzeltilmesini isteme,</li>
            <li>KVKK m.7 kapsamında silinmesini veya yok edilmesini talep etme,</li>
            <li>Kanuna aykırı işlenmesi sebebiyle zarara uğramanız halinde zararın giderilmesini talep etme</li>
          </ul>
          <p className="pt-2">
            haklarına sahipsiniz. Taleplerinizi{" "}
            <a
              href="mailto:stonecouper0@gmail.com"
              className="font-semibold text-[#0284C7] underline underline-offset-2"
            >
              stonecouper0@gmail.com
            </a>{" "}
            adresine e-posta göndererek iletebilirsiniz; başvurularınız en geç 30 gün içinde ücretsiz olarak sonuçlandırılır.
          </p>
        </section>

        <div className="flex flex-wrap gap-4 border-t border-neutral-950/10 pt-6 text-xs font-semibold">
          <Link href="/cerez-politikasi" className="text-[#0284C7] hover:text-[#05192D]">
            Çerez Politikası →
          </Link>
          <Link href="/privacy" className="text-[#0284C7] hover:text-[#05192D]">
            Gizlilik Politikası →
          </Link>
        </div>
      </div>
    </div>
  );
}
