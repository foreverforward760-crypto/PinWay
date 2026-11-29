# PinWay — PIN-Controlled Payment Prototype

**Status: prototype / development project. Not a production payment service.**

PinWay explores sender-controlled payment allocations that can be accessed through multiple recipient credential types, including a numeric code, a contactless credential, and a mobile credential. The interactive `/demo` route models the proposed shared-allocation flow with simulated data. The existing Express/PostgreSQL API remains a PIN-per-allocation prototype and does not yet implement the complete multi-credential shared-allocation model.

## What the code currently contains

- User registration and login using bcrypt password hashes and JWTs.
- Generation of 16-digit PINs using Node.js cryptographic random-number functions.
- PIN hashing with bcrypt.
- Optional SMS and email delivery code.
- Local rule checks for merchant category codes (MCC), country restrictions, transaction limits, remaining balance, and PIN-use limits.
- PostgreSQL schema and migration scripts.
- Docker and Railway configuration files.

## Important limitations

This repository does **not** establish that PinWay is connected to Visa, Mastercard, a card issuer, an acquiring bank, a payment processor, or a point-of-sale network. The MCC checks in this project are application-level rules; they do not by themselves authorize or settle real card transactions.

The current code should not be represented as production-ready fintech infrastructure. The payment-network, issuer, processor, settlement, compliance, operational-security, and independent security-review requirements remain unproven. The current authorization route requires the sender's authenticated account and searches only that user's active PINs. It does not implement the intended recipient-without-an-account redemption flow. PIN authorization now uses a row lock and database transaction for balance/use updates, but this change still requires integration tests against PostgreSQL and an independent security review before any real-money use.

The optional key-management code is not a completed production HSM integration. The PKCS#11 adapter contains an explicit implementation stub. When an adapter is configured, encryption failure now stops PIN creation rather than silently falling back to software-only storage. Explicit software mode remains available for development.

## Conceptual provenance

The project owner states that the underlying concepts, product idea, and 0-9-0 / SAP framework applications in this repository originated with him. AI systems generated the implementation code and suggested technical mechanisms used to express those concepts. NSDT and the Container Rule were introduced by AI as supporting implementation mechanisms within the owner's framework, not as independent conceptual origins.

This records the project owner's account; it is not a legal determination of copyright ownership, inventorship, or exclusive rights.

## Patent and legal status

**No patent application has been filed for PinWay.** Earlier repository text stating “Patent Pending,” “Provisional Application Filed,” or offering patent rights for acquisition was incorrect and has been removed. No patent rights are being represented or offered.

Ownership, AI-assisted contributions, third-party components, licensing, and any protectable human-authored material have not yet been independently reviewed. This README is not a legal opinion or a claim of patentability.

## Local development

Review the environment variables in `.env.example` and the setup instructions in [SETUP.md](./SETUP.md). Do not use real customer funds, payment credentials, or sensitive personal information in this prototype.

### Interactive buyer demonstration

From the repository root, run `npm ci` and then `npm run dev`. Open `http://localhost:5173/demo`. The demo bypasses authentication and the existing API; it uses seeded, in-memory sample data only.

Run its authorization tests with `node --test src/demo/simulationEngine.test.js`.

## Technology

- Frontend: React and Vite
- Backend: Node.js and Express
- Database: PostgreSQL
- Authentication: JWT and bcrypt
- Notifications: Twilio and SendGrid libraries
- Tests: Jest dependencies are present; test coverage and production security have not been independently established.

## Acquisition evaluation

For a preliminary assessment of the product's buyer fit and competitive context, see [the competitive landscape and buyer rationale](./docs/COMPETITIVE_LANDSCAPE_AND_BUYER_RATIONALE.md), [the proposed buyer integration architecture](./docs/BUYER_INTEGRATION_ARCHITECTURE.md), and [the acquisition-readiness status](./docs/ACQUISITION_READINESS_STATUS.md). These materials describe an early-stage concept and prototype; they do not claim live payment capability, patent rights, or validated market demand.

## Collaboration

The project may be evaluated for further engineering, security, payment-partner, and regulatory feasibility work. No acquisition valuation or production-readiness claim is made.
