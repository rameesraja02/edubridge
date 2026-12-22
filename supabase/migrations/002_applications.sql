create table public.applications (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  opportunity_id text not null,
  status text not null default 'Planning' check (status in ('Planning','Applied','Interview','Selected','Rejected')),
  primary key (user_id, opportunity_id)
);
alter table public.applications enable row level security;
create policy "own applications" on public.applications for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
grant select, insert, update, delete on public.applications to authenticated;
