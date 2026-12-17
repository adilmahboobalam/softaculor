-- ============================================================================
-- Softaculor Partner Earning & Commission Management System
-- Complete Database Schema, RLS Policies, Atomic Financial RPCs & Triggers
-- ============================================================================

-- Extensions
create extension if not exists pgcrypto;

-- Sequences for human-readable unique codes
create sequence if not exists public.partner_code_seq start 1001;
create sequence if not exists public.project_code_seq start 1001;
create sequence if not exists public.withdrawal_code_seq start 1001;

-- ============================================================================
-- 1. POLICY VERSIONS (Privacy Policy & Terms Versions)
-- ============================================================================
create table if not exists public.policy_versions (
  id uuid primary key default gen_random_uuid(),
  policy_type text not null check (policy_type in ('privacy_policy', 'terms_and_conditions')),
  version text not null,
  title text not null,
  summary text,
  effective_date date not null default current_date,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (policy_type, version)
);

-- ============================================================================
-- 2. USER ROLES & RBAC
-- ============================================================================
create table if not exists public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  role text not null default 'partner' check (
    role in ('partner', 'processing_manager', 'finance_manager', 'admin', 'super_admin')
  ),
  assigned_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_user_roles_role on public.user_roles(role);

-- ============================================================================
-- 3. PARTNER PROFILES
-- ============================================================================
create table if not exists public.partner_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  partner_code text not null unique default ('PRT-' || nextval('public.partner_code_seq')::text),
  full_name text not null,
  email text not null,
  phone text not null default '',
  country text not null default '',
  city text not null default '',
  address text,
  referral_code text,
  avatar_url text,
  account_status text not null default 'active' check (
    account_status in ('active', 'suspended', 'restricted')
  ),
  can_submit_projects boolean not null default true,
  can_request_withdrawals boolean not null default true,
  custom_commission_type text check (custom_commission_type in ('percentage', 'fixed')),
  custom_commission_value numeric(12,2) check (custom_commission_value is null or custom_commission_value >= 0),
  payment_method_default text,
  payment_details jsonb not null default '{}'::jsonb,
  accepted_terms_version_id uuid references public.policy_versions(id),
  accepted_privacy_version_id uuid references public.policy_versions(id),
  accepted_policies_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_partner_profiles_status on public.partner_profiles(account_status);
create index if not exists idx_partner_profiles_created on public.partner_profiles(created_at desc);

-- ============================================================================
-- 4. SERVICE CATEGORIES & COMMISSION SETTINGS
-- ============================================================================
create table if not exists public.service_categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text,
  default_commission_type text not null default 'percentage' check (
    default_commission_type in ('percentage', 'fixed')
  ),
  default_commission_value numeric(12,2) check (default_commission_value is null or default_commission_value >= 0),
  is_active boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.commission_settings (
  id uuid primary key default gen_random_uuid(),
  default_currency text not null default 'GBP',
  global_commission_type text not null default 'percentage' check (
    global_commission_type in ('percentage', 'fixed')
  ),
  global_commission_value numeric(12,2) not null default 10.00 check (global_commission_value >= 0),
  min_withdrawal_amount numeric(12,2) not null default 50.00 check (min_withdrawal_amount >= 0),
  available_payment_methods jsonb not null default '["bank_transfer", "paypal", "wise"]'::jsonb,
  withdrawal_processing_rules text not null default 'Withdrawals are reviewed within 2-3 business days. Minimum payout threshold applies.',
  require_admin_commission_approval boolean not null default true,
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);

-- ============================================================================
-- 5. PROJECTS, INTERNAL NOTES, ATTACHMENTS, STATUS HISTORY
-- ============================================================================
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  project_code text not null unique default (
    'PRJ-' || to_char(now(), 'YYYY') || '-' || lpad(nextval('public.project_code_seq')::text, 4, '0')
  ),
  partner_id uuid not null references public.partner_profiles(id) on delete restrict,
  service_category_id uuid not null references public.service_categories(id) on delete restrict,
  client_name text not null,
  client_email text not null,
  client_phone text not null,
  client_country text not null,
  title text not null,
  description text not null,
  estimated_value numeric(12,2) check (estimated_value is null or estimated_value >= 0),
  approved_value numeric(12,2) check (approved_value is null or approved_value >= 0),
  currency text not null default 'GBP',
  additional_requirements text,
  client_consent_confirmed boolean not null default false,
  status text not null default 'pending_review' check (
    status in ('pending_review', 'under_review', 'approved', 'in_progress', 'completed', 'declined', 'cancelled')
  ),
  commission_type text not null default 'percentage' check (commission_type in ('percentage', 'fixed')),
  commission_rate numeric(12,2) not null default 10.00 check (commission_rate >= 0),
  expected_commission numeric(12,2) not null default 0.00 check (expected_commission >= 0),
  approved_commission numeric(12,2) check (approved_commission is null or approved_commission >= 0),
  commission_overridden boolean not null default false,
  commission_status text not null default 'pending' check (
    commission_status in ('pending', 'approved', 'available', 'paid', 'cancelled')
  ),
  admin_remarks text,
  rejection_reason text,
  submitted_at timestamptz not null default now(),
  reviewed_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_projects_partner on public.projects(partner_id);
create index if not exists idx_projects_status on public.projects(status);
create index if not exists idx_projects_category on public.projects(service_category_id);
create index if not exists idx_projects_submitted on public.projects(submitted_at desc);

