# Android and Google Play release

## Phase 9H scope

Phase 9H packages the reviewed TradePulse web experience as a native Android
application with Capacitor. The package ID is `com.tradepulseai.app`, the
minimum Android version is API 26, and the generated project targets API 37.
The bundle contains the web release rather than loading an uncontrolled remote
page, does not permit cleartext network traffic and requests only Internet
access.

This phase does not create a Google Play account, accept Google's agreements,
verify a legal identity, make policy declarations on the owner's behalf or
publish an app. It also does not enable live trading, custody, payments,
personalised advice or licensed real-time display.

## Build locally

Prerequisites: Node 24, JDK 21 and an Android SDK containing the configured
compile platform.

```bash
npm ci
npm run check:android-launch
npm run android:sync
cd android
./gradlew bundleRelease
```

Without signing environment variables this produces an unsigned local release.
Do not upload it to Play Console.

## Signed GitHub artifact

Configure the protected `production` environment with:

### Existing web secrets

- `SUPABASE_PROJECT_REF`
- `WEB_SUPABASE_ANON_KEY`

### Android signing secrets

- `ANDROID_KEYSTORE_BASE64`
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS`
- `ANDROID_KEY_PASSWORD`

Run **Build signed Android release** from `main` with confirmation
`BUILD_ANDROID_PHASE_9H`. The workflow validates the guarded product boundary,
builds the bundled web application, signs `app-release.aab` and uploads an
immutable 14-day artifact. Never commit or upload the keystore outside the
protected secret store. Preserve the upload key in an independently secured
backup.

## Authentication callback

The Android app uses `tradepulse://auth/callback`. Add this exact redirect URL
to the approved Supabase Auth redirect allow-list before testing a private
account. The app accepts only the `auth` host and `/callback` path, transfers
the Supabase callback parameters into the local secure web origin, and then
uses the existing PKCE/session bootstrap. Public demo workspaces do not require
authentication.

## Store assets and listing

Prepared material lives in `play-store/`:

- English title, short description, full description and release notes;
- 512×512 app icon and 1024×500 feature graphic;
- data-safety, financial-features, app-access and target-audience working
  declarations;
- a closed-test/production-access evidence template.

The privacy policy is published by the web build at `/privacy.html`, and the
terms are at `/terms.html`. Replace the final store privacy URL only with the
verified HTTPS production origin; it must remain public without login.

## Required owner actions before first upload

1. Create or verify the correct Play Console developer account and legal
   identity. Decide whether the publisher is the founder personally or a legal
   business before fixing the public developer identity.
2. Choose and verify the real support email, public developer name and website.
   Do not invent these fields.
3. Create the Play app once with package ID `com.tradepulseai.app`. Package IDs
   cannot be changed after the first artifact upload.
4. Opt into Play App Signing and retain the separate upload key securely.
5. Upload the signed AAB to **internal testing** first.
6. Complete App content: privacy policy, app access, ads, target audience,
   content rating, data safety and financial features.
7. If the developer account is a new personal account, run the required closed
   test with at least 12 testers continuously opted in for at least 14 days,
   then apply for production access using real test evidence.
8. Provide a dedicated approved reviewer account or expiring passwordless
   review route for private features.
9. Resolve all Android vitals, accessibility and policy findings before a
   staged production rollout.
10. Start production at a small approved country/cohort percentage, staff
    support and incident response, and keep a tested rollback path.

## Policy boundary

Google Play treats apps containing financial features as financial-services
apps and requires the Financial features declaration. TradePulse must remain
described as research, education and simulation. Any future real-money,
brokerage, custody, payment, crypto or personalised-advice capability requires
a new licensing, legal, provider, privacy, store-policy and security release.

Current Play references:

- <https://support.google.com/googleplay/android-developer/answer/11926878>
- <https://support.google.com/googleplay/android-developer/answer/14151465>
- <https://support.google.com/googleplay/android-developer/answer/9859455>
- <https://support.google.com/googleplay/android-developer/answer/9876821>
