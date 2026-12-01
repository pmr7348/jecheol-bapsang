import { useEffect, useRef } from 'react'
import { copy } from '../../../content'
import type { Month } from '../../../data/types'
import { useScrolled } from '../../../lib/useScrolled'
import styles from './MonthBar.module.css'

const MONTHS: Month[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]

interface MonthBarProps {
  month: Month
  /** 오늘이 속한 달 */
  thisMonth: Month
  /** 제철 재료가 없는 달 — 옅게 보인다 (누를 수는 있다) */
  emptyMonths?: Month[]
  onChange: (month: Month) => void
}

/**
 * 월 고르기 — 열두 달이 가로 한 줄로 놓이고, 누르는 즉시 반영된다 (ref:month-picker-09 · 04).
 * 고른 달은 먹색으로 채우고(ref:month-picker-06), 이번 달은 아래 점으로 따로 보인다(ref:month-picker-07).
 * 고른 달이 늘 줄 가운데에 오도록 줄이 따라 움직인다. 목록을 내려도 줄은 남는다 (P4).
 */
export function MonthBar({ month, thisMonth, emptyMonths = [], onChange }: MonthBarProps) {
  const scrolled = useScrolled()
  const listRef = useRef<HTMLUListElement>(null)
  const selectedRef = useRef<HTMLButtonElement>(null)

  // 고른 달을 줄 가운데로 — 세로 스크롤은 건드리지 않게 줄 안에서만 옮긴다
  useEffect(() => {
    const list = listRef.current
    const chip = selectedRef.current
    if (!list || !chip) return
    list.scrollTo({ left: chip.offsetLeft - (list.clientWidth - chip.offsetWidth) / 2 })
  }, [month])

  return (
    <nav className={styles.root} data-scrolled={scrolled} aria-label={copy.month.panel}>
      <ul className={styles.list} ref={listRef}>
        {MONTHS.map((value) => {
          const selected = value === month
          const isEmpty = emptyMonths.includes(value)
          return (
            <li key={value}>
              <button
                type="button"
                ref={selected ? selectedRef : undefined}
                className={`${styles.chip} pressable`}
                data-selected={selected}
                data-empty={isEmpty}
                aria-pressed={selected}
                onClick={() => onChange(value)}
              >
                {copy.month.label(value)}
                {value === thisMonth ? (
                  <>
                    <span className={styles.dot} aria-hidden />
                    <span className="sr-only">, {copy.month.thisMonthMark}</span>
                  </>
                ) : null}
                {isEmpty ? <span className="sr-only">, {copy.month.emptyMark}</span> : null}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
