import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clipboard,
  Clock3,
  Download,
  Gauge,
  RefreshCw,
  ShieldCheck,
  XCircle,
} from 'lucide-react'
import { useMemo, useState } from 'react'

import {
  buildLiveEvidencePulse,
  liveEvidencePulseText,
  type EvidenceDecisionState,
} from '../lib/liveEvidencePulse'
import type { MarketAssetSnapshot } from '../types/domain'
import '../live-evidence-pulse.css'

type LiveEvidencePulsePanelProps = {
  marketAssets: MarketAssetSnapshot[]
  marketLoading: boolean
  marketError: string | null
  demoMode: boolean
}

const decisionCopy: Record<EvidenceDecisionState, string> = {
  reviewable: 'Reviewable with current evidence',
  caution: 'Review with freshness caution',
  blocked: 'Time-sensitive conclusion blocked',
}

const decisionIcon = {
  reviewable: CheckCircle2,
  caution: AlertTriangle,
  blocked: XCircle,
}

function formatPrice(value: number | null) {
  return value === null ? 'Unavailable' : value.toLocaleString('en-GB', { maximumFractionDigits: 4 })
}

function formatChange(value: number | null) {
  if (value === null) return 'Change unavailable'
  return `${value > 0 ? '+' : ''}${value.toFixed(2)}%`
}

