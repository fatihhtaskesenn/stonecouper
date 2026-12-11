-- ============================================================================
-- STONE COUPER — SUPABASE VERİTABANI KURULUM SCRIPTI (TEK SEFERDE ÇALIŞTIRIN)
-- ============================================================================
-- İçerik:
--   1. profiles            (Admin girişi ve yetki kontrolü)
--   2. products            (35 Meslek Grubu ve Demo Linkleri)
--   3. projects            (Yaptığımız İşler — PC & Telefon Vitrin Projeleri)
--   4. contact_messages    (Gelen Talepler — İletişim & Proje Başlat Formları)
--   5. system_credentials  (Sistem Şifreleri — Yalnızca Admin Erişimli Kasa)
--   6. Storage Bucket      ('media' — Proje görselleri için 10MB)
--   7. RLS Politikaları    (Güvenlik kuralları)
--   8. Başlangıç Verileri  (35 Meslek Grubu + 2 Mevcut Referans Proje)
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Otomatik updated_at fonksiyonu
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = timezone('utc', now());
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- 1. PROFILES (Yönetici Yetkilendirme)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT,
  avatar_url TEXT,
  role TEXT NOT NULL DEFAULT 'viewer' CHECK (role IN ('admin', 'editor', 'viewer')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

DROP TRIGGER IF EXISTS set_profiles_updated_at ON public.profiles;
CREATE TRIGGER set_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role IN ('admin', 'editor')
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    'viewer'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================================================
-- 2. PRODUCTS (35 Meslek Grubu & Demo Linkleri)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  short_description TEXT NOT NULL,
  content TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'Sektör Sistemi',
  product_status TEXT NOT NULL DEFAULT 'live' CHECK (product_status IN ('live', 'developing', 'coming_soon')),
  image_url TEXT,
  features JSONB NOT NULL DEFAULT '[]'::jsonb,
  tech_stack JSONB NOT NULL DEFAULT '[]'::jsonb,
  used_by JSONB NOT NULL DEFAULT '[]'::jsonb,
  external_url TEXT,
  seo_title TEXT,
  seo_description TEXT,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published')),
  featured BOOLEAN NOT NULL DEFAULT false,
  published_at TIMESTAMPTZ DEFAULT timezone('utc', now()),
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

DROP TRIGGER IF EXISTS set_products_updated_at ON public.products;
CREATE TRIGGER set_products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ============================================================================
-- 3. PROJECTS (Yaptığımız İşler — PC & Telefon Çift Ekranlı Referanslar)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  short_description TEXT NOT NULL,
  content TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'Web Uygulaması',
  image_url TEXT,
  technologies JSONB NOT NULL DEFAULT '[]'::jsonb,
  project_url TEXT,
  seo_title TEXT,
  seo_description TEXT,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published')),
  featured BOOLEAN NOT NULL DEFAULT false,
  published_at TIMESTAMPTZ DEFAULT timezone('utc', now()),
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

DROP TRIGGER IF EXISTS set_projects_updated_at ON public.projects;
CREATE TRIGGER set_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ============================================================================
-- 4. CONTACT_MESSAGES (Gelen Talepler — İletişim & Proje Başlat Formları)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '-',
  phone TEXT,
  company TEXT,
  service_interest TEXT NOT NULL,
  budget TEXT,
  message TEXT NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT false,
  is_replied BOOLEAN NOT NULL DEFAULT false,
  admin_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

DROP TRIGGER IF EXISTS set_contact_messages_updated_at ON public.contact_messages;
CREATE TRIGGER set_contact_messages_updated_at
  BEFORE UPDATE ON public.contact_messages
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ============================================================================
-- 5. SYSTEM_CREDENTIALS (Sistem Şifreleri — Müşteri Hesap/Şifre Kasası)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.system_credentials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_name TEXT NOT NULL,
  service_name TEXT NOT NULL,
  username TEXT NOT NULL,
  password TEXT NOT NULL,
  login_url TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

DROP TRIGGER IF EXISTS set_system_credentials_updated_at ON public.system_credentials;
CREATE TRIGGER set_system_credentials_updated_at
  BEFORE UPDATE ON public.system_credentials
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE INDEX IF NOT EXISTS idx_system_credentials_client
  ON public.system_credentials (client_name);

-- ============================================================================
-- 6. ROW LEVEL SECURITY (RLS) POLİTİKALARI
-- ============================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.system_credentials ENABLE ROW LEVEL SECURITY;

-- Profiles
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

DROP POLICY IF EXISTS "Admins can manage profiles" ON public.profiles;
CREATE POLICY "Admins can manage profiles" ON public.profiles
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- Products (Herkes yayınlananları okur, sadece admin yönetir)
DROP POLICY IF EXISTS "Public can view published products" ON public.products;
CREATE POLICY "Public can view published products" ON public.products
  FOR SELECT USING (status = 'published');

DROP POLICY IF EXISTS "Admins can manage products" ON public.products;
CREATE POLICY "Admins can manage products" ON public.products
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- Projects (Herkes yayınlananları okur, sadece admin yönetir)
DROP POLICY IF EXISTS "Public can view published projects" ON public.projects;
CREATE POLICY "Public can view published projects" ON public.projects
  FOR SELECT USING (status = 'published');

DROP POLICY IF EXISTS "Admins can manage projects" ON public.projects;
CREATE POLICY "Admins can manage projects" ON public.projects
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- Contact Messages (Herkes form gönderebilir, sadece admin okuyup yönetebilir)
DROP POLICY IF EXISTS "Public can submit contact messages" ON public.contact_messages;
CREATE POLICY "Public can submit contact messages" ON public.contact_messages
  FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Admins can manage contact messages" ON public.contact_messages;
CREATE POLICY "Admins can manage contact messages" ON public.contact_messages
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- System Credentials (TAMAMEN GİZLİ — Sadece admin okuyabilir ve yönetebilir)
DROP POLICY IF EXISTS "Admins can manage system credentials" ON public.system_credentials;
CREATE POLICY "Admins can manage system credentials" ON public.system_credentials
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- ============================================================================
-- 7. STORAGE BUCKET ('media' — Proje PC/Telefon Görselleri)
-- ============================================================================
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'media',
  'media',
  true,
  10485760,
  ARRAY['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml']
)
ON CONFLICT (id) DO UPDATE SET
  public = true,
  file_size_limit = 10485760,
  allowed_mime_types = ARRAY['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'];

