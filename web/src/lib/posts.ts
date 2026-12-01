import { isWikimediaImage, placePhoto } from "@/lib/photos";
import { BASE_PATH } from "@/lib/site";
import { db } from "@/lib/supabase";
import { checklistFor, createTrip, dateParts, newId, nightsBetween, placeholderStart, addDays, type PlannerCountry } from "@/lib/trip-model";
import type { LatLng } from "@/types/destination";
import type { Place, Trip, TripDay } from "@/types/trip";

/*
 * 게시판: 일정의 사본을 게시글로 올린다.
 * - 메모·숙소·날짜는 올리는 사람이 고른 만큼만 사본에 넣는다 (예약번호·묵는 곳·여행 날짜가 남에게 보이지 않게)
 * - 공개 범위: public(게시판 + 링크) · unlisted(링크를 가진 사람만). 나만 보는 일정은 '내 여행'에 있으니 따로 두지 않는다
 * - 글 한 건은 공유 코드로 get_post()를 불러 읽는다 (링크 공유 글은 표에서 목록으로 읽을 수 없음)
 */

export type Visibility = "public" | "unlisted";

export const VISIBILITY: { id: Visibility; label: string; desc: string }[] = [
  { id: "public", label: "전체 공개", desc: "게시판 목록에 보이고, 누구나 볼 수 있어요" },
  { id: "unlisted", label: "링크 공유", desc: "목록에는 안 보이고, 링크를 받은 사람만 볼 수 있어요" },
];

export const TAGS = ["혼자", "친구", "커플", "가족", "아이와", "부모님과", "첫 여행", "맛집", "쇼핑", "자연", "역사·문화", "가성비", "뚜벅이", "렌터카"];
export const MAX_TAGS = 6;

/** 게시글에 넣는 장소 (메모는 고른 경우만) */
export type PostPlace = Pick<Place, "time" | "name" | "category" | "duration" | "location" | "wiki" | "image" | "memo">;

export interface PostData {
  v: 1;
  country: string;
  city: string;
  center: LatLng;
  nights: number;
  /** 정확한 날짜를 공개한 경우만 */
  start?: string;
  end?: string;
  days: { places: PostPlace[]; stay?: PostPlace }[];
}

export interface PublishOptions {
  title: string;
  summary: string;
  tags: string[];
  visibility: Visibility;
  /** 장소 메모 공개 */
  memo: boolean;
  /** 숙소 공개 */
  stay: boolean;
  /** 날짜: 정확히 · 달만 · 숨김 */
  dates: "exact" | "month" | "none";
}

export interface PostSummary {
  shareCode: string;
  userId: string;
  title: string;
  country: string;
  city: string;
  nights: number;
  month: number | null;
  tags: string[];
  placeCount: number;
  preview: [number, number][][];
  /** 카드 대표 사진 (위키미디어, 최대 3장) */
  covers: string[];
  publishedAt: string;
  commentCount: number;
  /** 이 글을 저장한 사람 수 */
  saveCount: number;
  nickname: string;
  avatar?: string;
}

export interface Post extends Omit<PostSummary, "preview" | "covers" | "publishedAt"> {
  id: string;
  userId: string;
  summary: string;
  data: PostData;
  visibility: Visibility;
  publishedAt: string | null;
  updatedAt: string;
  /** 내가 저장한 글인지 (로그인하지 않았으면 false) */
  saved: boolean;
}

/** 내 일정에서 이미 올린 글 (다시 올리면 이 글을 고친다) */
export interface MyPostRef {
  id: string;
  shareCode: string;
  title: string;
  summary: string;
  tags: string[];
  visibility: Visibility;
}

/* ───────── 사본 만들기 ───────── */

const round5 = (n: number) => Math.round(n * 1e5) / 1e5;
const round3 = (n: number) => Math.round(n * 1e3) / 1e3;

function toPostPlace(p: Place, withMemo: boolean): PostPlace {
  return {
    time: p.time, name: p.name, category: p.category,
    ...(p.duration ? { duration: p.duration } : {}),
    ...(p.location ? { location: { lat: round5(p.location.lat), lng: round5(p.location.lng) } } : {}),
    ...(p.wiki ? { wiki: p.wiki } : {}),
    ...(isWikimediaImage(p.image) ? { image: p.image } : {}),
    ...(withMemo && p.memo?.trim() ? { memo: p.memo.trim().slice(0, 500) } : {}),
  };
}