export function LiveEvidencePulsePanel({
  marketAssets,
  marketLoading,
  marketError,
  demoMode,
}: LiveEvidencePulsePanelProps) {
  const [reviewWindowMinutes, setReviewWindowMinutes] = useState(60)
  const [evaluatedAt, setEvaluatedAt] = useState(() => Date.now())
  const [notice, setNotice] = useState<string | null>(null)
  const pulse = useMemo(
    () => buildLiveEvidencePulse(marketAssets, reviewWindowMinutes, evaluatedAt),
    [evaluatedAt, marketAssets, reviewWindowMinutes],
  )
  const DecisionIcon = decisionIcon[pulse.decisionState]

  const recalculate = () => {
    setEvaluatedAt(Date.now())
    setNotice('Observation ages recalculated locally. No provider refresh was requested.')
  }

  const copyReport = async () => {
    await navigator.clipboard.writeText(liveEvidencePulseText(pulse, demoMode))
    setNotice('Local evidence report copied. Confirm source rights and timestamps before sharing it.')
  }

  const downloadReport = () => {
    const blob = new Blob([liveEvidencePulseText(pulse, demoMode)], { type: 'text/plain' })
    const href = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = href
    anchor.download = 'tradepulse-live-evidence-pulse.txt'
    anchor.click()
    URL.revokeObjectURL(href)
    setNotice('Local evidence report downloaded. No observation or market data was uploaded.')
  }

  return (
    <section id="live-evidence-pulse" className="live-evidence-pulse product-workspace" aria-labelledby="live-evidence-title">
      <div className="evidence-pulse-hero">
        <div>
          <span className="evidence-pulse-status"><Activity size={15} /> Phase 9G freshness and coverage control</span>
          <h2 id="live-evidence-title">Know whether the evidence is current enough before interpreting the market.</h2>
          <p>
            Inspect value, source, observation time and age together. TradePulse flags stale, missing,
            invalid and future-dated evidence before it can quietly support a time-sensitive conclusion.
          </p>
        </div>
        <aside aria-label="Real-time problem statement">
          <strong>The real-time problem</strong>
          <p>A price can look current while its source, timestamp or coverage is incomplete. That freshness blindness creates false confidence during fast-moving events.</p>
          <span><Clock3 size={15} /> Recency + provenance + completeness</span>
        </aside>
      </div>

      <div className="evidence-pulse-boundary" role="note">
        <ShieldCheck size={18} />
        <div>
          <strong>{demoMode ? 'Curated demo evidence is active' : 'Recent does not mean licensed real-time'}</strong>
          <span>{demoMode
            ? 'These deterministic observations test the workflow only. They are not a provider feed or decision input.'
            : 'The latest available stored observation retains its own source and time. Provider rights and entitlement remain a separate release gate.'}</span>
        </div>
      </div>

      <section className="evidence-pulse-controls" aria-labelledby="evidence-pulse-control-title">
        <div>
          <Gauge size={18} />
          <div><h3 id="evidence-pulse-control-title">Evidence review window</h3><span>Choose how old an observation may be for this review.</span></div>
        </div>
        <label>
          Maximum age
          <select value={reviewWindowMinutes} onChange={(event) => setReviewWindowMinutes(Number(event.target.value))}>
            <option value={15}>15 minutes · fast event</option>
            <option value={60}>60 minutes · intraday review</option>
            <option value={240}>4 hours · operating review</option>
            <option value={1440}>24 hours · daily context</option>
          </select>
        </label>
        <button type="button" className="secondary-button" onClick={recalculate}><RefreshCw size={15} /> Recalculate age</button>
      </section>

      {marketLoading ? <p className="evidence-pulse-message" role="status">Loading the latest available governed observations…</p> : null}
      {marketError ? <p className="evidence-pulse-message" role="alert">{marketError} Evidence readiness remains blocked; no replacement value is invented.</p> : null}

      <section className={`evidence-pulse-decision ${pulse.decisionState}`} aria-label="Evidence decision state">
        <DecisionIcon size={22} />
        <div><strong>{decisionCopy[pulse.decisionState]}</strong><span>Evaluated {new Date(pulse.evaluatedAt).toLocaleString()}</span></div>
        <small>{pulse.withinWindowCount}/{pulse.totalCount} within the selected window</small>
      </section>

      <div className="evidence-pulse-summary" aria-label="Evidence pulse summary">
        <article><strong>{pulse.coveragePercent}%</strong><span>complete coverage</span><small>{pulse.completeCount}/{pulse.totalCount} observations</small></article>
        <article><strong>{pulse.recentCount}</strong><span>recent</span><small>15 minutes or less</small></article>
        <article><strong>{pulse.agingCount}</strong><span>aging</span><small>inside selected window</small></article>
        <article><strong>{pulse.staleCount}</strong><span>stale</span><small>reference context</small></article>
        <article><strong>{pulse.blockedCount}</strong><span>blocked</span><small>missing or outside window</small></article>
        <article><strong>{pulse.sourceCount}</strong><span>labelled sources</span><small>rights not inferred</small></article>
      </div>

      <section className="evidence-pulse-table" aria-labelledby="evidence-pulse-observations-title">
        <div className="evidence-pulse-heading">
          <div><Activity size={18} /><h3 id="evidence-pulse-observations-title">Observation evidence</h3></div>
          <small>Worst state first · no hidden gaps</small>
        </div>
        {pulse.observations.length ? (
          <div className="evidence-pulse-list">
            {pulse.observations.map((item) => {
              const StatusIcon = decisionIcon[item.decisionState]
              return (
                <article key={`${item.symbol}-${item.observedAt ?? 'missing'}`}>
                  <header>
                    <div><strong>{item.symbol}</strong><span>{item.name} · {item.assetType}</span></div>
                    <span className={`evidence-state ${item.decisionState}`}><StatusIcon size={14} /> {item.decisionState}</span>
                  </header>
                  <div className="evidence-pulse-value"><strong>{formatPrice(item.price)}</strong><span>{formatChange(item.changePercent)}</span></div>
                  <dl>
                    <div><dt>Freshness</dt><dd>{item.freshnessLabel}</dd></div>
                    <div><dt>Source</dt><dd>{item.source ?? 'Unavailable'}</dd></div>
                    <div><dt>Observed</dt><dd>{item.observedAt ? new Date(item.observedAt).toLocaleString() : 'Unavailable'}</dd></div>
                  </dl>
                  <p>{item.reason}</p>
                </article>
              )
            })}
          </div>
        ) : <p className="evidence-pulse-message">No observations are available. A time-sensitive conclusion is blocked rather than filled with sample data.</p>}
      </section>

      <div className="evidence-pulse-actions">
        <div>
          <strong>Use the evidence state before opening an impact brief.</strong>
          <span>No source is refreshed, verified, licensed or promoted by this screen.</span>
        </div>
        <a className="secondary-button" href="#market-impact-brief">Open impact brief</a>
        <button type="button" className="secondary-button" onClick={() => void copyReport()}><Clipboard size={15} /> Copy report</button>
        <button type="button" className="primary-button" onClick={downloadReport}><Download size={15} /> Download local report</button>
      </div>
      {notice ? <p className="evidence-pulse-notice" role="status">{notice}</p> : null}
    </section>
  )
}
