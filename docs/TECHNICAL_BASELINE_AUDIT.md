# PinWay Technical Baseline Audit

**Branch:** `acquisition-readiness`  
**Review date:** 2026-11-29  
**Review type:** Static source/configuration review of selected files. This is not a runtime test, full security audit, penetration test, or legal opinion.

## Executive finding

The repository is a useful sender-created PIN allocation prototype. It does not yet implement the acquisition proposition in full: one sender-controlled allocation shared across multiple independent recipient credentials, including a numeric credential, a contactless credential, and a mobile credential.

The existing data model stores the amount and remaining balance on each `pins` row. Transactions reference a PIN row. There is no first-class allocation object or credential-to-allocation relationship in the reviewed migration. The current authorization route is protected by sender JWT authentication and locates PINs owned by that authenticated sender. It is not a merchant/terminal-facing authorization interface.

**Recommendation:** Do not redesign the production-oriented backend or add payment integrations at this stage. First build an isolated, clearly labelled, client-side simulation of the intended shared-allocation behavior. Keep the existing API and database separate until a buyer-facing product model and integration contract have been reviewed.

## Scope inspected

The following files were read from the `acquisition-readiness` branch:

- `README.md`, `SETUP.md`, `package.json`, `Dockerfile.client`, `docker-compose.yml`, `railway.toml`, `.env.example`, `vite.config.js`
- `src/App.jsx`, `src/AppShell.jsx`, `src/main.jsx`, `src/context/AuthContext.jsx`, `src/services/api.js`, `src/index.css`
- `server/package.json`, `server/index.js`, `server/routes/transactions.js`, `server/services/pinService.js`, `server/services/pinService.test.js`
- `server/migrations/001_init.sql`, `server/config/database.js`, `server/config/validateEnv.js`, `server/config/logger.js`, `server/middleware/auth.js`
- `.github/workflows/server-tests.yml`

The earlier repository inventory and acquisition plan were also reviewed. This is not yet a line-by-line review of every route, service, asset, or historical commit.

## Verified findings

### Product and data model

1. The migration defines a `pins` table with `amount` and `remaining_amount` on each PIN record. The `transactions` table references `pin_id`. The reviewed schema does not define a distinct shared allocation with multiple credential records.
2. The current PIN route creates one PIN record with its own amount, restrictions, expiry, use count, and balance.
3. The authorization route applies `requireAuth` at router level. It searches active PINs belonging to `req.user.id`, compares the supplied PIN against those hashes, then updates the matched PIN's balance and use count.
4. The transaction table supports only `approved` and `declined` types. The current authorization path immediately debits the PIN balance on approval. It does not implement a full authorization hold, capture, reversal, refund, or settlement lifecycle.
5. The reviewed authorization request has no external processor transaction identifier or idempotency key. No merchant/terminal authentication mechanism is present in the route.
6. The code has application-level merchant-category and geography checks. These checks do not establish merchant identity or external payment authorization.
7. PIN generation uses Node's cryptographic random-number function and PIN values are hashed before database storage. The optional key-management wrappers are explicitly not PCI PIN-block processing; the PKCS#11 adapter is an incomplete placeholder.

### Frontend behavior and claims

1. The existing React dashboard is connected to the sender-authenticated API; it is not an isolated simulation.
2. The share modal says a PIN can be typed at “any terminal.” That wording is inaccurate and must be removed. A PinWay numeric code would require a participating terminal and supported alternative-payment integration.
3. The `QR` component constructs a deterministic decorative matrix from the PIN string. It does not implement a standards-compliant QR encoder and must not be presented as a scannable QR code.
4. The share modal's “SMS” control currently closes the modal; it does not invoke an SMS send action.
5. The UI exposes auto-rotation and auto-reload settings. The inspected code persists configuration flags, but no operational scheduler/worker was identified in the reviewed files. These must not be described as active automated services without further verification.
6. The emergency overlay describes automatic hourly rotation, but the reviewed implementation does not establish an operating scheduler.
7. The existing UI and API use the term “PIN” for the numeric credential. Buyer materials must make clear that this is not a conventional debit-card PIN, card number, network token, or universal POS credential.

