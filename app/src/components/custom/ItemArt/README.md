# ItemArt

> 등록부: `Docs/design-system/custom-registry.md` 의 같은 이름 항목과 같은 내용이다. 화법은 `Docs/visual-spec/common.md` 12-1.

- 상태: active
- 경로: app/src/components/custom/ItemArt/
- 무엇: 레시피 재료 한 줄의 작은 그림 타일. 생김새가 뚜렷한 재료는 낱개 그림, 가루 · 양념 · 기름 · 물은 갈래 그림(봉지 · 종지 · 병 · 단지 · 컵)
- 왜 SEED로 안 됐나: SEED 에 식재료 그림이 없다
- 쓴 SEED 부품: 없음
- 쓴 토큰: 색 bg-layer-default · palette-* (그림) · 크기 x9 · 모서리 r2
- props: name (재료 이름)
- 상태: 기본 (누르는 것이 아니다)
- 쓰는 화면: recipe
- 토큰 예외: 없음
- 등록: 2026-11-14 · recipe 회차 (4판)

이름 → 그림은 `itemArtData.ts` 의 이름표가 정한다. 이름표에 없는 재료(실제 데이터)는 이름의 끝말로 갈래를 짐작하고, 모르면 「그 밖」 그림을 쓴다.
