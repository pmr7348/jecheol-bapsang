"""
조리 동작 · 재료 그림(누끼 세밀화)을 Codex 로 만든다 — 식재료 그림과 같은 화풍.

  python assets/generate-cutouts.py steps      # 조리 동작 20종 → 3d-image-gpt/cutout-steps/step-<key>.png
  python assets/generate-cutouts.py items      # 재료 44종     → 3d-image-gpt/cutout-items/item-<key>.png
  python assets/generate-cutouts.py steps mix bake   # 그 key 만 다시

이미 있는 파일은 건너뛴다 (다시 만들려면 key 를 적는다). 앱에 넣기: python assets/process-cutouts.py
"""
import io
import os
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.dirname(os.path.abspath(__file__))
BATCH = 5
WORKERS = int(os.environ.get('CUTOUT_WORKERS', '2'))

STYLE = (
    "Style for every image: botanical field-guide style illustration, fine watercolor and colored-pencil hand-drawn look, "
    "accurate natural form and color, visible natural texture, soft natural light from the upper left. All images must look "
    "like one matching set. CRITICAL: fully TRANSPARENT background (real alpha channel PNG) — no paper, no backdrop color, "
    "no vignette, no cast shadow on the ground, no text, no labels, no border. Clean crisp edges with no halo or fringe. "
    "No human hands or people. Subject centered, filling about 80 percent of the frame, square 1024x1024. After saving each "
    "file, verify with a script that the four corner pixels have alpha 0; if not, regenerate that image with a transparent background."
)

