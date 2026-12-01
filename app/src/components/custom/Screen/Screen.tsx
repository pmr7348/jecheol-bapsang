import type { ReactNode } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import styles from './Screen.module.css'

/**
 * 화면 틀 — 모바일 폭. 데스크톱에서는 가운데 놓인다 (harness/workflow.md 0-3).
 * 화면 전환(M2): 앞으로 갈 때는 오른쪽에서 들어오고, 뒤로 올 때는 투명도만 바뀐다.
 */
export function Screen({ children }: { children: ReactNode }) {
  const type = useNavigationType()
  const { pathname } = useLocation()
  return (
    <div className={styles.frame}>
      <main key={pathname} className={styles.main} data-nav={type === 'PUSH' ? 'forward' : 'back'}>
        {children}
      </main>
    </div>
  )
}
