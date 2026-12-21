import { describe, expect, it } from 'vitest'

import { findClientForTarget, resolveNotificationTarget } from './notificationTarget'

const ORIGIN = 'https://timemanager.mungji.com'

describe('resolveNotificationTarget', () => {
  it('같은 출처의 경로는 전체 주소로 바꾼다', () => {
    expect(resolveNotificationTarget('/today', ORIGIN)).toBe(`${ORIGIN}/today`)
  })

  it('쿼리와 해시는 그대로 둔다', () => {
    expect(resolveNotificationTarget('/logs?d=1#top', ORIGIN)).toBe(`${ORIGIN}/logs?d=1#top`)
  })

  it('문자열이 아니면 루트로 보낸다', () => {
    expect(resolveNotificationTarget(undefined, ORIGIN)).toBe(`${ORIGIN}/`)
    expect(resolveNotificationTarget(42, ORIGIN)).toBe(`${ORIGIN}/`)
  })

  it('javascript: 같은 비경로 값은 루트로 보낸다', () => {
    expect(resolveNotificationTarget('javascript:alert(1)', ORIGIN)).toBe(`${ORIGIN}/`)
  })

  it('// 로 시작하는 프로토콜 상대 주소는 다른 출처라 루트로 보낸다', () => {
    expect(resolveNotificationTarget('//evil.example/phish', ORIGIN)).toBe(`${ORIGIN}/`)
  })

  it('/\\ 로 시작해 다른 호스트로 해석되는 값도 루트로 보낸다', () => {
    expect(resolveNotificationTarget('/\\evil.example', ORIGIN)).toBe(`${ORIGIN}/`)
  })

  it('절대 주소는 같은 출처라도 받지 않는다', () => {
    expect(resolveNotificationTarget(`${ORIGIN}/today`, ORIGIN)).toBe(`${ORIGIN}/`)
  })
})

describe('findClientForTarget', () => {
  const client = (url: string) => ({ url })

  it('전체 주소가 같은 창을 찾는다 — client.url 은 경로가 아니라 전체 주소다', () => {
    const today = client(`${ORIGIN}/today`)
    const clients = [client(`${ORIGIN}/logs`), today]
    expect(findClientForTarget(clients, `${ORIGIN}/today`)).toBe(today)
  })

  it('경로가 다른 창만 있으면 찾지 못한다', () => {
    expect(findClientForTarget([client(`${ORIGIN}/logs`)], `${ORIGIN}/today`)).toBeUndefined()
  })

  it('창이 없으면 찾지 못한다', () => {
    expect(findClientForTarget([], `${ORIGIN}/today`)).toBeUndefined()
  })
})
