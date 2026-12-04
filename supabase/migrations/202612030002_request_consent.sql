-- Store the visitor's consent with each concierge request.
-- Apply this additive migration once in the Supabase SQL Editor.
alter table public.concierge_requests
  add column if not exists consent_at timestamptz;
