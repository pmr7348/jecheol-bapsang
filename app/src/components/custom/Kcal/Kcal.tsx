import { copy } from '../../../content'
import styles from './Kcal.module.css'

/** 칼로리 표시 — 어디서나 같은 모양 · 같은 단위 (P5). 숫자는 굵게, 단위는 약하게 한 덩어리 (ref:recipe-list-03) */
export function Kcal({ value, size = 'medium' }: { value: number | null; size?: 'medium' | 'large' }) {
  // 출처에 값이 없으면 숫자를 지어내지 않는다
  if (value === null) return <span className={styles.none}>{copy.kcalNone}</span>
  return (
    <span className={styles.kcal} data-size={size}>
      <strong className={styles.value}>{value.toLocaleString('ko-KR')}</strong>
      <span className={styles.unit}> {copy.kcalUnit}</span>
    </span>
  )
}