# 조리 동작 — 특정 음식처럼 보이지 않게 도구 중심으로. 3/4 위에서 본 모습
STEP_NOTE = (
    "These are cooking-ACTION pictures for a recipe app: each must make the action obvious at a glance at small size, "
    "so keep the composition simple and bold with one clear tool and neutral, generic food. Viewed from a three-quarter angle above."
)
STEPS = {
    # 글에 적힌 방법에 맞는 그림 (2026-11-15) — 한 레시피 안에서 같은 그림이 겹치지 않게. app/src/data/stepPlan.ts 의 VARIANTS 와 짝
    'cut-julienne': "a wooden cutting board with a chef's knife and a neat pile of very thin matchstick strips of a pale generic vegetable (julienne), a few strips fanned out",
    'cut-dice': "a wooden cutting board with a chef's knife and a small pile of even bite-size cubes of a pale generic vegetable (diced)",
    'cut-slice': "a wooden cutting board with a chef's knife and a row of thin round slices of a pale generic vegetable overlapping like fallen dominoes",
    'cut-half': "a wooden cutting board with a chef's knife and one round pale generic vegetable cut cleanly into two equal halves lying open",
    'cut-tear': "a pale wooden board with a small heap of hand-torn, ragged shreds of a neutral cooked ingredient and two forks crossed on it, no knife",
    'cut-score': "a wooden cutting board with a paring knife and one pale generic vegetable piece showing several parallel shallow score cuts on its surface",
    'cut-trim': "a wooden cutting board with a small paring knife, one trimmed pale generic vegetable and a tiny pile of cut-off ends and stems beside it",
    'boil-stock': "a deep stock pot of clear golden broth on a low blue gas flame with a ladle resting in it, gentle bubbles, absolutely no steam or vapor",
    'boil-noodle': "a pot of bubbling water on a low blue gas flame with long thin white noodles being lifted out by wooden chopsticks, absolutely no steam or vapor",
    'boil-egg': "a small saucepan of bubbling water on a low blue gas flame with three whole eggs in their shells visible in the water, absolutely no steam or vapor",
    'add-top': "a plain white ceramic bowl seen from three-quarter above with a pair of wooden chopsticks placing a small neat garnish on top of a neutral pale dish",
    'add-pour': "a glass measuring jug tilted and pouring a clear stream of water into a stainless steel pot, mid-pour",
    'mix-egg': "a small ceramic bowl of beaten yellow egg with a pair of wooden chopsticks resting in it, two cracked empty eggshell halves beside the bowl",
    'serve-sprinkle': "a small wooden pinch bowl of sesame seeds tipped over a plain white plate with seeds caught falling in mid-air, the plate holding a neutral pale dish",
    'cut': "a wooden cutting board with a chef's knife resting mid-cut over a pale vegetable, several neat slices fanned beside the blade",
    'wash': "a metal colander holding fresh green leafy vegetables under a stream of clear water, a few water droplets splashing",
    'marinate': "a shallow ceramic dish with pieces of food resting in a light marinade, a small pinch-bowl of coarse salt beside it with some salt sprinkled over the food",
    'prep': "a small tray with neatly prepared raw ingredients in little piles and two small empty prep bowls, everything tidy and ready to cook",
    'mix': "a ceramic mixing bowl with smooth pale batter and a metal balloon whisk standing in it, a visible swirl in the batter",
    'toss': "a wide ceramic bowl of mixed shredded vegetables lightly coated in reddish seasoning, a pair of wooden chopsticks lifting some of it",
    'coat': "a piece of food held by wooden tongs being dipped into a shallow dish of beaten egg, next to a shallow dish of white flour",
    'add': "a stainless cooking pot seen from above at an angle with chopped vegetables and tofu cubes falling into it from a small tilted bowl",
    'season': "a small ceramic seasoning dish with a wooden spoon sprinkling salt, a few grains falling, beside a small pepper mill",
    'stirfry': "a black frying pan with colorful chopped vegetables being stir-fried, a wooden spatula in the pan, absolutely no steam and no smoke",
    'boil': "a stainless pot of clear broth at a rolling boil with many large bubbles on the surface, a ladle resting in the pot, absolutely no steam and no smoke",
    'simmer': "a low wide pot with chunks of food in a dark glossy soy-brown sauce gently simmering, sauce reduced and shiny, a wooden spoon resting on the rim",
    'steam': "a stainless steel steamer pot with a perforated steamer tier on top and its lid tilted open, the inside showing only the empty perforated tray (no recognizable food), sitting on a low blue gas flame, absolutely no steam or vapor",
    'stuff': "a small ceramic bowl of finely chopped pale mixed filling with a metal teaspoon lifting one scoop of it, no dumplings and no wrappers",
    'wrap': "an empty bamboo rolling mat, half rolled up into a loose cylinder with the other half lying flat, plus a short length of kitchen twine beside it, no food",
    'panfry': "a black frying pan with three round golden-brown savory pancakes, a metal turner sliding under one of them",
    'grill': "a ridged grill pan with a seared piece of meat showing dark grill marks, tongs resting on the edge, light smoke",
    'bake': "a metal oven baking tray lined with parchment holding golden baked pieces, with a quilted oven mitt holding the edge of the tray",
    'deepfry': "a deep pot of golden hot oil with crispy battered pieces frying and bubbling, a wire skimmer lifting one piece out",
    'blend': "a glass countertop blender jar filled with a smooth pale puree, lid on, a slight swirl visible inside",
    'mash': "a ceramic bowl of smooth pale cream-colored mash with a metal potato masher standing in it, no recognizable vegetable pieces",
    'serve': "a simple round ceramic plate with a neatly plated portion of food, a small spoon sprinkling sesame seeds on top as a finishing touch",
}