DROP POLICY IF EXISTS "Public can view media" ON storage.objects;
CREATE POLICY "Public can view media" ON storage.objects
  FOR SELECT USING (bucket_id = 'media');

DROP POLICY IF EXISTS "Admins can upload media" ON storage.objects;
CREATE POLICY "Admins can upload media" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'media' AND public.is_admin());

DROP POLICY IF EXISTS "Admins can update media" ON storage.objects;
CREATE POLICY "Admins can update media" ON storage.objects
  FOR UPDATE USING (bucket_id = 'media' AND public.is_admin());

DROP POLICY IF EXISTS "Admins can delete media" ON storage.objects;
CREATE POLICY "Admins can delete media" ON storage.objects
  FOR DELETE USING (bucket_id = 'media' AND public.is_admin());

-- ============================================================================
-- 8. BAŞLANGIÇ VERİLERİ — 35 MESLEK GRUBU (PRODUCTS)
-- ============================================================================
INSERT INTO public.products (name, slug, short_description, content, category, product_status, external_url, status, featured)
VALUES
  ('Giyim Mağazaları Sistemi', 'giyim', 'Giyim mağazaları için e-ticaret, Trendyol/Hepsiburada pazaryeri senkronizasyonu, beden-renk stoğu ve ciro muhasebesi sistemi.', '', 'Sektör Sistemi', 'live', '/services/giyim', 'published', true),
  ('Abiyeciler & Gelinlikçiler Sistemi', 'abiyeci-gelinlik', 'Modaevleri, abiyeciler ve gelinlikçiler için VIP prova takvimi, özel dikim/kiralama takibi ve kapora-ciro yönetim sistemi.', '', 'Sektör Sistemi', 'live', '/services/abiyeci-gelinlik', 'published', true),
  ('Kuaförler Sistemi', 'kuaforler', 'Kuaför ve berber salonları için kurumsal vitrin, personel seçmeli online randevu, prim ve günlük kasa ciro sistemi.', '', 'Sektör Sistemi', 'live', '/services/kuaforler', 'published', true),
  ('Diş Hekimleri & Klinikler Sistemi', 'dis-hekimi', 'Diş klinikleri için kurumsal vitrin, hekim/ünit randevu takvimi, hasta kartı ve taksitli cari-ciro yönetim sistemi.', '', 'Sektör Sistemi', 'live', '/services/dis-hekimi', 'published', true),
  ('Güzellik Salonları Sistemi', 'guzellik-salonlari', 'Güzellik merkezleri için cihaz/oda randevusu, seans/paket takibi, ürün stoğu ve salon ciro muhasebesi sistemi.', '', 'Sektör Sistemi', 'live', '/services/guzellik-salonlari', 'published', false),
  ('Psikologlar & Danışmanlık Sistemi', 'psikologlar', 'Psikolog ve danışmanlık merkezleri için online seans randevusu, şifreli danışan notları ve seans cari yönetim sistemi.', '', 'Sektör Sistemi', 'live', '/services/psikologlar', 'published', false),
  ('Çiçekçiler Sistemi', 'cicekciler', 'Çiçekçiler için komisyonsuz online sipariş, kurye teslimat saati planlaması, canlı çiçek stoğu ve kasa ciro sistemi.', '', 'Sektör Sistemi', 'live', '/services/cicekciler', 'published', false),
  ('Kafeler Sistemi', 'kafeler', 'Kafeler için dijital QR menü, masa/adisyon takibi, reçete bazlı stok düşümü ve günlük kasa-ciro yönetim sistemi.', '', 'Sektör Sistemi', 'live', '/services/kafeler', 'published', false),
  ('Restoranlar & Yemekçiler Sistemi', 'yemekciler', 'Restoran ve yemekçiler için kendi sitenizden paket sipariş, yemek platformları entegrasyonu, mutfak ekranı ve kasa muhasebesi.', '', 'Sektör Sistemi', 'live', '/services/yemekciler', 'published', false),
  ('Kitapçılar & Kırtasiyeler Sistemi', 'kitapcilar', 'Kitapçı ve kırtasiyeler için ISBN/barkodlu e-ticaret, pazaryeri entegrasyonu, yayınevi cari ve ciro yönetim sistemi.', '', 'Sektör Sistemi', 'live', '/services/kitapcilar', 'published', false),
  ('Emlakçılar & Gayrimenkul Sistemi', 'emlakcilar', 'Emlak ofisleri için haritalı portföy vitrini, müşteri/talep eşleştirme, danışman paylaşımı ve komisyon muhasebesi.', '', 'Sektör Sistemi', 'live', '/services/emlakcilar', 'published', false),
  ('Dershaneler & Eğitim Kurumları Sistemi', 'dershaneler', 'Dershaneler ve eğitim kurumları için kurumsal site, öğrenci/veli takip portalı, yoklama/sınav analizi ve taksit-ciro muhasebesi.', '', 'Sektör Sistemi', 'live', 'https://dershane-umber.vercel.app/', 'published', false),
  ('Oto Galeriler & Rent a Car Sistemi', 'oto-galeri', 'Oto galeriler ve rent a car işletmeleri için ekspertizli araç vitrini, kiralama takvimi ve araç bazlı net kâr-zarar sistemi.', '', 'Sektör Sistemi', 'live', '/services/oto-galeri', 'published', false),
  ('Veteriner Klinikleri Sistemi', 'veteriner', 'Veteriner klinikleri için otomatik aşı hatırlatma, pet kimlik arşivi, petshop e-ticaret ve birleşik klinik ciro sistemi.', '', 'Sektör Sistemi', 'live', '/services/veteriner', 'published', false),
  ('Spor & Pilates Stüdyoları Sistemi', 'spor-salonlari', 'Spor ve pilates stüdyoları için kontenjanlı ders rezervasyonu, QR giriş, üyelik takibi ve abonelik ciro yönetim sistemi.', '', 'Sektör Sistemi', 'live', '/services/spor-salonlari', 'published', false),
  ('Teknisyenler & Teknik Servisler Sistemi', 'teknisyenler', 'Teknik servisler için online arıza kaydı ve durum sorgulama, saha iş emri, yedek parça stoğu ve servis ciro muhasebesi.', '', 'Sektör Sistemi', 'live', '/services/teknisyenler', 'published', false),
  ('Beyaz Eşya Satıcıları Sistemi', 'beyaz-esya', 'Beyaz eşya bayileri için katalog/e-ticaret, pazaryeri senkronizasyonu, seri no/garanti takibi ve taksitli cari-ciro sistemi.', '', 'Sektör Sistemi', 'live', '/services/beyaz-esya', 'published', false),
  ('Mobilyacılar & Mobilya Mağazaları Sistemi', 'mobilyacilar', 'Mobilya mağazaları için kumaş/ölçü varyantlı dijital showroom, atölye üretim/teslimat takvimi ve kapora-senet muhasebesi.', '', 'Sektör Sistemi', 'live', '/services/mobilyacilar', 'published', false),
  ('Avukatlar & Hukuk Büroları Sistemi', 'avukatlar', 'Hukuk büroları için kurumsal vitrin, dava/icra dosya arşivi, duruşma takvimi, vekalet ücreti ve büro cari yönetim sistemi.', '', 'Sektör Sistemi', 'live', '/services/avukatlar', 'published', false),
  ('Halıcılar & Halı Yıkama Sistemi', 'halicilar', 'Halı mağazaları ve halı yıkama tesisleri için metrekare/desen vitrini, adresten alım-teslimat rota takibi ve kasa-ciro muhasebesi.', '', 'Sektör Sistemi', 'live', '/services/halicilar', 'published', false),
  ('Pastaneler & Fırınlar Sistemi', 'pastaneler', 'Pastane ve fırınlar için özel tasarım pasta siparişi, vitrin/QR menü, günlük imalat reçete stoğu ve kasa-ciro yönetim sistemi.', '', 'Sektör Sistemi', 'live', '/services/pastaneler', 'published', false),
  ('Kuyumcular & Mücevherat Sistemi', 'kuyumcular', 'Kuyumcu ve mücevher mağazaları için yüksek çözünürlüklü koleksiyon vitrini, gram/ayar barkod stoğu ve anlık kur bazlı ciro muhasebesi.', '', 'Sektör Sistemi', 'live', '/services/kuyumcular', 'published', false),
  ('Optikçiler & Gözlük Mağazaları Sistemi', 'optikciler', 'Optik mağazaları için çerçeve/lens vitrini, müşteri reçete arşivi, atölye cam montaj takibi ve SGK/cari ciro yönetim sistemi.', '', 'Sektör Sistemi', 'live', '/services/optikciler', 'published', false),
  ('Eczaneler & Dermokozmetik Sistemi', 'eczaneler', 'Eczaneler için dermokozmetik/takviye ürün vitrini, SKT ve kritik stok uyarıları, danışmanlık randevusu ve günlük kasa-ciro sistemi.', '', 'Sektör Sistemi', 'live', '/services/eczaneler', 'published', false),
  ('Diyetisyenler & Beslenme Klinikleri Sistemi', 'diyetisyenler', 'Diyetisyenler için online seans randevusu, danışan ölçüm/diyet listesi portalı, paket takibi ve klinik ciro muhasebesi.', '', 'Sektör Sistemi', 'live', '/services/diyetisyenler', 'published', false),
  ('Fizyoterapistler & Rehabilitasyon Sistemi', 'fizyoterapistler', 'Fizyoterapi merkezleri için uzman/oda randevu takvimi, seans paket takibi, egzersiz programı ve klinik ciro yönetim sistemi.', '', 'Sektör Sistemi', 'live', '/services/fizyoterapistler', 'published', false),
  ('Fotoğrafçılar & Prodüksiyon Sistemi', 'fotografcilar', 'Fotoğraf ve video stüdyoları için portfolyo vitrini, çekim tarih rezervasyonu, şifreli müşteri galeri teslimi ve kapora-ciro takibi.', '', 'Sektör Sistemi', 'live', '/services/fotografcilar', 'published', false),
  ('Oteller, Pansiyonlar & Butik Konaklama Sistemi', 'oteller', 'Otel ve butik konaklama tesisleri için komisyonsuz direkt oda rezervasyonu, doluluk/housekeeping takvimi ve konaklama ciro muhasebesi.', '', 'Sektör Sistemi', 'live', '/services/oteller', 'published', false),
  ('İnşaat, Mimarlık & İç Mimarlık Sistemi', 'mimarlik-insaat', 'Mimarlık ve inşaat firmaları için proje portfolyo vitrini, şantiye/hakediş takibi, taşeron cari hesapları ve proje kârlılık muhasebesi.', '', 'Sektör Sistemi', 'live', '/services/mimarlik-insaat', 'published', false),
  ('Kuru Temizleme & Terziler Sistemi', 'kuru-temizleme', 'Kuru temizleme ve terzi atölyeleri için adresten alım-teslimat siparişi, askı/fiş barkod takibi, SMS bildirim ve günlük kasa cirosu.', '', 'Sektör Sistemi', 'live', '/services/kuru-temizleme', 'published', false),
  ('Oto Yıkama, Detailing & Lastikçiler Sistemi', 'oto-yikama', 'Oto yıkama ve detailing merkezleri için online paket/saat randevusu, plaka bazlı işlem geçmişi, lastik oteli ve kasa-ciro sistemi.', '', 'Sektör Sistemi', 'live', '/services/oto-yikama', 'published', false),
  ('Perdeciler & Ev Tekstili Sistemi', 'perdeciler', 'Perde ve ev tekstili mağazaları için kumaş/model showroomu, ölçü-keşif randevusu, dikim atölyesi/montaj takibi ve kapora muhasebesi.', '', 'Sektör Sistemi', 'live', '/services/perdeciler', 'published', false),
  ('Sürücü Kursları & Özel Kreşler Sistemi', 'surucu-kres', 'Sürücü kursları ve özel kreşler için online ön kayıt, ders/direksiyon veya günlük gelişim takibi, veli bilgilendirme ve taksit muhasebesi.', '', 'Sektör Sistemi', 'live', '/services/surucu-kres', 'published', false),
  ('Organizasyon & Düğün Salonları Sistemi', 'organizasyon', 'Düğün salonları ve organizasyon firmaları için tarih müsaitlik takvimi, paket/salon vitrini, ekipman planlama ve kapora-taksit cirosu.', '', 'Sektör Sistemi', 'live', '/services/organizasyon', 'published', false),
  ('Nakliye & Evden Eve Taşımacılık Sistemi', 'nakliye', 'Nakliye firmaları için online fiyat/ekspertiz talebi, araç ve ekip sefer takvimi, yakıt/masraf giderleri ve sefer bazlı ciro muhasebesi.', '', 'Sektör Sistemi', 'live', '/services/nakliye', 'published', false)
