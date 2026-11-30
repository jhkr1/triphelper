import { beforeEach, describe, expect, it, vi } from "vitest";
import { installBrowserGlobals, type FakeSupabase } from "@/lib/test-supabase";
import { place, trip } from "@/lib/test-fixtures";
import type { Trip } from "@/types/trip";

vi.mock("@/lib/supabase", async () => (await import("@/lib/test-supabase")).supabaseModule());

const ME = "user-me";
const FRIEND = "user-friend";
/** 나라 목록 없이 (준비물은 DB 값 또는 빈 목록, 이름은 도시 이름으로) */
const COUNTRIES: Parameters<typeof import("@/lib/trip-sync").duplicateTrip>[2] = [];

/** 모듈 상태(userId·base·타이머)가 테스트끼리 섞이지 않게 매번 새로 불러온다 */
async function fresh() {
  vi.resetModules();
  installBrowserGlobals();
  const fake = (await import("@/lib/supabase") as unknown as { __fake: FakeSupabase }).__fake;
  fake.reset();
  const sync = await import("@/lib/trip-sync");
  const { tripStore, LOADING } = await import("@/lib/trip-store");
  const current = () => { const t = tripStore.getSnapshot(); return t && t !== LOADING ? t : null; };
  return { fake, sync, tripStore, current };
}

/** 비동기 저장·받아오기가 끝날 때까지 */
const settle = async () => { for (let i = 0; i < 20; i++) await new Promise((r) => setTimeout(r, 0)); };

/** DB에 일정 한 줄을 바로 넣는다 (다른 기기·다른 사람이 저장해 둔 것처럼) */
function seedTrip(fake: FakeSupabase, owner: string, t: Trip) {
  const row = { id: "trip-seed", user_id: owner, title: "", country: t.country, city: t.city, nights: 1, data: t, updated_at: fake.nextStamp() };
  fake.tables.trips.push(row);
  return row;
}

const placeIds = (t: { days: { places: { id: string }[] }[] }) => t.days.map((d) => d.places.map((p) => p.id));

describe("자동 저장", () => {
  beforeEach(() => vi.restoreAllMocks());

  it("로그인한 상태에서 장소를 담은 일정은 DB에 저장되고 일정에 DB id가 붙는다", async () => {
    const { fake, sync, tripStore, current } = await fresh();
    fake.signIn(ME);
    sync.startTripSync();
    tripStore.set(trip([[place("a")]]));
    await sync.flushSave();
    expect(fake.tables.trips).toHaveLength(1);
    expect(fake.tables.trips[0].user_id).toBe(ME);
    expect(current()?.cloud?.id).toBe(fake.tables.trips[0].id);
    expect(sync.syncStatusStore.getSnapshot().state).toBe("saved");
  });

  it("아무것도 담지 않은 빈 일정은 저장하지 않는다", async () => {
    const { fake, sync, tripStore } = await fresh();
    fake.signIn(ME);
    sync.startTripSync();
    tripStore.set(trip([[]]));
    await sync.flushSave();
    await settle();
    expect(fake.tables.trips).toHaveLength(0);
    expect(sync.syncStatusStore.getSnapshot().state).toBe("idle");
  });

  it("로그아웃하면 이 기기에 남은 내 일정을 지운다", async () => {
    const { fake, sync, tripStore, current } = await fresh();
    fake.signIn(ME);
    sync.startTripSync();
    tripStore.set(trip([[place("a")]]));
    await sync.flushSave();
    fake.signIn(null);
    expect(localStorage.getItem(`th-trip:${ME}`)).toBeNull();
    expect(current()).toBeNull();
  });
});

describe("함께 짜는 일정", () => {
  it("그사이 다른 사람이 저장했으면 장소 단위로 합쳐서 저장한다 (둘 다 남는다)", async () => {
    const { fake, sync, tripStore, current } = await fresh();
    const row = seedTrip(fake, ME, trip([[place("a")]]));
    fake.signIn(ME);
    sync.startTripSync();
    tripStore.set(await sync.loadTrip(row.id, ME, COUNTRIES));

    // 친구가 b를 넣고 먼저 저장
    row.data = trip([[place("a"), place("b", "12:00")]]);
    row.updated_at = fake.nextStamp();

    // 나는 (b를 모른 채) c를 넣고 저장
    tripStore.update((t) => ({ ...t, days: [{ places: [...t.days[0].places, place("c", "15:00")] }] }));
    await sync.flushSave();

    const saved = fake.tables.trips[0].data as Trip;
    expect(placeIds(saved)[0].sort()).toEqual(["a", "b", "c"]);
    expect(placeIds(current()!)[0].sort()).toEqual(["a", "b", "c"]);
    expect(sync.syncStatusStore.getSnapshot().state).toBe("saved");
  });

  it("일정이 지워졌거나 함께 짜기에서 빠졌으면 저장 대신 알린다", async () => {
    const { fake, sync, tripStore } = await fresh();
    const row = seedTrip(fake, ME, trip([[place("a")]]));
    fake.signIn(ME);
    sync.startTripSync();
    tripStore.set(await sync.loadTrip(row.id, ME, COUNTRIES));
    fake.tables.trips.length = 0; // 다른 기기에서 삭제
    tripStore.update((t) => ({ ...t, days: [{ places: [...t.days[0].places, place("c")] }] }));
    await sync.flushSave();
    expect(sync.syncStatusStore.getSnapshot()).toEqual({ state: "error", message: "이 일정에 더 이상 접근할 수 없어요" });
  });
});

describe("일정 복제", () => {
  it("내 여행 목록에서 바로 열어도(자동 저장을 켜지 않아도) 복제된다", async () => {
    // 예전 버그: 자동 저장(startTripSync)이 채우는 userId에 기대서 "복제하지 못했어요"가 떴다
    const { fake, sync } = await fresh();
    const row = seedTrip(fake, ME, trip([[place("a")]], { title: "방콕 여행" }));
    fake.signIn(ME);
    const copy = await sync.duplicateTrip(row.id, ME, COUNTRIES);
    expect(fake.tables.trips).toHaveLength(2);
    expect(copy.title).toBe("방콕 여행 (사본)");
    expect(copy.cloud?.role).toBe("owner");
    expect(fake.tables.trips[1].user_id).toBe(ME);
  });

  it("남의 함께 짜는 일정도 내 새 일정으로 복제된다", async () => {
    const { fake, sync } = await fresh();
    const row = seedTrip(fake, FRIEND, trip([[place("a")]]));
    fake.tables.trip_members.push({ trip_id: row.id, user_id: ME, role: "editor" });
    fake.signIn(ME);
    await sync.duplicateTrip(row.id, ME, COUNTRIES);
    expect(fake.tables.trips[1].user_id).toBe(ME);
  });

  it("그사이 다른 계정으로 바뀌었으면 복제하지 않는다", async () => {
    const { fake, sync } = await fresh();
    const row = seedTrip(fake, ME, trip([[place("a")]]));
    // 친구도 이 일정을 볼 수 있어서 읽기는 되고, 새 일정을 만들기 직전에 계정 확인에서 막혀야 한다
    fake.tables.trip_members.push({ trip_id: row.id, user_id: FRIEND, role: "editor" });
    fake.signIn(ME);
    const pending = sync.duplicateTrip(row.id, ME, COUNTRIES);
    fake.signIn(FRIEND);
    await expect(pending).rejects.toThrow("계정이 변경됐어요.");
    expect(fake.tables.trips).toHaveLength(1);
  });
});
