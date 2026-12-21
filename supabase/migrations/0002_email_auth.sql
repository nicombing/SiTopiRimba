-- Switch portal identity from WhatsApp/phone OTP to Supabase Email auth
-- (Magic Link or 6-digit email OTP). Keeps client_phone as optional contact info.

-- 1. Staff: allow email-based admins while preserving any existing phone rows
alter table public.staff add column if not exists id uuid not null default gen_random_uuid();
alter table public.staff drop constraint if exists staff_pkey;
alter table public.staff add primary key (id);
alter table public.staff alter column phone drop not null;
create unique index if not exists staff_phone_unique_idx
  on public.staff (phone) where phone is not null;

alter table public.staff add column if not exists email text;
create unique index if not exists staff_email_lower_idx
  on public.staff (lower(email)) where email is not null;

-- 2. Projects: add client_email for portal login, make client_phone optional
alter table public.projects add column if not exists client_email text;
alter table public.projects alter column client_phone drop not null;
create index if not exists projects_client_email_idx
  on public.projects (lower(client_email));

-- 3. JWT email helper & updated security-definer checks
create or replace function public.jwt_email()
returns text language sql stable as $$
  select lower(nullif(auth.jwt() ->> 'email', ''))
$$;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.staff
    where email is not null and lower(email) = public.jwt_email()
  )
$$;

create or replace function public.owns_project(pid uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.projects
    where id = pid
      and client_email is not null
      and lower(client_email) = public.jwt_email()
  )
$$;

-- 4. Replace phone-based RLS policies with email-based policies
drop policy if exists "staff reads own row" on public.staff;
create policy "staff reads own row" on public.staff
  for select using (email is not null and lower(email) = public.jwt_email());

drop policy if exists "projects: client reads own" on public.projects;
create policy "projects: client reads own" on public.projects
  for select using (client_email is not null and lower(client_email) = public.jwt_email());

drop policy if exists "photos: client reads own project" on storage.objects;
create policy "photos: client reads own project" on storage.objects
  for select to authenticated
  using (
    bucket_id = 'project-photos'
    and exists (
      select 1 from public.projects p
      where p.id::text = (storage.foldername(name))[1]
        and p.client_email is not null
        and lower(p.client_email) = public.jwt_email()
    )
  );
