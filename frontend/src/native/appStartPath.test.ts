import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import config from '../../capacitor.config'

/**
 * iOS Capacitor 는 `server.url` 로 원격 문서를 띄우는 하이브리드 구성에서도 시작 전에
 * `webDir/<server.appStartPath>` 가 **로컬에 있는지** 검사하고, 없으면 `exit(1)` 한다
 * (CAPBridgeViewController.loadWebView → fatalLoadError). 화면엔 아무 에러도 안 뜨고 앱이
 * 열리자마자 꺼진다 — 리뷰어가 보면 2.1 리젝이다. Android 는 이 검사가 없어 iOS 에서만 드러난다.
 *
 * 그래서 appStartPath 를 바꾸면 webDir 에 같은 경로의 자리표시자를 두어야 한다.
 */
describe('capacitor appStartPath', () => {
  const frontendRoot = resolve(__dirname, '../..')

  it('webDir 안에 appStartPath 경로가 존재한다 (iOS 시작 직후 exit(1) 방지)', () => {
    const startPath = config.server?.appStartPath
    if (!startPath) return

    const localPath = resolve(frontendRoot, config.webDir ?? '', startPath.replace(/^\/+/, ''))

    expect(existsSync(localPath), `없음: ${localPath}`).toBe(true)
  })

  it('appStartPath 는 / 로 시작한다 (Android 는 url 뒤에 그대로 이어 붙인다)', () => {
    const startPath = config.server?.appStartPath
    if (!startPath) return

    expect(startPath.startsWith('/')).toBe(true)
  })
})
