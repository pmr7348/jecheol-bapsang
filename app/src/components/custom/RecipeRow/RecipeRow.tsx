import { Link } from 'react-router-dom'
import { copy } from '../../../content'
import type { Recipe } from '../../../data/types'
import { Kcal } from '../Kcal'
import { PhotoSlot } from '../PhotoSlot'
import styles from './RecipeRow.module.css'

/**
 * 레시피 줄 카드 — 왼쪽 정사각 사진 · 가운데 이름(최대 두 줄) · 오른쪽 끝 칼로리.
 * 칼로리는 모든 줄에서 같은 자리에 놓여 비교가 된다 (P5 · ref:recipe-list-01 ~ 03).
 */
export function RecipeRow({ recipe }: { recipe: Recipe }) {
  return (
    <Link to={`/recipes/${recipe.id}`} className={`${styles.row} pressable`}>
      <span className={styles.photo}>
        <PhotoSlot src={recipe.photo} alt={copy.alt.decorative} kind="recipe" radius="medium" glyph="small" artId={recipe.id} name={recipe.name} />
      </span>
      <span className={styles.name}>{recipe.name}</span>
      <Kcal value={recipe.kcal} />
    </Link>
  )
}