-- Separate table for admin-only internal notes (partners cannot SELECT this table)
create table if not exists public.project_internal_notes (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  author_id uuid not null references auth.users(id) on delete set null,
  note text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_project_internal_notes_project on public.project_internal_notes(project_id);

create table if not exists public.project_attachments (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  uploaded_by uuid not null references auth.users(id) on delete set null,
  file_name text not null,
  file_path text not null,
  file_size bigint not null check (file_size >= 0),
  mime_type text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_project_attachments_project on public.project_attachments(project_id);

create table if not exists public.project_status_history (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  from_status text,
  to_status text not null,
  changed_by uuid references auth.users(id) on delete set null,
  remarks text,
  created_at timestamptz not null default now()
);

create index if not exists idx_project_status_history_project on public.project_status_history(project_id, created_at asc);

-- ============================================================================
-- 6. WALLETS, COMMISSION TRANSACTIONS & WALLET LEDGER
-- ============================================================================
create table if not exists public.partner_wallets (
  partner_id uuid primary key references public.partner_profiles(id) on delete cascade,
  currency text not null default 'GBP',
  total_earned numeric(12,2) not null default 0.00 check (total_earned >= 0),
  pending_commission numeric(12,2) not null default 0.00 check (pending_commission >= 0),
  available_balance numeric(12,2) not null default 0.00 check (available_balance >= 0),
  reserved_balance numeric(12,2) not null default 0.00 check (reserved_balance >= 0),
  total_withdrawn numeric(12,2) not null default 0.00 check (total_withdrawn >= 0),
  updated_at timestamptz not null default now()
);

create table if not exists public.commission_transactions (
  id uuid primary key default gen_random_uuid(),
  partner_id uuid not null references public.partner_profiles(id) on delete restrict,
  project_id uuid references public.projects(id) on delete set null,
  transaction_type text not null check (
    transaction_type in ('project_commission', 'manual_credit', 'manual_debit', 'commission_reversal')
  ),
  amount numeric(12,2) not null,
  currency text not null default 'GBP',
  status text not null default 'pending' check (
    status in ('pending', 'approved', 'available', 'paid', 'cancelled')
  ),
  reason text,
  created_by uuid references auth.users(id) on delete set null,
  approved_by uuid references auth.users(id) on delete set null,
  approved_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_commission_tx_partner on public.commission_transactions(partner_id, created_at desc);
-- Prevent duplicate active project commission records
create unique index if not exists idx_unique_project_commission
  on public.commission_transactions(project_id)
  where transaction_type = 'project_commission' and status <> 'cancelled';

create table if not exists public.wallet_ledger (
  id uuid primary key default gen_random_uuid(),
  partner_id uuid not null references public.partner_profiles(id) on delete restrict,
  entry_type text not null check (
    entry_type in (
      'commission_available',
      'manual_credit',
      'manual_debit',
      'withdrawal_reserve',
      'withdrawal_release',
      'withdrawal_paid'
    )
  ),
  amount numeric(12,2) not null,
  balance_after numeric(12,2) not null,
  reference_type text,
  reference_id uuid,
  description text not null,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists idx_wallet_ledger_partner on public.wallet_ledger(partner_id, created_at desc);

-- ============================================================================
-- 7. WITHDRAWAL REQUESTS & PAYMENT RECORDS
-- ============================================================================
create table if not exists public.withdrawal_requests (
  id uuid primary key default gen_random_uuid(),
  withdrawal_code text not null unique default (
    'WD-' || to_char(now(), 'YYYY') || '-' || lpad(nextval('public.withdrawal_code_seq')::text, 4, '0')
  ),
  partner_id uuid not null references public.partner_profiles(id) on delete restrict,
  amount numeric(12,2) not null check (amount > 0),
  currency text not null default 'GBP',
  payment_method text not null,
  account_holder_name text not null,
  bank_name text,
  iban_or_account text,
  paypal_email text,
  additional_details text,
  status text not null default 'pending' check (
    status in ('pending', 'approved', 'processing', 'paid', 'rejected')
  ),
  admin_remarks text,
  rejection_reason text,
  payment_reference text,
  requested_at timestamptz not null default now(),
  reviewed_by uuid references auth.users(id) on delete set null,
  reviewed_at timestamptz,
  paid_by uuid references auth.users(id) on delete set null,
  paid_at timestamptz,
  updated_at timestamptz not null default now()
);

create index if not exists idx_withdrawals_partner on public.withdrawal_requests(partner_id, requested_at desc);
create index if not exists idx_withdrawals_status on public.withdrawal_requests(status);

create table if not exists public.payment_records (
  id uuid primary key default gen_random_uuid(),
  withdrawal_id uuid not null unique references public.withdrawal_requests(id) on delete restrict,
  partner_id uuid not null references public.partner_profiles(id) on delete restrict,
  amount numeric(12,2) not null check (amount > 0),
  currency text not null default 'GBP',
  payment_method text not null,
  payment_reference text not null,
  recorded_by uuid not null references auth.users(id) on delete restrict,
  paid_at timestamptz not null default now(),
  notes text
);

-- ============================================================================
-- 8. NOTIFICATIONS & AUDIT LOGS
-- ============================================================================
create table if not exists public.partner_notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  message text not null,
  category text not null default 'general',
  link text,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_partner_notifications_user on public.partner_notifications(user_id, is_read, created_at desc);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id) on delete set null,
  actor_role text,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_audit_logs_created on public.audit_logs(created_at desc);
create index if not exists idx_audit_logs_entity on public.audit_logs(entity_type, entity_id);

-- ============================================================================
-- 9. SECURITY HELPER FUNCTIONS (INVOKER / SCOPED DEFINER)
-- ============================================================================
create or replace function public.current_user_role()
returns text
language sql
stable
security definer
set search_path = public, auth
as $$
  select role from public.user_roles where user_id = (select auth.uid()) limit 1;
$$;

create or replace function public.is_any_admin()
returns boolean
language sql
stable
security definer
set search_path = public, auth
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = (select auth.uid())
      and role in ('super_admin', 'admin', 'processing_manager', 'finance_manager')
  );
$$;

create or replace function public.can_manage_projects()
returns boolean
language sql
stable
security definer
set search_path = public, auth
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = (select auth.uid())
      and role in ('super_admin', 'admin', 'processing_manager')
  );
$$;

create or replace function public.can_manage_finance()
returns boolean
language sql
stable
security definer
set search_path = public, auth
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = (select auth.uid())
      and role in ('super_admin', 'admin', 'finance_manager')
  );
$$;

create or replace function public.is_super_admin()
returns boolean
language sql
stable
security definer
set search_path = public, auth
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = (select auth.uid())
      and role = 'super_admin'
  );
$$;

-- ============================================================================
-- 10. ENABLE ROW LEVEL SECURITY & POLICIES
-- ============================================================================
alter table public.policy_versions enable row level security;
alter table public.user_roles enable row level security;
alter table public.partner_profiles enable row level security;
alter table public.service_categories enable row level security;
alter table public.commission_settings enable row level security;
alter table public.projects enable row level security;
alter table public.project_internal_notes enable row level security;
alter table public.project_attachments enable row level security;
alter table public.project_status_history enable row level security;
alter table public.partner_wallets enable row level security;
alter table public.commission_transactions enable row level security;
alter table public.wallet_ledger enable row level security;
alter table public.withdrawal_requests enable row level security;
alter table public.payment_records enable row level security;
alter table public.partner_notifications enable row level security;
alter table public.audit_logs enable row level security;

-- policy_versions: public read
create policy "policy_versions_read_all" on public.policy_versions
  for select to anon, authenticated using (true);

-- user_roles: user sees own role, super_admin/admin sees all
create policy "user_roles_select_own_or_admin" on public.user_roles
  for select to authenticated
  using ((select auth.uid()) = user_id or public.is_any_admin());

