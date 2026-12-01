# StepArt

> 등록부: `Docs/design-system/custom-registry.md` 의 같은 이름 항목과 같은 내용이다. 시각 값의 정본은 `Docs/visual-spec/recipe.md` 12장 · 화법은 `Docs/visual-spec/common.md` 12-1.

- 상태: active
- 경로: app/src/components/custom/StepArt/
- 무엇: 만드는 법 한 단계의 동작 그림 타일 (15종)
- 왜 SEED로 안 됐나: SEED 에 조리 동작 그림이 없다. 모노크롬 아이콘 세트에도 썰기 · 볶기 · 끓이기 같은 동작 아이콘이 없다
- 쓴 SEED 부품: 없음
- 쓴 토큰: 색 bg-neutral-weak · banner-orange · banner-yellow · banner-blue · palette-* (그림) · 크기 x14 · 모서리 r3
- props: action (StepAction)
- 상태: 기본 (누르는 것이 아니다)
- 쓰는 화면: recipe
- 토큰 예외: 없음
- 등록: 2026-11-14 · recipe 회차 (3판)

동작은 `app/src/data/stepInfo.ts` 가 단계 글에서 읽는다. 그림 마크업은 `stepArtData.ts`, 낱개 원본은 `assets/2d-claude/step-*.svg`.
