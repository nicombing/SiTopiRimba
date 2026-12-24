-- Test accounts for quick QA without waiting on email delivery.
-- Creates:
--   client1  / sitopirimba  (client1@sitopirimba.local)
--   pekerja1 / sitopirimba  (pekerja1@sitopirimba.local, registered in public.staff)
-- Plus one demo 1B project for client1. Remove or delete these users before production.

do $$
declare
  v_client_id uuid;
  v_worker_id uuid;
  v_project_id uuid;
  v_step1_id uuid;
  v_step2_id uuid;
begin
  -- 1. client1
  select id into v_client_id from auth.users where email = 'client1@sitopirimba.local';
  if v_client_id is null then
    v_client_id := gen_random_uuid();
    insert into auth.users (
      instance_id, id, aud, role, email, encrypted_password,
      email_confirmed_at, confirmation_token, recovery_token,
      email_change_token_new, email_change, email_change_token_current,
      reauthentication_token, raw_app_meta_data, raw_user_meta_data,
      created_at, updated_at, is_sso_user, is_anonymous
    ) values (
      '00000000-0000-0000-0000-000000000000',
      v_client_id, 'authenticated', 'authenticated',
      'client1@sitopirimba.local',
      extensions.crypt('sitopirimba', extensions.gen_salt('bf')),
      now(), '', '', '', '', '', '',
      '{"provider":"email","providers":["email"]}'::jsonb,
      '{"username":"client1","name":"Client Demo"}'::jsonb,
      now(), now(), false, false
    );
    insert into auth.identities (
      id, user_id, identity_data, provider, provider_id, last_sign_in_at, created_at, updated_at
    ) values (
      gen_random_uuid(), v_client_id,
      jsonb_build_object('sub', v_client_id::text, 'email', 'client1@sitopirimba.local', 'email_verified', true),
      'email', v_client_id::text, now(), now(), now()
    );
  end if;

  -- 2. pekerja1
  select id into v_worker_id from auth.users where email = 'pekerja1@sitopirimba.local';
  if v_worker_id is null then
    v_worker_id := gen_random_uuid();
    insert into auth.users (
      instance_id, id, aud, role, email, encrypted_password,
      email_confirmed_at, confirmation_token, recovery_token,
      email_change_token_new, email_change, email_change_token_current,
      reauthentication_token, raw_app_meta_data, raw_user_meta_data,
      created_at, updated_at, is_sso_user, is_anonymous
    ) values (
      '00000000-0000-0000-0000-000000000000',
      v_worker_id, 'authenticated', 'authenticated',
      'pekerja1@sitopirimba.local',
      extensions.crypt('sitopirimba', extensions.gen_salt('bf')),
      now(), '', '', '', '', '', '',
      '{"provider":"email","providers":["email"]}'::jsonb,
      '{"username":"pekerja1","name":"Pekerja 1"}'::jsonb,
      now(), now(), false, false
    );
    insert into auth.identities (
      id, user_id, identity_data, provider, provider_id, last_sign_in_at, created_at, updated_at
    ) values (
      gen_random_uuid(), v_worker_id,
      jsonb_build_object('sub', v_worker_id::text, 'email', 'pekerja1@sitopirimba.local', 'email_verified', true),
      'email', v_worker_id::text, now(), now(), now()
    );
  end if;

  -- Register pekerja1 as staff/admin
  insert into public.staff (email, name)
  select 'pekerja1@sitopirimba.local', 'Pekerja 1'
  where not exists (
    select 1 from public.staff where lower(email) = 'pekerja1@sitopirimba.local'
  );

  -- 3. Seed one demo project for client1 if none exists yet
  if not exists (
    select 1 from public.projects where lower(client_email) = 'client1@sitopirimba.local'
  ) then
    insert into public.projects (
      client_name, client_email, client_phone, plot_name, location,
      altitude_masl, area_ha, service_type, status, start_date, next_visit_date, field_lead
    ) values (
      'Client Demo', 'client1@sitopirimba.local', '6281234567890',
      'Kebun Kopi Cisarua (Demo)', 'Cisarua, Bogor',
      1200, 1.00, '1B', 'active',
      current_date - interval '14 days',
      current_date + interval '7 days',
      'Pekerja 1'
    ) returning id into v_project_id;

    select id into v_step1_id from public.project_steps where project_id = v_project_id and position = 1;
    select id into v_step2_id from public.project_steps where project_id = v_project_id and position = 2;

    update public.project_steps
      set status = 'done', completed_at = now() - interval '7 days', updated_at = now() - interval '7 days'
      where id = v_step1_id;

    update public.project_steps
      set status = 'in_progress', updated_at = now() - interval '2 days'
      where id = v_step2_id;

    insert into public.project_updates (project_id, step_id, body)
    values (
      v_project_id,
      v_step1_id,
      'Pembersihan gulma dan pembuatan piringan pada ±150 pohon kopi Arabika di blok atas selesai dikerjakan oleh 4 anggota tim.'
    );

    insert into public.invoices (project_id, number, description, amount_idr, due_date, status)
    values (
      v_project_id,
      'INV-DEMO-001',
      'Termin 1 — Pembersihan lahan & pemupukan awal (1 Ha)',
      4500000,
      current_date + interval '14 days',
      'unpaid'
    );
  end if;
end $$;
