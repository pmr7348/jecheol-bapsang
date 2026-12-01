// 공공데이터포털 「농촌진흥청 국립식량과학원_농식품 이달의 식재료 목록정보」(15168024)를 받아
// app/src/data/generated.json 으로 굽는다. 화면은 이 파일이 차 있으면 이것을, 비어 있으면 임시 데이터를 읽는다.
//
//   1) 인증키(Decoding 키)를 app/.env.local 에 한 줄로:  DATA_GO_KR_KEY=발급받은키
//   2) node scripts/fetch-data.mjs          (12달 전부)
//      node scripts/fetch-data.mjs 11       (11월만)
//      node scripts/fetch-data.mjs --clear  (generated.json 을 비워 임시 데이터로 돌아간다)
//
// 응답 원문은 scripts/.raw/ 에 남고 다음 실행 때 다시 쓴다 (하루 호출 한도를 아낀다 · git 에 올리지 않는다).
// 키는 이 파일 · 결과물 어디에도 적지 않는다.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const outFile = resolve(root, 'src/data/generated.json')
const BASE = 'https://apis.data.go.kr/1390803/allbaroFoodMonth'
const MAX_INGREDIENTS = 11 // 출처 목록을 자르지 않는다 (가장 많은 달이 11개) — 2026-11-15 디자이너 님 결정. PRD 4장의 「최대 10개」를 고침
const MAX_RECIPES = 5 // PRD 4장 — 식재료당 최대 5개
const GAP = 350 // 초당 요청 제한(오류 23)을 피하는 간격 (ms)

if (process.argv.includes('--clear')) {
  writeFileSync(outFile, JSON.stringify({ source: '', fetchedAt: '', ingredients: [], recipes: [] }, null, 2) + '\n')
  console.log('generated.json 을 비웠어요. 화면은 임시 데이터를 읽어요.')
  process.exit(0)
}

function readKey() {
  if (process.env.DATA_GO_KR_KEY) return process.env.DATA_GO_KR_KEY
  const file = resolve(root, '.env.local')
  if (!existsSync(file)) return null
  const line = readFileSync(file, 'utf8').split(/\r?\n/).find((row) => row.startsWith('DATA_GO_KR_KEY='))
  return line ? line.slice('DATA_GO_KR_KEY='.length).trim().replace(/^["']|["']$/g, '') : null
}

const key = readKey()
if (!key) {
  console.error('인증키가 없어요. app/.env.local 에 DATA_GO_KR_KEY=발급받은키 를 넣어 주세요.')
  process.exit(1)
}

const rawDir = resolve(root, 'scripts/.raw')
mkdirSync(rawDir, { recursive: true })
const wait = (ms) => new Promise((done) => setTimeout(done, ms))
let calls = 0

function bodyOf(text) {
  try {
    const json = JSON.parse(text)
    const top = json.response ?? json
    const code = top.header?.resultCode
    if (!top.body || (code && !['00', '0', '200'].includes(String(code)))) return null
    return top.body
  } catch {
    return null
  }
}

/** 한 번 받은 응답은 scripts/.raw 에서 다시 읽는다. 초당 제한에 걸리면 쉬었다가 다시 부른다 */
async function call(operation, params, rawName) {
  const file = resolve(rawDir, `${rawName}.txt`)
  if (existsSync(file)) {
    const cached = bodyOf(readFileSync(file, 'utf8'))
    if (cached) return cached
  }
  const query = new URLSearchParams({ serviceKey: key, format: 'json', ...params })
  for (let attempt = 1; attempt <= 4; attempt += 1) {
    await wait(GAP * attempt)
    calls += 1
    const text = await (await fetch(`${BASE}/${operation}?${query}`)).text()
    const body = bodyOf(text)
    if (body) {
      writeFileSync(file, text)
      return body
    }
    if (!/PER_SECOND|returnReasonCode"\s*:\s*"2[23]"/.test(text) || attempt === 4) {
      writeFileSync(file, text)
      throw new Error(`${operation}: 응답을 읽지 못했어요 — scripts/.raw/${rawName}.txt 확인`)
    }
  }
  throw new Error(`${operation}: 실패`)
}

const list = (value) => (value == null ? [] : Array.isArray(value) ? value : [value])
const clean = (value) =>
  String(value ?? '')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim()

/** 쉼표로 나누되 괄호 안의 쉼표는 건드리지 않는다 — 「마늘(다진 것, 10작은술)」 */
function splitTop(text) {
  const parts = []
  let depth = 0
  let from = 0
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i]
    if (ch === '(') depth += 1
    else if (ch === ')') depth = Math.max(0, depth - 1)
    else if (ch === ',' && depth === 0) {
      parts.push(text.slice(from, i))
      from = i + 1
    }
  }
  parts.push(text.slice(from))
  return parts.map((part) => part.trim()).filter(Boolean)
}

