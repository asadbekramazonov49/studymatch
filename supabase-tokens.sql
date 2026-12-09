-- Studymatch tokens, counted on the server.
-- Run once in Supabase -> SQL Editor, after supabase.sql, supabase-update.sql and supabase-admin.sql.
-- Then run supabase-tokens-keys.sql (prices, words and answer keys). Both files are safe to run again.
--
-- How it works
--   * The browser never writes token rows. It calls the functions below; they check the work and pay.
--   * Messages, connections and the profile bonus are counted straight from the docs table.
--   * Quiz answers are graded here against token_quiz_keys, and a quiz, mock test or focus session
--     only pays if it was started on the server and enough time has passed.
--   * Daily limits use Tashkent time.
--   * A trigger removes profile decorations that were not bought, so nobody can show them for free.

-- ---------- Tables ----------
create table if not exists public.token_items (id text primary key, cost int not null check (cost >= 0));
create table if not exists public.token_words (word text primary key);
create table if not exists public.token_quiz_keys (id text primary key, answers int[] not null);
create table if not exists public.token_mocks (id text primary key, min_minutes int not null check (min_minutes > 0));
create table if not exists public.token_runs (
  user_id uuid not null,
  kind text not null,
  ref text not null default '',
  started_at timestamptz not null default now(),
  primary key (user_id, kind, ref)
);
create table if not exists public.token_events (
  id bigserial primary key,
  user_id uuid not null,
  kind text not null,
  ref text not null default '',
  amount int not null check (amount >= 0),
  note text not null default '',
  created_at timestamptz not null default now()
);
create unique index if not exists token_events_one_word on public.token_events (user_id, ref) where kind = 'word';
create index if not exists token_events_user on public.token_events (user_id, created_at desc);
create table if not exists public.token_purchases (
  user_id uuid not null,
  item_id text not null references public.token_items (id),
  cost int not null,
  created_at timestamptz not null default now(),
  primary key (user_id, item_id)
);
create index if not exists docs_owner_collection on public.docs (owner, collection);

alter table public.token_items enable row level security;
alter table public.token_words enable row level security;
alter table public.token_quiz_keys enable row level security;
alter table public.token_mocks enable row level security;
alter table public.token_runs enable row level security;
alter table public.token_events enable row level security;
alter table public.token_purchases enable row level security;

-- Read only, and only your own rows. There are no insert/update/delete policies:
-- rows are written by the security definer functions below. Answer keys and runs are not readable.
drop policy if exists "token_items_read" on public.token_items;
create policy "token_items_read" on public.token_items for select to authenticated using (true);
drop policy if exists "token_words_read" on public.token_words;
create policy "token_words_read" on public.token_words for select to authenticated using (true);
drop policy if exists "token_events_read" on public.token_events;
create policy "token_events_read" on public.token_events for select to authenticated using (user_id = auth.uid());
drop policy if exists "token_purchases_read" on public.token_purchases;
create policy "token_purchases_read" on public.token_purchases for select to authenticated using (user_id = auth.uid());

-- ---------- Internal helpers (not callable from the browser) ----------
create or replace function public.token_day(t timestamptz) returns date
language sql immutable as $$ select (t at time zone 'Asia/Tashkent')::date $$;

create or replace function public.token_today(uid uuid, p_kind text) returns int
language sql stable security definer set search_path = public as $$
  select coalesce(sum(amount), 0)::int from token_events
  where user_id = uid and kind = p_kind and token_day(created_at) = token_day(now())
$$;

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
      'profile', case when exists (select 1 from docs where collection = 'members' and id = uid::text) then 50 else 0 end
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

revoke execute on function public.token_today(uuid, text) from public, anon, authenticated;
revoke execute on function public.token_summary(uuid) from public, anon, authenticated;

-- ---------- Functions the app calls ----------
create or replace function public.token_balance() returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  return token_summary(auth.uid());
end $$;

-- Marks the start of a quiz, mock test or focus session.
create or replace function public.token_start(p_kind text, p_ref text default '') returns void
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'not signed in'; end if;
  if p_kind not in ('quiz', 'mock', 'focus') then raise exception 'unknown kind'; end if;
  delete from token_runs where user_id = uid and started_at < now() - interval '1 day';
  insert into token_runs (user_id, kind, ref, started_at) values (uid, p_kind, left(coalesce(p_ref, ''), 64), now())
  on conflict (user_id, kind, ref) do update set started_at = now();
end $$;

