/**
 * 한 레시피의 단계마다 「어떤 동작 이름 · 어떤 그림」을 붙일지 한꺼번에 정한다.
 * 까닭: 단계를 하나씩 따로 읽으면 한 레시피 안에서 같은 그림이 줄줄이 나와 단계가 구분되지 않는다 (2026-11-15 디자이너 님 의견).
 *  - 한 단계에 동작이 둘이면(「씻은 뒤 잘라낸다」) 다른 단계와 겹치지 않는 쪽을 고른다
 *  - 같은 동작이라도 글에 적힌 방법(채 썰기 · 깍둑썰기 · 칼집 …)에 맞는 그림이 있으면 그것을 쓴다
 *  - 그래도 겹치면 repeat 로 알린다 — 화면은 그 단계의 재료 그림을 대신 쓴다
 * 글에 적힌 동작만 고른다. 지어내지 않는다 (P9).
 */
import { candidatesOf, type StepAction } from './stepInfo'
import type { RecipeStep } from './types'

/** 이름표는 단계 글의 말(삶기 · 졸이기 · 절이기 …)을 따르고, 그림은 같은 갈래 것을 함께 쓴다 */
const sameArt: Partial<Record<StepAction, StepAction>> = {
  parboil: 'boil',
  reduce: 'simmer',
  melt: 'simmer',
  salt: 'marinate',
}

/** 글에 적힌 방법에 맞는 그림 — [그림 이름, 그 방법을 말하는 글] (앞의 것부터 본다) */
const VARIANTS: Partial<Record<StepAction, [string, RegExp][]>> = {
  cut: [
    ['cut-score', /칼집/],
    ['cut-tear', /찢|뜯/],
    ['cut-julienne', /채 ?썰|채 ?썬|채로|채쳐|채친|가늘게/],
    ['cut-dice', /깍둑|한 ?입|사방|네모|큼직|토막|\d ?cm|길이로/],
    ['cut-slice', /어슷|송송|얇게|편으로|편 ?썰|저며|저민|모양대로|반달|둥글게|슬라이스/],
    ['cut-half', /반으로|반 ?갈|등분|가른|갈라/],
    ['cut-trim', /잘라 ?내|잘라 ?낸|도려|꼭지|밑동|떼어|다듬/],
  ],
  boil: [
    ['boil-stock', /육수|국물|우려|우린|다시마|멸치/],
    ['boil-noodle', /국수|소면|면을|당면|파스타|스파게티|수제비|떡국/],
  ],
  parboil: [
    ['boil-noodle', /국수|소면|면을|당면|파스타|스파게티/],
    ['boil-egg', /달걀|계란|메추리알/],
  ],
  add: [
    ['add-pour', /부어|붓|물을 넣|육수를 넣|국물을 넣/],
    ['add-top', /얹|올려|올리|올린/],
  ],
  mix: [['mix-egg', /달걀|계란/]],
  serve: [['serve-sprinkle', /뿌려|뿌린|뿌리/]],
}

/** 그 동작에 쓸 수 있는 그림 이름 — 글에 맞는 것이 앞, 기본 그림이 맨 뒤 */
export function artKeys(action: StepAction, text: string): string[] {
  const fitted = (VARIANTS[action] ?? []).filter(([, pattern]) => pattern.test(text)).map(([key]) => key)
  return [...fitted, sameArt[action] ?? action]
}

export interface StepPlan {
  /** 이름표로 보일 동작 — 못 읽은 단계는 null */
  action: StepAction | null
  /** 그림 이름 (assets/steps/step-<이름>.webp) — 그림이 없으면 null */
  art: string | null
  /** 같은 레시피의 앞 단계와 같은 그림이다 — 화면은 재료 그림을 대신 쓸 수 있다 */
  repeat: boolean
}

/** 레시피의 모든 단계에 동작과 그림을 붙인다. has 는 그 그림이 실제로 있는지 */
export function planSteps(steps: RecipeStep[], has: (art: string) => boolean): StepPlan[] {
  const options = steps.map((step) => {
    const found: { action: StepAction; art: string }[] = []
    for (const action of candidatesOf(step))
      for (const art of artKeys(action, step.text))
        if (has(art) && !found.some((item) => item.art === art)) found.push({ action, art })
    return found
  })
  const plan: StepPlan[] = steps.map((step) => ({ action: candidatesOf(step)[0] ?? null, art: null, repeat: false }))
  const used = new Set<string>()
  const waiting: number[] = []
  // 고를 수 있는 그림이 적은 단계부터 자리를 잡는다 — 「한입 크기로 썬다」가 먼저 썰기 그림을 갖고, 「씻은 뒤 잘라낸다」는 씻기로 간다
  const order = steps.map((_, index) => index).sort((a, b) => options[a].length - options[b].length || a - b)
  for (const index of order) {
    const free = options[index].find((item) => !used.has(item.art))
    if (free) {
      plan[index] = { ...free, repeat: false }
      used.add(free.art)
    } else if (options[index].length > 0) waiting.push(index)
  }
  // 겹칠 수밖에 없는 단계 — 그 단계의 중심 동작 그림을 그대로 쓰고 겹친다고 알린다
  for (const index of waiting) plan[index] = { ...options[index][0], repeat: true }
  return plan
}
