-- ============================================================================
-- STONE COUPER — YÖNETİM PANELİ İŞLEM GEÇMİŞİ (AUDIT LOG) TABLOSU
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.admin_activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_name TEXT NOT NULL,
  actor_role TEXT NOT NULL DEFAULT 'manager' CHECK (actor_role IN ('owner', 'manager')),
  action_type TEXT NOT NULL CHECK (action_type IN ('demo', 'project', 'vault', 'message', 'manager', 'login')),
  summary TEXT NOT NULL,
  target_label TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX IF NOT EXISTS idx_admin_activity_logs_created_at
  ON public.admin_activity_logs (created_at DESC);

ALTER TABLE public.admin_activity_logs ENABLE ROW LEVEL SECURITY;

-- Dışarıya tamamen kapalı; sadece ana yönetici / service_role erişebilir
DROP POLICY IF EXISTS "Admins can view activity logs" ON public.admin_activity_logs;
CREATE POLICY "Admins can view activity logs" ON public.admin_activity_logs
  FOR SELECT USING (public.is_admin());

DROP POLICY IF EXISTS "Admins can insert activity logs" ON public.admin_activity_logs;
CREATE POLICY "Admins can insert activity logs" ON public.admin_activity_logs
  FOR INSERT WITH CHECK (public.is_admin());
