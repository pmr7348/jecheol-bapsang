# Custom 등록부

> `harness/workflow.md` W10에서 **덧붙이기만** 한다. 기존 항목을 지우거나 고쳐 쓰지 않는다. 대체가 생기면 새 항목에 「`X`를 대체」라고 쓰고, 옛 항목은 상태만 `deprecated`로 바꾼다.

## 양식

```markdown
### <Name>
- 상태: active | deprecated
- 경로: app/src/components/custom/<Name>/
- 왜 SEED로 안 됐나: <W3.5 반증 실패 사유>
- 쓴 SEED 부품:
- 쓴 토큰: 색 · 간격 · 글꼴 · 모서리 · 움직임
- props:
- 상태: 기본 · 눌림 · 포커스 · 선택 · 비활성 · 진행 중 · 로딩 · 비어 있음 · 오류
- 쓰는 화면:
- 토큰 예외: <없으면 「없음」>
- 등록: <날짜> · <화면 회차>
```

## 등록 항목

### Screen
- 상태: active
- 경로: app/src/components/custom/Screen/
- 무엇: 화면 틀. 모바일 폭(최대 480)을 가운데 놓고 화면 진입 움직임을 준다
- 왜 SEED로 안 됐나: SEED 에 화면 틀 · 진입 전환 부품이 없다 (AppScreen 은 Stackflow 전용 — 이 앱은 react-router)
- 쓴 SEED 부품: 없음
- 쓴 토큰: 색 bg-layer-default · 간격 spacing-y-screen-bottom · safe-area · 움직임 duration-d3 · d5 · timing-function-enter
- props: children
- 상태: 기본 · 앞으로 진입 · 뒤로 진입 · 움직임 줄이기
- 쓰는 화면: common(없는 주소) · main · ingredient · recipe
- 토큰 예외: E1 (최대 폭 480px)
- 등록: 2026-11-14 · common 회차

### TopBar
- 상태: active
- 경로: app/src/components/custom/TopBar/
- 무엇: 상세 화면 상단 바. 왼쪽 뒤로 가기 · 가운데 제목(숨겼다 드러낼 수 있음)
- 왜 SEED로 안 됐나: SEED 의 상단 바(AppBar)는 Stackflow 화면 안에서만 동작한다. 뒤로 가기의 「앱 안 기록이 없으면 정해 둔 곳으로」 동작도 필요하다
- 쓴 SEED 부품: Text · 당근 모노크롬 아이콘 IconChevronLeftLine
- 쓴 토큰: 색 bg-layer-default · fg-neutral · 크기 x14 · x6 · 모서리 radius-full · 글꼴 t6Bold · 움직임 duration-d3
- props: title? · titleVisible? · fallbackTo
- 상태: 기본 · 눌림 · 포커스 · 제목 숨김/드러남
- 쓰는 화면: common(없는 주소) · ingredient · recipe
- 토큰 예외: 없음
- 등록: 2026-11-14 · common 회차

### MonthBar
- 상태: active
- 경로: app/src/components/custom/MonthBar/
- 무엇: 월 고르기. 「‹ 11월 ⌄ ›」 한 줄 + 「이번 달 보기」 알약 + 12개월 격자 패널(제철 재료가 없는 달은 옅게)
- 왜 SEED로 안 됐나: 한 달씩 넘기기 + 12개월 격자 + 이번 달로 돌아오기를 한 줄에 묶은 부품이 SEED 에 없다 (SegmentedControl · ChipTabs · Tabs 는 12개를 한 줄에 담지 못하고, BottomSheet 는 고르기에 누름이 한 번 더 든다)
- 쓴 SEED 부품: Text · 당근 모노크롬 아이콘 3종
- 쓴 토큰: 색 bg-layer-default · bg-layer-floating · bg-neutral-weak(-pressed) · bg-neutral-solid · fg-neutral(-muted · -subtle · -inverted) · fg-disabled · bg-brand-solid · bg-overlay-muted · 간격 x1 ~ x4 · 크기 x9 · x12 · x14 · 모서리 r3 · r5 · full · 그림자 shadow-s2 · 글꼴 t9Bold · t5 · t4 · 움직임 duration-d3 · d4
- props: month · thisMonth · emptyMonths? · onChange
- 상태: 기본 · 눌림 · 포커스 · 선택(고른 달) · 이번 달 표시 · 빈 달 · 패널 열림 · 알약 숨김
- 쓰는 화면: main
- 토큰 예외: 없음
- 등록: 2026-11-14 · common 회차

