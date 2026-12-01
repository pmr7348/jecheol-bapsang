# StateView

> 등록부: `Docs/design-system/custom-registry.md` 의 같은 이름 항목과 같은 내용이다. 시각 값의 정본은 `Docs/visual-spec/common.md`.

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
