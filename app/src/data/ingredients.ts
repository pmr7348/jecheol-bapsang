// (가) 임시 데이터 — 칼로리 값과 제철 월은 예시다. 공개 전 교체. Docs/tentative-data.md T06 · T07 · T08
import type { Ingredient } from './types'

/**
 * 배열 순서가 곧 화면 순서다.
 * 달별 개수 (검수용): 9월 1 · 10월 7 · 11월 10 · 12월 7 · 1월 2 · 2~8월 0
 */
export const ingredients: Ingredient[] = [
  // 11월에 나오는 10개
  { id: 'mu', name: '무', months: [10, 11, 12], photo: null },
  { id: 'baechu', name: '배추', months: [11, 12], photo: null },
  { id: 'gul', name: '굴', months: [11, 12, 1], photo: null },
  { id: 'goguma', name: '고구마', months: [9, 10, 11], photo: null },
  { id: 'kkomak', name: '꼬막', months: [11, 12, 1], photo: null },
  { id: 'neulgeun-hobak', name: '늙은호박', months: [10, 11], photo: null },
  { id: 'sagwa', name: '사과', months: [10, 11], photo: null },
  { id: 'yeongeun', name: '연근', months: [10, 11], photo: null },
  { id: 'dangam', name: '단감', months: [10, 11], photo: null },
  { id: 'yuja', name: '유자', months: [11], photo: null },
  // 10월에만
  { id: 'daeha', name: '대하', months: [10], photo: null },
  // 12월에만
  { id: 'gwamegi', name: '과메기', months: [12], photo: null },
  { id: 'gyul', name: '귤', months: [12], photo: null },
  { id: 'sigeumchi', name: '시금치', months: [12], photo: null },
]
