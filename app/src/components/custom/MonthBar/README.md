# MonthBar

> 등록부: `Docs/design-system/custom-registry.md` 의 같은 이름 항목과 같은 내용이다. 시각 값의 정본은 `Docs/visual-spec/common.md`.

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
