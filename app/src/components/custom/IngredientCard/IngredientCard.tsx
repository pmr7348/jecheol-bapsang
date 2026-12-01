import { Link } from 'react-router-dom'
import { copy } from '../../../content'
import type { IngredientSummary } from '../../../data/api'
import { PhotoSlot } from '../PhotoSlot'
import styles from './IngredientCard.module.css'

interface IngredientCardProps {
  ingredient: IngredientSummary
  /** 그 달 안에서 몇 번째인지 (1부터) */
  no: number
  /** 맨 앞 한 장은 크게 — 소개 글이 함께 나온다 */
  lead?: boolean
}

/**
 * 식재료 카드 — 도감의 표본 한 장처럼: 번호 · 그림 · 이름 · 레시피 수. 카드 전체가 누름 영역 하나
 * (ref:ingredient-list-01 · 05 · 06).
 */
export function IngredientCard({ ingredient, no, lead = false }: IngredientCardProps) {
  return (
    <Link to={`/ingredients/${ingredient.id}`} className={`${styles.card} pressable`} data-lead={lead}>
      {lead ? <span className={styles.tape} aria-hidden /> : null}
      <span className={styles.no}>{lead ? copy.main.leadNo(no) : copy.main.no(no)}</span>
      <span className={styles.photo}>
        <PhotoSlot
          src={ingredient.photo}
          alt={copy.alt.decorative}
          kind="ingredient"
          ratio={lead ? 'wide' : 'square'}
          radius="medium"
          artId={ingredient.id}
          name={ingredient.name}
        />
      </span>
      <span className={styles.name}>{ingredient.name}</span>
      {lead && ingredient.intro ? <span className={styles.note}>{ingredient.intro}</span> : null}
      <span className={styles.tag}>{copy.main.recipeCount(ingredient.recipeCount)}</span>
    </Link>
  )
}
