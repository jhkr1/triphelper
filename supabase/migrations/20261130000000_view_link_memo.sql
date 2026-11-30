-- 보기 링크에서 메모는 기본으로 숨긴다 (숙소 메모에 예약번호·방 번호 등을 적는 경우가 있어서)
-- - 게시판 글처럼 주인이 고를 수 있다: trip_view_links.show_memo (기본 false). 주인만 바꾼다 (set_view_link_memo)
-- - get_shared_trip()이 꺼져 있으면 장소·숙소의 memo를 빼고 돌려준다 (화면이 아니라 DB에서 빼야 링크로 직접 불러도 안 보인다)
-- - 새 코드로 바꾸기(renew)는 줄을 지웠다 다시 만들지 않고 코드만 바꾼다 (메모 설정이 그대로 남게)

alter table public.trip_view_links add column show_memo boolean not null default false;

create or replace function public.trip_view_link(t uuid, renew boolean default false) returns text
language plpgsql security definer set search_path = ''
as $$
declare c text;
begin
  if auth.uid() is null or public.trip_role(t) is distinct from 'owner' then
    raise exception '일정 주인만 보기 링크를 만들 수 있어요.' using errcode = 'P0001';
  end if;
  if renew then
    update public.trip_view_links
       set code = replace(replace(replace(encode(extensions.gen_random_bytes(12), 'base64'), '+', '-'), '/', '_'), '=', ''),
           created_at = now()
     where trip_id = t;
  end if;
  insert into public.trip_view_links (trip_id) values (t) on conflict (trip_id) do nothing;
  select code into c from public.trip_view_links where trip_id = t;
  return c;
end;
$$;

-- 메모 보여 주기 켜고 끄기. 주인만
create function public.set_view_link_memo(t uuid, show boolean) returns void
language plpgsql security definer set search_path = ''
as $$
begin
  if auth.uid() is null or public.trip_role(t) is distinct from 'owner' then
    raise exception '일정 주인만 바꿀 수 있어요.' using errcode = 'P0001';
  end if;
  update public.trip_view_links set show_memo = coalesce(show, false) where trip_id = t;
end;
$$;
revoke all on function public.set_view_link_memo(uuid, boolean) from public, anon;
grant execute on function public.set_view_link_memo(uuid, boolean) to authenticated;

-- 일정 데이터에서 장소·숙소 메모를 뺀다 (days[].places[].memo, days[].stay.memo)
create function public.without_memos(d jsonb) returns jsonb
language sql immutable set search_path = ''
as $$
  select case when coalesce(jsonb_typeof(d -> 'days'), '') <> 'array' then d else
    jsonb_set(d, '{days}', coalesce((
      select jsonb_agg(
               (day - 'places' - 'stay')
               || jsonb_build_object('places', coalesce((
                    select jsonb_agg(case when jsonb_typeof(p) = 'object' then p - 'memo' else p end order by j)
                      from jsonb_array_elements(case when jsonb_typeof(day -> 'places') = 'array' then day -> 'places' else '[]'::jsonb end)
                           with ordinality as x(p, j)), '[]'::jsonb))
               || case when jsonb_typeof(day -> 'stay') = 'object' then jsonb_build_object('stay', (day -> 'stay') - 'memo') else '{}'::jsonb end
             order by i)
        from jsonb_array_elements(d -> 'days') with ordinality as y(day, i)), '[]'::jsonb))
  end
$$;
revoke all on function public.without_memos(jsonb) from public, anon, authenticated;

create or replace function public.get_shared_trip(code text)
returns table (country text, city text, nights int, data jsonb, updated_at timestamptz, nickname text, avatar_url text)
language sql stable security definer set search_path = ''
as $$
  select t.country, t.city, t.nights,
         case when l.show_memo then t.data - 'basket' - 'checklist'
              else public.without_memos(t.data - 'basket' - 'checklist') end,
         t.updated_at, p.nickname, p.avatar_url
    from public.trip_view_links l
    join public.trips t on t.id = l.trip_id
    join public.profiles p on p.id = t.user_id
   where l.code = get_shared_trip.code
$$;
