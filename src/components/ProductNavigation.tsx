import { ChevronDown, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent } from 'react'
import type { MouseEvent as ReactMouseEvent } from 'react'

export type ProductHref = `#${string}`
type NavItem = { label: string; href: ProductHref }
type NavGroup = { label: string; items: NavItem[] }

export const productNavigation: NavGroup[] = [
  {
    label: 'Demo',
    items: [
      { label: 'Live demo', href: '#live-demo' },
      { label: 'Live evidence pulse', href: '#live-evidence-pulse' },
      { label: 'Market impact brief', href: '#market-impact-brief' },
      { label: 'Audience debrief', href: '#demo-feedback' },
      { label: 'Audience insights', href: '#audience-insights' },
      { label: 'Analytics Studio', href: '#analytics-studio' },
      { label: 'Stock research', href: '#stock-research' },
      { label: 'Markets', href: '#markets' },
      { label: 'Forecasts', href: '#forecasts' },
      { label: 'Trade data', href: '#trade-data' },
    ],
  },
  {
    label: 'Research',
    items: [
      { label: 'Global access', href: '#global-access' },
      { label: 'Global events', href: '#global-events' },
      { label: 'Evidence operations', href: '#evidence-operations' },
      { label: 'Country coverage', href: '#country-coverage' },
      { label: 'Dependency intelligence', href: '#dependency-intelligence' },
      { label: 'Observation intake', href: '#observation-intake' },
      { label: 'TradePulse Agent', href: '#agentic-ai' },
      { label: 'AI Copilot', href: '#research-copilot' },
      { label: 'Team research', href: '#business-research' },
    ],
  },
  {
    label: 'Learn & practise',
    items: [
      { label: 'Academy', href: '#academy' },
      { label: 'Paper investing', href: '#paper-investing' },
      { label: 'Global paper lab', href: '#international-paper' },
      { label: 'Options paper lab', href: '#options-paper' },
      { label: 'Risk center', href: '#risk-command-center' },
    ],
  },
  {
    label: 'Business',
    items: [
      { label: 'Pilot decision brief', href: '#audience-pilot-decision' },
      { label: 'Pilot launch kit', href: '#audience-pilot-launch-kit' },
      { label: 'Audience pilot plan', href: '#audience-pilot-plan' },
      { label: 'Pilot activation', href: '#pilot-activation' },
      { label: 'Workspace', href: '#business-workspace' },
      { label: 'Plans', href: '#plans' },
      { label: 'Support', href: '#customer-support' },
    ],
  },
  {
    label: 'Trust & account',
    items: [
      { label: 'Dashboard', href: '#dashboard' },
      { label: 'System status', href: '#system-status' },
      { label: 'Data trust', href: '#data-trust' },
      { label: 'Trust center', href: '#trust-center' },
      { label: 'Beta operations', href: '#beta-operations' },
      { label: 'Approved pilot', href: '#approved-pilot' },
      { label: 'Beta hardening', href: '#beta-hardening' },
      { label: 'Security', href: '#account-security' },
      { label: 'Privacy', href: '#customer-privacy' },
      { label: 'Experience', href: '#customer-experience' },
    ],
  },
  {
    label: 'Readiness controls',
    items: [
      { label: 'Provider certification', href: '#provider-certification' },
      { label: 'Contract test lab', href: '#provider-contract-tests' },
      { label: 'Candidate evidence', href: '#provider-candidate-review' },
      { label: 'Review governance', href: '#provider-review-governance' },
      { label: 'Review decisions', href: '#provider-review-decisions' },
      { label: 'Decision recovery', href: '#provider-decision-recovery' },
      { label: 'Activation readiness', href: '#provider-activation-readiness' },
      { label: 'Activation rehearsal', href: '#provider-activation-rehearsal' },
      { label: 'Audience launch readiness', href: '#audience-launch-readiness' },
      { label: 'Live data', href: '#licensed-live-data' },
      { label: 'Real-time activation', href: '#realtime-data-activation' },
      { label: 'Provider commercial readiness', href: '#provider-commercial-readiness' },
      { label: 'Brokerage & custody', href: '#brokerage-custody' },
      { label: 'Brokerage readiness', href: '#brokerage-readiness' },
      { label: 'Regulated preflight', href: '#regulated-preflight' },
      { label: 'Sandbox orders', href: '#sandbox-orders' },
      { label: 'Live readiness', href: '#live-readiness' },
      { label: 'Controlled rollout', href: '#live-rollout' },
      { label: 'Payment readiness', href: '#payments' },
    ],
  },
]

const productHrefs = new Set(
  productNavigation.flatMap((group) => group.items.map((item) => item.href)),
)

export function productHrefFromHash(hash: string): ProductHref {
  return productHrefs.has(hash as ProductHref)
    ? hash as ProductHref
    : '#live-demo'
}

export function productLabelFromHref(href: ProductHref) {
  return productNavigation
    .flatMap((group) => group.items)
    .find((item) => item.href === href)?.label ?? 'Live demo'
}

export function ProductNavigation({ activeHref }: { activeHref: ProductHref }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setMobileOpen(false)
      document
        .querySelectorAll<HTMLDetailsElement>('.nav-group[open]')
        .forEach((details) => details.removeAttribute('open'))
    }
    window.addEventListener('keydown', onKey)

    return () => {
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  const activeGroup =
    productNavigation.find((group) =>
      group.items.some((item) => item.href === activeHref),
    )?.label ?? 'Demo'

  const follow = (event: ReactMouseEvent<HTMLAnchorElement>) => {
    setMobileOpen(false)
    event.currentTarget.closest('details')?.removeAttribute('open')
  }

  const toggleGroup = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    const details = event.currentTarget.closest('details')
    if (details) details.open = !details.open
  }

  return (
    <>
      <nav className="product-nav-desktop" aria-label="Product navigation">
        {productNavigation.map((group) => (
          <details
            className={group.label === activeGroup ? 'nav-group active' : 'nav-group'}
            key={group.label}
          >
            <summary onKeyDown={toggleGroup}>
              {group.label}
              <ChevronDown size={14} />
            </summary>
            <div className="nav-menu">
              {group.items.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={item.href === activeHref ? 'page' : undefined}
                  onClick={follow}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </details>
        ))}
      </nav>

      <button
        className="mobile-nav-toggle"
        type="button"
        aria-label={mobileOpen ? 'Close product navigation' : 'Open product navigation'}
        aria-expanded={mobileOpen}
        aria-controls="mobile-product-navigation"
        onClick={() => setMobileOpen((value) => !value)}
      >
        {mobileOpen ? <X size={19} /> : <Menu size={19} />}
        <span>{activeGroup}</span>
      </button>

      <nav
        id="mobile-product-navigation"
        className={mobileOpen ? 'mobile-product-nav open' : 'mobile-product-nav'}
        aria-label="Mobile product navigation"
        aria-hidden={!mobileOpen}
      >
        {productNavigation.map((group) => (
          <section key={group.label}>
            <h2>{group.label}</h2>
            {group.items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={item.href === activeHref ? 'page' : undefined}
                onClick={follow}
              >
                {item.label}
              </a>
            ))}
          </section>
        ))}
      </nav>
    </>
  )
}
