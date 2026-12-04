# TradePulse AI product roadmap

This roadmap keeps intelligence, trading execution and payment execution as
separate risk domains. A strong forecast is not permission to place a trade,
and a payment quote is not permission to move funds.

## Phase 1 — trusted data platform

**Goal:** every displayed number is traceable to a source and timestamp.

- Server-side adapters for FX, commodities, indices, country economics and
  trade observations.
- Normalized contracts, freshness rules, schema validation and sync audit logs.
- Authentication, profiles, plan limits, watchlists and market alerts.
- Realtime dashboard states with explicit loading, stale, missing and error
  handling.
- Data-quality monitoring for duplicates, gaps, stale sources and reconciliation.

**Exit gate:** agreed data sources are licensed, automated syncs are observable,
and no prototype value is presented as live data.

## Phase 2 — forecast intelligence and payment sandbox

**Goal:** produce measurable forecasts and safe, non-executable corridor quotes.

- Versioned forecast registry, features, horizons, intervals and confidence.
- Baseline models followed by tree, time-series and ensemble candidates.
- The first production candidate is a Ridge + histogram gradient-boosting
  ensemble with expanding-window validation, baseline comparison and empirical
  residual intervals.
- Walk-forward validation, cost-aware backtests, calibration, drift and champion /
  challenger evaluation.
- Payment corridors, FX references, fee rules, quote expiry and idempotent intent
  records.
- Authentication and audit trails around persisted quotes.

**Exit gate:** forecasts beat named baselines out of sample without leakage;
payment quotes reconcile deterministically; no real-money execution exists.

## Phase 3 — portfolio and paper trading

- Virtual portfolios, orders, fills and position accounting.
- Jurisdiction and instrument-eligibility contracts exist from Phase 2; all
  execution flags remain disabled until the regulated-execution phase.
- Passwordless authentication, virtual cash, transactional fills, simulated
  fees/slippage, idempotency, portfolio limits and service-only execution form
  the first implemented Phase 3 slice.
- Risk limits, drawdown controls, exposure, transparent historical scenarios,
  reconciliation and kill switches are implemented in the Phase 3B command
  center. System-triggered controls require review before release.
- Strategy notebooks promoted through a reviewed model registry.
- Alert delivery and explainable daily briefings.

**Exit gate:** paper-trading reconciliation and risk tests pass over an agreed
evaluation window.

## Phase 3C — global equity research and forecasting

- Global-ready security master with provider identifiers, venue, country,
  currency, sector and explicit data-coverage status.
- Server-side market-data adapters with licensed display controls and no browser
  credentials. The first implementation is a selected-symbol US equity pilot;
  additional venues are enabled only after provider and redistribution review.
- Searchable stock dashboard with verified price history, source timestamps,
  licensed fundamentals and per-stock forecast uncertainty.
- Transparent research ranking across validated forecast, momentum, business
  quality, valuation, risk and data quality, with reasons and risk flags.
- Research classifications remain non-personalized. Personalized buy/sell/hold
  advice requires separate suitability, licensing and compliance approval.

**Exit gate:** agreed venue coverage is licensed, stale/partial feeds are
correctly labeled, model qualification is monitored, and research explanations
reproduce their stored component scores.

## Phase 3D — global watchlists and research copilot

- Private plan-limited equity watchlists linked to the licensed security master.
- Daily and on-demand research briefs with model confidence, source timestamps,
  evidence, risk flags and explicit missing-data states.
- Deduplicated research-score, classification, forecast-direction and risk-flag
  monitoring with retained trigger evidence.
- In-app alerts first; email and push require explicit consent, delivery-provider
  review, unsubscribe controls and regional privacy approval.
- Deterministic narration is the first production mode. Any future LLM layer
  must cite stored evidence, pass hallucination evaluation and retain a safe
  non-generative fallback.

**Exit gate:** cross-user isolation tests pass, repeated generation is
idempotent, every brief statement resolves to stored evidence, and alert events
cannot be forged by browser clients.

## Phase 3E — TradePulse Academy and guided onboarding

- Free, versioned courses for platform navigation, forecast literacy, stock
  research, paper trading, portfolio risk and evidence-linked copilot use.
- Restartable guided product tour plus contextual learning links from complex
  trading and research surfaces.
- Server-graded knowledge checks with a protected answer bank, explanations and
  an explicit pass threshold.
- Device-local guest progress and private cross-device progress for signed-in
  users, with service-only completion issuance for future certificates.
- Education is separated from personalized financial advice, suitability and
  authorization to submit any live transaction.

**Exit gate:** public content exposes no answer keys, private learning records
pass cross-user isolation tests, all dashboard links resolve to published
lessons, and course completion cannot be forged by browser clients.

## Phase 4 — regulated brokerage integrations

### Phase 4A — brokerage readiness foundation (implemented)

- Broker-neutral provider registry with explicit regulatory, sandbox,
  certification and production-disabled states.
- Private investor-readiness dashboard covering jurisdiction, identity,
  sanctions/AML, suitability, disclosures, broker connection and funding.
- Server-generated order previews that estimate notional value and preserve
  blocker evidence without creating, routing or submitting an order.
- Immutable current-release execution controls: all previews are non-executable,
  provider routes remain disabled and no browser client can write regulated
  readiness outcomes.
- Versioned brokerage-boundary Academy course and a six-step guided product tour.

**Phase 4A exit gate:** isolated database tests prove the global execution lock,
provider lock, non-forgeable readiness state, consent audit path, preview
idempotency and absence of any live-order table or submission function.

### Phase 4B — broker sandbox certification (implemented)

- Versioned adapter controls for sandbox isolation, secret redaction, account
  normalization, order idempotency and lifecycle, signed webhooks, rate limits,
  outage recovery, reconciliation and the production-route lock.
- Service-only immutable reports with source commit, suite version, bounded
  outcomes and evidence digests; raw provider payloads and credentials are never
  stored in the certification control plane.
- Sanitized provider readiness and per-control status views surface `passed`,
  `failed` and `not_run` states to the product without implying regulatory
  approval.
- All certification runs are database-constrained to `sandbox`, and the live
  execution lock remains independent and disabled.

**Phase 4B exit gate:** clean migration rebuild, certification authorization and
immutability tests, production read-only lock verification, and a complete
broker sandbox report before any provider can enter formal certification.

### Phase 4C — Alpaca Broker API sandbox adapter (implemented)

- Fixed-origin server adapter for the Alpaca Broker API sandbox using Basic
  authentication sourced only from Supabase secrets.
- Read-only asset capability probe with response validation, bounded timeout,
  one safe retry and sanitized errors; account, order and transfer routes are
  not implemented.
- Database-enforced sandbox origin, immutable service-issued health evidence and
  an authenticated product status view with no provider payload or customer data.
- Deployment and production-verification gates for migration 016, active Edge
  Function state, unauthenticated denial and the pre-existing live-order locks.

**Phase 4C exit gate:** mocked adapter tests, isolated database authorization and
immutability tests, production lock smoke checks, then one successful sandbox
credential probe before account mirroring work begins.

### Phase 4D — sanitized Alpaca sandbox account inventory (implemented)

- Exact read-only `GET /v1/accounts?entities=trading_configurations` route with
  the production and query-string route lock preserved to minimize provider data.
- In-memory normalization into aggregate account-status and restriction counts;
  provider identifiers and customer PII are never persisted or returned.
- Append-only snapshot digest and change signal for reconciliation monitoring,
  with authenticated aggregate health in the brokerage-readiness dashboard.
- Dedicated protected Edge Function, database authorization tests, deployment
  gate for migration 017 and unauthenticated HTTP 401 verification.

**Phase 4D exit gate:** mocked account inventory tests, database reconciliation
and immutability tests, then one successful production-hosted sandbox inventory
sync while account connection and all order capabilities remain disabled.

### Phase 4E — broker operations monitoring (implemented)

- Policy-driven adapter and account-inventory freshness thresholds with explicit
  healthy, warning, critical and not-run states.
- Idempotent operational alert lifecycle for provider failures, stale evidence,
  page-limit risk, aggregate restrictions and inventory changes.
- Authenticated control-plane dashboard with next action, open incidents and
  freshness; no provider account identifiers or customer PII are exposed.
- Protected evaluation endpoint, automatic evaluation after probe/inventory
  operations, database authorization tests and production 401 verification.

**Phase 4E exit gate:** migration 018 parity, monitoring lifecycle tests, all
execution locks green, then one protected production evaluation with only
sanitized aggregate alert evidence.

### Phase 4F — paper decision intelligence (implemented)

- Private thesis, conviction and review horizon required for each new paper
  order, with the point-in-time validated forecast and published research state
  captured server-side.
- Immutable decision and outcome evidence that prevents hindsight edits and
  idempotently reuses the original journal entry on request retries.
- Deterministic learning scorecard for forecast-direction accuracy, paper
  decision return and forecast error using later synchronized market prices.
- Automatic evaluation during risk refresh, strict user isolation and service-
  only writes; all broker and real-money execution paths remain disabled.

**Phase 4F exit gate:** migration 019 parity, decision lifecycle and isolation
tests, authenticated Edge Function denial checks, and a production paper-order
exercise showing append-only evidence with no live routing or fund movement.

### Phase 4G — forecast reliability and model governance (implemented)

- Deterministic evaluation of matured forecasts against the first eligible
  synchronized observation after their target time.
- Versioned rolling reliability policy for model error versus the no-change
  baseline, direction accuracy, uncertainty calibration and evidence count.
- Append-only per-asset/model/horizon snapshots with provisional, qualified,
  watch and suspended states plus sanitized drift events.
- A display-qualified forecast boundary that automatically removes suspended
  model versions from both market and equity research dashboards.
- Cost-aware walk-forward backtests and held-out interval coverage retained in
  every newly generated ML forecast.

**Phase 4G exit gate:** migration 020 parity, deterministic lifecycle and
authorization tests, cost-aware ML tests, active protected evaluator, production
HTTP 401 denial and confirmation that no suspended model appears in a public
forecast view.

### Phase 4H — product performance foundation (implemented)

- Shared authentication state with one Supabase session subscription for every
  private research, Academy, simulation, risk and brokerage surface.
- Visibility-aware lazy loading for large product modules and chart dependencies,
  with payment configuration withheld from startup work.
- Debounced realtime invalidation so synchronized data bursts produce bounded
  dashboard refreshes instead of one query fan-out per database event.
- Isolated module error boundaries, reduced-motion loading behavior and explicit
  browser bundle budgets enforced during CI.

**Phase 4H exit gate:** typecheck and production build pass, bundle budgets remain
green, the initial HTML preloads no chart or deferred product chunk, and exactly
one browser authentication listener owns session lifecycle state.

### Phase 4I — customer trust and security foundation (implemented)

- Per-user, per-route authenticated API abuse limits with short-lived,
  service-only database evidence and customer-safe retry responses.
- Constant-time scheduler-secret validation, internal endpoint CORS isolation,
  bounded mutation bodies, request identifiers and defensive API headers.
- CodeQL security-extended analysis for TypeScript, Python and workflows,
  dependency-diff enforcement, production dependency audit and automated update
  proposals.
- Private vulnerability-reporting policy, production security checklist and
  explicit controls that preserve sandbox-only brokerage and non-executable
  payment behavior.

**Phase 4I exit gate:** migration 021 parity, abuse-control and Edge security
tests, green CodeQL/dependency review, production 401 denial, internal CORS
isolation and all live execution and fund-movement locks unchanged.

