# 브랜드 층 — 「장보기 노트」

> 2026-11-14 디자이너 님 승인 (디자인 방향 시안 A · B · C 중 B, 재료 표 · 큰 숫자 단계는 A 방식).
> 배경: SEED 기본값만으로는 화면이 「기본 앱」처럼 보여 방향을 다시 잡았다. 시안은 `app/src/preview/` · 캡처는 `_workspace/outputs/preview/`.
> 코드: `app/src/index.css` 의 `:root` (`--jcbs-*`). 예외 번호 **E5**.

## 1. 무엇을 SEED 밖에서 정하나 — 색과 제목 글꼴뿐

| 층 | 출처 |
|---|---|
| 색 (바탕 · 카드 · 글자 · 강조) | **브랜드 층** (`--jcbs-*`) |
| 제목 글꼴 | **브랜드 층** (`--jcbs-font-title`) |
| 본문 글꼴 · 글자 크기 · 줄 높이 · 굵기 | SEED (`--seed-font-*` · `--seed-line-height-*`) |
| 간격 · 크기 · 모서리 · 그림자 | SEED (`--seed-dimension-*` · `--seed-radius-*` · `--seed-shadow-*`) |
| 움직임 (시간 · 곡선) | SEED (`--seed-duration-*` · `--seed-timing-function-*`) |
| 부품 — 버튼 · 바텀시트 · 스켈레톤 | SEED 컴포넌트 그대로 (`ActionButton` 은 `neutralSolid` · `neutralWeak` 만 쓴다 — `brandSolid` 는 당근 주황이라 쓰지 않는다) |

브랜드 층 밖의 `#hex` · 토큰에 없는 px 금지는 그대로다. 새 색이 필요하면 이 표에 먼저 올린다.

## 2. 색

| 변수 | 값 | 쓰는 곳 | 대비 (글자일 때) |
|---|---|---|---|
| `--jcbs-paper` | `#f5efe3` | 화면 바탕 — 따뜻한 종이 | — |
| `--jcbs-paper-deep` | `#ebe3d3` | 화면 바깥 (데스크톱에서 모바일 폭 옆) | — |
| `--jcbs-card` | `#fffdf7` | 카드 · 메모지 · 알약 | — |
| `--jcbs-tile` | `#f3ecdc` | 그림 자리 · 눌린 카드 | — |
| `--jcbs-ink` | `#2b2925` | 글자 · 고른 달 · 먹색 버튼 | 종이 위 약 12 : 1 |
| `--jcbs-sub` | `#6f695d` | 보조 글자 · 단위 · 번호 | 종이 위 약 4.7 : 1 |
| `--jcbs-line` | `#e2d8c5` | 카드 테두리 · 구분선 | — |
| `--jcbs-line-soft` | `#ece3d1` | 표 안 줄 | — |
| `--jcbs-moss` | `#4f6a3a` | 쑥색 — 강조 글 · 단계 숫자 · 레시피 수 | 카드 위 약 5.9 : 1 |
| `--jcbs-moss-weak` | `#e6ecd2` | 쑥색 꼬리표 바탕 · 제목 형광펜 | — |
| `--jcbs-persimmon` | `#b9562a` | 감색 — 도장 · 묶음 이름 · 이번 달 점 · 불 아이콘 | 카드 위 약 4.6 : 1 |
| `--jcbs-mark` | `#f6dd8c` | 형광펜 (시간 · 불 세기) | — |
| `--jcbs-tape` | `rgba(214,196,150,.7)` | 붙여 둔 테이프 (장식) | — |
| `--jcbs-pressed` | `rgba(43,41,37,.06)` | 눌림 덮개 | — |

대비 값은 계산으로 어림한 것이다 — 측정 도구로 확인하지 않았다.

- 색 채운 버튼은 먹색(`ActionButton neutralSolid`) 하나다. 당근 주황은 쓰지 않는다.
- 쑥색은 「누를 수 있거나 눈이 가야 할 글」, 감색은 「도장 · 이름표」로 역할을 나눈다. 한 화면에 두 색을 다 쓰되 면으로는 쓰지 않는다 (글자 · 선 · 작은 꼬리표만).

## 3. 글꼴

