import type { Recipe } from '../../../data/types'
import { RecipeRow } from '../RecipeRow'
import styles from './RecipeList.module.css'

/** 레시피 줄 카드 목록 — 식재료 상세와 레시피 상세 끝에서 같은 모양으로 쓴다 (P6) */
export function RecipeList({ recipes }: { recipes: Recipe[] }) {
  return (
    <ul className={styles.list}>
      {recipes.map((recipe, index) => (
        <li key={recipe.id} data-reveal style={{ '--i': Math.min(index, 6) } as React.CSSProperties}>
          <RecipeRow recipe={recipe} />
        </li>
      ))}
    </ul>
  )
}