### Phase 4J — platform observability and incident readiness (implemented)

- Versioned service policies define customer visibility, freshness thresholds,
  availability objectives and initial latency objectives without claiming a
  contractual SLA.
- A five-minute database evaluator consolidates sanitized platform, data,
  forecast and broker-sandbox evidence and dynamically detects stopped
  monitoring rather than leaving a stale green status.
- Append-only health and incident-transition evidence drives a customer-safe
  status panel, 30-day availability measurement and explicit error-budget state.
- Every Edge Function emits one bounded structured completion record with an
  interaction reference and no identity, credential, payload or financial data.
- A NIST-aligned incident runbook defines severity, roles, containment,
  communications, recovery, evidence and post-incident learning.

**Phase 4J exit gate:** migration 022 parity, scheduler and incident lifecycle
tests, structured telemetry tests, active protected evaluator, unauthenticated
HTTP 401 and internal CORS isolation, public status sanitization and all live
execution and fund-movement locks unchanged.

### Phase 4K — customer account security center (implemented)

- Optional TOTP authenticator enrollment with a fail-closed challenge gate for
  every account that has a verified factor.
- Enrolled-session `aal2` step-up enforcement at both the product shell and
  sensitive paper, indicative quote and brokerage-readiness Edge boundaries.
- Explicit current-device sign-out and other-session revocation that preserves
  the verified session instead of relying on ambiguous global sign-out defaults.
- Private service-synchronized security posture and append-only customer history
  with no token, factor secret, one-time code, email, IP or device fingerprint.
- Production MFA, SMTP, redirect, notification, abuse-control and recovery
  checklist with no administrator recovery bypass.

**Phase 4K exit gate:** migration 023 parity, account isolation and append-only
tests, MFA helper tests, active account-security function, production HTTP 401,
successful enrolled-session step-up and all live execution and fund-movement
locks unchanged.

### Phase 4L — customer privacy and data control (implemented)

- Private, opt-in product analytics and research-update preferences with no
  preselected consent and a versioned policy reference.
- Identity-bound access/export and account-deletion requests with one active
  request per type, explicit status and customer-visible history.
- Enrolled accounts require an AAL2 session before a rights request is accepted;
  browser roles cannot forge, complete or reject a request.
- Account deletion is queued for protected review and can be cancelled while
  pending. No browser action directly destroys data or activates execution.

**Phase 4L exit gate:** migration 024 parity, cross-user RLS and privilege tests,
idempotent request creation, verified-session enforcement for enrolled accounts,
and all live execution and fund-movement locks unchanged.

### Phase 4M — data trust and notification consent (implemented)

- Versioned freshness, completeness, duplicate and synchronization policies for
  market, trade and source-operation datasets.
- Protected service evaluation writes append-only sanitized evidence and a
  customer-visible current state without provider payloads or credentials.
- Private notification category and channel intent with explicit opt-in defaults,
  one-click external-channel unsubscribe and append-only consent history.
- Email and push delivery remain technically disabled until provider, regional
  privacy, deliverability and abuse-control approval; in-app alerts remain the
  only active delivery surface.

**Phase 4M exit gate:** migration 025 parity, service-only evaluator tests,
notification isolation and append-only consent tests, production HTTP 401 and
internal CORS isolation, with all live execution and fund-movement locks unchanged.

### Phase 4N — monetization foundation (implemented)

- Versioned Free, Pro and Business catalog in USD and GBP with normalized,
  customer-visible entitlements instead of new hard-coded commercial limits.
- Private subscription lifecycle, append-only events and hourly fail-closed
  reconciliation of expired trials back to Free access.
- A one-time 14-day Pro trial requires authentication, collects no payment method
  and cannot create a checkout session, charge, refund or fund movement.
- Service-only, idempotent, non-billable usage evidence supports future plan
  analytics without becoming a financial or accounting ledger.
- Billing-provider abstraction is database-locked with checkout, charge collection
  and customer portal disabled until provider, tax and entity approval.

**Phase 4N exit gate:** migration 026 parity, subscription isolation, append-only
history, trial idempotency, expiry reconciliation and explicit absence of payment
and live-order objects, with all execution locks unchanged.

### Phase 4O — customer experience foundation (implemented)

- Unified signed-in profile for locale, time zone, theme and display density.
- Durable guided onboarding across devices with bounded, append-only evidence.
- User-controlled reduced motion and high contrast preferences.
- Installable mobile web app with a static-assets-only service-worker boundary.
- No device fingerprints, behavioral tracking, auth caching or account-data caching.

**Phase 4O exit gate:** migration 027 parity, private preference and onboarding
tests, static-only PWA cache verification and unchanged payment and execution locks.

### Phase 4P — customer feedback and support (implemented)

- Authenticated, private intake for bugs, product feedback, data questions and account help.
- Customer-visible opaque support references and request history.
- Server-side content bounds and per-account abuse controls.
- No attachments, credentials, device fingerprints, provider payloads or trade instructions.

**Phase 4P exit gate:** migration 028 parity, cross-user isolation, protected
status history and unchanged payment, brokerage and execution locks.

### Phase 4Q — Business workspace foundation (implemented)

- Private organization profiles and customer-visible workspace identity.
- Owner, admin, analyst and viewer role vocabulary with server-controlled membership.
- Append-only workspace evidence and one owned workspace per customer.
- Invitations, shared portfolios, organization billing and trading remain disabled.

**Phase 4Q exit gate:** migration 031 parity, cross-workspace isolation, role
escalation prevention, append-only evidence and unchanged execution locks.

### Phase 4R — Business team access (implemented)

- Seven-day in-app invitations matched to a verified signed-in email.
- Owner/admin member visibility and protected non-owner removal.
- Seat-limit enforcement across active memberships and pending invitations.
- External email, organization billing, shared portfolios and trading remain disabled.

**Phase 4R exit gate:** migration 032 parity, invitation identity matching,
single-use acceptance, owner protection and unchanged billing and execution locks.

### Phase 4S — shared Business research (implemented)

- Role-controlled team research collections over covered instruments.
- Evidence-based research theses and bounded watch/positive/neutral/cautious stances.
- Owner, admin and analyst editors with read-only viewers.
- Append-only research evidence without personalized advice or order routing.

**Phase 4S exit gate:** migration 033 parity, viewer write denial, collection and
item bounds, append-only evidence and unchanged billing and execution locks.

### Phase 4T — production web-release foundation (implemented)

- Validated public Supabase runtime configuration with server-secret rejection.
- Host-neutral SPA routing, PWA assets, cache controls and browser security headers.
- Release artifact checks reject source maps, local environment files and secret markers.
- Manual, environment-protected and commit-addressed web artifact workflow.

**Phase 4T exit gate:** green application build, bundle budgets, release-boundary
checks and successful `BUILD_PHASE_4T` artifact creation from `main`.

### Phase 4U — navigation and mobile UX consolidation (implemented)

- Five stable product groups replace the crowded flat application navigation.
- All 20 existing destinations remain available across desktop and mobile.
- Active-section state, keyboard escape handling and mobile touch targets are explicit.
- CI and production web releases enforce the navigation-to-section contract.

**Phase 4U exit gate:** green type-check, application build, bundle and release
budgets, navigation contract and successful `BUILD_PHASE_4U` artifact creation
from `main`.

### Phase 4V — accessibility, security and browser regression (implemented)

- Desktop and mobile Chromium exercise the controlled-beta customer journey.
- WCAG A/AA automation covers the product shell and first-run guide.
- Keyboard focus, grouped navigation, mobile overflow and guest execution locks are pinned.
- Security contracts guard browser policy, unsafe DOM use and customer/internal Edge Functions.

**Phase 4V exit gate:** green desktop/mobile browser suite, accessibility scan,
security contract, shared authentication tests and successful `BUILD_PHASE_4V`
artifact creation from `main`.

### Phase 4W — controlled-beta release candidate (implemented)

- Machine-readable artifact manifest states audience, release status and hard locks.
- One readiness contract joins build, browser, security, migration and release evidence.
- Customer capabilities, deliberate limitations and manual launch prerequisites are explicit.
- The protected workflow emits an immutable commit-addressed beta candidate artifact.

**Phase 4W exit gate:** green application, browser, security and beta-readiness
checks plus successful `BUILD_PHASE_4W` artifact creation from `main`.

### Phase 4X — Cloudflare Pages deployment foundation (implemented)

- Cloudflare Pages is selected for the controlled-beta static web application.
- A protected manual workflow rebuilds, validates and deploys an immutable commit.
- Live HTTPS smoke checks prove security headers, release identity and hard locks.
- Public-domain approval, Auth redirects and external tester invitations stay manual.

**Phase 4X exit gate:** green application and hosting contracts, successful
`BUILD_PHASE_4X` RC2 artifact creation, then a reviewed `DEPLOY_PHASE_4X` run.

### Phase 4Y — production public-read boundary (implemented)

- Explicit grants replace environment-dependent defaults for public web data.
- Security-invoker views retain RLS filtering across their base relations.
- Private customer, execution, payment and quiz-answer records remain denied.
- Production verification runs the browser's anonymous REST read contract.

**Phase 4Y exit gate:** migration 034 parity, successful anonymous REST smoke
checks and unchanged HTTP 401 protection for every private execution surface.

### Phase 4Z — deterministic passwordless authentication (implemented)

- Browser callbacks establish the Supabase session before private modules load.
- Access and refresh tokens are removed from browser history immediately.
- Expired, consumed and incomplete links fail closed with actionable guidance.
- Paper Investing and Security Center return links use approved destinations.
- Browser regression tests prove both successful and failed callback behavior.

**Phase 4Z exit gate:** green callback regression checks, successful
`BUILD_PHASE_4Z` artifact creation, reviewed `DEPLOY_PHASE_4Z` deployment and a
production passwordless sign-in that exposes only private simulation controls.

### Phase 5A — layered product workspaces (implemented)

- The executive dashboard is a concise launchpad instead of one long product scroll.
- Research, forecasting, markets, simulation, risk, business and account tools render as focused hash-routed workspaces.
- Forecast reporting adds instrument, governance and direction filters, report sorting and live summary counts.
- Desktop and mobile navigation, deep links, passwordless return routes and the six-step guide follow the same workspace model.
- Database, model-governance, security and live-execution locks remain unchanged.

**Phase 5A exit gate:** green type, build, bundle, navigation, accessibility,
security and hosting checks, successful `BUILD_PHASE_5A` artifact creation and
a reviewed `DEPLOY_PHASE_5A` deployment.

### Phase 5B — governed enterprise analytics (implemented)

- Analytics Studio introduces reusable subject areas for markets, forecasts, equities and trade.
- Certified metric definitions expose formula, grain and source-to-report lineage.
- Report consumers can apply slicers, cross-filter distributions, sort rows and drill into governed evidence.
- Saved views remain device-local and filtered report rows can be exported as CSV.
- Freshness and completeness stay visible; missing evidence is never converted into a live signal.
- The current runtime remains Supabase Postgres behind RLS. The semantic contract is warehouse-ready, but no Snowflake connection is claimed or configured.

**Phase 5B exit gate:** green Analytics Studio contract, desktop/mobile browser
regression, bundle, security and hosting checks, successful `BUILD_PHASE_5B`
artifact creation and a reviewed `DEPLOY_PHASE_5B` deployment.

### Phase 5C — production experience assurance (implemented)

