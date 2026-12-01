# 제철밥상

이번 달 제철 식재료로 만드는 레시피를 **칼로리와 함께** 고르는 **모바일 우선** 앱이다. 메인(이번 달 제철 식재료) → 식재료 상세(레시피 목록 · 칼로리) → 레시피 상세, 화면 3개. 승인권자는 **디자이너 님**.

> PRD에 적힌 「다이어트」는 **범위에서 뺐다** (2026-11-14 디자이너 님 — 범위가 커져서). 서비스 · 사용자 설명, 문구, 원칙 어디에도 다이어트 · 감량 · 저칼로리를 내세우지 않는다. 칼로리는 레시피를 비교하는 정보 하나다.

## 폴더

```
├─ CLAUDE.md                    이 문서 — 프로젝트 규칙 요약
├─ .claude/
│  ├─ agents/                   ux-designer · ux-writer
│  └─ skills/                   ux-design · ux-writing
├─ harness/
│  ├─ workflow.md               작업 순서 정본 (R1 ~ R3 · W1 ~ W10)
│  └─ orchestrator.md           단계별 담당 · 주고받는 것 · 멈춤/되돌림
├─ Docs/
│  ├─ prd/PRD.md                기획 정본
│  ├─ ux-guide.md               UX 판단 기준
│  ├─ ux-writing-guide.md       문구 규칙
│  ├─ tentative-data.md         가 값 목록
│  ├─ asset-inventory.md        소스 현황 · 부족한 소스
│  ├─ design-system/            seed-catalog.md · custom-registry.md
│  ├─ reference/                레퍼런스 (R1 ~ R3) — plan.md · index.md · 기능별 폴더 · _graphic(2D 그래픽)
│  ├─ visual-spec/              화면별 시각 명세 (W6)
│  └─ harness/workflow.md       다른 프로젝트의 워크플로우 (참고 · 고치지 않는다)
├─ _workspace/
│  ├─ drafts/                   초안 (UX 설계 점검 · 문구)
│  ├─ reviews/                  검수 결과
│  ├─ outputs/                  확정본 · 캡처 (확정본은 승인 뒤에만)
│  └─ status.md                 화면별 진행판
├─ assets/                      가공 · 생성 소스 — 만든 도구별 폴더 (아래 「소스 만들기」)
├─ assets-source/               원본 소스 — 고치지 않는다
└─ app/                         구현 (React + TS + Vite + SEED)
```

새 파일은 이 구조에 맞춰 둔다. 다른 곳에 두어야 하면 먼저 묻는다.

## 무엇이 정본인가

내용이 부딪히면 위에 있는 것을 따르고, 아래 문서를 고친다.

1. 디자이너 님의 대화 중 지시 (날짜와 함께 이 문서 · 해당 문서 개정 이력에 적는다)
2. `Docs/prd/PRD.md` — 기획 정본
3. `harness/workflow.md` → `harness/orchestrator.md` — 작업 방법
4. `Docs/ux-guide.md` · `Docs/ux-writing-guide.md` — 판단 · 문구 기준

**(가)** 는 디자이너 님 확인 전 임시 값이다. 가 값으로 멈추지 않고 진행하고, 답이 오면 고친다. 목록은 `Docs/tentative-data.md`.

## 작업은 워크플로우대로

`harness/workflow.md`의 단계를 따른다. 요약:

| 단계 | 하는 일 | 담당 |
|---|---|---|
| **R1** | **레퍼런스 수집 계획 → 디자이너 님 승인 대기** (프로젝트에 한 번) | 메인 → 디자이너 님 |
| R2 | 레퍼런스 수집 — 유아이볼 MCP · 모바일 위주 · **기능별 폴더** `Docs/reference/<NN-기능>/` | 메인 |
| R3 | 레퍼런스 분석 — 패턴 번호 `ref:` | `ux-designer` |
| W1 | PRD 정독 | 메인 |
| W2 | UX 설계 점검 | `ux-designer` |
| W3 ~ W3.7 | SEED 매칭 · 「없다」 반박 · 파일/인라인 판정 | 메인 |
| **W4** | **컴포넌트 제안 → 디자이너 님 승인 대기** | 메인 → 디자이너 님 |
| W5 | 문구 초안 | `ux-writer` |
| W6 | 시각 명세 | 메인 |
| W7 | 구현 | 메인 |
| W8 | 자가 시각검수 (360 · 390, 캡처를 직접 본다) | 메인 |
| W9 | 리뷰어 2종 **동시에** — 심각 0건까지 | 두 에이전트 |
| W10 | Custom 등록 | 메인 |

화면 키와 순서: `common`(공통 부품) → `main` → `ingredient` → `recipe` (`harness/workflow.md` 0-2).

### 초안 품질 기준 (2026-11-14 디자이너 님 요청 · 모든 단계 · 에이전트 · 스킬에 적용)

1. **초안부터 완성 수준.** UX 기능 · UX 흐름 · UI 시각 디테일을 첫 결과물(설계 점검 · 문구 · 시각 명세 · 첫 구현)에서 채운다. 「일단 올리고 검수에서 다듬는다」를 하지 않는다. 기준: `Docs/ux-guide.md` 4-2 (D1 ~ D10).
2. **상호작용 · 움직임은 적재적소에.** 반응 · 연결 · 안내 · 연출 중 일을 하는 자리에만 넣고, 필요한 자리에는 빠뜨리지 않는다. 기준: `Docs/ux-guide.md` 7-1 (M1 ~ M4 · 상호작용 상태 표).

