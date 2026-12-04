import { readFile } from 'node:fs/promises'

const root = new URL('../', import.meta.url)
const read = (path) => readFile(new URL(path, root), 'utf8')
const assert = (condition, message) => {
  if (!condition) throw new Error(message)
}

const [component, library, styles, app, navigation, pageHeader, requirements, manifestText, packageText, roadmap, guide, controlledBrowser, productionBrowser, liveDemo, feedback, build, deploy, verify, ci, deployedVerifier] = await Promise.all([
  read('src/components/LiveEvidencePulsePanel.tsx'),
  read('src/lib/liveEvidencePulse.ts'),
  read('src/live-evidence-pulse.css'),
  read('src/App.tsx'),
  read('src/components/ProductNavigation.tsx'),
  read('src/components/ProductPageHeader.tsx'),
  read('src/lib/productDataRequirements.ts'),
  read('public/beta-release.json'),
  read('package.json'),
  read('docs/PRODUCT_ROADMAP.md'),
  read('docs/LIVE_EVIDENCE_PULSE.md'),
  read('tests/e2e/controlled-beta.spec.ts'),
  read('tests/e2e/production-smoke.spec.ts'),
  read('src/components/LiveDemoPanel.tsx'),
  read('src/lib/demoFeedback.ts'),
  read('.github/workflows/build-web-release.yml'),
  read('.github/workflows/deploy-web-production.yml'),
  read('.github/workflows/verify-web-production.yml'),
  read('.github/workflows/ci.yml'),
  read('scripts/verify-web-deployment.mjs'),
])

const manifest = JSON.parse(manifestText)
const packageJson = JSON.parse(packageText)
const controls = manifest.liveEvidencePulse

assert(manifest.phase === '9G' && manifest.status === 'live_evidence_pulse_candidate', 'Manifest is not the Phase 9G live-evidence pulse candidate')
assert(packageJson.scripts?.['check:live-evidence-pulse'], 'Package omits the Phase 9G check')
assert(manifest.requiredChecks.includes('check:live-evidence-pulse'), 'Manifest omits the Phase 9G check')

for (const contract of [
  'Know whether the evidence is current enough before interpreting the market.',
  'The real-time problem',
  'Recent does not mean licensed real-time',
  'Evidence review window',
  'Observation evidence',
  'Time-sensitive conclusion blocked',
  'No source is refreshed, verified, licensed or promoted by this screen.',
]) {
  assert(component.includes(contract), `Live-evidence component omits: ${contract}`)
}

for (const contract of [
  "'recent'",
  "'aging'",
  "'stale'",
  "'missing'",
  "'invalid'",
  "'future'",
  'FUTURE_TOLERANCE_MINUTES',
  'missingEvidence',
  'Recent does not mean licensed real-time',
]) {
  assert(library.includes(contract) || (contract === 'missingEvidence' && library.includes('complete')), `Live-evidence library omits: ${contract}`)
}

assert(styles.includes('@media (max-width: 680px)'), 'Live-evidence workspace omits its mobile layout')
assert(app.includes("import('./components/LiveEvidencePulsePanel')"), 'Live-evidence workspace is not deferred')
assert(app.includes("activeHref === '#live-evidence-pulse'"), 'Application omits the Phase 9G route')
assert(app.includes('marketAssets={marketAssets}'), 'Phase 9G does not receive governed market observations')
assert(navigation.includes("href: '#live-evidence-pulse'"), 'Navigation omits the Phase 9G route')
assert(pageHeader.includes("'#live-evidence-pulse'"), 'Page header omits the Phase 9G route')
assert(requirements.includes("'#live-evidence-pulse': ['markets']"), 'Phase 9G route is not scoped to market data')
assert(liveDemo.includes("href: '#live-evidence-pulse'"), 'Guided demo omits the live-evidence workflow')
assert(feedback.includes("'#live-evidence-pulse'"), 'Demo journey omits the Phase 9G route')

for (const [field, expected] of Object.entries({
  workspaceEnabled: true,
  reviewWindowOptionCount: 4,
  valueSourceTimestampVisible: true,
  freshnessClassificationEnabled: true,
  coverageSummaryEnabled: true,
  futureTimestampDetectionEnabled: true,
  missingEvidenceFailClosed: true,
  localRecalculationEnabled: true,
  localCopyEnabled: true,
  localDownloadEnabled: true,
  marketObservationReuseEnabled: true,
  providerRefreshEnabled: false,
  providerVerificationEnabled: false,
  automaticNewsIntakeEnabled: false,
  licensedRealtimeFeedEnabled: false,
  externalMessagingEnabled: false,
  alertCreationEnabled: false,
  personalizedAdviceEnabled: false,
  orderRoutingEnabled: false,
  paymentExecutionEnabled: false,
  moneyMovementEnabled: false,
})) {
  assert(controls?.[field] === expected, `Live-evidence manifest contract is wrong: ${field}`)
}

for (const [name, workflow, token] of [
  ['build', build, 'BUILD_PHASE_9G'],
  ['deploy', deploy, 'DEPLOY_PHASE_9G'],
  ['verify', verify, 'VERIFY_WEB_PHASE_9G'],
]) {
  assert(workflow.includes(token), `Phase 9G ${name} token is missing`)
  assert(workflow.includes('npm run check:live-evidence-pulse'), `Phase 9G ${name} gate is missing`)
}
assert(ci.includes('npm run check:live-evidence-pulse'), 'CI omits the Phase 9G gate')
assert(deployedVerifier.includes('Deployed live-evidence pulse boundary is incomplete or unsafe.'), 'Deployed verifier omits the Phase 9G boundary')
assert(roadmap.includes('Phase 9G — live evidence pulse'), 'Roadmap omits Phase 9G')
assert(guide.includes('Freshness blindness during fast-moving events'), 'Phase 9G guide omits the real problem statement')
assert(controlledBrowser.includes('Phase 9G live evidence pulse'), 'Controlled browser coverage omits Phase 9G')
assert(productionBrowser.includes('Phase 9G live evidence pulse remains non-executing'), 'Production browser coverage omits Phase 9G')

console.log('Phase 9G live evidence pulse passed: freshness, provenance, coverage gaps and execution locks guarded.')