/**
 * 재료 글 → { 몇 인분인지, 재료 줄(묶음 · 이름 · 양) }.
 * 원문 꼴: 「<2인분 기준>주재료 : 오이(1개), 양파(1/4개)  양념재료 : 소금(1/2T)」 · 「▶주재료: 잣(1컵), …」
 */
function parseItems(source) {
  let text = clean(source)
  let servings = null
  // 「<2인분 기준>」 「<6~8인분 기준>」
  const serve = text.match(/[<(［[]\s*(\d+(?:\s*~\s*\d+)?)\s*인분[^>)\]］]*[>)\]］]/)
  if (serve) {
    servings = `${serve[1].replace(/\s/g, '')}인분`
    text = text.replace(serve[0], ' ')
  }
  text = text.replace(/\*?\s*TIP\b.*$/i, ' ').replace(/[▶●■◆]/g, ' ').replace(/\s+/g, ' ').trim()

  // 「주재료 :」 「양념 :」 같은 묶음 이름 자리를 찾는다
  const label = /(^|[\s)])([가-힣](?: ?[가-힣]){1,8}(?: ?\d)?)\s*[:：]\s*/g
  const marks = [...text.matchAll(label)].map((match) => ({
    // 「양 념」처럼 글자마다 띄운 이름은 붙인다
    name: /^(?:[가-힣] )+[가-힣]$/.test(match[2].trim()) ? match[2].replace(/ /g, '') : match[2].trim(),
    at: match.index + match[1].length,
    end: match.index + match[0].length,
  }))
  const sections = []
  if (marks.length === 0) sections.push({ group: null, body: text })
  else {
    if (marks[0].at > 0) sections.push({ group: null, body: text.slice(0, marks[0].at) })
    marks.forEach((mark, index) => {
      sections.push({ group: mark.name, body: text.slice(mark.end, marks[index + 1]?.at ?? text.length) })
    })
  }

  const items = []
  for (const section of sections) {
    for (const raw of splitTop(section.body)) {
      // 끝에 붙은 따옴표 · 닫히지 않은 괄호를 정리한다 (「크랜베리(2큰술)"」 「찰떡(3큰술」)
      const part = raw.replace(/["”]+$/, '').trim()
      // 재료가 아닌 줄 — 「<700ml 기준>」 · 비율 설명(「물:양파:… = 1L:1L:…」) · 「☞」 안내
      if (/^<.*>$/.test(part) || /^[^()]*:[^()]*:.*=|☞/.test(part) || /기준>?$/.test(part)) continue
      const match =
        part.match(/^(.*?)\s*\((.*)\)\s*$/) ??
        part.match(/^(.*?)\s*\(([^()]+)$/) ??
        part.match(/^(.+?)\s+((?:약\s*)?[\d½¼¾⅓⅔][\d½¼¾⅓⅔./~]*\s*[^\s\d]*|약간|조금|적당량|적당히)$/) ??
        // 이름과 양이 붙어 있는 줄 — 「깨소금20g」 「후추약간」 「다시마 5X10cm」 「매실액·참기름 각각10g」
        part.match(/^(.*?[가-힣)])\s*((?:각각|각|약)?\s*[\d½¼¾⅓⅔][\d½¼¾⅓⅔./~xX×]*\s*[a-zA-Z가-힣]{0,4}|약간씩?|조금|적당량)$/)
      const name = (match ? match[1] : part).trim()
      if (!name) continue
      items.push({ name, amount: match ? match[2].trim() : '', ...(section.group ? { group: section.group } : {}) })
    }
  }
  return { servings, items }
}

/** 조리 방법 글 → 단계. 「1. …2. …3. …」 처럼 번호가 차례로 붙어 있다 (「1.5큰술」의 1. 은 번호가 아니다) */
function parseSteps(source) {
  const text = clean(source)
  const marks = []
  let expected = 1
  for (const match of text.matchAll(/(^|\D)(\d{1,2})\.\s*(?=\D)/g)) {
    if (Number(match[2]) !== expected) continue
    marks.push({ at: match.index + match[1].length, end: match.index + match[0].length })
    expected += 1
  }
  const parts = marks.length < 2 ? [text] : marks.map((mark, index) => text.slice(mark.end, marks[index + 1]?.at ?? text.length))
  return parts
    .map((step) => {
      // 「…조리한다.TIP. 참기름을 추가해도 좋아요.」 — 도움말은 단계 글에서 떼어 따로 싣는다
      const tip = step.match(/\s*(?:\*\s*)?(?:TIP|Tip)\s*[.:]?\s*(.+)$/)
      const body = (tip ? step.slice(0, tip.index) : step).replace(/\s*☞.*$/, '').trim()
      return { text: body, ...(tip && tip[1].trim() ? { tip: tip[1].trim() } : {}) }
    })
    .filter((step) => step.text)
}

const TITLE = { 구입요령: '고르는 법', 구입: '고르는 법', 보관법: '보관하는 법', 보관: '보관하는 법', 손질법: '손질하는 법', 손질: '손질하는 법' }
/** 품종 · 재배 이야기는 고르는 법이 아니다 */
const NOT_A_TIP = /품종|재래종|도입종|조생|만생|선발|육성|년대|Brix|자생|중국산|수입산|미국산|국내산|국산|연구 결과|나타났|인증|협회|마크|생식용|종자로|[一-鿿]/
const SKIP_BLOCK = /^(품종|재배|유래|원산지|생산|수확)/
/** 칼로리 외 영양 정보 · 효능은 화면에 올리지 않는다 (PRD 5장 · UX P9) */
const NUTRITION = /비타민|칼슘|칼륨|철분|무기질|미네랄|식이섬유|단백질|탄수화물|지방|영양|효능|효과|예방|항산화|항암|건강|다이어트|콜레스테롤|혈압|혈당|혈관|면역|노화|소화|피로|기력|회복|성분|함유|함량|풍부|기능성|플라보노이드|폴리페놀|화장품|아로마|kcal/

const sentences = (text) => text.split(/(?<=[다음함됨임])\.\s*|(?<=\.)\s+/).map((part) => part.trim()).filter(Boolean)
const withoutNutrition = (line) =>
  sentences(line)
    .filter((part) => !NUTRITION.test(part))
    .map((part) => (/[.!?]$/.test(part) ? part : part + '.'))
    .join(' ')

/** 「■ 보관법- 어둡고 … ■ 손질법- …」 · 「○ 품종특성… - …」 → [{ 제목, 줄[] }] */
function parseTips(source, fallbackTitle) {
  const tips = []
  for (const block of clean(source).split(/[■○◼★]/).map((part) => part.trim()).filter(Boolean)) {
    if (SKIP_BLOCK.test(block)) continue
    let title = fallbackTitle
    let body = block
    const head = block.match(/^([가-힣]{2,5})(?=\s|-|$)/)
    if (head && TITLE[head[1]]) {
      title = TITLE[head[1]]
      body = block.slice(head[1].length)
    }
    let lines = body
      .split(/\s+-\s*|(?<=[.)다음함됨임])\s*-\s*|^\s*-\s*/)
      .map((line) => withoutNutrition(line.trim()).replace(/,\.$/, '.'))
      .filter((line) => line.length > 6)
    // 국산 / 수입산 비교표가 한 목록으로 붙은 곳 — 「잣(중국산).」 표시부터 덩이 끝까지는 고르는 법이 아니다
    const foreign = lines.findIndex((line) => /\((중국산|수입산|수입)\)\.?$/.test(line))
    if (foreign >= 0) lines = lines.slice(0, foreign)
    // 품종 해설 · 원산지 비교 · 연구 인용 · 한자 풀이는 「고르는 법 · 보관하는 법」이 아니다
    lines = lines.filter((line) => !NOT_A_TIP.test(line))
    if (lines.length === 0) continue
    const same = tips.find((tip) => tip.title === title)
    const target = same ?? { title, lines: [] }
    // 앞머리가 같은 줄은 같은 말이다 — 먼저 나온 하나만 둔다
    for (const line of lines) if (!target.lines.some((old) => old.slice(0, 18) === line.slice(0, 18))) target.lines.push(line)
    if (!same) tips.push(target)
  }
  return tips
}

