import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { MfaGate } from './components/MfaGate'
import './index.css'
import { AuthProvider } from './lib/auth/AuthProvider'

if (import.meta.env.PROD && import.meta.env.VITE_NATIVE_APP === 'true') {
  void import('./lib/nativeApp').then(({ registerNativeAppLifecycle }) =>
    registerNativeAppLifecycle(),
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider>
      <MfaGate>
        <App />
      </MfaGate>
    </AuthProvider>
  </React.StrictMode>,
)

if ('serviceWorker' in navigator && import.meta.env.PROD && window.location.hostname !== 'localhost') {
  window.addEventListener('load', () => {
    void navigator.serviceWorker.register('/sw.js', { scope: '/' })
  })
}
