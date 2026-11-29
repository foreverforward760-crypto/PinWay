# PinWay Technical Baseline Audit

**Branch:** `acquisition-readiness`  
**Review date:** 2026-11-29  
**Review type:** Static source/configuration review of selected files. This is not a runtime test, full security audit, penetration test, or legal opinion.

## Executive finding

The existing backend remains a sender-created PIN-per-allocation prototype. It does not implement the acquisition proposition as a live service: one sender-controlled allocation shared across multiple independent recipient credentials. A separate `/demo` route now models that proposed behavior in a client-side simulation using seeded data only.

The existing data model stores the amount and remaining balance on each `pins` row. Transactions reference a PIN row. There is no first-class shared allocation or credential-to-allocation relationship in the reviewed production migration. The current authorization route is protected by sender JWT authentication and locates PINs owned by that authenticated sender. It is not a merchant/terminal-facing authorization interface.

**Recommendation:** Keep the new buyer simulation isolated from the existing API and database. Do not redesign the backend or add payment integrations until a buyer-facing product model and integration contract have been reviewed.

## Scope inspected

The following files were read from the `acquisition-readiness` branch:

- `README.md`, `SETUP.md`, `package.json`, `package-lock.json`, `Dockerfile.client`, `docker-compose.yml`, `railway.toml`, `.env.example`, `vite.config.js`
- `src/App.jsx`, `src/AppShell.jsx`, `src/main.jsx`, `src/context/AuthContext.jsx`, `src/services/api.js`, `src/index.css`
- `server/package.json`, `server/package-lock.json`, `server/index.js`, `server/routes/transactions.js`, `server/services/pinService.js`, `server/services/pinService.test.js`
- `server/migrations/001_init.sql`, `server/config/database.js`, `server/config/validateEnv.js`, `server/config/logger.js`, `server/middleware/auth.js`
- `.github/workflows/server-tests.yml`, `.github/workflows/buyer-demo-checks.yml`, and the isolated buyer demo under `src/demo/`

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
2. The share modal's former “any terminal” statement has been replaced with language limiting use to a supported PinWay workflow at participating merchants.
3. The decorative QR matrix and QR claim have been removed from the share modal.
4. The nonfunctional SMS button has been removed from the share modal.
5. Auto-rotation and auto-reload controls are explicitly labelled as saved configuration preferences only; no scheduler or reload worker is implemented.
6. The emergency overlay no longer claims hourly auto-rotation is active.
7. The existing UI and API use the term “PIN” for the numeric credential. Buyer materials must make clear that this is not a conventional debit-card PIN, card number, network token, or universal POS credential.
8. The isolated buyer demo now includes a 16-digit numeric code input representing a participating terminal keypad. The value is validated against the seeded demo credential; this is not a live terminal integration.

### Build and deployment configuration

1. The original API Docker Compose build context did not match the paths used by `server/Dockerfile`. The acquisition-readiness branch now sets the API build context to the repository root and points to `server/Dockerfile`; both API and web image builds have passed in CI.
2. The original Compose configuration supplied `VITE_API_URL` as a runtime container variable even though Vite embeds it at build time. The acquisition-readiness branch now supplies it as a build argument and defaults the Docker build to the same-origin `/api` path handled by Nginx; the frontend image build passed in CI.
3. `server/config/database.js` enables SSL for a `DATABASE_URL` connection unless `PGSSL=false`, but disables SSL for individual `DB_*` settings. Deployment configuration must be explicit about the intended database transport and environment.
4. `SETUP.md` previously listed Node 18+ even though the frontend uses Vite 8. The acquisition-readiness branch now specifies Node.js 22.12 or newer for the combined local setup.
5. The backend lockfile has now been generated and committed. The backend uses `bcrypt@6`, Node's built-in `crypto.randomUUID()` instead of the `uuid` package, and Node's built-in watch mode instead of `nodemon`.

## Priority remediation

### P0 — Completed in the acquisition-readiness branch

- Corrected the Docker Compose API build context and frontend API URL build argument.
- Updated the combined local setup requirement to Node.js 22.12 or newer.
- Generated and committed both frontend and backend lockfiles.
- Applied non-breaking dependency updates and removed vulnerable backend dependencies; the latest npm audit reports zero known vulnerabilities in both dependency trees.
- Ran the buyer-demo tests, existing backend Jest tests, frontend build, and Docker image builds in GitHub Actions.
- Removed the unsupported universal-terminal and QR claims, removed the nonfunctional share-modal SMS button, and labelled automation flags as configuration-only.

### P1 — Buyer demonstration

- Added an isolated client-side shared-allocation demonstration.
- Attached numeric, contactless, and mobile demo credentials to one allocation without duplicating the balance.
- Added a 16-digit numeric code input and a decline path for an incorrect code.
- Demonstrated sender controls, policy enforcement, shared-balance depletion, freeze, credential revocation, expiry, and event history.
- Kept all transactions simulated and disconnected from payment rails.
- A buyer-facing architecture map and manual browser acceptance review remain outstanding.

### P2 — Leave to an acquirer or funded technical partner unless buyer diligence requests otherwise

- Issuer, acquirer, processor, card-network, terminal, wallet-tokenization, and ATM integrations.
- Regulated payment operations and licensing.
- Production key management and PCI PIN implementation.
- Full authorization/clearing/settlement/reconciliation lifecycle.
- Independent penetration testing, compliance certification, and production operations.

## Verification status and limitations

- Static source/configuration inspection: completed for the files listed above.
- Frontend build: passed in GitHub Actions on 2026-11-29 using Node.js 22.23.5 after integrating Tailwind CSS v4 through the Vite plugin; the previous unprocessed-`@tailwind` warnings are gone.
- Buyer-demo unit tests: 11 passed in GitHub Actions on 2026-11-29, including numeric-code mismatch handling.
- Existing backend Jest tests: passed in GitHub Actions on 2026-11-29.
- Frontend npm audit: zero known vulnerabilities after applying non-breaking updates.
- Backend npm audit: zero known vulnerabilities after upgrading bcrypt, removing uuid and nodemon, and refreshing transitive dependencies.
- Docker Compose image builds for `api` and `web`: passed in GitHub Actions. Images were built, but containers were not started.
- Backend `package-lock.json`: generated and committed.
- Frontend lint: not run.
- Manual browser acceptance: not performed; the walkthrough is documented, but the UI has not been manually exercised in a browser by an independent reviewer.
- Database migrations: not run.
- Docker Compose API and web images: built successfully; containers were not started.
- Frontend and backend SBOMs: not generated.
- Full historical secret scan: not completed.
- Full file-by-file source and asset review: not completed.
- Independent security assessment: not performed.
- Legal ownership, copyright, patentability, trademark, and freedom-to-operate review: not performed.

No test, build, security, or legal status should be upgraded to “passed,” “clean,” or “verified” until the corresponding evidence exists.
