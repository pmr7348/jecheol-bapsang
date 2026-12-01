import { ActionButton, Text } from '@seed-design/react'
import styles from './StateView.module.css'

interface StateViewProps {
  kind: 'empty' | 'error' | 'notFound'
  /** 줄을 나누려면 \n */
  title: string
  body?: string
  /** 버튼이 없는 상태도 있다 (이번 달이 비었을 때 — 갈 곳은 위의 월 줄이다) */
  actionLabel?: string
  onAction?: () => void
}

/**
 * 상태 화면 한 틀 — 그림 → 글 한두 줄 → 버튼 하나 (ref:common-04 · 09).
 * 비어 있음 · 오류 · 없는 주소가 같은 모양이다. 이 화면에서만 색 채운 버튼을 쓴다 (P2).
 */
export function StateView({ kind, title, body, actionLabel, onAction }: StateViewProps) {
  return (
    <section className={styles.root} role={kind === 'error' ? 'alert' : undefined}>
      <svg className={styles.art} viewBox="0 0 96 96" aria-hidden focusable="false">
        <circle className={styles.plate} cx="48" cy="48" r="44" />
        {kind === 'empty' ? (
          <>
            <path className={styles.shape} d="M20 46h56c0 16-12 28-28 28S20 62 20 46Z" />
            <rect className={styles.line} x="17" y="42" width="62" height="7" rx="3.5" />
          </>
        ) : null}
        {kind === 'error' ? (
          <>
            <path className={styles.shape} d="M48 20 78 72H18Z" />
            <rect className={styles.mark} x="45" y="38" width="6" height="18" rx="3" />
            <circle className={styles.mark} cx="48" cy="63" r="3.5" />
          </>
        ) : null}
        {kind === 'notFound' ? (
          <>
            <circle className={styles.shape} cx="44" cy="44" r="20" />
            <circle className={styles.plate} cx="44" cy="44" r="12" />
            <rect className={styles.line} x="56" y="60" width="22" height="8" rx="4" transform="rotate(45 56 60)" />
          </>
        ) : null}
      </svg>

      <Text as="h2" textStyle="t7Bold" align="center" whiteSpace="pre-line" className={styles.title}>
        {title}
      </Text>
      {body ? (
        <Text as="p" textStyle="t5Regular" align="center" className={styles.body}>
          {body}
        </Text>
      ) : null}

      {actionLabel && onAction ? (
        <div className={styles.action}>
          <ActionButton variant="neutralSolid" size="large" onClick={onAction}>
            {actionLabel}
          </ActionButton>
        </div>
      ) : null}
    </section>
  )
}
