# Phase 9G live evidence pulse

Phase 9G adds the evidence-quality checkpoint that must come before the Phase 9F
impact hypothesis. It tells a user whether the latest available market
observations are current and complete enough for the review they are performing.

## Real problem statement

**Freshness blindness during fast-moving events:** a market value can appear
current even when its source is missing, its timestamp is old, its coverage is
partial or its clock is wrong. Investors, analysts and globally exposed
operators can mistake availability for recency and recency for licensed
real-time evidence.

The live evidence pulse keeps value, change, source, timestamp, age and
completeness together. It fails closed when evidence is missing, stale,
future-dated, invalid or outside the user's selected review window.

## What Phase 9G does

- Reuses the route-scoped market observations already loaded by TradePulse.
- Classifies timestamps as recent, aging, stale, missing, invalid or
  future-dated with a five-minute clock-skew tolerance.
- Lets the user choose a 15-minute, 60-minute, four-hour or 24-hour review
  window without changing the underlying observation.
- Shows complete coverage, within-window coverage, recent, aging, stale,
  blocked and distinct-source totals.
- Orders blocked evidence first so gaps cannot be hidden below healthy rows.
- Produces a local-only text report that retains the observation source and
  timestamp.
- Links to the Phase 9F impact brief only after making the evidence state
  visible.

## What “live” means

The pulse recalculates the age of the latest observation available in the
current TradePulse route. It does not call or refresh a provider. “Recent” means
the timestamp is recent; it does not mean the observation is contractually
licensed for real-time customer display.

Demo mode remains deterministic and explicitly labelled. Missing evidence stays
missing. A real licensed feed still requires provider rights, redistribution
entitlements, production credentials, tested mappings, continuous freshness
monitoring, canary evidence, incident ownership and a human release decision.

## Safety and release boundary

Phase 9G adds no migration, provider request, credential, news intake, source
verification, external analytics, message, alert, account provisioning,
personalised advice, order routing, payment, money movement, funding, custody or
settlement.

Publishing the candidate only makes the code reviewable. Building requires
`BUILD_PHASE_9G`; deployment requires `DEPLOY_PHASE_9G`; production verification
requires `VERIFY_WEB_PHASE_9G`. The feature cannot invoke any of those actions.