- A production-only Playwright contract visits every public high-risk workspace on desktop and mobile.
- Console errors, uncaught page errors and HTTP 4xx/5xx responses from TradePulse or Supabase fail the release gate.
- Analytics Studio subject switching, cross-filtering, saved views and governed drill-through are exercised against the deployed runtime.
- Guest paper, brokerage and payment execution boundaries are re-proved after deployment.
- The protected deployment workflow runs the browser gate automatically, while a separate read-only workflow can repeat it after releases or incidents.
- No database, Edge Function, authorization, live trading, payment or custody boundary changes in this phase.

**Phase 5C exit gate:** green production-experience contract, desktop/mobile
deployed browser smoke, CI, Security and release checks, successful
`BUILD_PHASE_5C`, reviewed `DEPLOY_PHASE_5C`, and read-only
`VERIFY_WEB_PHASE_5C` evidence.

### Phase 5D — invite-only controlled-beta access (implemented)

- Passwordless entry points share one reviewed access helper and never create a
  new Supabase user implicitly.
- Only pre-provisioned approved email addresses can receive a controlled-beta
  sign-in link; the browser cannot add, approve or invite a tester.
- Customer feedback is intentionally non-enumerating, so an unknown address
  cannot be distinguished from an approved address through the product UI.
- The release manifest, CI, desktop/mobile browser suite and deployed production
  checks pin the invite-only boundary while public research remains available.
- Tester approval, supported jurisdiction, custom SMTP and external invitation
  decisions remain manual launch prerequisites outside the browser application.

**Phase 5D exit gate:** green invite-only access, browser, security, release and
production-experience contracts, successful `BUILD_PHASE_5D`, reviewed
`DEPLOY_PHASE_5D`, and read-only `VERIFY_WEB_PHASE_5D` evidence. No database,
Edge Function, live-trading, payment, custody or advice boundary changes.

### Phase 5E — controlled-beta onboarding and operations (implemented)

- A dedicated Beta launch center replaces scattered onboarding instructions
  with one focused, customer-facing operations workspace.
- Approved testers can see private readiness signals for their identity,
  experience profile, notification controls and support route without exposing
  administrative data or other customers.
- Independent checks use partial-failure handling so a delayed security or
  support service does not hide the remaining customer recovery actions.
- Guided links connect Academy, experience preferences, notification controls,
  Security Center and private support into one ordered beta journey.
- Authenticator enrollment remains recommended rather than falsely mandatory;
  browser-based tester approval and implicit signup remain disabled.
- Research, education and simulation remain separated from advice, live
  execution, checkout, payments, custody and money movement.

**Phase 5E exit gate:** green beta operations, invite-only access, browser,
security, release and production-experience contracts, successful
`BUILD_PHASE_5E`, reviewed `DEPLOY_PHASE_5E`, and read-only
`VERIFY_WEB_PHASE_5E` evidence. No database or Edge Function deployment.

### Phase 5F — route-aware data loading (implemented)

- Every focused workspace declares the market, trade, forecast and equity data
  domains it actually renders instead of inheriting dashboard-wide startup work.
- Dashboard, status, account, privacy, support, experience and beta-operations
  routes issue no shared research-data query and create no shared realtime channel.
- Query modules load on demand; route-scoped realtime subscriptions are removed
  and rebuilt when customers move between workspaces.
- Forecast-linked equity research continues to refresh from forecast reliability
  changes, while unrelated workspaces remain isolated from those events.
- Desktop/mobile browser evidence proves both negative isolation and the positive
  Forecasts loading path; a repository contract pins the complete route matrix.
- Research truth states, invite-only access and every execution hard lock remain
  unchanged.

**Phase 5F exit gate:** green route-aware data, browser, bundle, security,
release and production-experience contracts, successful `BUILD_PHASE_5F`,
reviewed `DEPLOY_PHASE_5F`, and read-only `VERIFY_WEB_PHASE_5F` evidence. No
database or Edge Function deployment.

### Phase 5G — customer trust layer (implemented)

- A dedicated Trust Center defines reviewable evidence receipts for forecasts,
  non-executable brokerage previews and indicative cross-border quotes.
- The Reliability Shield fails safely when customer-safe status evidence is
  missing and the smart alert inbox separates attention from information.
- A customer-clearable, capped financial-flight-recorder foundation records
  workspace visits only in local browser storage; no financial or identity data
  is retained there.
- Context-aware support produces a bounded diagnostic summary without email,
  credentials, account, portfolio or payment details.
- Guided and Professional modes change explanation density without changing
  evidence, authorization, entitlements or hard locks.
- The focused route loads no shared research data and introduces no migration,
  Edge Function or provider integration.

**Phase 5G exit gate:** green trust-layer, route-aware data, browser, bundle,
security, release and production-experience contracts, successful
`BUILD_PHASE_5G`, reviewed `DEPLOY_PHASE_5G`, and read-only
`VERIFY_WEB_PHASE_5G` evidence. Live orders, custody, checkout, payment
execution, charge collection and personalized advice remain hard locked.

### Controlled-beta finish line

The planned product engineering foundation is complete after Phase 4W. Phase
4X adds the selected hosting deployment path, Phase 4Y verifies the live
public-data authorization boundary, and Phase 4Z repairs the passwordless
customer-session callback. Phase 5D makes the deployed account boundary
explicitly invite-only, and Phase 5E gives approved testers a private launch
center for onboarding and operational recovery. Phase 5F limits shared queries
and realtime work to the active product workspace. The candidate remains closed to
external testers until its documented domain, operational, privacy, security
and tester-approval prerequisites are complete. Phase 5G adds the visible trust
and recovery foundation needed before controlled testers evaluate more complex
financial workflows.

### Controlled-beta completion

#### Phase 5H — approved tester pilot (implemented)

- A separate private pilot workspace keeps launch operations and tester missions
  out of the executive dashboard.
- Cohort capacity, schedule and agreement version are database enforced; the
  browser cannot create a cohort, approve a tester or increase capacity.
- Approved testers accept the exact current pilot agreement before recording
  private progress across four fixed research, trust, simulation and recovery
  missions.
- Dedicated pilot feedback and incident categories use the existing private,
  rate-limited support intake with staffed response targets.
- No cohort or tester is activated by code. Jurisdiction, support, legal,
  privacy, security and operational approvals remain manual prerequisites.

**Phase 5H exit gate:** green approved-pilot, database, browser, security,
release and production-experience contracts; reviewed `DEPLOY_DATA_PHASE_5H`;
read-only `VERIFY_DATA_PHASE_5H`; successful `BUILD_PHASE_5H`; reviewed
`DEPLOY_PHASE_5H`; and read-only `VERIFY_WEB_PHASE_5H` evidence. Public signup,
live orders, custody, checkout, payment execution and money movement remain
hard locked.

#### Phase 5I — beta hardening (implemented)

- A focused hardening workspace turns final beta review into four explicit
  customer recovery drills for stale data, identity/session recovery, decision
  evidence and private incident escalation.
- Native controls, live progress, keyboard-safe links and mobile layout closure
  extend accessibility evidence without replacing manual screen-reader review.
- Customer-safe browser diagnostics expose connectivity, viewport overflow,
  reduced-motion preference and Navigation Timing without persistence,
  fingerprinting or external analytics.
- The release manifest and one repository contract join recovery, performance,
  accessibility, production browser and hard-lock evidence into the final
  controlled-beta engineering gate.
- In-product completion is review evidence only. Deployment and external tester
  activation remain protected, manual decisions.

**Phase 5I exit gate:** green beta-hardening, approved-pilot, route-aware data,
browser, bundle, security, release and production-experience contracts;
successful `BUILD_PHASE_5I`; reviewed `DEPLOY_PHASE_5I`; and read-only
`VERIFY_WEB_PHASE_5I` evidence. No database migration or Edge Function is
added, and live orders, custody, checkout, payment execution and money movement
remain hard locked.

### Regulated trading sequence

#### Phase 6A — regulated preflight (implemented)

- A separate private workspace evaluates jurisdiction eligibility, exact current
  disclosures, compliance-managed suitability, reference freshness, market
  session state, total-cost availability and bounded risk evidence.
- Missing policy or evidence fails closed. A current quote never proves an
  executable session, and unavailable fees, taxes or FX costs are never shown
  as zero.
- Reviews are identity-bound, idempotent and auditable. Browser clients cannot
  forge reviews or compliance outcomes; the service-only writer constrains
  every result to blocked and non-executable.
- No brokerage order table or submission function exists. Account funding,
  custody, settlement, checkout, payment execution and money movement remain
  absent.

**Phase 6A exit gate:** green regulated-preflight, database, Edge Function,
browser, security and release contracts; reviewed `DEPLOY_DATA_PHASE_6A`;
read-only `VERIFY_DATA_PHASE_6A`; successful `BUILD_PHASE_6A`; reviewed
`DEPLOY_PHASE_6A`; and read-only `VERIFY_WEB_PHASE_6A` evidence.

#### Phase 6B — partner-sandbox order lifecycle (implemented)

- An internal-only Edge Function submits long-only US-equity limit bracket orders to
  the fixed Alpaca Broker API sandbox origin. Provider credentials and raw
  account identifiers never enter the browser or database.
- UUID command keys, deterministic client order identifiers and provider lookup
  reconciliation make submission idempotent. An ambiguous POST is never
  repeated; a safe lookup determines whether the sandbox accepted it.
- Cancel, replace and reconciliation actions remain internal capabilities. The
  customer workspace is read-only and exposes only sanitized lifecycle states,
  append-only trust receipts and aggregate reconciliation health.
- Active, consented approved-pilot membership, protective take-profit and
  stop-loss prices, quantity/notional ceilings, the sandbox provider route and
  the global live-order lock are enforced before and during persistence.
- Live brokerage, short selling, funding, custody, settlement, checkout,
  payment execution and money movement remain unavailable.

**Phase 6B exit gate:** green sandbox-order lifecycle, regulated-preflight,
database, Edge Function, browser, security and release contracts; reviewed
`DEPLOY_DATA_PHASE_6B`; read-only `VERIFY_DATA_PHASE_6B`; successful
`BUILD_PHASE_6B`; reviewed `DEPLOY_PHASE_6B`; and read-only
`VERIFY_WEB_PHASE_6B` evidence.

### Phase 6C — controlled live-trading readiness (implemented foundation)

- Eighteen independently reviewable jurisdiction, broker, compliance, funding,
  custody, settlement, market-data, risk, monitoring, reconciliation, security,
  incident and customer-protection requirements form a public sanitized ledger.
- Approval decisions are service-only and append-only. Only one-way evidence and
  reviewer fingerprints are retained; raw documents and reviewer identities are
  not stored or exposed.
- The browser is read-only and contains no approval, activation, funding or order
  control. Missing, rejected and expired evidence remains visibly blocking.
- Database constraints keep live routing, browser submission, automatic
  activation, funding, custody, settlement, margin, short selling and kill-switch
  activation false—even when all eighteen evidence items are current.
- A future activation phase remains separate and requires written external
  approvals, dual control, production broker integration and observed drills.

**Phase 6C exit gate:** green live-readiness, sandbox lifecycle, regulated
preflight, database, browser, security and release contracts; reviewed
`DEPLOY_DATA_PHASE_6C`; read-only `VERIFY_DATA_PHASE_6C`; successful
`BUILD_PHASE_6C`; reviewed `DEPLOY_PHASE_6C`; and read-only
`VERIFY_WEB_PHASE_6C` evidence. This exit gate does not authorize live trading.

### Future regulated activation work

