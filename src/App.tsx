import { lazy, Suspense, useEffect, useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  TrendingUp,
} from 'lucide-react'

import { GuidedOnboarding } from './components/GuidedOnboarding'
import { AccountMenu } from './components/AccountMenu'
import { PlatformReadiness } from './components/PlatformReadiness'
import { ProductErrorBoundary } from './components/ProductErrorBoundary'
import { ProductPageHeader } from './components/ProductPageHeader'
import {
  ProductNavigation,
  productHrefFromHash,
  productLabelFromHref,
  type ProductHref,
} from './components/ProductNavigation'
import { SystemStatusPanel } from './components/SystemStatusPanel'
import { productDataRequirements } from './lib/productDataRequirements'
import {
  DEMO_MODE_EVENT,
  isDemoModeEnabled,
  setDemoModeEnabled,
} from './lib/demoMode'
import { recordLocalWorkspaceVisit } from './lib/trustLayer'
import { supabase } from './lib/supabase/client'
import type {
  BeneficiaryProtectionRule,
  PaymentComplianceRequirement,
  PaymentMoneyMovementRequirement,
  PaymentSandboxLedgerTemplate,
  PaymentSandboxTransferStage,
  GlobalMarketAccessRecord,
  MarketAssetSnapshot,
  MarketForecast,
  EquityResearchSnapshot,
  PaymentCorridorRoute,
  TradeDashboard,
  TradeKpi,
} from './types/domain'

