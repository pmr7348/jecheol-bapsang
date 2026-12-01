// W8 자가 시각검수용 캡처. 개발 서버(5173)가 떠 있어야 한다.
//   node scripts/capture.mjs            → 390 폭
//   node scripts/capture.mjs 360        → 360 폭 (파일 이름 끝에 -360)
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { chromium } from 'playwright'

const width = Number(process.argv[2] ?? 390)
const suffix = width === 390 ? '' : `-${width}`
const base = 'http://localhost:5173'
const out = resolve(import.meta.dirname, '../../_workspace/outputs')

/** [폴더, 파일 이름, 주소, 찍기 전에 할 일] */
const shots = [
  // 실제 데이터(공공데이터) 기준 주소 — id 는 scripts/fetch-data.mjs 가 구운 generated.json 의 것
  ['main', '01-default', '/?month=11'],
  ['main', '00-full', '/?month=11', null, true],
  ['main', '02-scrolled', '/?month=11', async (page) => page.mouse.wheel(0, 600)],
  ['main', '04-other-month', '/?month=4'],
  ['main', '07-loading', '/?month=11&state=loading'],
  ['main', '08-error', '/?month=11&state=error'],
  ['main', '06-empty', '/?month=11&state=empty'],
  ['main', '09-month-picked', '/?month=11', async (page) => page.getByRole('button', { name: '3월' }).click()],
  ['ingredient', '01-default', '/ingredients/138'],
  ['ingredient', '02-tips-open', '/ingredients/138', async (page) => page.getByRole('button', { name: '더 보기' }).click(), true],
  ['ingredient', '03-initial', '/ingredients/142'],
  ['ingredient', '04-full', '/ingredients/139', null, true],
  ['ingredient', '05-loading', '/ingredients/138?state=loading'],
  ['ingredient', '06-error', '/ingredients/138?state=error'],
  ['ingredient', '07-not-found', '/ingredients/nothing'],
  ['recipe', '01-default', '/recipes/526'],
  ['recipe', '02-full', '/recipes/526', null, true],
  ['recipe', '03-scrolled', '/recipes/526', async (page) => page.mouse.wheel(0, 1500)],
  ['recipe', '06-step-sheet', '/recipes/526', async (page) => {
    await page.getByRole('button', { name: '5단계 크게 보기' }).click()
    await page.waitForTimeout(900)
  }],
  ['recipe', '08-longest-name', '/recipes/240', null, true],
  ['recipe', '09-most-items', '/recipes/131', null, true],
  ['recipe', '04-loading', '/recipes/526?state=loading'],
  ['recipe', '05-not-found', '/recipes/nothing'],
  ['common', '01-not-found', '/nothing/here'],
]

const browser = await chromium.launch()
const context = await browser.newContext({
  viewport: { width, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
})
const problems = []

for (const [folder, name, path, before, fullPage] of shots) {
  const page = await context.newPage()
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(`${path}: ${message.text()}`)
  })
  page.on('pageerror', (error) => problems.push(`${path}: ${error.message}`))
  await page.goto(base + path, { waitUntil: 'networkidle' })
  if (before) await before(page)
  await page.waitForTimeout(1200)
  mkdirSync(resolve(out, folder), { recursive: true })
  if (fullPage) {
    // 아래쪽 사진은 보일 때 실린다(lazy) — 끝까지 한 번 내렸다가 돌아와서 찍는다
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += 600) {
        window.scrollTo(0, y)
        await new Promise((done) => setTimeout(done, 120))
      }
      window.scrollTo(0, 0)
    })
    await page.waitForTimeout(600)
  }
  await page.screenshot({ path: resolve(out, folder, `${name}${suffix}.png`), fullPage: Boolean(fullPage) })
  // 가로로 넘치는 것이 있는지
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  if (overflow > 0) problems.push(`${path}: 가로 넘침 ${overflow}px`)
  await page.close()
}

await browser.close()
console.log(`캡처 ${shots.length}장 (${width}px)`)
console.log(problems.length ? `문제 ${problems.length}건\n` + [...new Set(problems)].join('\n') : '콘솔 오류 · 가로 넘침 없음')