-- partner_profiles: partner reads/updates own safe fields; admins read all
create policy "partner_profiles_select" on public.partner_profiles
  for select to authenticated
  using ((select auth.uid()) = id or public.is_any_admin());

create policy "partner_profiles_update_own" on public.partner_profiles
  for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- service_categories: authenticated read active (or admin read all), admin write
create policy "service_categories_select" on public.service_categories
  for select to authenticated
  using (is_active = true or public.is_any_admin());

create policy "service_categories_admin_insert" on public.service_categories
  for insert to authenticated
  with check (public.current_user_role() in ('super_admin', 'admin'));

create policy "service_categories_admin_update" on public.service_categories
  for update to authenticated
  using (public.current_user_role() in ('super_admin', 'admin'))
  with check (public.current_user_role() in ('super_admin', 'admin'));

create policy "service_categories_admin_delete" on public.service_categories
  for delete to authenticated
  using (public.current_user_role() in ('super_admin', 'admin'));

-- commission_settings: authenticated read, finance/super_admin/admin update
create policy "commission_settings_select" on public.commission_settings
  for select to authenticated using (true);

create policy "commission_settings_update" on public.commission_settings
  for update to authenticated
  using (public.can_manage_finance())
  with check (public.can_manage_finance());

-- projects: partner sees own only; admins see all (mutations via RPC)
create policy "projects_select" on public.projects
  for select to authenticated
  using ((select auth.uid()) = partner_id or public.is_any_admin());

-- project_internal_notes: strictly admin only
create policy "project_internal_notes_admin_select" on public.project_internal_notes
  for select to authenticated
  using (public.is_any_admin());

create policy "project_internal_notes_admin_insert" on public.project_internal_notes
  for insert to authenticated
  with check (public.can_manage_projects());

-- project_attachments: partner sees/inserts own project attachments; admins see all
create policy "project_attachments_select" on public.project_attachments
  for select to authenticated
  using (
    public.is_any_admin()
    or exists (
      select 1 from public.projects p
      where p.id = project_id and p.partner_id = (select auth.uid())
    )
  );

create policy "project_attachments_insert" on public.project_attachments
  for insert to authenticated
  with check (
    (select auth.uid()) = uploaded_by
    and exists (
      select 1 from public.projects p
      where p.id = project_id and p.partner_id = (select auth.uid())
    )
  );

-- project_status_history: partner sees own project history; admins see all
create policy "project_status_history_select" on public.project_status_history
  for select to authenticated
  using (
    public.is_any_admin()
    or exists (
      select 1 from public.projects p
      where p.id = project_id and p.partner_id = (select auth.uid())
    )
  );

-- partner_wallets: partner sees own; admins see all (no direct insert/update/delete by users)
create policy "partner_wallets_select" on public.partner_wallets
  for select to authenticated
  using ((select auth.uid()) = partner_id or public.is_any_admin());

-- commission_transactions: partner sees own; admins see all
create policy "commission_transactions_select" on public.commission_transactions
  for select to authenticated
  using ((select auth.uid()) = partner_id or public.is_any_admin());

-- wallet_ledger: partner sees own; admins see all
create policy "wallet_ledger_select" on public.wallet_ledger
  for select to authenticated
  using ((select auth.uid()) = partner_id or public.is_any_admin());

-- withdrawal_requests: partner sees own; admins see all
create policy "withdrawal_requests_select" on public.withdrawal_requests
  for select to authenticated
  using ((select auth.uid()) = partner_id or public.is_any_admin());

-- payment_records: partner sees own; admins see all
create policy "payment_records_select" on public.payment_records
  for select to authenticated
  using ((select auth.uid()) = partner_id or public.is_any_admin());

-- partner_notifications: user sees and updates (marks read) only own notifications
create policy "partner_notifications_select_own" on public.partner_notifications
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "partner_notifications_update_own" on public.partner_notifications
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- audit_logs: admins only
create policy "audit_logs_admin_select" on public.audit_logs
  for select to authenticated
  using (public.is_any_admin());

-- ============================================================================
-- 11. TRIGGER: AUTO-CREATE PARTNER PROFILE & WALLET ON SIGNUP
-- ============================================================================
create or replace function public.handle_new_partner_user()
returns trigger
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_terms_id uuid;
  v_privacy_id uuid;
  v_full_name text;
  v_admin record;
begin
  -- Always force role = 'partner' on public signup (never trust user_metadata for role)
  insert into public.user_roles (user_id, role)
  values (new.id, 'partner')
  on conflict (user_id) do nothing;

  select id into v_terms_id from public.policy_versions
    where policy_type = 'terms_and_conditions' and is_active = true
    order by created_at desc limit 1;

  select id into v_privacy_id from public.policy_versions
    where policy_type = 'privacy_policy' and is_active = true
    order by created_at desc limit 1;

  v_full_name := coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), split_part(new.email, '@', 1));

  insert into public.partner_profiles (
    id,
    full_name,
    email,
    phone,
    country,
    city,
    address,
    referral_code,
    accepted_terms_version_id,
    accepted_privacy_version_id,
    accepted_policies_at
  )
  values (
    new.id,
    v_full_name,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'phone', ''),
    coalesce(new.raw_user_meta_data ->> 'country', ''),
    coalesce(new.raw_user_meta_data ->> 'city', ''),
    nullif(trim(new.raw_user_meta_data ->> 'address'), ''),
    nullif(trim(new.raw_user_meta_data ->> 'referral_code'), ''),
    v_terms_id,
    v_privacy_id,
    now()
  )
  on conflict (id) do nothing;

  insert into public.partner_wallets (partner_id)
  values (new.id)
  on conflict (partner_id) do nothing;

  -- Notify all admins about the new partner registration
  for v_admin in
    select user_id from public.user_roles
    where role in ('super_admin', 'admin')
  loop
    insert into public.partner_notifications (user_id, title, message, category, link)
    values (
      v_admin.user_id,
      'New Partner Registered',
      v_full_name || ' (' || coalesce(new.email, '') || ') joined the Partner Portal.',
      'partner',
      '/admin/partners'
    );
  end loop;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created_partner on auth.users;
create trigger on_auth_user_created_partner
  after insert on auth.users
  for each row execute function public.handle_new_partner_user();

-- ============================================================================
-- 12. RPC: PARTNER PROFILE SAFE SELF-UPDATE (Prevents modifying status/commission)
-- ============================================================================
create or replace function public.update_own_partner_profile(
  p_full_name text,
  p_phone text,
  p_country text,
  p_city text,
  p_address text,
  p_avatar_url text,
  p_payment_method_default text,
  p_payment_details jsonb
)
returns public.partner_profiles
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_uid uuid := (select auth.uid());
  v_row public.partner_profiles;
