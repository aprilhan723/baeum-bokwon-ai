"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="state-page">
      <p className="eyebrow">잠시 문제가 생겼습니다</p>
      <h1>페이지를 불러오지 못했습니다.</h1>
      <p>입력한 자료는 저장되지 않았습니다. 다시 시도해 주세요.</p>
      <button className="primary-button" onClick={reset} type="button">
        다시 시도
      </button>
    </main>
  );
}
