/**
 * 재료 이름 → 그림 이름. 위에서부터 처음 맞는 줄을 쓴다 — 좁은 말이 먼저다 (「고춧가루」가 「가루」보다, 「양배추」가 「배추」보다).
 * `photo:<id>` 는 이달의 식재료 세밀화(src/assets/photos/ingredient-<id>.webp), 그 밖은 src/assets/items/item-<이름>.webp.
 * 못 찾으면 null — 엉뚱한 그림을 붙이지 않는다 (P9).
 */
const RULES: [RegExp, string][] = [
  // 이달의 식재료
  [/^무$/, 'photo:138'],
  [/^(유자|유자 껍질)$/, 'photo:141'],
  [/^잣$|^잣가루$/, 'photo:142'],
  [/^(대추|대추채|말린 대추)$/, 'photo:135'],
  [/^(감|단감|홍시)$/, 'photo:132'],
  [/^늙은 ?호박$/, 'photo:133'],
  [/^사과$/, 'photo:123'],

  // 장 · 가루 양념
  [/고추장/, 'gochujang'],
  [/된장|쌈장|춘장|청국장/, 'dish-paste'],
  [/고춧가루|고추가루/, 'dish-red'],
  [/후추|후춧|계핏가루|계피가루|들깻가루|들깨가루|카레가루/, 'dish-brown'],
  [/검은깨|흑임자/, 'dish-black'],
  [/깨소금|참깨|통깨|깨$/, 'dish-sesame'],
  [/새우젓|젓$/, ''],
  [/올리고당|물엿|조청|꿀|시럽|매실액|청$/, 'jar-honey'],
  [/설탕/, 'sugar'],
  [/소금/, 'dish-white'],

  // 병 · 단지 · 컵
  [/간장|액젓|소스$/, 'bottle-dark'],
  [/식초|청주|맛술|술$|와인/, 'bottle-clear'],
  [/우유|두유|연유|생크림/, 'milk'],
  [/기름|오일|올리브유|식용유|포도씨유|카놀라유/, 'bottle-oil'],
  [/마요네즈|요거트|요구르트/, 'jar-white'],
  [/육수|국물/, 'glass-broth'],
  [/^물$|^찬물$|^끓는 물$|^따뜻한 물$|탄산수|생수/, 'glass-water'],
  [/가루|전분|박력분|중력분|강력분|파우더|소다/, 'flour'],

  // 채소 · 과일
  [/양파/, 'onion'],
  [/대파|쪽파|실파|부추|달래|^파$| 파$|진파$/, 'scallion'],
  [/마늘/, 'garlic'],
  [/생강/, 'ginger'],
  [/레몬/, 'lemon'],
  [/오이/, 'cucumber'],
  [/애호박|주키니/, 'zucchini'],
  [/단호박/, 'kabocha'],
  [/홍고추|붉은 ?고추|빨간 ?고추/, 'chili-red'],
  [/파프리카|피망/, 'bellpepper'],
  [/고추$/, 'chili-green'],
  [/당근/, 'carrot'],
  [/^감자$|^알감자$|^삶은 감자$/, 'potato'],
  [/고구마/, 'sweetpotato'],
  [/토마토$/, 'tomato'],
  [/버섯/, 'mushroom'],
  [/브로콜리/, 'broccoli'],
  [/양배추/, 'cabbage'],
  [/배추|배춧잎|봄동/, 'photo:139'],
  [/^가지$/, 'eggplant'],
  [/연근/, 'lotus'],
  [/^굴$|^생굴$/, 'oyster'],
  [/^귤$|^감귤$/, 'tangerine'],
  [/^배$/, 'pear'],
  [/^밤$|^깐 밤$|^깐밤$/, 'chestnut'],
  [/숙주|콩나물/, 'sprout'],
  [/상추|깻잎|시금치|채소|치커리|참나물|냉이|미나리|잎$/, 'leaf'],
  [/다시마|미역|^김$|김 ?가루|^마른 김$|^구운 김$/, 'seaweed'],

  // 2026-11-15 더한 것 — 자주 나오는데 그림이 없던 재료
  [/겨자/, 'mustard'],
  [/새우젓/, 'saeujeot'],
  [/액젓|청장|어간장|피시 ?소스/, 'fishsauce'],
  [/케첩|케찹/, 'ketchup'],
  [/얼음/, 'ice'],
  [/김치|묵은지/, 'kimchi'],
  [/비트/, 'beet'],
  [/파인애플/, 'pineapple'],
  [/바나나/, 'banana'],
  [/오징어|주꾸미|낙지|문어/, 'squid'],
  [/바지락|홍합|조개|모시조개/, 'clam'],
  [/소면|국수|칼국수면|중면|스파게티|파스타/, 'noodle'],
  [/민트|바질|허브|로즈마리|타임$|파슬리/, 'herb'],
  [/샐러리|셀러리/, 'celery'],
  [/완두/, 'pea'],
  [/전복/, 'abalone'],
  [/올리브(?!유| ?오일)/, 'olive'],
  [/복숭아/, 'photo:81'],
  [/옥수수/, 'photo:85'],
  [/차조|^조$/, 'photo:25'],
  [/두릅/, 'photo:53'],
  [/^쌀뜨물$|뜨거운 물|찬물|^물$/, 'glass-water'],

  // 고기 · 해산물 · 그 밖
  [/멸치/, 'anchovy'],
  [/닭/, 'chicken'],
  [/돼지|삼겹|목살|베이컨|햄$/, 'pork'],
  [/소고기|쇠고기|고기|등심|안심|양지|갈비/, 'meat'],
  [/새우|대하/, 'shrimp'],
  [/달걀|계란/, 'egg'],
  [/두부/, 'tofu'],
  [/버터/, 'butter'],
  [/치즈/, 'cheese'],
  [/호두|땅콩|아몬드|호박씨|은행|견과/, 'walnut'],
  [/팥/, 'redbean'],
  [/쌀$|^밥$|찹쌀$|현미$|^불린 쌀$/, 'rice'],
]

import { INGREDIENT_ID } from './ingredientNames'

export function itemKey(name: string): string | null {
  const clean = name.trim()
  // 이달의 식재료와 같은 이름이면 그 세밀화를 쓴다 — 「말린 · 삶은 · 불린 …」처럼 모습이 크게 바뀌지 않는 꾸밈말은 떼고 본다
  const base = clean.replace(/^(생|말린|마른|건|삶은|불린|데친|깐|냉동|얼린|손질한|잘 익은|익은) ?/, '')
  const id = INGREDIENT_ID[clean] ?? INGREDIENT_ID[base]
  if (id) return `photo:${id}`
  const found = RULES.find(([pattern]) => pattern.test(clean))
  return found && found[1] ? found[1] : null
}
