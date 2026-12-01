# Kcal

> 등록부: `Docs/design-system/custom-registry.md` 의 같은 이름 항목과 같은 내용이다. 시각 값의 정본은 `Docs/visual-spec/common.md`.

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
