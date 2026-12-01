# RecipeRow

> 등록부: `Docs/design-system/custom-registry.md` 의 같은 이름 항목과 같은 내용이다. 시각 값의 정본은 `Docs/visual-spec/common.md`.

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
