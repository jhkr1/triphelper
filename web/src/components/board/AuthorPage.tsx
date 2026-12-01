"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Icon } from "@/components/ui/Icon";
import { UserAvatar } from "@/components/ui/UserAvatar";
import { PostCard, type BoardCountry } from "@/components/board/PostCard";
import { authEnabled, authStore } from "@/lib/supabase";
import { getAuthor, listAuthorPosts, type AuthorPost } from "@/lib/posts";
import { authorPath, withBase } from "@/lib/site";

type Author = { id: string; nickname: string; avatar?: string };
type State = { status: "loading" } | { status: "missing" } | { status: "error" } | { status: "done"; author: Author; posts: AuthorPost[] };

/** 나라가 이보다 많으면 칩 대신 고르기 상자 */
const CHIP_MAX = 6;

const monthText =(iso: string) => { const d = new Date(iso); return `${d.getFullYear()}년 ${d.getMonth() + 1}월`; };

/**
 * 글쓴이 페이지 (/board/author/?u=사용자id): 그 사람이 게시판에 '전체 공개'로 올린 글만.
 * 본인이 보면 링크 공유 글도 (배지와 함께) 보인다.
 * 날짜는 월까지만 보인다 (글을 모아 보면 생활 패턴이 드러나지 않게).
 */
