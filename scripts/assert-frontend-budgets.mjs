import { readFileSync, readdirSync } from 'node:fs'
import { basename, join } from 'node:path'
import { gzipSync } from 'node:zlib'

const assetDirectory = 'dist/assets'
const indexHtml = readFileSync('dist/index.html', 'utf8')
const manifest = JSON.parse(readFileSync('dist/.vite/manifest.json', 'utf8'))
const generatedAssetNames = new Set(
  Object.values(manifest).flatMap((entry) => [
    entry.file,
    ...(entry.css ?? []),
    ...(entry.assets ?? []),
  ]).map((file) => basename(file)),
)
const assetFiles = readdirSync(assetDirectory)
  .filter((file) => generatedAssetNames.has(file))
  .filter((file) => file.endsWith('.js') || file.endsWith('.css'))
  .map((file) => ({
    file,
    gzipBytes: gzipSync(readFileSync(join(assetDirectory, file))).byteLength,
  }))

const initialAssetNames = new Set(
  Array.from(indexHtml.matchAll(/(?:src|href)="\/assets\/([^"]+)"/g))
    .map((match) => basename(match[1])),
)
const deferredChunkPattern = /(Panel|Chart|paperTrading)/
const eagerlyLoadedDeferredChunks = Array.from(initialAssetNames)
  .filter((file) => deferredChunkPattern.test(file))
const initialGzipBytes = assetFiles
  .filter((asset) => initialAssetNames.has(asset.file))
  .reduce((total, asset) => total + asset.gzipBytes, 0)
const totalJavaScriptGzipBytes = assetFiles
  .filter((asset) => asset.file.endsWith('.js'))
  .reduce((total, asset) => total + asset.gzipBytes, 0)
const largestAsset = assetFiles.reduce((largest, asset) => (
  asset.gzipBytes > largest.gzipBytes ? asset : largest
))

const budgets = {
  // Phase 9G keeps the audience debrief, insight, decision, launch-kit,
  // event-to-market and live-evidence workspaces, their coordinators and CSS
  // route-deferred. The 60th navigation destination adds only reviewed route
  // metadata to the shell.
  initialGzipBytes: 168 * 1024,
  // Phases 8L-8Y add route-deferred provider certification, contract-test,
  // candidate-evidence, review-governance, decision-control, recovery and
  // activation-readiness, rehearsal, launch-readiness and licensed-data
  // integration, commercial-readiness, pilot operating-model and pilot
  // activation workspaces. The shell and largest-chunk limits stay unchanged;
  // Phase 9B adds the debrief, Phase 9C adds local synthesis, Phase 9D adds a
  // local aggregate decision brief, Phase 9E adds the local launch kit and
  // Phase 9F adds the route-deferred impact brief and Phase 9G adds the
  // route-deferred live-evidence pulse. The bounded total is recalibrated after
  // the 440.2 KiB production build with less than 3 KiB headroom; the
  // initial-load allowance moves by 1 KiB for the reviewed route metadata and
  // the 90 KiB largest-asset limit stays unchanged.
  totalJavaScriptGzipBytes: 443 * 1024,
  largestAssetGzipBytes: 90 * 1024,
}

const measurements = {
  initialGzipBytes,
  totalJavaScriptGzipBytes,
  largestAssetGzipBytes: largestAsset.gzipBytes,
}

for (const [metric, value] of Object.entries(measurements)) {
  const limit = budgets[metric]
  const label = metric.replace(/GzipBytes$/, '')
  console.log(`${label}: ${(value / 1024).toFixed(1)} KiB / ${(limit / 1024).toFixed(0)} KiB`)
  if (value > limit) {
    throw new Error(`${label} exceeds the frontend performance budget`)
  }
}

if (eagerlyLoadedDeferredChunks.length > 0) {
  throw new Error(`deferred product chunks were eagerly loaded: ${eagerlyLoadedDeferredChunks.join(', ')}`)
}

function sourceFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name)
    if (entry.isDirectory()) return sourceFiles(path)
    return /\.(ts|tsx)$/.test(entry.name) ? [path] : []
  })
}

const authListenerCount = sourceFiles('src')
  .map((file) => readFileSync(file, 'utf8'))
  .reduce((count, source) => count + (source.match(/\.auth\.onAuthStateChange\(/g)?.length ?? 0), 0)

if (authListenerCount !== 1) {
  throw new Error(`expected one application auth listener, found ${authListenerCount}`)
}

console.log(`largestAsset: ${largestAsset.file}`)
console.log(`authListeners: ${authListenerCount}`)
