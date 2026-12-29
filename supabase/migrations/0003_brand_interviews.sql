-- SiTopiRimba Brand Guidelines Discovery Interview responses.
-- Run in the Supabase SQL editor (or `supabase db push`).
-- Allows the owner to submit answers from the shareable /brand-interview page
-- without login friction, and lets the team view the recorded summary at
-- /brand-interview/summary.

create table if not exists public.brand_interview_responses (
  id uuid primary key default gen_random_uuid(),
  respondent_name text not null check (char_length(trim(respondent_name)) between 1 and 160),
  respondent_role text,
  summary_correction text,
  answers jsonb not null default '{}'::jsonb,
  additional_notes text,
  markdown_summary text not null check (char_length(markdown_summary) between 1 and 40000),
  created_at timestamptz not null default now()
);

create index if not exists brand_interview_responses_created_idx
  on public.brand_interview_responses (created_at desc);

alter table public.brand_interview_responses enable row level security;

drop policy if exists "brand_interview: public insert" on public.brand_interview_responses;
create policy "brand_interview: public insert" on public.brand_interview_responses
  for insert to anon, authenticated
  with check (char_length(trim(respondent_name)) between 1 and 160);

drop policy if exists "brand_interview: public read" on public.brand_interview_responses;
create policy "brand_interview: public read" on public.brand_interview_responses
  for select to anon, authenticated
  using (true);

drop policy if exists "brand_interview: admin delete" on public.brand_interview_responses;
create policy "brand_interview: admin delete" on public.brand_interview_responses
  for delete to authenticated
  using (public.is_admin());
