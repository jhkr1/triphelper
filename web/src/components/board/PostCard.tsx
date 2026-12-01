import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { UserAvatar } from "@/components/ui/UserAvatar";
import { PostThumb } from "@/components/board/RouteThumb";
import { flagUrl } from "@/lib/geo";
import { timeAgo, type PostSummary } from "@/lib/posts";

export interface BoardCountry { slug: string; name: string; countryCode: string }

export const nightsText = (n: number) => (n ? `${n}박 ${n + 1}일` : "당일치기");

/**
 * 게시판 카드 한 장 (목록 · 저장한 동선 · 글쓴이 페이지).
 * showAuthor: 글쓴이 줄 (글쓴이 페이지에서는 같은 사람이라 빼고 시각만)
 * badge: 제목 위 작은 표시 (예: 링크 공유 글)
 * when: 시각 문구를 바꿀 때 (글쓴이 페이지는 '2026년 11월'처럼 월까지만)
 */
export function PostCard({ p, country, showAuthor = true, badge, when }: { p: PostSummary; country?: BoardCountry; showAuthor?: boolean; badge?: string; when?: string }) {
  const counts = (p.saveCount > 0 || p.commentCount > 0) && (
    <span className="pcard__counts">
      {p.saveCount > 0 && <em className="pcard__cmt" aria-label={`저장 ${p.saveCount}명`}><Icon name="bookmark" />{p.saveCount}</em>}
      {p.commentCount > 0 && <em className="pcard__cmt" aria-label={`댓글 ${p.commentCount}개`}><Icon name="message" />{p.commentCount}</em>}
    </span>
  );
  return (
    <Link className="pcard" href={`/board/post/?c=${encodeURIComponent(p.shareCode)}`}>
      <PostThumb covers={p.covers} preview={p.preview} label={p.title} />
      <div className="pcard__body">
        {badge && <span className="post__vis pcard__badge">{badge}</span>}
        <b className="pcard__title">{p.title}</b>
        <span className="pcard__meta">
          {country && (
            // eslint-disable-next-line @next/next/no-img-element -- 작은 외부 국기 이미지
            <img src={flagUrl(country.countryCode)} alt="" />
          )}
          {[p.city || country?.name, nightsText(p.nights), p.month ? `${p.month}월` : null, `장소 ${p.placeCount}곳`].filter(Boolean).join(" · ")}
        </span>
        {p.tags.length > 0 && <span className="pcard__tags">{p.tags.map((t) => <i key={t}>#{t}</i>)}</span>}
        <span className="pcard__by">
          {showAuthor && <><UserAvatar id={p.userId} src={p.avatar} size={20} />{p.nickname} · </>}
          {when ?? timeAgo(p.publishedAt)}
          {counts}
        </span>
      </div>
    </Link>
  );
}