begin
  if v_uid is null then
    raise exception 'Authentication required';
  end if;

  update public.partner_profiles
  set
    full_name = coalesce(nullif(trim(p_full_name), ''), full_name),
    phone = coalesce(trim(p_phone), phone),
    country = coalesce(trim(p_country), country),
    city = coalesce(trim(p_city), city),
    address = p_address,
    avatar_url = coalesce(p_avatar_url, avatar_url),
    payment_method_default = p_payment_method_default,
    payment_details = coalesce(p_payment_details, payment_details),
    updated_at = now()
  where id = v_uid
  returning * into v_row;

  if not found then
    raise exception 'Partner profile not found';
  end if;

  return v_row;
end;
$$;

-- ============================================================================
-- 13. RPC: SUBMIT PARTNER PROJECT
-- ============================================================================
create or replace function public.submit_partner_project(
  p_client_name text,
  p_client_email text,
  p_client_phone text,
  p_client_country text,
  p_service_category_id uuid,
  p_title text,
  p_description text,
  p_estimated_value numeric,
  p_additional_requirements text,
  p_client_consent_confirmed boolean
)
returns public.projects
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_uid uuid := (select auth.uid());
  v_profile public.partner_profiles;
  v_category public.service_categories;
  v_settings public.commission_settings;
  v_comm_type text;
  v_comm_rate numeric(12,2);
  v_expected numeric(12,2);
  v_project public.projects;
  v_admin record;
begin
  if v_uid is null then
    raise exception 'Authentication required';
  end if;

  if not p_client_consent_confirmed then
    raise exception 'Client consent confirmation is required';
  end if;

  select * into v_profile from public.partner_profiles where id = v_uid;
  if not found then
    raise exception 'Partner profile not found';
  end if;

  if v_profile.account_status = 'suspended' then
    raise exception 'Your account is suspended and cannot submit new projects';
  end if;

  if v_profile.account_status = 'restricted' and not v_profile.can_submit_projects then
    raise exception 'Your account is restricted from submitting new projects';
  end if;

  select * into v_category from public.service_categories
    where id = p_service_category_id and is_active = true;
  if not found then
    raise exception 'Selected service category is invalid or inactive';
  end if;

  -- Prevent duplicate active submission for same partner + client email + title
  if exists (
    select 1 from public.projects
    where partner_id = v_uid
      and lower(client_email) = lower(trim(p_client_email))
      and lower(title) = lower(trim(p_title))
      and status not in ('declined', 'cancelled')
  ) then
    raise exception 'A project with this title and client email is already active';
  end if;

  select * into v_settings from public.commission_settings limit 1;

  -- Precedence: Partner custom rate > Service category rate > Global default rate
  if v_profile.custom_commission_value is not null and v_profile.custom_commission_type is not null then
    v_comm_type := v_profile.custom_commission_type;
    v_comm_rate := v_profile.custom_commission_value;
  elsif v_category.default_commission_value is not null then
    v_comm_type := v_category.default_commission_type;
    v_comm_rate := v_category.default_commission_value;
  else
    v_comm_type := v_settings.global_commission_type;
    v_comm_rate := v_settings.global_commission_value;
  end if;

  if v_comm_type = 'fixed' then
    v_expected := v_comm_rate;
  else
    v_expected := round(coalesce(p_estimated_value, 0) * (v_comm_rate / 100.0), 2);
  end if;

  insert into public.projects (
    partner_id,
    service_category_id,
    client_name,
    client_email,
    client_phone,
    client_country,
    title,
    description,
    estimated_value,
    currency,
    additional_requirements,
    client_consent_confirmed,
    status,
    commission_type,
    commission_rate,
    expected_commission
  )
  values (
    v_uid,
    p_service_category_id,
    trim(p_client_name),
    lower(trim(p_client_email)),
    trim(p_client_phone),
    trim(p_client_country),
    trim(p_title),
    trim(p_description),
    p_estimated_value,
    v_settings.default_currency,
    nullif(trim(p_additional_requirements), ''),
    true,
    'pending_review',
    v_comm_type,
    v_comm_rate,
    v_expected
  )
  returning * into v_project;

  -- Record initial status history
  insert into public.project_status_history (project_id, from_status, to_status, changed_by, remarks)
  values (v_project.id, null, 'pending_review', v_uid, 'Project submitted by partner');

  -- Update pending commission in wallet
  update public.partner_wallets
  set
    pending_commission = pending_commission + v_expected,
    updated_at = now()
  where partner_id = v_uid;

  -- Notify partner
  insert into public.partner_notifications (user_id, title, message, category, link)
  values (
    v_uid,
    'Project Submitted',
    'Project ' || v_project.project_code || ' ("' || v_project.title || '") has been submitted for review.',
    'project',
    '/partner/projects/' || v_project.id
  );

  -- Notify admins & processing managers
  for v_admin in
    select user_id from public.user_roles
    where role in ('super_admin', 'admin', 'processing_manager')
  loop
    insert into public.partner_notifications (user_id, title, message, category, link)
    values (
      v_admin.user_id,
      'New Project Submitted',
      v_profile.full_name || ' submitted ' || v_project.project_code || ': ' || v_project.title,
      'project',
      '/admin/projects/' || v_project.id
    );
  end loop;

  insert into public.audit_logs (actor_id, actor_role, action, entity_type, entity_id, details)
  values (
    v_uid,
    'partner',
    'project_submitted',
    'project',
    v_project.id,
    jsonb_build_object('project_code', v_project.project_code, 'expected_commission', v_expected)
  );

  return v_project;
end;
$$;

-- ============================================================================
-- 14. RPC: ADMIN UPDATE PROJECT (Status, Value, Commission, Remarks, Notes)
-- ============================================================================
create or replace function public.admin_update_project(
  p_project_id uuid,
  p_status text,
  p_approved_value numeric,
  p_commission_type text,
  p_commission_rate numeric,
  p_override_expected_commission numeric,
  p_admin_remarks text,
  p_rejection_reason text,
  p_internal_note text
)
returns public.projects
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_uid uuid := (select auth.uid());
  v_role text := public.current_user_role();
  v_proj public.projects;
  v_new_expected numeric(12,2);
  v_old_expected numeric(12,2);
  v_base_value numeric(12,2);
  v_new_comm_status text;
  v_updated public.projects;