export const defaultTitle = (t: Trip, countryName: string) => {
  const n = nightsBetween(t.start, t.end);
  return t.title?.trim() || `${t.city || countryName} ${n ? `${n}박 ${n + 1}일` : "당일치기"}`;
};

export const placeCount = (t: Trip) => t.days.reduce((s, d) => s + d.places.length, 0);

/** 일정 → 게시글 칸들 (고른 개인정보만) */
export function buildPost(t: Trip, o: PublishOptions) {
  const nights = Math.max(0, Math.min(29, nightsBetween(t.start, t.end)));
  const lastNight = t.days.length - 2;
  const data: PostData = {
    v: 1, country: t.country, city: t.city, center: { lat: round5(t.center.lat), lng: round5(t.center.lng) }, nights,
    ...(o.dates === "exact" && !t.datesUnset ? { start: t.start, end: t.end } : {}),
    days: t.days.map((d, i) => ({
      places: d.places.map((p) => toPostPlace(p, o.memo)),
      ...(o.stay && d.stay && i <= lastNight ? { stay: toPostPlace(d.stay, o.memo) } : {}),
    })),
  };
  // 목록 카드의 동선 그림: 날짜별 좌표 (소수 3자리 ≈ 100m, 날짜마다 최대 30곳)
  const preview = t.days.map((d) => d.places.filter((p) => p.location).slice(0, 30).map((p) => [round3(p.location!.lat), round3(p.location!.lng)]));
  return {
    title: o.title.trim().slice(0, 60),
    summary: o.summary.trim().slice(0, 500),
    country: t.country,
    city: t.city,
    nights,
    month: o.dates !== "none" && !t.datesUnset ? dateParts(t.start).m : null,
    tags: o.tags.slice(0, MAX_TAGS),
    place_count: placeCount(t),
    preview,
    data,
    visibility: o.visibility,
  };
}

/* ───────── DB ───────── */

const message = (e: unknown) => {
  const m = e && typeof e === "object" && "message" in e ? String((e as { message: unknown }).message) : String(e);
  return /100개|오늘은/.test(m) ? m : "잠시 뒤 다시 시도해 주세요.";
};

export async function findMyPostForTrip(tripId: string): Promise<MyPostRef | null> {
  const { data, error } = await (await db()).from("posts")
    .select("id, share_code, title, summary, tags, visibility").eq("trip_id", tripId).order("updated_at", { ascending: false }).limit(1).maybeSingle();
  if (error) throw error;
  return data ? { id: data.id, shareCode: data.share_code, title: data.title, summary: data.summary, tags: data.tags, visibility: data.visibility } : null;
}

/** 카드 대표 사진: 동선 순서대로 사진이 있는 장소에서 최대 3장 (숙소 제외) */
export async function pickCovers(t: Trip): Promise<string[]> {
  // 사진이 있을 만한 장소 앞에서부터 (식당·숙소는 사진이 엉뚱할 수 있어 뒤로)
  const all = t.days.flatMap((d) => d.places).filter((p) => p.wiki || p.image || p.location);
  const places = [...all.filter((p) => p.category !== "식당" && p.category !== "숙소"), ...all].filter((p, i, a) => a.indexOf(p) === i).slice(0, 8);
  const srcs = await Promise.all(places.map((p) => placePhoto(p).then((x) => x?.src ?? p.image, () => p.image)));
  return [...new Set(srcs.filter((s): s is string => Boolean(s && s.length <= 500 && isWikimediaImage(s))))].slice(0, 3);
}

/** 올리기 (existingId가 있으면 그 글을 새 내용으로 고친다). 공유 코드를 돌려준다 */
export async function publishPost(t: Trip, o: PublishOptions, existingId?: string): Promise<string> {
  const row = { ...buildPost(t, o), covers: await pickCovers(t).catch(() => []) };
  const q = existingId
    ? (await db()).from("posts").update(row).eq("id", existingId).select("share_code").single()
    : (await db()).from("posts").insert({ ...row, trip_id: (t.cloud?.role ?? "owner") === "owner" ? t.cloud?.id ?? null : null }).select("share_code").single();
  const { data, error } = await q;
  if (error) throw new Error(message(error));
  return data.share_code;
}

