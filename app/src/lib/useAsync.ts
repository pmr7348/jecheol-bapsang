import { useCallback, useEffect, useState } from 'react'
import { NotFoundError } from '../data/api'

export type AsyncState<T> =
  | { status: 'loading' }
  | { status: 'ready'; data: T }
  | { status: 'error' }
  | { status: 'notFound' }

/** 데이터를 읽고 로딩 · 준비 · 오류 · 없음 네 상태로 돌려준다. deps 가 바뀌면 다시 읽는다. */
export function useAsync<T>(load: () => Promise<T>, deps: unknown[]): AsyncState<T> & { retry: () => void } {
  const [state, setState] = useState<AsyncState<T>>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let alive = true
    setState({ status: 'loading' })
    load().then(
      (data) => alive && setState({ status: 'ready', data }),
      (error) => alive && setState({ status: error instanceof NotFoundError ? 'notFound' : 'error' }),
    )
    return () => {
      alive = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, attempt])

  const retry = useCallback(() => setAttempt((value) => value + 1), [])
  return { ...state, retry }
}