- Sandbox account and order mirroring behind separately permissioned services.
- KYC/KYB, AML, sanctions, transaction monitoring, travel-rule applicability,
  suitability, disclosures and regulatory reporting.
- Broker ledger, provider reconciliation, webhooks, retries and disaster recovery.

**Exit gate:** legal, compliance, security, broker and market-data approvals are
written and auditable before any production trade can be submitted.

## Cross-border payments sequence (final execution domain)

### Phase 7A — corridor intelligence (implemented foundation)

- Two reference-only sandbox provider models per enabled corridor expose the
  synchronized FX reference, provider-model rate, spread, known fees, delivered
  amount before unknown tax, effective rate, ETA range and availability reason.
- Tax uncertainty is explicit: unavailable tax remains null and is never shown
  as zero or silently included in a total.
- Customers can compare route evidence but cannot rank automatically, select a
  route, enter beneficiary details, accept a quote, create a transfer or pay.
- Database constraints keep provider connectivity, beneficiary collection,
  quote acceptance, transfer creation, execution, money movement, custody and
  settlement false. Legacy payment intents remain disabled.

**Phase 7A exit gate:** green corridor-intelligence, database, browser,
security and release contracts; reviewed `DEPLOY_DATA_PHASE_7A`; read-only
`VERIFY_DATA_PHASE_7A`; successful `BUILD_PHASE_7A`; reviewed
`DEPLOY_PHASE_7A`; and read-only `VERIFY_WEB_PHASE_7A` evidence. This exit gate
does not authorize payment execution or money movement.

### Phase 7B — beneficiary protection (implemented foundation)

- A synthetic, no-PII rehearsal explains validation, duplicate, cooling-off
  and scam-intervention outcomes before a customer could pay a beneficiary.
- Seven versioned rules produce manual-review, mandatory-pause or blocked
  outcomes with plain-language reasons and safe required responses.
- A no-signal result is informational only and is never labeled approved.
- Database controls keep real beneficiary collection, identifier storage,
  validation-provider connectivity, beneficiary creation, duplicate override,
  cooling-off bypass, quote acceptance, transfers, execution and money movement
  false. No beneficiary record or creation RPC exists.

**Phase 7B exit gate:** green beneficiary-protection, corridor-intelligence,
database, browser, security and release contracts; reviewed
`DEPLOY_DATA_PHASE_7B`; read-only `VERIFY_DATA_PHASE_7B`; successful
`BUILD_PHASE_7B`; reviewed `DEPLOY_PHASE_7B`; and read-only
`VERIFY_WEB_PHASE_7B` evidence. This gate does not authorize collecting a real
beneficiary or moving money.

### Phase 7C — compliance orchestration (implemented foundation)

- A synthetic, corridor-specific map shows the KYC or KYB, AML, sanctions,
  transaction-monitoring, travel-rule and audit stages expected for individual
  and business payment journeys.
- Four enabled corridors each expose seven versioned requirement templates;
  individual and business rehearsals each resolve to six applicable stages.
- Evidence categories, operational ownership and customer-safe responses are
  visible, but no requirement can produce compliance clearance or approval.
- Database controls keep identity and document collection, PII storage, provider
  screening, monitoring connectivity, travel-rule transmission, case writes,
  automated clearance, manual overrides and all payment execution false. No
  compliance-case, identity-document or clearance RPC exists.

**Phase 7C exit gate:** green compliance-orchestration, beneficiary-protection,
corridor-intelligence, database, browser, security and release contracts;
reviewed `DEPLOY_DATA_PHASE_7C`; read-only `VERIFY_DATA_PHASE_7C`; successful
`BUILD_PHASE_7C`; reviewed `DEPLOY_PHASE_7C`; and read-only
`VERIFY_WEB_PHASE_7C` evidence. This gate does not authorize identity collection,
compliance clearance, provider screening, data transmission or money movement.

### Phase 7D — sandbox transfer lifecycle (implemented foundation)

- A synthetic, corridor-specific rehearsal maps idempotency, a future
  licensed-partner sandbox hand-off, signed webhooks, bounded retries,
  reconciliation, rescue mode, disputes and refunds.
- Four enabled corridors each expose nine versioned lifecycle stages and four
  double-entry templates: 36 lifecycle requirements and 16 posting templates.
- Source funding and destination obligation are shown as separate, balanced
  currency journals. No cross-currency amount is silently netted into one
  accounting balance and no financial entry is posted.
- Standard delivery, duplicate retry, webhook replay, reconciliation exception
  and dispute/refund scenarios change browser-local rehearsal state only.
- Database controls keep customer and beneficiary data, provider connectivity,
  transfer creation, webhook ingestion, ledger posting, retry execution,
  reconciliation writes, rescue actions, dispute cases, refunds, quote
  acceptance, funding, execution, custody, settlement and money movement false.
  No operational transfer, webhook, ledger, dispute or refund table or RPC exists.

**Phase 7D exit gate:** green sandbox-transfer, compliance-orchestration,
beneficiary-protection, corridor-intelligence, database, browser, security and
release contracts; reviewed `DEPLOY_DATA_PHASE_7D`; read-only
`VERIFY_DATA_PHASE_7D`; successful `BUILD_PHASE_7D`; reviewed
`DEPLOY_PHASE_7D`; and read-only `VERIFY_WEB_PHASE_7D` evidence. This gate does
not authorize a partner connection, transfer write, webhook ingestion, ledger
posting, dispute, refund, funding, execution or money movement.

### Phase 7E — controlled money-movement readiness (implemented foundation)

- Four reference corridors each expose twelve independently reviewable legal,
  partner, safeguarding, compliance, security, treasury, operational and
  customer-protection requirements: 48 activation requirements in total.
- Approval decisions are service-only and append-only. The public workspace
  exposes only sanitized states and dates; raw documents, reviewer identities,
  partner credentials, customer data and beneficiary data are neither stored in
  nor exposed by the readiness ledger.
- Complete approval evidence can close the displayed gap count but cannot
  activate a corridor. Manual activation review remains mandatory and every
  corridor is hard-coded `blocked`.
- Database constraints keep production partner connectivity, safeguarding
  account activation, customer funding, quote acceptance, transfer creation,
  webhook ingestion, ledger posting, reconciliation writes, rescue actions,
  disputes, refunds, execution, custody, settlement, automatic activation and
  money movement false.
- No production transfer, funding, customer-balance or financial-ledger table
  and no corridor activation, production transfer, funding or ledger-posting RPC
  exists.

**Phase 7E exit gate:** green money-movement-readiness, sandbox-transfer,
compliance-orchestration, beneficiary-protection, corridor-intelligence,
database, browser, security and release contracts; reviewed
`DEPLOY_DATA_PHASE_7E`; read-only `VERIFY_DATA_PHASE_7E`; successful
`BUILD_PHASE_7E`; reviewed `DEPLOY_PHASE_7E`; and read-only
`VERIFY_WEB_PHASE_7E` evidence. This gate proves only that the readiness layer
is fail-closed. It does not authorize a partner connection, safeguarding
account, funding, transfer, ledger posting, execution, custody, settlement or
production fund movement.

## Global multi-market trading sequence

TradePulse AI is intended to become an international investing and trading
platform, not only a research dashboard. Availability must expand market by
market and customer-residency by customer-residency; the product must never
imply that every instrument or exchange is available in every country.

### Phase 8A — global venue and instrument intelligence (implemented foundation)

- A canonical exchange directory covers each supported venue's MIC, country,
  time zone, trading sessions, holidays, currencies, settlement conventions and
  current availability state.
- A global security master maps provider identifiers, listings, primary venue,
  asset class, currency, corporate actions and delisting or suspension status
  without treating similarly named instruments as interchangeable.
- Market-data entitlements distinguish realtime, delayed, reference-only and
  unavailable display rights by customer, venue and region. Browser clients
  never receive feed credentials.
- A residency, citizenship, entity-type and jurisdiction matrix fails closed
  when a customer, instrument, venue or required disclosure is unsupported.
- The initial asset scope is cash equities, ETFs and depositary receipts. This
  phase provides research and reference data only; it cannot route an order.

**Phase 8A exit gate:** green global-market-intelligence, equity, route-aware
loading, database, browser, security and release contracts; reviewed
`DEPLOY_DATA_PHASE_8A`; read-only `VERIFY_DATA_PHASE_8A`; successful
`BUILD_PHASE_8A`; reviewed `DEPLOY_PHASE_8A`; and read-only
`VERIFY_WEB_PHASE_8A` evidence. The implemented foundation keeps calendar,
identifier, entitlement, corporate-action and jurisdiction gaps explicit and
every execution capability false. Licensed source evidence is still required
before any venue can advance beyond reference-only status.

### Phase 8B — international multi-asset paper trading (implemented foundation)

- Multi-currency virtual cash, positions and tax lots support cash equities,
  ETFs and depositary receipts across approved simulated venues.
- Venue-aware market, limit, stop and stop-limit simulations respect sessions,
  tick sizes, lot sizes, halts, partial fills and order expiry. Fractional shares
  are simulated only where the selected future partner would support them.
- FX conversion, commissions, exchange fees, stamp duties, withholding and
  other taxes are modeled explicitly; unknown costs remain unavailable rather
  than appearing as zero.
- Corporate actions, settlement timing, dividends and currency effects flow
  through a balanced paper ledger with deterministic reconciliation.
- Best-execution evidence is rehearsed using timestamped quotes and simulated
  routing comparisons, with no claim that a paper fill was achievable live.

**Phase 8B exit gate:** green international-paper-trading, global-market,
route-aware-loading, database, browser, security and release contracts;
reviewed `DEPLOY_DATA_PHASE_8B`; read-only `VERIFY_DATA_PHASE_8B`; successful
`BUILD_PHASE_8B`; reviewed `DEPLOY_PHASE_8B`; and read-only
`VERIFY_WEB_PHASE_8B` evidence. Multi-currency cash, fills, positions, FIFO lots
and balanced journal lines reconcile under versioned deterministic venue, FX
and cost rules. Live data, broker routing, real funds, custody, settlement,
margin and short selling remain database-locked off.

### Phase 8C — options education and paper trading (implemented foundation)

- Entitlement-aware option chains expose expiry, strike, call or put, bid/ask,
  volume, open interest and data freshness only where display rights permit.
- An educational strategy builder covers single-leg and defined-risk spreads
  first, with payoff diagrams, break-even points, maximum profit/loss,
  collateral assumptions, Greeks and implied-volatility context.
- Exercise, assignment, early-assignment risk, expiration, settlement and
  corporate-action adjustments are simulated with auditable paper-ledger
  outcomes.
- Appropriateness, experience, objectives, loss tolerance and jurisdiction gates
  are rehearsed independently from research signals. Forecast confidence never
  grants options permission.
- Undefined-risk strategies, uncovered short options, live options routing and
  margin remain hard locked until separately approved.

**Phase 8C exit gate:** green options-paper-trading, international-paper,
global-market, route-aware-loading, database, browser, security and release
contracts; reviewed `DEPLOY_DATA_PHASE_8C`; read-only `VERIFY_DATA_PHASE_8C`;
successful `BUILD_PHASE_8C`; reviewed `DEPLOY_PHASE_8C`; and read-only
`VERIFY_WEB_PHASE_8C` evidence. Defined-risk payoff and assignment simulations
reconcile against independent fixtures, every strategy shows bounded loss and
bounded or explicitly unbounded profit potential, and no paper-options action
can create a live position or grant options permission.

