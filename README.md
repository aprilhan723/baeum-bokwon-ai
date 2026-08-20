# 배움복원 AI

> 처음 온 아이는 처음부터 배운 아이가 아닙니다.

중도입국 학생이 이전 국가에서 공부한 성적표·공책·문제지에 남긴 학습 증거를 한국 교육과정 성취기준과 연결하는 서비스의 공개 PoC입니다.

**공개 데모:** [baeum-bokwon-ai.vercel.app](https://baeum-bokwon-ai.vercel.app)

## 공개 데모의 범위

- 로그인 없이 베트남어·영어 가상 샘플 2건 체험
- 샘플 선택 → 근거 확인 → 교육과정 연결 → 4주 학습안
- 각 근거에 교사가 `근거 확인·추가 확인·판단 보류`를 직접 선택
- 실제 아동 개인정보 및 외부 AI API 미사용
- 임의 파일의 실시간 분석은 제공하지 않음
- 공식 학년 배치·학력 인정·능력 진단 도구가 아님

근거의 강도를 설명할 때 출처가 불분명한 정밀 백분율을 사용하지 않습니다.
대신 원문 풀이, 한국 성취기준, 판단 이유와 교사 검토 선택을 함께 보여줍니다.

이 저장소의 현재 버전은 2026 AI 라이프 아이디어 챌린지 제출을 위한 샘플 기반 PoC입니다. 실제 서비스 단계에서는 다국어 OCR·교육과정 검색·교사 승인 절차를 포함한 근거 기반 AI 파이프라인으로 확장합니다.

## 실행 방법

Node.js 20 이상이 필요합니다.

~~~bash
npm install
npm run dev
~~~

브라우저에서 http://localhost:3000 을 엽니다.

## 검증 명령

~~~bash
npm run lint
npm run typecheck
npm run build
~~~

## 구조

~~~text
src/
├── app/
│   ├── api/demo/route.ts   # 샘플 분석 응답 API
│   ├── globals.css         # 반응형·접근성 스타일
│   └── page.tsx            # 문제정의와 서비스 소개
├── components/
│   └── demo-experience.tsx # 로그인 없는 시연 흐름
└── lib/
    ├── demo-data.ts        # 개인정보 없는 가상 분석 결과
    └── types.ts            # API·결과 타입
~~~

## 교육과정 근거

- [NCIC 2022 개정 교육과정 초등 5~6학년군 성취수준](https://ncic.go.kr/board/B0024.cs?act=read&bwrId=2021&m=10&pageIndex=3&pageUnit=15)
- [베트남 교육부 일반교육과정 시행규칙 32/2018](https://vbpl.vn/bogiaoducdaotao/Pages/vbpq-toanvan.aspx?ItemID=146721)
- [베트남 교육부 2018 수학과 교육과정 원문](https://moet.gov.vn/content/vanban/Lists/VBDT/Attachments/1559/2.%20Ch%C6%B0%C6%A1ng%20tr%C3%ACnh%20m%C3%B4n%20To%C3%A1n.pdf)
- [필리핀 교육부 K to 12 Mathematics Grade 5](https://lrmds.deped.gov.ph/detail/15891)
- [중앙다문화교육센터 이주배경학생 공식 통계](https://www.edu4mc.or.kr/guide/typeStat.html)

항목별 대조 내용은 [검증 기록](docs/verification.md)에 정리했습니다.

## 개인정보 원칙

현재 데모에는 실제 학생의 이름, 성적표, 공책 이미지가 포함되지 않습니다. 모든 학생명과 학습자료는 서비스 흐름을 설명하기 위해 작성한 가상 데이터입니다.

© 2026 Baeum Bokwon AI. All rights reserved.
