create table public.admins (user_id uuid primary key references auth.users (id) on delete cascade);
alter table public.admins enable row level security;
create policy "see own admin row" on public.admins for select to authenticated using (user_id = auth.uid());
grant select on public.admins to authenticated;
create function public.is_admin() returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;

create table public.opportunities (
  id text primary key default gen_random_uuid()::text,
  title text not null, org text not null,
  category text not null check (category in ('Internship','Hackathon','Scholarship','Online Course','Certification')),
  location text not null, eligibility text not null, deadline date not null, description text not null,
  link text check (link is null or link like 'https://%'),
  skills text[] not null default '{}', careers text[] not null default '{}'
);
alter table public.opportunities enable row level security;
create policy "anyone reads" on public.opportunities for select using (true);
create policy "admin writes" on public.opportunities for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select on public.opportunities to anon, authenticated;
grant insert, update, delete on public.opportunities to authenticated;
create policy "admin reads profiles" on public.student_profiles for select to authenticated using (public.is_admin());
create policy "admin reads applications" on public.applications for select to authenticated using (public.is_admin());

insert into public.opportunities (id,title,org,category,location,eligibility,deadline,description,skills,careers) values
('1','Frontend Internship (Sample)','Sample Labs','Internship','Remote','2nd to 4th year students','2027-02-15','Build React interfaces with a mentor.','{HTML,CSS,JavaScript,React}','{Full Stack Developer,UI/UX Designer}'),
('2','Campus Build Hackathon (Sample)','Demo College','Hackathon','Chennai','Any degree, teams of 2 to 4','2027-01-20','A 36-hour product building event.','{JavaScript,Git}','{Full Stack Developer,AI/ML Engineer}'),
('3','Merit Scholarship (Sample)','Example Trust','Scholarship','India','Undergraduates with CGPA 8 or higher','2027-03-31','Tuition support for one academic year.','{}','{}'),
('4','Python for Data (Sample)','Sample Academy','Online Course','Remote','Open to all','2027-04-10','Pandas, charts and a final project.','{Python,Pandas}','{Data Analyst,AI/ML Engineer}'),
('5','Cloud Basics Certificate (Sample)','Demo Institute','Certification','Remote','Basic networking knowledge','2027-02-28','Core cloud concepts with a timed assessment.','{AWS,Networking}','{Cloud Engineer,Cybersecurity Analyst}');
