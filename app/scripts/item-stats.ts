// 재료 그림 점검 — npx tsx scripts/item-stats.ts
// 재료 표의 이름 가운데 그림을 찾지 못하는 것을 많이 나오는 차례로 본다.
import { readFileSync, readdirSync } from 'node:fs'
import { itemKey } from '../src/components/custom/ItemArt/itemKey'
import type { Recipe } from '../src/data/types'

const data = JSON.parse(readFileSync(new URL('../src/data/generated.json', import.meta.url), 'utf8')) as { recipes: Recipe[] }
const have = new Set(readdirSync(new URL('../src/assets/items/', import.meta.url)).map((name) => name.slice(5, -5)))
const photos = new Set(readdirSync(new URL('../src/assets/photos/', import.meta.url)).filter((name) => name.startsWith('ingredient-')).map((name) => name.slice(11, -5)))
const missed: Record<string, number> = {}
let total = 0
for (const recipe of data.recipes)
  for (const item of recipe.items) {
    total += 1
    const key = itemKey(item.name)
    const ok = key ? (key.startsWith('photo:') ? photos.has(key.slice(6)) : have.has(key)) : false
    if (!ok) missed[item.name] = (missed[item.name] ?? 0) + 1
  }
const rows = Object.entries(missed).sort((a, b) => b[1] - a[1])
console.log(`재료 줄 ${total} · 그림 없음 ${rows.reduce((sum, row) => sum + row[1], 0)} (이름 ${rows.length}가지)`)
console.log(rows.slice(0, Number(process.argv[2] ?? 80)).map(([name, count]) => `${name}:${count}`).join(' · '))