# 재료 — 흰 재료는 나무 그릇 · 숟가락에 담아 형태가 보이게
ITEM_NOTE = (
    "These are small INGREDIENT pictures for a recipe ingredient list: each must be instantly recognizable at very small size, "
    "so show one clear subject with strong shape and natural color. Powders, grains and liquids must be shown in a small brown "
    "wooden bowl, wooden spoon, or simple glass bottle so their shape and color are readable. No brand labels or text on any container."
)
ITEMS = {
    'scallion': "a small bundle of fresh green scallions with white roots",
    'egg': "two brown eggs, one cracked open showing the yolk in its half shell",
    'tofu': "a block of firm white tofu with two cut cubes beside it",
    'rice': "a small wooden bowl heaped with white rice grains",
    'onion': "one whole yellow onion and one onion half showing the rings",
    'garlic': "a whole garlic bulb with three separated cloves",
    'ginger': "a knobby piece of fresh ginger root with two slices",
    'lemon': "one whole lemon and one lemon half",
    'cucumber': "one fresh green cucumber with three round slices",
    'zucchini': "one Korean green zucchini (aehobak) with three round slices",
    'chili-red': "two fresh red chili peppers with green stems",
    'chili-green': "two fresh green chili peppers with stems",
    'bellpepper': "one red and one green bell pepper",
    'carrot': "two fresh orange carrots with green tops",
    'potato': "two brown potatoes, one cut in half",
    'tomato': "three cherry tomatoes on a vine and one tomato half",
    'mushroom': "three fresh shiitake mushrooms, one upside down showing the gills",
    'broccoli': "one head of fresh green broccoli",
    'leaf': "a few fresh green leafy vegetable leaves (lettuce and perilla)",
    'sprout': "a small handful of bean sprouts with yellow heads",
    'seaweed': "a piece of dried kelp and two sheets of dried laver seaweed",
    'meat': "a slab of raw marbled beef and a few thin slices",
    'pork': "a piece of raw pork belly with layers of fat and meat",
    'chicken': "raw chicken breast fillet and one chicken drumstick",
    'shrimp': "three raw whole shrimp with shells",
    'milk': "a clear glass bottle of white milk beside a small glass of milk",
    'butter': "a block of yellow butter with one slice cut off, on a small piece of parchment",
    'cheese': "a wedge of pale yellow cheese with a small pile of shredded cheese",
    'walnut': "a small pile of mixed nuts: walnuts, pine nuts and peanuts",
    'redbean': "a small wooden bowl of dark red adzuki beans with a few scattered",
    'flour': "a small wooden bowl heaped with white flour and a wooden scoop",
    'dish-white': "a small brown wooden bowl of coarse white salt with a tiny wooden spoon",
    'sugar': "a small brown wooden bowl of white granulated sugar with a few sugar cubes beside it",
    'dish-red': "a small wooden bowl of bright red chili pepper flakes with a wooden spoon",
    'dish-brown': "a small wooden bowl of ground black pepper with a few whole peppercorns scattered",
    'dish-sesame': "a small wooden bowl of toasted sesame seeds with a few scattered",
    'dish-black': "a small wooden bowl of black sesame seeds with a few scattered",
    'dish-paste': "a small ceramic pot of brown fermented soybean paste (doenjang) with a spoon",
    'gochujang': "a small ceramic pot of deep red chili paste (gochujang) with a spoon",
    'bottle-dark': "a plain unlabeled glass bottle of dark soy sauce beside a small dish of soy sauce",
    'bottle-clear': "a plain unlabeled clear glass bottle of pale vinegar with a cork",
    'bottle-oil': "a plain unlabeled glass bottle of golden cooking oil",
    'jar-honey': "a small glass jar of golden honey with a wooden honey dipper",
    'jar-white': "a small glass jar of creamy white mayonnaise with a spoon",
    'glass-water': "a clear glass of water",
    'glass-broth': "a clear glass measuring cup of amber broth",
    'sweetpotato': "two purple-red skinned sweet potatoes, one cut in half showing yellow flesh",
    'lotus': "a section of lotus root with three round slices showing the holes",
    'oyster': "three fresh shucked oysters, one on its half shell",
    'tangerine': "one whole tangerine with a leaf and a few peeled segments",
    'pear': "one round golden-brown Korean pear and one wedge",
    'chestnut': "four glossy brown chestnuts, one peeled showing pale yellow",
    'eggplant': "one long glossy purple eggplant with two slices",
    'cabbage': "half a green cabbage showing its layered cut face",
    'kabocha': "one dark green kabocha squash with a wedge cut out showing orange flesh",
    'anchovy': "a small pile of dried silver anchovies for broth",
    # 2026-11-15 — 그림이 없어 점으로 나오던 재료 가운데 자주 나오는 것
    'mustard': "a small ceramic dish of yellow mustard paste with a tiny spoon and a few mustard seeds",
    'fishsauce': "a plain unlabeled glass bottle of amber-brown fish sauce beside a small dish of the sauce",
    'saeujeot': "a small glass jar of tiny pink salted shrimp (saeujeot) with a spoon",
    'ketchup': "a small white dish of red tomato ketchup beside a plain unlabeled red squeeze bottle",
    'ice': "a small pile of clear ice cubes",
    'kimchi': "a small white bowl of red napa cabbage kimchi",
    'beet': "one whole dark red beetroot with leaves and one half showing the ringed red flesh",
    'pineapple': "one whole pineapple and one round slice",
    'banana': "two yellow bananas joined at the stem",
    'squid': "one raw whole squid with tentacles",
    'clam': "a small pile of fresh manila clams in their shells, one open",
    'noodle': "a bundle of thin dried white wheat noodles tied with a paper band",
    'herb': "a small sprig of fresh mint and a sprig of basil",
    'celery': "two fresh green celery stalks with leaves",
    'pea': "a small pile of green peas with one open pea pod",
    'abalone': "one fresh abalone in its shell",
    'olive': "a small dish of black and green olives",
}


