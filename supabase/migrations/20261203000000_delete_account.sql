-- 회원 탈퇴: 화면에서 직접 계정을 지운다 (지금까지는 이메일로 요청).
-- auth.users 한 줄을 지우면 profiles → 일정·체크리스트·글·댓글·멤버·초대·보기 링크·저장이 모두 연쇄로 지워진다 (on delete cascade).
-- 남는 것: 남의 일정에 고쳐 넣은 내용과 그 기록(trip_versions.user_id는 null로) — 그 일정은 주인의 것이므로.
-- 로그인 세션(auth.sessions · refresh_tokens)도 auth.users를 따라 지워져 다른 기기에서도 로그아웃된다.

-- 탈퇴 전에 무엇이 지워지는지 보여 줄 숫자 (본인 것만)
create or replace function public.account_summary() returns json
language plpgsql stable security definer set search_path = ''
as $$
declare
  me uuid := auth.uid();
begin
  if me is null then
    raise exception '로그인이 필요해요';
  end if;
  return json_build_object(
    'trips', (select count(*) from public.trips where user_id = me),
    'shared_trips', (select count(distinct m.trip_id) from public.trip_members m join public.trips t on t.id = m.trip_id where t.user_id = me),
    'joined_trips', (select count(*) from public.trip_members where user_id = me),
    'posts', (select count(*) from public.posts where user_id = me),
    'comments', (select count(*) from public.comments where user_id = me)
  );
end;
$$;

revoke execute on function public.account_summary() from public, anon;
grant execute on function public.account_summary() to authenticated;

-- 부른 사람 본인의 계정만 지운다 (다른 사람 id를 받지 않는다)
create or replace function public.delete_my_account() returns void
language plpgsql security definer set search_path = ''
as $$
declare
  me uuid := auth.uid();
begin
  if me is null then
    raise exception '로그인이 필요해요';
  end if;
  delete from auth.users where id = me;
end;
$$;

revoke execute on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
