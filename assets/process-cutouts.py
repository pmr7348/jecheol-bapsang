"""
누끼(투명 배경) 그림 다듬기 — 가공이지 생성이 아니다 (assets/README.md 「원본 가공」).

  python assets/process-cutouts.py

하는 일
  1. assets/3d-image-gpt/cutout/ingredient-<id>.png 를 읽는다 (원본은 고치지 않는다).
  2. 가장자리 띠 걷어 내기: 생성 그림은 테두리에 밝은 띠(배경색이 섞인 반투명 픽셀)가 남는다.
     알파를 2px 깎고 1px 부드럽게 해서 띠를 없앤다. 반투명 가장자리의 색은 안쪽 색으로 덮어
     어느 바탕에 올려도 띠가 비치지 않게 한다.
  3. 그림에 딱 맞게 잘라 사방에 같은 여백(6%)을 두고 정사각 800px 로 맞춘다 — 카드마다 크기감이 같아진다.
  4. app/src/assets/photos/ingredient-<id>.webp 로 저장한다 (알파 유지).
  5. 확인용: _workspace/outputs/art/cutout-check.png — 종이색 · 흰색 · 짙은 색 바탕에 나란히 올린 그림.
"""
import glob
import os
from PIL import Image, ImageChops, ImageFilter

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, '3d-image-gpt', 'cutout')
OUT = os.path.join(ROOT, '..', 'app', 'src', 'assets', 'photos')
CHECK = os.path.join(ROOT, '..', '_workspace', 'outputs', 'art', 'cutout-check.png')
MARGIN = 0.06
CHECK_DIR = os.path.dirname(CHECK)

# (원본 폴더, 파일 머리말, 앱 폴더, 한 변 px, 확인용 그림) — 식재료 · 조리 동작 · 재료 줄
SETS = [
    ('cutout', 'ingredient-', 'photos', 800, 'cutout-check.png'),
    ('cutout-steps', 'step-', 'steps', 480, 'cutout-check-steps.png'),
    ('cutout-items', 'item-', 'items', 240, 'cutout-check-items.png'),
]


def defringe(image: Image.Image) -> Image.Image:
    image = image.convert('RGBA')
    r, g, b, a = image.split()
    # 알파를 2px 깎는다 (3x3 최솟값 두 번) → 1px 부드럽게
    alpha = a.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    # 거의 투명한 찌꺼기는 지운다
    alpha = alpha.point(lambda v: 0 if v < 10 else v)
    # 가장자리 색을 안쪽 색으로 덮는다: 불투명한 부분의 색을 바깥으로 번지게 한 뒤 반투명 자리에 쓴다
    solid = a.point(lambda v: 255 if v > 250 else 0)
    core = Image.composite(image.convert('RGB'), Image.new('RGB', image.size, (0, 0, 0)), solid)
    spread, mask = core, solid
    for _ in range(4):
        grown = spread.filter(ImageFilter.MaxFilter(3))
        grown_mask = mask.filter(ImageFilter.MaxFilter(3))
        spread = Image.composite(spread, grown, mask)
        mask = grown_mask
    rgb = Image.composite(image.convert('RGB'), spread, solid)
    out = rgb.convert('RGBA')
    out.putalpha(alpha)
    return out


def fit(image: Image.Image, SIZE: int) -> Image.Image:
    box = image.getchannel('A').point(lambda v: 255 if v > 16 else 0).getbbox()
    if box:
        image = image.crop(box)
    inner = int(SIZE * (1 - MARGIN * 2))
    scale = inner / max(image.size)
    image = image.resize((max(1, round(image.width * scale)), max(1, round(image.height * scale))), Image.LANCZOS)
    canvas = Image.new('RGBA', (SIZE, SIZE), (0, 0, 0, 0))
    canvas.paste(image, ((SIZE - image.width) // 2, (SIZE - image.height) // 2), image)
    return canvas


def run(folder: str, prefix: str, app: str, size: int, check: str) -> None:
    src = os.path.join(ROOT, '3d-image-gpt', folder)
    out = os.path.join(ROOT, '..', 'app', 'src', 'assets', app)
    os.makedirs(out, exist_ok=True)
    done = []
    for path in sorted(glob.glob(os.path.join(src, prefix + '*.png'))):
        name = os.path.splitext(os.path.basename(path))[0]
        result = fit(defringe(Image.open(path)), size)
        # 같은 이름의 옛 파일(jpg 등)은 치운다 — 한 이름에 그림 하나
        for old in glob.glob(os.path.join(out, name + '.*')):
            os.remove(old)
        result.save(os.path.join(out, name + '.webp'), 'WEBP', quality=90, method=6)
        done.append((name, result))
    print(folder, len(done), '장 →', os.path.normpath(out))
    if not done:
        return
    # 확인용 — 종이색 · 흰색 · 짙은 색 바탕. 한 줄에 10장
    cell, per = 200, 10
    backs = [(243, 236, 220), (255, 255, 255), (43, 41, 37)]
    rows = (len(done) + per - 1) // per
    sheet = Image.new('RGB', (cell * per, cell * len(backs) * rows), (255, 255, 255))
    for index, (_, image) in enumerate(done):
        small = image.resize((cell, cell), Image.LANCZOS)
        for row, back in enumerate(backs):
            tile = Image.new('RGB', (cell, cell), back)
            tile.paste(small, (0, 0), small)
            sheet.paste(tile, ((index % per) * cell, (index // per) * cell * len(backs) + row * cell))
    os.makedirs(CHECK_DIR, exist_ok=True)
    sheet.save(os.path.join(CHECK_DIR, check))
    print('확인용:', os.path.normpath(os.path.join(CHECK_DIR, check)), '·', ' '.join(name.replace(prefix, '') for name, _ in done))


def main() -> None:
    import sys
    # python assets/process-cutouts.py cutout-steps  → 그 묶음만
    for item in SETS:
        if len(sys.argv) < 2 or item[0] in sys.argv[1:]:
            run(*item)


if __name__ == '__main__':
    main()
