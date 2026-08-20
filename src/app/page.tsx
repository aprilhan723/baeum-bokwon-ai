import { DemoExperience } from "@/components/demo-experience";

const processSteps = [
  {
    number: "01",
    title: "자료에서 근거 찾기",
    description:
      "성적표의 등급보다 공책·문제지에 남은 풀이 과정에서 실제 학습 증거를 찾습니다.",
  },
  {
    number: "02",
    title: "교육과정 연결하기",
    description:
      "원본 근거를 한국 교육과정 성취기준과 연결하고 판단 신뢰도를 표시합니다.",
  },
  {
    number: "03",
    title: "모르는 것은 보류하기",
    description:
      "자료가 없으면 학습 공백으로 추정하지 않고 교사가 확인할 질문을 제안합니다.",
  },
  {
    number: "04",
    title: "첫 4주를 설계하기",
    description:
      "이미 배운 단원을 반복하지 않고 용어 연결과 필요한 보충만 계획합니다.",
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        본문 바로가기
      </a>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="배움복원 AI 홈">
          <span className="brand-mark" aria-hidden="true">
            배
          </span>
          <span>
            배움복원 AI
            <small>Learning Restored</small>
          </span>
        </a>
        <nav aria-label="주요 메뉴">
          <a href="#problem">문제</a>
          <a href="#method">작동 원리</a>
          <a className="nav-cta" href="#demo-start">
            데모 시작
          </a>
        </nav>
      </header>

      <main id="main-content">
        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="hero-label">2026 AI 라이프 아이디어 챌린지 · 공개 PoC</p>
            <h1>
              처음 온 아이는
              <br />
              <span>처음부터 배운 아이가 아닙니다.</span>
            </h1>
            <p className="hero-description">
              외국 성적표와 공책에 남은 <strong>배움의 증거</strong>를 찾아
              한국 교육과정과 연결합니다. 다시 처음부터가 아니라, 이미 아는
              곳에서 시작하도록.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#demo-start">
                샘플로 체험하기 <span aria-hidden="true">→</span>
              </a>
              <a className="secondary-button" href="#method">
                작동 원리 보기
              </a>
            </div>
            <ul className="trust-list" aria-label="서비스 원칙">
              <li>
                <span aria-hidden="true">✓</span> 로그인 없음
              </li>
              <li>
                <span aria-hidden="true">✓</span> 실제 아동정보 없음
              </li>
              <li>
                <span aria-hidden="true">✓</span> 교사가 최종 확인
              </li>
            </ul>
          </div>
          <div className="hero-visual" role="group" aria-label="배움복원 결과 예시">
            <div className="visual-kicker">
              <span className="live-dot" aria-hidden="true" />
              가상 학생 배움복원 지도
            </div>
            <div className="student-row">
              <div className="student-avatar" aria-hidden="true">
                M
              </div>
              <div>
                <strong>민아 · 초등 5학년</strong>
                <p>베트남어 학습자료 3장</p>
              </div>
              <span className="review-chip">검토 전</span>
            </div>
            <div className="map-list">
              <div className="map-item map-confirmed">
                <span className="map-icon" aria-hidden="true">✓</span>
                <div>
                  <strong>분수의 덧셈</strong>
                  <p>풀이 과정에서 학습 근거 확인</p>
                </div>
                <b>근거 충분</b>
              </div>
              <div className="map-item map-bridge">
                <span className="map-icon" aria-hidden="true">↔</span>
                <div>
                  <strong>한국어 수학 용어</strong>
                  <p>분자·분모·통분 표현 연결</p>
                </div>
                <b>연결</b>
              </div>
              <div className="map-item map-insufficient">
                <span className="map-icon" aria-hidden="true">?</span>
                <div>
                  <strong>직육면체의 부피</strong>
                  <p>근거 부족 — 판단하지 않음</p>
                </div>
                <b>보류</b>
              </div>
            </div>
            <div className="visual-footer">
              <span>원본 근거</span>
              <div className="connector" />
              <span>AI 연결안</span>
              <div className="connector" />
              <span>교사 확인</span>
            </div>
          </div>
        </section>

        <section className="problem-section" id="problem">
          <div className="problem-statement">
            <p className="eyebrow">우리가 발견한 공백</p>
            <h2>
              아이가 국경을 넘을 때,
              <br />
              배운 것까지 사라져서는 안 됩니다.
            </h2>
          </div>
          <div className="problem-content">
            <p>
              현재 학교는 외국 학력서류와 국내 학년을 행정적으로 연결할 수
              있습니다. 그러나 아이가 실제로 무엇을 알고 있는지, 한국어만
              낯선 것인지, 어느 개념부터 이어야 하는지는 교사가 자료를
              하나씩 확인해야 합니다.
            </p>
            <div className="stats-row">
              <div>
                <strong>202,208명</strong>
                <span>2025년 이주배경 학생</span>
              </div>
              <div>
                <strong>12,740명</strong>
                <span>중도입국 학생</span>
              </div>
              <div>
                <strong>0이 아닌 배움</strong>
                <span>우리가 지키려는 출발점</span>
              </div>
            </div>
            <a
              className="source-link"
              href="https://www.edu4mc.or.kr/guide/typeStat.html"
              target="_blank"
              rel="noreferrer"
            >
              중앙다문화교육센터 2025 공식 통계 보기
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <DemoExperience />

        <section className="method-section" id="method">
          <div className="section-heading">
            <p className="eyebrow">작동 원리</p>
            <h2>번역이 아니라, 배움의 연결입니다</h2>
            <p>
              기술보다 판단 과정을 투명하게 보여주는 데 집중합니다.
            </p>
          </div>
          <div className="process-grid">
            {processSteps.map((step) => (
              <article key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="promise-section">
          <div>
            <p className="eyebrow">Human in the loop</p>
            <h2>AI는 근거를 정리하고, 결정은 교사가 합니다.</h2>
          </div>
          <div className="promise-list">
            <div>
              <strong>하지 않는 것</strong>
              <p>학년 자동 배치 · 능력 낙인 · 근거 없는 결손 추정</p>
            </div>
            <div>
              <strong>돕는 것</strong>
              <p>원본 근거 확인 · 성취기준 연결 · 첫 수업 질문 설계</p>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-brand">
          <span className="brand-mark" aria-hidden="true">
            배
          </span>
          <div>
            <strong>배움복원 AI</strong>
            <p>나라가 바뀌어도 배움은 이어져야 합니다.</p>
          </div>
        </div>
        <div className="footer-note">
          <p>
            본 웹사이트는 2026 AI 라이프 아이디어 챌린지를 위한 샘플 기반
            PoC입니다. 실제 아동 개인정보를 사용하지 않습니다.
          </p>
          <p>© 2026 Baeum Bokwon AI</p>
        </div>
      </footer>
    </>
  );
}
