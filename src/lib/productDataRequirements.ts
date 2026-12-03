import type { ProductHref } from '../components/ProductNavigation'

export type ProductDataDomain = 'markets' | 'trade' | 'forecasts' | 'equity' | 'globalAccess'

const routeDataRequirements: Partial<
  Record<ProductHref, readonly ProductDataDomain[]>
> = {
  '#analytics-studio': ['markets', 'trade', 'forecasts', 'equity'],
  '#live-evidence-pulse': ['markets'],
  '#market-impact-brief': ['markets'],
  '#agentic-ai': ['forecasts', 'equity'],
  '#markets': ['markets', 'trade'],
  '#trade-data': ['trade'],
  '#forecasts': ['forecasts'],
  '#stock-research': ['equity'],
  '#global-access': ['globalAccess'],
  '#research-copilot': ['equity'],
  '#paper-investing': ['markets'],
  '#payments': ['markets'],
}

const noDataRequirements: readonly ProductDataDomain[] = []

export function productDataRequirements(
  href: ProductHref,
): readonly ProductDataDomain[] {
  return routeDataRequirements[href] ?? noDataRequirements
}