-- 3 tokens per SAT word, once per word.
create or replace function public.token_earn_word(p_word text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); n int;
begin
  if uid is null then raise exception 'not signed in'; end if;
  if not exists (select 1 from token_words where word = p_word) then
    return token_summary(uid) || jsonb_build_object('awarded', 0, 'reason', 'unknown word');
  end if;
  insert into token_events (user_id, kind, ref, amount, note) values (uid, 'word', p_word, 3, p_word)
  on conflict do nothing;
  get diagnostics n = row_count;
  return token_summary(uid) || jsonb_build_object('awarded', n * 3);
end $$;

-- 1 token per correct answer, graded here. At least 4 seconds per question; 150 a day.
create or replace function public.token_finish_quiz(p_id text, p_answers jsonb, p_note text default '') returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); k int[]; st timestamptz; n int := 0; i int; got int; amt int;
begin
  if uid is null then raise exception 'not signed in'; end if;
  select answers into k from token_quiz_keys where id = p_id;
  if k is null then return token_summary(uid) || jsonb_build_object('awarded', 0, 'reason', 'unknown quiz'); end if;
  delete from token_runs where user_id = uid and kind = 'quiz' and ref = p_id returning started_at into st;
  if st is null then return token_summary(uid) || jsonb_build_object('awarded', 0, 'reason', 'not started'); end if;
  if now() - st < make_interval(secs => greatest(20, 4 * array_length(k, 1))) then
    return token_summary(uid) || jsonb_build_object('awarded', 0, 'reason', 'too fast');
  end if;
  for i in 1 .. array_length(k, 1) loop
    begin got := (p_answers->>((i - 1)::text))::int; exception when others then got := null; end;
    if got = k[i] then n := n + 1; end if;
  end loop;
  amt := least(n, greatest(0, 150 - token_today(uid, 'quiz')));
  if amt > 0 then
    insert into token_events (user_id, kind, ref, amount, note) values (uid, 'quiz', p_id, amt, left(coalesce(p_note, ''), 80));
  end if;
  return token_summary(uid) || jsonb_build_object('awarded', amt, 'correct', n);
end $$;

-- 25 tokens per finished mock test, if it took at least its minimum time. 4 a day.
create or replace function public.token_finish_mock(p_id text, p_note text default '') returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); mm int; st timestamptz;
begin
  if uid is null then raise exception 'not signed in'; end if;
  select min_minutes into mm from token_mocks where id = p_id;
  if mm is null then return token_summary(uid) || jsonb_build_object('awarded', 0, 'reason', 'unknown mock'); end if;
  delete from token_runs where user_id = uid and kind = 'mock' and ref = p_id returning started_at into st;
  if st is null then return token_summary(uid) || jsonb_build_object('awarded', 0, 'reason', 'not started'); end if;
  if now() - st < make_interval(mins => mm) then
    return token_summary(uid) || jsonb_build_object('awarded', 0, 'reason', 'too fast');
  end if;
  if token_today(uid, 'mock') >= 100 then
    return token_summary(uid) || jsonb_build_object('awarded', 0, 'reason', 'daily limit');
  end if;
  insert into token_events (user_id, kind, ref, amount, note) values (uid, 'mock', p_id, 25, left(coalesce(p_note, ''), 80));
  return token_summary(uid) || jsonb_build_object('awarded', 25);
end $$;

-- 1 token per 5 focus minutes, if the session really lasted that long. 48 a day (4 hours).
create or replace function public.token_finish_focus(p_minutes int) returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); st timestamptz; amt int;
begin
  if uid is null then raise exception 'not signed in'; end if;
  if p_minutes is null or p_minutes < 5 or p_minutes > 120 then
    return token_summary(uid) || jsonb_build_object('awarded', 0, 'reason', 'bad length');
  end if;
  delete from token_runs where user_id = uid and kind = 'focus' and ref = '' returning started_at into st;
  if st is null then return token_summary(uid) || jsonb_build_object('awarded', 0, 'reason', 'not started'); end if;
  if now() - st < make_interval(secs => p_minutes * 60 * 0.95) then
    return token_summary(uid) || jsonb_build_object('awarded', 0, 'reason', 'too fast');
  end if;
  amt := least(p_minutes / 5, greatest(0, 48 - token_today(uid, 'focus')));
  if amt > 0 then
    insert into token_events (user_id, kind, ref, amount, note) values (uid, 'focus', '', amt, p_minutes || ' min');
  end if;
  return token_summary(uid) || jsonb_build_object('awarded', amt);
end $$;

