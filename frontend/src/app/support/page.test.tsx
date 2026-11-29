import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'

import { CONTACT_EMAIL } from '../legal'
import SupportPage from './page'

// 이 페이지는 App Store '지원 URL'·Play '계정 삭제 URL' 로 등록된다. 심사관이 보는 계약은 둘:
//   ① 로그인 없이 연락 수단(mailto)이 보인다 (App Store 1.5)
//   ② 계정 삭제 절차와, 로그인할 수 없을 때의 대안이 보인다 (Play 계정 삭제 정책)
// 삭제 세부(유예 기간)는 처리방침 5절이 정본이라 그 앵커로 연결되는지도 본다.

afterEach(cleanup)

describe('SupportPage', () => {
  it('shows a mailto link to the shared contact email', () => {
    render(<SupportPage />)

    const links = screen.getAllByRole('link', { name: CONTACT_EMAIL })
    expect(links[0].getAttribute('href')).toBe(`mailto:${CONTACT_EMAIL}`)
  })

  it('explains in-app deletion and the email fallback', () => {
    render(<SupportPage />)

    expect(screen.getByText(/Open Profile and choose Delete account/)).toBeTruthy()
    expect(screen.getByText(/If you can no longer sign in, email us/)).toBeTruthy()
  })

  it('links deletion details to the privacy policy section anchor', () => {
    render(<SupportPage />)

    const privacyLinks = screen
      .getAllByRole('link')
      .filter((a) => a.getAttribute('href') === '/privacy#deletion')
    expect(privacyLinks.length).toBeGreaterThan(0)
  })
})
