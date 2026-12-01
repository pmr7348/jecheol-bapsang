"""
요리 실사 사진 가공 — 자르기 · 줄이기 · 압축 (생성이 아니다 · assets/README.md 「원본 가공」).

  python assets/process-photos.py

하는 일
  1. assets/3d-image-gpt/photo/recipe-<id>.png 를 읽는다 (원본은 고치지 않는다).
  2. 가운데를 기준으로 4:3 으로 맞춰 1200 × 900 으로 줄인다. 레시피 상세의 대표 사진(4:3)과
     목록 줄 · 식재료 상세의 정사각 칸(가운데를 잘라 씀) 두 곳에서 함께 쓴다 — 그릇이 가운데에 있어야 한다.
  3. app/src/assets/photos/recipe-<id>.webp 로 저장한다.
  4. 확인용: _workspace/outputs/art/photo-check-<n>.png — 12장씩 나란히 (4:3 과 정사각으로 잘린 모습).
"""
import glob
import os
from PIL import Image

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, '3d-image-gpt', 'photo')
OUT = os.path.join(ROOT, '..', 'app', 'src', 'assets', 'photos')
CHECK = os.path.join(ROOT, '..', '_workspace', 'outputs', 'art')
W, H = 1200, 900


def crop43(image: Image.Image) -> Image.Image:
    image = image.convert('RGB')
    target = W / H
    ratio = image.width / image.height
    if ratio > target:
        width = round(image.height * target)
        left = (image.width - width) // 2
        image = image.crop((left, 0, left + width, image.height))
    elif ratio < target:
        height = round(image.width / target)
        top = (image.height - height) // 2
        image = image.crop((0, top, image.width, top + height))
    return image.resize((W, H), Image.LANCZOS)


def main() -> None:
    os.makedirs(OUT, exist_ok=True)
    done = []
    for path in sorted(glob.glob(os.path.join(SRC, 'recipe-*.png'))):
        name = os.path.splitext(os.path.basename(path))[0]
        result = crop43(Image.open(path))
        for old in glob.glob(os.path.join(OUT, name + '.*')):
            os.remove(old)
        result.save(os.path.join(OUT, name + '.webp'), 'WEBP', quality=84, method=6)
        done.append((name, result))
    print(len(done), '장 →', os.path.normpath(OUT))

    # 확인용 — 위 줄은 4:3 그대로, 아래 줄은 목록에서 잘리는 정사각
    cell_w, cell_h, per = 320, 240, 6
    for sheet_no in range(0, len(done), per * 2):
        group = done[sheet_no:sheet_no + per * 2]
        rows = (len(group) + per - 1) // per
        sheet = Image.new('RGB', (cell_w * per, (cell_h + 200) * rows), (245, 239, 227))
        for index, (_, image) in enumerate(group):
            col, row = index % per, index // per
            sheet.paste(image.resize((cell_w, cell_h), Image.LANCZOS), (col * cell_w, row * (cell_h + 200)))
            side = image.height
            square = image.crop(((image.width - side) // 2, 0, (image.width + side) // 2, side)).resize((180, 180), Image.LANCZOS)
            sheet.paste(square, (col * cell_w + 70, row * (cell_h + 200) + cell_h + 10))
        out = os.path.join(CHECK, f'photo-check-{sheet_no // (per * 2) + 1}.png')
        sheet.save(out)
        print('확인용:', os.path.normpath(out), '·', ' '.join(name.replace('recipe-', '') for name, _ in group))


if __name__ == '__main__':
    main()
