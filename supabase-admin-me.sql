-- Studymatch: unlimited AI and tokens for admins. Run once in Supabase -> SQL Editor.

-- 1) Admin table (already there if you ran supabase-admin.sql; safe to run again).
create table if not exists public.admins (user_id uuid primary key);
alter table public.admins enable row level security;
create or replace function public.is_admin() returns boolean
language sql security definer set search_path = public stable
as $$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;

-- 2) Tokens: admins get 1,000,000 bonus tokens, so they can unlock every item.
-- (Only if server-side tokens, supabase-tokens.sql, are installed. Otherwise the app adds the bonus itself.)
do $do$ begin
  if to_regclass('public.token_events') is not null and to_regprocedure('public.token_day(timestamptz)') is not null then
    execute $f$
create or replace function public.token_summary(uid uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  with
  msg as (
    select token_day(created_at) d, count(*) n from docs
    where collection = 'msgs' and owner = uid group by 1
  ),
  fr as (
    select count(distinct other) n from (
      select case when r.data->>'from' = uid::text then r.data->>'to' else r.data->>'from' end other
      from docs r
      where r.collection = 'requests' and r.data->>'status' = 'accepted'
        and (r.data->>'from' = uid::text or r.data->>'to' = uid::text)
    ) x
    where other <> uid::text and exists (select 1 from docs m where m.collection = 'members' and m.id = x.other)
  ),
  ev as (select kind, sum(amount)::int s from token_events where user_id = uid group by kind),
  days as (
    select count(*)::int n from (
      select d from msg
      union select token_day(created_at) from token_events where user_id = uid
    ) x
  ),
  src as (
    select jsonb_build_object(
      'chat',    coalesce((select sum(least(n, 20))::int from msg), 0),
      'friends', least(coalesce((select n from fr), 0), 50)::int * 10,
      'word',    coalesce((select s from ev where kind = 'word'), 0),
      'quiz',    coalesce((select s from ev where kind = 'quiz'), 0),
      'mock',    coalesce((select s from ev where kind = 'mock'), 0),
      'focus',   coalesce((select s from ev where kind = 'focus'), 0),
      'days',    (select n from days) * 5,
      'profile', case when exists (select 1 from docs where collection = 'members' and id = uid::text) then 50 else 0 end,
      'admin',   case when exists (select 1 from admins where user_id = uid) then 1000000 else 0 end
    ) j
  ),
  tot as (
    select
      (select sum(value::int) from jsonb_each_text((select j from src)))::int earned,
      coalesce((select sum(cost) from token_purchases where user_id = uid), 0)::int spent
  )
  select jsonb_build_object(
    'earned', earned,
    'spent', spent,
    'balance', earned - spent,
    'src', (select j from src),
    'owned', coalesce((select jsonb_agg(item_id) from token_purchases where user_id = uid), '[]'::jsonb),
    'words', coalesce((select jsonb_agg(ref) from token_events where user_id = uid and kind = 'word'), '[]'::jsonb),
    'log', coalesce((
      select jsonb_agg(jsonb_build_object('k', kind, 'n', amount, 'note', note,
                       'ts', (extract(epoch from created_at) * 1000)::bigint) order by created_at desc)
      from (select * from token_events where user_id = uid order by created_at desc limit 20) l
    ), '[]'::jsonb)
  ) from tot
$$;
    $f$;
    revoke execute on function public.token_summary(uuid) from public, anon, authenticated;
  end if;
end $do$;

-- 3) AI assistant: no daily limit for admins.
create table if not exists public.ai_usage (
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null default (now() at time zone 'Asia/Tashkent')::date,
  count int not null default 0,
  primary key (user_id, day)
);
alter table public.ai_usage enable row level security;

create or replace function public.ai_take(p_limit int)
returns int language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); d date := (now() at time zone 'Asia/Tashkent')::date; n int;
begin
  if uid is null then raise exception 'not signed in'; end if;
  if exists (select 1 from admins where user_id = uid) then return 999999; end if;
  insert into ai_usage (user_id, day, count) values (uid, d, 0) on conflict do nothing;
  update ai_usage set count = count + 1 where user_id = uid and day = d and count < p_limit returning count into n;
  if n is null then return -1; end if;
  return p_limit - n;
end $$;

create or replace function public.ai_left(p_limit int)
returns int language sql security definer set search_path = public stable as $$
  select case when exists (select 1 from admins where user_id = auth.uid()) then 999999
    else greatest(0, p_limit - coalesce((select count from ai_usage where user_id = auth.uid() and day = (now() at time zone 'Asia/Tashkent')::date), 0)) end;
$$;
revoke all on function public.ai_take(int), public.ai_left(int) from public, anon;
grant execute on function public.ai_take(int), public.ai_left(int) to authenticated;

-- 4) Make yourself admin: put the email you sign in with between the quotes, then run.
insert into public.admins (user_id)
select id from auth.users where email = 'SIZNING-EMAILINGIZ@gmail.com'
on conflict do nothing;

-- Check: this should show your email.
select u.email from public.admins a join auth.users u on u.id = a.user_id;