/**
 * 어떻게 먹는 재료인지 — 「섭취 방법」에서 그 재료 이름으로 시작하는 문장 하나.
 * 「단, 많이 먹으면 …」 같은 덧말 · 주의 문장이나 영양 · 효능 문장은 소개 글이 못 된다.
 * 마땅한 문장이 없으면 비워 둔다 (지어내지 않는다).
 */
function parseIntro(source, name) {
  const base = name.replace(/\(.*\)/, '').replace(/\s+/g, '')
  const lead = new RegExp('^' + [...base].join(' ?') + '[은는을를이가의]?[ ,]')
  for (const block of clean(source).split(/[■○]|\s+-\s+/).map((part) => part.trim())) {
    const first = sentences(block).find(
      (part) => part.length > 14 && part.length <= 110 && lead.test(part) && !NUTRITION.test(part) && !/주의|삼가|피하|설사|과다|금물/.test(part),
    )
    if (first) return /[.!?]$/.test(first) ? first : first + '.'
  }
  return undefined
}

const kcalOf = (value) => {
  const number = Number.parseFloat(String(value ?? '').replace(/,/g, ''))
  return Number.isFinite(number) && number > 0 ? Math.round(number) : null
}

const only = process.argv.slice(2).find((arg) => /^\d+$/.test(arg))
const months = only ? [Number(only)] : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
const ingredients = new Map()
const recipes = new Map()
const problems = []

