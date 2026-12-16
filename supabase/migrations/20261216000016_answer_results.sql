-- LEVEL UP · migration 16: the database tells the browser which answers were right, so tests no longer need the answer
-- keys in the browser. record_answers keeps its checks, limits and points (migration 8) and now also returns
--   results: [{ "id": <question>, "right": true | false }]   (only questions the database knows; never the right answer)
-- The existing reply fields "gained" and "total" stay, so the current site keeps working before and after this migration.
-- Needs migration 8. Rollback: supabase/rollback/20261216000016_down.sql (puts the migration 8 version back).

create or replace function public.record_answers(p_answers jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare me uuid := public.current_profile_id(); a jsonb; k public.answer_keys; v text; good boolean; t int; gained int := 0; res jsonb := '[]'::jsonb; cnt int; hr timestamptz := date_trunc('hour', now()); used int;
begin
  if me is null then raise exception 'sign in first' using errcode = '42501'; end if;
  if jsonb_typeof(p_answers) is distinct from 'array' then raise exception 'answers must be a list' using errcode = '22023'; end if;
  cnt := jsonb_array_length(p_answers);
  if cnt > 100 then raise exception 'too many answers in one request' using errcode = '22023'; end if;
  insert into public.answer_rate as r (profile_id, hour, n) values (me, hr, cnt)
    on conflict (profile_id) do update set n = case when r.hour = hr then r.n + cnt else cnt end, hour = hr returning n into used;
  if used > 600 then raise exception 'too many answers this hour' using errcode = '54000'; end if;
  for a in select * from jsonb_array_elements(p_answers) loop
    if jsonb_typeof(a) is distinct from 'object' then continue; end if;
    select * into k from public.answer_keys where id = left(a->>'id', 120); if not found then continue; end if;
    v := left(coalesce(a->>'v', ''), 400);
    good := v <> '' and k.accepted ? v;
    res := res || jsonb_build_array(jsonb_build_object('id', k.id, 'right', good));
    insert into public.answer_attempts as x (profile_id, item_id, tries, right_count, first_right, last_right) values (me, k.id, 1, good::int, good, good)
      on conflict (profile_id, item_id) do update set tries = x.tries + 1, right_count = x.right_count + good::int, last_right = good, last_at = now() returning tries into t;
    if good then
      -- full points for the first attempt, less for a later one; a question gives points only once
      insert into public.xp_events (profile_id, reason, xp) values (me, 'answer:' || k.id, case when t = 1 then k.xp else ceil(k.xp * 0.4)::int end)
        on conflict do nothing;
      if found then gained := gained + case when t = 1 then k.xp else ceil(k.xp * 0.4)::int end; end if;
    end if;
  end loop;
  return jsonb_build_object('gained', gained, 'total', (select coalesce(sum(xp), 0) from public.xp_events where profile_id = me), 'results', res);
end $$;