ON CONFLICT (slug) DO NOTHING;

-- ============================================================================
-- 9. BAŞLANGIÇ VERİLERİ — MEVCUT REFERANS PROJELER (PROJECTS)
-- ============================================================================
INSERT INTO public.projects (title, slug, short_description, content, category, image_url, technologies, project_url, status, featured)
VALUES
  (
    'Arda Ressmi Erkek Kuaförü',
    'arda-ressmi-erkek-kuaforu',
    'Markaya özel kurumsal vitrin tasarımı, online randevu sistemi, günlük/aylık ciro takibi ve kişiye özel yönetim paneliyle uçtan uca geliştirilen web ve mobil uyumlu dijital platform.',
    'PHONE_IMAGE: /images/showcase/astel.webp',
    'Kuaförler',
    '/images/showcase/aspc.webp',
    '["Kurumsal Vitrin", "Randevu Sistemi", "Ciro Takibi", "Özel Yönetim Paneli"]'::jsonb,
    'https://www.ardaressmi.com',
    'published',
    true
  ),
  (
    'Mustafa Kemal Hair Studio',
    'mustafa-kemal-hair-studio',
    'Salon deneyimini dijitale taşıyan modern vitrin, personel seçmeli online randevu takvimi, hizmet kataloğu ve anlık kasa/ciro yönetim altyapısı.',
    'PHONE_IMAGE: /images/showcase/mktel.webp',
    'Kuaförler',
    '/images/showcase/mkpc.webp',
    '["Kurumsal Vitrin", "Online Randevu", "Personel Takvimi", "Ciro Yönetimi"]'::jsonb,
    'https://www.mustafakemalhairstudio.com',
    'published',
    true
  )
ON CONFLICT (slug) DO NOTHING;