### Phase 8D — global brokerage and custody orchestration (implemented foundation)

- Broker, exchange, clearing, custody and market-data integrations are approved
  separately by jurisdiction, customer residency, account type, asset class and
  venue instead of using a single global switch.
- Onboarding coordinates KYC/KYB, AML, sanctions, tax forms, disclosures,
  appropriateness or suitability, agreements and data subscriptions with
  identity-bound, expiring evidence.
- Order previews expose price, FX, commissions, venue fees, estimated taxes,
  buying power, settlement currency and route evidence before consent.
- Cross-border payment funding remains separated from brokerage execution and
  safeguarded customer money. No payment quote silently becomes trading cash.
- Append-only order, allocation, cash, custody and settlement ledgers reconcile
  independently with partner statements, signed events and disaster-recovery
  drills.

**Phase 8D exit gate:** green global-brokerage-custody, options-paper-trading,
international-paper, global-market, route-aware-loading, database, browser,
security and release contracts; reviewed `DEPLOY_DATA_PHASE_8D`; read-only
`VERIFY_DATA_PHASE_8D`; successful `BUILD_PHASE_8D`; reviewed
`DEPLOY_PHASE_8D`; and read-only `VERIFY_WEB_PHASE_8D` evidence. The implemented
foundation rehearses identity-bound expiring evidence, transparent order costs
and independent order, allocation, cash, custody and settlement reconciliation.
Every launch matrix remains blocked until written legal, compliance, tax,
market-data, broker, custody, security and operational approvals exist for that
exact matrix. Production credentials alone cannot enable an instrument or
market, payment quotes cannot become brokerage cash, and live connectivity,
funding, custody, routing and settlement remain database-locked off.

### Phase 8E — personalized agentic investing workspace (implemented foundation)

- A top-level account experience provides private agent conversations,
  account-scoped preferences and server-stored reusable report definitions.
- A grounded orchestrator coordinates market, news, forecast, risk, reporting
  and safety roles with evidence references and an explicit data cutoff.
- Customers can customize answer depth, risk lens, horizon, currency, subject,
  report sections and cadence without weakening common evidence controls.
- Forecast candidates add time-bounded normalized news features with strict
  no-future-data tests, walk-forward validation, leakage gaps and cost-aware
  backtesting.
- Prompt training is off by default, synthetic news is never training eligible,
  and every model promotion requires human review. No agent can place a trade,
  move money or silently promote itself.

**Phase 8E exit gate:** green agentic-investing, forecasting, route-aware,
database, Edge Function, browser, security, bundle and release contracts;
reviewed `DEPLOY_DATA_PHASE_8E`; read-only `VERIFY_DATA_PHASE_8E`; successful
`BUILD_PHASE_8E`; reviewed `DEPLOY_PHASE_8E`; and read-only
`VERIFY_WEB_PHASE_8E` evidence. A licensed news provider, content rights and any
external model provider remain separately approved prerequisites.

### Phase 8F — global event intelligence engine (implemented foundation)

- A source registry records rights, authenticity tier, review state and
  connectivity before normalized event evidence can be displayed or evaluated.
- Country, commodity, currency, logistics-node and market-asset entities form a
  causal graph with ordered impact edges, explicit assumptions, probability,
  confidence, lag and bounded effect ranges.
- Country coverage has a documented 195-country target while the product shows
  the actual catalogue and evidence gaps instead of fabricating universal data.
- Resource discoveries, energy changes, logistics disruption, monetary policy,
  geopolitics, weather, macro data, regulation, infrastructure and technology
  share a governed event contract.
- Private in-app alert policies let customers choose countries, event types,
  assets, severity, authenticity and confidence without granting notification
  delivery or execution rights outside the product.
- Five clearly labelled synthetic scenarios prove gold, crude, logistics and FX
  impact paths. They cannot train models, become verified evidence or publish
  themselves.

**Phase 8F exit gate:** green global-event-intelligence, agentic-investing,
forecasting, route-aware, database, browser, security, bundle and release
contracts; reviewed `DEPLOY_DATA_PHASE_8F`; read-only `VERIFY_DATA_PHASE_8F`;
successful `BUILD_PHASE_8F`; reviewed `DEPLOY_PHASE_8F`; and read-only
`VERIFY_WEB_PHASE_8F` evidence. A production source requires separate licensing,
rights, authenticity, corroboration, privacy and operating approval. Raw web
scraping, rumor promotion, automatic verification, autonomous publishing,
trading, funding, custody and settlement remain database-locked off.

### Phase 8G — controlled international live rollout (implemented control plane)

The implemented foundation exposes three independently blocked cash-equity
candidate cohorts, conservative rehearsal-only limits, eighteen per-cohort
gates and four operational drill templates. It fabricates no signed approval or
observed drill and creates no activation, routing, funding or custody path.

- Launch begins with small approved customer cohorts and cash equities on named
  venues, with conservative notional, concentration, velocity and funding
  limits plus tested kill switches.
- Each additional country, residency, exchange, currency, order type and asset
  class requires an explicit versioned activation decision and rollback plan.
- Options remain a later independent rollout, beginning with separately approved
  defined-risk strategies; suitability, margin, disclosures and supervision are
  re-evaluated continuously.
- Best execution, market abuse surveillance, complaints, statements, tax
  reporting, reconciliations, incidents and customer-asset protections operate
  before scale increases.
- Product copy shows the customer's actual eligible markets and instruments. It
  never markets universal access when law, sanctions, licensing, tax rules,
  market-data rights or partner coverage restrict availability.

**Phase 8G activation exit gate (not satisfied by this foundation):** the exact country-market-product cohort has signed
approval, observed operational drills, reconciled production evidence and a
tested rollback. Approval for one market never activates another market,
country, payment corridor or options permission.

### Phase 8H — global evidence corroboration operations (implemented foundation)

- Five disconnected source lanes define separate rights, authenticity, privacy,
  security and retention review for official, regulatory, licensed news,
  logistics and geoscience evidence.
- Six claim-specific policies require at least two independent sources, at least
  one primary source, bounded freshness, temporal alignment and explicit
  conflict handling before a claim can proceed.
- Five synthetic review cases exercise eight independent gates without
  representing a real-world claim, fabricating evidence or becoming visible to
  the Phase 8F event engine.
- Sanitized source, policy and review state is publicly inspectable while
  evidence digests and reviewer references remain restricted.
- The 195-country value remains a coverage target; missing countries, sources
  and evidence are shown as gaps rather than filled with generated facts.
- Raw web scraping, private-source access, credential bypass, unlicensed
  storage, automatic verification, rumor promotion, autonomous publication,
  production ingestion, model training and execution remain locked off.

**Phase 8H exit gate:** green global-evidence-operations,
global-event-intelligence, agentic-investing, route-aware, database, browser,
security, bundle and release contracts; reviewed `DEPLOY_DATA_PHASE_8H`;
read-only `VERIFY_DATA_PHASE_8H`; successful `BUILD_PHASE_8H`; reviewed
`DEPLOY_PHASE_8H`; and read-only `VERIFY_WEB_PHASE_8H` evidence. A named source
requires separate contractual rights, privacy, security, retention,
corroboration, editorial and operating approval before a later migration can
connect it.

### Phase 8I — global country intelligence coverage fabric (implemented foundation)

- A deterministic catalogue covers the 193 United Nations members plus the
  Holy See and State of Palestine: 195 sovereign reference identities in total.
- Eight intelligence domains apply the same evidence checklist to every
  country: macro economy, currency and monetary policy, resources and
  commodities, trade, logistics, markets and corporates, climate and weather,
  and geopolitics and regulation.
- The 195-by-eight matrix creates 1,560 explicit evidence gaps. It starts with
  zero approved country observations and never fills a missing fact with a
  generated value or hidden score.
- Seven gates cover exact source rights, country identity, freshness,
  cross-source reconciliation, dependency validation, uncertainty calibration
  and accountable human release review.
- The public workspace exposes reference identities, domain requirements and
  sanitized gap counts. It does not expose private sources, reviewer identities
  or raw evidence.
- Live provider connectivity, automatic country scoring, production ingestion,
  autonomous publication, model training and execution remain locked off.

**Phase 8I exit gate:** green global-country-coverage,
global-evidence-operations, global-event-intelligence, database, browser,
security, bundle and release contracts; reviewed `DEPLOY_DATA_PHASE_8I`;
read-only `VERIFY_DATA_PHASE_8I`; successful `BUILD_PHASE_8I`; reviewed
`DEPLOY_PHASE_8I`; and read-only `VERIFY_WEB_PHASE_8I` evidence. Country or
domain observations require a later source-specific migration with contractual
rights, privacy, security, retention, freshness, corroboration and named human
operating ownership.

### Phase 8J — global dependency and transmission readiness fabric (implemented foundation)

- Eight dependency domains apply directed identity, magnitude, freshness,
  substitution and multi-source evidence requirements to all 195 country
  references.
- The 195-by-eight readiness matrix records 1,560 explicit relationship gaps,
  with zero verified upstream or downstream links and no inferred values.
- Six evidence-empty mechanism templates describe possible supply, route,
  currency, rate, climate and regulatory transmission paths without assigning
  probability, confidence or market effect.
- Eight human gates cover source rights, direction, units, time, magnitude,
  substitution, uncertainty and accountable release.
- Sanitized public views expose the evidence standard and missing state while
  preserving private source, evidence and reviewer boundaries.
- Live providers, generated relationship filling, impact scoring, scenario
  promotion, model training, publication and execution remain locked off.

**Phase 8J exit gate:** green global-dependency-transmission,
global-country-coverage, global-evidence-operations, database, browser,
security, bundle and release contracts; reviewed `DEPLOY_DATA_PHASE_8J`;
read-only `VERIFY_DATA_PHASE_8J`; successful `BUILD_PHASE_8J`; reviewed
`DEPLOY_PHASE_8J`; and read-only `VERIFY_WEB_PHASE_8J` evidence. A real
relationship requires source-specific rights, directed identity, temporal and
unit reconciliation, observed magnitude, substitution review and accountable
human approval before any scenario use.

### Phase 8K — global observation provenance and quarantine fabric (implemented foundation)

- Eight source-family contracts cover official statistics, central banks,
  regulators and law, issuer filings, licensed market data, licensed news,
  licensed logistics, and official geoscience and hazard evidence.
- Every connector is explicitly disconnected and every quarantine lane contains
  zero candidate, validated, corroborated, conflicting or released observations.
- Nine canonical contracts preserve source and subject identity, field meaning,
  value and missingness, units, geography, observation time, revision lineage
  and exact use rights.
- Eight gates cover source rights, authenticity, identity, normalization,
  temporal lineage, schema quality, independent corroboration and accountable
  conflict-aware human release.
- Sanitized public views expose readiness contracts and explicit empty states
  without exposing endpoints, credentials, payloads or reviewer evidence.
- Live connectivity, production ingestion, automatic normalization or conflict
  decisions, release, model training, publication and execution remain locked off.

**Phase 8K exit gate:** green global-observation-provenance,
global-dependency-transmission, global-country-coverage, database, browser,
security, bundle and release contracts; reviewed `DEPLOY_DATA_PHASE_8K`;
read-only `VERIFY_DATA_PHASE_8K`; successful `BUILD_PHASE_8K`; reviewed
`DEPLOY_PHASE_8K`; and read-only `VERIFY_WEB_PHASE_8K` evidence. A real
observation requires provider-specific licensing, endpoint and schema
certification, deterministic normalization, corroboration, conflict review and
accountable human release in a later phase.

