/**
 * 만드는 법 한 단계의 글에 나온 재료를 찾는다 — 그 단계의 그림에 「무엇을」 다루는지 함께 보이려는 것.
 * 레시피의 재료 표에 있는 이름만 찾는다 (글에 없는 재료를 지어내지 않는다).
 */
import type { RecipeItem } from './types'

/** 재료 이름 앞에 붙는 꾸밈말 — 이것만으로는 재료를 가리키지 못한다 */
const MODIFIER = /^(다진|삶은|불린|깐|마른|말린|볶은|구운|데친|채|썬|간|굵은|고운|통|생|익힌|얇게|잘게|불고기용|각각|또는|약간)$/

/** 글에서 그 낱말이 나온 자리 (없으면 -1). 한 글자 이름(무 · 파 · 배 · 밤)은 낱말 경계를 본다 */
function find(text: string, word: string): number {
  if (word.length >= 2) return text.indexOf(word)
  const match = new RegExp(`(^|[ ,(·])${word}(?=[는은를을와과도의, )]|에 )`).exec(text)
  return match ? match.index + match[1].length : -1
}

/** 단계 글에 나온 재료 이름들 — 글에 나온 순서대로 */
export function itemsIn(text: string, items: RecipeItem[]): string[] {
  const found: { at: number; name: string }[] = []
  for (const item of items) {
    const name = item.name.replace(/\(.*?\)/g, '').trim()
    const words = [name, ...name.split(/\s+/).filter((word) => !MODIFIER.test(word))]
    let at = -1
    for (const word of words) {
      if (!word) continue
      at = find(text, word)
      if (at >= 0) break
    }
    if (at >= 0 && !found.some((entry) => entry.name === item.name)) found.push({ at, name: item.name })
  }
  return found.sort((a, b) => a.at - b.at).map((entry) => entry.name)
}
