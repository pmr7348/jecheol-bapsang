/**
 * 공통 데이터 형 — PRD 8장. 화면은 이 형과 api.ts 만 읽는다.
 * 사진이 아직 없는 항목은 photo 가 null 이다 (Docs/asset-inventory.md).
 */
export type Month = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12

/** 식재료 — PRD 8장: 식재료명, 사진, 소개하는 달. 월당 최대 11개 (출처 목록 그대로) */
export interface Ingredient {
  id: string
  name: string
  /** 「이달의 식재료」로 소개된 달 */
  months: Month[]
  photo: string | null
  /** 어떤 재료인지 한두 문장 */
  intro?: string
  /** 이 달에 소개하는 이유 — 출처에 철 · 수확 시기가 적힌 재료만 (data/reasons.ts) */
  why?: string
  /** 그 이유를 누가 썼는지 — 출처 자료에서 옮겼으면 'source', 제철밥상이 덧붙였으면 'own' */
  whyBy?: 'source' | 'own'
  /** 고르는 법 · 보관하는 법 · 손질하는 법 */
  tips?: IngredientTip[]
}

export interface IngredientTip {
  title: string
  lines: string[]
}

/** 레시피 내용의 재료 한 줄 — (가) 구성. Docs/tentative-data.md T07 */
export interface RecipeItem {
  name: string
  /** 양. 표기는 Docs/ux-writing-guide.md 7-3 (예: "300 g", "1큰술") */
  amount: string
  /** 묶음 이름 — 「주재료」 · 「양념」 (실제 데이터에만 있다) */
  group?: string
}

/** 레시피 내용의 만드는 법 한 단계 — PRD 4장 「레시피 내용 (사진 포함)」 */
export interface RecipeStep {
  text: string
  /** 그 단계의 도움말 — 출처 글의 「TIP.」 뒤 문장 (있는 단계만) */
  tip?: string
  photo: string | null
  /** 동작 — 비우면 글에서 읽는다 (data/stepInfo.ts). 글로 틀리게 읽히는 단계만 직접 적는다 */
  action?: import('./stepInfo').StepAction
}

/** 레시피 — PRD 8장: 레시피명, 사진, 칼로리, 내용, 연결 식재료. 식재료당 최대 5개 */
export interface Recipe {
  id: string
  /** 연결 식재료 */
  ingredientId: string
  name: string
  photo: string | null
  /** 어떤 음식인지 한두 문장 — 맛 · 식감 · 쓰임 (효능을 말하지 않는다) */
  intro?: string
  /** 칼로리 (kcal). (가) 예시 값 — 공개 전 교체. Docs/tentative-data.md T04 · T07 */
  /** 출처에 칼로리가 없는 레시피는 null — 지어내지 않고 「정보 없음」으로 보인다 */
  kcal: number | null
  /** 몇 인분 기준의 재료인지 — 「2인분」 (출처에 적힌 레시피만) */
  servings?: string
  items: RecipeItem[]
  steps: RecipeStep[]
}
