import type { MarketAssetSnapshot } from '../types/domain'

export type EvidenceFreshnessState =
  | 'recent'
  | 'aging'
  | 'stale'
  | 'missing'
  | 'invalid'
  | 'future'

export type EvidenceDecisionState = 'reviewable' | 'caution' | 'blocked'

export type LiveEvidenceObservation = {
  symbol: string
  name: string
  assetType: string
  price: number | null
  changePercent: number | null
  source: string | null
  observedAt: string | null
  ageMinutes: number | null
  freshnessState: EvidenceFreshnessState
  decisionState: EvidenceDecisionState
  freshnessLabel: string
  reason: string
  complete: boolean
  withinReviewWindow: boolean
}

export type LiveEvidencePulse = {
  evaluatedAt: string
  reviewWindowMinutes: number
  observations: LiveEvidenceObservation[]
  totalCount: number
  completeCount: number
  withinWindowCount: number
  recentCount: number
  agingCount: number
  staleCount: number
  blockedCount: number
  sourceCount: number
  coveragePercent: number
  decisionState: EvidenceDecisionState
  licensedRealtimeDisplay: false
}

const FUTURE_TOLERANCE_MINUTES = 5
const RECENT_MINUTES = 15

function normalizeReviewWindow(reviewWindowMinutes: number) {
  return Number.isFinite(reviewWindowMinutes)
    ? Math.min(1_440, Math.max(5, Math.round(reviewWindowMinutes)))
    : 60
}

function finitePositive(value: number | null) {
  return value !== null && Number.isFinite(value) && value > 0
}

function readableAge(minutes: number) {
  if (minutes < 60) return `${Math.max(1, Math.round(minutes))} min old`
  const hours = Math.round(minutes / 60)
  if (hours < 48) return `${hours} hr old`
  return `${Math.round(hours / 24)} days old`
}

function classifyTimestamp(observedAt: string | null, now: number, reviewWindowMinutes: number) {
  if (!observedAt) {
    return {
      ageMinutes: null,
      freshnessState: 'missing' as const,
      freshnessLabel: 'Timestamp missing',
      reason: 'No observation time is available, so freshness cannot be established.',
    }
  }

  const timestamp = Date.parse(observedAt)
  if (!Number.isFinite(timestamp)) {
    return {
      ageMinutes: null,
      freshnessState: 'invalid' as const,
      freshnessLabel: 'Timestamp invalid',
      reason: 'The observation timestamp cannot be parsed and must not be trusted.',
    }
  }

  const ageMinutes = (now - timestamp) / 60_000
  if (ageMinutes < -FUTURE_TOLERANCE_MINUTES) {
    return {
      ageMinutes,
      freshnessState: 'future' as const,
      freshnessLabel: 'Future-dated',
      reason: 'The observation is dated in the future beyond the clock-skew tolerance.',
    }
  }

  const normalizedAge = Math.max(0, ageMinutes)
  if (normalizedAge <= Math.min(RECENT_MINUTES, reviewWindowMinutes)) {
    return {
      ageMinutes: normalizedAge,
      freshnessState: 'recent' as const,
      freshnessLabel: `${readableAge(normalizedAge)} · recent`,
      reason: 'The timestamp is recent, but recency alone does not establish licensed real-time rights.',
    }
  }
  if (normalizedAge <= reviewWindowMinutes) {
    return {
      ageMinutes: normalizedAge,
      freshnessState: 'aging' as const,
      freshnessLabel: `${readableAge(normalizedAge)} · aging`,
      reason: 'The observation is aging and should be rechecked before a time-sensitive decision.',
    }
  }
  return {
    ageMinutes: normalizedAge,
    freshnessState: 'stale' as const,
    freshnessLabel: `${readableAge(normalizedAge)} · reference only`,
    reason: 'The observation is stale for a time-sensitive workflow and remains reference context only.',
  }
}

