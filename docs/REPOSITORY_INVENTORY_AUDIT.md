# PinWay Repository Inventory and Preliminary Audit

**Branch reviewed:** `acquisition-readiness`  
**Baseline:** `main` at commit `090d8cd7eed1374c988b3b8a868ccf9a061e2a6`  
**Review type:** Static repository inspection only. No application was executed, no automated tests were run, no penetration test was performed, and no legal opinion was obtained.

## 1. Repository structure

The repository contains a React/Vite frontend, Express/PostgreSQL backend, database migration, environment template, Docker/Railway deployment configuration, and one GitHub Actions workflow.

### Root and deployment files

| File | Purpose | Preliminary assessment |
|---|---|---|
| `.env.example` | Environment-variable template | Contains obvious placeholders, not actual credentials in the inspected version. Keep it clearly marked as a template. |
| `.gitignore` | Ignore rules | Must be checked against all secret, build, log, and local database artifacts before buyer disclosure. |
| `package.json` / `package-lock.json` | Frontend dependencies and scripts | Frontend scripts include dev, build, lint, preview. No frontend test script is defined. |
| `server/package.json` | Backend dependencies and scripts | Defines Jest tests; dependencies and versions need license/SBOM review. |
| `Dockerfile.client`, `server/Dockerfile`, `docker-compose.yml`, `nginx.conf`, `railway.toml`, `DEPLOY_RAILWAY.md` | Deployment and hosting | These are development/deployment aids, not evidence of a hardened production deployment. Review exposed ports, defaults, TLS, health checks, and secret handling. |
| `SETUP.md` | Setup and API instructions | Some wording calls the project production-oriented and describes the authorization route as POS authorization. Reword in a later documentation pass to make the simulated/prototype boundary unmistakable. |
| `README.md` | Project overview and disclosures | Already includes material limitations, project-owner provenance statement, and correction that no PinWay patent application has been filed. Preserve the careful qualification. |
| `.github/workflows/server-tests.yml` | Backend CI workflow | Runs syntax checks and Jest on pushes to `main` and pull requests targeting `main`. Does not define frontend build/lint checks. CI results have not been verified in this audit. |
| `docs/ACQUISITION_READINESS_PLAN.md` | Acquisition work plan | Added on this branch. |

The tree contains no root `LICENSE` file. This does not establish that every file is unlicensed; it means repository-level licensing and intended buyer transfer terms need to be resolved explicitly.

## 2. Backend inventory

| File / area | What it contains | Buyer-readiness gap |
|---|---|---|
| `server/index.js` | Express app bootstrap and route wiring | Review middleware ordering, CORS, error handling, health endpoints, and production configuration. |
| `server/config/database.js` | PostgreSQL connection and query helpers | Review TLS enforcement, pool lifecycle, timeouts, and error exposure. |
| `server/config/validateEnv.js` | Startup configuration checks | Useful baseline, but warnings are not a substitute for deployment security controls. |
| `server/config/logger.js` | Winston logging | Review redaction and ensure secrets, PINs, tokens, and sensitive personal data cannot enter logs. |
| `server/middleware/auth.js` | JWT authentication middleware | Sender-account authentication is not merchant/terminal authentication. |
| `server/routes/auth.js` | Registration, login, current-user operations | Requires security review, abuse controls, and test coverage. |
| `server/routes/contacts.js` | Sender contact management | Does not by itself implement recipient redemption without a PinWay account. |
| `server/routes/pins.js` | PIN creation and lifecycle operations | Review credential ownership, recipient delivery, rotation scheduling, and authorization boundaries. |
| `server/routes/transactions.js` | Transaction history and authorization | Route is protected by sender `requireAuth`; authorization searches active PINs belonging to the authenticated sender. This is not a processor-facing merchant authorization API despite the POS-oriented route comment. |
| `server/services/pinService.js` | 16-digit random PIN generation, bcrypt hashing, optional key-management adapters | AWS/Azure wrappers are not PCI PIN-block processing. PKCS#11 adapter is explicitly incomplete. A 16-digit code is not a conventional payment-card credential. |
| `server/services/mccService.js` | MCC and geography rule evaluation | Application-level policy checks do not connect to a payment network or establish merchant identity. Category/geography mappings need validation. |
| `server/services/notificationService.js` | SMS/email notification integration | External provider configuration and handling of recipient contact data require review. |
| `server/migrations/001_init.sql` | Users, contacts, PINs, transactions, blocked merchants, audit log | Schema models one PIN allocation as a record, but does not yet model a first-class shared allocation with multiple linked credential types. Transactions support only approved/declined states. |
| `server/migrations/run.js` | Migration runner | Review safe migration sequencing and rollback/recovery approach. |
| `server/services/pinService.test.js` | Current backend tests | One test file with three tests was identified in the prior code review; this is not sufficient coverage for authorization, concurrency, ownership, limits, revocation, and lifecycle behavior. Tests were not run for this report. |