export async function setPostVisibility(id: string, visibility: Visibility) {
  const { error } = await (await db()).from("posts").update({ visibility }).eq("id", id);
  if (error) throw new Error(message(error));
}

export async function deletePost(id: string) {
  const { error } = await (await db()).from("posts").delete().eq("id", id);
  if (error) throw new Error(message(error));
}

type Row = {
  share_code: string; user_id: string; title: string; country: string; city: string; nights: number; month: number | null; tags: string[];
  place_count: number; preview: [number, number][][]; covers: string[] | null; published_at: string; comment_count: number; save_count: number; profiles: { nickname: string; avatar_url: string | null } | null;
};

export const NIGHT_FILTERS = [
  { id: "all", label: "전체", min: 0, max: 29 },
  { id: "short", label: "당일 · 1박", min: 0, max: 1 },
  { id: "mid", label: "2~3박", min: 2, max: 3 },
  { id: "long", label: "4박 이상", min: 4, max: 29 },
] as const;
export type NightFilter = (typeof NIGHT_FILTERS)[number]["id"];

export const PAGE_SIZE = 18;

/** 게시판 목록 (전체 공개 글만, 최신순). before: 이전 페이지 마지막 글의 게시 시각 */
export async function listPosts(opts: { country?: string; nights?: NightFilter; before?: string }): Promise<PostSummary[]> {
  const f = NIGHT_FILTERS.find((x) => x.id === (opts.nights ?? "all"))!;
  let q = (await db()).from("posts")
    .select("share_code, user_id, title, country, city, nights, month, tags, place_count, preview, covers, published_at, comment_count, save_count, profiles!posts_user_id_fkey(nickname, avatar_url)")
    .eq("visibility", "public").gte("nights", f.min).lte("nights", f.max)
    .order("published_at", { ascending: false }).limit(PAGE_SIZE);
  if (opts.country) q = q.eq("country", opts.country);
  if (opts.before) q = q.lt("published_at", opts.before);
  const { data, error } = await q;
  if (error) throw error;
  return (data as unknown as Row[]).map(toSummary);
}

/** 글쓴이 페이지의 글 (링크 공유 글은 글쓴이 본인에게만 온다: posts 읽기 정책) */
export interface AuthorPost extends PostSummary {
  visibility: Visibility;
}

export const AUTHOR_MAX = 200;

/**
 * 한 사람이 올린 게시판 글 (전체 공개 먼저 최신순, 그다음 링크 공유 글). 남에게는 전체 공개 글만 보인다.
 * 한 사람의 글은 많지 않아 한 번에 받는다 (나라별 개수·첫 글 같은 요약도 브라우저에서 센다).
 */
export async function listAuthorPosts(userId: string): Promise<AuthorPost[]> {
  const { data, error } = await (await db()).from("posts")
    .select("share_code, user_id, title, country, city, nights, month, tags, place_count, preview, covers, published_at, updated_at, comment_count, save_count, visibility, profiles!posts_user_id_fkey(nickname, avatar_url)")
    .eq("user_id", userId)
    .order("published_at", { ascending: false, nullsFirst: false }).order("updated_at", { ascending: false })
    .limit(AUTHOR_MAX);
  if (error) throw error;
  type AuthorRow = Row & { visibility: Visibility; updated_at: string };
  return (data as unknown as AuthorRow[]).map((r) => ({
    ...toSummary({ ...r, published_at: r.published_at ?? r.updated_at }),
    visibility: r.visibility,
  }));
}

/** 글쓴이 닉네임·그림 (글이 하나도 없어도). 없는 사람이면 null */
export async function getAuthor(userId: string): Promise<{ nickname: string; avatar?: string } | null> {
  const { data, error } = await (await db()).from("profiles").select("nickname, avatar_url").eq("id", userId).maybeSingle();
  if (error) throw error;
  if (!data) return null;
  return { nickname: data.nickname ?? "여행자", ...(data.avatar_url ? { avatar: data.avatar_url as string } : {}) };
}

const toSummary = (r: Row): PostSummary => ({
  shareCode: r.share_code, userId: r.user_id, title: r.title, country: r.country, city: r.city, nights: r.nights, month: r.month, tags: r.tags,
  placeCount: r.place_count, preview: r.preview ?? [], covers: r.covers ?? [], publishedAt: r.published_at, commentCount: r.comment_count ?? 0,
  saveCount: r.save_count ?? 0, nickname: r.profiles?.nickname ?? "여행자", ...(r.profiles?.avatar_url ? { avatar: r.profiles.avatar_url } : {}),
});