### IngredientCard
- 상태: active
- 경로: app/src/components/custom/IngredientCard/
- 무엇: 식재료 카드. 정사각 사진 + 이름 + 레시피 수, 카드 전체가 링크
- 왜 SEED로 안 됐나: 사진 + 이름 조합의 누르는 카드가 SEED 에 없다 (ListItem 은 가로 줄, 카드 격자용 부품 없음)
- 쓴 SEED 부품: Text · Custom PhotoSlot
- 쓴 토큰: 색 fg-neutral · fg-neutral-subtle · 간격 x0_5 · x1 · x2 · 모서리 r4 · 글꼴 t5Bold · t3Regular
- props: ingredient (IngredientSummary)
- 상태: 기본 · 눌림 · 포커스
- 쓰는 화면: main
- 토큰 예외: 없음
- 등록: 2026-11-14 · common 회차

### RecipeRow
- 상태: active
- 경로: app/src/components/custom/RecipeRow/
- 무엇: 레시피 줄. 왼쪽 정사각 사진 · 가운데 이름(최대 2줄) · 오른쪽 끝 칼로리
- 왜 SEED로 안 됐나: SEED ListItem 은 앞자리에 x16 사진과 오른쪽 끝 고정 숫자 묶음을 이 비율로 담지 못한다 (prefix 크기 · 줄 높이가 recipe 에 묶여 있다)
- 쓴 SEED 부품: Text · Custom PhotoSlot · Kcal
- 쓴 토큰: 색 fg-neutral · bg-layer-default-pressed · 간격 x3 · global-gutter · 크기 x16 · 글꼴 t5Medium
- props: recipe
- 상태: 기본 · 눌림 · 포커스
- 쓰는 화면: ingredient · recipe
- 토큰 예외: 없음
- 등록: 2026-11-14 · common 회차

### RecipeList
- 상태: active
- 경로: app/src/components/custom/RecipeList/
- 무엇: 레시피 줄 목록. 줄 사이 구분선이 글 줄기에서 시작한다
- 왜 SEED로 안 됐나: RecipeRow 의 묶음. 두 화면에서 같은 모양으로 쓰려고 파일로 뺐다
- 쓴 SEED 부품: Custom RecipeRow
- 쓴 토큰: 색 stroke-neutral-subtle · 간격 global-gutter · x16 · x3
- props: recipes
- 상태: 1개(구분선 없음) · 여러 개
- 쓰는 화면: ingredient · recipe
- 토큰 예외: E3 (구분선 1px)
- 등록: 2026-11-14 · common 회차

### Kcal
- 상태: active
- 경로: app/src/components/custom/Kcal/
- 무엇: 칼로리 표시. 굵은 숫자 + 약한 단위 「kcal」 한 덩어리
- 왜 SEED로 안 됐나: 숫자와 단위를 다른 글자 단계로 묶는 부품이 SEED 에 없다. 모든 화면에서 같은 모양이어야 한다 (UX P5)
- 쓴 SEED 부품: 없음
- 쓴 토큰: 색 fg-neutral · fg-neutral-subtle · 글꼴 t6 · t3 (large: t8 · t5) · bold · regular
- props: value · size? (medium · large)
- 상태: medium · large
- 쓰는 화면: ingredient · recipe
- 토큰 예외: 없음
- 등록: 2026-11-14 · common 회차