for (const month of months) {
  let body
  try {
    body = await call('foodList', { srchMonth: String(month), srchFdmtNm: '' }, `foodList-${month}`)
  } catch (error) {
    problems.push(`${month}월 목록: ${error.message}`)
    continue
  }
  const foods = list(body.items?.item ?? body.items).slice(0, MAX_INGREDIENTS)
  console.log(`${month}월 — 식재료 ${foods.length}개`)

  for (const food of foods) {
    const id = String(food.fdmtSn)
    if (ingredients.has(id)) {
      ingredients.get(id).months.push(month)
      continue
    }
    const ingredient = { id, name: clean(food.fdmtNm), months: [month], photo: food.fdmtImgUrl || null }
    ingredients.set(id, ingredient)

    try {
      const detail = await call('foodCont', { srchFdmtSn: id }, `foodCont-${id}`)
      const intro = parseIntro(detail.ntkInfo?.ntkMthDtl, ingredient.name)
      if (intro) ingredient.intro = intro
      const tips = [
        ...parseTips(detail.stdInfo?.prchCheatDtl, '고르는 법'),
        ...parseTips(detail.stdInfo?.cstdyMthDtl, '보관하는 법'),
      ]
      if (tips.length) ingredient.tips = tips
      const linked = list(detail.connRecipeList?.recipeInfo ?? detail.connRecipeList).slice(0, MAX_RECIPES)

      for (const link of linked) {
        const recipeId = String(link.recipeSn)
        if (recipes.has(recipeId)) continue
        try {
          const recipe = await call('recipeCont', { srchRecipeSn: recipeId }, `recipeCont-${recipeId}`)
          const images = list(recipe.ckngImgList?.ckngImg ?? recipe.ckngImgList)
          const steps = parseSteps(recipe.stdInfo?.ckngMthInfo)
          const { servings, items } = parseItems(recipe.stdInfo?.matrlInfo)
          // 재료도 순서도 읽지 못한 레시피는 화면에 올리지 않는다 (빈 상세 화면이 된다)
          if (items.length === 0 || steps.length === 0) {
            problems.push(`레시피 ${recipeId} ${clean(link.recipeNm)}: 재료 ${items.length} · 단계 ${steps.length} — 뺐어요`)
            continue
          }
          recipes.set(recipeId, {
            id: recipeId,
            ingredientId: id,
            name: clean(recipe.stdInfo?.recipeNm ?? link.recipeNm),
            photo: link.recipeImgUrl || null,
            kcal: kcalOf(recipe.nutriInfo?.clri),
            ...(servings ? { servings } : {}),
            items,
            // 조리 사진은 순서대로 단계에 붙인다 (사진이 한 장 더 많으면 마지막은 완성 사진이라 쓰지 않는다)
            steps: steps.map((step, index) => ({ ...step, photo: images[index]?.ckngImgUrl || null })),
          })
        } catch (error) {
          problems.push(`레시피 ${recipeId}: ${error.message}`)
        }
      }
    } catch (error) {
      problems.push(`식재료 ${id}: ${error.message}`)
    }
  }
}

const result = {
  // 화면에 그대로 보이는 이름이다 (데이터 번호는 공공데이터포털 15168024)
  source: '농촌진흥청 ‘농식품 이달의 식재료’',
  fetchedAt: new Date().toISOString().slice(0, 10),
  ingredients: [...ingredients.values()],
  recipes: [...recipes.values()],
}

const noKcal = result.recipes.filter((recipe) => recipe.kcal === null).length
console.log(`식재료 ${result.ingredients.length}개 · 레시피 ${result.recipes.length}개 (칼로리 없음 ${noKcal}개) · 새로 부른 횟수 ${calls}`)
if (problems.length) console.log(`문제 ${problems.length}건\n` + problems.join('\n'))

if (result.ingredients.length === 0) {
  console.error('받은 식재료가 없어 generated.json 을 바꾸지 않았어요. scripts/.raw/ 의 응답을 확인해 주세요.')
  process.exit(1)
}
writeFileSync(outFile, JSON.stringify(result, null, 2) + '\n')
console.log('src/data/generated.json 을 썼어요.')