### Phase 8L — provider certification and isolated intake readiness (implemented foundation)

- Eight provider-family profiles preserve an explicit unselected and
  uncertified state, with no provider identity, endpoint or credentials.
- Ten human certification gates cover legal ownership, access, display,
  retention, derivation, privacy, security, endpoint/schema integrity,
  availability, change management and accountable activation.
- Eight isolated-intake profiles remain unprovisioned, with no network route,
  secret reference, retention approval or candidate payload.
- Six evidence-required failure-drill templates cover credential rejection,
  schema drift, rights withdrawal, replay or staleness, conflicting evidence and
  isolation escape; none claims observed evidence.
- Sanitized public views expose only readiness gaps and fail-closed controls.
- Provider selection, endpoint testing, credential storage, intake, ingestion,
  certification, observation release, model training, publication and execution
  remain locked off.

**Phase 8L exit gate:** green global-provider-certification,
global-observation-provenance, database, browser, security, bundle and release
contracts; reviewed `DEPLOY_DATA_PHASE_8L`; read-only `VERIFY_DATA_PHASE_8L`;
successful `BUILD_PHASE_8L`; reviewed `DEPLOY_PHASE_8L`; and read-only
`VERIFY_WEB_PHASE_8L` evidence. A real provider still requires independently
approved legal rights, privacy and security evidence, endpoint and schema
certification, provisioned isolation, observed failure drills and accountable
human activation before a candidate observation can enter quarantine.

### Phase 8M — provider-neutral contract-test laboratory (implemented foundation)

- Eight specification-only contract suites map the established observation
  source families without recording a provider, endpoint, credential or payload.
- Ten canonical assertions define fail-closed identity, schema, field,
  missingness, unit, temporal, lineage and idempotency behavior.
- Twenty-four deterministic synthetic fixture specifications cover minimal-valid,
  missing-required-field and schema-drift cases across all eight source families.
- No fixture or contract test is represented as executed, passed or approved;
  every execution counter remains zero.
- Sanitized public views expose reference specifications only, while append-only
  database controls prevent browser or service-role mutation.
- Provider selection, endpoint execution, credential access, external payload
  intake, fixture execution, candidate writes, automatic approval, observation
  release, model training, publication and trading remain locked off.

**Phase 8M exit gate:** green global-provider-contract-tests,
global-provider-certification, database, browser, security, bundle and release
contracts; reviewed `DEPLOY_DATA_PHASE_8M`; read-only `VERIFY_DATA_PHASE_8M`;
successful `BUILD_PHASE_8M`; reviewed `DEPLOY_PHASE_8M`; and read-only
`VERIFY_WEB_PHASE_8M` evidence. A provider-specific adapter test still requires
approved legal rights, privacy and security evidence, isolated secrets, a
versioned field mapping, observed fail-closed evidence and accountable human
authorization in a separate change.

### Phase 8N — provider-candidate evidence review (implemented foundation)

- Eight source-family review packets remain unopened, blocked and provider-empty.
- Twelve human evidence gates cover legal identity, access, display, retention,
  derivation, privacy, security, schema mapping, deterministic fixtures,
  negative tests, failure drills, operations and accountable activation.
- Ninety-six deterministic matrix cells expose every missing evidence item;
  none contains a document, reviewer, approval or expiry.
- Sanitized public views expose only evidence gaps, while append-only database
  controls prevent browser or service-role mutation.
- Provider selection, review opening, evidence submission, document storage,
  endpoint access, credentials, payload intake, fixture execution, conformance
  approval, candidate writes, observation release, model training, publication
  and trading remain locked off.

**Phase 8N exit gate:** green global-provider-candidate-review,
global-provider-contract-tests, global-provider-certification, database,
browser, security, bundle and release contracts; reviewed
`DEPLOY_DATA_PHASE_8N`; read-only `VERIFY_DATA_PHASE_8N`; successful
`BUILD_PHASE_8N`; reviewed `DEPLOY_PHASE_8N`; and read-only
`VERIFY_WEB_PHASE_8N` evidence. Opening one real candidate packet still
requires an independently approved provider-specific change with signed rights,
controlled evidence handling, isolated credentials, observed test and drill
evidence, and accountable human authorization.

### Phase 8P — provider review authority and evidence custody (implemented foundation)

- Eight review-role templates define accountable ownership, legal, rights,
  privacy, security and custody, data-contract, conformance operations and
  separate activation authority without assigning a person or organization.
- Seven sealed-evidence lifecycle stages define receipt, triage, review,
  remediation, bounded acceptance, expiry and revocation as manual reference
  contracts; none represents real evidence or a provisioned custody location.
- Sixty-four deterministic responsibility cells map eight roles across eight
  source families; every cell remains unassigned and unauthorized.
- Independent review, separation of duties, least-privilege custody,
  dual-control activation, expiry and revocation are mandatory.
- Sanitized public views expose only governance gaps, while append-only database
  controls prevent browser or service-role mutation.
- Role assignment, evidence receipt and storage, provider selection, packet
  opening, endpoint access, credentials, payload intake, testing, approval,
  release, model training, publication and trading remain locked off.

**Phase 8P exit gate:** green global-provider-review-governance,
global-provider-candidate-review, database, browser, security, bundle and
release contracts; reviewed `DEPLOY_DATA_PHASE_8P`; read-only
`VERIFY_DATA_PHASE_8P`; successful `BUILD_PHASE_8P`; reviewed
`DEPLOY_PHASE_8P`; and read-only `VERIFY_WEB_PHASE_8P` evidence. Assigning one
real reviewer or receiving evidence still requires a separate authorized change
with approved identities, controlled custody, audit retention, signed rights,
explicit expiry and revocation, independent review and dual-control activation.

### Phase 8Q — provider review decisions and audit controls (implemented foundation)

- Seven human-only decision-state templates define not assessed, independent
  review, gap, remediation, decision-ready, bounded acceptance and
  expiry/revocation semantics without recording a real decision.
- Eight mandatory decision gates cover accountable scope, legal authority,
  rights, privacy, security and custody, schema and provenance, conformance
  operations, and separate dual control.
- Sixty-four deterministic readiness cells map eight gates across eight source
  families; every cell remains unmet, empty and unauthorized.
- Independent decisions, explicit reason codes, immutable audit retention,
  conflict review, dual control, expiry and revocation are mandatory.
- Sanitized public views expose only readiness gaps, while append-only database
  controls prevent browser or service-role mutation.
- Decision recording, reviewer signatures, evidence linkage, automated quorum,
  provider selection, packet opening, endpoint access, credentials, payloads,
  testing, approval, writes, release, model training, publication and trading
  remain locked off.

**Phase 8Q exit gate:** green global-provider-review-decisions,
global-provider-review-governance, database, browser, security, bundle and
release contracts; reviewed `DEPLOY_DATA_PHASE_8Q`; read-only
`VERIFY_DATA_PHASE_8Q`; successful `BUILD_PHASE_8Q`; reviewed
`DEPLOY_PHASE_8Q`; and read-only `VERIFY_WEB_PHASE_8Q` evidence. Recording one
real decision still requires a separate authorized change with verified
identities, controlled evidence links, independent domain reviews, explicit
reason codes, immutable audit retention, conflict handling, bounded scope,
dual control, expiry, revocation and rollback.

### Phase 8R — provider decision recovery and revocation controls (implemented foundation)

- Seven manual recovery-state templates define inactive monitoring, exception
  reporting, protective freeze, independent review, rollback rehearsal,
  revocation and accountable closeout without recording a real event.
- Eight fail-closed recovery triggers cover authority and scope, legal status,
  rights expiry, privacy and transfer, security and custody, schema and
  provenance, conformance operations, and conflict, quorum or expiry failure.
- Sixty-four deterministic recovery cells map eight triggers across eight
  source families; every cell remains blocked, empty and unauthorized.
- Immediate fail-closed freeze, independent recovery review, rollback
  rehearsal, immutable audit, explicit reason codes, expiry and revocation are
  mandatory future requirements.
- Sanitized public views expose only recovery gaps, while append-only database
  controls prevent browser or service-role mutation.
- Exception and challenge recording, investigator identity, evidence linkage,
  automated freeze, rollback execution, decision revocation, provider
  selection, endpoint access, credentials, payloads, testing, approval, writes,
  release, model training, publication and trading remain locked off.

**Phase 8R exit gate:** green global-provider-decision-recovery,
global-provider-review-decisions, database, browser, security, bundle and
release contracts; reviewed `DEPLOY_DATA_PHASE_8R`; read-only
`VERIFY_DATA_PHASE_8R`; successful `BUILD_PHASE_8R`; reviewed
`DEPLOY_PHASE_8R`; and read-only `VERIFY_WEB_PHASE_8R` evidence. Recording or
executing one real recovery still requires a separate authorized change with
verified identities, controlled evidence, explicit reason codes, independent
review, immutable audit retention, dual control, bounded restoration, observed
drills and accountable closeout.

### Phase 8S — provider activation authorization and change controls (implemented foundation)

- Seven manual change-control states define no request, change-packet,
  independent authorization, pre-activation snapshot, bounded window, abort and
  verification, and accountable closeout semantics without recording a real
  provider or activation.
- Eight fail-closed activation gates cover decision and recovery readiness,
  bounded provider identity and scope, legal authority, use rights,
  privacy/security/custody, endpoint and schema contracts, rehearsed abort and
  restoration, and independent dual control.
- Sixty-four deterministic readiness cells map eight gates across eight source
  families; every cell remains blocked, empty and unauthorized.
- Independent authorization, dual control, bounded expiring windows,
  pre-activation snapshots, tested abort and restoration, immutable audit and
  accountable post-change verification are mandatory future requirements.
- Sanitized public views expose only activation gaps, while append-only database
  controls prevent browser or service-role mutation.
- Activation-request and authorization recording, change-window scheduling,
  provider selection, endpoint access, credentials, payloads, testing,
  approval, activation, writes, release, model training, publication and trading
  remain locked off.

**Phase 8S exit gate:** green global-provider-activation-readiness,
global-provider-decision-recovery, database, browser, security, bundle and
release contracts; reviewed `DEPLOY_DATA_PHASE_8S`; read-only
`VERIFY_DATA_PHASE_8S`; successful `BUILD_PHASE_8S`; reviewed
`DEPLOY_PHASE_8S`; and read-only `VERIFY_WEB_PHASE_8S` evidence. Recording or
executing one real provider activation still requires a separate provider-
specific authorized change with verified identity, current rights, controlled
evidence, isolated secrets, bounded scope, independent dual control, observed
abort and restoration drills, immutable audit and accountable verification.

### Phase 8T — provider activation rehearsal and rollback verification (implemented foundation)

- Seven manual rehearsal states define no request, runbook, isolated synthetic
  setup, pre-rehearsal snapshot, bounded window, abort/restoration/verification,
  and accountable closeout semantics without recording a real rehearsal.
- Eight fail-closed rehearsal gates cover current activation readiness,
  non-production isolation and egress, synthetic identity/secrets/payloads,
  endpoint contracts, observability and stop controls, abort/restoration and
  reconciliation, independent verification, and accountable closeout.
- Sixty-four deterministic rehearsal cells map eight gates across eight source
  families; every cell remains blocked, empty and unauthorized.
- Denied-by-default egress, ephemeral non-production secrets, synthetic-only
  inputs, bounded expiring windows, pre-rehearsal snapshots, tested abort and
  restoration, immutable audit and independent closeout are mandatory future
  requirements.
