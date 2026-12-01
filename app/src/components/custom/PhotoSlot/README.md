# PhotoSlot

> 등록부: `Docs/design-system/custom-registry.md` 의 같은 이름 항목과 같은 내용이다. 시각 값의 정본은 `Docs/visual-spec/common.md`.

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
