-- SiTopiRimba client portal: schema, RLS, step templates, photo storage.
-- Run in the Supabase SQL editor (or `supabase db push`).
--
-- Identity model: clients log in with a WhatsApp OTP (Supabase phone auth).
-- The verified phone number in the JWT ("phone" claim, digits only, e.g.
-- 6281234567890) is matched against projects.client_phone, so admins can create
-- a project for a client before the client has ever signed in.
-- Admins are rows in public.staff (matched by the same phone claim).

create type public.service_type as enum ('1A', '1B');
create type public.step_status as enum ('pending', 'in_progress', 'done');
create type public.project_status as enum ('active', 'completed', 'cancelled');
create type public.invoice_status as enum ('unpaid', 'paid', 'void');

-- ---------------------------------------------------------------- helpers
create or replace function public.jwt_phone()
returns text language sql stable as $$
  select nullif(auth.jwt() ->> 'phone', '')
$$;

create table public.staff (
  phone text primary key check (phone ~ '^[0-9]{9,15}$'),
  name text not null,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.staff where phone = public.jwt_phone())
$$;

-- ------------------------------------------------------------------ tables
create table public.projects (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  client_phone text not null check (client_phone ~ '^[0-9]{9,15}$'),
  plot_name text not null,
  location text not null,
  altitude_masl integer,
  area_ha numeric(6, 2),
  service_type public.service_type not null,
  status public.project_status not null default 'active',
  start_date date,
  end_date date,
  next_visit_date date,
  field_lead text,
  created_at timestamptz not null default now()
);
create index projects_client_phone_idx on public.projects (client_phone);

create or replace function public.owns_project(pid uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.projects
    where id = pid and client_phone = public.jwt_phone()
  )
$$;

create table public.project_steps (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  position smallint not null,
  title text not null,
  description text,
  status public.step_status not null default 'pending',
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  unique (project_id, position)
);

create table public.project_updates (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  step_id uuid references public.project_steps (id) on delete set null,
  body text not null check (char_length(body) between 1 and 4000),
  photo_paths text[] not null default '{}',
  created_at timestamptz not null default now()
);
create index project_updates_project_idx on public.project_updates (project_id, created_at desc);

create table public.invoices (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  number text not null unique,
  description text not null,
  amount_idr bigint not null check (amount_idr >= 0),
  due_date date,
  status public.invoice_status not null default 'unpaid',
  paid_at timestamptz,
  created_at timestamptz not null default now()
);
create index invoices_project_idx on public.invoices (project_id);

-- ----------------------------------------- step templates (service 1A / 1B)
create or replace function public.seed_project_steps()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.service_type = '1A' then
    insert into public.project_steps (project_id, position, title, description) values
      (new.id, 1, 'Bibit', 'Pilih bibit unggul.'),
      (new.id, 2, 'Semai', 'Semai di bedengan atau polybag.'),
      (new.id, 3, 'Rawat Bibit', 'Siram, pasang naungan, dan beri pupuk ringan.'),
      (new.id, 4, 'Siapkan Lahan', 'Bersihkan lahan, buat lubang tanam 60x60 cm, isi kompos, lalu diamkan 3 bulan.'),
      (new.id, 5, 'Pindah Tanam', 'Pindah setelah bibit kuat dan tanah dalam lubang tanam sudah matang.');
  else
    insert into public.project_steps (project_id, position, title, description) values
      (new.id, 1, 'Pembersihan', 'Babat gulma dan bersihkan piringan pohon.'),
      (new.id, 2, 'Pemupukan', 'Dilakukan setiap 3 bulan.'),
      (new.id, 3, 'Pemangkasan', 'Pangkas tajuk dan tunas air.'),
      (new.id, 4, 'Hama & Penyakit', 'Pantau dan tangani serangan hama dan penyakit.'),
      (new.id, 5, 'Panen Cherry Merah', 'Panen selektif buah yang sudah merah.');
  end if;
  return new;
end;
$$;

create trigger projects_seed_steps
  after insert on public.projects
  for each row execute function public.seed_project_steps();

-- ------------------------------------------------------------ row security
alter table public.staff enable row level security;
alter table public.projects enable row level security;
alter table public.project_steps enable row level security;
alter table public.project_updates enable row level security;
alter table public.invoices enable row level security;

create policy "staff reads own row" on public.staff
  for select using (phone = public.jwt_phone());

create policy "projects: client reads own" on public.projects
  for select using (client_phone = public.jwt_phone());
create policy "projects: admin all" on public.projects
  for all using (public.is_admin()) with check (public.is_admin());

create policy "steps: client reads own" on public.project_steps
  for select using (public.owns_project(project_id));
create policy "steps: admin all" on public.project_steps
  for all using (public.is_admin()) with check (public.is_admin());

create policy "updates: client reads own" on public.project_updates
  for select using (public.owns_project(project_id));
create policy "updates: admin all" on public.project_updates
  for all using (public.is_admin()) with check (public.is_admin());

create policy "invoices: client reads own" on public.invoices
  for select using (public.owns_project(project_id) and status <> 'void');
create policy "invoices: admin all" on public.invoices
  for all using (public.is_admin()) with check (public.is_admin());

-- ------------------------------------------------------------ photo storage
-- Private bucket. Objects live under "<project_id>/<file>".
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('project-photos', 'project-photos', false, 10485760,
        array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

create policy "photos: admin manage" on storage.objects
  for all to authenticated
  using (bucket_id = 'project-photos' and public.is_admin())
  with check (bucket_id = 'project-photos' and public.is_admin());

create policy "photos: client reads own project" on storage.objects
  for select to authenticated
  using (
    bucket_id = 'project-photos'
    and exists (
      select 1 from public.projects p
      where p.id::text = (storage.foldername(name))[1]
        and p.client_phone = public.jwt_phone()
    )
  );

-- ----------------------------------------------------------- first admin
-- After applying this migration, add yourself (digits only, country code 62):
--   insert into public.staff (phone, name) values ('6281234567890', 'Nama Admin');
