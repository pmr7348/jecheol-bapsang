# TopBar

> 등록부: `Docs/design-system/custom-registry.md` 의 같은 이름 항목과 같은 내용이다. 시각 값의 정본은 `Docs/visual-spec/common.md`.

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
