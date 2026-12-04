import { App } from '@capacitor/app'
import { SplashScreen } from '@capacitor/splash-screen'
import { StatusBar, Style } from '@capacitor/status-bar'

const supportedAuthTargets = new Set(['account-security', 'paper-investing'])

function isSupportedAuthCallback(nativeUrl: string) {
  try {
    const incoming = new URL(nativeUrl)
    return incoming.protocol === 'tradepulse:'
      && incoming.hostname === 'auth'
      && incoming.pathname === '/callback'
  } catch {
    return false
  }
}

function browserCallbackUrl(nativeUrl: string) {
  const incoming = new URL(nativeUrl)
  const target = incoming.searchParams.get('auth_return')
  const callback = new URL(window.location.origin)

  for (const name of ['code', 'error', 'error_code', 'error_description', 'sb_flow_id']) {
    const value = incoming.searchParams.get(name)
    if (value) callback.searchParams.set(name, value)
  }

  callback.searchParams.set(
    'auth_return',
    target && supportedAuthTargets.has(target) ? target : 'paper-investing',
  )
  return callback.toString()
}

export function registerNativeAppLifecycle() {
  void StatusBar.setBackgroundColor({ color: '#07111f' })
  void StatusBar.setStyle({ style: Style.Light })
  void SplashScreen.hide()

  void App.addListener('appUrlOpen', ({ url }) => {
    if (!isSupportedAuthCallback(url)) return
    window.location.assign(browserCallbackUrl(url))
  })
}