def run(folder, prefix, note, batch):
    lines = [f"({n}) {prefix}-{key}.png — {text}." for n, (key, text) in enumerate(batch, 1)]
    prompt = (
        f"Use your image generation tool to create {len(batch)} separate images, one at a time, saved in the current directory "
        "as PNG with the exact file names given. " + STYLE + " " + note + " Images: " + ' '.join(lines) +
        " Delete any temporary files you create. When done, list each file with its corner alpha values."
    )
    log = os.path.join(folder, f"_log-{os.getpid()}-{batch[0][0]}.txt")
    with io.open(log, 'w', encoding='utf-8') as out:
        subprocess.run(
            ['codex', 'exec', '--skip-git-repo-check', '-s', 'workspace-write', '-C', folder, prompt],
            stdout=out, stderr=subprocess.STDOUT, shell=(os.name == 'nt'),
        )
    try:
        os.remove(log)
    except OSError:
        pass
    return [key for key, _ in batch if os.path.exists(os.path.join(folder, f"{prefix}-{key}.png"))]


INGREDIENT_NOTE = (
    "These are pictures of Korean seasonal food ingredients for a field-guide style app. Each is given by its Korean name: "
    "draw that ingredient itself, raw and fresh, as one clear specimen (whole plus a cut piece when that helps recognition). "
    "If the name is a prepared food rather than a raw ingredient (for example kimchi, dumplings, sausage, yogurt, dried fruit), "
    "draw that food itself in the same style, in a small plain bowl only if it cannot stand on its own."
)


def ingredients(month):
    """그 달의 식재료 → cutout/ingredient-<id>.png (python assets/generate-cutouts.py ingredients 12)"""
    import json
    data = json.load(io.open(os.path.join(ROOT, '..', 'app', 'src', 'data', 'generated.json'), encoding='utf-8'))
    folder = os.path.join(ROOT, '3d-image-gpt', 'cutout')
    todo = [
        (item['id'], f"the Korean ingredient \"{item['name']}\"") for item in data['ingredients']
        if month in item['months'] and not os.path.exists(os.path.join(folder, f"ingredient-{item['id']}.png"))
    ]
    print(month, '월 식재료 만들 그림', len(todo), '장', flush=True)
    batches = [todo[i:i + BATCH] for i in range(0, len(todo), BATCH)]
    with ThreadPoolExecutor(WORKERS) as pool:
        for done in pool.map(lambda batch: run(folder, 'ingredient', INGREDIENT_NOTE, batch), batches):
            print('끝:', ' '.join(done), flush=True)


def main():
    kind = sys.argv[1] if len(sys.argv) > 1 else 'steps'
    if kind == 'ingredients':
        return ingredients(int(sys.argv[2]))
    table, prefix, note = (STEPS, 'step', STEP_NOTE) if kind == 'steps' else (ITEMS, 'item', ITEM_NOTE)
    folder = os.path.join(ROOT, '3d-image-gpt', f'cutout-{kind}')
    os.makedirs(folder, exist_ok=True)
    only = set(sys.argv[2:])
    todo = [
        (key, text) for key, text in table.items()
        if (key in only if only else not os.path.exists(os.path.join(folder, f"{prefix}-{key}.png")))
    ]
    print(kind, '만들 그림', len(todo), '장', flush=True)
    batches = [todo[i:i + BATCH] for i in range(0, len(todo), BATCH)]
    with ThreadPoolExecutor(WORKERS) as pool:
        for done in pool.map(lambda batch: run(folder, prefix, note, batch), batches):
            print('끝:', ' '.join(done), flush=True)
    print('지금까지', len([name for name in os.listdir(folder) if name.endswith('.png')]), '장')


if __name__ == '__main__':
    main()
