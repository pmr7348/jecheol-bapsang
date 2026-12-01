import { IconChevronLeftLine, IconHouseLine } from '@karrotmarket/react-monochrome-icon'
import { Link } from 'react-router-dom'
import { copy } from '../../../content'
import { lastMainPath } from '../../../lib/lastMain'
import { useGoBack } from '../../../lib/useGoBack'
import { useScrolled } from '../../../lib/useScrolled'
import styles from './TopBar.module.css'

interface TopBarProps {
  /** 가운데 제목. 비우면 제목 없이 뒤로 가기만 */
  title?: string
  /** 제목을 숨겼다가 드러낼 때 (레시피 상세 — 본문 제목이 지나간 뒤) */
  titleVisible?: boolean
  /** 앱 안에서 들어온 게 아닐 때 돌아갈 곳 */
  fallbackTo: string
}

/** 상세 화면 상단 바 — 왼쪽 뒤로 가기 · 가운데 제목 · 오른쪽 메인으로 바로 가기 (ref:common-01 · recipe-list-09) */
export function TopBar({ title, titleVisible = true, fallbackTo }: TopBarProps) {
  const goBack = useGoBack(fallbackTo)
  const scrolled = useScrolled()

  return (
    <header className={styles.bar} data-scrolled={scrolled}>
      <button type="button" className={`${styles.back} pressable`} onClick={goBack} aria-label={copy.topBar.back}>
        <IconChevronLeftLine className={styles.icon} aria-hidden />
      </button>
      {title ? (
        <p className={styles.title} data-visible={titleVisible} aria-hidden={!titleVisible}>
          {title}
        </p>
      ) : (
        <span />
      )}
      {/* 메인으로 한 번에 — 뒤로 가기를 여러 번 누르지 않게 */}
      <Link to={lastMainPath()} className={`${styles.back} pressable`} aria-label={copy.topBar.home}>
        <IconHouseLine className={styles.icon} aria-hidden />
      </Link>
    </header>
  )
}