| 변수 | 값 | 쓰는 곳 |
|---|---|---|
| `--jcbs-font-title` | `'Gowun Batang', 'Nanum Myeongjo', serif` | 화면 제목 · 식재료 이름 · 레시피 이름 · 섹션 제목 · 큰 숫자(단계 · 칼로리) · 도장 · 번호(No. 01) |
| (본문) | `--seed-font-family` | 그 밖의 모든 글 |

- 바탕체는 **이름과 숫자**에만 쓴다. 문장(소개 글 · 만드는 법 · 고르는 법)은 본문 글꼴이다 — 긴 글은 고딕이 읽기 쉽다.
- 글꼴은 Google Fonts 에서 싣는다 (`app/index.html`). 굵기 400 · 700.

## 4. 그림 · 사진

| 종류 | 스타일 | 만드는 법 | 두는 곳 |
|---|---|---|---|
| 식재료 | **누끼 세밀화** — 도감풍 수채 · 색연필, 투명 배경, 바닥 그림자 없음 | Codex → `assets/3d-image-gpt/cutout/ingredient-<id>.png` → `python assets/process-cutouts.py` (가장자리 띠 걷기 · 여백 6% · 800px · webp) | `app/src/assets/photos/ingredient-<id>.webp` |
| 요리 | **실사 사진** — 50mm · 왼쪽 위 자연광 · 밝은 나무 탁자 · 린넨 · 무광 흰 그릇 · 45도 · 4:3 | `python assets/generate-recipe-photos.py` (Codex) → `python assets/process-photos.py` (4:3 · 1200×900 · webp) | `app/src/assets/photos/recipe-<id>.webp` |
| 조리 동작 (만드는 법) | **누끼 세밀화** — 식재료와 같은 화풍, 도구 중심 · 3/4 위에서 본 모습 · 손 없음. 72px 타일 | `python assets/generate-cutouts.py steps` (Codex) → `python assets/process-cutouts.py` (480px · webp) | `app/src/assets/steps/step-<동작>.webp` |
| 재료 줄 (재료 표) | **누끼 세밀화** — 가루 · 액체는 나무 그릇 · 유리병에 담아 형태가 보이게. 40px · 타일 바탕 없음 | `python assets/generate-cutouts.py items` (Codex) → `python assets/process-cutouts.py` (240px · webp) | `app/src/assets/items/item-<이름>.webp` |

- 그림 화법은 둘뿐이다 — **세밀화(식재료 · 조리 동작 · 재료 줄)** 와 **실사(요리)**. 옛 2D 벡터(`assets/2d-claude/`)는 2026-11-15 에 삭제했다 (2026-11-14 디자이너 님 의견: 벡터 그림은 작고 디테일이 모자라 직관적이지 않다).
- 재료 이름 → 그림은 `app/src/components/custom/ItemArt/itemKey.ts` 의 규칙표. 못 찾으면 그림 없이 작은 점.

- 식재료 그림은 그림 자리(`--jcbs-tile`) 위에 여백 6% 를 두고 온전히 보인다. 요리 사진은 칸을 가득 채운다.
- 누끼는 종이색 · 흰색 · 짙은 색 바탕에 올려 테두리 띠가 없는지 확인한 뒤 넣는다 (`_workspace/outputs/art/cutout-check.png`).
- 그림도 사진도 없는 항목은 이름 첫 글자(바탕체)가 그 자리에 나온다.

## 5. 장식 — 일을 하지 않는 것은 세 가지만

도장(달 · 제철 기간) · 테이프(맨 앞 카드 · 레시피 사진) · 형광펜(개수 · 시간 · 불 세기). 이보다 늘리지 않는다 — 장식이 정보를 가리면 뺀다 (UX P1 · P2).

## 개정 이력

| 날짜 | 무엇 |
|---|---|
| 2026-11-14 | 1판 — 방향 B 승인에 따라 신설 |
| 2026-11-14 | 조리 동작 · 재료 줄 그림을 벡터에서 누끼 세밀화로 바꿈 (동작 56 → 72px, 재료 32 → 40px). 도장 바탕을 카드색으로 (대비) |
| 2026-11-15 | 조리 동작 그림에 「글에 적힌 방법」 변형을 더함 (`step-cut-julienne` 등 14장) — 한 레시피 안에서 같은 그림이 겹치지 않게. 재료 줄 그림 17장 추가 |
