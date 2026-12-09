-- STONE COUPER — Initial Seed Data
-- Run after 001_initial_schema.sql

-- Site Settings
INSERT INTO public.site_settings (
  site_title,
  site_description,
  logo_url,
  logo_white_url,
  contact_email,
  contact_address,
  footer_text
)
SELECT
  'STONE COUPER',
  'Web, mobil ve özel yazılım çözümleriyle fikirlerinizi gerçek, ölçeklenebilir dijital ürünlere dönüştürüyoruz.',
  '/logo/stone-couper-logo.png',
  '/logo/stone-couper-logo-white.png',
  'info@stonecouper.com',
  'İstanbul, Türkiye',
  'Modern yazılım mühendisliği, mobil uygulama geliştirme ve dijital ürün stüdyosu.'
WHERE NOT EXISTS (SELECT 1 FROM public.site_settings);

-- Core Services
INSERT INTO public.services (title, slug, description, content, icon_name, benefits, sort_order, status, published_at)
VALUES
  (
    'Web Development',
    'web-development',
    'Yüksek performanslı, SEO uyumlu ve ölçeklenebilir modern web uygulamaları ve kurumsal platformlar geliştiriyoruz.',
    'Next.js, React ve TypeScript ekosistemiyle sıfırdan, güvenli ve sürdürülebilir web mimarileri tasarlıyoruz.',
    'Globe',
    '["Server-side rendering ve üstün Core Web Vitals performansı","TypeScript strict mode ile hatasız, bakımı kolay kod tabanı","Güvenli kimlik doğrulama ve rol bazlı yetkilendirme","Responsive ve erişilebilir modern arayüzler"]'::jsonb,
    1,
    'published',
    timezone('utc', now())
  ),
  (
    'Mobile Application Development',
    'mobile-application-development',
    'iOS ve Android platformları için akıcı, native hissiyatlı ve çevrimdışı destekli mobil uygulamalar üretiyoruz.',
    'Kullanıcı alışkanlıklarına uygun, hızlı ve App Store / Google Play standartlarına tam uyumlu mobil ürünler geliştiriyoruz.',
    'Smartphone',
    '["iOS ve Android için tek veya native mimari seçenekleri","Anlık bildirim, biyometrik giriş ve güvenli API iletişimi","60fps akıcılıkta mikro etkileşimler ve arayüz tasarımı","Uçtan uca mağaza yayınlama ve sürüm yönetimi"]'::jsonb,
    2,
    'published',
    timezone('utc', now())
  ),
  (
    'Custom Software Development',
    'custom-software-development',
    'İşletmenizin benzersiz operasyonel ihtiyaçlarına tam uyum sağlayan, ölçeklenebilir özel yazılımlar inşa ediyoruz.',
    'Hazır kalıplara sığmayan iş süreçleriniz için özel veri modelleri, API entegrasyonları ve yönetim panelleri geliştiriyoruz.',
    'Code2',
    '["Kuruma özel iş mantığı ve modüler mikroservis/monolit mimari","Yüksek veri güvenliği ve rol bazlı erişim kontrolü","Mevcut ERP/CRM sistemleriyle sorunsuz API köprüleri","Uzun vadeli ölçeklenebilirlik ve teknik dokümantasyon"]'::jsonb,
    3,
    'published',
    timezone('utc', now())
  ),
  (
    'UI/UX Design',
    'ui-ux-design',
    'Marka kimliğinizi yansıtan, kullanıcı odaklı ve dönüşüm oranlarını artıran dijital ürün arayüzleri tasarlıyoruz.',
    'Araştırma, wireframe, tasarım sistemi (Design System) ve etkileşimli prototip süreçlerini tek çatı altında sunuyoruz.',
    'Layers',
    '["Tutarlı ve yeniden kullanılabilir Design System oluşturma","Kullanıcı akışı (User Flow) ve bilgi mimarisi optimizasyonu","Erişilebilirlik (WCAG) ve çoklu ekran uyumu","Geliştirici dostu piksel hassasiyetinde teslim"]'::jsonb,
    4,
    'published',
    timezone('utc', now())
  ),
  (
    'Automation & Integration',
    'automation-integration',
    'Tekrarlayan iş süreçlerini otomatize ederek operasyonel maliyetleri düşürüyor, sistemlerinizi birbirine bağlıyoruz.',
    'Webhook mimarileri, arka plan görev kuyrukları ve üçüncü parti servis entegrasyonları ile manuel hataları ortadan kaldırıyoruz.',
    'Workflow',
    '["Ödeme, fatura, CRM ve bildirim sistemleri entegrasyonu","Zamanlanmış görevler ve olay güdümlü (event-driven) akışlar","Hata izleme, yeniden deneme ve loglama altyapısı","Operasyonel hız ve veri tutarlılığı"]'::jsonb,
    5,
    'published',
    timezone('utc', now())
  ),
  (
    'Digital Product Development',
    'digital-product-development',
    'Fikir aşamasından canlı yayına kadar kendi SaaS veya dijital ürününüzü uçtan uca hayata geçiriyoruz.',
    'Ürün stratejisi, MVP planlaması, mimari kurulum, büyüme altyapısı ve sürekli iyileştirme döngüleriyle yanınızdayız.',
    'Rocket',
    '["Hızlı ve sağlam MVP lansmanı ile pazara çıkış süresini kısaltma","Ölçeklenebilir bulut ve veritabanı altyapısı","Ölçümleme, analitik ve kullanıcı geri bildirim döngüsü","Sürekli bakım, güvenlik yamaları ve özellik geliştirme"]'::jsonb,
    6,
    'published',
    timezone('utc', now())
  )
ON CONFLICT (slug) DO NOTHING;

-- Pages Content
INSERT INTO public.pages (slug, title, description, content, status)
VALUES
  (
    'home',
    'Ana Sayfa',
    'STONE COUPER Ana Sayfa İçerikleri',
    '{
      "heroBadge": "Dijital Ürün & Yazılım Mühendisliği",
      "heroTitle": "Fikirleri dijital ürünlere dönüştürüyoruz.",
      "heroSubtitle": "Web, mobil ve özel yazılım çözümleriyle fikirlerinizi gerçek, ölçeklenebilir dijital ürünlere dönüştürüyoruz.",
      "heroPrimaryCta": "Projeni Konuşalım",
      "heroSecondaryCta": "Ürünlerimizi Keşfet",
      "ctaTitle": "Bir sonraki dijital ürününüzü birlikte inşa edelim.",
      "ctaDescription": "Web uygulaması, mobil ürün veya kurumsal otomasyon ihtiyacınız için teknik ekibimizle doğrudan iletişime geçin."
    }'::jsonb,
    'published'
  ),
  (
    'about',
    'Hakkımızda',
    'STONE COUPER yaklaşımı, vizyonu ve teknoloji anlayışı.',
    '{
      "vision": "Türkiye ve küresel ölçekte, mühendislik kalitesi ve tasarım estetiğiyle fark yaratan sürdürülebilir yazılım ürünleri üretmek.",
      "mission": "Karmaşık iş problemlerini sade, hızlı, güvenli ve uzun ömürlü dijital ürünlere dönüştürerek iş ortaklarımıza gerçek teknolojik değer sağlamak.",
      "approach": "Her projeyi yalnızca kod yazılan bir iş olarak değil; mimari, kullanıcı deneyimi, güvenlik ve performansın bir bütün olduğu bir ürün geliştirme süreci olarak ele alıyoruz."
    }'::jsonb,
    'published'
  )
ON CONFLICT (slug) DO NOTHING;
