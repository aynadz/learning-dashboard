-- ============================================================
-- Learning Dashboard — Supabase Database Setup
-- Run this in: Supabase Dashboard > SQL Editor > New Query
-- ============================================================

-- 1. Create the courses table
create table if not exists public.courses (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  progress    integer not null default 0 check (progress >= 0 and progress <= 100),
  icon_name   text not null default 'BookOpen',
  created_at  timestamptz not null default now()
);

-- 2. Enable Row Level Security (always enable RLS on public tables)
alter table public.courses enable row level security;

-- 3. Allow anonymous reads (the anon key can SELECT — safe for a dashboard)
create policy "Allow public read access"
  on public.courses
  for select
  to anon
  using (true);

-- 4. Seed mock data — 4 courses matching our icon registry
insert into public.courses (title, progress, icon_name) values
  ('Advanced React Patterns',         75, 'Code2'),
  ('Database Design Fundamentals',    42, 'Database'),
  ('TypeScript Deep Dive',            88, 'Braces'),
  ('System Design & Architecture',    20, 'Network');

-- 5. Verify
select * from public.courses order by created_at;