둘 다 SEED 토큰 안에서 한다 (시간 · 곡선도 SEED duration · easing). 미달은 W9에서 「보통」 — 다음 회차로 미루지 않는다.

## 디자인 시스템 — SEED 먼저, Custom은 증명한 뒤에

- 기본은 **당근 SEED 디자인 시스템**(`@seed-design/react` · `@seed-design/css`)이다.
- 기획 의도에 맞는 SEED 컴포넌트가 없을 때만 Custom을 만든다. **「없다」는 설치본 SEED 코드를 열어 확인한 뒤에 적는다** (W3.5).
- Custom과 인라인 스타일의 값은 **SEED 토큰**이다. `#hex` · 토큰에 없는 px · 직접 적은 글꼴 값 금지. 예외는 W4에서 승인받은 것만, 코드에 `/* token-exception: … */`.
- **색과 제목 글꼴만은 브랜드 층**(`--jcbs-*` · 「장보기 노트」)에서 온다 — 2026-11-14 디자이너 님 승인. 값과 쓰는 곳은 `Docs/design-system/brand-tokens.md`. 간격 · 크기 · 모서리 · 움직임 · 부품은 SEED 그대로다. 색 채운 버튼은 먹색(`neutralSolid`)이고 당근 주황(`brandSolid`)은 쓰지 않는다.
- Custom 코드는 `app/src/components/custom/<Name>/`에, 등록은 `Docs/design-system/custom-registry.md`에 **덧붙이기만** 한다.
- 공통 데이터(월 · 식재료 · 레시피)는 `app/src/data/` 한 곳에서 정의한다. 실제 데이터는 공공데이터포털 「농식품 이달의 식재료」를 `node scripts/fetch-data.mjs` 로 받아 `generated.json` 에 굽는다 (`Docs/tentative-data.md` T14).

## 꼭 지킬 기획 규칙

- 범위는 화면 3개다: 메인 · 식재료 상세 · 레시피 상세 (PRD 4장).
- 화면마다 주 행동은 하나다 (PRD 4장 표). 메인 = 월을 바꾸거나 식재료 선택 · 식재료 상세 = 레시피 선택 · 레시피 상세 = 읽고 따라 만든다.
- 메인 → 식재료 → 레시피 상세까지 **1분 안**에 닿는다 (PRD 6장). 사이에 끼어드는 화면 · 팝업을 두지 않는다. 사용자가 직접 눌러 여는 보조 창(만드는 법 「크게 보기」)은 여기에 해당하지 않는다 (2026-11-14 디자이너 님).
- 메인의 기본값은 **현재월**이고, 다른 달로 바꿀 수 있다. 식재료는 월당 최대 11개(출처 목록 그대로 · 2026-11-15), 레시피는 식재료당 최대 5개.
- 칼로리 단위는 **kcal**. 칼로리 외 영양 정보는 보이지 않는다.
- **제외 기능의 입구 · 자리 · 「준비 중」을 두지 않는다** (PRD 5장): 로그인/회원가입 · 즐겨찾기/저장 · 검색 · 댓글/후기 · 식재료 구매 연결 · 칼로리 외 영양 정보.
- 목소리는 **친근하게** (PRD 9장). 자세한 것은 `Docs/ux-writing-guide.md`.
- 레퍼런스(유아이볼 · Figma 그래픽)는 형식만 참고하고 베끼지 않는다.

## 소스 만들기 — 도구 분담

새 소스가 필요하면 종류별로 정해진 도구로 만들고 그 폴더에 둔다. 자세한 것은 `assets/README.md`.

| 종류 | 도구 | 폴더 |
|---|---|---|
| 2D 그래픽 (조리 동작 · 재료 타일 · 상태 그림) | Claude — 스타일 기준은 `Docs/reference/_graphic/notes.md` | `assets/2d-claude/` |
| 식재료 누끼 세밀화 · 요리 실사 사진 | GPT / Codex (이 컴퓨터의 Codex CLI) — 조건은 `Docs/design-system/brand-tokens.md` 4장 | `assets/3d-image-gpt/cutout/` · `photo/` |
| 고품질 3D 모델링 · 3D 모션 | Blender | `assets/3d-model-blender/` |
| 원본 가공 (자르기 · 변환 · 압축, 생성 아님) | 스크립트 | `assets/processed/` |

## 일하는 방식

- 결과물은 `_workspace/drafts/` → `_workspace/reviews/` → (승인 뒤) `_workspace/outputs/` 순으로 옮긴다.
- 에이전트 결과는 **파일이 이번 실행에 실제로 생겼는지** 확인한 뒤에 믿는다.
- 가이드 · 워크플로우를 고치면 그 문서 끝의 **개정 이력**에 한 줄을 더한다.
- 설치된 `my-design-harness` 플러그인은 이 프로젝트에서 쓰지 않는다. 이 문서의 하네스로 진행한다.
- 디자이너 님께 드리는 보고는 `harness/orchestrator.md` 8장 형식으로 짧게.
