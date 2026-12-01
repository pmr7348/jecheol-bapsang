// 식재료 그림 14종을 한눈에 보는 캡처 (10 · 11 · 12월 메인 전체). 개발 서버(5173)가 떠 있어야 한다.
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { chromium } from 'playwright'

const out = resolve(import.meta.dirname, '../../_workspace/outputs/art')
mkdirSync(out, { recursive: true })
const browser = await chromium.launch()
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 })
for (const month of [10, 11, 12]) {
  const page = await context.newPage()
  await page.goto(`http://localhost:5173/?month=${month}`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(500)
  await page.screenshot({ path: resolve(out, `month-${month}.png`), fullPage: true })
  await page.close()
}
await browser.close()
console.log('art 캡처 3장')
