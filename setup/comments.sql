-- Visitor comments for the arena. Paste all of this into the SQL editor of your Supabase project and press Run.
create table if not exists public.comments (
  id bigint generated always as identity primary key,
  topic text not null check (topic ~ '^[a-z]+-[a-z0-9-]{1,60}$'),
  who text not null default '' check (char_length(who) <= 40),
  win text not null default '' check (char_length(win) <= 40),
  body text not null check (char_length(btrim(body)) between 3 and 1200),
  ok boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists comments_topic on public.comments (topic, created_at desc);

-- Nobody can change or delete anything from the website. Visitors can only add, and only read what you approved.
alter table public.comments enable row level security;
revoke all on public.comments from anon, authenticated;
grant select (id, topic, who, win, body, created_at) on public.comments to anon;
grant insert (topic, who, win, body) on public.comments to anon;
drop policy if exists "read approved" on public.comments;
create policy "read approved" on public.comments for select to anon using (ok);
drop policy if exists "add unapproved" on public.comments;
create policy "add unapproved" on public.comments for insert to anon with check (ok = false);

-- A simple brake against spam: at most 30 new comments per minute for the whole site.
create or replace function public.comments_brake() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.comments where created_at > now() - interval '1 minute') >= 30 then
    raise exception 'Too many comments at once. Please try again in a minute.';
  end if;
  return new;
end $$;
drop trigger if exists comments_brake on public.comments;
create trigger comments_brake before insert on public.comments for each row execute function public.comments_brake();
