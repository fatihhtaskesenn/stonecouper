-- ============================================================================
-- STONE COUPER — ÇOKLU YÖNETİCİ (ALT YÖNETİCİ ŞİFRELERİ) TABLOSU
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.admin_access_keys (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  role_note TEXT,
  password_hash TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT true,
  last_login_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

DROP TRIGGER IF EXISTS set_admin_access_keys_updated_at ON public.admin_access_keys;
CREATE TRIGGER set_admin_access_keys_updated_at
  BEFORE UPDATE ON public.admin_access_keys
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

ALTER TABLE public.admin_access_keys ENABLE ROW LEVEL SECURITY;

-- Sadece ana yönetici (Supabase Auth admin) erişebilir; dışarıya tamamen kapalı
DROP POLICY IF EXISTS "Admins can manage admin access keys" ON public.admin_access_keys;
CREATE POLICY "Admins can manage admin access keys" ON public.admin_access_keys
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());
