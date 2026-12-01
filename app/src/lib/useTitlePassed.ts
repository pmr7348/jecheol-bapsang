import { type RefObject, useEffect, useRef, useState } from 'react'

/** 상단 바 높이(SEED dimension-x14 = 56px). 스크립트는 CSS 변수를 못 읽어 값으로 적는다 — token-exception: E4 */
const TOP_BAR_HEIGHT = 56

/**
 * 본문 제목이 상단 바 아래로 지나갔는지. 지나간 뒤에만 상단 바에 제목을 보인다
 * — 큰 제목과 바 제목이 같은 말을 두 번 하지 않게 (M3 안내).
 */
export function useTitlePassed<T extends HTMLElement>(key: string): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null)
  const [passed, setPassed] = useState(false)
  useEffect(() => {
    const target = ref.current
    if (!target) {
      setPassed(false)
      return
    }
    const observer = new IntersectionObserver(([entry]) => setPassed(!entry.isIntersecting), {
      rootMargin: `-${TOP_BAR_HEIGHT}px 0px 0px 0px`,
    })
    observer.observe(target)
    return () => observer.disconnect()
  }, [key])
  return [ref, passed]
}
