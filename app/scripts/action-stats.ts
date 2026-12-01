// 동작 읽기 점검 — npx tsx scripts/action-stats.ts [못 읽은 단계 몇 줄] [--all]
// 단계마다 붙는 동작 · 그림의 분포, 못 읽은 단계, 한 레시피 안에서 같은 그림이 겹치는 정도를 본다.
// --all 은 아직 그리지 않은 그림(글에 맞는 변형)도 있다고 치고 센다 — 무엇을 더 그리면 겹침이 줄어드는지 본다.
import { readFileSync, readdirSync } from 'node:fs'
import { planSteps } from '../src/data/stepPlan'
import type { Recipe } from '../src/data/types'

const data = JSON.parse(readFileSync(new URL('../src/data/generated.json', import.meta.url), 'utf8')) as { recipes: Recipe[] }
const painted = new Set(readdirSync(new URL('../src/assets/steps/', import.meta.url)).map((name) => name.slice(5, -5)))
const all = process.argv.includes('--all')
const has = (art: string) => all || painted.has(art)
const count: Record<string, number> = {}
const repeat: Record<string, number> = {}
const wanted: Record<string, number> = {}
const missed: string[] = []
const samples: string[] = []
let total = 0
let repeats = 0
let withRepeat = 0
for (const recipe of data.recipes) {
  const plan = planSteps(recipe.steps, has)
  let any = false
  plan.forEach((item, index) => {
    total += 1
    if (!item.action) return void missed.push(recipe.steps[index].text.slice(0, 70))
    if (!item.art) return
    count[item.art] = (count[item.art] ?? 0) + 1
    if (!painted.has(item.art)) wanted[item.art] = (wanted[item.art] ?? 0) + 1
    if (item.repeat) {
      repeats += 1
      any = true
      repeat[item.art] = (repeat[item.art] ?? 0) + 1
      if (samples.length < 40 && repeats % 9 === 0) samples.push(`[${item.art}] ${recipe.steps[index].text.slice(0, 60)}`)
    }
  })
  if (any) withRepeat += 1
}
const rows = (map: Record<string, number>) => Object.entries(map).sort((a, b) => b[1] - a[1]).map(([key, value]) => `${key}:${value}`).join(' ')
console.log(`단계 ${total} · 못 읽음 ${missed.length} · 겹침 ${repeats} (레시피 ${withRepeat}/${data.recipes.length})`)
console.log('그림  ' + rows(count))
console.log('겹침  ' + rows(repeat))
if (all) console.log('아직 없는 그림  ' + rows(wanted))
console.log(samples.join('\n'))
console.log(missed.slice(0, Number(process.argv.find((arg) => /^\d+$/.test(arg)) ?? 10)).map((text) => '- ' + text).join('\n'))
