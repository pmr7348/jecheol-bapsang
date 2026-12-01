import { Skeleton } from '@seed-design/react'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { IngredientCard } from '../components/custom/IngredientCard'
import { MonthBar } from '../components/custom/MonthBar'
import { Screen } from '../components/custom/Screen'
import { StateView } from '../components/custom/StateView'
import { copy } from '../content'
import { currentMonth, getEmptyMonths, getIngredientsByMonth, isMonth } from '../data/api'
import type { Month } from '../data/types'
import { rememberMain } from '../lib/lastMain'
import { useAsync } from '../lib/useAsync'
import { useReveal } from '../lib/useReveal'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { useScrollRestore } from '../lib/useScrollRestore'
import styles from './MainPage.module.css'

/**
 * 메인 — 선택한 달의 제철 재료 (PRD 4장). 주 행동: 달을 바꾸거나 재료 하나를 고른다.
 * 고른 달은 주소(?month=)에 두어 뒤로 왔을 때 그대로다 (P8). 달을 바꿔도 뒤로 가기 기록은 쌓이지 않는다.
 * 모습: 장보기 노트 — 달 도장 · 큰 제목 · 열두 달 줄 · 「이달의 재료」 큰 카드 한 장 + 표본 카드 2열.
 */
export function MainPage() {
  const [params, setParams] = useSearchParams()
  const thisMonth = currentMonth()
  const raw = Number(params.get('month'))
  const invalid = params.has('month') && !isMonth(raw)
  const month: Month = params.has('month') && isMonth(raw) ? raw : thisMonth

  // 달이 바뀐 방향 — 목록이 들어오는 쪽을 정한다 (M2). 열두 달이 한 줄로 놓여 있어 앞뒤가 곧 좌우다
  const [direction, setDirection] = useState<'next' | 'prev' | 'none'>('none')

  // 틀린 값(?month=13)은 이번 달로 보고 주소를 정리한다
  useEffect(() => {
    if (!invalid) return
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        next.delete('month')
        return next
      },
      { replace: true },
    )
  }, [invalid, setParams])

  const change = (next: Month) => {
    if (next === month) return
    setDirection(next > month ? 'next' : 'prev')
    // 새 달의 목록은 맨 위부터 보인다
    window.scrollTo(0, 0)
    setParams(
      (prev) => {
        const query = new URLSearchParams(prev)
        if (next === thisMonth) query.delete('month')
        else query.set('month', String(next))
        return query
      },
      { replace: true },
    )
  }

  const list = useAsync(() => getIngredientsByMonth(month), [month])
  const empties = useAsync(getEmptyMonths, [])
  useScrollRestore(list.status === 'ready')
  // 카드 · 줄이 화면에 들어올 때 드러난다
  useReveal(`${month}:${list.status}`)
  useDocumentTitle(copy.documentTitle.main(month))
  useEffect(() => {
    rememberMain(month === thisMonth ? '' : `?month=${month}`)
  }, [month, thisMonth])

  const count = list.status === 'ready' ? list.data.length : null

  return (
    <Screen>
      <header className={styles.top}>
        <p className={styles.brand}>{copy.appName}</p>
        <p className={styles.stamp} aria-hidden>
          {copy.main.stamp(month)}
        </p>
      </header>

      <h1 className={styles.title}>
        {/* 재료가 없는 달은 「맛이 드는 재료」라 하지 않는다 — 한 줄 제목만 */}
        {count === 0 ? (
          copy.main.heading(month, month === currentMonth())
        ) : (
          <>
            {copy.main.titleTop(month)}
            <br />
            {copy.main.titleUnit}{' '}
            {list.status === 'loading' ? (
              <Skeleton radius="8" className={styles.titleSkeleton} />
            ) : count !== null && count > 0 ? (
              <em>{copy.main.titleCount(count)}</em>
            ) : null}
          </>
        )}
      </h1>
      {list.status === 'ready' && count !== 0 ? <p className={styles.sourceNote}>{copy.main.sourceNote}</p> : null}

      <MonthBar month={month} thisMonth={thisMonth} emptyMonths={empties.status === 'ready' ? empties.data : []} onChange={change} />

      <p className="sr-only" aria-live="polite">
        {count === null ? '' : copy.month.changed(month, count)}
      </p>

      {list.status === 'loading' ? (
        <div className={styles.list} aria-busy="true" aria-label={copy.state.loading(copy.main.what)}>
          <Skeleton radius="16" className={styles.skeletonLead} />
          <ul className={styles.grid}>
            {Array.from({ length: 4 }, (_, index) => (
              <li key={index}>
                <Skeleton radius="16" className={styles.skeletonCard} />
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {list.status === 'error' ? (
        <StateView
          kind="error"
          title={copy.state.errorTitle(copy.main.what)}
          body={copy.state.errorBody}
          actionLabel={copy.state.retry}
          onAction={list.retry}
        />
      ) : null}

      {list.status === 'ready' && list.data.length === 0 ? (
        month === thisMonth ? (
          <StateView kind="empty" title={copy.main.emptyTitle(month)} body={copy.main.emptyThisMonthBody} />
        ) : (
          <StateView
            kind="empty"
            title={copy.main.emptyTitle(month)}
            body={copy.main.emptyBody}
            actionLabel={copy.main.emptyAction}
            onAction={() => change(thisMonth)}
          />
        )
      ) : null}

      {list.status === 'ready' && list.data.length > 0 ? (
        <section key={month} className={styles.list} data-direction={direction} aria-label={copy.main.heading(month, month === thisMonth)}>
          {/* 맨 앞 큰 카드는 그림이 있을 때만 — 그림 없는 달은 큰 빈 칸 대신 모두 같은 크기로 놓는다 */}
          {list.data[0].photo ? (
            <div className={styles.lead} data-reveal>
              <IngredientCard ingredient={list.data[0]} no={1} lead />
            </div>
          ) : null}
          <ul className={styles.grid}>
            {list.data.slice(list.data[0].photo ? 1 : 0).map((ingredient, index) => (
              <li key={ingredient.id} data-reveal style={{ '--i': Math.min(index, 5) + 1 } as React.CSSProperties}>
                <IngredientCard ingredient={ingredient} no={index + (list.data[0].photo ? 2 : 1)} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </Screen>
  )
}
