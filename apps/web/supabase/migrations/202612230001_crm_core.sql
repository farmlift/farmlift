-- FarmLift CRM core schema. Additive only: CRM objects use a crm_ prefix.
-- Do not apply to a live project until its existing schema/backup/ownership is confirmed.

create table if not exists public.crm_roles (
  role text primary key,
  display_name text not null,
  description text not null,
  created_at timestamptz not null default now(),
  check (role in ('super_admin', 'administrator', 'crm_manager', 'program_manager', 'communications_officer', 'staff_member'))
);
insert into public.crm_roles (role, display_name, description) values
  ('super_admin', 'Super Administrator', 'Controls CRM configuration and staff access.'),
  ('administrator', 'Administrator', 'Manages staff operations and CRM settings.'),
  ('crm_manager', 'CRM Manager', 'Manages contacts, leads, partnerships and communication workflows.'),
  ('program_manager', 'Program Manager', 'Manages assigned programs, leads and applications.'),
  ('communications_officer', 'Communications Officer', 'Manages approved customer communication and shared inbox workflows.'),
  ('staff_member', 'Staff Member', 'Uses CRM records and tasks within assigned responsibilities.')
on conflict (role) do nothing;

create table if not exists public.crm_profiles (
  user_id uuid primary key references auth.users(id) on delete restrict,
  display_name text not null check (length(trim(display_name)) between 1 and 120),
  role text not null references public.crm_roles(role) on delete restrict,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.crm_contacts (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (length(trim(full_name)) between 1 and 180),
  email text,
  phone text,
  whatsapp_number text,
  country text,
  organization text,
  communication_consent text not null default 'unknown' check (communication_consent in ('unknown', 'opted_in', 'opted_out')),
  consent_recorded_at timestamptz,
  consent_source text,
  source text not null default 'crm',
  archived_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (email is not null or phone is not null or whatsapp_number is not null)
);

create unique index if not exists crm_contacts_email_unique on public.crm_contacts (lower(email)) where email is not null and archived_at is null;
create index if not exists crm_contacts_name_idx on public.crm_contacts (lower(full_name));
create index if not exists crm_contacts_country_idx on public.crm_contacts (country);

create table if not exists public.crm_programs (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) between 1 and 180),
  summary text,
  country text,
  status text not null default 'draft' check (status in ('draft', 'active', 'paused', 'completed', 'archived')),
  starts_on date,
  ends_on date,
  created_by uuid references public.crm_profiles(user_id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (ends_on is null or starts_on is null or ends_on >= starts_on)
);

