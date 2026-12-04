import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.tradepulseai.app',
  appName: 'TradePulse AI',
  webDir: 'dist',
  android: {
    backgroundColor: '#07111f',
    allowMixedContent: false,
    captureInput: true,
  },
  server: {
    androidScheme: 'https',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1200,
      backgroundColor: '#07111f',
      showSpinner: false,
    },
    StatusBar: {
      backgroundColor: '#07111f',
      style: 'LIGHT',
    },
  },
}

export default config
