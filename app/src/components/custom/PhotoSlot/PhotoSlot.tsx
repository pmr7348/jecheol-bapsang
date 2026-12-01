import { useState } from 'react'
import { isIllustration } from '../../../data/source'
import styles from './PhotoSlot.module.css'

interface PhotoSlotProps {
  src: string | null
  alt: string
  /** 식재료 사진인지 요리 사진인지 — 사진이 없을 때 어떤 그림을 찾을지 */
  kind: 'ingredient' | 'recipe'
  ratio?: 'square' | 'wide'
  radius?: 'none' | 'medium' | 'large'
  /** 그 항목의 id 와 이름 — 사진이 없을 때 그림을 찾는 데 쓴다 */
  artId?: string
  name?: string
  /** 그림 크기 — 작은 칸(목록 줄)에서는 small */
  glyph?: 'small' | 'large'
}

/**
 * 사진 자리. 비율을 먼저 잡아 레이아웃이 밀리지 않게 하고, 사진은 실린 뒤 드러난다.
 * 사진이 없거나 못 불러오면 같은 자리에 이름 첫 글자를 보인다
 * — 임시물이 아니라 정식 상태다 (UX 가이드 D10).
 */
export function PhotoSlot({ src, alt, ratio = 'square', radius = 'large', glyph = 'large', name }: PhotoSlotProps) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const wantPhoto = src !== null && !failed
  // 그림이 없는 자리는 모두 이름 첫 글자 하나로 맞춘다 — 옛 벡터 그림은 세밀화 · 실사와 화법이 달라 쓰지 않는다
  // 사진이 실리기 전 · 못 불러왔을 때는 그림이 자리를 지킨다 (투명 배경 그림은 겹치므로 실리는 동안에도 감춘다)
  const showFallback = !wantPhoto || (!loaded && !isIllustration(src))

  return (
    <div className={styles.slot} data-ratio={ratio} data-radius={radius}>
      {showFallback ? (
        name ? (
          <span className={styles.initial} data-size={glyph} aria-hidden>
            {name.trim().slice(0, 1)}
          </span>
        ) : null
      ) : null}
      {wantPhoto ? (
        <img
          className={styles.photo}
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          data-loaded={loaded}
          data-fit={isIllustration(src) ? 'contain' : 'cover'}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      ) : null}
    </div>
  )
}
