import { useEffect, useState } from 'react'

/** 화면을 조금이라도 내렸는지 — 붙박이 상단 줄이 내용과 갈리는 선을 그릴 때 쓴다 (D6) */
export function useScrolled(): boolean {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 0)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  return scrolled
}
