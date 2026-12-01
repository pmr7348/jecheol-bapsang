// 한 화면만 찍는다 — node scripts/shot.mjs <경로> <파일 이름> [steps]
// steps 를 주면 「만드는 법」 부분만 찍는다. 결과: _workspace/outputs/common/<파일 이름>.png
import { chromium } from 'playwright'
import { resolve } from 'node:path'

const [path, name, only] = process.argv.slice(2)
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, reducedMotion: 'reduce' })
await page.goto('http://localhost:5173/' + path, { waitUntil: 'networkidle' })
await page.waitForTimeout(600)
const file = resolve(import.meta.dirname, '../../_workspace/outputs/common', `${name}.png`)
if (only === 'steps') await page.locator('section[aria-labelledby="recipe-steps"]').screenshot({ path: file })
else await page.screenshot({ path: file, fullPage: true })
await browser.close()
console.log(file)