-- Buys a profile item. The price comes from token_items, never from the browser.
create or replace function public.token_buy(p_item text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); c int; bal int;
begin
  if uid is null then raise exception 'not signed in'; end if;
  perform pg_advisory_xact_lock(hashtext('sm-tokens:' || uid::text));
  select cost into c from token_items where id = p_item;
  if c is null then raise exception 'unknown item'; end if;
  if exists (select 1 from token_purchases where user_id = uid and item_id = p_item) then return token_summary(uid); end if;
  bal := (token_summary(uid)->>'balance')::int;
  if bal < c then raise exception 'not enough tokens'; end if;
  insert into token_purchases (user_id, item_id, cost) values (uid, p_item, c);
  return token_summary(uid);
end $$;

grant execute on function public.token_balance(), public.token_start(text, text), public.token_earn_word(text),
  public.token_finish_quiz(text, jsonb, text), public.token_finish_mock(text, text), public.token_finish_focus(int),
  public.token_buy(text) to authenticated;

-- ---------- Guards on the docs table ----------
-- Profile decorations: anything not bought (or unknown) falls back to the free default.
create or replace function public.token_enforce_look() returns trigger
language plpgsql security definer set search_path = public as $$
declare lk jsonb; f text; v text;
  defs jsonb := '{"banner":"b-violet","frame":"f-none","name":"n-none","fx":"e-none"}';
begin
  if new.collection <> 'members' or jsonb_typeof(new.data->'look') is distinct from 'object' then return new; end if;
  lk := new.data->'look';
  foreach f in array array['banner', 'frame', 'name', 'fx'] loop
    v := lk->>f;
    if v is not null and not exists (
      select 1 from token_items i where i.id = v
        and (i.cost = 0 or exists (select 1 from token_purchases p where p.user_id = new.owner and p.item_id = v))
    ) then
      lk := jsonb_set(lk, array[f], defs->f);
    end if;
  end loop;
  if coalesce(lk->>'banner', '') <> 'b-photo' or length(coalesce(lk->>'bannerImg', '')) > 300000 then
    lk := lk - 'bannerImg';
  end if;
  if lk ? 'status' then lk := jsonb_set(lk, '{status}', to_jsonb(left(lk->>'status', 60))); end if;
  if lk ? 'about' then lk := jsonb_set(lk, '{about}', to_jsonb(left(lk->>'about', 190))); end if;
  new.data := jsonb_set(new.data, '{look}', lk);
  return new;
end $$;

drop trigger if exists token_enforce_look on public.docs;
create trigger token_enforce_look before insert or update on public.docs
  for each row execute function public.token_enforce_look();

-- Connection requests: always start as pending, only the receiver can accept,
-- and the two people on a request cannot be changed. Stops self-made "connections".
create or replace function public.token_guard_requests() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.collection <> 'requests' then return new; end if;
  if tg_op = 'INSERT' then
    new.data := jsonb_set(new.data, '{status}', '"pending"');
    return new;
  end if;
  if new.data->>'from' is distinct from old.data->>'from' or new.data->>'to' is distinct from old.data->>'to' then
    raise exception 'request people cannot be changed';
  end if;
  if new.data->>'status' = 'accepted' and old.data->>'status' is distinct from 'accepted'
     and auth.uid()::text is distinct from old.data->>'to' then
    raise exception 'only the receiver can accept a request';
  end if;
  return new;
end $$;

drop trigger if exists token_guard_requests on public.docs;
create trigger token_guard_requests before insert or update on public.docs
  for each row execute function public.token_guard_requests();

-- ---------- Hardening (Supabase security advisor) ----------
-- Only signed-in users may call the API functions; trigger functions are not callable at all.
alter function public.token_day(timestamptz) set search_path = public;
revoke execute on function public.is_admin(), public.is_banned(), public.ban_user(uuid), public.unban_user(uuid), public.list_bans(),
  public.token_balance(), public.token_start(text, text), public.token_earn_word(text), public.token_finish_quiz(text, jsonb, text),
  public.token_finish_mock(text, text), public.token_finish_focus(int), public.token_buy(text),
  public.token_enforce_look(), public.token_guard_requests() from public, anon;
revoke execute on function public.token_enforce_look(), public.token_guard_requests() from authenticated;
grant execute on function public.is_admin(), public.is_banned(), public.ban_user(uuid), public.unban_user(uuid), public.list_bans(),
  public.token_balance(), public.token_start(text, text), public.token_earn_word(text), public.token_finish_quiz(text, jsonb, text),
  public.token_finish_mock(text, text), public.token_finish_focus(int), public.token_buy(text) to authenticated;
