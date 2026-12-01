// 소개 영상 2판 녹화 — node promo-video/scripts/record.mjs
// film/index.html 을 1080×1920 으로 열어 시간표대로 장면을 넘기고, 휴대폰 틀 안의 실제 앱(http://localhost:5173)을 눌러 가며
// 화면을 한 장씩 받아 frames/ 에 쌓는다. 낱장은 scripts/encode.py 가 MP4 로 묶는다.
// 앱 로컬 서버가 켜져 있어야 한다 (app 에서 npm run dev -- --port 5173).
import { createRequire } from 'node:module'
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = resolve(import.meta.dirname, '..')
const { chromium } = createRequire(resolve(root, '../app/package.json'))('playwright')
const APP = 'http://localhost:5173'
const frames = resolve(root, 'frames')
rmSync(frames, { recursive: true, force: true })
mkdirSync(frames, { recursive: true })

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 })
await page.goto(pathToFileURL(resolve(root, 'film/index.html')).href)
await page.evaluate(() => document.fonts.ready)
// 영상에 쓰는 글꼴 · 그림을 미리 받아 둔다 — 빠른 컷에서 빈 그림이 찍히지 않게
await page.evaluate(async () => {
  await Promise.all(['Gowun Batang', 'Nanum Pen Script', 'Noto Sans KR'].map((name) => document.fonts.load(`700 40px "${name}"`, '제철밥상 열두 달 11')))
  const urls = [...document.querySelectorAll('img')].map((img) => img.getAttribute('src')).filter(Boolean)
  for (const id of ['13', '20', '27', '47', '53', '66', '82', '81', '106', '107', '138', '144']) urls.push(`assets/hero-${id}.webp`)
  for (const key of ['cut-julienne', 'cut-dice', 'drain', 'toss', 'stirfry', 'pancook']) urls.push(`assets/step-${key}.webp`)
  for (const id of window.WALL.flat()) urls.push(`assets/ing/${id}.webp`)
  await Promise.all(urls.map((url) => new Promise((done) => { const img = new Image(); img.onload = img.onerror = done; img.src = url })))
})
await page.evaluate((url) => window.film.load(url), APP + '/')
const app = page.frameLocator('#app')
await app.locator('a[href^="/ingredients/"]').first().waitFor({ state: 'attached' })
// 앱의 「화면에 들어오면 드러나기」는 녹화 환경에서 늦게 걸려 빈 화면이 찍힌다 — 영상에서는 처음부터 보이게 둔다
await page.frames().find((item) => item.url().startsWith(APP)).addStyleTag({
  content: '[data-reveal]{opacity:1!important;translate:none!important;transition:none!important}',
})
await page.waitForTimeout(1500)

// ── 화면 받기 (CDP screencast) ──────────────────────────────
const cdp = await page.context().newCDPSession(page)
const index = []
let count = 0
cdp.on('Page.screencastFrame', async (frame) => {
  const name = `f${String(count++).padStart(5, '0')}.jpg`
  writeFileSync(resolve(frames, name), Buffer.from(frame.data, 'base64'))
  index.push({ file: name, at: frame.metadata.timestamp })
  await cdp.send('Page.screencastFrameAck', { sessionId: frame.sessionId }).catch(() => {})
})

// ── 도구 ────────────────────────────────────────────────────
const wait = (ms) => page.waitForTimeout(ms)
const film = (method, ...args) => page.evaluate(([name, list]) => window.film[name](...list), [method, args])
const frame = () => page.frames().find((item) => item.url().startsWith(APP))
/** 카메라 기본 자리 — 휴대폰을 오른쪽으로 밀어 두고 왼쪽에 세로쓰기 문구를 세운다 */
const BASE = [2.02, 262, 150]
let camera = BASE

async function scrollTo(top, ms) {
  await frame().evaluate(
    ([target, duration]) =>
      new Promise((done) => {
        const from = window.scrollY
        const to = Math.min(target, document.documentElement.scrollHeight - window.innerHeight)
        const start = performance.now()
        const step = (now) => {
          const t = Math.min(1, (now - start) / duration)
          const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
          window.scrollTo(0, from + (to - from) * eased)
          if (t < 1) requestAnimationFrame(step)
          else done()
        }
        requestAnimationFrame(step)
      }),
    [top, ms],
  )
}
async function scrollToElement(locator, ms, offset = 250) {
  const top = await locator.evaluate((element, gap) => element.getBoundingClientRect().top + window.scrollY - gap, offset)
  await scrollTo(Math.max(0, top), ms)
}
/** 앱 안 요소의 자리(앱 화면 좌표) */
const rectOf = (locator) => locator.evaluate((element) => { const box = element.getBoundingClientRect(); return [box.left, box.top, box.width, box.height] })
/** 앱 화면 좌표 → 영상 화면 좌표 (지금 카메라 기준) */
const toStage = ([x, y, w, h], [scale, tx, ty] = camera) => [tx + x * scale, ty + y * scale, w * scale, h * scale]

