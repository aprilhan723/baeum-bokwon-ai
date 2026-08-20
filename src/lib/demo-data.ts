import type { DemoAnalysis } from "@/lib/types";

const koreanCurriculumSource =
  "https://ncic.go.kr/board/B0024.cs?act=read&bwrId=2021&m=10&pageIndex=3&pageUnit=15";

const vietnameseMathCurriculumSource =
  "https://moet.gov.vn/content/vanban/Lists/VBDT/Attachments/1559/2.%20Ch%C6%B0%C6%A1ng%20tr%C3%ACnh%20m%C3%B4n%20To%C3%A1n.pdf";

export const demoAnalyses: Record<string, DemoAnalysis> = {
  vietnam: {
    sampleId: "vietnam",
    studentAlias: "민아(가명)",
    sourceCountry: "베트남",
    sourceLanguage: "베트남어",
    sourceCurriculum: "베트남 2018 일반교육과정 · 초등 5학년 수학",
    targetGradeBand: "한국 초등 5~6학년군",
    documentSummary:
      "가상 성적표 1장과 공책 2장에서 분수 관련 풀이 7개를 확인한 샘플입니다.",
    evidence: [
      {
        id: "vn-fraction-add",
        topic: "분모가 다른 분수의 덧셈",
        status: "confirmed",
        statusLabel: "학습 근거 확인",
        sourceLabel: "수학 공책 2쪽 · 풀이 3",
        sourceText: "2/3 + 1/4 = 8/12 + 3/12 = 11/12",
        translation: "통분한 뒤 분자를 더하는 과정을 정확히 기록했습니다.",
        standardCode: "[6수01-08]",
        standardText:
          "분모가 다른 분수의 덧셈과 뺄셈의 계산 원리를 탐구하고 그 계산을 할 수 있다.",
        reason:
          "공통분모를 만들고 계산한 중간 과정과 답이 모두 확인됩니다.",
        teacherCheck:
          "같은 원리를 새로운 수에 적용하는 짧은 확인 문제 1개만 제시하세요.",
      },
      {
        id: "vn-fraction-compare",
        topic: "분모가 다른 분수의 크기 비교",
        status: "confirmed",
        statusLabel: "학습 근거 확인",
        sourceLabel: "수학 공책 1쪽 · 풀이 5",
        sourceText: "7/8 > 5/6 vì 21/24 > 20/24",
        translation:
          "‘21/24가 20/24보다 크기 때문에 7/8이 5/6보다 크다’고 설명했습니다.",
        standardCode: "[6수01-07]",
        standardText:
          "분모가 다른 분수의 크기를 비교하고 그 방법을 설명할 수 있다.",
        reason:
          "단순 정답뿐 아니라 통분을 사용한 비교 근거가 남아 있습니다.",
        teacherCheck:
          "한국어로 ‘통분’, ‘공통분모’ 용어만 연결해 주세요.",
      },
      {
        id: "vn-terms",
        topic: "한국어 수학 용어",
        status: "bridge",
        statusLabel: "용어 연결 필요",
        sourceLabel: "성적표·공책 공통",
        sourceText: "tử số · mẫu số · quy đồng mẫu số",
        translation: "분자 · 분모 · 통분",
        standardCode: "교과 언어 브리지",
        standardText:
          "개념 수행은 확인됐지만 한국어 수업 참여에 필요한 핵심 용어 연결이 필요합니다.",
        reason:
          "풀이 능력과 별개로 한국어 용어를 사용한 흔적은 자료에서 확인되지 않습니다.",
        teacherCheck:
          "그림 카드로 베트남어-한국어 용어를 짝짓고 학생이 풀이를 말로 설명하게 해보세요.",
      },
      {
        id: "vn-fraction-word",
        topic: "분수 문장제 설명",
        status: "gap",
        statusLabel: "확인 활동 권장",
        sourceLabel: "수학 공책 2쪽 · 문장제",
        sourceText:
          "Một bể đang chứa lượng nước bằng 3/5 dung tích bể. Người ta đổ thêm lượng nước bằng 1/4 dung tích bể. Hỏi lượng nước trong bể lúc này bằng bao nhiêu phần dung tích bể?",
        translation:
          "물통에 전체 용량의 3/5만큼 물이 있고, 전체 용량의 1/4만큼을 더 넣었다. 현재 물은 전체 용량의 몇 분의 몇인가?",
        standardCode: "[6수01-08]",
        standardText:
          "분모가 다른 분수의 덧셈을 실제 문제 상황에 적용할 수 있는지 확인합니다.",
        reason:
          "계산 흔적은 있지만 문제 상황을 식으로 옮긴 근거가 한 건뿐입니다.",
        teacherCheck:
          "그림이 있는 비언어적 문장제 2개로 개념 공백인지 언어 장벽인지 구분하세요.",
      },
      {
        id: "vn-volume",
        topic: "직육면체의 부피",
        status: "insufficient",
        statusLabel: "판단 보류",
        sourceLabel: "제출 자료 전체",
        sourceText: "관련 학습 흔적 없음",
        translation: "자료가 없다는 사실은 학습하지 않았다는 뜻이 아닙니다.",
        standardCode: "[6수03-19]",
        standardText:
          "직육면체와 정육면체의 부피를 구하는 방법과 관련된 자료가 필요합니다.",
        reason:
          "근거가 없으므로 AI가 학습 공백으로 추정하지 않습니다.",
        teacherCheck:
          "쌓기나무 그림을 활용한 5분 확인 활동 뒤에 판단하세요.",
      },
    ],
    plan: [
      {
        week: 1,
        title: "아는 것을 한국어와 연결",
        goal: "이미 확인된 분수 개념에 한국어 용어를 붙입니다.",
        activities: [
          "분자·분모·통분 그림카드 짝짓기",
          "확인 문제 2개로 기존 수행 재확인",
        ],
        teacherNote: "새 개념 설명보다 학생이 기존 풀이를 보여주게 합니다.",
      },
      {
        week: 2,
        title: "언어 장벽과 개념 공백 구분",
        goal: "그림 기반 문장제로 어려움의 원인을 분리합니다.",
        activities: [
          "텍스트를 최소화한 분수 문장제",
          "베트남어 설명 후 핵심 한국어만 다시 말하기",
        ],
        teacherNote: "오답을 바로 공백으로 분류하지 말고 언어를 바꿔 재확인합니다.",
      },
      {
        week: 3,
        title: "필요한 부분만 보충",
        goal: "문장제 모델링이 실제 공백일 때만 짧게 보충합니다.",
        activities: [
          "그림→식→답 3단계 템플릿",
          "짝과 풀이 근거 비교하기",
        ],
        teacherNote: "확인된 분수 계산 단원 전체를 다시 가르치지 않습니다.",
      },
      {
        week: 4,
        title: "한국 교실 과제로 전환",
        goal: "교과서 형식의 문제를 스스로 해결하고 설명합니다.",
        activities: [
          "한국 교과서형 종합 문제 3개",
          "학생 자기확인: 아는 것·도움 필요한 것 표시",
        ],
        teacherNote: "결과를 다음 달 지원계획에 반영하고 기록을 갱신합니다.",
      },
    ],
    limitations: [
      "가상 학생 자료로 제작된 샘플 기반 PoC입니다.",
      "공식 학년 배치·학력 인정·능력 진단 결과가 아닙니다.",
      "교사가 원본 근거와 학생의 실제 수행을 확인한 뒤 사용해야 합니다.",
    ],
    sources: [
      {
        label: "한국 2022 개정 교육과정 성취수준 자료",
        href: koreanCurriculumSource,
      },
      {
        label: "베트남 교육부 2018 수학과 교육과정 원문",
        href: vietnameseMathCurriculumSource,
      },
      {
        label: "베트남 교육부 일반교육과정 시행규칙 32/2018",
        href: "https://vbpl.vn/bogiaoducdaotao/Pages/vbpq-toanvan.aspx?ItemID=146721",
      },
    ],
  },
  philippines: {
    sampleId: "philippines",
    studentAlias: "노아(가명)",
    sourceCountry: "필리핀",
    sourceLanguage: "영어",
    sourceCurriculum: "필리핀 K to 12 · Grade 5 Mathematics",
    targetGradeBand: "한국 초등 5~6학년군",
    documentSummary:
      "가상 학습지 2장과 성취기록 1장에서 분수·소수 관련 풀이 8개를 확인한 샘플입니다.",
    evidence: [
      {
        id: "ph-fraction-add",
        topic: "분모가 다른 분수의 덧셈",
        status: "confirmed",
        statusLabel: "학습 근거 확인",
        sourceLabel: "Math worksheet A · No. 4",
        sourceText: "3/4 + 2/5 = 15/20 + 8/20 = 23/20",
        translation: "공통분모 20을 사용해 정확하게 계산했습니다.",
        standardCode: "[6수01-08]",
        standardText:
          "분모가 다른 분수의 덧셈과 뺄셈의 계산 원리를 탐구하고 그 계산을 할 수 있다.",
        reason:
          "통분 과정과 계산 결과가 모두 명확하고 유사 문제에서도 같은 전략을 사용했습니다.",
        teacherCheck: "대분수로 바꾸는 표현 방식만 한국 교과서와 연결해 주세요.",
      },
      {
        id: "ph-decimal",
        topic: "분수와 소수의 관계",
        status: "confirmed",
        statusLabel: "학습 근거 확인",
        sourceLabel: "Math worksheet B · No. 2",
        sourceText: "0.75 = 75/100 = 3/4",
        translation: "소수를 분수로 나타내고 약분했습니다.",
        standardCode: "[6수01-12]",
        standardText:
          "분수와 소수의 관계를 이해하고 크기를 비교하며 그 방법을 설명할 수 있다.",
        reason: "표현을 변환하는 중간 과정이 확인됩니다.",
        teacherCheck:
          "0.4와 2/5처럼 다른 예를 학생이 그림으로 설명하게 해보세요.",
      },
      {
        id: "ph-terms",
        topic: "한국어 수학 용어",
        status: "bridge",
        statusLabel: "용어 연결 필요",
        sourceLabel: "학습지 전체",
        sourceText: "numerator · denominator · common denominator",
        translation: "분자 · 분모 · 공통분모",
        standardCode: "교과 언어 브리지",
        standardText:
          "영어 개념어를 한국어 수학 수업에서 사용하는 표현과 연결합니다.",
        reason:
          "영어 용어 사용은 분명하지만 한국어 용어를 사용한 근거는 없습니다.",
        teacherCheck:
          "영어를 지우지 말고 영어-한국어 병기 카드로 개념 자산을 유지하세요.",
      },
      {
        id: "ph-explanation",
        topic: "계산 원리 설명",
        status: "gap",
        statusLabel: "확인 활동 권장",
        sourceLabel: "Math worksheet A · Explain",
        sourceText: "I made the denominators the same.",
        translation: "‘분모를 같게 만들었다’고만 적었습니다.",
        standardCode: "[6수01-08]",
        standardText:
          "왜 통분하는지 계산 원리를 설명할 수 있는지 추가 확인이 필요합니다.",
        reason:
          "절차 수행은 확인되지만 단위분수 관점의 설명 근거가 충분하지 않습니다.",
        teacherCheck:
          "분수 막대를 보여주고 왜 같은 크기의 조각이 필요한지 설명하게 하세요.",
      },
      {
        id: "ph-volume",
        topic: "직육면체의 부피",
        status: "insufficient",
        statusLabel: "판단 보류",
        sourceLabel: "제출 자료 전체",
        sourceText: "No relevant evidence in the submitted pages.",
        translation: "제출된 자료에서 관련 근거를 찾지 못했습니다.",
        standardCode: "[6수03-19]",
        standardText:
          "직육면체와 정육면체의 부피를 구하는 방법과 관련된 자료가 필요합니다.",
        reason:
          "자료 부재를 학습 결손으로 바꾸지 않는 것이 배움복원 원칙입니다.",
        teacherCheck:
          "말보다 그림과 조작물을 활용한 확인 활동을 먼저 진행하세요.",
      },
    ],
    plan: [
      {
        week: 1,
        title: "영어 개념어를 자산으로 사용",
        goal: "기존 영어 수학어휘에 한국어 표현을 나란히 연결합니다.",
        activities: [
          "영어-한국어 분수 용어 이중언어 카드",
          "기존 풀이를 한국어 기호로 다시 표시",
        ],
        teacherNote: "영어 사용을 금지하지 않고 개념 확인의 통로로 씁니다.",
      },
      {
        week: 2,
        title: "계산 원리를 눈에 보이게",
        goal: "통분 이유를 분수 막대와 그림으로 설명합니다.",
        activities: [
          "분수 막대 크기 비교",
          "그림→영어 설명→핵심 한국어 연결",
        ],
        teacherNote: "유창한 한국어보다 수학적 근거가 맞는지를 먼저 봅니다.",
      },
      {
        week: 3,
        title: "한국식 문제 표현 익히기",
        goal: "낯선 문제 문장과 단위 표현에 적응합니다.",
        activities: [
          "한국 교과서형 문제의 핵심어 표시",
          "같은 문제를 그림과 식으로 다시 표현",
        ],
        teacherNote: "문장 이해 오류와 계산 오류를 별도로 기록합니다.",
      },
      {
        week: 4,
        title: "독립 수행 확인",
        goal: "새 문제에서 분수·소수 지식을 스스로 전이합니다.",
        activities: [
          "새로운 맥락의 종합 문제 3개",
          "학생이 근거 문장을 직접 선택",
        ],
        teacherNote: "확인 결과만 다음 지원계획에 반영합니다.",
      },
    ],
    limitations: [
      "가상 학생 자료로 제작된 샘플 기반 PoC입니다.",
      "공식 학년 배치·학력 인정·능력 진단 결과가 아닙니다.",
      "교사가 원본 근거와 학생의 실제 수행을 확인한 뒤 사용해야 합니다.",
    ],
    sources: [
      {
        label: "한국 2022 개정 교육과정 성취수준 자료",
        href: koreanCurriculumSource,
      },
      {
        label: "필리핀 교육부 K to 12 Mathematics Grade 5",
        href: "https://lrmds.deped.gov.ph/detail/15891",
      },
    ],
  },
};
