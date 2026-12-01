import { useEffect } from 'react'

/**
 * 화면에 들어올 때 드러나기 (M2 연결) — `data-reveal` 을 단 요소가 보이기 시작하면 `data-reveal="in"` 으로 바꾼다.
 * 모습은 index.css 의 `[data-reveal]` 이 정한다 (투명도 + 살짝 올라옴 · 한 번만). 차례는 `--i` 로 준다.
 * 움직임 줄이기를 켠 기기에서는 처음부터 다 보인다 (index.css).
 *
 * @param key 목록이 바뀌는 때 — 바뀌면 새로 생긴 요소를 다시 살핀다
 */
export function useReveal(key: unknown) {
  useEffect(() => {
    const waiting = document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-reveal="in"])')
    if (waiting.length === 0) return
    if (!('IntersectionObserver' in window)) {
      waiting.forEach((element) => element.setAttribute('data-reveal', 'in'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.setAttribute('data-reveal', 'in')
          observer.unobserve(entry.target)
        }
      },
      // 아래 끝에서 조금 올라왔을 때 — 스크롤하는 손보다 반 박자 늦게
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    )
    waiting.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [key])
}