async function cam(next, ms = 1000) {
  camera = next
  await film('cam', ...next, ms)
  await wait(ms)
}
/** 그 요소가 영상 화면의 (cx, cy)에 오도록 scale 배로 다가간다 */
async function zoomOn(locator, scale, cx = 540, cy = 860, ms = 1000) {
  const [x, y, w, h] = await rectOf(locator)
  await cam([scale, cx - (x + w / 2) * scale, cy - (y + h / 2) * scale], ms)
}
async function ringOn(locator, pad = 26) {
  const [x, y, w, h] = toStage(await rectOf(locator))
  await film('ring', x - pad, y - pad, w + pad * 2, h + pad * 2)
}
async function tap(locator) {
  // 가로로 넘기는 줄(열두 달) 안의 요소는 그 줄만 옮겨 가운데로
  await locator.evaluate((element) => {
    for (let parent = element.parentElement; parent; parent = parent.parentElement) {
      if (parent.scrollWidth > parent.clientWidth + 4 && parent !== document.documentElement && parent !== document.body) {
        parent.scrollLeft = element.offsetLeft - (parent.clientWidth - element.offsetWidth) / 2
        break
      }
    }
  })
  await wait(200)
  const [x, y, w, h] = toStage(await rectOf(locator))
  await film('tap', x + w / 2, y + h / 2)
  await wait(380)
  await locator.evaluate((element) => element.click())
}

// ── 시간표 ──────────────────────────────────────────────────
await film('cam', ...BASE, 0)
await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, everyNthFrame: 1 })
const began = Date.now()
const mark = (label) => console.log(((Date.now() - began) / 1000).toFixed(1).padStart(5), label)

mark('1 콜드 오픈 — 11월의 무는, 달다')
await film('scene', 'cold')
await wait(3500)

mark('2 열두 달 질주')
await film('scene', 'year')
await film('year', 470)

mark('3 이름')
await film('scene', 'title')
await wait(2500)

mark('4 앱 — 달을 고르면')
// 휴대폰이 아래에서 올라온다
await film('cam', BASE[0], BASE[1], 2000, 0)
await film('scene', 'app')
await film('cam', ...BASE, 800)
await film('say', '달을 |고르면|', '하나')
await wait(1100)
await ringOn(app.locator('nav[aria-label="달 고르기"]'), 14)
await wait(900)
await film('clear')
await tap(app.getByRole('button', { name: /^12월/ }))
await wait(1200)
await tap(app.getByRole('button', { name: /^11월/ }))
await wait(900)

mark('  재료가 나오고')
await film('say', '재료가 |나오고|', '둘')
await scrollTo(430, 1500)
await scrollToElement(app.locator('a[href="/ingredients/138"]'), 500, 330)
await wait(250)
await tap(app.locator('a[href="/ingredients/138"]'))
await wait(900)

mark('  이유가 적혀 있다')
await film('hush')
const why = app.locator('p[class*="_why_"]').first()
await zoomOn(why, 2.75, 540, 700, 900)
await ringOn(why, 30)
await film('memo', '왜 11월인지, 출처까지!', 230, 1250)
await wait(2300)
await film('clear')
await cam(BASE, 800)

mark('  레시피는 다섯 개')
await film('say', '레시피 |다섯|', '셋')
await scrollTo(330, 1000)
await wait(900)
await tap(app.locator('a[href="/recipes/526"]'))
await wait(1300)

mark('  재료도 그림으로')
await film('say', '재료도 |그림|', '넷')
await scrollToElement(app.locator('#recipe-items'), 1100, 70)
await zoomOn(app.locator('section[aria-labelledby="recipe-items"]'), 2.28, 632, 1300, 900)
await scrollTo((await frame().evaluate(() => window.scrollY)) + 170, 1300)
await wait(300)
await cam(BASE, 700)

mark('  순서도 그림으로')
await film('say', '순서도 |그림|', '다섯')
await scrollToElement(app.locator('#recipe-steps'), 900, 30)
await scrollTo((await frame().evaluate(() => window.scrollY)) + 300, 2000)
await wait(300)

mark('5 그림 문장')
await film('scene', 'verbs')
await film('verbs', 820)
await wait(2300)

mark('6 일 년 벽')
await film('scene', 'wall')
await film('wall')
await wait(3300)

mark('7 끝')
await film('scene', 'end')
await wait(6000)
mark('끝')

await cdp.send('Page.stopScreencast')
await wait(300)
writeFileSync(resolve(frames, 'index.json'), JSON.stringify(index))
console.log(`낱장 ${index.length}장 · ${(index.at(-1).at - index[0].at).toFixed(1)}초`)
await browser.close()