/* ───────── 저장(북마크) ───────── */

export interface SavedPost extends PostSummary {
  /** 내가 저장한 시각 (다음 페이지 기준) */
  savedAt: string;
}

/** 내가 저장한 글 (저장한 순서, 최신 먼저). before: 이전 페이지 마지막 글을 저장한 시각 */
export async function listSavedPosts(before?: string): Promise<SavedPost[]> {
  const { data, error } = await (await db()).rpc("my_saved_posts", { before: before ?? null, size: PAGE_SIZE });
  if (error) throw error;
  type SavedRow = Omit<Row, "profiles"> & { nickname: string | null; avatar_url: string | null; saved_at: string };
  return ((data ?? []) as SavedRow[]).map((r) => ({
    ...toSummary({ ...r, profiles: { nickname: r.nickname ?? "여행자", avatar_url: r.avatar_url } }),
    savedAt: r.saved_at,
  }));
}

/** 글 저장 · 저장 취소. 이미 저장했거나 이미 지운 경우도 성공으로 본다 */
export async function setPostSaved(postId: string, saved: boolean) {
  const c = await db();
  const { error } = saved
    ? await c.from("post_saves").insert({ post_id: postId })
    : await c.from("post_saves").delete().eq("post_id", postId);
  if (error && error.code !== "23505") throw new Error(message(error)); // DB 오류 원문(영어)이 화면에 나가지 않게
}

/** 공유 코드로 글 한 건 (전체 공개·링크 공유, 또는 내 글). 없거나 볼 수 없으면 null */
export async function getPost(code: string): Promise<Post | null> {
  const { data, error } = await (await db()).rpc("get_post", { code });
  if (error) throw error;
  const r = (data as Record<string, unknown>[] | null)?.[0];
  if (!r) return null;
  return {
    id: r.id as string, shareCode: r.share_code as string, userId: r.user_id as string, title: r.title as string, summary: r.summary as string,
    country: r.country as string, city: r.city as string, nights: r.nights as number, month: (r.month as number | null) ?? null,
    tags: (r.tags as string[]) ?? [], placeCount: r.place_count as number, data: r.data as PostData, visibility: r.visibility as Visibility,
    publishedAt: (r.published_at as string | null) ?? null, updatedAt: r.updated_at as string, commentCount: (r.comment_count as number) ?? 0,
    saveCount: (r.save_count as number) ?? 0, saved: Boolean(r.saved),
    nickname: (r.nickname as string) ?? "여행자", ...(r.avatar_url ? { avatar: r.avatar_url as string } : {}),
  };
}

/** '방금 · 5분 전 · 3시간 전 · 어제 · 12일 전 · 2026.11.3' */
export function timeAgo(iso: string) {
  const min = (Date.now() - Date.parse(iso)) / 60000;
  if (min < 1) return "방금";
  if (min < 60) return `${Math.floor(min)}분 전`;
  if (min < 60 * 24) return `${Math.floor(min / 60)}시간 전`;
  const d = min / 1440;
  if (d < 2) return "어제";
  if (d < 30) return `${Math.floor(d)}일 전`;
  const t = new Date(iso);
  return `${t.getFullYear()}.${t.getMonth() + 1}.${t.getDate()}`;
}

/* ───────── 댓글 ───────── */

export const COMMENT_MAX = 1000;

export interface Comment {
  id: string;
  userId: string;
  body: string;
  createdAt: string;
  editedAt: string | null;
  nickname: string;
  avatar?: string;
}

const commentMessage = (e: unknown) => {
  const m = e && typeof e === "object" && "message" in e ? String((e as { message: unknown }).message) : String(e);
  return /너무 빨리|오늘 쓸 수|더 이상/.test(m) ? m : "잠시 뒤 다시 시도해 주세요.";
};

