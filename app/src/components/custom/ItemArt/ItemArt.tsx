import { itemKey } from './itemKey'
import styles from './ItemArt.module.css'

const urls = (found: Record<string, string>, prefix: string) =>
  Object.fromEntries(
    Object.entries(found).map(([path, url]) => [path.slice(path.lastIndexOf(prefix) + prefix.length, -'.webp'.length), url]),
  )

/** 세밀화(누끼) — 재료 그림과 이달의 식재료 그림. 화법이 하나다 */
const items = urls(
  import.meta.glob<string>('../../../assets/items/item-*.webp', { eager: true, query: '?url', import: 'default' }),
  'item-',
)
const photos = urls(
  import.meta.glob<string>('../../../assets/photos/ingredient-*.webp', { eager: true, query: '?url', import: 'default' }),
  'ingredient-',
)

/** 재료 이름의 그림 주소 — 없으면 undefined (엉뚱한 그림을 붙이지 않는다) */
export function itemArtSrc(name: string): string | undefined {
  const key = itemKey(name)
  return key ? (key.startsWith('photo:') ? photos[key.slice(6)] : items[key]) : undefined
}

/** 재료 한 줄의 작은 그림 — 장식이다. 재료 이름은 옆의 글이 말한다. */
export function ItemArt({ name }: { name: string; group?: string }) {
  const src = itemArtSrc(name)
  // 이름으로 그림을 찾지 못한 재료 — 엉뚱한 그림 대신 작은 점을 찍는다
  if (!src) return <span className={styles.dot} aria-hidden />
  return (
    <span className={styles.tile}>
      <img className={styles.art} src={src} alt="" loading="lazy" decoding="async" />
    </span>
  )
}
