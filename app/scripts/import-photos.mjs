// assets/3d-image-gpt/ 의 생성 그림을 앱으로 복사한다 (원본은 그대로 둔다).
//   node scripts/import-photos.mjs
// 파일 이름 규칙: ingredient-<id>.png · recipe-<id>.png (png · webp · jpg) — assets/3d-image-gpt/prompts.md
import { copyFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'

const from = resolve(import.meta.dirname, '../../assets/3d-image-gpt')
const to = resolve(import.meta.dirname, '../src/assets/photos')
mkdirSync(to, { recursive: true })

const files = existsSync(from) ? readdirSync(from).filter((name) => /^(ingredient|recipe)-[a-z0-9-]+\.(png|webp|jpe?g)$/i.test(name)) : []
for (const name of files) copyFileSync(resolve(from, name), resolve(to, name.toLowerCase()))

const skipped = existsSync(from)
  ? readdirSync(from).filter((name) => /\.(png|webp|jpe?g)$/i.test(name) && !files.includes(name))
  : []
console.log(`그림 ${files.length}장을 app/src/assets/photos/ 로 복사했어요.`)
if (skipped.length) console.log(`이름이 규칙과 달라 건너뛴 파일: ${skipped.join(', ')}`)
