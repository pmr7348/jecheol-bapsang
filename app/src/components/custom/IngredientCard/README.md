# IngredientCard

> 등록부: `Docs/design-system/custom-registry.md` 의 같은 이름 항목과 같은 내용이다. 시각 값의 정본은 `Docs/visual-spec/common.md`.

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
