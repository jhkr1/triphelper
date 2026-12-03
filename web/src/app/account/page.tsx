import type { Metadata } from "next";
import { Footer, TopBar } from "@/components/layout/TopBar";
import { DeleteAccount } from "@/components/account/DeleteAccount";
import "../trip/planner.css";
import "./account.css";

export const metadata: Metadata = {
  title: "회원 탈퇴",
  description: "TripHelper 계정과 일정·글·댓글을 모두 지웁니다.",
  alternates: { canonical: "/account/" },
  // 로그인해야 쓰는 화면이라 검색 결과에 넣지 않는다
  robots: { index: false, follow: false },
};

export default function AccountPage() {
  return (
    <>
      <TopBar solid />
      <main className="planner">
        <DeleteAccount />
      </main>
      <Footer />
    </>
  );
}
