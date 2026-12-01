// 소개 영상 녹화 — node promo-video/scripts/record.mjs
// v1/film-v1.html 을 1080×1920 으로 열어 시간표대로 장면을 넘기고, 휴대폰 틀 안의 실제 앱(http://localhost:5173)을 눌러 가며
// 화면을 한 장씩 받아 frames/ 에 쌓는다. 낱장은 scripts/encode.py 가 MP4 로 묶는다.
// 앱 로컬 서버가 켜져 있어야 한다 (app 에서 npm run dev -- --port 5173).
import { createRequire } from 'node:module'
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = resolve(import.meta.dirname, '..')
// Playwright 는 앱 폴더에 깔린 것을 쓴다
const { chromium } = createRequire(resolve(root, '../app/package.json'))('playwright')
const APP = 'http://localhost:5173'
const frames = resolve(root, 'frames')
rmSync(frames, { recursive: true, force: true })
mkdirSync(frames, { recursive: true })

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 })
await page.goto(pathToFileURL(resolve(root, 'v1/film-v1.html')).href)
await page.evaluate(() => document.fonts.ready)
// 앱을 미리 실어 둔다 — 장면이 열릴 때 바로 보이게
await page.evaluate((url) => window.film.load(url), APP + '/')
const app = page.frameLocator('#app')
await app.locator('a[href^="/ingredients/"]').first().waitFor({ state: 'attached' })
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
const scene = (name) => page.evaluate((value) => window.film.scene(value), name)
const caption = (no, main, sub = '') => page.evaluate(([a, b, c]) => window.film.caption(a, b, c), [no, main, sub])
const frame = () => page.frames().find((item) => item.url().startsWith(APP))

/** 앱 안에서 부드럽게 스크롤한다 (끝까지 가면 거기서 멈춘다) */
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

/** 그 요소가 화면 가운데쯤 오도록 스크롤한다 */
async function scrollToElement(locator, ms, offset = 250) {
  const top = await locator.evaluate((element, gap) => element.getBoundingClientRect().top + window.scrollY - gap, offset)
  await scrollTo(Math.max(0, top), ms)
}

/**
 * 누르는 자리를 보여 주고 누른다.
 * 휴대폰 틀을 확대해 두어서 Playwright 의 좌표 누름은 자리가 어긋난다 — 자리는 직접 셈하고, 누름은 요소에 바로 보낸다.
 */
async function tap(locator) {
  // 가로로 넘기는 줄(열두 달) 안의 요소는 그 줄만 옮겨 가운데로 — scrollIntoView 는 바깥 영상 화면까지 밀어 버린다
  await locator.evaluate((element) => {
    for (let parent = element.parentElement; parent; parent = parent.parentElement) {
      if (parent.scrollWidth > parent.clientWidth + 4 && parent !== document.documentElement && parent !== document.body) {
        parent.scrollLeft = element.offsetLeft - (parent.clientWidth - element.offsetWidth) / 2
        break
      }
    }
  })
  await wait(250)
  const inner = await locator.evaluate((element) => {
    const box = element.getBoundingClientRect()
    return [box.left + box.width / 2, box.top + box.height / 2]
  })
  const outer = await page.locator('#app').evaluate((element) => {
    const box = element.getBoundingClientRect()
    return [box.left, box.top, box.width / element.offsetWidth]
  })
  await page.evaluate(([x, y]) => window.film.tap(x, y), [outer[0] + inner[0] * outer[2], outer[1] + inner[1] * outer[2]])
  await wait(420)
  await locator.evaluate((element) => element.click())
}

// ── 시간표 ──────────────────────────────────────────────────
await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, everyNthFrame: 1 })
const began = Date.now()
const mark = (label) => console.log(((Date.now() - began) / 1000).toFixed(1).padStart(5), label)

mark('1 물음')
await scene('hook1')
await wait(2600)
await scene('hook2')
await wait(2700)

mark('2 이름')
await scene('title')
await wait(3700)

mark('3 메인')
await scene('app')
await caption('하나', '달마다, <em>이달의 식재료</em>', '농촌진흥청이 달마다 소개하는 식재료예요')
await wait(2300)
await scrollTo(560, 2400)
await wait(500)
await scrollTo(0, 900)
await caption('하나', '열두 달 · 식재료 <em>123가지</em>', '달을 누르면 바로 바뀌어요')
await wait(500)
await tap(app.getByRole('button', { name: /^12월/ }))
await wait(1700)
await tap(app.getByRole('button', { name: /^3월/ }))
await wait(1700)
await tap(app.getByRole('button', { name: /^11월/ }))
await wait(1500)

mark('4 식재료')
await scrollToElement(app.locator('a[href="/ingredients/138"]'), 900, 330)
await wait(300)
await tap(app.locator('a[href="/ingredients/138"]'))
await caption('둘', '왜 이 달인지, <em>이유도 함께</em>', '고르는 법 · 보관하는 법도 볼 수 있어요')
await wait(3400)
await caption('둘', '재료마다 <em>레시피와 칼로리</em>', '식재료 하나에 레시피 최대 5개')
await scrollTo(330, 1500)
await wait(1700)

mark('5 레시피')
await tap(app.locator('a[href="/recipes/526"]'))
await caption('셋', '재료는 <em>그림으로 한눈에</em>', '쇠고기무나물')
await wait(1900)
await scrollToElement(app.locator('#recipe-items, [aria-labelledby="recipe-items"]').first(), 1500, 90).catch(() => scrollTo(520, 1500))
await wait(1500)
await caption('셋', '만드는 법은 <em>단계마다 그림으로</em>', '글을 다 읽지 않아도 무엇을 하는지 보여요')
await scrollToElement(app.locator('#recipe-steps'), 1700, 30)
await wait(900)
await scrollTo((await frame().evaluate(() => window.scrollY)) + 300, 2600)
await wait(700)
await caption('셋', '요리할 땐 <em>한 단계씩 크게</em>', '이전 · 다음으로 넘겨 가며 봐요')
await scrollToElement(app.locator('#recipe-steps'), 900, 30)
await wait(300)
await tap(app.locator('section[aria-labelledby="recipe-steps"] button').filter({ hasText: '크게 보기' }).first())
await wait(1900)
await tap(app.locator('button').filter({ hasText: /^다음$/ }).last())
await wait(1500)
await tap(app.locator('button').filter({ hasText: /^다음$/ }).last())
await wait(1700)

mark('6 사진 흐름')
await scene('montage')
await wait(4800)

mark('7 끝')
await scene('end')
await wait(5200)
mark('끝')

await cdp.send('Page.stopScreencast')
await wait(300)
writeFileSync(resolve(frames, 'index.json'), JSON.stringify(index))
console.log(`낱장 ${index.length}장 · ${(index.at(-1).at - index[0].at).toFixed(1)}초`)
await browser.close()
