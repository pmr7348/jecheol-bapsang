/**
 * 화면이 읽는 데이터의 출처를 한 곳에서 고른다.
 * scripts/fetch-data.mjs 가 구운 실제 데이터(generated.json)가 차 있으면 그것을,
 * 비어 있으면 임시(가) 데이터를 쓴다 — Docs/tentative-data.md T06 · T07 · T14.
 * 데이터는 처음 필요할 때 한 번만 불러온다 (실제 데이터가 커서 첫 화면 묶음에 싣지 않는다).
 */
import type { Ingredient, IngredientTip, Recipe } from './types'

export interface Dataset {
  ingredients: Ingredient[]
  recipes: Recipe[]
  /** 출처 표기 — 실제 데이터를 쓸 때만 화면 아래에 적는다 */
  source: { name: string; date: string } | null
}

/** 생성 그림 — src/assets/photos/ingredient-<id>.png · recipe-<id>.png 가 있으면 그 항목의 사진이 된다 */
const drawn = import.meta.glob('../assets/photos/*.{png,webp,jpg,jpeg}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

const drawnById = new Map(
  Object.entries(drawn).map(([path, url]) => [path.slice(path.lastIndexOf('/') + 1).replace(/\.[a-z]+$/, ''), url]),
)
// 식재료 그림(투명 배경 세밀화)만 「그림」이다 — 요리 사진은 칸을 가득 채운다
const drawnUrls = new Set([...drawnById].filter(([name]) => name.startsWith('ingredient-')).map(([, url]) => url))

/** 투명 배경 그림인지 — 사진(가득 채움)과 달리 칸 안에 여백을 두고 온전히 보인다 */
export function isIllustration(src: string | null): boolean {
  return src !== null && drawnUrls.has(src)
}

function withDrawn<T extends { id: string; photo: string | null }>(prefix: string, items: T[]): T[] {
  return items.map((item) => ({ ...item, photo: drawnById.get(`${prefix}-${item.id}`) ?? item.photo }))
}

/**
 * 출처의 사진 주소(nics.go.kr)는 서버가 500 을 돌려준다 (2026-11-14 확인 · Docs/tentative-data.md).
 * 실리지 않을 사진을 「있는 것」으로 치면 빈 큰 카드 · 빈 액자가 생기므로 만든 그림이 있는 항목만 사진이 있는 것으로 본다.
 */
const noDeadPhoto = <T extends { photo: string | null }>(item: T): T => ({ ...item, photo: null })

async function build(): Promise<Dataset> {
  const real = (await import('./generated.json')).default as unknown as {
    source: string
    fetchedAt: string
    ingredients: Ingredient[]
    recipes: Recipe[]
  }
  const { ingredientNote, recipeIntro, realIngredientIntro, realRecipeIntro } = await import('./descriptions')
  const { ingredientReason, ownReason } = await import('./reasons')
  // 레시피 소개 글 — 11월은 descriptions.ts, 나머지 달은 recipeIntros.json (2026-11-15 · 재료와 만드는 법에 적힌 것만 옮겨 썼다)
  const moreIntro = (await import('./recipeIntros.json')).default as Record<string, string>
  // 식재료 소개 글 — 11월은 descriptions.ts, 나머지는 ingredientIntros.json (2026-11-15 · 출처의 먹는 법과 앱 안 레시피를 근거로 썼다)
  const moreIngredientIntro = (await import('./ingredientIntros.json')).default as Record<string, string>

  if (real.ingredients.length > 0) {
    return {
      // 소개 문장 — 써 둔 것(가)만 쓴다. 출처에서 기계로 뽑은 문장은 토막 나거나 씻는 법 · 건강 주장이 섞여 화면에 쓰지 않는다 (W9 검수)
      ingredients: withDrawn('ingredient', real.ingredients.map(noDeadPhoto)).map((item) => ({
        ...item,
        intro: realIngredientIntro[item.id] ?? moreIngredientIntro[item.id],
        why: ingredientReason[item.id] ?? ownReason[item.id],
        whyBy: ingredientReason[item.id] ? ('source' as const) : ownReason[item.id] ? ('own' as const) : undefined,
      })),
      // 음식 설명은 출처에 없다 — 써 둔 것(가)이 있는 레시피만 붙는다
      recipes: withDrawn('recipe', real.recipes.map(noDeadPhoto)).map((item) => ({ intro: realRecipeIntro[item.id] ?? moreIntro[item.id], ...item })),
      source: { name: real.source, date: real.fetchedAt },
    }
  }

  const [{ ingredients }, { recipes }] = await Promise.all([import('./ingredients'), import('./recipes')])
  return {
    ingredients: withDrawn('ingredient', ingredients).map((item) => {
      const note = ingredientNote[item.id]
      const tips: IngredientTip[] = note
        ? [
            { title: '고르는 법', lines: [note.buyTip] },
            { title: '보관하는 법', lines: [note.storeTip] },
          ]
        : []
      return { intro: note?.intro, tips, ...item }
    }),
    recipes: withDrawn('recipe', recipes).map((item) => ({ intro: recipeIntro[item.id], ...item })),
    source: null,
  }
}

let loading: Promise<Dataset> | null = null

export function loadData(): Promise<Dataset> {
  loading ??= build()
  return loading
}