/** 공유 코드로 글의 댓글 (오래된 순) */
export async function listComments(code: string): Promise<Comment[]> {
  const { data, error } = await (await db()).rpc("get_comments", { code });
  if (error) throw error;
  return ((data as Record<string, unknown>[] | null) ?? []).map((r) => ({
    id: r.id as string, userId: r.user_id as string, body: r.body as string, createdAt: r.created_at as string,
    editedAt: (r.edited_at as string | null) ?? null, nickname: (r.nickname as string) ?? "여행자",
    ...(r.avatar_url ? { avatar: r.avatar_url as string } : {}),
  }));
}

export async function addComment(postId: string, body: string): Promise<{ id: string; createdAt: string }> {
  const { data, error } = await (await db()).from("comments").insert({ post_id: postId, body: body.trim() }).select("id, created_at").single();
  if (error) throw new Error(commentMessage(error));
  return { id: data.id, createdAt: data.created_at };
}

export async function editComment(id: string, body: string): Promise<string> {
  const { data, error } = await (await db()).from("comments").update({ body: body.trim() }).eq("id", id).select("edited_at").single();
  if (error) throw new Error(commentMessage(error));
  return data.edited_at;
}

export async function deleteComment(id: string) {
  const { error } = await (await db()).from("comments").delete().eq("id", id);
  if (error) throw new Error(commentMessage(error));
}

/* ───────── 보기 · 가져오기 ───────── */

/** 지도·동선 그리기용 날짜 목록 (장소에 id를 붙임) */
export const postDays = (d: PostData): TripDay[] =>
  d.days.map((x) => ({
    places: x.places.map((p) => ({ ...p, id: newId() })),
    ...(x.stay ? { stay: { ...x.stay, id: newId() } } : {}),
  }));

/** 남의 동선을 내 새 일정으로 (날짜는 미정으로, 체크리스트는 나라 기본값) */
export function postToTrip(p: Post, country: PlannerCountry): Trip {
  const start = placeholderStart();
  const base = createTrip(country, p.data.city, p.data.center, start, addDays(start, p.data.nights));
  return { ...base, datesUnset: true, days: postDays(p.data), checklist: checklistFor(country) };
}

/* ───────── 추천 동선 (빈 일정 시작하기) ───────── */

/** 운영 계정 'TripHelper'. 나라별 추천 동선을 올린 계정 (로그인 수단 없음, web/scripts/seed-board-posts.mjs) */
export const OPERATOR_ID = "7d1f0c3e-5a2b-4c8e-9f10-0a7e5b1c2d3e";

/** 이 나라의 추천 동선 (운영 계정의 가장 최근 전체 공개 글). 없으면 null */
export async function findStarterPost(country: string): Promise<Post | null> {
  const { data, error } = await (await db()).from("posts")
    .select("share_code").eq("user_id", OPERATOR_ID).eq("country", country).eq("visibility", "public")
    .order("published_at", { ascending: false }).limit(1);
  if (error) throw error;
  const code = (data as { share_code: string }[] | null)?.[0]?.share_code;
  return code ? getPost(code) : null;
}

/**
 * 비어 있는 일정에 추천 동선을 채운다 (도시도 동선의 도시로). 일정 이름·날짜·저장 연결·바구니·체크리스트는 그대로 둔다.
 * 동선이 더 길면 날짜를 늘리고(가는 날은 그대로), 일정이 더 길면 남는 날은 비워 둔다. 이미 정한 숙소는 남긴다.
 */
export function fillTripFromPost(t: Trip, p: Post): Trip {
  const route = postDays(p.data);
  const n = Math.max(route.length, t.days.length);
  const days: TripDay[] = Array.from({ length: n }, (_, i) => {
    const stay = t.days[i]?.stay ?? route[i]?.stay;
    return { places: route[i]?.places ?? [], ...(stay ? { stay } : {}) };
  });
  // 마지막 날은 밤이 없다
  const { stay: _, ...last } = days[n - 1]; // eslint-disable-line @typescript-eslint/no-unused-vars
  days[n - 1] = last;
  return {
    ...t,
    // 장소가 하나도 없던 일정이라 도시를 동선에 맞춰도 잃는 것이 없다 (지도 시작 위치·장소 검색 범위도 함께)
    ...(p.data.city ? { city: p.data.city, center: p.data.center } : {}),
    end: addDays(t.start, n - 1),
    days,
  };
}

/** 게시판 주소 */
export const postUrl = (origin: string, code: string) => `${origin}${BASE_PATH}/board/post/?c=${encodeURIComponent(code)}`;
