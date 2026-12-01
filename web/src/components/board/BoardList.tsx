"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { PostCard, type BoardCountry } from "@/components/board/PostCard";
import { flagUrl } from "@/lib/geo";
import { authEnabled } from "@/lib/supabase";
import { listPosts, listSavedPosts, NIGHT_FILTERS, PAGE_SIZE, type NightFilter, type PostSummary, type SavedPost } from "@/lib/posts";

export type { BoardCountry };

type State = { status: "loading" } | { status: "error" } | { status: "done"; items: (PostSummary | SavedPost)[]; more: boolean };
/** all: 전체 공개 글 · saved: 내가 저장한 글 */
type Tab = "all" | "saved";

/** 나라별 여행 동선 게시판 (전체 공개 글, 최신순) + 내가 저장한 동선. 필터·탭은 주소(?country=&nights=, ?tab=saved)에 남겨 공유·뒤로 가기가 되게 */
export function BoardList({ countries }: { countries: BoardCountry[] }) {
  // 필터·탭은 주소가 정한다 (상단 '동선 게시판' 링크처럼 같은 화면에서 주소만 바뀌어도 따라가게)
  const sp = useSearchParams();
  const tab: Tab = sp.get("tab") === "saved" ? "saved" : "all";
  const qc = sp.get("country") ?? "";
  const country = tab === "all" && countries.some((x) => x.slug === qc) ? qc : "";
  const qn = sp.get("nights");
  const nights: NightFilter = tab === "all" && NIGHT_FILTERS.some((x) => x.id === qn) ? (qn as NightFilter) : "all";
  const key = tab === "saved" ? "saved" : `${country}|${nights}`;

  // 불러온 결과는 어느 필터의 것인지(key)와 함께 둔다. 필터가 바뀌면 새 결과가 올 때까지 '불러오는 중'
  const [loaded, setLoaded] = useState<{ key: string; state: State } | null>(null);
  const state: State = loaded?.key === key ? loaded.state : { status: "loading" };
  const [loadingMore, setLoadingMore] = useState(false);
  const countryOf = (slug: string) => countries.find((c) => c.slug === slug);

  const load = useCallback(async (before?: string) => {
    const items = tab === "saved" ? await listSavedPosts(before) : await listPosts({ country: country || undefined, nights, before });
    return { items, more: items.length === PAGE_SIZE };
  }, [tab, country, nights]);

  useEffect(() => {
    if (!authEnabled) return;
    let alive = true;
    load().then(
      (r) => { if (alive) setLoaded({ key, state: { status: "done", ...r } }); },
      () => { if (alive) setLoaded({ key, state: { status: "error" } }); },
    );
    return () => { alive = false; };
  }, [key, load]);

  async function more() {
    if (state.status !== "done") return;
    setLoadingMore(true);
    try {
      const last = state.items.at(-1);
      const r = await load(last && ("savedAt" in last ? last.savedAt : last.publishedAt));
      setLoaded({ key, state: { status: "done", items: [...state.items, ...r.items], more: r.more } });
    } finally { setLoadingMore(false); }
  }

  /** 주소를 바꿔 필터를 고른다 (기록은 쌓지 않음: 글을 보고 '뒤로' 오면 고른 필터 그대로) */
  function go(next: { tab: Tab; country?: string; nights?: NightFilter }) {
    const q = new URLSearchParams();
    if (next.tab === "saved") q.set("tab", "saved");
    else {
      if (next.country) q.set("country", next.country);
      if (next.nights && next.nights !== "all") q.set("nights", next.nights);
    }
    history.replaceState(null, "", `${window.location.pathname}${q.size ? `?${q}` : ""}`);
  }
  const pick = (c: string) => go({ tab: "all", country: c, nights });
  const pickNights = (n: NightFilter) => go({ tab: "all", country, nights: n });
  const pickTab = (t: Tab) => { if (t !== tab) go({ tab: t }); };
  const saved = tab === "saved";
  const current = saved ? undefined : countryOf(country);

  return (
    <div className="board">
      <div className="board__hd">
        <div>
          <h1>{saved ? "저장한 동선" : current ? `${current.name} 여행 동선` : "여행 동선 게시판"}</h1>
          <p>다른 여행자의 동선을 보고, 마음에 들면 내 일정으로 가져와 고쳐 보세요.</p>
        </div>
        <Link className="btn btn--pri" href="/trip/">내 동선 올리기</Link>
      </div>

      <div className="board__tabs" role="group" aria-label="목록">
        <button type="button" aria-pressed={!saved} onClick={() => pickTab("all")}>모든 동선</button>
        <button type="button" aria-pressed={saved} onClick={() => pickTab("saved")}>저장한 동선</button>
      </div>

      {!saved && <div className="board__filters">
        <label className="board__country">
          <span className="sr-only">나라</span>
          {current && (
            // eslint-disable-next-line @next/next/no-img-element -- 작은 외부 국기 이미지
            <img src={flagUrl(current.countryCode)} alt="" />
          )}
          <select value={country} onChange={(e) => pick(e.target.value)} aria-label="나라">
            <option value="">모든 나라</option>
            {countries.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
          </select>
        </label>
        <div className="board__chips" role="group" aria-label="여행 기간">
          {NIGHT_FILTERS.map((f) => (
            <button key={f.id} type="button" aria-pressed={nights === f.id} onClick={() => pickNights(f.id)}>{f.label}</button>
          ))}
        </div>
      </div>}

      {!authEnabled ? (
        <p className="board__msg">게시판을 준비하고 있어요.</p>
      ) : state.status === "loading" ? (
        <div className="board__grid" aria-busy="true">
          {Array.from({ length: 6 }, (_, i) => <div key={i} className="pcard pcard--skel" />)}
        </div>
      ) : state.status === "error" ? (
        <p className="board__msg">목록을 불러오지 못했어요. 잠시 뒤 다시 시도해 주세요.</p>
      ) : !state.items.length && saved ? (
        <div className="board__empty">
          <Icon name="bookmark" />
          <p><b>아직 저장한 동선이 없어요.</b><br />마음에 드는 글에서 &lsquo;저장&rsquo;을 누르면 여기에 모여요.</p>
          <button className="btn btn--pri" type="button" onClick={() => pickTab("all")}>모든 동선 보기</button>
        </div>
      ) : !state.items.length ? (
        <div className="board__empty">
          <Icon name="pin" />
          <p><b>{current ? `${current.name} 동선이 아직 없어요.` : "아직 올라온 동선이 없어요."}</b><br />첫 번째로 내 여행 동선을 올려 보세요.</p>
          <Link className="btn btn--pri" href="/trip/">내 여행에서 올리기</Link>
        </div>
      ) : (
        <>
          <ul className="board__grid">
            {state.items.map((p) => (
              <li key={p.shareCode}><PostCard p={p} country={countryOf(p.country)} /></li>
            ))}
          </ul>
          {state.more && (
            <div className="board__more">
              <button className="btn" type="button" onClick={more} disabled={loadingMore}>{loadingMore ? "불러오는 중…" : "더 보기"}</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