### PhotoSlot
- 상태: active
- 경로: app/src/components/custom/PhotoSlot/
- 무엇: 사진 자리. 비율을 먼저 잡고, 사진이 없거나 못 불러오면 같은 자리에 2D 그림을 보인다
- 왜 SEED로 안 됐나: SEED 에 「비율 고정 + 대체 그림」 사진 부품이 없다 (Avatar 는 원형 · 사람용)
- 쓴 SEED 부품: 없음
- 쓴 토큰: 색 banner-* · palette-* (그림) · 모서리 r3 · r4 · 움직임 duration-d4 · timing-function-enter
- props: src · alt · kind · ratio? · radius? · artId? · glyph?
- 상태: 사진 실림 · 사진 없음(그림) · 사진 실패(그림)
- 쓰는 화면: main · ingredient · recipe
- 토큰 예외: 없음
- 등록: 2026-11-14 · common 회차

### StateView
- 상태: active
- 경로: app/src/components/custom/StateView/
- 무엇: 상태 화면 한 틀. 그림 → 글 한두 줄 → (있으면) 버튼 하나. 비어 있음 · 오류 · 없는 주소
- 왜 SEED로 안 됐나: SEED 에 빈 화면 · 오류 화면 틀이 없다. 세 상태가 같은 모양이어야 한다
- 쓴 SEED 부품: Text · ActionButton(brandSolid · large)
- 쓴 토큰: 색 palette-gray-00 · 200 · 400 · 600 · fg-neutral · fg-neutral-muted · 간격 x2 · x5 · x6 · x12 · 크기 x16 · 글꼴 t7Bold · t5Regular
- props: kind · title · body? · actionLabel? · onAction?
- 상태: empty · error · notFound · 버튼 없음
- 쓰는 화면: common · main · ingredient · recipe
- 토큰 예외: 없음
- 등록: 2026-11-14 · common 회차

### StepArt
- 상태: active
- 경로: app/src/components/custom/StepArt/
- 무엇: 만드는 법 한 단계의 동작 그림 타일 (15종)
- 왜 SEED로 안 됐나: SEED 에 조리 동작 그림이 없다. 모노크롬 아이콘 세트에도 썰기 · 볶기 · 끓이기 같은 동작 아이콘이 없다
- 쓴 SEED 부품: 없음
- 쓴 토큰: 색 bg-neutral-weak · banner-orange · banner-yellow · banner-blue · palette-* (그림) · 크기 x14 · 모서리 r3
- props: action (StepAction)
- 상태: 기본 (누르는 것이 아니다)
- 쓰는 화면: recipe
- 토큰 예외: 없음
- 등록: 2026-11-14 · recipe 회차 (3판)

### TopBar — 3판 덧붙임
- 2026-11-14: 오른쪽 칸에 메인으로 바로 가기(집 아이콘 링크)를 더했다. props 는 그대로다. 쓴 SEED 부품에 당근 모노크롬 아이콘 `IconHouseLine` 추가.

### PhotoSlot — 3판 덧붙임
- 2026-11-14: 식재료 · 요리 그림을 2판 화법으로 바꿨다 (마크업은 `ingredientArt.ts` · `dishArt.ts`). 생성 그림(투명 배경)은 `contain` + 8% 여백, 사진이 있으면 2D 그림을 그리지 않는다.

### Kcal — 3판 덧붙임
- 2026-11-14: value 가 null 이면 「칼로리 정보 없음」을 보인다 (실제 데이터에 칼로리가 없는 레시피).

### ItemArt
- 상태: active
- 경로: app/src/components/custom/ItemArt/
- 무엇: 레시피 재료 한 줄의 작은 그림 타일. 생김새가 뚜렷한 재료는 낱개 그림, 가루 · 양념 · 기름 · 물은 갈래 그림(봉지 · 종지 · 병 · 단지 · 컵)
- 왜 SEED로 안 됐나: SEED 에 식재료 그림이 없다
- 쓴 SEED 부품: 없음
- 쓴 토큰: 색 bg-layer-default · palette-* (그림) · 크기 x9 · 모서리 r2
- props: name (재료 이름)
- 상태: 기본 (누르는 것이 아니다)
- 쓰는 화면: recipe
- 토큰 예외: 없음
- 등록: 2026-11-14 · recipe 회차 (4판)

