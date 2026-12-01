# Screen

> 등록부: `Docs/design-system/custom-registry.md` 의 같은 이름 항목과 같은 내용이다. 시각 값의 정본은 `Docs/visual-spec/common.md`.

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
