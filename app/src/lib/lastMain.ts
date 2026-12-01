const KEY = 'jcbs:main'

/** 메인에서 마지막으로 본 달의 주소를 기억한다 — 「메인으로 바로 가기」가 고른 달을 잃지 않게 (P8) */
export function rememberMain(search: string) {
  try {
    sessionStorage.setItem(KEY, search)
  } catch {
    /* 기억을 못 해도 이번 달 메인으로 가면 된다 */
  }
}

export function lastMainPath(): string {
  try {
    return '/' + (sessionStorage.getItem(KEY) ?? '')
  } catch {
    return '/'
  }
}
