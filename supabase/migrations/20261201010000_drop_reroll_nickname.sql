-- 닉네임 '다시 뽑기'는 쓰지 않기로 했다 (닉네임만 바뀌고 글쓴이 페이지·user_id는 그대로라 익명 보호 효과가 없음).
-- 닉네임 직접 고치기를 막은 권한(20261201000000_author_page.sql)은 그대로 둔다: 닉네임은 가입할 때 정한 무작위 이름 하나.
drop function if exists public.reroll_nickname();