begin
  if v_uid is null or not public.can_manage_projects() then
    raise exception 'Unauthorized: project management permission required';
  end if;

  select * into v_proj from public.projects where id = p_project_id for update;
  if not found then
    raise exception 'Project not found';
  end if;

  if p_status = 'declined' and coalesce(trim(p_rejection_reason), '') = '' then
    raise exception 'Rejection reason is required when declining a project';
  end if;

  v_old_expected := v_proj.expected_commission;
  v_base_value := coalesce(p_approved_value, v_proj.approved_value, v_proj.estimated_value, 0);

  if p_override_expected_commission is not null then
    v_new_expected := p_override_expected_commission;
  elsif coalesce(p_commission_type, v_proj.commission_type) = 'fixed' then
    v_new_expected := coalesce(p_commission_rate, v_proj.commission_rate);
  else
    v_new_expected := round(v_base_value * (coalesce(p_commission_rate, v_proj.commission_rate) / 100.0), 2);
  end if;

  v_new_comm_status := v_proj.commission_status;
  if p_status in ('declined', 'cancelled') and v_proj.commission_status = 'pending' then
    v_new_comm_status := 'cancelled';
  end if;

  update public.projects
  set
    status = p_status,
    approved_value = coalesce(p_approved_value, approved_value),
    commission_type = coalesce(p_commission_type, commission_type),
    commission_rate = coalesce(p_commission_rate, commission_rate),
    expected_commission = v_new_expected,
    commission_overridden = case when p_override_expected_commission is not null then true else commission_overridden end,
    commission_status = v_new_comm_status,
    admin_remarks = coalesce(p_admin_remarks, admin_remarks),
    rejection_reason = case when p_status = 'declined' then trim(p_rejection_reason) else rejection_reason end,
    reviewed_at = case when p_status <> 'pending_review' and reviewed_at is null then now() else reviewed_at end,
    completed_at = case when p_status = 'completed' and completed_at is null then now() else completed_at end,
    updated_at = now()
  where id = p_project_id
  returning * into v_updated;

  if p_status <> v_proj.status then
    insert into public.project_status_history (project_id, from_status, to_status, changed_by, remarks)
    values (
      p_project_id,
      v_proj.status,
      p_status,
      v_uid,
      coalesce(nullif(trim(p_rejection_reason), ''), nullif(trim(p_admin_remarks), ''), 'Status updated by ' || v_role)
    );

    insert into public.partner_notifications (user_id, title, message, category, link)
    values (
      v_proj.partner_id,
      'Project Status Updated',
      'Project ' || v_proj.project_code || ' is now ' || replace(p_status, '_', ' ') || '.' ||
        case when p_status = 'declined' then ' Reason: ' || trim(p_rejection_reason) else '' end,
      'project',
      '/partner/projects/' || v_proj.id
    );
  end if;

  if coalesce(trim(p_internal_note), '') <> '' then
    insert into public.project_internal_notes (project_id, author_id, note)
    values (p_project_id, v_uid, trim(p_internal_note));
  end if;

  -- Adjust pending_commission in wallet if still pending
  if v_proj.commission_status = 'pending' then
    if v_new_comm_status = 'cancelled' then
      update public.partner_wallets
      set pending_commission = greatest(0, pending_commission - v_old_expected), updated_at = now()
      where partner_id = v_proj.partner_id;
    elsif v_new_expected <> v_old_expected then
      update public.partner_wallets
      set pending_commission = greatest(0, pending_commission - v_old_expected + v_new_expected), updated_at = now()
      where partner_id = v_proj.partner_id;
    end if;
  end if;

  insert into public.audit_logs (actor_id, actor_role, action, entity_type, entity_id, details)
  values (
    v_uid,
    v_role,
    'project_updated',
    'project',
    p_project_id,
    jsonb_build_object(
      'from_status', v_proj.status,
      'to_status', p_status,
      'expected_commission', v_new_expected
    )
  );

  return v_updated;
end;
$$;

-- ============================================================================
-- 15. RPC: ADMIN APPROVE COMMISSION FOR WITHDRAWAL (Finance / Admin / Super Admin)
-- ============================================================================
create or replace function public.admin_approve_commission(
  p_project_id uuid,
  p_approved_amount numeric default null,
  p_reason text default null
)
returns public.commission_transactions
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_uid uuid := (select auth.uid());
  v_role text := public.current_user_role();
  v_proj public.projects;
  v_wallet public.partner_wallets;
  v_amount numeric(12,2);
  v_new_balance numeric(12,2);
  v_tx public.commission_transactions;
begin
  if v_uid is null or not public.can_manage_finance() then
    raise exception 'Unauthorized: finance permission required to approve commissions';
  end if;

  select * into v_proj from public.projects where id = p_project_id for update;
  if not found then
    raise exception 'Project not found';
  end if;

  if v_proj.status <> 'completed' then
    raise exception 'Commission can only be approved after the project is marked completed';
  end if;

  if v_proj.commission_status in ('available', 'paid') then
    raise exception 'Commission has already been approved for this project';
  end if;

  if exists (
    select 1 from public.commission_transactions
    where project_id = p_project_id
      and transaction_type = 'project_commission'
      and status <> 'cancelled'
  ) then
    raise exception 'Duplicate commission record prevented';
  end if;

  v_amount := coalesce(p_approved_amount, v_proj.approved_commission, v_proj.expected_commission);
  if v_amount <= 0 then
    raise exception 'Commission amount must be greater than zero';
  end if;

  select * into v_wallet from public.partner_wallets where partner_id = v_proj.partner_id for update;

  v_new_balance := v_wallet.available_balance + v_amount;

  update public.partner_wallets
  set
    pending_commission = greatest(0, pending_commission - v_proj.expected_commission),
    available_balance = v_new_balance,
    total_earned = total_earned + v_amount,
    updated_at = now()
  where partner_id = v_proj.partner_id;

  update public.projects
  set
    approved_commission = v_amount,
    commission_overridden = case when p_approved_amount is not null and p_approved_amount <> expected_commission then true else commission_overridden end,
    commission_status = 'available',
    updated_at = now()
  where id = p_project_id;

  insert into public.commission_transactions (
    partner_id, project_id, transaction_type, amount, currency, status, reason, created_by, approved_by, approved_at
  )
  values (
    v_proj.partner_id,
    p_project_id,
    'project_commission',
    v_amount,
    v_proj.currency,
    'available',
    coalesce(nullif(trim(p_reason), ''), 'Commission approved for completed project ' || v_proj.project_code),
    v_uid,
    v_uid,
    now()
  )
  returning * into v_tx;

  insert into public.wallet_ledger (
    partner_id, entry_type, amount, balance_after, reference_type, reference_id, description, created_by
  )
  values (
    v_proj.partner_id,
    'commission_available',
    v_amount,
    v_new_balance,
    'project',
    p_project_id,
    'Commission approved and available for ' || v_proj.project_code,
    v_uid
  );

  insert into public.partner_notifications (user_id, title, message, category, link)
  values (
    v_proj.partner_id,
    'Commission Approved & Available',
    'Your commission of ' || v_proj.currency || ' ' || v_amount::text || ' for ' || v_proj.project_code || ' is now available for withdrawal.',
    'commission',
    '/partner/earnings'
  );

  insert into public.audit_logs (actor_id, actor_role, action, entity_type, entity_id, details)
  values (
    v_uid,
    v_role,
    'commission_approved',
    'project',
    p_project_id,
    jsonb_build_object('amount', v_amount, 'partner_id', v_proj.partner_id)
  );

  return v_tx;
