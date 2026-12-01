# RecipeList

> 등록부: `Docs/design-system/custom-registry.md` 의 같은 이름 항목과 같은 내용이다. 시각 값의 정본은 `Docs/visual-spec/common.md`.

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
