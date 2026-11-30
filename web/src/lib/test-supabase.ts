// 테스트용 가짜 Supabase (*.test.ts 에서만 쓴다).
// trip-sync가 쓰는 만큼만 흉내 낸다: 메모리 표 + 체인 질의(select·insert·update·upsert·delete, single·maybeSingle,
// 개수 세기, trips에 trip_checklists 붙이기) + 로그인 상태(authStore).
// 사용: vi.mock("@/lib/supabase", async () => (await import("@/lib/test-supabase")).supabaseModule());
import type { AuthSnapshot } from "@/lib/supabase";

type Row = Record<string, unknown>;
type Result = { data: unknown; error: { message: string; code?: string } | null; count?: number | null };

export interface FakeSupabase {
  tables: Record<string, Row[]>;
  /** 지금 로그인한 계정 (null이면 로그아웃) */
  signIn(id: string | null): void;
  /** 다음 updated_at (저장할 때마다 늘어난다) */
  nextStamp(): string;
  /**
   * 표 · 로그인 · 로그인 감시를 비운다. vi.mock 모듈은 vi.resetModules() 뒤에도 그대로라
   * 테스트마다 불러야 앞 테스트의 데이터와 (예전 모듈이 걸어 둔) 감시가 섞이지 않는다
   */
  reset(): void;
}