end;
$$;

-- ============================================================================
-- 16. RPC: PARTNER REQUEST WITHDRAWAL (Atomic Balance Reservation)
-- ============================================================================
create or replace function public.request_partner_withdrawal(
  p_amount numeric,
  p_payment_method text,
  p_account_holder_name text,
  p_bank_name text,
  p_iban_or_account text,
  p_paypal_email text,
  p_additional_details text
)
returns public.withdrawal_requests
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_uid uuid := (select auth.uid());
  v_profile public.partner_profiles;
  v_wallet public.partner_wallets;
  v_settings public.commission_settings;
  v_new_balance numeric(12,2);
  v_wd public.withdrawal_requests;
  v_admin record;
begin
  if v_uid is null then
    raise exception 'Authentication required';
  end if;

  if p_amount is null or p_amount <= 0 then
    raise exception 'Withdrawal amount must be greater than zero';
  end if;

  select * into v_profile from public.partner_profiles where id = v_uid;
  if not found then
    raise exception 'Partner profile not found';
  end if;

  if v_profile.account_status = 'suspended' then
    raise exception 'Your account is suspended and cannot request withdrawals';
  end if;

  if v_profile.account_status = 'restricted' and not v_profile.can_request_withdrawals then
    raise exception 'Your account is restricted from requesting withdrawals';
  end if;

  select * into v_settings from public.commission_settings limit 1;
  if p_amount < v_settings.min_withdrawal_amount then
    raise exception 'Minimum withdrawal amount is % %', v_settings.default_currency, v_settings.min_withdrawal_amount;
  end if;

  if not (v_settings.available_payment_methods ? p_payment_method) then
    raise exception 'Selected payment method is not enabled';
  end if;

  -- Lock wallet row to prevent concurrent over-withdrawal
  select * into v_wallet from public.partner_wallets where partner_id = v_uid for update;
  if v_wallet.available_balance < p_amount then
    raise exception 'Insufficient available balance';
  end if;

  v_new_balance := v_wallet.available_balance - p_amount;

  update public.partner_wallets
  set
    available_balance = v_new_balance,
    reserved_balance = reserved_balance + p_amount,
    updated_at = now()
  where partner_id = v_uid;

  insert into public.withdrawal_requests (
    partner_id,
    amount,
    currency,
    payment_method,
    account_holder_name,
    bank_name,
    iban_or_account,
    paypal_email,
    additional_details,
    status
  )
  values (
    v_uid,
    p_amount,
    v_settings.default_currency,
    p_payment_method,
    trim(p_account_holder_name),
    nullif(trim(p_bank_name), ''),
    nullif(trim(p_iban_or_account), ''),
    nullif(trim(p_paypal_email), ''),
    nullif(trim(p_additional_details), ''),
    'pending'
  )
  returning * into v_wd;

  insert into public.wallet_ledger (
    partner_id, entry_type, amount, balance_after, reference_type, reference_id, description, created_by
  )
  values (
    v_uid,
    'withdrawal_reserve',
    -p_amount,
    v_new_balance,
    'withdrawal',
    v_wd.id,
    'Balance reserved for withdrawal request ' || v_wd.withdrawal_code,
    v_uid
  );

  for v_admin in
    select user_id from public.user_roles
    where role in ('super_admin', 'admin', 'finance_manager')
  loop
    insert into public.partner_notifications (user_id, title, message, category, link)
    values (
      v_admin.user_id,
      'New Withdrawal Request',
      v_profile.full_name || ' requested ' || v_wd.currency || ' ' || p_amount::text || ' (' || v_wd.withdrawal_code || ').',
      'withdrawal',
      '/admin/withdrawals'
    );
  end loop;

  insert into public.audit_logs (actor_id, actor_role, action, entity_type, entity_id, details)
  values (
    v_uid,
    'partner',
    'withdrawal_requested',
    'withdrawal',
    v_wd.id,
    jsonb_build_object('withdrawal_code', v_wd.withdrawal_code, 'amount', p_amount, 'method', p_payment_method)
  );

  return v_wd;
end;
$$;

-- ============================================================================
-- 17. RPC: ADMIN PROCESS WITHDRAWAL (Approve / Processing / Reject / Mark Paid)
-- ============================================================================
create or replace function public.admin_process_withdrawal(
  p_withdrawal_id uuid,
  p_action text, -- 'approve', 'processing', 'reject', 'mark_paid'
  p_remarks text default null,
  p_payment_reference text default null
)
returns public.withdrawal_requests
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_uid uuid := (select auth.uid());
  v_role text := public.current_user_role();
  v_wd public.withdrawal_requests;
  v_wallet public.partner_wallets;
  v_updated public.withdrawal_requests;
  v_new_balance numeric(12,2);
