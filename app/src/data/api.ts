/**
 * 데이터를 읽는 층. 서버가 없어 구워 둔 데이터를 읽지만, 화면은 비동기로 읽는다
 * — 로딩 · 오류 · 비어 있음 상태를 실제로 거치게 하기 위해서다 (harness/workflow.md 0-3).
 *
 * 검수용 상태 강제 (개발 서버에서만): 주소 끝에 ?state=loading | error | empty
 */
import { loadData, type Dataset } from './source'
import type { Ingredient, Month, Recipe } from './types'

export class NotFoundError extends Error {}

type ForcedState = 'loading' | 'error' | 'empty' | null

function forcedState(): ForcedState {
  if (!import.meta.env.DEV) return null
  const value = new URLSearchParams(window.location.search).get('state')
  return value === 'loading' || value === 'error' || value === 'empty' ? value : null
}

async function read<T>(pick: (data: Dataset) => T, empty: T): Promise<T> {
  const state = forcedState()
  if (state === 'loading') return new Promise<T>(() => {})
  const data = await loadData()
  if (state === 'error') throw new Error('forced error')
  if (state === 'empty') return empty
  return pick(data)
}

export function currentMonth(): Month {
  return (new Date().getMonth() + 1) as Month
}

export function isMonth(value: number): value is Month {
  return Number.isInteger(value) && value >= 1 && value <= 12
}

/** 목록에 쓰는 식재료 — 레시피 수를 함께 싣는다 (카드에서 들어가기 전에 몇 개인지 보이게) */
export interface IngredientSummary extends Ingredient {
  recipeCount: number
}

/** 그 달의 식재료 (출처 목록 그대로 · 가장 많은 달이 11개) */
export function getIngredientsByMonth(month: Month): Promise<IngredientSummary[]> {
  return read(
    ({ ingredients, recipes }) =>
      ingredients
        .filter((item) => item.months.includes(month))
        .slice(0, 11)
        .map((item) => ({
          ...item,
          recipeCount: Math.min(recipes.filter((recipe) => recipe.ingredientId === item.id).length, 5),
        })),
    [],
  )
}

const ALL_MONTHS: Month[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]

/** 제철 재료가 하나도 없는 달 — 달 고르기에서 옅게 보인다 */
export async function getEmptyMonths(): Promise<Month[]> {
  const { ingredients } = await loadData()
  return ALL_MONTHS.filter((month) => !ingredients.some((item) => item.months.includes(month)))
}

/** 출처 표기 — 실제 데이터를 쓸 때만 있다 */
export async function getDataSource(): Promise<Dataset['source']> {
  return (await loadData()).source
}

/** 제철 기간의 처음과 끝. 해를 넘기는 기간(11 · 12 · 1월)은 11 → 1 로 돌려준다 */
export function seasonOf(months: Month[]): { from: Month; to: Month } | null {
  if (months.length === 0 || months.length === 12) return null
  const wrap = (month: number) => ((((month - 1) % 12) + 12) % 12) + 1
  const has = (month: number) => months.includes(wrap(month) as Month)
  const from = months.find((month) => !has(month - 1)) ?? months[0]
  let to: number = from
  while (has(to + 1)) to += 1
  return { from, to: wrap(to) as Month }
}

export function getIngredient(id: string): Promise<Ingredient> {
  return read(({ ingredients }) => {
    const found = ingredients.find((item) => item.id === id)
    if (!found) throw new NotFoundError(id)
    return found
  }, undefined as never)
}

/** 그 식재료의 레시피 (최대 5개 · 데이터 순서 그대로) */
export function getRecipesByIngredient(ingredientId: string): Promise<Recipe[]> {
  return read(({ recipes }) => recipes.filter((item) => item.ingredientId === ingredientId).slice(0, 5), [])
}

export function getRecipe(id: string): Promise<Recipe> {
  return read(({ recipes }) => {
    const found = recipes.find((item) => item.id === id)
    if (!found) throw new NotFoundError(id)
    return found
  }, undefined as never)
}