const AcademyPanel = lazy(() => import('./components/AcademyPanel').then((module) => ({
  default: module.AcademyPanel,
})))
const AnalyticsStudioPanel = lazy(() => import('./components/AnalyticsStudioPanel').then((module) => ({
  default: module.AnalyticsStudioPanel,
})))
const AgenticInvestingPanel = lazy(() => import('./components/AgenticInvestingPanel').then((module) => ({
  default: module.AgenticInvestingPanel,
})))
const GlobalEventIntelligencePanel = lazy(() => import('./components/GlobalEventIntelligencePanel').then((module) => ({
  default: module.GlobalEventIntelligencePanel,
})))
const EvidenceCorroborationPanel = lazy(() => import('./components/EvidenceCorroborationPanel').then((module) => ({
  default: module.EvidenceCorroborationPanel,
})))
const GlobalCountryCoveragePanel = lazy(() => import('./components/GlobalCountryCoveragePanel').then((module) => ({
  default: module.GlobalCountryCoveragePanel,
})))
const GlobalDependencyTransmissionPanel = lazy(() => import('./components/GlobalDependencyTransmissionPanel').then((module) => ({
  default: module.GlobalDependencyTransmissionPanel,
})))
const GlobalObservationProvenancePanel = lazy(() => import('./components/GlobalObservationProvenancePanel').then((module) => ({
  default: module.GlobalObservationProvenancePanel,
})))
const GlobalProviderCertificationPanel = lazy(() => import('./components/GlobalProviderCertificationPanel').then((module) => ({
  default: module.GlobalProviderCertificationPanel,
})))
const GlobalProviderContractTestPanel = lazy(() => import('./components/GlobalProviderContractTestPanel').then((module) => ({
  default: module.GlobalProviderContractTestPanel,
})))
const GlobalProviderCandidateReviewPanel = lazy(() => import('./components/GlobalProviderCandidateReviewPanel').then((module) => ({
  default: module.GlobalProviderCandidateReviewPanel,
})))
const GlobalProviderReviewGovernancePanel = lazy(() => import('./components/GlobalProviderReviewGovernancePanel').then((module) => ({
  default: module.GlobalProviderReviewGovernancePanel,
})))
const GlobalProviderReviewDecisionPanel = lazy(() => import('./components/GlobalProviderReviewDecisionPanel').then((module) => ({
  default: module.GlobalProviderReviewDecisionPanel,
})))
const GlobalProviderDecisionRecoveryPanel = lazy(() => import('./components/GlobalProviderDecisionRecoveryPanel').then((module) => ({
  default: module.GlobalProviderDecisionRecoveryPanel,
})))
const GlobalProviderActivationReadinessPanel = lazy(() => import('./components/GlobalProviderActivationReadinessPanel').then((module) => ({
  default: module.GlobalProviderActivationReadinessPanel,
})))
const GlobalProviderActivationRehearsalPanel = lazy(() => import('./components/GlobalProviderActivationRehearsalPanel').then((module) => ({
  default: module.GlobalProviderActivationRehearsalPanel,
})))
const ExternalAudienceLaunchReadinessPanel = lazy(() => import('./components/ExternalAudienceLaunchReadinessPanel').then((module) => ({
  default: module.ExternalAudienceLaunchReadinessPanel,
})))
const LicensedLiveDataIntegrationPanel = lazy(() => import('./components/LicensedLiveDataIntegrationPanel'))
const LicensedProviderCommercialReadinessPanel = lazy(() => import('./components/LicensedProviderCommercialReadinessPanel'))
const ControlledAudiencePilotOperatingModelPanel = lazy(() => import('./components/ControlledAudiencePilotOperatingModelPanel'))
const ControlledPilotActivationPanel = lazy(() => import('./components/ControlledPilotActivationPanel'))
const LicensedRealtimeDataActivationPanel = lazy(() => import('./components/LicensedRealtimeDataActivationPanel'))
const AccountSecurityPanel = lazy(() => import('./components/AccountSecurityPanel').then((module) => ({
  default: module.AccountSecurityPanel,
})))
const BetaOperationsPanel = lazy(() => import('./components/BetaOperationsPanel').then((module) => ({
  default: module.BetaOperationsPanel,
})))
const ApprovedTesterPilotPanel = lazy(() => import('./components/ApprovedTesterPilotPanel').then((module) => ({
  default: module.ApprovedTesterPilotPanel,
})))
const BetaHardeningPanel = lazy(() => import('./components/BetaHardeningPanel').then((module) => ({
  default: module.BetaHardeningPanel,
})))
const CustomerPrivacyPanel = lazy(() => import('./components/CustomerPrivacyPanel').then((module) => ({
  default: module.CustomerPrivacyPanel,
})))
const DataTrustNotificationPanel = lazy(() => import('./components/DataTrustNotificationPanel').then((module) => ({
  default: module.DataTrustNotificationPanel,
})))
const MonetizationPanel = lazy(() => import('./components/MonetizationPanel').then((module) => ({
  default: module.MonetizationPanel,
})))
const CustomerExperiencePanel = lazy(() => import('./components/CustomerExperiencePanel').then((module) => ({
  default: module.CustomerExperiencePanel,
})))
const CustomerSupportPanel = lazy(() => import('./components/CustomerSupportPanel').then((module) => ({
  default: module.CustomerSupportPanel,
})))
const BusinessWorkspacePanel = lazy(() => import('./components/BusinessWorkspacePanel').then((module) => ({
  default: module.BusinessWorkspacePanel,
})))
const BusinessResearchPanel = lazy(() => import('./components/BusinessResearchPanel').then((module) => ({
  default: module.BusinessResearchPanel,
})))
const BrokerageReadinessPanel = lazy(() => import('./components/BrokerageReadinessPanel').then((module) => ({
  default: module.BrokerageReadinessPanel,
})))
const RegulatedPreflightPanel = lazy(() => import('./components/RegulatedPreflightPanel').then((module) => ({
  default: module.RegulatedPreflightPanel,
})))
const SandboxOrderLifecyclePanel = lazy(() => import('./components/SandboxOrderLifecyclePanel').then((module) => ({
  default: module.SandboxOrderLifecyclePanel,
})))
const LiveTradingReadinessPanel = lazy(() => import('./components/LiveTradingReadinessPanel').then((module) => ({
  default: module.LiveTradingReadinessPanel,
})))
const ForecastPanel = lazy(() => import('./components/ForecastPanel').then((module) => ({
  default: module.ForecastPanel,
})))
const GlobalEquityResearchPanel = lazy(() => import('./components/GlobalEquityResearchPanel').then((module) => ({
  default: module.GlobalEquityResearchPanel,
})))
const GlobalMarketAccessPanel = lazy(() => import('./components/GlobalMarketAccessPanel').then((module) => ({
  default: module.GlobalMarketAccessPanel,
})))
const InternationalPaperTradingPanel = lazy(() => import('./components/InternationalPaperTradingPanel').then((module) => ({
  default: module.InternationalPaperTradingPanel,
})))
const OptionsPaperTradingPanel = lazy(() => import('./components/OptionsPaperTradingPanel').then((module) => ({
  default: module.OptionsPaperTradingPanel,
})))
const GlobalBrokerageCustodyPanel = lazy(() => import('./components/GlobalBrokerageCustodyPanel').then((module) => ({
  default: module.GlobalBrokerageCustodyPanel,
})))
const ControlledLiveRolloutPanel = lazy(() => import('./components/ControlledLiveRolloutPanel').then((module) => ({
  default: module.ControlledLiveRolloutPanel,
})))
const PaymentQuotePanel = lazy(() => import('./components/PaymentQuotePanel').then((module) => ({
  default: module.PaymentQuotePanel,
})))
const PaperInvestingPanel = lazy(() => import('./components/PaperInvestingPanel').then((module) => ({
  default: module.PaperInvestingPanel,
})))
const PortfolioRiskCommandCenter = lazy(() => import('./components/PortfolioRiskCommandCenter').then((module) => ({
  default: module.PortfolioRiskCommandCenter,
})))
const ResearchCopilotPanel = lazy(() => import('./components/ResearchCopilotPanel').then((module) => ({
  default: module.ResearchCopilotPanel,
})))
const TradeTrendChart = lazy(() => import('./components/TradeTrendChart').then((module) => ({
  default: module.TradeTrendChart,
})))
const TrustCenterPanel = lazy(() => import('./components/TrustCenterPanel').then((module) => ({
  default: module.TrustCenterPanel,
})))
const LiveDemoPanel = lazy(() => import('./components/LiveDemoPanel').then((module) => ({
  default: module.LiveDemoPanel,
})))
const DemoModeBanner = lazy(() => import('./components/DemoModeBanner').then((module) => ({
  default: module.DemoModeBanner,
})))
const DemoFeedbackPanel = lazy(() => import('./components/DemoFeedbackPanel').then((module) => ({
  default: module.DemoFeedbackPanel,
})))
const AudienceInsightsPanel = lazy(() => import('./components/AudienceInsightsPanel').then((module) => ({
  default: module.AudienceInsightsPanel,
})))
const AudiencePilotDecisionPanel = lazy(() => import('./components/AudiencePilotDecisionPanel').then((module) => ({
  default: module.AudiencePilotDecisionPanel,
})))
const AudiencePilotLaunchKitPanel = lazy(() => import('./components/AudiencePilotLaunchKitPanel').then((module) => ({
  default: module.AudiencePilotLaunchKitPanel,
})))
const MarketImpactBriefPanel = lazy(() => import('./components/MarketImpactBriefPanel').then((module) => ({
  default: module.MarketImpactBriefPanel,
})))
const LiveEvidencePulsePanel = lazy(() => import('./components/LiveEvidencePulsePanel').then((module) => ({
  default: module.LiveEvidencePulsePanel,
})))