begin
  if v_uid is null or not public.can_manage_finance() then
    raise exception 'Unauthorized: finance permission required';
  end if;

  select * into v_wd from public.withdrawal_requests where id = p_withdrawal_id for update;
  if not found then
    raise exception 'Withdrawal request not found';
  end if;

  if v_wd.status in ('paid', 'rejected') then
    raise exception 'Withdrawal request is already finalized (%)', v_wd.status;
  end if;

  select * into v_wallet from public.partner_wallets where partner_id = v_wd.partner_id for update;

  if p_action = 'approve' then
    update public.withdrawal_requests
    set status = 'approved', admin_remarks = coalesce(p_remarks, admin_remarks), reviewed_by = v_uid, reviewed_at = now(), updated_at = now()
    where id = p_withdrawal_id returning * into v_updated;

    insert into public.partner_notifications (user_id, title, message, category, link)
    values (v_wd.partner_id, 'Withdrawal Approved', 'Your withdrawal ' || v_wd.withdrawal_code || ' has been approved.', 'withdrawal', '/partner/withdrawals');

  elsif p_action = 'processing' then
    update public.withdrawal_requests
    set status = 'processing', admin_remarks = coalesce(p_remarks, admin_remarks), reviewed_by = coalesce(reviewed_by, v_uid), reviewed_at = coalesce(reviewed_at, now()), updated_at = now()
    where id = p_withdrawal_id returning * into v_updated;

  elsif p_action = 'reject' then
    if coalesce(trim(p_remarks), '') = '' then
      raise exception 'A rejection reason is required';
    end if;

    v_new_balance := v_wallet.available_balance + v_wd.amount;

    update public.partner_wallets
    set
      available_balance = v_new_balance,
      reserved_balance = greatest(0, reserved_balance - v_wd.amount),
      updated_at = now()
    where partner_id = v_wd.partner_id;

    update public.withdrawal_requests
    set status = 'rejected', rejection_reason = trim(p_remarks), admin_remarks = trim(p_remarks), reviewed_by = v_uid, reviewed_at = now(), updated_at = now()
    where id = p_withdrawal_id returning * into v_updated;

    insert into public.wallet_ledger (
      partner_id, entry_type, amount, balance_after, reference_type, reference_id, description, created_by
    )
    values (
      v_wd.partner_id, 'withdrawal_release', v_wd.amount, v_new_balance, 'withdrawal', v_wd.id,
      'Reserved funds released after rejection of ' || v_wd.withdrawal_code, v_uid
    );

    insert into public.partner_notifications (user_id, title, message, category, link)
    values (v_wd.partner_id, 'Withdrawal Rejected', 'Withdrawal ' || v_wd.withdrawal_code || ' was rejected: ' || trim(p_remarks), 'withdrawal', '/partner/withdrawals');

  elsif p_action = 'mark_paid' then
    if coalesce(trim(p_payment_reference), '') = '' then
      raise exception 'Payment reference is required to mark a withdrawal as paid';
    end if;

    update public.partner_wallets
    set
      reserved_balance = greatest(0, reserved_balance - v_wd.amount),
      total_withdrawn = total_withdrawn + v_wd.amount,
      updated_at = now()
    where partner_id = v_wd.partner_id;

    update public.withdrawal_requests
    set
      status = 'paid',
      payment_reference = trim(p_payment_reference),
      admin_remarks = coalesce(p_remarks, admin_remarks),
      reviewed_by = coalesce(reviewed_by, v_uid),
      reviewed_at = coalesce(reviewed_at, now()),
      paid_by = v_uid,
      paid_at = now(),
      updated_at = now()
    where id = p_withdrawal_id returning * into v_updated;

    insert into public.payment_records (
      withdrawal_id, partner_id, amount, currency, payment_method, payment_reference, recorded_by, notes
    )
    values (
      v_wd.id, v_wd.partner_id, v_wd.amount, v_wd.currency, v_wd.payment_method, trim(p_payment_reference), v_uid, p_remarks
    );

    insert into public.wallet_ledger (
      partner_id, entry_type, amount, balance_after, reference_type, reference_id, description, created_by
    )
    values (
      v_wd.partner_id, 'withdrawal_paid', -v_wd.amount, v_wallet.available_balance, 'withdrawal', v_wd.id,
      'Payout completed for ' || v_wd.withdrawal_code || ' (Ref: ' || trim(p_payment_reference) || ')', v_uid
    );

    insert into public.partner_notifications (user_id, title, message, category, link)
    values (
      v_wd.partner_id,
      'Withdrawal Paid',
      'Your payout of ' || v_wd.currency || ' ' || v_wd.amount::text || ' (' || v_wd.withdrawal_code || ') has been marked paid. Ref: ' || trim(p_payment_reference),
      'withdrawal',
      '/partner/withdrawals'
    );
  else
    raise exception 'Invalid withdrawal action: %', p_action;
  end if;

  insert into public.audit_logs (actor_id, actor_role, action, entity_type, entity_id, details)
  values (
    v_uid, v_role, 'withdrawal_' || p_action, 'withdrawal', p_withdrawal_id,
    jsonb_build_object('withdrawal_code', v_wd.withdrawal_code, 'amount', v_wd.amount, 'payment_reference', p_payment_reference)
  );

  return v_updated;
end;
$$;

-- ============================================================================
-- 18. RPC: ADMIN PARTNER MANAGEMENT, COMMISSION ADJUSTMENT & ROLE ASSIGNMENT
-- ============================================================================
create or replace function public.admin_adjust_partner_commission(
  p_partner_id uuid,
  p_type text, -- 'manual_credit' or 'manual_debit'
  p_amount numeric,
  p_reason text
)
returns public.commission_transactions
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_uid uuid := (select auth.uid());
  v_role text := public.current_user_role();
  v_wallet public.partner_wallets;
  v_new_balance numeric(12,2);
  v_tx public.commission_transactions;
begin
  if v_uid is null or not public.can_manage_finance() then
    raise exception 'Unauthorized: finance permission required';
  end if;

  if p_amount is null or p_amount <= 0 then
    raise exception 'Adjustment amount must be greater than zero';
  end if;

  if coalesce(trim(p_reason), '') = '' then
    raise exception 'A mandatory reason is required for commission adjustments';
  end if;

  select * into v_wallet from public.partner_wallets where partner_id = p_partner_id for update;
  if not found then
    raise exception 'Partner wallet not found';
  end if;

  if p_type = 'manual_credit' then
    v_new_balance := v_wallet.available_balance + p_amount;
    update public.partner_wallets
    set available_balance = v_new_balance, total_earned = total_earned + p_amount, updated_at = now()
    where partner_id = p_partner_id;
  elsif p_type = 'manual_debit' then
    if v_wallet.available_balance < p_amount then
      raise exception 'Cannot deduct more than partner available balance';
    end if;
    v_new_balance := v_wallet.available_balance - p_amount;
    update public.partner_wallets
    set available_balance = v_new_balance, updated_at = now()
    where partner_id = p_partner_id;
  else
    raise exception 'Invalid adjustment type';
  end if;

  insert into public.commission_transactions (
    partner_id, transaction_type, amount, currency, status, reason, created_by, approved_by, approved_at
  )
  values (
    p_partner_id, p_type, case when p_type = 'manual_debit' then -p_amount else p_amount end,
    v_wallet.currency, 'available', trim(p_reason), v_uid, v_uid, now()
  )
  returning * into v_tx;

  insert into public.wallet_ledger (
    partner_id, entry_type, amount, balance_after, reference_type, reference_id, description, created_by
  )
  values (
    p_partner_id, p_type, case when p_type = 'manual_debit' then -p_amount else p_amount end,
    v_new_balance, 'adjustment', v_tx.id, trim(p_reason), v_uid
  );

  insert into public.partner_notifications (user_id, title, message, category, link)
  values (
    p_partner_id,
    'Commission Balance Adjusted',
    case when p_type = 'manual_credit' then 'Credited ' else 'Deducted ' end || v_wallet.currency || ' ' || p_amount::text || ': ' || trim(p_reason),
    'commission',
    '/partner/earnings'
  );

  insert into public.audit_logs (actor_id, actor_role, action, entity_type, entity_id, details)
  values (
    v_uid, v_role, p_type, 'partner', p_partner_id,
    jsonb_build_object('amount', p_amount, 'reason', trim(p_reason))
  );

  return v_tx;
