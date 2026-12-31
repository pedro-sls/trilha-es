-- Study progress: one row per completed item of each account.

create table public.progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  item_id text not null,
  completed_at timestamptz not null default now(),
  primary key (user_id, item_id),
  constraint progress_item_id_format check (
    char_length(item_id) <= 200
    -- Same rule as isProgressItemId in src/domain/progress.ts; a test compares them.
    and item_id ~ '^(topic:[a-z0-9]+(-[a-z0-9]+)*/[a-z0-9]+(-[a-z0-9]+)*|exercise:[a-z0-9]+(-[a-z0-9]+)*/[a-z0-9]+(-[a-z0-9]+)*#[a-z0-9]+(-[a-z0-9]+)*)$'
  )
);

alter table public.progress enable row level security;

revoke all on table public.progress from anon, authenticated;
grant select, insert, delete on table public.progress to authenticated;

create policy "Students read their own progress"
  on public.progress for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "Students add their own progress"
  on public.progress for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Students remove their own progress"
  on public.progress for delete to authenticated
  using ((select auth.uid()) = user_id);

-- The course has far fewer items; the cap only stops abuse of the free plan.
create function public.enforce_progress_limit()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  -- Serializes concurrent inserts of one account, so they cannot slip past.
  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(added.user_id::text, 0)
  )
  from (select distinct user_id from inserted) as added;

  if exists (
    select 1
    from public.progress
    where user_id in (select user_id from inserted)
    group by user_id
    having count(*) > 5000
  ) then
    raise exception 'progress limit reached' using errcode = 'check_violation';
  end if;

  return null;
end;
$$;

revoke execute on function public.enforce_progress_limit() from public, anon, authenticated;

create trigger progress_limit
  after insert on public.progress
  referencing new table as inserted
  for each statement
  execute function public.enforce_progress_limit();

-- Lets students delete their own account; progress goes with it by cascade.
-- Runs as the owner because API roles cannot touch auth.users.
create function public.delete_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  delete from auth.users where id = (select auth.uid());
end;
$$;

revoke execute on function public.delete_account() from public, anon;
grant execute on function public.delete_account() to authenticated;

-- To revert:
--   drop function public.delete_account();
--   drop table public.progress;
--   drop function public.enforce_progress_limit();
