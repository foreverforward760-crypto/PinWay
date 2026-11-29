# PinWay Acquisition Readiness — Current Status

**Review date:** 2026-11-29  
**Working branch:** `acquisition-readiness`  
**Default branch:** `main`

## Repository protection

- `main` is at its original baseline commit `090d8cd7eed1374c9884b3b8a868ccf9a061e2a6`.
- `acquisition-readiness` contains the preparation work and is ahead of `main`, with no commits behind at the time of this status check. The exact ahead count can change as this branch is updated.
- No pull request has been opened and no changes have been merged into `main`.

## Completed

- Corrected README and setup language to distinguish the existing PIN-per-allocation API from the proposed multi-credential shared-allocation product.
- Added the interactive client-side buyer demo at `/demo`, isolated from authentication, backend API calls, and database state.
- Demonstrated a seeded shared allocation accessed through a 16-digit numeric code, simulated ring/key-fob credential, and simulated mobile credential.
- Implemented repeatable simulated approval/decline rules for balance, daily and per-transaction limits, merchant category, geography, freeze, expiry, credential revocation, and numeric-code mismatch.
- Added an 11-test Node test suite for the demo engine.
- Added buyer demo specification, walkthrough, technical baseline audit, proposed buyer integration architecture, and a non-confidential acquisition teaser draft.
- Removed the legacy dashboard's universal-terminal and decorative-QR claims, removed its nonfunctional share-modal SMS action, and labelled automatic rotation/reload settings as configuration-only.
- Corrected Docker Compose build context and Vite API URL build-time configuration.
- Integrated Tailwind CSS v4 with its Vite plugin.
- Generated and committed frontend and backend lockfiles.
- Updated frontend and backend dependencies. The latest CI npm audit reported zero known vulnerabilities in both dependency trees.
- Upgraded backend bcrypt to 6.x, removed the third-party UUID dependency in favor of Node's `crypto.randomUUID()`, and removed nodemon in favor of Node's built-in watch mode.

## Automated validation

Latest GitHub Actions run on 2026-11-29:

- 11 of 11 buyer-demo unit tests passed.
- Existing backend Jest tests passed.
- Frontend production build passed.
- Frontend and backend npm audit reports: zero known vulnerabilities.
- Docker Compose builds for both API and web images passed.

These checks validate installation, tests, build output, and image construction. They do not validate a running deployment, live payment integration, production security, or regulatory compliance.

## Competitive review completed — preliminary

- Added `docs/COMPETITIVE_LANDSCAPE_AND_BUYER_RATIONALE.md`.
- Compared publicly documented adjacent capabilities from Greenlight, Lithic, Marqeta, BLIK/Adyen, and Fiserv merchant services.
- The review does not claim that PinWay invented spending controls, category restrictions, shared family money management, contactless payments, or numeric-code POS payments.
- The proposed differentiator is the combination of one sender-controlled shared allocation with multiple recipient credential types, including a numeric redemption path through participating merchant infrastructure.
- This combination is a hypothesis, not a proven moat. Public-product review is not exhaustive, and no patentability or freedom-to-operate conclusion is made.
- The buyer-rationale document explicitly addresses the build-versus-buy objection and identifies the evidence needed to strengthen an acquisition case.
- Added links to the competitive review, integration architecture, and acquisition status in the acquisition-readiness branch README.

## Outstanding before buyer outreach

1. Manually run the local `/demo` walkthrough in a browser and verify responsive behavior and each acceptance scenario.
2. Complete a file-by-file review of all backend routes, services, configuration, and remaining frontend controls.
3. Generate frontend and backend SBOMs and review the complete third-party asset provenance.
4. Refine the non-confidential teaser using the new competitive review, then prepare buyer-specific versions.
5. Prepare a confidential due-diligence index and an ownership/provenance evidence package for legal review. The teaser is a draft and should not be distributed until the competitive comparison and manual demo review are complete.
6. Correct the GitHub repository's public **About** description. I verified that it still says “Patent pending,” which is inaccurate because no PinWay patent application has been filed. The metadata description cannot be edited through the available GitHub actions in this session and requires a manual GitHub settings change. Suggested replacement: “Prototype exploring sender-controlled payment allocations with multiple recipient credentials. No live payment integration; no patent application filed.”

## Explicitly not completed

- No live POS, processor, acquirer, issuer, network, ATM, NFC, or mobile-wallet integration.
- No real funds or payment credentials.
- No patent application, regulatory approval, PCI certification, or independent security certification.
- No independent legal opinion on ownership, copyright, inventorship, trademark, or freedom to operate.
- No buyer outreach or claims of buyer interest.
- No acquisition valuation conclusion.
- No PR, merge, or change to the original `main` branch baseline.
