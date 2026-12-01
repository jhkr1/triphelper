import type { Metadata } from "next";
import { Suspense } from "react";
import { Footer, TopBar } from "@/components/layout/TopBar";
import { AuthorPage } from "@/components/board/AuthorPage";
import { LoginGate } from "@/components/layout/LoginGate";
import { getAllDestinations } from "@/lib/destinations";
import "../../trip/planner.css";
import "../board.css";

// 글쓴이는 브라우저에서 주소(?u=)로 불러온다 (정적 사이트). 로그인해야 보는 화면이라 검색에 넣지 않는다
export const metadata: Metadata = {
  title: "여행자의 동선 · 동선 게시판",
  robots: { index: false, follow: false },
};

export default function AuthorRoute() {
  const countries = getAllDestinations().map((d) => ({ slug: d.slug, name: d.name, countryCode: d.countryCode }));
  return (
    <>
      <TopBar solid />
      <main className="planner">
        <div className="wrap">
          <LoginGate title="로그인하고 여행자의 동선을 둘러보세요" desc="이 여행자가 게시판에 올린 동선을 모아 볼 수 있어요.">
            {/* 주소(?u=)는 브라우저에서만 알 수 있어 이 부분만 브라우저에서 그린다 */}
            <Suspense fallback={<p className="board__msg">불러오는 중…</p>}>
              <AuthorPage countries={countries} />
            </Suspense>
          </LoginGate>
        </div>
      </main>
      <Footer />
    </>
  );
}
