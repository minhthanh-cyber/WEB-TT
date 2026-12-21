-- ============================================================================
-- THANH WIND (WEB-TT) — SUPABASE SCHEMA, TRIGGERS & ROW LEVEL SECURITY (RLS)
-- Hướng A: gắn trực tiếp Supabase Auth + Products + Reviews vào web tĩnh
-- Chạy toàn bộ file này trong Supabase Dashboard → SQL Editor → New query
-- ============================================================================

create extension if not exists pgcrypto;

-- ----------------------------------------------------------------------------
-- 1. CÁC BẢNG DỮ LIỆU CHÍNH
-- ----------------------------------------------------------------------------

-- 1.1 Hồ sơ người dùng (KHÔNG công khai cột email cho anon/client khác)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  display_name text not null default '',
  avatar_url text,
  bio text not null default '',
  role text not null default 'client' check (role in ('client', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 1.2 Sản phẩm (đồng bộ 1-1 với schema thật của data/products.json)
create table if not exists public.products (
  id text primary key,
  name text not null,
  brand text not null,
  series text,
  badge text,
  image text,
  highlights jsonb not null default '[]'::jsonb,
  variants jsonb not null default '[]'::jsonb,
  specs jsonb not null default '{}'::jsonb,
  colors jsonb not null default '[]'::jsonb,
  rating numeric(3, 2),
  sold text,
  price_source text,
  variant_type text,
  variant_label text,
  release_date text,
  meta jsonb not null default '{}'::jsonb,
  is_published boolean not null default true,
  is_legacy boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 1.3 Đánh giá sản phẩm
create table if not exists public.product_reviews (
  id uuid primary key default gen_random_uuid(),
  product_id text not null references public.products (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  author_name text not null,
  rating smallint not null check (rating between 1 and 5),
  comment text not null check (char_length(trim(comment)) between 3 and 2000),
  status text not null default 'published' check (status in ('published', 'hidden')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 1.4 Đánh giá dịch vụ / góp ý website
create table if not exists public.service_reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  author_name text not null,
  category text not null default 'general'
    check (category in ('general', 'ui_ux', 'specs_accuracy', 'price_data', 'feature_request')),
  rating smallint not null check (rating between 1 and 5),
  comment text not null check (char_length(trim(comment)) between 3 and 2000),
  status text not null default 'published' check (status in ('published', 'hidden')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Index tối ưu truy vấn phổ biến
create index if not exists idx_products_published_sort
  on public.products (is_published, sort_order asc, created_at desc);
create index if not exists idx_products_brand
  on public.products (brand);
create index if not exists idx_product_reviews_product_status
  on public.product_reviews (product_id, status, created_at desc);
create index if not exists idx_product_reviews_user
  on public.product_reviews (user_id, created_at desc);
create index if not exists idx_service_reviews_status
  on public.service_reviews (status, created_at desc);
create index if not exists idx_service_reviews_user
  on public.service_reviews (user_id, created_at desc);

-- ----------------------------------------------------------------------------
-- 2. HÀM HỖ TRỢ & TRIGGER BẢO MẬT
-- ----------------------------------------------------------------------------

-- Tự cập nhật updated_at
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

-- Kiểm tra quyền admin an toàn (tránh đệ quy RLS)
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- Trigger tự tạo hồ sơ khi có tài khoản auth.users mới (MẶC ĐỊNH role = 'client')
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_display_name text;
begin
  v_display_name := coalesce(
    nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''),
    nullif(trim(new.raw_user_meta_data ->> 'name'), ''),
    nullif(split_part(coalesce(new.email, ''), '@', 1), ''),
    'Thành viên Thanh Wind'
  );

  insert into public.profiles (id, email, display_name, avatar_url, role)
  values (
    new.id,
    new.email,
    left(v_display_name, 80),
    nullif(trim(coalesce(new.raw_user_meta_data ->> 'avatar_url', '')), ''),
    'client' -- TUYỆT ĐỐI KHÔNG đọc role từ user_metadata để chặn tự nâng quyền
  )
  on conflict (id) do update
    set email = excluded.email,
        avatar_url = coalesce(public.profiles.avatar_url, excluded.avatar_url);

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Trigger chặn client tự đổi profiles.role (chỉ admin / service_role / SQL Editor)
create or replace function public.guard_profile_role_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.role is distinct from old.role then
    if current_user not in ('postgres', 'supabase_admin')
       and coalesce(auth.role(), '') <> 'service_role'
       and not public.is_admin() then
      raise exception 'Không có quyền thay đổi vai trò tài khoản (role).';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_guard_profile_role_change on public.profiles;
create trigger trg_guard_profile_role_change
  before update on public.profiles
  for each row execute function public.guard_profile_role_change();

-- Trigger chặn client tự đổi product_reviews.status / service_reviews.status
-- (vá triệt để lỗi user tự sửa đánh giá từ 'hidden' quay về 'published')
create or replace function public.guard_review_status_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.status is distinct from old.status then
    if current_user not in ('postgres', 'supabase_admin')
       and coalesce(auth.role(), '') <> 'service_role'
       and not public.is_admin() then
      raise exception 'Không có quyền thay đổi trạng thái hiển thị đánh giá.';
    end if;
  end if;
  if new.user_id is distinct from old.user_id then
    if not public.is_admin() then
      raise exception 'Không có quyền thay đổi tác giả đánh giá.';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_guard_product_review_status on public.product_reviews;
create trigger trg_guard_product_review_status
  before update on public.product_reviews
  for each row execute function public.guard_review_status_change();

drop trigger if exists trg_guard_service_review_status on public.service_reviews;
create trigger trg_guard_service_review_status
  before update on public.service_reviews
  for each row execute function public.guard_review_status_change();

-- Trigger updated_at cho 4 bảng
drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

drop trigger if exists trg_products_updated_at on public.products;
create trigger trg_products_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

drop trigger if exists trg_product_reviews_updated_at on public.product_reviews;
create trigger trg_product_reviews_updated_at
  before update on public.product_reviews
  for each row execute function public.set_updated_at();

drop trigger if exists trg_service_reviews_updated_at on public.service_reviews;
create trigger trg_service_reviews_updated_at
  before update on public.service_reviews
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 3. BẬT ROW LEVEL SECURITY (RLS) & POLICIES CHẶT CHẼ
-- ----------------------------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.product_reviews enable row level security;
alter table public.service_reviews enable row level security;

-- Không cho khách (anon) đọc trực tiếp bảng profiles (chống lộ email)
revoke all on public.profiles from anon;

-- View công khai an toàn (CHỈ gồm display_name / avatar_url / bio — KHÔNG có email & role)
create or replace view public.public_profiles
with (security_invoker = false)
as
  select id, display_name, avatar_url, bio, created_at
  from public.profiles;

grant select on public.public_profiles to anon, authenticated;

-- ---- PROFILES POLICIES ----
drop policy if exists "profiles_select_own_or_admin" on public.profiles;
create policy "profiles_select_own_or_admin"
  on public.profiles for select
  to authenticated
  using (auth.uid() = id or public.is_admin());

drop policy if exists "profiles_update_own_no_role_change" on public.profiles;
create policy "profiles_update_own_no_role_change"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (
    auth.uid() = id
    and role = (select p.role from public.profiles p where p.id = auth.uid())
  );

drop policy if exists "profiles_admin_update_all" on public.profiles;
create policy "profiles_admin_update_all"
  on public.profiles for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ---- PRODUCTS POLICIES ----
-- Khách vãng lai & client chỉ xem được sản phẩm đang bật hiển thị (is_published = true)
-- Các máy legacy (Huawei / Sony) đặt is_published = false, is_legacy = true
drop policy if exists "products_select_published" on public.products;
create policy "products_select_published"
  on public.products for select
  to anon, authenticated
  using (is_published = true or public.is_admin());

drop policy if exists "products_admin_insert" on public.products;
create policy "products_admin_insert"
  on public.products for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "products_admin_update" on public.products;
create policy "products_admin_update"
  on public.products for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "products_admin_delete" on public.products;
create policy "products_admin_delete"
  on public.products for delete
  to authenticated
  using (public.is_admin());

-- ---- PRODUCT_REVIEWS POLICIES ----
-- Khách xem được các đánh giá published; tác giả xem được đánh giá của chính mình; admin xem hết
drop policy if exists "product_reviews_select" on public.product_reviews;
create policy "product_reviews_select"
  on public.product_reviews for select
  to anon, authenticated
  using (status = 'published' or auth.uid() = user_id or public.is_admin());

-- Client đăng mới: bắt buộc user_id = auth.uid() và status = 'published'
drop policy if exists "product_reviews_insert_client" on public.product_reviews;
create policy "product_reviews_insert_client"
  on public.product_reviews for insert
  to authenticated
  with check (
    auth.uid() = user_id
    and status = 'published'
    and exists (
      select 1 from public.products p
      where p.id = product_id and p.is_published = true
    )
  );

-- Client chỉ được sửa nội dung khi đánh giá ĐANG 'published' và KHÔNG được đổi sang/từ 'hidden'
drop policy if exists "product_reviews_update_own_published" on public.product_reviews;
create policy "product_reviews_update_own_published"
  on public.product_reviews for update
  to authenticated
  using (auth.uid() = user_id and status = 'published')
  with check (auth.uid() = user_id and status = 'published');

-- Client được xóa đánh giá của chính mình
drop policy if exists "product_reviews_delete_own" on public.product_reviews;
create policy "product_reviews_delete_own"
  on public.product_reviews for delete
  to authenticated
  using (auth.uid() = user_id);

-- Admin toàn quyền quản lý (ẩn/hiện/xóa spam)
drop policy if exists "product_reviews_admin_all" on public.product_reviews;
create policy "product_reviews_admin_all"
  on public.product_reviews for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ---- SERVICE_REVIEWS POLICIES ----
drop policy if exists "service_reviews_select" on public.service_reviews;
create policy "service_reviews_select"
  on public.service_reviews for select
  to anon, authenticated
  using (status = 'published' or auth.uid() = user_id or public.is_admin());

drop policy if exists "service_reviews_insert_client" on public.service_reviews;
create policy "service_reviews_insert_client"
  on public.service_reviews for insert
  to authenticated
  with check (auth.uid() = user_id and status = 'published');

drop policy if exists "service_reviews_update_own_published" on public.service_reviews;
create policy "service_reviews_update_own_published"
  on public.service_reviews for update
  to authenticated
  using (auth.uid() = user_id and status = 'published')
  with check (auth.uid() = user_id and status = 'published');

drop policy if exists "service_reviews_delete_own" on public.service_reviews;
create policy "service_reviews_delete_own"
  on public.service_reviews for delete
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "service_reviews_admin_all" on public.service_reviews;
create policy "service_reviews_admin_all"
  on public.service_reviews for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ----------------------------------------------------------------------------
-- 4. GÁN QUYỀN ADMIN ĐẦU TIÊN (chạy thủ công sau khi bạn đã tự đăng ký 1 tài khoản)
-- ----------------------------------------------------------------------------
-- update public.profiles
-- set role = 'admin'
-- where email = 'email-admin-cua-ban@gmail.com';
