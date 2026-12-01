"""
마젠타 배경 걷기 — Figma 로 만든 그림은 투명 배경이 안 돼서 마젠타(#FF00FF)를 깔고 만든 뒤 여기서 지운다.

  python assets/key-magenta.py <마젠타 원본.png> <누끼.png>

테두리에서 이어진 마젠타만 지운다(유리 너머로 비친 분홍은 남기고 회색으로 눌러 준다). 가장자리 띠는 process-cutouts.py 가 걷는다.
"""
import sys
from PIL import Image, ImageChops, ImageDraw


def main(src, out):
    image = Image.open(src).convert('RGB')
    r, g, b = image.split()
    # 마젠타 정도 = min(r, b) - g
    magenta = ImageChops.subtract(ImageChops.darker(r, b), g)
    mask = magenta.point(lambda v: 255 if v > 70 else 0)
    # 테두리에서 이어진 곳만 배경 (128 로 칠한다)
    w, h = mask.size
    for x in range(0, w, 8):
        for y in (0, h - 1):
            if mask.getpixel((x, y)) == 255:
                ImageDraw.floodfill(mask, (x, y), 128)
    for y in range(0, h, 8):
        for x in (0, w - 1):
            if mask.getpixel((x, y)) == 255:
                ImageDraw.floodfill(mask, (x, y), 128)
    alpha = mask.point(lambda v: 0 if v == 128 else 255)
    # 남은 분홍 기운(유리 · 가장자리)을 누른다
    spill = magenta.point(lambda v: int(v * 0.85))
    r = ImageChops.subtract(r, spill)
    b = ImageChops.subtract(b, spill)
    result = Image.merge('RGBA', (r, g, b, alpha))
    result.save(out)


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
