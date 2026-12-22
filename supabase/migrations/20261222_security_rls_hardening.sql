-- Security Hardening: Bat RLS toan bo bang public & khoa quyen ghi/DDL cua anon
-- Project Supabase: iwzobythpyrpamrvvgle
-- An toan chay nhieu lan (idempotent), khong xoa policy doc san pham cong khai hien co

DO $tw_rls$
DECLARE
  r record;
BEGIN
  FOR r IN
    SELECT tablename
    FROM pg_tables
    WHERE schemaname = 'public'
  LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', r.tablename);
    EXECUTE format('REVOKE TRUNCATE, REFERENCES, TRIGGER ON TABLE public.%I FROM anon, authenticated', r.tablename);

    IF r.tablename IN (
      'products', 'profiles', 'product_reviews', 'site_reviews',
      'service_reviews', 'reviews', 'settings', 'admin_users', 'audit_logs'
    ) THEN
      EXECUTE format('REVOKE INSERT, UPDATE, DELETE ON TABLE public.%I FROM anon', r.tablename);
    END IF;
  END LOOP;
END $tw_rls$;

-- Kiem tra trang thai RLS sau khi chay (tat ca nen bao rowsecurity = true)
SELECT tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY tablename;

-- Kiem tra danh sach policy hien co (luu y: bang profiles khong nen cho anon SELECT voi qual = true)
SELECT tablename, policyname, cmd, roles, qual
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, policyname;
