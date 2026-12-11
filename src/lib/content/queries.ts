import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { cacheLife } from "next/cache";
import { getSupabaseEnv, isSupabaseConfigured } from "@/lib/supabase/config";
import type {
  BlogPost,
  PageRecord,
  Product,
  Project,
  Service,
  SiteSettings,
} from "@/types/database";

function createPublicClient() {
  if (!isSupabaseConfigured()) return null;
  const { url, anonKey } = getSupabaseEnv();
  return createSupabaseClient(url, anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  id: "default",
  site_title: "STONE COUPER",
  site_description:
    "Web, mobil ve özel yazılım çözümleriyle fikirlerinizi gerçek, ölçeklenebilir dijital ürünlere dönüştürüyoruz.",
  logo_url: "/logo/stone-couper-logo.png",
  logo_white_url: "/logo/stone-couper-logo-white.png",
  contact_email: "stonecouper0@gmail.com",
  contact_phone: "",
  contact_address: "Türkiye'nin Her Noktasında",
  social_links: {
    github: "",
    linkedin: "",
    x: "",
    instagram: "https://www.instagram.com/stonecouper/",
  },
  footer_text:
    "Modern yazılım mühendisliği, mobil uygulama geliştirme ve dijital ürün stüdyosu.",
  seo_defaults: {
    titleSuffix: " | STONE COUPER",
    ogImage: "/logo/stone-couper-logo-white.png",
  },
  theme_config: {
    accentColor: "#0ea5e9",
    enableAnimations: true,
  },
  created_at: "",
  updated_at: "",
};

export const DEFAULT_SERVICES: Service[] = [
  {
    id: "srv-1",
    title: "Web Development",
    slug: "web-development",
    description:
      "Yüksek performanslı, SEO uyumlu ve ölçeklenebilir modern web uygulamaları ve kurumsal platformlar geliştiriyoruz.",
    content:
      "Next.js, React ve TypeScript ekosistemiyle sıfırdan, güvenli ve sürdürülebilir web mimarileri tasarlıyoruz.",
    icon_name: "Globe",
    benefits: [
      "Server-side rendering ve üstün Core Web Vitals performansı",
      "TypeScript strict mode ile hatasız, bakımı kolay kod tabanı",
      "Güvenli kimlik doğrulama ve rol bazlı yetkilendirme",
      "Responsive ve erişilebilir modern arayüzler",
    ],
    sort_order: 1,
    status: "published",
    published_at: null,
    created_at: "",
    updated_at: "",
  },
  {
    id: "srv-2",
    title: "Mobile Application Development",
    slug: "mobile-application-development",
    description:
      "iOS ve Android platformları için akıcı, native hissiyatlı ve çevrimdışı destekli mobil uygulamalar üretiyoruz.",
    content:
      "Kullanıcı alışkanlıklarına uygun, hızlı ve App Store / Google Play standartlarına tam uyumlu mobil ürünler geliştiriyoruz.",
    icon_name: "Smartphone",
    benefits: [
      "iOS ve Android için optimize edilmiş modern mobil mimari",
      "Anlık bildirim, biyometrik giriş ve güvenli API iletişimi",
      "60fps akıcılıkta mikro etkileşimler ve arayüz tasarımı",
      "Uçtan uca mağaza yayınlama ve sürüm yönetimi",
    ],
    sort_order: 2,
    status: "published",
    published_at: null,
    created_at: "",
    updated_at: "",
  },
  {
    id: "srv-3",
    title: "Custom Software Development",
    slug: "custom-software-development",
    description:
      "İşletmenizin benzersiz operasyonel ihtiyaçlarına tam uyum sağlayan, ölçeklenebilir özel yazılımlar inşa ediyoruz.",
    content:
      "Hazır kalıplara sığmayan iş süreçleriniz için özel veri modelleri, API entegrasyonları ve yönetim panelleri geliştiriyoruz.",
    icon_name: "Code2",
    benefits: [
      "Kuruma özel iş mantığı ve modüler mimari",
      "Yüksek veri güvenliği ve rol bazlı erişim kontrolü",
      "Mevcut ERP/CRM sistemleriyle sorunsuz API köprüleri",
      "Uzun vadeli ölçeklenebilirlik ve teknik dokümantasyon",
    ],
    sort_order: 3,
    status: "published",
    published_at: null,
    created_at: "",
    updated_at: "",
  },
  {
    id: "srv-4",
    title: "UI/UX Design",
    slug: "ui-ux-design",
    description:
      "Marka kimliğinizi yansıtan, kullanıcı odaklı ve dönüşüm oranlarını artıran dijital ürün arayüzleri tasarlıyoruz.",
    content:
      "Araştırma, wireframe, tasarım sistemi (Design System) ve etkileşimli prototip süreçlerini tek çatı altında sunuyoruz.",
    icon_name: "Layers",
    benefits: [
      "Tutarlı ve yeniden kullanılabilir Design System oluşturma",
      "Kullanıcı akışı ve bilgi mimarisi optimizasyonu",
      "Erişilebilirlik (WCAG) ve çoklu ekran uyumu",
      "Geliştirici dostu piksel hassasiyetinde teslim",
    ],
    sort_order: 4,
    status: "published",
    published_at: null,
    created_at: "",
    updated_at: "",
  },
  {
    id: "srv-5",
    title: "Automation & Integration",
    slug: "automation-integration",
    description:
      "Tekrarlayan iş süreçlerini otomatize ederek operasyonel maliyetleri düşürüyor, sistemlerinizi birbirine bağlıyoruz.",
    content:
      "Webhook mimarileri, arka plan görev kuyrukları ve üçüncü parti servis entegrasyonları ile manuel hataları ortadan kaldırıyoruz.",
    icon_name: "Workflow",
    benefits: [
      "Ödeme, fatura, CRM ve bildirim sistemleri entegrasyonu",
      "Zamanlanmış görevler ve olay güdümlü akışlar",
      "Hata izleme, yeniden deneme ve loglama altyapısı",
      "Operasyonel hız ve veri tutarlılığı",
    ],
    sort_order: 5,
    status: "published",
    published_at: null,
    created_at: "",
    updated_at: "",
  },
  {
    id: "srv-6",
    title: "Digital Product Development",
    slug: "digital-product-development",
    description:
      "Fikir aşamasından canlı yayına kadar kendi SaaS veya dijital ürününüzü uçtan uca hayata geçiriyoruz.",
    content:
      "Ürün stratejisi, MVP planlaması, mimari kurulum, büyüme altyapısı ve sürekli iyileştirme döngüleriyle yanınızdayız.",
    icon_name: "Rocket",
    benefits: [
      "Hızlı ve sağlam MVP lansmanı ile pazara çıkış süresini kısaltma",
      "Ölçeklenebilir bulut ve veritabanı altyapısı",
      "Ölçümleme, analitik ve kullanıcı geri bildirim döngüsü",
      "Sürekli bakım, güvenlik yamaları ve özellik geliştirme",
    ],
    sort_order: 6,
    status: "published",
    published_at: null,
    created_at: "",
    updated_at: "",
  },
];

export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife("minutes");
  const supabase = createPublicClient();
  if (!supabase) return DEFAULT_SITE_SETTINGS;

  try {
    const { data } = await supabase
      .from("site_settings")
      .select("*")
      .limit(1)
      .single<SiteSettings>();

    return data ?? DEFAULT_SITE_SETTINGS;
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

export async function getPublishedServices(): Promise<Service[]> {
  "use cache";
  cacheLife("minutes");
  const supabase = createPublicClient();
  if (!supabase) return DEFAULT_SERVICES;

  try {
    const { data } = await supabase
      .from("services")
      .select("*")
      .eq("status", "published")
      .order("sort_order", { ascending: true })
      .returns<Service[]>();

    return data && data.length > 0 ? data : DEFAULT_SERVICES;
  } catch {
    return DEFAULT_SERVICES;
  }
}

export async function getPublishedProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");
  const supabase = createPublicClient();
  if (!supabase) return [];

  try {
    const { data } = await supabase
      .from("products")
      .select("*")
      .eq("status", "published")
      .order("featured", { ascending: false })
      .order("created_at", { ascending: false })
      .returns<Product[]>();

    return data ?? [];
  } catch {
    return [];
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  "use cache";
  cacheLife("minutes");
  const supabase = createPublicClient();
  if (!supabase) return null;

  try {
    const { data } = await supabase
      .from("products")
      .select("*")
      .eq("slug", slug)
      .eq("status", "published")
      .single<Product>();

    return data ?? null;
  } catch {
    return null;
  }
}

export async function getPublishedProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("minutes");
  const supabase = createPublicClient();
  if (!supabase) return [];

  try {
    const { data } = await supabase
      .from("projects")
      .select("*")
      .eq("status", "published")
      .order("featured", { ascending: false })
      .order("created_at", { ascending: false })
      .returns<Project[]>();

    return data ?? [];
  } catch {
    return [];
  }
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  "use cache";
  cacheLife("minutes");
  const supabase = createPublicClient();
  if (!supabase) return null;

  try {
    const { data } = await supabase
      .from("projects")
      .select("*")
      .eq("slug", slug)
      .eq("status", "published")
      .single<Project>();

    return data ?? null;
  } catch {
    return null;
  }
}

export async function getPublishedBlogPosts(): Promise<BlogPost[]> {
  "use cache";
  cacheLife("minutes");
  const supabase = createPublicClient();
  if (!supabase) return [];

  try {
    const { data } = await supabase
      .from("blog_posts")
      .select("*")
      .eq("status", "published")
      .order("published_at", { ascending: false })
      .returns<BlogPost[]>();

    return data ?? [];
  } catch {
    return [];
  }
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  "use cache";
  cacheLife("minutes");
  const supabase = createPublicClient();
  if (!supabase) return null;

  try {
    const { data } = await supabase
      .from("blog_posts")
      .select("*")
      .eq("slug", slug)
      .eq("status", "published")
      .single<BlogPost>();

    return data ?? null;
  } catch {
    return null;
  }
}

export async function getPageBySlug(slug: string): Promise<PageRecord | null> {
  "use cache";
  cacheLife("minutes");
  const supabase = createPublicClient();
  if (!supabase) return null;

  try {
    const { data } = await supabase
      .from("pages")
      .select("*")
      .eq("slug", slug)
      .eq("status", "published")
      .single<PageRecord>();

    return data ?? null;
  } catch {
    return null;
  }
}
