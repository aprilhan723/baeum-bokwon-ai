"use client";

import { useMemo, useRef, useState } from "react";
import type {
  DemoAnalysis,
  DemoApiResponse,
  LearningStatus,
} from "@/lib/types";

type TeacherDecision = "accepted" | "check" | "held";

const teacherDecisionOptions: Array<{
  value: TeacherDecision;
  label: string;
}> = [
  { value: "accepted", label: "근거 확인" },
  { value: "check", label: "추가 확인" },
  { value: "held", label: "판단 보류" },
];

const samples = [
  {
    id: "vietnam",
    country: "베트남",
    language: "베트남어",
    grade: "초등 5학년",
    files: "가상 성적표 1장 · 공책 2장",
    note: "분수 풀이와 베트남어 수학 용어",
    preview: [
      "Bài 3. Tính:",
      "2/3 + 1/4 = 8/12 + 3/12",
      "= 11/12",
      "tử số · mẫu số · quy đồng mẫu số",
    ],
  },
  {
    id: "philippines",
    country: "필리핀",
    language: "영어",
    grade: "Grade 5",
    files: "가상 성취기록 1장 · 학습지 2장",
    note: "분수·소수 풀이와 영어 수학 용어",
    preview: [
      "Mathematics 5 — Fractions",
      "3/4 + 2/5 = 15/20 + 8/20",
      "= 23/20",
      "numerator · common denominator",
    ],
  },
] as const;

const statusOrder: LearningStatus[] = [
  "confirmed",
  "bridge",
  "gap",
  "insufficient",
];

const statusMeta: Record<
  LearningStatus,
  { short: string; description: string }
> = {
  confirmed: {
    short: "확인",
    description: "원본 풀이에서 학습 근거가 확인됐어요.",
  },
  bridge: {
    short: "연결",
    description: "개념보다 한국어 용어 연결이 먼저예요.",
  },
  gap: {
    short: "확인 필요",
    description: "언어 장벽인지 개념 공백인지 짧게 확인해요.",
  },
  insufficient: {
    short: "보류",
    description: "근거가 없으면 AI도 판단하지 않아요.",
  },
};

function wait(milliseconds: number) {
  return new Promise((resolve) => window.setTimeout(resolve, milliseconds));
}

