// 푸시 알림 클릭이 열 주소를 정한다 (sw.ts notificationclick).
// SW 전역에 의존하지 않는 순수 함수로 두어 jsdom 에서 테스트한다.

/**
 * payload 의 url 을 같은 출처의 전체 주소로 바꾼다. 받아들일 수 없는 값은 루트.
 * '/' 로 시작해도 '//host'·'/\host' 는 다른 호스트로 해석되므로 해석 결과의 출처로 판정한다.
 */
export function resolveNotificationTarget(raw: unknown, origin: string): string {
  const fallback = new URL('/', origin).href
  if (typeof raw !== 'string' || !raw.startsWith('/')) return fallback
  try {
    const target = new URL(raw, origin)
    return target.origin === origin ? target.href : fallback
  } catch {
    return fallback
  }
}

/** 이미 그 주소를 연 창. Client.url 은 경로가 아니라 전체 주소라 전체 주소끼리 비교한다. */
export function findClientForTarget<T extends { url: string }>(
  clients: readonly T[],
  targetHref: string,
): T | undefined {
  return clients.find((client) => client.url === targetHref)
}