## 3. Frontend inventory

| File / area | What it contains | Buyer-readiness gap |
|---|---|---|
| `src/App.jsx` | Main dashboard/application UI | Large single component; assess separation of screens, reusable components, state, and API error handling. |
| `src/AppShell.jsx`, `src/main.jsx` | App shell and bootstrap | Review routing and authentication gating. |
| `src/context/AuthContext.jsx` | Authentication state | Review token storage, expiration, and logout behavior. |
| `src/services/api.js` | API client | Review base URL configuration, error handling, and token handling. |
| `src/pages/Login.jsx` | Login/registration interface | Needs usability and security review; no end-to-end test suite was found in the tree. |
| `src/assets/*`, `public/*`, CSS/config files | Static assets and styling | Identify original vs third-party assets and confirm licenses/attribution. |

## 4. Product requirements not represented as complete working features

The following are core to the intended PinWay product but are not established by the current repository:

1. A first-class allocation object separate from an individual PIN.
2. Multiple credential records—numeric code, ring, fob, and mobile wallet—bound to one allocation and one shared balance.
3. Recipient redemption without requiring the recipient to create a PinWay sender account.
4. A merchant/terminal/processor-authenticated authorization interface.
5. A supported numeric alternative-payment workflow at participating POS terminals.
6. Authorization holds, partial/incremental authorization, capture, reversal, refund, and reconciliation.
7. A separate ATM/cardless withdrawal workflow and ATM operator integration.
8. Multi-currency and currency-conversion handling.
9. External transaction identifiers, idempotency keys, replay protection, and robust duplicate-request handling.
10. Operational execution for scheduled PIN rotation and auto-reload; schema flags alone do not demonstrate working schedulers.

## 5. Preliminary priority findings

### P0 — Do before sharing source with a prospective buyer
- Complete secret and personal-data scan across the full Git history, not only the current tree.
- Confirm `.gitignore` coverage and remove/rotate any real credentials if discovered.
- Create a software bill of materials and review direct/transitive dependency licenses.
- Confirm ownership and transfer rights for all source, assets, domains, and external accounts.
- Ensure public-facing documentation does not imply live payment acceptance or production readiness.

### P1 — Needed for a credible acquisition package
- Reconcile `SETUP.md` and other documentation with the more careful README.
- Add architecture and data-flow diagrams with implemented-vs-planned labels.
- Define the shared-allocation/multiple-credential data model.
- Define the buyer-facing processor/merchant authorization contract.
- Add meaningful tests around authorization, concurrent spending, sender/recipient separation, freeze/revoke/expiry, and shared-balance behavior.
- Produce a simulated demonstration with no live payment connections.

### P2 — Best left to an acquiring buyer unless specifically requested
- Live issuer, acquirer, processor, card-network, ATM, and terminal integrations.
- Regulatory licensing and compliance program.
- Production key-management/HSM design and PCI PIN implementation.
- Independent penetration testing, formal security certification, and production operations.

## 6. Audit limitations

This document is a preliminary engineering inventory, not a complete code review. In particular:
- No test command was executed.
- No live deployment was accessed.
- No database migration was run.
- No dependency vulnerability scan or SBOM was generated.
- No complete Git-history secret scan was performed.
- No legal chain-of-title, copyright, patent, trademark, or freedom-to-operate analysis was performed.

Findings should be upgraded from preliminary to verified only when the corresponding inspection or test has actually been completed and its evidence retained.