### Build and deployment configuration

1. The original API Docker Compose build context did not match the paths used by `server/Dockerfile`. The acquisition-readiness branch now sets the API build context to the repository root and points to `server/Dockerfile`.
2. The original Compose configuration supplied `VITE_API_URL` as a runtime container variable even though Vite embeds it at build time. The acquisition-readiness branch now supplies it as a build argument and defaults the Docker build to the same-origin `/api` path handled by Nginx.
3. `server/config/database.js` enables SSL for a `DATABASE_URL` connection unless `PGSSL=false`, but disables SSL for individual `DB_*` settings. Deployment configuration must be explicit about the intended database transport and environment.
4. `SETUP.md` previously listed Node 18+ even though the frontend uses Vite 8. The acquisition-readiness branch now specifies Node.js 22.12 or newer for the combined local setup.
5. The root frontend manifest has a lockfile. The backend manifest has no `server/package-lock.json` in the reviewed repository inventory, so backend dependency resolution is not locked reproducibly.

## Priority remediation

### P0 — Correct before asking an outside engineer to run the repository

- Reconcile the Docker Compose API build context and Dockerfile copy paths.
- Pass the frontend API URL as a build argument, or implement a deliberate runtime configuration mechanism.
- Reconcile and test the Node version requirement.
- Generate and retain a backend lockfile and a complete software bill of materials.
- Run frontend install/build/lint and backend install/test from a clean environment; record exact commands, versions, and results.
- Remove the false “any terminal” wording and replace the decorative QR with either a standards-compliant QR implementation or no QR claim at all.
- Correct the SMS control and any automated-rotation/auto-reload claims, or remove those controls from the demonstration.

### P1 — Needed for a credible acquisition demonstration

- Build a first-class shared-allocation model in the demonstration layer.
- Attach several credential records to the same allocation without duplicating the balance.
- Show sender policy controls being enforced consistently regardless of credential used.
- Demonstrate numeric-code, contactless, and mobile credential paths as simulated methods.
- Show approved and declined decisions, shared-balance depletion, freeze, revoke, expiry, and an event history.
- Label all balances and transactions as simulated and make no connection to real payment rails.
- Produce an architecture map that separates prototype behavior from partner-dependent integration requirements.

### P2 — Leave to an acquirer or funded technical partner unless buyer diligence requests otherwise

- Issuer, acquirer, processor, card-network, terminal, wallet-tokenization, and ATM integrations.
- Regulated payment operations and licensing.
- Production key management and PCI PIN implementation.
- Full authorization/clearing/settlement/reconciliation lifecycle.
- Independent penetration testing, compliance certification, and production operations.

## Verification status and limitations

- Static source/configuration inspection: completed for the files listed above.
- Frontend build: passed in GitHub Actions on 2026-11-29 using Node.js 22.23.5. The build emitted three Lightning CSS warnings because the existing `src/index.css` contains unprocessed `@tailwind` directives; the generated CSS bundle was produced, but utility styling needs separate Tailwind v4 integration verification.
- Frontend lint: not run.
- Buyer-demo unit tests: 8 passed in GitHub Actions on 2026-11-29. Existing backend tests: not run.
- Database migration: not run.
- Docker image build: not run.
- Dependency vulnerability scan: `npm ci` reported 12 vulnerabilities in the root frontend dependency tree (1 low, 2 moderate, 9 high). Exact advisory/package attribution is pending a dedicated audit report.
- Backend SBOM: not generated.
- Full historical secret scan: not completed.
- Full file-by-file source and asset review: not completed.
- Independent security assessment: not performed.
- Legal ownership, copyright, patentability, trademark, and freedom-to-operate review: not performed.

No test, build, security, or legal status should be upgraded to “passed,” “clean,” or “verified” until the corresponding evidence exists.