create table if not exists public.crm_leads (
  id uuid primary key default gen_random_uuid(),
  contact_id uuid not null references public.crm_contacts(id) on delete restrict,
  category text not null check (category in ('farmer', 'agricultural_worker', 'employer', 'organization', 'government', 'funding_partner', 'investor_donor', 'general')),
  program_id uuid references public.crm_programs(id) on delete set null,
  status text not null default 'new' check (status in ('new', 'unreviewed', 'contacted', 'qualified', 'under_review', 'pending_documentation', 'approved', 'rejected', 'converted', 'closed')),
  message text,
  source text not null default 'website',
  assigned_to uuid references public.crm_profiles(user_id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  archived_at timestamptz
);
create index if not exists crm_leads_status_created_idx on public.crm_leads (status, created_at desc) where archived_at is null;
create index if not exists crm_leads_assigned_idx on public.crm_leads (assigned_to, status) where archived_at is null;
create index if not exists crm_leads_contact_idx on public.crm_leads (contact_id);

create table if not exists public.crm_lead_assignments (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.crm_leads(id) on delete restrict,
  staff_user_id uuid not null references public.crm_profiles(user_id) on delete restrict,
  assigned_by uuid not null references public.crm_profiles(user_id) on delete restrict,
  created_at timestamptz not null default now(),
  ended_at timestamptz
);
create unique index if not exists crm_lead_assignments_current_unique on public.crm_lead_assignments (lead_id) where ended_at is null;

create table if not exists public.crm_applications (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique default ('FL-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 10))),
  contact_id uuid not null references public.crm_contacts(id) on delete restrict,
  program_id uuid references public.crm_programs(id) on delete restrict,
  application_type text not null check (application_type in ('farmer', 'agricultural_worker', 'employer', 'partnership', 'funding')),
  status text not null default 'submitted' check (status in ('submitted', 'under_review', 'pending_documentation', 'approved', 'rejected', 'withdrawn', 'closed')),
  message text,
  privacy_notice_version text not null,
  privacy_notice_accepted_at timestamptz not null,
  review_notes text,
  missing_documents text[] not null default array[]::text[],
  assigned_to uuid references public.crm_profiles(user_id) on delete set null,
  submitted_at timestamptz not null default now(),
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  archived_at timestamptz
);
create index if not exists crm_applications_status_submitted_idx on public.crm_applications (status, submitted_at desc) where archived_at is null;

create table if not exists public.crm_partnerships (
  id uuid primary key default gen_random_uuid(),
  contact_id uuid not null references public.crm_contacts(id) on delete restrict,
  organization text not null,
  category text not null check (category in ('employer', 'institution', 'government', 'funder', 'supplier', 'other')),
  status text not null default 'inquiry' check (status in ('inquiry', 'due_diligence', 'proposal', 'active', 'paused', 'completed', 'declined')),
  assigned_to uuid references public.crm_profiles(user_id) on delete set null,
  notes text,
  public_display_approved boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  archived_at timestamptz
);

create table if not exists public.crm_conversations (
  id uuid primary key default gen_random_uuid(),
  contact_id uuid not null references public.crm_contacts(id) on delete restrict,
  lead_id uuid references public.crm_leads(id) on delete set null,
  channel text not null check (channel in ('whatsapp', 'email', 'phone', 'other')),
  provider_phone_number_id text,
  status text not null default 'open' check (status in ('open', 'pending', 'closed')),
  assigned_to uuid references public.crm_profiles(user_id) on delete set null,
  last_message_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists crm_conversations_inbox_idx on public.crm_conversations (status, last_message_at desc);

create table if not exists public.crm_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.crm_conversations(id) on delete restrict,
  provider_message_id text unique,
  provider_media_id text,
  direction text not null check (direction in ('inbound', 'outbound')),
  message_type text not null default 'text',
  text_body text,
  media_storage_key text,
  sent_by uuid references public.crm_profiles(user_id) on delete set null,
  delivery_status text not null default 'received' check (delivery_status in ('queued', 'submitted', 'sent', 'delivered', 'read', 'failed', 'received', 'unknown')),
  provider_error_code text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists crm_messages_conversation_created_idx on public.crm_messages (conversation_id, created_at desc);

create table if not exists public.crm_message_statuses (
  id uuid primary key default gen_random_uuid(),
  message_id uuid not null references public.crm_messages(id) on delete restrict,
  provider_status text not null,
  provider_timestamp timestamptz,
  error_code text,
  received_at timestamptz not null default now(),
  unique (message_id, provider_status, provider_timestamp)
);

create table if not exists public.crm_followups (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references public.crm_leads(id) on delete restrict,
  contact_id uuid not null references public.crm_contacts(id) on delete restrict,
  assigned_to uuid not null references public.crm_profiles(user_id) on delete restrict,
  due_at timestamptz not null,
  status text not null default 'open' check (status in ('open', 'completed', 'cancelled', 'overdue')),
  summary text not null check (length(trim(summary)) between 1 and 500),
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists crm_followups_due_idx on public.crm_followups (assigned_to, due_at) where status = 'open';

create table if not exists public.crm_tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null check (length(trim(title)) between 1 and 240),
  description text,
  assigned_to uuid references public.crm_profiles(user_id) on delete set null,
  created_by uuid not null references public.crm_profiles(user_id) on delete restrict,
  lead_id uuid references public.crm_leads(id) on delete restrict,
  application_id uuid references public.crm_applications(id) on delete restrict,
  due_at timestamptz,
  status text not null default 'open' check (status in ('open', 'in_progress', 'completed', 'cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists crm_tasks_assigned_due_idx on public.crm_tasks (assigned_to, due_at) where status in ('open', 'in_progress');

create table if not exists public.crm_activities (
  id uuid primary key default gen_random_uuid(),
  actor_user_id uuid references public.crm_profiles(user_id) on delete set null,
  entity_type text not null,
  entity_id uuid not null,
  action text not null,
  detail jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists crm_activities_entity_idx on public.crm_activities (entity_type, entity_id, created_at desc);

create table if not exists public.crm_notifications (
  id uuid primary key default gen_random_uuid(),
  recipient_user_id uuid not null references public.crm_profiles(user_id) on delete restrict,
  category text not null check (category in ('lead', 'application', 'whatsapp', 'followup', 'system')),
  channel text not null check (channel in ('in_app', 'whatsapp_business', 'email')),
  entity_type text,
  entity_id uuid,
  delivery_status text not null default 'queued' check (delivery_status in ('queued', 'submitted', 'delivered', 'failed', 'skipped')),
  provider_message_id text unique,
  retry_count integer not null default 0 check (retry_count between 0 and 10),
  next_attempt_at timestamptz,
  last_error_code text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists crm_notifications_queue_idx on public.crm_notifications (next_attempt_at) where delivery_status in ('queued', 'failed');

create table if not exists public.crm_notification_preferences (
  user_id uuid not null references public.crm_profiles(user_id) on delete cascade,
  category text not null check (category in ('lead', 'application', 'whatsapp', 'followup', 'system')),
  channel text not null check (channel in ('in_app', 'whatsapp_business', 'email')),
  enabled boolean not null default false,
  recipient text,
  opt_in_at timestamptz,
  opt_in_source text,
  updated_at timestamptz not null default now(),
  primary key (user_id, category, channel),
  check (channel <> 'whatsapp_business' or (enabled = false or (recipient is not null and opt_in_at is not null)))
);

create table if not exists public.crm_webhook_events (
  id uuid primary key default gen_random_uuid(),
  provider text not null,
  provider_event_id text not null,
  event_type text not null,
  received_at timestamptz not null default now(),
  processed_at timestamptz,
  processing_status text not null default 'received' check (processing_status in ('received', 'processing', 'processed', 'failed', 'ignored')),
  minimal_payload jsonb not null default '{}'::jsonb,
  error_code text,
  unique (provider, provider_event_id)
);
create index if not exists crm_webhook_events_status_idx on public.crm_webhook_events (processing_status, received_at);

create table if not exists public.crm_settings (
  key text primary key,
  value jsonb not null,
  public_readable boolean not null default false,
  updated_by uuid references public.crm_profiles(user_id) on delete set null,
  updated_at timestamptz not null default now()
);
insert into public.crm_settings (key, value, public_readable)
values ('public_applications_enabled', 'false'::jsonb, false)
on conflict (key) do nothing;

create or replace function public.crm_is_active_staff()
returns boolean
language sql
stable
security definer
set search_path = pg_catalog, public
as $$
  select exists (
    select 1 from public.crm_profiles p
    where p.user_id = auth.uid() and p.active
  );
$$;

create or replace function public.crm_has_any_role(allowed_roles text[])
returns boolean
language sql
stable
security definer
set search_path = pg_catalog, public
as $$
  select exists (
    select 1 from public.crm_profiles p
    where p.user_id = auth.uid() and p.active and p.role = any(allowed_roles)
  );
$$;

create or replace function public.crm_create_lead(
  p_full_name text,
  p_email text,
  p_phone text,
  p_whatsapp_number text,
  p_country text,
  p_organization text,
  p_category text,
  p_program_id uuid,
  p_message text,
  p_source text
)
returns uuid
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  actor_id uuid := auth.uid();
  new_contact_id uuid;
  new_lead_id uuid;
begin
  if actor_id is null or not public.crm_is_active_staff() then
    raise exception 'staff access required' using errcode = '42501';
  end if;
  if length(trim(coalesce(p_full_name, ''))) not between 1 and 180 then
    raise exception 'invalid name' using errcode = '22023';
  end if;
  if coalesce(length(p_email), 0) > 254 or coalesce(length(p_phone), 0) > 40
    or coalesce(length(p_whatsapp_number), 0) > 40 or coalesce(length(p_country), 0) > 100
    or coalesce(length(p_organization), 0) > 180 or coalesce(length(p_message), 0) > 5000 then
    raise exception 'input too long' using errcode = '22023';
  end if;
  if nullif(trim(coalesce(p_email, '')), '') is null
    and nullif(trim(coalesce(p_phone, '')), '') is null
    and nullif(trim(coalesce(p_whatsapp_number, '')), '') is null then
    raise exception 'email or phone required' using errcode = '22023';
  end if;
  if p_category not in ('farmer', 'agricultural_worker', 'employer', 'organization', 'government', 'funding_partner', 'investor_donor', 'general') then
    raise exception 'invalid category' using errcode = '22023';
  end if;
  if p_source not in ('website', 'whatsapp', 'manual', 'partnership', 'program', 'other') then
    raise exception 'invalid source' using errcode = '22023';
  end if;

  insert into public.crm_contacts (full_name, email, phone, whatsapp_number, country, organization, source)
  values (
    trim(p_full_name), nullif(lower(trim(coalesce(p_email, ''))), ''),
    nullif(trim(coalesce(p_phone, '')), ''), nullif(trim(coalesce(p_whatsapp_number, '')), ''),
    nullif(trim(coalesce(p_country, '')), ''), nullif(trim(coalesce(p_organization, '')), ''), p_source
  ) returning id into new_contact_id;

  insert into public.crm_leads (contact_id, category, program_id, message, source, assigned_to)
  values (new_contact_id, p_category, p_program_id, nullif(trim(coalesce(p_message, '')), ''), p_source, actor_id)
  returning id into new_lead_id;

  insert into public.crm_activities (actor_user_id, entity_type, entity_id, action, detail)
  values (actor_id, 'lead', new_lead_id, 'created', jsonb_build_object('source', p_source, 'category', p_category));

  return new_lead_id;
end;
$$;

create or replace function public.crm_find_possible_duplicates(
  p_email text,
  p_phone text,
  p_whatsapp_number text
)
returns table (contact_id uuid, full_name text, match_type text)
language plpgsql
stable
security definer
set search_path = pg_catalog, public
as $$
declare
  actor_id uuid := auth.uid();
begin
  if actor_id is null or not public.crm_is_active_staff() then
    raise exception 'staff access required' using errcode = '42501';
  end if;

  return query
  select distinct on (candidate.id) candidate.id, candidate.full_name, candidate.match_type
  from (
    select c.id, c.full_name, 'email'::text as match_type, 1 as priority
    from public.crm_contacts c
    where c.archived_at is null and nullif(lower(trim(coalesce(p_email, ''))), '') is not null
      and lower(c.email) = lower(trim(p_email))
    union all
    select c.id, c.full_name, 'phone'::text as match_type, 2 as priority
    from public.crm_contacts c
    where c.archived_at is null and nullif(trim(coalesce(p_phone, '')), '') is not null
      and c.phone = trim(p_phone)
    union all
    select c.id, c.full_name, 'whatsapp'::text as match_type, 3 as priority
    from public.crm_contacts c
    where c.archived_at is null and nullif(trim(coalesce(p_whatsapp_number, '')), '') is not null
      and c.whatsapp_number = trim(p_whatsapp_number)
  ) candidate
  order by candidate.id, candidate.priority
  limit 10;
end;
$$;

create or replace function public.crm_review_application(
  p_application_id uuid,
  p_status text,
  p_review_notes text,
  p_missing_documents text[]
)
returns void
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  actor_id uuid := auth.uid();
begin
  if actor_id is null or not public.crm_has_any_role(array['super_admin', 'administrator', 'crm_manager', 'program_manager']) then
    raise exception 'reviewer access required' using errcode = '42501';
  end if;
  if p_status not in ('under_review', 'pending_documentation', 'approved', 'rejected', 'closed') then
    raise exception 'invalid review status' using errcode = '22023';
  end if;
  if coalesce(length(p_review_notes), 0) > 4000 or coalesce(array_length(p_missing_documents, 1), 0) > 30 then
    raise exception 'review detail too long' using errcode = '22023';
  end if;
  if exists (select 1 from unnest(coalesce(p_missing_documents, array[]::text[])) as doc(item) where length(trim(doc.item)) not between 1 and 160) then
    raise exception 'invalid missing-document item' using errcode = '22023';
  end if;

  update public.crm_applications
  set status = p_status,
      review_notes = nullif(trim(coalesce(p_review_notes, '')), ''),
      missing_documents = coalesce(p_missing_documents, array[]::text[]),
      reviewed_at = case when p_status in ('approved', 'rejected', 'closed') then now() else null end,
      assigned_to = coalesce(assigned_to, actor_id),
      updated_at = now()
  where id = p_application_id and archived_at is null;

  if not found then raise exception 'application not found' using errcode = 'P0002'; end if;

  insert into public.crm_activities (actor_user_id, entity_type, entity_id, action, detail)
  values (actor_id, 'application', p_application_id, 'review_updated', jsonb_build_object('status', p_status));
end;
$$;

-- Server-only WhatsApp ingestion. Input IDs make webhook retries idempotent.
create or replace function public.crm_ingest_whatsapp_message(
  p_provider_message_id text,
  p_from text,
  p_timestamp timestamptz,
  p_message_type text,
  p_text_body text,
  p_media_id text,
  p_phone_number_id text
)
returns uuid
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  contact_id uuid;
  conversation_id uuid;
  message_id uuid;
begin
  if nullif(p_provider_message_id, '') is null or length(p_provider_message_id) > 180
     or nullif(p_from, '') is null or length(p_from) > 40
     or nullif(p_phone_number_id, '') is null or length(p_phone_number_id) > 80
     or coalesce(length(p_text_body), 0) > 5000 or coalesce(length(p_media_id), 0) > 180 then
    raise exception 'invalid WhatsApp webhook message' using errcode = '22023';
  end if;
  if exists (select 1 from public.crm_messages m where m.provider_message_id = p_provider_message_id) then
    select m.id into message_id from public.crm_messages m where m.provider_message_id = p_provider_message_id;
    return message_id;
  end if;

  perform pg_advisory_xact_lock(hashtextextended('crm-wa-' || p_from, 0));
  select c.id into contact_id from public.crm_contacts c
  where c.archived_at is null and c.whatsapp_number = p_from
  order by c.created_at asc limit 1 for update;
  if contact_id is null then
    insert into public.crm_contacts (full_name, whatsapp_number, source)
    values ('WhatsApp contact ' || right(p_from, 4), p_from, 'whatsapp')
    returning id into contact_id;
  end if;

  select c.id into conversation_id from public.crm_conversations c
  where c.contact_id = contact_id and c.channel = 'whatsapp' and c.status <> 'closed'
  order by c.last_message_at desc nulls last limit 1 for update;
  if conversation_id is null then
    insert into public.crm_conversations (contact_id, channel, provider_phone_number_id, status)
    values (contact_id, 'whatsapp', p_phone_number_id, 'open') returning id into conversation_id;
  end if;

  insert into public.crm_messages (conversation_id, provider_message_id, provider_media_id, direction, message_type, text_body, delivery_status, created_at)
  values (conversation_id, p_provider_message_id, nullif(p_media_id, ''), 'inbound', coalesce(nullif(p_message_type, ''), 'unknown'), nullif(p_text_body, ''), 'received', coalesce(p_timestamp, now()))
  on conflict (provider_message_id) do nothing returning id into message_id;
  if message_id is null then
    select m.id into message_id from public.crm_messages m where m.provider_message_id = p_provider_message_id;
  end if;
  update public.crm_conversations set last_message_at = greatest(coalesce(last_message_at, p_timestamp, now()), coalesce(p_timestamp, now())), updated_at = now()
  where id = conversation_id;
  return message_id;
end;
$$;

create or replace function public.crm_apply_whatsapp_status(
  p_provider_message_id text,
  p_provider_status text,
  p_provider_timestamp timestamptz,
  p_error_code text
)
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  message_row_id uuid;
  normalized_status text := case p_provider_status when 'accepted' then 'submitted' when 'sent' then 'sent' when 'delivered' then 'delivered' when 'read' then 'read' when 'failed' then 'failed' else null end;
begin
  if normalized_status is null or nullif(p_provider_message_id, '') is null then return false; end if;
  select id into message_row_id from public.crm_messages where provider_message_id = p_provider_message_id;
  if message_row_id is null then return false; end if;
  insert into public.crm_message_statuses (message_id, provider_status, provider_timestamp, error_code)
  values (message_row_id, normalized_status, p_provider_timestamp, p_error_code)
  on conflict (message_id, provider_status, provider_timestamp) do nothing;
  update public.crm_messages set delivery_status = normalized_status, provider_error_code = p_error_code, updated_at = now()
  where id = message_row_id and (delivery_status not in ('read', 'delivered') or normalized_status in ('failed', 'delivered', 'read'));
  return true;
end;
$$;

revoke all on function public.crm_is_active_staff() from public, anon;
revoke all on function public.crm_has_any_role(text[]) from public, anon;
revoke all on function public.crm_create_lead(text, text, text, text, text, text, text, uuid, text, text) from public, anon;
revoke all on function public.crm_find_possible_duplicates(text, text, text) from public, anon;
revoke all on function public.crm_review_application(uuid, text, text, text[]) from public, anon;
revoke all on function public.crm_ingest_whatsapp_message(text, text, timestamptz, text, text, text, text) from public, anon, authenticated;
revoke all on function public.crm_apply_whatsapp_status(text, text, timestamptz, text) from public, anon, authenticated;
grant execute on function public.crm_is_active_staff() to authenticated;
grant execute on function public.crm_has_any_role(text[]) to authenticated;
grant execute on function public.crm_create_lead(text, text, text, text, text, text, text, uuid, text, text) to authenticated;
grant execute on function public.crm_find_possible_duplicates(text, text, text) to authenticated;
grant execute on function public.crm_review_application(uuid, text, text, text[]) to authenticated;
grant execute on function public.crm_ingest_whatsapp_message(text, text, timestamptz, text, text, text, text) to service_role;
grant execute on function public.crm_apply_whatsapp_status(text, text, timestamptz, text) to service_role;

-- Explicit table grants pair with RLS. Do not alter privileges on existing tables.
revoke all on table public.crm_roles, public.crm_profiles, public.crm_contacts, public.crm_programs,
  public.crm_leads, public.crm_lead_assignments, public.crm_applications,
  public.crm_partnerships, public.crm_conversations, public.crm_messages,
  public.crm_message_statuses, public.crm_followups, public.crm_tasks,
  public.crm_activities, public.crm_notifications,
  public.crm_notification_preferences, public.crm_webhook_events,
  public.crm_settings from anon, authenticated;
grant select on public.crm_profiles to authenticated;
grant select on public.crm_roles to authenticated;
grant select, insert, update on public.crm_contacts, public.crm_leads, public.crm_lead_assignments,
  public.crm_programs, public.crm_applications, public.crm_partnerships,
  public.crm_conversations, public.crm_messages, public.crm_message_statuses,
  public.crm_followups, public.crm_tasks, public.crm_activities,
  public.crm_notifications, public.crm_notification_preferences to authenticated;
grant select, update on public.crm_settings to authenticated;
revoke all on public.crm_webhook_events from anon, authenticated;

alter table public.crm_profiles enable row level security;
alter table public.crm_roles enable row level security;
alter table public.crm_contacts enable row level security;
alter table public.crm_programs enable row level security;
alter table public.crm_leads enable row level security;
alter table public.crm_lead_assignments enable row level security;
alter table public.crm_applications enable row level security;
alter table public.crm_partnerships enable row level security;
alter table public.crm_conversations enable row level security;
alter table public.crm_messages enable row level security;
alter table public.crm_message_statuses enable row level security;
alter table public.crm_followups enable row level security;
alter table public.crm_tasks enable row level security;
alter table public.crm_activities enable row level security;
alter table public.crm_notifications enable row level security;
alter table public.crm_notification_preferences enable row level security;
alter table public.crm_webhook_events enable row level security;
alter table public.crm_settings enable row level security;

create policy crm_profiles_select_self_or_admin on public.crm_profiles for select to authenticated
using (user_id = auth.uid() or public.crm_has_any_role(array['super_admin', 'administrator']));
create policy crm_roles_staff_select on public.crm_roles for select to authenticated using (public.crm_is_active_staff());

create policy crm_contacts_staff_select on public.crm_contacts for select to authenticated
using (public.crm_is_active_staff());
create policy crm_contacts_manager_insert on public.crm_contacts for insert to authenticated
with check (public.crm_has_any_role(array['super_admin', 'administrator', 'crm_manager', 'program_manager', 'communications_officer']));
create policy crm_contacts_manager_update on public.crm_contacts for update to authenticated
using (public.crm_has_any_role(array['super_admin', 'administrator', 'crm_manager', 'program_manager', 'communications_officer']))
with check (public.crm_has_any_role(array['super_admin', 'administrator', 'crm_manager', 'program_manager', 'communications_officer']));

create policy crm_programs_staff_select on public.crm_programs for select to authenticated using (public.crm_is_active_staff());
create policy crm_programs_manager_insert on public.crm_programs for insert to authenticated
with check (public.crm_has_any_role(array['super_admin', 'administrator', 'crm_manager', 'program_manager']));
create policy crm_programs_manager_update on public.crm_programs for update to authenticated
using (public.crm_has_any_role(array['super_admin', 'administrator', 'crm_manager', 'program_manager']))
with check (public.crm_has_any_role(array['super_admin', 'administrator', 'crm_manager', 'program_manager']));

create policy crm_leads_staff_select on public.crm_leads for select to authenticated using (public.crm_is_active_staff());
create policy crm_leads_staff_insert on public.crm_leads for insert to authenticated with check (public.crm_is_active_staff());
create policy crm_leads_manager_update on public.crm_leads for update to authenticated
using (public.crm_has_any_role(array['super_admin', 'administrator', 'crm_manager', 'program_manager']))
with check (public.crm_has_any_role(array['super_admin', 'administrator', 'crm_manager', 'program_manager']));
create policy crm_lead_assignments_staff_select on public.crm_lead_assignments for select to authenticated using (public.crm_is_active_staff());
create policy crm_lead_assignments_manager_insert on public.crm_lead_assignments for insert to authenticated
with check (public.crm_has_any_role(array['super_admin', 'administrator', 'crm_manager']));
create policy crm_lead_assignments_manager_update on public.crm_lead_assignments for update to authenticated
using (public.crm_has_any_role(array['super_admin', 'administrator', 'crm_manager']))
with check (public.crm_has_any_role(array['super_admin', 'administrator', 'crm_manager']));

create policy crm_applications_staff_select on public.crm_applications for select to authenticated using (public.crm_is_active_staff());
create policy crm_applications_staff_insert on public.crm_applications for insert to authenticated with check (public.crm_is_active_staff());
create policy crm_applications_reviewer_update on public.crm_applications for update to authenticated
using (public.crm_has_any_role(array['super_admin', 'administrator', 'crm_manager', 'program_manager']))
with check (public.crm_has_any_role(array['super_admin', 'administrator', 'crm_manager', 'program_manager']));

create policy crm_partnerships_staff_select on public.crm_partnerships for select to authenticated using (public.crm_is_active_staff());
create policy crm_partnerships_manager_insert on public.crm_partnerships for insert to authenticated
with check (public.crm_has_any_role(array['super_admin', 'administrator', 'crm_manager']));
create policy crm_partnerships_manager_update on public.crm_partnerships for update to authenticated
using (public.crm_has_any_role(array['super_admin', 'administrator', 'crm_manager']))
with check (public.crm_has_any_role(array['super_admin', 'administrator', 'crm_manager']));

create policy crm_conversations_staff_select on public.crm_conversations for select to authenticated using (public.crm_is_active_staff());
create policy crm_conversations_staff_insert on public.crm_conversations for insert to authenticated with check (public.crm_is_active_staff());
create policy crm_conversations_staff_update on public.crm_conversations for update to authenticated
using (public.crm_is_active_staff()) with check (public.crm_is_active_staff());
create policy crm_messages_staff_select on public.crm_messages for select to authenticated using (public.crm_is_active_staff());
create policy crm_messages_staff_insert on public.crm_messages for insert to authenticated
with check (public.crm_has_any_role(array['super_admin', 'administrator', 'crm_manager', 'communications_officer']));
create policy crm_messages_staff_update on public.crm_messages for update to authenticated
using (public.crm_has_any_role(array['super_admin', 'administrator', 'crm_manager', 'communications_officer']))
with check (public.crm_has_any_role(array['super_admin', 'administrator', 'crm_manager', 'communications_officer']));
create policy crm_message_statuses_staff_select on public.crm_message_statuses for select to authenticated using (public.crm_is_active_staff());
create policy crm_message_statuses_staff_insert on public.crm_message_statuses for insert to authenticated
with check (public.crm_has_any_role(array['super_admin', 'administrator', 'crm_manager', 'communications_officer']));

create policy crm_followups_staff_select on public.crm_followups for select to authenticated using (public.crm_is_active_staff());
create policy crm_followups_assigned_insert on public.crm_followups for insert to authenticated
with check (public.crm_is_active_staff() and (assigned_to = auth.uid() or public.crm_has_any_role(array['super_admin', 'administrator', 'crm_manager'])));
create policy crm_followups_assigned_update on public.crm_followups for update to authenticated
using (assigned_to = auth.uid() or public.crm_has_any_role(array['super_admin', 'administrator', 'crm_manager']))
with check (assigned_to = auth.uid() or public.crm_has_any_role(array['super_admin', 'administrator', 'crm_manager']));
create policy crm_tasks_staff_select on public.crm_tasks for select to authenticated using (public.crm_is_active_staff());
create policy crm_tasks_owner_insert on public.crm_tasks for insert to authenticated
with check (public.crm_is_active_staff() and created_by = auth.uid() and (assigned_to = auth.uid() or public.crm_has_any_role(array['super_admin', 'administrator', 'crm_manager'])));
create policy crm_tasks_owner_update on public.crm_tasks for update to authenticated
using (created_by = auth.uid() or assigned_to = auth.uid() or public.crm_has_any_role(array['super_admin', 'administrator', 'crm_manager']))
with check (assigned_to = auth.uid() or public.crm_has_any_role(array['super_admin', 'administrator', 'crm_manager']));

create policy crm_activities_staff_select on public.crm_activities for select to authenticated using (public.crm_is_active_staff());
create policy crm_activities_staff_insert on public.crm_activities for insert to authenticated
with check (public.crm_is_active_staff() and actor_user_id = auth.uid());
create policy crm_notifications_staff_select on public.crm_notifications for select to authenticated
using (recipient_user_id = auth.uid() or public.crm_has_any_role(array['super_admin', 'administrator', 'crm_manager']));
create policy crm_preferences_owner_select on public.crm_notification_preferences for select to authenticated
using (user_id = auth.uid() or public.crm_has_any_role(array['super_admin', 'administrator']));
create policy crm_preferences_owner_insert on public.crm_notification_preferences for insert to authenticated
with check (user_id = auth.uid() and public.crm_is_active_staff());
create policy crm_preferences_owner_update on public.crm_notification_preferences for update to authenticated
using (user_id = auth.uid() or public.crm_has_any_role(array['super_admin', 'administrator']))
with check (user_id = auth.uid() or public.crm_has_any_role(array['super_admin', 'administrator']));
create policy crm_settings_admin_select on public.crm_settings for select to authenticated
using (public_readable or public.crm_has_any_role(array['super_admin', 'administrator']));
create policy crm_settings_admin_update on public.crm_settings for update to authenticated
using (public.crm_has_any_role(array['super_admin', 'administrator']))
with check (public.crm_has_any_role(array['super_admin', 'administrator']));

comment on table public.crm_webhook_events is 'Server-only webhook idempotency ledger. Never grant direct client access or persist raw secrets.';
comment on column public.crm_contacts.communication_consent is 'Consent state is explicit; unknown is never treated as opt-in.';
comment on column public.crm_partnerships.public_display_approved is 'Public partner display requires separate documented approval.';
comment on column public.crm_notification_preferences.recipient is 'Personal recipient requires recorded opt-in before enabling outbound messaging.';
