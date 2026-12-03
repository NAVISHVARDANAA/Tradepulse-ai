# Cloudflare Pages controlled-beta hosting

## Boundary

Phase 4X selects Cloudflare Pages and adds a protected, manual deployment path
for the controlled-beta candidate. It does not approve a production domain,
open customer registration or activate live trading, custody, personalized
advice, checkout, charge collection or payment execution. External invitations remain disabled
until the operational, privacy, security and tester gates are approved outside
this repository.

## One-time Cloudflare setup

1. In Cloudflare, create a Pages project named with lowercase letters, numbers
   and hyphens. Direct Upload is sufficient; do not enable automatic Git builds.
2. Create an API token scoped only to **Account → Cloudflare Pages → Edit** for
   the account that owns that project.
3. In GitHub, open **Settings → Environments → production** and add:
   - secret `CLOUDFLARE_API_TOKEN`
   - variable `CLOUDFLARE_ACCOUNT_ID`
   - variable `CLOUDFLARE_PAGES_PROJECT`
4. Keep the existing production environment reviewer protection. The existing
   `SUPABASE_PROJECT_REF` and `WEB_SUPABASE_ANON_KEY` remain required.

The API token is a deployment credential and must never be exposed to Vite,
committed to Git or copied into a downloadable artifact. The Supabase anon key
is intentionally public and is still constrained by RLS and server-side auth.

## First guarded deployment

After this PR is merged and all `main` checks pass:

1. Open **Actions → Deploy Supabase production**, choose `main`, enter
   `DEPLOY_DATA_PHASE_8Z` and wait for it to pass.
2. Run **Verify Supabase production** on `main` with
   `VERIFY_DATA_PHASE_8Z` and retain the read-only evidence.
3. Open **Actions → Build production web release**, choose `main`, enter
   `BUILD_PHASE_9G` and record the green live-evidence pulse
   web artifact.
4. Open **Actions → Deploy controlled beta web**, choose `main`, enter
   `DEPLOY_PHASE_9G` and approve the protected production environment.
5. Record the immutable commit, workflow run and Cloudflare deployment URL from
   the job summary. The workflow verifies HTTPS, browser security headers, the
   release manifest and every hard lock after upload. It then runs desktop and
   mobile production browser checks across the public workspaces, Analytics
   interactions, console/network failures and guest execution locks.
6. After a release or operational incident, open **Actions → Verify web
   production**, choose `main`, enter `VERIFY_WEB_PHASE_9G` and retain the green
   production-browser report.
7. Do not invite testers yet. Choose and validate the final domain, configure
   its exact Supabase Auth site URL and redirect allow-list, then complete the
   remaining launch prerequisites in `docs/BETA_RELEASE_CANDIDATE.md`.

Deploy and verify migration 066 with the Phase 8Z data gates before the web
workspace. Every pilot activation gate remains unverified, every provider
commercial-review domain remains unavailable and every readiness cell remains blocked.
The Phase 9G web artifact adds a local-only evidence freshness and coverage
checkpoint while preserving the Phase 9F impact brief, Phase 9E launch kit,
Phase 9B debrief, clearly labelled Phase 9A demo, Phase 8Z server
adapter and database delivery path. The product
cannot accept a quote, sign a contract, grant
display or redistribution rights, issue a purchase order, activate an audience,
open public signup, provision users automatically, supply production
credentials, run the zero-customer canary, operate a continuous stream, display
live data, route an order, move money, hold assets or settle a trade.
