-- Daily message counter for the AI study assistant (one row per user per day).
create table if not exists public.ai_usage (
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null default (now() at time zone 'Asia/Tashkent')::date,
  count int not null default 0,
  primary key (user_id, day)
);
alter table public.ai_usage enable row level security;
drop policy if exists ai_usage_select_own on public.ai_usage;
create policy ai_usage_select_own on public.ai_usage for select to authenticated using (user_id = auth.uid());

-- Takes one message from today's allowance. Returns the messages left, or -1 when the limit is reached.
create or replace function public.ai_take(p_limit int)
returns int language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); d date := (now() at time zone 'Asia/Tashkent')::date; n int;
begin
  if uid is null then raise exception 'not signed in'; end if;
  insert into ai_usage (user_id, day, count) values (uid, d, 0) on conflict do nothing;
  update ai_usage set count = count + 1 where user_id = uid and day = d and count < p_limit returning count into n;
  if n is null then return -1; end if;
  return p_limit - n;
end $$;

-- How many messages are left today, without taking one.
create or replace function public.ai_left(p_limit int)
returns int language sql security definer set search_path = public stable as $$
  select greatest(0, p_limit - coalesce((select count from ai_usage where user_id = auth.uid() and day = (now() at time zone 'Asia/Tashkent')::date), 0));
$$;

revoke all on function public.ai_take(int), public.ai_left(int) from public, anon;
grant execute on function public.ai_take(int), public.ai_left(int) to authenticated;
