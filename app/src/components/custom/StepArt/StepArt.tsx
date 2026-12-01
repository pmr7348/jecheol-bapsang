import { copy } from '../../../content'
import { itemsIn } from '../../../data/stepItems'
import type { StepAction } from '../../../data/stepInfo'
import { planSteps } from '../../../data/stepPlan'
import type { RecipeItem, RecipeStep } from '../../../data/types'
import { itemArtSrc } from '../ItemArt'
import styles from './StepArt.module.css'

/** 세밀화(누끼) — assets/3d-image-gpt/cutout-steps → process-cutouts.py → src/assets/steps/step-<이름>.webp */
const painted: Record<string, string> = Object.fromEntries(
  Object.entries(
    import.meta.glob<string>('../../../assets/steps/step-*.webp', { eager: true, query: '?url', import: 'default' }),
  ).map(([path, url]) => [path.replace(/^.*step-|\.webp$/g, ''), url]),
)

export interface StepPicture {
  /** 이름표로 보일 동작 */
  action: StepAction | null
  /** 이름표 글 — 글에 적힌 방법에 맞는 그림이면 그 방법 이름(「채 썰기」), 아니면 동작 이름(「썰기」) */
  label: string | null
  /** 동작 그림의 주소 — 없으면 null */
  art: string | null
  /** 동작 그림 대신 그 자리에 놓는 재료 그림 — 동작 그림이 없거나 앞 단계와 겹칠 때 */
  only: string | null
  /** 그 단계 글에 나온 재료 (그림이 있는 것만 · 같은 그림은 하나만) */
  used: { name: string; src: string }[]
}

/**
 * 레시피의 단계마다 보일 그림을 한꺼번에 정한다 — 목록과 「크게 보기」가 같은 그림을 쓴다.
 * 한 레시피 안에서 같은 그림이 되풀이되지 않게 한다 (data/stepPlan.ts). 그래도 겹치는 단계는 그 단계의 재료 그림을 쓴다.
 */
export function stepPictures(steps: RecipeStep[], items: RecipeItem[]): StepPicture[] {
  const plan = planSteps(steps, (art) => Boolean(painted[art]))
  const shown = new Set<string>()
  return steps.map((step, index) => {
    const used = itemsIn(step.text, items)
      .map((name) => ({ name, src: itemArtSrc(name) }))
      .filter((item): item is { name: string; src: string } => Boolean(item.src))
      .filter((item, at, list) => list.findIndex((other) => other.src === item.src) === at)
    const { action, art, repeat } = plan[index]
    const label = action ? ((art && copy.recipe.stepArt[art]) || copy.recipe.stepAction[action]) : null
    if (art && !repeat) return { action, label, art: painted[art], only: null, used }
    // 동작 그림이 없거나 겹친다 — 아직 그 자리에 쓰지 않은 재료 그림을 찾는다
    const fresh = used.find((item) => !shown.has(item.src))
    if (fresh) {
      shown.add(fresh.src)
      return { action, label, art: null, only: fresh.src, used }
    }
    return { action, label, art: art ? painted[art] : null, only: null, used }
  })
}

/** 만드는 법 한 단계의 그림 — 장식이다. 동작 이름은 옆의 글이 말한다. */
export function StepArt({ src, size = 'small' }: { src: string; size?: 'small' | 'large' }) {
  return (
    <span className={styles.tile} data-size={size}>
      <img className={styles.art} src={src} alt="" loading="lazy" decoding="async" />
    </span>
  )
}