### StepArt — 4판 덧붙임
- 2026-11-14: 동작 이름표가 21종으로 늘었다 (삶기 · 데치기 · 으깨기 · 졸이기 · 녹이기 · 무치기 추가). 그림은 15종 그대로이고 같은 갈래 것을 함께 쓴다.

### Kcal — 4판 덧붙임
- 2026-11-14: 단위 색은 `fg-neutral-muted` 다 (첫 항목의 `fg-neutral-subtle` 은 옛 값).

### MonthBar — 4판 덧붙임
- 2026-11-14: 닫힘 움직임(duration-d2 · timing-function-exit) · 빈 달 색 `fg-neutral-subtle` · 뒷막을 누르면 닫힘 · 열린 동안 스크롤 잠금.

### TopBar — 4판 덧붙임
- 2026-11-14: 메인으로 바로 가기가 마지막으로 본 달의 메인으로 간다 (`lib/lastMain.ts`).

### StepSheet
- 상태: active
- 경로: app/src/components/custom/StepSheet/
- 무엇: 만드는 법 한 단계를 크게 보는 창. 큰 그림(사진이 있으면 사진) · 큰 글 · 시간 · 불 세기 · 이전 / 다음
- 왜 SEED로 안 됐나: 창 자체는 SEED `BottomSheet` 를 그대로 쓴다. 그 안에 단계 내용을 담고 넘기는 조합이라 파일로 뺐다 (얇은 Custom)
- 쓴 SEED 부품: BottomSheet (Root · Positioner · Backdrop · Content · Header · Title · Body · Footer) · ActionButton (neutralWeak · neutralSolid · large) · Text · 당근 모노크롬 아이콘
- 쓴 토큰: 색 fg-neutral · fg-neutral-muted · fg-brand · 간격 x1_5 · x2 · x4 · 크기 x5 · 글꼴 t6Medium · t5 bold
- props: steps · index (null 이면 닫힘) · onChange
- 상태: 닫힘 · 열림 · 첫 단계(이전 비활성) · 마지막 단계(다음 → 닫기)
- 쓰는 화면: recipe
- 토큰 예외: 없음 (판 비율 2:1 은 비율 값)
- 등록: 2026-11-14 · recipe 회차 (5판)

### StepArt — 5판 덧붙임
- 2026-11-14: `size` prop (small · large). large 는 창 폭을 다 쓰는 2:1 판 (`StepSheet` 에서 쓴다).

## 2026-11-14 변경 기록 — 세밀화 전환 · 모션

