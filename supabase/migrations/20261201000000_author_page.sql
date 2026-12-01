-- 글쓴이 페이지 (게시판 /board/author/?u=): 닉네임은 무작위로 '다시 뽑기'만 한다.
-- 직접 입력을 막는 이유: 실명·아이디를 닉네임으로 쓰면 글쓴이 페이지가 그 사람의 여행 기록 모음이 되므로 (익명 유지),
-- 그리고 욕설 닉네임을 거를 필요가 없게.
-- 글쓴이 페이지의 글 목록은 기존 posts 읽기 정책(전체 공개 글 + 내 글)을 그대로 쓴다 → 새로 열리는 데이터 없음.

-- 닉네임 직접 고치기 막기 (화면은 원래 이 열을 직접 고치지 않는다)
revoke update (nickname) on public.profiles from authenticated;

-- 내 닉네임을 무작위로 다시 뽑는다. 새 닉네임을 돌려준다
create or replace function public.reroll_nickname() returns text
language plpgsql security definer set search_path = ''
as $$
declare
  me uuid := auth.uid();
  old_name text;
  new_name text;
begin
  if me is null then
    raise exception '로그인이 필요해요';
  end if;
  select nickname into old_name from public.profiles where id = me;
  if not found then
    raise exception '프로필을 찾을 수 없어요';
  end if;
  -- 같은 이름이 다시 나오면 한 번 더 뽑는다 (400가지라 몇 번이면 충분)
  for i in 1..5 loop
    new_name := public.random_nickname();
    exit when new_name <> old_name;
  end loop;
  update public.profiles set nickname = new_name where id = me;
  return new_name;
end;
$$;

revoke execute on function public.reroll_nickname() from public, anon;
grant execute on function public.reroll_nickname() to authenticated;

-- 글쓴이별 전체 공개 글 (최신순)
create index if not exists posts_author_public_idx on public.posts (user_id, published_at desc) where visibility = 'public';
