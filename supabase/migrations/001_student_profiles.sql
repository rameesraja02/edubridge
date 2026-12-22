create table public.student_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null check (char_length(trim(full_name)) between 1 and 200),
  college text, degree text, department text, academic_year text,
  technical_skills text, career_interests text, preferred_role text
);
alter table public.student_profiles enable row level security;
create policy "read own" on public.student_profiles for select to authenticated using ((select auth.uid()) = id);
create policy "insert own" on public.student_profiles for insert to authenticated with check ((select auth.uid()) = id);
create policy "update own" on public.student_profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
grant select, insert, update on public.student_profiles to authenticated;