| 무엇 | 내용 |
|---|---|
| `StepArt` | 그림 출처를 2D 벡터에서 누끼 세밀화(`src/assets/steps/step-<동작>.webp`)로 바꿈. 동작 40종 · 그림 36장 (삶기 → 끓이기, 졸이기 · 녹이기 → 조리기, 절이기 → 재우기 그림을 함께 씀). 타일 72px. 그림이 없는 동작은 자리를 만들지 않는다 |
| `ItemArt` | 그림 출처를 누끼 세밀화(`src/assets/items/item-<이름>.webp` 56장 + 이달의 식재료 그림)로 바꿈. 이름 → 그림 규칙은 `itemKey.ts`. 40px · 타일 바탕 없음 |
| `PhotoSlot` | 그림이 없을 때 대체는 이름 첫 글자 하나로 통일 (옛 2D 벡터 대체 삭제) |
| `lib/useReveal` (신규) | `data-reveal` 요소가 화면에 들어오면 드러난다 (투명도 + 올라옴 · 한 번). 모습은 `index.css` |
| 모션 | 도장 찍힘 · 제목 형광펜 긋기(메인) / 카드 · 줄 차례로 드러남 / 사진 붙이기 + 테이프(레시피) / 단계 그림 커지며 자리 잡기 · 시간 형광펜 / 정보 상자 펼침 / 크게 보기 내용 전환 / 월 칩 색 넘어감. 전부 투명도 · 변형 · 배경 크기만 쓰고 `prefers-reduced-motion` 에서 꺼진다 |
| 옛 소스 | 옛 2D 벡터 데이터(`assets/2d-claude/` · `ingredientArt.ts` · `dishArt.ts` · `stepArtData.ts` · `itemArtData.ts`) · 시안 A·B·C(`/preview`) · 옛 캡처 · 재디자인 전 소스 백업은 **삭제**했다 (2026-11-15 디자이너 님 지시 — 혼동 · 용량). 문서의 옛 판 절에 남은 그 경로들은 지난 기록이다 |
| 단계 그림 속 재료 (2026-11-15) | 동작 그림은 도구 중심(음식 없음)으로 바꾸고, 그 단계 글에 나온 재료의 그림을 타일 왼쪽 아래에 두 개까지 겹쳐 보인다 (`data/stepItems.ts`). 동작 그림이 없는 단계는 재료 그림이 그 자리를 채운다 |

## 2026-11-15 변경 기록 — 근거 보이기 · 단계 그림 겹침 줄이기

| 무엇 | 내용 |
|---|---|
| 말 | 「제철 재료」 → 「이달의 식재료」 (`content.ts`). 메인 제목 아래 「농촌진흥청이 달마다 소개하는 식재료예요.」 |
| 이 달에 소개하는 이유 (신규) | 식재료 상세 머리 아래 메모지 한 장 — 꼬리표(쑥색) · 까닭 · 출처. 문장은 `data/reasons.ts` (출처에 철 · 수확 시기 · 절기가 적힌 45개만. 없는 재료는 「농촌진흥청이 N월의 식재료로 소개했어요.」 한 줄) |
| 식재료 수 | 월당 최대 10 → 11개 (출처 목록 그대로). 가래떡 · 보리 · 복숭아 · 시금치가 더해짐 |
| `StepArt` | `stepPictures(steps, items)` 가 레시피 전체를 보고 단계마다 그림을 정한다 — 목록과 「크게 보기」가 같은 것을 쓴다. `<StepArt src>` 는 그림만 그린다 |
| `data/stepPlan.ts` (신규) | 한 레시피 안에서 같은 그림이 되풀이되지 않게: ① 한 단계에 동작이 둘이면 겹치지 않는 쪽 ② 글에 적힌 방법에 맞는 그림(채 썰기 · 깍둑썰기 · 편 썰기 · 반 가르기 · 칼집 · 찢기 · 다듬기 / 육수 · 국수 삶기 · 달걀 삶기 / 얹기 · 붓기 / 달걀 풀기 / 뿌리기) ③ 그래도 겹치면 그 단계의 재료 그림 |
| `data/stepInfo.ts` | 「튀긴 수삼을 넣어」처럼 이미 해 둔 일을 꾸미는 말은 동작으로 읽지 않는다. 「준비한다 · 제거한다 · 식힌다」는 다른 동작이 없을 때만. 「익힌다」는 찜솥이 아니라 익히기 그림. 점검: `npx tsx scripts/action-stats.ts` · `scripts/plan-show.ts <레시피>` |
| `ItemArt` | 재료 이름이 이달의 식재료와 같으면 그 세밀화를 쓴다 (`ingredientNames.ts`). 그림 17종 추가 (겨자 · 액젓 · 새우젓 · 케첩 · 얼음 · 김치 · 비트 · 파인애플 · 바나나 · 오징어 · 조개 · 국수 · 허브 · 셀러리 · 완두 · 전복 · 올리브). 점검: `npx tsx scripts/item-stats.ts` |
