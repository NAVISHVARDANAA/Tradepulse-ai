import { readFileSync } from 'node:fs'

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const assert = (condition, message) => {
  if (!condition) throw new Error(message)
}

const capacitor = read('capacitor.config.ts')
const manifest = read('android/app/src/main/AndroidManifest.xml')
const gradle = read('android/app/build.gradle')
const versions = read('android/variables.gradle')
const nativeApp = read('src/lib/nativeApp.ts')
const authCallback = read('src/lib/auth/browserCallback.ts')
const privacy = read('public/privacy.html')
const terms = read('public/terms.html')
const fullDescription = read('play-store/listing/en-US/full-description.txt')
const shortDescription = read('play-store/listing/en-US/short-description.txt').trim()
const title = read('play-store/listing/en-US/title.txt').trim()

assert(capacitor.includes("appId: 'com.tradepulseai.app'"), 'The immutable Android package ID is missing.')
assert(capacitor.includes("webDir: 'dist'"), 'Android must bundle the reviewed production web artifact.')
assert(capacitor.includes("androidScheme: 'https'"), 'The local Android web origin must use HTTPS semantics.')
assert(manifest.includes('android:allowBackup="false"'), 'Android backups must remain disabled for private product data.')
assert(manifest.includes('android:usesCleartextTraffic="false"'), 'Cleartext Android network traffic must remain disabled.')
assert(manifest.includes('android.permission.INTERNET'), 'The Android application requires Internet access.')
assert(!manifest.match(/READ_CONTACTS|ACCESS_(FINE|COARSE)_LOCATION|CAMERA|RECORD_AUDIO|READ_SMS|READ_CALL_LOG/), 'A sensitive Android permission was added without review.')
assert(manifest.includes('android:scheme="tradepulse"') && manifest.includes('android:host="auth"') && manifest.includes('android:pathPrefix="/callback"'), 'The bounded Android auth callback is incomplete.')
assert(gradle.includes('ANDROID_KEYSTORE_PATH') && gradle.includes('ANDROID_KEY_PASSWORD'), 'Release signing must come from protected environment variables.')
assert(versions.includes('targetSdkVersion = 37'), 'The Android target SDK is below the Phase 9H contract.')
assert(nativeApp.includes("incoming.protocol === 'tradepulse:'") && nativeApp.includes("incoming.hostname === 'auth'") && nativeApp.includes("incoming.pathname === '/callback'"), 'Native auth callback input is not fail-closed.')
assert(authCallback.includes('tradepulse://auth/callback?auth_return='), 'Supabase Android redirect generation is missing.')
assert(privacy.includes('Effective: 4 December 2026') && privacy.includes('does not accept real-money orders'), 'The public Android privacy policy is incomplete.')
assert(terms.includes('Paper orders, balances, positions, fees, slippage and performance are simulations.'), 'The Android paper-investing terms boundary is incomplete.')
assert(title.length > 0 && title.length <= 30, 'Play title must be between 1 and 30 characters.')
assert(shortDescription.length > 0 && shortDescription.length <= 80, 'Play short description must be between 1 and 80 characters.')
assert(fullDescription.length > 0 && fullDescription.length <= 4000, 'Play full description must be between 1 and 4,000 characters.')
assert(!/guaranteed returns|trade real money with|licensed real-time data is available/i.test(fullDescription), 'The Play listing contains an unsupported financial or real-time claim.')

console.log('Android Phase 9H package, policy and guarded-finance boundaries verified.')