function SectionLoader({ label }: { label: string }) {
  return (
    <div className="deferred-section-placeholder" role="status">
      <span className="deferred-section-pulse" />
      <strong>{label}</strong>
      <small>Loading optimized product module</small>
    </div>
  )
}

const emptyKpis: TradeKpi[] = [
  {
    label: 'Tracked trade volume',
    value: '—',
    change: '—',
    note: 'Awaiting synchronized trade data',
    tone: 'neutral',
  },
  {
    label: 'Export growth',
    value: '—',
    change: '—',
    note: 'Awaiting synchronized trade data',
    tone: 'neutral',
  },
  {
    label: 'Import growth',
    value: '—',
    change: '—',
    note: 'Awaiting synchronized trade data',
    tone: 'neutral',
  },
  {
    label: 'Trade balance',
    value: '—',
    change: '—',
    note: 'Awaiting synchronized trade data',
    tone: 'neutral',
  },
]

const emptyTradeDashboard: TradeDashboard = {
  kpis: emptyKpis,
  trend: [],
  countries: [],
}

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  notation: 'compact',
  maximumFractionDigits: 1,
})

function formatMarketPrice(symbol: string, price: number | null) {
  if (price === null) {
    return '—'
  }

  if (symbol === 'EURUSD') {
    return price.toFixed(4)
  }

  if (symbol === 'USDINR') {
    return price.toFixed(2)
  }

  return `$${price.toFixed(2)}`
}

function formatGrowth(value: number | null) {
  if (value === null) {
    return '—'
  }

  return `${value >= 0 ? '+' : ''}${value.toFixed(1)}%`
}

async function loadProductData<T>(
  query: () => Promise<T>,
  setValue: (value: T) => void,
  setLoading: (value: boolean) => void,
  setError: (value: string | null) => void,
  errorMessage: string,
) {
  setLoading(true)
  try {
    setValue(await query())
    setError(null)
  } catch (error) {
    console.error(errorMessage, error)
    setError(errorMessage)
  } finally {
    setLoading(false)
  }
}

