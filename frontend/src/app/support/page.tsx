import type { Metadata } from 'next'
import Link from 'next/link'

import { CONTACT_EMAIL } from '../legal'

/**
 * 지원 페이지 — App Store Connect 의 '지원 URL'.
 *
 * 가이드라인 1.5 는 지원 URL 에 쉽게 연락할 수단이 있기를 요구한다. 랜딩(/)에는 연락처가 없어
 * 그대로 등록하면 반려 사유가 된다. 처리방침과 같은 이유로 (protected) 바깥·영문/국문 병기 정적
 * 문서로 둔다. 삭제 절차의 세부(유예 기간 등)는 처리방침 5절이 정본이라 여기선 링크만 건다.
 */

export const metadata: Metadata = {
  title: 'Support',
  description: 'Get help with TimeBranch or delete your account.',
}

const linkStyle = { color: 'var(--accent)' } as const

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ marginTop: 32 }}>
      <h2 style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)', marginBottom: 10 }}>{title}</h2>
      <div style={{ fontSize: 14, lineHeight: 1.7, color: 'var(--text-2)' }}>{children}</div>
    </section>
  )
}

export default function SupportPage() {
  return (
    <main style={{ maxWidth: 680, margin: '0 auto', padding: '40px 20px 80px' }}>
      <Link href="/" className="mono" style={{ fontSize: 11, color: 'var(--text-3)', letterSpacing: '0.18em', textTransform: 'uppercase', textDecoration: 'none' }}>
        timebranch
      </Link>

      <h1 style={{ fontSize: 22, fontWeight: 600, color: 'var(--text)', margin: '24px 0 6px' }}>
        Support · 지원
      </h1>

      <Section title="Contact · 문의">
        <p>
          For questions, bug reports, or account recovery, email{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} style={linkStyle}>{CONTACT_EMAIL}</a>.<br />
          <span lang="ko">문의·버그 제보·계정 복구는 위 이메일로 연락해 주세요.</span>
        </p>
      </Section>

      <Section title="Delete your account · 계정 삭제">
        <ol style={{ paddingLeft: 18, margin: 0 }}>
          <li>
            Sign in in the app or at <Link href="/login" style={linkStyle}>timemanager.mungji.com</Link>.<br />
            <span lang="ko">앱 또는 웹에서 로그인합니다.</span>
          </li>
          <li>
            Open Profile and choose Delete account.<br />
            <span lang="ko">프로필 → 계정 삭제를 누릅니다.</span>
          </li>
        </ol>
        <p style={{ marginTop: 10 }}>
          If you can no longer sign in, email us from the address on your account and we will delete it.
          What is deleted and when is described in{' '}
          <Link href="/privacy#deletion" style={linkStyle}>section 5 of the Privacy Policy</Link>.<br />
          <span lang="ko">로그인할 수 없다면 계정 이메일로 문의해 주시면 삭제해 드립니다. 삭제 범위와 시점은{' '}
          <Link href="/privacy#deletion" style={linkStyle}>개인정보처리방침 5절</Link>에 있습니다.</span>
        </p>
      </Section>
    </main>
  )
}