end;
$$;

create or replace function public.admin_update_partner_account(
  p_partner_id uuid,
  p_full_name text,
  p_phone text,
  p_country text,
  p_city text,
  p_account_status text,
  p_can_submit_projects boolean,
  p_can_request_withdrawals boolean,
  p_custom_commission_type text,
  p_custom_commission_value numeric
)
returns public.partner_profiles
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_uid uuid := (select auth.uid());
  v_role text := public.current_user_role();
  v_row public.partner_profiles;
begin
  if v_uid is null or v_role not in ('super_admin', 'admin') then
    raise exception 'Unauthorized: admin permission required';
  end if;

  update public.partner_profiles
  set
    full_name = coalesce(nullif(trim(p_full_name), ''), full_name),
    phone = coalesce(trim(p_phone), phone),
    country = coalesce(trim(p_country), country),
    city = coalesce(trim(p_city), city),
    account_status = p_account_status,
    can_submit_projects = coalesce(p_can_submit_projects, can_submit_projects),
    can_request_withdrawals = coalesce(p_can_request_withdrawals, can_request_withdrawals),
    custom_commission_type = p_custom_commission_type,
    custom_commission_value = p_custom_commission_value,
    updated_at = now()
  where id = p_partner_id
  returning * into v_row;

  if not found then
    raise exception 'Partner not found';
  end if;

  insert into public.audit_logs (actor_id, actor_role, action, entity_type, entity_id, details)
  values (
    v_uid, v_role, 'partner_updated', 'partner', p_partner_id,
    jsonb_build_object('account_status', p_account_status, 'custom_commission_value', p_custom_commission_value)
  );

  return v_row;
end;
$$;

create or replace function public.admin_set_user_role(
  p_target_user_id uuid,
  p_new_role text
)
returns public.user_roles
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_uid uuid := (select auth.uid());
  v_super_count int;
  v_row public.user_roles;
begin
  if v_uid is null or not public.is_super_admin() then
    raise exception 'Unauthorized: Super Admin permission required';
  end if;

  if p_new_role not in ('partner', 'processing_manager', 'finance_manager', 'admin', 'super_admin') then
    raise exception 'Invalid role';
  end if;

  if p_target_user_id = v_uid and p_new_role <> 'super_admin' then
    select count(*) into v_super_count from public.user_roles where role = 'super_admin';
    if v_super_count <= 1 then
      raise exception 'Cannot demote the last Super Admin';
    end if;
  end if;

  update public.user_roles
  set role = p_new_role, assigned_by = v_uid, updated_at = now()
  where user_id = p_target_user_id
  returning * into v_row;

  insert into public.audit_logs (actor_id, actor_role, action, entity_type, entity_id, details)
  values (
    v_uid, 'super_admin', 'role_assigned', 'user', p_target_user_id,
    jsonb_build_object('new_role', p_new_role)
  );

  return v_row;
end;
$$;

-- ============================================================================
-- 19. STORAGE BUCKETS & POLICIES
-- ============================================================================
insert into storage.buckets (id, name, public)
values ('project-attachments', 'project-attachments', false)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('partner-avatars', 'partner-avatars', true)
on conflict (id) do nothing;

-- Project attachments: partner can upload/read their own folder (<uid>/...), admins can read all
create policy "attachments_partner_insert" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'project-attachments'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

create policy "attachments_select" on storage.objects
  for select to authenticated
  using (
    bucket_id = 'project-attachments'
    and (
      (storage.foldername(name))[1] = (select auth.uid())::text
      or public.is_any_admin()
    )
  );

-- Partner avatars: public read, partner write own folder
create policy "avatars_public_select" on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'partner-avatars');

create policy "avatars_partner_insert" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'partner-avatars'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

create policy "avatars_partner_update" on storage.objects
  for update to authenticated
  using (
    bucket_id = 'partner-avatars'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

-- ============================================================================
-- 20. SEED INITIAL SETTINGS, POLICY VERSIONS & SERVICE CATEGORIES
-- ============================================================================
insert into public.policy_versions (policy_type, version, title, summary, is_active)
values
  ('privacy_policy', '2.0', 'Softaculor Privacy Policy (including Partner Program)', 'Covers partner account data, client project submissions, commission records, and payout security.', true),
  ('terms_and_conditions', '2.0', 'Softaculor Terms & Partner Program Agreement', 'Covers agency services and Partner Program commission, approval, and payout terms.', true)
on conflict (policy_type, version) do nothing;

insert into public.commission_settings (
  default_currency,
  global_commission_type,
  global_commission_value,
  min_withdrawal_amount,
  available_payment_methods,
  withdrawal_processing_rules,
  require_admin_commission_approval
)
select 'GBP', 'percentage', 10.00, 50.00, '["bank_transfer", "paypal", "wise"]'::jsonb,
  'Withdrawals are reviewed within 2-3 business days. Commissions become withdrawable only after project completion and admin approval.', true
where not exists (select 1 from public.commission_settings);

insert into public.service_categories (slug, name, description, default_commission_type, default_commission_value, is_active, sort_order)
values
  ('web-development', 'Web Development', 'Custom websites, SaaS platforms, e-commerce stores, and web applications.', 'percentage', 10.00, true, 1),
  ('seo', 'SEO & Search Visibility', 'Technical SEO audits, keyword strategy, and organic growth.', 'percentage', 12.00, true, 2),
  ('graphic-design', 'Graphic Design & Branding', 'Brand identity, UI/UX design, logos, and marketing creatives.', 'percentage', 10.00, true, 3),
  ('meta-ads', 'Meta Ads Management', 'Facebook and Instagram performance ad campaigns.', 'percentage', 10.00, true, 4)
on conflict (slug) do nothing;
