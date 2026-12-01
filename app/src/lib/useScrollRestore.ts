import { useEffect, useLayoutEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

const KEY = 'jcbs:scroll:'

/**
 * 뒤로 왔을 때 스크롤 위치를 되돌리고(P8), 새로 들어왔을 때는 맨 위에서 시작한다.
 * 내용이 실린 뒤(ready)에 되돌려야 높이가 맞는다.
 */
export function useScrollRestore(ready: boolean) {
  const location = useLocation()
  const type = useNavigationType()
  // 저장 키는 주소다 — 탭 안에서 주소가 같으면 같은 자리로 돌아온다
  const place = location.pathname + location.search

  useEffect(() => {
    const save = () => {
      try {
        sessionStorage.setItem(KEY + place, String(window.scrollY))
      } catch {
        /* 저장을 못 해도 화면은 그대로 쓴다 */
      }
    }
    window.addEventListener('scroll', save, { passive: true })
    return () => window.removeEventListener('scroll', save)
  }, [place])

  useLayoutEffect(() => {
    if (type !== 'POP') window.scrollTo(0, 0)
  }, [location.pathname, type])

  useLayoutEffect(() => {
    if (!ready || type !== 'POP') return
    let top = 0
    try {
      top = Number(sessionStorage.getItem(KEY + place) ?? 0)
    } catch {
      top = 0
    }
    window.scrollTo(0, top)
  }, [ready, type, place])
}
