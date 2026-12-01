// 한 레시피의 단계 그림 계획을 본다 — npx tsx scripts/plan-show.ts <레시피 이름 일부 | 번호> [...]
import { readFileSync } from 'node:fs'
import { planSteps } from '../src/data/stepPlan'
import type { Recipe } from '../src/data/types'

const data = JSON.parse(readFileSync(new URL('../src/data/generated.json', import.meta.url), 'utf8')) as { recipes: Recipe[] }
for (const want of process.argv.slice(2)) {
  for (const recipe of data.recipes.filter((item) => item.id === want || item.name.includes(want)).slice(0, 2)) {
    console.log(`\n■ ${recipe.id} ${recipe.name}`)
    planSteps(recipe.steps, () => true).forEach((item, index) =>
      console.log(`${index + 1}. [${item.art ?? '-'}${item.repeat ? ' 겹침' : ''}] ${recipe.steps[index].text.slice(0, 78)}`),
    )
  }
}
