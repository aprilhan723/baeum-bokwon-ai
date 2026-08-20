import Link from "next/link";

export default function NotFound() {
  return (
    <main className="state-page">
      <p className="eyebrow">404</p>
      <h1>찾는 페이지가 없습니다.</h1>
      <Link className="primary-button" href="/">
        홈으로 돌아가기
      </Link>
    </main>
  );
}
