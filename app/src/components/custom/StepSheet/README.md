# StepSheet

> 등록부: `Docs/design-system/custom-registry.md` 의 같은 이름 항목과 같은 내용이다. 시각 값의 정본은 `Docs/visual-spec/recipe.md` 14장.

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
