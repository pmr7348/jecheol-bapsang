import { useNavigate } from 'react-router-dom'

/**
 * 앞 화면으로 돌아간다 — 고른 달 · 스크롤이 그대로 남는다 (P8).
 * 주소로 바로 들어와 앱 안 기록이 없으면 정해 둔 곳으로 바꿔 넣는다.
 */
export function useGoBack(fallbackTo: string) {
  const navigate = useNavigate()
  return () => {
    const index = (window.history.state as { idx?: number } | null)?.idx ?? 0
    if (index > 0) navigate(-1)
    else navigate(fallbackTo, { replace: true })
  }
}