export function DemoExperience() {
  const [selectedId, setSelectedId] = useState<(typeof samples)[number]["id"]>(
    "vietnam",
  );
  const [analysis, setAnalysis] = useState<DemoAnalysis | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [error, setError] = useState("");
  const [teacherDecisions, setTeacherDecisions] = useState<
    Record<string, TeacherDecision>
  >({});
  const resultRef = useRef<HTMLDivElement>(null);

  const selectedSample = useMemo(
    () => samples.find((sample) => sample.id === selectedId) ?? samples[0],
    [selectedId],
  );
  const reviewCount = Object.keys(teacherDecisions).length;
  const reviewComplete =
    analysis !== null && reviewCount === analysis.evidence.length;

  async function runDemo() {
    setState("loading");
    setError("");
    setAnalysis(null);
    setTeacherDecisions({});

    try {
      const [response] = await Promise.all([
        fetch("/api/demo", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sampleId: selectedId }),
        }),
        wait(1250),
      ]);
      const data = (await response.json()) as DemoApiResponse;

      if (!response.ok || !data.ok) {
        throw new Error(data.ok ? "분석 결과를 불러오지 못했습니다." : data.error);
      }

      setAnalysis(data.analysis);
      setState("success");
      window.setTimeout(() => {
        resultRef.current?.focus();
        resultRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 80);
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : "잠시 후 다시 시도해 주세요.",
      );
      setState("error");
    }
  }

  function resetDemo() {
    setAnalysis(null);
    setState("idle");
    setError("");
    setTeacherDecisions({});
    document.getElementById("demo-start")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <section className="demo-shell" id="demo-start" aria-labelledby="demo-title">
      <div className="section-heading">
        <p className="eyebrow">직접 체험하기</p>
        <h2 id="demo-title">한 아이의 배움을 3분 안에 복원합니다</h2>
        <p>
          개인정보가 없는 가상 자료를 골라 전체 흐름을 확인해 보세요.
          로그인도, 파일 업로드도 필요하지 않습니다.
        </p>
      </div>

      <div className="poc-notice" role="note">
        <span className="notice-mark" aria-hidden="true">
          PoC
        </span>
        <div>
          <strong>샘플 기반 시제품입니다.</strong>
          <p>
            준비된 분석 결과를 재현하며 임의 문서를 실시간 AI로 처리하지
            않습니다. 실제 서비스에서는 교사 검토형 AI 파이프라인으로
            확장합니다.
          </p>
        </div>
      </div>

      <div className="sample-layout">
        <div className="sample-picker">
          <div className="step-label">
            <span>1</span>
            <div>
              <strong>가상 학생 자료 선택</strong>
              <p>언어와 교육과정이 다른 두 사례를 준비했습니다.</p>
            </div>
          </div>

          <div
            className="sample-options"
            role="radiogroup"
            aria-label="분석할 가상 학생 자료"
          >
            {samples.map((sample) => {
              const isSelected = selectedId === sample.id;
              return (
                <button
                  className="sample-option"
                  data-selected={isSelected}
                  key={sample.id}
                  onClick={() => {
                    setSelectedId(sample.id);
                    setAnalysis(null);
                    setState("idle");
                    setTeacherDecisions({});
                  }}
                  role="radio"
                  aria-checked={isSelected}
                  type="button"
                >
                  <span className="radio-dot" aria-hidden="true" />
                  <span>
                    <strong>
                      {sample.country} · {sample.grade}
                    </strong>
                    <small>
                      {sample.language} · {sample.files}
                    </small>
                  </span>
                </button>
              );
            })}
          </div>

          <button
            className="primary-button demo-button"
            data-testid="analyze-button"
            disabled={state === "loading"}
            onClick={runDemo}
            type="button"
          >
            {state === "loading" ? "배움의 근거를 찾는 중…" : "샘플 분석 시작"}
            <span aria-hidden="true">→</span>
          </button>
          <p className="micro-copy">가입 없음 · 비용 없음 · 개인정보 없음</p>
        </div>

        <div className="document-preview" role="img" aria-label="선택한 가상 학습자료 미리보기">
          <div className="document-toolbar">
            <span className="document-tag">가상 자료</span>
            <span>{selectedSample.country}</span>
          </div>
          <div className="paper">
            <p className="paper-title">{selectedSample.preview[0]}</p>
            <p>{selectedSample.preview[1]}</p>
            <p className="handwritten">{selectedSample.preview[2]}</p>
            <p className="paper-note">{selectedSample.preview[3]}</p>
            <div className="evidence-box" aria-hidden="true">
              학습 근거
            </div>
          </div>
          <div className="document-caption">
            <span>{selectedSample.note}</span>
            <strong>{selectedSample.files}</strong>
          </div>
        </div>
      </div>

      <div className="live-region" aria-live="polite">
        {state === "loading" && (
          <div className="analysis-progress" data-testid="analysis-progress">
            <div className="progress-copy">
              <span className="spinner" aria-hidden="true" />
              <div>
                <strong>원본 근거를 한국 교육과정과 연결하고 있어요</strong>
                <p>
                  번역 → 개념 증거 확인 → 성취기준 매핑 → 교사 확인 질문
                </p>
              </div>
            </div>
            <div className="progress-track">
              <span />
            </div>
          </div>
        )}
        {state === "error" && (
          <div className="error-message" role="alert">
            <strong>분석을 완료하지 못했습니다.</strong>
            <p>{error}</p>
            <button type="button" onClick={runDemo}>
              다시 시도
            </button>
          </div>
        )}
      </div>

      {state === "success" && analysis && (
        <div
          className="results"
          data-testid="analysis-result"
          ref={resultRef}
          tabIndex={-1}
        >
          <div className="result-header">
            <div>
              <p className="eyebrow">배움복원 지도</p>
              <h3>
                {analysis.studentAlias}의 배움은 처음부터가 아니었습니다
              </h3>
              <p>
                {analysis.sourceCountry}의 {analysis.sourceLanguage} 자료를{" "}
                {analysis.targetGradeBand} 기준과 연결한 결과입니다.
              </p>
            </div>
            <span className="result-badge">
              {reviewComplete
                ? "교사 검토 완료"
                : `교사 검토 ${reviewCount}/${analysis.evidence.length}`}
            </span>
          </div>

          <div className="result-summary">
            {statusOrder.map((status) => {
              const count = analysis.evidence.filter(
                (item) => item.status === status,
              ).length;
              return (
                <div className={"summary-item status-" + status} key={status}>
                  <strong>{count}</strong>
                  <span>{statusMeta[status].short}</span>
                  <p>{statusMeta[status].description}</p>
                </div>
              );
            })}
          </div>

          <div className="result-context">
            <div>
              <span>출처 교육과정</span>
              <strong>{analysis.sourceCurriculum}</strong>
            </div>
            <div>
              <span>분석 자료</span>
              <strong>{analysis.documentSummary}</strong>
            </div>
          </div>

          <section className="evidence-section" aria-labelledby="evidence-title">
            <div className="subsection-heading">
              <span className="step-number">2</span>
              <div>
                <p className="eyebrow">근거를 숨기지 않는 결과</p>
                <h3 id="evidence-title">왜 그렇게 판단했는지 확인하세요</h3>
                <p className="evidence-intro">
                  임의의 백분율 대신 원문과 연결 근거를 보고 교사가 직접
                  선택합니다.
                </p>
              </div>
            </div>

            <div className="evidence-list">
              {analysis.evidence.map((item) => (
                <article
                  className={"evidence-card status-" + item.status}
                  key={item.id}
                >
                  <div className="evidence-topline">
                    <span className="status-pill">{item.statusLabel}</span>
                    <span className="evidence-basis">원문 근거 기반</span>
                  </div>
                  <h4>{item.topic}</h4>
                  <div className="evidence-grid">
                    <div className="source-snippet">
                      <span>{item.sourceLabel}</span>
                      <blockquote>{item.sourceText}</blockquote>
                      <p>{item.translation}</p>
                    </div>
                    <div className="mapping">
                      <span>한국 교육과정 연결</span>
                      <strong>{item.standardCode}</strong>
                      <p>{item.standardText}</p>
                    </div>
                  </div>
                  <div className="reason-row">
                    <div>
                      <span>판단 근거</span>
                      <p>{item.reason}</p>
                    </div>
                    <div>
                      <span>교사 확인</span>
                      <p>{item.teacherCheck}</p>
                    </div>
                  </div>
                  <fieldset className="teacher-review">
                    <legend>교사 검토 선택</legend>
                    <div className="teacher-review-options">
                      {teacherDecisionOptions.map((option) => {
                        const isSelected =
                          teacherDecisions[item.id] === option.value;

                        return (
                          <button
                            aria-pressed={isSelected}
                            className={isSelected ? "is-selected" : ""}
                            key={option.value}
                            onClick={() =>
                              setTeacherDecisions((current) => ({
                                ...current,
                                [item.id]: option.value,
                              }))
                            }
                            type="button"
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                </article>
              ))}
            </div>
            <div className="review-progress" aria-live="polite">
              <div>
                <strong>
                  {reviewComplete
                    ? "교사 검토가 완료되었습니다."
                    : "각 근거를 확인해 교사의 판단을 남겨 주세요."}
                </strong>
                <p>
                  선택 내용은 시연 중에만 유지되며 저장되거나 전송되지
                  않습니다.
                </p>
              </div>
              <span>
                {reviewCount}/{analysis.evidence.length}
              </span>
            </div>
          </section>

          <section className="plan-section" id="four-week-plan" aria-labelledby="plan-title">
            <div className="subsection-heading">
              <span className="step-number">3</span>
              <div>
                <p className="eyebrow">다시 가르치지 않는 첫 한 달</p>
                <h3 id="plan-title">4주 연결학습 계획 초안</h3>
                <p className="plan-disclaimer">
                  AI가 제안한 초안이며, 실제 적용 전 교사가 위 검토 결과와
                  학생의 수행을 반영해 조정합니다.
                </p>
              </div>
            </div>
            <div className="week-grid">
              {analysis.plan.map((item) => (
                <article className="week-card" key={item.week}>
                  <span>{item.week}주차</span>
                  <h4>{item.title}</h4>
                  <p>{item.goal}</p>
                  <ul>
                    {item.activities.map((activity) => (
                      <li key={activity}>{activity}</li>
                    ))}
                  </ul>
                  <div className="teacher-note">
                    <strong>교사 메모</strong>
                    <p>{item.teacherNote}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="guardrail-section" aria-labelledby="guardrail-title">
            <div>
              <p className="eyebrow">책임 있는 사용</p>
              <h3 id="guardrail-title">AI가 결정하지 않는 것</h3>
            </div>
            <ul>
              {analysis.limitations.map((limitation) => (
                <li key={limitation}>
                  <span aria-hidden="true">✓</span>
                  {limitation}
                </li>
              ))}
            </ul>
          </section>

          <div className="result-actions">
            <button className="secondary-button" onClick={resetDemo} type="button">
              다른 샘플 보기
            </button>
            <a className="text-link" href="#method">
              작동 원리 확인 <span aria-hidden="true">↓</span>
            </a>
          </div>

          <details className="source-details">
            <summary>이 결과에 사용한 교육과정 출처</summary>
            <ul>
              {analysis.sources.map((source) => (
                <li key={source.href}>
                  <a href={source.href} rel="noreferrer" target="_blank">
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </div>
      )}
    </section>
  );
}