export function AuthorPage({ countries }: { countries: BoardCountry[] }) {
  // 같은 화면에서 다른 글쓴이로 옮겨 가도(예: 계정 메뉴의 '내가 올린 동선') 새로 불러오고 나라 고르기도 처음으로
  const id = useSearchParams().get("u") ?? "";
  return <AuthorView key={id} id={id} countries={countries} />;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function AuthorView({ id, countries }: { id: string; countries: BoardCountry[] }) {
  const auth = useSyncExternalStore(authStore.subscribe, authStore.getSnapshot, authStore.getServerSnapshot);
  const meId = auth.status === "in" ? auth.me.id : null;
  const [state, setState] = useState<State>({ status: "loading" });
  const [country, setCountry] = useState("");
  const [toastMsg, setToastMsg] = useState("");
  const toastTimer = useRef<number | undefined>(undefined);
  const toast = (m: string) => { setToastMsg(m); window.clearTimeout(toastTimer.current); toastTimer.current = window.setTimeout(() => setToastMsg(""), 2200); };

  useEffect(() => {
    if (auth.status === "loading" && authEnabled) return;
    let alive = true;
    if (!UUID.test(id) || !authEnabled) {
      // 주소(외부 값)에 글쓴이가 없거나 모양이 틀리면 바로 '없음' (DB에 묻지 않는다)
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setState({ status: "missing" });
      return;
    }
    Promise.all([getAuthor(id), listAuthorPosts(id)]).then(
      ([a, posts]) => { if (alive) setState(a ? { status: "done", author: { id, ...a }, posts } : { status: "missing" }); },
      () => { if (alive) setState({ status: "error" }); },
    );
    return () => { alive = false; };
  }, [auth.status, meId, id]);

  const mine = state.status === "done" && meId === state.author.id;
  const posts = useMemo(() => (state.status !== "done" ? [] : mine ? state.posts : state.posts.filter((p) => p.visibility === "public")), [state, mine]);
  const pub = posts.filter((p) => p.visibility === "public");
  const byCountry = useMemo(() => {
    const m = new Map<string, number>();
    posts.forEach((p) => m.set(p.country, (m.get(p.country) ?? 0) + 1));
    return [...m].sort((a, b) => b[1] - a[1]);
  }, [posts]);
  const shown = country ? posts.filter((p) => p.country === country) : posts;
  const countryOf = (slug: string) => countries.find((c) => c.slug === slug);

  if (state.status === "loading") return <p className="board__msg">불러오는 중…</p>;
  if (state.status === "error") return <p className="board__msg">불러오지 못했어요. 잠시 뒤 다시 시도해 주세요.</p>;
  if (state.status === "missing") {
    return (
      <div className="board__empty">
        <Icon name="pin" />
        <p><b>여행자를 찾을 수 없어요.</b><br />주소가 잘못되었을 수 있어요.</p>
        <Link className="btn btn--pri" href="/board/">게시판으로</Link>
      </div>
    );
  }
  const { author } = state;
  const first = pub.reduce<string | null>((min, p) => (!min || p.publishedAt < min ? p.publishedAt : min), null);
  const saves = pub.reduce((s, p) => s + p.saveCount, 0);
  const unlisted = posts.length - pub.length;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.origin + withBase(authorPath(author.id)));
      toast("링크를 복사했어요");
    } catch { toast("이 환경에서는 복사할 수 없어요"); }
  }

  return (
    <div className="board author">
      <Link className="post__back" href="/board/">← 동선 게시판</Link>

      <section className="author__hd" aria-labelledby="author-name">
        <UserAvatar id={author.id} src={author.avatar} size={80} />
        <div className="author__who">
          {mine && <p className="author__me">내 페이지</p>}
          <h1 id="author-name">{author.nickname}</h1>
          <p className="author__sub">
            {mine
              ? `올린 동선 ${posts.length}개 · 전체 공개 ${pub.length} · 링크 공유 ${unlisted}`
              : first ? `첫 글 ${monthText(first)}` : "아직 전체 공개한 동선이 없어요"}
          </p>
          <dl className="author__stats">
            <div><dt>전체 공개 동선</dt><dd>{pub.length}</dd></div>
            <div><dt>나라</dt><dd>{new Set(pub.map((p) => p.country)).size}곳</dd></div>
            <div><dt>저장된 횟수</dt><dd>{saves}</dd></div>
          </dl>
        </div>
        <div className="author__acts">
          <button className="btn" type="button" onClick={copyLink}><Icon name="link" />링크 복사</button>
        </div>
      </section>

      {mine && (
        <div className="author__note">
          <p><b>다른 여행자는 &lsquo;전체 공개&rsquo; 동선만 볼 수 있어요.</b> 링크 공유 글은 여기에서 나만 보여요.</p>
          <p>이메일·소셜 계정 이름·사진은 어디에도 나오지 않아요. 닉네임과 여행 친구 그림만 보여요.</p>
        </div>
      )}

      {posts.length > 0 && (
        <div className="author__bar">
          <h2>{country ? `${countryOf(country)?.name ?? country} 동선 ${shown.length}개` : `올린 동선 ${posts.length}개`}</h2>
          {byCountry.length > CHIP_MAX ? (
            // 나라가 많으면 칩 대신 고르기 상자 (게시판 목록과 같은 모양)
            <label className="board__country">
              <span className="sr-only">나라</span>
              <select value={country} onChange={(e) => setCountry(e.target.value)} aria-label="나라">
                <option value="">모든 나라 {posts.length}</option>
                {byCountry.map(([slug, n]) => <option key={slug} value={slug}>{countryOf(slug)?.name ?? slug} {n}</option>)}
              </select>
            </label>
          ) : byCountry.length > 1 && (
            <div className="board__chips" role="group" aria-label="나라">
              <button type="button" aria-pressed={!country} onClick={() => setCountry("")}>전체 {posts.length}</button>
              {byCountry.map(([slug, n]) => (
                <button key={slug} type="button" aria-pressed={country === slug} onClick={() => setCountry(slug)}>{countryOf(slug)?.name ?? slug} {n}</button>
              ))}
            </div>
          )}
        </div>
      )}

      {posts.length === 0 ? (
        <div className="board__empty">
          <Icon name="pin" />
          <p><b>아직 전체 공개한 동선이 없어요.</b>{mine && <><br />내 여행에서 동선을 게시판에 올리면 여기에 모여요.</>}</p>
          {mine && <Link className="btn btn--pri" href="/trips/">내 여행으로</Link>}
        </div>
      ) : (
        <ul className="board__grid">
          {shown.map((p) => (
            <li key={p.shareCode}>
              <PostCard p={p} country={countryOf(p.country)} showAuthor={false} when={monthText(p.publishedAt)} badge={p.visibility === "unlisted" ? "링크 공유 · 나만 보여요" : undefined} />
            </li>
          ))}
        </ul>
      )}
      <div className={toastMsg ? "toast on" : "toast"} role="status" aria-live="polite">{toastMsg}</div>
    </div>
  );
}