function App() {
  const [activeHref, setActiveHref] = useState<ProductHref>(() =>
    productHrefFromHash(window.location.hash),
  )
  const [marketAssets, setMarketAssets] = useState<MarketAssetSnapshot[]>([])
  const [tradeDashboard, setTradeDashboard] = useState<TradeDashboard>(
    emptyTradeDashboard,
  )
  const [forecasts, setForecasts] = useState<MarketForecast[]>([])
  const [equityResearch, setEquityResearch] = useState<EquityResearchSnapshot[]>([])
  const [globalMarketAccess, setGlobalMarketAccess] = useState<GlobalMarketAccessRecord[]>([])
  const [corridorRoutes, setCorridorRoutes] = useState<PaymentCorridorRoute[]>([])
  const [beneficiaryProtectionRules, setBeneficiaryProtectionRules] = useState<BeneficiaryProtectionRule[]>([])
  const [paymentComplianceRequirements, setPaymentComplianceRequirements] = useState<PaymentComplianceRequirement[]>([])
  const [paymentSandboxTransferStages, setPaymentSandboxTransferStages] = useState<PaymentSandboxTransferStage[]>([])
  const [paymentSandboxLedgerTemplates, setPaymentSandboxLedgerTemplates] = useState<PaymentSandboxLedgerTemplate[]>([])
  const [paymentMoneyMovementRequirements, setPaymentMoneyMovementRequirements] = useState<PaymentMoneyMovementRequirement[]>([])
  const [marketLoading, setMarketLoading] = useState(true)
  const [tradeLoading, setTradeLoading] = useState(true)
  const [forecastLoading, setForecastLoading] = useState(true)
  const [equityResearchLoading, setEquityResearchLoading] = useState(true)
  const [globalMarketAccessLoading, setGlobalMarketAccessLoading] = useState(true)
  const [paymentLoading, setPaymentLoading] = useState(true)
  const [marketError, setMarketError] = useState<string | null>(null)
  const [tradeError, setTradeError] = useState<string | null>(null)
  const [forecastError, setForecastError] = useState<string | null>(null)
  const [equityResearchError, setEquityResearchError] = useState<string | null>(null)
  const [globalMarketAccessError, setGlobalMarketAccessError] = useState<string | null>(null)
  const [paymentError, setPaymentError] = useState<string | null>(null)
  const [demoMode, setDemoMode] = useState(() => isDemoModeEnabled())

  useEffect(() => {
    const followDemoMode = (event: Event) => {
      const enabled = (event as CustomEvent<{ enabled: boolean }>).detail.enabled
      setDemoMode(enabled)
    }
    window.addEventListener(DEMO_MODE_EVENT, followDemoMode)
    return () => window.removeEventListener(DEMO_MODE_EVENT, followDemoMode)
  }, [])

  useEffect(() => {
    const followRoute = () => setActiveHref(productHrefFromHash(window.location.hash))
    window.addEventListener('hashchange', followRoute)
    followRoute()
    return () => window.removeEventListener('hashchange', followRoute)
  }, [])

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      document.querySelector(activeHref)?.scrollIntoView({ block: 'start' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [activeHref])

  useEffect(() => {
    recordLocalWorkspaceVisit(activeHref, productLabelFromHref(activeHref))
  }, [activeHref])

  useEffect(() => {
    if (!demoMode) return
    void import('./lib/demoFeedback').then(({ recordDemoRouteVisit }) => {
      recordDemoRouteVisit(activeHref)
    })
  }, [activeHref, demoMode])

  useEffect(() => {
    const dataRequirements = productDataRequirements(activeHref)
    if (dataRequirements.length === 0) return
    const queryRequirements = dataRequirements

    const demoDomains = dataRequirements.filter((domain) => domain !== 'globalAccess')
    if (demoMode && demoDomains.length > 0) {
      let active = true
      void import('./lib/demoExperience').then((demo) => {
        if (!active) return
        setMarketAssets(demo.demoMarketAssets)
        setTradeDashboard(demo.demoTradeDashboard)
        setForecasts(demo.demoForecasts)
        setEquityResearch(demo.demoEquityResearch)
        setMarketLoading(false)
        setTradeLoading(false)
        setForecastLoading(false)
        setEquityResearchLoading(false)
        setMarketError(null)
        setTradeError(null)
        setForecastError(null)
        setEquityResearchError(null)
      })

      return () => { active = false }
    }

    const referenceData = () => import('./lib/queries/referenceData')
    const loadMarkets = () => loadProductData(
      () => referenceData().then(({ getMarketAssets }) => getMarketAssets()),
      setMarketAssets,
      setMarketLoading,
      setMarketError,
      'Unable to load synchronized market data.',
    )
    const loadTrade = () => loadProductData(
      () => referenceData().then(({ getTradeDashboard }) => getTradeDashboard()),
      setTradeDashboard,
      setTradeLoading,
      setTradeError,
      'Unable to load synchronized trade data.',
    )
    const loadForecasts = () => loadProductData(
      () => referenceData().then(({ getLatestForecasts }) => getLatestForecasts()),
      setForecasts,
      setForecastLoading,
      setForecastError,
      'Forecast output is temporarily unavailable.',
    )
    const loadEquityResearch = () => loadProductData(
      () => import('./lib/queries/equityResearch')
        .then(({ getGlobalEquityResearch }) => getGlobalEquityResearch()),
      setEquityResearch,
      setEquityResearchLoading,
      setEquityResearchError,
      'Unable to load the equity research registry.',
    )
    const loadGlobalMarketAccess = () => loadProductData(
      () => import('./lib/queries/globalMarketAccess')
        .then(({ getGlobalMarketAccessReference }) => getGlobalMarketAccessReference()),
      setGlobalMarketAccess,
      setGlobalMarketAccessLoading,
      setGlobalMarketAccessError,
      'Unable to load global venue and instrument references.',
    )

    const loaders = {
      markets: loadMarkets,
      trade: loadTrade,
      forecasts: loadForecasts,
      equity: loadEquityResearch,
      globalAccess: loadGlobalMarketAccess,
    }
    queryRequirements.forEach((domain) => void loaders[domain]())

    const refreshTimers = new Map<string, number>()
    const scheduleRefresh = (key: string, refresh: () => void) => {
      const existing = refreshTimers.get(key)
      if (existing !== undefined) window.clearTimeout(existing)
      refreshTimers.set(key, window.setTimeout(() => {
        refreshTimers.delete(key)
        refresh()
      }, 300))
    }

    const has = (domain: keyof typeof loaders) => queryRequirements.includes(domain)
    const scheduleDomain = (domain: keyof typeof loaders) => {
      scheduleRefresh(domain, () => void loaders[domain]())
    }
    const refreshForecastConsumers = () => {
      if (has('forecasts')) scheduleDomain('forecasts')
      if (has('equity')) scheduleDomain('equity')
    }

    const forecastConsumers = has('forecasts') || has('equity')
    const subscriptions: Array<[
      boolean,
      string,
      () => void,
      ('*' | 'INSERT')?,
    ]> = [
      [has('markets'), 'market_observations', () => scheduleDomain('markets')],
      [has('trade'), 'trade_observations', () => scheduleDomain('trade')],
      [forecastConsumers, 'market_forecasts', refreshForecastConsumers],
      [forecastConsumers, 'forecast_reliability_snapshots', refreshForecastConsumers, 'INSERT'],
      [has('equity'), 'equity_research_scores', () => scheduleDomain('equity')],
    ]

    let scopedChannel = supabase.channel(`tradepulse-product-data-${activeHref.slice(1)}`)
    subscriptions.forEach(([enabled, table, refresh, event = '*']) => {
      if (enabled) {
        scopedChannel = scopedChannel.on(
          'postgres_changes',
          { event, schema: 'public', table },
          refresh,
        )
      }
    })

    const channel = scopedChannel.subscribe()

    return () => {
      refreshTimers.forEach((timer) => window.clearTimeout(timer))
      void supabase.removeChannel(channel)
    }
  }, [activeHref, demoMode])

  useEffect(() => {
    if (activeHref !== '#payments') return

    void loadProductData(
      () => import('./lib/queries/referenceData')
        .then(async ({ getBeneficiaryProtectionRules, getPaymentComplianceRequirements, getPaymentCorridorIntelligence, getPaymentMoneyMovementRequirements, getPaymentSandboxLedgerTemplates, getPaymentSandboxTransferStages }) => {
          const [routes, protectionRules, complianceRequirements, transferStages, ledgerTemplates, moneyMovementRequirements] = await Promise.all([
            getPaymentCorridorIntelligence(),
            getBeneficiaryProtectionRules(),
            getPaymentComplianceRequirements(),
            getPaymentSandboxTransferStages(),
            getPaymentSandboxLedgerTemplates(),
            getPaymentMoneyMovementRequirements(),
          ])
          return { routes, protectionRules, complianceRequirements, transferStages, ledgerTemplates, moneyMovementRequirements }
        }),
      ({ routes, protectionRules, complianceRequirements, transferStages, ledgerTemplates, moneyMovementRequirements }) => {
        setCorridorRoutes(routes)
        setBeneficiaryProtectionRules(protectionRules)
        setPaymentComplianceRequirements(complianceRequirements)
        setPaymentSandboxTransferStages(transferStages)
        setPaymentSandboxLedgerTemplates(ledgerTemplates)
        setPaymentMoneyMovementRequirements(moneyMovementRequirements)
      },
      setPaymentLoading,
      setPaymentError,
      'Payment corridor configuration is unavailable.',
    )
  }, [activeHref])

  const markets = marketAssets.map((asset) => {
    const change = asset.change_percent
    const tone =
      change === null ? 'neutral' : change >= 0 ? 'positive' : 'negative'

    return {
      ...asset,
      value: formatMarketPrice(asset.symbol, asset.price),
      change:
        change === null
          ? '—'
          : `${change >= 0 ? '+' : ''}${change.toFixed(2)}%`,
      tone,
    }
  })

  const startDemo = () => {
    void import('./lib/demoFeedback').then(({ resetDemoJourney }) => {
      resetDemoJourney()
      setDemoModeEnabled(true)
      window.location.hash = '#live-evidence-pulse'
    })
  }

  const exitDemo = () => {
    setDemoModeEnabled(false)
  }

  return (
    <div className="app-shell" id="dashboard">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <GuidedOnboarding />
      <header className="topbar">
        <a className="brand-wrap" href="#live-demo" aria-label="TradePulse AI home">
          <div className="brand-mark">
            <TrendingUp size={18} />
          </div>

          <div className="brand-copy">
            <span className="brand-name">TradePulse AI</span>
            <span className="brand-stage">Audience demo</span>
          </div>
        </a>

        <ProductNavigation activeHref={activeHref} />

        <div className="topbar-account-cluster">
          <span className="environment-pill">Data intelligence</span>
          <AccountMenu />
        </div>
      </header>

      <main className="dashboard" id="main-content" tabIndex={-1}>
        <ProductPageHeader activeHref={activeHref} />

        {demoMode ? (
          <Suspense fallback={null}>
            <DemoModeBanner onExit={exitDemo} />
          </Suspense>
        ) : null}

        {activeHref === '#live-evidence-pulse' ? (
          <ProductErrorBoundary title="The live evidence pulse is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Live evidence pulse" />}>
              <LiveEvidencePulsePanel
                marketAssets={marketAssets}
                marketLoading={marketLoading}
                marketError={marketError}
                demoMode={demoMode}
              />
            </Suspense>
          </ProductErrorBoundary>
        ) : null}

        {activeHref === '#market-impact-brief' ? (
          <ProductErrorBoundary title="The market impact brief is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Event-to-market impact brief" />}>
              <MarketImpactBriefPanel
                marketAssets={marketAssets}
                marketLoading={marketLoading}
                marketError={marketError}
                demoMode={demoMode}
              />
            </Suspense>
          </ProductErrorBoundary>
        ) : null}

        {activeHref === '#live-demo' ? (
          <LiveDemoPanel
            demoMode={demoMode}
            onStartDemo={startDemo}
            onExitDemo={exitDemo}
          />
        ) : null}

        {activeHref === '#demo-feedback' ? (
          <ProductErrorBoundary title="The audience debrief is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Audience debrief" />}>
              <DemoFeedbackPanel />
            </Suspense>
          </ProductErrorBoundary>
        ) : null}

        {activeHref === '#audience-insights' ? (
          <ProductErrorBoundary title="Audience insight synthesis is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Audience insight synthesis" />}>
              <AudienceInsightsPanel />
            </Suspense>
          </ProductErrorBoundary>
        ) : null}

        {activeHref === '#audience-pilot-decision' ? (
          <ProductErrorBoundary title="The audience pilot decision brief is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Audience pilot decision brief" />}>
              <AudiencePilotDecisionPanel />
            </Suspense>
          </ProductErrorBoundary>
        ) : null}

        {activeHref === '#audience-pilot-launch-kit' ? (
          <ProductErrorBoundary title="The audience pilot launch kit is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Audience pilot launch kit" />}>
              <AudiencePilotLaunchKitPanel />
            </Suspense>
          </ProductErrorBoundary>
        ) : null}

        {activeHref === '#dashboard' ? (
          <div className="overview-workspace" aria-label="TradePulse workspaces">
            <PlatformReadiness />
            <SystemStatusPanel />
          </div>
        ) : null}

        {activeHref === '#system-status' ? <SystemStatusPanel /> : null}

        {activeHref === '#trust-center' ? <section id="trust-center" className="product-workspace">
          <ProductErrorBoundary title="The Trust Center is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="TradePulse Trust Center" />}>
              <TrustCenterPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#analytics-studio' ? <section id="analytics-studio" className="product-workspace">
          <ProductErrorBoundary title="Analytics Studio is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Governed Analytics Studio" />}>
              <AnalyticsStudioPanel
                marketAssets={marketAssets}
                forecasts={forecasts}
                equityResearch={equityResearch}
                tradeDashboard={tradeDashboard}
              />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#agentic-ai' ? <section id="agentic-ai" className="product-workspace">
          <ProductErrorBoundary title="The TradePulse Agent workspace is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Private agentic AI workspace" />}>
              <AgenticInvestingPanel securities={equityResearch} />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#global-events' ? <section id="global-events" className="product-workspace">
          <ProductErrorBoundary title="Global event intelligence is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Global event intelligence engine" />}>
              <GlobalEventIntelligencePanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#evidence-operations' ? <section id="evidence-operations" className="product-workspace">
          <ProductErrorBoundary title="Global evidence operations are temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Global evidence operations" />}>
              <EvidenceCorroborationPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#country-coverage' ? <section id="country-coverage" className="product-workspace">
          <ProductErrorBoundary title="Global country coverage is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Global country coverage fabric" />}>
              <GlobalCountryCoveragePanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#dependency-intelligence' ? <section id="dependency-intelligence" className="product-workspace">
          <ProductErrorBoundary title="Global dependency intelligence is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Global dependency and transmission fabric" />}>
              <GlobalDependencyTransmissionPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#observation-intake' ? <section id="observation-intake" className="product-workspace">
          <ProductErrorBoundary title="Global observation provenance is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Global observation provenance and quarantine fabric" />}>
              <GlobalObservationProvenancePanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#provider-certification' ? <section id="provider-certification" className="product-workspace">
          <ProductErrorBoundary title="Provider certification readiness is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Provider certification and isolated intake readiness" />}>
              <GlobalProviderCertificationPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#provider-contract-tests' ? <section id="provider-contract-tests" className="product-workspace">
          <ProductErrorBoundary title="Provider contract-test readiness is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Provider-neutral contract-test laboratory" />}>
              <GlobalProviderContractTestPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#provider-candidate-review' ? <section id="provider-candidate-review" className="product-workspace">
          <ProductErrorBoundary title="Provider candidate-review readiness is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Provider candidate evidence review" />}>
              <GlobalProviderCandidateReviewPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#provider-review-governance' ? <section id="provider-review-governance" className="product-workspace">
          <ProductErrorBoundary title="Provider review-governance readiness is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Provider review authority and evidence custody" />}>
              <GlobalProviderReviewGovernancePanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#provider-review-decisions' ? <section id="provider-review-decisions" className="product-workspace">
          <ProductErrorBoundary title="Provider review decision readiness is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Provider review decisions and audit controls" />}>
              <GlobalProviderReviewDecisionPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#provider-decision-recovery' ? <section id="provider-decision-recovery" className="product-workspace">
          <ProductErrorBoundary title="Provider decision recovery controls are temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Provider decision recovery and revocation controls" />}>
              <GlobalProviderDecisionRecoveryPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#provider-activation-readiness' ? <section id="provider-activation-readiness" className="product-workspace">
          <ProductErrorBoundary title="Provider activation readiness is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Provider activation authorization and change controls" />}>
              <GlobalProviderActivationReadinessPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#provider-activation-rehearsal' ? <section id="provider-activation-rehearsal" className="product-workspace">
          <ProductErrorBoundary title="Provider activation rehearsal is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Provider activation rehearsal and rollback verification" />}>
              <GlobalProviderActivationRehearsalPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#audience-launch-readiness' ? <section id="audience-launch-readiness" className="product-workspace">
          <ProductErrorBoundary title="External audience launch readiness is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="External audience launch readiness" />}>
              <ExternalAudienceLaunchReadinessPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#licensed-live-data' ? <section id="licensed-live-data" className="product-workspace">
          <ProductErrorBoundary title="Live-data readiness is unavailable">
            <Suspense fallback={<SectionLoader label="Live data" />}>
              <LicensedLiveDataIntegrationPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#provider-commercial-readiness' ? <section id="provider-commercial-readiness" className="product-workspace">
          <ProductErrorBoundary title="Licensed-provider commercial readiness is unavailable">
            <Suspense fallback={<SectionLoader label="Provider commercial readiness" />}>
              <LicensedProviderCommercialReadinessPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#audience-pilot-plan' ? <section id="audience-pilot-plan" className="product-workspace">
          <ProductErrorBoundary title="Controlled-audience pilot operating model is unavailable">
            <Suspense fallback={<SectionLoader label="Controlled-audience pilot operating model" />}>
              <ControlledAudiencePilotOperatingModelPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#pilot-activation' ? <section id="pilot-activation" className="product-workspace">
          <ProductErrorBoundary title="Controlled pilot activation readiness is unavailable">
            <Suspense fallback={<SectionLoader label="Controlled pilot activation readiness" />}>
              <ControlledPilotActivationPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#realtime-data-activation' ? <section id="realtime-data-activation" className="product-workspace">
          <ProductErrorBoundary title="Licensed real-time data activation readiness is unavailable">
            <Suspense fallback={<SectionLoader label="Licensed real-time data activation readiness" />}>
              <LicensedRealtimeDataActivationPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#account-security' ? <section id="account-security" className="product-workspace">
          <ProductErrorBoundary title="Account security is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Account Security Center" />}>
              <AccountSecurityPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#beta-operations' ? <section id="beta-operations" className="product-workspace">
          <ProductErrorBoundary title="Beta operations are temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Controlled-beta launch center" />}>
              <BetaOperationsPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#customer-privacy' ? <section id="customer-privacy" className="product-workspace">
          <ProductErrorBoundary title="Privacy controls are temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Data Control Center" />}>
              <CustomerPrivacyPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#data-trust' ? <section id="data-trust" className="product-workspace">
          <ProductErrorBoundary title="Data trust controls are temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Data Trust and Notifications" />}>
              <DataTrustNotificationPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#plans' ? <section id="plans" className="product-workspace">
          <ProductErrorBoundary title="Commercial plans are temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Plans and Entitlements" />}>
              <MonetizationPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#customer-experience' ? <section id="customer-experience" className="product-workspace">
          <ProductErrorBoundary title="Customer experience controls are temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Customer Experience" />}>
              <CustomerExperiencePanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#customer-support' ? <section id="customer-support" className="product-workspace">
          <ProductErrorBoundary title="Customer support is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Customer Support" />}>
              <CustomerSupportPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#approved-pilot' ? <section id="approved-pilot" className="product-workspace">
          <ProductErrorBoundary title="The approved tester pilot is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Approved Tester Pilot" />}>
              <ApprovedTesterPilotPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#beta-hardening' ? <section id="beta-hardening" className="product-workspace">
          <ProductErrorBoundary title="The beta hardening center is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Beta Hardening Center" />}>
              <BetaHardeningPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#business-workspace' ? <section id="business-workspace" className="product-workspace">
          <ProductErrorBoundary title="Business workspace is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Business Workspace" />}>
              <BusinessWorkspacePanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#business-research' ? <section id="business-research" className="product-workspace">
          <ProductErrorBoundary title="Shared Business research is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Shared Business Research" />}>
              <BusinessResearchPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#stock-research' ? <section id="stock-research" className="product-workspace">
          <ProductErrorBoundary title="Stock research is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Stock research" />}>
              <GlobalEquityResearchPanel
                securities={equityResearch}
                loading={equityResearchLoading}
                error={equityResearchError}
              />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#global-access' ? <section id="global-access" className="product-workspace">
          <ProductErrorBoundary title="Global market intelligence is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Global market intelligence" />}>
              <GlobalMarketAccessPanel
                records={globalMarketAccess}
                loading={globalMarketAccessLoading}
                error={globalMarketAccessError}
              />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#research-copilot' ? <section id="research-copilot" className="product-workspace">
          <ProductErrorBoundary title="The research copilot is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="AI research copilot" />}>
              <ResearchCopilotPanel
                securities={equityResearch}
                researchLoading={equityResearchLoading}
              />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#academy' ? <section id="academy" className="product-workspace">
          <ProductErrorBoundary title="TradePulse Academy is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="TradePulse Academy" />}>
              <AcademyPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#markets' ? <section className="kpi-grid" aria-label="Trade performance indicators">
          {(tradeDashboard.kpis.length > 0
            ? tradeDashboard.kpis
            : emptyKpis
          ).map((kpi) => {
            const TrendIcon =
              kpi.tone === 'negative' ? ArrowDownRight : ArrowUpRight

            return (
              <article key={kpi.label} className="kpi-card">
                <div className="kpi-header">
                  <span>{kpi.label}</span>
                  <span className={`trend-pill ${kpi.tone}`}>
                    <TrendIcon size={14} /> {kpi.change}
                  </span>
                </div>
                <div className="kpi-value">{kpi.value}</div>
                <div className="kpi-note">{kpi.note}</div>
              </article>
            )
          })}
        </section> : null}

        {activeHref === '#markets' ? <section id="markets" className="product-workspace">
          <section className="content-grid">
          <article className="panel market-panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Market overview</p>
                <h2>Latest synchronized prices</h2>
              </div>
              <span className="source-label">Supabase snapshot</span>
            </div>

            <div className="market-grid">
              {marketLoading ? (
                <div className="market-state" role="status">
                  Loading market data…
                </div>
              ) : marketError ? (
                <div className="market-state" role="alert">
                  {marketError}
                </div>
              ) : markets.length === 0 ? (
                <div className="market-state" role="status">
                  No market assets are configured.
                </div>
              ) : (
                markets.map((market) => (
                  <div key={market.symbol} className="market-card">
                    <div className="market-title-row">
                      <span className="market-label">{market.symbol}</span>
                      <span className={`market-chip ${market.tone}`}>
                        {market.change}
                      </span>
                    </div>
                    <div className="market-value">{market.value}</div>
                    <div className="market-footnote">
                      {market.observed_at
                        ? `Updated ${new Date(market.observed_at).toLocaleString()}`
                        : 'Awaiting provider data'}
                    </div>
                  </div>
                ))
              )}
            </div>
          </article>

            <ProductErrorBoundary title="Trade trend visualization is temporarily unavailable">
              <Suspense fallback={<SectionLoader label="Global trade trends" />}>
                <TradeTrendChart
                  dashboard={tradeDashboard}
                  loading={tradeLoading}
                  error={tradeError}
                />
              </Suspense>
            </ProductErrorBoundary>
          </section>
        </section> : null}

        {activeHref === '#forecasts' ? <section id="forecasts" className="product-workspace">
          <ProductErrorBoundary title="Forecast intelligence is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Forecast intelligence" />}>
              <div className="feature-grid">
                <ForecastPanel
                  forecasts={forecasts}
                  loading={forecastLoading}
                  error={forecastError}
                />
              </div>
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#paper-investing' ? <section id="paper-investing" className="product-workspace">
          <ProductErrorBoundary title="Paper investing is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Paper investing" />}>
              <PaperInvestingPanel marketAssets={marketAssets} />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#international-paper' ? <section id="international-paper" className="product-workspace">
          <ProductErrorBoundary title="International paper trading is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="International paper trading" />}>
              <InternationalPaperTradingPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#options-paper' ? <section id="options-paper" className="product-workspace">
          <ProductErrorBoundary title="Options paper education is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Options education and paper trading" />}>
              <OptionsPaperTradingPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#brokerage-custody' ? <section id="brokerage-custody" className="product-workspace">
          <ProductErrorBoundary title="Global brokerage and custody orchestration is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Global brokerage and custody orchestration" />}>
              <GlobalBrokerageCustodyPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#risk-command-center' ? <section id="risk-command-center" className="product-workspace">
          <ProductErrorBoundary title="The risk command center is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Portfolio risk command center" />}>
              <PortfolioRiskCommandCenter />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#brokerage-readiness' ? <section id="brokerage-readiness" className="product-workspace">
          <ProductErrorBoundary title="Brokerage readiness is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Brokerage readiness" />}>
              <BrokerageReadinessPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#regulated-preflight' ? <section id="regulated-preflight" className="product-workspace">
          <ProductErrorBoundary title="Regulated preflight is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Regulated preflight" />}>
              <RegulatedPreflightPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#sandbox-orders' ? <section id="sandbox-orders" className="product-workspace">
          <ProductErrorBoundary title="Sandbox order lifecycle is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Sandbox order lifecycle" />}>
              <SandboxOrderLifecyclePanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#live-readiness' ? <section id="live-readiness" className="product-workspace">
          <ProductErrorBoundary title="Live trading readiness is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Live trading readiness" />}>
              <LiveTradingReadinessPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#live-rollout' ? <section id="live-rollout" className="product-workspace">
          <ProductErrorBoundary title="Controlled international rollout is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Controlled international rollout" />}>
              <ControlledLiveRolloutPanel />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        {activeHref === '#trade-data' ? <section className="panel table-panel product-workspace" id="trade-data">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Country intelligence</p>
              <h2>Tracked cross-border volume leaders</h2>
            </div>
            <span className="source-label">Latest verified period</span>
          </div>

          {tradeLoading ? (
            <div className="table-empty" role="status">Loading country data…</div>
          ) : tradeError ? (
            <div className="table-empty" role="alert">{tradeError}</div>
          ) : tradeDashboard.countries.length === 0 ? (
            <div className="table-empty" role="status">
              Country rankings will appear after verified observations are synchronized.
            </div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Country</th>
                    <th>Exports</th>
                    <th>Imports</th>
                    <th>Trade balance</th>
                    <th>Growth</th>
                    <th>Period</th>
                  </tr>
                </thead>
                <tbody>
                  {tradeDashboard.countries.map((country) => (
                    <tr key={country.isoCode}>
                      <td className="country-cell">
                        <div className="country-flag">{country.isoCode}</div>
                        {country.country}
                      </td>
                      <td>{usd.format(country.exports)}</td>
                      <td>{usd.format(country.imports)}</td>
                      <td className={country.balance < 0 ? 'negative-text' : 'positive-text'}>
                        {usd.format(country.balance)}
                      </td>
                      <td className="growth-cell">
                        <span className={`growth-pill ${
                          country.growthPercent !== null && country.growthPercent < 0
                            ? 'negative'
                            : country.growthPercent === null
                              ? 'neutral'
                              : ''
                        }`}>
                          {formatGrowth(country.growthPercent)}
                        </span>
                      </td>
                      <td>{country.periodDate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section> : null}

        {activeHref === '#payments' ? <section id="payments" className="product-workspace">
          <ProductErrorBoundary title="Payment sandbox lifecycle is temporarily unavailable">
            <Suspense fallback={<SectionLoader label="Cross-border sandbox transfer controls" />}>
              <PaymentQuotePanel
                routes={corridorRoutes}
                beneficiaryProtectionRules={beneficiaryProtectionRules}
                complianceRequirements={paymentComplianceRequirements}
                sandboxTransferStages={paymentSandboxTransferStages}
                sandboxLedgerTemplates={paymentSandboxLedgerTemplates}
                moneyMovementRequirements={paymentMoneyMovementRequirements}
                marketAssets={marketAssets}
                loading={paymentLoading}
                error={paymentError}
              />
            </Suspense>
          </ProductErrorBoundary>
        </section> : null}

        <footer className="product-footer">
          <span>TradePulse AI · Research, learning and paper-investing foundation</span>
          <span>
            Research classifications and forecasts are not financial advice.{' '}
            <a href="/privacy.html">Privacy</a> · <a href="/terms.html">Terms</a>
          </span>
        </footer>
      </main>
    </div>
  )
}

export default App
