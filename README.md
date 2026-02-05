# 🌱 Plantary

식물 관리 기록을 기반으로  
**현재 상태를 계산해 보여주는 대시보드형 토이 프로젝트**

> 요즘 저는 집에서 바질을 키우는 취미에 흠뻑 빠져있는데요, <br>물을 언제 줬는지, 햇빛은 어땠는지, 그리고 지금 식물 상태는 어떤지 <br>한눈에 보고 싶어서 시작한 프로젝트입니다. <br> 이 프로젝트는 **AI와 함께 설계·구현 과정을 빠르게 반복하며 진행했습니다.**

---

## 📌 프로젝트 개요

Plantary는 단순한 로그 기록 앱이 아니라,

- 🌿 식물 관리 로그를 기록하고
- 📊 기록을 기반으로 상태를 계산해
- ⚠️ 현재 주의가 필요한지 직관적으로 보여주는

**프론트엔드 중심 MVP 프로젝트**입니다.

Next.js(App Router)를 기반으로 빠르게 MVP를 구현했고,  
DB/백엔드/AI 기능으로 확장 가능한 구조를 목표로 설계했습니다.
개발 과정에서는 AI를 활용해 구조 설계, 로직 분리,  
MVP 범위 조정 등을 빠르게 반복하며 구현 속도를 높였습니다.


---

## 🖼️ 미리보기

> Day 1 기준 구현 화면

- 대시보드  
  ![대시보드](./docs/screenshots/dashboard.png)

- 로그 목록  
  ![로그 목록](./docs/screenshots/logs-list.png)

- 로그 작성  
  ![로그 작성](./docs/screenshots/log-form.png)

---

## ✨ 주요 기능

- 식물 관리 로그 작성 (날짜 / 물주기 / 햇빛 / 증상 / 메모)
- 로그 목록 조회 및 정렬
- 로그 기반 식물 상태 계산
  - healthy / watch / danger
- 상태 이유 및 경고 메시지 표시
- DB 없이도 동작하는 CRUD 흐름 (in-memory store)
> 현재 구현된 기능은 Day 1 기준 MVP 범위입니다.

---

## 🧱 기술 스택

- **Frontend**
  - Next.js (App Router)
  - TypeScript
  - Tailwind CSS
- **Form / Validation**
  - react-hook-form
  - zod
- **Architecture**
  - Next Route Handler
  - In-memory store (MVP 단계)
- **Package Manager**
  - pnpm

---

## 🗂️ 프로젝트 구조

```txt
app/
 ├ api/          # Route Handlers (logs API)
 ├ logs/         # 로그 목록 / 작성 페이지
 └ page.tsx      # 대시보드

components/      # UI 컴포넌트
lib/             # 비즈니스 로직, mock, store
types/           # 도메인 타입 정의
```

> UI, 비즈니스 로직, 데이터 계층을 분리해
> 이후 DB/AI 기능을 추가하기 쉽게 구성했습니다.


## 🧠 설계 포인트
> Day 1에서는 기능의 양보다  
> **구조의 명확함과 확장 가능성**에 집중했습니다.
### 1. 상태 계산 로직 분리

UI와 분리된 `calculatePlantStatus` 함수로
식물 상태를 계산하도록 설계했습니다.
``` ts
if (daysSinceWatered >= 5) {
  score -= 4;
  reasons.push(`마지막 물 준 지 ${daysSinceWatered}일이 지났어요.`);
}

if (score >= 0) status = "healthy";
else if (score >= -3) status = "watch";
else status = "danger";
```
> 페이지 컴포넌트에서는 계산 결과만 받아 렌더링하도록 구성했습니다.

### 2. mock 데이터 설계

단순 배열이 아니라 **팩토리 함수 기반 mock 데이터**를 사용했습니다.

```ts
export function createMockLog(
  plantId: string,
  daysAgo: number,
  ...
): PlantLog {
  ...
}
```
- 오늘 기준 상대 날짜 생성
- 실제 DB 데이터로 교체하기 쉬운 구조

### 3. DB 없이 CRUD 흐름 구현

MVP 단계에서는 DB 없이도 사용자 흐름을 확인할 수 있도록:
- in-memory store
- Next Route Handler API
- 클라이언트 → 서버 → 목록 반영

구조로 구현했습니다.

### 4. 로그 작성 폼 검증

입력 안정성을 위해 `react-hook-form` + `zod`를 사용했습니다.

``` ts
const logSchema = z.object({
  logDate: z.string(),
  watered: z.boolean(),
  sunlight: z.enum(["low", "medium", "high"]),
});
```

### 🚀 실행 방법
``` bash
pnpm install
pnpm dev
```
브라우저에서 http://localhost:3000 접속

---

## 🗓️ 개발 진행 로그

### Day 1 - UI 뼈대 + 상태 계산 + CRUD 흐름 (MVP)

**목표**
- DB 없이도 서비스 흐름이 보이는 MVP 완성
- 이후 DB/AI 기능을 쉽게 붙일 수 있는 구조 설계

**구현 내용**
- Next.js App Router 기반 프로젝트 세팅
- 대시보드 / 로그 목록 / 로그 작성 페이지 구성
- Plant / PlantLog 도메인 타입 설계
- 팩토리 함수 기반 mock 데이터 구성
- 식물 상태 계산 로직 분리 (`calculatePlantStatus`)
- 상태 점수 기반 healthy / watch / danger 분류
- in-memory store + Route Handler로 CRUD 흐름 구현
- react-hook-form + zod 기반 로그 작성 폼 구현
- 로그 정렬 로직 개선  
  (같은 날짜일 경우 createdAt 기준 2차 정렬)

**의사결정 포인트**
- mock 데이터라도 실제 서비스 전환을 고려해
  상수 배열 대신 생성 함수 기반으로 구성
- UI 컴포넌트는 계산 로직을 알 필요 없도록
  상태 계산 로직을 별도 모듈로 분리
- DB 연결 전 단계에서도 사용자 플로우를 검증하기 위해
  서버 메모리 기반 store 구조 선택

> Day 1에서는 기능의 양보다  
> **구조의 명확함과 확장 가능성**에 집중했습니다.


### 🔜 다음 단계
- Supabase 연동 (실제 DB 기반 CRUD)
- shadcn/ui 도입 (UI 컴포넌트 정리)
- AI 기반 식물 상태 요약 리포트
- Vercel 배포

### 📎 한 줄 정리
> “빠르게 만들되, 나중에 고치기 쉬운 구조”를 목표로 한 식물 관리 MVP