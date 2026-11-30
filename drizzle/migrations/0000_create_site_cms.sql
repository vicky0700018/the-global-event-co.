create type public.app_role as enum ('admin', 'user');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.user_roles where user_id = _user_id and role = _role) $$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

create policy "Users read own roles" on public.user_roles for select to authenticated
using (user_id = (select auth.uid()));

-- Site content: one row per editable section
create table public.site_content (
  key text primary key check (char_length(key) between 1 and 60),
  data jsonb not null,
  updated_at timestamptz not null default now()
);
grant select on public.site_content to anon, authenticated;
grant insert, update, delete on public.site_content to authenticated;
grant all on public.site_content to service_role;
alter table public.site_content enable row level security;
create policy "Anyone can read site content" on public.site_content for select to anon, authenticated using (true);
create policy "Admins insert site content" on public.site_content for insert to authenticated
with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins update site content" on public.site_content for update to authenticated
using ((select public.has_role((select auth.uid()), 'admin')))
with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins delete site content" on public.site_content for delete to authenticated
using ((select public.has_role((select auth.uid()), 'admin')));

-- Enquiries
create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  phone text not null check (char_length(phone) between 5 and 30),
  email text not null check (char_length(email) between 3 and 255),
  event_date text check (char_length(event_date) <= 40),
  service text check (char_length(service) <= 120),
  budget text check (char_length(budget) <= 120),
  message text check (char_length(message) <= 2000),
  status text not null default 'unread' check (status in ('unread','contacted','archived')),
  created_at timestamptz not null default now()
);
create index inquiries_created_at_idx on public.inquiries (created_at desc);
grant insert on public.inquiries to anon;
grant select, insert, update, delete on public.inquiries to authenticated;
grant all on public.inquiries to service_role;
alter table public.inquiries enable row level security;
create policy "Anyone can submit an enquiry" on public.inquiries for insert to anon, authenticated
with check (status = 'unread');
create policy "Admins read enquiries" on public.inquiries for select to authenticated
using ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins update enquiries" on public.inquiries for update to authenticated
using ((select public.has_role((select auth.uid()), 'admin')))
with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins delete enquiries" on public.inquiries for delete to authenticated
using ((select public.has_role((select auth.uid()), 'admin')));

-- Testimonials
create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  partner_name text check (char_length(partner_name) <= 120),
  email text check (char_length(email) <= 255),
  relationship text check (char_length(relationship) <= 80),
  location text check (char_length(location) <= 160),
  event_date text check (char_length(event_date) <= 40),
  category text check (char_length(category) <= 80),
  rating int not null default 5 check (rating between 1 and 5),
  review text not null check (char_length(review) between 10 and 2000),
  image text check (char_length(image) <= 600),
  video_url text check (char_length(video_url) <= 600),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  featured boolean not null default false,
  admin_notes text check (char_length(admin_notes) <= 1000),
  created_at timestamptz not null default now()
);
create index testimonials_status_idx on public.testimonials (status, created_at desc);
grant select (id, name, partner_name, relationship, location, event_date, category, rating, review, image, video_url, status, featured, created_at)
  on public.testimonials to anon;
grant insert on public.testimonials to anon;
grant select, insert, update, delete on public.testimonials to authenticated;
grant all on public.testimonials to service_role;
alter table public.testimonials enable row level security;
create policy "Public reads approved testimonials" on public.testimonials for select to anon
using (status = 'approved');
create policy "Admins read all testimonials" on public.testimonials for select to authenticated
using ((select public.has_role((select auth.uid()), 'admin')));
create policy "Visitors submit pending testimonials" on public.testimonials for insert to anon
with check (status = 'pending' and featured = false and admin_notes is null);
create policy "Admins insert testimonials" on public.testimonials for insert to authenticated
with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins update testimonials" on public.testimonials for update to authenticated
using ((select public.has_role((select auth.uid()), 'admin')))
with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins delete testimonials" on public.testimonials for delete to authenticated
using ((select public.has_role((select auth.uid()), 'admin')));