"""
11월 레시피의 실사 요리 사진을 Codex 로 만든다 (CLAUDE.md 「소스 만들기」 — 실사 이미지는 GPT / Codex).

  python assets/generate-recipe-photos.py            # 아직 없는 것만
  python assets/generate-recipe-photos.py 526 511    # 그 id 만 다시

결과: assets/3d-image-gpt/photo/recipe-<id>.png (원본 · 고치지 않는다)
앱에 넣기: python assets/process-photos.py
"""
import io
import json
import os
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(ROOT, '3d-image-gpt', 'photo')
DATA = os.path.join(ROOT, '..', 'app', 'src', 'data', 'generated.json')
DESC = os.path.join(ROOT, '..', 'app', 'src', 'data', 'descriptions.ts')
MONTH = int(os.environ.get('PHOTO_MONTH', '11'))
BATCH = 5
WORKERS = int(os.environ.get('CUTOUT_WORKERS', '2'))

# 모든 사진이 한 벌로 보이도록 촬영 조건을 고정한다 — 「잘 그린 그림」이 아니라 진짜 사진이어야 한다
STYLE = (
    "Every image must be a REAL PHOTOGRAPH, not an illustration, not a 3D render, not CGI. "
    "Editorial Korean home-cooking food photography shot on a full-frame camera with a 50mm lens at f/2.8, "
    "soft diffused natural window light from the upper left, gentle natural shadows, true-to-life muted colors, "
    "shallow depth of field with the front of the food in sharp focus, realistic food texture with natural "
    "imperfections (uneven cuts, slight sauce sheen, real steam only if hot). "
    "Set: pale natural wooden table with a light beige linen cloth, the same set for every image. "
    "Tableware: simple matte white or off-white ceramic, chosen to suit the dish (bowl for soups and rice, plate for others). "
    "Camera angle 45 degrees from above, the dish centered and filling about 70 percent of the frame. "
    "No text, no hands, no chopsticks or spoons, no other dishes, no garnish that is not part of the recipe. "
    "Landscape 4:3."
)


def recipes():
    data = json.load(io.open(DATA, encoding='utf-8'))
    intro = {}
    for line in io.open(DESC, encoding='utf-8'):
        line = line.strip()
        if line.startswith("'") and "': '" in line:
            key, text = line.split("': '", 1)
            intro[key.strip("'")] = text.rstrip("',")
    ids = {item['id'] for item in data['ingredients'] if MONTH in item['months']}
    result = []
    for recipe in data['recipes']:
        if recipe['ingredientId'] not in ids:
            continue
        main = [item['name'] for item in recipe['items'] if item.get('group') in (None, '주재료', '재료', '필수 재료')][:6]
        result.append(
            {
                'id': recipe['id'],
                'name': recipe['name'],
                'intro': intro.get(recipe['id'], ''),
                'main': ', '.join(main),
                'last': recipe['steps'][-1]['text'][:80],
            }
        )
    return result


def run(batch):
    lines = []
    for n, item in enumerate(batch, 1):
        lines.append(
            f"({n}) recipe-{item['id']}.png — Korean dish \"{item['name']}\". What it is: {item['intro']} "
            f"Main ingredients: {item['main']}. How it is finished: {item['last']}"
        )
    prompt = (
        f"Use your image generation tool to create {len(batch)} separate images, one at a time, and save each in the "
        "current directory as PNG with the exact file name given. " + STYLE + " Each dish must look like the real Korean "
        "dish described, plated as it would be served at home. Dishes: " + ' '.join(lines) +
        " Delete any temporary files you create. When all are saved, list the file names."
    )
    log = os.path.join(OUT, f"_log-{batch[0]['id']}.txt")
    with io.open(log, 'w', encoding='utf-8') as out:
        subprocess.run(
            ['codex', 'exec', '--skip-git-repo-check', '-s', 'workspace-write', '-C', OUT, prompt],
            stdout=out, stderr=subprocess.STDOUT, shell=(os.name == 'nt'),
        )
    return [item['id'] for item in batch if os.path.exists(os.path.join(OUT, f"recipe-{item['id']}.png"))]


def main():
    os.makedirs(OUT, exist_ok=True)
    only = set(sys.argv[1:])
    todo = [
        item for item in recipes()
        if (item['id'] in only if only else not os.path.exists(os.path.join(OUT, f"recipe-{item['id']}.png")))
    ]
    print('만들 사진', len(todo), '장')
    batches = [todo[i:i + BATCH] for i in range(0, len(todo), BATCH)]
    with ThreadPoolExecutor(WORKERS) as pool:
        for done in pool.map(run, batches):
            print('끝:', ' '.join(done), flush=True)
    have = len([name for name in os.listdir(OUT) if name.startswith('recipe-') and name.endswith('.png')])
    print('지금까지', have, '장')


if __name__ == '__main__':
    main()
