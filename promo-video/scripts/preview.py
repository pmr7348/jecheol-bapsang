# 녹화한 낱장에서 지정한 시각(초)의 화면을 뽑아 한 장으로 이어 붙인다 — python scripts/preview.py <이름> <초> <초> ...
import io, json, sys
from PIL import Image
idx = json.load(io.open('frames/index.json', encoding='utf-8'))
t0 = idx[0]['at']
def at(sec):
    best = idx[0]
    for f in idx:
        if f['at'] - t0 <= sec: best = f
        else: break
    return best['file']
ts = [float(x) for x in sys.argv[2:]]
sheet = Image.new('RGB', (324 * len(ts), 576), (255, 255, 255))
for k, s in enumerate(ts):
    sheet.paste(Image.open('frames/' + at(s)).resize((324, 576)), (k * 324, 0))
sheet.save(f'output/{sys.argv[1]}.jpg', quality=85)