- Sanitized public views expose only rehearsal gaps, while append-only database
  controls prevent browser or service-role mutation.
- Rehearsal recording and scheduling, egress tests, secret binding, payload and
  fixture execution, abort/restoration drills, reconciliation, provider
  selection, endpoint access, activation, writes, release, model training,
  publication and trading remain locked off.

**Phase 8T exit gate:** green global-provider-activation-rehearsal,
global-provider-activation-readiness, database, browser, security, bundle and
release contracts; reviewed `DEPLOY_DATA_PHASE_8T`; read-only
`VERIFY_DATA_PHASE_8T`; successful `BUILD_PHASE_8T`; reviewed
`DEPLOY_PHASE_8T`; and read-only `VERIFY_WEB_PHASE_8T` evidence. Executing one
real rehearsal still requires a separate provider-specific authorized change
with a non-production environment, synthetic-only inputs, allowlisted egress,
ephemeral secrets, bounded scope, observed abort/restoration and reconciliation,
immutable audit, independent verification and accountable closeout.

### Phase 8U — external audience production launch readiness (implemented foundation)

- Eight product-surface templates cover the public dashboard, research,
  agentic analysis, global intelligence, paper education, account protection,
  support and beta operations without exposing a real audience.
- Eight independent gates require production hosting, exact authentication,
  published legal and support ownership, monitoring and incident response,
  bounded cohort approval, accessibility and capacity, data rights and labels,
  and tested rollback with accountable closeout.
- Sixty-four deterministic readiness cells remain blocked with zero evidence,
  reviewer identity, authorization, cohort, access, provider, data, publication,
  financial, release or production effect.
- Seven manual states define evidence, remediation, independent verification,
  bounded cohort authorization, monitored launch and revocation without an
  automatic transition or browser write path.
- Public signup, unrestricted discovery, automated provisioning, live providers,
  production credentials and payloads, publication, model training, trading,
  payments, money movement, custody and settlement remain locked off.

**Phase 8U exit gate:** green external-audience-launch-readiness, provider
activation-rehearsal, database, browser, security, bundle and release contracts;
reviewed `DEPLOY_DATA_PHASE_8U`; read-only `VERIFY_DATA_PHASE_8U`; successful
`BUILD_PHASE_8U`; reviewed `DEPLOY_PHASE_8U`; and read-only
`VERIFY_WEB_PHASE_8U` evidence. Inviting one real external cohort still requires
verified operational evidence and a separate accountable human authorization;
Phase 8U cannot activate users or declare a public launch.

### Phase 8V — licensed live-data integration (implemented foundation)

- Eight licensed feed-class templates cover instrument identity, venue
  sessions, quotes, trades and bars, corporate actions, fundamentals, FX and
  cross-asset reference, and news/event metadata without selecting a provider.
- Eight independent gates require executed rights, explicit entitlements,
  vaulted credentials and restricted egress, deterministic schema and identity
  mapping, freshness and quality controls, replay-safe resilience, operational
  ownership, and a bounded zero-customer canary with rollback.
- Sixty-four deterministic readiness cells remain blocked with zero provider,
  evidence, entitlement, credential, adapter, reviewer, authorization, payload,
  display, audience, publication, financial, release or production effect.
- Seven manual states define license review, entitlement mapping, isolated
  certification, canary authorization, monitored integration and revocation
  without an automatic transition or browser write path.
- Live provider connectivity, production credentials and payload intake, live
  display, derived publication, model training, external audience activation,
  public signup, trading, payments, custody and settlement remain locked off.

**Phase 8V exit gate:** green licensed-live-data-integration,
external-audience-launch-readiness, database, browser, security, bundle and
release contracts; reviewed `DEPLOY_DATA_PHASE_8V`; read-only
`VERIFY_DATA_PHASE_8V`; successful `BUILD_PHASE_8V`; reviewed
`DEPLOY_PHASE_8V`; and read-only `VERIFY_WEB_PHASE_8V` evidence. Connecting one
licensed provider still requires executed rights, explicit entitlements,
provider-specific certification, independent authorization and an isolated
zero-customer canary; Phase 8V cannot connect a provider or activate users.

### Phase 8W — licensed-provider commercial readiness (implemented foundation)

- Eight review-domain templates cover corporate ownership and stability,
  product and geography coverage, display and redistribution rights,
  entitlement scope, pricing and total cost, security and privacy, service and
  change terms, and termination, portability and transition protections.
- Eight independent gates require verified corporate diligence, reconciled
  coverage and rights schedules, explicit entitlement terms, approved cost
  ceilings, security and privacy assurance, measurable service remedies,
  implementation acceptance and independently reviewed exit protection.
- Sixty-four deterministic readiness cells remain blocked with zero provider
  shortlist, evidence, quote, contract, price, reviewer, authorization,
  credential, payload, display, audience, release or production effect.
- Seven manual states define diligence, rights scheduling, security and
  operations review, commercial-model approval, signature readiness and
  withdrawal without an automatic transition or browser write path.
- Provider shortlisting, quote acceptance, contract signature, purchase orders,
  credentials, connectivity, payload intake, live display, external audience,
  trading, payments, custody and settlement remain locked off.

**Phase 8W exit gate:** green licensed-provider-commercial-readiness,
licensed-live-data-integration, database, browser, security, bundle and release
contracts; reviewed `DEPLOY_DATA_PHASE_8W`; read-only `VERIFY_DATA_PHASE_8W`;
successful `BUILD_PHASE_8W`; reviewed `DEPLOY_PHASE_8W`; and read-only
`VERIFY_WEB_PHASE_8W` evidence. Shortlisting or contracting one real provider
still requires provider-specific legal, commercial, security, operational and
exit evidence plus accountable independent authorization; Phase 8W cannot
select, contract, connect or activate a provider.

### Phase 8X — controlled-audience pilot operating model (implemented foundation)

- A two-track plan separates a free, controlled research and paper-simulation
  pilot from the independently gated real-time-data path.
- Five learning cohorts define a maximum 30-participant, four-week discovery
  program without storing names, contact details or screening responses.
- Eight human-owned workstreams cover segment definition, value proposition,
  pilot offer, recruitment and consent, onboarding and support, telemetry,
  unit economics and the final go/no-go review.
- Seven explicit measures test activation, time to first value, weekly
  retention, research-flow completion, trust clarity, safety and support.
- The read-only cockpit composes Phase 8U, 8V and 8W status views; it adds no
  database migration and preserves migration 066 as the data contract.
- Invitations, provisioning, public signup, payment collection, live provider
  connectivity, production payloads, live display, trading, money movement,
  custody, settlement and go/no-go authorization remain locked off.

**Phase 8X exit gate:** green controlled-audience-pilot-operating-model,
licensed-provider-commercial-readiness, browser, security, bundle and release
contracts; reviewed `DEPLOY_DATA_PHASE_8X` and read-only
`VERIFY_DATA_PHASE_8X` evidence at migration 066; successful
`BUILD_PHASE_8X`; reviewed `DEPLOY_PHASE_8X`; and read-only
`VERIFY_WEB_PHASE_8X` evidence. Activating any real cohort still requires an
approved participant roster, consent, staffed support, privacy-safe telemetry,
an explicit cost ceiling, rollback ownership and an accountable human go/no-go
decision; Phase 8X cannot invite, provision or activate participants.

### Phase 8Y — controlled pilot activation (implemented foundation)

- Eight human-owned activation gates convert the pilot plan into an explicit
  evidence sequence across production identity, legal and consent, roster,
  support and incidents, privacy-safe telemetry, data labels, cost and capacity,
  and rollback with accountable go / no-go authorization.
- Three progressive waves define five trusted testers, ten pre-screened external
  participants and fifteen bounded expansion participants without storing a
  participant name, contact detail, screening response or consent record.
- Eight immediate stop conditions cover security and privacy, execution-path
  exposure, incorrect real-time labels, advice behavior, data rights, staffing,
  accessibility and performance, and approved cost or cohort ceilings.
- The data-mode boundary allows only clearly labelled authorized reference or
  delayed data for the pilot. Real-time display remains independently blocked
  until a licensed provider is contracted, entitled, certified, integrated and
  proven through a zero-customer canary.
- The read-only activation cockpit composes the Phase 8X operating model, adds no
  database migration, preserves migration 066 and exposes no operational write
  or approval path.
- Invitation delivery, provisioning, public signup, live-provider connectivity,
  production credentials and payloads, live display, trading, payments, money
  movement, custody, settlement and automatic authorization remain locked off.

**Phase 8Y exit gate:** green controlled-pilot-activation,
controlled-audience-pilot-operating-model, browser, security, bundle and release
contracts; reviewed `DEPLOY_DATA_PHASE_8Y` and read-only
`VERIFY_DATA_PHASE_8Y` evidence at migration 066; successful
`BUILD_PHASE_8Y`; reviewed `DEPLOY_PHASE_8Y`; and read-only
`VERIFY_WEB_PHASE_8Y` evidence. Sending the first invitation still requires
verified external evidence for every gate and a separate accountable human
go / no-go decision; Phase 8Y cannot authorize or activate a participant.

### Phase 8Z — licensed real-time data activation (implemented candidate)

- A server-only Twelve Data WebSocket adapter subscribes to a maximum of 30
  explicitly mapped symbols and keeps the provider credential outside the web
  application.
- Strict validation accepts only allow-listed, positive, current price events;
  malformed, stale, future and unknown observations are dropped before storage.
- A bounded 15–100 second stream window, ten-second heartbeat and explicit
  connection close fit a zero-customer canary inside the Edge runtime rather
  than pretending to provide an unmanaged continuous connection.
- Validated events are written to `market_observations`; the existing Supabase
  Realtime publication and route-scoped subscription provide the database-to-
  browser delivery path without a direct provider connection in the browser.
- Four independent server flags, the internal scheduler secret and the exact
  `STREAM_PHASE_8Z` confirmation keep the adapter fail closed.
- The cockpit separates implemented controls from external commercial evidence.
  Provider selection, contract signature, external-display rights,
  redistribution rights, credentials, canary approval, continuous stream
  orchestration and customer real-time labels remain disabled.
- Phase 8Z adds no database migration and preserves migration 066.

**Phase 8Z exit gate:** green licensed-realtime-data-activation, licensed-live-
data-integration, browser, Edge, security, bundle and release contracts; reviewed
`DEPLOY_DATA_PHASE_8Z` and read-only `VERIFY_DATA_PHASE_8Z` evidence at migration
066; successful `BUILD_PHASE_8Z`; reviewed `DEPLOY_PHASE_8Z`; and read-only
`VERIFY_WEB_PHASE_8Z` evidence. Activating a production feed still requires a
signed business agreement, explicit display and redistribution rights, approved
credentials and mapping, a successful zero-customer canary, owned continuous
orchestration and an independent release decision; Phase 8Z cannot supply those
external facts or enable customer display by itself.

### Phase 9A — live-demo readiness (implemented candidate)

- A dedicated public live-demo workspace gives a presenter one coherent,
  ten-minute journey through market context, governed analytics, transparent
  equity research and forecast reliability.
- Deterministic market, trade, forecast and equity fixtures are session scoped
  and visibly labelled as curated demo data, never as live prices or financial
  advice.
- Demo mode remains browser-only and cannot create an account, order, payment,
  transfer, funding event, custody record or settlement instruction.