export function createFakeSupabase() {
  const tables: Record<string, Row[]> = { trips: [], trip_checklists: [], trip_members: [], trip_activity: [] };
  let me: string | null = null;
  let snapshot: AuthSnapshot = { status: "out" };
  const listeners = new Set<() => void>();
  let stamp = 0;
  let ids = 0;
  const nextStamp = () => new Date(Date.UTC(2026, 10, 30, 0, 0, ++stamp)).toISOString();

  // RLS 흉내: 일정은 주인과 멤버만 본다
  const canSee = (table: string, r: Row) => {
    if (table !== "trips") return true;
    return r.user_id === me || tables.trip_members.some((m) => m.trip_id === r.id && m.user_id === me);
  };

  class Query implements PromiseLike<Result> {
    private op: "select" | "insert" | "update" | "upsert" | "delete" = "select";
    private filters: [string, unknown][] = [];
    private payload: Row | Row[] | null = null;
    private fields = "*";
    private head = false;
    private mode: "many" | "single" | "maybe" = "many";
    constructor(private table: string) {}

    select(fields = "*", opts?: { count?: string; head?: boolean }) { this.fields = fields; this.head = Boolean(opts?.head); return this; }
    insert(row: Row | Row[]) { this.op = "insert"; this.payload = row; return this; }
    update(row: Row) { this.op = "update"; this.payload = row; return this; }
    upsert(row: Row) { this.op = "upsert"; this.payload = row; return this; }
    delete() { this.op = "delete"; return this; }
    eq(col: string, val: unknown) { this.filters.push([col, val]); return this; }
    order() { return this; }
    limit() { return this; }
    single() { this.mode = "single"; return this; }
    maybeSingle() { this.mode = "maybe"; return this; }

    private rowFilters() { return this.filters.filter(([c]) => !c.includes(".")); }
    private match(r: Row) { return canSee(this.table, r) && this.rowFilters().every(([c, v]) => r[c] === v); }

    private run(): Result {
      const t = (tables[this.table] ??= []);
      let rows: Row[];
      if (this.op === "insert") {
        rows = (Array.isArray(this.payload) ? this.payload : [this.payload!]).map((p) => {
          const r: Row = this.table === "trips" ? { id: `trip-${++ids}`, user_id: me, updated_at: nextStamp(), ...p } : { ...p };
          t.push(r);
          return r;
        });
      } else if (this.op === "upsert") {
        const p = this.payload as Row;
        const found = t.find((r) => r.trip_id === p.trip_id && r.user_id === p.user_id);
        if (found) Object.assign(found, p); else t.push({ ...p });
        rows = [p];
      } else if (this.op === "update") {
        rows = t.filter((r) => this.match(r));
        rows.forEach((r) => Object.assign(r, this.payload, this.table === "trips" ? { updated_at: nextStamp() } : {}));
      } else if (this.op === "delete") {
        rows = t.filter((r) => this.match(r));
        tables[this.table] = t.filter((r) => !rows.includes(r));
      } else {
        rows = t.filter((r) => this.match(r));
      }
      if (this.head) return { data: null, error: null, count: rows.length };
      // trips(…, trip_checklists(checklist)) + eq("trip_checklists.user_id", me) → 내 준비물만 붙인다
      if (this.fields.includes("trip_checklists(")) {
        const who = this.filters.find(([c]) => c === "trip_checklists.user_id")?.[1];
        rows = rows.map((r) => ({ ...r, trip_checklists: tables.trip_checklists.filter((c) => c.trip_id === r.id && c.user_id === who) }));
      }
      rows = rows.map((r) => structuredClone(r));
      if (this.mode === "single") {
        return rows.length === 1 ? { data: rows[0], error: null } : { data: null, error: { message: "JSON object requested, multiple (or no) rows returned", code: "PGRST116" } };
      }
      if (this.mode === "maybe") return { data: rows[0] ?? null, error: null };
      return { data: rows, error: null };
    }

    then<A = Result, B = never>(ok?: ((v: Result) => A | PromiseLike<A>) | null, fail?: ((e: unknown) => B | PromiseLike<B>) | null) {
      return Promise.resolve().then(() => this.run()).then(ok, fail);
    }
  }

  const channel = { on() { return channel; }, subscribe() { return channel; } };
  const client = {
    from: (table: string) => new Query(table),
    channel: () => channel,
    removeChannel: () => {},
    auth: { getSession: async () => ({ data: { session: me ? { user: { id: me }, access_token: "t" } : null } }) },
  };

  const fake: FakeSupabase = {
    tables,
    nextStamp,
    reset() {
      for (const k of Object.keys(tables)) tables[k] = [];
      me = null;
      snapshot = { status: "out" };
      listeners.clear();
    },
    signIn(id) {
      me = id;
      snapshot = id ? { status: "in", me: { id, nickname: "여행자" } } : { status: "out" };
      listeners.forEach((l) => l());
    },
  };

  const authStore = {
    subscribe(l: () => void) { listeners.add(l); return () => { listeners.delete(l); }; },
    getSnapshot: () => snapshot,
    getServerSnapshot: (): AuthSnapshot => ({ status: "loading" }),
  };

  return {
    fake,
    module: {
      authEnabled: true,
      authStore,
      authSettled: async () => snapshot,
      db: async () => client,
      dbForAccount: async (account: string) => {
        if (account !== me) throw new Error("계정이 변경됐어요.");
        return client;
      },
    },
  };
}

/** vi.mock 팩토리용: 모듈마다 새 가짜 DB. 테스트에서는 (await import("@/lib/supabase")).__fake 로 꺼낸다 */
export function supabaseModule() {
  const { fake, module } = createFakeSupabase();
  return { ...module, __fake: fake };
}

/** 브라우저 전역(window·document·localStorage)을 Node에서 쓸 만큼만 */
export function installBrowserGlobals() {
  const store = new Map<string, string>();
  const g = globalThis as Record<string, unknown>;
  g.localStorage = {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => { store.set(k, String(v)); },
    removeItem: (k: string) => { store.delete(k); },
    clear: () => store.clear(),
  };
  g.window = {
    setTimeout: (f: () => void, ms?: number) => setTimeout(f, ms),
    clearTimeout: (id?: ReturnType<typeof setTimeout>) => clearTimeout(id),
    addEventListener: () => {},
    removeEventListener: () => {},
  };
  g.document = { addEventListener: () => {}, visibilityState: "visible" };
}
