// W8 — 정지 캡처로 안 보이는 것: 눌림 · 포커스 · 움직임(시작/중간/끝) · 움직임 줄이기 · 데스크톱 폭.
// 개발 서버(5173)가 떠 있어야 한다.  node scripts/capture-states.mjs
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { chromium } from 'playwright'

const base = 'http://localhost:5173'
const out = resolve(import.meta.dirname, '../../_workspace/outputs/states')
mkdirSync(out, { recursive: true })
const browser = await chromium.launch()
const shot = (page, name) => page.screenshot({ path: resolve(out, `${name}.png`) })
const mobile = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 }

async function open(context, path) {
  const page = await context.newPage()
  await page.goto(base + path, { waitUntil: 'networkidle' })
  await page.waitForTimeout(600)
  return page
}

/** 누른 채로 찍는다 (마우스를 떼지 않는다) */
async function pressed(page, locator, name) {
  const box = await locator.boundingBox()
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.down()
  await page.waitForTimeout(250)
  await shot(page, name)
  // 누른 자리 밖에서 떼어 누름이 실행되지 않게 한다 (화면이 넘어가지 않게)
  await page.mouse.move(2, 2)
  await page.mouse.up()
  await page.waitForTimeout(150)
}

// ── 눌림 · 포커스
{
  const context = await browser.newContext(mobile)
  let page = await open(context, '/?month=10')
  await pressed(page, page.locator('a[href^="/ingredients/"]').first(), '01-pressed-ingredient-card')
  await pressed(page, page.locator('button', { hasText: '이번 달 보기' }).first(), '02-pressed-this-month')
  await pressed(page, page.getByRole('button', { name: '다음 달' }), '03-pressed-arrow')
  await page.close()

  page = await open(context, '/ingredients/mu')
  await pressed(page, page.locator('a[href^="/recipes/"]').first(), '04-pressed-recipe-row')
  await pressed(page, page.getByRole('button', { name: '뒤로' }), '05-pressed-back')
  await pressed(page, page.getByRole('link', { name: '제철 재료 보기' }), '06-pressed-home')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Tab')
  await shot(page, '07-focus-home')
  await page.close()

  page = await open(context, '/?month=11')
  await page.getByRole('button', { name: /달 고르기/ }).click()
  await page.waitForTimeout(500)
  await page.keyboard.press('Tab')
  await shot(page, '08-focus-month-cell')
  await page.close()

  page = await open(context, '/recipes/mu-saengchae')
  await pressed(page, page.getByRole('link', { name: '무 레시피' }), '09-pressed-ingredient-pill')
  await page.close()
  await context.close()
}

// ── 움직임: 시작 · 중간 · 끝
{
  const context = await browser.newContext(mobile)
  let page = await open(context, '/?month=11')
  await page.getByRole('button', { name: '다음 달' }).click()
  await page.waitForTimeout(40)
  await shot(page, '10-motion-month-next-start')
  await page.waitForTimeout(110)
  await shot(page, '11-motion-month-next-mid')
  await page.waitForTimeout(600)
  await shot(page, '12-motion-month-next-end')

  await page.getByRole('button', { name: /달 고르기/ }).click()
  await page.waitForTimeout(40)
  await shot(page, '13-motion-panel-start')
  await page.waitForTimeout(90)
  await shot(page, '14-motion-panel-mid')
  await page.waitForTimeout(500)
  await shot(page, '15-motion-panel-end')
  await page.keyboard.press('Escape')

  await page.locator('a[href^="/ingredients/"]').first().click()
  await page.waitForTimeout(60)
  await shot(page, '16-motion-enter-start')
  await page.waitForTimeout(120)
  await shot(page, '17-motion-enter-mid')
  await page.waitForTimeout(600)
  await shot(page, '18-motion-enter-end')

  await page.goBack()
  await page.waitForTimeout(700)
  await shot(page, '19-back-keeps-month')
  await page.close()

  page = await open(context, '/recipes/mu-saengchae')
  await page.mouse.wheel(0, 520)
  await page.waitForTimeout(60)
  await shot(page, '20-motion-bar-title-start')
  await page.waitForTimeout(500)
  await shot(page, '21-motion-bar-title-end')
  await page.close()
  await context.close()
}

// ── 움직임 줄이기
{
  const context = await browser.newContext({ ...mobile, reducedMotion: 'reduce' })
  const page = await open(context, '/?month=11')
  await page.getByRole('button', { name: '다음 달' }).click()
  await page.waitForTimeout(60)
  await shot(page, '22-reduced-month-next')
  await page.getByRole('button', { name: /달 고르기/ }).click()
  await page.waitForTimeout(60)
  await shot(page, '23-reduced-panel')
  await page.keyboard.press('Escape')
  await pressed(page, page.locator('a[href^="/ingredients/"]').first(), '24-reduced-pressed-card')
  await page.close()
  await context.close()
}

// ── 데스크톱 폭 — 가운데 놓인 모바일 폭이 깨지지 않는지
{
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } })
  for (const [name, path] of [['25-desktop-main', '/?month=11'], ['26-desktop-recipe', '/recipes/sogogi-mutguk']]) {
    const page = await open(context, path)
    await shot(page, name)
    await page.close()
  }
  await context.close()
}

await browser.close()
console.log('상태 · 움직임 캡처 26장')
