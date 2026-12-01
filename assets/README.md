# assets — 가공 · 생성 소스

만든 도구별로 폴더를 나눈다. 원본은 `assets-source/`에 두고 고치지 않는다. 필요한 소스 목록은 `Docs/asset-inventory.md`.

| 폴더 | 무엇 | 도구 |
|---|---|---|
| `2d-claude/` | 2D 그래픽 — 상태 그림 · 대체 그림 · 아이콘. 스타일 기준은 `Docs/reference/_graphic/notes.md` | Claude |
| `3d-image-gpt/` | 실사 이미지 — 식재료 · 레시피 사진 | GPT / Codex |
| `3d-model-blender/` | 3D 모델 · 모션 (지금 범위에는 쓸 곳 없음) | Blender |
| `processed/` | 원본 가공 — 자르기 · 변환 · 압축 (생성 아님) | 스크립트 |

- 파일 이름: `<쓰는 곳>-<내용>-NN.<확장자>` (예: `ingredient-mu-01.webp`).
- 같은 격자에 놓이는 사진은 같은 비율 · 같은 톤 · 같은 구도로 만든다 (UX 가이드 4-2 D5). 기준은 W6 시각 명세.
- 색은 SEED 토큰 팔레트 안에서 고른다.

> 2026-11-15: `2d-claude/`(옛 2D 벡터)는 삭제했다. 지금 그림은 `3d-image-gpt/` 의 세밀화(cutout · cutout-steps · cutout-items) · 실사(photo)뿐이다. `figma-raw/` 는 Figma 로 만든 마젠타 배경 원본 (`key-magenta.py` 로 배경을 걷는다).
