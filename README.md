# STONE COUPER — Kurumsal Web Platformu & Admin Paneli

STONE COUPER markası için Next.js App Router, TypeScript (Strict Mode), Tailwind CSS, Framer Motion ve Supabase altyapısıyla geliştirilmiş kurumsal web sitesi ve güvenli yönetim paneli.

## Özellikler

- **Kurumsal Web Sitesi (`/`):** Hero, Hizmetler, Yazılım Ürünleri, Projeler, Çalışma Süreci, Teknoloji Yığını, Şirket Yaklaşımı ve İletişim CTA bölümleri.
- **Sayfalar:** `/services`, `/products`, `/products/[slug]`, `/projects`, `/projects/[slug]`, `/about`, `/blog`, `/blog/[slug]`, `/contact`, `/privacy`, `/terms`.
- **Güvenli Admin Paneli (`/admin`):**
  - Supabase Auth + `profiles.role` (`admin` / `editor`) kontrolü (Middleware + Server Component + API Route katmanlarında doğrulama)
  - Dashboard (Gerçek veritabanı sayımları ve son mesajlar)
  - Ürün, Proje, Hizmet, Blog, Sayfa İçeriği, Mesaj ve Genel Ayarlar yönetimi
  - Supabase Storage (`media` bucket) üzerinden görsel yükleme
- **SEO & Performans:** Dinamik `sitemap.xml`, `robots.txt`, Open Graph metadata, `prefers-reduced-motion` desteği.

---

## Windows Üzerinde Kurulum ve Çalıştırma

### 1. Gereksinimler
- **Node.js** 20+ (`node -v` ile doğrulayın)
- **npm** 10+
- Bir **Supabase** projesi

### 2. Bağımlılıkları Yükleyin
Proje dizininde PowerShell veya Terminal açın:
```powershell
npm install
```

### 3. Ortam Değişkenlerini Ayarlayın
`.env.example` dosyasını `.env.local` olarak kopyalayın ve Supabase bilgilerinizi girin:
```powershell
Copy-Item .env.example .env.local
```
`.env.local` içeriği:
```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=https://PROJE-ID.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=SUPABASE_SERVICE_ROLE_KEY
```

### 4. Supabase Veritabanı ve RLS Kurulumu
1. Supabase Dashboard -> **SQL Editor** ekranını açın.
2. İlk olarak `supabase/migrations/001_initial_schema.sql` dosyasının içeriğini çalıştırın (tablolar, trigger'lar, RLS politikaları ve `media` Storage bucket'ı oluşturulur).
3. Ardından `supabase/seed.sql` dosyasını çalıştırarak başlangıç hizmetlerini, sayfa içeriklerini ve site ayarlarını yükleyin.

### 5. Güvenli İlk Admin Kullanıcısını Oluşturma
Güvenlik gereği projede varsayılan şifre veya otomatik admin hesabı tanımlanmaz. İlk yöneticinizi şu adımlarla oluşturun:
1. Supabase Dashboard -> **Authentication -> Users -> Add user** üzerinden e-posta ve güçlü bir şifre ile kullanıcı oluşturun.
2. Oluşturulan kullanıcının `id` (UUID) değerini kopyalayın.
3. Supabase **SQL Editor** üzerinden aşağıdaki sorguyu çalıştırarak kullanıcıya `admin` rolü atayın:
   ```sql
   UPDATE public.profiles
   SET role = 'admin'
   WHERE id = 'BURAYA-KULLANICI-UUID-GELECEK';
   ```
4. Artık `/admin/login` üzerinden bu hesapla giriş yapabilirsiniz.

### 6. Geliştirme Sunucusunu Başlatma
```powershell
npm run dev
```
Tarayıcıdan `http://localhost:3000` adresini açabilirsiniz.

### Diğer Komutlar
- `npm run typecheck`: TypeScript tip kontrolü
- `npm run lint`: ESLint kontrolü
- `npm run build`: Production derlemesi
- `npm run start`: Production sunucusunu başlatma