- Product navigation separates visitor-facing research and learning from the
  provider, brokerage, payment and compliance controls that correctly remain
  unavailable pending external evidence.
- The Phase 8Z real-time adapter remains fail closed. Phase 9A does not sign a
  provider contract, provision credentials, run a canary or enable real-time
  customer display.

**Phase 9A exit gate:** green type, build, browser, accessibility, demo-readiness,
security, bundle and release contracts; successful `BUILD_PHASE_9A`; reviewed
`DEPLOY_PHASE_9A`; and read-only `VERIFY_WEB_PHASE_9A` evidence. Migration 066
and the existing Phase 8Z data gates are preserved. External invitations still
require the controlled-pilot approvals, named owners, support coverage and an
independent go / no-go decision.

### Phase 9B — audience-feedback readiness (implemented candidate)

- A public debrief workspace tracks the four Phase 9A guided stops and captures
  structured clarity, trust, perceived-value, confusion and next-action signals.
- No name, email, phone, account, brokerage or financial field is requested.
- Journey and debrief evidence remain in browser session storage; no API,
  Supabase write or external analytics event is created.
- Copy and JSON export are explicit facilitator actions with review-before-share
  guidance, and the entire local session can be cleared from the workspace.
- The product-discovery loop cannot create an account, send an invitation,
  approve a pilot, connect a provider, display licensed live data, route an
  order, collect payment, move money, fund an account, hold assets or settle a
  transaction.
- Phase 9B adds no migration and preserves migration 066 plus every Phase 8Z
  real-time activation gate.

**Phase 9B exit gate:** green type, build, browser, accessibility,
audience-feedback, demo-readiness, security, bundle and release contracts;
successful `BUILD_PHASE_9B`; reviewed `DEPLOY_PHASE_9B`; and read-only
`VERIFY_WEB_PHASE_9B` evidence. Publishing the code cannot deploy it. Real
audience outreach still requires an approved participant process, privacy and
support ownership, reviewed evidence handling and an accountable go / no-go
decision.

### Phase 9C — audience-insight synthesis (implemented candidate)

- A public research workspace imports up to 24 privacy-safe Phase 9B JSON
  debriefs and validates the schema, size and privacy flags before use.
- Imported evidence remains in page memory only. Source files and free-text
  facilitator observations are never retained, persisted or included in the
  aggregate export.
- The scorecard summarizes clarity, trust, perceived value, guided-journey
  completion, weekly-use intent and structured segment distributions.
- Explicit minimum-sample and quality thresholds yield collect, iterate,
  reframe or pilot-review signals instead of an unsupported launch claim.
- A positive research signal cannot invite participants, authorize a cohort,
  enable signup, connect a provider, display licensed real-time data, route an
  order, collect payment, move money, fund an account, hold assets or settle a
  transaction.
- Phase 9C adds no migration, server endpoint or analytics tracker and preserves
  migration 066 plus every Phase 8Z real-time activation gate.

**Phase 9C exit gate:** green type, build, browser, accessibility,
audience-insight, audience-feedback, demo-readiness, security, bundle and
release contracts; successful `BUILD_PHASE_9C`; reviewed `DEPLOY_PHASE_9C`;
and read-only `VERIFY_WEB_PHASE_9C` evidence. Publishing the candidate cannot
deploy it or authorize outreach. A named owner must still review the aggregate
evidence and make the bounded pilot go / no-go decision.

### Phase 9D — audience pilot decision brief (implemented candidate)

- A public decision-governance workspace imports one aggregate-only Phase 9C
  JSON export and rejects identity, contact, raw-text or activation-bearing
  evidence.
- Score ranges, distribution totals, six research gates and the Phase 9C
  decision state must reconcile before a brief can be produced.
- The workspace turns unmet thresholds into a prioritized experiment backlog
  and preserves collect, iterate, reframe or pilot-review outcomes without
  fabricating a launch claim.
- A fixed pilot envelope caps any future research wave at 30 participants for
  four weeks, free of charge, with reference, delayed or curated demo data.
  Licensed real-time data is not required.
- The aggregate-only copy and JSON export are unsigned local drafts. Product,
  privacy, support, measurement, cost and rollback ownership plus a documented
  human go / no-go decision remain external requirements.
- Phase 9D adds no migration, server endpoint or analytics tracker and cannot
  record a decision, send an invitation, create an account, enable signup,
  connect a provider, display licensed live data or perform a financial action.

**Phase 9D exit gate:** green type, build, browser, accessibility,
audience-decision, audience-insight, audience-feedback, demo-readiness,
security, bundle and release contracts; successful `BUILD_PHASE_9D`; reviewed
`DEPLOY_PHASE_9D`; and read-only `VERIFY_WEB_PHASE_9D` evidence. Publishing the
candidate cannot deploy it or authorize outreach. Actual audience contact still
requires the external owner evidence and accountable go / no-go decision.

### Phase 9E — real-audience pilot launch kit (implemented candidate)

- A public audience-and-marketing readiness workspace imports one unsigned
  Phase 9D decision draft and rejects identity, contact, email-like, inconsistent
  or activation-bearing evidence.
- Five six-person cohorts balance self-directed investors, active research
  users, finance/data professionals, globally exposed SME operators and finance
  learners instead of relying on one convenient audience segment.
- Eleven neutral interview questions test the existing research workflow,
  unaided comprehension, evidence trust, repeat-use jobs, alternatives and
  value without turning the session into a sales pitch.
- The founder-led channel plan starts with trusted conversations, then
  learning-led LinkedIn posts, moderator-approved niche communities and
  consented referrals. Paid acquisition waits until product evidence is strong.
- A seven-metric scorecard and four-week operating rhythm define explicit
  continue and stop signals. Non-pilot-review decisions keep outreach on hold.
- The workspace can copy reviewed wording and download an aggregate-only
  launch-kit draft, but it cannot send or track messages, collect contacts,
  authorize outreach, create accounts, enable signup or install analytics.
- Phase 9E adds no migration, provider integration or external tracker and
  cannot activate live data, provide personalised advice, route orders, collect
  payment, move money, fund accounts, hold assets or settle transactions.

**Phase 9E exit gate:** green type, build, browser, accessibility,
audience-launch-kit, audience-decision, audience-insight, security, bundle and
release contracts; successful `BUILD_PHASE_9E`; reviewed `DEPLOY_PHASE_9E`; and
read-only `VERIFY_WEB_PHASE_9E` evidence. Publishing the candidate cannot deploy
it or authorize audience contact. Real outreach still requires assigned owners,
approved consent/privacy/support/measurement evidence, cost and rollback limits,
and a documented human go / no-go decision.

### Phase 9F — event-to-market impact brief (implemented candidate)

- A public `#market-impact-brief` workspace turns one market-moving event into a
  five-minute, reviewable decision frame for self-directed investors, analysts
  and globally exposed SME operators.
- Four bounded structures cover shipping or logistics disruption, an unexpected
  interest-rate decision, a commodity supply shock and an export restriction.
  Users can edit the working claim, severity and horizon.
- Investor, business-operator and analyst lenses convert the same event into
  relevant exposure, operating and evidence questions without creating a
  personalised recommendation.
- The active market route supplies the latest available observation, change,
  source and timestamp for each affected asset. Missing data stays visibly
  missing; reference or delayed observations are never upgraded to a real-time
  claim.
- Every scenario includes an explicit transmission hypothesis, confirming
  signals and counter-signals. The workspace states that observation does not
  prove causation and never generates a directional price target.
- A four-item, user-marked evidence checklist records what the researcher says
  they checked, while clearly stating that TradePulse did not independently
  verify those marks.
- The plain-text brief can be copied or downloaded locally. Phase 9F adds no
  migration, provider connection, news scraper, external analytics, messaging,
  alert creation, account provisioning or financial action.

**Phase 9F exit gate:** green type, build, browser, accessibility,
market-impact, route-loading, live-demo, security, bundle and release contracts;
successful `BUILD_PHASE_9F`; reviewed `DEPLOY_PHASE_9F`; and read-only
`VERIFY_WEB_PHASE_9F` evidence. Publishing the candidate cannot deploy it or
activate a licensed real-time feed. Production data display still requires
commercial rights, entitlements, credentials, freshness monitoring, canary
evidence, incident ownership and an explicit human release decision.

### Phase 9G — live evidence pulse (implemented candidate)

- A public `#live-evidence-pulse` workspace makes freshness blindness visible
  before a user interprets a fast-moving event or market observation.
- The active market route supplies the latest available value, source and
  timestamp. Each observation is classified as recent, aging, stale, missing,
  invalid or future-dated against a user-selected 15-minute, 60-minute,
  four-hour or 24-hour review window.
- Complete coverage requires a positive value, labelled source and valid
  timestamp. Missing or unsafe evidence fails closed, while future timestamps
  beyond the clock-skew tolerance are explicitly blocked.
- Coverage, distinct sources and within-window counts make gaps visible at the
  collection level. A recent timestamp is never presented as proof of licensed
  real-time display rights.
- Observation ages are recalculated locally. The plain-text evidence report can
  be copied or downloaded locally, and the guided demo begins at this
  evidence-quality checkpoint.
- Phase 9G adds no migration, provider refresh, source verification, provider
  activation, news intake, external analytics, messaging, alert, account
  provisioning, personalised advice or financial action.

**Phase 9G exit gate:** green type, build, browser, accessibility,
live-evidence, market-impact, route-loading, live-demo, security, bundle and
release contracts; successful `BUILD_PHASE_9G`; reviewed `DEPLOY_PHASE_9G`;
and read-only `VERIFY_WEB_PHASE_9G` evidence. Publishing the candidate cannot
deploy it, connect a provider or authorize a licensed real-time label.
Production display still requires commercial rights, entitlements, production
credentials, freshness monitoring, successful canary evidence, incident
ownership and an explicit human release decision.

### Phase 9H — Android and Play launch foundation (implemented candidate)

- A Capacitor Android project packages the reviewed web artifact under
  `com.tradepulseai.app`; Android never loads a mutable remote application as
  its primary code surface.
- API 37 targeting, no cleartext traffic, disabled application backups and an
  Internet-only permission contract establish the first native security
  boundary.
- A bounded `tradepulse://auth/callback` deep link supports approved
  passwordless-account testing after the exact redirect is allow-listed in
  Supabase.
- A protected GitHub workflow can create a signed AAB from environment-held
  upload-key material. It produces an artifact only and cannot upload or roll
  out a Play release.
- Public privacy and terms pages, Finance-category listing copy, a data-safety
  working declaration, financial-feature boundaries, reviewer access guidance
  and closed-test evidence templates prepare the owner-controlled Play work.
- No code creates a Play Console account, accepts platform agreements, supplies
  a legal identity, invents a support contact, enrolls testers, answers policy
  declarations or activates a production track.

**Phase 9H exit gate:** green type, web build, browser, Android contract,
security, bundle and release checks; a protected signed AAB build; owner review
of privacy, data safety and financial-feature declarations; successful internal
testing; and, when applicable, the required closed-test evidence and Google
production-access approval. The Android package cannot enable live trading,
custody, payments, personalised advice or a licensed real-time claim.

## Platform evolution

- Public web dashboard first; responsive mobile experience throughout.
- Global subscriptions priced in USD and GBP, with localized tax handling added
  when the payment provider and operating entities are selected.
- Shared typed contracts for future iOS/Android and partner APIs.
- Multi-tenant business accounts, role-based access and organization billing.
- Regional deployment, observability, incident response and data-retention
  policies before global expansion.
