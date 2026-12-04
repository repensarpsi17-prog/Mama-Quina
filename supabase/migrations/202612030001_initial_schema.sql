-- Mama Quina: initial operational schema
-- Apply only after creating the Supabase project and reviewing the security checklist.

create extension if not exists pgcrypto;

create type public.request_status as enum (
  'new',
  'reviewing',
  'proposal_sent',
  'confirmed',
  'in_service',
  'completed',
  'waiting_client',
  'declined',
  'cancelled'
);

create type public.staff_role as enum ('admin', 'concierge');

create table public.staff_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  role public.staff_role not null default 'concierge',
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.staff_profiles p
    where p.user_id = auth.uid() and p.active = true
  );
$$;

create table public.clients (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 120),
  email text not null unique check (char_length(email) <= 254),
  country text not null check (char_length(country) between 2 and 80),
  preferred_language text not null default 'PT' check (preferred_language in ('PT','EN','ES')),
  consent_at timestamptz not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.concierge_requests (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.clients(id) on delete set null,
  reference_code text not null unique default ('MQ-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8))),
  client_name text not null check (char_length(client_name) between 2 and 120),
  client_email text not null check (char_length(client_email) <= 254),
  country text not null check (char_length(country) between 2 and 80),
  category text not null check (char_length(category) between 2 and 100),
  requested_period text,
  details text not null check (char_length(details) between 5 and 3000),
  language text not null default 'PT' check (language in ('PT','EN','ES')),
  status public.request_status not null default 'new',
  assigned_to uuid references public.staff_profiles(user_id) on delete set null,
  internal_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.partners (
  id uuid primary key default gen_random_uuid(),
  business_name text not null,
  category text not null,
  contact_name text,
  business_email text,
  business_phone text,
  service_area text,
  verification_status text not null default 'pending'
    check (verification_status in ('pending','under_review','approved','inactive','rejected')),
  internal_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.audit_events (
  id bigint generated always as identity primary key,
  actor uuid references auth.users(id) on delete set null,
  event_type text not null,
  entity_type text not null,
  entity_id uuid,
  created_at timestamptz not null default now()
);

create index concierge_requests_status_created_idx
  on public.concierge_requests(status, created_at desc);
create index concierge_requests_email_idx
  on public.concierge_requests(lower(client_email));
create index partners_category_status_idx
  on public.partners(category, verification_status);

alter table public.staff_profiles enable row level security;
alter table public.clients enable row level security;
alter table public.concierge_requests enable row level security;
alter table public.partners enable row level security;
alter table public.audit_events enable row level security;

revoke execute on function public.is_staff() from public;
revoke execute on function public.is_staff() from anon;
grant execute on function public.is_staff() to authenticated;

-- Explicit table privileges: RLS policies below still decide which rows are visible.
revoke all on table public.staff_profiles, public.clients, public.concierge_requests,
  public.partners, public.audit_events from anon, authenticated;
grant select on table public.staff_profiles to authenticated;
grant select, update on table public.clients to authenticated;
grant select, update on table public.concierge_requests to authenticated;
grant select, insert, update on table public.partners to authenticated;
grant select on table public.audit_events to authenticated;

create policy "Staff can view own profile"
  on public.staff_profiles for select
  to authenticated
  using (user_id = auth.uid());

create policy "Staff can view clients"
  on public.clients for select
  to authenticated
  using (public.is_staff());

create policy "Staff can update clients"
  on public.clients for update
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

create policy "Staff can view requests"
  on public.concierge_requests for select
  to authenticated
  using (public.is_staff());

create policy "Staff can update requests"
  on public.concierge_requests for update
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

create policy "Staff can view partners"
  on public.partners for select
  to authenticated
  using (public.is_staff());

create policy "Staff can insert partners"
  on public.partners for insert
  to authenticated
  with check (public.is_staff());

create policy "Staff can update partners"
  on public.partners for update
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

create policy "Staff can view audit events"
  on public.audit_events for select
  to authenticated
  using (public.is_staff());

-- Deliberately no anon/authenticated insert policy on concierge_requests.
-- Public requests must pass through the Edge Function using server-side secrets.
-- Never expose the service_role key in browser code.