export function evaluateLiveEvidenceObservation(
  asset: MarketAssetSnapshot,
  reviewWindowMinutes: number,
  now = Date.now(),
): LiveEvidenceObservation {
  const safeWindow = normalizeReviewWindow(reviewWindowMinutes)
  const timestamp = classifyTimestamp(asset.observed_at, now, safeWindow)
  const sourcePresent = Boolean(asset.source?.trim())
  const valuePresent = finitePositive(asset.price)
  const complete = sourcePresent && valuePresent && timestamp.ageMinutes !== null
    && !['invalid', 'future', 'missing'].includes(timestamp.freshnessState)
  const withinReviewWindow = complete
    && timestamp.ageMinutes !== null
    && timestamp.ageMinutes <= safeWindow

  let decisionState: EvidenceDecisionState = 'reviewable'
  let reason = timestamp.reason
  let freshnessState: EvidenceFreshnessState = timestamp.freshnessState
  let freshnessLabel = timestamp.freshnessLabel

  if (!sourcePresent || !valuePresent) {
    decisionState = 'blocked'
    freshnessState = 'missing'
    freshnessLabel = !sourcePresent && !valuePresent
      ? 'Value and source missing'
      : !sourcePresent ? 'Source missing' : 'Value missing'
    reason = 'A value, source and valid timestamp are all required before this observation can support a review.'
  } else if (!complete || !withinReviewWindow) {
    decisionState = 'blocked'
  } else if (timestamp.freshnessState === 'aging') {
    decisionState = 'caution'
  }

  return {
    symbol: asset.symbol,
    name: asset.name,
    assetType: asset.asset_type,
    price: asset.price,
    changePercent: asset.change_percent,
    source: asset.source,
    observedAt: asset.observed_at,
    ageMinutes: timestamp.ageMinutes,
    freshnessState,
    decisionState,
    freshnessLabel,
    reason,
    complete,
    withinReviewWindow,
  }
}

export function buildLiveEvidencePulse(
  assets: readonly MarketAssetSnapshot[],
  reviewWindowMinutes = 60,
  now = Date.now(),
): LiveEvidencePulse {
  const safeWindow = normalizeReviewWindow(reviewWindowMinutes)
  const observations = assets
    .map((asset) => evaluateLiveEvidenceObservation(asset, safeWindow, now))
    .sort((left, right) => {
      const priority: Record<EvidenceDecisionState, number> = { blocked: 0, caution: 1, reviewable: 2 }
      return priority[left.decisionState] - priority[right.decisionState]
        || left.symbol.localeCompare(right.symbol)
    })
  const completeCount = observations.filter((item) => item.complete).length
  const withinWindowCount = observations.filter((item) => item.withinReviewWindow).length
  const blockedCount = observations.filter((item) => item.decisionState === 'blocked').length
  const cautionCount = observations.filter((item) => item.decisionState === 'caution').length
  const sources = new Set(observations.map((item) => item.source?.trim()).filter(Boolean))

  return {
    evaluatedAt: new Date(now).toISOString(),
    reviewWindowMinutes: safeWindow,
    observations,
    totalCount: observations.length,
    completeCount,
    withinWindowCount,
    recentCount: observations.filter((item) => item.freshnessState === 'recent').length,
    agingCount: observations.filter((item) => item.freshnessState === 'aging').length,
    staleCount: observations.filter((item) => item.freshnessState === 'stale').length,
    blockedCount,
    sourceCount: sources.size,
    coveragePercent: observations.length ? Math.round((completeCount / observations.length) * 100) : 0,
    decisionState: blockedCount > 0 || observations.length === 0
      ? 'blocked'
      : cautionCount > 0 ? 'caution' : 'reviewable',
    licensedRealtimeDisplay: false,
  }
}

export function liveEvidencePulseText(pulse: LiveEvidencePulse, demoMode: boolean) {
  const lines = [
    'TradePulse Phase 9G live evidence pulse',
    '',
    `Evaluated at: ${pulse.evaluatedAt}`,
    `Review window: ${pulse.reviewWindowMinutes} minutes`,
    `Data mode: ${demoMode ? 'curated demo observations' : 'latest available governed observations'}`,
    `Decision state: ${pulse.decisionState}`,
    `Complete coverage: ${pulse.completeCount}/${pulse.totalCount} (${pulse.coveragePercent}%)`,
    `Within review window: ${pulse.withinWindowCount}/${pulse.totalCount}`,
    `Distinct labelled sources: ${pulse.sourceCount}`,
    '',
    'Observation evidence',
    ...pulse.observations.map((item) => [
      `- ${item.symbol} · ${item.name}`,
      `  state: ${item.decisionState}; freshness: ${item.freshnessLabel}`,
      `  value: ${item.price ?? 'missing'}; change: ${item.changePercent ?? 'missing'}`,
      `  source: ${item.source ?? 'missing'}; observed at: ${item.observedAt ?? 'missing'}`,
      `  review: ${item.reason}`,
    ].join('\n')),
    '',
    'Boundary: Recent does not mean licensed real-time. This report does not refresh a provider, verify a source, prove causation, create an alert, recommend a trade or perform a financial action.',
  ]
  return lines.join('\n')
}
